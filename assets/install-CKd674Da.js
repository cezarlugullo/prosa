const e=`<!-- source: 344b8edd7166 -->\r
\r
# Installations- und Einrichtungsanleitung\r
\r
## Was Sie brauchen\r
\r
- **Windows:** Windows 10 oder 11, 64-Bit. Laden Sie \`Prosa-setup.exe\` von der [Releases-Seite](https://github.com/cezarlugullo/prosa/releases/latest) herunter.\r
- **macOS:** macOS 14.6 oder neuer. Laden Sie die \`.dmg\` für Ihren Chip (Apple Silicon oder Intel) von der [Releases-Seite](https://github.com/cezarlugullo/prosa/releases/latest) herunter. Falls macOS die App beim ersten Öffnen blockiert, öffnen Sie **Systemeinstellungen → Datenschutz & Sicherheit** und klicken Sie auf **Dennoch öffnen**.\r
- **Linux:** demnächst verfügbar.\r
- **Computer:** Jeder halbwegs aktuelle PC genügt. Mit einer NVIDIA- oder AMD-Grafikkarte geht die Transkription deutlich schneller.\r
\r
Das Installationsprogramm hat noch kein Microsoft-Zertifikat, daher zeigt Windows beim Öffnen **„Der Computer wurde durch Windows geschützt“** an. Klicken Sie auf **Weitere Informationen** und dann auf **Trotzdem ausführen**.\r
\r
## Die ersten Schritte\r
\r
1. **Installieren und ein Transkriptionsmodell wählen:** Beim ersten Start hilft Ihnen Prosa, ein Modell herunterzuladen, das Sprache in Text umwandelt. Das Modell bleibt auf Ihrem Computer.\r
2. **Kalender verbinden (optional):** Öffnen Sie **Einstellungen → Kalender** und verbinden Sie Google Calendar, um Ihre nächsten Meetings unter **Als Nächstes** zu sehen, samt dem, was beim letzten Mal offen geblieben ist.\r
3. **Im Meeting Notizen machen:** Klicken Sie auf **+ Neue Notiz** (oder auf das Meeting, das Prosa erkannt hat). Schreiben Sie die wichtigen Punkte unter **Meine Notizen** auf, während Prosa Ihr Mikrofon und den Ton Ihres Computers aufnimmt. Danach erhalten Sie eine Zusammenfassung, in der bei jeder Stelle die Minute steht, in der sie gesagt wurde (\`[mm:ss]\`), damit Sie sie prüfen können.\r
4. **Zum Meeting nachfragen:** Stellen Sie in einer Notiz oder im Tab **Chat** eine Frage oder tippen Sie \`/\` für fertige Kurzbefehle: Follow-up-E-Mail, Zusammenfassung für Ihre Führungskraft, Aufgabenliste oder Ihren eigenen.\r
\r
## Eine KI nutzen, die auf Ihrem Computer läuft (Ollama)\r
\r
Für Zusammenfassungen und Chat, ohne dass etwas ins Internet geht:\r
\r
1. Laden Sie Ollama von https://ollama.com herunter und installieren Sie es.\r
2. Laden Sie in Ihrem Terminal ein Modell herunter:\r
\r
\`\`\`console\r
ollama run llama3.1\r
\`\`\`\r
\r
3. Wählen Sie unter **Prosa → Einstellungen → Konnektoren / KI** die Option **Ollama** und prüfen Sie die angezeigte Adresse. Zusammenfassungen, Chat und \`/\`-Kurzbefehle laufen dann vollständig auf Ihrem Computer.\r
\r
## Mit dem Handy aufnehmen\r
\r
Nehmen Sie Gespräche unterwegs auf und senden Sie sie direkt an Ihren Computer, ohne Umweg über die Cloud:\r
\r
1. Öffnen Sie auf dem Computer **Prosa → Einstellungen → Telefon**.\r
2. Scannen Sie den QR-Code mit Ihrem Handy, um **Prosa Phone** zu öffnen, das Sie wie eine App installieren können.\r
3. Aufnahmen, die Sie mit dem Handy machen, gelangen über eine verschlüsselte Verbindung direkt in Prosa auf Ihrem Computer.\r
\r
## In jedes Programm diktieren\r
\r
Legen Sie unter **Einstellungen → Tastenkürzel / Diktat** ein Tastenkürzel fest. Drücken Sie es in einem beliebigen Programm und sprechen Sie: Während Sie reden, erscheint eine kleine schwebende Schaltfläche, und der Text wird dort getippt, wo Ihr Cursor steht.\r
\r
## Links, die ein Modell mit einem Klick installieren\r
\r
Prosa öffnet \`prosa://\`-Links, sodass ein Modell-Download direkt in der App starten kann:\r
\r
\`\`\`text\r
prosa://download/?url=https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin\r
\`\`\`\r
\r
## Wenn Prosa unter Windows nicht startet\r
\r
Das Installationsprogramm prüft und aktualisiert das Microsoft Visual C++ Redistributable (\`14.40+\`), das Prosa braucht. Fehlt es dennoch, installieren Sie es mit [vc_redist.x64.exe](https://aka.ms/vs/17/release/vc_redist.x64.exe).\r
`;export{e as default};
