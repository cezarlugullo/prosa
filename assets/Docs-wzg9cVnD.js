import{g as m,r as l,j as c,m as y,n as v,o as P,_ as r,q as E,s as L,t as g,v as k}from"./index-DgtglR-d.js";import{E as R}from"./EditorialHeader-BS-o_gvZ.js";import{d as D}from"./marked.esm-C0Rlrcoy.js";import{l as x,p as I}from"./prose-BP9fw6a1.js";import{f as T}from"./failedtoloaddocument3-BQnY26Hx.js";const O=()=>"Local Models",A=()=>"Локални модели",S=()=>"Místní modely",N=()=>"Lokale Modelle",C=()=>"Modelos locales",M=()=>"Modèles locaux",j=()=>"מודלים מקומיים",V=()=>"ローカルモデル",z=()=>"로컬 모델",B=()=>"Lokale modeller",W=()=>"Modele lokalne",K=()=>"Modelos Locais",G=()=>"Локальные модели",U=()=>"本地模型",F=()=>"本機模型",H=((e={},o={})=>{const n=o.locale??m();return n==="en-US"?O():n==="bg-BG"?A():n==="cs-CZ"?S():n==="de-DE"?N():n==="es-MX"?C():n==="fr-FR"?M():n==="he-IL"?j():n==="ja-JP"?V():n==="ko-KR"?z():n==="no-NO"?B():n==="pl-PL"?W():n==="pt-BR"?K():n==="ru-RU"?G():n==="zh-CN"?U():F()}),J=()=>"Prosa Documentation",X=()=>"Документация на Prosa",Z=()=>"Dokumentace Prosa",q=()=>"Prosa-Dokumentation",$=()=>"Documentación de Prosa",Q=()=>"Documentation de Prosa",Y=()=>"תיעוד Prosa",ee=()=>"Prosa ドキュメント",ne=()=>"Prosa 문서",te=()=>"Prosa-dokumentasjon",re=()=>"Dokumentacja Prosa",oe=()=>"Documentação do Prosa",se=()=>"Документация Prosa",ie=()=>"Prosa 文档",ae=()=>"Prosa 文件",le=((e={},o={})=>{const n=o.locale??m();return n==="en-US"?J():n==="bg-BG"?X():n==="cs-CZ"?Z():n==="de-DE"?q():n==="es-MX"?$():n==="fr-FR"?Q():n==="he-IL"?Y():n==="ja-JP"?ee():n==="ko-KR"?ne():n==="no-NO"?te():n==="pl-PL"?re():n==="pt-BR"?oe():n==="ru-RU"?se():n==="zh-CN"?ie():ae()}),ce=()=>"Copy",de=()=>"Копирай",ue=()=>"Kopírovat",me=()=>"Kopieren",pe=()=>"Copiar",he=()=>"Copier",_e=()=>"העתקה",ge=()=>"コピー",fe=()=>"복사",be=()=>"Kopier",we=()=>"Kopiuj",ye=()=>"Copiar",ve=()=>"Копировать",Pe=()=>"复制",Ee=()=>"複製",f=((e={},o={})=>{const n=o.locale??m();return n==="en-US"?ce():n==="bg-BG"?de():n==="cs-CZ"?ue():n==="de-DE"?me():n==="es-MX"?pe():n==="fr-FR"?he():n==="he-IL"?_e():n==="ja-JP"?ge():n==="ko-KR"?fe():n==="no-NO"?be():n==="pl-PL"?we():n==="pt-BR"?ye():n==="ru-RU"?ve():n==="zh-CN"?Pe():Ee()}),Le=()=>"No document selected.",ke=()=>"Няма избран документ.",Re=()=>"Není vybrán žádný dokument.",De=()=>"Kein Dokument ausgewählt.",xe=()=>"No hay ningún documento seleccionado.",Ie=()=>"Aucun document sélectionné.",Te=()=>"לא נבחר מסמך.",Oe=()=>"ドキュメントが選択されていません。",Ae=()=>"선택된 문서가 없습니다.",Se=()=>"Ingen dokument valgt.",Ne=()=>"Nie wybrano dokumentu.",Ce=()=>"Nenhum documento selecionado.",Me=()=>"Документ не выбран.",je=()=>"未选择文档。",Ve=()=>"未選擇文件。",ze=((e={},o={})=>{const n=o.locale??m();return n==="en-US"?Le():n==="bg-BG"?ke():n==="cs-CZ"?Re():n==="de-DE"?De():n==="es-MX"?xe():n==="fr-FR"?Ie():n==="he-IL"?Te():n==="ja-JP"?Oe():n==="ko-KR"?Ae():n==="no-NO"?Se():n==="pl-PL"?Ne():n==="pt-BR"?Ce():n==="ru-RU"?Me():n==="zh-CN"?je():Ve()});function Be({text:e}){const[o,n]=l.useState(!1),i=l.useRef(null),t=l.useRef(!0),a=l.useCallback(()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(e).then(()=>{t.current&&(n(!0),i.current&&clearTimeout(i.current),i.current=setTimeout(()=>n(!1),2e3))}).catch(()=>{})},[e]);return l.useEffect(()=>(t.current=!0,()=>{t.current=!1,i.current&&clearTimeout(i.current)}),[]),c.jsx("button",{type:"button",onClick:a,"aria-label":f(),title:f(),className:"flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent text-muted-foreground transition-colors hover:border-border hover:bg-background hover:text-foreground",children:o?c.jsx(y,{className:"size-3.5",strokeWidth:2,"aria-hidden":!0}):c.jsx(v,{className:"size-3.5",strokeWidth:2,"aria-hidden":!0})})}function We({content:e}){const[o,n]=l.useState(x()),i=l.useRef(null);return l.useEffect(()=>{if(!e){n(ze());return}try{const t=D(e,{walkTokens(a){a.type==="heading"&&(a.depth=Math.min(6,a.depth+1))}});n(typeof t=="string"?t:"")}catch(t){console.error("Error rendering document:",t),n(T())}},[e]),l.useEffect(()=>{const t=i.current;if(!t)return;const a=[];return t.querySelectorAll("pre").forEach(s=>{const u=s.textContent??"";if(!u.trim())return;const h=document.createElement("div");h.className="absolute end-2 top-2",s.appendChild(h);const _=P.createRoot(h);_.render(c.jsx(Be,{text:u})),a.push(_)}),()=>{const s=a;setTimeout(()=>s.forEach(u=>u.unmount()),0)}},[o]),c.jsx("div",{ref:i,className:I,dangerouslySetInnerHTML:{__html:o}})}const Ke=`# Install & Setup Guide\r
\r
## What you need\r
\r
- **Windows:** Windows 10 or 11, 64-bit. Get \`Prosa-setup.exe\` from the [releases page](https://github.com/cezarlugullo/prosa/releases/latest).\r
- **macOS:** macOS 14.6 or later. Get the \`.dmg\` for your chip (Apple Silicon or Intel) from the [releases page](https://github.com/cezarlugullo/prosa/releases/latest). The first time you open it, go to **System Settings → Privacy & Security** and click **Open Anyway** if macOS blocks it.\r
- **Linux:** coming soon.\r
- **Computer:** any recent PC works. With an NVIDIA or AMD graphics card, transcription is much faster.\r
\r
The installer does not have a Microsoft certificate yet, so Windows shows **“Windows protected your PC”** when you open it. Click **More info**, then **Run anyway**.\r
\r
## First steps\r
\r
1. **Install and pick a transcription model:** the first time you open Prosa, it helps you download a model that turns speech into text. The model stays on your computer.\r
2. **Connect your calendar (optional):** open **Settings → Calendar** and connect Google Calendar to see your next meetings under **Up Next**, with what was left pending last time.\r
3. **Take notes in a meeting:** click **+ New note** (or the meeting Prosa detected). Write the points that matter in **My Notes** while Prosa records your microphone and your computer's sound. Afterwards you get a summary in which each passage shows the minute it was said (\`[mm:ss]\`), so you can check it.\r
4. **Ask about the meeting:** in any note or in the **Chat** tab, ask a question or type \`/\` for ready-made shortcuts: follow-up email, summary for your manager, task list, or your own.\r
\r
## Use an AI that runs on your computer (Ollama)\r
\r
For summaries and chat without sending anything to the internet:\r
\r
1. Download and install Ollama from https://ollama.com.\r
2. Download a model in your terminal:\r
\r
\`\`\`console\r
ollama run llama3.1\r
\`\`\`\r
\r
3. In **Prosa → Settings → Connectors / AI**, choose **Ollama** and check the address shown. Summaries, chat and \`/\` shortcuts then run entirely on your computer.\r
\r
## Record on your phone\r
\r
Record conversations away from your desk and send them straight to your computer, without going through the cloud:\r
\r
1. On the computer, open **Prosa → Settings → Phone**.\r
2. Scan the QR code with your phone to open **Prosa Phone**, which you can install like an app.\r
3. Recordings made on the phone travel over an encrypted connection straight into Prosa on your computer.\r
\r
## Dictate into any program\r
\r
Set a shortcut in **Settings → Shortcuts / Dictation**. Press it in any program and speak: a small floating button appears while you talk, and the text is typed where your cursor is.\r
\r
## Links that install a model with one click\r
\r
Prosa opens \`prosa://\` links, so a model download can start straight inside the app:\r
\r
\`\`\`text\r
prosa://download/?url=https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin\r
\`\`\`\r
\r
## If Prosa does not open on Windows\r
\r
The installer checks and updates the Microsoft Visual C++ Redistributable (\`14.40+\`), which Prosa needs. If it is still missing, install [vc_redist.x64.exe](https://aka.ms/vs/17/release/vc_redist.x64.exe).\r
`,Ge=`# Transcription Models for Prosa\r
\r
Prosa turns speech into text, and tells who is speaking, on your own computer. Pick a model below depending on what matters most to you: **accuracy in meetings**, **fast dictation**, or **running well on a modest computer**.\r
\r
## Recommended Models\r
\r
### Large v3 Turbo (Recommended for Meetings)\r
\r
Very accurate in nearly 100 languages and much faster than the full Large v3. Best for meetings, interviews and calls with several people.\r
\r
- [Direct Download (GGML)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin)\r
\r
### Parakeet TDT 0.6B v3 (Recommended for Live Dictation)\r
\r
Writes as you speak, with almost no delay. Best for dictation.\r
\r
- [Model Repository](https://huggingface.co/ggerganov/whisper.cpp/tree/main)\r
\r
### Medium & Small Whisper Models\r
\r
Lighter, for laptops without a graphics card. The \`small\`, \`medium\` and \`large\` models can also translate straight into English.\r
\r
- [Download Medium (\`ggml-medium.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium.bin?download=true)\r
- [Download Tiny (\`ggml-tiny.bin\`)](https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-tiny.bin?download=true)\r
\r
## Who said what\r
\r
Alongside the transcription model, Prosa separates the voices in the meeting and learns to recognize people you meet often (**Settings → Profile / Voiceprint**). It all runs on your computer, and no voice data is sent anywhere. For the technically curious: it uses **Silero VAD**, **Sortformer** and **WeSpeaker CAM++**.\r
\r
## Language-Specialized Whisper Models\r
\r
<details>\r
<summary>Hebrew (Ivrit)</summary>\r
\r
Optimized for Hebrew meetings and dictation:\r
\r
- [Direct Download (Large v3 Turbo Ivrit)](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml/resolve/main/ggml-model.bin?download=true)\r
\r
</details>\r
\r
<details>\r
<summary>Norwegian (NB-Whisper)</summary>\r
\r
Fine-tuned by the [AI Lab at the National Library of Norway](https://huggingface.co/NbAiLab):\r
\r
- [Download NB-Whisper Medium](https://huggingface.co/NbAiLab/nb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [Download NB-Whisper Large](https://huggingface.co/NbAiLab/nb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Download the \`.bin\` file, rename it, and place it inside your Prosa models folder (**Settings → Models → Open Folder**).\r
\r
</details>\r
\r
<details>\r
<summary>Swedish (KB-Whisper)</summary>\r
\r
Fine-tuned by the [Data Lab at the National Library of Sweden](https://huggingface.co/KBLab):\r
\r
- [Download KB-Whisper Medium](https://huggingface.co/KBLab/kb-whisper-medium/blob/main/ggml-model.bin?download=true)\r
- [Download KB-Whisper Large](https://huggingface.co/KBLab/kb-whisper-large/blob/main/ggml-model.bin?download=true)\r
\r
Download the \`.bin\` file, rename it, and place it inside your Prosa models folder (**Settings → Models → Open Folder**).\r
\r
</details>\r
\r
---\r
\r
## Browse Additional GGML Models\r
\r
Explore the complete Whisper GGML catalog at [huggingface.co/ggerganov/whisper.cpp](https://huggingface.co/ggerganov/whisper.cpp/tree/main) and drop any compatible \`.bin\` or \`.gguf\` model into Prosa's local models directory.\r
`,Ue=Object.assign({"../../../i18n/docs/en-US/install.md":Ke,"../../../i18n/docs/en-US/models.md":Ge}),Fe=Object.assign({"../../../i18n/docs/bg-BG/install.md":()=>r(()=>import("./install-k_-DdG0_.js"),[]).then(e=>e.default),"../../../i18n/docs/bg-BG/models.md":()=>r(()=>import("./models-CKIMQ04O.js"),[]).then(e=>e.default),"../../../i18n/docs/cs-CZ/install.md":()=>r(()=>import("./install-CRqKCuSy.js"),[]).then(e=>e.default),"../../../i18n/docs/cs-CZ/models.md":()=>r(()=>import("./models-CN5R7vGX.js"),[]).then(e=>e.default),"../../../i18n/docs/de-DE/install.md":()=>r(()=>import("./install-CKd674Da.js"),[]).then(e=>e.default),"../../../i18n/docs/de-DE/models.md":()=>r(()=>import("./models-CTKbTp7V.js"),[]).then(e=>e.default),"../../../i18n/docs/es-MX/install.md":()=>r(()=>import("./install-BeU0Nm30.js"),[]).then(e=>e.default),"../../../i18n/docs/es-MX/models.md":()=>r(()=>import("./models-Bgr2zmvk.js"),[]).then(e=>e.default),"../../../i18n/docs/fr-FR/install.md":()=>r(()=>import("./install-VsCwxI5e.js"),[]).then(e=>e.default),"../../../i18n/docs/fr-FR/models.md":()=>r(()=>import("./models-d_0c0pgJ.js"),[]).then(e=>e.default),"../../../i18n/docs/he-IL/install.md":()=>r(()=>import("./install-D7x3rHLB.js"),[]).then(e=>e.default),"../../../i18n/docs/he-IL/models.md":()=>r(()=>import("./models-Du5A97s4.js"),[]).then(e=>e.default),"../../../i18n/docs/ja-JP/install.md":()=>r(()=>import("./install-CuX1i7QM.js"),[]).then(e=>e.default),"../../../i18n/docs/ja-JP/models.md":()=>r(()=>import("./models-ejgsqvcz.js"),[]).then(e=>e.default),"../../../i18n/docs/ko-KR/install.md":()=>r(()=>import("./install-QsPn3dwl.js"),[]).then(e=>e.default),"../../../i18n/docs/ko-KR/models.md":()=>r(()=>import("./models-DbMwcTLt.js"),[]).then(e=>e.default),"../../../i18n/docs/no-NO/install.md":()=>r(()=>import("./install-BFoan3lX.js"),[]).then(e=>e.default),"../../../i18n/docs/no-NO/models.md":()=>r(()=>import("./models-DaXydMcV.js"),[]).then(e=>e.default),"../../../i18n/docs/pl-PL/install.md":()=>r(()=>import("./install-CbMqw2fR.js"),[]).then(e=>e.default),"../../../i18n/docs/pl-PL/models.md":()=>r(()=>import("./models-DC8y54ah.js"),[]).then(e=>e.default),"../../../i18n/docs/pt-BR/install.md":()=>r(()=>import("./install-DZJiGWoJ.js"),[]).then(e=>e.default),"../../../i18n/docs/pt-BR/models.md":()=>r(()=>import("./models-B3iUdSha.js"),[]).then(e=>e.default),"../../../i18n/docs/ru-RU/install.md":()=>r(()=>import("./install-DS_UfjqW.js"),[]).then(e=>e.default),"../../../i18n/docs/ru-RU/models.md":()=>r(()=>import("./models-Cc-QDEFO.js"),[]).then(e=>e.default),"../../../i18n/docs/zh-CN/install.md":()=>r(()=>import("./install-B-Lb0wia.js"),[]).then(e=>e.default),"../../../i18n/docs/zh-CN/models.md":()=>r(()=>import("./models-Ch2nMjx-.js"),[]).then(e=>e.default),"../../../i18n/docs/zh-HK/install.md":()=>r(()=>import("./install-BV-_tcuE.js"),[]).then(e=>e.default),"../../../i18n/docs/zh-HK/models.md":()=>r(()=>import("./models-BbM-xwhp.js"),[]).then(e=>e.default)}),d=["install","models"];function w(e){return e.replace(/\r\n?/g,`
`).replace(/^<!--\s*source:\s*[0-9a-f]+\s*-->\n*/,"")}function He(e){const o={};for(const[n,i]of Object.entries(e)){const t=n.split("/").at(-1)?.replace(/\.md$/,"");d.includes(t)&&(o[t]=w(i))}return o}const Je=He(Ue),p=d.map(e=>({slug:e,locale:"en-US",markdown:Je[e]??""}));async function Xe(e){if(e==="en-US")return p;const o=Object.entries(Fe).filter(([t])=>t.split("/").at(-2)===e);if(o.length===0)return p;const n=await Promise.all(o.map(async([t,a])=>{const s=t.split("/").at(-1)?.replace(/\.md$/,"");if(!d.includes(s))return null;try{return{slug:s,locale:e,markdown:w(await a())}}catch{return console.warn(`docs: could not read ${t}`),null}})),i=new Map(n.filter(t=>t!==null).map(t=>[t.slug,t]));return p.map(t=>i.get(t.slug)??t)}const Ze={install:()=>k(),models:()=>H()};function b(e){const o=e.replace("#","").toLowerCase();return d.find(n=>n===o)??d[0]}function nn(){const[e,o]=l.useState(p),[n,i]=l.useState(d[0]),t=e.find(s=>s.slug===n)??e[0],a=m();return l.useEffect(()=>{let s=!0;return Xe(a).then(u=>{s&&o(u)}),()=>{s=!1}},[a]),l.useEffect(()=>{window.location.hash&&i(b(window.location.hash));const s=()=>i(b(window.location.hash));return window.addEventListener("hashchange",s),()=>window.removeEventListener("hashchange",s)},[]),c.jsxs("div",{className:"mx-auto min-h-dvh w-full max-w-[1190px] px-5 pb-24 [overflow-wrap:anywhere] sm:px-[26px] lg:px-[38px]",dir:g(a),children:[c.jsx(R,{title:le(),landscape:E}),c.jsxs("div",{className:"mt-10 flex flex-col gap-10 lg:flex-row lg:gap-14",children:[c.jsx("nav",{className:"flex shrink-0 flex-row flex-wrap gap-1 border-b border-border pb-4 lg:sticky lg:top-24 lg:h-fit lg:max-h-[calc(100dvh-8rem)] lg:w-44 lg:flex-col lg:overflow-y-auto lg:border-b-0 lg:border-s lg:pb-0 lg:ps-4",children:d.map(s=>c.jsx("button",{type:"button","aria-pressed":s===n,onClick:()=>{i(s),window.location.hash=s},className:L("cursor-pointer rounded-full min-h-11 px-4 py-2 text-start text-sm transition-colors lg:rounded-md",s===n?"bg-secondary font-semibold text-foreground":"text-muted-foreground hover:text-foreground"),children:Ze[s]()},s))}),c.jsx("div",{className:"min-w-0 flex-1 [&_h2:first-child]:mt-0",lang:t.locale,dir:g(t.locale),children:c.jsx(We,{content:t.markdown})})]})]})}export{nn as default};
