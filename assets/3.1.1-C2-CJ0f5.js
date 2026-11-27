const e=`---\r
version: 3.1.1\r
date: 2026-08-22\r
title: "Enregistrez depuis votre téléphone"\r
source: 2eedd4db03fc\r
---\r
\r
## New\r
\r
- 📱 Enregistrez depuis votre téléphone : scannez le QR code dans \`Paramètres → Téléphone\` une seule fois, et votre téléphone peut envoyer des enregistrements à cet ordinateur — il les transcrit avec le modèle déjà chargé et renvoie le texte directement\r
- 🏠 Le côté téléphone est une application web que vous ajoutez à votre écran d'accueil : rien à installer depuis une boutique d'applications, pas de compte, et ça fonctionne aussi bien en 4G/5G qu'en wifi\r
- 🔒 L'audio circule sur une connexion pair-à-pair chiffrée bâtie sur [iroh](https://www.iroh.computer/) — les navigateurs de téléphone ne peuvent pas percer les NAT, il passe donc par un relais qui ne voit jamais que du texte chiffré, jamais votre audio\r
- 💾 Les enregistrements du téléphone sont sauvegardés dans \`Documents/Vibe\` et apparaissent dans Récents comme toute autre transcription, et un enregistrement attend en sécurité sur le téléphone jusqu'à ce que votre ordinateur soit de nouveau joignable\r
- 🌍 Le sélecteur de langue du téléphone reprend le modèle que vous avez chargé, il propose donc toujours exactement ce que votre ordinateur peut réellement faire\r
- 🚀 Nouveau réglage « Lancer au démarrage », désactivé par défaut, juste à côté de « Garder Prosa dans la zone de notification » — ensemble, ils gardent l'ordinateur joignable au moment où vous prenez votre téléphone\r
- 🌐 Chaque nouvel écran est traduit dans les 22 langues\r
`;export{e as default};
