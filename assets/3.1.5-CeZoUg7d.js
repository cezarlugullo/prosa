const e=`---\r
version: 3.1.5\r
date: 2026-08-27\r
title: "PDF-Export ist ein echtes PDF"\r
source: 6d3cdbefc973\r
---\r
\r
## New\r
\r
- 🎛️ **Der Export-Dialog merkt sich Sie** — Format, Inhalt, Theme und beide Schalter bleiben erhalten, statt sich bei jedem Öffnen zurückzusetzen, und das ganze Panel wurde um eine einheitliche Zeile herum neu gebaut: neun einzeilige Formate, eine Hell/Dunkel-Wahl für die Datei selbst und eine einmalige Übersteuerung der Textrichtung\r
- 📝 **Word-Dokumente sind für Papier ausgelegt** — eine echte Schriftart, die Hebräisch und Arabisch abdeckt, eine ordentliche Typoskala, Sprecherlabels, die bei einem Seitenumbruch bei ihrer Zeile bleiben, und keine dunkle Seite mehr. Ihre Zeitstempel lesen sich wieder vorwärts\r
- 📜 **Eine lange Liste von Aufnahmen scrollt flüssig** — die Seitenleiste rendert nur die sichtbaren Zeilen, sodass hunderte Projekte so viel kosten wie früher zehn\r
- 🗑️ **Alle Projekte auf einmal löschen** — \`Einstellungen → Transkription\`, unter dem Projekte-Ordner\r
- 🌍 Übersetzungen in allen 21 Sprachen vervollständigt, einschließlich der Transkriptionssprachen-Listen auf Türkisch und Schwedisch, die fast vollständig auf Englisch waren\r
- 🖥️ **Auf der CPU transkribieren** — eine neue Einstellung unter \`Einstellungen → Modelle\` für Rechner, deren GPU-Treiber abstürzt. Die Engine unterstützte das schon immer; es war nur nirgends zugänglich\r
\r
## Improved\r
\r
- 🤝 **Meetings werden in etwa einer Sekunde erkannt** — der Erkenner wartete bei jeder Änderung eine fünf Sekunden lange Verzögerung ab, sodass ein bereits laufender Anruf über den größten Teil eines Satzes unsichtbar blieb. Auch das Beenden eines Anrufs löscht den Hinweis jetzt umgehend, und die Fenster- und Prozess-Scans, auf die sich das stützt, wurden günstiger statt häufiger\r
- ⚡ **Die Transkriptions-Engine zieht dieselben Samples wie whisper.cpp** — sona v0.6.1, was auch die Ausgabe stabilisiert: dasselbe Audio wird jetzt beim zweiten Mal identisch transkribiert, statt wie zuvor abzuweichen. Metal unter macOS, Vulkan unter Linux und Windows\r
\r
## Fixed\r
\r
- 📄 **PDF-Export ist ein echtes PDF** — bisher steuerte er den System-Druckdialog an, der unter macOS zurückkehrte, bevor der Auftrag gespoolt war, und dem Drucker eine leere Seite übergab. Prosa erzeugt die Datei jetzt direkt: markierbarer Text, eingebettete Schriftarten, Seitenzahlen und Seiten, die von selbst umbrechen\r
- ✡️ **Hebräische und arabische Exporte lesen sich in der richtigen Richtung** — die vorige PDF-Engine hatte überhaupt keine Unterstützung für bidirektionalen Text: sie legte pro Zeile eine Richtung fest und drehte jedes Glyph darin um, englische Wörter und Zahlen eingeschlossen, sodass ein hebräisches Transkript rückwärts erschien. Jeder Export wird jetzt vor der Auslieferung gegen den Unicode-Algorithmus geprüft\r
- 🎥 **Google-Meet-Erkennung fragt jetzt nach der nötigen Berechtigung** — den Fenstertitel eines Browsers zu lesen erfordert unter macOS Bildschirmaufnahme, und Prosa prüfte darauf, ohne je danach zu fragen. Jetzt wird einmal danach gefragt, mit einem direkten Link zur Einstellungsseite, falls Sie ablehnen. Zoom und Teams brauchten das nie\r
`;export{e as default};
