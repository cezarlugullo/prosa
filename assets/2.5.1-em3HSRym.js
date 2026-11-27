const r=`---\r
version: 2.5.1\r
date: 2024-08-29\r
title: "Nombres de archivo de grabación mejorados para una mejor organización"\r
source: 84c1178d871c\r
---\r
\r
## New\r
\r
- 📜 Los archivos de documentación se guardan por defecto en la carpeta \`docs\`\r
- 🌐 Se agregó soporte para idiomas especiales en modelos especiales según el patrón del nombre de archivo del modelo\r
- 🚀 Se agregó soporte para Vulkan SDK en CPUs más antiguas\r
\r
## Improved\r
\r
- 🎤 Nombres de archivo de grabación mejorados para una mejor organización\r
- 🔄 Normalizar el audio antes de transcribir para mejorar la precisión\r
- 🛠️ Registros mejorados para una mejor depuración y seguimiento de problemas\r
\r
## Fixed\r
\r
- 🔧 Se actualizó Tauri y se corrigieron varios problemas de paquetes\r
- 🔧 Corrección (Windows): mostrar los errores de whisper.cpp correctamente en Windows redirigiendo stdout/stderr / experimental\r
- 🔧 Corrección (Windows): se incluyen las DLL del runtime de Vulkan\r
- 🔧 Corrección (Linux): se agregan los paquetes deb del runtime de Vulkan\r
`;export{r as default};
