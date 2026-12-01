const e=`---\r
version: 3.1.6\r
date: 2026-08-28\r
title: "Im Transkript zurückscrollen, während es noch geschrieben wird"\r
source: 26448db6dadc\r
---\r
\r
## Improved\r
\r
- 📜 **Im Transkript zurückscrollen, während es noch geschrieben wird** — dem laufenden Text zu folgen ließ sich bisher nicht abschalten: Hochscrollen oder das Anklicken einer Zeile zum Abspielen schnappte beim nächsten Segment sofort wieder ans Ende zurück. Die Übergabe an den Leser hing an einem Scroll-Ereignis, das 700 ms lang nach jedem von Prosa selbst ausgelösten Scrollen ignoriert wurde, und jedes eintreffende Segment setzte dieses Zeitfenster zurück, sodass es sich während einer echten Transkription nie schloss. Das Folgen endet jetzt bei Gesten, die Sie tatsächlich selbst ausführen — Mausrad, Trackpad, Scrollbalken, Bild-nach-oben — und setzt wieder ein, sobald Sie zurück nach unten scrollen\r
\r
## Fixed\r
\r
- 🎥 **Google-Meet-Erkennung fragt jetzt nach der nötigen Berechtigung** — bereits in den Notizen zu 3.1.5 erwähnt, die Änderung landete aber erst kurz nach diesem Tag; das ist der erste Build, der sie enthält. Den Fenstertitel eines Browsers zu lesen erfordert unter macOS Bildschirmaufnahme, und Prosa prüfte darauf, ohne je danach zu fragen. Jetzt wird einmal danach gefragt, mit einem direkten Link zur Einstellungsseite, falls Sie ablehnen. Zoom und Teams brauchten das nie\r
`;export{e as default};
