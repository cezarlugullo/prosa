const r=`<!-- source: 1eb180e737bf -->\r
\r
# Prosa 本機模型\r
\r
Prosa 在你自己的電腦上把語音變成文字，並分辨是誰在說話。請根據你最重視的是**會議中的準確度**、**快速語音輸入**，還是**在配置一般的電腦上也運行流暢**，在下方選擇模型。\r
\r
## 推薦模型\r
\r
### Large v3 Turbo（會議推薦）\r
\r
支援近 100 種語言，準確度很高，速度比完整的 Large v3 快得多。最適合會議、訪問和多人通話。\r
\r
- [直接下載（GGML）](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3（即時語音輸入推薦）\r
\r
邊說邊出字，幾乎沒有延遲。最適合語音輸入。\r
\r
- [模型儲存庫](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Medium 和 Small Whisper 模型\r
\r
更輕巧，適合沒有獨立顯示卡的手提電腦。\`small\`、\`medium\` 和 \`large\` 模型還能直接翻譯成英語。\r
\r
- [下載 Medium（\`ggml-medium.bin\`）](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [下載 Tiny（\`ggml-tiny.bin\`）](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## 誰說了甚麼\r
\r
除了轉錄模型，Prosa 還會把會議中的不同聲音分開，並學着認出你經常見面的人（**設定 → 個人檔案 / 聲紋**）。這一切都在你的電腦上完成，不會把任何聲音資料傳送到別處。給想了解技術細節的人：它用的是 **Silero VAD**、**Sortformer** 和 **WeSpeaker CAM++**。\r
\r
## 特定語言的 Whisper 模型\r
\r
<details>\r
<summary>希伯來語（Ivrit）</summary>\r
\r
針對希伯來語會議和語音輸入最佳化：\r
\r
- [直接下載（Large v3 Turbo Ivrit）](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>挪威語（NB-Whisper）</summary>\r
\r
由[挪威國家圖書館 AI 實驗室](https://huggingface.co/NbAiLab)微調：\r
\r
- [下載 NB-Whisper Medium](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [下載 NB-Whisper Large](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
下載 \`.bin\` 檔案，重新命名後放入 Prosa 的模型資料夾（**設定 → 模型 → 開啟資料夾**）。\r
\r
</details>\r
\r
<details>\r
<summary>瑞典語（KB-Whisper）</summary>\r
\r
由[瑞典國家圖書館數據實驗室](https://huggingface.co/KBLab)微調：\r
\r
- [下載 KB-Whisper Medium](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [下載 KB-Whisper Large](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
下載 \`.bin\` 檔案，重新命名後放入 Prosa 的模型資料夾（**設定 → 模型 → 開啟資料夾**）。\r
\r
</details>\r
\r
---\r
\r
## 瀏覽更多 GGML 模型\r
\r
在 [huggingface.co/ggerganov/whisper.cpp](https://huggingface.co/ggerganov/whisper.cpp/tree/main) 瀏覽完整的 Whisper GGML 目錄，並將任何相容的 \`.bin\` 或 \`.gguf\` 模型放入 Prosa 的本機模型目錄。\r
`;export{r as default};
