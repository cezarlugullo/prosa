const r=`<!-- source: 6f97208ad13c -->\r
\r
# 🌟 Модели на Prosa 🌟\r
\r
Добре дошли в страницата с модели на Prosa! Тук можете да намерите подбран списък с препоръчани модели за използване с Vibe. За да инсталирате модел, използвайте връзката „Magic Setup“, за да го отворите във Prosa, или копирайте и поставете директната връзка за изтегляне в настройките на Vibe.\r
\r
## Налични модели\r
\r
### 🌱 Модел Tiny\r
\r
Компактна и ефективна версия, подходяща за бързи задачи и среди с ограничени ресурси.\r
\r
[👉 Magic Setup](https://shorturl.at/XSP9R)  \r
[🔽 Директно изтегляне](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
### 🚀 Large v3 Turbo (Препоръчан)\r
\r
[👉 Magic Setup](https://tinyurl.com/yphwban5)  \r
[🔽 Директно изтегляне](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### 🦜 Parakeet TDT 0.6B v3\r
\r
Поддържа поточно предаване и е най-подходящ за диктовка.\r
\r
[👉 Преглед на модела](https://huggingface.co/vibe-app/parakeet-tdt-0.6b-v3-gguf/tree/main)  \r
[🔽 Изтегляне на Q4_K_M](https://huggingface.co/vibe-app/parakeet-tdt-0.6b-v3-gguf/resolve/main/parakeet-tdt-0.6b-v3-Q4_K_M.gguf?download=true)\r
\r
### ⚡ Nemotron 3.5 ASR Streaming 0.6B\r
\r
Поддържа поточно предаване и е най-подходящ за диктовка.\r
\r
[👉 Преглед на модела](https://huggingface.co/vibe-app/nemotron-3.5-asr-streaming-0.6b-gguf)  \r
[🔽 Изтегляне на Q4_K_M](https://huggingface.co/vibe-app/nemotron-3.5-asr-streaming-0.6b-gguf/resolve/main/nemotron-3.5-asr-streaming-0.6b-Q4_K_M.gguf?download=true)\r
\r
### Модели, оптимизирани за други езици\r
\r
<details>\r
<summary>✡️ Иврит (Ivrit)</summary>\r
\r
Специализиран за данни на иврит (Ivrit), оптимизиран за висока скорост и точност при задачи на иврит.\r
\r
[👉 Magic Setup (Large v3 Turbo)](https://tinyurl.com/t9r3tyxk)  \r
[🔽 Директно изтегляне (Large v3 Turbo)](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>🇳🇴 Норвежки</summary>\r
	\r
Оптимизиран за норвежки от [AI Lab at the National Library of Norway](https://huggingface.co/NbAiLab).\r
\r
[👉 Magic Setup (medium)](https://tinyurl.com/5wzb9ux8)  \r
[🔽 Директно изтегляне (medium)](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
\r
[👉 Magic Setup (large)](https://tinyurl.com/f228efbu)  \r
[🔽 Директно изтегляне (large)](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Повече модели с по-малки размери са налични чрез [тяхната страница за изтегляне в huggingface](https://huggingface.co/NbAiLab/nb-whisper-large).  \r
Намерете желания размер, изтеглете файла _ggml-model.bin_, преименувайте го и го поставете в папката с модели на vibe.\r
\r
</details>\r
\r
<details>\r
<summary>🇸🇪 Шведски</summary>\r
\r
Оптимизиран за шведски от [Data Lab at the National Library of Sweden](https://huggingface.co/KBLab).\r
\r
[👉 Magic Setup (medium)](https://tinyurl.com/ynawnc33)  \r
[🔽 Директно изтегляне (medium)](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
\r
[👉 Magic Setup (large v3)](https://tinyurl.com/46dvpeky)  \r
[🔽 Директно изтегляне (large v3)](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Повече модели с по-малки размери са налични чрез [тяхната страница за изтегляне в huggingface](https://huggingface.co/KBLab/kb-whisper-large).  \r
Намерете желания размер, изтеглете файла _ggml-model.bin_, преименувайте го и го поставете в папката с модели на vibe.\r
\r
</details>\r
</details>\r
\r
Насладете се на разглеждането на тези модели и подобряването на вашия Prosa! 🌐✨\r
\r
### Искате още?\r
\r
Намерете допълнителни модели тук:\r
\r
[👉 Вижте още модели](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
---\r
\r
### Подгответе собствени модели\r
\r
<details>\r
<summary>Преобразуване на transformers в GGML</summary>\r
\r
\`\`\`console\r
# Setup environment\r
curl -LsSf https://astral.sh/uv/install.sh | sh\r
source ~/.bashrc\r
uv venv\r
uv pip install torch transformers huggingface_hub\r
huggingface-cli login --token "token" # https://huggingface.co/settings/tokens\r
\r
# Convert and upload\r
git clone https://github.com/openai/whisper\r
git clone https://github.com/ggml-org/whisper.cpp\r
git clone https://huggingface.co/ivrit-ai/whisper-large-v3-turbo\r
uv run ./whisper.cpp/models/convert-h5-to-ggml.py ./whisper-large-v3-turbo/ ./whisper .\r
uv run huggingface-cli upload --repo-type model whisper-large-v3-turbo-ivrit ./ggml-model.bin ./ggml-model.bin\r
\r
# Quantize\r
sudo apt install cmake build-essential -y\r
cd whisper.cpp\r
cmake -B build\r
cmake --build build --config Release\r
cd ..\r
./whisper.cpp/build/bin/quantize ggml-model.bin ./ggml-model.int8.bin q8_0 # fp32/fp16/q8_0/q5_0\r
\`\`\`\r
\r
</details>\r
`;export{r as default};
