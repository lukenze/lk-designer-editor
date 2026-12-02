# Testes do motor v3 (02/12/2026)
- `poc_v3.html` + `poc_render.js`: Three.js (material físico, RoomEnvironment) + palavras entrando com foco, renderizado por tempo `renderAt(t)`.
- `node poc_render.js 1` → sem desfoque de movimento (0,33 s/quadro em 1080×1920).
- `node poc_render.js 4` → 4 subquadros por quadro + média `tmix` (1,14 s/quadro).
- `mb_comparacao.png`: quadro igual sem (esq.) e com (dir.) desfoque de movimento.
Teste técnico apenas, não é peça de entrega.
