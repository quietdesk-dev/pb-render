"""same_view.py (U1, 2026-12-17; creator note 12-17 #1 + #5): consecutive views must DIFFER, and a camera move that reaches another side is a new view.

  python -X utf8 tools/same_view.py <silent.frames.json | dry.frames.json> [--json out.json]      (the geometry gate; runs on a dry, before any render)
  imported by view_pace.py (its SAME VIEW lines are part of VIEW PACE).

Why VIEW PACE let s204 through: it merged two angles of one place only when the pixels 0.1 s either side of the cut were nearly equal (< 0.07), but
those frames sit inside the whip smear, so sauna_a -> sauna_c (the same wall, clock, timer and man, 30 deg apart) counted as two views, and a "same"
result could only ever merge, never FAIL. Pixel measures cannot tell it either (calibrated on 6 shipped Shorts: the s204 pair is mid-pack), because our
2D people never turn and one-colour rooms look alike from any nearby angle.

THE RULE (geometry, from the engine log, every render since U1 logs `cv` = the 3D ray through the view's centre + `hd` heads):
  For each pair of consecutive views (boards and portal views skipped):
  - a different PLACE (view_pace family)                        -> different
  - a different MAIN SUBJECT (the biggest head is another person, or one side shows nobody = an object insert) -> different
  - else the two centre rays must be >= 45 deg apart (another side of the room / of him); under that = SAME VIEW -> FAIL
    (a zoom or push on the same thing is still the same view: the creator's words).
  A camera move INSIDE one shot (an orbit, a long walk-around) whose ray turns >= 45 deg from where the shot settled is a NEW VIEW (marked ~) from the
  frame where it has turned half of its total; it then also counts as a new view for the pace rules.
Old renders with no `cv` log: SKIP (not PASS) for that pair.
"""
import json
import math
import re
import sys

SAME_DEG = 45.0
SETTLE = 0.3
VARIANTS = r'_(day|night|dark|lit|dusk|dawn|lot|walk|party)$'


def fam(s):
    s = s.rstrip('*~').split('+')[0]
    if s == 'board':
        return 'board'
    f = s
    while re.search(VARIANTS, f):
        f = re.sub(VARIANTS, '', f)
    f = re.sub(r'_[a-z]$', '', f)
    return {'bed_door': 'bed_teen'}.get(f, f)


def _fr(j, t):
    F = j['frames']
    if not F:
        return None
    fps = j.get('fps', 30)
    best = min(F, key=lambda q: abs(q.get('t', 0) - t)) if 't' in F[0] else F[min(len(F) - 1, max(0, int(round(t * fps))))]
    return best


def _main(f):
    hd = [h for h in (f or {}).get('hd') or [] if 0 < h[0] < 1080 and 0 < h[1] < 1920]
    return max(hd, key=lambda h: h[2])[3] if hd else None


def angle(a, b):
    if not a or not b:
        return None
    d = sum(x * y for x, y in zip(a[:3], b[:3]))
    return math.degrees(math.acos(max(-1.0, min(1.0, d))))


def settle_t(v, end):
    d = v['t1'] - v['t0']
    return (v['t1'] - min(SETTLE, d / 2)) if end else (v['t0'] + min(SETTLE, d / 2))


def splits(j, V):
    """camera moves inside a view that turn >= SAME_DEG: return {view index: split time}"""
    out = {}
    F = j.get('frames') or []
    for n, v in enumerate(V):
        if v['set'] == 'board' or v['t1'] - v['t0'] < 1.0:
            continue
        a = _fr(j, settle_t(v, False))
        if not a or not a.get('cv'):
            continue
        seq = [(q['t'], angle(a['cv'], q.get('cv'))) for q in F if v['t0'] + SETTLE <= q.get('t', -1) <= v['t1'] - SETTLE and q.get('cv')]
        tot = max((x for _, x in seq if x is not None), default=0)
        if tot >= SAME_DEG:
            out[n] = next(t for t, x in seq if x is not None and x >= tot / 2)
    return out


def check(j, V):
    """V = views [{set, t0, t1}] in order. Returns (fails, notes)."""
    fails, notes = [], []
    for A, B in zip(V, V[1:]):
        if 'board' in (A['set'], B['set']):
            continue
        if B['set'].endswith('~'):        # the second half of one continuous move: no cut, nothing to compare
            continue
        if fam(A['set']) != fam(B['set']):
            continue
        fa, fb = _fr(j, settle_t(A, True)), _fr(j, settle_t(B, False))
        ma, mb = _main(fa), _main(fb)
        if ma is None or mb is None or ma != mb:
            continue
        ang = angle((fa or {}).get('cv'), (fb or {}).get('cv'))
        if ang is None:
            notes.append(f'SKIP {A["set"]}->{B["set"]} @{B["t0"]:.1f} s (no cam log)')
            continue
        if ang < SAME_DEG:
            fails.append(f'SAME VIEW {A["set"]} -> {B["set"]} @{B["t0"]:.1f} s: same place, same subject ({ma}), only {ang:.0f} deg apart (min {SAME_DEG:.0f}: show another side, another place or another subject)')
        else:
            notes.append(f'ok {A["set"]}->{B["set"]} @{B["t0"]:.1f} s {ang:.0f} deg')
    return fails, notes


def engine_views(j):
    V = []
    for sc in j['scenes']:            # every engine shot is a view (two X.shot calls on one plate = a cut = two views)
        V.append({'set': sc['set'], 't0': sc['t0'], 't1': sc['t1']})
    return V


def main():
    a = sys.argv[1:]
    if not a:
        print(__doc__)
        sys.exit(2)
    j = json.load(open(a[0], encoding='utf-8'))
    V = engine_views(j)
    sp = splits(j, V)
    V2 = []
    for n, v in enumerate(V):
        if n in sp:
            V2 += [{**v, 't1': sp[n]}, {**v, 't0': sp[n], 'set': v['set'] + '~'}]
        else:
            V2.append(v)
    fails, notes = check(j, V2)
    has = any(f.get('cv') for f in j['frames'])
    verdict = 'SKIP (no cam log: re-render with the U1 engine)' if not has else ('FAIL' if fails else 'PASS')
    print(f'SAME VIEW: {verdict} ({len(V2)} views, {len(sp)} move(s) that reach another side)' + (' | ' + '; '.join(fails) if fails else ''))
    for x in notes:
        print('  ' + x)
    if '--json' in a:
        json.dump({'verdict': verdict, 'fails': fails, 'notes': notes, 'splits': sp}, open(a[a.index('--json') + 1], 'w'))
    sys.exit(1 if fails or not has else 0)


if __name__ == '__main__':
    main()
