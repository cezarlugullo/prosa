const r=`<!-- source: 2ba82c89c1c5 -->\r
\r
# Prosa 로컬 모델\r
\r
Prosa는 음성 인식과 화자 분리를 내 컴퓨터에서 직접 실행합니다. **회의 정확도**, **저지연 음성 받아쓰기**, **가벼운 CPU 사용** 중 무엇을 우선하는지에 따라 아래에서 모델을 고르세요.\r
\r
## 추천 모델\r
\r
### Large v3 Turbo (회의용 추천)\r
\r
거의 100개 언어에서 높은 정확도를 내면서도 전체 Large v3보다 추론이 훨씬 빠릅니다. 하이브리드 회의 노트, 인터뷰, 여러 화자가 참여하는 통화에 알맞습니다.\r
\r
- [직접 다운로드 (GGML)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3 (실시간 받아쓰기용 추천)\r
\r
실시간 음성 받아쓰기와 Prosa의 플로팅 필에 맞춘 빠른 스트리밍 아키텍처입니다.\r
\r
- [모델 저장소](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Medium 및 Small Whisper 모델\r
\r
전용 GPU가 없는 노트북에도 알맞은 균형 잡힌 메모리 사용량입니다. 영어로의 직접 번역도 지원합니다(\`small\`, \`medium\`, \`large\`).\r
\r
- [Medium 다운로드 (\`ggml-medium.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [Tiny 다운로드 (\`ggml-tiny.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## 화자 분리와 음성 지문\r
\r
Prosa는 전사 모델을 로컬 **Silero VAD**, **Sortformer**, **WeSpeaker CAM++** 임베딩과 함께 사용합니다. 그래서 회의의 화자가 자동으로 분리되고, **설정 → 프로필 / 음성 지문**에서 반복해서 참여하는 사람을 알아볼 수 있습니다. 음성 생체 정보는 외부 서버로 전송되지 않습니다.\r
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
