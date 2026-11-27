const r=`<!-- source: 1eb180e737bf -->\r
\r
# Prosa 本地模型\r
\r
Prosa 在你自己的电脑上把语音变成文字，并分辨是谁在说话。请根据你最看重的是**会议中的准确度**、**快速听写**，还是**在配置一般的电脑上也运行流畅**，在下方选择模型。\r
\r
## 推荐模型\r
\r
### Large v3 Turbo（推荐用于会议）\r
\r
支持近 100 种语言，准确度很高，速度比完整的 Large v3 快得多。最适合会议、访谈和多人通话。\r
\r
- [直接下载（GGML）](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3（推荐用于实时听写）\r
\r
边说边出字，几乎没有延迟。最适合听写。\r
\r
- [模型仓库](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Medium 和 Small Whisper 模型\r
\r
更轻巧，适合没有独立显卡的笔记本电脑。\`small\`、\`medium\` 和 \`large\` 模型还能直接翻译成英语。\r
\r
- [下载 Medium（\`ggml-medium.bin\`）](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [下载 Tiny（\`ggml-tiny.bin\`）](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## 谁说了什么\r
\r
除了转写模型，Prosa 还会把会议中的不同声音分开，并学着认出你经常见面的人（**设置 → 个人资料 / 声纹**）。这一切都在你的电脑上完成，不会把任何声音数据发送到别处。给想了解技术细节的人：它用的是 **Silero VAD**、**Sortformer** 和 **WeSpeaker CAM++**。\r
\r
## 特定语言的 Whisper 模型\r
\r
<details>\r
<summary>希伯来语（Ivrit）</summary>\r
\r
针对希伯来语会议和听写优化：\r
\r
- [直接下载（Large v3 Turbo Ivrit）](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>挪威语（NB-Whisper）</summary>\r
\r
由[挪威国家图书馆 AI 实验室](https://huggingface.co/NbAiLab)微调：\r
\r
- [下载 NB-Whisper Medium](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [下载 NB-Whisper Large](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
下载 \`.bin\` 文件，重命名后放入 Prosa 的模型文件夹（**设置 → 模型 → 打开文件夹**）。\r
\r
</details>\r
\r
<details>\r
<summary>瑞典语（KB-Whisper）</summary>\r
\r
由[瑞典国家图书馆数据实验室](https://huggingface.co/KBLab)微调：\r
\r
- [下载 KB-Whisper Medium](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [下载 KB-Whisper Large](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
下载 \`.bin\` 文件，重命名后放入 Prosa 的模型文件夹（**设置 → 模型 → 打开文件夹**）。\r
\r
</details>\r
\r
---\r
\r
## 浏览更多 GGML 模型\r
\r
在 [huggingface.co/ggerganov/whisper.cpp](https://huggingface.co/ggerganov/whisper.cpp/tree/main) 浏览完整的 Whisper GGML 目录，并将任何兼容的 \`.bin\` 或 \`.gguf\` 模型放入 Prosa 的本地模型目录。\r
`;export{r as default};
