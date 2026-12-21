# Prosa

> **English:** local-first meeting notes for Windows. Prosa records and transcribes meetings on your own computer, completes your notes with a summary, decisions and tasks, and recognizes speakers by voice, without sending the audio to the internet.

Notas de reunião e transcrição feitas no seu próprio computador.

![Prosa: suas reuniões e notas, no seu computador](https://cezarlugullo.github.io/prosa/og.png)

**[Baixar o Prosa para Windows](https://github.com/cezarlugullo/prosa/releases/latest/download/Prosa-setup.exe)** · [Site](https://cezarlugullo.github.io/prosa/) · [Novidades](https://cezarlugullo.github.io/prosa/changelog/) · [Documentação](https://cezarlugullo.github.io/prosa/docs/)

## O que o Prosa faz

- Grava a reunião e transcreve no seu computador, sem mandar o áudio para a internet.
- Completa as suas anotações com um resumo, as decisões e as tarefas, marcando o minuto de cada trecho.
- Responde perguntas sobre reuniões anteriores.
- Reconhece quem falou, pela voz, também no seu computador.
- Transcreve arquivos de áudio e vídeo em quase 100 idiomas e exporta em PDF, Word, Markdown, legendas SRT/VTT e outros formatos.

## Requisitos

Windows 10 ou 11, 64 bits. As versões para macOS e Linux ainda não existem.

## Instalar

1. Baixe o [`Prosa-setup.exe`](https://github.com/cezarlugullo/prosa/releases/latest/download/Prosa-setup.exe) da versão mais recente.
2. Abra o arquivo e siga o instalador.

O instalador ainda não tem assinatura digital de editor. Por isso o Windows pode mostrar "O Windows protegeu o computador". Se quiser, confira o arquivo antes (veja abaixo) e depois clique em **Mais informações → Executar assim mesmo**.

## Conferir o download

Cada versão em [Releases](https://github.com/cezarlugullo/prosa/releases) traz um `SHA256SUMS.txt` com o hash de cada arquivo. No PowerShell, na pasta onde o arquivo foi salvo:

```powershell
Get-FileHash .\Prosa-setup.exe -Algorithm SHA256
```

O valor mostrado deve ser igual ao da linha `Prosa-setup.exe` do `SHA256SUMS.txt` daquela versão (maiúsculas e minúsculas não importam).

## Atualizações

O Prosa procura versões novas sozinho e só instala uma atualização se ela vier assinada com a chave do projeto.

### Como as versões são numeradas

As versões seguem o formato `MAIOR.MENOR.CORREÇÃO` (por exemplo, `3.6.2`):

- **Correção** (o último número): só conserta problemas. As correções do mesmo dia saem juntas, em uma versão só.
- **Menor** (o número do meio): traz alguma função nova e continua compatível com o que você já tem.
- **Maior** (o primeiro número): muda algo de forma que exige atenção, e a nota da versão explica o quê.

Versões de teste aparecem em Releases marcadas como **Pre-release** e não chegam a quem usa a versão estável. Cada versão tem uma nota dizendo o que muda para quem usa, e a lista completa fica em [Novidades](https://cezarlugullo.github.io/prosa/changelog/).

## Privacidade

Sem conta, a transcrição, as notas e os perfis de voz ficam no seu computador, e as versões publicadas não enviam métricas de uso. A conta é opcional: com ela, só vai ao servidor do Prosa o que você compartilhar, e os pedidos à IA passam por ele. Serviços na nuvem, como provedores de IA, transcrição na nuvem ou o Google Agenda, só são usados se você os ativar. Os detalhes, inclusive como apagar os seus dados, estão na [Política de Privacidade](https://cezarlugullo.github.io/prosa/privacy_policy.md).

## Ajuda

- Problemas e sugestões: [abra uma issue](https://github.com/cezarlugullo/prosa/issues/new/choose).
- Falhas de segurança: relate em particular, como explica o [SECURITY.md](SECURITY.md).

## Sobre este repositório

Aqui ficam os instaladores publicados em Releases e estes documentos. A página de download, servida em [cezarlugullo.github.io/prosa](https://cezarlugullo.github.io/prosa/), fica na branch [`gh-pages`](https://github.com/cezarlugullo/prosa/tree/gh-pages), e uma [verificação automática](.github/workflows/checar-site.yml) confere os links, a acessibilidade e o SEO dela a cada publicação. O código do aplicativo não é público: os arquivos "Source code" que o GitHub anexa a cada versão trazem apenas a página de download.

## Licença e créditos

O Prosa é software proprietário, com todos os direitos reservados ([LICENSE](LICENSE)). Esta versão é gratuita apenas para uso pessoal e não comercial. Uso comercial exige licença paga, sem autorização para redistribuição, modificação ou engenharia reversa. O Prosa deriva parcialmente do [Vibe](https://github.com/thewh1teagle/vibe) (licença MIT, de thewh1teagle). O [NOTICE](NOTICE) lista as atribuições, e o [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) traz as licenças de cada componente de terceiros, incluindo o FFmpeg (LGPLv3) que vem no instalador e a oferta do código-fonte dele.
