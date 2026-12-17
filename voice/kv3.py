"""Voice a v3 Short with Kokoro, smooth: ONE Kokoro call per section (several lines read together, so the sentences
flow; the round-1 michael was line by line = robotic), then cut the take into one file per line at its own pauses.
Speed is set in generation only. Nothing is processed: the line files are plain slices of the take (cut in silence).
  venv/Scripts/python.exe -I kv3.py <v3 folder> <voice[:w],...> <speed> <sections e.g. 1-2,3-4,5-7,8-10> [gap s]
Writes <folder>/audio/<id>_N.wav + audio/timeline.json (start/end per line; the specs spread word times by letters).
Prove the cuts afterwards with shorts2d/kheard.py (transcribes every line file)."""
import json, sys, time, pathlib
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

folder, spec, speed, secs = pathlib.Path(sys.argv[1]), sys.argv[2], float(sys.argv[3]), sys.argv[4]
GAP = float(sys.argv[5]) if len(sys.argv) > 5 else 0.25     # silence between sections (= Kokoro's own sentence pause)
CUTS = json.load(open(folder / 'audio' / '_cuts.json')) if (folder / 'audio' / '_cuts.json').exists() and secs.count(',') == 0 else None   # style B: line start times from shorts2d/kalign.py (one-section takes only)
lines = json.load(open(folder / "audio" / "lines.json", encoding="utf-8"))
k = Kokoro("kokoro-v1.0.onnx", "voices-v1.0.bin")
parts = [p.split(":") for p in spec.split(",")]
voice = parts[0][0] if len(parts) == 1 else sum(k.get_voice_style(v) * float(w) for v, w in parts).astype(np.float32)
SR = 24000
FR = SR // 100   # 10 ms frames


def runs_of_silence(a):
    """(start, end) samples of pauses >= 50 ms (frame RMS under -40 dB of the take's loud level)."""
    n = len(a) // FR
    rms = np.sqrt((a[: n * FR].reshape(n, FR) ** 2).mean(1))
    quiet = rms < np.percentile(rms, 95) * 0.01
    out, i = [], 0
    while i < n:
        if quiet[i]:
            j = i
            while j < n and quiet[j]:
                j += 1
            if j - i >= 5 and i > 0 and j < n:
                out.append((i * FR, j * FR))
            i = j
        else:
            i += 1
    return out


def voiced(a, s, e):   # first/last voiced sample inside [s, e), keeping 80 ms before + 120 ms after (a tight 30 ms trim ate soft
    seg = np.abs(a[s:e]); thr = np.max(np.abs(a)) * 0.01     # first consonants and last t's: "But" -> "The", "hurt" -> "her")
    idx = np.nonzero(seg > thr)[0]
    if not len(idx):
        return s, e
    return max(s, s + idx[0] - int(0.08 * SR)), min(e, s + idx[-1] + int(0.12 * SR))


t0 = time.time(); tl = {}; pos = 0.0; report = []
for sec in secs.split(","):
    a_, b_ = (int(x) for x in sec.split("-")) if "-" in sec else (int(sec), int(sec))
    L = lines[a_ - 1: b_]
    text = " ".join(m["text"] for m in L)
    a, sr = k.create(text, voice=voice, speed=speed, lang="en-us", sentence_pause=0.22, clause_pause=0.08)
    assert sr == SR
    if secs.count(',') == 0: sf.write(folder / 'audio' / '_take.wav', a, SR)   # the whole take (kalign reads it)
    sil = runs_of_silence(a)
    chars = np.cumsum([len(m["text"]) + 1 for m in L])
    if len(L) > 3:   # style B whole takes: each line read ALONE only to measure its length (that audio is thrown away), so the boundaries follow real durations, not letters
        chars = np.cumsum([len(k.create(m['text'], voice=voice, speed=speed, lang='en-us')[0]) for m in L]).astype(float)
        MODEL = True
    else:
        MODEL = False
    cuts, used = [], -1
    for i in range(len(L) - 1):   # each line boundary -> the pause nearest its share of the letters (longer pauses win: 2 s of distance per 1 s of pause)
        est = len(a) * chars[i] / chars[-1]
        if MODEL:   # style B: the mix plays the whole take (_take.wav); line times only drive the pictures -> the duration estimate, snapped to a pause within 0.25 s
            near = [((s + e) / 2, j) for j, (s, e) in enumerate(sil) if j > used and abs((s + e) / 2 - est) < 0.25 * SR]
            c = min(near, key=lambda q: abs(q[0] - est)) if near else (est, used)
            used = c[1]; cuts.append(int(c[0])); report.append(f"  line {L[i + 1]['id']} starts {c[0] / SR:.2f} s ({'pause' if near else 'estimate'})"); continue
        cand = [(abs((s + e) / 2 - est) - 2 * (e - s), j) for j, (s, e) in enumerate(sil) if j > used]   # MODEL: nearest pause, length only breaks near-ties
        if not cand:
            sys.exit(f"{folder.name} section {sec}: no pause left for the cut after line {a_ + i} (use smaller sections)")
        _, j = min(cand); used = j
        cuts.append(int((sil[j][0] + sil[j][1]) / 2))
        report.append(f"  cut after {L[i]['id']}: pause {(sil[j][1]-sil[j][0])/SR:.2f} s, {abs((sil[j][0]+sil[j][1])/2-est)/SR:.2f} s from the letter estimate")
    edges = [0, *cuts, len(a)]
    for i, m in enumerate(L):
        s, e = voiced(a, edges[i], edges[i + 1])
        sf.write(folder / "audio" / f"{m['id']}_N.wav", a[s:e], SR)
        tl[m["id"]] = {"start": round(pos + s / SR, 3), "end": round(pos + e / SR, 3), "onsets": [], "text": m["text"], "tone": 1,
                       "pause_before": 0, "visual": "", "caption": None, "voice": f"kokoro {spec} x{speed}", "take": MODEL}
    pos += len(a) / SR + GAP
json.dump(tl, open(folder / "audio" / "timeline.json", "w", encoding="utf-8"), indent=1, ensure_ascii=False)
last = max(v["end"] for v in tl.values())
words = sum(len(m["text"].split()) for m in lines)
print("\n".join(report))
print(f"{folder.name}: {len(tl)} lines, {last:.1f} s, {words / last * 60:.0f} wpm, voice {spec} x{speed}, made in {time.time() - t0:.0f} s")
