const r=`<!-- source: 2ba82c89c1c5 -->\r
\r
# Prosa のローカルモデル\r
\r
Prosa は、音声文字起こしと話者分離をお使いのコンピューター上で直接実行します。**会議での精度**、**低遅延の音声入力**、**軽量な CPU 使用**のどれを重視するかに応じて、以下からモデルを選んでください。\r
\r
## おすすめのモデル\r
\r
### Large v3 Turbo（会議におすすめ）\r
\r
100 近い言語で高い精度を発揮し、推論は Large v3 より大幅に高速です。ハイブリッド会議ノート、インタビュー、複数話者の通話に最適です。\r
\r
- [直接ダウンロード (GGML)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3（ライブ音声入力におすすめ）\r
\r
リアルタイムの音声入力と Prosa のフローティングピル向けに作られた、高速なストリーミングアーキテクチャです。\r
\r
- [モデルリポジトリ](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Medium と Small の Whisper モデル\r
\r
専用 GPU のないノートパソコンでも使いやすい、バランスの取れたメモリ使用量です。英語への直接翻訳にも対応しています（\`small\`、\`medium\`、\`large\`）。\r
\r
- [Medium をダウンロード (\`ggml-medium.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [Tiny をダウンロード (\`ggml-tiny.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## 話者分離と声紋\r
\r
Prosa は文字起こしモデルに、ローカルの **Silero VAD**、**Sortformer**、**WeSpeaker CAM++** の埋め込みを組み合わせています。これにより、会議の話者が自動的に分離され、**設定 → プロフィール / 声紋** で繰り返し参加する人を認識できます。声の生体情報が外部サーバーに送信されることはありません。\r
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
