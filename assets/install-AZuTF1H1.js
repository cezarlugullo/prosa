const e=`<!-- source: 126fa5381bfe -->\r
\r
# Veiledning for installasjon og oppsett\r
\r
## Systemkrav\r
\r
- **Windows:** Windows 10 eller 11, 64-bit. Last ned \`Prosa-setup.exe\` fra [utgivelsessiden](https://github.com/cezarlugullo/prosa/releases/latest).\r
- **macOS og Linux:** kommer snart. Foreløpig kjører Prosa bare på Windows.\r
- **Maskinvare:** Kjører på CPU rett ut av boksen og akselereres automatisk på NVIDIA- og AMD-grafikkort.\r
\r
Installasjonsprogrammet har ikke noe Microsoft-sertifikat ennå, så Windows viser **«Windows beskyttet PC-en»** når du åpner det. Klikk **Mer informasjon**, deretter **Kjør likevel**.\r
\r
## Hurtigstart i Prosa\r
\r
1. **Installer og velg en lokal modell:** Ved første oppstart veileder Prosa deg gjennom nedlasting av en lokal Whisper- eller Parakeet-modell som lagres helt og holdent på disken din.\r
2. **Koble til kalenderen (valgfritt):** Åpne **Innstillinger → Kalender** for å koble til Google Calendar og låse opp **Neste**-feeden og automatiske kontekstoppsummeringer før møter.\r
3. **Start et hybridt møtenotat:** Klikk **+ Nytt notat** (eller bli med i en oppdaget samtale). Skriv stikkord under **Mine notater** mens Prosa tar opp mikrofon og systemlyd og lager strukturerte sammendrag med klikkbare \`[mm:ss]\`-henvisninger.\r
4. **Bruk møtechat og slash-oppskrifter (\`/\`):** I et hvilket som helst notat eller i fanen **Chat** skriver du \`/\` for å få oppfølgings-e-poster, ledersammendrag, oppgavelister eller egne prompter umiddelbart.\r
\r
## Lokalt AI-sammendrag og chat med Ollama\r
\r
1. Last ned og installer Ollama fra https://ollama.com.\r
2. Hent en lokal modell i terminalen:\r
\r
\`\`\`console\r
ollama run llama3.1\r
\`\`\`\r
\r
3. Åpne **Prosa → Innstillinger → Koblinger / AI**, velg **Ollama** og kontroller det lokale endepunktet. Sammendrag, møtechat og \`/\`-oppskrifter kjører da 100 % frakoblet på maskinen din.\r
\r
## Prosa Phone (kryptert P2P-overføring fra mobilen)\r
\r
Ta opp samtaler borte fra skrivebordet og synkroniser dem direkte til datamaskinen din, helt uten skylagring:\r
\r
1. Åpne **Prosa → Innstillinger → Telefon** på skrivebordet.\r
2. Skann QR-koden for paring med telefonen for å åpne **Prosa Phone** (installerbar PWA).\r
3. Opptak som tas på telefonen, overføres over en kryptert peer-to-peer-forbindelse (\`iroh\`) rett til innboksen på skrivebordet.\r
\r
## Global stemmediktering og flytende indikator\r
\r
Sett opp den globale hurtigtasten under **Innstillinger → Hurtigtaster / Diktering**. Trykk hurtigtasten hvor som helst i operativsystemet for å diktere gjennom Prosas minimalistiske flytende indikator, med strømmemodeller som **Parakeet TDT 0.6B v3**.\r
\r
## Dyplenker for modellinstallasjon med ett klikk\r
\r
Prosa registrerer protokollen \`prosa://\` slik at du kan åpne modellnedlastinger direkte i appen:\r
\r
\`\`\`text\r
prosa://download/?url=https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin\r
\`\`\`\r
\r
## Windows VC++-kjøretid\r
\r
Windows NSIS-installasjonsprogrammet kontrollerer og oppdaterer automatisk Microsoft Visual C++ Redistributable (\`14.40+\`). Hvis det trengs, kan du installere det manuelt med [vc_redist.x64.exe](https://aka.ms/vs/17/release/vc_redist.x64.exe).\r
`;export{e as default};
