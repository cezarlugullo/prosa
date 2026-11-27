const n=`---\r
version: 1.0.7\r
date: 2024-05-20\r
title: "Naprawiono błąd JS „not a number” w podglądzie na żywo"\r
source: f9980f8a36d6\r
---\r
\r
## New\r
\r
- Ulepszono wygląd, zamieniając nazwę pliku w odtwarzaczu audio w link po najechaniu kursorem\r
- Pokaż logi na \`Windows\`, wykonując poniższe polecenie w \`cmd.exe\`:\r
- dodano logi sprawdzające, czy procesor obsługuje instrukcję \`f16c\`\r
- użyto crate \`showfile\`, by otwierać pliki z zaznaczeniem w menedżerze plików\r
- Dodano plik binarny \`Nvidia\` (transkrypcja 1 godziny w mniej niż 5 minut)\r
\r
## Fixed\r
\r
- Naprawiono błąd JS „not a number” w podglądzie na żywo (Dzięki @Ifan24 za zgłoszenie)\r
- Naprawiono zachowanie przy otwieraniu ustawień — domyślny język transkrypcji pozostaje bez zmian zamiast się zmieniać\r
- Dodano plik binarny bez \`avx\` na wypadek awarii na starych CPU\r
`;export{n as default};
