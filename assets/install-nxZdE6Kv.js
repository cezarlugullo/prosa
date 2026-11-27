const a=`<!-- source: 126fa5381bfe -->\r
\r
# Guia de Instalação e Configuração\r
\r
## Requisitos do Sistema\r
\r
- **Windows:** Windows 10 ou 11, 64 bits. Baixe o \`Prosa-setup.exe\` da [página de versões](https://github.com/cezarlugullo/prosa/releases/latest).\r
- **macOS e Linux:** em breve. Por enquanto o Prosa é só para Windows.\r
- **Hardware:** Roda direto na CPU e acelera automaticamente em GPUs NVIDIA e AMD.\r
\r
O instalador ainda não tem certificado da Microsoft, então o Windows mostra **“O Windows protegeu o computador”** ao abrir. Clique em **Mais informações** e depois em **Executar assim mesmo**.\r
\r
## Primeiros Passos no Prosa\r
\r
1. **Instale e escolha um modelo local:** Na primeira abertura, o Prosa guia você no download de um modelo local Whisper ou Parakeet, armazenado inteiramente no seu disco.\r
2. **Conecte sua agenda (opcional):** Abra **Configurações → Agenda** para conectar o Google Calendar e ativar a seção **A seguir** e os resumos automáticos de contexto antes de cada reunião.\r
3. **Crie uma Nota de Reunião Híbrida:** Clique em **+ Nova nota** (ou entre em uma chamada detectada). Anote tópicos em **Minhas notas** enquanto o Prosa captura o microfone + o áudio do sistema e gera resumos estruturados com citações clicáveis \`[mm:ss]\`.\r
4. **Use o Chat da Reunião e as Receitas com Barra (\`/\`):** Em qualquer nota ou na aba **Chat**, digite \`/\` para gerar na hora e-mails de follow-up, resumos executivos, listas de ações ou seus próprios prompts.\r
\r
## Resumos e Chat com IA Local via Ollama\r
\r
1. Baixe e instale o Ollama em https://ollama.com.\r
2. Baixe um modelo local pelo terminal:\r
\r
\`\`\`console\r
ollama run llama3.1\r
\`\`\`\r
\r
3. Abra **Prosa → Configurações → Conectores / IA**, selecione **Ollama** e verifique o endpoint local. Resumos, chat da reunião e receitas com \`/\` passarão a rodar 100% offline no seu computador.\r
\r
## Prosa Phone (Transferência P2P Criptografada pelo Celular)\r
\r
Grave conversas longe da sua mesa e sincronize tudo direto com o seu computador, sem armazenamento na nuvem:\r
\r
1. No desktop, abra **Prosa → Configurações → Celular**.\r
2. Escaneie o QR Code de pareamento com o celular para abrir o **Prosa Phone** (PWA instalável).\r
3. As gravações feitas no celular são transferidas por um link ponto a ponto criptografado (\`iroh\`) direto para a caixa de entrada do seu desktop.\r
\r
## Ditado Global por Voz e Pílula Flutuante\r
\r
Configure o atalho global em **Configurações → Atalhos / Ditado**. Pressione o atalho em qualquer lugar do sistema para ditar pela pílula flutuante minimalista do Prosa, usando modelos de streaming como o **Parakeet TDT 0.6B v3**.\r
\r
## Links Diretos para Instalar Modelos com Um Clique\r
\r
O Prosa registra o protocolo \`prosa://\` para que você abra downloads de modelos diretamente no aplicativo:\r
\r
\`\`\`text\r
prosa://download/?url=https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin\r
\`\`\`\r
\r
## Runtime do VC++ no Windows\r
\r
O instalador NSIS do Windows verifica e atualiza automaticamente o Microsoft Visual C++ Redistributable (\`14.40+\`). Se precisar instalar manualmente, use o [vc_redist.x64.exe](https://aka.ms/vs/17/release/vc_redist.x64.exe).\r
`;export{a as default};
