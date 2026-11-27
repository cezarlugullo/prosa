const n=`---\r
version: 1.0.5\r
date: 2024-05-15\r
title: "창에 파일을 드롭하는 옵션 추가"\r
source: 4bbf7fb4e6fc\r
---\r
\r
## New\r
\r
- 창에 파일을 드롭하는 옵션 추가\r
- 마우스 오른쪽 클릭 -> \`Open with\`으로 파일을 여는 옵션 추가\r
- 파일 드롭 애니메이션\r
- \`opus\` 등 더 많은 오디오 형식 지원 (제안해 주셔서 감사합니다 @renatoianhez)\r
- 로그를 얻기 위해 앱 설정 디렉터리를 여는 옵션 추가\r
- 고급 옵션에서 마우스를 올리면 파라미터 정보 표시 (감사합니다 @NHLOCAL)\r
- 스웨덴어 추가 (감사합니다 @2bbe)\r
- 모델 다운로드를 취소하는 옵션\r
\r
## Improved\r
\r
- onClick을 onMouseDown으로 대체하여 ux 개선\r
- 기본 창 크기 개선\r
- 설정 창 디자인 개선\r
- 최신 tauri core / plugins로 업데이트\r
- 오프라인 설치 개선\r
\r
## Fixed\r
\r
- panic hook에 크래시 로그 추가\r
- 작업 표시줄 진행률 애니메이션 수정\r
`;export{n as default};
