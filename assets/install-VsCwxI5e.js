const e=`<!-- source: 344b8edd7166 -->\r
\r
# Guide d'installation et de configuration\r
\r
## Ce qu'il vous faut\r
\r
- **Windows :** Windows 10 ou 11, 64 bits. Téléchargez \`Prosa-setup.exe\` depuis la [page des versions](https://github.com/cezarlugullo/prosa/releases/latest).\r
- **macOS :** macOS 14.6 ou version ultérieure. Téléchargez le \`.dmg\` correspondant à votre puce (Apple Silicon ou Intel) depuis la [page des versions](https://github.com/cezarlugullo/prosa/releases/latest). Si macOS le bloque à la première ouverture, ouvrez **Réglages Système → Confidentialité et sécurité** et cliquez sur **Ouvrir quand même**.\r
- **Linux :** bientôt disponible.\r
- **Ordinateur :** n'importe quel PC récent convient. Avec une carte graphique NVIDIA ou AMD, la transcription est bien plus rapide.\r
\r
Le programme d'installation n'a pas encore de certificat Microsoft : Windows affiche donc **« Windows a protégé votre ordinateur »** à son ouverture. Cliquez sur **Informations complémentaires**, puis sur **Exécuter quand même**.\r
\r
## Premiers pas\r
\r
1. **Installez et choisissez un modèle de transcription :** à la première ouverture, Prosa vous aide à télécharger un modèle qui transforme la voix en texte. Le modèle reste sur votre ordinateur.\r
2. **Connectez votre agenda (facultatif) :** ouvrez **Paramètres → Calendrier** et connectez Google Calendar pour voir vos prochaines réunions sous **À venir**, avec ce qui était resté en suspens la dernière fois.\r
3. **Prenez des notes pendant une réunion :** cliquez sur **+ Nouvelle note** (ou sur la réunion que Prosa a détectée). Écrivez l'essentiel dans **Mes notes** pendant que Prosa enregistre votre microphone et le son de votre ordinateur. Vous obtenez ensuite un résumé où chaque passage indique la minute à laquelle il a été dit (\`[mm:ss]\`), pour pouvoir le vérifier.\r
4. **Posez des questions sur la réunion :** dans n'importe quelle note ou dans l'onglet **Chat**, posez une question ou tapez \`/\` pour voir des raccourcis prêts à l'emploi : e-mail de suivi, résumé pour votre responsable, liste de tâches ou le vôtre.\r
\r
## Utiliser une IA qui tourne sur votre ordinateur (Ollama)\r
\r
Pour avoir des résumés et un chat sans rien envoyer sur internet :\r
\r
1. Téléchargez et installez Ollama depuis https://ollama.com.\r
2. Téléchargez un modèle dans votre terminal :\r
\r
\`\`\`console\r
ollama run llama3.1\r
\`\`\`\r
\r
3. Dans **Prosa → Paramètres → Connecteurs / IA**, choisissez **Ollama** et vérifiez l'adresse affichée. Les résumés, le chat et les raccourcis \`/\` fonctionnent alors entièrement sur votre ordinateur.\r
\r
## Enregistrer avec votre téléphone\r
\r
Enregistrez des conversations loin de votre bureau et envoyez-les directement à votre ordinateur, sans passer par le cloud :\r
\r
1. Sur l'ordinateur, ouvrez **Prosa → Paramètres → Téléphone**.\r
2. Scannez le code QR avec votre téléphone pour ouvrir **Prosa Phone**, que vous pouvez installer comme une application.\r
3. Les enregistrements faits sur le téléphone passent par une connexion chiffrée et arrivent directement dans Prosa sur votre ordinateur.\r
\r
## Dicter dans n'importe quel programme\r
\r
Définissez un raccourci dans **Paramètres → Raccourcis / Dictée**. Appuyez dessus dans n'importe quel programme et parlez : un petit bouton flottant apparaît pendant que vous parlez, et le texte s'écrit là où se trouve votre curseur.\r
\r
## Liens qui installent un modèle en un clic\r
\r
Prosa ouvre les liens \`prosa://\`, ce qui permet de lancer le téléchargement d'un modèle directement dans l'application :\r
\r
\`\`\`text\r
prosa://download/?url=https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin\r
\`\`\`\r
\r
## Si Prosa ne s'ouvre pas sous Windows\r
\r
Le programme d'installation vérifie et met à jour Microsoft Visual C++ Redistributable (\`14.40+\`), dont Prosa a besoin. S'il manque toujours, installez [vc_redist.x64.exe](https://aka.ms/vs/17/release/vc_redist.x64.exe).\r
`;export{e as default};
