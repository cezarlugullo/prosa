const e=`<!-- source: 1eb180e737bf -->\r
\r
# Lokale modeller for Prosa\r
\r
Prosa gjør tale om til tekst, og forteller hvem som snakker, direkte på datamaskinen din. Velg en modell nedenfor etter hva som er viktigst for deg: **nøyaktighet i møter**, **rask diktering** eller **å gå godt på en beskjeden datamaskin**.\r
\r
## Anbefalte modeller\r
\r
### Large v3 Turbo (anbefalt for møter)\r
\r
Svært nøyaktig på nesten 100 språk og mye raskere enn full Large v3. Best for møter, intervjuer og samtaler med flere personer.\r
\r
- [Direkte nedlasting (GGML)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3 (anbefalt for live diktering)\r
\r
Skriver mens du snakker, nesten uten forsinkelse. Best for diktering.\r
\r
- [Modellrepositorium](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Whisper-modellene Medium og Small\r
\r
Lettere, for bærbare uten grafikkort. Modellene \`small\`, \`medium\` og \`large\` kan også oversette rett til engelsk.\r
\r
- [Last ned Medium (\`ggml-medium.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [Last ned Tiny (\`ggml-tiny.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## Hvem sa hva\r
\r
Sammen med transkripsjonsmodellen skiller Prosa stemmene i møtet og lærer seg å kjenne igjen personer du møter ofte (**Innstillinger → Profil / Stemmeavtrykk**). Alt kjører på datamaskinen din, og ingen stemmedata sendes noe sted. For de teknisk nysgjerrige: den bruker **Silero VAD**, **Sortformer** og **WeSpeaker CAM++**.\r
\r
## Språkspesialiserte Whisper-modeller\r
\r
<details>\r
<summary>Hebraisk (Ivrit)</summary>\r
\r
Optimalisert for hebraiske møter og diktering:\r
\r
- [Direkte nedlasting (Large v3 Turbo Ivrit)](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>Norsk (NB-Whisper)</summary>\r
\r
Finjustert av [AI Lab ved Nasjonalbiblioteket](https://huggingface.co/NbAiLab):\r
\r
- [Last ned NB-Whisper Medium](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [Last ned NB-Whisper Large](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Last ned \`.bin\`-filen, gi den nytt navn og legg den i modellmappen til Prosa (**Innstillinger → Modeller → Åpne mappen**).\r
\r
</details>\r
\r
<details>\r
<summary>Svensk (KB-Whisper)</summary>\r
\r
Finjustert av [Data Lab ved Sveriges nasjonalbibliotek](https://huggingface.co/KBLab):\r
\r
- [Last ned KB-Whisper Medium](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [Last ned KB-Whisper Large](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Last ned \`.bin\`-filen, gi den nytt navn og legg den i modellmappen til Prosa (**Innstillinger → Modeller → Åpne mappen**).\r
\r
</details>\r
\r
---\r
\r
## Bla gjennom flere GGML-modeller\r
\r
Utforsk hele Whisper GGML-katalogen på [huggingface.co/ggerganov/whisper.cpp](https://huggingface.co/ggerganov/whisper.cpp/tree/main) og legg en hvilken som helst kompatibel \`.bin\`- eller \`.gguf\`-modell i Prosas lokale modellmappe.\r
`;export{e as default};
