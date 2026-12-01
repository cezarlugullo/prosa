const n=`---\r
version: 3.0.12\r
date: 2026-02-12\r
title: "未选择模型时禁用转录按钮"\r
source: 2bd4b7adaf35\r
---\r
\r
## New\r
\r
- 🛡️ 未选择模型时会禁用转录按钮，并给出相应提示\r
- ⬇️ “下载模型”链接移到了设置顶部，方便访问\r
\r
## Improved\r
\r
- 📋 Sona 启动时现在会报告版本号和提交哈希\r
\r
## Fixed\r
\r
- 🔧 修复了 Windows 上用户名含非 ASCII 字符时模型加载崩溃的问题\r
- 🖥️ 缺少 Vulkan GPU 驱动时会自动优雅回退到 CPU\r
- 🔍 改进了 sona 在模型加载期间崩溃时的错误提示\r
`;export{n as default};
