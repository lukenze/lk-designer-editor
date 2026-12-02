#!/usr/bin/env python3
"""LK Designer · prévias: folha de conferência e recortes de plataforma.
Uso:
  python preview.py sheet <saida.png> img1.png img2.png ...      → folha lado a lado (altura 900 px)
  python preview.py crops <img.png> <formato> <pasta_saida>       → um PNG por recorte de formats.json + mestre com marcações
"""
import sys, json, os
from PIL import Image, ImageDraw
FMT = json.load(open(os.path.join(os.path.dirname(__file__), '../../social-formats/formats.json')))

def sheet(out, imgs, h=900, gap=16, bg=(24, 24, 28)):
    ims = [Image.open(p).convert('RGB') for p in imgs]; ims = [i.resize((round(i.width * h / i.height), h), Image.LANCZOS) for i in ims]
    W = sum(i.width for i in ims) + gap * (len(ims) + 1); S = Image.new('RGB', (W, h + 2 * gap), bg); x = gap
    for i in ims: S.paste(i, (x, gap)); x += i.width + gap
    S.save(out); print(out, S.size)

def crops(img, fmt, outdir):
    os.makedirs(outdir, exist_ok=True); f = FMT[fmt]; im = Image.open(img).convert('RGB'); base = os.path.splitext(os.path.basename(img))[0]
    mk = im.copy(); d = ImageDraw.Draw(mk); d.rectangle(f['safe'], outline=(0, 200, 255), width=4)
    for k, box in f.get('crops', {}).items():
        im.crop(box).save(os.path.join(outdir, f'{base}__{k}.png')); d.rectangle(box, outline=(255, 255, 255), width=3)
    for av in f.get('avoid', []):
        if 'circle' in av: x, y, r = av['circle']; d.ellipse((x - r, y - r, x + r, y + r), outline=(255, 60, 90), width=4)
        if 'rect' in av: d.rectangle(av['rect'], outline=(255, 60, 90), width=4)
    p = os.path.join(outdir, f'{base}__marcacoes.png'); mk.save(p); print('ok', outdir)

if __name__ == '__main__':
    if sys.argv[1] == 'sheet': sheet(sys.argv[2], sys.argv[3:])
    elif sys.argv[1] == 'crops': crops(sys.argv[2], sys.argv[3], sys.argv[4])
    else: print(__doc__)
