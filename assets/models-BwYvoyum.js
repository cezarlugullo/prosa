const e=`<!-- source: 2ba82c89c1c5 -->\r
\r
# Modele lokalne dla Prosa\r
\r
Prosa uruchamia zamianę mowy na tekst i diaryzację mówców bezpośrednio na Twoim komputerze. Wybierz poniżej model zależnie od tego, czy najważniejsza jest dla Ciebie **dokładność na spotkaniach**, **dyktowanie głosowe z małym opóźnieniem**, czy **niskie zużycie procesora**.\r
\r
## Polecane modele\r
\r
### Large v3 Turbo (polecany na spotkania)\r
\r
Wysoka dokładność w prawie 100 językach i znacznie szybsze działanie niż pełny Large v3 — idealny do hybrydowych notatek ze spotkań, wywiadów i rozmów z wieloma mówcami.\r
\r
- [Bezpośrednie pobieranie (GGML)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3 (polecany do dyktowania na żywo)\r
\r
Szybka architektura strumieniowa stworzona do dyktowania głosowego w czasie rzeczywistym i pływającej pigułki Prosa.\r
\r
- [Repozytorium modelu](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Modele Whisper Medium i Small\r
\r
Zrównoważone zużycie pamięci dla laptopów bez dedykowanej karty graficznej; obsługują też bezpośrednie tłumaczenie na angielski (\`small\`, \`medium\`, \`large\`).\r
\r
- [Pobierz Medium (\`ggml-medium.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [Pobierz Tiny (\`ggml-tiny.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## Diaryzacja mówców i odciski głosu\r
\r
Prosa łączy modele transkrypcji z lokalnymi osadzeniami **Silero VAD**, **Sortformer** i **WeSpeaker CAM++**, dzięki czemu spotkania automatycznie rozdzielają mówców i rozpoznają stałych uczestników w **Ustawienia → Profil / Odcisk głosu** bez wysyłania biometrii głosu na zewnętrzne serwery.\r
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
