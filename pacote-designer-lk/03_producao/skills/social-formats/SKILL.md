---
name: social-formats
description: Dimensões, proporções e áreas seguras de peças gráficas para Instagram (feed, carrossel, Stories, capa de Reel, foto de perfil), Facebook, WhatsApp Business (capa e perfil), LinkedIn, YouTube (thumbnail), Meta Ads e e-commerce. Use sempre que for definir o tamanho de uma arte, posicionar texto longe de cortes e interfaces, ou montar prévias de recorte.
---

# Formatos e áreas seguras

A fonte de dados é `formats.json`, nesta pasta. O render (`render-pipeline`) e o QC (`design-qc`) leem esse arquivo.
Para usar, marque cada prancheta com `data-format="<chave>"`.

| Chave | Tamanho | Área segura para texto e elementos essenciais |
|---|---|---|
| `ig_feed` | 1080×1350 (4:5) | margem de 60 px em toda a volta; o grid do perfil recorta o centro em 3:4 (≈1012×1350) |
| `ig_square` | 1080×1080 | margem de 60 px |
| `ig_story` | 1080×1920 | y 250–1580 (topo: barra e nome; base: campo de resposta) · x 60–1020 |
| `ig_reel_cover` | 1080×1920 | título dentro do 1:1 central (y 420–1500); o resto dentro do 3:4 (y 240–1680) |
| `ig_profile` | 1080×1080 (exibido em círculo de 110–320 px) | símbolo com ≤60 % do diâmetro; sem texto pequeno |
| `meta_ads_story` | 1080×1920 | topo 14 % (270 px) e base 35 % (670 px) livres de texto; laterais 6 % *(guia da Meta para Reels: conferir a versão atual se o anúncio for crítico)* |
| `fb_feed` | 1080×1350 / 1080×1080 | margem de 60 px |
| `wa_business_cover` | 1920×1080 | **medido no app (Android, 2026-11):** área visível y≈94–958; a foto de perfil fica centralizada em (959, 809) com raio ≈330 → nada essencial nessa área; o botão "voltar" ocupa x<200, y 180–300 |
| `linkedin_post` | 1080×1350 / 1200×1200 | margem de 60 px |
| `yt_thumb` | 1280×720 | o canto inferior direito (≈180×60) leva o selo de duração |
| `ecom_produto` | 1200×1200, fundo branco, produto ocupando ≈80 % | *conferir as regras do marketplace específico antes de publicar* |

Regras:
- **Medidas:** sempre em px do arquivo final. Feed e Stories em 1x (1080 de largura); use 2x só quando o destino pedir (impressão, retina).
- **Carrossel:** um PNG por página. Nunca uma imagem com todas as páginas.
- **Story com enquete ou post compartilhado:** reserve a área vazia e descreva a posição na entrega. Não desenhe sticker falso.
- **Plataforma fora da tabela:** pesquise o tamanho atual antes de produzir e registre-o em `formats.json`.
