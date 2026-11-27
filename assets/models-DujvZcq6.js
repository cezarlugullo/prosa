const n=`<!-- source: 6f97208ad13c -->\r
\r
# 🌟 Modele Prosa 🌟\r
\r
Witamy na stronie modeli Prosa! Znajdziesz tu wyselekcjonowaną listę modeli polecanych do użycia z Vibe. Aby zainstalować model, użyj linku „Magiczna konfiguracja”, aby otworzyć go w Prosa, lub skopiuj i wklej bezpośredni link do pobrania w ustawieniach Vibe.\r
\r
## Dostępne modele\r
\r
### 🌱 Model Tiny\r
\r
Kompaktowa i wydajna wersja, odpowiednia do szybkich zadań i środowisk o ograniczonych zasobach.\r
\r
[👉 Magiczna konfiguracja](https://shorturl.at/XSP9R)  \r
[🔽 Bezpośrednie pobieranie](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
### 🚀 Large v3 Turbo (zalecany)\r
\r
[👉 Magiczna konfiguracja](https://tinyurl.com/yphwban5)  \r
[🔽 Bezpośrednie pobieranie](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### 🦜 Parakeet TDT 0.6B v3\r
\r
Obsługuje strumieniowanie i najlepiej sprawdza się w dyktowaniu.\r
\r
[👉 Zobacz model](https://huggingface.co/vibe-app/parakeet-tdt-0.6b-v3-gguf/tree/main)  \r
[🔽 Pobierz Q4_K_M](https://huggingface.co/vibe-app/parakeet-tdt-0.6b-v3-gguf/resolve/main/parakeet-tdt-0.6b-v3-Q4_K_M.gguf?download=true)\r
\r
### ⚡ Nemotron 3.5 ASR Streaming 0.6B\r
\r
Obsługuje strumieniowanie i najlepiej sprawdza się w dyktowaniu.\r
\r
[👉 Zobacz model](https://huggingface.co/vibe-app/nemotron-3.5-asr-streaming-0.6b-gguf)  \r
[🔽 Pobierz Q4_K_M](https://huggingface.co/vibe-app/nemotron-3.5-asr-streaming-0.6b-gguf/resolve/main/nemotron-3.5-asr-streaming-0.6b-Q4_K_M.gguf?download=true)\r
\r
### Modele zoptymalizowane pod inne języki\r
\r
<details>\r
<summary>✡️ Hebrajski (Ivrit)</summary>\r
\r
Wyspecjalizowany w danych językowych hebrajskich (Ivrit), zoptymalizowany pod kątem szybkości i dokładności w zadaniach w języku hebrajskim.\r
\r
[👉 Magiczna konfiguracja (Large v3 Turbo)](https://tinyurl.com/t9r3tyxk)  \r
[🔽 Bezpośrednie pobieranie (Large v3 Turbo)](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>🇳🇴 Norweski</summary>\r
	\r
Zoptymalizowany dla języka norweskiego przez [AI Lab w Bibliotece Narodowej Norwegii](https://huggingface.co/NbAiLab).\r
\r
[👉 Magiczna konfiguracja (medium)](https://tinyurl.com/5wzb9ux8)  \r
[🔽 Bezpośrednie pobieranie (medium)](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
\r
[👉 Magiczna konfiguracja (large)](https://tinyurl.com/f228efbu)  \r
[🔽 Bezpośrednie pobieranie (large)](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Więcej modeli o mniejszych rozmiarach jest dostępnych na [ich stronie pobierania na huggingface](https://huggingface.co/NbAiLab/nb-whisper-large).  \r
Znajdź rozmiar, którego potrzebujesz, pobierz plik _ggml-model.bin_, zmień jego nazwę i umieść go w folderze modeli Vibe.\r
\r
</details>\r
\r
<details>\r
<summary>🇸🇪 Szwedzki</summary>\r
\r
Zoptymalizowany dla języka szwedzkiego przez [Data Lab w Bibliotece Narodowej Szwecji](https://huggingface.co/KBLab).\r
\r
[👉 Magiczna konfiguracja (medium)](https://tinyurl.com/ynawnc33)  \r
[🔽 Bezpośrednie pobieranie (medium)](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
\r
[👉 Magiczna konfiguracja (large v3)](https://tinyurl.com/46dvpeky)  \r
[🔽 Bezpośrednie pobieranie (large v3)](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Więcej modeli o mniejszych rozmiarach jest dostępnych na [ich stronie pobierania na huggingface](https://huggingface.co/KBLab/kb-whisper-large).  \r
Znajdź rozmiar, którego potrzebujesz, pobierz plik _ggml-model.bin_, zmień jego nazwę i umieść go w folderze modeli Vibe.\r
\r
</details>\r
</details>\r
\r
Miłego odkrywania tych modeli i ulepszania swojego Prosa! 🌐✨\r
\r
### Chcesz więcej?\r
\r
Znajdź dodatkowe modele tutaj:\r
\r
[👉 Zobacz więcej modeli](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
---\r
\r
### Przygotuj własne modele\r
\r
<details>\r
<summary>Konwersja transformers do GGML</summary>\r
\r
\`\`\`console\r
# Konfiguracja środowiska\r
curl -LsSf https://astral.sh/uv/install.sh | sh\r
source ~/.bashrc\r
uv venv\r
uv pip install torch transformers huggingface_hub\r
huggingface-cli login --token "token" # https://huggingface.co/settings/tokens\r
\r
# Konwersja i przesyłanie\r
git clone https://github.com/openai/whisper\r
git clone https://github.com/ggml-org/whisper.cpp\r
git clone https://huggingface.co/ivrit-ai/whisper-large-v3-turbo\r
uv run ./whisper.cpp/models/convert-h5-to-ggml.py ./whisper-large-v3-turbo/ ./whisper .\r
uv run huggingface-cli upload --repo-type model whisper-large-v3-turbo-ivrit ./ggml-model.bin ./ggml-model.bin\r
\r
# Kwantyzacja\r
sudo apt install cmake build-essential -y\r
cd whisper.cpp\r
cmake -B build\r
cmake --build build --config Release\r
cd ..\r
./whisper.cpp/build/bin/quantize ggml-model.bin ./ggml-model.int8.bin q8_0 # fp32/fp16/q8_0/q5_0\r
\`\`\`\r
\r
</details>\r
`;export{n as default};
