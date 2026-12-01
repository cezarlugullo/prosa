const o=`---\r
version: 3.1.6\r
date: 2026-08-28\r
title: "Rolování zpět v přepisu, zatímco se ještě píše"\r
source: 26448db6dadc\r
---\r
\r
## Improved\r
\r
- 📜 **Rolování zpět v přepisu, zatímco se ještě píše** — sledování živého textu bylo dřív nemožné opustit: rolování nahoru, nebo kliknutí na řádek kvůli přehrání, vás při dalším segmentu okamžitě vrátilo zpět na konec. Předání čtenáři se řídilo událostí rolování, která byla 700 ms po jakémkoli rolování, které provedl sám Prosa, ignorovaná, a každý příchozí segment toto okno obnovil, takže se během skutečného přepisu nikdy nezavřelo. Sledování teď končí až u gest, která uděláte vy sami — kolečko myši, trackpad, posuvník, Page Up — a znovu se zapne, jakmile se vrátíte rolováním na konec\r
\r
## Fixed\r
\r
- 🎥 **Detekce Google Meet si řekne o oprávnění, které potřebuje** — uvedeno už v poznámkách k 3.1.5, ale změna se dostala do kódu až těsně po tomto tagu; toto je první sestavení, které ji skutečně obsahuje. Čtení názvu okna prohlížeče vyžaduje na macOS Screen Recording, a Prosa to kontroloval, aniž by o to kdy požádal. Teď o něj jednou požádá a při odmítnutí odkáže rovnou na příslušný panel nastavení. Zoom a Teams to nikdy nepotřebovaly\r
`;export{o as default};
