# Guia da marca: LK Performance Digital

## 1. Logo (só arquivos oficiais)
| Arquivo | O que é | Uso |
|---|---|---|
| `logos/logo-lk-full.png` | Símbolo LK + "Performance Digital" (541 px, wordmark branco) | Assinatura de peças, topo de Stories, final de vídeo |
| `logos/logo-lk-monograma.png` | Símbolo LK sozinho (233 px) | Marca discreta no topo de feed e carrossel |
| `logos/logo-lk-wordmark.png` | Só "Performance Digital" (541×60, branco) | Composições em que o símbolo vem separado |
| `logos/LK_Monograma_vetor_oficial.svg` | Símbolo LK vetorizado, conferido contra o oficial (98 % de sobreposição) | Tamanhos grandes (avatar, banner, revelação animada) |

**Regras do logo**
- Nunca redesenhar, "melhorar", deformar ou recriar com IA. Use os arquivos acima.
- O wordmark só existe em PNG de 541 px, então não amplie além disso. Para tamanho grande, use o SVG do símbolo e o wordmark no tamanho nativo.
- Em fundo escuro, o símbolo fica azul e o wordmark branco. Não recolorir fora da paleta.
- Em vídeo, a revelação pode ser por desenho do contorno do SVG oficial, máscara ou foco, sem alterar a geometria.

## 2. Cores
| Papel | Código | Observação |
|---|---|---|
| **Azul elétrico (destaque)** | `#0080FF` | medido no logo, a cor da marca |
| Azul de apoio (texto em destaque, brilho) | `#1E8BFF` | palavra-chave em títulos |
| Azul claro (luz, rótulos) | `#4DA6FF` | detalhes, ícones, eyebrow |
| Navy (base) | `#0B1F3A` / `#0B3158` | gradientes de fundo |
| Preto (base) | `#03050A` / `#04060A` / `#06080C` | fundo principal |
| Branco | `#FFFFFF` | texto principal |
| Cinza de apoio | `rgba(205,215,228,.85)` | texto corrido |

- O azul é **luz**, não preenchimento: brilhos, bordas, palavra-chave, reflexos. Evite grandes áreas chapadas de azul.
- Brilho padrão da palavra-chave: `color:#1E8BFF; text-shadow:0 0 34px rgba(0,128,255,.45)`.
- Fundo padrão das peças:
  ```css
  background: radial-gradient(900px 800px at 80% 75%, rgba(0,128,255,.18), transparent 65%),
              radial-gradient(1100px 900px at 10% 0%, #0B1F3A, transparent 70%),
              linear-gradient(180deg, #060912, #03050A);
  ```
- Tokens CSS completos em `lk_tokens.css`.

## 3. Fontes (em `../assets/`, licença OFL, uso comercial livre)
- **Sora** 400/600/700/800 (display). Títulos em 800, `letter-spacing:-.045em` a `-.05em`, `line-height:1.0–1.02`, geralmente em caixa alta.
- **Inter** 400/500/600/700 (texto). Apoio entre 30 e 36 px (no formato 1080), entrelinha de 1,38 a 1,42.
- Eyebrow (rótulo pequeno): Sora 700, 22 px, `letter-spacing:.22em`, caixa alta, cor `#4DA6FF`.

## 4. Estilo visual
- **Premium, tecnológico, escuro com luz azul.** Pede uma ideia forte por peça, bastante respiro e hierarquia clara (título dominante, apoio curto, assinatura).
- **Textura:** `grain.png` em overlay a 35 % sobre a peça inteira, para tirar o aspecto digital chapado.
- **Elementos gráficos com função:**
  - linhas de dados, nós conectados e trajetórias ascendentes;
  - campos de pontos (volume de leads);
  - formas apagadas com uma acesa (destaque e lembrança);
  - cards de vidro escuro com borda azul.
- **Margens:** 86–90 px nas laterais. Logo no canto superior esquerdo (feed: monograma 54 px em y≈84; Stories: logo completo 120 px em y≈262).
- **Personagens de HQ** (estilo alternativo, só quando o briefing pedir): traço preto grosso, retícula, personagens originais (`hq_char.js`, `marca_moro.js`).
- **Vídeo:** seguir `../03_producao/GUIA_PRODUCAO_AUDIOVISUAL_LK.md`.

## 5. Contato oficial (de briefings)
lkperformancedigital.com · WhatsApp (12) 98820-1263.
Público (ICP): empresários e gestores de empresas que faturam **acima de R$ 25 mil/mês**.

## 6. O que fazer
- Começar pelo gancho: título grande, sem vinheta nem introdução.
- Uma palavra-chave em azul por título.
- Texto curto e escaneável. No carrossel, um arquivo por slide.
- Deixar espaço livre para a figurinha nativa (enquete, pergunta) quando o Story pedir interação.
- Transmitir a LK como **parceira estratégica**: estratégia, tráfego pago, Pixel e rastreamento, dados, funil, qualificação de leads, suporte comercial e crescimento. Nunca reduzir a "gestor de anúncios".
- Conferir áreas seguras e recortes de cada formato (`../03_producao/COMO_PRODUZIR.md`).

## 7. O que evitar
- Cara de template genérico, excesso de texto, ícones decorativos sem função, infográfico poluído.
- Métricas, resultados, depoimentos, preços ou prints inventados. Só dado real fornecido pelo cliente, ou `[A CONFIRMAR]`.
- Botões falsos, prints falsos de Reel ou de app, "selos" inventados.
- Logos, personagens ou interfaces de terceiros. Para cultura pop, criar elementos originais. Imagem de terceiros só se o cliente fornecer e assumir os direitos.
- Misturar clientes (nada de outro cliente em peça da LK).
- Várias cores de destaque. É só azul elétrico (o verde fica reservado a ganho financeiro real).

## 8. Exemplos aprovados (`exemplos_aprovados/`)
Peças entregues e aprovadas, para calibrar o nível. Os nomes dos arquivos indicam a que trabalho cada uma pertence.
