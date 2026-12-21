## Política de Privacidade do Prosa

_Última atualização: 21 de dezembro de 2026. Vale para o Prosa 3.6.0 e posteriores. Onde a versão 3.5.21 ou anteriores se comportam de outro jeito, o texto avisa._

Esta política explica, em linguagem simples, quais dados o Prosa trata, para onde eles vão e como você os apaga. Ela descreve o que o aplicativo faz de verdade hoje. Quando o comportamento mudar, esta página muda antes.

---

### 1. Quem é o responsável

O Prosa é mantido por **cezarlugullo (mantenedor do Prosa)**, que é o responsável pelos dados tratados no servidor do Prosa (seção 4), nos termos da Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018).

**Contato:** [github.com/cezarlugullo/prosa/issues](https://github.com/cezarlugullo/prosa/issues). Para pedidos sobre os seus dados (acesso, correção, exclusão), abra uma issue dizendo só o que você quer, **sem colocar dados pessoais nela**. A resposta combina com você um canal privado para confirmar a sua identidade. Falhas de segurança: [Relatar uma vulnerabilidade](https://github.com/cezarlugullo/prosa/security/advisories/new), que é privado.

---

### 2. Usando o Prosa sem conta

Sem entrar numa conta, tudo acontece no seu computador:

- **Gravações, transcrições, notas e resumos** ficam na pasta `Documentos\Vibe` (ou na pasta que você escolher). A transcrição e a identificação de quem falou rodam no seu computador, com modelos baixados uma vez.
- **Configurações e registros (logs)** ficam na pasta de dados do aplicativo no Windows.
- **Perfis de voz** ficam só no seu computador.

Mesmo sem conta, o Prosa se conecta à internet para:

- **Baixar os modelos de transcrição** (Hugging Face e GitHub), quando você os escolhe.
- **Procurar atualizações**: a cada 30 minutos ele pede o arquivo de versões ao GitHub (`github.com/cezarlugullo/prosa`) e mantém uma conexão com o serviço de avisos ntfy.sh para saber na hora que saiu versão nova. Nenhum dado seu vai nesses pedidos, só o endereço IP, que todo acesso à internet revela.
- **Verificar se há internet**: contatos rápidos com 1.1.1.1, 8.8.8.8 e `www.gstatic.com`.
- **Abrir o app do celular (Prosa Phone)**: quando você o liga, o QR leva o celular à página `prosaio.app/phone` (endereços anteriores em `cezarlugullo.github.io/prosa/phone` redirecionam automaticamente para lá; até a 3.5.21, ele levava à página do projeto Vibe, do qual o Prosa deriva).
- **Baixar listas públicas de modelos de resumo** de um serviço externo, sem enviar nada seu.

---

### 3. Serviços que você liga

Nada disto funciona até você ativar nas configurações. Quando você ativa, o Prosa envia direto do seu computador para o serviço escolhido:

- **IA na nuvem** (Claude, OpenAI, OpenRouter, Groq, Gemini e outros compatíveis): o texto da transcrição e das notas da reunião sobre a qual você pede o resumo ou faz perguntas. Com o **Ollama**, a IA roda no seu computador e nada sai dele. O resumo automático vem desligado.
- **Transcrição na nuvem** (Gemini, Gladia, Groq, ElevenLabs, Deepgram, VibeVoice no Google Colab): **o áudio da gravação** vai para esse serviço, e a transcrição deixa de ser local.
- **Limpeza do ditado com IA**: além do texto ditado, o nome do programa, o título da janela e o texto próximo ao cursor (nunca campos de senha).
- **Google Agenda**: o Prosa pede permissão para ler as suas agendas e criar eventos (`calendar.readonly` e `calendar.events`). Ele lê os eventos de 2 horas atrás até 30 dias à frente: título, descrição, local, link da chamada e nome e e-mail dos convidados.
- **Automações** (Slack, Notion, Linear, GitHub, webhooks como Zapier): o conteúdo da reunião que você mandar para elas.
- **Prosa Phone**: o áudio gravado no celular vai para o seu computador por uma conexão criptografada ponta a ponta. Quando não há caminho direto entre os dois, ela passa por servidores de retransmissão públicos da n0 (o projeto iroh), que não conseguem ler o conteúdo. Vem desligado.

Cada um desses serviços trata os dados segundo a própria política de privacidade.

**Onde ficam as suas chaves:** as chaves de API e os tokens desses serviços ficam no seu computador, nos arquivos de configuração do Prosa, **sem criptografia própria** (protegidos pelo seu usuário do Windows). A sessão da conta do Prosa fica no Gerenciador de Credenciais do Windows.

---

### 4. Usando o Prosa com conta

A conta é opcional: na tela de entrada dá para escolher "Continuar sem conta". Quando você entra numa conta, o Prosa passa a usar o **servidor do Prosa**, um computador do mantenedor, no Brasil, acessível pela internet pelo serviço Tailscale Funnel no endereço `prosa.tailddfceb.ts.net`.

**O que vai para o servidor (Prosa 3.6.0 e posteriores):** só o que você manda.

- **Reuniões que você compartilha** (ou envia ao servidor pelo botão da reunião): transcrição, notas, resumo, conversa com a IA, nomes de quem falou, evento da agenda ligado a ela e **o áudio** (comprimido). Uma reunião que você não compartilha fica só no seu computador. Nas configurações da conta há um botão "Enviar todas as reuniões para o servidor", que só age quando você o usa.
- **As edições** de reuniões que já estão no servidor.
- **As suas conexões de IA e de transcrição** (chaves e assinaturas) e as configurações das automações, para a IA da conta funcionar. **Os tokens do Google Agenda não vão para o servidor**: ficam só no seu computador.

**Até a versão 3.5.21**, entrar na conta fazia o Prosa enviar ao servidor, sozinho, cada reunião nova com o áudio, mesmo sem compartilhar, e copiava para lá os tokens do Google Agenda. Ao atualizar para a 3.6.0, o envio automático é desligado. As reuniões que já tinham sido enviadas continuam no servidor até você apagá-las (seção 6). Os tokens do Google Agenda que estavam no servidor foram apagados dele.

**A IA da conta:** com conta, os pedidos à IA (incluindo o texto da transcrição) passam pelo servidor, que os repassa ao serviço que você conectou à conta (por exemplo, a sua assinatura do ChatGPT ou do Claude). Para a IA não passar pelo servidor, escolha "Este PC" nas configurações de IA.

**O assistente da conta:** cada conta tem um assistente que roda isolado no servidor. Quando uma reunião nova chega, ele a lê para sugerir a próxima reunião, usando a IA conectada à sua conta.

**O que o servidor guarda:**

- **Conta**: e-mail, nome de exibição, senha guardada só como resumo criptográfico (Argon2id), data de criação. Quem entra com o Google tem só e-mail e nome.
- **Sessões**: aparelho, endereço IP, navegador ou sistema (até 120 caracteres) e datas de acesso. Cada sessão vale 30 dias e é apagada 7 dias depois de vencer.
- **Registros de segurança**: tentativas de entrada (com o e-mail digitado), entradas, cadastros, com endereço IP, guardados por 180 dias. Erros dos serviços de IA ligados à sua conta, guardados por 90 dias.
- **Reuniões e áudio** enviados, e as suas notas particulares em reuniões compartilhadas.
- **Projetos compartilhados e convites**: quem participa, papéis, e convites (validade padrão de 7 dias).
- **Relatos de problema** que você envia pelo Prosa: descrição, versão, tela, opcionalmente as últimas linhas do registro e um print. Os já resolvidos são apagados 180 dias depois.

**Segurança no servidor:** as suas conexões (chaves e tokens) ficam **criptografadas** (XChaCha20-Poly1305, com uma chave por conta). **As reuniões, o áudio e os demais dados ficam sem criptografia própria** no disco do servidor, protegidos pelo acesso ao computador, que fica restrito ao mantenedor. O mantenedor não tem tela para ler as reuniões das contas, mas tecnicamente tem acesso aos arquivos.

**Compartilhar:** quando você compartilha uma reunião ou um projeto, as pessoas convidadas passam a ver o que você compartilhou. Sair de um projeto tira o seu acesso; o que outras pessoas enviaram continua com elas.

---

### 5. Telemetria e relatos de erro

O Prosa **não envia métricas de uso**. Na versão 3.6.0, a opção "Análises anônimas", herdada do projeto Vibe, foi retirada junto com o código que as enviaria. Nas versões anteriores ela aparecia nas configurações, mas as versões publicadas não enviavam nada.

Há dois jeitos de relatar um problema, e os dois só agem quando você os usa:

- **Pelo servidor** (com conta): o botão de relatar envia a sua descrição, a versão, a tela e, se você deixar, as últimas linhas do registro e um print. Sem conta, o relato fica guardado no seu computador até você entrar. Antes do envio, o Prosa tenta remover senhas e chaves do texto do registro.
- **Pelo GitHub**: o botão abre no navegador o formulário público de problemas do Prosa (`github.com/cezarlugullo/prosa`), já preenchido com os registros deste computador. Nada é publicado até você revisar e enviar o formulário, e ele fica **público**: apague o que não quiser mostrar. (Até a 3.5.21, esse botão abria o formulário do projeto Vibe.)

---

### 6. Por quanto tempo os dados ficam e como apagar

**No seu computador:**

- Apagar uma reunião a move para a lixeira do Prosa (`Documentos\Vibe\.trash`), de onde ela pode voltar. Para apagar de vez, apague os arquivos dessa pasta.
- A opção de apagar transcrições antigas automaticamente (de 7 a 365 dias) remove só o texto da transcrição; notas, resumo e áudio continuam.
- Desinstalar o Prosa não apaga as suas reuniões.

**No servidor:**

- **Apagar uma reunião** (Prosa 3.6.0 e posteriores): se a reunião é sua e está no servidor, o Prosa pergunta se ela também deve sair de lá; quem recebeu o compartilhamento perde o acesso. Sem internet, dá para apagar só a cópia do seu computador e deixar a do servidor para depois. Até a 3.5.21, apagar no computador não apagava a cópia do servidor.
- **Apagar a conta** (Prosa 3.6.0 e posteriores): em Configurações → Conta e servidor, "Apagar minha conta", confirmando com a senha (ou com o e-mail, para quem entra com o Google). Nas versões anteriores, peça pelo contato da seção 1.
- **O que acontece ao apagar**: na hora, a conta deixa de funcionar, as sessões caem, as suas conexões (chaves e tokens) e o assistente são apagados, as suas notas em reuniões de outras pessoas somem e os seus registros de segurança perdem os detalhes que identificam você. A conta, as reuniões e o áudio vão para a lixeira do servidor, de onde o mantenedor pode restaurá-los por engano ou a seu pedido, e são **apagados de vez depois de 90 dias**. Reuniões apagadas uma a uma seguem o mesmo caminho.
- Fica um registro de que a conta foi apagada, sem e-mail nem nome, pelos 180 dias dos registros de segurança.
- O servidor faz cópias de segurança criptografadas, guardadas por até cerca de 6 meses. Um dado apagado pode continuar nelas até a cópia mais antiga expirar.

---

### 7. Os seus direitos (LGPD)

Você pode pedir: confirmação de que tratamos dados seus, acesso a eles, correção, exclusão, uma cópia em formato aberto (portabilidade) e informação sobre com quem eles foram compartilhados. Também pode retirar o consentimento a qualquer momento, desligando o serviço nas configurações ou saindo da conta. Peça pelo contato da seção 1. Se não ficar satisfeito com a resposta, você pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).

O Prosa não vende dados, não exibe anúncios e não usa as suas reuniões para treinar modelos de IA.

---

### 8. Mudanças nesta política

Mudanças ficam registradas no histórico do site e entram na data do topo. Mudanças que enviem mais dados seus para fora do seu computador serão avisadas nas notas da versão que as trouxer.
