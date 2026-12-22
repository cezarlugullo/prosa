const a=`<!-- source: 344b8edd7166 -->\r
\r
# Guia de Instalação e Configuração\r
\r
## O que você precisa\r
\r
- **Windows:** Windows 10 ou 11, 64 bits. Baixe o \`Prosa-setup.exe\` da [página de versões](https://github.com/cezarlugullo/prosa/releases/latest).\r
- **macOS:** macOS 14.6 ou mais recente. Baixe o \`.dmg\` do seu chip (Apple Silicon ou Intel) na [página de versões](https://github.com/cezarlugullo/prosa/releases/latest). Na primeira vez, abra **Ajustes do Sistema → Privacidade e Segurança** e clique em **Abrir Mesmo Assim** se o macOS bloquear.\r
- **Linux:** em breve.\r
- **Computador:** qualquer PC recente serve. Com placa de vídeo NVIDIA ou AMD, a transcrição fica bem mais rápida.\r
\r
O instalador ainda não tem certificado da Microsoft, então o Windows mostra **“O Windows protegeu o computador”** ao abrir. Clique em **Mais informações** e depois em **Executar assim mesmo**.\r
\r
## Primeiros passos\r
\r
1. **Instale e escolha um modelo de transcrição:** na primeira vez que você abre o Prosa, ele ajuda a baixar um modelo que transforma fala em texto. O modelo fica no seu computador.\r
2. **Conecte sua agenda (opcional):** abra **Configurações → Agenda** e conecte o Google Agenda para ver as próximas reuniões em **A seguir**, com o que ficou pendente da última vez.\r
3. **Anote numa reunião:** clique em **+ Nova nota** (ou na reunião que o Prosa detectou). Escreva o que importa em **Minhas notas** enquanto o Prosa grava o microfone e o som do computador. Depois vem um resumo em que cada trecho mostra o minuto em que foi dito (\`[mm:ss]\`), para você conferir.\r
4. **Pergunte sobre a reunião:** em qualquer nota ou na aba **Chat**, faça uma pergunta ou digite \`/\` para atalhos prontos: e-mail de retorno, resumo para o gestor, lista de tarefas ou um seu.\r
\r
## Use uma IA que roda no seu computador (Ollama)\r
\r
Para resumos e chat sem enviar nada para a internet:\r
\r
1. Baixe e instale o Ollama em https://ollama.com.\r
2. Baixe um modelo pelo terminal:\r
\r
\`\`\`console\r
ollama run llama3.1\r
\`\`\`\r
\r
3. Em **Prosa → Configurações → Conectores / IA**, escolha **Ollama** e confira o endereço mostrado. Resumos, chat e atalhos com \`/\` passam a rodar inteiramente no seu computador.\r
\r
## Grave pelo celular\r
\r
Grave conversas longe da mesa e envie direto para o computador, sem passar pela nuvem:\r
\r
1. No computador, abra **Prosa → Configurações → Celular**.\r
2. Leia o QR Code com o celular para abrir o **Prosa Phone**, que pode ser instalado como um app.\r
3. As gravações feitas no celular vão por uma conexão criptografada direto para o Prosa no seu computador.\r
\r
## Dite em qualquer programa\r
\r
Defina um atalho em **Configurações → Atalhos / Ditado**. Aperte o atalho em qualquer programa e fale: um pequeno botão flutuante aparece enquanto você fala, e o texto é digitado onde está o cursor.\r
\r
## Links que instalam um modelo com um clique\r
\r
O Prosa abre links \`prosa://\`, então o download de um modelo pode começar direto no app:\r
\r
\`\`\`text\r
prosa://download/?url=https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin\r
\`\`\`\r
\r
## Se o Prosa não abrir no Windows\r
\r
O instalador confere e atualiza o Microsoft Visual C++ Redistributable (\`14.40+\`), de que o Prosa precisa. Se ainda faltar, instale o [vc_redist.x64.exe](https://aka.ms/vs/17/release/vc_redist.x64.exe).\r
`;export{a as default};
