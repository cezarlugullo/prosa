const e=`---\r
version: 2.5.1\r
date: 2024-08-29\r
title: "Amélioration des noms de fichiers d'enregistrement pour une meilleure organisation"\r
source: 84c1178d871c\r
---\r
\r
## New\r
\r
- 📜 Stockage par défaut des fichiers de documentation dans le dossier \`docs\`\r
- 🌐 Ajout de la prise en charge des langues spéciales dans les modèles spéciaux via le motif du nom de fichier du modèle\r
- 🚀 Ajout de la prise en charge du SDK Vulkan pour les anciens CPU\r
\r
## Improved\r
\r
- 🎤 Amélioration des noms de fichiers d'enregistrement pour une meilleure organisation\r
- 🔄 Normalisation de l'audio avant la transcription pour une meilleure précision\r
- 🛠️ Journalisation améliorée pour un meilleur débogage et suivi des problèmes\r
\r
## Fixed\r
\r
- 🔧 Mise à jour de Tauri et correction de divers problèmes de paquets\r
- 🔧 Correction (Windows) : affichage correct des erreurs de whisper.cpp sur Windows en redirigeant stdout/stderr / expérimental\r
- 🔧 Correction (Windows) : intégration des DLL du runtime Vulkan\r
- 🔧 Correction (Linux) : ajout des paquets deb du runtime Vulkan\r
`;export{e as default};
