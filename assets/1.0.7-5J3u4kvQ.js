const n=`---\r
version: 1.0.7\r
date: 2024-05-20\r
title: "Fikset «not a number»-JS-feil i sanntidsforhåndsvisning"\r
source: f9980f8a36d6\r
---\r
\r
## New\r
\r
- Forbedret design ved å gjøre filnavnet i lydspilleren til en lenke ved hover\r
- Vis logger på \`Windows\` ved å kjøre følgende i \`cmd.exe\`:\r
- la til logger for å sjekke om CPU-en støtter \`f16c\`-instruksjonen\r
- bruk kassen \`showfile\` for å åpne filer som valgt i filbehandleren\r
- La til \`Nvidia\`-binærfil (transkriber 1 time på under 5 minutter)\r
\r
## Fixed\r
\r
- Fikset «not a number»-JS-feil i sanntidsforhåndsvisning (Takk til @Ifan24 for rapporten)\r
- Fikset at standard transkripsjonsspråk endret seg i stedet for å beholdes ved åpning av innstillinger\r
- La til binærfil uten \`avx\` i tilfelle krasj på gammel CPU\r
`;export{n as default};
