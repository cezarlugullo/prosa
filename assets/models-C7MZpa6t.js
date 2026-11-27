const e=`<!-- source: 2ba82c89c1c5 -->\r
\r
# Lokale modeller for Prosa\r
\r
Prosa kjører talegjenkjenning og taleridentifisering direkte på datamaskinen din. Velg en modell nedenfor etter om du prioriterer **nøyaktighet i møter**, **talediktering med lav forsinkelse** eller **lett CPU-bruk**.\r
\r
## Anbefalte modeller\r
\r
### Large v3 Turbo (anbefalt for møter)\r
\r
Høy nøyaktighet på nesten 100 språk med langt raskere inferens enn full Large v3 – ideell for hybride møtenotater, intervjuer og samtaler med flere deltakere.\r
\r
- [Direkte nedlasting (GGML)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3 (anbefalt for live diktering)\r
\r
Rask strømmearkitektur skreddersydd for sanntids talediktering og Prosas flytende indikator.\r
\r
- [Modellrepositorium](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Whisper-modellene Medium og Small\r
\r
Balansert minnebruk for bærbare uten dedikert GPU; støtter også direkte oversettelse til engelsk (\`small\`, \`medium\`, \`large\`).\r
\r
- [Last ned Medium (\`ggml-medium.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [Last ned Tiny (\`ggml-tiny.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## Taleridentifisering og stemmeavtrykk\r
\r
Prosa kombinerer transkripsjonsmodellene med lokale embeddinger fra **Silero VAD**, **Sortformer** og **WeSpeaker CAM++**, slik at møtene dine automatisk skiller mellom talere og gjenkjenner faste deltakere under **Innstillinger → Profil / Stemmeavtrykk**, uten at biometriske stemmedata sendes til eksterne servere.\r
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
