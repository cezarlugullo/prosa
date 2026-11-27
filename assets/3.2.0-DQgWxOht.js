const e=`---\r
version: 3.2.0\r
date: 2026-09-04\r
title: "Asistente de IA: resúmenes en streaming y una transcripción que puedes preguntar"\r
source: 6db9db9685a4\r
---\r
\r
## New\r
\r
- ✨ **Asistente de IA** — Configuración → Asistente de IA configura la conexión una sola vez (Ollama, compatible con OpenAI, o Claude) con un botón de Prueba que dice en una línea si la clave y el servidor funcionan. Los resúmenes y la limpieza del dictado ahora son tareas separadas, cada una con su propio interruptor, preajustes y página de prompt, así que ajustar tu prompt de notas de la junta nunca cambia lo que el dictado le hace a una oración\r
- 💬 **Pregunta sobre esta transcripción** — un cuadro debajo del resumen responde preguntas a partir de la propia transcripción ("¿Qué se decidió sobre el presupuesto?"), muestra la respuesta en streaming y guarda el hilo en el proyecto, así que sigue ahí el mes que viene\r
- 🧩 **Preajustes y marcadores de prompt** — empieza desde Resumen, Notas de la junta, TL;DR, Traducir o Reescribir como artículo, y usa \`{transcript}\`, \`{language}\` y \`{speakers}\` en tu propio prompt. El dictado tiene Solo puntuación, Formal y Casual, con un cuadro de Probar para ver en qué se convierte una oración antes de confiarle palabras reales\r
\r
## Improved\r
\r
- 🌊 **Los resúmenes llegan en streaming** — el texto aparece a medida que el modelo lo escribe, y la pestaña de Resumen se abre sola cuando empieza un resumen\r
- 📚 **Grabaciones largas** — una transcripción demasiado larga para el contexto del modelo se resume por partes y luego como un todo, con un contador de partes, en lugar de cortarse\r
- 🎙️ **Limpieza del dictado** — corre su propia instrucción, y si el modelo falla, las palabras sin procesar de todas formas se escriben o copian\r
\r
## Fixed\r
\r
- 🔁 **El dictado corría el prompt del resumen** — el texto dictado se enviaba con lo que dijera el prompt del resumen, lo que convertía una oración en notas de la junta. Ahora cada tarea tiene su propio prompt\r
- 🔑 **La configuración se conserva** — la configuración de IA anterior (clave, modelo, prompt) se migra en el primer inicio; no hace falta ingresar nada de nuevo\r
`;export{e as default};
