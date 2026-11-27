const e=`---\r
version: 3.1.1\r
date: 2026-08-22\r
title: "Nagrywaj z telefonu"\r
source: 2eedd4db03fc\r
---\r
\r
## New\r
\r
- 📱 Nagrywaj z telefonu: zeskanuj raz kod QR w \`Ustawienia → Telefon\`, a twój telefon będzie mógł wysyłać nagrania do tego komputera — transkrybuje je modelem, który już masz załadowany, i od razu odsyła tekst z powrotem\r
- 🏠 Strona telefonu to aplikacja webowa, którą dodajesz do ekranu głównego: nic do instalowania ze sklepu z aplikacjami, żadnego konta, i działa zarówno przez sieć komórkową, jak i wifi\r
- 🔒 Dźwięk podróżuje przez szyfrowane połączenie peer-to-peer oparte na [iroh](https://www.iroh.computer/) — przeglądarki na telefonach nie potrafią wykonać hole-punchingu, więc dane przechodzą przez przekaźnik, który widzi wyłącznie zaszyfrowany tekst, nigdy twoje audio\r
- 💾 Nagrania z telefonu są zapisywane w \`Documents/Vibe\` i pojawiają się w Ostatnich jak każdy inny transkrypt, a nagranie bezpiecznie czeka na telefonie, aż komputer znów będzie osiągalny\r
- 🌍 Lista języków na telefonie pochodzi z aktualnie załadowanego modelu, więc zawsze oferuje dokładnie to, co faktycznie potrafi twój komputer\r
- 🚀 Nowe ustawienie "Uruchamiaj przy starcie systemu", domyślnie wyłączone, obok "Działaj dalej w zasobniku systemowym" — razem sprawiają, że komputer jest osiągalny, gdy sięgasz po telefon\r
- 🌐 Każdy nowy ekran jest przetłumaczony na wszystkie 22 języki\r
`;export{e as default};
