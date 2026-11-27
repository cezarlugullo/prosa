const a=`<!-- source: 28e61d403f6b -->

# Guia de Instalação e Uso

## Requisitos do Sistema

- **Windows:** Windows 10 ou 11, 64 bits. Baixe o \`Prosa-setup.exe\` da [página de versões](https://github.com/cezarlugullo/prosa/releases/latest).
- **macOS e Linux:** em breve. Por enquanto o Prosa é só para Windows.
- **Hardware:** Roda direto na CPU e acelera automaticamente em GPUs NVIDIA e AMD.

O instalador ainda não tem certificado da Microsoft, então o Windows mostra **“O Windows protegeu o computador”** ao abrir. Clique em **Mais informações** e depois em **Executar assim mesmo**.

## Primeiros Passos no Prosa

1. **Instale e escolha seu modelo local:** Na primeira abertura, o Prosa ajuda você a baixar um modelo Whisper ou Parakeet salvo 100% no seu disco.
2. **Conecte sua agenda (opcional):** Em **Configurações → Agenda**, conecte o Google Calendar para ativar a visão **A seguir** e o card automático de contexto da última reunião com compromissos pendentes.
3. **Crie uma Nota Híbrida:** Clique em **+ Nova nota** (ou entre em uma chamada detectada). Escreva seus tópicos em **Minhas notas** enquanto o Prosa captura microfone + áudio do sistema e gera o resumo estruturado com citações clicáveis \`[mm:ss]\`.
4. **Use o Chat e Receitas (\`/\`)**: Em qualquer reunião ou na aba **Chat**, digite \`/\` para acionar atas executivas, e-mails de follow-up, lista de tarefas ou receitas personalizadas.

## Resumos e Chat 100% Locais com Ollama

1. Baixe e instale o Ollama em https://ollama.com.
2. Instale um modelo local pelo terminal:

\`\`\`console
ollama run llama3.1
\`\`\`

3. Abra **Prosa → Configurações → Conectores / IA**, selecione **Ollama** e valide a conexão. Seus resumos, chat e receitas \`/\` passarão a rodar integralmente offline no seu computador.

## Prosa Phone (Handoff P2P pelo Celular)

Grave conversas presenciais longe da mesa e receba tudo no computador sem passar por nuvem:

1. No desktop, abra **Prosa → Configurações → Celular (Phone)**.
2. Escaneie o QR Code com a câmera do celular para abrir o **Prosa Phone** (PWA instalável).
3. As gravações feitas no celular são enviadas por conexão ponto a ponto criptografada (\`iroh\`) direto para o seu Prosa no computador.

## Ditado Global por Voz e Pílula Flutuante

Configure o atalho global em **Configurações → Atalhos / Ditado**. Pressione o atalho em qualquer aplicativo do sistema para ditar pela pílula flutuante minimalista do Prosa.

## Links Diretos (\`prosa://\`)

O Prosa registra o protocolo \`prosa://\` para abrir downloads de modelos diretamente no aplicativo:

\`\`\`text
prosa://download/?url=https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin
\`\`\`

## Runtime Visual C++ no Windows

O instalador do Prosa verifica e atualiza automaticamente o Microsoft Visual C++ Redistributable (\`14.40+\`). Caso precise instalar manualmente: [vc_redist.x64.exe](https://aka.ms/vs/17/release/vc_redist.x64.exe).
`;export{a as default};
