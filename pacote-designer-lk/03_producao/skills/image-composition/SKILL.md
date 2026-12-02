---
name: image-composition
description: Composição, integração, tratamento e manipulação de imagens para peças gráficas — recorte de fundo, encaixe de produto/pessoa em cenário, harmonização de cor, sombra, color grading, duotone, acabamento (grão, vinheta, nitidez) e montagem final em HTML/SVG. Use quando a arte envolver fotos ou imagens fornecidas pelo cliente, mockups, produtos de e-commerce, ou ilustração/cena construída em código.
---

# Composição e tratamento de imagens

Ferramentas: `scripts/imgtools.py` (Pillow, OpenCV, NumPy), ImageMagick, e HTML/CSS/SVG para montar a peça.
```bash
I="/home/user/lk_env/bin/python /home/user/.claude/skills/image-composition/scripts/imgtools.py"
$I info foto.jpg                                       # tamanho, cor média, alerta de resolução
$I cover foto.jpg fundo.png 1080 1350 --fy 0.35        # enquadrar no formato pelo ponto focal
$I cutout produto.jpg produto.png 120 80 980 1100      # recortar o objeto (retângulo em volta dele)
$I shadow produto.png produto_sombra.png --dy 24 --blur 30
$I place fundo.png produto_sombra.png comp.png 300 420 --match 0.5   # encaixar e harmonizar a cor
$I grade comp.png comp_g.png --contrast 1.08 --sat 0.92 --split 0.6 --shadows "#0B1F3A" --highlights "#FFD9B0"
$I finish comp_g.png final.png --vignette 0.3 --grain 0.03
```
O resultado tratado entra no HTML como `<img>` ou `background`, e o texto e os elementos de marca ficam por cima, em HTML/SVG nítido.

## Regras de integração (o que faz parecer real e profissional)
- **Luz única:** sombra, brilho e cor do objeto seguem a fonte de luz do fundo. Sem sombra de contato, o objeto "flutua".
- **Cor harmonizada:** use `place --match` e um grade final comum à peça inteira. Ele "cola" as camadas.
- **Perspectiva e escala coerentes:** horizonte e pontos de fuga do fundo valem para o objeto.
- **Resolução:** não amplie fotos além de ~115 % (o `cover` avisa). Imagem pequena demais é para pedir outra ao cliente.
- **Recorte (GrabCut):** é bom para produto e contorno definido. Cabelo e transparências pedem revisão no zoom com Read. Se não ficar limpo, prefira enquadrar a foto inteira com máscara ou forma.
- **Duotone e grade nas cores da marca** unificam fotos de fontes diferentes num carrossel.

## Sem foto do cliente?
- **Não existe gerador de imagem.** Não simule fotos realistas de pessoas, produtos ou lugares como se fossem reais.
- **Caminhos:**
  - ilustração vetorial ou cena em código (céu, cidade, arquitetura, padrões, interfaces), reaproveitando `/home/user/lk/conteudo_social/2026-11-18_gta6_marketing/fonte/missao.js`;
  - tipografia forte como protagonista;
  - pedir as fotos ao cliente.
- **Pessoas desenhadas à mão em código ficam amadoras.** Evite pessoas como protagonista em ilustração por código. Prefira silhueta, recorte de foto fornecida ou composição sem figura humana.

## Direitos
Só use imagens fornecidas pelo cliente ou criadas na própria peça. Nunca personagens, logos ou artes de terceiros.
