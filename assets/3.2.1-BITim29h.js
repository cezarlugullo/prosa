const a=`---\r
version: 3.2.1\r
date: 2026-09-04\r
title: "Las Mac Intel anteriores a 2013 vuelven a transcribir"\r
source: 64bdeb29fbb3\r
---\r
\r
## New\r
\r
- 🧮 **Conjunto de instrucciones de la CPU** — Configuración → Avanzado → Procesador te deja elegir Automático, AVX2 o Básico (AVX) para la compilación de CPU del motor. Automático sigue lo que soporta el procesador; Básico es la opción a elegir si la transcripción llega a fallar con una instrucción ilegal\r
\r
## Fixed\r
\r
- 💥 **Instrucción ilegal en Mac Intel antiguas** — el motor de macOS Intel se compilaba para la CPU de la máquina que lo construía, así que una Mac Intel anterior a Haswell (2013) fallaba en cuanto se cargaba el modelo. macOS Intel ahora incluye las mismas dos compilaciones de CPU que Linux y Windows y elige la correcta al iniciar. Si la elección llegara a ser incorrecta, Prosa reinicia el motor con la compilación básica por su cuenta y lo recuerda. Gracias a @I-G-1-1 por el reporte y la salida de sysctl (#1499)\r
- 🔍 **Línea de AVX2 en los reportes de errores** — en Mac Intel siempre decía \`true\`; ahora es una verificación real\r
`;export{a as default};
