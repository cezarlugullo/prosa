const r=`---\r
version: 2.0.4\r
date: 2024-06-19\r
title: "whisper.cppのpanicをクラッシュさせずに捕捉"\r
source: 3601004c36e7\r
---\r
\r
## New\r
\r
- 🛠️ whisper.cppのpanicをクラッシュさせずに捕捉\r
- 🎨 設定画面の下部に表示されるアプリバージョンを見やすくし、nvidia / 旧CPU向けのラベルを追加 (Thanks for @josemoura212 for suggestion!)\r
- 🔗 ディープリンクを追加。\`prosa://download?url=<any model url>\`というリンクをウェブサイトに置けば、vibeユーザーがモデルをダウンロードできます!\r
\r
## Fixed\r
\r
- 🛠 jsonとしてのバッチエクスポートを修正 (Thanks for @DArlund for reporting!)\r
`;export{r as default};
