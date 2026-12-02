"""Monta a timeline (JSON) de cada versão a partir dos WAVs de narração por segmento
e das marcações de palavras (Whisper). Também gera a narração montada (WAV) e o SRT.
Uso: python make_timeline.py <versao> [--fake]
"""
import sys, json, os, re, unicodedata, numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(__file__))
from versoes import SEG, VERSOES

ROOT = os.environ.get('LK_VIDEO_ROOT', '/home/user/lk/video')
VOZ = os.environ.get('LK_VOZ', 'local')   # 'local' (Qwen3-TTS) ou 'elevenlabs'
NARR = f'{ROOT}/03 - VOZES E NARRACOES/' + ('segmentos_elevenlabs' if VOZ == 'elevenlabs' else 'segmentos')
OUTD = f'{ROOT}/07 - PROJETOS EDITAVEIS/timelines'
os.makedirs(OUTD, exist_ok=True)
LEAD = 0.55
STRETCH = float(os.environ.get('LK_STRETCH', 0.94 if VOZ == 'local' else 1.0))  # LK_STRETCH>1 acelera

def norm(s):
    s = unicodedata.normalize('NFD', s.lower())
    return re.sub(r'[^a-z0-9]', '', ''.join(c for c in s if unicodedata.category(c) != 'Mn'))

def align(script, wwords, dur):
    """atribui tempos às palavras do roteiro usando as palavras do Whisper por posição relativa de caracteres"""
    sw = script.split()
    if not wwords:
        step = dur / len(sw); return [dict(w=w, s=i * step, e=(i + 1) * step) for i, w in enumerate(sw)]
    def cum(ws):
        L = [max(1, len(norm(w))) for w in ws]; tot = sum(L); c = np.cumsum([0] + L) / tot; return c
    cs, cw = cum(sw), cum([w['word'] for w in wwords])
    ws_ = np.array([w['start'] for w in wwords]); we_ = np.array([w['end'] for w in wwords])
    def t_at(frac, kind):
        i = int(np.clip(np.searchsorted(cw, frac, side='right') - 1, 0, len(wwords) - 1))
        f0, f1 = cw[i], cw[i + 1]; k = 0 if f1 == f0 else (frac - f0) / (f1 - f0)
        return ws_[i] + k * (we_[i] - ws_[i])
    out = []
    for i, w in enumerate(sw):
        s = t_at(cs[i] + 1e-6, 's'); e = t_at(cs[i + 1] - 1e-6, 'e')
        out.append(dict(w=w, s=round(float(s), 3), e=round(float(max(e, s + .08)), 3)))
    return out

def main(ver, fake=False):
    V = VERSOES[ver]; segs = {}; t = LEAD; audio = []; sr = 24000
    audio.append(np.zeros(int(LEAD * sr), np.float32))
    for sid, gap in V['seq']:
        txt = SEG[sid]
        if fake:
            d = len(txt.split()) / 2.45; wav = np.zeros(int(d * sr), np.float32); ww = []
        else:
            src = f'{NARR}/{sid}.wav'
            if STRETCH != 1:
                import subprocess; dst = f'/tmp/_st_{sid}.wav'
                subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', src, '-af', f'atempo={STRETCH}', '-ar', '24000', dst], check=True); src = dst
            wav, sr2 = sf.read(src, dtype='float32'); assert sr2 == sr, sr2
            d = len(wav) / sr; ww = json.load(open(f'{NARR}/{sid}.words.json'))
            for w in ww: w['start'] /= STRETCH; w['end'] /= STRETCH
        words = align(txt, ww, d)
        for w in words: w['s'] = round(w['s'] + t, 3); w['e'] = round(w['e'] + t, 3); w['seg'] = sid
        segs[sid] = dict(s=round(t, 3), e=round(t + d, 3), text=txt, words=words)
        audio += [wav, np.zeros(int(gap * sr), np.float32)]
        t += d + gap
    scenes = []
    for i, (typ, ss) in enumerate(V['cenas']):
        s = 0.0 if i == 0 else segs[ss[0]]['s'] - 0.12
        scenes.append(dict(type=typ, seg=ss, s=round(max(0, s), 3)))
    logo_s = segs[V['logo_seg']]['s'] - .15 if V.get('logo_seg') else t - .1
    for i, sc in enumerate(scenes):
        sc['e'] = round((scenes[i + 1]['s'] if i + 1 < len(scenes) else logo_s) - .05, 3)
    scenes.append(dict(type='logo', seg=[], s=round(logo_s, 3), e=round(logo_s + V['logo'] + (segs[V['logo_seg']]['e'] - segs[V['logo_seg']]['s'] if V.get('logo_seg') else 0), 3)))
    dur = round(scenes[-1]['e'] + .1, 3)
    tl = dict(version=ver, dur=dur, segs=segs, scenes=scenes)
    json.dump(tl, open(f'{OUTD}/{ver}.json', 'w'), ensure_ascii=False, indent=1)
    if not fake:
        a = np.concatenate(audio); a = np.concatenate([a, np.zeros(int((dur - len(a) / sr + .2) * sr), np.float32)])
        os.makedirs(f'{ROOT}/03 - VOZES E NARRACOES/narracoes_montadas', exist_ok=True)
        sf.write(f'{ROOT}/03 - VOZES E NARRACOES/narracoes_montadas/narracao_{ver}.wav', a, sr)
    print(ver, 'duração', dur, 's', 'cenas', [(s['type'], s['s']) for s in scenes])

if __name__ == '__main__':
    main(sys.argv[1], '--fake' in sys.argv)
