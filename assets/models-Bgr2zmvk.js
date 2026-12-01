const e=`<!-- source: 1eb180e737bf -->\r
\r
# Modelos locales para Prosa\r
\r
Prosa convierte la voz en texto, y reconoce quién está hablando, en tu propia computadora. Elige un modelo a continuación según lo que más te importe: la **precisión en reuniones**, el **dictado rápido** o que **funcione bien en una computadora modesta**.\r
\r
## Modelos recomendados\r
\r
### Large v3 Turbo (recomendado para reuniones)\r
\r
Muy preciso en casi 100 idiomas y mucho más rápido que el Large v3 completo. Ideal para reuniones, entrevistas y llamadas con varias personas.\r
\r
- [Descarga directa (GGML)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3 (recomendado para dictado en vivo)\r
\r
Escribe mientras hablas, casi sin retraso. Ideal para dictar.\r
\r
- [Repositorio del modelo](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Modelos Whisper Medium y Small\r
\r
Más ligeros, para laptops sin tarjeta gráfica. Los modelos \`small\`, \`medium\` y \`large\` también pueden traducir directo al inglés.\r
\r
- [Descargar Medium (\`ggml-medium.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [Descargar Tiny (\`ggml-tiny.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## Quién dijo qué\r
\r
Además del modelo de transcripción, Prosa separa las voces de la reunión y aprende a reconocer a las personas con las que te reúnes seguido (**Configuración → Perfil / Huella de voz**). Todo funciona en tu computadora y no se envía ningún dato de voz a ninguna parte. Para los curiosos de la parte técnica: usa **Silero VAD**, **Sortformer** y **WeSpeaker CAM++**.\r
\r
## Modelos Whisper especializados por idioma\r
\r
<details>\r
<summary>Hebreo (Ivrit)</summary>\r
\r
Optimizado para reuniones y dictado en hebreo:\r
\r
- [Descarga directa (Large v3 Turbo Ivrit)](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>Noruego (NB-Whisper)</summary>\r
\r
Ajustado por el [AI Lab de la Biblioteca Nacional de Noruega](https://huggingface.co/NbAiLab):\r
\r
- [Descargar NB-Whisper Medium](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [Descargar NB-Whisper Large](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Descarga el archivo \`.bin\`, renómbralo y colócalo en la carpeta de modelos de Prosa (**Configuración → Modelos → Abrir carpeta**).\r
\r
</details>\r
\r
<details>\r
<summary>Sueco (KB-Whisper)</summary>\r
\r
Ajustado por el [Data Lab de la Biblioteca Nacional de Suecia](https://huggingface.co/KBLab):\r
\r
- [Descargar KB-Whisper Medium](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [Descargar KB-Whisper Large](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Descarga el archivo \`.bin\`, renómbralo y colócalo en la carpeta de modelos de Prosa (**Configuración → Modelos → Abrir carpeta**).\r
\r
</details>\r
\r
---\r
\r
## Explora más modelos GGML\r
\r
Explora el catálogo completo de Whisper GGML en [huggingface.co/ggerganov/whisper.cpp](https://huggingface.co/ggerganov/whisper.cpp/tree/main) y coloca cualquier modelo \`.bin\` o \`.gguf\` compatible en el directorio local de modelos de Prosa.\r
`;export{e as default};
