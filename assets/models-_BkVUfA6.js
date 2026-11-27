const r=`<!-- source: 6f97208ad13c -->\r
\r
# 🌟 Модели Prosa 🌟\r
\r
Добро пожаловать на страницу моделей Prosa! Здесь вы найдёте подобранный список рекомендуемых моделей для использования с Vibe. Чтобы установить модель, используйте ссылку «Magic Setup», чтобы открыть её в Prosa, либо скопируйте и вставьте ссылку для прямого скачивания в настройках Vibe.\r
\r
## Доступные модели\r
\r
### 🌱 Модель Tiny\r
\r
Компактная и эффективная версия, подходящая для быстрых задач и сред с ограниченными ресурсами.\r
\r
[👉 Магическая настройка](https://shorturl.at/XSP9R)  \r
[🔽 Прямая загрузка](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
### 🚀 Large v3 Turbo (рекомендуется)\r
\r
[👉 Магическая настройка](https://tinyurl.com/yphwban5)  \r
[🔽 Прямая загрузка](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### 🦜 Parakeet TDT 0.6B v3\r
\r
Поддерживает потоковую обработку и лучше всего подходит для диктовки.\r
\r
[👉 Посмотреть модель](https://huggingface.co/vibe-app/parakeet-tdt-0.6b-v3-gguf/tree/main)  \r
[🔽 Скачать Q4_K_M](https://huggingface.co/vibe-app/parakeet-tdt-0.6b-v3-gguf/resolve/main/parakeet-tdt-0.6b-v3-Q4_K_M.gguf?download=true)\r
\r
### ⚡ Nemotron 3.5 ASR Streaming 0.6B\r
\r
Поддерживает потоковую обработку и лучше всего подходит для диктовки.\r
\r
[👉 Посмотреть модель](https://huggingface.co/vibe-app/nemotron-3.5-asr-streaming-0.6b-gguf)  \r
[🔽 Скачать Q4_K_M](https://huggingface.co/vibe-app/nemotron-3.5-asr-streaming-0.6b-gguf/resolve/main/nemotron-3.5-asr-streaming-0.6b-Q4_K_M.gguf?download=true)\r
\r
### Модели, оптимизированные для других языков\r
\r
<details>\r
<summary>✡️ Иврит (Ivrit)</summary>\r
\r
Специализирована на данных иврита (Ivrit), оптимизирована для высокой скорости и точности в задачах на иврите.\r
\r
[👉 Магическая настройка (Large v3 Turbo)](https://tinyurl.com/t9r3tyxk)  \r
[🔽 Прямая загрузка (Large v3 Turbo)](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>🇳🇴 Норвежский</summary>\r
	\r
Оптимизирована для норвежского языка [лабораторией ИИ Национальной библиотеки Норвегии](https://huggingface.co/NbAiLab).\r
\r
[👉 Магическая настройка (medium)](https://tinyurl.com/5wzb9ux8)  \r
[🔽 Прямая загрузка (medium)](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
\r
[👉 Магическая настройка (large)](https://tinyurl.com/f228efbu)  \r
[🔽 Прямая загрузка (large)](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Больше моделей меньшего размера доступно на [странице скачивания на huggingface](https://huggingface.co/NbAiLab/nb-whisper-large).  \r
Найдите нужный размер, скачайте файл _ggml-model.bin_, переименуйте файл и поместите его в папку моделей vibe.\r
\r
</details>\r
\r
<details>\r
<summary>🇸🇪 Шведский</summary>\r
\r
Оптимизирована для шведского языка [Data Lab Национальной библиотеки Швеции](https://huggingface.co/KBLab).\r
\r
[👉 Магическая настройка (medium)](https://tinyurl.com/ynawnc33)  \r
[🔽 Прямая загрузка (medium)](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
\r
[👉 Магическая настройка (large v3)](https://tinyurl.com/46dvpeky)  \r
[🔽 Прямая загрузка (large v3)](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Больше моделей меньшего размера доступно на [странице скачивания на huggingface](https://huggingface.co/KBLab/kb-whisper-large).  \r
Найдите нужный размер, скачайте файл _ggml-model.bin_, переименуйте файл и поместите его в папку моделей vibe.\r
\r
</details>\r
</details>\r
\r
Наслаждайтесь исследованием этих моделей и делайте Prosa ещё лучше! 🌐✨\r
\r
### Хотите больше?\r
\r
Дополнительные модели можно найти здесь:\r
\r
[👉 Смотреть больше моделей](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
---\r
\r
### Подготовьте свои собственные модели\r
\r
<details>\r
<summary>Преобразование transformers в GGML</summary>\r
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
