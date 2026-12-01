const e=`---\r
version: 3.2.0\r
date: 2026-09-04\r
title: "KI-Assistent: Zusammenfassungen im Stream und ein Transkript, das man fragen kann"\r
source: 6db9db9685a4\r
---\r
\r
## New\r
\r
- ✨ **KI-Assistent** — Einstellungen → KI-Assistent richtet die Verbindung einmalig ein (Ollama, OpenAI-kompatibel oder Claude), mit einem Test-Button, der in einer Zeile sagt, ob Schlüssel und Server funktionieren. Zusammenfassungen und die Diktat-Bereinigung sind jetzt getrennte Aufgaben, jede mit eigenem Schalter, eigenen Vorlagen und eigener Prompt-Seite, sodass das Feintunen des Meeting-Notizen-Prompts nie verändert, was mit einem diktierten Satz passiert\r
- 💬 **Zum Transkript fragen** — ein Feld unter der Zusammenfassung beantwortet Fragen aus dem Transkript selbst ("Was wurde zum Budget entschieden?"), die Antwort erscheint im Stream, und der Gesprächsverlauf bleibt im Projekt erhalten, sodass er auch nächsten Monat noch da ist\r
- 🧩 **Prompt-Vorlagen und Platzhalter** — starten Sie mit Zusammenfassung, Meeting-Notizen, TL;DR, Übersetzen oder Als Artikel umschreiben, und verwenden Sie \`{transcript}\`, \`{language}\` und \`{speakers}\` in Ihrem eigenen Prompt. Diktat bietet Nur Zeichensetzung, Förmlich und Locker, mit einem Ausprobieren-Feld, um zu sehen, was aus einem Satz wird, bevor man ihm echte Wörter anvertraut\r
\r
## Improved\r
\r
- 🌊 **Zusammenfassungen erscheinen im Stream** — der Text erscheint, während das Modell ihn schreibt, und der Tab Zusammenfassung öffnet sich von selbst, sobald eine Zusammenfassung beginnt\r
- 📚 **Lange Aufnahmen** — ein Transkript, das zu lang für den Kontext des Modells ist, wird in Teilen und dann als Ganzes zusammengefasst, mit einem Teile-Zähler, statt einfach abgeschnitten zu werden\r
- 🎙️ **Diktat-Bereinigung** — läuft mit ihrem eigenen Prompt, und wenn das Modell fehlschlägt, werden die rohen Wörter trotzdem getippt oder kopiert\r
\r
## Fixed\r
\r
- 🔁 **Diktat lief über den Zusammenfassungs-Prompt** — diktierter Text wurde bisher durch das geschickt, was der Zusammenfassungs-Prompt vorgab, wodurch aus einem Satz Meeting-Notizen wurden. Jede Aufgabe hat jetzt ihren eigenen Prompt\r
- 🔑 **Einstellungen bleiben erhalten** — die alten KI-Einstellungen (Schlüssel, Modell, Prompt) werden beim ersten Start übernommen; es muss nichts erneut eingegeben werden\r
`;export{e as default};
