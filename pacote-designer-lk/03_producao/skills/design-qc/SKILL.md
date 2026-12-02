---
name: design-qc
description: Revisão final de artes gráficas antes da entrega. Confere visualmente o PNG renderizado, texto (ortografia, cortes, legibilidade, fidelidade à copy), alinhamento, áreas seguras, tamanho do arquivo, marca, dados não comprovados e direitos de terceiros. Use em toda peça antes de dizer que está pronta, e sempre que o usuário pedir revisão ou apontar um erro visual.
---

# Revisão de qualidade (obrigatória antes de entregar)

## 1. Automático, em segundos
```bash
Q=/home/user/.claude/skills/design-qc/scripts
node $Q/qc.js fonte/pecas.html                                          # área segura, texto cortado ou estourado, fonte pequena, imagem/fonte não carregada, tamanho
/home/user/lk_env/bin/python $Q/ocr_check.py export/peca.png copy.txt   # texto visível no PNG × copy aprovada
```
O `qc.js` termina com o código 1 quando encontra problema. Resolva cada item ou justifique (por exemplo, um elemento decorativo que vaza de propósito).

## 2. Visual, com a ferramenta Read: sempre
Abra **cada PNG final** (ou a folha de `previa/`) e confira um por um:
- [ ] **Leitura em 1 segundo:** o título é o primeiro elemento lido? Existe um único ponto focal?
- [ ] **Texto:** ortografia e acentos em português, nada cortado, quebras de linha bonitas (sem palavra solitária na última linha) e acentos maiúsculos sem encostar na linha de cima.
- [ ] **Contraste:** o texto sobre imagem ou gradiente continua legível no celular. Simule a tela pequena reduzindo a imagem a ~400 px mentalmente.
- [ ] **Alinhamento:** margens consistentes, elementos alinhados ao grid, sem sobreposição acidental (palmeira atrás do letreiro, ícone sobre texto).
- [ ] **Áreas seguras e recortes da plataforma:** confira os recortes em `previa/`.
- [ ] **Marca:** logo oficial sem distorção, cores e fontes do cliente.
- [ ] **Veracidade:** nenhum número, depoimento, selo, preço ou "print real" sem comprovação.
- [ ] **Terceiros:** nenhum personagem, logo ou arte de outra empresa.
- [ ] **Acabamento:** sem serrilhado, sem imagem borrada por ampliação, sem banding forte e sem efeito exagerado.
- [ ] **Entrega:** formato, tamanho e quantidade iguais ao pedido, com um arquivo por peça.

## 3. Correção
Corrija, renderize de novo e **abra o PNG outra vez**. Repita até não haver pendência.
Na entrega, diga em uma linha o que foi conferido e o que ficou como ressalva, se houver.

## Erros que já aconteceram (não repetir)
- **Acento maiúsculo cortado** em texto com gradiente (`background-clip:text`) e entrelinha < 1: dê `padding-top` ao elemento.
- **Elemento decorativo na frente do letreiro ou do texto:** confira a sobreposição no PNG, não no código.
- **IDs SVG repetidos entre pranchetas** (`clipPath`, `gradient`): use IDs únicos por prancheta, senão a arte some ou fica errada.
- **Escala errada ao simular um print do usuário:** meça a largura real do arquivo antes de calcular as posições.
