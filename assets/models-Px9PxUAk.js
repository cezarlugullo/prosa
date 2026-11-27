const e=`<!-- source: 2ba82c89c1c5 -->\r
\r
# Lokale Modelle für Prosa\r
\r
Prosa führt Spracherkennung und Sprechertrennung direkt auf Ihrem Computer aus. Wählen Sie unten ein Modell danach aus, ob Ihnen **Genauigkeit bei Meetings**, **Sprachdiktat mit geringer Latenz** oder **geringe CPU-Last** wichtiger ist.\r
\r
## Empfohlene Modelle\r
\r
### Large v3 Turbo (empfohlen für Meetings)\r
\r
Hohe Genauigkeit in nahezu 100 Sprachen bei deutlich schnellerer Verarbeitung als das vollständige Large v3 – ideal für Hybrid-Meeting-Notizen, Interviews und Gespräche mit mehreren Sprechern.\r
\r
- [Direkter Download (GGML)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3 (empfohlen für Live-Diktat)\r
\r
Schnelle Streaming-Architektur, zugeschnitten auf Echtzeit-Sprachdiktat und die schwebende Anzeige von Prosa.\r
\r
- [Modell-Repository](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Whisper-Modelle Medium und Small\r
\r
Ausgewogener Speicherbedarf für Laptops ohne dedizierte GPU; unterstützt außerdem die direkte Übersetzung ins Englische (\`small\`, \`medium\`, \`large\`).\r
\r
- [Medium herunterladen (\`ggml-medium.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [Tiny herunterladen (\`ggml-tiny.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## Sprechertrennung und Stimmprofile\r
\r
Prosa kombiniert die Transkriptionsmodelle mit den lokalen Embeddings **Silero VAD**, **Sortformer** und **WeSpeaker CAM++**. So trennen Ihre Meetings die Sprecher automatisch und erkennen wiederkehrende Teilnehmer unter **Einstellungen → Profil / Stimmprofil**, ohne dass biometrische Stimmdaten an externe Server gesendet werden.\r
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
