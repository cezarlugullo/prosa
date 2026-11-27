const r=`<!-- source: 2ba82c89c1c5 -->\r
\r
# מודלים מקומיים עבור Prosa\r
\r
Prosa מריצה זיהוי דיבור והפרדת דוברים ישירות במחשב שלכם. בחרו מודל מהרשימה למטה לפי מה שחשוב לכם יותר: **דיוק בפגישות**, **הכתבה קולית בהשהיה נמוכה** או **שימוש קל במעבד**.\r
\r
## מודלים מומלצים\r
\r
### Large v3 Turbo (מומלץ לפגישות)\r
\r
דיוק גבוה בכמעט 100 שפות עם הסקה מהירה משמעותית מ-Large v3 המלא. אידיאלי להערות פגישה היברידיות, ראיונות ושיחות עם דוברים רבים.\r
\r
- [הורדה ישירה (GGML)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3 (מומלץ להכתבה חיה)\r
\r
ארכיטקטורת סטרימינג מהירה, המותאמת להכתבה קולית בזמן אמת ולקפסולה הצפה של Prosa.\r
\r
- [מאגר המודל](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### מודלי Whisper בינוניים וקטנים\r
\r
צריכת זיכרון מאוזנת עבור מחשבים ניידים ללא מעבד גרפי ייעודי; תומכים גם בתרגום ישיר לאנגלית (\`small\`,‏ \`medium\`,‏ \`large\`).\r
\r
- [הורדת Medium (\`ggml-medium.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [הורדת Tiny (\`ggml-tiny.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## הפרדת דוברים וטביעות קול\r
\r
Prosa משלבת את מודלי התמלול עם **Silero VAD** מקומי ועם embeddings של **Sortformer** ו-**WeSpeaker CAM++**, כך שהפגישות שלכם מופרדות אוטומטית לפי דוברים, ומשתתפים חוזרים מזוהים ב-**הגדרות → פרופיל / טביעת קול** בלי לשלוח נתונים ביומטריים של הקול לשרתים חיצוניים.\r
\r
## מודלי Whisper מותאמים לשפות\r
\r
<details>\r
<summary>עברית (Ivrit)</summary>\r
\r
מותאם לפגישות והכתבה בעברית:\r
\r
- [הורדה ישירה (Large v3 Turbo Ivrit)](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>נורווגית (NB-Whisper)</summary>\r
\r
כוונון עדין על ידי [מעבדת ה-AI בספרייה הלאומית של נורווגיה](https://huggingface.co/NbAiLab):\r
\r
- [הורדת NB-Whisper Medium](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [הורדת NB-Whisper Large](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
הורידו את קובץ ה-\`.bin\`, שנו את שמו והניחו אותו בתיקיית המודלים של Prosa (**הגדרות → מודלים → פתיחת תיקייה**).\r
\r
</details>\r
\r
<details>\r
<summary>שוודית (KB-Whisper)</summary>\r
\r
כוונון עדין על ידי [מעבדת הנתונים בספרייה הלאומית של שוודיה](https://huggingface.co/KBLab):\r
\r
- [הורדת KB-Whisper Medium](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [הורדת KB-Whisper Large](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
הורידו את קובץ ה-\`.bin\`, שנו את שמו והניחו אותו בתיקיית המודלים של Prosa (**הגדרות → מודלים → פתיחת תיקייה**).\r
\r
</details>\r
\r
---\r
\r
## עיון במודלי GGML נוספים\r
\r
עיינו בקטלוג המלא של Whisper GGML בכתובת [huggingface.co/ggerganov/whisper.cpp](https://huggingface.co/ggerganov/whisper.cpp/tree/main) והניחו כל מודל \`.bin\` או \`.gguf\` תואם בתיקיית המודלים המקומית של Prosa.\r
`;export{r as default};
