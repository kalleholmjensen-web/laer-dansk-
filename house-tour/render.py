import math, subprocess, sys
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter, ImageDraw, ImageFont

S = "/tmp/claude-0/s/989754028245/scratchpad"
W, H, FPS = 1920, 1080, 30
XF = 0.7  # crossfade seconds
FONT_B = "/usr/share/fonts/opentype/inter/Inter-SemiBold.otf"
FONT_L = "/usr/share/fonts/opentype/inter/Inter-Light.otf"
FONT_D = "/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf"
SAND = (232, 213, 176)

# (file, dur, start(cx,cy,z,rot), end, label, sublabel, exterior)
SHOTS = [
    ("1a7d1f97", 5.6, (0.50, 0.48, 1.00, -2.0), (0.45, 0.36, 1.55, 1.5), None, None, True),
    ("5d8f9f7f", 4.4, (0.45, 0.50, 1.10, -7.0), (0.40, 0.55, 1.30, 5.0), "Grund", "816 m²", True),
    ("eece5b9e", 4.4, (0.62, 0.56, 1.05, 0.8), (0.40, 0.46, 1.32, -0.5), "Indkørsel & carport", None, True),
    ("9a1debf7", 4.4, (0.32, 0.55, 1.18, 2.0), (0.62, 0.50, 1.18, -2.0), "Haven", None, True),
    ("1273b28b", 4.2, (0.50, 0.62, 1.00, 0.0), (0.62, 0.54, 1.75, 0.0), "Terrasse", None, True),
    ("a6616bc1", 4.4, (0.50, 0.48, 1.40, 0.0), (0.50, 0.52, 1.05, 0.0), "Stue", "Lys og højt til loftet", False),
    ("13e26dd9", 4.2, (0.32, 0.55, 1.18, 0.0), (0.66, 0.55, 1.18, 0.0), None, None, False),
    ("32d731ed", 4.2, (0.50, 0.56, 1.00, 0.0), (0.56, 0.45, 1.32, 0.0), None, None, False),
    ("606b0ca9", 4.4, (0.50, 0.62, 1.00, 0.0), (0.62, 0.45, 1.32, 0.0), "Køkken-alrum", "Ovenlys og åben planløsning", False),
    ("c962e61b", 4.2, (0.50, 0.66, 1.10, 0.0), (0.50, 0.36, 1.10, 0.0), None, None, False),
    ("691b5804", 4.2, (0.40, 0.50, 1.05, 0.0), (0.56, 0.48, 1.32, 0.0), None, None, False),
    ("4faf1099", 4.2, (0.50, 0.60, 1.00, 0.0), (0.30, 0.48, 1.45, 0.0), None, None, False),
    ("558df4f0", 4.4, (0.50, 0.62, 1.00, 0.0), (0.50, 0.44, 1.30, 0.0), "Soveværelse", None, False),
    ("1353838d", 4.2, (0.66, 0.50, 1.15, 0.0), (0.34, 0.50, 1.15, 0.0), "Værelse / kontor", None, False),
    ("85026d40", 4.2, (0.45, 0.56, 1.00, 0.0), (0.52, 0.48, 1.30, 0.0), "Værelse", None, False),
    ("23afc577", 4.4, (0.66, 0.50, 1.20, 0.0), (0.40, 0.50, 1.20, 0.0), "Badeværelse", None, False),
    ("1a7d1f97", 7.5, (0.45, 0.36, 1.65, 2.0), (0.50, 0.50, 1.00, -2.0), "FINALE", None, True),
]


def grade(im, ext):
    im = im.convert("RGB")
    im = ImageEnhance.Color(im).enhance(1.18 if ext else 1.10)
    im = ImageEnhance.Contrast(im).enhance(1.07)
    im = ImageEnhance.Brightness(im).enhance(1.03)
    a = np.asarray(im).astype(np.float32)
    a[..., 0] *= 1.025; a[..., 2] *= 0.975  # warm
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
    return im.filter(ImageFilter.UnsharpMask(radius=2.2, percent=70, threshold=2))


SRC = {}
for s in SHOTS:
    if s[0] not in SRC:
        SRC[s[0]] = grade(Image.open(f"{S}/crops/{s[0]}.png"), s[6])


def ease(p):
    return 0.55 * p + 0.45 * (0.5 - 0.5 * math.cos(math.pi * p))


def cam_frame(img, cx, cy, z, rot):
    sw, sh = img.size
    r = math.radians(rot)
    c, s = abs(math.cos(r)), abs(math.sin(r))
    while True:
        hw = sw / (2 * z); hh = hw * H / W
        ex = c * hw + s * hh; ey = s * hw + c * hh
        if ex <= sw / 2 and ey <= sh / 2:
            break
        z *= 1.01
    X = min(max(cx * sw, ex), sw - ex)
    Y = min(max(cy * sh, ey), sh - ey)
    k = (sw / z) / W
    cr, sr = math.cos(r), math.sin(r)
    a, b = cr * k, -sr * k
    d, e = sr * k, cr * k
    cc = X - a * W / 2 - b * H / 2
    f = Y - d * W / 2 - e * H / 2
    return img.transform((W, H), Image.AFFINE, (a, b, cc, d, e, f), resample=Image.BICUBIC)


# static overlays
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
rr = np.sqrt(((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2)
VIGNETTE = (1 - 0.28 * np.clip(rr - 0.45, 0, 1) ** 1.6)[..., None]
GRAD_BOTTOM = np.clip((yy - H * 0.55) / (H * 0.45), 0, 1)[..., None] ** 1.5


def flare(t):
    fx = W * (0.80 - 0.10 * math.sin(t * 0.35)); fy = H * (0.05 + 0.03 * math.sin(t * 0.5))
    d = np.sqrt((xx - fx) ** 2 + (yy - fy) ** 2) / (W * 0.55)
    g = np.exp(-d * d * 3.2) * 0.22
    return g[..., None] * np.array([255, 225, 180], np.float32)


def text_layer(draw_fn):
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw_fn(ImageDraw.Draw(im))
    sh = im.split()[3].filter(ImageFilter.GaussianBlur(6))
    shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0)); shadow.putalpha(sh.point(lambda v: int(v * 0.55)))
    return np.asarray(Image.alpha_composite(shadow, im)).astype(np.float32) / 255.0


def label_layer(lbl, sub):
    def fn(dr):
        x, y = 110, H - 190
        dr.rectangle([x, y + 8, x + 4, y + (110 if sub else 62)], fill=SAND + (255,))
        dr.text((x + 30, y), lbl.upper(), font=ImageFont.truetype(FONT_B, 54), fill=(255, 255, 255, 255))
        if sub:
            dr.text((x + 32, y + 72), sub, font=ImageFont.truetype(FONT_L, 34), fill=SAND + (255,))
    return text_layer(fn)


def ctext(dr, y, txt, font, fill):
    w = dr.textlength(txt, font=font); dr.text(((W - w) / 2, y), txt, font=font, fill=fill)


def title_layer():
    def fn(dr):
        ctext(dr, 330, "TIL SALG  ·  FREDERICIA", ImageFont.truetype(FONT_B, 30), SAND + (255,))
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
            col, row = i % 2, i // 2
            x0 = 480 + col * 500; y0 = 530 + row * 80
            dr.text((x0, y0), k, font=f, fill=(220, 220, 220, 255))
            dr.text((x0 + 450 - dr.textlength(v, font=fb), y0), v, font=fb, fill=(255, 255, 255, 255))
    return text_layer(fn)


LAYERS = {}
for i, s in enumerate(SHOTS):
    if i == 0:
        LAYERS[i] = title_layer()
    elif s[4] == "FINALE":
        LAYERS[i] = finale_layer()
    elif s[4]:
        LAYERS[i] = label_layer(s[4], s[5])


def smooth(x):
    x = min(max(x, 0), 1); return x * x * (3 - 2 * x)


def shot_frame(i, t):
    f, dur, a, b, lbl, sub, ext = SHOTS[i]
    p = ease(min(max(t / dur, 0), 1))
    cam = [a[j] + (b[j] - a[j]) * p for j in range(4)]
    fr = np.asarray(cam_frame(SRC[f], *cam)).astype(np.float32)
    if ext:
        fr = fr + flare(t + i * 3) * (1 - fr / 300.0)
    fr = fr * VIGNETTE
    if i in LAYERS:
        L = LAYERS[i]
        if lbl == "FINALE":
            al = smooth((t - 1.6) / 1.0)
            fr = fr * (1 - 0.25 * al)
        elif i == 0:
            al = smooth((t - 0.6) / 0.9) * (1 - smooth((t - (dur - 1.6)) / 0.8))
        else:
            al = smooth((t - 0.6) / 0.6) * (1 - smooth((t - (dur - 1.3)) / 0.5))
            fr = fr * (1 - 0.35 * al * GRAD_BOTTOM)
        if i == 0:
            fr = fr * (1 - 0.45 * al)
        if al > 0:
            # slide-up for labels
            dy = int((1 - al) * 25) if lbl != "FINALE" else 0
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

ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
                       "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "medium",
                       "-crf", "18", "-pix_fmt", "yuv420p", f"{S}/video_noaudio.mp4"], stdin=subprocess.PIPE)
for n in range(NF):
    tt = n / FPS
    act = [i for i, st in enumerate(starts) if st <= tt < st + SHOTS[i][1]]
    if len(act) == 1:
        fr = shot_frame(act[0], tt - starts[act[0]])
    else:
        i, j = act[0], act[-1]
        w = smooth((tt - starts[j]) / XF)
        fr = shot_frame(i, tt - starts[i]) * (1 - w) + shot_frame(j, tt - starts[j]) * w
    # global fade in/out
    g = smooth(tt / 0.8) * (1 - smooth((tt - (TOTAL - 1.2)) / 1.2))
    fr = fr * g
    ff.stdin.write(np.clip(fr, 0, 255).astype(np.uint8).tobytes())
    if n % 150 == 0:
        print(n, "/", NF, file=sys.stderr)
ff.stdin.close(); ff.wait()
print("done", TOTAL)
