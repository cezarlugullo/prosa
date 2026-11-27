const e=`---\r
version: 3.1.0\r
date: 2026-08-21\r
title: "Die ganze App um einen Drop-to-Transcribe-Bildschirm neu gestaltet, mit durchsuchbarer Seitenleiste"\r
source: 0cac225daafc\r
---\r
\r
## New\r
\r
- 🎨 Die ganze App wurde um einen einzigen Drop-to-Transcribe-Bildschirm neu gestaltet, mit einer Seitenleiste für zuletzt verwendete Aufnahmen, die sich in der Größe ändern und durchsuchen lässt\r
- ✍️ Die Transkript-Bearbeitung wurde neu gebaut: ein Klick irgendwo auf eine Zeile setzt den Cursor genau dorthin, Enter/Tab/Pfeiltasten bewegen sich zwischen Zeilen, Escape macht die Änderung rückgängig\r
- 🎧 Die gerade gesprochene Zeile wird während der Wiedergabe hervorgehoben, die Ansicht folgt automatisch, und ein Klick auf einen Zeitstempel spielt von dort ab\r
- 👀 Neue Ansichtsoptionen für das Transkript — Textgröße, Zeitstempel, Sprecherlabels und Textrichtung\r
- 📂 Ein einziger Dateiauswahl-Dialog nimmt unter macOS Dateien und Ordner zusammen entgegen, und Ordner funktionieren überall weiterhin per Drag-and-Drop\r
- ⌨️ Der globale Diktat-Kurzbefehl wird durch Drücken der Tasten festgelegt, mit fertigen Kombinationen für die, die macOS reserviert\r
- 🔔 Optional „Im Tray weiterlaufen lassen“: Schließen des Fensters lässt Prosa für globales Diktat weiterlaufen, standardmäßig deaktiviert (danke @eggie04)\r
- ⚙️ Einstellungen wurden aus dem Browser-Speicher in eine bearbeitbare app_config.json verschoben — Agenten und Menschen können sie lesen und ändern, und Prosa übernimmt die Änderung sofort\r
- 🔢 Jedes Zahlenfeld in den Einstellungen wurde zu einem Stepper, den man gedrückt halten, in den man tippen oder den man zurücksetzen kann, mit ausgeschriebenem „Nie“ und „Automatisch“\r
- 🌍 Tschechisch (danke @feretCZ), Bulgarisch und Deutsch (danke @nimdassdev) hinzugefügt; alle 22 Sprachen sind vollständig\r
\r
## Improved\r
\r
- 🤖 KI-Zusammenfassungen laufen jetzt aus dem Hauptfenster: automatisch nach einer Transkription, wenn aktiviert, oder auf Wunsch über das KI-Menü des Transkripts, gerendert als Markdown und mit dem Transkript gespeichert\r
- 🔁 Erneutes Transkribieren aus der Seitenleiste fragt jetzt zuerst nach Sprache, Modell und Optionen\r
- 🆙 Ein wartendes Update wird jetzt am Seitenleisten-Schalter angezeigt, statt sich in einem Menü zu verstecken\r
\r
## Fixed\r
\r
- 🔤 Großgeschriebene Dateiendungen wurden nicht mehr ignoriert, sodass ein Ordner mit .MP3-Dateien nicht mehr leer erscheint (danke @plmelancon)\r
- 🐛 Fehlerberichte aus der App kommen jetzt mit dem tatsächlichen Fehler im Titel an statt mit „App reports bug“\r
- ↔️ RTL-Korrekturen überall: die Seitenleiste bleibt auf der linken Seite des Fensters, die Player-Zeitleiste zieht in die richtige Richtung, und Tastenkombinationen werden von links nach rechts gelesen\r
`;export{e as default};
