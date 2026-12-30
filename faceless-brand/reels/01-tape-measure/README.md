# Reel 01: målebåndet

- **Video:** `wrong-on-purpose-01-tape-measure.mp4` (1080×1920, 30 fps, 40 sek.)
- **Cover:** `cover.png`

## Billedtekst

> Go wiggle the end of your tape measure. It's supposed to do that.
>
> The hook slides by exactly its own thickness, so inside and outside measurements both come out right.
>
> Send this to someone who "fixed" theirs.
>
> #design #tools #howthingswork #woodworking #diy

Slå Instagrams AI-mærkat til, fordi stemmen er AI-skabt.

## Sådan er den lavet

Speak: Kokoro, stemmen `af_heart` (Apache 2.0). Lydeffekter og tegninger er lavet fra bunden i koden. Ingen musik.
Skrift: Bricolage Grotesque (SIL Open Font License).

```bash
python voice.py <mappe med Kokoro-model> work   # speak + ordtider
python sound.py work                            # effekter og mix
node render.js work video                       # billeder
node render.js work cover cover.png
ffmpeg -i work/video.mp4 -i work/mix.wav -c:v copy -c:a aac -b:a 256k -movflags +faststart -shortest ud.mp4
```
