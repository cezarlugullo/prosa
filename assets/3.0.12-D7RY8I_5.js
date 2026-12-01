const n=`---\r
version: 3.0.12\r
date: 2026-02-12\r
title: "沒有選取模型時,轉錄按鈕會停用並顯示提示"\r
source: 2bd4b7adaf35\r
---\r
\r
## New\r
\r
- 🛡️ 沒有選取模型時,轉錄按鈕會停用並顯示提示\r
- ⬇️ 「下載模型」連結移到設定頁面頂部,更容易找到\r
\r
## Improved\r
\r
- 📋 Sona 現在啟動時會回報版本和 commit hash\r
\r
## Fixed\r
\r
- 🔧 修正了 Windows 上使用者名稱含非 ASCII 字元時,模型載入會當機的問題\r
- 🖥️ 找不到 Vulkan GPU 驅動程式時,會妥善回退至 CPU\r
- 🔍 改善了 sona 在模型載入時當機的錯誤訊息\r
`;export{n as default};
