const r=`---\r
version: 1.0.5\r
date: 2024-05-15\r
title: "Ajout de l'option pour déposer des fichiers dans la fenêtre"\r
source: 4bbf7fb4e6fc\r
---\r
\r
## New\r
\r
- Ajout de l'option pour déposer des fichiers dans la fenêtre\r
- Ajout de l'option pour ouvrir un fichier par clic droit -> \`Ouvrir avec\`\r
- animation de dépôt de fichier\r
- Prise en charge de formats audio supplémentaires comme \`opus\` (merci à @renatoianhez pour la suggestion)\r
- Ajout de l'option pour ouvrir le dossier de configuration de l'application afin de récupérer les journaux\r
- Ajout d'informations sur les paramètres au survol dans les options avancées (merci à @NHLOCAL)\r
- Ajout de la langue suédoise (merci à @2bbe)\r
- Option pour annuler le téléchargement du modèle\r
\r
## Improved\r
\r
- Amélioration de l'expérience utilisateur en remplaçant onClick par onMouseDown\r
- Amélioration de la taille par défaut de la fenêtre\r
- Amélioration du design de la fenêtre des paramètres\r
- Mise à jour vers les derniers plugins / cœur de tauri\r
- Amélioration de l'installation hors ligne\r
\r
## Fixed\r
\r
- Ajout d'un journal de plantage au panic hook\r
- Correction de l'animation de la barre des tâches\r
`;export{r as default};
