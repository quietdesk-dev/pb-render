"""HOLD gate (K14, 2026-12-22): held things are where they belong. Creator 12-22: ice cream / glass not at his mouth, steering wheel not connected to the car.

  python -X utf8 tools/hold_check.py <dry.frames.json | silent.frames.json> [--from s] [--to s]

Reads what kit/lib/hold.js (and hybrid.js) log for every frame: ho = held things in screen px, cl = [person, clip]. Distances are in HEAD UNITS (the cartoon head is 60 units
high, chin 29.5 under its centre, mouth 12 wide, nose tip 8 above the lips), so the limits hold for every picture size.
FAIL when:
  AT MOUTH   a raised eat / drink prop (up >= 0.9): its mouth point (rim, bite edge, opening, spoon, straw tip) is more than MOUTH units from the lips, or it covers an eye or the nose
  IN HAND    a held thing's grip point is more than HAND units from the palm; a tool's tip is more than TIP units from what it should touch
  FIXED      a thing of the room (steering wheel) moves more than FIX metres against the room; a hand is more than RIM units away from it
  GLUED      an eat / drink clip with the hand up where the spec draws at the raw hand (z.hand in `under`) without hold.js = nobody checked the mouth
  NO WHEEL   somebody drives (a *_drive_* clip) and no fixed wheel is there
Limits (measured 2026-12-22 on v3hold.js): new shots at most 0.8 units from the lips, wheel 0.2 cm; the rejected ice cream 9.3 units, the rejected glass 11.0, the rejected wheel moved 3.6 cm.
Not caught: a TOOL drawn at the raw hand (dentist's drill on crossed hands) is only listed as INFO: look at it, or use hold.js grip.
"""
import argparse, json, math, sys
MOUTH, HAND, TIP, RIM, FIX, UP = 2.5, 3.0, 3.0, 4.0, 0.010, 0.9
ap = argparse.ArgumentParser(); ap.add_argument('frames'); ap.add_argument('--from', dest='a', type=float, default=0); ap.add_argument('--to', dest='b', type=float, default=1e9); ap.add_argument('--quiet', action='store_true'); A = ap.parse_args()
J = json.load(open(A.frames, encoding='utf8')); F = [f for f in J['frames'] if A.a <= f['t'] < A.b]
d = lambda p, q: math.hypot(p[0] - q[0], p[1] - q[1]); bad, st, fixed, info = {}, {}, {}, {}
def fail(rule, f, who, txt, v): e = bad.setdefault((rule, f.get('shot'), who), [f['t'], f['t'], 0, 0, txt]); e[1] = f['t']; e[2] += 1; e[3] = max(e[3], v)
n = 0
for f in F:
    ho = f.get('ho') or []; n += len(ho)
    for e in ho:
        k, who = e['kind'], f"{e.get('who')} {e.get('prop') or e.get('clip')}"; s = e.get('s') or 1; key = (f.get('shot'), who); q = st.setdefault(key, {'mouth': 0, 'hand': 0, 'n': 0, 'up': 0, 't': f['t']}); q['n'] += 1
        if k == 'mouth':
            q['up'] = max(q['up'], e['u'])
            if e['u'] >= UP:
                v = d(e['tip'], e['lips']) / s; q['mouth'] = max(q['mouth'], v)
                if v > MOUTH: fail('AT MOUTH', f, who, f'units from the lips (max {MOUTH})', v)
                if e.get('cover'): fail('COVERS ' + '+'.join(e['cover']), f, who, 'over his face', len(e['cover']))
        if k == 'grip' and e.get('lips'):
            v = d(e['tip'], e['lips']) / s; q['mouth'] = max(q['mouth'], v)
            if v > TIP: fail('TIP', f, who, f'units from its target (max {TIP})', v)
        if k in ('mouth', 'grip', 'fixed') and e.get('hand') and e.get('grip'):
            v = d(e['hand'], e['grip']) / s; q['hand'] = max(q['hand'], v); m = RIM if k == 'fixed' else HAND
            if v > m: fail('IN HAND', f, who, f'units between the palm and the grip (max {m})', v)
        if k == 'fixed': fixed.setdefault(key, []).append((f['t'], e['plate'], e.get('ppm') or 1000, f))
        if k == 'loose':
            if any(a in e['clip'] for a in ('_eat_', '_drink_')):
                if e['up'] > 0.6: fail('GLUED', f, who, 'a thing drawn at the raw hand while the hand is at the face: use hold.js atMouth', e['up'])
            else: info[key] = 'drawn at the raw hand (not an eat / drink clip: look at it)'
    for who, clip in f.get('cl') or []:
        if '_drive_' in clip and not any(e['kind'] == 'fixed' for e in ho): fail('NO WHEEL', f, f'{who} {clip}', 'drives, but no fixed wheel is logged: use hold.js wheel', 1)
for key, L in fixed.items():
    xs, ys = sorted(p[1][0] for p in L), sorted(p[1][1] for p in L); c = (xs[len(xs) // 2], ys[len(ys) // 2])
    for t, p, ppm, f in L:
        v = d(p, c) / ppm; st[key]['fix'] = max(st[key].get('fix', 0), v)
        if v > FIX: fail('FIXED', f, key[1], f'm away from its place in the room (max {FIX})', v)
print(f"HOLD: {'FAIL' if bad else 'PASS'} ({len(st)} held things, {n} logged, {len(bad)} faults)" if n or bad else 'HOLD: PASS (nothing is held through hold.js / z.hand in this film)')
for (r, sh, who), (a, b, c, v, txt) in sorted(bad.items(), key=lambda x: x[1][0]): print(f'  FAIL {r}: {a:.2f}-{b:.2f} s, shot {sh}, {who}: {v:.3g} {txt}, {c} frames')
if not A.quiet:
    for (sh, who), q in sorted(st.items(), key=lambda x: x[1]['t']):
        print(f"  {q['t']:6.2f} s  {who}: mouth / tip off {q['mouth']:.2f}, palm off {q['hand']:.2f} units" + (f", moves {q['fix'] * 100:.1f} cm" if 'fix' in q else '') + (f", up {q['up']:.2f}" + ('  WARN never gets to the mouth' if q['up'] < UP else '') if q['up'] else '') + (f"  INFO {info[(sh, who)]}" if (sh, who) in info else ''))
sys.exit(1 if bad else 0)
