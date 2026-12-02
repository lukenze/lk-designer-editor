# Modelos (templates) de arte e de vídeo

Todos os modelos de arte são **HTML/CSS/SVG**. Cada prancheta é uma
`<section class="art" id="..." data-format="..." data-name="...">`, e o `render.js` exporta cada prancheta em um PNG com o nome de `data-name`.
Os modelos apontam para `../../../assets/` (fontes, logos e textura do pacote) e já foram testados renderizando a partir desta pasta.

> Para usar: **copie a pasta do modelo** para o projeto novo (`<cliente>/<AAAA-MM-DD>_<tema>/fonte/`), ajuste os caminhos de `assets/` se mudar a profundidade, troque os textos e renderize. Nunca edite o modelo original.

## Arte

| Pasta | Peças que gera | Para que serve |
|---|---|---|
| `00_base/` | 1 prancheta de feed vazia | Ponto de partida limpo: tokens, fontes, grão e estrutura de prancheta. Use quando nenhum outro modelo servir. |
| `01_feed_story_frase_impacto/` | Feed 1080×1350 + Story 1080×1920 com enquete | **Frase de posicionamento** ("Marketing não deveria ser uma aposta"), com trajetória de dados conectando etapas. Bom para posts institucionais de autoridade. |
| `02_carrossel_educativo/` | Carrossel de 5 slides (capa, 3 sinais, conclusão) + Story com enquete | **Conteúdo educativo em lista**: capa com título dominante e número grande ao fundo, slides numerados (01/02/03), cada um com uma visualização própria (desconexão investimento→vendas, volume de pontos x oportunidades, tentativa e erro). Paginação `02 / 05`. O QC acusa 4 avisos esperados: os números decorativos gigantes ("3", "01" a "03") vazam pela borda de propósito. |
| `03_capa_reel_story_repost/` | Capa do Reel 1080×1920, 5 quadros-chave do Reel, Story com enquete, **moldura de repost do Reel** | Pacote de apoio a um Reel: capa, storyboard em quadros-chave para aprovar antes de animar, Story de interação e moldura para repostar o Reel nos Stories ("toque para assistir"). |
| `04_capa_reel_9x16/` | Capa do Reel 1080×1920 | Capa de Reel tipográfica ("Mais leads ≠ mais vendas"), com conteúdo no miolo seguro. |
| `05_capa_story_hq_personagem/` | Capa 1080×1350 + Story com enquete | **Estilo HQ**: quadro de quadrinho com personagem original (empresário, `hq_char.js`), notificações e onomatopeia. Para Reels narrativos em HQ. |
| `06_capa_story_marca_ficticia/` | Capa de feed 1080×1350, **capa de Reel 1080×1920 v2** (`capa_reel_v2.html`) e Story de pergunta | HQ com personagem consumidora (`marca_moro.js`) e **marca fictícia "moro café"** (para falar de branding sem usar marcas reais). O `capa_reel_v2.html` é o **modelo correto de capa de Reel**: 9:16 com título e personagem no miolo, testado nos recortes 3:4 e 4:5. |
| `07_stories_sequencia_3/` | 3 Stories em sequência narrativa | Sequência **problema → explicação → chamada para o próximo Story** (repost do Reel): muro de anúncios genéricos em perspectiva, três pilares com ícones, marca acesa entre formas apagadas e chamada "VEJA NO PRÓXIMO STORY →". |
| `08_perfis_instagram_whatsapp/` | Avatar 1080×1080 + banner do WhatsApp 1920×1080 | **Identidade de perfil**: símbolo com azul mais elétrico para o Instagram e banner do WhatsApp Business já posicionado para não colidir com o círculo da foto de perfil. |

### Bibliotecas de desenho (JS)
- `hq_char.js` (pastas 05 e 06): `emp(expr, opções)` desenha o empresário original; também traz `fone()`, `notif()`, `speed()` (linhas de velocidade) e `HQDEFS` (padrões de retícula).
- `marca_moro.js` (pasta 06): `cons(expr, opções)` desenha a consumidora original. `moroSym()` e `moroLogo()` são a marca fictícia.

## Vídeo (`video/`)

Motor próprio em HTML: cada quadro é calculado em função do tempo (`renderAt(t)`), capturado pelo Chromium e codificado no FFmpeg. O render é determinístico (sempre igual).

| Arquivo | Para que serve |
|---|---|
| `motor/engine2.html` | **Motor base**: fundo vivo (glow, feixe, chão, grão), legendas palavra a palavra com destaque de palavras-chave, transições entre cenas (entrada e saída com profundidade e desfoque), flash de clímax e biblioteca de cenas. |
| `motor/*_scenes.js` | **Bibliotecas de cenas** de cada Reel produzido, reaproveitáveis. `reel25_scenes.js`: tipografia cinética e fluxo de processo. `reelleads_scenes.js`: fluxo de leads e funil. `reelhq_scenes.js`: HQ, com painéis, personagem vivo, BANG, estrelas e balões. `reelmarca_scenes.js`: pontos de contato da marca, muro de marcas, "ser visto e ser lembrado". `lk009_scenes.js`: prova social com print anonimizado. **Os prints reais do cliente não estão no pacote, por confidencialidade.** |
| `motor/hq_char.js`, `motor/marca_moro.js` | Personagens usados pelas cenas de HQ. |
| `motor/versoes.py` | Roteiros: textos de narração por segmento (`SEG`) e versões (`VERSOES`: sequência, pausas, cenas, logo). Contém o conjunto `FONETICO`: segmentos em que "LK" vai para a voz como "éle cá". |
| `motor/make_timeline.py` | Monta a timeline (JSON) a partir das narrações com tempo por palavra. `LK_STRETCH` ajusta o ritmo. |
| `motor/render.js` | Renderiza: `LK_ENGINE=<engine>.html node render.js <timeline.json> <saida.mp4>`. Usa `--still t1,t2` para quadros fixos e `--mb` para desfoque de movimento. Também gera o JSON de *cues* (efeitos sonoros). |
| `motor/mix2.py` | Mixagem: voz, trilha (ducking), efeitos nos *cues*, clímax e fade; meta de −14 LUFS e pico real de −2,5 dBTP antes do AAC. |
| `motor/safecheck.js` | Confere se os elementos ficam dentro da área segura ao longo do vídeo. |
| `motor/produzir.py` | Orquestração em lote (render, mixagem e multiplex) das versões antigas. |
| `motor/vendor/` | **Motor v3**: Three.js 0.187 (3D) e GSAP 3.15 (+ CustomEase, SplitText, DrawSVG, MorphSVG, MotionPath). Ambos com licença gratuita para uso comercial. |
| `motor/testes/` | Prova de conceito do motor v3 (3D, palavras com foco, desfoque de movimento por subquadros) e medição de custo. |
| `tts/elevenlabs_narracao.py` | Narração ElevenLabs (voz **Alex Pinhol**, `eleven_multilingual_v2`, pt). A chave vem do ambiente, **nunca de arquivo**. |
| `tts/qc_voz.py` | Transcrição com Whisper para conferir a fala contra o roteiro. |
| `timelines_exemplo/reelmarca.json` | Exemplo de timeline (palavras com tempo, cenas). |

**Montagem de um engine por Reel:** `engine2.html`, com os scripts de personagem e o `<reel>_scenes.js` injetados antes do marcador `// ───────────────────────── montagem`, gera `engine_<reel>.html`. A receita está em `../03_producao/COMO_PRODUZIR.md`.

**Não incluídos de propósito:** trilhas e efeitos sonoros (Mixkit: baixar de novo na origem, sem redistribuir), narrações geradas, prints de clientes, o vídeo de referência de terceiros e as campanhas com imagem de terceiros (GTA).
