const e=`<!-- source: 344b8edd7166 -->\r
\r
# Veiledning for installasjon og oppsett\r
\r
## Dette trenger du\r
\r
- **Windows:** Windows 10 eller 11, 64-bit. Last ned \`Prosa-setup.exe\` fra [utgivelsessiden](https://github.com/cezarlugullo/prosa/releases/latest).\r
- **macOS:** macOS 14.6 eller nyere. Last ned \`.dmg\`-filen for brikken din (Apple Silicon eller Intel) fra [utgivelsessiden](https://github.com/cezarlugullo/prosa/releases/latest). Hvis macOS blokkerer appen første gang, åpner du **Systeminnstillinger → Personvern og sikkerhet** og klikker **Åpne likevel**.\r
- **Linux:** kommer snart.\r
- **Datamaskin:** Alle nyere PC-er fungerer. Med et NVIDIA- eller AMD-grafikkort går transkripsjonen mye raskere.\r
\r
Installasjonsprogrammet har ikke noe Microsoft-sertifikat ennå, så Windows viser **«Windows beskyttet PC-en»** når du åpner det. Klikk **Mer informasjon**, deretter **Kjør likevel**.\r
\r
## De første stegene\r
\r
1. **Installer og velg en transkripsjonsmodell:** Første gang du åpner Prosa, hjelper det deg med å laste ned en modell som gjør tale om til tekst. Modellen blir liggende på datamaskinen din.\r
2. **Koble til kalenderen (valgfritt):** Åpne **Innstillinger → Kalender** og koble til Google Calendar for å se de neste møtene dine under **Neste**, sammen med det som ble stående ubesvart sist.\r
3. **Ta notater i et møte:** Klikk **+ Nytt notat** (eller møtet Prosa har oppdaget). Skriv punktene som er viktige under **Mine notater** mens Prosa tar opp mikrofonen din og lyden fra datamaskinen. Etterpå får du et sammendrag der hvert avsnitt viser minuttet det ble sagt (\`[mm:ss]\`), så du kan sjekke det.\r
4. **Spør om møtet:** I et hvilket som helst notat eller i fanen **Chat** kan du stille et spørsmål eller skrive \`/\` for ferdige snarveier: oppfølgings-e-post, sammendrag til lederen din, oppgaveliste eller din egen.\r
\r
## Bruk en KI som kjører på datamaskinen din (Ollama)\r
\r
For sammendrag og chat uten at noe sendes ut på internett:\r
\r
1. Last ned og installer Ollama fra https://ollama.com.\r
2. Last ned en modell i terminalen:\r
\r
\`\`\`console\r
ollama run llama3.1\r
\`\`\`\r
\r
3. Velg **Ollama** under **Prosa → Innstillinger → Koblinger / AI**, og kontroller adressen som vises. Sammendrag, chat og \`/\`-snarveier kjører da helt på datamaskinen din.\r
\r
## Ta opp på telefonen\r
\r
Ta opp samtaler borte fra skrivebordet og send dem rett til datamaskinen din, uten å gå via skyen:\r
\r
1. Åpne **Prosa → Innstillinger → Telefon** på datamaskinen.\r
2. Skann QR-koden med telefonen for å åpne **Prosa Phone**, som du kan installere som en app.\r
3. Opptak som tas på telefonen, går over en kryptert forbindelse rett inn i Prosa på datamaskinen din.\r
\r
## Dikter inn i hvilket som helst program\r
\r
Sett en hurtigtast under **Innstillinger → Hurtigtaster / Diktering**. Trykk den i et hvilket som helst program og snakk: en liten flytende knapp vises mens du snakker, og teksten skrives der markøren din står.\r
\r
## Lenker som installerer en modell med ett klikk\r
\r
Prosa åpner \`prosa://\`-lenker, så en modellnedlasting kan starte rett i appen:\r
\r
\`\`\`text\r
prosa://download/?url=https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin\r
\`\`\`\r
\r
## Hvis Prosa ikke åpnes på Windows\r
\r
Installasjonsprogrammet kontrollerer og oppdaterer Microsoft Visual C++ Redistributable (\`14.40+\`), som Prosa trenger. Hvis det fortsatt mangler, installerer du [vc_redist.x64.exe](https://aka.ms/vs/17/release/vc_redist.x64.exe).\r
`;export{e as default};
