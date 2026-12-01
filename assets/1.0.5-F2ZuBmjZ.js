const n=`---\r
version: 1.0.5\r
date: 2024-05-15\r
title: "ファイルをウィンドウにドロップするオプションを追加"\r
source: 4bbf7fb4e6fc\r
---\r
\r
## New\r
\r
- ファイルをウィンドウにドロップするオプションを追加\r
- 右クリック → \`Open with\` からファイルを開くオプションを追加\r
- ファイルドロップ時のアニメーション\r
- \`opus\`など、より多くの音声形式に対応 (Thanks for @renatoianhez for the suggestion)\r
- ログ取得のためアプリ設定ディレクトリを開くオプションを追加\r
- 詳細設定でホバー時にパラメータ情報を表示 (Thanks for @NHLOCAL)\r
- スウェーデン語を追加 (Thanks for @2bbe)\r
- モデルのダウンロードをキャンセルするオプション\r
\r
## Improved\r
\r
- onClickをonMouseDownに置き換えてUXを改善\r
- デフォルトのウィンドウサイズを改善\r
- 設定ウィンドウのデザインを改善\r
- 最新のtauriコア/プラグインに更新\r
- オフラインインストールを改善\r
\r
## Fixed\r
\r
- panicフックにクラッシュログを追加\r
- タスクバーの進捗アニメーションを修正\r
`;export{n as default};
