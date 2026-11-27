const e=`---\r
version: 3.1.0\r
date: 2026-08-21\r
title: "Refonte de toute l'application autour d'un seul écran glisser-déposer pour transcrire, avec une barre latérale des récents redimensionnable et consultable par recherche"\r
source: 0cac225daafc\r
---\r
\r
## New\r
\r
- 🎨 Refonte de toute l'application autour d'un seul écran glisser-déposer pour transcrire, avec une barre latérale des récents redimensionnable et consultable par recherche\r
- ✍️ Édition de la transcription reconstruite : cliquer n'importe où sur une ligne place le curseur exactement là, Entrée/Tab/flèches déplacent entre les lignes, Échap annule\r
- 🎧 La ligne en cours de lecture s'illumine au fur et à mesure, la vue suit, et cliquer sur un horodatage lance la lecture à partir de là\r
- 👀 Nouvelles options d'affichage pour la transcription — taille du texte, horodatages, étiquettes des intervenants et sens du texte\r
- 📂 Un seul sélecteur prend fichiers et dossiers ensemble sur macOS, et les dossiers continuent de fonctionner par glisser-déposer partout\r
- ⌨️ Le raccourci global de dictée se définit en appuyant sur les touches, avec des combinaisons prêtes à l'emploi pour celles que macOS réserve\r
- 🔔 Option « continuer en arrière-plan » : fermer la fenêtre laisse Prosa actif pour la dictée globale, désactivé par défaut (merci @eggie04)\r
- ⚙️ Les paramètres sont sortis du stockage du navigateur pour rejoindre un fichier app_config.json modifiable — agents et personnes peuvent le lire et le changer, et Prosa prend la modification en compte immédiatement\r
- 🔢 Chaque champ numérique des paramètres devient un compteur qu'on peut maintenir, dans lequel on peut taper ou qu'on peut réinitialiser, avec « Jamais » et « Automatique » écrits en toutes lettres\r
- 🌍 Ajout du tchèque (merci @feretCZ), du bulgare et de l'allemand (merci @nimdassdev) ; les 22 langues sont désormais toutes complètes\r
\r
## Improved\r
\r
- 🤖 Les résumés IA s'exécutent désormais depuis la fenêtre principale : automatiquement après une transcription si l'option est activée, ou à la demande depuis le menu IA de la transcription, rendus en markdown et enregistrés avec la transcription\r
- 🔁 Retranscrire depuis la barre latérale demande désormais la langue, le modèle et les options en premier\r
- 🆙 Une mise à jour en attente s'affiche sur l'interrupteur de la barre latérale au lieu de se cacher dans un menu\r
\r
## Fixed\r
\r
- 🔤 Correction des extensions en majuscules ignorées, un dossier de fichiers .MP3 n'apparaît donc plus vide (merci @plmelancon)\r
- 🐛 Les rapports de bug depuis l'application arrivent désormais avec l'erreur réelle comme titre au lieu de « App reports bug »\r
- ↔️ Corrections RTL dans toute l'application : la barre latérale reste à gauche de la fenêtre, la ligne de temps du lecteur se glisse dans le bon sens, et les raccourcis se lisent de gauche à droite\r
`;export{e as default};
