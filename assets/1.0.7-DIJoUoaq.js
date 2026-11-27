const e=`---\r
version: 1.0.7\r
date: 2024-05-20\r
title: "Se corrigió el error de JS 'not a number' en la vista previa en tiempo real"\r
source: f9980f8a36d6\r
---\r
\r
## New\r
\r
- Se mejoró el diseño convirtiendo el nombre del archivo en el reproductor de audio en un enlace al pasar el cursor\r
- Muestra los registros en \`Windows\` ejecutando lo siguiente en \`cmd.exe\`:\r
- Se agregaron registros para verificar si la CPU soporta la instrucción \`f16c\`\r
- Se usa el crate \`showfile\` para abrir los archivos en estado seleccionado en el explorador de archivos\r
- Se agregó el binario de \`Nvidia\` (transcribe 1 hora en menos de 5 minutos)\r
\r
## Fixed\r
\r
- Se corrigió el error de JS 'not a number' en la vista previa en tiempo real (gracias a @Ifan24 por reportarlo)\r
- Se corrigió que al abrir configuración se mantiene el idioma de transcripción predeterminado en lugar de cambiarlo\r
- Se agregó un binario sin \`avx\` en caso de fallo en CPUs antiguas\r
`;export{e as default};
