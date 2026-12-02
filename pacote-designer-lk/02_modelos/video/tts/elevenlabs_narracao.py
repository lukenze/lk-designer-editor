"""LK · narração via ElevenLabs (somente narração; o resto do pipeline continua gratuito/local).
A chave fica no cofre de rede do ambiente (injetada pelo proxy) — nunca em arquivo ou variável.

Uso:
  python elevenlabs_narracao.py status                   → plano, créditos, disponibilidade das 3 vozes (sem gerar áudio)
  python elevenlabs_narracao.py plano                    → custo estimado em créditos (sem gerar áudio)
  python elevenlabs_narracao.py amostras                 → 1 amostra curta por voz (bloqueado se plano = free)
  python elevenlabs_narracao.py definitiva <voz> [seg..] → narração por segmento (só após sua escolha)
Saída da definitiva: '03 - VOZES E NARRACOES/segmentos_elevenlabs/<seg>.wav' + '<seg>.words.json' (mesmo formato do pipeline)
"""
import sys, os, json, base64, subprocess, urllib.request, urllib.error
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../engine')); sys.path.insert(0, os.path.dirname(__file__))
from versoes import SEG

API = 'https://api.elevenlabs.io'
ROOT = os.environ.get('LK_VIDEO_ROOT', '/home/user/lk/video')
OUTS = f'{ROOT}/03 - VOZES E NARRACOES/amostras_elevenlabs'
OUTD = f'{ROOT}/03 - VOZES E NARRACOES/segmentos_elevenlabs'
VOZES = {  # biblioteca ElevenLabs, PT-BR verificado (validado na API em 15/11/2026)
    'moutella': ('X3j2R63Qu4Gdv6dsU2hB', 'Moutella - Brazilian Mentor'),
    'alex_pinhol': ('xSg25W5Mu4ofKLjuHVJj', 'Alex Pinhol - Brazilian Narrator, São Paulo'),
    'dantas': ('sNOgqySaECh2Vh5sDQNY', 'Dantas - Deep, Warm & Slightly Raspy'),
}
MODELO = 'eleven_multilingual_v2'
AJUSTES = dict(stability=0.5, similarity_boost=0.8, style=0.15, use_speaker_boost=True, speed=1.0)
# Amostra curta e igual para as 3 vozes (~110 caracteres): pergunta + afirmação.
AMOSTRA = 'Sua empresa fatura mais de vinte e cinco mil reais por mês. Mas você sabe… quanto custa conquistar um cliente?'
# Texto para o ElevenLabs: sem os ajustes fonéticos que eram específicos do Qwen
def texto_el(sid):
    from versoes import FONETICO
    if sid in FONETICO: return SEG[sid].replace('E suporte… ao', 'E suporte ao')
    return SEG[sid].replace('éle cá', 'LK').replace('E suporte… ao', 'E suporte ao')

def req(path, body=None):
    h = {'Content-Type': 'application/json'} if body else {}
    # chave: variável de ambiente ELEVENLABS_API_KEY (nunca em arquivo). No ambiente original o proxy injetava o header.
    if os.environ.get('ELEVENLABS_API_KEY'): h['xi-api-key'] = os.environ['ELEVENLABS_API_KEY']
    r = urllib.request.Request(API + path, data=json.dumps(body).encode() if body else None, headers=h)
    try:
        with urllib.request.urlopen(r, timeout=120) as f: return json.loads(f.read())
    except urllib.error.HTTPError as e:
        raise SystemExit(f'ElevenLabs HTTP {e.code}: {e.read()[:300].decode(errors="ignore")}')

def assinatura():
    return req('/v1/user/subscription')

def exige_plano_pago():
    s = assinatura()
    if s.get('tier') == 'free':
        raise SystemExit('BLOQUEADO: a conta está no plano Free (sem licença comercial e sem vozes da biblioteca pela API). '
                         'Ative o Starter e rode novamente. Nenhum crédito foi consumido.')
    return s

def tts(voice_id, texto, mp3_path):
    d = req(f'/v1/text-to-speech/{voice_id}/with-timestamps?output_format=mp3_44100_128',
            dict(text=texto, model_id=MODELO, language_code='pt', voice_settings=AJUSTES))
    open(mp3_path, 'wb').write(base64.b64decode(d['audio_base64']))
    return d.get('alignment') or d.get('normalized_alignment')

def palavras(al):
    """alinhamento por caractere → palavras [{word,start,end}] (formato do pipeline)"""
    out, cur, s0, e0 = [], '', None, None
    for c, s, e in zip(al['characters'], al['character_start_times_seconds'], al['character_end_times_seconds']):
        if c.isspace():
            if cur: out.append(dict(word=cur, start=round(s0, 3), end=round(e0, 3))); cur = ''
            continue
        if not cur: s0 = s
        cur += c; e0 = e
    if cur: out.append(dict(word=cur, start=round(s0, 3), end=round(e0, 3)))
    return out

def para_wav(mp3, wav):
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', mp3, '-ar', '24000', '-ac', '1', wav], check=True)

def main():
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'status'
    if cmd == 'status':
        s = assinatura(); print('plano:', s.get('tier'), '| créditos usados:', s.get('character_count'), '/', s.get('character_limit'))
        for k, (vid, nome) in VOZES.items():
            d = req(f'/v1/shared-voices?page_size=5&language=pt&search={urllib.parse.quote(nome.split(" -")[0])}')
            ok = any(v['voice_id'] == vid for v in d.get('voices', []))
            print(f'  {k:12s} {vid} {"disponível na biblioteca" if ok else "NÃO encontrada"}')
    elif cmd == 'plano':
        segs = sorted(SEG); tot = sum(len(texto_el(s)) for s in segs)
        print(f'amostras: 3 × {len(AMOSTRA)} = {3 * len(AMOSTRA)} créditos')
        print(f'narração definitiva (15 segmentos, cobre as 3 versões): {tot} créditos')
        print(f'total estimado: {3 * len(AMOSTRA) + tot} créditos (Starter: 30.000/mês)')
    elif cmd == 'amostras':
        exige_plano_pago(); os.makedirs(OUTS, exist_ok=True)
        for k, (vid, nome) in VOZES.items():
            mp3 = f'{OUTS}/LK_amostra_{k}.mp3'; tts(vid, AMOSTRA, mp3); print('ok', mp3)
    elif cmd == 'definitiva':
        voz = sys.argv[2]; vid = VOZES[voz][0]; exige_plano_pago(); os.makedirs(OUTD, exist_ok=True)
        log = {}
        from qc_voz import qc
        if os.path.exists(f'{OUTD}/log.json'): log = json.load(open(f'{OUTD}/log.json'))
        for sid in (sys.argv[3:] or sorted(SEG)):
            for tent in range(3):   # QC automático: regera só se a transcrição divergir do roteiro
                mp3 = f'{OUTD}/{sid}.mp3'; al = tts(vid, texto_el(sid), mp3); para_wav(mp3, f'{OUTD}/{sid}.wav')
                r = qc(f'{OUTD}/{sid}.wav', texto_el(sid))
                print(sid, 'tentativa', tent + 1, 'WER', r['wer'], '|', r['transcricao'], flush=True)
                if r['wer'] <= .1: break
            json.dump(palavras(al), open(f'{OUTD}/{sid}.words.json', 'w'), ensure_ascii=False, indent=1)
            log[sid] = dict(voz=voz, voice_id=vid, modelo=MODELO, language_code='pt', ajustes=AJUSTES, texto=texto_el(sid),
                            tentativas=tent + 1, wer=r['wer'], transcricao=r['transcricao'], duracao=r['duracao'])
            json.dump(log, open(f'{OUTD}/log.json', 'w'), ensure_ascii=False, indent=1, default=float)
        json.dump(log, open(f'{OUTD}/log.json', 'w'), ensure_ascii=False, indent=1)
    else:
        print(__doc__)

if __name__ == '__main__':
    import urllib.parse
    main()
