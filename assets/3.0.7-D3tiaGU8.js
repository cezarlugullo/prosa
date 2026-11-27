const r=`---\r
version: 3.0.7\r
date: 2026-02-08\r
title: "支持更大的音频文件"\r
source: d772725605a2\r
---\r
\r
## New\r
\r
- 📁 支持更大的音频文件（最高 15GB，此前为 1GB）\r
- 🔄 模型加载更加可靠，连接出现波动时会自动重试\r
- 🔒 可在设置中关闭匿名统计功能\r
\r
## Improved\r
\r
- 🐧 改进了 Linux 上 sona 可执行文件的检测（支持 Arch、CachyOS、AUR 安装方式）\r
\r
## Fixed\r
\r
- 🛡️ 未选择模型时会给出清晰的错误提示，而不再是难以理解的崩溃\r
- 🔍 改进了错误诊断信息，问题排查更快\r
`;export{r as default};
