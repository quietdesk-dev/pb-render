// kit/wide/v3cacts.js (route A hybrid, 2026-11-25): pose-to-pose actions for the plate Shorts. Every move = anticipation (a small dip the
// other way) -> the action with overshoot (easeOutBack) -> a settle; idle breathing comes from the idle clip, blinks from the face.
// Times are act-local (seconds after the act starts). These people are cut below a line (a.clipBelow: the blanket / the desk) by the spec.
//   bedHead   {exAt [[t, ex]], lookAt [[t, look]], shake [[t0, t1, amp]]}  the head on the pillow (only the head shows above the blanket)
//   chug      {up, down, prop}                                       at the desk: rest -> dip -> can to the mouth (overshoot) -> gulps -> down
//   clutch    {at}                                                   a hand flies to the chest (pain)
//   handsUp   {at}                                                   both hands come up in front of the chest and SHAKE (the line)
//   recoil    {at}                                                   lean back from the desk, scared (anticipation forward first)
//   docBoard  {at}                                                   the doctor raises a clipboard to his chest (the clipboard is drawn by the spec)
import { clamp, lerp, E } from '../engine.js';
import { ACTIONS, sampleClip, reach, shoulderOf, headOf, mouthOf, useAt, LIB } from './people.js';
const { sin, max, min, PI } = Math;
const base = (t, clip = 'idle') => { const p = sampleClip(clip, t) || { rx: 0, ry: -98, lean: 0, head: 0, aF: [0.05, 0.35, 0], aB: [-0.05, 0.3, 0], lF: [0.05, -0.05, 0], lB: [-0.05, -0.08, 0] };
  return { ...p, hF: 'open', hB: 'open', ex: 'neutral', look: 0, mouth: 0, hold: {}, back: [], front: [], grips: [], targets: [], dx: 0 }; };
const A = ACTIONS;
const ss = (x) => { const u = clamp(x); return u * u * u * (u * (u * 6 - 15) + 10); };   // smootherstep
const back = (x, s = 1.70158) => { const u = clamp(x) - 1; return 1 + (s + 1) * u * u * u + s * u * u; };   // easeOutBack: overshoot, then settle
// a pose-to-pose curve: 0 before t0; a dip to -ant in the `pre` s before t0; then up to 1 with overshoot over `dur`
export const p2p = (t, t0, dur = 0.35, pre = 0.15, ant = 0.12) => (t < t0 - pre ? 0 : t < t0 ? -ant * sin(PI / 2 * (t - (t0 - pre)) / pre) ** 2 : -ant + (1 + ant) * back((t - t0) / dur));
const exAt = (list, t, def) => { let e = def; for (const [t0, x] of list || []) if (t >= t0) e = x; return e; };
const restArm = (P, side, t, k = 0) => { P['a' + side] = [0.06 + 0.04 * sin(t * 1.3 + k), 0.32 + 0.05 * sin(t * 1.3 + k + 0.5), 0.1]; };
A.bedHead = (t, o) => { const P = base(t, 'idle'); P.ex = exAt(o.exAt, t, o.ex || 'scared'); P.lookCam = exAt(o.lookAt, t, 1); P.head = 0.04 * sin(t * 1.6);
  for (const [t0, t1, amp] of o.shake || []) if (t >= t0 && t <= t1) { const k = amp * min(1, (t - t0) / 0.25, (t1 - t) / 0.25); P.head += 0.16 * k * sin(t * 27) + 0.08 * k * sin(t * 41); P.rx += 3.5 * k * sin(t * 33); P.ex = o.shakeEx || 'pain'; P.mouth = 0.25 * k; }
  if (o.startle != null) { const k = p2p(t, o.startle, 0.3, 0.12, 0.3), kk = clamp(k, -0.4, 1.2) * (1 - clamp((t - o.startle - 0.9) / 0.4)); P.head -= 0.1 * kk; P.lookUp = 0.6 * max(0, kk); }
  if (o.gasp != null) { const k = clamp((t - o.gasp) / 0.12) * (1 - clamp((t - o.gasp - 0.9) / 0.3)); P.mouth = max(P.mouth, 0.6 * k); }
  restArm(P, 'F', t); restArm(P, 'B', t, 1); P.seatless = 1; return P; };
A.chug = (t, o) => { const P = base(t, 'idle'), nm = o.prop || 'can', upT = o.up ?? 0.4, dnT = o.down ?? 2.2;
  const lift = t < dnT ? p2p(t, upT, 0.38, 0.18, 0.1) : 1 - back((t - dnT) / 0.42, 1.2), tip = ss((t - upT - 0.3) / 0.45) * (1 - ss((t - dnT + 0.1) / 0.35));
  const gulp = t > upT + 0.6 && t < dnT ? 0.05 * max(0, sin((t - upT) * 2 * PI * 2.6)) : 0;
  P.head = -0.06 - 0.36 * tip + gulp; P.lean -= 0.05 * tip; P.ex = tip > 0.3 ? 'determined' : o.ex || 'focus'; P.mouth = lift > 0.85 ? 0.3 : 0;
  const M0 = mouthOf(P), S = shoulderOf(P), rest = [S[0] + 34, S[1] + 62], u = clamp(lift, -0.2, 1.15), M = [lerp(rest[0], M0[0], u), lerp(rest[1], M0[1], u)];
  useAt(P, 'F', nm, M, lerp(0.15, 1.0, clamp(lift, 0, 1)) + 1.25 * tip, lift > 0.97); restArm(P, 'B', t); return P; };
A.clutch = (t, o) => { const P = base(t, 'idle'), k = p2p(t, o.at ?? 0.2, 0.3, 0.14, 0.15), S = shoulderOf(P);
  reach(P, 'F', [lerp(S[0] + 28, S[0] + 12, clamp(k, -0.3, 1.2)), lerp(S[1] + 64, S[1] + 26, clamp(k, -0.3, 1.2))], 1.1); P.hF = 'palm'; P.lean += 0.06 * clamp(k, 0, 1); P.head += 0.1 * clamp(k, 0, 1);
  P.ex = k > 0.3 ? 'pain' : o.ex || 'worried'; P.mouth = 0.35 * clamp(k, 0, 1) * (0.7 + 0.3 * sin(t * 9)); restArm(P, 'B', t); return P; };
A.handsUp = (t, o) => { const P = base(t, 'idle'), k = p2p(t, o.at ?? 0.15, 0.32, 0.14, 0.12), S = shoulderOf(P), tr = clamp((t - (o.at ?? 0.15) - 0.2) / 0.4) * (o.amp ?? 1);
  const j = (a, b) => tr * (4.5 * sin(t * a) + 2.5 * sin(t * b)), kk = clamp(k, -0.3, 1.2);
  reach(P, 'F', [lerp(S[0] + 30, S[0] + 30, kk) + j(53, 37), lerp(S[1] + 62, S[1] + 4, kk) + j(47, 61)], 1.6); reach(P, 'B', [lerp(S[0] + 26, S[0] + 36, kk) + 0.6 * j(59, 43), lerp(S[1] + 60, S[1] + 24, kk) + 0.6 * j(41, 67)], 1.2);
  P.hF = P.hB = 'open'; P.head += 0.22 * clamp(k, 0, 1); P.ex = k > 0.4 ? 'scared' : 'worried'; P.mouth = 0.2 * clamp(k, 0, 1); return P; };
A.recoil = (t, o) => { const P = base(t, 'idle'), at = o.at ?? 0.2, k = p2p(t, at, 0.4, 0.2, 0.25), kk = clamp(k, -0.4, 1.2);
  P.lean -= 0.16 * kk; P.head -= 0.12 * kk; P.ex = k > 0.2 ? 'scared' : 'worried'; P.mouth = 0.55 * clamp(k, 0, 1); const S = shoulderOf(P);
  reach(P, 'F', [S[0] + 40, S[1] + 70 + 4 * sin(t * 3)], 1.0); reach(P, 'B', [S[0] + 34, S[1] + 72], 1.0); P.hF = P.hB = 'open'; return P; };
A.docBoard = (t, o) => { const P = base(t, 'talk1'), k = p2p(t, o.at ?? 0.3, 0.35, 0.15, 0.1), kk = clamp(k, -0.3, 1.15), S = shoulderOf(P);
  reach(P, 'F', [S[0] + lerp(26, 40, kk), S[1] + lerp(66, 40, kk)], 1.2); reach(P, 'B', [S[0] + lerp(22, 36, kk), S[1] + lerp(64, 46, kk)], 1.2); P.hF = P.hB = 'grip';
  P.ex = exAt(o.exAt, t, 'determined'); P.lookCam = 1; P.head = -0.03 + 0.03 * sin(t * 1.4); return P; };
LIB.push('bedHead', 'chug', 'clutch', 'handsUp', 'recoil', 'docBoard');
