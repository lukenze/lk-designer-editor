#!/usr/bin/env python3
"""LK Designer · composição e tratamento de imagens (Pillow + OpenCV + NumPy). Rode com /home/user/lk_env/bin/python.
Subcomandos (todas as saídas em PNG, sem alterar o original):
  cover    <in> <out> <W> <H> [--fx 0.5 --fy 0.5]          recorta/redimensiona preenchendo WxH a partir de um ponto focal
  grade    <in> <out> [--exp 0 --contrast 1 --sat 1 --temp 0 --tint 0 --shadows "#0B1F3A" --highlights "#FFE0B0" --split 0]
                                                            tratamento de cor: exposição (stops), contraste, saturação, temperatura/tint, split-tone
  duotone  <in> <out> <cor_escura> <cor_clara>              duotone com as cores da marca
  cutout   <in> <out> <x0> <y0> <x1> <y1> [--feather 2]     recorte de fundo (GrabCut) a partir de um retângulo em volta do objeto → PNG com alfa
  shadow   <in_alfa> <out> [--dx 0 --dy 30 --blur 40 --alpha 0.55 --contact 1]
                                                            adiciona sombra projetada/de contato a um PNG com alfa
  place    <fundo> <camada_alfa> <out> <x> <y> [--scale 1 --match 0.6]
                                                            compõe a camada sobre o fundo e harmoniza a cor com o fundo (match 0–1)
  finish   <in> <out> [--vignette 0.35 --grain 0.04 --sharpen 0.6]
                                                            acabamento: vinheta, grão de filme, nitidez
  info     <in>                                             tamanho, modo, alfa, cor média e se a imagem é pequena demais para o destino
"""
import sys, argparse
import numpy as np, cv2
from PIL import Image, ImageFilter

def load(p, mode='RGBA'): return Image.open(p).convert(mode)
def hex2rgb(h): h = h.lstrip('#'); return np.array([int(h[i:i+2], 16) for i in (0, 2, 4)], np.float32) / 255

def cover(a):
    im = load(a.inp); W, H = a.W, a.H; s = max(W / im.width, H / im.height); im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    x = int((im.width - W) * a.fx); y = int((im.height - H) * a.fy); im.crop((x, y, x + W, y + H)).save(a.out)
    if s > 1.15: print(f'AVISO: imagem ampliada {s:.2f}x — pode perder nitidez')

def grade(a):
    im = load(a.inp); al = im.getchannel('A'); x = np.asarray(im.convert('RGB'), np.float32) / 255
    x = x * (2 ** a.exp); x = (x - .5) * a.contrast + .5
    g = x.mean(2, keepdims=True); x = g + (x - g) * a.sat
    x[..., 0] += a.temp * .06; x[..., 2] -= a.temp * .06; x[..., 1] += a.tint * .05
    if a.split:
        lum = np.clip(x.mean(2, keepdims=True), 0, 1); x = x + a.split * ((1 - lum) * (hex2rgb(a.shadows) - .5) + lum * (hex2rgb(a.highlights) - .5)) * .5
    out = Image.fromarray((np.clip(x, 0, 1) * 255).astype(np.uint8)); out.putalpha(al); out.save(a.out)

def duotone(a):
    im = load(a.inp); al = im.getchannel('A'); g = np.asarray(im.convert('L'), np.float32)[..., None] / 255
    x = hex2rgb(a.dark) * (1 - g) + hex2rgb(a.light) * g; out = Image.fromarray((x * 255).astype(np.uint8)); out.putalpha(al); out.save(a.out)

def cutout(a):
    img = cv2.imread(a.inp); m = np.zeros(img.shape[:2], np.uint8); bg = np.zeros((1, 65), np.float64); fg = np.zeros((1, 65), np.float64)
    cv2.grabCut(img, m, (a.x0, a.y0, a.x1 - a.x0, a.y1 - a.y0), bg, fg, 6, cv2.GC_INIT_WITH_RECT)
    alpha = np.where((m == 1) | (m == 3), 255, 0).astype(np.uint8)
    alpha = cv2.morphologyEx(alpha, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); alpha = cv2.GaussianBlur(alpha, (0, 0), a.feather) if a.feather else alpha
    rgba = cv2.cvtColor(img, cv2.COLOR_BGR2BGRA); rgba[..., 3] = alpha; cv2.imwrite(a.out, rgba)
    print('confira a borda visualmente (cabelo/transparências precisam de ajuste manual)')

def shadow(a):
    im = load(a.inp); al = np.asarray(im.getchannel('A'), np.float32) / 255; pad = int(a.blur * 2 + max(abs(a.dx), abs(a.dy)))
    W, H = im.width + pad * 2, im.height + pad * 2; sh = np.zeros((H, W), np.float32); sh[pad + a.dy:pad + a.dy + im.height, pad + a.dx:pad + a.dx + im.width] = al
    sh = cv2.GaussianBlur(sh, (0, 0), a.blur) * a.alpha
    if a.contact:  # sombra de contato: faixa escura e curta na base do objeto
        ys = np.where(al.max(1) > .5)[0]; xs = np.where(al.max(0) > .5)[0]
        if len(ys): c = np.zeros((H, W), np.float32); cy = pad + ys[-1]; cv2.ellipse(c, (pad + int(xs.mean()), cy), (int((xs[-1] - xs[0]) * .45), max(4, int(a.blur * .25))), 0, 0, 360, 1, -1); sh = np.maximum(sh, cv2.GaussianBlur(c, (0, 0), a.blur * .3) * .8)
    base = Image.new('RGBA', (W, H), (0, 0, 0, 0)); s = Image.fromarray((np.clip(sh, 0, 1) * 255).astype(np.uint8)); blk = Image.new('RGBA', (W, H), (0, 0, 0, 255)); blk.putalpha(s)
    base = Image.alpha_composite(base, blk); base.alpha_composite(im, (pad, pad)); base.save(a.out)

def place(a):
    bg = load(a.bg); ly = load(a.layer)
    if a.scale != 1: ly = ly.resize((round(ly.width * a.scale), round(ly.height * a.scale)), Image.LANCZOS)
    if a.match:  # transfere média/desvio de cor (espaço Lab) da região do fundo para a camada
        L = cv2.cvtColor(np.asarray(ly.convert('RGB')), cv2.COLOR_RGB2LAB).astype(np.float32); B = cv2.cvtColor(np.asarray(bg.convert('RGB')), cv2.COLOR_RGB2LAB).astype(np.float32)
        msk = np.asarray(ly.getchannel('A')) > 128
        if msk.any():
            for c in range(3):
                lm, ls = L[..., c][msk].mean(), L[..., c][msk].std() + 1e-3; bm, bs = B[..., c].mean(), B[..., c].std() + 1e-3
                t = (L[..., c] - lm) * (bs / ls) + bm; L[..., c] = L[..., c] * (1 - a.match * (1 if c else .5)) + t * a.match * (1 if c else .5)
            rgb = cv2.cvtColor(np.clip(L, 0, 255).astype(np.uint8), cv2.COLOR_LAB2RGB); al = ly.getchannel('A'); ly = Image.fromarray(rgb).convert('RGBA'); ly.putalpha(al)
    bg.alpha_composite(ly, (a.x, a.y)); bg.save(a.out)

def finish(a):
    im = load(a.inp); al = im.getchannel('A'); x = np.asarray(im.convert('RGB'), np.float32) / 255; H, W = x.shape[:2]
    if a.vignette:
        yy, xx = np.mgrid[0:H, 0:W]; d = np.sqrt(((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2) / 1.414; x *= (1 - a.vignette * np.clip(d - .25, 0, 1) ** 1.5)[..., None]
    if a.grain: x += np.random.default_rng(7).normal(0, a.grain, (H, W, 1))
    out = Image.fromarray((np.clip(x, 0, 1) * 255).astype(np.uint8))
    if a.sharpen: out = out.filter(ImageFilter.UnsharpMask(radius=1.6, percent=int(a.sharpen * 120), threshold=2))
    out = out.convert('RGBA'); out.putalpha(al); out.save(a.out)

def info(a):
    im = Image.open(a.inp); x = np.asarray(im.convert('RGB'), np.float32)
    print(f'{im.width}×{im.height} modo={im.mode} alfa={"A" in im.getbands()} cor_média=#{"".join(f"{int(v):02X}" for v in x.reshape(-1,3).mean(0))}')
    if min(im.width, im.height) < 1080: print('AVISO: menor que 1080 px no lado curto — evite ampliar para peças de feed')

p = argparse.ArgumentParser(); sp = p.add_subparsers(dest='cmd', required=True)
c = sp.add_parser('cover'); c.add_argument('inp'); c.add_argument('out'); c.add_argument('W', type=int); c.add_argument('H', type=int); c.add_argument('--fx', type=float, default=.5); c.add_argument('--fy', type=float, default=.5)
c = sp.add_parser('grade'); c.add_argument('inp'); c.add_argument('out')
for k, d in [('exp', 0.), ('contrast', 1.), ('sat', 1.), ('temp', 0.), ('tint', 0.), ('split', 0.)]: c.add_argument('--' + k, type=float, default=d)
c.add_argument('--shadows', default='#0B1F3A'); c.add_argument('--highlights', default='#FFE0B0')
c = sp.add_parser('duotone'); c.add_argument('inp'); c.add_argument('out'); c.add_argument('dark'); c.add_argument('light')
c = sp.add_parser('cutout'); c.add_argument('inp'); c.add_argument('out'); [c.add_argument(k, type=int) for k in ('x0', 'y0', 'x1', 'y1')]; c.add_argument('--feather', type=float, default=2)
c = sp.add_parser('shadow'); c.add_argument('inp'); c.add_argument('out')
for k, d, t in [('dx', 0, int), ('dy', 30, int), ('blur', 40., float), ('alpha', .55, float), ('contact', 1, int)]: c.add_argument('--' + k, type=t, default=d)
c = sp.add_parser('place'); c.add_argument('bg'); c.add_argument('layer'); c.add_argument('out'); c.add_argument('x', type=int); c.add_argument('y', type=int); c.add_argument('--scale', type=float, default=1); c.add_argument('--match', type=float, default=.6)
c = sp.add_parser('finish'); c.add_argument('inp'); c.add_argument('out')
for k, d in [('vignette', .35), ('grain', .04), ('sharpen', .6)]: c.add_argument('--' + k, type=float, default=d)
c = sp.add_parser('info'); c.add_argument('inp')
a = p.parse_args(); globals()[a.cmd](a)
