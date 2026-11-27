const n=`---\r
version: 2.5.1\r
date: 2024-08-29\r
title: "整理しやすい録音ファイル名に改善"\r
source: 84c1178d871c\r
---\r
\r
## New\r
\r
- 📜 ドキュメントファイルはデフォルトで\`docs\`フォルダに保存するように\r
- 🌐 モデルのファイル名パターンにより、特殊なモデルで特殊な言語をサポート\r
- 🚀 古いCPU向けにVulkan SDKサポートを追加\r
\r
## Improved\r
\r
- 🎤 整理しやすい録音ファイル名に改善\r
- 🔄 精度向上のため、文字起こし前に音声を正規化\r
- 🛠️ デバッグと問題追跡をしやすくするようログを強化\r
\r
## Fixed\r
\r
- 🔧 Tauriを更新し、各種パッケージの問題を修正\r
- 🔧 Fix(windows): stdout/stderrをリダイレクトしてwhisper.cppのエラーをWindowsで正しく表示(実験的)\r
- 🔧 Fix(windows): Vulkanランタイムのdllを同梱\r
- 🔧 Fix(linux): Vulkanランタイムのdebパッケージを追加\r
`;export{n as default};
