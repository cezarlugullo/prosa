const e=`---\r
version: 3.0.23\r
date: 2026-07-15\r
title: "Correction de Prosa et Sona qui restaient ouverts après avoir quitté sous Windows, ce qui pouvait occuper la mémoire GPU et empêcher de relancer l'application"\r
source: fdb412bf967c\r
---\r
\r
## New\r
\r
- 🧠 Ajout d'un réglage avancé pour décharger automatiquement les modèles de transcription inactifs et libérer la RAM/VRAM ; réglez-le sur 0 pour garder les modèles chargés\r
- ⏱️ Protection des envois actifs, de la VAD, de la diarisation et des transcriptions longues contre le déchargement pour inactivité — le délai ne commence qu'une fois le traitement terminé\r
- 🌍 Ajout des traductions du réglage d'inactivité des modèles dans toutes les langues prises en charge\r
\r
## Improved\r
\r
- ⚡ Amélioration de la réutilisation des modèles pour que Sona évite de recharger un modèle correspondant déjà chargé\r
- 🔄 Mise à jour de Sona en v0.3.5 avec surveillance du processus parent sous Windows et nettoyage fiable des processus enfants\r
\r
## Fixed\r
\r
- 🪟 Correction de Prosa et Sona qui restaient ouverts après avoir quitté sous Windows, ce qui pouvait occuper la mémoire GPU et empêcher de relancer l'application\r
`;export{e as default};
