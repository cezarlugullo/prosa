const e=`<!-- source: 344b8edd7166 -->\r
\r
# Průvodce instalací a nastavením\r
\r
## Co potřebujete\r
\r
- **Windows:** Windows 10 nebo 11, 64bitový. Stáhněte si \`Prosa-setup.exe\` ze [stránky s vydáními](https://github.com/cezarlugullo/prosa/releases/latest).\r
- **macOS:** macOS 14.6 nebo novější. Stáhněte si \`.dmg\` pro svůj čip (Apple Silicon nebo Intel) ze [stránky s vydáními](https://github.com/cezarlugullo/prosa/releases/latest). Pokud macOS aplikaci při prvním otevření zablokuje, otevřete **Nastavení systému → Soukromí a zabezpečení** a klikněte na **Přesto otevřít**.\r
- **Linux:** již brzy.\r
- **Počítač:** postačí jakýkoli novější počítač. S grafickou kartou NVIDIA nebo AMD je přepis mnohem rychlejší.\r
\r
Instalační program zatím nemá certifikát Microsoftu, proto Windows při jeho spuštění zobrazí **„Windows ochránil váš počítač“**. Klikněte na **Další informace** a poté na **Přesto spustit**.\r
\r
## První kroky\r
\r
1. **Nainstalujte a vyberte model pro přepis:** při prvním spuštění vám Prosa pomůže stáhnout model, který převádí řeč na text. Model zůstává ve vašem počítači.\r
2. **Připojte kalendář (volitelné):** otevřete **Nastavení → Kalendář** a připojte Google Calendar, abyste viděli nejbližší schůzky v části **Další na řadě** spolu s tím, co zůstalo z minula nevyřízené.\r
3. **Pište si poznámky na schůzce:** klikněte na **+ Nová poznámka** (nebo na schůzku, kterou Prosa rozpoznala). Zapisujte si důležité body do **Mých poznámek**, zatímco Prosa nahrává váš mikrofon i zvuk počítače. Poté dostanete shrnutí, ve kterém každý úryvek ukazuje minutu, kdy zazněl (\`[mm:ss]\`), takže si ho můžete ověřit.\r
4. **Ptejte se na schůzku:** v libovolné poznámce nebo na kartě **Chat** položte otázku nebo napište \`/\` pro hotové zkratky: navazující e-mail, shrnutí pro nadřízeného, seznam úkolů nebo vlastní zkratku.\r
\r
## Použijte AI, která běží ve vašem počítači (Ollama)\r
\r
Pro shrnutí a chat bez odesílání čehokoli do internetu:\r
\r
1. Stáhněte a nainstalujte Ollama z https://ollama.com.\r
2. Stáhněte model v terminálu:\r
\r
\`\`\`console\r
ollama run llama3.1\r
\`\`\`\r
\r
3. V **Prosa → Nastavení → Konektory / AI** vyberte **Ollama** a zkontrolujte zobrazenou adresu. Shrnutí, chat i zkratky s \`/\` pak poběží celé ve vašem počítači.\r
\r
## Nahrávejte v telefonu\r
\r
Nahrávejte rozhovory mimo stůl a posílejte je přímo do počítače, bez cloudu:\r
\r
1. V počítači otevřete **Prosa → Nastavení → Telefon**.\r
2. Naskenujte QR kód telefonem a otevřete **Prosa Phone**, který si můžete nainstalovat jako aplikaci.\r
3. Nahrávky pořízené v telefonu putují šifrovaným spojením přímo do Prosa ve vašem počítači.\r
\r
## Diktujte do libovolného programu\r
\r
Zkratku nastavíte v **Nastavení → Zkratky / Diktování**. Stiskněte ji v libovolném programu a mluvte: během řeči se objeví malé plovoucí tlačítko a text se napíše tam, kde máte kurzor.\r
\r
## Odkazy, které nainstalují model jedním kliknutím\r
\r
Prosa otevírá odkazy \`prosa://\`, takže stahování modelu může začít přímo v aplikaci:\r
\r
\`\`\`text\r
prosa://download/?url=https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin\r
\`\`\`\r
\r
## Pokud se Prosa ve Windows neotevře\r
\r
Instalační program ověří a aktualizuje Microsoft Visual C++ Redistributable (\`14.40+\`), který Prosa potřebuje. Pokud stále chybí, nainstalujte [vc_redist.x64.exe](https://aka.ms/vs/17/release/vc_redist.x64.exe).\r
`;export{e as default};
