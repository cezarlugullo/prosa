const n=`---\r
version: 1.0.7\r
date: 2024-05-20\r
title: "실시간 미리보기에서 not a number JS 오류 수정"\r
source: f9980f8a36d6\r
---\r
\r
## New\r
\r
- 오디오플레이어에서 파일명에 마우스를 올리면 링크처럼 보이도록 디자인 개선\r
- 다음 명령을 \`cmd.exe\`에서 실행하여 \`Windows\`에서 로그 표시:\r
- cpu가 \`f16c\` 명령어를 지원하는지 확인하는 로그 추가\r
- \`showfile\` 크레이트를 사용하여 파일 관리자에서 파일을 선택된 상태로 열기\r
- \`Nvidia\` 바이너리 추가 (1시간 분량을 5분 이내에 트랜스크립션)\r
\r
## Fixed\r
\r
- 실시간 미리보기에서 not a number JS 오류 수정 (제보해 주셔서 감사합니다 @Ifan24)\r
- 설정을 열 때 기본 트랜스크립션 언어가 바뀌지 않고 유지되도록 수정\r
- 구형 CPU 크래시에 대비해 \`avx\`를 사용하지 않는 바이너리 추가\r
`;export{n as default};
