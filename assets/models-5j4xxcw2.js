const r=`<!-- source: 6f97208ad13c -->\r
\r
# 🌟 Modelos de Prosa 🌟\r
\r
¡Bienvenido a la página de Modelos de Prosa! Aquí encontrarás una lista curada de modelos sugeridos para usar con Vibe. Para instalar un modelo, usa el enlace "Configuración mágica" para abrirlo en Prosa, o copia y pega el enlace de descarga directa en la configuración de Vibe.\r
\r
## Modelos disponibles\r
\r
### 🌱 Modelo Tiny\r
\r
Una versión compacta y eficiente, adecuada para tareas rápidas y entornos con recursos limitados.\r
\r
[👉 Configuración mágica](https://shorturl.at/XSP9R)  \r
[🔽 Descarga directa](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
### 🚀 Large v3 Turbo (Recomendado)\r
\r
[👉 Configuración mágica](https://tinyurl.com/yphwban5)  \r
[🔽 Descarga directa](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### 🦜 Parakeet TDT 0.6B v3\r
\r
Admite streaming y es ideal para dictado.\r
\r
[👉 Ver modelo](https://huggingface.co/vibe-app/parakeet-tdt-0.6b-v3-gguf/tree/main)  \r
[🔽 Descargar Q4_K_M](https://huggingface.co/vibe-app/parakeet-tdt-0.6b-v3-gguf/resolve/main/parakeet-tdt-0.6b-v3-Q4_K_M.gguf?download=true)\r
\r
### ⚡ Nemotron 3.5 ASR Streaming 0.6B\r
\r
Admite streaming y es ideal para dictado.\r
\r
[👉 Ver modelo](https://huggingface.co/vibe-app/nemotron-3.5-asr-streaming-0.6b-gguf)  \r
[🔽 Descargar Q4_K_M](https://huggingface.co/vibe-app/nemotron-3.5-asr-streaming-0.6b-gguf/resolve/main/nemotron-3.5-asr-streaming-0.6b-Q4_K_M.gguf?download=true)\r
\r
### Modelos optimizados para otros idiomas\r
\r
<details>\r
<summary>✡️ Hebreo (Ivrit)</summary>\r
\r
Especializado en datos del idioma hebreo (Ivrit), optimizado para alta velocidad y precisión en tareas en hebreo.\r
\r
[👉 Configuración mágica (Large v3 Turbo)](https://tinyurl.com/t9r3tyxk)  \r
[🔽 Descarga directa (Large v3 Turbo)](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>🇳🇴 Noruego</summary>\r
	\r
Optimizado para noruego por el [AI Lab de la Biblioteca Nacional de Noruega](https://huggingface.co/NbAiLab).\r
\r
[👉 Configuración mágica (medium)](https://tinyurl.com/5wzb9ux8)  \r
[🔽 Descarga directa (medium)](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
\r
[👉 Configuración mágica (large)](https://tinyurl.com/f228efbu)  \r
[🔽 Descarga directa (large)](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Hay más modelos de tamaños más pequeños disponibles en [su página de descargas de huggingface](https://huggingface.co/NbAiLab/nb-whisper-large).  \r
Encuentra el tamaño que quieras, descarga el archivo _ggml-model.bin_, renómbralo y colócalo en la carpeta de modelos de Vibe.\r
\r
</details>\r
\r
<details>\r
<summary>🇸🇪 Sueco</summary>\r
\r
Optimizado para sueco por el [Data Lab de la Biblioteca Nacional de Suecia](https://huggingface.co/KBLab).\r
\r
[👉 Configuración mágica (medium)](https://tinyurl.com/ynawnc33)  \r
[🔽 Descarga directa (medium)](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
\r
[👉 Configuración mágica (large v3)](https://tinyurl.com/46dvpeky)  \r
[🔽 Descarga directa (large v3)](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Hay más modelos de tamaños más pequeños disponibles en [su página de descargas de huggingface](https://huggingface.co/KBLab/kb-whisper-large).  \r
Encuentra el tamaño que quieras, descarga el archivo _ggml-model.bin_, renómbralo y colócalo en la carpeta de modelos de Vibe.\r
\r
</details>\r
</details>\r
\r
¡Disfruta explorando estos modelos y mejorando tu Prosa! 🌐✨\r
\r
### ¿Quieres más?\r
\r
Encuentra modelos adicionales aquí:\r
\r
[👉 Ver más modelos](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
---\r
\r
### Prepara tus propios modelos\r
\r
<details>\r
<summary>Convertir transformers a GGML</summary>\r
\r
\`\`\`console\r
# Configurar entorno\r
curl -LsSf https://astral.sh/uv/install.sh | sh\r
source ~/.bashrc\r
uv venv\r
uv pip install torch transformers huggingface_hub\r
huggingface-cli login --token "token" # https://huggingface.co/settings/tokens\r
\r
# Convertir y subir\r
git clone https://github.com/openai/whisper\r
git clone https://github.com/ggml-org/whisper.cpp\r
git clone https://huggingface.co/ivrit-ai/whisper-large-v3-turbo\r
uv run ./whisper.cpp/models/convert-h5-to-ggml.py ./whisper-large-v3-turbo/ ./whisper .\r
uv run huggingface-cli upload --repo-type model whisper-large-v3-turbo-ivrit ./ggml-model.bin ./ggml-model.bin\r
\r
# Cuantizar\r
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
