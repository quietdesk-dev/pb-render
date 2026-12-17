"""picture_pace.py (2026-11-25, creator rule "Picture pace" in pb-visual-formula): how long does each distinct PICTURE stay on screen?

  python -X utf8 tools/picture_pace.py <video.mp4> [--shots <render .frames.json>] [--json out.json] [--quiet]

A picture = one place / angle / board. A new picture starts on a cut, a whip, a portal or a match cut into a new place or board, AND when a
continuous push or pull ends on a clearly new framing. Method (no ML, light): frames at 10 fps -> small blurred colour thumbnails (the caption
bands masked out) -> a new picture when the frame has drifted far from the current picture's anchor frame and stays there for 0.3 s (a flash or a
one-frame whip smear does not count). With --shots (the film engine's frames.json) every shot change is also a boundary (beats of the spec).
A-B-A: a new picture that looks like the one two pictures back (you cut back to a shot you just left).
FAIL (GOLD-STANDARD section 8, 2026-11-26): any hold > 3.5 s, more than 1 hold > 3 s, under 15 pictures per 30 s, the first picture > 2.7 s, or any A-B-A.
WARN: a hold > 3 s, under 20 pictures per 30 s, a mean picture over 1.6 s. (Before: FAIL > 4 s, WARN < 9.5 per 30 s; backup picture_pace.py.pre-gold.)
Calibration (2026-11-25): READY-D energy drinks PASS; READY-NEXT pepper (9 s diner intro) + gum (6-7 s boy) FAIL. Numbers in NEXT-BUILD-library.md."""
import json
import subprocess
import sys

import numpy as np

W, H, FPS = 36, 64, 10
DRIFT = 0.115      # mean abs difference (0-1) from the picture's anchor that means "a new framing"
HOLD = 3           # frames (0.3 s) the new state must last
SAME = 0.07        # A-B-A: a new picture this close to the picture two back = a return
FIRST = 2.7        # the first picture: 2.5 s + 0.2 s detection slack (READY-D's one continuous intro move measures 2.6 s)
ABA_MIN = 1.5      # A-B-A counts when BOTH A pictures hold >= 1.5 s (a real cut back; a quick portal in-and-out of the body, as in READY-D, is not)


def frames(path):
    cmd = ['ffmpeg', '-v', 'error', '-i', path, '-vf', f'fps={FPS},scale={W}:{H}:flags=area,gblur=sigma=0.8', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']
    raw = subprocess.run(cmd, capture_output=True, check=True).stdout
    a = np.frombuffer(raw, np.uint8).reshape(-1, H, W, 3).astype(np.float32) / 255.0
    m = np.ones((H, W, 1), np.float32)
    for y0, y1 in ((1270, 1540), (225, 460)):     # the caption bands (bottom default + the top during match cuts), in 1920-px rows
        m[int(y0 / 1920 * H):int(y1 / 1920 * H) + 1] = 0
    return a, m


def dist(a, b, m):
    return float((np.abs(a - b) * m).sum() / (m.sum() * 3))


def main():
    args = sys.argv[1:]
    path = args[0]
    shots = None
    if '--shots' in args:
        j = json.load(open(args[args.index('--shots') + 1], encoding='utf-8'))
        fr = j.get('frames', [])
        fps_j = j.get('fps', 30)
        shots = {}
        prev = None
        for f in fr:
            s = f.get('shot')
            t = f.get('t', 0)
            if prev is not None and s != prev:
                shots[int(round(t * FPS))] = 1
            prev = s
    F, m = frames(path)
    n = len(F)
    bounds = [0]
    anchor = F[0]
    i = 1
    while i < n:
        forced = shots and i in shots and i - bounds[-1] >= HOLD
        if forced or dist(F[i], anchor, m) > DRIFT:
            j = min(n - 1, i + HOLD - 1)
            if forced or all(dist(F[k], anchor, m) > DRIFT for k in range(i, j + 1)):
                # settle: the new picture's anchor is where it stops changing fast (a whip / portal / push lands)
                k = i
                while k + 1 < n and dist(F[k + 1], F[k], m) > DRIFT * 0.45 and k - i < 8:
                    k += 1
                bounds.append(i)
                anchor = F[k]
                i = k + 1
                continue
        i += 1
    bounds.append(n)
    holds = [(bounds[k + 1] - bounds[k]) / FPS for k in range(len(bounds) - 1)]
    mids = [F[min(n - 1, (bounds[k] + bounds[k + 1]) // 2)] for k in range(len(bounds) - 1)]
    aba = [k for k in range(2, len(mids)) if dist(mids[k], mids[k - 2], m) < SAME and holds[k] >= ABA_MIN and holds[k - 2] >= ABA_MIN and holds[k - 1] >= 0.5]
    dur = n / FPS
    over3 = [h for h in holds if h > 3]
    longest = max(holds)
    li = holds.index(longest)
    per30 = len(holds) * 30 / dur
    fails = []
    if longest > 3.5:   # GOLD-STANDARD section 8 (2026-11-26): FAIL > 3.5 s, WARN > 3 s
        fails.append(f'a hold of {longest:.1f} s at {bounds[li] / FPS:.1f} s (max 3.5)')
    if per30 < 15:
        fails.append(f'{per30:.1f} pictures per 30 s (min 15, gold 24.4)')
    if len(over3) > 1:
        fails.append(f'{len(over3)} holds over 3 s (max 1)')
    if holds[0] > FIRST:
        fails.append(f'the first picture lasts {holds[0]:.1f} s (max 2.5 + 0.2 slack)')
    if aba:
        fails.append(f'{len(aba)} A-B-A return(s) at ' + ', '.join(f'{bounds[k] / FPS:.1f} s' for k in aba[:6]))
    verdict = 'FAIL' if fails else 'PASS'
    mean = dur / len(holds)
    warns = ([f'< 20 per 30 s'] if per30 < 20 else []) + ([f'longest {longest:.1f} s > 3'] if longest > 3 else []) + ([f'mean picture {mean:.2f} s > 1.6'] if mean > 1.6 else [])
    warn = ' WARN (' + '; '.join(warns) + ')' if warns else ''
    print(f'PICTURE PACE: {verdict} ({len(holds)} pictures in {dur:.1f} s = {per30:.1f} per 30 s, mean {mean:.2f} s{warn}; longest hold {longest:.1f} s at {bounds[li] / FPS:.1f} s; '
          f'holds > 3 s: {len(over3)}; first picture {holds[0]:.1f} s; A-B-A: {len(aba)})' + ('' if not fails else ' | ' + '; '.join(fails)))
    if '--quiet' not in args:
        print('pictures (start s: hold s): ' + ', '.join(f'{bounds[k] / FPS:.1f}:{holds[k]:.1f}' for k in range(len(holds))))
    if '--json' in args:
        json.dump({'verdict': verdict, 'pictures': len(holds), 'holds': holds, 'starts': [b / FPS for b in bounds[:-1]], 'aba': [bounds[k] / FPS for k in aba], 'per30': per30, 'fails': fails},
                  open(args[args.index('--json') + 1], 'w', encoding='utf-8'))
    sys.exit(1 if fails else 0)


if __name__ == '__main__':
    main()
