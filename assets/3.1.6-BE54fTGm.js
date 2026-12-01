const e=`---\r
version: 3.1.6\r
date: 2026-08-28\r
title: "Remontez dans une transcription pendant qu'elle s'écrit encore"\r
source: 26448db6dadc\r
---\r
\r
## Improved\r
\r
- 📜 **Remontez dans une transcription pendant qu'elle s'écrit encore** — suivre le texte en direct était jusqu'ici impossible à quitter : remonter, ou cliquer sur une ligne pour la lire, vous ramenait aussitôt à la fin dès le segment suivant. Le passage de relais au lecteur reposait sur un événement de défilement ignoré pendant 700 ms après tout défilement provoqué par Prosa lui-même, et chaque segment reçu réinitialisait cette fenêtre, si bien qu'elle ne se refermait jamais pendant une vraie transcription. Le suivi automatique s'arrête désormais sur les gestes que vous faites réellement — molette, pavé tactile, barre de défilement, Page précédente — et reprend quand vous redescendez tout en bas\r
\r
## Fixed\r
\r
- 🎥 **La détection de Google Meet demande la permission dont elle a besoin** — annoncée dans les notes de la 3.1.5, mais le changement est arrivé juste après ce tag ; c'est la première version qui l'inclut vraiment. Lire le titre de fenêtre d'un navigateur nécessite l'Enregistrement d'écran sur macOS, et Prosa vérifiait cette permission sans jamais la demander. Elle la demande désormais une fois et renvoie directement au volet de réglages en cas de refus. Zoom et Teams n'en ont jamais eu besoin\r
`;export{e as default};
