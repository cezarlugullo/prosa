const e=`<!-- source: 6f97208ad13c -->\r
\r
# 🌟 Vibe-Modelle 🌟\r
\r
Willkommen auf der Vibe-Modelle-Seite! Hier finden Sie eine kuratierte Liste empfohlener Modelle für die Verwendung mit Vibe. Um ein Modell zu installieren, verwenden Sie den Link „Magic Setup“, um es in Prosa zu öffnen, oder kopieren Sie den Direktdownload-Link in die Vibe-Einstellungen.\r
\r
## Verfügbare Modelle\r
\r
### 🌱 Tiny-Modell\r
\r
Eine kompakte und effiziente Version, geeignet für schnelle Aufgaben und Umgebungen mit begrenzten Ressourcen.\r
\r
[👉 Magic Setup](https://shorturl.at/XSP9R)  \r
[🔽 Direktdownload](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
### 🚀 Large v3 Turbo (Empfohlen)\r
\r
[👉 Magic Setup](https://tinyurl.com/yphwban5)  \r
[🔽 Direktdownload](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### 🦜 Parakeet TDT 0.6B v3\r
\r
Unterstützt Streaming und eignet sich am besten für Diktate.\r
\r
[👉 Modell ansehen](https://huggingface.co/vibe-app/parakeet-tdt-0.6b-v3-gguf/tree/main)  \r
[🔽 Q4_K_M herunterladen](https://huggingface.co/vibe-app/parakeet-tdt-0.6b-v3-gguf/resolve/main/parakeet-tdt-0.6b-v3-Q4_K_M.gguf?download=true)\r
\r
### ⚡ Nemotron 3.5 ASR Streaming 0.6B\r
\r
Unterstützt Streaming und eignet sich am besten für Diktate.\r
\r
[👉 Modell ansehen](https://huggingface.co/vibe-app/nemotron-3.5-asr-streaming-0.6b-gguf)  \r
[🔽 Q4_K_M herunterladen](https://huggingface.co/vibe-app/nemotron-3.5-asr-streaming-0.6b-gguf/resolve/main/nemotron-3.5-asr-streaming-0.6b-Q4_K_M.gguf?download=true)\r
\r
### Für andere Sprachen optimierte Modelle\r
\r
<details>\r
<summary>✡️ Hebräisch (Ivrit)</summary>\r
\r
Spezialisiert auf hebräische (Ivrit) Sprachdaten, optimiert für hohe Geschwindigkeit und Genauigkeit bei hebräischen Aufgaben.\r
\r
[👉 Magic Setup (Large v3 Turbo)](https://tinyurl.com/t9r3tyxk)  \r
[🔽 Direktdownload (Large v3 Turbo)](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>🇳🇴 Norwegisch</summary>\r
	\r
Optimiert für Norwegisch vom [AI Lab der norwegischen Nationalbibliothek](https://huggingface.co/NbAiLab).\r
\r
[👉 Magic Setup (medium)](https://tinyurl.com/5wzb9ux8)  \r
[🔽 Direktdownload (medium)](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
\r
[👉 Magic Setup (large)](https://tinyurl.com/f228efbu)  \r
[🔽 Direktdownload (large)](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Weitere Modelle in kleineren Größen sind über [deren Hugging-Face-Downloadseite](https://huggingface.co/NbAiLab/nb-whisper-large) verfügbar.  \r
Suchen Sie die gewünschte Größe, laden Sie die Datei _ggml-model.bin_ herunter, benennen Sie sie um und legen Sie sie im Modellordner von Prosa ab.\r
\r
</details>\r
\r
<details>\r
<summary>🇸🇪 Schwedisch</summary>\r
\r
Optimiert für Schwedisch vom [Data Lab der schwedischen Nationalbibliothek](https://huggingface.co/KBLab).\r
\r
[👉 Magic Setup (medium)](https://tinyurl.com/ynawnc33)  \r
[🔽 Direktdownload (medium)](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
\r
[👉 Magic Setup (large v3)](https://tinyurl.com/46dvpeky)  \r
[🔽 Direktdownload (large v3)](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Weitere Modelle in kleineren Größen sind über [deren Hugging-Face-Downloadseite](https://huggingface.co/KBLab/kb-whisper-large) verfügbar.  \r
Suchen Sie die gewünschte Größe, laden Sie die Datei _ggml-model.bin_ herunter, benennen Sie sie um und legen Sie sie im Modellordner von Prosa ab.\r
\r
</details>\r
</details>\r
\r
Viel Freude beim Entdecken dieser Modelle und beim Aufwerten Ihres Prosa! 🌐✨\r
\r
### Mehr gewünscht?\r
\r
Weitere Modelle finden Sie hier:\r
\r
[👉 Weitere Modelle ansehen](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
---\r
\r
### Eigene Modelle vorbereiten\r
\r
<details>\r
<summary>Transformers in GGML konvertieren</summary>\r
\r
\`\`\`console\r
# Umgebung einrichten\r
curl -LsSf https://astral.sh/uv/install.sh | sh\r
source ~/.bashrc\r
uv venv\r
uv pip install torch transformers huggingface_hub\r
huggingface-cli login --token "token" # https://huggingface.co/settings/tokens\r
\r
# Konvertieren und hochladen\r
git clone https://github.com/openai/whisper\r
git clone https://github.com/ggml-org/whisper.cpp\r
git clone https://huggingface.co/ivrit-ai/whisper-large-v3-turbo\r
uv run ./whisper.cpp/models/convert-h5-to-ggml.py ./whisper-large-v3-turbo/ ./whisper .\r
uv run huggingface-cli upload --repo-type model whisper-large-v3-turbo-ivrit ./ggml-model.bin ./ggml-model.bin\r
\r
# Quantisieren\r
sudo apt install cmake build-essential -y\r
cd whisper.cpp\r
cmake -B build\r
cmake --build build --config Release\r
cd ..\r
./whisper.cpp/build/bin/quantize ggml-model.bin ./ggml-model.int8.bin q8_0 # fp32/fp16/q8_0/q5_0\r
\`\`\`\r
\r
</details>\r
`;export{e as default};
