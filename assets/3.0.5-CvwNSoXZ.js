const e=`---\r
version: 3.0.5\r
date: 2025-04-24\r
title: "Dodano obsługę języka rosyjskiego w konfiguracji i18n"\r
source: 58d4bfe7ec4c\r
---\r
\r
## New\r
\r
- 🌍 Dodano obsługę języka rosyjskiego w konfiguracji i18n\r
- 🚀 Ulepszono funkcję pobierania modeli i ustawiono model Hebrew-AI dla lokalizacji hebrajskiej\r
- 📁 Rekurencyjna transkrypcja folderu\r
- @vladkor97 wniósł swój pierwszy wkład w https://github.com/thewh1teagle/vibe/pull/559\r
- @CarlosReyesPena wniósł swój pierwszy wkład w https://github.com/thewh1teagle/vibe/pull/572\r
- @jdsmith104 wniósł swój pierwszy wkład w https://github.com/thewh1teagle/vibe/pull/583\r
- @fatslow wniósł swój pierwszy wkład w https://github.com/thewh1teagle/vibe/pull/606\r
\r
## Improved\r
\r
- 🏎️ Zastąpiono największy model Ivrit szybszym modelem Turbo (niemal tak dokładnym jak Large v2, lepszym w segmentacji napisów)\r
- 📝 Zaktualizowano instrukcje konwersji modelu dla łatwiejszej konfiguracji i większej wydajności\r
- 🧠 Mądrzejsza transkrypcja! Możesz teraz kontrolować, jak model wybiera, co powiedzieć (strategia próbkowania + rozmiar wiązki)\r
`;export{e as default};
