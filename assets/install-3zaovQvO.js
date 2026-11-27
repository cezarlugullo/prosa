const e=`<!-- source: 126fa5381bfe -->\r
\r
# Installations- und Einrichtungsanleitung\r
\r
## Systemanforderungen\r
\r
- **Windows:** Windows 10 oder 11, 64-Bit. Laden Sie \`Prosa-setup.exe\` von der [Releases-Seite](https://github.com/cezarlugullo/prosa/releases/latest) herunter.\r
- **macOS und Linux:** demnächst verfügbar. Vorerst läuft Prosa nur unter Windows.\r
- **Hardware:** Läuft von Haus aus auf der CPU und wird auf NVIDIA- und AMD-Grafikkarten automatisch beschleunigt.\r
\r
Das Installationsprogramm hat noch kein Microsoft-Zertifikat, daher zeigt Windows beim Öffnen **„Der Computer wurde durch Windows geschützt“** an. Klicken Sie auf **Weitere Informationen** und dann auf **Trotzdem ausführen**.\r
\r
## Schnellstart in Prosa\r
\r
1. **Installieren und ein lokales Modell wählen:** Beim ersten Start führt Prosa Sie durch den Download eines lokalen Whisper- oder Parakeet-Modells, das vollständig auf Ihrer Festplatte gespeichert wird.\r
2. **Kalender verbinden (optional):** Öffnen Sie **Einstellungen → Kalender**, um Google Calendar zu verbinden und den Feed **Als Nächstes** sowie automatische Kontext-Briefings vor Meetings freizuschalten.\r
3. **Eine Hybrid-Meeting-Notiz starten:** Klicken Sie auf **+ Neue Notiz** (oder treten Sie einem erkannten Anruf bei). Halten Sie Stichpunkte unter **Meine Notizen** fest, während Prosa Mikrofon und Systemton aufnimmt und strukturierte Zusammenfassungen mit anklickbaren \`[mm:ss]\`-Zitaten erstellt.\r
4. **Meeting-Chat und Slash-Rezepte (\`/\`) nutzen:** Geben Sie in einer Notiz oder im Tab **Chat** \`/\` ein, um sofort Follow-up-E-Mails, Management-Zusammenfassungen, Aufgabenlisten oder eigene Prompts zu erzeugen.\r
\r
## Lokale KI-Zusammenfassung und Chat mit Ollama\r
\r
1. Laden Sie Ollama von https://ollama.com herunter und installieren Sie es.\r
2. Laden Sie in Ihrem Terminal ein lokales Modell:\r
\r
\`\`\`console\r
ollama run llama3.1\r
\`\`\`\r
\r
3. Öffnen Sie **Prosa → Einstellungen → Konnektoren / KI**, wählen Sie **Ollama** und prüfen Sie den lokalen Endpunkt. Zusammenfassungen, Meeting-Chat und \`/\`-Rezepte laufen dann zu 100 % offline auf Ihrem Rechner.\r
\r
## Prosa Phone (verschlüsselte P2P-Übergabe vom Handy)\r
\r
Nehmen Sie Gespräche unterwegs auf und synchronisieren Sie sie direkt mit Ihrem Computer, ganz ohne Cloud-Speicher:\r
\r
1. Öffnen Sie auf Ihrem Desktop **Prosa → Einstellungen → Telefon**.\r
2. Scannen Sie den Kopplungs-QR-Code mit Ihrem Handy, um **Prosa Phone** (installierbare PWA) zu öffnen.\r
3. Auf dem Handy aufgenommene Aufnahmen werden über eine verschlüsselte Peer-to-Peer-Verbindung (\`iroh\`) direkt in Ihren Desktop-Posteingang übertragen.\r
\r
## Globales Sprachdiktat und schwebende Anzeige\r
\r
Legen Sie Ihr globales Tastenkürzel unter **Einstellungen → Tastenkürzel / Diktat** fest. Drücken Sie die Tastenkombination an beliebiger Stelle im Betriebssystem, um über die schlanke schwebende Anzeige von Prosa zu diktieren, mit Streaming-Modellen wie **Parakeet TDT 0.6B v3**.\r
\r
## Deep Links für die Modellinstallation mit einem Klick\r
\r
Prosa registriert das Protokoll \`prosa://\`, damit Sie Modell-Downloads direkt in der App öffnen können:\r
\r
\`\`\`text\r
prosa://download/?url=https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin\r
\`\`\`\r
\r
## Windows-VC++-Laufzeit\r
\r
Das Windows-NSIS-Installationsprogramm prüft und aktualisiert automatisch das Microsoft Visual C++ Redistributable (\`14.40+\`). Falls nötig, installieren Sie es manuell mit [vc_redist.x64.exe](https://aka.ms/vs/17/release/vc_redist.x64.exe).\r
`;export{e as default};
