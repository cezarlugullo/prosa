const n=`---\r
version: 1.0.7\r
date: 2024-05-20\r
title: "Oprava chyby JS „not a number\\" v náhledu v reálném čase"\r
source: f9980f8a36d6\r
---\r
\r
## New\r
\r
- Vylepšen design: název souboru v přehrávači zvuku se při najetí myší chová jako odkaz\r
- Zobrazení logů na \`Windows\` spuštěním následujícího v \`cmd.exe\`:\r
- přidány logy pro kontrolu, zda procesor podporuje instrukci \`f16c\`\r
- použit balíček \`showfile\` pro otevření souborů jako vybraných ve správci souborů\r
- Přidán binární soubor \`Nvidia\` (přepis 1 hodiny za méně než 5 minut)\r
\r
## Fixed\r
\r
- Oprava chyby JS „not a number" v náhledu v reálném čase (díky @Ifan24 za nahlášení)\r
- Oprava: při otevření nastavení zůstává zachován výchozí jazyk přepisu místo jeho změny\r
- Přidán binární soubor bez \`avx\` pro případ pádu na starším procesoru\r
`;export{n as default};
