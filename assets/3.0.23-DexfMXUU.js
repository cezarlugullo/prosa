const e=`---\r
version: 3.0.23\r
date: 2026-07-15\r
title: "Se corrigió que Prosa y Sona permanecieran abiertos después de salir en Windows, lo cual podía mantener ocupada la memoria de la GPU y evitar que se volviera a abrir"\r
source: fdb412bf967c\r
---\r
\r
## New\r
\r
- 🧠 Se agregó un ajuste avanzado para descargar automáticamente los modelos de transcripción inactivos y liberar RAM/VRAM; configúralo en 0 para mantener los modelos cargados\r
- ⏱️ Se protegieron las subidas activas, el VAD, la diarización y las transcripciones largas de la descarga por inactividad — el tiempo de espera empieza solo después de que termina el procesamiento\r
- 🌍 Se agregaron traducciones para el ajuste de inactividad del modelo en todos los idiomas soportados\r
\r
## Improved\r
\r
- ⚡ Se mejoró la reutilización de modelos para que Sona evite recargar un modelo coincidente que ya está cargado\r
- 🔄 Se actualizó Sona a v0.3.5 con monitoreo del proceso padre en Windows y limpieza confiable de procesos hijos\r
\r
## Fixed\r
\r
- 🪟 Se corrigió que Prosa y Sona permanecieran abiertos después de salir en Windows, lo cual podía mantener ocupada la memoria de la GPU y evitar que se volviera a abrir\r
`;export{e as default};
