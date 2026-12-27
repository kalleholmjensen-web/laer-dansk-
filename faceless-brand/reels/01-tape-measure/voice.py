"""Speak med Kokoro (Apache 2.0) + præcise ordtider fra modellens egne varigheder.
Brug: python voice.py <mappe med kokoro-v1.0.onnx og voices-v1.0.bin> <ud-mappe> [stemme]"""
import sys, json, os, numpy as np, onnx, onnxruntime as ort, soundfile as sf
import kokoro_onnx
M, OUT = sys.argv[1], sys.argv[2]; VOICE = sys.argv[3] if len(sys.argv) > 3 else "af_heart"
SR = 24000; SPEED = 0.93
# (scene, tekst, pause efter i sekunder)
LINES = [
 ("loose",  "Your tape measure is loose. Don't fix it.", .45),
 ("glue",   "Glue that hook down, and half your measurements go wrong.", .75),
 ("short",  "And it gets stranger. The first inch isn't even a full inch.", 1.0),
 ("pull",   "Hook it over a board and pull. The hook slides out, so you measure from its inside face.", 1.05),
 ("push",   "Now push it against a wall. The hook slides in, so you measure from its outside face.", 1.05),
 ("fill",   "The difference is exactly how thick the metal is. And that's the bit missing from the first inch. The hook fills the gap.", 1.15),
 ("sign",   "Looks wrong. It's on purpose.", .6),
 ("next",   "Now look at this garden wall. Somebody built it wavy, and not for looks. Next time.", 1.1),
]
p2 = os.path.join(M, "dur.onnx")
if not os.path.exists(p2):
    m = onnx.load(os.path.join(M, "kokoro-v1.0.onnx"))
    m.graph.output.append(onnx.helper.make_empty_tensor_value_info("/encoder/Clip_output_0"))
    onnx.save(m, p2)
k = kokoro_onnx.Kokoro(os.path.join(M, "kokoro-v1.0.onnx"), os.path.join(M, "voices-v1.0.bin"))
s = ort.InferenceSession(p2); style = k.get_voice_style(VOICE)
audio, words, scenes, t = [np.zeros(int(.08*SR), np.float32)], [], [], .08
for scene, text, pause in LINES:
    ph = k.tokenizer.phonemize(text, "en-us").replace("fɹʌmðə", "fɹʌm ðə"); tok = k.tokenizer.tokenize(ph)
    a, d = s.run(None, {"tokens": np.array([[0, *tok, 0]], np.int64), "style": np.array(style[len(tok)], np.float32).reshape(1, 256),
                        "speed": np.array([SPEED], np.float32)})
    a, d = a.reshape(-1), d.reshape(-1); sec = len(a)/SR/d.sum()
    cum = np.concatenate([[0], np.cumsum(d)])*sec
    kept = [c for c in ph if c in k.tokenizer.vocab]; assert len(kept) == len(tok)
    groups, cur = [], []
    for i, c in enumerate(kept):
        if c == " ":
            if cur: groups.append(cur); cur = []
        else: cur.append(i)
    if cur: groups.append(cur)
    ws = text.split()
    if len(groups) != len(ws): print("MISMATCH", scene, len(ws), len(groups), ph)
    # trim stilhed i enderne
    e = np.where(np.abs(a) > .008)[0]; i0 = max(0, e[0]-int(.03*SR)); i1 = min(len(a), e[-1]+int(.09*SR)); a = a[i0:i1]
    f = int(.012*SR); a[:f] *= np.linspace(0,1,f); a[-f:] *= np.linspace(1,0,f)
    start = t
    for w, g in zip(ws, groups):
        core = [i for i in g if kept[i] not in ".,;:!?"] or g
        words.append(dict(w=w, s=round(t+cum[core[0]+1]-i0/SR,3), e=round(t+cum[core[-1]+2]-i0/SR,3), scene=scene))
    audio += [a, np.zeros(int(pause*SR), np.float32)]; t += len(a)/SR + int(pause*SR)/SR
    scenes.append(dict(id=scene, s=round(start,3), e=round(t,3)))
sf.write(os.path.join(OUT, "voice.wav"), np.concatenate(audio), SR)
json.dump(dict(dur=round(t,3), scenes=scenes, words=words), open(os.path.join(OUT, "timing.json"), "w"), indent=0)
print("dur", t); [print(x) for x in scenes]
print(" ".join(f"{w['w']}@{w['s']:.2f}" for w in words))
