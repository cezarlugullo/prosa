const r=`<!-- source: 1eb180e737bf -->\r
\r
# מודלים מקומיים עבור Prosa\r
\r
Prosa הופכת דיבור לטקסט, ויודעת מי מדבר, במחשב שלכם. בחרו למטה מודל לפי מה שחשוב לכם יותר: **דיוק בפגישות**, **הכתבה מהירה** או **עבודה טובה במחשב צנוע**.\r
\r
## מודלים מומלצים\r
\r
### Large v3 Turbo (מומלץ לפגישות)\r
\r
מדויק מאוד בכמעט 100 שפות ומהיר בהרבה מ-Large v3 המלא. מתאים במיוחד לפגישות, ראיונות ושיחות עם כמה אנשים.\r
\r
- [הורדה ישירה (GGML)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3 (מומלץ להכתבה חיה)\r
\r
כותב בזמן שאתם מדברים, כמעט בלי השהיה. מתאים במיוחד להכתבה.\r
\r
- [מאגר המודל](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### מודלי Whisper בינוניים וקטנים\r
\r
קלים יותר, למחשבים ניידים בלי כרטיס מסך. המודלים \`small\`,‏ \`medium\` ו-\`large\` יכולים גם לתרגם ישר לאנגלית.\r
\r
- [הורדת Medium (\`ggml-medium.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [הורדת Tiny (\`ggml-tiny.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## מי אמר מה\r
\r
לצד מודל התמלול, Prosa מפרידה בין הקולות בפגישה ולומדת לזהות אנשים שאתם פוגשים לעתים קרובות (**הגדרות → פרופיל / טביעת קול**). הכול רץ במחשב שלכם, ושום נתון קולי לא נשלח לשום מקום. למי שסקרן בצד הטכני: היא משתמשת ב-**Silero VAD**, ב-**Sortformer** וב-**WeSpeaker CAM++**.\r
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
