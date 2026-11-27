const r=`<!-- source: 6f97208ad13c -->\r
\r
# 🌟 Prosa 模型 🌟\r
\r
欢迎来到 Prosa 模型页面！在这里你可以找到一份精选的建议模型列表，供 Prosa 使用。要安装模型，可以使用“魔法安装”链接在 Prosa 中打开它，或者在 Prosa 设置中复制粘贴直接下载链接。\r
\r
## 可用模型\r
\r
### 🌱 Tiny 模型\r
\r
体积小巧、效率高的版本，适合快速任务和资源有限的环境。\r
\r
[👉 魔法安装](https://shorturl.at/XSP9R)  \r
[🔽 直接下载](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
### 🚀 Large v3 Turbo（推荐）\r
\r
[👉 魔法安装](https://tinyurl.com/yphwban5)  \r
[🔽 直接下载](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### 🦜 Parakeet TDT 0.6B v3\r
\r
支持流式转录，最适合用于听写。\r
\r
[👉 查看模型](https://huggingface.co/vibe-app/parakeet-tdt-0.6b-v3-gguf/tree/main)  \r
[🔽 下载 Q4_K_M](https://huggingface.co/vibe-app/parakeet-tdt-0.6b-v3-gguf/resolve/main/parakeet-tdt-0.6b-v3-Q4_K_M.gguf?download=true)\r
\r
### ⚡ Nemotron 3.5 ASR Streaming 0.6B\r
\r
支持流式转录，最适合用于听写。\r
\r
[👉 查看模型](https://huggingface.co/vibe-app/nemotron-3.5-asr-streaming-0.6b-gguf)  \r
[🔽 下载 Q4_K_M](https://huggingface.co/vibe-app/nemotron-3.5-asr-streaming-0.6b-gguf/resolve/main/nemotron-3.5-asr-streaming-0.6b-Q4_K_M.gguf?download=true)\r
\r
### 针对其他语言优化的模型\r
\r
<details>\r
<summary>✡️ 希伯来语（Ivrit）</summary>\r
\r
针对希伯来语（Ivrit）数据专门优化，在希伯来语任务中兼具高速与高精度。\r
\r
[👉 魔法安装（Large v3 Turbo）](https://tinyurl.com/t9r3tyxk)  \r
[🔽 直接下载（Large v3 Turbo）](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>🇳🇴 挪威语</summary>\r
	\r
由[挪威国家图书馆 AI 实验室](https://huggingface.co/NbAiLab)针对挪威语优化。\r
\r
[👉 魔法安装（medium）](https://tinyurl.com/5wzb9ux8)  \r
[🔽 直接下载（medium）](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
\r
[👉 魔法安装（large）](https://tinyurl.com/f228efbu)  \r
[🔽 直接下载（large）](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
更多小尺寸的模型可通过[他们的 Hugging Face 下载页面](https://huggingface.co/NbAiLab/nb-whisper-large)获取。\r
找到你需要的尺寸，下载 _ggml-model.bin_ 文件，重命名后放入 Prosa 的模型文件夹中。\r
\r
</details>\r
\r
<details>\r
<summary>🇸🇪 瑞典语</summary>\r
\r
由[瑞典国家图书馆数据实验室](https://huggingface.co/KBLab)针对瑞典语优化。\r
\r
[👉 魔法安装（medium）](https://tinyurl.com/ynawnc33)  \r
[🔽 直接下载（medium）](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
\r
[👉 魔法安装（large v3）](https://tinyurl.com/46dvpeky)  \r
[🔽 直接下载（large v3）](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
更多小尺寸的模型可通过[他们的 Hugging Face 下载页面](https://huggingface.co/KBLab/kb-whisper-large)获取。\r
找到你需要的尺寸，下载 _ggml-model.bin_ 文件，重命名后放入 Prosa 的模型文件夹中。\r
\r
</details>\r
</details>\r
\r
尽情探索这些模型，让你的 Prosa 更强大！🌐✨\r
\r
### 还想要更多？\r
\r
在这里查找更多模型：\r
\r
[👉 查看更多模型](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
---\r
\r
### 准备你自己的模型\r
\r
<details>\r
<summary>将 transformers 转换为 GGML</summary>\r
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
