# Prosa

> **English:** local-first meeting notes for Windows and macOS. Prosa records and transcribes meetings on your own computer, completes your notes with a summary, decisions and tasks, and recognizes speakers by voice, without sending the audio to the internet.

Notas de reunião e transcrição feitas no seu próprio computador.

![Prosa: suas reuniões e notas, no seu computador](https://prosaio.app/og.png)

**[Baixar o Prosa para Windows](https://github.com/cezarlugullo/prosa/releases/latest/download/Prosa-setup.exe)** · [Site](https://prosaio.app/) · [Novidades](https://prosaio.app/changelog/) · [Documentação](https://prosaio.app/docs/)

## O que o Prosa faz

- Grava a reunião e transcreve no seu computador, sem mandar o áudio para a internet.
- Completa as suas anotações com um resumo, as decisões e as tarefas, marcando o minuto de cada trecho.
- Responde perguntas sobre reuniões anteriores.
- Reconhece quem falou, pela voz, também no seu computador.
- Transcreve arquivos de áudio e vídeo em quase 100 idiomas e exporta em PDF, Word, Markdown, legendas SRT/VTT e outros formatos.

## Requisitos

Windows 10 ou 11 de 64 bits ou macOS 14.6 ou posterior em Macs com Apple Silicon ou Intel.

## Instalar no Windows

1. Baixe o [`Prosa-setup.exe`](https://github.com/cezarlugullo/prosa/releases/latest/download/Prosa-setup.exe) da versão mais recente.
2. Abra o arquivo e siga o instalador.

O instalador ainda não tem assinatura digital de editor. Por isso o Windows pode mostrar "O Windows protegeu o computador". Se quiser, confira o arquivo antes (veja abaixo) e depois clique em **Mais informações → Executar assim mesmo**.

## Instalar no Mac

1. No menu Apple, abra **Sobre Este Mac**. Se aparecer um chip da Apple, baixe o [Prosa para Apple Silicon](https://github.com/cezarlugullo/prosa/releases/latest/download/Prosa-mac-apple-silicon.dmg). Se aparecer um processador Intel, baixe o [Prosa para Intel](https://github.com/cezarlugullo/prosa/releases/latest/download/Prosa-mac-intel.dmg).
2. Confira o download, abra o DMG e arraste o Prosa para Aplicativos.
3. Abra o Prosa em Aplicativos. O certificado é autoassinado e o macOS pode mostrar um aviso na primeira abertura. Consulte as [orientações da Apple](https://support.apple.com/pt-br/102445) antes de prosseguir.
4. Ao gravar, autorize o microfone e o áudio do sistema. Você pode rever as permissões em Ajustes do Sistema → Privacidade e Segurança.

## Conferir o download

No Terminal do Mac, execute `shasum -a 256 ~/Downloads/Prosa-mac-*.dmg` e compare a linha do arquivo baixado com a soma correspondente em `SHA256SUMS.txt`.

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

Versões de teste aparecem em Releases marcadas como **Pre-release** e não chegam a quem usa a versão estável. Cada versão tem uma nota dizendo o que muda para quem usa, e a lista completa fica em [Novidades](https://prosaio.app/changelog/).

## Privacidade

Sem conta, a transcrição, as notas e os perfis de voz ficam no seu computador, e as versões publicadas não enviam métricas de uso. A conta é opcional: com ela, só vai ao servidor do Prosa o que você compartilhar, e os pedidos à IA passam por ele. Serviços na nuvem, como provedores de IA, transcrição na nuvem ou o Google Agenda, só são usados se você os ativar. Os detalhes, inclusive como apagar os seus dados, estão na [Política de Privacidade](https://prosaio.app/privacy/).

## Ajuda

- Problemas e sugestões: [abra uma issue](https://github.com/cezarlugullo/prosa/issues/new/choose).
- Falhas de segurança: relate em particular, como explica o [SECURITY.md](SECURITY.md).

## Sobre este repositório

Aqui ficam os instaladores publicados em Releases e estes documentos. A página de download, servida em [prosaio.app](https://prosaio.app/), fica na branch [`gh-pages`](https://github.com/cezarlugullo/prosa/tree/gh-pages), e uma [verificação automática](.github/workflows/checar-site.yml) confere os links, a acessibilidade e o SEO dela a cada publicação. O código do aplicativo não é público: os arquivos "Source code" que o GitHub anexa a cada versão trazem apenas a página de download.

## Licença e créditos

O Prosa é software proprietário, com todos os direitos reservados ([LICENSE](LICENSE)). Esta versão é gratuita apenas para uso pessoal e não comercial. Uso comercial exige licença paga, sem autorização para redistribuição, modificação ou engenharia reversa. O Prosa deriva parcialmente do [Vibe](https://github.com/thewh1teagle/vibe) (licença MIT, de thewh1teagle). O [NOTICE](NOTICE) lista as atribuições, e o [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) traz as licenças de cada componente de terceiros, incluindo o FFmpeg (LGPLv3) que vem no instalador e a oferta do código-fonte dele.
