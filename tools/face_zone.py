"""face_zone.py (U1, 2026-12-17; rulebook 8 'the face zone'): an arm, a hand or a held prop drawn OVER a face's eye zone, judged from the engine's
geometry (works on EVERY look; face_intrude.py's colour judge is blind on the real-people look: an arm in skin colour over the eyes slipped through s209).

  python -X utf8 tools/face_zone.py <silent.frames.json | dry.frames.json> [--json out.json]

The U1 engine logs per frame `fz` = [who, draw#, x, y, drawn head radius, front] and `ar` = [who, draw#, side, shoulder xy, elbow xy, wrist xy, hand xy,
arm radius, hand radius, holds a prop] (screen px). An arm is drawn over a face when it is that person's NEAR arm (drawn after the head) or belongs to someone
drawn later. EYE ZONE = an ellipse centred 0.1 r above the head centre, 0.58 r wide x 0.42 r tall (half-axes): eyes, brows, nose; the mouth and the outer ring
(a cup at the lips, a phone at the ear) are allowed. A limb's centre line (inflated by half its radius; a held prop: the hand x1.6) inside the zone = a hit.
FAIL: the same face hit for >= 3 frames in a row (0.1 s) outside transitions. Judged 0 head-frames while people were on screen = FAIL (a blind check).
"""
import json
import sys

RUN = 3


def hit(h, arm):
    _, _, x, y, r = h[:5]
    cx, cy, ax, ay = x, y - 0.1 * r, 0.58 * r, 0.42 * r
    pts = arm[3:11]
    P = [(pts[i], pts[i + 1]) for i in range(0, 8, 2)]
    aR, hR, hold = arm[11], arm[12], arm[13] if len(arm) > 13 else 0
    def inside(px, py, rr):
        return ((px - cx) / (ax + rr)) ** 2 + ((py - cy) / (ay + rr)) ** 2 < 1
    for (x0, y0), (x1, y1) in zip(P[1:], P[2:]):          # forearm + hand segment (the upper arm stays at the side by construction)
        for k in range(9):
            u = k / 8
            if inside(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, 0.5 * aR):
                return True
    return inside(P[3][0], P[3][1], 0.5 * hR * (1.6 if hold else 1))


def main():
    a = sys.argv[1:]
    if not a:
        print(__doc__)
        sys.exit(2)
    j = json.load(open(a[0], encoding='utf-8'))
    F = j['frames']
    fps = j.get('fps', 30)
    step = (F[1]['t'] - F[0]['t']) if len(F) > 1 else 1 / fps
    need = max(1, int(round(RUN / (step * fps))))
    has = any('fz' in f for f in F)
    judged, streak, fails, worst = 0, {}, [], {}
    for f in F:
        if f.get('zt'):
            streak.clear()
            continue
        hits = set()
        for h in f.get('fz') or []:
            if not (0 < h[2] < 1080 and 0 < h[3] < 1920) or h[4] < 12:
                continue
            judged += 1
            for arm in f.get('ar') or []:
                over = (arm[0] == h[0] and arm[1] == h[1] and arm[2] in ('F', 'BF')) or (arm[0] != h[0] and arm[1] > h[1])
                if over and hit(h, arm):
                    hits.add(f'{h[0]}<-{arm[0]}:{arm[2]}')
        for k in list(streak):
            if k not in hits:
                if streak[k][1] >= need:
                    fails.append(f'{k} {streak[k][0]:.2f}-{f["t"]:.2f} s (f{int(round(streak[k][0] * fps))})')
                del streak[k]
        for k in hits:
            streak[k] = [streak.get(k, [f['t'], 0])[0], streak.get(k, [0, 0])[1] + 1]
    for k, (t0, n) in streak.items():
        if n >= need:
            fails.append(f'{k} {t0:.2f}- s (f{int(round(t0 * fps))})')
    people = any(f.get('hd') for f in F)
    if not has:
        verdict = 'SKIP (no face-zone log: re-render with the U1 engine)'
    elif people and judged == 0:
        verdict = 'FAIL'
        fails.append('judged 0 head-frames while people are on screen (blind)')
    else:
        verdict = 'FAIL' if fails else 'PASS'
    print(f'FACE ZONE: {verdict} ({judged} head-frames judged by geometry)' + (' | ' + '; '.join(fails[:20]) if fails else ''))
    if '--json' in a:
        json.dump({'verdict': verdict, 'fails': fails, 'judged': judged}, open(a[a.index('--json') + 1], 'w'))
    sys.exit(1 if fails or not has else 0)


if __name__ == '__main__':
    main()
