#!/usr/bin/env python3
"""LK Designer · confere o texto realmente visível no PNG final (OCR) contra a copy aprovada.
Uso: /home/user/lk_env/bin/python ocr_check.py <arte.png> [copy.txt]
- Sem copy.txt: lista o que o OCR leu (útil para achar texto cortado/ilegível e dado sensível visível).
- Com copy.txt (uma frase por linha): marca cada frase como OK / NÃO ENCONTRADA (pode estar cortada, coberta ou com erro).
OCR não é perfeito em textos estilizados: frase "não encontrada" = revisar visualmente com Read, não necessariamente erro.
"""
import sys, re, unicodedata, difflib
from rapidocr_onnxruntime import RapidOCR
norm = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode())
res, _ = RapidOCR()(sys.argv[1]); lidos = [t for _, t, c in (res or []) if float(c) > .5]
corpus = norm(' '.join(lidos))
if len(sys.argv) < 3:
    print('\n'.join(lidos)); sys.exit(0)
falhas = 0
for linha in [l.strip() for l in open(sys.argv[2], encoding='utf-8') if l.strip()]:
    n = norm(linha); ok = n in corpus
    if not ok:  # tolerância a pequenos erros do OCR
        m = difflib.SequenceMatcher(None, corpus, n).find_longest_match(0, len(corpus), 0, len(n)); ok = m.size >= .85 * len(n)
    print(('OK            ' if ok else 'NÃO ENCONTRADA') + '  ' + linha); falhas += not ok
sys.exit(1 if falhas else 0)
