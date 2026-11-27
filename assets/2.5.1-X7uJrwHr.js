const n=`---\r
version: 2.5.1\r
date: 2024-08-29\r
title: "改善錄音檔案的命名方式,方便整理"\r
source: 84c1178d871c\r
---\r
\r
## New\r
\r
- 📜 說明文件預設儲存在 \`docs\` 資料夾\r
- 🌐 依模型檔名格式,為特殊模型新增特殊語言支援\r
- 🚀 為較舊的 CPU 新增 Vulkan SDK 支援\r
\r
## Improved\r
\r
- 🎤 改善錄音檔案的命名方式,方便整理\r
- 🔄 轉錄前先將音訊正規化,提升準確度\r
- 🛠️ 強化日誌記錄,方便偵錯和追蹤問題\r
\r
## Fixed\r
\r
- 🔧 更新 Tauri,並修正多項套件問題\r
- 🔧 修正(Windows):透過重新導向 stdout/stderr,正確顯示 whisper.cpp 在 Windows 上的錯誤(實驗性)\r
- 🔧 修正(Windows):內嵌 Vulkan runtime DLL\r
- 🔧 修正(Linux):新增 Vulkan runtime deb 套件\r
`;export{n as default};
