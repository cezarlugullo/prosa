const o=`---\r
version: 1.0.7\r
date: 2024-05-20\r
title: "Corrigido erro de JS \\"not a number\\" na pré-visualização em tempo real"\r
source: f9980f8a36d6\r
---\r
\r
## New\r
\r
- Melhorado o design: o nome do arquivo no player de áudio vira um link ao passar o mouse\r
- Exibição de logs no \`Windows\`, executando o seguinte no \`cmd.exe\`:\r
- Adicionados logs para verificar se a cpu suporta a instrução \`f16c\`\r
- Uso da crate \`showfile\` para abrir arquivos já selecionados no gerenciador de arquivos\r
- Adicionado binário \`Nvidia\` (transcreve 1 hora em menos de 5 minutos)\r
\r
## Fixed\r
\r
- Corrigido erro de JS "not a number" na pré-visualização em tempo real (obrigado @Ifan24 pelo relato)\r
- Corrigido: ao abrir as configurações, o idioma padrão de transcrição agora é mantido, em vez de ser alterado\r
- Adicionado binário sem \`avx\` para o caso de travamento em CPUs antigas\r
`;export{o as default};
