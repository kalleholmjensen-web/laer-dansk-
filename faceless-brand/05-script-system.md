# 5. Manuskriptsystem

## Prompten (kopiér, og udfyld de tre felter)

```text
Write a 105-125 word Reel narration for "Wrong on Purpose" about [TOPIC], using only these checked facts: [FACTS]. The next episode is [NEXT].
Output only spoken sentences for an AI voice: no headers, labels, stage directions, emojis or symbols, numbers written as words, max 18 words per sentence.
Open by naming what looks wrong and telling the viewer not to fix it, then say what goes wrong if they do. Never hint at the reason yet.
Then say "And it gets stranger." and add a second odd detail that stays unexplained until near the end.
Prove the reason in two simple steps the viewer can picture or try, then reveal in one short, quotable line how the odd detail was the key.
End with exactly "Looks wrong. It's on purpose." Then show what looks wrong with [NEXT] in under 15 words, without explaining it, and finish with "Next time."
Tone: calm, dry, plain English for a 12-year-old. No hype and no "did you know". If the facts cannot support a step, say what is missing instead of inventing it.
```

`[FACTS]` er det vigtigste felt. Uden det finder AI selv på en forklaring, der lyder rigtig.

## Prøvekørsel

- **TOPIC:** Den bølgede havemur ("crinkle-crankle wall")
- **FACTS:** Kurverne holder muren oprejst uden støttepiller, selv når den kun er ét lag mursten tyk. En lige mur kræver normalt to lag. Den bølgede mur er længere, men kan bruge færre mursten ([Country Life](https://countrylife.co.uk/property/curious-questions-what-is-a-crinkle-crankle-wall-242562), [My Modern Met](https://mymodernmet.com/crinkle-crankle-walls/)).
- **NEXT:** Den flade bund på jetmotoren

**Resultat, klar til AI-stemmen:**

> This garden wall is wavy. Don't straighten it. Make it straight at this thickness, and a strong wind could push it over. And it gets stranger. The curves make the wall longer, yet it can use fewer bricks. Stand a sheet of paper on its edge. It falls. Now bend that paper into a wave. It stands on its own. The wall works the same way. Every curve braces the next, so a single layer of bricks can hold itself up. A straight wall usually needs two layers, or thick supports. The wave needs neither. So the longer wall is the one that saves bricks. Looks wrong. It's on purpose. Now look at this jet engine. Somebody flattened the bottom. Next time.

**Min vurdering:** Det holder. Papirforsøget er det stærkeste, fordi seeren selv kan prøve det. Det svageste sted er "a strong wind could push it over", som er almindelig fysik og ikke står i kilderne. Tjek det, eller brug: *"Make it straight at this thickness, and it needs extra support to stay up."*

## Hvis en prøve føles forkert

| Det føles … | Ret denne del af prompten |
|---|---|
| Som en skoletime | Tilføj: "Every fact must be something the viewer can see." |
| For hurtigt afsløret | Tilføj: "Do not use the words because, so that or designed to before the proof." |
| Fladt i midten | Problemet er emnet. Find en mærkeligere detalje, eller vælg et andet. |
| Som en robot | Tilføj: "Mix sentences of three to five words with longer ones." |
| For langt | Skær i beviset og aldrig i "And it gets stranger". |
| Ens hver uge | Behold første og sidste linje, men lad den anden sætning skifte mellem konsekvens, forsøg og udfordring. |

Ret kun én ting ad gangen, og kør samme emne igen. Så kan du se, hvad der virkede.
