const n=`---\r
version: 3.0.23\r
date: 2026-07-15\r
title: "Opravili jsme, že Prosa a Sona zůstávaly po ukončení na Windows spuštěné, což mohlo zabírat paměť GPU a bránit opětovnému spuštění"\r
source: fdb412bf967c\r
---\r
\r
## New\r
\r
- 🧠 Přidali jsme pokročilé nastavení pro automatické uvolnění neaktivních přepisovacích modelů a uvolnění RAM/VRAM; nastavením na 0 zůstanou modely stále načtené\r
- ⏱️ Ochránili jsme aktivní nahrávání, VAD, diarizaci a dlouhé přepisy před uvolněním kvůli nečinnosti — časovač začíná běžet až po dokončení zpracování\r
- 🌍 Přidali jsme překlady nastavení nečinnosti modelu do všech podporovaných jazyků\r
\r
## Improved\r
\r
- ⚡ Vylepšili jsme opětovné použití modelu, takže Sona přeskočí opětovné načítání už načteného shodného modelu\r
- 🔄 Aktualizovali jsme Sona na v0.3.5 se sledováním nadřazeného procesu na Windows a spolehlivým úklidem podřízených procesů\r
\r
## Fixed\r
\r
- 🪟 Opravili jsme, že Prosa a Sona zůstávaly po ukončení na Windows spuštěné, což mohlo zabírat paměť GPU a bránit opětovnému spuštění\r
`;export{n as default};
