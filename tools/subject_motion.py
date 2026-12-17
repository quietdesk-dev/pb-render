"""SUBJECT-motion check (shorts v3, 2026-11-24): is anything on screen DOING something, apart from the camera?

  python -X utf8 -I tools/subject_motion.py <video.mp4> [--short | --long] [--json out.json] [--strip]

Why: the creator called the 150 zoom-through Shorts "static... just zooming into the picture, no movement going on the screen".
tools/motion_measure.py passes them because a zoom counts as motion. This tool removes the camera first:
  1. frames at 10 fps, small gray (270 px on the short side), blurred
  2. per frame pair: the camera move = a similarity transform (zoom + pan + roll) fitted to ORB feature matches with RANSAC
  3. warp the previous frame by it; what still differs (opened so thin resampling edges vanish) = SUBJECT motion
  4. one-frame pops (a caption word, a label appearing) do not count: a second is ACTIVE only when >= 6 of its 9 pairs move
Works on any mp4 (old short.js, the film engine, Remotion), so it compares engines on the same scale.
Calibration: old zoom-through s065 FAILS (37% active, 8 s still); p05 v3 2:00-3:00 FAILS (people seated under a drifting camera).
PASS (Short): active >= 70% of seconds AND the longest still run <= 3 s AND frame 0 OK. Long: active >= 55%, longest still <= 6 s.
FRAME 0: the first frame is a picture (not flat), the first second is active, the voice starts by 0.5 s.

--short-v2 (2026-11-25, boss-approved widening; study research/shorts-visual-study-2026-11-25.md section 9). The default above is UNCHANGED.
  Counts subject EVENTS instead of only sustained motion: a pair (0.1 s) with >= 0.5% of the frame changing after the camera is removed
  (a pose snap, a face change, a label/counter pop, a cutaway opening, an object moving). Captions are masked out with --masks <json>
  ([[t0, t1, y0, y1], ...] in output pixels: the caption band per time), so karaoke words never count.
  PASS = every shot >= 1.5 s (shots from --shots <render .frames.json> beats, else the detected cuts) has >= 1 event, AND the longest
  stretch with no event <= 2.5 s (calibrated: s065 zoom-through with its captions masked = 3.4 s FAIL; READY-B s195 = 0.8 s PASS), AND frame 0 OK. Active % (the old rule) is printed as INFO next to it. Also reports the share of pairs
  where the camera fit failed (flat 2D worlds: "camera unknown", counted as neither). Filler (walkers/jitter) flags are NOT implemented yet.
"""
import json
import subprocess
import sys

import cv2
import numpy as np

FPS = 10
R_MIN = 0.01       # Short: a pair "moves" when >= 1% of the frame changed after the camera is removed (calibrated 2026-11-24:
                   # old s065 = one waving loop + karaoke words = 37% of seconds; long 16:9 = 0.3%, people are smaller)
PAIRS_ACTIVE = 6   # of 9 pairs in a second


def probe(path):
    o = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height:format=duration",
                        "-of", "json", path], capture_output=True, text=True).stdout
    j = json.loads(o)
    return j["streams"][0]["width"], j["streams"][0]["height"], float(j["format"]["duration"])


def frames(path, w, h):
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", path, "-vf", f"fps={FPS},scale={w}:{h}", "-f", "rawvideo", "-pix_fmt", "gray", "-"],
                         stdout=subprocess.PIPE)
    n = w * h
    while True:
        b = p.stdout.read(n)
        if len(b) < n:
            break
        yield np.frombuffer(b, np.uint8).reshape(h, w)
    p.wait()


def voice_start(path):
    o = subprocess.run(["ffmpeg", "-v", "info", "-t", "3", "-i", path, "-af", "silencedetect=n=-35dB:d=0.05", "-f", "null", "-"],
                       capture_output=True, text=True).stderr
    for ln in o.splitlines():   # the first event decides: silence from 0 -> its end = the start; sound from 0 -> 0
        if "silence_start" in ln:
            st = float(ln.split("silence_start:")[1].split()[0])
            if st > 0.05:
                return 0.0
        if "silence_end" in ln:
            return float(ln.split("silence_end:")[1].split("|")[0])
    return 0.0


def measure(path, rmin=None, masks=None):
    rmin = rmin or R_MIN
    unk = []
    W, H, dur = probe(path)
    sc = 270 / min(W, H)
    w, h = int(round(W * sc / 2) * 2), int(round(H * sc / 2) * 2)
    orb = cv2.ORB_create(600)
    bf = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True)
    k3 = np.ones((3, 3), np.uint8)
    prev = None
    pk = pd = None
    res, cams, cuts, f0std = [], [], 0, None
    for i, f in enumerate(frames(path, w, h)):
        g = cv2.GaussianBlur(f, (5, 5), 0)
        if f0std is None:
            f0std = float(f.std())
        kp, de = orb.detectAndCompute(g, None)
        if prev is not None:
            M = None
            if pd is not None and de is not None and len(kp) > 12 and len(pk) > 12:
                m = bf.match(pd, de)
                if len(m) >= 12:
                    a = np.float32([pk[x.queryIdx].pt for x in m])
                    b = np.float32([kp[x.trainIdx].pt for x in m])
                    M, inl = cv2.estimateAffinePartial2D(a, b, method=cv2.RANSAC, ransacReprojThreshold=2.0)
                    if M is not None and inl is not None and inl.sum() < 10:
                        M = None
            raw = float(np.mean(cv2.absdiff(g, prev)))
            if M is None and raw > 25:   # a cut: nothing to compare
                cuts += 1
                res.append(None)
                cams.append(0.0)
            else:
                fit_failed = M is None   # --short-v2 "camera unknown" (recorded BEFORE the identity fallback)
                if M is None:
                    M = np.float32([[1, 0, 0], [0, 1, 0]])
                pw = cv2.warpAffine(prev, M, (w, h), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
                valid = cv2.erode(cv2.warpAffine(np.full((h, w), 255, np.uint8), M, (w, h)), np.ones((9, 9), np.uint8))
                d = (cv2.absdiff(g, pw) > 18).astype(np.uint8)
                d = cv2.morphologyEx(d, cv2.MORPH_OPEN, k3) & (valid > 0)
                if masks:   # --short-v2: caption bands (output px) blanked for this pair's time
                    tq = i / FPS
                    for m0, m1, y0, y1 in masks:
                        if m0 <= tq < m1:
                            d[max(0, int(y0 / H * h)):min(h, int(y1 / H * h) + 1), :] = 0
                res.append(float(d.mean()))
                unk.append(i if fit_failed else -1)
                zoom = float(np.hypot(M[0, 0], M[0, 1]))
                cams.append(abs(zoom - 1) * 100 + float(np.hypot(M[0, 2], M[1, 2])) / w * 100)
        prev, pk, pd = g, kp, de
    secs = []
    for s in range(int(len(res) // FPS)):
        win = [r for r in res[s * FPS:(s + 1) * FPS - 1] if r is not None]
        mv = sum(r >= rmin for r in win)
        secs.append(1 if (len(win) < 5 or mv >= PAIRS_ACTIVE * len(win) / 9) else 0)
    run = best = 0
    for a in secs:
        run = run + 1 if not a else 0
        best = max(best, run)
    cam_move = float(np.mean([c > 0.15 for c in cams])) if cams else 0
    return {"file": path, "dur": round(dur, 1), "seconds": len(secs), "active_pct": round(100 * sum(secs) / max(1, len(secs)), 1),
            "longest_still_s": best, "camera_moving_pct": round(100 * cam_move, 1), "cuts": cuts,
            "median_subject_area_pct": round(100 * float(np.median([r for r in res if r is not None] or [0])), 2),
            "timeline": "".join("#" if a else "." for a in secs), "f0_std": round(f0std or 0, 1), "f0_active": bool(secs and secs[0]),
            "voice_start_s": round(voice_start(path), 2), "res": res, "unknown_pairs": [u for u in unk if u >= 0]}


def verdict(m, long=False):
    amin, smax = (55, 6) if long else (70, 3)
    mo = m["active_pct"] >= amin and m["longest_still_s"] <= smax
    f0 = m["f0_std"] > 20 and m["f0_active"] and m["voice_start_s"] <= 0.5
    return mo, f0, amin, smax


EV = 0.005   # --short-v2: a pair is a subject EVENT when >= 0.5% of the frame changes after the camera is removed


def verdict_v2(m, shots=None, gap_max=2.5, shot_min=1.5):   # gap_max calibrated 2026-11-25: s065 (masked) 3.4 s FAIL, READY-B s195 0.8 s PASS
    res = m["res"]; n = len(res); t = lambda k: (k + 1) / FPS
    # an EVENT = a SPIKE of subject change that stands out from its own shot's steady level (a pose snap, a face change, a pop, a cutaway
    # opening): r >= 0.5% AND r >= 2.5x the shot's median AND 0.4% above it. A steady loop (an idle wave, a breathing bob) is not an event.
    # A second whose pairs move in a sustained way (the old ACTIVE rule) also counts as alive.
    ev = [False] * n; seg = []; k0 = 0
    for k in range(n + 1):
        if k == n or res[k] is None:
            seg.append((k0, k)); k0 = k + 1
    for a0, a1 in seg:
        vals = [res[k] for k in range(a0, a1)]
        if not vals:
            continue
        med = float(np.median(vals))
        for k in range(a0, a1):
            ev[k] = res[k] >= EV and res[k] >= 2.5 * med and res[k] - med >= 0.004
    act = [0] * n
    for s_ in range(n // FPS):   # the old sustained-motion seconds
        win = [r for r in res[s_ * FPS:(s_ + 1) * FPS - 1] if r is not None]
        if win and sum(r >= R_MIN for r in win) >= PAIRS_ACTIVE * len(win) / 9:
            for k in range(s_ * FPS, min(n, (s_ + 1) * FPS)):
                act[k] = 1
    ev = [ev[k] or bool(act[k]) for k in range(n)]
    # longest stretch with no event (a cut is not an event; it is a new picture, so it ends a gap too)
    gap = best = 0.0; at = 0.0
    for k in range(n):
        if ev[k] or res[k] is None:
            gap = 0.0
        else:
            gap += 1 / FPS
            if gap > best:
                best, at = gap, t(k) - gap
    if not shots:   # shots from the detected cuts
        cuts = [0.0] + [t(k) for k in range(n) if res[k] is None] + [m["dur"]]
        shots = [[a, b, f"cut {a:.1f}"] for a, b in zip(cuts, cuts[1:]) if b - a > 0.05]
    bad = []
    for a, b, lab in shots:
        if b - a < shot_min:
            continue
        ks = [k for k in range(n) if a + 0.2 <= t(k) < b]
        if not any(ev[k] for k in ks):
            bad.append(f"{a:.1f}-{b:.1f} s ({lab})")
    ok = not bad and best <= gap_max
    return ok, round(best, 1), round(at, 1), bad, len(shots), round(100 * sum(ev) / max(1, sum(r is not None for r in res)), 1)


if __name__ == "__main__":
    a = sys.argv[1:]
    path = a[0]
    masks = json.load(open(a[a.index("--masks") + 1])) if "--masks" in a else None
    m = measure(path, 0.003 if "--long" in a else None, masks if "--short-v2" in a else None)
    if "--short-v2" in a:
        shots = None
        if "--shots" in a:
            fj = json.load(open(a[a.index("--shots") + 1], encoding="utf-8"))
            shots = [[b["t0"], b["t1"], b.get("label", "")] for b in fj.get("beats", [])]
        ok2, gap, gat, bad, ns, evpct = verdict_v2(m, shots)
        mo, f0, amin, smax = verdict(m)
        unkp = round(100 * len(m["unknown_pairs"]) / max(1, len([r for r in m["res"] if r is not None])), 1)
        print(f"SUBJECT MOTION v2 (--short-v2): {'PASS' if ok2 else 'FAIL'} (longest stretch with no subject event {gap} s at {gat} s, max 2.5; "
              f"shots >= 1.5 s without an event: {len(bad)} of {ns}{': ' + '; '.join(bad) if bad else ''}; event pairs {evpct}%; camera unknown {unkp}% of pairs; "
              f"captions masked: {'yes' if masks else 'NO'})")
        print(f"  INFO old rule: {'PASS' if mo else 'FAIL'} (active {m['active_pct']}%, need >= {amin}%; longest still {m['longest_still_s']} s, max {smax})")
        print(f"FRAME 0: {'PASS' if f0 else 'FAIL'} (frame-0 contrast {m['f0_std']}, first second active {m['f0_active']}, voice starts {m['voice_start_s']} s)")
        if "--json" in a:
            json.dump({**{k: v for k, v in m.items() if k != "res"}, "v2_pass": ok2, "v2_gap_s": gap, "v2_bad_shots": bad, "old_pass": mo, "f0_pass": f0}, open(a[a.index("--json") + 1], "w"), indent=1)
        sys.exit(0 if (ok2 and f0) else 1)
    mo, f0, amin, smax = verdict(m, "--long" in a)
    print(f"SUBJECT MOTION: {'PASS' if mo else 'FAIL'} (active {m['active_pct']}% of {m['seconds']} s, need >= {amin}%; longest still "
          f"{m['longest_still_s']} s, max {smax}; camera moving {m['camera_moving_pct']}% of pairs; median subject area {m['median_subject_area_pct']}%; cuts {m['cuts']})")
    print(f"FRAME 0: {'PASS' if f0 else 'FAIL'} (frame-0 contrast {m['f0_std']}, first second active {m['f0_active']}, voice starts {m['voice_start_s']} s)")
    print("timeline (# = someone/something moving, . = still apart from the camera):")
    t = m["timeline"]
    for i in range(0, len(t), 60):
        print(f"  {i:4d}s {t[i:i + 60]}")
    if "--json" in a:
        json.dump({**m, "motion_pass": mo, "f0_pass": f0}, open(a[a.index("--json") + 1], "w"), indent=1)
    sys.exit(0 if (mo and f0) else 1)
