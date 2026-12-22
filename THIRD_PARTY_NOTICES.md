# Avisos de software de terceiros — Prosa

O Prosa é um aplicativo proprietário para Windows e macOS (veja `LICENSE`) que grava reuniões, transcreve a
fala e organiza as anotações. Ele utiliza componentes de software livre de terceiros. Este arquivo lista
o que vem nos instaladores, o que o aplicativo baixa quando você o usa, e as
licenças de cada parte. Você pode usar, copiar e redistribuir cada componente de terceiros nos termos da
licença dele, que vale apenas para aquele componente e não altera a licença proprietária do Prosa.

O Prosa é derivado originalmente do **Vibe**, projeto de código aberto de thewh1teagle.

Última revisão em 22/12/2026, com a inclusão do FFmpeg para macOS.

---

## 1. Projeto de origem: Vibe

O Prosa parte originalmente do código do Vibe (https://github.com/thewh1teagle/vibe), distribuído sob a licença MIT abaixo. As adições, modificações e o aplicativo Prosa como produto são proprietários (veja `LICENSE`).

```
MIT License

Copyright (c) 2024 thewh1teagle

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

A base do motor de transcrição `prosa-server.exe` também deriva do Vibe (`vibe-server`), originalmente sob a licença MIT acima.

---

## 2. FFmpeg (incluído no instalador)

### macOS (Apple Silicon e Intel)

O Prosa executa `Prosa.app/Contents/MacOS/ffmpeg` como um programa separado. É o
[FFmpeg 9.1](https://ffmpeg.org/releases/ffmpeg-9.1.tar.xz), © 2000–2026 the FFmpeg developers,
sob a [GNU LGPL versão 3 ou posterior](https://www.gnu.org/licenses/lgpl-3.0.html), sem componentes
GPL ou não redistribuíveis. Para a compressão de áudio, o FFmpeg incorpora estaticamente
[LAME 4.0](https://distfiles.macports.org/lame/lame-4.0.tar.gz) ([projeto LAME](https://lame.sourceforge.io/),
LGPL) e [Opus 1.5.2](https://downloads.xiph.org/releases/opus/opus-1.5.2.tar.gz) (BSD).

O aviso e a oferta de código-fonte LGPL abaixo também se aplicam a esta versão do FFmpeg.
A oferta inclui as fontes indicadas acima e o script de compilação `scripts/ffmpeg-mac.sh`.
Substituir o executável dentro do aplicativo altera a assinatura do pacote no macOS.

#### Opus

```
Copyright 2001-2023 Xiph.Org, Skype Limited, Octasic,
                    Jean-Marc Valin, Timothy B. Terriberry,
                    CSIRO, Gregory Maxwell, Mark Borgerding,
                    Erik de Castro Lopo, Mozilla, Amazon

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions
are met:

- Redistributions of source code must retain the above copyright
notice, this list of conditions and the following disclaimer.

- Redistributions in binary form must reproduce the above copyright
notice, this list of conditions and the following disclaimer in the
documentation and/or other materials provided with the distribution.

- Neither the name of Internet Society, IETF or IETF Trust, nor the
names of specific contributors, may be used to endorse or promote
products derived from this software without specific prior written
permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
``AS IS'' AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR
A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER
OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL,
EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO,
PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR
PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF
LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING
NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

### Windows

| Item | Detalhe |
|---|---|
| Arquivo | `ffmpeg.exe`, instalado ao lado de `Prosa.exe` |
| Versão | n9.1-7-gb19b76de55 (FFmpeg 9.1 mais 7 commits depois da etiqueta `n9.1`, compilada em 30/11/2026 com GCC 16.2.0) |
| Licença | **GNU LGPL** (versão 3 ou posterior, por causa de `--enable-version3`; compilado **sem** `--enable-gpl` e **sem** `--enable-nonfree`) |
| Direitos autorais | Copyright (c) 2000-2026 the FFmpeg developers |
| Uso no Prosa | Programa externo, executado como processo separado, para converter áudio e vídeo. O Prosa não é ligado (linkado) ao FFmpeg. |
| Origem do binário | Projeto FFmpeg-Builds (BtbN): https://github.com/FFmpeg-Builds/FFmpeg-Builds/releases/download/autobuild-2026-11-30-12-45/ffmpeg-n9.1-7-gb19b76de55-win64-lgpl-9.1.zip |
| SHA-256 do arquivo baixado | `b6542fbb6d391bab3c52f77210e2403b3804b90241c3099f8497d8f4ca772536` |
| SHA-256 do `ffmpeg.exe` | `4924d3c588793824472614caa2f081bdf59c76bcec7fd9f2943b5a70858f6722` |
| Código-fonte | https://ffmpeg.org/releases/ffmpeg-9.1.tar.xz (FFmpeg 9.1), o commit `b19b76de55` do repositório https://git.ffmpeg.org/ffmpeg.git, e os scripts de compilação em https://github.com/BtbN/FFmpeg-Builds |
| Texto da licença | https://www.gnu.org/licenses/lgpl-3.0.html (também em `LICENSE.txt` dentro do arquivo `.zip` acima) |

Esse build é LGPL: não inclui x264, x265 nem Xvid. Inclui, ligadas estaticamente, bibliotecas livres
de terceiros como libopus, libvorbis, LAME (libmp3lame), libvpx, libaom, dav1d, libass e outras, cada
uma com a própria licença (BSD, LGPL, MIT e similares); a lista completa está na linha `configuration:`
de `ffmpeg.exe -version`.

**Aviso LGPL.** O FFmpeg é software livre; você pode redistribuí-lo e/ou modificá-lo nos termos da GNU
Lesser General Public License, versão 3 ou, a seu critério, qualquer versão posterior. Ele é distribuído
na esperança de ser útil, mas SEM QUALQUER GARANTIA, nem mesmo a garantia implícita de COMERCIALIZAÇÃO ou
de ADEQUAÇÃO A UM FIM ESPECÍFICO. Como o `ffmpeg.exe` é um programa separado, você pode trocá-lo por outro
build do FFmpeg colocando o arquivo no lugar dele.

**Oferta de código-fonte (LGPL).** Quem receber o `ffmpeg.exe` junto com o Prosa pode pedir o código-fonte
correspondente a esse binário. Ele é o do FFmpeg indicado acima, mais os scripts de compilação e as
bibliotecas citadas, publicados pelo autor do build. Se não conseguir obtê-lo nos endereços acima, peça em
https://github.com/cezarlugullo/prosa/issues: o código-fonte correspondente será fornecido sem custo além
do envio. Esta oferta vale por pelo menos três anos a partir da última versão do Prosa que incluir este
`ffmpeg.exe`.

**Versões anteriores (GPLv3).** As versões do Prosa até a 3.5.21, inclusive, vieram com um FFmpeg
compilado sob a **GNU GPL versão 3** (FFmpeg 9.0.1, build "essentials" de Gyan Doshi, gyan.dev, com x264,
x265 e Xvid; código-fonte em https://ffmpeg.org/releases/ffmpeg-9.0.1.tar.xz e nos repositórios de Gyan
Doshi em https://www.gyan.dev/ffmpeg/builds/). A oferta de código-fonte GPLv3 (seção 6) para essas versões
continua válida por três anos a partir de 01/12/2026: quem as recebeu pode pedir o código-fonte
correspondente em https://github.com/cezarlugullo/prosa/issues, sem custo além do envio.

O FFmpeg é um programa independente, distribuído "por agregação"; a licença dele não se estende ao
restante do Prosa.

---

## 3. Componentes nativos do instalador

| Componente | Versão | Licença | Fonte / licença | Observação |
|---|---|---|---|---|
| Vibe (código-base de origem do Prosa e do motor) | servidor 0.6.10 | MIT | https://github.com/thewh1teagle/vibe | Copyright (c) 2024 thewh1teagle (o Prosa em si é proprietário, veja `LICENSE`) |
| whisper.cpp (motor Whisper em Rust sobre o ggml) | portado no `vibe-server` | MIT | https://github.com/ggml-org/whisper.cpp | Copyright (c) 2023-2024 The ggml authors |
| ggml (bibliotecas pré-compiladas, Vulkan e CPU) | v0.22.0 | MIT | https://github.com/ggml-org/ggml | Copyright (c) 2023-2026 The ggml authors |
| ONNX Runtime (via crate `ort` 2.0.0-rc.15, usado na impressão de voz CAM++) | binário baixado pelo `ort` na compilação | MIT | https://github.com/microsoft/onnxruntime | Copyright (c) Microsoft Corporation |
| Tauri 2 e plugins | 2.x | MIT ou Apache-2.0 | https://github.com/tauri-apps/tauri | Copyright (c) Tauri Programme within The Commons Conservancy |
| WebView2 Runtime | do sistema | Microsoft (EULA) | https://developer.microsoft.com/microsoft-edge/webview2 | Não é redistribuído pelo Prosa; já vem no Windows 10/11 |
| Microsoft Visual C++ Redistributable | baixado se faltar | Microsoft (EULA) | https://aka.ms/vs/17/release/vc_redist.x64.exe | Baixado da Microsoft pelo instalador quando o sistema não o tem; não vem dentro do instalador |
| Bibliotecas Rust (seção 5) | ver seção 5 | MIT, Apache-2.0 e similares | crates.io | Compiladas dentro de `Prosa.exe` e `prosa-server.exe` |
| Bibliotecas JavaScript (seção 6) | ver seção 6 | MIT, ISC e similares | npmjs.com | Empacotadas na interface |

Tipografia: **Inter** (fonte variável via `@fontsource-variable/inter`), licença SIL Open Font License 1.1,
https://openfontlicense.org.

---

## 4. Modelos de IA baixados durante o uso

Nenhum modelo vem dentro do instalador. O aplicativo os baixa, com sua confirmação, ao usar a função
correspondente. Licenças conforme o cartão de cada modelo em 01/12/2026.

| Modelo | Origem | Licença | Uso comercial | Aviso exigido |
|---|---|---|---|---|
| Whisper large-v3-turbo (ggml), padrão | https://huggingface.co/ggerganov/whisper.cpp (espelhos: `vibe-app/whisper-large-v3-turbo-gguf` no Hugging Face e a página de releases do Vibe no GitHub) | MIT (OpenAI Whisper e whisper.cpp) | Permitido | Copyright (c) 2022 OpenAI |
| Whisper large-v3-turbo hebraico (opcional) | https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml | Apache-2.0 | Permitido | Créditos a ivrit.ai e OpenAI |
| Silero VAD v6.2.0 (ggml), detecção de voz | https://huggingface.co/ggml-org/whisper-vad | MIT | Permitido | Copyright (c) Silero Team |
| NVIDIA Streaming Sortformer 4spk v2 (GGUF Q8_0), separação de falantes | https://huggingface.co/vibe-app/diar-streaming-sortformer-4spk-v2-gguf, derivado de https://huggingface.co/nvidia/diar_streaming_sortformer_4spk-v2 | **CC-BY-4.0** | Permitido, com atribuição | Veja abaixo |
| WeSpeaker CAM++ (VoxCeleb), impressão de voz | https://github.com/thewh1teagle/vibe/releases/download/v0.0.1/wespeaker_en_voxceleb_CAM++.onnx (origem: https://github.com/wenet-e2e/wespeaker) | Código Apache-2.0; o projeto WeSpeaker declara que os modelos treinados no VoxCeleb seguem **CC-BY-4.0** | Permitido, com atribuição | Veja abaixo |
| pyannote segmentation-3.0 (ONNX), segmentação | https://github.com/thewh1teagle/vibe/releases/download/v0.0.1/segmentation-3.0.onnx (origem: https://huggingface.co/pyannote/segmentation-3.0) | MIT | Permitido | Copyright (c) 2022 CNRS (pyannote) |
| yt-dlp (opcional, baixa áudio de links) | https://github.com/yt-dlp/yt-dlp/releases | Unlicense (domínio público) | Permitido | Nenhum |

Modelos que você escolher por conta própria (por exemplo Parakeet ou Nemotron, da NVIDIA, ou qualquer
arquivo informado por link) seguem a licença de quem os publica. Confira a licença antes de usá-los.

**Atribuições CC-BY-4.0** (https://creativecommons.org/licenses/by/4.0/):

- "Streaming Sortformer 4spk v2" (`diar_streaming_sortformer_4spk-v2`), de NVIDIA Corporation, licenciado
  sob CC-BY-4.0. O Prosa usa uma versão convertida para GGUF e quantizada em 8 bits (Q8_0): a
  modificação foi feita pelo projeto Vibe, e não por NVIDIA nem com o endosso dela.
- Modelo WeSpeaker CAM++ treinado no VoxCeleb, do projeto WeSpeaker (wenet-e2e), licenciado sob
  CC-BY-4.0, conforme https://github.com/wenet-e2e/wespeaker/blob/master/docs/pretrained.md.
  Convertido para ONNX; sem endosso dos autores.

---

## 5. Bibliotecas Rust

Levantamento com `cargo metadata` para o alvo `x86_64-pc-windows-msvc`, considerando só dependências
que entram no executável (sem ferramentas de compilação nem testes).

Aplicativo (`Prosa.exe`): 557 pacotes de terceiros. Principais licenças: MIT ou Apache-2.0 (a grande
maioria, 450 pacotes), MIT (113), Unicode-3.0 (18), BSD-3-Clause (6), Apache-2.0 (6), MPL-2.0 (6),
ISC, Zlib, BSL-1.0, CC0-1.0, CDLA-Permissive-2.0 e Unlicense (poucos cada).

Servidor (`prosa-server.exe`): 196 pacotes de terceiros, todos em MIT, Apache-2.0, ISC, BSD-3-Clause,
Unicode-3.0, Unlicense, BSL-1.0 e combinações dessas.

Nenhum pacote Rust é GPL, LGPL, AGPL ou de licença ausente. Os únicos com copyleft fraco (MPL-2.0,
por arquivo, sem modificação pelo Prosa) são:

| Pacote | Versão | Licença | Código |
|---|---|---|---|
| attohttpc | 0.30.1 | MPL-2.0 | https://crates.io/crates/attohttpc |
| cssparser | 0.29.6 | MPL-2.0 | https://crates.io/crates/cssparser |
| cssparser-macros | 0.6.1 | MPL-2.0 | https://crates.io/crates/cssparser-macros |
| dtoa-short | 0.3.5 | MPL-2.0 | https://crates.io/crates/dtoa-short |
| option-ext | 0.2.0 | MPL-2.0 | https://crates.io/crates/option-ext |
| selectors | 0.24.0 | MPL-2.0 | https://crates.io/crates/selectors |

O texto da MPL-2.0 está em https://www.mozilla.org/MPL/2.0/ e o código-fonte desses pacotes, sem
alterações, está nos endereços acima.

Também há `aws-lc-sys` 0.38.0 (ISC, Apache-2.0 e OpenSSL; Copyright (c) Amazon.com, Inc. e os autores do
OpenSSL e do BoringSSL), com a cláusula de atribuição do OpenSSL: "This product includes software
developed by the OpenSSL Project for use in the OpenSSL Toolkit (http://www.openssl.org/)".

---

## 6. Bibliotecas JavaScript da interface

Levantamento com `pnpm licenses list --prod` em `desktop/`: 539 pacotes.

| Licença | Pacotes |
|---|---|
| MIT | 439 |
| ISC | 48 |
| Apache-2.0 | 14 |
| MIT OR Apache-2.0 | 13 |
| BSD-3-Clause | 8 |
| CC0-1.0 | 3 |
| MPL-2.0 | 3 |
| BSD-2-Clause, Unlicense, BlueOak-1.0.0, 0BSD, OFL-1.1, Python-2.0, CC-BY-4.0, outras | 1 cada |

Pacotes que merecem nota:

| Pacote | Licença | Observação |
|---|---|---|
| ical.js 2.2.1 | MPL-2.0 | Copyleft fraco, por arquivo, sem modificação. https://github.com/kewisch/ical.js |
| lightningcss 1.30.2 (e `lightningcss-win32-x64-msvc`) | MPL-2.0 | Ferramenta de compilação do CSS; não roda no aplicativo. https://github.com/parcel-bundler/lightningcss |
| dompurify 3.4.18 | MPL-2.0 OU Apache-2.0 | Usado sob Apache-2.0. |
| jszip 3.10.1 | MIT OU GPL-3.0-or-later | Usado sob MIT. |
| @fontsource-variable/inter 5.3.0 | OFL-1.1 | Fonte Inter (SIL Open Font License). |
| caniuse-lite 1.0.30001769 | CC-BY-4.0 | Dados de compatibilidade, de uso em tempo de compilação; atribuição a https://github.com/browserslist/caniuse-lite. |
| argparse 2.0.1 | Python-2.0 | Licença permissiva (PSF). |
| khroma 2.1.0 | sem campo de licença no levantamento | O pacote original (fabiospampinato/khroma) é MIT; confirmar no arquivo LICENSE do pacote. |

Nenhum pacote JavaScript é GPL, LGPL ou AGPL puro, nem CC-BY-NC.

---

## 7. Contato

Dúvidas sobre licenças, ou pedido do código-fonte do FFmpeg: https://github.com/cezarlugullo/prosa/issues.
