const a=`---\r
version: 3.2.1\r
date: 2026-09-04\r
title: "Starsze Maki Intel niż z 2013 roku znów transkrybują"\r
source: 64bdeb29fbb3\r
---\r
\r
## New\r
\r
- 🧮 **Zestaw instrukcji CPU** — Ustawienia → Zaawansowane → Procesor pozwala wybrać Automatyczny, AVX2 lub Bazowy (AVX) dla wersji CPU silnika. Automatyczny dopasowuje się do możliwości procesora; Bazowy wybierz, jeśli transkrypcja kończy się błędem niedozwolonej instrukcji\r
\r
## Fixed\r
\r
- 💥 **Błąd niedozwolonej instrukcji na starszych Makach Intel** — silnik dla macOS na Intelu był kompilowany pod procesor maszyny, na której go budowano, więc Mac Intel starszy niż Haswell (2013) zawieszał się w momencie ładowania modelu. macOS na Intelu dostaje teraz te same dwie wersje CPU co Linux i Windows i przy starcie wybiera właściwą. Gdyby wybór okazał się błędny, Prosa sam uruchamia silnik ponownie na wersji bazowej i to zapamiętuje. Dzięki @I-G-1-1 za zgłoszenie i wynik sysctl (#1499)\r
- 🔍 **Linia AVX2 w zgłoszeniach błędów** — na Makach Intel zawsze pokazywała \`true\`; teraz to prawdziwe sprawdzenie\r
`;export{a as default};
