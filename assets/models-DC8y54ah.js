const e=`<!-- source: 1eb180e737bf -->\r
\r
# Modele lokalne dla Prosa\r
\r
Prosa zamienia mowę na tekst i rozpoznaje, kto mówi, na Twoim komputerze. Wybierz poniżej model zależnie od tego, co jest dla Ciebie najważniejsze: **dokładność na spotkaniach**, **szybkie dyktowanie** albo **dobre działanie na skromnym komputerze**.\r
\r
## Polecane modele\r
\r
### Large v3 Turbo (polecany na spotkania)\r
\r
Bardzo dokładny w prawie 100 językach i znacznie szybszy niż pełny Large v3. Najlepszy na spotkania, wywiady i rozmowy z kilkoma osobami.\r
\r
- [Bezpośrednie pobieranie (GGML)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3 (polecany do dyktowania na żywo)\r
\r
Zapisuje tekst w trakcie mówienia, prawie bez opóźnienia. Najlepszy do dyktowania.\r
\r
- [Repozytorium modelu](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Modele Whisper Medium i Small\r
\r
Lżejsze, na laptopy bez karty graficznej. Modele \`small\`, \`medium\` i \`large\` potrafią też tłumaczyć od razu na angielski.\r
\r
- [Pobierz Medium (\`ggml-medium.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [Pobierz Tiny (\`ggml-tiny.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## Kto co powiedział\r
\r
Obok modelu transkrypcji Prosa rozdziela głosy na spotkaniu i uczy się rozpoznawać osoby, które spotykasz często (**Ustawienia → Profil / Odcisk głosu**). Wszystko dzieje się na Twoim komputerze, a dane o głosie nie są nigdzie wysyłane. Dla ciekawych szczegółów technicznych: używa **Silero VAD**, **Sortformer** i **WeSpeaker CAM++**.\r
\r
## Modele Whisper specjalizowane językowo\r
\r
<details>\r
<summary>Hebrajski (Ivrit)</summary>\r
\r
Zoptymalizowany pod spotkania i dyktowanie po hebrajsku:\r
\r
- [Bezpośrednie pobieranie (Large v3 Turbo Ivrit)](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>Norweski (NB-Whisper)</summary>\r
\r
Dostrojony przez [AI Lab w Bibliotece Narodowej Norwegii](https://huggingface.co/NbAiLab):\r
\r
- [Pobierz NB-Whisper Medium](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [Pobierz NB-Whisper Large](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Pobierz plik \`.bin\`, zmień jego nazwę i umieść go w folderze modeli Prosa (**Ustawienia → Modele → Otwórz folder**).\r
\r
</details>\r
\r
<details>\r
<summary>Szwedzki (KB-Whisper)</summary>\r
\r
Dostrojony przez [Data Lab w Bibliotece Narodowej Szwecji](https://huggingface.co/KBLab):\r
\r
- [Pobierz KB-Whisper Medium](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [Pobierz KB-Whisper Large](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Pobierz plik \`.bin\`, zmień jego nazwę i umieść go w folderze modeli Prosa (**Ustawienia → Modele → Otwórz folder**).\r
\r
</details>\r
\r
---\r
\r
## Przeglądaj dodatkowe modele GGML\r
\r
Zobacz pełny katalog Whisper GGML na [huggingface.co/ggerganov/whisper.cpp](https://huggingface.co/ggerganov/whisper.cpp/tree/main) i wrzuć dowolny zgodny model \`.bin\` lub \`.gguf\` do lokalnego katalogu modeli Prosa.\r
`;export{e as default};
