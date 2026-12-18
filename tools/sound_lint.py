"""sound_lint.py (U1, 2026-12-17; creator note 12-17 #3 + #4): the sound plan obeys the rules (we cannot listen, so the plan is the gate).

  python -X utf8 tools/sound_lint.py <sound.json> [--words <timeline.json>]

FAIL: more whooshes than 1 per 3 transitions (min 1) | two whooshes < 1.5 s apart | any SFX from 0.25 s before to 1.3 s after a "Here's" | two SFX < 0.12 s
apart | no music bed v2 (the very low, ducked, licence-free code bed). short.js X.done applies these rules; this lint proves the plan that reached the mixer.
"""
import json
import re
import sys


def main():
    a = sys.argv[1:]
    if not a:
        print(__doc__)
        sys.exit(2)
    s = json.load(open(a[0], encoding='utf-8'))
    sfx = sorted(s.get('sfx') or [], key=lambda e: e['t'])
    gov = s.get('gov') or {}
    heres = gov.get('heres')
    if heres is None and '--words' in a:
        tl = json.load(open(a[a.index('--words') + 1], encoding='utf-8'))
        heres = [w[1] for v in tl.values() for w in v.get('words') or [] if re.sub(r"[^a-z']", '', w[0].lower()) in ("here's", 'heres')]
    heres = heres or []
    tr = gov.get('transitions')
    fails = []
    wh = [e['t'] for e in sfx if e['name'] == 'whoosh']
    if tr is None:
        fails.append('no transition count (pre-U1 short.js: X.done did not govern the sound)')
    elif len(wh) > max(1, tr // 3):
        fails.append(f'{len(wh)} whooshes for {tr} transitions (max {max(1, tr // 3)})')
    fails += [f'whooshes {x:.2f} + {y:.2f} s < 1.5 s apart' for x, y in zip(wh, wh[1:]) if y - x < 1.5]
    fails += [f'{e["name"]} at {e["t"]:.2f} s in the "Here\'s" window ({h:.2f} s)' for e in sfx for h in heres if h - 0.25 <= e['t'] <= h + 1.3]
    fails += [f'stacked {x["name"]}+{y["name"]} at {x["t"]:.2f} s' for x, y in zip(sfx, sfx[1:]) if y['t'] - x['t'] < 0.12]
    mu = s.get('music') or {}
    if mu.get('v') != 2:
        fails.append('no music bed v2 (very low, ducked) in the plan')
    print(f'SOUND: {"FAIL" if fails else "PASS"} ({len(sfx)} SFX, {len(wh)} whooshes, {tr} transitions, {len(s.get("dropped") or [])} dropped by the rules, music v{mu.get("v", 1)} {mu.get("gainRel")} dB)'
          + (' | ' + '; '.join(fails[:12]) if fails else ''))
    sys.exit(1 if fails else 0)


if __name__ == '__main__':
    main()
