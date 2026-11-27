const n=`---\r
version: 1.0.7\r
date: 2024-05-20\r
title: "修正即時預覽中的 not a number JS 錯誤"\r
source: f9980f8a36d6\r
---\r
\r
## New\r
\r
- 改善設計,滑鼠移到音訊播放器上時檔名會變成連結\r
- 在 \`Windows\` 上執行以下指令即可在 \`cmd.exe\` 中顯示日誌:\r
- 新增日誌,檢查 CPU 是否支援 \`f16c\` 指令\r
- 使用 \`showfile\` crate,在檔案總管中以選取狀態開啟檔案\r
- 新增 \`Nvidia\` 版本(1 小時的內容不到 5 分鐘就能轉錄完成)\r
\r
## Fixed\r
\r
- 修正即時預覽中的 not a number JS 錯誤(感謝 @Ifan24 回報)\r
- 修正開啟設定時預設轉錄語言被更改的問題,現在會保持不變\r
- 新增不含 \`avx\` 的版本,避免舊款 CPU 當機\r
`;export{n as default};
