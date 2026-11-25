// kit/wide/v3acts.js: shorts v3 (2026-11-24) actions for body/medical Shorts. Actor space (x forward, y up = negative), like acts11.
// pinch (fingers pinch the nose, the other hand clamps the mouth, cheeks puffed, body strains), sneezeUp (ah-ah: head back, chest lifts),
// elbowSneeze (the arm comes across, the face dives into the elbow: a body jolt), neckGrab (a hand flies to the neck), jolt (a whole-body shudder),
// sipWince (drinks, then winces + hand to the throat). o.seated = the seated base (no chair drawn: the set has one).
import { clamp, lerp, E } from '../engine.js';
import { ACTIONS, sampleClip, reach, shoulderOf, headOf, LIB } from './people.js';
const { sin, max, min, PI } = Math;
const sm = (x) => E.inOut(clamp(x)), seg = (t, a, b) => sm((t - a) / (b - a)), bump = (t, a, b) => max(0, sin(clamp((t - a) / (b - a)) * PI));
const base = (t, clip = 'idle') => { const p = sampleClip(clip, t) || { rx: 0, ry: -98, lean: 0, head: 0, aF: [0.05, 0.35, 0], aB: [-0.05, 0.3, 0], lF: [0.05, -0.05, 0], lB: [-0.05, -0.08, 0] };
  return { ...p, hF: 'open', hB: 'open', ex: 'neutral', look: 0, mouth: 0, hold: {}, back: [], front: [], grips: [], targets: [], dx: 0 }; };
const A = ACTIONS;
const B0 = (t, o) => (o.seated ? A.seated(t, { furn: false }) : base(t, 'idle2'));
A.sneezeUp = (t, o) => { const P = B0(t, o), k = seg(t, 0.0, 0.6) + 0.25 * bump(t, 0.6, 0.9) + 0.35 * bump(t, 1.0, 1.4);
  P.head -= 0.42 * k; P.lean -= 0.1 * k; if (!o.seated) P.ry -= 6 * k; P.ex = 'scared'; P.mouth = 0.55 * k; return P; };
A.pinch = (t, o) => { const P = B0(t, o), k = seg(t, 0.0, 0.25), sh = sin(t * 38) * 3.5 * k, Hd0 = headOf(P);
  P.rx += sh; P.lean += 0.06 * sin(t * 5) * k; P.head -= 0.08 * k * (0.5 + 0.5 * sin(t * 3)); const Hd = headOf(P); reach(P, 'F', [Hd[0] + 18, Hd[1] + 13], 1.6); reach(P, 'B', [Hd[0] + 24, Hd[1] + 26], 1.8); P.hF = 'fist'; P.hB = 'palm';
  P.head += 0.08 * sin(t * 30) * k; P.ex = o.ex || 'pain'; P.mouth = 0; P.puff = 1;
  // v3 s193 fix: the ah-ah (head back) and the jolt happen INSIDE the pinch, hands never leave the face (blending to/from other acts flicked the elbows 155-172deg)
  if (o.ahAt != null) { const a = seg(t, o.ahAt, o.ahAt + 0.5) * (1 - seg(t, o.ahAt + 1.1, o.ahAt + 1.5)) + 0.3 * bump(t, o.ahAt + 0.55, o.ahAt + 0.85); P.head -= 0.3 * a; P.lean -= 0.08 * a; P._fw = (P._fw || 0) + a; P.ex = t > o.ahAt && t < o.ahAt + 1.5 ? 'scared' : P.ex; }
  if (o.joltAt != null) { const j = bump(t, o.joltAt, o.joltAt + 0.35); P._fw = (P._fw || 0) + j; P.lean -= 0.14 * j; P.head -= 0.2 * j; P.rx += sin(t * 40) * 3 * (t > o.joltAt ? 1 - clamp((t - o.joltAt) / 0.8) : 0); if (t > o.joltAt) P.ex = o.ex2 || 'scared'; }
  { const Hd = headOf(P), fw = 16 * min(1, P._fw || 0); reach(P, 'F', [Hd[0] + 18 + fw, Hd[1] + 13], 1.6); reach(P, 'B', [Hd[0] + 24 + fw, Hd[1] + 26], 1.8); delete P._fw; }   // re-reach after the head moved; head back -> hands a bit forward (else the elbows fold past 155deg)
  return P; };
A.elbowSneeze = (t, o) => { const P = B0(t, o), win = seg(t, 0.0, 0.25), hit = bump(t, 0.25, 0.75), Hd0 = headOf(P);
  P.lean += 0.32 * hit; P.head += 0.35 * win + 0.2 * hit; if (!o.seated) { P.ry += 4 * hit; P.rx -= 6 * hit; }
  const Hd = headOf(P), S = shoulderOf(P); reach(P, 'B', [lerp(S[0] + 20, Hd[0] + 12, win), lerp(S[1] + 60, Hd[1] + 14, win)], lerp(1.2, 2.6, win));   /* the arm travels up from the lap (a blend from rest hyper-extended it) */ reach(P, 'F', [Hd0[0] - 10, Hd0[1] + 70], 1.0); P.hB = 'fist';
  P.ex = t < 0.3 ? 'scared' : t < 0.9 ? 'pain' : 'grin'; P.mouth = t > 0.25 && t < 0.7 ? 0.8 : 0; return P; };
A.neckGrab = (t, o) => { const P = B0(t, o), k = seg(t, 0.0, 0.22), Hd = headOf(P), S = shoulderOf(P);
  reach(P, 'F', [lerp(S[0] + 16, Hd[0] + 22, k), lerp(S[1] + 60, Hd[1] + 40, k)], 1.1); P.hF = 'palm'; P.head += 0.12 * k + 0.05 * sin(t * 6) * k;
  P.lean += 0.06 * bump(t, 0, 0.4); P.ex = 'pain'; P.mouth = 0.3 * bump(t, 0.05, 0.5); return P; };
A.jolt = (t, o) => { const P = B0(t, o), j = bump(t, 0, 0.35); if (!o.seated) P.ry -= 10 * j;   /* seated: hips stay on the seat (SEAT check) */ P.lean -= 0.14 * j; P.head -= 0.2 * j; P.rx += sin(t * 40) * 3 * (1 - clamp(t / 0.8));
  P.ex = o.ex || 'shocked'; P.mouth = 0.6 * j; return P; };
A.sipWince = (t, o) => { const P = A.drink(t, { prop: o.prop || 'cup' }); if (t > 1.6) { const k = seg(t, 1.6, 1.9), Hd = headOf(P); reach(P, 'B', [Hd[0] + 14, Hd[1] + 34], 1.5); P.hB = 'palm'; P.ex = 'pain'; P.head += 0.1 * k; } return P; };
// jitter (caffeine / panic): the whole body trembles, a heel bounces, the hands rub + flick, the head twitches (continuous, big enough to read on a phone)
A.jitter = (t, o) => { const P = B0(t, o), S = shoulderOf(P), b = sin(t * 19), c = sin(t * 13.7 + 1), tw = max(0, sin(t * 2.3)) ** 8;
  P.rx += 5 * b; if (!o.seated) P.ry -= 4 * max(0, sin(t * 11)); P.lean += 0.05 * c; P.head += 0.18 * tw * (sin(t * 40) > 0 ? 1 : -1) + 0.04 * b;
  reach(P, 'F', [S[0] + 26 + 10 * sin(t * 17), S[1] + 52 + 8 * c], 1.3); reach(P, 'B', [S[0] + 20 + 10 * sin(t * 15 + 2), S[1] + 50 - 6 * c], 1.3); P.hF = 'open'; P.hB = 'open';
  P.ex = o.ex || 'scared'; P.mouth = 0.2 + 0.2 * max(0, c); return P; };
// lieSwollen (s193 hook, boss 11-25: frame 0 = the shock): in a hospital bed, worried, a red swollen glow pulsing on the neck
A.lieSwollen = (t, o) => { const P = A.lieBed(t, { ...o, ex: o.ex || 'scared' }), sk = o.shake || 0; P.head += 0.16 * sin(t * 2.6) + 0.2 * sk * sin(t * 23); P.rx += (1.5 + 3 * sk) * sin(t * 31);
  const H = headOf(P), S = shoulderOf(P), nx = (H[0] + S[0]) / 2, ny = (H[1] + S[1]) / 2; if (o.hand !== 'none') { reach(P, 'F', [nx + 8 + 5 * sin(t * 7), ny - 14 + 4 * sin(t * 5)], 1.4); P.hF = 'palm'; }
  if (o.glow !== false) P.front.push((g) => { g.save(); g.globalAlpha = 0.45 + 0.15 * sin(t * 6); g.fillStyle = '#FF5A4E'; g.beginPath(); g.ellipse(nx, ny, (o.gw || 11) * (1 + 0.06 * sin(t * 6)), (o.gh || 8), 0, 0, 2 * PI); g.fill(); g.restore(); }); return P; };
LIB.push('lieSwollen', 'jitter', 'sneezeUp', 'pinch', 'elbowSneeze', 'neckGrab', 'jolt', 'sipWince');
