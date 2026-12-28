# Reel 08: Vinger, der bøjer

`wrong-on-purpose-08-bending-wings.mp4`, ca. 22 s, 1080×1920, stemme og effekter, ingen musik. Cover: `cover.png`.
Første reel i realistisk 3D: billederne er renderet i Blender (Cycles) med 24 billeder i sekundet.

## Instagram

> These airplane wings are bending. Don't make them stiff. ✈️
>
> A wing that bends takes some of the bumps, so you don't feel all of them. In one test, Boeing bent the wings of a 787 up by about 25 feet. They held.
>
> 👇 Window seat or aisle?
>
> Send this to someone who hates turbulence.
>
> #wrongonpurpose #aviation #airplane #engineering #didyouknow

**Fastgjort kommentar:** The 25 feet (7.6 m) comes from Boeing's 2010 test of the 787 on the ground, at 150% of the highest load expected in service. On a normal flight the wings bend much less. The movement here is exaggerated.

**Alt-tekst:** Realistic 3D animation of an airplane wing bending up and down, seen through a cabin window. In a test hangar the wing is pulled up 25 feet, about as high as the two-story house next to it.

## YouTube Shorts

**Titel:** Who Bent This Airplane Wing?

**Beskrivelse:** Airplane wings are built to bend, and one test pulled them up about 25 feet. Looks wrong. It's on purpose. #shorts #aviation #engineering

## Fakta og kilder

- 787-testen i 2010, ca. 25 fod (7,6 m) ved 150 % af den højeste forventede belastning: [Boeing](https://boeing.mediaroom.com/2010-03-28-Boeing-Completes-Ultimate-Load-Wing-Test-on-787), [New Atlas](https://newatlas.com/787-dreamliner-completes-ultimate-load-test/14663).
- En stiv vinge sender stødene videre til flyet: [Airways](https://airwaysmag.com/new-post/how-aircraft-are-built-to-bend), [SlashGear](https://www.slashgear.com/1921313/why-do-airplane-wings-bend-so-much-and-how-far-can-they-go-commercial-jet).
- Huset i billedet er 25 fod højt. Rigtige toetagers huse varierer.
- Flyet er tegnet fra bunden og er ikke et bestemt selskab eller en bestemt model. Kilderne er læst som søgeresuméer, ikke i fuld tekst.

## Sådan bygges den

`blender/sky.py` laver himlen, `blender/film.py <scene> alle 720 12 <mappe>` renderer hver scene, og `scene.js` lægger tekst ovenpå. Kræver `pip install bpy` og miljøvariablen `W8` (arbejdsmappe med `timing.json`).

Kendt fejl: i scenen `bil` kan stangen i fjederen blive helt sort i enkelte billeder (200, 210, 220, 230), når hele scenen renderes i ét stræk. Render dem igen hver for sig: `film.py bil <brøk 0-1> …`, hvor brøken er (billede − 194) / 36.
