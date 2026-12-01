const n=`---\r
version: 2.5.1\r
date: 2024-08-29\r
title: "정리된 구성을 위한 녹음 파일명 개선"\r
source: 84c1178d871c\r
---\r
\r
## New\r
\r
- 📜 문서 파일을 기본적으로 \`docs\` 폴더에 저장\r
- 🌐 모델 파일명 패턴을 통해 특수 모델의 특수 언어 지원 추가\r
- 🚀 구형 CPU를 위한 Vulkan SDK 지원 추가\r
\r
## Improved\r
\r
- 🎤 정리된 구성을 위한 녹음 파일명 개선\r
- 🔄 정확도 향상을 위해 트랜스크립션 전 오디오 정규화\r
- 🛠️ 디버깅과 문제 추적을 위한 로깅 강화\r
\r
## Fixed\r
\r
- 🔧 Tauri 업데이트 및 여러 패키지 문제 수정\r
- 🔧 수정(windows): stdout/stderr를 리디렉션하여 whisper.cpp 오류를 Windows에서 올바르게 표시 / 실험적\r
- 🔧 수정(windows): Vulkan 런타임 DLL 내장\r
- 🔧 수정(linux): Vulkan 런타임 deb 패키지 추가\r
`;export{n as default};
