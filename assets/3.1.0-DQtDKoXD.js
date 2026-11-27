const a=`---\r
version: 3.1.0\r
date: 2026-08-21\r
title: "Przeprojektowano całą aplikację wokół jednego ekranu przeciągnij-i-transkrybuj, z panelem ostatnich, który można zmieniać rozmiarem i przeszukiwać"\r
source: 0cac225daafc\r
---\r
\r
## New\r
\r
- 🎨 Przeprojektowano całą aplikację wokół jednego ekranu przeciągnij-i-transkrybuj, z panelem ostatnich, który można zmieniać rozmiarem i przeszukiwać\r
- ✍️ Przebudowano edycję transkryptu: kliknięcie w dowolnym miejscu linii ustawia kursor tam, gdzie kliknięto, Enter/Tab/strzałki przenoszą między liniami, Escape cofa zmianę\r
- 🎧 Odtwarzana linia podświetla się w trakcie odtwarzania, widok podąża za nią, a kliknięcie znacznika czasu odtwarza od tego miejsca\r
- 👀 Nowe opcje widoku transkryptu — rozmiar tekstu, znaczniki czasu, etykiety mówców i kierunek tekstu\r
- 📂 Jeden selektor przyjmuje pliki i foldery razem na macOS, a foldery nadal działają przez przeciągnij-i-upuść wszędzie\r
- ⌨️ Globalny skrót dyktowania ustawia się, naciskając klawisze, z gotowymi kombinacjami dla tych zarezerwowanych przez macOS\r
- 🔔 Opcjonalne "działaj dalej w zasobniku": zamknięcie okna zostawia Prosa działający dla globalnego dyktowania, domyślnie wyłączone (dzięki @eggie04)\r
- ⚙️ Ustawienia przeniesiono z magazynu przeglądarki do edytowalnego pliku app_config.json — agenci i ludzie mogą go odczytywać i zmieniać, a Prosa od razu wychwytuje zmianę\r
- 🔢 Każde pole liczbowe w ustawieniach stało się licznikiem, który można przytrzymać, w który można wpisać wartość lub który można zresetować, z rozpisanymi słownie "Nigdy" i "Automatycznie"\r
- 🌍 Dodano czeski (dzięki @feretCZ), bułgarski i niemiecki (dzięki @nimdassdev); wszystkie 22 języki są kompletne\r
\r
## Improved\r
\r
- 🤖 Podsumowania AI działają teraz z głównego okna: automatycznie po transkrypcji, gdy włączone, albo na żądanie z menu AI transkryptu, renderowane jako markdown i zapisywane razem z transkryptem\r
- 🔁 Ponowna transkrypcja z panelu bocznego pyta teraz najpierw o język, model i opcje\r
- 🆙 Oczekująca aktualizacja jest pokazywana na przełączniku panelu bocznego zamiast chować się w menu\r
\r
## Fixed\r
\r
- 🔤 Naprawiono ignorowanie rozszerzeń pisanych wielkimi literami, więc folder z plikami .MP3 nie jest już pusty (dzięki @plmelancon)\r
- 🐛 Zgłoszenia błędów w aplikacji przychodzą teraz z tytułem będącym rzeczywistym błędem zamiast "App reports bug"\r
- ↔️ Poprawki RTL wszędzie: panel boczny zostaje po lewej stronie okna, oś czasu odtwarzacza przeciąga się we właściwą stronę, a skróty czyta się od lewej do prawej\r
`;export{a as default};
