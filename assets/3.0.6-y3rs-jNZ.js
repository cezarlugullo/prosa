const e=`---\r
version: 3.0.6\r
date: 2026-02-07\r
title: "Sona sidecar"\r
source: 093b4ae2731e\r
---\r
\r
## New\r
\r
- 🔁 Transcription plus fiable avec un flux HTTP local (compatible OpenAI, en streaming)\r
- 📡 Progression en direct + mises à jour des segments pendant la transcription\r
\r
## Improved\r
\r
- 🚀 Mise à niveau architecturale majeure : Prosa utilise désormais un **sidecar Sona** au lieu d'un processus whisper intégré à l'application\r
- 🧩 Meilleur support en ligne de commande (détection CLI et gestion de ffmpeg améliorées)\r
- ⚙️ Vous pouvez désormais voir l'adresse de l'API locale dans les Paramètres\r
\r
## Fixed\r
\r
- 🧠 Meilleure stabilité et isolation (moins de plantages, débogage plus facile)\r
- 🛠️ Builds plus stables sur toutes les plateformes (corrections Windows + Linux)\r
- 🕵️ Statistiques anonymes + meilleur suivi des erreurs (aide à détecter les problèmes plus vite)\r
`;export{e as default};
