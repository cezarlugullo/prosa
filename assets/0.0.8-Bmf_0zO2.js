const e=`---\r
version: 0.0.8\r
date: 2024-04-09\r
title: "La til portugisisk språk, takk til [josemoura212](https://github.com/josemoura212)! 🙏"\r
source: e3638e9e0c2e\r
---\r
\r
## New\r
\r
- La til portugisisk språk, takk til [josemoura212](https://github.com/josemoura212)! 🙏\r
\r
## Fixed\r
\r
- Fikset ugyldig segmentfeil forårsaket av ugyldige UTF-8-tegn returnert fra whisper, ved å legge til en [patch](https://github.com/thewh1teagle/whisper-rs/commits/feat/get-segment-text-lossy/) til whisper-rs\r
`;export{e as default};
