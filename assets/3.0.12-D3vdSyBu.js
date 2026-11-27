const e=`---\r
version: 3.0.12\r
date: 2026-02-12\r
title: "Transkribieren-Schaltfläche deaktiviert, wenn kein Modell ausgewählt ist, mit hilfreichem Hinweis"\r
source: 2bd4b7adaf35\r
---\r
\r
## New\r
\r
- 🛡️ Die Transkribieren-Schaltfläche wird deaktiviert, wenn kein Modell ausgewählt ist, mit einem hilfreichen Hinweis\r
- ⬇️ Der Link zum Herunterladen von Modellen wurde an den Anfang der Einstellungen verschoben, für leichteren Zugriff\r
\r
## Improved\r
\r
- 📋 Sona meldet beim Start jetzt Version und Commit-Hash\r
\r
## Fixed\r
\r
- 🔧 Absturz beim Laden von Modellen für Nutzer mit Nicht-ASCII-Benutzernamen unter Windows behoben\r
- 🖥️ Sanfter Rückfall auf die CPU, wenn Vulkan-GPU-Treiber fehlen\r
- 🔍 Bessere Fehlermeldungen, wenn Sona beim Laden eines Modells abstürzt\r
`;export{e as default};
