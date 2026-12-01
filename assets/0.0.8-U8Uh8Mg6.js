const e=`---\r
version: 0.0.8\r
date: 2024-04-09\r
title: "新增葡萄牙文語言,感謝 [josemoura212](https://github.com/josemoura212)! 🙏"\r
source: e3638e9e0c2e\r
---\r
\r
## New\r
\r
- 新增葡萄牙文語言,感謝 [josemoura212](https://github.com/josemoura212)! 🙏\r
\r
## Fixed\r
\r
- 修正 whisper 回傳無效 utf-8 字元時導致的無效片段錯誤,方法是為 whisper-rs 加入一個[修補程式](https://github.com/thewh1teagle/whisper-rs/commits/feat/get-segment-text-lossy/)\r
`;export{e as default};
