const e=`---\r
version: 3.0.6\r
date: 2026-02-07\r
title: "Sona sidecar"\r
source: 093b4ae2731e\r
---\r
\r
## New\r
\r
- 🔁 Transcripción más confiable con un flujo HTTP local (compatible con OpenAI, en streaming)\r
- 📡 Progreso en vivo + actualizaciones de segmentos mientras se transcribe\r
\r
## Improved\r
\r
- 🚀 Gran mejora de arquitectura: Prosa ahora usa un **Sona sidecar** en lugar de un proceso whisper dentro de la app\r
- 🧩 Se mejoró el soporte de línea de comandos (mejor detección de CLI y manejo de ffmpeg)\r
- ⚙️ Ahora puedes ver la dirección de la API local en Configuración\r
\r
## Fixed\r
\r
- 🧠 Mejor estabilidad y aislamiento (menos fallas, depuración más fácil)\r
- 🛠️ Compilaciones más estables en todas las plataformas (correcciones para Windows + Linux)\r
- 🕵️ Analítica anónima + mejor rastreo de errores (ayuda a detectar problemas más rápido)\r
`;export{e as default};
