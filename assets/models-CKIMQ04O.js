const r=`<!-- source: 1eb180e737bf -->\r
\r
# Локални модели за Prosa\r
\r
Prosa превръща речта в текст и разпознава кой говори на вашия собствен компютър. Изберете модел по-долу според това, което ви е най-важно: **точност на срещите**, **бърза диктовка** или **добра работа на скромен компютър**.\r
\r
## Препоръчани модели\r
\r
### Large v3 Turbo (препоръчан за срещи)\r
\r
Много точен на близо 100 езика и значително по-бърз от пълния Large v3. Най-подходящ за срещи, интервюта и разговори с няколко души.\r
\r
- [Директно изтегляне (GGML)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3 (препоръчан за диктовка на живо)\r
\r
Пише, докато говорите, почти без закъснение. Най-подходящ за диктовка.\r
\r
- [Хранилище на модела](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Модели Whisper Medium и Small\r
\r
По-леки, за лаптопи без графична карта. Моделите \`small\`, \`medium\` и \`large\` могат и да превеждат направо на английски.\r
\r
- [Изтегляне на Medium (\`ggml-medium.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [Изтегляне на Tiny (\`ggml-tiny.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## Кой какво е казал\r
\r
Освен модела за транскрипция Prosa разделя гласовете в срещата и се учи да разпознава хората, които срещате често (**Настройки → Профил / Гласов отпечатък**). Всичко работи на вашия компютър и никакви гласови данни не се изпращат никъде. За любопитните: използва **Silero VAD**, **Sortformer** и **WeSpeaker CAM++**.\r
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
