const e=`---\r
version: 2.0.4\r
date: 2024-06-19\r
title: "Interception des panics de whisper.cpp au lieu de planter"\r
source: 3601004c36e7\r
---\r
\r
## New\r
\r
- 🛠️ Interception des panics de whisper.cpp au lieu de planter\r
- 🎨 Jolie version de l'application affichée dans les paramètres en bas, avec des étiquettes nvidia / ancien cpu (merci à @josemoura212 pour la suggestion !)\r
- 🔗 Ajout des liens profonds. vous pouvez ajouter un lien \`prosa://download?url=<any model url>\` sur votre site web pour permettre aux utilisateurs de Prosa de télécharger des modèles !\r
\r
## Fixed\r
\r
- 🛠 Correction de l'export par lots en json (merci à @DArlund pour le signalement !)\r
`;export{e as default};
