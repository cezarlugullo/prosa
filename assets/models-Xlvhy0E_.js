const r=`<!-- source: 2ba82c89c1c5 -->\r
\r
# Prosa 本地模型\r
\r
Prosa 直接在你的电脑上运行语音转文字和说话人分离。请根据你更看重**会议准确度**、**低延迟语音听写**还是**轻量的 CPU 占用**，在下方选择模型。\r
\r
## 推荐模型\r
\r
### Large v3 Turbo（推荐用于会议）\r
\r
支持近 100 种语言，准确度高，推理速度明显快于完整的 Large v3，非常适合混合会议笔记、访谈和多人通话。\r
\r
- [直接下载（GGML）](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3（推荐用于实时听写）\r
\r
快速的流式架构，专为实时语音听写和 Prosa 悬浮胶囊打造。\r
\r
- [模型仓库](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Medium 和 Small Whisper 模型\r
\r
内存占用均衡，适合没有独立 GPU 的笔记本电脑；同时支持直接翻译为英语（\`small\`、\`medium\`、\`large\`）。\r
\r
- [下载 Medium（\`ggml-medium.bin\`）](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [下载 Tiny（\`ggml-tiny.bin\`）](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## 说话人分离与声纹\r
\r
Prosa 将转录模型与本地的 **Silero VAD**、**Sortformer** 和 **WeSpeaker CAM++** 嵌入搭配使用，让你的会议自动区分不同说话人，并在**设置 → 个人资料 / 声纹**中识别经常出现的参会者，而无需将声纹生物特征发送到外部服务器。\r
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
