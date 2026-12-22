const a=`<!-- source: 344b8edd7166 -->\r
\r
# Guía de instalación y configuración\r
\r
## Qué necesitas\r
\r
- **Windows:** Windows 10 u 11, de 64 bits. Descarga \`Prosa-setup.exe\` desde la [página de versiones](https://github.com/cezarlugullo/prosa/releases/latest).\r
- **macOS:** macOS 14.6 o posterior. Descarga el \`.dmg\` de tu chip (Apple Silicon o Intel) desde la [página de versiones](https://github.com/cezarlugullo/prosa/releases/latest). La primera vez, si macOS lo bloquea, abre **Configuración del Sistema → Privacidad y seguridad** y haz clic en **Abrir de todos modos**.\r
- **Linux:** próximamente.\r
- **Computadora:** sirve cualquier PC reciente. Con una tarjeta gráfica NVIDIA o AMD, la transcripción es mucho más rápida.\r
\r
El instalador todavía no tiene un certificado de Microsoft, así que Windows muestra **“Windows protegió su PC”** al abrirlo. Haz clic en **Más información** y luego en **Ejecutar de todas formas**.\r
\r
## Primeros pasos\r
\r
1. **Instala y elige un modelo de transcripción:** la primera vez que abras Prosa, te ayuda a descargar un modelo que convierte la voz en texto. El modelo se queda en tu computadora.\r
2. **Conecta tu calendario (opcional):** abre **Configuración → Calendario** y conecta Google Calendar para ver tus próximas reuniones en **A continuación**, junto con lo que quedó pendiente la última vez.\r
3. **Toma notas en una reunión:** haz clic en **+ Nueva nota** (o en la reunión que Prosa detectó). Escribe lo importante en **Mis notas** mientras Prosa graba tu micrófono y el sonido de tu computadora. Después recibes un resumen en el que cada pasaje muestra el minuto en que se dijo (\`[mm:ss]\`), para que puedas comprobarlo.\r
4. **Pregunta sobre la reunión:** en cualquier nota o en la pestaña **Chat**, haz una pregunta o escribe \`/\` para ver atajos listos: correo de seguimiento, resumen para tu jefe, lista de tareas o uno tuyo.\r
\r
## Usa una IA que funciona en tu computadora (Ollama)\r
\r
Para tener resúmenes y chat sin enviar nada a internet:\r
\r
1. Descarga e instala Ollama desde https://ollama.com.\r
2. Descarga un modelo en tu terminal:\r
\r
\`\`\`console\r
ollama run llama3.1\r
\`\`\`\r
\r
3. En **Prosa → Configuración → Conectores / IA**, elige **Ollama** y revisa la dirección que aparece. Los resúmenes, el chat y los atajos con \`/\` funcionarán entonces por completo en tu computadora.\r
\r
## Graba con tu celular\r
\r
Graba conversaciones lejos de tu escritorio y envíalas directo a tu computadora, sin pasar por la nube:\r
\r
1. En la computadora, abre **Prosa → Configuración → Celular**.\r
2. Escanea el código QR con tu celular para abrir **Prosa Phone**, que puedes instalar como una app.\r
3. Las grabaciones hechas en el celular viajan por una conexión cifrada directo a Prosa en tu computadora.\r
\r
## Dicta en cualquier programa\r
\r
Define un atajo en **Configuración → Atajos / Dictado**. Presiónalo en cualquier programa y habla: mientras hablas aparece un botón flotante pequeño, y el texto se escribe donde está tu cursor.\r
\r
## Enlaces que instalan un modelo con un clic\r
\r
Prosa abre enlaces \`prosa://\`, así que la descarga de un modelo puede empezar directo dentro de la app:\r
\r
\`\`\`text\r
prosa://download/?url=https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin\r
\`\`\`\r
\r
## Si Prosa no abre en Windows\r
\r
El instalador revisa y actualiza Microsoft Visual C++ Redistributable (\`14.40+\`), que Prosa necesita. Si aun así falta, instala [vc_redist.x64.exe](https://aka.ms/vs/17/release/vc_redist.x64.exe).\r
`;export{a as default};
