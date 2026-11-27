const r=`---\r
version: 3.0.7\r
date: 2026-02-08\r
title: "Soporte para archivos de audio mucho más grandes"\r
source: d772725605a2\r
---\r
\r
## New\r
\r
- 📁 Soporte para archivos de audio mucho más grandes (hasta 15GB, antes 1GB)\r
- 🔄 Carga de modelo más confiable con reintento automático ante fallos de conexión\r
- 🔒 Opción para deshabilitar la analítica anónima en Configuración\r
\r
## Improved\r
\r
- 🐧 Mejor detección del binario de sona en Linux (instalaciones de Arch, CachyOS, AUR)\r
\r
## Fixed\r
\r
- 🛡️ Mensaje de error claro cuando no hay modelo seleccionado en lugar de una falla críptica\r
- 🔍 Se mejoraron los diagnósticos de error para resolver problemas más rápido\r
`;export{r as default};
