const a=`---\r
version: 3.2.2\r
date: 2026-09-05\r
title: "Telefony zostają sparowane, a aplikacja mówi w twoim języku wszędzie"\r
source: a6d3a6948979\r
---\r
\r
## New\r
\r
- 📱 **Telefony zostają sparowane** — Ustawienia → Telefon wyświetla każdy podłączony telefon, z nazwą, jaką sam podał, i datą sparowania. Każdy ma własne poświadczenie, więc odwołanie zgubionego telefonu nie rusza pozostałych. Odwołaj wszystkie jest dostępne, gdy wolisz zacząć od nowa, a parowanie wraca teraz na stronę Telefonu zamiast zostawiać cię na kodzie\r
- 🌍 **Notatki wydania i dokumentacja w twoim języku** — każde wydanie od 0.0.2 oraz strony Instalacja i Modele są przetłumaczone na wszystkie 14 języków strony. Wpis, którego jeszcze nikt nie przetłumaczył, zostaje po angielsku zamiast mieszać dwa języki w jednym akapicie\r
- 🆕 **Co nowego** — wersja na dole Ustawień otwiera notatki dla działającej wersji\r
\r
## Improved\r
\r
- 🧭 **Ustawienia czytają się lepiej** — czytelniejsze nagłówki sekcji, a Opcje Whispera, Przetwarzanie dźwięku i parowanie telefonu mają teraz osobne strony zamiast okna na oknie. Przełączanie między sekcjami jest natychmiastowe\r
- 🗣️ **Sama aplikacja jest w pełni przetłumaczona** — 123 ciągi, które we wszystkich 21 językach spadały do angielskiego, są uzupełnione, od automatycznego eksportu po Asystenta AI\r
- 🎬 **Wynik dyktowania** — czytelniejsze ikony pokazujące, dokąd trafia tekst, a rejestracja skrótu informuje teraz, czy się powiodła\r
- 🇮🇱 **Strony od prawej do lewej** — hebrajski czyta się od prawej do lewej wszędzie, a bloki kodu i ścieżki plików zostają od lewej do prawej tam, gdzie powinny\r
\r
## Fixed\r
\r
- ⌨️ **Nieaktualne skróty** — globalny skrót pozostawiony zarejestrowany po wcześniejszym uruchomieniu jest czyszczony przy starcie, więc klawisz, który naciskasz, to ten, który działa\r
- 🎙️ **Transkrypcja z telefonu** — Silero VAD wczytuje się poprawnie dla nagrań wysłanych z telefonu\r
- 🔢 **Limity dekodera** — ograniczone do ośmiu zarówno w interfejsie, jak i w silniku, więc wysoka wartość nie może już zatrzymać transkrypcji\r
`;export{a as default};
