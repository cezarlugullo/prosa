const a=`---\r
version: 3.1.6\r
date: 2026-08-28\r
title: "Role de volta em uma transcrição enquanto ela ainda está sendo escrita"\r
source: 26448db6dadc\r
---\r
\r
## Improved\r
\r
- 📜 **Role de volta em uma transcrição enquanto ela ainda está sendo escrita** — antes era impossível escapar de acompanhar o texto ao vivo: rolar para cima, ou clicar em uma linha para reproduzi-la, te jogava de volta para o final assim que chegava o próximo segmento. A entrega do controle para o leitor dependia de um evento de rolagem que era ignorado por 700 ms depois de qualquer rolagem feita pelo próprio Prosa, e cada segmento que chegava renovava essa janela, então durante uma transcrição de verdade ela nunca se fechava. Agora o acompanhamento termina nos gestos que você realmente faz — roda do mouse, trackpad, barra de rolagem, Page Up — e volta a funcionar quando você rola de volta até o final\r
\r
## Fixed\r
\r
- 🎥 **A detecção do Google Meet pede a permissão de que precisa** — listada nas notas da 3.1.5, mas a mudança chegou logo depois daquela tag; esta é a primeira versão que a traz. Ler o título da janela de um navegador exige Gravação de Tela no macOS, e o Prosa verificava isso sem nunca pedir. Agora ele pede uma vez e leva direto ao painel de configurações caso você recuse. Zoom e Teams nunca precisaram disso\r
`;export{a as default};
