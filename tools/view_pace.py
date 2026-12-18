"""view_pace.py (2026-11-26, rules builder A; creator rules + boss rulings 11-26; rule text: pb-visual-formula 'VIEW PACE', GOLD-STANDARD section 0):
does the Short keep moving to NEW views and NEW places, or does it sit in one place and zoom? (picture_pace.py counted every push as a new picture,
so a Short that sat in one yard for 21 s passed; PICTURE PACE is info only in ship.sh since 11-26.)

  python -X utf8 tools/view_pace.py <video.mp4> --shots <render silent.frames.json> [--json out.json] [--quiet] [--debug]

VIEW     one place + one angle (an engine `scenes` set), or ONE board beat. Two angles of the same place whose pictures are nearly the same across
         the cut (thumbnail difference < 0.07) are one view (the background is not clearly different). A hard cut INSIDE an engine shot (one
         0.1-s step holds the change, or the people leave/enter the frame at once: READY-D's ER clock) is a detail insert = a NEW view, same place
         (marked * in the table).
FRAMING  inside a view, picture_pace's drift method finds changes; a change is a new framing only when it is a clear zoom/push (>= 12 % scale,
         measured from the engine's head circles, else by aligning 90x160 grey frames) or a move onto a new subject. A slow creep (< 12 %, same
         subject) is NOT a framing: that view counts as still. Changes within 0.3 s of a view's cut are transition settle and ignored.
PLACE    the set name minus its light/variant (_day _night _dark _lit _dusk _dawn _lot _walk) and angle (_a, _p ...) suffix: yard200_c -> yard200,
         kitchen2_i_night -> kitchen2, dorm_p_lit / dorm_p_dark -> dorm (light changes are the same place). Alias bed_door -> bed_teen.
         All board views together count as at most 2 places; boards break a place run and are not a family for the 35 % rule.
FAIL  a still view > 2.5 s; a view with zooms > 3.0 s, or > 2.5 s with any framing > 1.5 s; one board beat > 2.5 s; the first view > 2.5 s;
      the same place > 5 s in a row; fewer than 5 places; any place > 35 % of the runtime. (A view of 2.5 s or less never fails for its framings.)
WARN  a view > 2.2 s, a place run > 4 s, fewer than 6 places.
Not split: portal cutaways inside a view (s201 [cutaway] beats) and x-ray overlays (s200) stay inside their view (they show the same set).
Calibration 2026-11-26 (shorts2d/NEXT-BUILD-rules-A.md): hot tub v3, choking s202r2, surgery s203r2, pasta s201r1 FAIL; gold READY-D FAILS on its
intro (2.9 s), dorm_p_dark @5.3 (a 2.1 s framing), er_d (3.8 s) and dorm 40 % - reported, not loosened (boss ruling 4).
"""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from picture_pace import FPS, DRIFT, HOLD, frames, dist  # noqa: E402

VIEW_STILL = 2.5
VIEW_ZOOM = 3.0
FRAMING_MAX = 1.5
BOARD_MAX = 2.5
PLACE_RUN = 5.0
MIN_PLACES = 5
FAMILY_SHARE = 0.35
FIRST_MAX = 2.5
WARN_VIEW, WARN_RUN, WARN_PLACES = 2.2, 4.0, 6
VARIANTS = r'_(day|night|dark|lit|dusk|dawn|lot|walk)$'
ALIASES = {'bed_door': 'bed_teen'}


def family(s):
    if s == 'board':
        return 'board'
    if s in ALIASES:
        return ALIASES[s]
    f = s
    while re.search(VARIANTS, f):
        f = re.sub(VARIANTS, '', f)
    f = re.sub(r'_[a-z]$', '', f)
    return ALIASES.get(f, f)


def views_of(j):
    out = []
    for sc in j['scenes']:
        if out and sc['set'] != 'board' and out[-1]['set'] == sc['set']:
            out[-1]['t1'] = sc['t1']
            continue
        out.append({'set': sc['set'], 't0': sc['t0'], 't1': sc['t1']})
    labels = j.get('beats', [])
    for v in out:
        mids = [b['label'].split(' ', 1)[-1][:48] for b in labels if b['t0'] < v['t1'] - 0.05 and b['t1'] > v['t0'] + 0.05]
        v['label'] = ' / '.join(mids)[:70]
    return out


GW, GH = 90, 160         # grey frames for the zoom measure
ZOOM_MIN = 1.12          # boss ruling 11-26: a scale change under ~12 % (a slow creep) is NOT a zoom: the view counts as still
RESID = 0.10             # after the best scale + shift, a mean difference above this = the camera moved onto a NEW subject (a push/pan to a new subject = a framing)
ABRUPT = 0.6             # one 0.1-s step holds >= 60 % of the change and the step is > DRIFT: a cut inside the engine shot = a detail insert = a NEW VIEW (same place)
SAME_VIEW = 0.07         # a cut between two angles of the same place whose pictures are this close is NOT a new view (background not clearly different)


def greys(path):
    import subprocess
    import numpy as np
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-vf', f'fps={FPS},scale={GW}:{GH}:flags=area,format=gray', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(-1, GH, GW).astype(np.float32) / 255.0


def align(A, B):
    """best zoom factor s that maps A onto B (B ~ A scaled by s about the centre, plus a small shift) and the error left over"""
    import numpy as np
    from scipy.ndimage import affine_transform
    cy, cx = GH / 2, GW / 2
    y0, y1, x0, x1 = int(GH * 0.2), int(GH * 0.8), int(GW * 0.2), int(GW * 0.8)
    rows = np.r_[y0:y1]
    keep = ~(((rows >= 1270 / 1920 * GH) & (rows <= 1540 / 1920 * GH)) | ((rows >= 225 / 1920 * GH) & (rows <= 460 / 1920 * GH)))
    Bc = B[y0:y1, x0:x1][keep]
    best = (1.0, 9.0)
    for sc in np.exp(np.linspace(np.log(0.7), np.log(1.43), 37)):
        Z = affine_transform(A, [1 / sc, 1 / sc], offset=[cy - cy / sc, cx - cx / sc], order=1, mode='nearest')
        for dy in range(-6, 7, 2):
            for dx in range(-4, 5, 2):
                e = float(np.abs(Z[y0 + dy:y1 + dy, x0 + dx:x1 + dx][keep] - Bc).mean())
                if e < best[1]:
                    best = (float(sc), e)
    return best


def framings(F, m, t0, t1):
    """framing starts (s) inside one view: picture_pace's drift method restricted to [t0, t1)"""
    a = int(round(t0 * FPS)) + 1          # skip the cut frame itself
    b = min(len(F), int(round(t1 * FPS)))
    if b - a < 2:
        return a, []
    starts = []
    anchor = F[a]
    i = a + 1
    while i < b:
        if dist(F[i], anchor, m) > DRIFT:
            k2 = min(b - 1, i + HOLD - 1)
            if all(dist(F[k], anchor, m) > DRIFT for k in range(i, k2 + 1)) and k2 - i + 1 >= min(HOLD, b - i):
                k = i
                while k + 1 < b and dist(F[k + 1], F[k], m) > DRIFT * 0.45 and k - i < 8:
                    k += 1
                starts.append((i, k))
                anchor = F[k]
                i = k + 1
                continue
        i += 1
    return a, starts


def head_scale(fr, ta, tb):
    """camera zoom between two times from the engine's head circles (same person in both frames): median radius ratio, or None"""
    import numpy as np
    if not fr:
        return None
    fa = fr[min(len(fr) - 1, int(round(ta * 30)))].get('hd') or []
    fb = fr[min(len(fr) - 1, int(round(tb * 30)))].get('hd') or []
    rb = {h[3]: h[2] for h in fb}
    ratios = [rb[h[3]] / h[2] for h in fa if h[3] in rb and h[2] > 5]
    return float(np.median(ratios)) if ratios else None


def classify(F, G, m, a, b, cands, fr=None, dbg=None):
    """sort the drift candidates of one engine shot: 'cut' (an insert = a new view), 'zoom' (a clear zoom/push, >= 12 % scale, or a move onto a
    new subject = a new framing) or 'creep' (under 12 % scale, same subject: ignored, the view stays still)"""
    import numpy as np
    out = []
    ref = a
    for i, k in cands:
        if i - a < 3 or b - i < 3:        # within 0.3 s of the view's cut: transition settle (whip, match cut), not a new framing
            continue
        steps = {q: dist(F[q + 1], F[q], m) for q in range(max(a, i - 3), min(len(F) - 1, i + 2))}
        q = max(steps, key=steps.get)
        big = steps[q]
        nb = max([steps.get(q - 1, 0), steps.get(q + 1, 0)])
        nh0 = fr[min(len(fr) - 1, int(round((i - 3) * 30 / FPS)))].get('nh', 0) if fr else 0
        nh1 = fr[min(len(fr) - 1, int(round((k + 1) * 30 / FPS)))].get('nh', 0) if fr else 0
        if big > DRIFT and (nb < 0.4 * big or (big > 2.5 * DRIFT and (nh0 > 0) != (nh1 > 0))):   # one hard step, or a very big step as the people leave/enter (READY-D's ER clock); a fast tilt/push off a head is NOT an insert
            kind, sc, e = 'cut', 1.0, 0.0
        else:
            hs = head_scale(fr, ref / FPS, k / FPS)
            if hs is not None:
                sc, e = hs, 0.0
            else:      # no head log: chain the zoom step by step (0.1 s apart the frames still align well; one big jump does not)
                sc, e = 1.0, 0.0
                for q in range(ref, min(k, len(G) - 1)):
                    s1, e1 = align(G[q], G[q + 1])
                    sc *= s1
                    e = max(e, e1)
            kind = 'zoom' if abs(np.log(sc)) >= np.log(ZOOM_MIN) else 'creep'
        if dbg is not None:
            dbg.append(f'{i / FPS:.1f}s {kind} scale {sc:.2f} resid {e:.3f} step {big:.3f} nb {nb:.3f}')
        if kind != 'creep':
            out.append((i / FPS, kind))
            ref = k
    return out


def main():
    args = sys.argv[1:]
    if not args or '--shots' not in args:
        print(__doc__)
        sys.exit(2)
    path = args[0]
    j = json.load(open(args[args.index('--shots') + 1], encoding='utf-8'))
    E = views_of(j)
    T = E[-1]['t1']
    F, m = frames(path)
    G = greys(path)
    dbg = [] if '--debug' in args else None
    # 1. two angles of the same place whose pictures are nearly the same across the cut = one view (background not clearly different)
    merged = []
    for v in E:
        if merged and v['set'] != 'board' and merged[-1]['set'] != 'board' and family(v['set']) == family(merged[-1]['set'].split('+')[0]):
            ia, ib = int(round(v['t0'] * FPS)) - 1, int(round(v['t0'] * FPS)) + 1
            if 0 <= ia and ib < len(F) and dist(F[ia], F[ib], m) < SAME_VIEW:
                merged[-1]['t1'] = v['t1']
                merged[-1]['set'] += '+' + v['set'].split('_')[-1]
                continue
        merged.append(dict(v))
    # 2. inside each engine view: drift candidates -> cut (insert = new view, same place) / zoom (new framing) / creep (ignored)
    V = []
    for v in merged:
        a, cands = framings(F, m, v['t0'], v['t1'])
        if v['set'] == 'board':
            V.append({**v, 'fr': [v['t0']]})
            continue
        if dbg is not None:
            dbg.append(f"-- {v['set']} {v['t0']:.1f}-{v['t1']:.1f}")
        cls = classify(F, G, m, a, int(round(v['t1'] * FPS)), cands, j.get('frames'), dbg)
        cur = {**v, 'fr': [v['t0']]}
        for t, kind in cls:
            if kind == 'cut':
                cur['t1'] = t
                V.append(cur)
                cur = {**v, 't0': t, 'fr': [t], 'set': v['set'] + '*'}
            else:
                cur['fr'].append(t)
        V.append(cur)
    # U1 12-17: a move that turns >= 45 deg is a new view (~); consecutive views of one place + one subject < 45 deg apart = SAME VIEW FAIL (same_view.py)
    import same_view as SV
    sp = SV.splits(j, V)
    if sp:
        V = [w for n, v in enumerate(V) for w in ([{**v, 't1': sp[n], 'fr': [f for f in v['fr'] if f < sp[n]] or [v['t0']]}, {**v, 't0': sp[n], 'fr': [sp[n]], 'set': v['set'] + '~'}] if n in sp else [v])]
    svf, svn = SV.check(j, V)
    fails, warns = list(svf), []
    if not any(f.get('cv') for f in j.get('frames') or []):
        warns.append('SAME VIEW not judged (no cam log: pre-U1 render)')
    rows = []
    for n, v in enumerate(V):
        d = v['t1'] - v['t0']
        fam = family(v['set'].rstrip('*~').split('+')[0])
        st = v['fr']
        fl = [b - a for a, b in zip(st, st[1:] + [v['t1']])]
        note = ''
        where = f"{v['set']} @{v['t0']:.1f} s"
        if n == 0 and d > FIRST_MAX:
            fails.append(f'first view {where} lasts {d:.1f} s (max {FIRST_MAX})')
            note = 'FAIL first'
        if v['set'] == 'board':
            if d > BOARD_MAX:
                fails.append(f'board beat @{v["t0"]:.1f} s lasts {d:.1f} s (max {BOARD_MAX})')
                note = note or 'FAIL board'
        elif d > VIEW_STILL:
            if len(fl) == 1:
                fails.append(f'view {where} holds {d:.1f} s with no framing change (max {VIEW_STILL})')
                note = note or 'FAIL still'
            elif d > VIEW_ZOOM:
                fails.append(f'view {where} lasts {d:.1f} s even with {len(fl) - 1} zoom(s) (max {VIEW_ZOOM})')
                note = note or 'FAIL long'
            elif max(fl) > FRAMING_MAX:
                fails.append(f'view {where} {d:.1f} s: a framing holds {max(fl):.1f} s (max {FRAMING_MAX} once a view passes {VIEW_STILL} s)')
                note = note or 'FAIL framing'
        if not note and d > WARN_VIEW:
            warns.append(f'view {where} {d:.1f} s')
            note = 'warn'
        rows.append((n + 1, v['t0'], v['t1'], d, v['set'], fam, fl, note or 'ok', v['label']))
    # place runs (boards break a run)
    runs = []
    base = lambda v: family(v['set'].rstrip('*~').split('+')[0])
    for v in V:
        f = base(v)
        if runs and runs[-1][0] == f and f != 'board':
            runs[-1][2] = v['t1']
        else:
            runs.append([f, v['t0'], v['t1']])
    for f, a, b in runs:
        if f == 'board':
            continue
        if b - a > PLACE_RUN:
            fails.append(f'place {f} {b - a:.1f} s in a row from {a:.1f} s (max {PLACE_RUN})')
        elif b - a > WARN_RUN:
            warns.append(f'place run {f} {b - a:.1f} s')
    tot = {}
    for v in V:
        f = base(v)
        tot[f] = tot.get(f, 0) + v['t1'] - v['t0']
    nb = sum(1 for v in V if v['set'] == 'board')
    fams = [f for f in tot if f != 'board']
    places = len(fams) + min(2, nb)
    if places < MIN_PLACES:
        fails.append(f'{places} places ({", ".join(fams)}{" + boards" if nb else ""}; min {MIN_PLACES})')
    elif places < WARN_PLACES:
        warns.append(f'{places} places (aim {WARN_PLACES}+)')
    for f in fams:
        if tot[f] / T > FAMILY_SHARE:
            fails.append(f'place {f} is {tot[f] / T * 100:.0f} % of the Short (max {FAMILY_SHARE * 100:.0f} %)')
    longest_run = max(((b - a, f, a) for f, a, b in runs if f != 'board'), default=(0, '-', 0))
    verdict = 'FAIL' if fails else 'PASS'
    print(f'VIEW PACE: {verdict} ({len(V)} views, {places} places, {len([r for r in runs])} place runs in {T:.1f} s; longest place run {longest_run[1]} {longest_run[0]:.1f} s; '
          f'share {", ".join(f"{f} {tot[f] / T * 100:.0f}%" for f in sorted(tot, key=lambda z: -tot[z]))})'
          + (' | ' + '; '.join(fails) if fails else '') + (' WARN (' + '; '.join(warns) + ')' if warns else ''))
    if '--quiet' not in args:
        print(f'{"#":>2} {"t0":>5} {"t1":>5} {"dur":>4}  {"view":<18} {"place":<11} {"framings (s)":<22} {"":<12} beat')
        for n, a, b, d, s, f, fl, note, lab in rows:
            print(f'{n:>2} {a:5.1f} {b:5.1f} {d:4.1f}  {s:<18} {f:<11} {" ".join(f"{x:.1f}" for x in fl):<22} {note:<12} {lab}')
    if dbg:
        print(chr(10).join(dbg))
    if '--json' in args:
        json.dump({'verdict': verdict, 'fails': fails, 'warns': warns, 'places': places, 'views': [{'n': r[0], 't0': r[1], 't1': r[2], 'set': r[4], 'place': r[5], 'framings': r[6], 'note': r[7]} for r in rows],
                   'share': {f: tot[f] / T for f in tot}}, open(args[args.index('--json') + 1], 'w', encoding='utf-8'))
    sys.exit(1 if fails else 0)


if __name__ == '__main__':
    main()
