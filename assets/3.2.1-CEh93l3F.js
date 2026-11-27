const n=`---\r
version: 3.2.1\r
date: 2026-09-04\r
title: "2013年より前のIntel Macでも文字起こしができるようになりました"\r
source: 64bdeb29fbb3\r
---\r
\r
## New\r
\r
- 🧮 **CPU命令セット** — 設定 → 詳細設定 → プロセッサー で、エンジンのCPUビルドとしてAutomatic、AVX2、Baseline (AVX) のいずれかを選べます。Automaticはプロセッサーが対応している命令セットに従い、文字起こしがillegal instructionで落ちるようならBaselineを選んでください\r
\r
## Fixed\r
\r
- 💥 **古いIntel Macでのillegal instruction** — Intel macOS版エンジンはビルドしたマシンのCPUに合わせてコンパイルされていたため、Haswell(2013年)より前のIntel Macではモデル読み込みの瞬間にクラッシュしていました。Intel macOSも今ではLinuxやWindowsと同じ2種類のCPUビルドを用意し、起動時に適切な方を自動で選びます。万一選択を誤った場合でも、Vibeは自らエンジンをbaselineビルドで再起動し、その設定を記憶します。報告とsysctlの出力をくれた@I-G-1-1に感謝します (#1499)\r
- 🔍 **バグレポート内のAVX2の項目** — Intel Macでは常に\`true\`と表示されていましたが、実際にチェックするようになりました\r
`;export{n as default};
