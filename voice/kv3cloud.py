"""kv3cloud.py (A3, 2026-12-16): the locked Shorts voice in the cloud = kv3.py run UNCHANGED (verbatim copy next to this file),
plus exact word times from Kokoro's own phoneme durations of the SAME take (no second synthesis, no audio processing).

  python -X utf8 -I voice/kv3cloud.py <models dir> <stub dir> [mode auto|plain|b300] [sections]

- models dir: kokoro-v1.0.onnx + voices-v1.0.bin (the official model-files-v1.0 release, sha256-checked by the workflow).
- stub dir: <stub>/audio/lines.json (the v3 format). Writes <stub>/audio/_take.wav, <id>_N.wav, timeline.json (+ words).
- mode auto (default): the s194 lessons-check recipe = MAX_PHONEME_LENGTH 300 when the whole script is <= 510 phonemes
  (one big batch comes out rushed), else plain kv3 (kokoro-onnx's own balanced 510 batches). plain / b300 force one.
- sections: default "1-N" = ONE whole-script take (the locked recipe).
Voice: am_michael 0.6 + am_puck 0.4, speed 1.15 (kv3's blend), sentence_pause 0.22, clause_pause 0.08 (kv3's call).
"""
import json, os, re, runpy, sys, time, pathlib
import numpy as np, soundfile as sf
import kokoro_onnx
from kokoro_onnx import Kokoro
from kokoro_onnx.tokenizer import Tokenizer
import espeakng_loader

HERE = pathlib.Path(__file__).resolve().parent
MODELS, STUB = pathlib.Path(sys.argv[1]).resolve(), pathlib.Path(sys.argv[2]).resolve()
MODE = sys.argv[3] if len(sys.argv) > 3 and sys.argv[3] else "auto"
AUD = STUB / "audio"
LINES = json.load(open(AUD / "lines.json", encoding="utf-8"))
SECS = sys.argv[4] if len(sys.argv) > 4 and sys.argv[4] else f"1-{len(LINES)}"
VOICE, SPEED, GAP, SR = "am_michael:0.6,am_puck:0.4", "1.15", 0.25, 24000
PUNCT = set(';:,.!?¡¿—…"«»“”()-–')
problems = []

tok = Tokenizer()
print(f"espeak lib {espeakng_loader.get_library_path()} | kokoro-onnx {kokoro_onnx.__dict__.get('__version__', '0.6.1?')}")
full = " ".join(m["text"] for m in LINES)
NPH = len(" ".join(tok.phonemize(full).split()))
if MODE == "auto":
    MODE = "b300" if NPH <= 510 and SECS.count(",") == 0 else "plain"
if MODE == "b300":
    kokoro_onnx.MAX_PHONEME_LENGTH = 300          # = the lessons-check recipe (only _split_phonemes reads this global)
elif MODE != "plain":
    sys.exit(f"bad mode {MODE}")
print(f"{STUB.name}: {len(LINES)} lines, {len(full.split())} words, {NPH} phonemes -> mode {MODE} (batch limit {kokoro_onnx.MAX_PHONEME_LENGTH}), sections {SECS}")

# --- record every Kokoro call kv3 makes: create() == create_timed() minus the timings (kokoro-onnx 0.6.1 source), so the audio is identical
CALLS = []
_prep = Kokoro._prepare


def _prepare(self, *a, **k):
    voice, ph, batches = _prep(self, *a, **k)
    self._last = (ph, [len(b) for b, _ in batches])
    return voice, ph, batches


def create(self, text, voice, speed=1.0, lang="en-us", is_phonemes=False, trim=True, sentence_pause=0.25, clause_pause=0.1, continuous=False):
    a, sr, tm = self.create_timed(text, voice, speed, lang, is_phonemes, trim, sentence_pause, clause_pause, continuous)
    CALLS.append({"text": text, "n": len(a), "timings": tm, "ph": self._last[0], "batches": self._last[1], "k": self})
    return a, sr


Kokoro._prepare, Kokoro.create = _prepare, create

old_argv, old_cwd = sys.argv, os.getcwd()
sys.argv = ["kv3.py", str(STUB), VOICE, SPEED, SECS]
os.chdir(MODELS)
runpy.run_path(str(HERE / "kv3.py"), run_name="__main__")
os.chdir(old_cwd); sys.argv = old_argv

k = CALLS[0]["k"]
print(f"model outputs {[o.name for o in k.sess.get_outputs()]} | has_timings {k.has_timings}")
tlp = AUD / "timeline.json"
tl = json.load(open(tlp, encoding="utf-8"))
json.dump(tl, open(AUD / "timeline.kv3-estimate.json", "w", encoding="utf-8"), indent=1, ensure_ascii=False)


def weights(ws):              # = v3lib.js tl() / v3words.py
    return [max(2, len(re.sub(r"[^A-Za-z0-9]", "", w))) + 1.2 for w in ws]


def phoneme_words(call):
    """[(t0, t1)] per space-separated word of the phoneme string, from the per-phoneme timings (punctuation durations dropped)."""
    pw = call["ph"].split(" ")
    ts = [t for t in call["timings"] if t.phoneme != " "]
    chars = "".join(pw)
    if len(ts) != len(chars) or "".join(t.phoneme for t in ts) != chars:
        raise RuntimeError(f"timings ({len(ts)}) do not line up with the phonemes ({len(chars)})")
    out, i = [], 0
    for w in pw:
        seg = ts[i:i + len(w)]; i += len(w)
        core = [t for t in seg if t.phoneme not in PUNCT] or seg
        out.append((core[0].start, core[-1].end, w))
    return out


def map_words(tokens, pws):
    """text tokens -> [w, t0, t1]. Exact when each token's own phoneme-word count adds up to the take's; else by phoneme letters.
    Tokens that share one phoneme word (or get none) split its time by the tl() letter weights."""
    cnt = [len(tok.phonemize(w).split()) for w in tokens]
    exact = sum(cnt) == len(pws)
    if exact:
        b = list(np.cumsum(cnt))
    else:
        ln = [max(1, len("".join(tok.phonemize(w).split()))) for w in tokens]
        F = np.cumsum(ln) / sum(ln)
        G = np.cumsum([len(p[2]) for p in pws]) / sum(len(p[2]) for p in pws)
        b, last = [], 0
        for f in F[:-1]:
            j = int(np.argmin(np.abs(G - f))) + 1
            j = max(last, j); b.append(j); last = j
        b.append(len(pws))
    b = [0] + [int(x) for x in b]
    out, i = [], 0
    while i < len(tokens):                      # group tokens until the group owns >= 1 phoneme word
        j = i
        while b[j + 1] == b[i] and j + 1 < len(tokens):
            j += 1
        s, e = b[i], b[j + 1]
        if s == e:                               # trailing tokens with nothing left: share the last phoneme word
            s = max(0, e - 1)
        t0, t1 = pws[s][0], pws[e - 1][1]
        grp = tokens[i:j + 1]; wt = weights(grp); tot = sum(wt); c = t0
        for w, x in zip(grp, wt):
            d = (t1 - t0) * x / tot; out.append([w, c, c + d]); c += d
        i = j + 1
    return out, exact


# --- words per line from the section takes (kv3 lays sections out at pos += len/SR + GAP)
ids_sorted = [m["id"] for m in LINES]
words_by_id, exact_all, pos = {}, True, 0.0
if k.has_timings:
    for sec in SECS.split(","):
        a_, b_ = (int(x) for x in sec.split("-")) if "-" in sec else (int(sec), int(sec))
        L = LINES[a_ - 1:b_]
        text = " ".join(m["text"] for m in L)
        call = next(c for c in CALLS if c["text"] == text and not c.get("used"))
        call["used"] = True
        print(f"section {sec}: {len(call['ph'])} phonemes in {len(call['batches'])} batch(es) {call['batches']}, {call['n'] / SR:.2f} s")
        pws = [(t0 + pos, t1 + pos, w) for t0, t1, w in phoneme_words(call)]
        toks = [w for m in L for w in m["text"].split()]
        ws, exact = map_words(toks, pws)
        exact_all &= exact
        if not exact:
            problems.append(f"section {sec}: phoneme words ({len(pws)}) != text words' own count -> letter-mapped")
        i = 0
        for m in L:
            n = len(m["text"].split()); words_by_id[m["id"]] = ws[i:i + n]; i += n
        pos += call["n"] / SR + GAP
    one_take = SECS.count(",") == 0 and (AUD / "_take.wav").exists()
    if one_take:   # re-anchor the line windows on the real word times (kv3's are letter/duration estimates), re-slice the line files
        take, _ = sf.read(AUD / "_take.wav", dtype="float32")
        dur = len(take) / SR
        for n, lid in enumerate(ids_sorted):
            w = words_by_id[lid]
            prev = words_by_id[ids_sorted[n - 1]][-1][2] if n else None
            nxt = words_by_id[ids_sorted[n + 1]][0][1] if n + 1 < len(ids_sorted) else None
            s = max((prev + w[0][1]) / 2 if prev is not None else 0.0, w[0][1] - 0.08)
            e = min((w[-1][2] + nxt) / 2 if nxt is not None else dur, w[-1][2] + 0.12)
            tl[lid]["start"], tl[lid]["end"] = round(s, 3), round(e, 3)
            sf.write(AUD / f"{lid}_N.wav", take[int(round(s * SR)):int(round(e * SR))], SR)   # plain slice, like kv3
    for lid, w in words_by_id.items():
        v = tl[lid]; s, e = v["start"], v["end"]
        v["words"] = [[x, round(min(max(t0, s), e), 3), round(min(max(t1, s), e), 3)] for x, t0, t1 in w]
        v["words_src"] = f"kv3cloud.py: Kokoro phoneme durations of the take ({'exact' if exact_all else 'letter-mapped'}) 2026-12-16"
    json.dump(tl, open(tlp, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
else:
    problems.append("model has no duration output: words from v3words.py (pauses + letters), NOT exact")
    runpy_argv = sys.argv
    sys.argv = ["v3words.py", str(STUB), "--write"]
    runpy.run_path(str(HERE / "v3words.py"), run_name="__main__")
    sys.argv = runpy_argv
    tl = json.load(open(tlp, encoding="utf-8"))

# --- the tl() acceptance test (v3lib.js line 15), so captions never silently fall back to the letter spread
bad = []
for lid, v in tl.items():
    ws = v["text"].split(); q = v.get("words")
    ok = isinstance(q, list) and len(q) == len(ws) and all(a[0] == b and a[1] >= v["start"] - 0.05 and a[2] <= v["end"] + 0.05 and a[1] <= a[2] for a, b in zip(q, ws))
    if not ok:
        bad.append(lid)
if bad:
    problems.append(f"tl() would REJECT the words of {bad}")
est = json.load(open(AUD / "timeline.kv3-estimate.json", encoding="utf-8"))
shift = max(abs(tl[i]["start"] - est[i]["start"]) for i in tl)
last = max(v["end"] for v in tl.values())
take_s = sf.info(str(AUD / "_take.wav")).duration if (AUD / "_take.wav").exists() else last
nw = len(full.split()); wps = nw / take_s
info = {"stub": STUB.name, "mode": MODE, "phonemes": NPH, "batches": [c["batches"] for c in CALLS if c.get("used")],
        "take_s": round(take_s, 3), "words": nw, "words_per_s": round(wps, 2), "has_timings": k.has_timings,
        "words_exact": bool(k.has_timings and exact_all), "max_line_start_shift_vs_kv3_s": round(shift, 3), "problems": problems}
if not 2.8 <= wps <= 3.8:
    problems.append(f"{wps:.2f} words/s is outside 2.8-3.8 (the rushed one-batch take was 4.1)")
json.dump(info, open(AUD / "voice-info.json", "w", encoding="utf-8"), indent=1, ensure_ascii=False)
print(json.dumps(info, ensure_ascii=False))
sys.exit(1 if problems and any(("REJECT" in p or "outside" in p) for p in problems) else 0)
