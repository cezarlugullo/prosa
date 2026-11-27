const e=`<!-- source: 6f97208ad13c -->\r
\r
# 🌟 Vibe-modeller 🌟\r
\r
Velkommen til Vibe-modeller-siden! Her finner du en utvalgt liste over anbefalte modeller til bruk med Vibe. For å installere en modell, bruk «Magic Setup»-lenken for å åpne den i Prosa, eller kopier og lim inn den direkte nedlastingslenken i Vibe-innstillingene.\r
\r
## Tilgjengelige modeller\r
\r
### 🌱 Tiny-modell\r
\r
En kompakt og effektiv versjon, egnet for raske oppgaver og miljøer med begrensede ressurser.\r
\r
[👉 Magic Setup](https://shorturl.at/XSP9R)  \r
[🔽 Direkte nedlasting](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
### 🚀 Large v3 Turbo (Anbefalt)\r
\r
[👉 Magic Setup](https://tinyurl.com/yphwban5)  \r
[🔽 Direkte nedlasting](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### 🦜 Parakeet TDT 0.6B v3\r
\r
Støtter streaming og er best egnet for diktering.\r
\r
[👉 Vis modell](https://huggingface.co/vibe-app/parakeet-tdt-0.6b-v3-gguf/tree/main)  \r
[🔽 Last ned Q4_K_M](https://huggingface.co/vibe-app/parakeet-tdt-0.6b-v3-gguf/resolve/main/parakeet-tdt-0.6b-v3-Q4_K_M.gguf?download=true)\r
\r
### ⚡ Nemotron 3.5 ASR Streaming 0.6B\r
\r
Støtter streaming og er best egnet for diktering.\r
\r
[👉 Vis modell](https://huggingface.co/vibe-app/nemotron-3.5-asr-streaming-0.6b-gguf)  \r
[🔽 Last ned Q4_K_M](https://huggingface.co/vibe-app/nemotron-3.5-asr-streaming-0.6b-gguf/resolve/main/nemotron-3.5-asr-streaming-0.6b-Q4_K_M.gguf?download=true)\r
\r
### Modeller optimalisert for andre språk\r
\r
<details>\r
<summary>✡️ Hebraisk (Ivrit)</summary>\r
\r
Spesialisert for hebraiske (ivrit) språkdata, optimalisert for høy hastighet og nøyaktighet i hebraiske oppgaver.\r
\r
[👉 Magic Setup (Large v3 Turbo)](https://tinyurl.com/t9r3tyxk)  \r
[🔽 Direkte nedlasting (Large v3 Turbo)](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>🇳🇴 Norsk</summary>\r
	\r
Optimalisert for norsk av [AI-laben ved Nasjonalbiblioteket](https://huggingface.co/NbAiLab).\r
\r
[👉 Magic Setup (medium)](https://tinyurl.com/5wzb9ux8)  \r
[🔽 Direkte nedlasting (medium)](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
\r
[👉 Magic Setup (large)](https://tinyurl.com/f228efbu)  \r
[🔽 Direkte nedlasting (large)](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Flere modeller i mindre størrelser er tilgjengelige via [deres huggingface-nedlastingsside](https://huggingface.co/NbAiLab/nb-whisper-large).  \r
Finn størrelsen du ønsker, last ned _ggml-model.bin_-filen, gi filen nytt navn, og plasser den i vibes modellmappe.\r
\r
</details>\r
\r
<details>\r
<summary>🇸🇪 Svensk</summary>\r
\r
Optimalisert for svensk av [Data Lab ved Kungliga biblioteket i Sverige](https://huggingface.co/KBLab).\r
\r
[👉 Magic Setup (medium)](https://tinyurl.com/ynawnc33)  \r
[🔽 Direkte nedlasting (medium)](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
\r
[👉 Magic Setup (large v3)](https://tinyurl.com/46dvpeky)  \r
[🔽 Direkte nedlasting (large v3)](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Flere modeller i mindre størrelser er tilgjengelige via [deres huggingface-nedlastingsside](https://huggingface.co/KBLab/kb-whisper-large).  \r
Finn størrelsen du ønsker, last ned _ggml-model.bin_-filen, gi filen nytt navn, og plasser den i vibes modellmappe.\r
\r
</details>\r
</details>\r
\r
Kos deg med å utforske disse modellene og forbedre din Vibe-opplevelse! 🌐✨\r
\r
### Vil du ha mer?\r
\r
Finn flere modeller her:\r
\r
[👉 Se flere modeller](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
---\r
\r
### Forbered dine egne modeller\r
\r
<details>\r
<summary>Konverter transformers til GGML</summary>\r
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
`;export{e as default};
