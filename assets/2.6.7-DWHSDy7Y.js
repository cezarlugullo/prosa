const r=`---\r
version: 2.6.7\r
date: 2024-11-14\r
title: "将批量摘要保存到 \`.summary.txt\` 文件"\r
source: 63dfc716ea00\r
---\r
\r
## New\r
\r
- 📝 将批量摘要保存到 \`.summary.txt\` 文件\r
- ✅ 新增退出应用前的确认提示\r
- 🎬 新增 FFmpeg 选项：缓存归一化处理，以及供高级用户使用的自定义 FFmpeg 命令\r
- 🗑️ 启动时自动清理旧文件（保留一天内的文件）\r
- 📝 默认启用日志文件，便于排查问题\r
\r
## Improved\r
\r
- 📑 新增转录摘要标签页，便于整理\r
- 🔄 改进了目标路径的处理方式，从 1 开始计数（更加一致）\r
`;export{r as default};
