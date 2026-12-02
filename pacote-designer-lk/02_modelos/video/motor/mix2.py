"""LK · mixer v2 (ciclo 02): narração + trilha + SFX sutis com variação de altura e pan estéreo.
Uso: python mix2.py <versao> <arquivo_trilha> [inicio_trilha_s]
- Trilha: ganho por ato, ducking sob a voz, silêncio de 0,45 s antes da palavra de clímax, fade final.
- SFX: cada arquivo normalizado a −1 dBFS de pico; ganho próprio; pitch ±semitons (reamostragem); pan; −3 dB sob a voz.
- Master: limitador + loudnorm 2 passos → −14 LUFS / −1 dBTP, 48 kHz 24-bit.
"""
import sys, os, json, subprocess, numpy as np, soundfile as sf, librosa, pyloudnorm as pyln

ROOT = os.environ.get('LK_VIDEO_ROOT', '/home/user/lk/video'); SR = 48000
SFXD = f'{ROOT}/04 - MUSICAS E EFEITOS/sfx_mixkit'
CLIMAX = {'c01v2': 'parceiro', 'bf': 'marketing', 'lk009': 'operação', 'reel25': 'acompanha', 'reelleads': 'marketing', 'reelhq': 'siga', 'reelmarca': 'lembrado'}
FADE_IN = {'lk009': .03, 'reel25': .03, 'reelleads': .03, 'reelhq': .03, 'reelmarca': .03}
TP = {'lk009': -2.5, 'reel25': -2.5, 'reelleads': -2.5, 'reelhq': -2.5, 'reelmarca': -2.5}   # margem para o overshoot da codificação AAC (pico real final ≤ −1 dBTP)   # LK-009: trilha entra cheia no 1º quadro (gancho)
# id: (arquivo, ponto de alinhamento no arquivo em s, ganho dB após normalização de pico)
SFX = {
    'pop': ('mixkit_sfx_2356.wav', .035, -13), 'pop_light': ('mixkit_sfx_3005.wav', .013, -15),
    'click': ('mixkit_sfx_2577.wav', 0, -14), 'click_soft': ('mixkit_sfx_1125.wav', .105, -17),
    'key': ('mixkit_sfx_2533.wav', .001, -22), 'tick': ('mixkit_sfx_2568.wav', 0, -19),
    'clock': ('mixkit_sfx_1063.wav', .108, -20), 'tone_ok': ('mixkit_sfx_2865.wav', .005, -18),
    'tone_quick': ('mixkit_sfx_2866.wav', 0, -19), 'whoosh_soft': ('mixkit_sfx_1462.wav', .198, -16),
    'swoosh_short': ('mixkit_sfx_166.wav', .34, -18), 'swish_short': ('mixkit_sfx_166.wav', .34, -19), 'swoosh_up': ('mixkit_sfx_1466.wav', .14, -16),
    'ui_zoom': ('mixkit_sfx_2619.wav', .323, -15), 'hit_soft': ('mixkit_sfx_1897.wav', .042, -12),
    'riser_soft': ('mixkit_sfx_792.wav', 1.02, -20), 'riser_fast': ('mixkit_sfx_792.wav', 1.02, -18),
    'swell': ('mixkit_sfx_2666.wav', .61, -22), 'glitch': ('mixkit_sfx_1031.wav', .1, -21),
    'scifi_click': ('mixkit_sfx_900.wav', .116, -19), 'cash_key': ('mixkit_sfx_2841.wav', .006, -15),
    'logo': ('mixkit_sfx_2897.wav', .89, -17),
    'shutter': ('mixkit_sfx_1133.wav', .07, -14), 'slide_click': ('mixkit_sfx_1130.wav', .139, -16),
}
db = lambda x: 10 ** (x / 20)
_cache = {}
def load(path, peak_norm=True):
    if path in _cache: return _cache[path]
    a, _ = librosa.load(path, sr=SR, mono=False); a = np.atleast_2d(a)
    if a.shape[0] == 1: a = np.vstack([a, a])
    a = a[:2].astype(np.float32)
    if peak_norm: a = a / (np.abs(a).max() + 1e-9) * db(-1)
    _cache[path] = a; return a
def pitch(a, semis):
    if not semis: return a
    f = 2 ** (semis / 12); n = int(a.shape[1] / f)
    return np.vstack([np.interp(np.linspace(0, a.shape[1] - 1, n), np.arange(a.shape[1]), ch) for ch in a]).astype(np.float32)
def pan(a, p):
    if not p: return a
    l, r = np.cos((p + 1) * np.pi / 4) * np.sqrt(2), np.sin((p + 1) * np.pi / 4) * np.sqrt(2)
    return np.vstack([a[0] * l, a[1] * r])
def env_follow(x, att=.03, rel=.35):
    hop = int(.01 * SR); env = np.abs(x[:len(x) // hop * hop]).reshape(-1, hop).max(1); o = np.zeros_like(env); e = 0.
    ka, kr = np.exp(-.01 / att), np.exp(-.01 / rel)
    for i, v in enumerate(env): e = ka * e + (1 - ka) * v if v > e else kr * e + (1 - kr) * v; o[i] = e
    return np.interp(np.arange(len(x)), np.arange(len(o)) * hop + hop / 2, o)
def smooth(c, sec):
    k = max(1, int(sec * SR)); cp = np.concatenate([[0], np.cumsum(np.pad(c, (k // 2, k - k // 2), mode='edge'))]); return (cp[k:k + len(c)] - cp[:len(c)]) / k

def main(ver, trilha, ini=0.0):
    tl = json.load(open(f'{ROOT}/07 - PROJETOS EDITAVEIS/timelines/{ver}.json'))
    cues = json.load(open(f'{ROOT}/07 - PROJETOS EDITAVEIS/renders_tmp/{os.environ.get("LK_TMPDIR", "ciclo02")}/{ver}_9x16.cues.json'))['cues']
    dur = tl['dur']; N = int(dur * SR); t = np.arange(N) / SR; meter = pyln.Meter(SR)
    # voz
    v, _ = librosa.load(f'{ROOT}/03 - VOZES E NARRACOES/narracoes_montadas/narracao_{ver}.wav', sr=SR)
    v = np.pad(v, (0, max(0, N - len(v))))[:N]; sf.write('/tmp/_v.wav', v, SR)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', '/tmp/_v.wav', '-af', 'highpass=f=80,equalizer=f=220:t=q:w=1.2:g=-1.5,equalizer=f=3800:t=q:w=1.4:g=1.5,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2', '/tmp/_v2.wav'], check=True)
    v, _ = sf.read('/tmp/_v2.wav', dtype='float32'); v = np.pad(v, (0, max(0, N - len(v))))[:N]; v *= db(-17 - meter.integrated_loudness(v)); V = np.vstack([v, v])
    ev = env_follow(v); duck = np.clip(ev / (ev.max() * .25 + 1e-9), 0, 1)
    # trilha
    m = load(trilha, peak_norm=False); a0 = int(ini * SR); M = np.zeros((2, N), np.float32); seg = m[:, a0:a0 + N]; M[:, :seg.shape[1]] = seg
    fi = int(FADE_IN.get(ver, .4) * SR); M[:, :fi] *= np.linspace(0, 1, fi) ** 2; fo = int(2.4 * SR); M[:, -fo:] *= np.linspace(1, 0, fo) ** 1.6
    M *= db(-24 - meter.integrated_loudness(M.T))
    tC = next(w['s'] for s in tl['segs'].values() for w in s['words'] if w['w'].lower().startswith(CLIMAX[ver]))
    cta = next(s['s'] for s in tl['scenes'] if s['type'] in ('cta2', 'rcta', 'kcta', 'hq5', 'mk5'))
    curve = np.where(t < 10, 6.0, np.where(t < tC, 2.0, np.where(t < cta, 2.5, .5)))  # abertura cheia; clímax presente; CTA recua
    curve = smooth(curve, 2.5)
    gate = np.ones(N); g0, g1 = int((tC - .5) * SR), int((tC - .03) * SR)           # respiro de silêncio antes do clímax
    gate[g0:g1] = 0.0; gate = np.clip(smooth(gate, .08), 0, 1)
    M *= db(curve - 7 * duck) * gate
    # SFX
    S = np.zeros((2, N), np.float32); used = set()
    for c in cues:
        f, al, g = SFX[c['id']]; x = pan(pitch(load(f'{SFXD}/{f}'), c.get('p', 0)), c.get('pan', 0)) * db(g) * c['g']
        al = al / (2 ** (c.get('p', 0) / 12)); i = int((c['t'] - al) * SR); j0 = max(0, -i); i = max(0, i); L = min(x.shape[1] - j0, N - i)
        if L > 0: S[:, i:i + L] += x[:, j0:j0 + L]; used.add(f)
    S *= db(-3 * duck)
    raw = f'/tmp/_mix2_{ver}.wav'; sf.write(raw, (V + M + S).T, SR, subtype='FLOAT')
    out = f'{ROOT}/03 - VOZES E NARRACOES/mix_{ver}.wav'
    meas = subprocess.run(['ffmpeg', '-v', 'info', '-i', raw, '-af', f'alimiter=limit=0.89:attack=5:release=60,loudnorm=I=-14:TP={TP.get(ver,-1)}:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    js = json.loads(meas[meas.rindex('{'):meas.rindex('}') + 1])
    af = (f"alimiter=limit=0.89:attack=5:release=60,loudnorm=I=-14:TP={TP.get(ver,-1)}:LRA=11:measured_I={js['input_i']}:measured_TP={js['input_tp']}:"
          f"measured_LRA={js['input_lra']}:measured_thresh={js['input_thresh']}:offset={js['target_offset']}:linear=true")
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', raw, '-af', af, '-ar', '48000', '-c:a', 'pcm_s24le', out], check=True)
    st = f'{ROOT}/07 - PROJETOS EDITAVEIS/stems/{ver}'; os.makedirs(st, exist_ok=True)
    sf.write(f'{st}/voz.wav', V.T, SR); sf.write(f'{st}/trilha.wav', M.T, SR); sf.write(f'{st}/sfx.wav', S.T, SR)
    json.dump(dict(trilha=trilha, inicio=ini, climax=CLIMAX[ver], t_climax=tC, sfx=sorted(used), n_cues=len(cues)), open(f'{st}/mix_info.json', 'w'), indent=1)
    print(ver, 'mix ok', out, '| clímax', CLIMAX[ver], round(tC, 2), 's | cues', len(cues))

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2], float(sys.argv[3]) if len(sys.argv) > 3 else 0.0)
