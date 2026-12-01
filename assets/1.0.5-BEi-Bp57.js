const n=`---\r
version: 1.0.5\r
date: 2024-05-15\r
title: "Přidána možnost přetáhnout soubory do okna"\r
source: 4bbf7fb4e6fc\r
---\r
\r
## New\r
\r
- Přidána možnost přetáhnout soubory do okna\r
- Přidána možnost otevřít soubor pravým kliknutím -> \`Otevřít pomocí\`\r
- animace přetažení souboru\r
- Podpora dalších zvukových formátů, jako je \`opus\` (díky @renatoianhez za návrh)\r
- Přidána možnost otevřít adresář s konfigurací aplikace kvůli logům\r
- Přidány informace o parametrech při najetí myší v pokročilých možnostech (díky @NHLOCAL)\r
- Přidána švédština (díky @2bbe)\r
- Možnost zrušit stahování modelu\r
\r
## Improved\r
\r
- Vylepšeno UX nahrazením onClick za onMouseDown\r
- Vylepšena výchozí velikost okna\r
- Vylepšen design okna nastavení\r
- Aktualizace na nejnovější jádro/pluginy Tauri\r
- Vylepšena offline instalace\r
\r
## Fixed\r
\r
- Přidán log pádu do panic hooku\r
- Oprava animace průběhu na hlavním panelu\r
`;export{n as default};
