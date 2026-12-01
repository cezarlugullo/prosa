const e=`---\r
version: 2.5.1\r
date: 2024-08-29\r
title: "Aufnahme-Dateinamen verbessert, für bessere Organisation"\r
source: 84c1178d871c\r
---\r
\r
## New\r
\r
- 📜 Dokumentationsdateien werden standardmäßig im \`docs\`-Ordner gespeichert\r
- 🌐 Unterstützung für spezielle Sprachen in speziellen Modellen anhand des Modell-Dateinamensmusters hinzugefügt\r
- 🚀 Vulkan-SDK-Unterstützung für ältere CPUs hinzugefügt\r
\r
## Improved\r
\r
- 🎤 Aufnahme-Dateinamen verbessert, für bessere Organisation\r
- 🔄 Audio wird vor der Transkription normalisiert, für höhere Genauigkeit\r
- 🛠️ Protokollierung verbessert, für einfacheres Debugging und Fehler-Tracking\r
\r
## Fixed\r
\r
- 🔧 Tauri aktualisiert und verschiedene Paketprobleme behoben\r
- 🔧 Fix(windows): whisper.cpp-Fehler unter Windows korrekt anzeigen, durch Umleiten von stdout/stderr / experimentell\r
- 🔧 Fix(windows): Vulkan-Runtime-DLLs eingebettet\r
- 🔧 Fix(linux): Vulkan-Runtime-deb-Pakete hinzugefügt\r
`;export{e as default};
