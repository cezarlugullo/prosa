const r=`---\r
version: 2.0.0\r
date: 2024-05-29\r
title: "Versions pour les cartes graphiques NVIDIA et les anciens processeurs"\r
source: 6515673c9b7f\r
---\r
\r
## New\r
\r
- Ajout de \`Nvidia\` aux versions publiées\r
- Ajout d'une version pour les anciens CPU\r
\r
## Improved\r
\r
- Activation du framework \`metal\` sur \`macOS\` pour le \`GPU\` et amélioration de la vitesse d'environ \`~40%\`\r
- Mise à jour vers \`whisper.cpp\` version \`1.6.2\`\r
\r
## Fixed\r
\r
- si le \`CPU\` n'est pas pris en charge - afficher un message d'erreur et ouvrir une \`URL\` pour la correction sur \`Windows\`\r
`;export{r as default};
