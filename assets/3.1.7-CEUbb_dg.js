const i=`---\r
version: 3.1.7\r
date: 2026-09-04\r
title: "Nadaj imiona mówcom"\r
source: 1d484a56a2e2\r
---\r
\r
## New\r
\r
- 🗣️ **Nadaj imiona mówcom** — kliknij etykietę "Mówca 1" w ukończonym transkrypcie i wpisz imię. Zastępuje ono etykietę w każdej linii tego mówcy, na ekranie i w każdym eksporcie (tekst, Markdown, HTML, SRT, VTT, PDF, DOCX; JSON zachowuje indeks i dodaje \`speakerName\`). Imiona są zapisywane razem z projektem, więc są tam po ponownym otwarciu\r
- 🎯 **Przypisz linię do właściwego mówcy** — ten sam popover przenosi jedną linię do innego mówcy albo do nowego. Krótka linia, którą diaryzacja zostawiła bez żadnego mówcy, pokazuje teraz przerywany placeholder, żeby można było go przypisać. Sona 0.6.2 przypisuje też takie linie do najbliższej wypowiedzi mówcy w promieniu 1,5 sekundy, więc znacznie mniej z nich trafia nieoznaczonych w ogóle\r
- 🔗 **Transkrybuj kilka linków naraz** — wklej grupę linków do pola linku albo dodawaj je pojedynczo przyciskiem plus, a ustawią się w kolejce na liście poniżej. Pobierają się po kolei; ten, który zawiedzie, jest pomijany i wypisywany na końcu, a reszta trafia od razu do transkrypcji. Pole czyści się, gdy tylko przebieg się zaczyna\r
\r
## Fixed\r
\r
- 🦜 **Prompt Whisper już nie blokuje Parakeet ani Nemotron** — te silniki nie przyjmują promptu, a zapisany powodował, że każdy przebieg kończył się błędem "does not support text prompts". Prompt jest teraz pomijany w zapytaniu, gdy załadowany model zgłasza, że nie umie go użyć (podobnie przełącznik tłumaczenia), więc zostaje zapisany na wypadek powrotu do Whisper. Pole promptu w Ustawieniach informuje o tym, gdy wybrany model go ignoruje\r
- 🪟 **Linki z tytułami spoza alfabetu łacińskiego już nie zawodzą na Windows** — yt-dlp może wypisywać bajty, które nie są UTF-8, a odczyt jego wyjścia przerywał całe pobieranie na pierwszym takim znaku. Dzięki @mikemikimike (#1473)\r
`;export{i as default};
