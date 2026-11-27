const n=`---\r
version: 3.1.10\r
date: 2026-09-04\r
title: "Správné přepisy na AMD grafice se staršími ovladači"\r
source: c6281e1c3321\r
---\r
\r
## Fixed\r
\r
- 🧩 **Žádný Vulkan runtime, žádný problém** — PC s Windows bez Vulkan loaderu (chybějící \`vulkan-1.dll\`, typické pro stroje bez nainstalovaného ovladače grafické karty) nedokázal vůbec spustit přepisovací engine. Engine teď loader otevře za běhu a jednoduše běží na CPU, když žádný není. Upstream: ggml-org/ggml#1614\r
- 🎯 **Správné přepisy na AMD grafice se staršími ovladači** — na některých AMD GPU se starším ovladačem Windows z roku 2020 (pozorováno na integrované grafice Radeon v notebooku s Ryzenem) GPU produkovalo nesmysly: osamocené "!" nebo náhodné znaky, zatímco CPU mělo pravdu. Ovladač ponechává GPU v enginu neklasifikované, a attention kernel pak žádal o šířku subgroup, kterou hardware neumí spustit. Sona 0.6.5 o ni žádá jen tam, kde ji ovladač může poskytnout, a GPU teď přepisuje správně, několikrát rychleji než CPU. Upstream oprava navržena do ggml (ggml-org/ggml#1619)\r
`;export{n as default};
