const a=`---\r
version: 3.1.2\r
date: 2026-08-23\r
title: "Suas configurações voltam a ser mantidas"\r
source: 50c9431a2bd4\r
---\r
\r
## New\r
\r
- 🖥️ **Uma CPU sem AVX2 é identificada** — em vez de travar sem explicação, o Prosa diz que o processador não é compatível e por quê\r
- 🎙️ **Gravações ficam 9 dB mais altas** — misturar o áudio do sistema estava reduzindo o volume pela metade silenciosamente, e depois pela metade de novo. Toda gravação feita com o áudio do sistema selecionado ficava bem mais baixa do que deveria\r
- ⌨️ **O ditado passa a usar um atalho de duas teclas por padrão** — Option+Space no macOS, Ctrl+Space nos demais, em vez de uma combinação de três teclas\r
- 🤖 **Instale a skill do agente** — \`Configurações → API e agentes\` grava a skill no Claude Code e no Codex, para que fique disponível em toda sessão, com a pasta de transcrições e a API local já incluídas\r
- 🪟 **Windows: o runtime do VC++ agora tem a versão verificada** — o instalador só perguntava se *algum* runtime estava presente, então máquinas com uma versão antiga eram ignoradas e travavam depois sem nenhuma mensagem\r
\r
## Improved\r
\r
- ⚙️ **Suas configurações voltam a ser mantidas** — na 3.1.1, toda configuração voltava ao padrão ao reiniciar. O arquivo em disco sempre esteve correto; o app simplesmente nunca o lia de volta. Se você desistiu de reconfigurar suas preferências, elas agora estão seguras\r
- 🧠 **Metade da memória para carregar um modelo** — medido em 294 MB → 216 MB em um modelo pequeno, e aproximadamente uma cópia a menos do modelo nos modelos grandes. Máquinas que costumavam ficar sem memória no meio do carregamento agora têm espaço\r
\r
## Fixed\r
\r
- 🔍 **As falhas dizem o porquê** — um sidecar que morre agora relata seu código de saída e sinal em vez de um simples "sona process died", e uma pane no meio de uma transcrição aparece como uma pane, e não como "error decoding response body". Os próprios diagnósticos do Whisper voltam a chegar ao log, depois de terem sido descartados silenciosamente por um callback que não fazia nada\r
- 📦 **Downloads de modelos corrompidos são detectados** — os arquivos são verificados antes de serem usados, os incompletos são identificados na inicialização e recebem a opção de baixar de novo, e um download interrompido não consegue mais se passar por um modelo instalado\r
- 📱 **O QR de pareamento do celular agora é lido** — um caractere errado no gerador de QR deslocava os padrões de alinhamento em qualquer código além de certo tamanho, e o código de pareamento estava logo além dele. Nenhum leitor conseguia ler\r
- 🔗 **O yt-dlp para de insistir** — o aviso de atualização aparecia a cada abertura e esquecia "Depois" toda vez. Agora é uma notificação dispensável no máximo uma vez por semana, e ele oferece a atualização quando um download realmente falha, que é quando isso ajuda\r
- 🌍 O nome do produto e uma configuração mal traduzida foram corrigidos em todos os 22 idiomas\r
`;export{a as default};
