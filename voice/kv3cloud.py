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
import difflib, json, os, re, runpy, sys, time, pathlib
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

# --- exact word times: the models dir may hold add_dur.py's copy (an extra "duration" output, no other change). kokoro-onnx then
# would switch to its timed path (pauses topped up after every mark = a DIFFERENT take), so it is kept on the no-timings path
# (has_timings False, exactly kv3's audio) and the durations are read beside it, batch by batch, like kokoro-onnx 0.6.1 _create_batch.
from kokoro_onnx.sliding import token_edges, timings as mk_timings
from kokoro_onnx.trim import trim as trim_audio
_setup = Kokoro._setup


def setup(self, session, *a, **k):
    _setup(self, session, *a, **k)
    self.dur_out = "duration" in {o.name for o in session.get_outputs()}
    self.has_timings = False
    self._dur, self._bat = None, []
    if self.dur_out:
        run = session.run

        def run_dur(names, inputs, *x):
            out = run(names, inputs, *x)
            self._dur = np.asarray(out[1]).ravel().astype(np.int64)
            return out
        session.run = run_dur


def create_batch(self, phonemes, voice, speed, trim, pause=0.0):
    """= kokoro-onnx 0.6.1 Kokoro._create_batch line for line (same audio); the edges come from the extra output and are kept aside."""
    tokens = self.tokenizer.tokenize(phonemes)
    if not tokens:
        raise ValueError(f"No phonemes of {phonemes!r} are in the model vocabulary")
    self._dur = None
    audio, _ = self._infer(tokens, self._style_for(voice, len(tokens)), speed)
    edges = None
    if self.dur_out:
        if self._dur is None or len(self._dur) != len(tokens) + 2:
            raise RuntimeError(f"duration output: {None if self._dur is None else len(self._dur)} values for {len(tokens)} tokens")
        edges = token_edges(self._dur, len(audio))[1:]
    if trim:
        trimmed, (head, _) = trim_audio(audio)
        audio = trimmed
        if edges is not None:
            edges = np.clip(edges - head, 0, len(audio))
        if pause:
            audio = np.concatenate([audio, np.zeros(int(pause * SR), dtype=audio.dtype)])
    self._bat.append((phonemes, edges, len(audio)))
    return audio, None


Kokoro._setup, Kokoro._create_batch = setup, create_batch
_ct = Kokoro.create_timed


def create_timed(self, text, *a, **k):   # kokoro-onnx's own create_timed (no timings -> no pause top-up = kv3's take), then the
    self._bat = []                        # timings joined like its _create_batches does: phonemes paired with edges + offset
    audio, sr, _ = _ct(self, text, *a, **k)
    spoken, offset = [], 0
    for ph, edges, n in self._bat:
        if edges is not None:
            spoken += mk_timings(self.tokenizer.known(ph), edges + offset, sr)
        offset += n
    if offset != len(audio):
        raise RuntimeError(f"batches add up to {offset} samples, the take has {len(audio)}")
    return audio, sr, spoken


Kokoro.create_timed = create_timed

old_argv, old_cwd = sys.argv, os.getcwd()
sys.argv = ["kv3.py", str(STUB), VOICE, SPEED, SECS]
os.chdir(MODELS)
runpy.run_path(str(HERE / "kv3.py"), run_name="__main__")
os.chdir(old_cwd); sys.argv = old_argv

k = CALLS[0]["k"]
print(f"model outputs {[o.name for o in k.sess.get_outputs()]} | duration output {k.dur_out}")
tlp = AUD / "timeline.json"
tl = json.load(open(tlp, encoding="utf-8"))
json.dump(tl, open(AUD / "timeline.kv3-estimate.json", "w", encoding="utf-8"), indent=1, ensure_ascii=False)


def weights(ws):              # = v3lib.js tl() / v3words.py
    return [max(2, len(re.sub(r"[^A-Za-z0-9]", "", w))) + 1.2 for w in ws]


def token_phonemes(tokens, lines_text):
    """each token's phonemes IN CONTEXT: the line phonemized whole, split at spaces, when that gives one phoneme word per token
    ("a" is "ɐ" in a sentence but "ˈeɪ" alone); else that line's tokens phonemized one by one."""
    out = []
    for text in lines_text:
        ws = text.split(); ctx = tok.phonemize(text).split()
        out += ctx if len(ctx) == len(ws) else ["".join(tok.phonemize(w).split()) for w in ws]
    assert len(out) == len(tokens)
    return out


def map_words(tokens, call, pos, lines_text):
    """text tokens -> [w, t0, t1] from the phoneme timings: each token is phonemized alone, its phonemes are matched character by
    character to the take's phoneme string (difflib, in order), and the token spans its matched phonemes' times (punctuation left out,
    because its "duration" is the pause). espeak merging or splitting words in context ("five-day-old", "ER") still maps.
    A token with no matched phoneme gets the gap between its neighbours, split by the tl() letter weights."""
    B = "".join(call["ph"].split(" "))
    ts = [t for t in call["timings"] if t.phoneme != " "]
    if len(ts) != len(B) or "".join(t.phoneme for t in ts) != B:
        raise RuntimeError(f"timings ({len(ts)}) do not line up with the phonemes ({len(B)})")
    A, own = "", []
    for i, p in enumerate(token_phonemes(tokens, lines_text)):
        A += p; own += [i] * len(p)
    hit = [[] for _ in tokens]
    for a, b, n in difflib.SequenceMatcher(None, A, B, autojunk=False).get_matching_blocks():
        for x in range(n):
            if B[b + x] not in PUNCT:
                hit[own[a + x]].append(b + x)
    nA = sum(1 for c in A if c not in PUNCT)
    share = sum(len(h) for h in hit) / max(1, nA)
    span = [(ts[min(h)].start + pos, ts[max(h)].end + pos) if h else None for h in hit]
    out, prev = [], (ts[0].start + pos)
    i = 0
    while i < len(tokens):
        if span[i] is not None:
            t0 = max(span[i][0], prev); t1 = max(span[i][1], t0)
            out.append([tokens[i], t0, t1]); prev = t1; i += 1
            continue
        j = i
        while j < len(tokens) and span[j] is None:
            j += 1
        t1 = span[j][0] if j < len(tokens) else ts[-1].end + pos
        grp = tokens[i:j]; wt = weights(grp); tot = sum(wt); t1 = max(t1, prev)
        a0, b0, est = prev, t1, 0.05 * tot          # ~0.05 s per letter weight at 3.2 words/s
        if b0 - a0 > 1.5 * est:                      # a long gap holds a pause too: the words sit after it when the word before
            if i and re.search(r"[,.;:?!]$", tokens[i - 1]):   # ends a sentence/clause, else right after that word
                a0 = b0 - est
            else:
                b0 = a0 + est
        c = a0
        for w, x in zip(grp, wt):
            d = (b0 - a0) * x / tot; out.append([w, c, c + d]); c += d
        prev = t1; i = j
    missing = [tokens[i] for i in range(len(tokens)) if span[i] is None]
    run = longest = 0
    for x in span:
        run = run + 1 if x is None else 0; longest = max(longest, run)
    return out, share, missing, longest


# --- words per line from the section takes (kv3 lays sections out at pos += len/SR + GAP)
ids_sorted = [m["id"] for m in LINES]
words_by_id, exact_all, pos = {}, True, 0.0
if k.dur_out:
    for sec in SECS.split(","):
        a_, b_ = (int(x) for x in sec.split("-")) if "-" in sec else (int(sec), int(sec))
        L = LINES[a_ - 1:b_]
        text = " ".join(m["text"] for m in L)
        call = next(c for c in CALLS if c["text"] == text and not c.get("used"))
        call["used"] = True
        print(f"section {sec}: {len(call['ph'])} phonemes in {len(call['batches'])} batch(es) {call['batches']}, {call['n'] / SR:.2f} s")
        toks = [w for m in L for w in m["text"].split()]
        ws, share, missing, longest = map_words(toks, call, pos, [m["text"] for m in L])
        exact = share >= 0.85 and longest <= 1   # a lone unmatched word sits in the gap between two timed words
        exact_all &= exact
        print(f"section {sec}: {share:.0%} of the words' phonemes matched in the take; no match: {missing or 'none'}")
        if not exact:
            problems.append(f"section {sec}: only {share:.0%} phonemes matched / {longest} unmatched words in a row {missing} (spread by letters)")
        i = 0
        for m in L:
            n = len(m["text"].split()); words_by_id[m["id"]] = ws[i:i + n]; i += n
        pos += call["n"] / SR + GAP
    one_take = SECS.count(",") == 0 and (AUD / "_take.wav").exists()
    if one_take:   # re-anchor the line windows on the real word times (kv3's are letter/duration estimates), re-slice the line files
        take, _ = sf.read(AUD / "_take.wav", dtype="float32")
        dur = len(take) / SR
        FR = SR // 100   # Kokoro gives a sentence's last phoneme the pause after it too ("ER." 0.9 s): end each word at its last
        rms = np.sqrt((take[: len(take) // FR * FR].reshape(-1, FR) ** 2).mean(1))   # voiced 10 ms frame (-30 dB under the take's
        loud = rms > np.percentile(rms, 95) * 0.03                                     # loud level) + 30 ms; the audio is only read
        for ws_ in words_by_id.values():
            for w in ws_:
                f0, f1 = int(w[1] * 100), int(w[2] * 100)
                v = np.nonzero(loud[f0:f1])[0]
                if f1 - f0 > 10 and len(v):
                    w[2] = max(w[1] + 0.05, min(w[2], (f0 + v[-1] + 1) / 100 + 0.03))
        def quietest(a, b):   # (s212 "up. She": a gap-midpoint cut sat in the early "Sh" at -14 dB; the quietest frame was -46 dB)
            f0, f1 = int(a * 100), int(np.ceil(b * 100))
            if f1 <= f0 + 1:
                return round((a + b) / 2, 3)
            return (f0 + int(np.argmin(rms[f0:f1])) + 0.5) / 100
        for n, lid in enumerate(ids_sorted):
            w = words_by_id[lid]
            prev = words_by_id[ids_sorted[n - 1]][-1][2] if n else None
            nxt = words_by_id[ids_sorted[n + 1]][0][1] if n + 1 < len(ids_sorted) else None
            s = quietest(prev, w[0][1]) if prev is not None else max(0.0, w[0][1] - 0.08)   # line cuts at the quietest 10 ms
            e = quietest(w[-1][2], nxt) if nxt is not None else min(dur, w[-1][2] + 0.12)     # between the two lines' words
            tl[lid]["start"], tl[lid]["end"] = round(s, 3), round(e, 3)
            sf.write(AUD / f"{lid}_N.wav", take[int(round(s * SR)):int(round(e * SR))], SR)   # plain slice, like kv3
    for lid, w in words_by_id.items():
        v = tl[lid]; s, e = v["start"], v["end"]
        v["words"] = [[x, round(min(max(t0, s), e), 3), round(min(max(t1, s), e), 3)] for x, t0, t1 in w]
        v["words_src"] = f"kv3cloud.py: Kokoro phoneme durations of the take ({'exact' if exact_all else 'partly spread'}) 2026-12-16"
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
        "take_s": round(take_s, 3), "words": nw, "words_per_s": round(wps, 2), "duration_output": k.dur_out,
        "words_exact": bool(k.dur_out and exact_all), "max_line_start_shift_vs_kv3_s": round(shift, 3), "problems": problems}
if not 2.8 <= wps <= 3.8:
    problems.append(f"{wps:.2f} words/s is outside 2.8-3.8 (the rushed one-batch take was 4.1)")
json.dump(info, open(AUD / "voice-info.json", "w", encoding="utf-8"), indent=1, ensure_ascii=False)
print(json.dumps(info, ensure_ascii=False))
sys.exit(1 if problems and any(("REJECT" in p or "outside" in p) for p in problems) else 0)
