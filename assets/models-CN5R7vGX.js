const n=`<!-- source: 1eb180e737bf -->\r
\r
# Místní modely pro Prosa\r
\r
Prosa převádí řeč na text a pozná, kdo mluví, přímo ve vašem počítači. Vyberte si níže model podle toho, na čem vám nejvíc záleží: **přesnost na schůzkách**, **rychlé diktování** nebo **dobrý výkon na skromnějším počítači**.\r
\r
## Doporučené modely\r
\r
### Large v3 Turbo (doporučeno pro schůzky)\r
\r
Velmi přesný téměř ve 100 jazycích a mnohem rychlejší než plný Large v3. Nejlepší pro schůzky, rozhovory a hovory s více lidmi.\r
\r
- [Přímé stažení (GGML)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3 (doporučeno pro živé diktování)\r
\r
Píše, zatímco mluvíte, téměř bez zpoždění. Nejlepší pro diktování.\r
\r
- [Repozitář modelu](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Modely Whisper Medium a Small\r
\r
Lehčí, pro notebooky bez grafické karty. Modely \`small\`, \`medium\` a \`large\` umí také překládat rovnou do angličtiny.\r
\r
- [Stáhnout Medium (\`ggml-medium.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [Stáhnout Tiny (\`ggml-tiny.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## Kdo co řekl\r
\r
Kromě modelu pro přepis Prosa odděluje hlasy na schůzce a učí se poznávat lidi, se kterými se potkáváte často (**Nastavení → Profil / Hlasový otisk**). Všechno běží ve vašem počítači a žádná hlasová data se nikam neposílají. Pro zvídavé: používá **Silero VAD**, **Sortformer** a **WeSpeaker CAM++**.\r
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
