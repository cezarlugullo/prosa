const r=`<!-- source: 126fa5381bfe -->\r
\r
# 安裝與設定指南\r
\r
## 系統需求\r
\r
- **Windows：** Windows 10 或 11，64 位元。從[發佈頁面](https://github.com/cezarlugullo/prosa/releases/latest)取得 \`Prosa-setup.exe\`。\r
- **macOS 和 Linux：** 即將推出。目前 Prosa 只支援 Windows。\r
- **硬件：** 開箱即可在 CPU 上執行，並會在 NVIDIA 和 AMD GPU 上自動加速。\r
\r
安裝程式目前還沒有 Microsoft 憑證，因此開啟時 Windows 會顯示**「Windows 已保護您的電腦」**。請按一下**其他資訊**，然後按一下**仍要執行**。\r
\r
## Prosa 快速入門\r
\r
1. **安裝並選擇本機模型：** 首次啟動時，Prosa 會引導你下載一個完全儲存在本機磁碟上的本機 Whisper 或 Parakeet 模型。\r
2. **連接日曆（可選）：** 開啟**設定 → 日曆**，連接 Google Calendar，即可啟用**即將開始**動態以及會前自動背景簡報。\r
3. **開始混合會議筆記：** 按一下 **+ 新增筆記**（或加入偵測到的通話）。在**我的筆記**中記下要點，同時 Prosa 會擷取麥克風和系統音訊，並產生附有可點擊 \`[mm:ss]\` 引用的結構化摘要。\r
4. **使用會議聊天和斜線（\`/\`）配方：** 在任何筆記或**聊天**分頁中輸入 \`/\`，即可立即產生跟進電郵、行政摘要、待辦事項或自訂提示詞。\r
\r
## 使用 Ollama 進行本機 AI 摘要與聊天\r
\r
1. 從 https://ollama.com 下載並安裝 Ollama。\r
2. 在終端機中拉取一個本機模型：\r
\r
\`\`\`console\r
ollama run llama3.1\r
\`\`\`\r
\r
3. 開啟 **Prosa → 設定 → 連接器 / AI**，選擇 **Ollama**，並確認本機端點。摘要、會議聊天和 \`/\` 配方將在你的電腦上 100% 離線執行。\r
\r
## Prosa Phone（加密 P2P 手機傳輸）\r
\r
在離開座位時錄製對話，並直接同步到你的電腦，全程毋須雲端儲存：\r
\r
1. 在電腦上開啟 **Prosa → 設定 → 手機**。\r
2. 用手機掃描配對 QR 碼，開啟 **Prosa Phone**（可安裝的 PWA）。\r
3. 在手機上錄製的內容會透過加密的點對點連結（\`iroh\`）直接傳輸到電腦的收件匣。\r
\r
## 全域語音輸入與浮動膠囊\r
\r
在**設定 → 快捷鍵 / 語音輸入**中設定全域快捷鍵。在系統的任何位置按下快捷鍵，即可透過 Prosa 簡潔的浮動膠囊，使用 **Parakeet TDT 0.6B v3** 等串流模型進行語音輸入。\r
\r
## 一鍵安裝模型的深層連結\r
\r
Prosa 註冊了 \`prosa://\` 協定，因此你可以直接在應用程式內開啟模型下載：\r
\r
\`\`\`text\r
prosa://download/?url=https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin\r
\`\`\`\r
\r
## Windows VC++ 執行階段\r
\r
Windows NSIS 安裝程式會自動檢查並更新 Microsoft Visual C++ Redistributable（\`14.40+\`）。如需手動安裝，請安裝 [vc_redist.x64.exe](https://aka.ms/vs/17/release/vc_redist.x64.exe)。\r
`;export{r as default};
