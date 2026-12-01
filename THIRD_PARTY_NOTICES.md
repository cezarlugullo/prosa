# Avisos de software de terceiros — Prosa

O Prosa é um aplicativo gratuito para Windows que grava reuniões, transcreve a fala e organiza as
anotações. Ele existe graças a software livre de outras pessoas e empresas. Este arquivo lista o que
vem dentro do instalador (`Prosa-setup.exe`), o que o aplicativo baixa quando você o usa, e as licenças
de cada parte. Você pode usar, copiar e redistribuir cada componente nos termos da licença dele, que
vale apenas para aquele componente.

O Prosa é derivado do **Vibe**, projeto de código aberto de thewh1teagle.

Última revisão: 01/12/2026, para a versão 3.5.21.

---

## 1. Projeto de origem: Vibe

O Prosa parte do código do Vibe (https://github.com/thewh1teagle/vibe), distribuído sob a licença MIT:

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

O motor de transcrição `prosa-server.exe` também vem do Vibe (`vibe-server`), na mesma licença MIT.

---

## 2. FFmpeg (incluído no instalador)

| Item | Detalhe |
|---|---|
| Arquivo | `ffmpeg.exe`, instalado ao lado de `Prosa.exe` |
| Versão | 9.0.1 (build "essentials" de Gyan Doshi, gyan.dev, compilada com GCC 16.1.0) |
| Licença | **GNU GPL versão 3** (o binário foi compilado com `--enable-gpl --enable-version3`; sem `--enable-nonfree`) |
| Direitos autorais | Copyright (c) 2000-2026 the FFmpeg developers |
| Uso no Prosa | Programa externo, executado como processo separado, para converter áudio e vídeo. O Prosa não é ligado (linkado) ao FFmpeg. |
| Origem do binário | https://www.gyan.dev/ffmpeg/builds/ (arquivo `ffmpeg-release-essentials.zip`) |
| Código-fonte | https://ffmpeg.org/releases/ffmpeg-9.0.1.tar.xz e os repositórios de Gyan Doshi em https://www.gyan.dev/ffmpeg/builds/ |
| Texto da licença | https://www.gnu.org/licenses/gpl-3.0.html |

Esse build inclui bibliotecas de terceiros ligadas estaticamente, entre elas x264, x265, Xvid
(GPL), libaom, libvpx, libopus, libvorbis, LAME, libass, libwebp, FreeType, HarfBuzz, zimg, GnuTLS,
libsrt, OpenCore AMR e outras (lista completa na linha `configuration:` de `ffmpeg.exe -version`),
cada uma com a própria licença (BSD, LGPL, GPL, MIT e similares).

**Oferta de código-fonte (GPLv3, seção 6).** Quem receber o `ffmpeg.exe` junto com o Prosa pode pedir
o código-fonte correspondente a esse binário. Ele é o do FFmpeg 9.0.1 acima, mais os scripts de
compilação e as bibliotecas citadas, publicados pelo autor do build. Se não conseguir obtê-lo nos
endereços acima, peça em https://github.com/cezarlugullo/prosa/issues: o código-fonte correspondente
será fornecido sem custo além do envio. Esta oferta vale por pelo menos três anos a partir da última
versão do Prosa que incluiu este `ffmpeg.exe`.

O restante do Prosa não é GPL: o FFmpeg é um programa independente, distribuído "por agregação", e a
licença GPL dele não se estende ao Prosa.

---

## 3. Componentes nativos do instalador

| Componente | Versão | Licença | Fonte / licença | Observação |
|---|---|---|---|---|
| Prosa / Vibe (`Prosa.exe`, `prosa-server.exe`) | 3.5.21 / servidor 0.6.3 | MIT | https://github.com/thewh1teagle/vibe | Copyright (c) 2024 thewh1teagle |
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
