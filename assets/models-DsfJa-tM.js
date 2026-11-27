const r=`<!-- source: 2ba82c89c1c5 -->\r
\r
# Локальные модели для Prosa\r
\r
Prosa выполняет распознавание речи и разделение дикторов прямо на вашем компьютере. Выберите модель ниже в зависимости от того, что для вас важнее: **точность на встречах**, **диктовка с низкой задержкой** или **низкая нагрузка на CPU**.\r
\r
## Рекомендуемые модели\r
\r
### Large v3 Turbo (рекомендуется для встреч)\r
\r
Высокая точность почти на 100 языках и заметно более быстрый вывод, чем у полной Large v3. Идеально для гибридных заметок о встречах, интервью и звонков с несколькими участниками.\r
\r
- [Прямая загрузка (GGML)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3 (рекомендуется для живой диктовки)\r
\r
Быстрая потоковая архитектура для голосовой диктовки в реальном времени и плавающей капсулы Prosa.\r
\r
- [Репозиторий модели](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Средние и малые модели Whisper\r
\r
Сбалансированный расход памяти для ноутбуков без дискретного GPU; также поддерживают прямой перевод на английский (\`small\`, \`medium\`, \`large\`).\r
\r
- [Скачать Medium (\`ggml-medium.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [Скачать Tiny (\`ggml-tiny.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## Разделение дикторов и голосовые отпечатки\r
\r
Prosa сочетает модели транскрипции с локальными **Silero VAD**, а также эмбеддингами **Sortformer** и **WeSpeaker CAM++**, поэтому ваши встречи автоматически разделяются по дикторам, а постоянные участники распознаются в **Настройки → Профиль / Голосовой отпечаток** без отправки биометрии голоса на внешние серверы.\r
\r
## Модели Whisper для отдельных языков\r
\r
<details>\r
<summary>Иврит (Ivrit)</summary>\r
\r
Оптимизировано для встреч и диктовки на иврите:\r
\r
- [Прямая загрузка (Large v3 Turbo Ivrit)](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>Норвежский (NB-Whisper)</summary>\r
\r
Дообучено в [AI Lab Национальной библиотеки Норвегии](https://huggingface.co/NbAiLab):\r
\r
- [Скачать NB-Whisper Medium](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [Скачать NB-Whisper Large](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Скачайте файл \`.bin\`, переименуйте его и поместите в папку моделей Prosa (**Настройки → Модели → Открыть папку**).\r
\r
</details>\r
\r
<details>\r
<summary>Шведский (KB-Whisper)</summary>\r
\r
Дообучено в [Data Lab Национальной библиотеки Швеции](https://huggingface.co/KBLab):\r
\r
- [Скачать KB-Whisper Medium](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [Скачать KB-Whisper Large](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Скачайте файл \`.bin\`, переименуйте его и поместите в папку моделей Prosa (**Настройки → Модели → Открыть папку**).\r
\r
</details>\r
\r
---\r
\r
## Другие модели GGML\r
\r
Изучите полный каталог Whisper GGML на [huggingface.co/ggerganov/whisper.cpp](https://huggingface.co/ggerganov/whisper.cpp/tree/main) и поместите любую совместимую модель \`.bin\` или \`.gguf\` в локальную папку моделей Prosa.\r
`;export{r as default};
