const e=`<!-- source: 2ba82c89c1c5 -->\r
\r
# Modelos locales para Prosa\r
\r
Prosa ejecuta la transcripción de voz y la diarización de hablantes directamente en tu computadora. Elige un modelo a continuación según priorices la **precisión en reuniones**, el **dictado por voz de baja latencia** o el **uso ligero de CPU**.\r
\r
## Modelos recomendados\r
\r
### Large v3 Turbo (recomendado para reuniones)\r
\r
Alta precisión en casi 100 idiomas con una inferencia mucho más rápida que Large v3 completo; ideal para notas de reunión híbridas, entrevistas y llamadas con varios hablantes.\r
\r
- [Descarga directa (GGML)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3 (recomendado para dictado en vivo)\r
\r
Arquitectura de streaming rápida, pensada para el dictado por voz en tiempo real y la píldora flotante de Prosa.\r
\r
- [Repositorio del modelo](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Modelos Whisper Medium y Small\r
\r
Uso de memoria equilibrado para laptops sin GPU dedicada; también admiten traducción directa al inglés (\`small\`, \`medium\`, \`large\`).\r
\r
- [Descargar Medium (\`ggml-medium.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [Descargar Tiny (\`ggml-tiny.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## Diarización de hablantes y huellas de voz\r
\r
Prosa combina los modelos de transcripción con **Silero VAD**, **Sortformer** y embeddings **WeSpeaker CAM++** locales, para que tus reuniones separen automáticamente a los hablantes y reconozcan a los participantes recurrentes en **Configuración → Perfil / Huella de voz**, sin enviar datos biométricos de voz a servidores externos.\r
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
