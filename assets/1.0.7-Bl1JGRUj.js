const e=`---\r
version: 1.0.7\r
date: 2024-05-20\r
title: "„Not a number“-JS-Fehler in der Echtzeitvorschau behoben"\r
source: f9980f8a36d6\r
---\r
\r
## New\r
\r
- Design verbessert, indem der Dateiname im Audioplayer beim Hovern als Link angezeigt wird\r
- Protokolle unter \`Windows\` anzeigen, indem Folgendes in \`cmd.exe\` ausgeführt wird:\r
- Protokolle hinzugefügt, um zu prüfen, ob die CPU den \`f16c\`-Befehl unterstützt\r
- Crate \`showfile\` verwendet, um Dateien im Dateimanager als ausgewählt zu öffnen\r
- \`Nvidia\`-Binary hinzugefügt (1 Stunde in weniger als 5 Minuten transkribieren)\r
\r
## Fixed\r
\r
- „Not a number“-JS-Fehler in der Echtzeitvorschau behoben (danke @Ifan24 für den Bericht)\r
- Beim Öffnen der Einstellungen wird die Standard-Transkriptionssprache beibehalten, statt sie zu ändern\r
- Nicht-\`avx\`-Binary hinzugefügt, für den Fall eines Absturzes bei alten CPUs\r
`;export{e as default};
