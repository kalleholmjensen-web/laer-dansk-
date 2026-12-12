import math, subprocess, sys
import numpy as np, cv2
from PIL import Image, ImageEnhance, ImageFilter, ImageDraw, ImageFont

S = "/tmp/claude-0/s/989754028245/scratchpad"
OUT = sys.argv[1] if len(sys.argv) > 1 else f"{S}/walk_noaudio.mp4"
W, H, FPS = 1920, 1080, 30
XF = 0.30   # crossfade
TT = 0.50   # transition move window
FONT_B = "/usr/share/fonts/opentype/inter/Inter-SemiBold.otf"
FONT_L = "/usr/share/fonts/opentype/inter/Inter-Light.otf"
FONT_D = "/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf"
SAND = (232, 213, 176)

# file, dur, mode, start(cx,cy,z,rot), end(cx,cy,z,rot), label, exit-transition
SHOTS = [
    ("1a7d1f97", 5.2, "drone", (0.50, 0.50, 1.00, -2.0), (0.45, 0.38, 1.55, 1.0), "TITLE", "walk"),
    ("5d8f9f7f", 3.6, "drone", (0.45, 0.50, 1.05, -8.0), (0.55, 0.62, 1.35, 3.0), None, "walk"),
    ("eece5b9e", 4.2, "walk", (0.52, 0.58, 1.00, 0), (0.47, 0.56, 1.38, 0), "Indgang", "walk"),
    ("691b5804", 4.0, "walk", (0.48, 0.52, 1.00, 0), (0.60, 0.45, 1.28, 0), "Køkken", "whipR"),
    ("4faf1099", 3.8, "walk", (0.55, 0.58, 1.00, 0), (0.30, 0.48, 1.30, 0), None, "whipR"),
    ("c962e61b", 4.0, "walk", (0.55, 0.62, 1.00, 0), (0.42, 0.46, 1.28, 0), "Alrum", "whipR"),
    ("606b0ca9", 4.0, "walk", (0.45, 0.58, 1.00, 0), (0.80, 0.48, 1.35, 0), None, "walk"),
    ("a6616bc1", 4.0, "walk", (0.45, 0.58, 1.00, 0), (0.62, 0.46, 1.28, 0), "Stue", "whipL"),
    ("13e26dd9", 4.0, "walk", (0.50, 0.58, 1.00, 0), (0.76, 0.46, 1.38, 0), None, "walk"),
    ("1273b28b", 4.0, "back", (0.60, 0.55, 1.45, 0), (0.50, 0.58, 1.02, 0), "Terrasse", "whipL"),
    ("9a1debf7", 4.2, "drone", (0.35, 0.55, 1.15, 1.5), (0.60, 0.52, 1.20, -1.5), "Have", "walk"),
    ("85026d40", 4.2, "walk", (0.50, 0.58, 1.00, 0), (0.32, 0.40, 1.35, 0), None, "walk"),
    ("558df4f0", 4.0, "walk", (0.50, 0.62, 1.00, 0), (0.50, 0.45, 1.28, 0), "Soveværelse", "whipR"),
    ("1353838d", 4.0, "walk", (0.60, 0.52, 1.00, 0), (0.42, 0.48, 1.28, 0), "Værelse / kontor", "walk"),
    ("32d731ed", 4.0, "walk", (0.45, 0.55, 1.00, 0), (0.56, 0.52, 1.30, 0), "Værelse", "walk"),
    ("23afc577", 4.0, "walk", (0.55, 0.55, 1.00, 0), (0.60, 0.45, 1.28, 0), "Badeværelse", "walk"),
    ("1a7d1f97", 7.5, "drone", (0.45, 0.38, 1.65, 1.5), (0.50, 0.50, 1.00, -2.0), "FINALE", None),
]
EXT = {"1a7d1f97", "5d8f9f7f", "eece5b9e", "1273b28b", "9a1debf7"}


def grade(im, ext):
    im = im.convert("RGB")
    im = ImageEnhance.Color(im).enhance(1.18 if ext else 1.10)
    im = ImageEnhance.Contrast(im).enhance(1.07)
    im = ImageEnhance.Brightness(im).enhance(1.03)
    a = np.asarray(im).astype(np.float32)
    a[..., 0] *= 1.025; a[..., 2] *= 0.975
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
    im = im.filter(ImageFilter.UnsharpMask(radius=2.2, percent=70, threshold=2))
    return np.ascontiguousarray(np.asarray(im))


SRC = {f: grade(Image.open(f"{S}/crops/{f}.png"), f in EXT) for f in {s[0] for s in SHOTS}}

yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
U = xx - W / 2; V = yy - H / 2
R2 = (U * U + V * V) / (W / 2) ** 2
rr = np.sqrt((U / (W / 2)) ** 2 + (V / (H / 2)) ** 2)
VIGNETTE = (1 - 0.28 * np.clip(rr - 0.45, 0, 1) ** 1.6)[..., None]
GRAD_BOTTOM = (np.clip((yy - H * 0.55) / (H * 0.45), 0, 1) ** 1.5)[..., None]


def smooth(x):
    x = min(max(x, 0.0), 1.0); return x * x * (3 - 2 * x)


def ease(p):
    return 0.6 * p + 0.4 * (0.5 - 0.5 * math.cos(math.pi * p))


def sample(img, cx, cy, z, rot, warp, scales=(1.0,)):
    sh, sw = img.shape[:2]
    r = math.radians(rot); c, s = abs(math.cos(r)), abs(math.sin(r))
    while True:
        hw = sw / (2 * z); hh = hw * H / W
        ex = c * hw + s * hh; ey = s * hw + c * hh
        if ex <= sw / 2 - 2 and ey <= sh / 2 - 2:
            break
        z *= 1.01
    X = min(max(cx * sw, ex), sw - ex); Y = min(max(cy * sh, ey), sh - ey)
    k = (sw / z) / W
    cr, sr = math.cos(r), math.sin(r)
    den = 1.0 / (1.0 + warp * R2)
    acc = None
    for sc in scales:
        kk = k * sc
        mx = (X + (cr * U - sr * V) * kk * den).astype(np.float32)
        my = (Y + (sr * U + cr * V) * kk * den).astype(np.float32)
        f = cv2.remap(img, mx, my, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT).astype(np.float32)
        acc = f if acc is None else acc + f
    return acc / len(scales)


def flare(t):
    fx = W * (0.80 - 0.10 * math.sin(t * 0.35)); fy = H * (0.05 + 0.03 * math.sin(t * 0.5))
    d = np.sqrt((xx - fx) ** 2 + (yy - fy) ** 2) / (W * 0.55)
    return (np.exp(-d * d * 3.2) * 0.20)[..., None] * np.array([255, 225, 180], np.float32)


def text_layer(fn):
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0)); fn(ImageDraw.Draw(im))
    a = im.split()[3].filter(ImageFilter.GaussianBlur(6))
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sh.putalpha(a.point(lambda v: int(v * 0.55)))
    return np.asarray(Image.alpha_composite(sh, im)).astype(np.float32) / 255.0


def ctext(dr, y, txt, font, fill):
    dr.text(((W - dr.textlength(txt, font=font)) / 2, y), txt, font=font, fill=fill)


def label_layer(lbl):
    def fn(dr):
        x, y = 110, H - 170
        dr.rectangle([x, y + 8, x + 4, y + 60], fill=SAND + (255,))
        dr.text((x + 28, y), lbl.upper(), font=ImageFont.truetype(FONT_B, 50), fill=(255, 255, 255, 255))
    return text_layer(fn)


def title_layer():
    def fn(dr):
        ctext(dr, 330, "HOUSE TOUR  ·  FREDERICIA", ImageFont.truetype(FONT_B, 30), SAND + (255,))
        ctext(dr, 385, "Fuglsang Allé 87", ImageFont.truetype(FONT_D, 128), (255, 255, 255, 255))
        ctext(dr, 545, "7000 Fredericia", ImageFont.truetype(FONT_L, 52), (255, 255, 255, 255))
        ctext(dr, 640, "145 m²  ·  5 værelser  ·  Opført 2022", ImageFont.truetype(FONT_L, 36), SAND + (255,))
    return text_layer(fn)


def finale_layer():
    def fn(dr):
        dr.rounded_rectangle([400, 250, 1520, 830], radius=28, fill=(15, 18, 22, 165))
        ctext(dr, 300, "FUGLSANG ALLÉ 87  ·  7000 FREDERICIA", ImageFont.truetype(FONT_B, 30), SAND + (255,))
        ctext(dr, 360, "3.495.000 kr.", ImageFont.truetype(FONT_D, 110), (255, 255, 255, 255))
        f = ImageFont.truetype(FONT_L, 38); fb = ImageFont.truetype(FONT_B, 38)
        rows = [("Boligareal", "145 m²"), ("Grundareal", "816 m²"), ("Værelser", "5"),
                ("Byggeår", "2022"), ("Energimærke", "A2015"), ("Ejerudgift/md.", "2.414 kr.")]
        for i, (k, v) in enumerate(rows):
            x0 = 480 + (i % 2) * 500; y0 = 530 + (i // 2) * 80
            dr.text((x0, y0), k, font=f, fill=(220, 220, 220, 255))
            dr.text((x0 + 450 - dr.textlength(v, font=fb), y0), v, font=fb, fill=(255, 255, 255, 255))
    return text_layer(fn)


LAYERS = {}
for i, s in enumerate(SHOTS):
    if s[5] == "TITLE": LAYERS[i] = title_layer()
    elif s[5] == "FINALE": LAYERS[i] = finale_layer()
    elif s[5]: LAYERS[i] = label_layer(s[5])


def shot_frame(i, t, gt):
    f, dur, mode, a, b, lbl, exit_tr = SHOTS[i]
    enter_tr = SHOTS[i - 1][6] if i > 0 else None
    p = ease(min(max(t / dur, 0), 1))
    cx, cy, z, rot = [a[j] + (b[j] - a[j]) * p for j in range(4)]
    warp = 0.0
    if mode == "walk":
        # handheld gimbal walk: step bob, sway, slight roll
        win = 1.0 / z
        cy += 0.0040 * win * math.sin(2 * math.pi * 1.75 * gt)
        cx += 0.0035 * win * math.sin(2 * math.pi * 0.875 * gt + 1.1) + 0.002 * win * math.sin(2 * math.pi * 0.23 * gt)
        rot += 0.30 * math.sin(2 * math.pi * 0.875 * gt) + 0.15 * math.sin(2 * math.pi * 0.31 * gt + 2)
        z *= 1 + 0.004 * math.sin(2 * math.pi * 1.75 * gt + 0.6)
        warp = 0.10 * p          # perspective stretch grows as we move forward
    elif mode == "back":
        warp = 0.10 * (1 - p)
    zoom_blur = 0.0; whip = 0.0
    # exit transition
    if exit_tr and t > dur - TT:
        q = (t - (dur - TT)) / TT
        if exit_tr == "walk":
            z *= 1 + 0.45 * q * q; zoom_blur = q * q; warp += 0.12 * q
            cx += (b[0] - cx) * q; cy += (b[1] - cy) * q
        else:
            d = 1 if exit_tr == "whipR" else -1
            cx += d * 0.30 * q * q / z; whip = q * q
    # enter transition
    if enter_tr and t < TT:
        q = 1 - t / TT
        if enter_tr == "walk":
            z *= 1 + 0.25 * q * q; zoom_blur = max(zoom_blur, q * q * q); warp += 0.10 * q
        else:
            d = 1 if enter_tr == "whipR" else -1
            cx -= d * 0.22 * q * q / z; whip = max(whip, q * q)
    scales = (1.0,) if zoom_blur < 0.05 else tuple(1 - zoom_blur * 0.016 * k for k in range(10))
    fr = sample(SRC[f], cx, cy, z, rot, warp, scales)
    if whip > 0.03:
        kx = int(1 + whip * 140) | 1
        fr = cv2.blur(fr, (kx, 1))
    if f in EXT:
        fr = fr + flare(gt) * (1 - fr / 300.0)
    fr = fr * VIGNETTE
    if i in LAYERS:
        L = LAYERS[i]
        if lbl == "FINALE":
            al = smooth((t - 1.6) / 1.0); fr = fr * (1 - 0.25 * al); dy = 0
        elif lbl == "TITLE":
            al = smooth((t - 0.6) / 0.9) * (1 - smooth((t - (dur - 1.5)) / 0.7)); fr = fr * (1 - 0.45 * al); dy = 0
        else:
            al = smooth((t - 0.5) / 0.5) * (1 - smooth((t - (dur - 1.2)) / 0.5))
            fr = fr * (1 - 0.30 * al * GRAD_BOTTOM); dy = int((1 - al) * 25)
        if al > 0:
            Ls = np.roll(L, dy, axis=0) if dy else L
            A = Ls[..., 3:4] * al
            fr = fr * (1 - A) + Ls[..., :3] * 255 * A
    return fr


starts = []; t = 0
for s in SHOTS:
    starts.append(t); t += s[1] - XF
TOTAL = t + XF
NF = int(TOTAL * FPS)
print("total", TOTAL, file=sys.stderr)

RNG = None
if len(sys.argv) > 2 and sys.argv[2] == "range":
    RNG = (int(sys.argv[3]), min(int(sys.argv[4]), NF)); frames = None
else:
    frames = [int(a) for a in sys.argv[2:]] if len(sys.argv) > 2 else None
ff = None
if frames is None:
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
                           "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "medium",
                           "-crf", "18", "-pix_fmt", "yuv420p", OUT], stdin=subprocess.PIPE)


def frame_at(n):
    tt = n / FPS
    act = [i for i, st in enumerate(starts) if st <= tt < st + SHOTS[i][1]]
    if len(act) == 1:
        fr = shot_frame(act[0], tt - starts[act[0]], tt)
    else:
        i, j = act[0], act[-1]
        w = smooth((tt - starts[j]) / XF)
        fr = shot_frame(i, tt - starts[i], tt) * (1 - w) + shot_frame(j, tt - starts[j], tt) * w
    g = smooth(tt / 0.8) * (1 - smooth((tt - (TOTAL - 1.2)) / 1.2))
    return np.clip(fr * g, 0, 255).astype(np.uint8)


if frames is not None:
    for n in frames:
        Image.fromarray(frame_at(n)).resize((640, 360)).save(f"{S}/wf_{n}.png")
else:
    for n in (range(*RNG) if RNG else range(NF)):
        ff.stdin.write(frame_at(n).tobytes())
        if n % 150 == 0: print(n, "/", NF, file=sys.stderr)
    ff.stdin.close(); ff.wait()
    print("done", TOTAL)
