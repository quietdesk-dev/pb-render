"""color_check.py (2026-11-26, creator: READY-D energy drinks = the GOLD STANDARD; "I like the color saturation, that's very important").

  python -X utf8 tools/color_check.py <video.mp4> [--json out.json] [--quiet] [--sim-sat K] [--sim-val K]

Is the Short as saturated and bright as the gold standard (`shorts2d\\kit\\lib\\GOLD-STANDARD.md`)? Light: one ffmpeg decode at 10 fps, 180x320, no ML.
Per frame: HSV mean saturation S and value V (0-1), and colourfulness (Hasler-Suesstrunk, 0-~150). Classes per frame:
  washed = S < 0.30 (pale, grey-white)   dark = V < 0.30   dull = colourfulness < 45
FAIL if any of:
  - whole-Short mean S < 0.48, mean V < 0.45 or mean colourfulness < 65          (gold: S 0.55, V 0.52, colourfulness 79)
  - a washed, dark or dull RUN longer than 3.0 s                                  (gold: longest 1.9 / 1.9 / 1.8 s)
  - washed > 25%, dark > 25% or dull > 40% of the runtime                         (gold: 12% / 17% / 25%)
WARN (fix if cheap): a run over 2.5 s, or a whole-Short mean within 5% of its limit.
A dark board or a pale hospital is fine for a beat (the gold has both); a whole stretch of it is not. Hue is free (each Short needs its own palette).
--sim-sat / --sim-val multiply S / V of every decoded frame (a self-test: READY-D x0.7 saturation or x0.75 brightness must FAIL).
Calibration 2026-11-26 (this tool, 10 fps): READY-D PASS; READY-NEXT: sneeze + hot tub PASS, gum WARN, contact lenses / pepper / 11 days FAIL (numbers in GOLD-STANDARD.md)."""
import json
import subprocess
import sys

import cv2
import numpy as np

W, H, FPS = 180, 320, 10
LIM = dict(S=0.48, V=0.45, colf=65.0)
RUN_FAIL, RUN_WARN = 3.0, 2.5
SHARE = dict(washed=0.25, dark=0.25, dull=0.40)


def main():
    a = sys.argv[1:]
    path = a[0]
    ks = float(a[a.index('--sim-sat') + 1]) if '--sim-sat' in a else 1.0
    kv = float(a[a.index('--sim-val') + 1]) if '--sim-val' in a else 1.0
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', path, '-vf', f'fps={FPS},scale={W}:{H}:flags=area', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    n = W * H * 3
    S, V, CF = [], [], []
    while True:
        b = p.stdout.read(n)
        if len(b) < n:
            break
        f = np.frombuffer(b, np.uint8).reshape(H, W, 3)
        if ks != 1.0 or kv != 1.0:
            hsv = cv2.cvtColor(f, cv2.COLOR_RGB2HSV).astype(np.float32)
            hsv[..., 1] = np.clip(hsv[..., 1] * ks, 0, 255)
            hsv[..., 2] = np.clip(hsv[..., 2] * kv, 0, 255)
            f = cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2RGB)
        hsv = cv2.cvtColor(f, cv2.COLOR_RGB2HSV)
        S.append(hsv[..., 1].mean() / 255)
        V.append(hsv[..., 2].mean() / 255)
        R, G, B = (f[..., i].astype(np.float32) for i in range(3))
        rg, yb = R - G, 0.5 * (R + G) - B
        CF.append(float(np.sqrt(rg.std() ** 2 + yb.std() ** 2) + 0.3 * np.sqrt(rg.mean() ** 2 + yb.mean() ** 2)))
    p.wait()
    S, V, CF = map(np.array, (S, V, CF))
    if not len(S):
        print('COLOR CHECK: FAIL (could not decode the video)')
        sys.exit(1)
    cls = {'washed': S < 0.30, 'dark': V < 0.30, 'dull': CF < 45}

    def runs(m):
        best, cur, at, start = 0, 0, 0, 0
        for i, x in enumerate(m):
            if x:
                if cur == 0:
                    start = i
                cur += 1
                if cur > best:
                    best, at = cur, start
            else:
                cur = 0
        return best / FPS, at / FPS

    mean = dict(S=float(S.mean()), V=float(V.mean()), colf=float(CF.mean()))
    fails, warns = [], []
    for k, lim in LIM.items():
        if mean[k] < lim:
            fails.append(f'mean {k} {mean[k]:.2f} < {lim}')
        elif mean[k] < lim * 1.05:
            warns.append(f'mean {k} {mean[k]:.2f} near the limit {lim}')
    info = {}
    for k, m in cls.items():
        r, at = runs(m)
        sh = float(m.mean())
        info[k] = (sh, r, at)
        if r > RUN_FAIL:
            fails.append(f'{k} run {r:.1f} s at {at:.1f} s (max {RUN_FAIL})')
        elif r > RUN_WARN:
            warns.append(f'{k} run {r:.1f} s at {at:.1f} s')
        if sh > SHARE[k]:
            fails.append(f'{k} {sh:.0%} of the runtime (max {SHARE[k]:.0%})')
    verdict = 'FAIL' if fails else ('WARN' if warns else 'PASS')
    print(f'COLOR CHECK: {verdict} (S {mean["S"]:.2f}, V {mean["V"]:.2f}, colourfulness {mean["colf"]:.0f}; '
          + '; '.join(f'{k} {v[0]:.0%} longest {v[1]:.1f} s' for k, v in info.items()) + ')'
          + ('' if not (fails or warns) else ' | ' + '; '.join(fails + warns)))
    if '--quiet' not in a:
        sec = len(S) // FPS
        print('per second S/V/colourfulness: ' + ', '.join(f'{i}:{S[i * FPS:(i + 1) * FPS].mean():.2f}/{V[i * FPS:(i + 1) * FPS].mean():.2f}/{CF[i * FPS:(i + 1) * FPS].mean():.0f}' for i in range(sec)))
    if '--json' in a:
        json.dump({'verdict': verdict, 'mean': mean, 'classes': {k: {'share': v[0], 'longest': v[1], 'at': v[2]} for k, v in info.items()}, 'fails': fails, 'warns': warns},
                  open(a[a.index('--json') + 1], 'w', encoding='utf-8'))
    sys.exit(1 if fails else 0)


if __name__ == '__main__':
    main()
