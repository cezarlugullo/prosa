const e=`---\r
version: 3.1.11\r
date: 2026-09-04\r
title: "Auto-Export: jedes Transkript landet dort, wo Sie es wollen"\r
source: cea7bdf138db\r
---\r
\r
## New\r
\r
- 📤 **Auto-Export** — einmal in Einstellungen → Transkription aktiviert, wird jedes Transkript sofort nach Abschluss geschrieben, in den gewählten Formaten (VTT, SRT, Text, Markdown, JSON, CSV, DOCX, PDF, HTML), neben jeder Aufnahme, im Projekte-Ordner oder in einem selbst gewählten Ordner. Bestehende Dateien bleiben erhalten, sofern kein Ersetzen gewünscht ist, und ein Aufnahmeordner, der nicht beschreibbar ist, weicht auf den Projekte-Ordner aus. Das bringt zurück, was die alte Stapelverarbeitungs-Seite konnte, für die ganze App\r
- 🏁 **Der Stapel-Moment** — beim Transkribieren mehrerer Dateien wird jetzt der Fortschritt über den ganzen Lauf mit Zeitschätzung angezeigt, und am Ende steht eine Karte mit der Anzahl exportierter, übersprungener oder fehlgeschlagener Dateien, mit einem Ordner-öffnen-Button, plus einer einzigen Desktop-Benachrichtigung für den ganzen Stapel. Jede Datei in der Liste zeigt, was sie erzeugt hat\r
- 🧭 **Export-Menü im Stapel** — aus dem Export-Button wird ein Menü mit Dieses Transkript exportieren, Alle fertigen exportieren für alles, was vor dem Einschalten von Auto-Export fertig wurde, und der Auto-Export-Einstellung. Dank an @LivingInternet für den Bericht (#1480)\r
\r
## Improved\r
\r
- 🌓 **Theme-Schalter** — eine Sonne und ein Mond in den Einstellungen statt eines Dropdowns\r
- 🗂️ **Jede Audiospur wird gehört** — eine Aufnahme mit mehreren Audiospuren (OBS, Discord, eine pro Sprecher) wurde bisher nur von einer Spur transkribiert; die übrigen werden jetzt eingemischt, sodass jeder Sprecher erscheint und die Engine keine Zeile mehr über Stille wiederholt, die sie nie hören sollte\r
\r
## Fixed\r
\r
- 🔁 **Minutenlang wiederholter Satz** — die Schleife, die bei Mehrspur-Aufnahmen gemeldet wurde, bei denen das Modell Stille auf einer ausgefallenen Spur hörte, während der Sprecher weiterredete, ist mit der Änderung oben verschwunden (#1518, #1505)\r
`;export{e as default};
