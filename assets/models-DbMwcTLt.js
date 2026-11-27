const r=`<!-- source: 1eb180e737bf -->\r
\r
# Prosa 전사 모델\r
\r
Prosa는 음성을 글로 옮기고 누가 말하는지 구분하는 일을 내 컴퓨터에서 합니다. 무엇이 가장 중요한지에 따라 아래에서 모델을 고르세요. **회의에서의 정확도**, **빠른 받아쓰기**, **사양이 낮은 컴퓨터에서도 잘 돌아가는 것** 중에서요.\r
\r
## 추천 모델\r
\r
### Large v3 Turbo (회의용 추천)\r
\r
거의 100개 언어에서 매우 정확하고, 전체 Large v3보다 훨씬 빠릅니다. 회의, 인터뷰, 여러 사람이 함께하는 통화에 가장 좋습니다.\r
\r
- [직접 다운로드 (GGML)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3 (실시간 받아쓰기용 추천)\r
\r
말하는 대로 바로 글이 써지며, 지연이 거의 없습니다. 받아쓰기에 가장 좋습니다.\r
\r
- [모델 저장소](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Medium 및 Small Whisper 모델\r
\r
더 가벼워서 그래픽 카드가 없는 노트북에 알맞습니다. \`small\`, \`medium\`, \`large\` 모델은 영어로 바로 번역도 할 수 있습니다.\r
\r
- [Medium 다운로드 (\`ggml-medium.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [Tiny 다운로드 (\`ggml-tiny.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## 누가 말했는지\r
\r
전사 모델과 함께 Prosa는 회의 속 목소리를 구분하고, 자주 만나는 사람을 알아보는 법을 익힙니다(**설정 → 프로필 / 음성 지문**). 모두 내 컴퓨터에서 이루어지며, 음성 데이터는 어디로도 전송되지 않습니다. 기술에 관심 있는 분을 위해: **Silero VAD**, **Sortformer**, **WeSpeaker CAM++**를 사용합니다.\r
\r
## 언어 특화 Whisper 모델\r
\r
<details>\r
<summary>히브리어 (Ivrit)</summary>\r
\r
히브리어 회의와 받아쓰기에 최적화되어 있습니다.\r
\r
- [직접 다운로드 (Large v3 Turbo Ivrit)](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>노르웨이어 (NB-Whisper)</summary>\r
\r
[노르웨이 국립도서관의 AI Lab](https://huggingface.co/NbAiLab)에서 파인튜닝했습니다.\r
\r
- [NB-Whisper Medium 다운로드](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [NB-Whisper Large 다운로드](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
\`.bin\` 파일을 내려받아 이름을 바꾼 뒤 Prosa 모델 폴더(**설정 → 모델 → 폴더 열기**)에 넣으세요.\r
\r
</details>\r
\r
<details>\r
<summary>스웨덴어 (KB-Whisper)</summary>\r
\r
[스웨덴 국립도서관의 Data Lab](https://huggingface.co/KBLab)에서 파인튜닝했습니다.\r
\r
- [KB-Whisper Medium 다운로드](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [KB-Whisper Large 다운로드](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
\`.bin\` 파일을 내려받아 이름을 바꾼 뒤 Prosa 모델 폴더(**설정 → 모델 → 폴더 열기**)에 넣으세요.\r
\r
</details>\r
\r
---\r
\r
## 추가 GGML 모델 둘러보기\r
\r
전체 Whisper GGML 카탈로그는 [huggingface.co/ggerganov/whisper.cpp](https://huggingface.co/ggerganov/whisper.cpp/tree/main)에서 확인할 수 있습니다. 호환되는 \`.bin\` 또는 \`.gguf\` 모델을 Prosa의 로컬 모델 디렉터리에 넣으세요.\r
`;export{r as default};
