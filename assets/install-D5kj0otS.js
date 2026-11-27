const a=`<!-- source: 126fa5381bfe -->\r
\r
# Guía de instalación y configuración\r
\r
## Requisitos del sistema\r
\r
- **Windows:** Windows 10 u 11, de 64 bits. Descarga \`Prosa-setup.exe\` desde la [página de versiones](https://github.com/cezarlugullo/prosa/releases/latest).\r
- **macOS y Linux:** próximamente. Por ahora Prosa solo funciona en Windows.\r
- **Hardware:** Funciona con la CPU sin configurar nada y se acelera automáticamente en GPUs NVIDIA y AMD.\r
\r
El instalador todavía no tiene un certificado de Microsoft, así que Windows muestra **“Windows protegió su PC”** al abrirlo. Haz clic en **Más información** y luego en **Ejecutar de todas formas**.\r
\r
## Inicio rápido en Prosa\r
\r
1. **Instala y elige un modelo local:** En el primer inicio, Prosa te guía para descargar un modelo local de Whisper o Parakeet que se guarda por completo en tu disco.\r
2. **Conecta tu calendario (opcional):** Abre **Configuración → Calendario** para conectar Google Calendar y activar la sección **A continuación** y los resúmenes automáticos de contexto previos a cada reunión.\r
3. **Inicia una nota de reunión híbrida:** Haz clic en **+ Nueva nota** (o únete a una llamada detectada). Anota puntos en **Mis notas** mientras Prosa captura el micrófono y el audio del sistema y genera resúmenes estructurados con citas \`[mm:ss]\` en las que puedes hacer clic.\r
4. **Usa el chat de la reunión y las recetas con barra (\`/\`):** En cualquier nota o en la pestaña **Chat**, escribe \`/\` para generar al instante correos de seguimiento, resúmenes ejecutivos, listas de acciones o tus propios prompts.\r
\r
## Resumen y chat con IA local mediante Ollama\r
\r
1. Descarga e instala Ollama desde https://ollama.com.\r
2. Descarga un modelo local en tu terminal:\r
\r
\`\`\`console\r
ollama run llama3.1\r
\`\`\`\r
\r
3. Abre **Prosa → Configuración → Conectores / IA**, selecciona **Ollama** y verifica el endpoint local. Los resúmenes, el chat de la reunión y las recetas con \`/\` funcionarán 100% sin conexión en tu equipo.\r
\r
## Prosa Phone (traspaso móvil P2P cifrado)\r
\r
Graba conversaciones lejos de tu escritorio y sincronízalas directamente con tu computadora, sin almacenamiento en la nube:\r
\r
1. Abre **Prosa → Configuración → Celular** en tu escritorio.\r
2. Escanea el código QR de emparejamiento con tu teléfono para abrir **Prosa Phone** (PWA instalable).\r
3. Las grabaciones hechas en tu teléfono se transfieren por un enlace cifrado de igual a igual (\`iroh\`) directamente a la bandeja de entrada de tu escritorio.\r
\r
## Dictado global por voz y píldora flotante\r
\r
Configura tu atajo global en **Configuración → Atajos / Dictado**. Presiona el atajo en cualquier parte de tu sistema para dictar con la discreta píldora flotante de Prosa, usando modelos de streaming como **Parakeet TDT 0.6B v3**.\r
\r
## Enlaces profundos para instalar modelos con un clic\r
\r
Prosa registra el protocolo \`prosa://\` para que puedas abrir descargas de modelos directamente dentro de la app:\r
\r
\`\`\`text\r
prosa://download/?url=https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin\r
\`\`\`\r
\r
## Runtime de VC++ en Windows\r
\r
El instalador NSIS de Windows verifica y actualiza automáticamente Microsoft Visual C++ Redistributable (\`14.40+\`). Si lo necesitas de forma manual, instala [vc_redist.x64.exe](https://aka.ms/vs/17/release/vc_redist.x64.exe).\r
`;export{a as default};
