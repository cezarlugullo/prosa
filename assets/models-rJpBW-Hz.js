const e=`<!-- source: 6f97208ad13c -->\r
\r
# 🌟 Modèles Prosa 🌟\r
\r
Bienvenue sur la page des modèles Prosa ! Vous trouverez ici une liste organisée de modèles suggérés à utiliser avec Vibe. Pour installer un modèle, utilisez le lien « Configuration magique » pour l'ouvrir dans Prosa, ou copiez-collez le lien de téléchargement direct dans les paramètres de Vibe.\r
\r
## Modèles disponibles\r
\r
### 🌱 Modèle Tiny\r
\r
Une version compacte et efficace, adaptée aux tâches rapides et aux environnements à ressources limitées.\r
\r
[👉 Configuration magique](https://shorturl.at/XSP9R)  \r
[🔽 Téléchargement direct](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
### 🚀 Large v3 Turbo (Recommandé)\r
\r
[👉 Configuration magique](https://tinyurl.com/yphwban5)  \r
[🔽 Téléchargement direct](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### 🦜 Parakeet TDT 0.6B v3\r
\r
Prend en charge le streaming et est particulièrement adapté à la dictée.\r
\r
[👉 Voir le modèle](https://huggingface.co/vibe-app/parakeet-tdt-0.6b-v3-gguf/tree/main)  \r
[🔽 Télécharger Q4_K_M](https://huggingface.co/vibe-app/parakeet-tdt-0.6b-v3-gguf/resolve/main/parakeet-tdt-0.6b-v3-Q4_K_M.gguf?download=true)\r
\r
### ⚡ Nemotron 3.5 ASR Streaming 0.6B\r
\r
Prend en charge le streaming et est particulièrement adapté à la dictée.\r
\r
[👉 Voir le modèle](https://huggingface.co/vibe-app/nemotron-3.5-asr-streaming-0.6b-gguf)  \r
[🔽 Télécharger Q4_K_M](https://huggingface.co/vibe-app/nemotron-3.5-asr-streaming-0.6b-gguf/resolve/main/nemotron-3.5-asr-streaming-0.6b-Q4_K_M.gguf?download=true)\r
\r
### Modèles optimisés pour d'autres langues\r
\r
<details>\r
<summary>✡️ Hébreu (Ivrit)</summary>\r
\r
Spécialisé pour les données en langue hébraïque (Ivrit), optimisé pour une grande rapidité et précision dans les tâches en hébreu.\r
\r
[👉 Configuration magique (Large v3 Turbo)](https://tinyurl.com/t9r3tyxk)  \r
[🔽 Téléchargement direct (Large v3 Turbo)](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>🇳🇴 Norvégien</summary>\r
	\r
Optimisé pour le norvégien par l'[AI Lab de la Bibliothèque nationale de Norvège](https://huggingface.co/NbAiLab).\r
\r
[👉 Configuration magique (medium)](https://tinyurl.com/5wzb9ux8)  \r
[🔽 Téléchargement direct (medium)](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
\r
[👉 Configuration magique (large)](https://tinyurl.com/f228efbu)  \r
[🔽 Téléchargement direct (large)](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
D'autres modèles de tailles plus petites sont disponibles via [leur page de téléchargement huggingface](https://huggingface.co/NbAiLab/nb-whisper-large).  \r
Trouvez la taille souhaitée, téléchargez le fichier _ggml-model.bin_, renommez-le, puis placez-le dans le dossier des modèles de vibe.\r
\r
</details>\r
\r
<details>\r
<summary>🇸🇪 Suédois</summary>\r
\r
Optimisé pour le suédois par le [Data Lab de la Bibliothèque nationale de Suède](https://huggingface.co/KBLab).\r
\r
[👉 Configuration magique (medium)](https://tinyurl.com/ynawnc33)  \r
[🔽 Téléchargement direct (medium)](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
\r
[👉 Configuration magique (large v3)](https://tinyurl.com/46dvpeky)  \r
[🔽 Téléchargement direct (large v3)](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
D'autres modèles de tailles plus petites sont disponibles via [leur page de téléchargement huggingface](https://huggingface.co/KBLab/kb-whisper-large).  \r
Trouvez la taille souhaitée, téléchargez le fichier _ggml-model.bin_, renommez-le, puis placez-le dans le dossier des modèles de vibe.\r
\r
</details>\r
</details>\r
\r
Amusez-vous à explorer ces modèles et à enrichir votre expérience Prosa ! 🌐✨\r
\r
### Envie de plus ?\r
\r
Trouvez des modèles supplémentaires ici :\r
\r
[👉 Voir plus de modèles](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
---\r
\r
### Préparez vos propres modèles\r
\r
<details>\r
<summary>Convertir des transformers en GGML</summary>\r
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
