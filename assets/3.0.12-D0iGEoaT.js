const n=`---\r
version: 3.0.12\r
date: 2026-02-12\r
title: "Deaktiverte transkriber-knappen når ingen modell er valgt, med en nyttig hint"\r
source: 2bd4b7adaf35\r
---\r
\r
## New\r
\r
- 🛡️ Deaktiverte transkriber-knappen når ingen modell er valgt, med en nyttig hint\r
- ⬇️ Flyttet lenken for å laste ned modeller til toppen av innstillingene for enklere tilgang\r
\r
## Improved\r
\r
- 📋 Sona rapporterer nå versjon og commit-hash ved oppstart\r
\r
## Fixed\r
\r
- 🔧 Fikset krasj ved innlasting av modell for brukere med ikke-ASCII-brukernavn på Windows\r
- 🖥️ Grasiøs tilbakefall til CPU når Vulkan GPU-drivere mangler\r
- 🔍 Bedre feilmeldinger når sona krasjer under innlasting av modell\r
`;export{n as default};
