const e=`<!-- source: 1eb180e737bf -->\r
\r
# Lokale Modelle für Prosa\r
\r
Prosa wandelt Sprache in Text um und erkennt, wer spricht, direkt auf Ihrem Computer. Wählen Sie unten ein Modell danach aus, was Ihnen am wichtigsten ist: **Genauigkeit in Meetings**, **schnelles Diktat** oder **gutes Laufen auf einem schwächeren Computer**.\r
\r
## Empfohlene Modelle\r
\r
### Large v3 Turbo (empfohlen für Meetings)\r
\r
Sehr genau in fast 100 Sprachen und deutlich schneller als das vollständige Large v3. Am besten für Meetings, Interviews und Gespräche mit mehreren Personen.\r
\r
- [Direkter Download (GGML)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3 (empfohlen für Live-Diktat)\r
\r
Schreibt mit, während Sie sprechen, fast ohne Verzögerung. Am besten zum Diktieren.\r
\r
- [Modell-Repository](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Whisper-Modelle Medium und Small\r
\r
Leichter, für Laptops ohne Grafikkarte. Die Modelle \`small\`, \`medium\` und \`large\` können außerdem direkt ins Englische übersetzen.\r
\r
- [Medium herunterladen (\`ggml-medium.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [Tiny herunterladen (\`ggml-tiny.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## Wer hat was gesagt\r
\r
Neben dem Transkriptionsmodell trennt Prosa die Stimmen im Meeting und lernt, Personen wiederzuerkennen, die Sie oft treffen (**Einstellungen → Profil / Stimmprofil**). Alles läuft auf Ihrem Computer, und es werden keine Sprachdaten irgendwohin gesendet. Für technisch Neugierige: Verwendet werden **Silero VAD**, **Sortformer** und **WeSpeaker CAM++**.\r
\r
## Auf einzelne Sprachen spezialisierte Whisper-Modelle\r
\r
<details>\r
<summary>Hebräisch (Ivrit)</summary>\r
\r
Optimiert für hebräische Meetings und Diktate:\r
\r
- [Direkter Download (Large v3 Turbo Ivrit)](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>Norwegisch (NB-Whisper)</summary>\r
\r
Feinabgestimmt vom [AI Lab der Norwegischen Nationalbibliothek](https://huggingface.co/NbAiLab):\r
\r
- [NB-Whisper Medium herunterladen](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [NB-Whisper Large herunterladen](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Laden Sie die \`.bin\`-Datei herunter, benennen Sie sie um und legen Sie sie im Modellordner von Prosa ab (**Einstellungen → Modelle → Ordner öffnen**).\r
\r
</details>\r
\r
<details>\r
<summary>Schwedisch (KB-Whisper)</summary>\r
\r
Feinabgestimmt vom [Data Lab der Schwedischen Nationalbibliothek](https://huggingface.co/KBLab):\r
\r
- [KB-Whisper Medium herunterladen](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [KB-Whisper Large herunterladen](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Laden Sie die \`.bin\`-Datei herunter, benennen Sie sie um und legen Sie sie im Modellordner von Prosa ab (**Einstellungen → Modelle → Ordner öffnen**).\r
\r
</details>\r
\r
---\r
\r
## Weitere GGML-Modelle durchsuchen\r
\r
Entdecken Sie den vollständigen Whisper-GGML-Katalog unter [huggingface.co/ggerganov/whisper.cpp](https://huggingface.co/ggerganov/whisper.cpp/tree/main) und legen Sie jedes kompatible \`.bin\`- oder \`.gguf\`-Modell im lokalen Modellverzeichnis von Prosa ab.\r
`;export{e as default};
