const a=`<!-- source: 126fa5381bfe -->\r
\r
# Průvodce instalací a nastavením\r
\r
## Systémové požadavky\r
\r
- **Windows:** Windows 10 nebo 11, 64bitový. Stáhněte si \`Prosa-setup.exe\` ze [stránky s vydáními](https://github.com/cezarlugullo/prosa/releases/latest).\r
- **macOS a Linux:** již brzy. Zatím Prosa běží pouze ve Windows.\r
- **Hardware:** Funguje hned po instalaci na procesoru (CPU) a automaticky se zrychlí na grafických kartách NVIDIA a AMD.\r
\r
Instalační program zatím nemá certifikát Microsoftu, proto Windows při jeho spuštění zobrazí **„Windows ochránil váš počítač“**. Klikněte na **Další informace** a poté na **Přesto spustit**.\r
\r
## Rychlý start v Prosa\r
\r
1. **Nainstalujte a vyberte místní model:** Při prvním spuštění vás Prosa provede stažením místního modelu Whisper nebo Parakeet, který je uložen celý na vašem disku.\r
2. **Připojte kalendář (volitelné):** Otevřete **Nastavení → Kalendář**, připojte Google Calendar a odemkněte přehled **Další na řadě** a automatické přípravné shrnutí před schůzkami.\r
3. **Začněte hybridní poznámku ze schůzky:** Klikněte na **+ Nová poznámka** (nebo se připojte k rozpoznanému hovoru). Zapisujte si body do **Mých poznámek**, zatímco Prosa zachytává mikrofon a systémový zvuk a vytváří strukturovaná shrnutí s proklikávacími citacemi \`[mm:ss]\`.\r
4. **Používejte chat ke schůzkám a recepty s lomítkem (\`/\`):** V libovolné poznámce nebo na kartě **Chat** napište \`/\` a okamžitě získáte následné e-maily, shrnutí pro vedení, seznamy úkolů nebo vlastní prompty.\r
\r
## Místní shrnování a chat s AI přes Ollama\r
\r
1. Stáhněte a nainstalujte Ollama z https://ollama.com.\r
2. Stáhněte místní model v terminálu:\r
\r
\`\`\`console\r
ollama run llama3.1\r
\`\`\`\r
\r
3. Otevřete **Prosa → Nastavení → Konektory / AI**, vyberte **Ollama** a ověřte místní koncový bod. Shrnutí, chat ke schůzkám a recepty s \`/\` pak poběží 100% offline na vašem počítači.\r
\r
## Prosa Phone (šifrované předání z mobilu přes P2P)\r
\r
Nahrávejte rozhovory mimo stůl a synchronizujte je přímo do počítače bez jakéhokoli cloudového úložiště:\r
\r
1. Otevřete na počítači **Prosa → Nastavení → Telefon**.\r
2. Naskenujte párovací QR kód telefonem a otevřete **Prosa Phone** (instalovatelná PWA).\r
3. Nahrávky pořízené v telefonu se přenesou šifrovaným spojením peer-to-peer (\`iroh\`) přímo do doručené pošty ve vašem počítači.\r
\r
## Globální hlasové diktování a plovoucí pilulka\r
\r
Globální zkratku nastavíte v **Nastavení → Zkratky / Diktování**. Stiskněte ji kdekoli v operačním systému a diktujte přes minimalistickou plovoucí pilulku Prosa s využitím streamovacích modelů, jako je **Parakeet TDT 0.6B v3**.\r
\r
## Hluboké odkazy pro instalaci modelu jedním kliknutím\r
\r
Prosa registruje protokol \`prosa://\`, takže stahování modelů můžete otevírat přímo v aplikaci:\r
\r
\`\`\`text\r
prosa://download/?url=https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin\r
\`\`\`\r
\r
## Běhová knihovna VC++ pro Windows\r
\r
Instalační program NSIS pro Windows automaticky ověří a aktualizuje Microsoft Visual C++ Redistributable (\`14.40+\`). Pokud je potřeba ji nainstalovat ručně, použijte [vc_redist.x64.exe](https://aka.ms/vs/17/release/vc_redist.x64.exe).\r
`;export{a as default};
