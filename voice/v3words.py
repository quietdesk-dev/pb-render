"""v3words.py: word times for a v3 Short, snapped to the real pauses in the voice (rules builder B, 2026-11-26).

Why: kit/wide/v3lib.js tl() spread the words of a line by letter count from the line start to the line end. It ignored
the pauses INSIDE a line (commas, a second sentence), so captions and in-line cuts after a comma could be ~0.2-0.4 s early
(the creator's "slight delay" on the pasta Short).

What it does (free, local, numpy only; the audio is only READ, never changed):
  1. reads audio/_take.wav (the one-take voice the mix plays) and makes an RMS loudness curve (20 ms window, 5 ms hop);
  2. inside each line of audio/timeline.json, finds the quiet stretches >= 50 ms: a real pause is deep (6 dB under the
     quiet line) with little energy over 3 kHz; a quiet hiss (f, s, th) only counts when the word before the mark ends in it ("pounds,");
  3. for every punctuation boundary in the line text (a word ending in , . ; : ? !) takes the pause nearest its letter
     estimate (inside a window; each pause used once, in order). The word before it ends where the pause starts, the next
     word starts where the pause ends. A boundary with no pause in its window keeps the letter estimate (printed as "kept").
     Pauses with no punctuation (stop consonants like the "p" in "up") are ignored;
  4. spreads letters only inside the pause-free stretches (the same weights as tl(): max(2, letters) + 1.2);
  5. with --write: backs up timeline.json once as timeline.pre-words.json, then adds "words": [[w, t0, t1], ...] and
     "words_src" to each line object. tl() uses those words when the tokens match the text, else falls back to the old spread.

Usage:  python v3words.py <v3 folder name or path> [--write]
        (default = dry run: prints old vs new start times for the word after each punctuation mark)
"""
import json, re, sys, shutil, wave
from pathlib import Path
import numpy as np

V3 = Path(__file__).resolve().parent / "v3"
PUNCT = re.compile(r"[,.;:?!]$")
WIN, HOP = 0.020, 0.005      # RMS window / hop (s)
MIN_PAUSE = 0.05             # a pause is at least this long (s)
REL_DB = 16.0                # quiet = this many dB under the line's loud level (its 90th percentile)
DEEP_DB = 6.0                # a real pause dips at least this much further under that line
CALM = 0.3                   # under this share over 3 kHz a quiet stretch counts as a pause even when shallow (s195 "forty. This")
WINDOW = 0.36                # a pause counts only this close (s) to the mark's letter estimate: on s195 + s201 the real ones sat
                             # 0.00-0.33 s away, the nearest stop closure that looked like one 0.40 s ("play s|p|orts, and")
WINDOW_SENT = 0.60           # after . ? ! the pause can sit further off (s200 "Genius. [0.37 s] But": 0.37 s from the estimate)
BURST = 0.5                  # the 30 ms after a pause: over this share over 3 kHz = a consonant burst (t, k, p) or a hiss
HISS = 0.6                   # above this share of energy over 3 kHz, a quiet stretch is a fricative (f, s, th), not a pause


def weights(ws):              # = v3lib.js tl(): Math.max(2, w.replace(/[^A-Za-z0-9]/g, '').length) + 1.2
    return [max(2, len(re.sub(r"[^A-Za-z0-9]", "", w))) + 1.2 for w in ws]


def spread(ws, a, b):
    wt = weights(ws); tot = sum(wt); c = a; out = []
    for w, k in zip(ws, wt):
        d = (b - a) * k / tot; out.append([w, c, c + d]); c += d
    return out


def load(wav):
    with wave.open(str(wav)) as f:
        sr, ch, sw, n = f.getframerate(), f.getnchannels(), f.getsampwidth(), f.getnframes()
        raw = f.readframes(n)
    if sw != 2:
        sys.exit(f"{wav}: {8 * sw}-bit audio; only 16-bit PCM is supported")
    x = np.frombuffer(raw, dtype=np.int16).astype(np.float32).reshape(-1, ch).mean(1) / 32768.0
    hop, win = int(sr * HOP), int(sr * WIN)
    nfr = max(1, (len(x) - win) // hop + 1)
    idx = np.arange(nfr) * hop
    sq = np.concatenate([[0.0], np.cumsum(x.astype(np.float64) ** 2)])
    rms = np.sqrt((sq[idx + win] - sq[idx]) / win + 1e-12)
    db = 20 * np.log10(rms)
    tc = (idx + win / 2) / sr          # the centre time of each frame
    return tc, db, x, sr


def hiss(x, sr, a, b):
    """share of the energy above 3 kHz: ~0.8-0.95 in a quiet fricative (f, s, th), ~0-0.4 in a real pause."""
    s = x[int(a * sr):int(b * sr)]
    if len(s) < 64:
        return 0.0
    S = np.abs(np.fft.rfft(s * np.hanning(len(s)))) ** 2
    fr = np.fft.rfftfreq(len(s), 1 / sr)
    return float(S[fr > 3000].sum() / (S.sum() + 1e-12))


BURST_OK = re.compile(r"^(p|t|k|b|d|g|c|q|j|s|z|f|v|th|sh|ch|h|x)")   # next words that may start with a burst/hiss
FRIC_END = re.compile(r"(s|z|x|f|ce|se|sh|th|ch|ge)$")    # the word before the mark ends in a hiss



def line_words(tc, db, x, sr, v):
    ws = [w for w in v["text"].split() if w]
    s, e = v["start"], v["end"]
    m = (tc >= s) & (tc <= e)
    T, D = tc[m], db[m]
    old = spread(ws, s + 0.04, e - 0.08)
    if len(T) < 10:
        return old, old, []
    thr = np.percentile(D, 90) - REL_DB
    loud = D >= thr
    if not loud.any():
        return old, old, []
    on, off = float(T[loud.argmax()]) - WIN / 2, float(T[len(loud) - 1 - loud[::-1].argmax()]) + WIN / 2
    on, off = max(s, on), min(e, off)
    # pauses = quiet runs strictly inside the voiced part
    q = (~loud) & (T > on) & (T < off)
    d = np.diff(np.r_[0, q.astype(int), 0]); r0 = np.where(d == 1)[0]; r1 = np.where(d == -1)[0]
    pauses = [(float(T[a]) - HOP / 2, float(T[b - 1]) + HOP / 2) for a, b in zip(r0, r1)]
    pauses = [(a, b, float(D[(T >= a) & (T <= b)].min()), hiss(x, sr, a, b)) for a, b in pauses if b - a >= MIN_PAUSE]
    pauses = [p for p in pauses if p[2] <= thr - DEEP_DB or p[3] < CALM or p[3] > HISS]   # a pause is deep or hiss-free; a quiet hiss is kept for the rule below
    # letter estimates of each punctuation boundary on the voiced span
    est = spread(ws, on, off)
    bounds = [i for i, w in enumerate(ws[:-1]) if PUNCT.search(w)]
    snaps, used, last, pi = [], -1, on, -1
    for i in bounds:
        t, nw = est[i][2], i - pi
        win = WINDOW_SENT if re.search(r"[.?!]$", ws[i]) else WINDOW          # nw = words before this mark since the last snapped pause
        pe, ns = re.sub(r"[^a-z]", "", ws[i].lower()), re.sub(r"[^a-z]", "", ws[i + 1].lower())
        cand = []
        for j, (a, b, mn, hs) in enumerate(pauses):
            if j <= used or abs((a + b) / 2 - t) > win or a < last + 0.06 * nw or b > off - 0.06 * (len(ws) - 1 - i):
                continue
            if hs > HISS:            # a quiet fricative, not silence: only a boundary when it IS the end/start of the words at the mark
                if FRIC_END.search(pe): a = b          # "pounds," -> the hiss is the end of "pounds"; "and" starts after it
                else: continue                         # "time, not ... fridge": the f of "fridge"; "Minute forty.": the t-f inside "minute forty"
            elif hiss(x, sr, b, b + 0.03) > BURST and not BURST_OK.search(ns):
                continue                               # a stop closure + its burst ("whole t|ime, not"): not the comma when the next word can't start with a burst

            cand.append((abs((a + b) / 2 - t) - 2.0 * (b - a), j, a, b))   # nearest wins; a longer pause wins near-ties (as kv3.py)
        if cand:
            _, j, a, b = min(cand); used = j; snaps.append((i, a, b)); last, pi = b, i
        else:
            snaps.append((i, None, None))
    # spread letters inside each pause-free stretch
    new, i0, a0 = [], 0, on
    for i, a, b in snaps:
        if a is None:
            continue
        new += spread(ws[i0:i + 1], a0, a); i0, a0 = i + 1, b
    new += spread(ws[i0:], a0, off)
    return old, new, {i + 1: (est[i][2], a, b) for i, a, b in snaps}


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if not args:
        sys.exit(__doc__)
    folder = Path(args[0]) if Path(args[0]).exists() else V3 / args[0]
    tlp, wav = folder / "audio" / "timeline.json", folder / "audio" / "_take.wav"
    j = json.load(open(tlp, encoding="utf-8"))
    if not wav.exists() or not any(isinstance(v, dict) and v.get("take") for v in j.values()):
        print(f"== {folder.name}: SKIPPED (no audio/_take.wav or no line with take: true; the mix plays the line wavs, so the take's pauses would be the wrong audio)")
        return
    tc, db, x, sr = load(wav)
    print(f"== {folder.name}: {len(j)} lines, {wav.name}")
    print(f"{'line':<10} {'word after mark':<16} {'old t0':>7} {'new t0':>7} {'shift':>6}  pause")
    shifts = []
    for k, v in sorted(j.items(), key=lambda kv: kv[1]["start"]):
        if not isinstance(v, dict) or "start" not in v:
            continue
        old, new, sn = line_words(tc, db, x, sr, v)
        for i, w in enumerate(new):
            if i in sn:
                _, a, b = sn[i]
                p = f"{a:.2f}-{b:.2f}" if a is not None else "kept (no pause in window)"
                sh = w[1] - old[i][1]; shifts.append(sh)
                print(f"{k:<10} {w[0]:<16} {old[i][1]:7.2f} {w[1]:7.2f} {sh:+6.2f}  {p}")
        v["_new"] = [[w, round(a, 3), round(b, 3)] for w, a, b in new]
    if shifts:
        a = np.abs(shifts)
        print(f"-- {len(shifts)} words after a mark: mean |shift| {a.mean():.2f} s, max {a.max():.2f} s")
    if "--write" in sys.argv:
        bak = tlp.with_name("timeline.pre-words.json")
        if not bak.exists():
            shutil.copy2(tlp, bak)
        for v in j.values():
            if isinstance(v, dict) and "_new" in v:
                v["words"] = v.pop("_new"); v["words_src"] = "v3words.py: pauses in _take.wav + letters between (2026-11-26)"
        json.dump(j, open(tlp, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
        print(f"wrote words into {tlp} (backup {bak.name})")


if __name__ == "__main__":
    main()
