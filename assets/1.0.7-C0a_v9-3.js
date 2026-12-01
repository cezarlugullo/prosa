const e=`---\r
version: 1.0.7\r
date: 2024-05-20\r
title: "Correction de l'erreur JS not a number dans l'aperçu en temps réel"\r
source: f9980f8a36d6\r
---\r
\r
## New\r
\r
- Amélioration du design en transformant le nom du fichier dans le lecteur audio en lien au survol\r
- Affichage des journaux sur \`Windows\` en exécutant ce qui suit dans \`cmd.exe\` :\r
- ajout de journaux pour vérifier si le cpu prend en charge l'instruction \`f16c\`\r
- utilisation de la crate \`showfile\` pour ouvrir les fichiers sélectionnés dans le gestionnaire de fichiers\r
- Ajout du binaire \`Nvidia\` (transcrit 1 heure en moins de 5 minutes)\r
\r
## Fixed\r
\r
- Correction de l'erreur JS not a number dans l'aperçu en temps réel (merci à @Ifan24 pour le signalement)\r
- Correction : à l'ouverture des paramètres, conserver la langue de transcription par défaut au lieu de la changer\r
- Ajout d'un binaire sans \`avx\` en cas de plantage sur les anciens CPU\r
`;export{e as default};
