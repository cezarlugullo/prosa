const e=`---\r
version: 3.0.6\r
date: 2026-02-07\r
title: "Sona sidecar"\r
source: 093b4ae2731e\r
---\r
\r
## New\r
\r
- 🔁 Transcrição mais confiável com um fluxo HTTP local (compatível com OpenAI, em streaming)\r
- 📡 Progresso ao vivo + atualizações de segmento durante a transcrição\r
\r
## Improved\r
\r
- 🚀 Grande atualização de arquitetura: o Prosa agora usa um **sidecar Sona** em vez de um processo whisper dentro do próprio app\r
- 🧩 Melhorado o suporte à linha de comando (melhor detecção de CLI e tratamento do ffmpeg)\r
- ⚙️ Agora você pode ver o endereço da API local nas Configurações\r
\r
## Fixed\r
\r
- 🧠 Melhor estabilidade e isolamento (menos falhas, depuração mais fácil)\r
- 🛠️ Builds mais estáveis em todas as plataformas (correções para Windows + Linux)\r
- 🕵️ Análise anônima + melhor rastreamento de erros (ajuda a detectar problemas mais rápido)\r
`;export{e as default};
