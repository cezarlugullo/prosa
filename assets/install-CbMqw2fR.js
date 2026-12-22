const a=`<!-- source: 344b8edd7166 -->\r
\r
# Przewodnik instalacji i konfiguracji\r
\r
## Czego potrzebujesz\r
\r
- **Windows:** Windows 10 lub 11, 64-bitowy. Pobierz \`Prosa-setup.exe\` ze [strony wydań](https://github.com/cezarlugullo/prosa/releases/latest).\r
- **macOS:** macOS 14.6 lub nowszy. Pobierz plik \`.dmg\` dla swojego układu (Apple Silicon lub Intel) ze [strony wydań](https://github.com/cezarlugullo/prosa/releases/latest). Jeśli macOS zablokuje pierwsze otwarcie, przejdź do **Ustawienia systemowe → Prywatność i ochrona** i kliknij **Otwórz mimo to**.\r
- **Linux:** wkrótce.\r
- **Komputer:** wystarczy dowolny nowszy komputer. Z kartą graficzną NVIDIA lub AMD transkrypcja jest znacznie szybsza.\r
\r
Instalator nie ma jeszcze certyfikatu Microsoft, dlatego przy jego otwarciu system Windows pokazuje komunikat **„System Windows ochronił ten komputer”**. Kliknij **Więcej informacji**, a następnie **Uruchom mimo to**.\r
\r
## Pierwsze kroki\r
\r
1. **Zainstaluj i wybierz model transkrypcji:** przy pierwszym uruchomieniu Prosa pomoże Ci pobrać model, który zamienia mowę na tekst. Model zostaje na Twoim komputerze.\r
2. **Połącz kalendarz (opcjonalnie):** otwórz **Ustawienia → Kalendarz** i połącz Google Calendar, żeby widzieć najbliższe spotkania w **Następne** razem z tym, co poprzednio zostało do zrobienia.\r
3. **Rób notatki na spotkaniu:** kliknij **+ Nowa notatka** (albo spotkanie wykryte przez Prosa). Zapisuj ważne punkty w **Moje notatki**, a Prosa w tym czasie nagrywa Twój mikrofon i dźwięk z komputera. Potem dostaniesz podsumowanie, w którym przy każdym fragmencie widać minutę, w której padł (\`[mm:ss]\`), więc możesz to sprawdzić.\r
4. **Pytaj o spotkanie:** w dowolnej notatce lub na karcie **Chat** zadaj pytanie albo wpisz \`/\`, żeby skorzystać z gotowych skrótów: e-mail z ustaleniami, podsumowanie dla szefa, lista zadań albo własny skrót.\r
\r
## Użyj AI, które działa na Twoim komputerze (Ollama)\r
\r
Do podsumowań i czatu bez wysyłania czegokolwiek do internetu:\r
\r
1. Pobierz i zainstaluj Ollama ze strony https://ollama.com.\r
2. Pobierz model w terminalu:\r
\r
\`\`\`console\r
ollama run llama3.1\r
\`\`\`\r
\r
3. W **Prosa → Ustawienia → Konektory / AI** wybierz **Ollama** i sprawdź pokazany adres. Podsumowania, czat i skróty \`/\` będą wtedy działać w całości na Twoim komputerze.\r
\r
## Nagrywaj na telefonie\r
\r
Nagrywaj rozmowy z dala od biurka i wysyłaj je prosto na komputer, bez przechodzenia przez chmurę:\r
\r
1. Na komputerze otwórz **Prosa → Ustawienia → Telefon**.\r
2. Zeskanuj kod QR telefonem, żeby otworzyć **Prosa Phone**, które możesz zainstalować jak aplikację.\r
3. Nagrania zrobione na telefonie trafiają szyfrowanym połączeniem prosto do Prosa na Twoim komputerze.\r
\r
## Dyktuj w dowolnym programie\r
\r
Ustaw skrót w **Ustawienia → Skróty / Dyktowanie**. Naciśnij go w dowolnym programie i mów: gdy mówisz, pojawia się mały pływający przycisk, a tekst wpisuje się tam, gdzie jest Twój kursor.\r
\r
## Linki, które instalują model jednym kliknięciem\r
\r
Prosa otwiera linki \`prosa://\`, dzięki czemu pobieranie modelu może ruszyć prosto w aplikacji:\r
\r
\`\`\`text\r
prosa://download/?url=https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin\r
\`\`\`\r
\r
## Jeśli Prosa nie otwiera się w Windows\r
\r
Instalator sprawdza i aktualizuje Microsoft Visual C++ Redistributable (\`14.40+\`), którego Prosa potrzebuje. Jeśli nadal go brakuje, zainstaluj [vc_redist.x64.exe](https://aka.ms/vs/17/release/vc_redist.x64.exe).\r
`;export{a as default};
