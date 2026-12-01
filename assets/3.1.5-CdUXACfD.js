const e=`---\r
version: 3.1.5\r
date: 2026-08-27\r
title: "Export do PDF je skutečné PDF"\r
source: 6d3cdbefc973\r
---\r
\r
## New\r
\r
- 🎛️ **Dialog exportu si vás pamatuje** — formát, obsah, motiv a oba přepínače teď zůstávají zachovány místo toho, aby se při každém otevření resetovaly, a celý panel byl přestavěn kolem jednoho konzistentního řádku: devět jednořádkových formátů, volba světlého/tmavého motivu pro samotný soubor a jednorázové přepsání směru textu\r
- 📝 **Dokumenty Wordu jsou připravené na papír** — skutečné písmo, které pokrývá hebrejštinu a arabštinu, správné měřítko typografie, štítky mluvčích, které zůstanou u svého řádku i přes zalomení stránky, a žádná tmavá stránka. Jejich časové značky se zase čtou dopředu\r
- 📜 **Dlouhý seznam nahrávek se plynule roluje** — postranní panel vykresluje jen řádky, které vidíte, takže stovky projektů stojí tolik, kolik dřív stálo deset\r
- 🗑️ **Smazat všechny projekty najednou** — \`Nastavení → Přepis\`, pod složkou projektů\r
- 🌍 Doplněny překlady napříč všemi 21 jazyky, včetně seznamů jazyků pro přepis v turečtině a švédštině, které byly téměř celé anglicky\r
- 🖥️ **Přepisovat na CPU** — nové nastavení v \`Nastavení → Modely\` pro stroje, jejichž ovladač GPU padá. Engine to vždy podporoval; jen to nikde nebylo dostupné\r
\r
## Improved\r
\r
- 🤝 **Schůzky se rozpoznají zhruba za sekundu** — detektor čekal na pětisekundové debounce při každé změně, takže hovor, který už začal, zůstal neviditelný po většinu věty. Ukončení hovoru teď taky rychleji smaže výzvu, a skenování oken a procesů, na kterém to celé stojí, zlevnělo, místo aby probíhalo častěji\r
- ⚡ **Přepisovací engine počítá se stejnými vzorky jako whisper.cpp** — sona v0.6.1, která zároveň ustálí výstup: stejné audio se teď přepíše dvakrát identicky, kde dřív docházelo k odchylkám. Metal na macOS, Vulkan na Linuxu a Windows\r
\r
## Fixed\r
\r
- 📄 **Export do PDF je skutečné PDF** — dřív spouštěl systémový dialog tisku, který se na macOS vrátil dřív, než se úloha zpracovala, a tiskárně předal prázdnou stránku. Prosa teď soubor generuje přímo: vybíratelný text, vložená písma, čísla stránek a stránky, které se samy zalamují\r
- ✡️ **Exporty v hebrejštině a arabštině se čtou ve správném pořadí** — předchozí engine pro PDF neměl žádnou podporu obousměrného textu: rozhodl jeden směr na řádek a obrátil v něm každý znak, včetně anglických slov a čísel, takže hebrejský přepis vyšel pozpátku. Každý export se teď před odesláním kontroluje podle unicodového algoritmu\r
- 🎥 **Detekce Google Meet si řekne o oprávnění, které potřebuje** — čtení názvu okna prohlížeče vyžaduje na macOS Screen Recording, a Prosa to kontroloval, aniž by o to kdy požádal. Teď o něj jednou požádá a při odmítnutí odkáže rovnou na příslušný panel nastavení. Zoom a Teams to nikdy nepotřebovaly\r
`;export{e as default};
