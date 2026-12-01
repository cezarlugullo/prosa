const e=`---\r
version: 3.1.0\r
date: 2026-08-21\r
title: "Přepracovali jsme celou aplikaci kolem jedné obrazovky pro přetažení a přepis, s postranním panelem Nedávné, který lze zvětšit a prohledávat"\r
source: 0cac225daafc\r
---\r
\r
## New\r
\r
- 🎨 Přepracovali jsme celou aplikaci kolem jedné obrazovky pro přetažení a přepis, s postranním panelem Nedávné, který lze zvětšit a prohledávat\r
- ✍️ Přestavěli jsme úpravy přepisu: klikněte kamkoli na řádek a kurzor se objeví přesně tam, kam jste klikli, Enter/Tab/šipky posouvají mezi řádky, Escape vrátí změny zpět\r
- 🎧 Řádek, který se právě mluví, se při přehrávání zvýrazní, zobrazení ho sleduje, a kliknutí na časovou značku přehraje od toho místa\r
- 👀 Nové možnosti zobrazení přepisu — velikost textu, časové značky, popisky mluvčích a směr textu\r
- 📂 Jeden výběr souborů bere na macOS soubory i složky společně, a složky fungují přetažením myší všude\r
- ⌨️ Globální zkratka pro diktování se nastavuje stisknutím kláves, s předpřipravenými kombinacemi pro ty, které si macOS vyhrazuje\r
- 🔔 Volitelné „ponechat běžet v oznamovací oblasti": zavření okna nechá Prosa běžet kvůli globálnímu diktování, ve výchozím stavu vypnuté (díky @eggie04)\r
- ⚙️ Nastavení se přestěhovalo z úložiště prohlížeče do editovatelného souboru app_config.json — agenti a lidé ho mohou číst a měnit, a Prosa úpravu okamžitě zohlední\r
- 🔢 Každé číselné pole v nastavení se stalo krokovačem, který lze podržet, do kterého lze psát nebo ho vynulovat, s vypsanými „Nikdy" a „Automaticky"\r
- 🌍 Přidali jsme češtinu (díky @feretCZ), bulharštinu a němčinu (díky @nimdassdev); všech 22 jazyků je nyní kompletních\r
\r
## Improved\r
\r
- 🤖 AI shrnutí teď běží z hlavního okna: automaticky po přepisu, pokud je zapnuto, nebo na vyžádání z AI nabídky přepisu, vykreslená jako markdown a uložená spolu s přepisem\r
- 🔁 Opětovný přepis z postranního panelu se teď nejdřív zeptá na jazyk, model a možnosti\r
- 🆙 Čekající aktualizace se zobrazuje na přepínači postranního panelu místo toho, aby se skrývala v nabídce\r
\r
## Fixed\r
\r
- 🔤 Opravili jsme ignorování velkých přípon, takže složka souborů .MP3 už není prázdná (díky @plmelancon)\r
- 🐛 Hlášení chyb v aplikaci teď přicházejí s názvem podle skutečné chyby místo „App reports bug"\r
- ↔️ Opravy RTL napříč aplikací: postranní panel zůstává na levé straně okna, časová osa přehrávače se táhne správným směrem, a zkratky se čtou zleva doprava\r
`;export{e as default};
