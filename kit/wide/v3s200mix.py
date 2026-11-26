"""kit/wide/v3s200mix.py (s200 "How You Invented the Hot Tub", 2026-11-25): the library mixer (kit/lib/mix.py, loaded untouched) + six more
CODE-MADE sound effects for this Short (numpy only, zero licence risk; no voices sampled):
  splash   a water splash (a noise burst through a falling band + droplet plinks)
  fwoosh   a fire catching (a low rumble swelling into a crackly roar)
  bubbles  a fizz of rising bubbles (many tiny upward chirps over a soft hiss)
  yelp     a cartoon slide whistle shooting UP (the rim is hot; not a human voice)
  hum      an electric pump motor (a 60 Hz buzz with harmonics + a soft chug)
  doorbell a two-tone ding-dong
Usage (same as the library mixer):  python -X utf8 -I kit/wide/v3s200mix.py <v3 folder> <sound.json> <silent.mp4> <out.mp4>"""
import importlib.util
import pathlib

import numpy as np

_sp = importlib.util.spec_from_file_location("s200_lib_mix", str(pathlib.Path(__file__).resolve().parent.parent / "lib" / "mix.py"))
LIBMIX = importlib.util.module_from_spec(_sp); _sp.loader.exec_module(LIBMIX)   # a real module: its main() reads synth from THIS namespace
SR, env, noise, lp, base = LIBMIX.SR, LIBMIX.env, LIBMIX.noise, LIBMIX.lp, LIBMIX.synth
rng = np.random.default_rng(200)


def synth(name, sec=None):
    if name == "splash":
        n = int(SR * 0.55); t = np.arange(n) / SR
        x = (noise(n) - lp(noise(n), 3)) * env(n, 0.004, 0.12) * 1.2 + lp(noise(n), 8) * env(n, 0.01, 0.2)
        for k in range(6):
            t0 = 0.05 + 0.07 * k + 0.02 * rng.random(); f = 900 + 900 * rng.random(); m = t >= t0; tt = t[m] - t0
            x[m] += 0.35 * np.sin(2 * np.pi * (f + 2500 * tt) * tt) * np.exp(-tt / 0.03)
        return x
    if name == "fwoosh":
        n = int(SR * 1.1); t = np.arange(n) / SR
        roar = lp(noise(n), 25) * np.minimum(1, t / 0.25) * np.exp(-np.maximum(0, t - 0.3) / 0.5) * 3
        crack = (noise(n) - lp(noise(n), 2)) * (rng.random(n) < 0.004) * 6 * np.exp(-t / 0.8)
        return roar + np.sin(2 * np.pi * (55 + 30 * t) * t) * env(n, 0.15, 0.4) * 0.8 + crack
    if name == "bubbles":
        n = int(SR * 0.9); t = np.arange(n) / SR; x = 0.25 * lp(noise(n), 6) * np.sin(np.pi * t / 0.9)
        for k in range(22):
            t0 = 0.8 * rng.random(); f = 500 + 1400 * rng.random(); m = (t >= t0) & (t < t0 + 0.05); tt = t[m] - t0
            x[m] += 0.5 * np.sin(2 * np.pi * (f + 9000 * tt) * tt) * np.sin(np.pi * tt / 0.05)
        return x
    if name == "yelp":
        n = int(SR * 0.45); t = np.arange(n) / SR; f = 500 + 1500 * (t / 0.45) ** 1.5
        return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / 0.02) * np.minimum(1, (0.45 - t) / 0.06) * (1 + 0.15 * np.sin(2 * np.pi * 9 * t))
    if name == "hum":
        n = int(SR * 1.2); t = np.arange(n) / SR
        x = sum(np.sin(2 * np.pi * 60 * h * t) / h for h in (1, 2, 3, 5)) * (0.75 + 0.25 * np.sin(2 * np.pi * 4.5 * t))
        return x * np.minimum(1, t / 0.08) * np.minimum(1, (1.2 - t) / 0.2) + 0.2 * lp(noise(n), 30)
    if name == "doorbell":
        n = int(SR * 0.9); t = np.arange(n) / SR; x = np.zeros(n)
        for t0, f in ((0.0, 659.3), (0.32, 523.3)):
            m = t >= t0; tt = t[m] - t0
            x[m] += (np.sin(2 * np.pi * f * tt) + 0.4 * np.sin(2 * np.pi * 2 * f * tt) + 0.2 * np.sin(2 * np.pi * 3.01 * f * tt)) * np.exp(-tt / 0.35) * np.minimum(1, tt / 0.004)
        return x
    return base(name, sec)


LIBMIX.synth = synth                    # the library's main() looks synth up in its module globals at call time
if __name__ == "__main__":
    LIBMIX.main()
