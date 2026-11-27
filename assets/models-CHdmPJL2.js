const r=`<!-- source: 6f97208ad13c -->\r
\r
# 🌟 Vibeモデル 🌟\r
\r
Vibeモデルのページへようこそ！ここではVibeで使用するおすすめモデルの厳選リストを紹介しています。モデルをインストールするには、「Magic Setup」リンクを使ってVibeで開くか、直接ダウンロードリンクをVibeの設定にコピー＆ペーストしてください。\r
\r
## 利用可能なモデル\r
\r
### 🌱 Tinyモデル\r
\r
コンパクトで効率的なバージョンで、簡単なタスクやリソースが限られた環境に適しています。\r
\r
[👉 Magic Setup](https://shorturl.at/XSP9R)  \r
[🔽 直接ダウンロード](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
### 🚀 Large v3 Turbo（推奨）\r
\r
[👉 Magic Setup](https://tinyurl.com/yphwban5)  \r
[🔽 直接ダウンロード](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### 🦜 Parakeet TDT 0.6B v3\r
\r
ストリーミングに対応しており、ディクテーション（口述筆記）に最適です。\r
\r
[👉 モデルを見る](https://huggingface.co/vibe-app/parakeet-tdt-0.6b-v3-gguf/tree/main)  \r
[🔽 Q4_K_Mをダウンロード](https://huggingface.co/vibe-app/parakeet-tdt-0.6b-v3-gguf/resolve/main/parakeet-tdt-0.6b-v3-Q4_K_M.gguf?download=true)\r
\r
### ⚡ Nemotron 3.5 ASR Streaming 0.6B\r
\r
ストリーミングに対応しており、ディクテーション（口述筆記）に最適です。\r
\r
[👉 モデルを見る](https://huggingface.co/vibe-app/nemotron-3.5-asr-streaming-0.6b-gguf)  \r
[🔽 Q4_K_Mをダウンロード](https://huggingface.co/vibe-app/nemotron-3.5-asr-streaming-0.6b-gguf/resolve/main/nemotron-3.5-asr-streaming-0.6b-Q4_K_M.gguf?download=true)\r
\r
### 他言語に最適化されたモデル\r
\r
<details>\r
<summary>✡️ ヘブライ語（Ivrit）</summary>\r
\r
ヘブライ語（Ivrit）のデータに特化しており、ヘブライ語タスクにおける高速性と精度に最適化されています。\r
\r
[👉 Magic Setup（Large v3 Turbo）](https://tinyurl.com/t9r3tyxk)  \r
[🔽 直接ダウンロード（Large v3 Turbo）](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>🇳🇴 ノルウェー語</summary>\r
	\r
[ノルウェー国立図書館のAI Lab](https://huggingface.co/NbAiLab) によりノルウェー語向けに最適化されています。\r
\r
[👉 Magic Setup（medium）](https://tinyurl.com/5wzb9ux8)  \r
[🔽 直接ダウンロード（medium）](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
\r
[👉 Magic Setup（large）](https://tinyurl.com/f228efbu)  \r
[🔽 直接ダウンロード（large）](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
より小さいサイズのモデルは[Hugging Faceのダウンロードページ](https://huggingface.co/NbAiLab/nb-whisper-large)から入手できます。  \r
希望のサイズを見つけて _ggml-model.bin_ ファイルをダウンロードし、ファイル名を変更してVibeのモデルフォルダに配置してください。\r
\r
</details>\r
\r
<details>\r
<summary>🇸🇪 スウェーデン語</summary>\r
\r
[スウェーデン国立図書館のData Lab](https://huggingface.co/KBLab) によりスウェーデン語向けに最適化されています。\r
\r
[👉 Magic Setup（medium）](https://tinyurl.com/ynawnc33)  \r
[🔽 直接ダウンロード（medium）](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
\r
[👉 Magic Setup（large v3）](https://tinyurl.com/46dvpeky)  \r
[🔽 直接ダウンロード（large v3）](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
より小さいサイズのモデルは[Hugging Faceのダウンロードページ](https://huggingface.co/KBLab/kb-whisper-large)から入手できます。  \r
希望のサイズを見つけて _ggml-model.bin_ ファイルをダウンロードし、ファイル名を変更してVibeのモデルフォルダに配置してください。\r
\r
</details>\r
</details>\r
\r
これらのモデルをぜひお試しいただき、Vibeをより便利にお使いください！🌐✨\r
\r
### さらに探したい方へ\r
\r
こちらでさらに多くのモデルを見つけられます:\r
\r
[👉 他のモデルを見る](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
---\r
\r
### 独自のモデルを準備する\r
\r
<details>\r
<summary>TransformersをGGMLに変換する</summary>\r
\r
\`\`\`console\r
# 環境をセットアップ\r
curl -LsSf https://astral.sh/uv/install.sh | sh\r
source ~/.bashrc\r
uv venv\r
uv pip install torch transformers huggingface_hub\r
huggingface-cli login --token "token" # https://huggingface.co/settings/tokens\r
\r
# 変換してアップロード\r
git clone https://github.com/openai/whisper\r
git clone https://github.com/ggml-org/whisper.cpp\r
git clone https://huggingface.co/ivrit-ai/whisper-large-v3-turbo\r
uv run ./whisper.cpp/models/convert-h5-to-ggml.py ./whisper-large-v3-turbo/ ./whisper .\r
uv run huggingface-cli upload --repo-type model whisper-large-v3-turbo-ivrit ./ggml-model.bin ./ggml-model.bin\r
\r
# 量子化\r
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
