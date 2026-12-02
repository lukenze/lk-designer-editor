"""LK · produção completa de uma versão.
Uso: python produzir.py <principal|aprofundada|corte30> [--only-still]
Etapas: timeline (narração real) → cues → mix → renders (9:16 / 4:5, com e sem legenda) → mux MP4 → SRT
"""
import sys, os, json, re, subprocess, concurrent.futures as cf
ROOT = os.environ.get('LK_VIDEO_ROOT', '/home/user/lk/video'); ENG = f'{ROOT}/07 - PROJETOS EDITAVEIS/engine'; TMP = f'{ROOT}/07 - PROJETOS EDITAVEIS/renders_tmp'
VOZ = os.environ.get('LK_VOZ', 'local')
OUT = f'{ROOT}/08 - VIDEOS RENDERIZADOS/' + ('VOZ_ELEVENLABS' if VOZ == 'elevenlabs' else 'VOZ_LOCAL_Qwen3TTS'); SRTD = f'{OUT}/legendas_srt'
FMT_DIR = {'9x16': 'Stories_Reels_1080x1920', '4x5': 'Feed_1080x1350'}
NOMES = {'principal': 'LK_Video01_Principal', 'aprofundada': 'LK_Video02_Aprofundado', 'corte30': 'LK_Video03_Corte_Performance'}
PY = os.environ.get('LK_PYTHON', '/home/user/lk_env/bin/python')
def run(c): print('$', ' '.join(c), flush=True); subprocess.run(c, check=True, cwd=ENG)

def srt(ver, name):
    tl = json.load(open(f'{ROOT}/07 - PROJETOS EDITAVEIS/timelines/{ver}.json'))
    def fix(w): return w.replace('suporte…', 'suporte')
    blocks = []
    for sid, S in tl['segs'].items():
        ws = []; i = 0
        while i < len(S['words']):
            w = S['words'][i]
            if w['w'].lower() == 'éle' and i + 1 < len(S['words']) and S['words'][i + 1]['w'].lower().startswith('cá'):
                ws.append(dict(w='LK' + S['words'][i + 1]['w'][2:], s=w['s'], e=S['words'][i + 1]['e'])); i += 2; continue
            ws.append(dict(w=fix(w['w']), s=w['s'], e=w['e'])); i += 1
        o = []; k = 0
        while k < len(ws):
            hit = None
            for ph, rep in (('catorze mil e quinhentos reais', 'R$ 14,5 mil'), ('quatorze mil e quinhentos', 'R$ 14,5 mil'), ('três mil reais', 'R$ 3 mil'), ('quatro vírgula oitenta e cinco', '4,85')):
                n = len(ph.split())
                if ' '.join(x['w'].lower().strip('.,?!…:') for x in ws[k:k + n]) == ph: hit = (rep, n); break
            if hit:
                lw = ws[k + hit[1] - 1]['w']; p = re.findall(r'[.,!?…:]+$', lw)
                o.append(dict(w=hit[0] + (p[0] if p else ''), s=ws[k]['s'], e=ws[k + hit[1] - 1]['e'])); k += hit[1]; continue
            if ' '.join(x['w'].lower().strip('.,?!…:') for x in ws[k:k + 4]) == 'vinte e cinco mil':
                j = k + 3
                if j + 1 < len(ws) and ws[j + 1]['w'].lower().strip('.,?!…:') == 'reais': j += 1
                p = re.findall(r'[.,!?…:]+$', ws[j]['w']); o.append(dict(w='R$ 25 mil' + (p[0] if p else ''), s=ws[k]['s'], e=ws[j]['e'])); k = j + 1; continue
            o.append(ws[k]); k += 1
        ws = o
        cur = []
        for k, w in enumerate(ws):
            cur.append(w)
            rem = 0
            for x in ws[k + 1:]:
                rem += 1
                if x['w'][-1] in '.?!,…:': break
            tail = 0 < rem <= 2 and w['w'][-1] not in '.?!,…:'
            if (len(cur) >= 6 and not tail) or len(cur) >= 8 or (w['w'][-1] in '.?!,…:' and len(cur) >= 3) or k == len(ws) - 1:
                blocks.append(cur); cur = []
    fmt = lambda t: f'{int(t // 3600):02d}:{int(t % 3600 // 60):02d}:{int(t % 60):02d},{int(round(t % 1 * 1000)) % 1000:03d}'
    with open(f'{SRTD}/{name}.srt', 'w', encoding='utf-8') as f:
        for n, b in enumerate(blocks, 1):
            s = b[0]['s']; e = min(b[-1]['e'] + .35, blocks[n][0]['s'] - .02 if n < len(blocks) else b[-1]['e'] + .6) if n < len(blocks) else b[-1]['e'] + .6
            f.write(f"{n}\n{fmt(s)} --> {fmt(e)}\n{' '.join(x['w'] for x in b)}\n\n")

def main(ver, still=False):
    os.makedirs(TMP, exist_ok=True); os.makedirs(SRTD, exist_ok=True)
    name = NOMES[ver]; tl = f'../timelines/{ver}.json'
    run([PY, 'make_timeline.py', ver])
    if still:
        run(['node', 'render.js', tl, f'{TMP}/{ver}.png', '--still', ','.join(str(x) for x in range(1, 70, 2))]); return
    # cues (mesmo para todas as variações)
    run(['node', 'render.js', tl, f'{TMP}/{ver}.png', '--still', '0.5'])
    run([PY, 'mix.py', ver])
    jobs = [('9x16', [], ''), ('9x16', ['--nocap'], '_SEM_LEGENDA'), ('4x5', ['--feed'], ''), ('4x5', ['--feed', '--nocap'], '_SEM_LEGENDA')]
    def job(j):
        fmt, flags, suf = j; silent = f'{TMP}/{ver}_{fmt}{suf}.mp4'
        subprocess.run(['node', 'render.js', tl, silent] + flags, check=True, cwd=ENG)
        final = f'{OUT}/{FMT_DIR[fmt]}/{name}_{fmt}{suf}.mp4'; os.makedirs(os.path.dirname(final), exist_ok=True)
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', silent, '-i', f'{ROOT}/03 - VOZES E NARRACOES/mix_{ver}.wav',
                        '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '320k', '-ar', '48000', '-shortest',
                        '-movflags', '+faststart', final], check=True)
        return final
    with cf.ThreadPoolExecutor(2) as ex:
        for r in ex.map(job, jobs): print('OK', r, flush=True)
    srt(ver, name)

if __name__ == '__main__':
    main(sys.argv[1], '--only-still' in sys.argv)
