const a=`<!-- source: 126fa5381bfe -->\r
\r
# Przewodnik instalacji i konfiguracji\r
\r
## Wymagania systemowe\r
\r
- **Windows:** Windows 10 lub 11, 64-bitowy. Pobierz \`Prosa-setup.exe\` ze [strony wydań](https://github.com/cezarlugullo/prosa/releases/latest).\r
- **macOS i Linux:** wkrótce. Na razie Prosa działa tylko w systemie Windows.\r
- **Sprzęt:** działa od razu na procesorze i automatycznie przyspiesza na kartach graficznych NVIDIA i AMD.\r
\r
Instalator nie ma jeszcze certyfikatu Microsoft, dlatego przy jego otwarciu system Windows pokazuje komunikat **„System Windows ochronił ten komputer”**. Kliknij **Więcej informacji**, a następnie **Uruchom mimo to**.\r
\r
## Szybki start w Prosa\r
\r
1. **Zainstaluj i wybierz model lokalny:** przy pierwszym uruchomieniu Prosa poprowadzi Cię przez pobranie lokalnego modelu Whisper lub Parakeet, przechowywanego w całości na Twoim dysku.\r
2. **Połącz kalendarz (opcjonalnie):** otwórz **Ustawienia → Kalendarz**, aby połączyć Google Calendar i włączyć listę **Następne** oraz automatyczne podsumowania kontekstu przed spotkaniem.\r
3. **Rozpocznij hybrydową notatkę ze spotkania:** kliknij **+ Nowa notatka** (lub dołącz do wykrytej rozmowy). Zapisuj punkty w **Moje notatki**, a Prosa w tym czasie przechwytuje mikrofon i dźwięk systemowy oraz tworzy ustrukturyzowane streszczenia z klikalnymi cytatami \`[mm:ss]\`.\r
4. **Korzystaj z czatu spotkania i przepisów Slash (\`/\`):** w dowolnej notatce lub na karcie **Chat** wpisz \`/\`, aby od razu wygenerować e-maile z podsumowaniem, streszczenia dla zarządu, listy zadań lub własne prompty.\r
\r
## Lokalne streszczenia i czat AI z Ollama\r
\r
1. Pobierz i zainstaluj Ollama ze strony https://ollama.com.\r
2. Pobierz model lokalny w terminalu:\r
\r
\`\`\`console\r
ollama run llama3.1\r
\`\`\`\r
\r
3. Otwórz **Prosa → Ustawienia → Konektory / AI**, wybierz **Ollama** i sprawdź lokalny punkt końcowy. Streszczenia, czat spotkania i przepisy \`/\` będą działać w 100% offline na Twoim komputerze.\r
\r
## Prosa Telefon (szyfrowane przekazywanie P2P z telefonu)\r
\r
Nagrywaj rozmowy z dala od biurka i synchronizuj je bezpośrednio z komputerem, bez przechowywania w chmurze:\r
\r
1. Otwórz **Prosa → Ustawienia → Telefon** na komputerze.\r
2. Zeskanuj kod QR do parowania telefonem, aby otworzyć **Prosa Telefon** (instalowalna aplikacja PWA).\r
3. Nagrania zarejestrowane na telefonie są przesyłane szyfrowanym łączem peer-to-peer (\`iroh\`) prosto do skrzynki odbiorczej na komputerze.\r
\r
## Globalne dyktowanie głosowe i pływająca pigułka\r
\r
Skonfiguruj globalny skrót w **Ustawienia → Skróty / Dyktowanie**. Naciśnij skrót w dowolnym miejscu systemu, aby dyktować przez minimalistyczną pływającą pigułkę Prosa z użyciem modeli strumieniowych, takich jak **Parakeet TDT 0.6B v3**.\r
\r
## Linki głębokie do instalacji modelu jednym kliknięciem\r
\r
Prosa rejestruje protokół \`prosa://\`, dzięki czemu możesz otwierać pobieranie modeli bezpośrednio w aplikacji:\r
\r
\`\`\`text\r
prosa://download/?url=https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin\r
\`\`\`\r
\r
## Środowisko uruchomieniowe VC++ dla Windows\r
\r
Instalator NSIS dla Windows automatycznie sprawdza i aktualizuje Microsoft Visual C++ Redistributable (\`14.40+\`). W razie potrzeby zainstaluj go ręcznie za pomocą [vc_redist.x64.exe](https://aka.ms/vs/17/release/vc_redist.x64.exe).\r
`;export{a as default};
