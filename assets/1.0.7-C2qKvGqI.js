const n=`---\r
version: 1.0.7\r
date: 2024-05-20\r
title: "リアルタイムプレビューでのnot a number JSエラーを修正"\r
source: f9980f8a36d6\r
---\r
\r
## New\r
\r
- ホバー時にオーディオプレイヤーのファイル名をリンクとして表示し、デザインを改善\r
- 以下を\`cmd.exe\`で実行することで\`Windows\`でログを表示できるように\r
- CPUが\`f16c\`命令に対応しているか確認するログを追加\r
- クレート\`showfile\`を使ってファイルマネージャーで選択状態としてファイルを開くように\r
- \`Nvidia\`バイナリを追加(1時間分を5分未満で文字起こし)\r
\r
## Fixed\r
\r
- リアルタイムプレビューでのnot a number JSエラーを修正 (Thanks for @Ifan24 for reporting)\r
- 設定を開いたときに、文字起こし言語のデフォルトが変更されずそのまま保たれるように修正\r
- 古いCPUでのクラッシュに備えて非\`avx\`バイナリを追加\r
`;export{n as default};
