const e=`<!-- source: 126fa5381bfe -->\r
\r
# Guide d'installation et de configuration\r
\r
## Configuration requise\r
\r
- **Windows :** Windows 10 ou 11, 64 bits. Téléchargez \`Prosa-setup.exe\` depuis la [page des versions](https://github.com/cezarlugullo/prosa/releases/latest).\r
- **macOS et Linux :** bientôt disponibles. Pour l'instant, Prosa fonctionne uniquement sous Windows.\r
- **Matériel :** fonctionne sur le processeur dès l'installation et s'accélère automatiquement sur les GPU NVIDIA et AMD.\r
\r
Le programme d'installation n'a pas encore de certificat Microsoft : Windows affiche donc **« Windows a protégé votre ordinateur »** à son ouverture. Cliquez sur **Informations complémentaires**, puis sur **Exécuter quand même**.\r
\r
## Démarrage rapide dans Prosa\r
\r
1. **Installer et choisir un modèle local :** au premier lancement, Prosa vous guide pour télécharger un modèle Whisper ou Parakeet local, stocké entièrement sur votre disque.\r
2. **Connecter votre calendrier (facultatif) :** ouvrez **Paramètres → Calendrier** pour connecter Google Calendar et activer le fil **À venir** ainsi que les résumés de contexte automatiques avant les réunions.\r
3. **Démarrer une note de réunion hybride :** cliquez sur **+ Nouvelle note** (ou rejoignez un appel détecté). Notez vos points dans **Mes notes** pendant que Prosa capture le microphone et l'audio du système et génère des résumés structurés avec des citations \`[mm:ss]\` cliquables.\r
4. **Utiliser le chat de réunion et les recettes Slash (\`/\`) :** dans n'importe quelle note ou dans l'onglet **Chat**, tapez \`/\` pour obtenir instantanément des e-mails de suivi, des résumés exécutifs, des actions à mener ou des prompts personnalisés.\r
\r
## Résumé et chat par IA locale avec Ollama\r
\r
1. Téléchargez et installez Ollama depuis https://ollama.com.\r
2. Récupérez un modèle local dans votre terminal :\r
\r
\`\`\`console\r
ollama run llama3.1\r
\`\`\`\r
\r
3. Ouvrez **Prosa → Paramètres → Connecteurs / IA**, sélectionnez **Ollama** et vérifiez le point de terminaison local. Les résumés, le chat de réunion et les recettes \`/\` fonctionneront alors 100 % hors ligne sur votre machine.\r
\r
## Prosa Téléphone (transfert mobile P2P chiffré)\r
\r
Enregistrez des conversations loin de votre bureau et synchronisez-les directement avec votre ordinateur, sans aucun stockage dans le cloud :\r
\r
1. Ouvrez **Prosa → Paramètres → Téléphone** sur votre ordinateur.\r
2. Scannez le code QR d'appairage avec votre téléphone pour ouvrir **Prosa Téléphone** (PWA installable).\r
3. Les enregistrements réalisés sur votre téléphone sont transférés via une liaison pair à pair chiffrée (\`iroh\`) directement dans la boîte de réception de votre ordinateur.\r
\r
## Dictée vocale globale et pilule flottante\r
\r
Configurez votre raccourci global dans **Paramètres → Raccourcis / Dictée**. Appuyez sur le raccourci n'importe où dans votre système pour dicter via la pilule flottante minimaliste de Prosa, avec des modèles en streaming comme **Parakeet TDT 0.6B v3**.\r
\r
## Liens profonds pour installer un modèle en un clic\r
\r
Prosa enregistre le protocole \`prosa://\` afin que vous puissiez ouvrir les téléchargements de modèles directement dans l'application :\r
\r
\`\`\`text\r
prosa://download/?url=https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin\r
\`\`\`\r
\r
## Runtime VC++ pour Windows\r
\r
Le programme d'installation NSIS de Windows vérifie et met à jour automatiquement Microsoft Visual C++ Redistributable (\`14.40+\`). Si nécessaire, installez-le manuellement avec [vc_redist.x64.exe](https://aka.ms/vs/17/release/vc_redist.x64.exe).\r
`;export{e as default};
