const r=`<!-- source: 2ba82c89c1c5 -->\r
\r
# Prosa 本機模型\r
\r
Prosa 直接在你的電腦上執行語音轉文字和講者分離。請根據你更重視**會議準確度**、**低延遲語音輸入**還是**輕量的 CPU 使用量**，在下方選擇模型。\r
\r
## 推薦模型\r
\r
### Large v3 Turbo（會議推薦）\r
\r
支援近 100 種語言，準確度高，推論速度明顯快於完整的 Large v3，非常適合混合會議筆記、訪問和多人通話。\r
\r
- [直接下載（GGML）](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3（即時語音輸入推薦）\r
\r
快速的串流架構，專為即時語音輸入和 Prosa 浮動膠囊而設。\r
\r
- [模型儲存庫](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Medium 和 Small Whisper 模型\r
\r
記憶體用量均衡，適合沒有獨立 GPU 的手提電腦；同時支援直接翻譯成英語（\`small\`、\`medium\`、\`large\`）。\r
\r
- [下載 Medium（\`ggml-medium.bin\`）](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [下載 Tiny（\`ggml-tiny.bin\`）](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## 講者分離與聲紋\r
\r
Prosa 將轉錄模型與本機的 **Silero VAD**、**Sortformer** 和 **WeSpeaker CAM++** 嵌入搭配使用，讓你的會議自動區分不同講者，並在**設定 → 個人檔案 / 聲紋**中辨識經常出現的參與者，而無需將聲紋生物特徵傳送到外部伺服器。\r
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
