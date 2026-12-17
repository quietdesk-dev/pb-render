"""face_intrude.py (2026-11-26, rules builder A): does anything that is not the face get drawn ON a face?

  python -X utf8 tools/face_intrude.py <video.mp4> --shots <render silent.frames.json> [--spec kit/wide/v3lNNN.js] [--allow who=#hex,#hex ...]
         [--json out.json] [--crops outdir] [--quiet]

EVERY frame (30 fps, one frame in memory at a time). For every head circle the engine logged (frames.json `hd` = [x, y, r, who], video pixels) it looks
inside the disc shrunk 8 % (skips the light outline ring) and sorts each pixel:
  OK      achromatic (head black, eye white, the grey outline, anti-aliasing): saturation <= 0.35 or value <= 0.30
  OK      expression colours: dark mouth reds (red/magenta hue, value <= 0.55)
  OK      the head's OWN colours: chromatic colours that sit on that person's head in >= 60 % of their frames (caps, masks, hair, glasses: s203 surgeons)
  OK      --allow who=#hex,... (who '*' = everyone) and --spec <spec.js>: colours a spec puts on a face on purpose (scrubs() caps + masks, hex colours on
          scrubs( / X.tops( lines, and `// FACE-ALLOW: who=#hex,#hex` comment lines in the spec), matched by hue (+-15 deg) and saturation (+-0.25)
          at any brightness (fades and blends over the black head)
  FOREIGN everything else (a pink top, a tub rim, an x-ray line, a prop, the background through a misplaced head)
FAIL (two ways, each for >= 2 consecutive frames of the same head):
  AREA  foreign colour covers > 4 % of the disc
  LINE  a foreign stripe crosses the face: a straight 3-px band (any angle) through the inner disc is >= 55 % foreign along its chord (thin overlays: the s200 x-ray rim
        line across her face is ~2.5 % of the disc but crosses all of it)
Skipped (not judged): discs that are under 35 % head-black (a scan/x-ray drawing OF the head, or a face mostly covered: FACE-HIDDEN's job), frames within 0.2 s of a shot change (cuts, whips, portals blend there), frames where the head jumps > 0.25 r or grows/shrinks
> 8 % in one frame (log vs picture can be a frame apart on fast moves), discs under 14 px radius or less than 70 % on screen. The bottom caption band
(y 1270-1540) is left out of the disc (captions are checked elsewhere). No head log (old renders such as READY-D d195) = SKIP, not PASS.
"""
import json
import subprocess
import sys

import numpy as np

W, H = 1080, 1920
SHRINK = 0.92
S_MIN, V_MIN = 0.35, 0.30
AREA_FAIL = 0.04
LINE_FAIL = 0.55
RUN = 2
EDGE = 6            # frames (0.2 s) skipped each side of a shot change
OWN_SHARE = 0.60    # a colour bin on >= 60 % of a person's frames is part of that person's head
OWN_MIN = 0.004     # ... when it covers >= 0.4 % of the disc in that frame
CAP_BAND = (1270, 1540)
Q = 32              # colour bins: 8 levels per channel
BLACK_MIN = 0.35    # a judged disc is at least 35 % head-black (value <= 0.16)
SCRUBS = ['#5FC8E0', '#7FE0B8', '#CFEFF8', '#467888', '#6F9CAC']   # kit/lib/short.js scrubs(): caps, mask, mask pleats


def hsv(px):
    mx = px.max(1)
    mn = px.min(1)
    s = (mx - mn) / np.maximum(mx, 1e-3)
    r, g, b = px[:, 0], px[:, 1], px[:, 2]
    d = np.maximum(mx - mn, 1e-3)
    h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
    return h, s, mx


def disc(f_hd, shrink=SHRINK):
    x, y, r, who = f_hd[0], f_hd[1], f_hd[2], f_hd[3]
    rr = int(r * shrink)
    x0, x1 = max(0, x - rr), min(W, x + rr + 1)
    y0, y1 = max(0, y - rr), min(H, y + rr + 1)
    return x, y, rr, who, x0, x1, y0, y1


def stripe(dy, dx, rr):
    """the longest foreign stripe through the inner disc, as a share of its chord: straight lines at any angle (3 deg steps), 3 px thick,
    whose offset from the centre is under 0.7 r. Measured as the share of 1-px steps along the line that hold a foreign pixel."""
    best = 0.0
    lim = int(0.7 * rr / 3)
    for deg in range(0, 180, 3):
        a = np.deg2rad(deg)
        ub = np.round(dx * np.cos(a) + dy * np.sin(a)).astype(np.int64)      # 1-px steps along the line
        db = np.round((-dx * np.sin(a) + dy * np.cos(a)) / 3).astype(np.int64)  # 3-px bands by offset from the centre
        keep = np.abs(db) <= lim
        if keep.sum() < rr * 0.5:
            continue
        key = np.unique((db[keep] + lim) * 100000 + (ub[keep] + 50000))
        steps = np.bincount(key // 100000, minlength=2 * lim + 1)              # distinct steps per band
        off = (np.arange(len(steps)) - lim) * 3.0
        chord = 2 * np.sqrt(np.maximum(rr * rr - off * off, 1))
        best = max(best, float((steps / chord).max()))
    return min(best, 1.0)


def spec_allow(path):
    """colours a spec draws ON faces on purpose: the scrubs() caps/masks (s203) and hex colours on lines that call scrubs( or X.tops("""
    import re
    txt = open(path, encoding='utf-8').read()
    cols = []
    per = {}
    for ln in txt.splitlines():       # explicit declarations: // FACE-ALLOW: me=#8FD0F0,#FFD650   (who '*' = everyone)
        if 'FACE-ALLOW:' in ln:
            for part in ln.split('FACE-ALLOW:', 1)[1].split():
                if '=' in part:
                    w, cs = part.split('=', 1)
                    per.setdefault(w, []).extend(c for c in cs.split(',') if c.startswith('#'))
    for ln in txt.splitlines():
        if 'scrubs(' in ln or 'X.tops(' in ln:
            cols += re.findall(r"#[0-9A-Fa-f]{6}", ln)
    if 'scrubs(' in txt:
        cols += SCRUBS
    if cols:
        per.setdefault('*', []).extend(cols)
    return {w: sorted(set(c.upper() for c in cs)) for w, cs in per.items()}


def parse_allow(args):
    out = {}
    if '--spec' in args:
        for w, cols in spec_allow(args[args.index('--spec') + 1]).items():
            args = args + ['--allow', w + '=' + ','.join(cols)]
    for k, a in enumerate(args):
        if a == '--allow' and k + 1 < len(args):
            who, cols = args[k + 1].split('=', 1)
            out.setdefault(who, []).extend(np.array([int(c.strip().lstrip('#')[i:i + 2], 16) for i in (0, 2, 4)], np.float32) for c in cols.split(','))
    return out


def judge_frames(fr):
    """which (frame, head) pairs are judged: not near a shot change, head not jumping, big enough, on screen"""
    n = len(fr)
    shot_change = [i for i in range(1, n) if fr[i].get('shot') != fr[i - 1].get('shot')]
    near = np.zeros(n, bool)
    for i in shot_change:
        near[max(0, i - EDGE):min(n, i + EDGE)] = True
    for i, f in enumerate(fr):
        if f.get('zt'):
            near[i] = True
    ok = {}
    for i, f in enumerate(fr):
        if near[i]:
            continue
        for hi, h in enumerate(f.get('hd') or []):
            x, y, rr, who, x0, x1, y0, y1 = disc(h)
            if rr < 14:
                continue
            if x1 <= x0 or y1 <= y0 or (x1 - x0) * (y1 - y0) < 0.7 * (2 * rr + 1) ** 2:
                continue
            fast = False
            for j in (i - 1, i + 1):
                if 0 <= j < n:
                    other = [g for g in (fr[j].get('hd') or []) if g[3] == who]
                    if not other:
                        continue
                    g = min(other, key=lambda g: (g[0] - h[0]) ** 2 + (g[1] - h[1]) ** 2)
                    if ((g[0] - h[0]) ** 2 + (g[1] - h[1]) ** 2) ** 0.5 > 0.25 * h[2] or abs(g[2] - h[2]) > 0.08 * h[2]:
                        fast = True
            if not fast:
                ok[(i, hi)] = True
    return ok


def main():
    args = sys.argv[1:]
    if not args or '--shots' not in args:
        print(__doc__)
        sys.exit(2)
    path = args[0]
    j = json.load(open(args[args.index('--shots') + 1], encoding='utf-8'))
    fr = j.get('frames', [])
    nhd = sum(1 for f in fr if f.get('hd'))
    if not nhd:
        print('FACE INTRUDE: SKIP (this render logged no head circles `hd`: re-render with the current engine to check faces)')
        sys.exit(0)
    allow = parse_allow(args)
    ok = judge_frames(fr)
    cmd = ['ffmpeg', '-v', 'error', '-i', path, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE, bufsize=W * H * 3)
    bins_by_who = {}     # who -> [frames judged, per colour bin: frames where it covers >= OWN_MIN of the disc]
    i = 0
    store = {}
    while i < len(fr):
        b = p.stdout.read(W * H * 3)
        if len(b) < W * H * 3:
            break
        img = None
        for hi, h in enumerate(fr[i].get('hd') or []):
            if (i, hi) not in ok:
                continue
            if img is None:
                img = np.frombuffer(b, np.uint8).reshape(H, W, 3)
            x, y, rr, who, x0, x1, y0, y1 = disc(h)
            st = max(1, rr // 60)     # big heads are sampled every st px (a disc is judged on ~120 px across; a 3-px line on a 50-px head stays whole)
            c = img[y0:y1:st, x0:x1:st].astype(np.float32)
            yy, xx = np.mgrid[y0:y1:st, x0:x1:st]
            m = ((xx - x) ** 2 + (yy - y) ** 2 <= rr * rr) & ~((yy >= CAP_BAND[0]) & (yy < CAP_BAND[1]))
            if m.sum() * st * st < 0.6 * np.pi * rr * rr:
                continue
            hh, s, v = hsv(c.reshape(-1, 3) / 255.0)
            hh, s, v = hh.reshape(m.shape), s.reshape(m.shape), v.reshape(m.shape)
            if ((v <= 0.16) & m).sum() < BLACK_MIN * m.sum():
                continue          # not a black head here: a scan / x-ray cutaway of the head (s202 'how the chair helps') or a face covered past 65 %
            chrom = m & (s > S_MIN) & (v > V_MIN)
            mouth = chrom & (v <= 0.55) & ((hh < 30) | (hh > 300))
            cand = chrom & ~mouth
            cols = allow.get(who, []) + allow.get('*', [])
            if cols and cand.any():
                ch, cs = hh[cand], s[cand]
                near = np.zeros(len(ch), bool)
                for col in cols:      # same hue (+-15 deg) and saturation (+-0.25), any brightness: the colour faded or blended over the black head
                    ah, as_, _ = hsv(col[None, :] / 255.0)
                    dh = np.abs(ch - ah[0])
                    near |= (np.minimum(dh, 360 - dh) <= 15) & (np.abs(cs - as_[0]) <= 0.25)
                tmp = cand.copy()
                tmp[cand] = ~near
                cand = tmp
            q = (c // Q).astype(np.int32)
            code = q[..., 0] * 64 + q[..., 1] * 8 + q[..., 2]
            area = m.sum()
            binc = np.bincount(code[cand], minlength=512) / area
            w = bins_by_who.setdefault(who, [0, np.zeros(512)])
            w[0] += 1
            w[1] += binc >= OWN_MIN
            # keep only what the second pass needs (sparse: the candidate pixels' positions + colour bins, the disc's row/column widths)
            ys, xs = np.nonzero(cand)
            store[(i, hi)] = (who, h[2], area, ys.astype(np.int16), xs.astype(np.int16), code[cand].astype(np.int16), m.sum(1).astype(np.int32), m.sum(0).astype(np.int32), ((x - x0) // st, (y - y0) // st, rr // st))
        i += 1
    p.stdout.close()
    p.wait()
    own = {who: set(np.nonzero(cnt / max(1, nf) >= OWN_SHARE)[0].tolist()) for who, (nf, cnt) in bins_by_who.items()}
    # second pass over the stored crops: foreign = candidate pixels whose colour bin (or a neighbour bin) is not the person's own
    events = {}
    judged = 0
    for (i, hi), (who, r, area, ys, xs, codes, mrow, mcol, geo) in store.items():
        judged += 1
        ob = own.get(who, set())
        keep = ~np.isin(codes, list(ob)) if ob else np.ones(len(codes), bool)
        fy, fx = ys[keep], xs[keep]
        frac = len(fy) / area
        cx, cy, rr = geo
        line = 0.0
        if len(fy) >= rr:
            line = stripe(fy.astype(np.float32) - cy, fx.astype(np.float32) - cx, rr)
        kind = 'AREA' if frac > AREA_FAIL else ('LINE' if line >= LINE_FAIL else '')
        events[(i, hi)] = (who, r, frac, line, kind)
    # runs of >= RUN consecutive bad frames per person
    by_who = {}
    for (i, hi), e in events.items():
        by_who.setdefault(e[0], []).append((i, e))
    fails = []
    worst = []
    for who, lst in by_who.items():
        lst.sort(key=lambda z: z[0])
        run = []
        for i, e in lst + [(10 ** 9, (who, 0, 0, 0, ''))]:
            if e[4] and (not run or i == run[-1][0] + 1):
                run.append((i, e))
                continue
            if len(run) >= RUN:
                kinds = sorted(set(z[1][4] for z in run))
                fails.append((run[0][0], run[-1][0], who, '+'.join(kinds), max(z[1][2] for z in run), max(z[1][3] for z in run)))
            run = [(i, e)] if e[4] else []
        top = max(lst, key=lambda z: z[1][2])
        worst.append((who, top[0], top[1][2], max(z[1][3] for z in lst)))
    fails.sort()
    fps = j.get('fps', 30)
    verdict = 'FAIL' if fails else 'PASS'
    tf = lambda k: f'{k / fps:.2f}'
    head = f'FACE INTRUDE: {verdict} ({judged} head-frames judged of {sum(len(f.get("hd") or []) for f in fr)} logged; {len(fails)} bad run(s))'
    if fails:
        head += ' | ' + '; '.join(f'{w} {tf(a)}-{tf(b + 1)} s {k} (foreign up to {fa * 100:.1f} % of the face, stripe {li * 100:.0f} %)' for a, b, w, k, fa, li in fails[:8])
        if len(fails) > 8:
            head += f'; +{len(fails) - 8} more'
    print(head)
    if '--quiet' not in args:
        print('worst frame per person: ' + ', '.join(f'{w} {tf(i)} s foreign {fa * 100:.1f} % (max stripe {li * 100:.0f} %)' for w, i, fa, li in worst))
        print('own colour bins per person: ' + ', '.join(f'{w} {len(b)}' for w, b in own.items()))
    if '--json' in args:
        json.dump({'verdict': verdict, 'fails': [{'who': w, 't0': a / fps, 't1': (b + 1) / fps, 'kind': k, 'foreign': fa, 'stripe': li} for a, b, w, k, fa, li in fails]},
                  open(args[args.index('--json') + 1], 'w', encoding='utf-8'))
    if '--crops' in args and fails:
        out = args[args.index('--crops') + 1]
        for a, b, w, k, fa, li in fails[:12]:
            mid = (a + b) // 2
            h = [g for g in fr[mid]['hd'] if g[3] == w][0]
            s = int(h[2] * 1.6)
            x0, y0 = max(0, h[0] - s), max(0, h[1] - s)
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{mid / fps:.3f}', '-i', path, '-frames:v', '1', '-vf', f'crop={min(2 * s, W - x0)}:{min(2 * s, H - y0)}:{x0}:{y0},scale=320:-1',
                            f'{out}/face_{w}_{mid / fps:.2f}s.png'], check=False)
    sys.exit(1 if fails else 0)


if __name__ == '__main__':
    main()
