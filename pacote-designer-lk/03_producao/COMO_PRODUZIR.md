# Como as peças são produzidas

## 1. Ferramentas e bibliotecas
| Ferramenta | Uso |
|---|---|
| **HTML/CSS/SVG/Canvas** | Toda a composição: layout, tipografia, ilustração vetorial, luz, gradiente e grão. |
| **Node 18+ e Playwright (Chromium headless)** | Renderiza cada prancheta em PNG no tamanho exato e captura os quadros de vídeo. |
| **Python 3** com Pillow, OpenCV, NumPy, SciPy e RapidOCR | Prévias, recortes, tratamento de imagem (`imgtools.py`) e conferência de texto por OCR. |
| **ImageMagick 6** | Conversões rápidas (PNG→JPG, redimensionar). |
| **FFmpeg** | Codificação H.264/AAC, multiplex, loudness (`ebur128`), folhas de quadros. |
| **librosa, soundfile** e **faster-whisper** (modelo `whisper-large-v3-turbo`) | Mixagem e transcrição da narração para QC. |
| **ElevenLabs** (plano Starter contratado pela LK) | Só a narração: voz Alex Pinhol, `eleven_multilingual_v2`, idioma pt. Chave em variável de ambiente ou no secret do ambiente, **nunca em arquivo**. |
| **Three.js 0.187 e GSAP 3.15** (`02_modelos/video/motor/vendor/`) | Motor de vídeo v3: 3D real, curvas profissionais, texto palavra por palavra e desenho do logo. |

**Não há** gerador de imagem por IA, GPU nem banco de fotos. Foto só entra se o cliente fornecer; o resto é ilustração e composição em código.
O cliente **reprovou o uso do OpenArt** para gerar as artes: tudo é feito em código.

## 2. Skills (método de trabalho, em `skills/`)
| Skill | Quando usar |
|---|---|
| `art-direction` | No início de toda peça: briefing, conceito, tom, paleta, composição e sinais de "parece template". |
| `graphic-design` | Na execução: margens, escala tipográfica, entrelinha, tracking, contraste e acabamento, com valores em CSS. |
| `social-formats` | Para definir o tamanho e as áreas seguras (`formats.json`). |
| `render-pipeline` | Para renderizar (`scripts/render.js`), fazer prévias (`scripts/preview.py`) e partir do `templates/base.html`. |
| `design-qc` | Antes de entregar: `scripts/qc.js` (área segura, texto cortado, fonte pequena, imagem quebrada) e `scripts/ocr_check.py` (texto do PNG contra a copy). |
| `image-composition` | Quando houver foto do cliente: `scripts/imgtools.py` (info, cover, grade, duotone, cutout, shadow, place, finish). |

> As skills foram escritas com os caminhos do ambiente original (`/home/user/...`). Veja a tabela de equivalência no `../LEIA-ME.md`.

## 3. Comandos (arte)
```bash
# variáveis (ajuste ao seu ambiente)
PK=/caminho/para/pacote-designer-lk
R=$PK/03_producao/skills/render-pipeline/scripts
Q=$PK/03_producao/skills/design-qc/scripts
PY=python3   # com Pillow/OpenCV/RapidOCR

# 1. renderizar todas as pranchetas do HTML (um PNG por <section class="art">)
node $R/render.js fonte/pecas.html --out export            # --scale 2 | --jpg | --only id1,id2

# 2. folha de conferência e recortes de plataforma
$PY $R/preview.py sheet previa/folha.png export/*.png
$PY $R/preview.py crops export/capa.png ig_reel_cover previa/

# 3. QC automático
node $Q/qc.js fonte/pecas.html                              # total_problemas deve ser 0 (ou justificado)
$PY $Q/ocr_check.py export/peca.png copy_esperada.txt       # uma linha da copy por linha

# 4. revisão visual: abrir cada PNG e a folha, olhar de verdade, corrigir e renderizar de novo
```
O body precisa de `data-wait` e o script tem que terminar com `document.fonts.ready.then(()=>document.body.dataset.ready=1)`.

## 4. Comandos (vídeo, motor atual)
```bash
cd $PK/02_modelos/video/motor
export LK_VIDEO_ROOT=/caminho/do/projeto/de/video   # pastas "03 - VOZES E NARRACOES", "04 - MUSICAS E EFEITOS", "07 - PROJETOS EDITAVEIS/timelines" e "renders_tmp"
# 1. narração (só depois do roteiro aprovado; gasta créditos)
python ../tts/elevenlabs_narracao.py definitiva alex_pinhol g1 g2 g3      # segmentos de versoes.py
# 2. timeline
LK_VOZ=elevenlabs LK_STRETCH=1.06 python make_timeline.py <versao>
# 3. montar o engine do Reel: engine2.html + hq_char.js/marca_moro.js + <reel>_scenes.js,
#    injetados antes de "// ───────────────────────── montagem" → engine_<versao>.html
# 4. quadros fixos para revisar
LK_ENGINE=engine_<versao>.html node render.js <timeline.json> st/s.png --still 0.5,5,10,20
# 5. render completo (destacado, pode levar de 5 a 25 min)
(LK_ENGINE=engine_<versao>.html setsid nohup node render.js <timeline.json> saida_9x16.mp4 > log.txt 2>&1 < /dev/null &)
# 6. mixagem com a trilha
LK_TMPDIR=<versao> python mix2.py <versao> "<trilha.mp3>" 0
# 7. multiplex
ffmpeg -i saida_9x16.mp4 -i mix_<versao>.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -ar 48000 -shortest -movflags +faststart FINAL.mp4
# 8. QC: ffprobe, ebur128 (-14 LUFS), decodificação completa, Whisper (qc_voz.py), folha de quadros a 1 fps revisada
ffmpeg -i FINAL.mp4 -vf "fps=1,scale=180:-1,tile=11x4" -frames:v 1 previa/reel_quadros.png
```
Padrão novo de vídeo (motor v3, 3D, desfoque de movimento por subquadros): `GUIA_PRODUCAO_AUDIOVISUAL_LK.md`.

## 5. Tamanhos e áreas seguras
| Formato | Tamanho | Área segura `[x0,y0,x1,y1]` | Observação |
|---|---|---|---|
| Feed Instagram (padrão) | **1080×1350** (4:5) | 60,60 → 1020,1290 | No grid do perfil, aparece cortado em 3:4 (laterais x 34–1046) |
| Feed quadrado | 1080×1080 | 60,60 → 1020,1020 | |
| Carrossel | 1080×1350 por slide | igual ao feed | **Um arquivo por slide** |
| Stories | **1080×1920** (9:16) | 60,250 → 1020,1580 | Topo (barra de progresso) e base (campo de resposta) livres. Figurinha nativa (enquete ou pergunta) em área vazia, por volta de y 1030–1380 |
| Reels (vídeo) | **1080×1920**, 30 fps | 60,250 → 1020,1580 | Legenda e CTA longe dos 420 px de baixo |
| **Capa de Reel** | **1080×1920** | título no miolo 1:1 (y 420–1500); o resto dentro do 3:4 (y 240–1680) | **Nunca 1080×1350**: o Instagram corta para 3:4 no perfil e 4:5 no feed. Conferir com `preview.py crops ... ig_reel_cover` |
| Foto de perfil | 1080×1080 | círculo central (216–864) | Tudo dentro do círculo |
| Capa WhatsApp Business | 1920×1080 | 200,110 → 1720,950 | Evitar o círculo da foto de perfil (centro 959,809, raio 345) |
| Meta Ads Story | 1080×1920 | 65,270 → 1015,1250 | Base livre de texto |
| YouTube thumb | 1280×720 | 50,40 → 1230,680 | Evitar o canto inferior direito (duração) |

## 6. Exportação
- **Imagens:** PNG 1x no tamanho exato (2x com `--scale 2` só para impressão ou retina). JPG só para foto pesada.
- **Vídeo:**
  - H.264 High, CRF 16, `yuv420p`, BT.709, 30 fps constantes, MP4 com `+faststart`;
  - AAC 320 kbps, 48 kHz, estéreo;
  - **−14 LUFS**, pico real ≤ −1,5 dBTP depois do AAC (mixar em −2,5);
  - duração de Reel normalmente entre 30 e 45 s.
- **Nomes:** `LK_<Tema>_<Peça>_<WxH>.png` ou o nome pedido no briefing (ex.: `story_01_problema.png`). Revisões levam `_v2`, `_v3`, e **nunca sobrescrevem** a entrega anterior.
- **Pastas de projeto:** `<cliente>/<AAAA-MM-DD>_<tema>/`, com `fonte/` (HTML editável), `export/` (finais) e `previa/` (folha e recortes).
