const n=`<!-- source: 6f97208ad13c -->\r
\r
# 🌟 Modely Prosa 🌟\r
\r
Vítejte na stránce Modely Prosa! Najdete zde pečlivě vybraný seznam doporučených modelů pro použití s Vibe. Model nainstalujete pomocí odkazu „Magic Setup“, který jej otevře přímo ve Prosa, nebo zkopírováním a vložením přímého odkazu ke stažení do nastavení Vibe.\r
\r
## Dostupné modely\r
\r
### 🌱 Model Tiny\r
\r
Kompaktní a efektivní verze, vhodná pro rychlé úkoly a prostředí s omezenými zdroji.\r
\r
[👉 Rychlé nastavení](https://shorturl.at/XSP9R)  \r
[🔽 Přímé stažení](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
### 🚀 Large v3 Turbo (Doporučeno)\r
\r
[👉 Rychlé nastavení](https://tinyurl.com/yphwban5)  \r
[🔽 Přímé stažení](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### 🦜 Parakeet TDT 0.6B v3\r
\r
Podporuje streamování a nejlépe se hodí pro diktování.\r
\r
[👉 Zobrazit model](https://huggingface.co/vibe-app/parakeet-tdt-0.6b-v3-gguf/tree/main)  \r
[🔽 Stáhnout Q4_K_M](https://huggingface.co/vibe-app/parakeet-tdt-0.6b-v3-gguf/resolve/main/parakeet-tdt-0.6b-v3-Q4_K_M.gguf?download=true)\r
\r
### ⚡ Nemotron 3.5 ASR Streaming 0.6B\r
\r
Podporuje streamování a nejlépe se hodí pro diktování.\r
\r
[👉 Zobrazit model](https://huggingface.co/vibe-app/nemotron-3.5-asr-streaming-0.6b-gguf)  \r
[🔽 Stáhnout Q4_K_M](https://huggingface.co/vibe-app/nemotron-3.5-asr-streaming-0.6b-gguf/resolve/main/nemotron-3.5-asr-streaming-0.6b-Q4_K_M.gguf?download=true)\r
\r
### Modely optimalizované pro jiné jazyky\r
\r
<details>\r
<summary>✡️ Hebrejština (Ivrit)</summary>\r
\r
Specializovaný na hebrejská (ivrit) jazyková data, optimalizovaný pro vysokou rychlost a přesnost při hebrejských úlohách.\r
\r
[👉 Rychlé nastavení (Large v3 Turbo)](https://tinyurl.com/t9r3tyxk)  \r
[🔽 Přímé stažení (Large v3 Turbo)](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>🇳🇴 Norština</summary>\r
	\r
Optimalizováno pro norštinu laboratoří [AI Lab Norské národní knihovny](https://huggingface.co/NbAiLab).\r
\r
[👉 Rychlé nastavení (medium)](https://tinyurl.com/5wzb9ux8)  \r
[🔽 Přímé stažení (medium)](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
\r
[👉 Rychlé nastavení (large)](https://tinyurl.com/f228efbu)  \r
[🔽 Přímé stažení (large)](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Další modely menších velikostí jsou k dispozici na [jejich stránce ke stažení na huggingface](https://huggingface.co/NbAiLab/nb-whisper-large).  \r
Najděte velikost, kterou chcete, stáhněte soubor _ggml-model.bin_, přejmenujte jej a umístěte do složky s modely ve Vibe.\r
\r
</details>\r
\r
<details>\r
<summary>🇸🇪 Švédština</summary>\r
\r
Optimalizováno pro švédštinu laboratoří [Data Lab Švédské národní knihovny](https://huggingface.co/KBLab).\r
\r
[👉 Rychlé nastavení (medium)](https://tinyurl.com/ynawnc33)  \r
[🔽 Přímé stažení (medium)](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
\r
[👉 Rychlé nastavení (large v3)](https://tinyurl.com/46dvpeky)  \r
[🔽 Přímé stažení (large v3)](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Další modely menších velikostí jsou k dispozici na [jejich stránce ke stažení na huggingface](https://huggingface.co/KBLab/kb-whisper-large).  \r
Najděte velikost, kterou chcete, stáhněte soubor _ggml-model.bin_, přejmenujte jej a umístěte do složky s modely ve Vibe.\r
\r
</details>\r
</details>\r
\r
Užijte si objevování těchto modelů a vylepšete si svůj Prosa! 🌐✨\r
\r
### Chcete více?\r
\r
Další modely najdete zde:\r
\r
[👉 Zobrazit další modely](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
---\r
\r
### Připravte si vlastní modely\r
\r
<details>\r
<summary>Převod transformers do GGML</summary>\r
\r
\`\`\`console\r
# Nastavení prostředí\r
curl -LsSf https://astral.sh/uv/install.sh | sh\r
source ~/.bashrc\r
uv venv\r
uv pip install torch transformers huggingface_hub\r
huggingface-cli login --token "token" # https://huggingface.co/settings/tokens\r
\r
# Převod a nahrání\r
git clone https://github.com/openai/whisper\r
git clone https://github.com/ggml-org/whisper.cpp\r
git clone https://huggingface.co/ivrit-ai/whisper-large-v3-turbo\r
uv run ./whisper.cpp/models/convert-h5-to-ggml.py ./whisper-large-v3-turbo/ ./whisper .\r
uv run huggingface-cli upload --repo-type model whisper-large-v3-turbo-ivrit ./ggml-model.bin ./ggml-model.bin\r
\r
# Kvantizace\r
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
