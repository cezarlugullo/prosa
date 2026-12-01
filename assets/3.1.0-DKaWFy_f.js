const a=`---\r
version: 3.1.0\r
date: 2026-08-21\r
title: "Redesenhamos o app inteiro em torno de uma única tela de arrastar-para-transcrever, com uma barra lateral de recentes que você pode redimensionar e pesquisar"\r
source: 0cac225daafc\r
---\r
\r
## New\r
\r
- 🎨 Redesenhamos o app inteiro em torno de uma única tela de arrastar-para-transcrever, com uma barra lateral de recentes que você pode redimensionar e pesquisar\r
- ✍️ Reconstruímos a edição de transcrições: clique em qualquer ponto de uma linha e o cursor aparece exatamente onde você clicou, Enter/Tab/setas movem entre linhas, Escape reverte\r
- 🎧 A linha sendo falada é destacada enquanto toca, a visualização acompanha, e um clique na marcação de tempo reproduz a partir dali\r
- 👀 Novas opções de visualização para a transcrição — tamanho do texto, marcações de tempo, rótulos de falante e direção do texto\r
- 📂 Um único seletor pega arquivos e pastas juntos no macOS, e pastas continuam funcionando por arrastar e soltar em todo lugar\r
- ⌨️ O atalho global de ditado agora é definido pressionando as teclas, com combinações prontas para as que o macOS reserva\r
- 🔔 Nova opção "Manter na bandeja do sistema": fechar a janela deixa o Prosa rodando para o ditado global, desativada por padrão (obrigado @eggie04)\r
- ⚙️ As configurações saíram do armazenamento do navegador e foram para um app_config.json editável — agentes e pessoas podem lê-lo e alterá-lo, e o Prosa aplica a mudança imediatamente\r
- 🔢 Todo campo numérico nas configurações virou um contador que você pode segurar, digitar ou redefinir, com "Nunca" e "Automático" por extenso\r
- 🌍 Adicionado tcheco (obrigado @feretCZ), búlgaro e alemão (obrigado @nimdassdev); todos os 22 idiomas estão completos\r
\r
## Improved\r
\r
- 🤖 Os resumos de IA agora rodam na janela principal: automaticamente após uma transcrição quando ativado, ou sob demanda pelo menu de IA da transcrição, renderizados como markdown e salvos junto com a transcrição\r
- 🔁 Retranscrever pela barra lateral agora pergunta o idioma, o modelo e as opções primeiro\r
- 🆙 Uma atualização pendente agora aparece no alternador da barra lateral, em vez de ficar escondida em um menu\r
\r
## Fixed\r
\r
- 🔤 Corrigido o problema de extensões maiúsculas serem ignoradas, então uma pasta de arquivos .MP3 não fica mais vazia (obrigado @plmelancon)\r
- 🐛 Relatórios de bug no app agora chegam com o título do erro real, em vez de "App reports bug"\r
- ↔️ Correções de RTL em todo o app: a barra lateral permanece à esquerda da janela, a linha do tempo do player arrasta na direção certa, e os atalhos são lidos da esquerda para a direita\r
`;export{a as default};
