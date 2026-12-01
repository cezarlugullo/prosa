const n=`---\r
version: 2.5.1\r
date: 2024-08-29\r
title: "改进了录音文件名，便于整理"\r
source: 84c1178d871c\r
---\r
\r
## New\r
\r
- 📜 默认将文档文件存放在 \`docs\` 文件夹中\r
- 🌐 通过模型文件名模式，为特殊模型新增特殊语言支持\r
- 🚀 为旧款 CPU 新增 Vulkan SDK 支持\r
\r
## Improved\r
\r
- 🎤 改进了录音文件名，便于整理\r
- 🔄 转录前对音频进行归一化处理，提升准确率\r
- 🛠️ 增强了日志记录，便于调试和问题追踪\r
\r
## Fixed\r
\r
- 🔧 更新了 Tauri 并修复了多个打包问题\r
- 🔧 修复（windows）：通过重定向 stdout/stderr 正确显示 whisper.cpp 的错误（实验性）\r
- 🔧 修复（windows）：内置 Vulkan 运行时 DLL\r
- 🔧 修复（linux）：新增 Vulkan 运行时 deb 安装包\r
`;export{n as default};
