const e=`<!-- source: 1eb180e737bf -->\r
\r
# Modèles locaux pour Prosa\r
\r
Prosa transforme la voix en texte, et reconnaît qui parle, sur votre propre ordinateur. Choisissez un modèle ci-dessous selon ce qui compte le plus pour vous : la **précision en réunion**, la **dictée rapide** ou un **bon fonctionnement sur un ordinateur modeste**.\r
\r
## Modèles recommandés\r
\r
### Large v3 Turbo (recommandé pour les réunions)\r
\r
Très précis dans près de 100 langues et bien plus rapide que le Large v3 complet. Idéal pour les réunions, les entretiens et les appels à plusieurs personnes.\r
\r
- [Téléchargement direct (GGML)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3 (recommandé pour la dictée en direct)\r
\r
Écrit pendant que vous parlez, presque sans délai. Idéal pour la dictée.\r
\r
- [Dépôt du modèle](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Modèles Whisper Medium et Small\r
\r
Plus légers, pour les ordinateurs portables sans carte graphique. Les modèles \`small\`, \`medium\` et \`large\` peuvent aussi traduire directement vers l'anglais.\r
\r
- [Télécharger Medium (\`ggml-medium.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [Télécharger Tiny (\`ggml-tiny.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## Qui a dit quoi\r
\r
En plus du modèle de transcription, Prosa sépare les voix de la réunion et apprend à reconnaître les personnes que vous retrouvez souvent (**Paramètres → Profil / Empreinte vocale**). Tout se passe sur votre ordinateur et aucune donnée vocale n'est envoyée ailleurs. Pour les curieux de la technique : il utilise **Silero VAD**, **Sortformer** et **WeSpeaker CAM++**.\r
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
