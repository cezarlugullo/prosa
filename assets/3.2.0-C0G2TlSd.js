const e=`---\r
version: 3.2.0\r
date: 2026-09-04\r
title: "Assistant IA : des résumés qui s'affichent en direct, et une transcription à qui poser des questions"\r
source: 6db9db9685a4\r
---\r
\r
## New\r
\r
- ✨ **Assistant IA** — Paramètres → Assistant IA règle la connexion une seule fois (Ollama, compatible OpenAI, ou Claude) avec un bouton Tester qui indique en une ligne si la clé et le serveur fonctionnent. Les résumés et le nettoyage de la dictée sont désormais deux tâches séparées, chacune avec son propre interrupteur, ses réglages rapides et sa page de prompt, si bien qu'ajuster le prompt de vos notes de réunion ne change jamais ce que la dictée fait à une phrase\r
- 💬 **Poser une question sur cette transcription** — un champ sous le résumé répond à des questions posées directement sur la transcription (« Qu'a-t-on décidé pour le budget ? »), affiche la réponse au fil de sa génération, et garde le fil de discussion dans le projet pour qu'il soit encore là le mois prochain\r
- 🧩 **Réglages rapides et variables de prompt** — partez de Résumé, Notes de réunion, En bref, Traduire, ou Réécrire en article, et utilisez \`{transcript}\`, \`{language}\` et \`{speakers}\` dans votre propre prompt. La dictée propose Ponctuation seulement, Formel et Familier, avec un champ d'essai pour voir ce que devient une phrase avant de lui faire confiance avec de vrais mots\r
\r
## Improved\r
\r
- 🌊 **Les résumés s'affichent en direct** — le texte apparaît au fur et à mesure que le modèle l'écrit, et l'onglet Résumé s'ouvre de lui-même quand un résumé démarre\r
- 📚 **Longs enregistrements** — une transcription trop longue pour le contexte du modèle est résumée par parties puis dans son ensemble, avec un compteur de parties, au lieu d'être coupée\r
- 🎙️ **Nettoyage de la dictée** — s'exécute avec son propre prompt, et si le modèle échoue, les mots bruts sont quand même tapés ou copiés\r
\r
## Fixed\r
\r
- 🔁 **La dictée exécutait le prompt de résumé** — le texte dicté était jusqu'ici envoyé avec le prompt de résumé, ce qui transformait une phrase en notes de réunion. Chaque tâche a désormais son propre prompt\r
- 🔑 **Les réglages sont conservés** — les anciens réglages IA (clé, modèle, prompt) sont migrés au premier lancement ; rien n'est à ressaisir\r
`;export{e as default};
