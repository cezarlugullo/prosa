const e=`---\r
version: 3.1.10\r
date: 2026-09-04\r
title: "Transcrições corretas em placas de vídeo AMD com drivers mais antigos"\r
source: c6281e1c3321\r
---\r
\r
## Fixed\r
\r
- 🧩 **Sem runtime Vulkan, sem problema** — um PC Windows sem um carregador Vulkan (sem \`vulkan-1.dll\`, típico de máquinas sem driver de GPU instalado) não conseguia sequer iniciar o motor de transcrição. Agora o motor abre o carregador em tempo de execução e simplesmente roda na CPU quando ele não existe. Upstream: ggml-org/ggml#1614\r
- 🎯 **Transcrições corretas em placas de vídeo AMD com drivers mais antigos** — em algumas GPUs AMD rodando um driver do Windows da era 2020 (visto na iGPU Radeon de um notebook Ryzen), a GPU produzia texto sem sentido: um "!" solitário ou caracteres aleatórios, enquanto a CPU acertava. O driver deixa a GPU sem classificação no motor, e o kernel de atenção então pedia uma largura de subgrupo que o hardware não consegue executar. O Sona 0.6.5 só pede isso onde o driver pode conceder, e a GPU volta a transcrever corretamente, várias vezes mais rápido que a CPU. Correção upstream proposta ao ggml (ggml-org/ggml#1619)\r
`;export{e as default};
