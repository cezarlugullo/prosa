const e=`---\r
version: 3.1.1\r
date: 2026-08-22\r
title: "Nahrávejte z telefonu"\r
source: 2eedd4db03fc\r
---\r
\r
## New\r
\r
- 📱 Nahrávejte z telefonu: naskenujte QR kód v \`Nastavení → Telefon\` jednou, a telefon pak může posílat nahrávky do tohoto počítače — přepíše je modelem, který už máte načtený, a text pošle rovnou zpátky\r
- 🏠 Telefonní strana je webová aplikace, kterou si přidáte na plochu: nic se neinstaluje z app storu, žádný účet, a funguje jak na mobilních datech, tak na wifi\r
- 🔒 Zvuk putuje přes šifrované peer-to-peer spojení postavené na [iroh](https://www.iroh.computer/) — prohlížeče v telefonu neumí proražení NAT (hole-punching), takže spojení jde přes relay, který vidí jen šifrovaná data, nikdy váš zvuk\r
- 💾 Nahrávky z telefonu se ukládají do \`Documents/Vibe\` a objeví se v Nedávných stejně jako jakýkoli jiný přepis, a nahrávka bezpečně počká na telefonu, dokud počítač znovu nebude dostupný\r
- 🌍 Výběr jazyka na telefonu se řídí tím, jaký model máte právě načtený, takže vždy nabízí přesně to, co váš počítač skutečně umí\r
- 🚀 Nové nastavení „Spouštět po přihlášení", ve výchozím stavu vypnuté, vedle „Ponechat běžet v oznamovací oblasti" — společně udržují počítač dostupný, když sáhnete po telefonu\r
- 🌐 Každá nová obrazovka je přeložena do všech 22 jazyků\r
`;export{e as default};
