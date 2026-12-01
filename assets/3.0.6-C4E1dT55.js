const n=`---\r
version: 3.0.6\r
date: 2026-02-07\r
title: "Sona 辅助进程"\r
source: 093b4ae2731e\r
---\r
\r
## New\r
\r
- 🔁 通过本地 HTTP 流程（兼容 OpenAI，支持流式传输）让转录更加可靠\r
- 📡 转录过程中实时显示进度和分段更新\r
\r
## Improved\r
\r
- 🚀 重大架构升级：Prosa 现在使用 **Sona 辅助进程**，而不是应用内置的 whisper 进程\r
- 🧩 改进了命令行支持（更好的 CLI 检测和 ffmpeg 处理）\r
- ⚙️ 现在可以在设置中查看本地 API 地址\r
\r
## Fixed\r
\r
- 🧠 提升了稳定性和隔离性（崩溃更少，调试更容易）\r
- 🛠️ 各平台的构建更加稳定（修复了 Windows 和 Linux 问题）\r
- 🕵️ 新增匿名统计和更好的错误追踪（有助于更快发现问题）\r
`;export{n as default};
