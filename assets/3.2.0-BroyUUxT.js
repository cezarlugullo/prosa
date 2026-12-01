const e=`---\r
version: 3.2.0\r
date: 2026-09-04\r
title: "AI Asistent: shrnutí, která plynou, a přepis, kterého se lze zeptat"\r
source: 6db9db9685a4\r
---\r
\r
## New\r
\r
- ✨ **AI Asistent** — Nastavení → AI Asistent nastaví připojení jednou (Ollama, OpenAI-kompatibilní, nebo Claude) s tlačítkem Test, které jednou větou řekne, zda klíč a server fungují. Shrnutí a úklid diktátu jsou teď oddělené úlohy, každá s vlastním přepínačem, přednastaveními a stránkou s výzvou, takže ladění výzvy pro zápis ze schůzky nikdy nezmění to, co diktování dělá s větou\r
- 💬 **Zeptejte se na tento přepis** — pole pod shrnutím odpovídá na otázky přímo z přepisu ("Co bylo rozhodnuto o rozpočtu?"), odpověď plyne v reálném čase a vlákno zůstává uložené v projektu, takže tam bude i příští měsíc\r
- 🧩 **Přednastavení a zástupné symboly pro výzvy** — začněte od Shrnutí, Zápisu ze schůzky, TL;DR, Přeložit, nebo Přepsat jako článek, a ve vlastní výzvě použijte \`{transcript}\`, \`{language}\`, a \`{speakers}\`. Diktování má Jen interpunkci, Formální, a Neformální, s polem Vyzkoušet, kde uvidíte, čím se věta stane, než jí svěříte skutečná slova\r
\r
## Improved\r
\r
- 🌊 **Shrnutí plynou dovnitř** — text se objevuje tak, jak ho model píše, a záložka Shrnutí se sama otevře, jakmile shrnutí začne\r
- 📚 **Dlouhé nahrávky** — přepis příliš dlouhý pro kontext modelu se shrne po částech a pak jako celek, s počítadlem částí, místo toho, aby byl uříznutý\r
- 🎙️ **Úklid diktátu** — běží podle vlastní výzvy, a pokud model selže, holá slova se přesto napíší nebo zkopírují\r
\r
## Fixed\r
\r
- 🔁 **Diktování spouštělo výzvu pro shrnutí** — nadiktovaný text se dřív posílal skrz to, co říkala výzva pro shrnutí, což z věty udělalo zápis ze schůzky. Každá úloha teď má vlastní výzvu\r
- 🔑 **Nastavení se přenášejí** — stará AI nastavení (klíč, model, výzva) se při prvním spuštění migrují; nic není třeba zadávat znovu\r
`;export{e as default};
