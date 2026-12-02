# Pacote do Designer LK (LK Office)

Pacote de transferência do agente **Designer** da LK Performance Digital: marca, modelos, método de produção e o que o cliente aprova ou reprova.
Com ele, outro agente consegue receber um briefing e entregar uma arte no padrão já aprovado.

## Conteúdo
| Pasta | O que tem |
|---|---|
| `assets/` | Logos oficiais (PNG + SVG do símbolo), fontes Sora e Inter (OFL), textura `grain.png`. Todos os modelos apontam para cá. |
| `01_marca/` | `GUIA_DA_MARCA.md` (logo, cores, fontes, estilo, o que fazer e o que evitar), `logos/`, `lk_tokens.css`, `exemplos_aprovados/` |
| `02_modelos/` | `MODELOS.md` (catálogo), `arte/` (9 modelos HTML testados) e `video/` (motor de vídeo, cenas, TTS, mixagem) |
| `03_producao/` | `COMO_PRODUZIR.md` (ferramentas, comandos, tamanhos e exportação), `GUIA_PRODUCAO_AUDIOVISUAL_LK.md` (padrão de vídeo), `INSTRUCOES_DO_AGENTE_CLAUDE.md` (regras do agente) e `skills/` (as 6 skills) |
| `04_gosto_do_cliente/` | `APRENDIZADOS.md`: preferências, aprovações e reprovações do cliente |

## Leitura obrigatória antes da primeira peça (15 min)
1. `03_producao/INSTRUCOES_DO_AGENTE_CLAUDE.md`: papel, fluxo e **regras inegociáveis**.
2. `04_gosto_do_cliente/APRENDIZADOS.md`: o que agrada e o que já foi reprovado.
3. `01_marca/GUIA_DA_MARCA.md` e as imagens de `01_marca/exemplos_aprovados/`.
4. Se for vídeo: `03_producao/GUIA_PRODUCAO_AUDIOVISUAL_LK.md`.

## Preparar o ambiente (uma vez)
```bash
# Node 18+ e Playwright com Chromium
npm i -g playwright && npx playwright install chromium
# Python 3 com as bibliotecas de prévia e QC
pip install pillow opencv-python-headless numpy scipy rapidocr-onnxruntime
# Opcionais: ImageMagick e FFmpeg (vídeo/conversão); librosa, soundfile e faster-whisper (vídeo)
```
Para usar as skills como skills do agente, copie `03_producao/skills/*` para `~/.claude/skills/` (ou para `.claude/skills/` do projeto). Use `INSTRUCOES_DO_AGENTE_CLAUDE.md` como base do `CLAUDE.md`.

**Caminhos do ambiente original.** As skills e os guias citam `/home/user/...`. Equivalências:
| Original | Neste pacote |
|---|---|
| `/home/user/lk/assets/` e `/home/user/lk/assets/fonts/` | `assets/` |
| `/home/user/lk/identidade_perfis/LK_Monograma_vetor_oficial.svg` | `assets/LK_Monograma_vetor_oficial.svg` |
| `/home/user/.claude/skills/<skill>/` | `03_producao/skills/<skill>/` |
| `/home/user/lk_env/bin/python` | o seu `python3` com as bibliotecas acima |
| `/home/user/lk/video/07 - PROJETOS EDITAVEIS/engine/` | `02_modelos/video/motor/` (raiz configurável por `LK_VIDEO_ROOT`) |
| `/home/user/design/<cliente>/<data>_<tema>/` | a pasta de trabalho de projetos do seu escritório |

## Do briefing à arte entregue (passo a passo)

**1. Ler o briefing e fixar o escopo.**
- Liste as peças pedidas (formato, tamanho e quantidade) e entregue **exatamente** isso.
- Se for Reel, inclua a capa, mesmo que o briefing não peça.
- Pergunte só o que bloqueia de fato.

**2. Direção de arte** (skill `art-direction`).
- Uma ideia visual forte por peça e a hierarquia (título dominante, apoio curto, assinatura).
- Uma palavra-chave em azul.
- Confira `APRENDIZADOS.md` para não repetir o que foi reprovado nem um tema usado há pouco.

**3. Escolher o modelo de partida** (`02_modelos/MODELOS.md`).
| Pedido | Modelo |
|---|---|
| Post de frase ou posicionamento | `01_feed_story_frase_impacto` |
| Carrossel educativo | `02_carrossel_educativo` |
| Apoio a um Reel (capa, storyboard, enquete, moldura de repost) | `03_capa_reel_story_repost` |
| Capa de Reel | `06_capa_story_marca_ficticia/capa_reel_v2.html` (estrutura certa de 9:16) ou `04_capa_reel_9x16` |
| Sequência de Stories | `07_stories_sequencia_3` |
| Estilo HQ | `05` ou `06` |
| Perfil ou banner | `08` |
| Nenhum serve | `00_base` |

**4. Criar o projeto e copiar o modelo.**
```bash
PK=/caminho/para/pacote-designer-lk
J=projetos/lk/2026-12-10_meu_tema; mkdir -p $J/{fonte,export,previa}
cp $PK/02_modelos/arte/02_carrossel_educativo/pecas.html $J/fonte/pecas.html
ln -s $PK/assets $J/assets      # ou copie a pasta assets para o projeto
sed -i 's#\.\./\.\./\.\./assets/#../assets/#g' $J/fonte/pecas.html
```

**5. Executar** (skill `graphic-design`).
- Troque os textos pela copy do briefing **sem alterar uma vírgula**.
- Cada peça é uma `<section class="art" data-format="..." data-name="nome_do_arquivo">`.
- Use os formatos de `skills/social-formats/formats.json`.
- Não invente dados. Logo só pelos arquivos de `assets/`.

**6. Renderizar e gerar prévias.**
```bash
R=$PK/03_producao/skills/render-pipeline/scripts; Q=$PK/03_producao/skills/design-qc/scripts
node $R/render.js $J/fonte/pecas.html --out $J/export
python3 $R/preview.py sheet $J/previa/folha.png $J/export/*.png
python3 $R/preview.py crops $J/export/<capa>.png ig_reel_cover $J/previa/   # quando houver recorte de plataforma
```

**7. QC automático.**
```bash
node $Q/qc.js $J/fonte/pecas.html          # 0 problemas, ou só avisos justificados (ex.: texto decorativo)
python3 $Q/ocr_check.py $J/export/<peca>.png copy.txt
```

**8. Revisão visual (obrigatória).**
- **Abra cada PNG e a folha** e olhe de verdade:
  - textos cortados ou encostando na margem;
  - sobreposições e respiro;
  - área segura (Stories: nada importante acima de y 250 nem abaixo de y 1580);
  - legibilidade no tamanho de celular.
- Corrija no HTML e renderize de novo. Revisar o código não basta.

**9. Entregar.**
- Os arquivos de `export/` e as prévias de `previa/`.
- Um resumo curto em português: o que foi feito, decisões de arte e o que foi conferido.
- Revisões futuras recebem `_v2` e nunca sobrescrevem o anterior.

## Do briefing ao vídeo entregue (Reel 1080×1920)

> Leia antes `03_producao/GUIA_PRODUCAO_AUDIOVISUAL_LK.md`, o padrão obrigatório de linguagem, animação, áudio e QC.
> Comandos completos: `03_producao/COMO_PRODUZIR.md`, seção 4.

**1. Roteiro e aprovação.**
- Quebre a narração em frases curtas (uma ideia por frase) e marque a palavra-chave de cada uma.
- Em `motor/versoes.py`:
  - adicione os segmentos em `SEG`;
  - crie a versão em `VERSOES` (sequência, pausas, tipos de cena, duração do logo);
  - coloque em `FONETICO` os segmentos que dizem "LK", escrito como "éle cá".
- **Mostre o roteiro ao cliente antes de gerar a voz**, porque gera custo de créditos.

**2. Voz** (ElevenLabs, voz Alex Pinhol, pt-BR).
```bash
export ELEVENLABS_API_KEY=...        # pelo ambiente ou secret, nunca em arquivo
export LK_VIDEO_ROOT=/caminho/do/projeto_video   # com as pastas "03 - VOZES E NARRACOES", "04 - MUSICAS E EFEITOS", "07 - PROJETOS EDITAVEIS/{timelines,renders_tmp}"
python 02_modelos/video/tts/elevenlabs_narracao.py definitiva alex_pinhol <seg1> <seg2> ...
```

**3. Timeline.**
- Os tempos de cada palavra viram a timeline:
  ```bash
  LK_VOZ=elevenlabs LK_STRETCH=1.06 python 02_modelos/video/motor/make_timeline.py <versao>
  ```
- Mire 35 a 45 s.

**4. Cenas.**
- Crie `motor/<versao>_scenes.js`, a partir de uma biblioteca parecida (catálogo em `02_modelos/MODELOS.md`). Cada cena é uma função `B.<tipo>(sc)`, que devolve `{el, upd(t)}`:
  - tudo é calculado a partir do tempo `t`;
  - use `WT(seg, 'palavra')` para sincronizar com a fala;
  - use `cue(t, 'whoosh_soft', volume)` para os efeitos sonoros.
- Siga o guia:
  - texto como cena, com uma palavra-chave em azul;
  - movimento constante;
  - objeto que atravessa cenas;
  - transições com motivo;
  - final com o logo oficial e "Siga a LK Performance Digital".

**5. Montar o engine.**
- Junte `engine2.html` com os scripts de personagem (se houver) e o `<versao>_scenes.js`. Eles entram antes da linha `// ───────────────────────── montagem` e o resultado vira `engine_<versao>.html`.
- Para 3D, tipografia por GSAP e desfoque de movimento, use `motor/vendor/` (exemplo em `motor/testes/poc_v3.html`).

**6. Quadros-chave antes do render longo.**
- Rode:
  ```bash
  LK_ENGINE=engine_<versao>.html node render.js <timeline.json> st/s.png --still 0.5,4,8,12,...
  ```
- Abra cada PNG: composição, área segura (y 250–1580), nenhum segundo vazio. Corrija antes de seguir.

**7. Render, mixagem e multiplex.**
- Rode o render destacado (de 5 a 25 min).
- Depois a mixagem: `LK_TMPDIR=<versao> python mix2.py <versao> "<trilha licenciada>.mp3" 0`.
- Por fim, o multiplex com o `ffmpeg` (AAC 320k, `+faststart`).

**8. QC do vídeo.**
- `ffprobe`: 1080×1920, 30 fps, duração.
- `ebur128`: −14 LUFS e pico ≤ −1,5.
- Decodificação completa sem erro.
- Transcrição com Whisper (`tts/qc_voz.py`), que deve bater com o roteiro (e o "LK" em português).
- **Folha de quadros a 1 fps aberta e revisada.**

**9. Entregar.**
- O MP4, a **capa do Reel em 1080×1920** (título no miolo, recortes 3:4 e 4:5 conferidos) e, se pedido, o Story complementar.
- Junto, a folha de quadros e um resumo curto.

## Regras que não podem ser quebradas
- Nada inventado que pareça real: métricas, resultados, depoimentos, preços, selos ou prints.
- Logo e marca só por arquivo oficial; nunca redesenhar.
- Nada de personagens, logos ou interfaces de terceiros. Imagem de terceiros só se o cliente fornecer e assumir os direitos.
- Não misturar clientes. Não gastar nem contratar nada sem autorização. Credenciais só em variável de ambiente.

## Fora deste pacote (de propósito)
- Trilhas e efeitos sonoros (Mixkit): baixar na origem, conforme a licença.
- Narrações geradas e chave da ElevenLabs (o script lê `ELEVENLABS_API_KEY` do ambiente).
- Prints e dados de clientes.
- O vídeo de referência de terceiros e as artes com imagens de terceiros (campanha GTA).
- Material de outros clientes.
