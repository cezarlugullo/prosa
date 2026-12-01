const e=`---\r
version: 3.2.2\r
date: 2026-09-05\r
title: "Tus celulares se quedan vinculados, y la app habla tu idioma en todos lados"\r
source: a6d3a6948979\r
---\r
\r
## New\r
\r
- 📱 **Los celulares se quedan vinculados** — Configuración → Celular muestra todos los celulares que has conectado, con el nombre que dieron y la fecha en que se vincularon. Cada uno tiene su propia credencial, así que revocar un celular que perdiste deja a los demás conectados. Revocar todos está ahí para cuando prefieras empezar de cero, y vincular te regresa a la página de Celular en vez de dejarte en un código\r
- 🌍 **Notas de la versión y documentación en tu idioma** — cada versión desde la 0.0.2, y las páginas de Instalación y Modelos, están traducidas a los 14 idiomas del sitio. Una entrada que nadie ha traducido todavía se queda en inglés en vez de mezclar dos idiomas en un mismo párrafo\r
- 🆕 **Novedades** — la versión al final de Configuración abre las notas de la versión que estás usando\r
\r
## Improved\r
\r
- 🧭 **Configuración se lee mejor** — encabezados de sección más claros, y las opciones de Whisper, el procesamiento de audio y la vinculación de celular tienen cada una su propia página en vez de un diálogo apilado sobre otro. Moverse entre secciones es instantáneo\r
- 🗣️ **La app misma está traducida por completo** — se completaron 123 cadenas que se quedaban en inglés en los 21 idiomas, desde la exportación automática hasta el Asistente de IA\r
- 🎬 **Salida del dictado** — íconos más claros de a dónde va el texto, y registrar un atajo ahora te dice si funcionó\r
- 🇮🇱 **Páginas de derecha a izquierda** — el hebreo se lee de derecha a izquierda en todas partes, mientras los bloques de código y las rutas de archivo se quedan de izquierda a derecha, como corresponde\r
\r
## Fixed\r
\r
- ⌨️ **Atajos obsoletos** — un atajo global que quedó registrado de una ejecución anterior se limpia al iniciar, así que la tecla que presionas es la que se activa\r
- 🎙️ **Transcripción desde el celular** — Silero VAD se resuelve correctamente para las grabaciones enviadas desde un celular\r
- 🔢 **Límites del decodificador** — se limitan a ocho tanto en la interfaz como en el motor, así que un valor alto ya no puede detener una transcripción\r
`;export{e as default};
