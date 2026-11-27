const n=`---\r
version: 1.0.5\r
date: 2024-05-15\r
title: "新增拖拽文件到窗口的选项"\r
source: 4bbf7fb4e6fc\r
---\r
\r
## New\r
\r
- 新增拖拽文件到窗口的选项\r
- 新增通过右键点击 -> \`Open with\` 打开文件的选项\r
- 文件拖放动画\r
- 支持更多音频格式，例如 \`opus\`（感谢 @renatoianhez 的建议）\r
- 新增打开应用配置目录以获取日志的选项\r
- 高级选项中鼠标悬停可查看参数信息（感谢 @NHLOCAL）\r
- 新增瑞典语（感谢 @2bbe）\r
- 新增取消模型下载的选项\r
\r
## Improved\r
\r
- 用 onMouseDown 替换 onClick，改进了交互体验\r
- 改进了默认窗口大小\r
- 改进了设置窗口设计\r
- 更新到最新的 tauri 核心／插件\r
- 改进了离线安装\r
\r
## Fixed\r
\r
- 在 panic hook 中新增崩溃日志\r
- 修复了任务栏进度动画\r
`;export{n as default};
