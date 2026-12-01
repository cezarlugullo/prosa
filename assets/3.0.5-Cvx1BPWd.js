const e=`---\r
version: 3.0.5\r
date: 2025-04-24\r
title: "Добавлена поддержка русского языка в конфигурации i18n"\r
source: 58d4bfe7ec4c\r
---\r
\r
## New\r
\r
- 🌍 Добавлена поддержка русского языка в конфигурации i18n\r
- 🚀 Улучшена загрузка моделей, для локали иврита задана модель Hebrew-AI\r
- 📁 Рекурсивная транскрипция папки\r
- @vladkor97 сделал(а) первый вклад в https://github.com/thewh1teagle/vibe/pull/559\r
- @CarlosReyesPena сделал(а) первый вклад в https://github.com/thewh1teagle/vibe/pull/572\r
- @jdsmith104 сделал(а) первый вклад в https://github.com/thewh1teagle/vibe/pull/583\r
- @fatslow сделал(а) первый вклад в https://github.com/thewh1teagle/vibe/pull/606\r
\r
## Improved\r
\r
- 🏎️ Самая крупная модель Ivrit заменена на более быструю модель Turbo (почти так же точна, как Large v2, но лучше разбивает на субтитры)\r
- 📝 Обновлены инструкции по конвертации моделей для более простой и эффективной настройки\r
- 🧠 Более умная транскрипция! Теперь можно управлять тем, как модель выбирает, что сказать (стратегия сэмплирования и beam size)\r
`;export{e as default};
