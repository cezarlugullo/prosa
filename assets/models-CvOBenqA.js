const e=`<!-- source: 2ba82c89c1c5 -->\r
\r
# Modèles locaux pour Prosa\r
\r
Prosa exécute la transcription vocale et la diarisation des locuteurs directement sur votre ordinateur. Choisissez un modèle ci-dessous selon que vous privilégiez la **précision en réunion**, la **dictée vocale à faible latence** ou une **utilisation légère du processeur**.\r
\r
## Modèles recommandés\r
\r
### Large v3 Turbo (recommandé pour les réunions)\r
\r
Haute précision dans près de 100 langues, avec une inférence nettement plus rapide que Large v3 complet. Idéal pour les notes de réunion hybrides, les entretiens et les appels à plusieurs intervenants.\r
\r
- [Téléchargement direct (GGML)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3 (recommandé pour la dictée en direct)\r
\r
Architecture de streaming rapide conçue pour la dictée vocale en temps réel et la pilule flottante de Prosa.\r
\r
- [Dépôt du modèle](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Modèles Whisper Medium et Small\r
\r
Empreinte mémoire équilibrée pour les ordinateurs portables sans GPU dédié ; prennent aussi en charge la traduction directe vers l'anglais (\`small\`, \`medium\`, \`large\`).\r
\r
- [Télécharger Medium (\`ggml-medium.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [Télécharger Tiny (\`ggml-tiny.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## Diarisation des locuteurs et empreintes vocales\r
\r
Prosa associe les modèles de transcription aux embeddings locaux **Silero VAD**, **Sortformer** et **WeSpeaker CAM++** : vos réunions séparent automatiquement les locuteurs et reconnaissent les participants récurrents dans **Paramètres → Profil / Empreinte vocale**, sans envoyer de données biométriques vocales à des serveurs externes.\r
\r
## Modèles Whisper spécialisés par langue\r
\r
<details>\r
<summary>Hébreu (Ivrit)</summary>\r
\r
Optimisé pour les réunions et la dictée en hébreu :\r
\r
- [Téléchargement direct (Large v3 Turbo Ivrit)](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>Norvégien (NB-Whisper)</summary>\r
\r
Affiné par l'[AI Lab de la Bibliothèque nationale de Norvège](https://huggingface.co/NbAiLab) :\r
\r
- [Télécharger NB-Whisper Medium](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [Télécharger NB-Whisper Large](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Téléchargez le fichier \`.bin\`, renommez-le et placez-le dans votre dossier de modèles Prosa (**Paramètres → Modèles → Ouvrir le dossier**).\r
\r
</details>\r
\r
<details>\r
<summary>Suédois (KB-Whisper)</summary>\r
\r
Affiné par le [Data Lab de la Bibliothèque nationale de Suède](https://huggingface.co/KBLab) :\r
\r
- [Télécharger KB-Whisper Medium](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [Télécharger KB-Whisper Large](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Téléchargez le fichier \`.bin\`, renommez-le et placez-le dans votre dossier de modèles Prosa (**Paramètres → Modèles → Ouvrir le dossier**).\r
\r
</details>\r
\r
---\r
\r
## Parcourir d'autres modèles GGML\r
\r
Explorez le catalogue Whisper GGML complet sur [huggingface.co/ggerganov/whisper.cpp](https://huggingface.co/ggerganov/whisper.cpp/tree/main) et déposez n'importe quel modèle \`.bin\` ou \`.gguf\` compatible dans le répertoire des modèles locaux de Prosa.\r
`;export{e as default};
