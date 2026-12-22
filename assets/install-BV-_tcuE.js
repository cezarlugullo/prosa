const r=`<!-- source: 344b8edd7166 -->\r
\r
# 安裝與設定指南\r
\r
## 系統需求\r
\r
- **Windows：** Windows 10 或 11，64 位元。從[發佈頁面](https://github.com/cezarlugullo/prosa/releases/latest)取得 \`Prosa-setup.exe\`。\r
- **macOS：** macOS 14.6 或更新版本。下載適合你晶片（Apple Silicon 或 Intel）的 \`.dmg\`：[發佈頁面](https://github.com/cezarlugullo/prosa/releases/latest)。如果首次開啟時被 macOS 阻擋，請開啟**系統設定 → 私隱與保安**，然後按一下**強制打開**。\r
- **Linux：** 即將推出。\r
- **電腦：** 近幾年的電腦都可以。如果有 NVIDIA 或 AMD 顯示卡，轉錄會快得多。\r
\r
安裝程式目前還沒有 Microsoft 憑證，因此開啟時 Windows 會顯示**「Windows 已保護您的電腦」**。請按一下**其他資訊**，然後按一下**仍要執行**。\r
\r
## 快速入門\r
\r
1. **安裝並選擇轉錄模型：** 首次開啟 Prosa 時，它會幫你下載一個把語音變成文字的模型。這個模型會儲存在你的電腦上。\r
2. **連接日曆（可選）：** 開啟**設定 → 日曆**並連接 Google Calendar，就能在**即將開始**裏看到接下來的會議，以及上次還沒辦完的事。\r
3. **在會議中記筆記：** 按一下 **+ 新增筆記**（或 Prosa 發現的那場會議）。Prosa 錄下你的麥克風和電腦發出的聲音，你在**我的筆記**裏記下重要的內容。會後你會得到一份摘要，每一段都標明說話的分鐘（\`[mm:ss]\`），方便你核對。\r
4. **詢問會議內容：** 在任何筆記或**聊天**分頁中提問，或輸入 \`/\` 使用現成的快捷指令：跟進電郵、給上司的摘要、待辦清單，也可以用你自己的。\r
\r
## 使用在你電腦上運行的 AI（Ollama）\r
\r
產生摘要和聊天時，不把任何內容發送到網上：\r
\r
1. 從 https://ollama.com 下載並安裝 Ollama。\r
2. 在終端機中下載一個模型：\r
\r
\`\`\`console\r
ollama run llama3.1\r
\`\`\`\r
\r
3. 開啟 **Prosa → 設定 → 連接器 / AI**，選擇 **Ollama**，並確認顯示的地址。之後摘要、聊天和 \`/\` 快捷指令都完全在你的電腦上運行。\r
\r
## 用手機錄音\r
\r
離開座位也能錄下對話，並直接傳到你的電腦，不經過雲端：\r
\r
1. 在電腦上開啟 **Prosa → 設定 → 手機**。\r
2. 用手機掃描 QR 碼，開啟 **Prosa Phone**，你可以像應用程式一樣把它安裝到手機上。\r
3. 在手機上錄的內容會透過加密連線，直接傳到你電腦上的 Prosa。\r
\r
## 在任何程式裏語音輸入\r
\r
在**設定 → 快捷鍵 / 語音輸入**中設定一個快捷鍵。在任何程式裏按下它並開口說話：說話時會出現一個小浮動按鈕，文字則會輸入到游標所在的位置。\r
\r
## 一鍵安裝模型的連結\r
\r
Prosa 能開啟 \`prosa://\` 連結，因此可以直接在應用程式裏開始下載模型：\r
\r
\`\`\`text\r
prosa://download/?url=https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin\r
\`\`\`\r
\r
## 如果 Prosa 在 Windows 上打不開\r
\r
安裝程式會檢查並更新 Prosa 所需的 Microsoft Visual C++ Redistributable（\`14.40+\`）。如果仍然缺少，請安裝 [vc_redist.x64.exe](https://aka.ms/vs/17/release/vc_redist.x64.exe)。\r
`;export{r as default};
