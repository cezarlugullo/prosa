const e=`---\r
version: 3.2.0\r
date: 2026-09-04\r
title: "AI-assistent: sammendrag som strømmer, og en transkripsjon du kan spørre"\r
source: 6db9db9685a4\r
---\r
\r
## New\r
\r
- ✨ **AI-assistent** — Innstillinger → AI-assistent setter opp tilkoblingen én gang (Ollama, OpenAI-kompatibel eller Claude) med en Test-knapp som på én linje sier om nøkkelen og serveren fungerer. Sammendrag og opprydding av diktering er nå separate oppgaver, hver med sin egen bryter, forhåndsinnstillinger og promptside, så justering av møtenotat-prompten din endrer aldri hva diktering gjør med en setning\r
- 💬 **Spør om denne transkripsjonen** — en boks under sammendraget svarer på spørsmål fra selve transkripsjonen ("Hva ble besluttet om budsjettet?"), strømmer svaret, og beholder tråden i prosjektet slik at den fortsatt er der neste måned\r
- 🧩 **Prompt-forhåndsinnstillinger og plassholdere** — start med Sammendrag, Møtenotater, TL;DR, Oversett eller Skriv om som artikkel, og bruk \`{transcript}\`, \`{language}\` og \`{speakers}\` i din egen prompt. Diktering har Kun tegnsetting, Formell og Uformell, med en Prøv det-boks for å se hva en setning blir til før du stoler på den med ekte ord\r
\r
## Improved\r
\r
- 🌊 **Sammendrag strømmer inn** — teksten dukker opp mens modellen skriver den, og Sammendrag-fanen åpner seg selv når et sammendrag starter\r
- 📚 **Lange opptak** — en transkripsjon som er for lang for modellens kontekst, oppsummeres i deler og deretter som helhet, med en delteller, i stedet for å bli kuttet av\r
- 🎙️ **Opprydding av diktering** — kjører sin egen prompt, og hvis modellen feiler, blir de rå ordene likevel skrevet eller kopiert\r
\r
## Fixed\r
\r
- 🔁 **Diktering kjørte sammendrags-prompten** — dikterte tekst ble tidligere sendt gjennom det sammendrags-prompten sa, noe som gjorde en setning om til møtenotater. Hver oppgave har nå sin egen prompt\r
- 🔑 **Innstillinger følger med** — de gamle AI-innstillingene (nøkkel, modell, prompt) migreres ved første oppstart; ingenting må legges inn på nytt\r
`;export{e as default};
