const e=`---\r
version: 3.1.6\r
date: 2026-08-28\r
title: "Desplázate por una transcripción mientras se sigue escribiendo"\r
source: 26448db6dadc\r
---\r
\r
## Improved\r
\r
- 📜 **Desplázate por una transcripción mientras se sigue escribiendo** — seguir el texto en vivo era imposible de escapar: desplazarse hacia arriba, o hacer clic en una línea para reproducirla, te regresaba de inmediato al final en el siguiente segmento. La entrega de control al lector dependía de un evento de desplazamiento que se ignoraba durante 700 ms después de cualquier desplazamiento que hiciera el propio Prosa, y cada segmento que llegaba reiniciaba esa ventana, así que durante una transcripción real nunca se cerraba. Ahora seguir el texto termina con los gestos que tú realmente haces —rueda del mouse, panel táctil, barra de desplazamiento, Re Pág— y se retoma cuando vuelves a desplazarte hasta el final\r
\r
## Fixed\r
\r
- 🎥 **La detección de Google Meet pide el permiso que necesita** — mencionado en las notas de 3.1.5, pero el cambio llegó justo después de esa etiqueta; esta es la primera compilación que lo tiene. Leer el título de la ventana de un navegador requiere Grabación de pantalla en macOS, y Prosa lo verificaba sin pedirlo nunca. Ahora lo solicita una vez y enlaza directo al panel de configuración si lo rechazas. Zoom y Teams nunca lo necesitaron\r
`;export{e as default};
