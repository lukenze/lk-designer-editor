"""QC objetivo de áudio de voz: transcrição (Whisper large-v3-turbo, local), WER vs roteiro,
F0 mediana (timbre), pausas, clipping, loudness. Uso: python qc_voz.py arquivo.wav "texto esperado" [...]"""
import os
import sys, json, re, unicodedata, numpy as np, soundfile as sf, torch, torchaudio, pyloudnorm as pyln
from faster_whisper import WhisperModel
_M = None
def model():
    global _M
    if _M is None: _M = WhisperModel(os.environ.get('LK_WHISPER', '/home/user/lk_models/whisper-large-v3-turbo'), device='cpu', compute_type='int8', cpu_threads=4)
    return _M
def _num(s):
    try:
        from num2words import num2words
        s = re.sub(r'R\$\s*', '', s); s = re.sub(r'(\d)\.(\d{3})', r'\1\2', s)
        s = re.sub(r'\b(\d+) mil\b', lambda m: num2words(int(m.group(1)), lang='pt_BR') + ' mil', s)
        return re.sub(r'\d+', lambda m: num2words(int(m.group(0)), lang='pt_BR'), s)
    except Exception: return s
def norm(s):
    s = _num(s.replace('reais', ''))
    s = unicodedata.normalize('NFD', s.lower()); s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    s = s.replace('ele ca', 'lk').replace('l k', 'lk').replace('25', 'vinte e cinco').replace('25 mil', 'vinte e cinco mil')
    return re.sub(r'[^a-z0-9 ]', ' ', s).split()
def wer(ref, hyp):
    r, h = norm(ref), norm(hyp); d = np.zeros((len(r) + 1, len(h) + 1), int); d[:, 0] = range(len(r) + 1); d[0] = range(len(h) + 1)
    for i in range(1, len(r) + 1):
        for j in range(1, len(h) + 1): d[i, j] = min(d[i - 1, j] + 1, d[i, j - 1] + 1, d[i - 1, j - 1] + (r[i - 1] != h[j - 1]))
    return d[-1, -1] / max(1, len(r))
def qc(path, ref, words=False):
    a, sr = sf.read(path, dtype='float32'); a = a if a.ndim == 1 else a.mean(1)
    import librosa
    a16 = librosa.resample(a, orig_sr=sr, target_sr=16000)
    segs, info = model().transcribe(a16, language='pt', word_timestamps=True, beam_size=5, vad_filter=False)
    segs = list(segs); hyp = ' '.join(s.text.strip() for s in segs)
    ww = [dict(word=w.word.strip(), start=round(float(w.start), 3), end=round(float(w.end), 3), p=round(float(w.probability), 3)) for s in segs for w in (s.words or [])]
    t = torch.from_numpy(a)[None]
    f0 = torchaudio.functional.detect_pitch_frequency(t, sr, frame_time=.03, freq_low=60, freq_high=300)[0].numpy()
    hop = int(.01 * sr); e = np.array([np.sqrt(np.mean(a[i:i + hop] ** 2)) for i in range(0, len(a) - hop, hop)])
    voiced = e > e.max() * .05; f0v = f0[np.linspace(0, len(f0) - 1, len(voiced)).astype(int)][voiced]
    sil = ~voiced; runs = []; c = 0
    for s_ in sil:
        if s_: c += 1
        else:
            if c >= 25: runs.append(c / 100)
            c = 0
    return dict(arquivo=path.split('/')[-1], duracao=round(len(a) / sr, 2), transcricao=hyp, wer=round(wer(ref, hyp), 3),
                f0_mediana_hz=round(float(np.median(f0v)), 1), f0_p10_p90=[round(float(np.percentile(f0v, 10)), 1), round(float(np.percentile(f0v, 90)), 1)],
                pausas_maiores_250ms=[round(x, 2) for x in runs], pico_dbfs=round(20 * np.log10(np.abs(a).max() + 1e-9), 2),
                clipping_amostras=int((np.abs(a) > .999).sum()), lufs=round(float(pyln.Meter(sr).integrated_loudness(a)), 1),
                prob_media_palavras=round(float(np.mean([w['p'] for w in ww])) if ww else 0, 3), **({'words': ww} if words else {}))
if __name__ == '__main__':
    print(json.dumps(qc(sys.argv[1], sys.argv[2]), ensure_ascii=False, indent=1))
