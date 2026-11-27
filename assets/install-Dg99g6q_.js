const r=`<!-- source: 126fa5381bfe -->\r
\r
# 安装与设置指南\r
\r
## 系统要求\r
\r
- **Windows：** Windows 10 或 11，64 位。从[发布页面](https://github.com/cezarlugullo/prosa/releases/latest)获取 \`Prosa-setup.exe\`。\r
- **macOS 和 Linux：** 即将推出。目前 Prosa 仅支持 Windows。\r
- **硬件：** 开箱即可在 CPU 上运行，并会在 NVIDIA 和 AMD GPU 上自动加速。\r
\r
安装程序目前还没有 Microsoft 证书，因此打开时 Windows 会显示**“Windows 已保护你的电脑”**。请点击**更多信息**，然后点击**仍要运行**。\r
\r
## Prosa 快速入门\r
\r
1. **安装并选择本地模型：** 首次启动时，Prosa 会引导你下载一个完全存储在本机磁盘上的本地 Whisper 或 Parakeet 模型。\r
2. **连接日历（可选）：** 打开**设置 → 日历**，连接 Google Calendar，即可启用**即将开始**动态以及会前自动背景简报。\r
3. **开始混合会议笔记：** 点击 **+ 新建笔记**（或加入检测到的通话）。在**我的笔记**中记录要点，同时 Prosa 会捕获麦克风和系统音频，并生成带有可点击 \`[mm:ss]\` 引用的结构化摘要。\r
4. **使用会议聊天和斜杠（\`/\`）配方：** 在任意笔记或**聊天**标签页中输入 \`/\`，即可立即生成跟进邮件、执行摘要、待办事项或自定义提示词。\r
\r
## 使用 Ollama 进行本地 AI 摘要与聊天\r
\r
1. 从 https://ollama.com 下载并安装 Ollama。\r
2. 在终端中拉取一个本地模型：\r
\r
\`\`\`console\r
ollama run llama3.1\r
\`\`\`\r
\r
3. 打开 **Prosa → 设置 → 连接器 / AI**，选择 **Ollama**，并确认本地端点。摘要、会议聊天和 \`/\` 配方将在你的电脑上 100% 离线运行。\r
\r
## Prosa Phone（加密 P2P 手机传输）\r
\r
在离开办公桌时录制对话，并直接同步到你的电脑，全程无需云存储：\r
\r
1. 在电脑上打开 **Prosa → 设置 → 手机**。\r
2. 用手机扫描配对二维码，打开 **Prosa Phone**（可安装的 PWA）。\r
3. 在手机上录制的内容会通过加密的点对点链接（\`iroh\`）直接传输到电脑的收件箱。\r
\r
## 全局语音听写与悬浮胶囊\r
\r
在**设置 → 快捷键 / 听写**中配置全局快捷键。在系统的任何位置按下快捷键，即可通过 Prosa 简洁的悬浮胶囊，使用 **Parakeet TDT 0.6B v3** 等流式模型进行听写。\r
\r
## 一键安装模型的深度链接\r
\r
Prosa 注册了 \`prosa://\` 协议，因此你可以直接在应用内打开模型下载：\r
\r
\`\`\`text\r
prosa://download/?url=https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin\r
\`\`\`\r
\r
## Windows VC++ 运行库\r
\r
Windows NSIS 安装程序会自动检查并更新 Microsoft Visual C++ Redistributable（\`14.40+\`）。如需手动安装，请安装 [vc_redist.x64.exe](https://aka.ms/vs/17/release/vc_redist.x64.exe)。\r
`;export{r as default};
