const r=`---\r
version: 2.5.1\r
date: 2024-08-29\r
title: "Forbedrede filnavn for opptak for bedre organisering"\r
source: 84c1178d871c\r
---\r
\r
## New\r
\r
- 📜 Lagrer dokumentasjonsfiler i \`docs\`-mappen som standard\r
- 🌐 La til støtte for spesielle språk i spesialmodeller via mønster i modellens filnavn\r
- 🚀 La til støtte for Vulkan SDK for eldre CPU-er\r
\r
## Improved\r
\r
- 🎤 Forbedrede filnavn for opptak for bedre organisering\r
- 🔄 Normaliserer lyd før transkripsjon for bedre nøyaktighet\r
- 🛠️ Forbedret logging for bedre feilsøking og sporing av saker\r
\r
## Fixed\r
\r
- 🔧 Oppdatert Tauri og fikset diverse pakkeproblemer\r
- 🔧 Fiks(windows): viser whisper.cpp-feil korrekt på Windows ved å omdirigere stdout/stderr/ eksperimentelt\r
- 🔧 Fiks(windows): bygger inn Vulkan-runtime-DLL-er\r
- 🔧 Fiks(linux): la til deb-pakker for Vulkan-runtime\r
`;export{r as default};
