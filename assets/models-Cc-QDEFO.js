const r=`<!-- source: 1eb180e737bf -->\r
\r
# Локальные модели для Prosa\r
\r
Prosa превращает речь в текст и определяет, кто говорит, прямо на вашем компьютере. Выберите модель ниже в зависимости от того, что для вас важнее: **точность на встречах**, **быстрая диктовка** или **хорошая работа на скромном компьютере**.\r
\r
## Рекомендуемые модели\r
\r
### Large v3 Turbo (рекомендуется для встреч)\r
\r
Очень точная почти на 100 языках и заметно быстрее полной Large v3. Лучший выбор для встреч, интервью и звонков с несколькими участниками.\r
\r
- [Прямая загрузка (GGML)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3 (рекомендуется для живой диктовки)\r
\r
Пишет по мере того, как вы говорите, почти без задержки. Лучший выбор для диктовки.\r
\r
- [Репозиторий модели](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Средние и малые модели Whisper\r
\r
Более лёгкие, для ноутбуков без видеокарты. Модели \`small\`, \`medium\` и \`large\` умеют также переводить сразу на английский.\r
\r
- [Скачать Medium (\`ggml-medium.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [Скачать Tiny (\`ggml-tiny.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## Кто что сказал\r
\r
Помимо модели расшифровки, Prosa разделяет голоса на встрече и учится узнавать людей, с которыми вы встречаетесь часто (**Настройки → Профиль / Голосовой отпечаток**). Всё работает на вашем компьютере, голосовые данные никуда не отправляются. Для любопытных: используются **Silero VAD**, **Sortformer** и **WeSpeaker CAM++**.\r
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
