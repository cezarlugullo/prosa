const o=`---\r
version: 3.0.23\r
date: 2026-07-15\r
title: "Naprawiono Prosa i Sona pozostające otwarte po wyjściu na Windows, co mogło zajmować pamięć GPU i uniemożliwiać ponowne uruchomienie"\r
source: fdb412bf967c\r
---\r
\r
## New\r
\r
- 🧠 Dodano ustawienie zaawansowane do automatycznego zwalniania nieaktywnych modeli transkrypcji i uwalniania RAM/VRAM; ustaw je na 0, aby modele zostawały załadowane\r
- ⏱️ Zabezpieczono aktywne przesyłanie plików, VAD, diaryzację i długie transkrypcje przed wygaszaniem z powodu bezczynności — czas oczekiwania liczy się dopiero po zakończeniu przetwarzania\r
- 🌍 Dodano tłumaczenia ustawienia bezczynności modelu we wszystkich obsługiwanych językach\r
\r
## Improved\r
\r
- ⚡ Usprawniono ponowne użycie modelu, dzięki czemu Sona pomija ponowne ładowanie już załadowanego pasującego modelu\r
- 🔄 Zaktualizowano Sona do v0.3.5 z monitorowaniem procesu nadrzędnego na Windows i niezawodnym sprzątaniem procesów potomnych\r
\r
## Fixed\r
\r
- 🪟 Naprawiono Prosa i Sona pozostające otwarte po wyjściu na Windows, co mogło zajmować pamięć GPU i uniemożliwiać ponowne uruchomienie\r
`;export{o as default};
