const r=`<!-- source: 344b8edd7166 -->\r
\r
# 安装与设置指南\r
\r
## 系统要求\r
\r
- **Windows：** Windows 10 或 11，64 位。从[发布页面](https://github.com/cezarlugullo/prosa/releases/latest)获取 \`Prosa-setup.exe\`。\r
- **macOS：** macOS 14.6 或更高版本。下载适合你芯片（Apple Silicon 或 Intel）的 \`.dmg\`：[发布页面](https://github.com/cezarlugullo/prosa/releases/latest)。如果首次打开时被 macOS 阻止，请打开**系统设置 → 隐私与安全性**，然后点击**仍要打开**。\r
- **Linux：** 即将推出。\r
- **电脑：** 近几年的电脑都可以。如果有 NVIDIA 或 AMD 显卡，转写会快得多。\r
\r
安装程序目前还没有 Microsoft 证书，因此打开时 Windows 会显示**“Windows 已保护你的电脑”**。请点击**更多信息**，然后点击**仍要运行**。\r
\r
## 快速入门\r
\r
1. **安装并选择转写模型：** 首次打开 Prosa 时，它会帮你下载一个把语音变成文字的模型。这个模型会保存在你的电脑上。\r
2. **连接日历（可选）：** 打开**设置 → 日历**并连接 Google Calendar，就能在**即将开始**里看到接下来的会议，以及上次还没办完的事。\r
3. **在会议中记笔记：** 点击 **+ 新建笔记**（或 Prosa 发现的那场会议）。Prosa 录下你的麦克风和电脑发出的声音，你在**我的笔记**里写下重要的内容。会后你会得到一份摘要，每一段都标明说话的分钟（\`[mm:ss]\`），方便你核对。\r
4. **询问会议内容：** 在任意笔记或**聊天**标签页中提问，或输入 \`/\` 使用现成的快捷指令：跟进邮件、给上级的摘要、待办清单，也可以用你自己的。\r
\r
## 使用运行在你电脑上的 AI（Ollama）\r
\r
生成摘要和聊天时，不把任何内容发送到网上：\r
\r
1. 从 https://ollama.com 下载并安装 Ollama。\r
2. 在终端中下载一个模型：\r
\r
\`\`\`console\r
ollama run llama3.1\r
\`\`\`\r
\r
3. 打开 **Prosa → 设置 → 连接器 / AI**，选择 **Ollama**，并确认显示的地址。之后摘要、聊天和 \`/\` 快捷指令都完全在你的电脑上运行。\r
\r
## 用手机录音\r
\r
离开办公桌也能录下对话，并直接传到你的电脑，不经过云端：\r
\r
1. 在电脑上打开 **Prosa → 设置 → 手机**。\r
2. 用手机扫描二维码，打开 **Prosa Phone**，你可以像应用一样把它安装到手机上。\r
3. 在手机上录的内容会通过加密连接，直接传到你电脑上的 Prosa。\r
\r
## 在任何程序里听写\r
\r
在**设置 → 快捷键 / 听写**中设置一个快捷键。在任何程序里按下它并开口说话：说话时会出现一个小浮动按钮，文字则会输入到光标所在的位置。\r
\r
## 一键安装模型的链接\r
\r
Prosa 能打开 \`prosa://\` 链接，因此可以直接在应用里开始下载模型：\r
\r
\`\`\`text\r
prosa://download/?url=https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin\r
\`\`\`\r
\r
## 如果 Prosa 在 Windows 上打不开\r
\r
安装程序会检查并更新 Prosa 所需的 Microsoft Visual C++ Redistributable（\`14.40+\`）。如果仍然缺少，请安装 [vc_redist.x64.exe](https://aka.ms/vs/17/release/vc_redist.x64.exe)。\r
`;export{r as default};
