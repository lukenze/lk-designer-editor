---
name: render-pipeline
description: Cria, renderiza e exporta artes gráficas a partir de HTML/CSS/SVG com Playwright/Chromium, em PNG/JPG no tamanho exato de cada formato, gerando também folha de conferência e prévias de recorte. Use sempre que for produzir, exportar ou reexportar qualquer peça (post, carrossel, Story, capa, banner, thumbnail, criativo de anúncio).
---

# Pipeline de render

**Estrutura do projeto:** `/home/user/design/<cliente>/<AAAA-MM-DD>_<tema>/`, com as pastas `fonte/`, `export/` e `previa/`.

## 1. Montar a fonte
- **Ponto de partida:** copie `templates/base.html` para `fonte/pecas.html`.
- **Prancheta:** cada peça é um `<section class="art" id="…" data-format="<chave de social-formats>" data-name="<arquivo>">`.
- **Marca do cliente:** troque os tokens em `:root` (cores e fontes).
  - Fontes da LK: `/home/user/lk/assets/fonts/`. A Inter já está instalada no sistema.
  - Logos ficam no kit do cliente em `/home/user/design/_marcas/<cliente>/`.
- **Elementos gráficos:** prefira SVG inline (vetor nítido em qualquer escala).
  - Gradientes, luz e grão: CSS e filtros SVG.
  - Texturas: `/home/user/lk/assets/grain.png`, com `mix-blend-mode:overlay`.
- **Cenas geradas por JS:** coloque `data-wait` no `<body>` e, no fim do script, `document.body.dataset.ready=1`.

## 2. Renderizar
```bash
node /home/user/.claude/skills/render-pipeline/scripts/render.js fonte/pecas.html --out export
```
Opções: `--scale 2` (retina ou impressão), `--jpg` (fotos pesadas), `--only id1,id2` (reexportar só algumas), `--sel ".art"`.
Se o comando terminar com `AVISOS` (fonte ou imagem não carregou, erro de JS), corrija antes de seguir.

## 3. Prévias
```bash
P=/home/user/lk_env/bin/python; S=/home/user/.claude/skills/render-pipeline/scripts
$P $S/preview.py sheet previa/folha.png export/*.png          # folha para revisar tudo de uma vez
$P $S/preview.py crops export/capa.png ig_reel_cover previa/   # recortes de plataforma e áreas proibidas marcadas
```

## 4. Revisar e entregar
- **Revisão:** abra a folha e cada PNG com a ferramenta **Read**, e rode a skill `design-qc`. Só depois entregue.
- **Entrega ao usuário:** use `SendUserFile` com os arquivos de `export/`, um por peça.
- **Versões:** nunca sobrescreva uma entrega aprovada; nova rodada usa `_v2` no `data-name`.

## Exemplos prontos (reaproveite as soluções)
- **Carrossel e Stories LK:** `/home/user/lk/conteudo_social/2026-11-18_trafego_sem_estrategia/fonte/pecas.html`
- **Cena ilustrada em código** (céu de pôr do sol, palmeiras, fachada em perspectiva, interface de jogo, minimapa): `/home/user/lk/conteudo_social/2026-11-18_gta6_marketing/fonte/missao.js`
- **Logo com neon, avatar e banner:** `/home/user/lk/identidade_perfis/fonte/perfis.html`
