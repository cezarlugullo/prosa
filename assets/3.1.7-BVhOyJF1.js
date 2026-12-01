const e=`---\r
version: 3.1.7\r
date: 2026-09-04\r
title: "Navngi talerne dine"\r
source: 1d484a56a2e2\r
---\r
\r
## New\r
\r
- 🗣️ **Navngi talerne dine** — klikk på en "Speaker 1"-etikett i en ferdig transkripsjon og skriv inn et navn. Det erstatter etiketten på hver linje til den taleren, på skjermen og i hver eksport (tekst, Markdown, HTML, SRT, VTT, PDF, DOCX; JSON beholder indeksen og legger til \`speakerName\`). Navn lagres med prosjektet, så de er der når du åpner det på nytt\r
- 🎯 **Sett en linje på riktig taler** — den samme popover-en flytter én linje til en annen taler, eller til en ny en. En kort linje som talergjenkjenning lot stå uten taler i det hele tatt, viser nå en stiplet plassholder slik at den kan tildeles en. Sona 0.6.2 tilordner nå også slike linjer til nærmeste talertur innen 1,5 sekunder, slik at langt færre kommer uten etikett i utgangspunktet\r
- 🔗 **Transkriber flere lenker på én gang** — lim inn en gruppe lenker i lenkeboksen, eller legg dem til én etter én med plussknappen, og de stiller seg opp i en liste under den. De lastes ned i tur og orden; en som feiler, hoppes over og listes opp til slutt, og resten går rett til transkripsjon. Boksen tømmes så snart kjøringen starter\r
\r
## Fixed\r
\r
- 🦜 **En Whisper-prompt blokkerer ikke lenger Parakeet eller Nemotron** — de motorene tar ingen prompt, og en lagret en fikk hver kjøring til å feile med "does not support text prompts". Prompten utelates nå fra forespørselen når den lastede modellen rapporterer at den ikke kan bruke den (oversettelsesbryteren også), slik at den forblir lagret for når du bytter tilbake til Whisper. Prompt-feltet i Innstillinger sier fra når den valgte modellen overser den\r
- 🪟 **Lenker med ikke-latinske titler feiler ikke lenger på Windows** — yt-dlp kan skrive ut bytes som ikke er UTF-8, og lesing av utdataen avbrøt hele nedlastingen ved den første. Takk til @mikemikimike (#1473)\r
`;export{e as default};
