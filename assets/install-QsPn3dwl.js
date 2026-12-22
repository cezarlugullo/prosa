const r=`<!-- source: 344b8edd7166 -->\r
\r
# 설치 및 설정 가이드\r
\r
## 필요한 것\r
\r
- **Windows:** Windows 10 또는 11, 64비트. [릴리스 페이지](https://github.com/cezarlugullo/prosa/releases/latest)에서 \`Prosa-setup.exe\`를 받으세요.\r
- **macOS:** macOS 14.6 이상. 사용 중인 칩(Apple Silicon 또는 Intel)에 맞는 \`.dmg\`를 [릴리스 페이지](https://github.com/cezarlugullo/prosa/releases/latest)에서 받으세요. 처음 열 때 macOS가 차단하면 **시스템 설정 → 개인정보 보호 및 보안**에서 **그래도 열기**를 클릭하세요.\r
- **Linux:** 곧 지원 예정입니다.\r
- **컴퓨터:** 최근 PC라면 어느 것이든 됩니다. NVIDIA나 AMD 그래픽 카드가 있으면 전사가 훨씬 빨라집니다.\r
\r
설치 파일에는 아직 Microsoft 인증서가 없어서, 실행하면 Windows에 **“Windows의 PC 보호”** 창이 표시됩니다. **추가 정보**를 클릭한 다음 **실행**을 클릭하세요.\r
\r
## 첫 단계\r
\r
1. **설치하고 전사 모델 고르기:** 처음 실행하면 Prosa가 음성을 글로 바꾸는 모델을 내려받도록 안내합니다. 모델은 내 컴퓨터에 저장됩니다.\r
2. **캘린더 연결하기(선택 사항):** **설정 → 캘린더**를 열어 Google Calendar를 연결하면 **다음 일정**에서 다음 회의와 지난번에 남은 일을 볼 수 있습니다.\r
3. **회의 중에 노트 작성하기:** **+ 새 노트**(또는 Prosa가 찾아낸 회의)를 클릭합니다. Prosa가 마이크와 컴퓨터 소리를 녹음하는 동안 중요한 내용을 **내 노트**에 적어 두세요. 끝나면 요약이 만들어지고, 각 부분에 말한 시각(\`[mm:ss]\`)이 표시되어 직접 확인할 수 있습니다.\r
4. **회의에 대해 질문하기:** 노트 안이나 **채팅** 탭에서 질문하거나 \`/\`를 입력해 미리 만들어 둔 바로가기를 쓰세요. 후속 이메일, 상사용 요약, 할 일 목록, 또는 직접 만든 것도 쓸 수 있습니다.\r
\r
## 내 컴퓨터에서 돌아가는 AI 쓰기(Ollama)\r
\r
인터넷으로 아무것도 보내지 않고 요약과 채팅을 쓰려면:\r
\r
1. https://ollama.com 에서 Ollama를 내려받아 설치합니다.\r
2. 터미널에서 모델을 내려받습니다.\r
\r
\`\`\`console\r
ollama run llama3.1\r
\`\`\`\r
\r
3. **Prosa → 설정 → 커넥터 / AI**에서 **Ollama**를 선택하고 표시된 주소를 확인합니다. 그러면 요약, 채팅, \`/\` 바로가기가 모두 내 컴퓨터에서 실행됩니다.\r
\r
## 휴대폰으로 녹음하기\r
\r
책상을 떠나서도 대화를 녹음하고, 클라우드를 거치지 않고 컴퓨터로 바로 보내세요.\r
\r
1. 컴퓨터에서 **Prosa → 설정 → 휴대폰**을 엽니다.\r
2. 휴대폰으로 QR 코드를 스캔해 **Prosa Phone**을 엽니다. 앱처럼 설치할 수도 있습니다.\r
3. 휴대폰에서 녹음한 내용은 암호화된 연결을 통해 컴퓨터의 Prosa로 곧바로 전달됩니다.\r
\r
## 어떤 프로그램에서든 받아쓰기\r
\r
**설정 → 단축키 / 받아쓰기**에서 단축키를 정하세요. 어떤 프로그램에서든 그 키를 누르고 말하면, 말하는 동안 작은 떠 있는 버튼이 나타나고 커서가 있는 곳에 글이 입력됩니다.\r
\r
## 클릭 한 번으로 모델을 설치하는 링크\r
\r
Prosa는 \`prosa://\` 링크를 열 수 있어서, 모델 다운로드를 앱에서 바로 시작할 수 있습니다.\r
\r
\`\`\`text\r
prosa://download/?url=https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin\r
\`\`\`\r
\r
## Windows에서 Prosa가 열리지 않을 때\r
\r
설치 프로그램이 Prosa에 필요한 Microsoft Visual C++ Redistributable(\`14.40+\`)을 확인하고 업데이트합니다. 그래도 없다면 [vc_redist.x64.exe](https://aka.ms/vs/17/release/vc_redist.x64.exe)를 설치하세요.\r
`;export{r as default};
