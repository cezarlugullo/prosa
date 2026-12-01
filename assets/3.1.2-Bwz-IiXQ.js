const e=`---\r
version: 3.1.2\r
date: 2026-08-23\r
title: "Vaše nastavení opět zůstávají"\r
source: 50c9431a2bd4\r
---\r
\r
## New\r
\r
- 🖥️ **CPU bez AVX2 je pojmenován** — místo anonymního pádu Prosa řekne, že procesor není podporovaný, a proč\r
- 🎙️ **Nahrávky jsou o 9 dB hlasitější** — mixování systémového zvuku tiše snižovalo hlasitost na polovinu, a pak ještě jednou na polovinu. Každá nahrávka pořízená s vybraným systémovým zvukem byla mnohem tišší, než měla být\r
- ⌨️ **Diktování má nově výchozí dvouklávesovou zkratku** — Option+Space na macOS, Ctrl+Space jinde, místo tříklávesové kombinace\r
- 🤖 **Instalace dovednosti pro agenty** — \`Nastavení → API a agenti\` ji zapíše do Claude Code i Codexu, takže je dostupná v každé relaci, se složkou přepisů a lokálním API vestavěnými rovnou\r
- 🪟 **Windows: kontroluje se verze VC++ runtime** — instalátor dřív jen zjišťoval, jestli je přítomen *nějaký* runtime, takže stroje se starou verzí byly přeskočeny a později spadly bez jakékoli zprávy\r
\r
## Improved\r
\r
- ⚙️ **Vaše nastavení opět zůstávají** — ve verzi 3.1.1 se každé nastavení po restartu vrátilo na výchozí hodnotu. Soubor na disku byl vždy správně, aplikace ho jen nikdy nenačetla zpět. Pokud jste to vzdali a znovu si nastavovali své preference, teď jsou v bezpečí\r
- 🧠 **Poloviční paměť na načtení modelu** — naměřeno 294 MB → 216 MB u malého modelu, a u velkých modelů zhruba o jednu kopii modelu méně. Stroje, kterým dřív při načítání docházela paměť, teď mají prostor\r
\r
## Fixed\r
\r
- 🔍 **Selhání teď řeknou proč** — sidecar, který spadne, teď hlásí svůj návratový kód a signál místo holého "sona process died", a pád uprostřed přepisu se teď zobrazí jako pád, ne jako "error decoding response body". Vlastní diagnostika Whisperu se opět dostane do logu, poté co byla tiše zahazována nečinným callbackem\r
- 📦 **Poškozená stažení modelů se odhalí** — soubory se před použitím ověřují, neúplné se při spuštění zjistí a nabídne se jejich opětovné stažení, a přerušené stahování se už nemůže vydávat za nainstalovaný model\r
- 📱 **QR kód pro spárování telefonu se dá naskenovat** — jeden špatný znak v generátoru QR kódu posouval zarovnávací vzory u jakéhokoli kódu nad určitou velikostí, a párovací kód byl těsně nad ní. Žádná čtečka ho nedokázala přečíst\r
- 🔗 **yt-dlp přestává otravovat** — výzva k aktualizaci se objevovala při každém spuštění a "Později" pokaždé zapomněla. Teď je to zavíratelný toast nejvýš jednou týdně, a aktualizaci nabídne, když se stahování skutečně nezdaří, což je chvíle, kdy skutečně pomůže\r
- 🌍 Opraven název produktu a jedno špatně přeložené nastavení napříč všemi 22 jazyky\r
`;export{e as default};
