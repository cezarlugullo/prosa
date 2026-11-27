const o=`---\r
version: 2.0.4\r
date: 2024-06-19\r
title: "Panics do whisper.cpp agora são capturados em vez de travar o app"\r
source: 3601004c36e7\r
---\r
\r
## New\r
\r
- 🛠️ Panics do whisper.cpp agora são capturados em vez de travar o app\r
- 🎨 Versão do app exibida de forma mais clara na parte inferior das configurações, com etiquetas de nvidia / cpu antiga (obrigado @josemoura212 pela sugestão!)\r
- 🔗 Adicionados deep links. Você pode colocar um link \`prosa://download?url=<any model url>\` no seu site para que usuários do Prosa baixem modelos!\r
\r
## Fixed\r
\r
- 🛠 Corrigida a exportação em lote como json (obrigado @DArlund pelo relato!)\r
`;export{o as default};
