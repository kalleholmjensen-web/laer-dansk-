# Reel 02: den bølgede mur

- **Video:** `wrong-on-purpose-02-wavy-wall.mp4` (1080×1920, 30 fps, 41 sek.)
- **Cover:** `cover.png`

## Tekst til opslaget

> Someone built this wall wavy, and it wasn't for looks.
>
> A straight wall this thin needs a second layer or thick supports. The curves do that job instead. So the longer wall uses fewer bricks.
>
> Try the paper trick, then send this to someone who'd call it a mistake. 👀
>
> Follow @wrongonpurpose for more things that look like mistakes.
>
> #howthingswork #architecture #engineering #design #bricks

**Fastgjort kommentar:** They're called crinkle-crankle walls. Ever seen one in real life?

**Alt-tekst:** Illustration of a red brick garden wall built in a wavy line.

Slå Instagrams AI-mærkat til, fordi stemmen er AI-skabt.

## Fakta og kilder

- Bølgeformen giver større stivhed og modstår vandrette kræfter bedre: [Princeton](https://collaborate.princeton.edu/en/publications/structural-behaviour-ofenglish-serpentine-walls-forarchitectural-/), [Wikipedia](https://en.wikipedia.org/wiki/Crinkle_crankle_wall)
- Færre mursten trods længere mur: [My Modern Met](https://mymodernmet.com/crinkle-crankle-walls/)
- **448 mod 288 sten** er talt på de to tegnede mure: samme strækning og højde, lige mur i to lag mod bølget mur i ét. Tallet gælder ikke alle mure.
- Faldet er en fysiksimulering til illustration, ikke en beregning af en rigtig mur.

## Sådan er den lavet

```bash
python common/voice.py <kokoro-mappe> work af_heart 02-wavy-wall/script.json 0.98
python 02-wavy-wall/sound.py work
(cd work && npm i three @dimforge/rapier3d-compat esbuild)
node common/render.js 02-wavy-wall work video
node common/render.js 02-wavy-wall work cover 02-wavy-wall/cover.png
ffmpeg -i work/video.mp4 -i work/mix.wav -c:v copy -c:a aac -b:a 256k -movflags +faststart -shortest ud.mp4
```
