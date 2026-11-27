const r=`<!-- source: 2ba82c89c1c5 -->\r
\r
# Локални модели за Prosa\r
\r
Prosa извършва разпознаването на реч и разделянето на говорителите (диаризация) директно на вашия компютър. Изберете модел по-долу в зависимост от това дали давате приоритет на **точността при срещи**, **диктовката с ниско закъснение** или **леката работа на процесора**.\r
\r
## Препоръчани модели\r
\r
### Large v3 Turbo (препоръчан за срещи)\r
\r
Висока точност при почти 100 езика и значително по-бърза обработка от пълния Large v3 — идеален за хибридни бележки от срещи, интервюта и разговори с много участници.\r
\r
- [Директно изтегляне (GGML)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3 (препоръчан за диктовка на живо)\r
\r
Бърза поточна архитектура, създадена за гласова диктовка в реално време и за плаващата лентичка на Prosa.\r
\r
- [Хранилище на модела](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Модели Whisper Medium и Small\r
\r
Балансиран обем памет за лаптопи без отделна видеокарта; поддържат и директен превод на английски (\`small\`, \`medium\`, \`large\`).\r
\r
- [Изтегляне на Medium (\`ggml-medium.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [Изтегляне на Tiny (\`ggml-tiny.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## Разделяне на говорителите и гласови отпечатъци\r
\r
Prosa съчетава моделите за транскрипция с локалните **Silero VAD**, **Sortformer** и вграждания **WeSpeaker CAM++**, така че срещите ви автоматично да разделят говорителите и да разпознават повтарящите се участници в **Настройки → Профил / Гласов отпечатък**, без гласовите биометрични данни да се изпращат към външни сървъри.\r
\r
## Модели на Whisper, специализирани по език\r
\r
<details>\r
<summary>Иврит (Ivrit)</summary>\r
\r
Оптимизиран за срещи и диктовка на иврит:\r
\r
- [Директно изтегляне (Large v3 Turbo Ivrit)](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>Норвежки (NB-Whisper)</summary>\r
\r
Дообучен от [AI Lab към Националната библиотека на Норвегия](https://huggingface.co/NbAiLab):\r
\r
- [Изтегляне на NB-Whisper Medium](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [Изтегляне на NB-Whisper Large](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Изтеглете файла \`.bin\`, преименувайте го и го поставете в папката с модели на Prosa (**Настройки → Модели → Отвори папката**).\r
\r
</details>\r
\r
<details>\r
<summary>Шведски (KB-Whisper)</summary>\r
\r
Дообучен от [Data Lab към Националната библиотека на Швеция](https://huggingface.co/KBLab):\r
\r
- [Изтегляне на KB-Whisper Medium](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [Изтегляне на KB-Whisper Large](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Изтеглете файла \`.bin\`, преименувайте го и го поставете в папката с модели на Prosa (**Настройки → Модели → Отвори папката**).\r
\r
</details>\r
\r
---\r
\r
## Разгледайте още модели GGML\r
\r
Разгледайте пълния каталог на Whisper GGML на [huggingface.co/ggerganov/whisper.cpp](https://huggingface.co/ggerganov/whisper.cpp/tree/main) и поставете всеки съвместим модел \`.bin\` или \`.gguf\` в локалната папка с модели на Prosa.\r
`;export{r as default};
