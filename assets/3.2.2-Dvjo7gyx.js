const a=`---\r
version: 3.2.2\r
date: 2026-09-05\r
title: "Seus celulares continuam pareados, e o app fala seu idioma em todo lugar"\r
source: a6d3a6948979\r
---\r
\r
## New\r
\r
- 📱 **Celulares continuam pareados** — Configurações → Celular lista todos os celulares que você conectou, com o nome que cada um deu e a data em que foi pareado. Cada um guarda sua própria credencial, então revogar um celular perdido deixa os outros conectados. Revogar todos está ali para quando você preferir recomeçar do zero, e o pareamento agora te leva de volta à página do Celular em vez de te deixar parado num código\r
- 🌍 **Notas de lançamento e documentação no seu idioma** — todo lançamento desde a versão 0.0.2, além das páginas de Instalação e Modelos, foram traduzidos para os 14 idiomas do site. Uma entrada que ainda ninguém traduziu permanece em inglês em vez de misturar dois idiomas no mesmo parágrafo\r
- 🆕 **Novidades** — a versão no rodapé de Configurações abre as notas da build que você está usando\r
\r
## Improved\r
\r
- 🧭 **Configurações mais fáceis de ler** — títulos de seção mais claros, e as opções do Whisper, o processamento de áudio e o pareamento de celular agora têm cada um sua própria página, em vez de um diálogo empilhado sobre outro. Trocar de seção é instantâneo\r
- 🗣️ **O próprio app está totalmente traduzido** — 123 strings que caíam de volta para o inglês em todos os 21 idiomas foram preenchidas, do auto-export ao Assistente de IA\r
- 🎬 **Saída do ditado** — ícones mais claros para onde o texto vai, e registrar um atalho agora avisa se funcionou\r
- 🇮🇱 **Páginas da direita para a esquerda** — o hebraico é lido da direita para a esquerda em todo o app, enquanto blocos de código e caminhos de arquivo continuam da esquerda para a direita, como deve ser\r
\r
## Fixed\r
\r
- ⌨️ **Atalhos obsoletos** — um atalho global deixado registrado por uma execução anterior agora é limpo na inicialização, então a tecla que você aperta é a que dispara\r
- 🎙️ **Transcrição pelo celular** — o Silero VAD agora é resolvido corretamente para gravações enviadas pelo celular\r
- 🔢 **Limites do decodificador** — limitado a oito tanto na interface quanto no motor, então um valor alto não trava mais uma transcrição\r
`;export{a as default};
