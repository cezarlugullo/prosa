const r=`---\r
version: 3.0.19\r
date: 2026-03-13\r
title: "跨会话记住所选的音频设备"\r
source: 89ac8709771b\r
---\r
\r
## New\r
\r
- 🔌 退出应用时正确停止后台音频进程\r
- ⚙️ 若干内部改进和代码清理\r
\r
## Improved\r
\r
- 🎙️ 跨会话记住所选的音频设备\r
- 🧠 改进了 CPU 兼容性检测（不支持 AVX2 时会给出清晰的提示）\r
\r
## Fixed\r
\r
- 📂 修复了文件夹中含有无扩展名文件时批量转录出错的问题\r
`;export{r as default};
