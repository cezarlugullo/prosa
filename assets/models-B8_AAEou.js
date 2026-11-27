const r=`<!-- source: 6f97208ad13c -->\r
\r
# 🌟 Prosa 模型 🌟\r
\r
歡迎來到 Prosa 模型頁面！在這裡你可以找到一系列建議與 Prosa 搭配使用的模型。要安裝模型，可以使用「Magic Setup」連結在 Prosa 中打開，或是在 Prosa 設定中複製並貼上直接下載連結。\r
\r
## 可用模型\r
\r
### 🌱 Tiny 模型\r
\r
輕巧高效的版本，適合快速任務和資源有限的環境。\r
\r
[👉 Magic Setup](https://shorturl.at/XSP9R)  \r
[🔽 直接下載](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
### 🚀 Large v3 Turbo（推薦）\r
\r
[👉 Magic Setup](https://tinyurl.com/yphwban5)  \r
[🔽 直接下載](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### 🦜 Parakeet TDT 0.6B v3\r
\r
支援串流，最適合用於聽寫。\r
\r
[👉 查看模型](https://huggingface.co/vibe-app/parakeet-tdt-0.6b-v3-gguf/tree/main)  \r
[🔽 下載 Q4_K_M](https://huggingface.co/vibe-app/parakeet-tdt-0.6b-v3-gguf/resolve/main/parakeet-tdt-0.6b-v3-Q4_K_M.gguf?download=true)\r
\r
### ⚡ Nemotron 3.5 ASR Streaming 0.6B\r
\r
支援串流，最適合用於聽寫。\r
\r
[👉 查看模型](https://huggingface.co/vibe-app/nemotron-3.5-asr-streaming-0.6b-gguf)  \r
[🔽 下載 Q4_K_M](https://huggingface.co/vibe-app/nemotron-3.5-asr-streaming-0.6b-gguf/resolve/main/nemotron-3.5-asr-streaming-0.6b-Q4_K_M.gguf?download=true)\r
\r
### 針對其他語言優化的模型\r
\r
<details>\r
<summary>✡️ 希伯來文（Ivrit）</summary>\r
\r
專為希伯來文（Ivrit）語言資料設計，針對希伯來文任務優化速度與準確度。\r
\r
[👉 Magic Setup（Large v3 Turbo）](https://tinyurl.com/t9r3tyxk)  \r
[🔽 直接下載（Large v3 Turbo）](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>🇳🇴 挪威文</summary>\r
	\r
由[挪威國家圖書館 AI Lab](https://huggingface.co/NbAiLab) 針對挪威文優化。\r
\r
[👉 Magic Setup（medium）](https://tinyurl.com/5wzb9ux8)  \r
[🔽 直接下載（medium）](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
\r
[👉 Magic Setup（large）](https://tinyurl.com/f228efbu)  \r
[🔽 直接下載（large）](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
更多較小尺寸的模型可以在[他們的 huggingface 下載頁面](https://huggingface.co/NbAiLab/nb-whisper-large)找到。\r
找到你想要的尺寸後，下載 _ggml-model.bin_ 檔案，重新命名，然後放入 Prosa 的模型資料夾。\r
\r
</details>\r
\r
<details>\r
<summary>🇸🇪 瑞典文</summary>\r
\r
由[瑞典國家圖書館 Data Lab](https://huggingface.co/KBLab) 針對瑞典文優化。\r
\r
[👉 Magic Setup（medium）](https://tinyurl.com/ynawnc33)  \r
[🔽 直接下載（medium）](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
\r
[👉 Magic Setup（large v3）](https://tinyurl.com/46dvpeky)  \r
[🔽 直接下載（large v3）](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
更多較小尺寸的模型可以在[他們的 huggingface 下載頁面](https://huggingface.co/KBLab/kb-whisper-large)找到。\r
找到你想要的尺寸後，下載 _ggml-model.bin_ 檔案，重新命名，然後放入 Prosa 的模型資料夾。\r
\r
</details>\r
</details>\r
\r
盡情探索這些模型，提升你的 Prosa 體驗！🌐✨\r
\r
### 想要更多？\r
\r
在這裡找到更多模型：\r
\r
[👉 查看更多模型](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
---\r
\r
### 準備你自己的模型\r
\r
<details>\r
<summary>將 transformers 轉換為 GGML</summary>\r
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
