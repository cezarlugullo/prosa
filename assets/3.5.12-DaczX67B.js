const r=`---\r
version: 3.5.12\r
date: 2026-11-27\r
title: "修复更新后出现的黑色窗口"\r
source: d5c58657a0b4\r
---\r
\r
## Fixed\r
\r
- 安装程序会等 Prosa 关闭后再替换它，因此更新后可能残留的错误提示和黑色窗口不会再出现。\r
`;export{r as default};
