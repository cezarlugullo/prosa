const r=`<!-- source: 1eb180e737bf -->\r
\r
# Prosa の文字起こしモデル\r
\r
Prosa は、音声を文字にし、誰が話しているかを見分ける処理を、あなたのパソコンの中で行います。大事にしたいことに合わせて、下からモデルを選んでください。**会議での正確さ**、**すばやい音声入力**、**控えめなパソコンでも快適に動くこと**。\r
\r
## おすすめのモデル\r
\r
### Large v3 Turbo（会議におすすめ）\r
\r
100 近い言語でとても正確で、通常の Large v3 よりずっと速いモデルです。会議、インタビュー、複数人での通話に最適です。\r
\r
- [直接ダウンロード (GGML)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3（ライブ音声入力におすすめ）\r
\r
話すそばから文字になり、ほとんど遅れがありません。音声入力に最適です。\r
\r
- [モデルリポジトリ](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Medium と Small の Whisper モデル\r
\r
より軽く、グラフィックスカードのないノートパソコン向けです。\`small\`、\`medium\`、\`large\` は英語への直接翻訳もできます。\r
\r
- [Medium をダウンロード (\`ggml-medium.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [Tiny をダウンロード (\`ggml-tiny.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## 誰が話したか\r
\r
文字起こしモデルに加えて、Prosa は会議の声を聞き分け、よく会う人を覚えて見分けられるようになります（**設定 → プロフィール / 声紋**）。すべてあなたのパソコンの中で行われ、声のデータはどこにも送られません。技術に詳しい方へ: **Silero VAD**、**Sortformer**、**WeSpeaker CAM++** を使っています。\r
\r
## 言語特化の Whisper モデル\r
\r
<details>\r
<summary>ヘブライ語 (Ivrit)</summary>\r
\r
ヘブライ語の会議と音声入力に最適化されています。\r
\r
- [直接ダウンロード (Large v3 Turbo Ivrit)](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>ノルウェー語 (NB-Whisper)</summary>\r
\r
[ノルウェー国立図書館の AI Lab](https://huggingface.co/NbAiLab) によってファインチューニングされています。\r
\r
- [NB-Whisper Medium をダウンロード](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [NB-Whisper Large をダウンロード](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
\`.bin\` ファイルをダウンロードして名前を変更し、Prosa のモデルフォルダー（**設定 → モデル → フォルダを開く**）に置いてください。\r
\r
</details>\r
\r
<details>\r
<summary>スウェーデン語 (KB-Whisper)</summary>\r
\r
[スウェーデン国立図書館の Data Lab](https://huggingface.co/KBLab) によってファインチューニングされています。\r
\r
- [KB-Whisper Medium をダウンロード](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [KB-Whisper Large をダウンロード](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
\`.bin\` ファイルをダウンロードして名前を変更し、Prosa のモデルフォルダー（**設定 → モデル → フォルダを開く**）に置いてください。\r
\r
</details>\r
\r
---\r
\r
## その他の GGML モデルを探す\r
\r
Whisper GGML の全カタログは [huggingface.co/ggerganov/whisper.cpp](https://huggingface.co/ggerganov/whisper.cpp/tree/main) で確認できます。互換性のある \`.bin\` または \`.gguf\` モデルを Prosa のローカルモデルディレクトリに入れてください。\r
`;export{r as default};
