const r=`<!-- source: 126fa5381bfe -->\r
\r
# 설치 및 설정 가이드\r
\r
## 시스템 요구 사항\r
\r
- **Windows:** Windows 10 또는 11, 64비트. [릴리스 페이지](https://github.com/cezarlugullo/prosa/releases/latest)에서 \`Prosa-setup.exe\`를 받으세요.\r
- **macOS 및 Linux:** 곧 지원 예정입니다. 현재 Prosa는 Windows에서만 실행됩니다.\r
- **하드웨어:** 별도 설정 없이 CPU에서 실행되며, NVIDIA 및 AMD GPU에서는 자동으로 가속됩니다.\r
\r
설치 파일에는 아직 Microsoft 인증서가 없어서, 실행하면 Windows에 **“Windows의 PC 보호”** 창이 표시됩니다. **추가 정보**를 클릭한 다음 **실행**을 클릭하세요.\r
\r
## Prosa 빠른 시작\r
\r
1. **설치 후 로컬 모델 선택:** 처음 실행하면 Prosa가 Whisper 또는 Parakeet 로컬 모델을 내려받도록 안내합니다. 모델은 전적으로 내 디스크에 저장됩니다.\r
2. **캘린더 연결(선택 사항):** **설정 → 캘린더**를 열어 Google Calendar를 연결하면 **다음 일정** 피드와 회의 전 자동 컨텍스트 브리프를 사용할 수 있습니다.\r
3. **하이브리드 회의 노트 시작:** **+ 새 노트**를 클릭합니다(또는 감지된 통화에 참여합니다). **내 노트**에 글머리 기호로 메모하는 동안 Prosa는 마이크와 시스템 오디오를 녹음하고, 클릭할 수 있는 \`[mm:ss]\` 인용이 달린 구조화된 요약을 생성합니다.\r
4. **회의 채팅과 슬래시(\`/\`) 레시피 사용:** 노트 안이나 **채팅** 탭에서 \`/\`를 입력하면 후속 이메일, 경영진 요약, 액션 아이템, 사용자 지정 프롬프트를 바로 실행할 수 있습니다.\r
\r
## Ollama로 로컬 AI 요약 및 채팅\r
\r
1. https://ollama.com 에서 Ollama를 내려받아 설치합니다.\r
2. 터미널에서 로컬 모델을 가져옵니다.\r
\r
\`\`\`console\r
ollama run llama3.1\r
\`\`\`\r
\r
3. **Prosa → 설정 → 커넥터 / AI**를 열고 **Ollama**를 선택한 다음 로컬 엔드포인트를 확인합니다. 요약, 회의 채팅, \`/\` 레시피가 내 컴퓨터에서 100% 오프라인으로 실행됩니다.\r
\r
## Prosa Phone(암호화된 P2P 모바일 전달)\r
\r
책상을 떠나서도 대화를 녹음하고, 클라우드 저장 없이 컴퓨터로 바로 동기화하세요.\r
\r
1. 데스크톱에서 **Prosa → 설정 → 휴대폰**을 엽니다.\r
2. 휴대폰으로 페어링 QR 코드를 스캔해 **Prosa Phone**(설치 가능한 PWA)을 엽니다.\r
3. 휴대폰에서 녹음한 내용은 암호화된 피어 투 피어 연결(\`iroh\`)을 통해 데스크톱 받은편지함으로 곧바로 전송됩니다.\r
\r
## 전역 음성 받아쓰기와 플로팅 필\r
\r
**설정 → 단축키 / 받아쓰기**에서 전역 단축키를 설정하세요. OS 어디에서든 단축키를 누르면 **Parakeet TDT 0.6B v3** 같은 스트리밍 모델을 사용해 Prosa의 미니멀한 플로팅 필로 받아쓰기를 할 수 있습니다.\r
\r
## 원클릭 모델 설치를 위한 딥 링크\r
\r
Prosa는 \`prosa://\` 프로토콜을 등록하므로 모델 다운로드를 앱에서 바로 열 수 있습니다.\r
\r
\`\`\`text\r
prosa://download/?url=https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin\r
\`\`\`\r
\r
## Windows VC++ 런타임\r
\r
Windows NSIS 설치 프로그램은 Microsoft Visual C++ Redistributable(\`14.40+\`)을 자동으로 확인하고 업데이트합니다. 수동으로 설치해야 하면 [vc_redist.x64.exe](https://aka.ms/vs/17/release/vc_redist.x64.exe)를 설치하세요.\r
`;export{r as default};
