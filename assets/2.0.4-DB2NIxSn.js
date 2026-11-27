const r=`---\r
version: 2.0.4\r
date: 2024-06-19\r
title: "捕获 whisper.cpp 的 panic，避免崩溃"\r
source: 3601004c36e7\r
---\r
\r
## New\r
\r
- 🛠️ 捕获 whisper.cpp 的 panic，避免崩溃\r
- 🎨 美化了设置页底部的应用版本显示，附带 nvidia／旧款 CPU 标签（感谢 @josemoura212 的建议！）\r
- 🔗 新增深层链接。你可以在网站中添加 \`prosa://download?url=<any model url>\` 链接，方便 Prosa 用户下载模型！\r
\r
## Fixed\r
\r
- 🛠 修复了批量导出为 json 的问题（感谢 @DArlund 的反馈！）\r
`;export{r as default};
