const n=`---\r
version: 1.0.5\r
date: 2024-05-15\r
title: "新增拖放檔案到視窗的選項"\r
source: 4bbf7fb4e6fc\r
---\r
\r
## New\r
\r
- 新增拖放檔案到視窗的選項\r
- 新增以右鍵選單「以...開啟」開啟檔案的選項\r
- 檔案拖放動畫\r
- 支援更多音訊格式,例如 \`opus\`(感謝 @renatoianhez 提出建議)\r
- 新增開啟應用程式設定資料夾的選項,方便取得日誌\r
- 在進階選項中滑鼠移到參數上會顯示說明(感謝 @NHLOCAL)\r
- 新增瑞典文語言(感謝 @2bbe)\r
- 新增取消模型下載的選項\r
\r
## Improved\r
\r
- 以 onMouseDown 取代 onClick,改善使用體驗\r
- 改善預設視窗大小\r
- 改善設定視窗設計\r
- 更新至最新的 tauri core / plugins\r
- 改善離線安裝\r
\r
## Fixed\r
\r
- 在 panic hook 中新增當機日誌\r
- 修正工作列進度動畫問題\r
`;export{n as default};
