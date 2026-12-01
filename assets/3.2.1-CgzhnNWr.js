const a=`---\r
version: 3.2.1\r
date: 2026-09-04\r
title: "Macs Intel anteriores a 2013 voltam a transcrever"\r
source: 64bdeb29fbb3\r
---\r
\r
## New\r
\r
- 🧮 **Conjunto de instruções da CPU** — Configurações → Avançado → Processador permite escolher Automático, AVX2 ou Básico (AVX) para a build de CPU do motor. Automático segue o que o processador suporta; Básico é a opção certa se a transcrição travar com uma instrução ilegal\r
\r
## Fixed\r
\r
- 💥 **Instrução ilegal em Macs Intel mais antigos** — o motor do macOS Intel era compilado para a CPU da máquina que o gerava, então um Mac Intel anterior ao Haswell (2013) travava assim que o modelo era carregado. O macOS Intel agora traz as mesmas duas builds de CPU do Linux e do Windows, e escolhe a certa na inicialização. Se a escolha estiver errada, o Prosa reinicia o motor na build básica sozinho e memoriza isso. Obrigado a @I-G-1-1 pelo relato e pela saída do sysctl (#1499)\r
- 🔍 **Linha do AVX2 nos relatórios de erro** — em Macs Intel ela sempre era \`true\`; agora é uma verificação real\r
`;export{a as default};
