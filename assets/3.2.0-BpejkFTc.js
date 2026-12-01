const e=`---\r
version: 3.2.0\r
date: 2026-09-04\r
title: "Assistente de IA: resumos em tempo real e uma transcrição que você pode perguntar"\r
source: 6db9db9685a4\r
---\r
\r
## New\r
\r
- ✨ **Assistente de IA** — Configurações → Assistente de IA define a conexão de uma vez (Ollama, compatível com OpenAI ou Claude), com um botão de Teste que diz em uma linha se a chave e o servidor funcionam. Resumos e a limpeza do ditado agora são tarefas separadas, cada uma com seu próprio interruptor, predefinições e página de prompt, então ajustar o prompt das suas notas de reunião nunca muda o que o ditado faz com uma frase\r
- 💬 **Pergunte sobre esta transcrição** — uma caixa abaixo do resumo responde perguntas com base na própria transcrição ("O que foi decidido sobre o orçamento?"), transmite a resposta em tempo real e mantém a conversa salva no projeto, para que ela ainda esteja lá no mês seguinte\r
- 🧩 **Predefinições e variáveis de prompt** — comece a partir de Resumo, Notas de reunião, TL;DR, Traduzir ou Reescrever como artigo, e use \`{transcript}\`, \`{language}\` e \`{speakers}\` no seu próprio prompt. O ditado tem Apenas pontuação, Formal e Casual, com uma caixa de teste para ver no que uma frase se transforma antes de confiar nela com palavras de verdade\r
\r
## Improved\r
\r
- 🌊 **Resumos chegam em tempo real** — o texto aparece conforme o modelo o escreve, e a aba Resumo se abre sozinha quando um resumo começa\r
- 📚 **Gravações longas** — uma transcrição longa demais para o contexto do modelo é resumida em partes e depois como um todo, com um contador de partes, em vez de ser cortada\r
- 🎙️ **Limpeza do ditado** — executa seu próprio prompt, e se o modelo falhar, as palavras originais ainda são digitadas ou copiadas\r
\r
## Fixed\r
\r
- 🔁 **O ditado executava o prompt de resumo** — o texto ditado costumava passar por qualquer coisa que o prompt de resumo dissesse, o que transformava uma frase em notas de reunião. Agora cada tarefa tem seu próprio prompt\r
- 🔑 **As configurações são mantidas** — as antigas configurações de IA (chave, modelo, prompt) são migradas no primeiro lançamento; nada precisa ser digitado de novo\r
`;export{e as default};
