const o=`---\r
version: 2.5.1\r
date: 2024-08-29\r
title: "Melhorados os nomes de arquivo das gravações, para melhor organização"\r
source: 84c1178d871c\r
---\r
\r
## New\r
\r
- 📜 Arquivos de documentação agora são armazenados por padrão na pasta \`docs\`\r
- 🌐 Adicionado suporte a idiomas especiais em modelos especiais, pelo padrão do nome do arquivo do modelo\r
- 🚀 Adicionado suporte ao Vulkan SDK para CPUs mais antigas\r
\r
## Improved\r
\r
- 🎤 Melhorados os nomes de arquivo das gravações, para melhor organização\r
- 🔄 Normalização do áudio antes da transcrição, para maior precisão\r
- 🛠️ Aprimorados os logs, para facilitar a depuração e o acompanhamento de problemas\r
\r
## Fixed\r
\r
- 🔧 Atualizado o Tauri e corrigidos vários problemas de pacotes\r
- 🔧 Fix(windows): exibição correta dos erros do whisper.cpp no Windows, redirecionando stdout/stderr / experimental\r
- 🔧 Fix(windows): DLLs do runtime do Vulkan incorporadas\r
- 🔧 Fix(linux): adicionados pacotes deb do runtime do Vulkan\r
`;export{o as default};
