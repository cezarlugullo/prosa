const n=`---\r
version: 3.0.6\r
date: 2026-02-07\r
title: "Sona 사이드카"\r
source: 093b4ae2731e\r
---\r
\r
## New\r
\r
- 🔁 로컬 HTTP 흐름(OpenAI 호환, 스트리밍)으로 더 신뢰할 수 있는 트랜스크립션\r
- 📡 트랜스크립션 중 실시간 진행 상황 및 세그먼트 업데이트\r
\r
## Improved\r
\r
- 🚀 대규모 아키텍처 업그레이드: Vibe가 이제 앱 내부의 whisper 프로세스 대신 **Sona 사이드카**를 사용합니다\r
- 🧩 명령줄 지원 개선 (더 나은 CLI 감지 및 ffmpeg 처리)\r
- ⚙️ 이제 설정에서 로컬 API 주소를 확인할 수 있습니다\r
\r
## Fixed\r
\r
- 🧠 안정성과 격리 개선 (크래시 감소, 디버깅 용이)\r
- 🛠️ 여러 플랫폼에서 더 안정적인 빌드 (Windows + Linux 수정)\r
- 🕵️ 익명 분석과 더 나은 오류 추적 (문제를 더 빨리 발견하는 데 도움)\r
`;export{n as default};
