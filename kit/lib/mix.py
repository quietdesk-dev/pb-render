"""kit/lib/mix.py. SINCE K15 (12-22): new specs = REAL SOUNDS ONLY, see main_real() below + K15-BRIEF.md "Sound"; the text here describes the OLD mix, kept for old specs.
(Shorts library, 2026-11-25): a COPY of kit/wide/v3dmix.py (untouched) + library SFX: sizzle (acid fizz), squish (gum gluing),
boing (a soft landing), thunder (a clap + rumble), wind (a storm gust), chew (wet chewing ticks), towel (a cloth rub). Run through kit/wide/v3lmix.py (the cloud workflow
looks for mixers in kit/wide). Usage as below.
(v3dmix.py (s195 READY-D, 2026-11-25): a COPY of v3cmix.py + 3 more code-made SFX: cheer (two roommates' "woo" glides over a hand-clap
noise bed, no voices sampled), crush (a can crinkle), giant (a huge elephant thud: sub drop + a ground rumble + dust hiss). Otherwise = v3cmix.py:
(v3cmix.py (route A hybrid, 2026-11-25): a COPY of v3mix.py + more code-made SFX (tick, rewind, gulp, pour, arrhythmia, alarm, rattle, zap,
stamp, lowhit, sting = a cartoon elephant trumpet, slurp) + a CODE-MADE MUSIC BED (plan["music"] = {t0, t1, gainRel}: a tense A-minor pulse at
120 bpm, pad + bass + clock-tick hats, more intense after the midpoint; its RMS sits gainRel dB under the voice's speech RMS; it STOPS at t1 = the
twist). Zero licence/claim risk (made here in numpy). The voice take is still played untouched (gain only on the final mix).
(v3mix.py: shorts v3 (2026-11-24): the soundtrack + final mux for a 9:16 Short on the film engine.

  python -X utf8 -I kit/wide/v3mix.py <v3 folder> <sound.json> <silent.mp4> <out.mp4>      (from shorts2d)

Voices exactly as recorded (placed at timeline.json starts; NO tempo/pitch change; gain only on the final mix).
SFX are made here in code (numpy): zero licence/claim risk (pb-assets-and-rights). Beds: quiet room tone / ward hum.
Loudness: two-pass loudnorm to -14 LUFS, true peak -1.5 dBTP (pb-sound). Export: H.264 High yuv420p bt709 + AAC 48 kHz stereo 320k, faststart.
"""
import json
import pathlib
import subprocess
import sys
import wave

import numpy as np

SR = 48000
rng = np.random.default_rng(7)


def env(n, a=0.005, r=0.2):
    t = np.arange(n) / SR
    return np.minimum(1, t / a) * np.exp(-t / r)


def noise(n):
    return rng.standard_normal(n)


def lp(x, k):   # a cheap low-pass (moving average)
    return np.convolve(x, np.ones(k) / k, mode="same")


def synth(name, sec=None):
    n = int(SR * (sec or 1.0))
    t = np.arange(n) / SR
    if name == "pop":
        n = int(SR * 0.25); t = np.arange(n) / SR
        return (np.sin(2 * np.pi * (180 - 400 * t) * t) * env(n, 0.002, 0.05) + 0.5 * lp(noise(n), 4) * env(n, 0.001, 0.02))
    if name == "thump":
        n = int(SR * 0.5); t = np.arange(n) / SR
        return np.sin(2 * np.pi * (90 - 60 * t) * t) * env(n, 0.003, 0.12)
    if name == "whoosh":
        n = int(SR * 0.7); t = np.arange(n) / SR
        return lp(noise(n), 30) * np.sin(np.pi * t / 0.7) ** 2 * 3
    if name == "sneeze":
        n = int(SR * 0.6); t = np.arange(n) / SR
        return (lp(noise(n), 3) * 0.8 + lp(noise(n), 20) * 1.5) * env(n, 0.01, 0.18)
    if name == "strain":
        n = int(SR * 1.2); t = np.arange(n) / SR
        return lp(noise(n), 60) * 4 * np.sin(np.pi * t / 1.2)
    if name == "scan":
        n = int(SR * 1.5); t = np.arange(n) / SR
        return 0.4 * np.sin(2 * np.pi * 220 * t) * (0.5 + 0.5 * np.sin(2 * np.pi * 3 * t)) * np.sin(np.pi * t / 1.5)
    if name == "beep":
        out = np.zeros(int(SR * 3.0))
        for k in range(3):
            m = int(SR * 0.12); s = int(SR * k * 1.0); tt = np.arange(m) / SR
            out[s:s + m] += np.sin(2 * np.pi * 1000 * tt) * env(m, 0.004, 0.08)
        return out
    if name == "crack":   # a can opening: a click + a short fizz
        n = int(SR * 0.6); t = np.arange(n) / SR
        return 0.8 * lp(noise(n), 2) * env(n, 0.001, 0.015) + 0.35 * noise(n) * env(n, 0.02, 0.25)
    if name == "heartbeat":   # lub-dub at ~130 bpm for 4 s
        out = np.zeros(int(SR * 4.5))
        for k in range(9):
            for dt, amp in ((0, 1.0), (0.16, 0.7)):
                m = int(SR * 0.18); s = int(SR * (k * 0.46 + dt)); tt = np.arange(m) / SR
                out[s:s + m] += amp * np.sin(2 * np.pi * 55 * tt) * env(m, 0.004, 0.06)
        return out
    if name == "beepfast":
        out = np.zeros(int(SR * 5.2))
        for k in range(12):
            m = int(SR * 0.09); s = int(SR * k * 0.4); tt = np.arange(m) / SR
            out[s:s + m] += np.sin(2 * np.pi * 1000 * tt) * env(m, 0.003, 0.06)
        return out
    if name == "ding":
        n = int(SR * 1.2); t = np.arange(n) / SR
        return (np.sin(2 * np.pi * 880 * t) + 0.5 * np.sin(2 * np.pi * 1320 * t)) * env(n, 0.002, 0.35)
    if name == "laugh":   # a muffled room chuckle: pulsed filtered noise (no voices)
        n = int(SR * 1.4); t = np.arange(n) / SR
        return lp(noise(n), 25) * 2 * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 5 * t))) * np.exp(-t / 0.8)
    if name == "tick":
        n = int(SR * 0.08); t = np.arange(n) / SR
        return np.sin(2 * np.pi * 3200 * t) * env(n, 0.0005, 0.01) + 0.4 * noise(n) * env(n, 0.0005, 0.004)
    if name == "rewind":   # a tape-rewind sweep + fast ticks (the clock spins back)
        n = int(SR * 0.9); t = np.arange(n) / SR
        sw = np.sin(2 * np.pi * (300 * t + 900 * t * t)) * np.sin(np.pi * t / 0.9) ** 2 * 0.5
        tk = np.zeros(n)
        for k in range(14):
            s0 = int(SR * k * 0.06); m = int(SR * 0.012); tk[s0:s0 + m] += np.sin(2 * np.pi * 2500 * np.arange(m) / SR) * env(m, 0.0005, 0.004)
        return sw + 0.8 * tk
    if name == "gulp":
        out = np.zeros(int(SR * 1.0))
        for k in range(3):
            m = int(SR * 0.12); s0 = int(SR * k * 0.3); tt = np.arange(m) / SR
            out[s0:s0 + m] += np.sin(2 * np.pi * (220 - 600 * tt) * tt) * env(m, 0.004, 0.04)
        return out
    if name == "pour":
        n = int(SR * 1.2); t = np.arange(n) / SR
        return lp(noise(n), 6) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * t)) * np.sin(np.pi * t / 1.2) ** 0.5
    if name == "arrhythmia":   # irregular, stumbling heartbeats
        out = np.zeros(int(SR * 2.2))
        for at, amp in ((0.0, 1), (0.21, 0.6), (0.38, 0.9), (0.95, 1), (1.05, 0.7), (1.2, 0.8), (1.75, 1), (1.83, 0.6)):
            m = int(SR * 0.18); s0 = int(SR * at); tt = np.arange(m) / SR
            out[s0:s0 + m] += amp * np.sin(2 * np.pi * 52 * tt) * env(m, 0.004, 0.06)
        return out
    if name == "alarm":    # a two-tone monitor alarm, 4 cycles
        n = int(SR * 3.2); t = np.arange(n) / SR
        f = np.where((t * 2.5) % 1 < 0.5, 960, 760)
        return np.sin(2 * np.pi * np.cumsum(f) / SR) * ((t * 5) % 1 < 0.7) * 0.6
    if name == "rattle":   # the bed frame rattling (filtered noise at 12 Hz)
        n = int(SR * 2.8); t = np.arange(n) / SR
        return lp(noise(n), 12) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 12 * t))) * np.minimum(1, t / 0.1) * np.minimum(1, (2.8 - t) / 0.4)
    if name == "zap":      # electric crackle
        n = int(SR * 0.9); t = np.arange(n) / SR
        return noise(n) * (rng.random(n) < 0.03) * 3 * np.exp(-t / 0.5) + 0.3 * np.sin(2 * np.pi * 120 * t) * np.exp(-t / 0.3)
    if name == "stamp":
        n = int(SR * 0.4); t = np.arange(n) / SR
        return np.sin(2 * np.pi * (110 - 80 * t) * t) * env(n, 0.002, 0.07) + 0.5 * lp(noise(n), 3) * env(n, 0.001, 0.02)
    if name == "lowhit":   # a sub boom (the twist)
        n = int(SR * 1.6); t = np.arange(n) / SR
        return np.sin(2 * np.pi * (58 - 22 * t) * t) * env(n, 0.004, 0.55) + 0.25 * lp(noise(n), 40) * env(n, 0.002, 0.08)
    if name == "sting":    # a cartoon elephant trumpet: a rising buzzy horn with vibrato (made here, not sampled)
        n = int(SR * 1.1); t = np.arange(n) / SR
        f = 330 + 260 * np.minimum(1, t / 0.25) + 18 * np.sin(2 * np.pi * 7 * t)
        ph = 2 * np.pi * np.cumsum(f) / SR
        x = sum(np.sin(k * ph) / k for k in range(1, 9)) + 0.15 * lp(noise(n), 3)
        return x * np.minimum(1, t / 0.03) * np.exp(-np.maximum(0, t - 0.6) / 0.15)
    if name == "shatter":   # K14 (VR): glass breaking: a sharp burst + falling tinkles
        n = int(SR * 0.9); t = np.arange(n) / SR; x = 1.2 * (noise(n) - lp(noise(n), 4)) * env(n, 0.001, 0.05)
        for d, f in zip(rng.uniform(0.03, 0.6, 26), rng.uniform(2500, 7500, 26)): q = np.maximum(t - d, 0); x = x + np.where(t >= d, 0.5 * np.sin(2 * np.pi * f * q) * np.exp(-q / 0.05), 0)
        return x * np.exp(-t / 0.45)
    if name == "splash":    # K14 (VR)
        n = int(SR * 0.6); t = np.arange(n) / SR; return lp(noise(n), 6) * env(n, 0.01, 0.12) + 0.5 * lp(noise(n), 3) * (rng.random(n) < 0.3) * np.exp(-t / 0.25)
    if name == "flatline":  # K14 (VR)
        n = int(SR * 1.3); t = np.arange(n) / SR; return np.sin(2 * np.pi * 880 * t) * np.minimum(1, t / 0.01) * np.minimum(1, (1.3 - t) / 0.05)
    if name == "slurp":
        n = int(SR * 1.2); t = np.arange(n) / SR
        return lp(noise(n), 4) * (0.5 + 0.5 * np.sin(2 * np.pi * 6 * t)) * np.sin(np.pi * t / 1.2)
    if name == "cheer":    # two "woo!" glides (buzzy, vibrato) + claps: code-made, no recorded voices
        n = int(SR * 1.8); t = np.arange(n) / SR; out = np.zeros(n)
        for t0, f0, f1 in ((0.0, 260, 520), (0.12, 330, 610), (0.85, 290, 560)):
            m = int(SR * 0.7); s0 = int(SR * t0); tt = np.arange(m) / SR
            f = f0 + (f1 - f0) * np.minimum(1, tt / 0.25) - 120 * np.maximum(0, tt - 0.45) + 9 * np.sin(2 * np.pi * 6 * tt)
            ph = 2 * np.pi * np.cumsum(f) / SR; v = sum(np.sin(k * ph) / k ** 1.4 for k in range(1, 7))
            out[s0:s0 + m] += 0.45 * v * np.minimum(1, tt / 0.04) * np.exp(-np.maximum(0, tt - 0.4) / 0.12)
        for k in range(9):
            m = int(SR * 0.05); s0 = int(SR * (0.05 + k * 0.19)); out[s0:s0 + m] += 0.9 * lp(noise(m), 2) * env(m, 0.0005, 0.012)
        return out
    if name == "crush":    # an aluminium can crinkle
        n = int(SR * 0.35); t = np.arange(n) / SR
        return noise(n) * (rng.random(n) < 0.08) * 2.5 * np.exp(-t / 0.12) + 0.3 * np.sin(2 * np.pi * 900 * t) * env(n, 0.001, 0.03)
    if name == "giant":    # a huge thud: sub drop + rumble + dust hiss
        n = int(SR * 2.0); t = np.arange(n) / SR
        return (1.2 * np.sin(2 * np.pi * (48 - 26 * t) * t) * env(n, 0.002, 0.45) + 0.6 * lp(noise(n), 60) * env(n, 0.003, 0.6)
                + 0.25 * lp(noise(n), 3) * env(n, 0.02, 0.35))
    if name == "sizzle":   # acid fizz: bright crackle noise with a slow swell
        n = int(SR * 1.2); t = np.arange(n) / SR
        c = (rng.random(n) < 0.02) * rng.standard_normal(n) * 3
        return (noise(n) - lp(noise(n), 6)) * 0.5 * np.sin(np.pi * t / 1.2) + lp(c, 2)
    if name == "squish":   # gum gluing: a wet low wobble
        n = int(SR * 0.45); t = np.arange(n) / SR
        return np.sin(2 * np.pi * (140 + 60 * np.sin(2 * np.pi * 9 * t)) * t) * env(n, 0.01, 0.15) + 0.4 * lp(noise(n), 12) * env(n, 0.005, 0.08)
    if name == "boing":
        n = int(SR * 0.6); t = np.arange(n) / SR
        return np.sin(2 * np.pi * (220 + 120 * np.sin(2 * np.pi * 7 * t) * np.exp(-t * 4)) * t) * env(n, 0.003, 0.25)
    if name == "thunder":   # a sharp clap then a long low rumble
        n = int(SR * 2.4); t = np.arange(n) / SR
        return 2.5 * (noise(n) - lp(noise(n), 3)) * env(n, 0.002, 0.06) + 3 * lp(noise(n), 400) * np.exp(-t / 0.9) * (0.6 + 0.4 * np.sin(2 * np.pi * 3.1 * t))
    if name == "wind":   # a storm gust
        n = int(SR * 2.0); t = np.arange(n) / SR
        return lp(noise(n), 40) * 3 * np.sin(np.pi * t / 2.0) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.9 * t))
    if name == "chew":   # four wet chew ticks
        n = int(SR * 1.0); t = np.arange(n) / SR; x = np.zeros(n)
        for k in range(4):
            s0 = int(SR * k * 0.24); m = min(n - s0, int(SR * 0.1)); x[s0:s0 + m] += lp(noise(m), 8) * env(m, 0.004, 0.03) * 2
        return x
    if name == "towel":
        n = int(SR * 0.6); t = np.arange(n) / SR
        return lp(noise(n), 5) * (0.5 + 0.5 * np.sin(2 * np.pi * 6 * t)) * np.sin(np.pi * t / 0.6)
    if name in ("room", "ward"):
        x = lp(noise(n), 200) * 6
        if name == "ward":
            x += 0.15 * np.sin(2 * np.pi * 60 * t)
        return x
    raise SystemExit(f"unknown sfx {name}")


def music_bed(dur, t1):
    """A-minor pulse, 120 bpm: Am F C G (2 s each), pad + 8th-note bass + soft clock ticks; a high arp joins after the midpoint."""
    n = int(SR * dur); t = np.arange(n) / SR; out = np.zeros(n)
    roots = [220.0, 174.61, 261.63, 196.0]; third = [261.63, 220.0, 329.63, 246.94]; fifth = [329.63, 261.63, 392.0, 293.66]
    bar = (t // 2).astype(int) % 4
    for tones, a in ((roots, 0.22), (third, 0.18), (fifth, 0.16)):
        f = np.array(tones)[bar]; ph = 2 * np.pi * np.cumsum(f) / SR
        out += a * (np.sin(ph) + 0.3 * np.sin(2 * ph) + 0.12 * np.sin(3 * ph))
    out = lp(out, 30)
    for k in range(int(dur / 0.25)):   # bass 8ths
        s0 = int(SR * k * 0.25); m = int(SR * 0.22); f = roots[int((k * 0.25) // 2) % 4] / 2; tt = np.arange(m) / SR
        out[s0:s0 + m] += 0.5 * (np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(4 * np.pi * f * tt))[: max(0, n - s0)] * env(m, 0.004, 0.12)[: max(0, n - s0)]
        if k % 2 == 1:   # off-beat ticks
            mm = int(SR * 0.03); out[s0:s0 + mm] += 0.12 * noise(mm)[: max(0, n - s0)] * env(mm, 0.0005, 0.006)[: max(0, n - s0)]
    arp = np.zeros(n)
    for k in range(int(dur / 0.125)):
        tk = k * 0.125
        if tk < dur * 0.5:
            continue
        s0 = int(SR * tk); m = int(SR * 0.11); b = int(tk // 2) % 4; f = [roots, third, fifth][k % 3][b] * 2; tt = np.arange(m) / SR
        arp[s0:s0 + m] += (0.16 * np.sin(2 * np.pi * f * tt) * env(m, 0.003, 0.05))[: max(0, n - s0)]
    out += arp
    out *= np.minimum(1, t / 0.4)
    stop = int(SR * t1); fade = int(SR * 0.02)
    out[stop:] = 0; out[max(0, stop - fade):stop] *= np.linspace(1, 0, min(fade, stop))
    return out


def music_bed2(dur, t1, seed=7):
    """U1 12-17 (creator: 'a small background music' under the voice): a SOFT code-made bed, different per Short (the seed = the stub picks the key, tempo,
    chord loop and arp pattern): a warm low-passed pad + a soft plucked arp + a gentle low pulse on beats 1 and 3. No clock ticks, no hats. Own work (numpy)."""
    r = np.random.default_rng(seed); n = int(SR * dur); t = np.arange(n) / SR; out = np.zeros(n)
    key = 2 ** (int(r.integers(-4, 4)) / 12); bpm = float(r.choice([84, 90, 96, 100, 104])); beat = 60 / bpm; bar = 4 * beat
    loops = [[0, 8, 3, 10], [0, 5, 8, 7], [0, 10, 8, 7], [0, 3, 8, 10], [0, 8, 5, 7]]; prog = loops[int(r.integers(0, len(loops)))]
    base = 220.0 * key; minor = [0, 3, 7]; major = [0, 4, 7]
    chord = lambda k: [base * 2 ** ((prog[k % 4] + iv) / 12) for iv in (minor if prog[k % 4] in (0, 5) else major)]
    bi = (t // bar).astype(int)
    for v in range(3):
        f = np.array([chord(k)[v] for k in range(4)])[bi % 4]; ph = 2 * np.pi * np.cumsum(f) / SR
        out += (0.16 - 0.03 * v) * (np.sin(ph) + 0.2 * np.sin(2 * ph))
    out = lp(lp(out, 60), 40) * (0.85 + 0.15 * np.sin(2 * np.pi * t / bar))
    pat = r.permutation([0, 1, 2, 1, 2, 0, 2, 1])
    for k in range(int(dur / (beat / 2))):
        tk = k * beat / 2; s0 = int(SR * tk); m = int(SR * 0.35); tt = np.arange(m) / SR; f = chord(int(tk // bar))[pat[k % 8]] * 2
        out[s0:s0 + m] += (0.07 * np.sin(2 * np.pi * f * tt) * np.exp(-tt * 9))[: max(0, n - s0)]
    for k in range(int(dur / (2 * beat))):
        s0 = int(SR * k * 2 * beat); m = int(SR * 0.25); tt = np.arange(m) / SR
        out[s0:s0 + m] += (0.22 * np.sin(2 * np.pi * (55 * key) * tt * (1 + 0.6 * np.exp(-tt * 30))) * np.exp(-tt * 14))[: max(0, n - s0)]
    out *= np.minimum(1, t / 0.6)
    stop = int(SR * t1); fade = int(SR * 0.03)
    out[stop:] = 0; out[max(0, stop - fade):stop] *= np.linspace(1, 0, min(fade, stop))
    return out


def duck(voice, mb, depth_db=-6.0):
    """the bed dips under the voice (never the voice under the bed): a 20 ms attack / 300 ms release follower on the voice level."""
    w = int(SR * 0.02); e = np.sqrt(np.convolve(voice ** 2, np.ones(w) / w, mode="same")); sp = voice[np.abs(voice) > 0.02]
    ref = float(np.sqrt(np.mean(sp ** 2))) if len(sp) else 0.1; a = np.minimum(1.0, e / (0.5 * ref))
    rel = np.exp(-1 / (SR * 0.3)); out = np.empty_like(a); y = 0.0
    for i in range(0, len(a), 240):   # a 5 ms step follower (fast enough, cheap)
        x = float(a[i:i + 240].max()); y = x if x > y else y * rel ** 240 + x * (1 - rel ** 240); out[i:i + 240] = y
    return mb * 10 ** (depth_db * out / 20)


def db(x):
    return 10 ** (x / 20)


def read_wav(p):   # ffmpeg's resampler to 48 kHz mono (sample-rate conversion only: same pitch + speed)
    b = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-ac", "1", "-ar", str(SR), "-f", "f64le", "-"], capture_output=True).stdout
    return np.frombuffer(b, np.float64).copy()


def main():
    folder, sj, silent, out = map(pathlib.Path, sys.argv[1:5])
    plan = json.load(open(sj, encoding="utf-8"))
    dur = plan["duration"]
    N = int(SR * (dur + 0.2))
    voice = np.zeros(N)
    tlj = json.load(open(folder / "audio" / "timeline.json", encoding="utf-8"))
    take = folder / "audio" / "_take.wav"
    if take.exists() and any(v.get("take") for v in tlj.values()):   # style B: the whole-script Kokoro take, untouched, from 0 s (line times only drive the pictures)
        a = read_wav(take); voice[:len(a)] += a[:N]
    else:
        for lid, v in tlj.items():
            a = read_wav(folder / "audio" / f"{lid}_N.wav")
            s = int(SR * v["start"])
            voice[s:s + len(a)] += a[: max(0, N - s)]
    fx = np.zeros(N)
    for e in plan.get("sfx", []):
        x = synth(e["name"]); x = x / (np.max(np.abs(x)) + 1e-9) * db(e.get("gain", -10))
        s = int(SR * e["t"]); fx[s:s + len(x)] += x[: max(0, N - s)]
    for t0, t1, name in plan.get("beds", []):
        x = synth(name, t1 - t0); x = x / (np.max(np.abs(x)) + 1e-9) * db(-34)
        s = int(SR * t0); fx[s:s + len(x)] += x[: max(0, N - s)]
    mu = plan.get("music")
    if mu:   # the code-made bed: its RMS sits gainRel dB under the voice's speech RMS, from t0 to t1 (stops at the twist)
        mb = music_bed2(dur + 0.2, mu["t1"], int(mu.get("seed", 7))) if mu.get("v") == 2 else music_bed(dur + 0.2, mu["t1"]); mb = mb[:N] if len(mb) >= N else np.pad(mb, (0, N - len(mb)))
        sp = voice[np.abs(voice) > 0.02]; vr = float(np.sqrt(np.mean(sp ** 2))) if len(sp) else 0.1
        live = mb[int(SR * mu.get("t0", 0)):int(SR * mu["t1"])]; mr = float(np.sqrt(np.mean(live ** 2))) + 1e-9
        mb *= vr / mr * db(mu.get("gainRel", -6))
        if mu.get("v") == 2:
            mb = duck(voice, mb)
            print(f"MUSIC v2 bed seed {mu.get('seed')}: ducked -6 dB under the voice; bed RMS {20 * np.log10(np.sqrt(np.mean(mb[int(SR * mu.get('t0', 0)):int(SR * mu['t1'])] ** 2)) + 1e-9) - 20 * np.log10(vr):.1f} dB vs the speech RMS")
        print(f"MUSIC code-made bed: {mu.get('gainRel', -6)} dB under the voice RMS, stops at {mu['t1']:.2f} s")
        fx = fx + mb
    mix = voice + fx
    mix = mix / max(1.0, np.max(np.abs(mix)) / 0.89)   # headroom before loudnorm (a plain gain)
    raw = out.with_suffix(".raw.wav")
    st = (np.stack([mix, mix], 1) * 32767).astype(np.int16)
    with wave.open(str(raw), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())
    m = subprocess.run(["ffmpeg", "-v", "info", "-i", str(raw), "-af", "loudnorm=I=-14:TP=-2.0:LRA=11:print_format=json", "-f", "null", "-"],
                       capture_output=True, text=True).stderr
    j = json.loads(m[m.rindex("{"):m.rindex("}") + 1])
    ln = (f"loudnorm=I=-14:TP=-2.0:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:"
          f"measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(silent), "-i", str(raw), "-map", "0:v", "-map", "1:a", "-af", ln + ",aresample=48000",
                    "-c:v", "libx264", "-profile:v", "high", "-preset", "slow", "-crf", "18", "-tune", "animation", "-pix_fmt", "yuv420p", "-r", "30",
                    "-g", "15", "-bf", "2", "-flags", "+cgop", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv", "-x264-params", "colorprim=bt709:transfer=bt709:colormatrix=bt709",
                    "-c:a", "aac", "-b:a", "320k", "-ar", "48000", "-ac", "2", "-movflags", "+faststart", "-t", f"{dur:.2f}", str(out)], check=True)
    raw.unlink()
    e = subprocess.run(["ffmpeg", "-v", "info", "-i", str(out), "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    summ = e[e.rfind("Summary:"):]
    I = summ.split("I:")[1].split("LUFS")[0].strip(); TP = summ.split("Peak:")[1].split("dBFS")[0].strip()
    print(f"MIX {out.name}: integrated {I} LUFS, true peak {TP} dBTP ({'PASS' if float(TP) <= -1.0 else 'FAIL'} never clips)")


# ====================================================================================================================================================
# K15 (2026-12-22, ruling 12-22 e): THE REAL-SOUND MIX. Every spec that is not in kit/lib/old-specs.txt goes through here.
#   on the PC (after the cloud render; the picture stream is copied, never re-encoded):
#     python -X utf8 kit/lib/mix.py v3/<stub> <sound.json from the cloud run> <cloud final .mp4> <out .mp4> --spec v3l<NNN>k [--phone <out phone .mp4>] [--plan <sound-plan.json>]
#   in the cloud (no kit/sfx-real there): the SAME call mixes the VOICE ONLY and says so; the names are still checked, so a code-made name fails there too.
# A plan file (optional) replaces the sounds of sound.json without touching the spec or the render:
#     {"sfx": [{"t": 9.14, "name": "punch_hit", "gain": -8, "see": "the red glove hits his face"}], "music": {"track": "calm", "t1": 25.9}}
# Writes <out>.sounds.txt (the SOUND LIST) and <out>.sounds.jpg (the picture at every sound) next to --report (default: the folder of sound.json).
CAP, MAXN, DEF = -6.0, 12, -10.0
SYNTH = set("pop thump whoosh sneeze strain scan beep crack heartbeat beepfast ding laugh tick rewind gulp pour arrhythmia alarm rattle zap stamp lowhit sting shatter splash flatline slurp cheer crush giant sizzle squish boing thunder wind chew towel room ward".split())
HINT = dict(thump="punch_hit / thud_heavy / body_fall", shatter="glass_break / glass_break_big", crack="glass_crack / wood_crack / bottle_pop", crush="can_crush / glass_shards", splash="splash_small / splash_big", pour="water_pour",
            gulp="drink_sip / drink_gulps", slurp="drink_gulps", beep="monitor_beep (monitor on screen)", flatline="monitor_flat (monitor on screen)", tick="clock_tick (clock on screen) / marker_write", whoosh="air_swish (something really swings)",
            cheer="cheer_group", towel="cloth_throw / cloth_flap", thunder="thunder_clap", wind="wind_gust", chew="chew_food", sizzle="sizzle_pan", stamp="thud_heavy / ball_kick", giant="thud_heavy / box_crash", sneeze="sneeze_real", pop="balloon_pop / bottle_pop")


def arg(name, d=None):
    return sys.argv[sys.argv.index(name) + 1] if name in sys.argv else d


def is_old(spec):
    f = pathlib.Path(__file__).resolve().parent / "old-specs.txt"
    return "--old" in sys.argv or bool(spec and f.exists() and spec in f.read_text(encoding="utf-8").split())


def loud100(x):
    w = int(.1 * SR)
    return max(float(np.sqrt(np.mean(x[i:i + w] ** 2)) + 1e-9) for i in range(0, max(1, len(x) - w + 1), w // 4))


def dbf(v):
    return 20 * float(np.log10(v + 1e-9))


def meas(p):
    e = subprocess.run(["ffmpeg", "-v", "info", "-i", str(p), "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    s = e[e.rfind("Summary:"):]
    return float(s.split("I:")[1].split("LUFS")[0]), float(s.split("Peak:")[1].split("dBFS")[0])


def voice_track(folder, N):
    voice = np.zeros(N); tlj = json.load(open(folder / "audio" / "timeline.json", encoding="utf-8")); take = folder / "audio" / "_take.wav"
    if take.exists() and any(v.get("take") for v in tlj.values()):
        a = read_wav(take); voice[:len(a)] += a[:N]
    else:
        for lid, v in tlj.items():
            a = read_wav(folder / "audio" / f"{lid}_N.wav"); s = int(SR * v["start"]); voice[s:s + len(a)] += a[: max(0, N - s)]
    words = [(w[0], w[1], w[2]) for v in tlj.values() for w in v.get("words") or []]
    return voice, words


def main_real(spec):
    pos = [a for i, a in enumerate(sys.argv[1:], 1) if not a.startswith("--") and not (sys.argv[i - 1] in ("--spec", "--plan", "--phone", "--report", "--phone-video"))]
    folder, sj, video, out = map(pathlib.Path, pos[:4]); plan = json.load(open(sj, encoding="utf-8")); dur = plan["duration"]; N = int(SR * (dur + 0.2))
    lib = pathlib.Path(__file__).resolve().parent.parent / "sfx-real"; have = (lib / "index.json").exists(); idx = json.load(open(lib / "index.json", encoding="utf-8")) if have else {}
    ev, mus = plan.get("sfx", []), dict(plan.get("music") or {})
    if arg("--plan"):
        pl = json.load(open(arg("--plan"), encoding="utf-8")); ev = pl.get("sfx", ev); mus.update(pl.get("music") or {})
    voice, words = voice_track(folder, N); sp = voice[np.abs(voice) > 0.02]; vr = float(np.sqrt(np.mean(sp ** 2))) if len(sp) else 0.1
    heres = [w[1] for w in words if w[0].lower().strip(".,!?").replace("\u2019", "'") in ("here's", "heres")]
    fails, rows, fx = [], [], np.zeros(N); ev = sorted(ev, key=lambda e: e["t"])
    for e in ev:   # 1. names: code-made sounds and unknown names stop the mix, in the cloud too
        n = e["name"]
        if n in SYNTH:
            fails.append(f'{e["t"]:.2f} s "{n}" is a CODE-MADE sound (refused since 12-22). Real ones: {HINT.get(n, "none: leave it out")}')
        elif have and n not in idx:
            import difflib
            fails.append(f'{e["t"]:.2f} s "{n}" is not in kit/sfx-real/INDEX.md. Close: {difflib.get_close_matches(n, idx, 3) or "none: leave it out or ask in NEEDS.txt"}')
        elif have and not (lib / f"{n}.wav").exists():
            fails.append(f'{e["t"]:.2f} s "{n}" has not arrived yet (INDEX.md says arriving)')
    if fails:
        print("SOUND LIST: FAIL (nothing was mixed)\n  " + "\n  ".join(fails)); raise SystemExit(3)
    if plan.get("beds"):
        print(f'beds ignored: {[b[2] for b in plan["beds"]]} (code-made hum / noise beds are gone since 12-22)')
    if not have:
        print(f"VOICE ONLY: kit/sfx-real is not here (the public repo may not hold the raw sounds). {len(ev)} sounds + music go in on the PC: K15-BRIEF.md, heading Sound."); ev = []
    for e in ev:
        x = read_wav(lib / f'{e["name"]}.wav'); g = float(e.get("gain", DEF)); hit = idx[e["name"]]["hit"]
        if e.get("len") and e["len"] * SR < len(x):   # a shorter piece: soft fade
            x = x[:int(e["len"] * SR)].copy(); fo = min(len(x) // 2, int(.15 * SR)); x[-fo:] *= np.cos(np.linspace(0, np.pi / 2, fo)) ** 2
        x = x * vr * db(g) / loud100(x); s = int(SR * (e["t"] - hit)); x = x[max(0, -s):]; s = max(0, s); y = x[: max(0, N - s)].copy()
        if len(y) < len(x):   # the video ends first: no click
            fo = min(len(y), int(.03 * SR)); y[len(y) - fo:] *= np.linspace(1, 0, fo)
        fx[s:s + len(y)] += y; hs = int(SR * e["t"]); loc = voice[max(0, hs - int(.05 * SR)):hs + int(.25 * SR)]; lv = dbf(float(np.sqrt(np.mean(loc ** 2)))) - dbf(vr) if len(loc) else -99
        said = " ".join(w[0] for w in words if w[1] < e["t"] + .45 and w[2] > e["t"] - .25); bad = []
        if g > CAP: bad.append(f"TOO LOUD ({g:+.0f} dB vs the voice, max {CAP:.0f})")
        if any(h - .25 <= e["t"] <= h + 1.3 for h in heres): bad.append('on "Here\'s ..."')
        if e["name"].startswith("monitor") and arg("--plan") and "monitor" not in e.get("see", "").lower(): bad.append("a monitor must be on screen (say so in see)")
        if arg("--plan") and not e.get("see"): bad.append('no "see": what on screen makes this sound?')
        rows.append(dict(e, gain=g, src=idx[e["name"]]["licence"], what=idx[e["name"]]["what"], lv=lv, said=said, bad=bad, end=s / SR + len(y) / SR))
    if len(rows) > MAXN: fails.append(f"{len(rows)} sounds (max {MAXN})")
    if sum(r["name"] == "air_swish" for r in rows) > 1: fails.append("air_swish more than once")
    if any(r["name"] == "air_swish" and r["gain"] > -12 for r in rows): fails.append("air_swish louder than -12")
    tot = dbf(loud100(fx)) - dbf(vr) if len(rows) else -99
    if tot > CAP + 1.5: fails.append(f"sounds on top of each other reach {tot:+.1f} dB vs the voice (max {CAP + 1.5:+.1f})")
    fails += [f'{r["t"]:.2f} s {r["name"]}: {b}' for r in rows for b in r["bad"]]
    L = [f'SOUND LIST: {"FAIL" if fails else "PASS"} ({len(rows)} real sounds, 0 code-made, loudest moment {tot:+.1f} dB vs the voice)']
    L += [f'  {r["t"]:6.2f} s  {r["name"]:16s} {r["gain"]:+5.0f} dB vs voice (voice there {r["lv"]:+4.0f})  SEE: {r.get("see") or "(look at the .sounds.jpg)"}  | said: "{r["said"]}" | it is: {r["what"]} [{r["src"]}]' for r in rows] + [f"  FAIL {f}" for f in fails]
    mix = np.stack([voice + fx, voice + fx], 1)
    if have and mus and mus.get("track") != "none":   # 2. music: a real, calm track, a constant -26 dB under the speech (no ducking = no pumping), slow fades
        tr = mus.get("track", "calm"); f = lib / "music" / f"{tr}.flac"
        if not f.exists(): raise SystemExit(f"no music track {tr}: {[q.stem for q in (lib / 'music').glob('*.flac')]}")
        m = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(f), "-ac", "2", "-ar", str(SR), "-f", "f64le", "-"], capture_output=True).stdout, np.float64).reshape(-1, 2)
        t0, t1 = float(mus.get("t0", 0)), min(float(mus.get("t1", dur)), dur); a, b = int(t0 * SR), int(t1 * SR); m = m[: b - a].copy(); b = a + len(m); fi, fo = int(.8 * SR), int(.5 * SR)
        m *= (vr * db(float(mus.get("level", -26))) / float(np.sqrt(np.mean(m ** 2)))); m[:fi] *= np.linspace(0, 1, fi)[:, None]; m[-fo:] *= np.linspace(1, 0, fo)[:, None]; mix[a:b] += m
        L.append(f'MUSIC: "{tr}" ({t0:.1f} to {b / SR:.1f} s), {float(mus.get("level", -26)):.0f} dB vs the voice, constant; a real recording, not the code-made bed')
    print("\n".join(L)); rep = pathlib.Path(arg("--report") or sj.parent); rep.mkdir(parents=True, exist_ok=True); stem = out.stem
    (rep / f"{stem}.sounds.txt").write_text("\n".join(L) + "\n", encoding="utf-8")
    if rows: sheet(video, rows, rep / f"{stem}.sounds.jpg")
    if fails: raise SystemExit(3)
    # 3. master: ONE constant gain for the whole mix + a peak stop at -2 dBTP. (The old loudnorm ran in its "dynamic" mode: it turned the background up in every pause.)
    raw, mst = out.with_suffix(".raw.wav"), out.with_suffix(".mst.wav"); st = mix / max(1.0, float(np.abs(mix).max()) / 0.97)
    with wave.open(str(raw), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype("<i2").tobytes())
    I, _ = meas(raw); G = -14.3 - I
    for _ in range(4):
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(raw), "-af", f"volume={G:.2f}dB,aresample=192000,alimiter=limit=0.77:attack=4:release=60:level=0:latency=1,aresample=48000", "-c:a", "pcm_s16le", str(mst)], check=True)
        I, TP = meas(mst)
        if abs(I + 14.3) < 0.25: break
        G += -14.3 - I
    cp = "h264" in subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=codec_name", "-of", "csv=p=0", str(video)], capture_output=True, text=True).stdout and "--encode" not in sys.argv and have
    enc = ["-c:v", "copy"] if cp else ["-c:v", "libx264", "-profile:v", "high", "-preset", "slow", "-crf", "18", "-tune", "animation", "-pix_fmt", "yuv420p", "-r", "30", "-g", "15", "-bf", "2", "-flags", "+cgop", "-colorspace", "bt709", "-color_primaries", "bt709",
                                       "-color_trc", "bt709", "-color_range", "tv", "-x264-params", "colorprim=bt709:transfer=bt709:colormatrix=bt709"]
    cut = [] if cp else ["-t", f"{dur:.2f}"]
    if cp:   # the sound is exactly as long as the picture
        vd = float(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=duration", "-of", "csv=p=0", str(video)], capture_output=True, text=True).stdout.strip().strip(",")); cut = ["-t", f"{vd:.3f}"]
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(video), "-i", str(mst), "-map", "0:v:0", "-map", "1:a:0", *enc, "-c:a", "aac", "-b:a", "320k", "-ar", "48000", "-ac", "2", "-movflags", "+faststart", *cut, str(out)], check=True)
    if arg("--phone"):   # the phone copy: --phone-video <an existing phone copy> = its picture is copied too; else 720p, sized to stay under 9 MB
        ph = pathlib.Path(arg("--phone")); src = arg("--phone-video"); kb = int(8.3 * 8 * 1024 / dur - 130)
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", src or str(out), "-i", str(mst), "-map", "0:v:0", "-map", "1:a:0"] + (["-c:v", "copy"] if src else ["-vf", "scale=720:-2", "-c:v", "libx264", "-preset", "medium", "-crf", "24", "-maxrate", f"{kb}k", "-bufsize", f"{kb * 2}k", "-pix_fmt", "yuv420p"])
                       + ["-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", *cut, str(ph)], check=True)
        mb = ph.stat().st_size / 1e6; print(f"PHONE {ph.name}: {mb:.1f} MB ({'PASS' if mb < 9 else 'FAIL'} under 9 MB)")
    raw.unlink(); mst.unlink(); I, TP = meas(out)
    print(f"MIX {out.name}: integrated {I:.1f} LUFS, true peak {TP:.1f} dBTP ({'PASS' if TP <= -1.5 and abs(I + 14) <= 1 else 'FAIL'}); constant gain {G:+.1f} dB; picture {'copied, not re-encoded' if cp else 'encoded'}; nobody has listened")


def sheet(video, rows, p):   # the picture 0.05 s after every sound: the thing that makes the sound must be in it
    try:
        import cv2
    except ImportError:
        return
    c = cv2.VideoCapture(str(video)); ims = []
    for r in rows:
        for d in (-.12, .06):
            c.set(cv2.CAP_PROP_POS_MSEC, max(0, r["t"] + d) * 1000); ok, im = c.read(); im = cv2.resize(im, (216, 384)) if ok else np.zeros((384, 216, 3), np.uint8)
            cv2.rectangle(im, (0, 0), (216, 40), (0, 0, 0), -1); cv2.putText(im, f'{r["t"]:.2f} {d:+.2f}', (4, 15), 0, .45, (255, 255, 255), 1); cv2.putText(im, f'{r["name"]} {r["gain"]:.0f}', (4, 33), 0, .45, (0, 255, 255), 1); ims.append(im)
    while len(ims) % 8: ims.append(np.zeros((384, 216, 3), np.uint8))
    ok, b = cv2.imencode(".jpg", np.vstack([np.hstack(ims[i:i + 8]) for i in range(0, len(ims), 8)]), [1, 85]); pathlib.Path(p).write_bytes(b.tobytes())


if __name__ == "__main__":
    import os
    SPECNAME = arg("--spec") or os.environ.get("SPEC")
    if is_old(SPECNAME):
        sys.argv = [a for a in sys.argv if a != "--old"]
        if "--spec" in sys.argv: i = sys.argv.index("--spec"); del sys.argv[i:i + 2]
        main()
    else:
        main_real(SPECNAME)
