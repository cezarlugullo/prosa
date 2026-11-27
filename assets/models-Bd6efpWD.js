const e=`<!-- source: 6f97208ad13c -->\r
\r
# Modelos Locais do Prosa\r
\r
O Prosa executa transcrição de voz e diarização de falantes diretamente no seu computador. Escolha abaixo o modelo ideal para **reuniões completas**, **ditado em tempo real** ou **uso leve em CPU**.\r
\r
## Modelos Recomendados\r
\r
### Large v3 Turbo (Recomendado para Reuniões)\r
\r
Altíssima precisão em quase 100 idiomas (incluindo Português) com velocidade muito superior ao Large tradicional — ideal para notas híbridas de reunião, entrevistas e chamadas com múltiplos participantes.\r
\r
- [Download Direto (GGML)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3 (Recomendado para Ditado ao Vivo)\r
\r
Arquitetura em streaming de baixíssima latência, ideal para o ditado global por voz e para a pílula flutuante do Prosa.\r
\r
- [Repositório de Modelos](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Modelos Whisper Medium e Tiny\r
\r
Equilíbrio leve de memória para notebooks sem placa de vídeo dedicada; os modelos \`small\`, \`medium\` e \`large\` também suportam tradução direta para inglês.\r
\r
- [Baixar Medium (\`ggml-medium.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [Baixar Tiny (\`ggml-tiny.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## Diarização e Reconhecimento de Falantes (Voiceprint)\r
\r
O Prosa combina seus modelos de transcrição com **Silero VAD**, **Sortformer** e **WeSpeaker CAM++** localmente, separando cada interlocutor automaticamente e reconhecendo vozes recorrentes em **Configurações → Perfil / Voz** sem enviar biometria de voz para servidores externos.\r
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
