const e=`---\r
version: 3.1.7\r
date: 2026-09-04\r
title: "Pojmenujte své mluvčí"\r
source: 1d484a56a2e2\r
---\r
\r
## New\r
\r
- 🗣️ **Pojmenujte své mluvčí** — klikněte na štítek "Speaker 1" v dokončeném přepisu a napište jméno. Nahradí štítek na každém řádku daného mluvčího, na obrazovce i v každém exportu (text, Markdown, HTML, SRT, VTT, PDF, DOCX; JSON si ponechá index a přidá \`speakerName\`). Jména se ukládají s projektem, takže tam jsou i po jeho opětovném otevření\r
- 🎯 **Přiřaďte řádek správnému mluvčímu** — stejné vyskakovací okno přesune jeden řádek k jinému mluvčímu, nebo k novému. Krátký řádek, který diarizace nechala úplně bez mluvčího, teď ukazuje přerušovaný zástupný symbol, aby mu bylo možné mluvčího přiřadit. Sona 0.6.2 také takové řádky přiřazuje nejbližšímu úseku mluvčího do 1,5 sekundy, takže jich zůstává neoznačených mnohem méně už od začátku\r
- 🔗 **Přepište více odkazů najednou** — vložte dávku odkazů do pole pro odkazy, nebo je přidávejte jeden po druhém tlačítkem plus, a zařadí se do seznamu pod ním. Stahují se postupně; ten, který selže, se přeskočí a uvede na konci, a ostatní jdou rovnou na přepis. Pole se vyprázdní, jakmile běh začne\r
\r
## Fixed\r
\r
- 🦜 **Výzva pro Whisper už neblokuje Parakeet ani Nemotron** — tyto enginy nepřijímají žádnou výzvu, a uložená výzva způsobovala, že každý běh selhal s "does not support text prompts". Výzva se teď z požadavku vynechá, když načtený model hlásí, že ji neumí použít (totéž platí pro přepínač překladu), takže zůstane uložená pro chvíli, kdy se vrátíte k Whisperu. Pole výzvy v Nastavení to u vybraného modelu, který výzvu ignoruje, uvede\r
- 🪟 **Odkazy s nelatinskými názvy už na Windows neselhávají** — yt-dlp umí vypsat bajty, které nejsou platné UTF-8, a čtení jeho výstupu přerušilo celé stahování hned na prvním z nich. Díky @mikemikimike (#1473)\r
`;export{e as default};
