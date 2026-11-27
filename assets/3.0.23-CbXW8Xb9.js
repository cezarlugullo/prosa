const e=`---\r
version: 3.0.23\r
date: 2026-07-15\r
title: "Fikset at Prosa og Sona ble værende åpne etter avslutning på Windows, noe som kunne holde GPU-minne opptatt og hindre omstart"\r
source: fdb412bf967c\r
---\r
\r
## New\r
\r
- 🧠 La til en Avansert-innstilling for å automatisk frigjøre inaktive transkripsjonsmodeller og løse ut RAM/VRAM; sett den til 0 for å holde modeller lastet\r
- ⏱️ Beskyttet aktive opplastinger, VAD, taleridentifikasjon og lange transkripsjoner mot frigjøring ved inaktivitet — nedtellingen starter først etter at behandlingen er ferdig\r
- 🌍 La til oversettelser for innstillingen for modell-inaktivitet på alle støttede språk\r
\r
## Improved\r
\r
- ⚡ Forbedret gjenbruk av modeller, slik at Sona hopper over å laste inn en modell som allerede er lastet og passer\r
- 🔄 Oppdaterte Sona til v0.3.5 med overvåking av foreldreprosessen på Windows og pålitelig opprydding av underprosesser\r
\r
## Fixed\r
\r
- 🪟 Fikset at Prosa og Sona ble værende åpne etter avslutning på Windows, noe som kunne holde GPU-minne opptatt og hindre omstart\r
`;export{e as default};
