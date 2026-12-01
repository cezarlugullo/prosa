const a=`---\r
version: 3.1.11\r
date: 2026-09-04\r
title: "Automatyczny eksport: każdy transkrypt zapisany tam, gdzie chcesz"\r
source: cea7bdf138db\r
---\r
\r
## New\r
\r
- 📤 **Automatyczny eksport** — włącz go raz w Ustawienia → Transkrypcja, a każdy transkrypt zostaje zapisany zaraz po zakończeniu, w wybranych formatach (VTT, SRT, tekst, Markdown, JSON, CSV, DOCX, PDF, HTML), obok nagrania, w folderze projektów lub w jednym wskazanym folderze. Istniejące pliki są zachowywane, chyba że poprosisz o ich zastąpienie, a jeśli folderu nagrania nie da się zapisać, używany jest folder projektów. To przywraca to, co robiła dawna strona wsadowa, dla całej aplikacji\r
- 🏁 **Moment wsadu** — transkrybowanie kilku plików pokazuje teraz postęp całego przebiegu z szacowanym czasem i kończy się kartą, która mówi, ile plików wyeksportowano, pominięto lub ile się nie udało, z przyciskiem Otwórz folder, oraz jednym powiadomieniem systemowym dla całego wsadu. Każdy plik na liście pokazuje, co powstało\r
- 🧭 **Menu eksportu we wsadzie** — przycisk Eksportuj staje się menu z opcjami Eksportuj ten transkrypt, Eksportuj wszystkie ukończone dla tego, co powstało zanim włączono automatyczny eksport, oraz ustawieniem automatycznego eksportu. Dzięki @LivingInternet za zgłoszenie (#1480)\r
\r
## Improved\r
\r
- 🌓 **Przełącznik motywu** — słońce i księżyc w Ustawieniach zamiast listy rozwijanej\r
- 🗂️ **Każda ścieżka audio jest słyszana** — nagranie z kilkoma ścieżkami audio (OBS, Discord, po jednej na mówcę) było transkrybowane tylko z jednej ścieżki; teraz reszta jest domiksowywana, więc pojawia się każdy mówca, a silnik nie powtarza już linii nad ciszą, której nigdy nie miał usłyszeć\r
\r
## Fixed\r
\r
- 🔁 **Powtarzane zdanie przez minuty** — pętla zgłaszana przy nagraniach wielościeżkowych, gdy model słyszał ciszę na pominiętej ścieżce, podczas gdy mówca dalej mówił, znika wraz z powyższą zmianą (#1518, #1505)\r
`;export{a as default};
