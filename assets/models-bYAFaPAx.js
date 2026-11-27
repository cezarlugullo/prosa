const n=`<!-- source: 2ba82c89c1c5 -->\r
\r
# Místní modely pro Prosa\r
\r
Prosa provádí převod řeči na text a rozlišení mluvčích (diarizaci) přímo ve vašem počítači. Vyberte si níže model podle toho, zda upřednostňujete **přesnost u schůzek**, **hlasové diktování s nízkou latencí** nebo **nízkou zátěž procesoru**.\r
\r
## Doporučené modely\r
\r
### Large v3 Turbo (doporučeno pro schůzky)\r
\r
Vysoká přesnost téměř ve 100 jazycích a výrazně rychlejší zpracování než plný Large v3 — ideální pro hybridní poznámky ze schůzek, rozhovory a hovory s více mluvčími.\r
\r
- [Přímé stažení (GGML)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3 (doporučeno pro živé diktování)\r
\r
Rychlá streamovací architektura určená pro hlasové diktování v reálném čase a plovoucí pilulku Prosa.\r
\r
- [Repozitář modelu](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Modely Whisper Medium a Small\r
\r
Vyvážená paměťová náročnost pro notebooky bez dedikované grafické karty; podporují také přímý překlad do angličtiny (\`small\`, \`medium\`, \`large\`).\r
\r
- [Stáhnout Medium (\`ggml-medium.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [Stáhnout Tiny (\`ggml-tiny.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## Rozlišení mluvčích a hlasové otisky\r
\r
Prosa spojuje modely pro přepis s místními embeddingy **Silero VAD**, **Sortformer** a **WeSpeaker CAM++**, takže se mluvčí na schůzkách rozliší automaticky a opakující se účastníci se rozpoznají v **Nastavení → Profil / Hlasový otisk**, aniž by se hlasová biometrie posílala na externí servery.\r
\r
## Modely Whisper specializované na jazyk\r
\r
<details>\r
<summary>Hebrejština (Ivrit)</summary>\r
\r
Optimalizováno pro hebrejské schůzky a diktování:\r
\r
- [Přímé stažení (Large v3 Turbo Ivrit)](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>Norština (NB-Whisper)</summary>\r
\r
Dotrénováno v [AI Lab při Norské národní knihovně](https://huggingface.co/NbAiLab):\r
\r
- [Stáhnout NB-Whisper Medium](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [Stáhnout NB-Whisper Large](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Stáhněte soubor \`.bin\`, přejmenujte ho a vložte do složky s modely Prosa (**Nastavení → Modely → Otevřít složku**).\r
\r
</details>\r
\r
<details>\r
<summary>Švédština (KB-Whisper)</summary>\r
\r
Dotrénováno v [Data Lab při Švédské národní knihovně](https://huggingface.co/KBLab):\r
\r
- [Stáhnout KB-Whisper Medium](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [Stáhnout KB-Whisper Large](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Stáhněte soubor \`.bin\`, přejmenujte ho a vložte do složky s modely Prosa (**Nastavení → Modely → Otevřít složku**).\r
\r
</details>\r
\r
---\r
\r
## Procházejte další modely GGML\r
\r
Prohlédněte si úplný katalog Whisper GGML na [huggingface.co/ggerganov/whisper.cpp](https://huggingface.co/ggerganov/whisper.cpp/tree/main) a vložte libovolný kompatibilní model \`.bin\` nebo \`.gguf\` do místní složky s modely Prosa.\r
`;export{n as default};
