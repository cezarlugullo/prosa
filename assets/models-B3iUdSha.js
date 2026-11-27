const e=`<!-- source: 1eb180e737bf -->\r
\r
# Modelos de Transcrição do Prosa\r
\r
O Prosa transforma fala em texto, e identifica quem está falando, no seu próprio computador. Escolha abaixo o modelo conforme o que mais importa para você: **precisão em reuniões**, **ditado rápido** ou **rodar bem num computador modesto**.\r
\r
## Modelos Recomendados\r
\r
### Large v3 Turbo (Recomendado para Reuniões)\r
\r
Muito preciso em quase 100 idiomas e bem mais rápido que o Large v3 completo. O melhor para reuniões, entrevistas e chamadas com várias pessoas.\r
\r
- [Download Direto (GGML)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3 (Recomendado para Ditado ao Vivo)\r
\r
Escreve enquanto você fala, quase sem atraso. O melhor para ditado.\r
\r
- [Repositório de Modelos](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Modelos Whisper Medium e Tiny\r
\r
Mais leves, para notebooks sem placa de vídeo. Os modelos \`small\`, \`medium\` e \`large\` também traduzem direto para o inglês.\r
\r
- [Baixar Medium (\`ggml-medium.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [Baixar Tiny (\`ggml-tiny.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## Quem falou o quê\r
\r
Junto com o modelo de transcrição, o Prosa separa as vozes da reunião e aprende a reconhecer as pessoas com quem você fala sempre (**Configurações → Perfil / Voz**). Tudo roda no seu computador, e nenhum dado de voz é enviado para fora. Para os curiosos: ele usa **Silero VAD**, **Sortformer** e **WeSpeaker CAM++**.\r
\r
## Modelos Especializados por Idioma\r
\r
<details>\r
<summary>Hebraico (Ivrit)</summary>\r
\r
Otimizado para reuniões e ditado em hebraico:\r
\r
- [Download Direto (Large v3 Turbo Ivrit)](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>Norueguês (NB-Whisper)</summary>\r
\r
Treinado pelo [AI Lab da Biblioteca Nacional da Noruega](https://huggingface.co/NbAiLab):\r
\r
- [Baixar NB-Whisper Medium](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [Baixar NB-Whisper Large](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Baixe o arquivo \`.bin\`, renomeie-o e coloque-o na pasta de modelos do Prosa (**Configurações → Modelos → Abrir Pasta**).\r
\r
</details>\r
\r
<details>\r
<summary>Sueco (KB-Whisper)</summary>\r
\r
Treinado pelo [Data Lab da Biblioteca Nacional da Suécia](https://huggingface.co/KBLab):\r
\r
- [Baixar KB-Whisper Medium](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [Baixar KB-Whisper Large](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Baixe o arquivo \`.bin\`, renomeie-o e coloque-o na pasta de modelos do Prosa (**Configurações → Modelos → Abrir Pasta**).\r
\r
</details>\r
\r
---\r
\r
## Catálogo Completo de Modelos GGML\r
\r
Explore mais modelos compatíveis em [huggingface.co/ggerganov/whisper.cpp](https://huggingface.co/ggerganov/whisper.cpp/tree/main) e adicione qualquer arquivo \`.bin\` ou \`.gguf\` diretamente na pasta local de modelos do Prosa.\r
`;export{e as default};
