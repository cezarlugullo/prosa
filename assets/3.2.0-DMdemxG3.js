const a=`---\r
version: 3.2.0\r
date: 2026-09-04\r
title: "Asystent AI: streszczenia na żywo i transkrypt, który można pytać"\r
source: 6db9db9685a4\r
---\r
\r
## New\r
\r
- ✨ **Asystent AI** — Ustawienia → Asystent AI pozwala ustawić połączenie raz (Ollama, kompatybilne z OpenAI lub Claude) i przyciskiem Testuj sprawdzić w jednej linii, czy klucz i serwer działają. Streszczenia i porządkowanie dyktowania to teraz osobne zadania, każde z własnym przełącznikiem, gotowymi ustawieniami i stroną promptu, więc dopracowanie promptu do notatek ze spotkań nigdy nie zmienia tego, co dyktowanie robi ze zdaniem\r
- 💬 **Zapytaj o ten transkrypt** — pole pod streszczeniem odpowiada na pytania na podstawie samego transkryptu ("Co ustalono w sprawie budżetu?"), pokazuje odpowiedź na żywo w miarę pisania i zachowuje wątek w projekcie, więc jest tam jeszcze za miesiąc\r
- 🧩 **Gotowe prompty i symbole zastępcze** — zacznij od Streszczenia, Notatek ze spotkania, TL;DR, Tłumaczenia lub Przepisania jako artykuł, i użyj \`{transcript}\`, \`{language}\` oraz \`{speakers}\` we własnym prompcie. Dyktowanie ma tryby Tylko interpunkcja, Formalny i Swobodny, z polem Wypróbuj, w którym widać, czym stanie się zdanie, zanim zaufasz temu przy prawdziwym tekście\r
\r
## Improved\r
\r
- 🌊 **Streszczenia pojawiają się na żywo** — tekst wyświetla się w miarę jak model go pisze, a zakładka Streszczenie otwiera się sama, gdy streszczenie się zaczyna\r
- 📚 **Długie nagrania** — transkrypt zbyt długi dla kontekstu modelu jest streszczany fragmentami, a potem w całości, z licznikiem części, zamiast zostać uciętym\r
- 🎙️ **Porządkowanie dyktowania** — działa na własnym prompcie, a jeśli model zawiedzie, surowe słowa i tak zostają wpisane lub skopiowane\r
\r
## Fixed\r
\r
- 🔁 **Dyktowanie korzystało z promptu streszczenia** — podyktowany tekst był wysyłany przez to, co mówił prompt streszczenia, przez co zdanie zamieniało się w notatki ze spotkania. Każde zadanie ma teraz własny prompt\r
- 🔑 **Ustawienia zostają zachowane** — stare ustawienia AI (klucz, model, prompt) są migrowane przy pierwszym uruchomieniu; nie trzeba niczego wpisywać ponownie\r
`;export{a as default};
