const r=`---\r
version: 3.0.6\r
date: 2026-02-07\r
title: "Sona sidecar"\r
source: 093b4ae2731e\r
---\r
\r
## New\r
\r
- 🔁 改用本機 HTTP 流程,轉錄更可靠(OpenAI 相容,支援串流)\r
- 📡 轉錄期間可即時看到進度和片段更新\r
\r
## Improved\r
\r
- 🚀 重大架構升級:Prosa 現在使用 **Sona sidecar**,取代應用程式內建的 whisper 程序\r
- 🧩 改善了命令列支援(更好的 CLI 偵測及 ffmpeg 處理)\r
- ⚙️ 現在可以在設定中看到本機 API 位址\r
\r
## Fixed\r
\r
- 🧠 提升穩定性及隔離性(減少當機,除錯更容易)\r
- 🛠️ 跨平台組建更穩定(修正了 Windows 和 Linux 上的問題)\r
- 🕵️ 匿名分析及更佳的錯誤追蹤(有助更快找出問題)\r
`;export{r as default};
