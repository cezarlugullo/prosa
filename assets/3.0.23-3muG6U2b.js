const o=`---\r
version: 3.0.23\r
date: 2026-07-15\r
title: "Corrigido o Prosa e o Sona continuando abertos após sair no Windows, o que podia manter a memória da GPU ocupada e impedir reabrir o app"\r
source: fdb412bf967c\r
---\r
\r
## New\r
\r
- 🧠 Adicionada uma configuração Avançada para descarregar automaticamente modelos de transcrição inativos e liberar RAM/VRAM; defina como 0 para manter os modelos sempre carregados\r
- ⏱️ Uploads ativos, VAD, diarização e transcrições longas agora ficam protegidos do descarregamento por inatividade — o tempo de espera só começa depois que o processamento termina\r
- 🌍 Adicionadas traduções para a configuração de inatividade do modelo em todos os idiomas suportados\r
\r
## Improved\r
\r
- ⚡ Melhorado o reaproveitamento de modelos, para que o Sona não recarregue um modelo correspondente que já está carregado\r
- 🔄 Sona atualizado para v0.3.5, com monitoramento do processo pai no Windows e limpeza confiável dos processos filhos\r
\r
## Fixed\r
\r
- 🪟 Corrigido o Prosa e o Sona continuando abertos após sair no Windows, o que podia manter a memória da GPU ocupada e impedir reabrir o app\r
`;export{o as default};
