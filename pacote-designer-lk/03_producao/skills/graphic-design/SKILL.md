---
name: graphic-design
description: Fundamentos avançados de design gráfico aplicados na execução — hierarquia, grid e layout, tipografia (escala, entrelinha, tracking, quebras), contraste e cor, espaço negativo, ritmo, alinhamento óptico e acabamento — com valores concretos em CSS. Use ao construir ou refinar qualquer layout e quando uma peça parecer genérica, poluída, sem hierarquia ou com tipografia fraca.
---

# Design gráfico: regras de execução

## Grid e margens (1080 px de largura)
- **Margem externa:** 84–96 px no feed e nos Stories da LK (no mínimo 60 px na área segura). Use o mesmo valor em todas as páginas de uma série.
- **Alinhamento:** à esquerda por padrão (leitura mais rápida). Centralize só peças curtas e simétricas, como capa, citação ou CTA.
- **Proximidade:** quanto mais próximos, mais relacionados. Espaço entre blocos ≥ 2× a entrelinha interna.
- **Alinhamento óptico:** títulos grandes com letras redondas ou diagonais (O, A, V) pedem um recuo negativo de 2–6 px para parecerem alinhados.

## Tipografia
| Papel | Feed 1080×1350 | Story 1080×1920 | CSS |
|---|---|---|---|
| Título | 84–130 px | 80–120 px | peso 800, `letter-spacing:-.04em` a `-.05em`, `line-height:1.02–1.08` |
| Subtítulo | 44–60 px | 52–64 px | peso 700, `-.02em`, `1.1` |
| Texto de apoio | 34–42 px | 36–44 px | peso 400–500, `line-height:1.4` |
| Rótulo / kicker | 20–26 px | 22–28 px | peso 700, caixa alta, `letter-spacing:.18–.3em` |
| Mínimo legível | 22 px | 24 px | (`design-qc` alerta abaixo disso) |

- **Quebra manual com `<br>`** no título: nunca deixe uma palavra solitária na última linha e quebre por sentido, não por espaço.
- **Acentos em caixa alta** precisam de `line-height` ≥ 1.04 ou de `padding-top` quando houver gradiente no texto.
- **Destaque** em 1 cor só, sobre 2 a 4 palavras-chave. Nunca a frase inteira.
- **Combinações de fonte disponíveis:**
  - Sora (display) + Inter (texto), padrão LK;
  - outras famílias do cliente podem ser adicionadas via `@fontsource/<família>` (npm) quando o cliente tiver fonte própria ou exigir.

## Cor e contraste
- **Texto sobre fundo:** contraste ≥ 4,5:1 (texto) e ≥ 3:1 (títulos grandes).
- **Texto sobre foto:** escureça a área do texto com gradiente (`linear-gradient(180deg, rgba(0,0,0,.85), transparent)`), nunca com uma caixa opaca sem motivo.
- **Escuro elegante:** use base quase preta com tom (#04060A, navy #0B1F3A) e luz colorida localizada (`radial-gradient` com 20–35 % de opacidade). Nada de gradiente arco-íris.
- **Grão sutil** (`grain.png`, overlay 0,35–0,5) tira a "cara de digital chapado".

## Elementos
- **Função:** cada elemento ajuda a ler ou a entender. Se tirar e nada piorar, tire.
- **Ícones:** só quando substituem palavras. Um estilo só (traço 1,8–2 px), nunca um ícone por linha de lista.
- **Linhas, setas e nós** são ótimos condutores de leitura e de série (o fio azul do carrossel LK).
- **Caixas e cards:** use pouco. Prefira separar por espaço e filete (1–2 px, 12 % de branco).

## Acabamento
- **Sombras:** suaves e coerentes (`0 30px 80px -20px rgba(0,0,0,.6)`). Glow só no destaque (`text-shadow:0 0 30px` na cor da marca).
- **Ritmo de série:** repita a estrutura e varie a composição (um layout centralizado, um em coluna, um com elemento grande sangrando…).
- **Bordas sangrando:** elementos que vazam do quadro de propósito dão dinamismo. O texto nunca vaza.
