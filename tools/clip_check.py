"""clip_check.py (U1, 2026-12-17; creator note 12-17 #2 "nothing clipped": the s204 timer "6:14" spilled out of its box and was cut by the frame).

  python -X utf8 tools/clip_check.py <silent.frames.json | dry.frames.json> [--json out.json]

Reads the engine log (U1 engine: filmc.html logs every fillText/strokeText screen box as `tx`; fitText() in short.js adds its container box; X.key props as `kp`).
FAIL (each needs a run of frames; zoom-through/transition frames skipped):
  TEXT CUT   a text partly outside the 1080x1920 frame (5-97 % of it visible) for >= 0.3 s   (numbers, tags, signs, badges, board labels, captions)
  SPILL      a fitText() text bigger than its container box (> 3 px out) for >= 0.1 s
  PROP CUT   a key prop (X.key) partly outside the frame (5-90 % of its area visible) for > 0.5 s (rulebook: subject or key prop never cut > 0.5 s)
An old render with no `tx` log = SKIP (not PASS).
"""
import json
import sys

W, H = 1080, 1920
RUN_TEXT, RUN_SPILL, RUN_PROP = 0.3, 0.1, 0.5


def vis(b):
    x0, y0, x1, y1 = b[:4]
    a = max(1, (x1 - x0) * (y1 - y0))
    v = max(0, min(x1, W) - max(x0, 0)) * max(0, min(y1, H) - max(y0, 0))
    return v / a


def runs(hits, fps, need):
    """hits: {key: [t, ...]} -> [(key, t0, t1)] runs at least `need` s long"""
    out = []
    for k, ts in hits.items():
        ts = sorted(ts)
        a = b = ts[0]
        for t in ts[1:] + [1e9]:
            if t - b <= 1.6 / fps:
                b = t
                continue
            if b - a + 1 / fps >= need:
                out.append((k, a, b))
            a = b = t
    return sorted(out, key=lambda r: r[1])


def main():
    a = sys.argv[1:]
    if not a:
        print(__doc__)
        sys.exit(2)
    j = json.load(open(a[0], encoding='utf-8'))
    F = j['frames']
    fps = j.get('fps', 30)
    step = (F[1]['t'] - F[0]['t']) if len(F) > 1 else 1 / fps
    has = any('tx' in f for f in F)
    cut, spill, prop = {}, {}, {}
    for f in F:
        if f.get('zt'):
            continue
        t = f['t']
        for e in f.get('tx') or []:
            txt = str(e[4]).strip()
            if len(txt.replace('.', '').replace(',', '')) == 0:
                continue
            v = vis(e)
            if 0.05 <= v <= 0.97:
                cut.setdefault(txt, []).append(t)
            if len(e) > 6 and e[6]:
                bx = e[6]
                if e[0] < bx[0] - 3 or e[1] < bx[1] - 3 or e[2] > bx[2] + 3 or e[3] > bx[3] + 3:
                    spill.setdefault(txt, []).append(t)
        for k in f.get('kp') or []:
            v = vis(k)
            if 0.05 <= v <= 0.90:
                prop.setdefault(str(k[4]), []).append(t)
    fps_eff = 1 / step
    R = [('TEXT CUT', r) for r in runs(cut, fps_eff, RUN_TEXT)] + [('SPILL', r) for r in runs(spill, fps_eff, RUN_SPILL)] + [('PROP CUT', r) for r in runs(prop, fps_eff, RUN_PROP)]
    fails = [f'{kind} "{k}" {t0:.2f}-{t1:.2f} s (f{int(round(t0 * fps))}-{int(round(t1 * fps))})' for kind, (k, t0, t1) in R]
    verdict = 'SKIP (no text log: re-render with the U1 engine)' if not has else ('FAIL' if fails else 'PASS')
    nt = sum(len(f.get('tx') or []) for f in F)
    print(f'CLIP: {verdict} ({nt} text boxes in {len(F)} frames)' + (' | ' + '; '.join(fails[:20]) if fails else ''))
    if '--json' in a:
        json.dump({'verdict': verdict, 'fails': fails}, open(a[a.index('--json') + 1], 'w'))
    sys.exit(1 if fails or not has else 0)


if __name__ == '__main__':
    main()
