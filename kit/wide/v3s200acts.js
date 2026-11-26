// kit/wide/v3s200acts.js (s200 "How You Invented the Hot Tub", 2026-11-25): the girlfriend cast + her acts + YOU's proud nod. NEW file (the lib is read-only).
// Cast: gf200 = black head, wavy dark hair, a coral one-piece swimsuit (the torso colour), bare black arms + legs (sleeve/pants/shoes in the body black).
//       gf200c = the same girl in clothes (a lilac sweater + jeans) for the back door at night.
// Acts (times are act-local s; every move = anticipation -> action -> settle; no filler motion):
//   lakeShock {at}     frame 0: splashing happily (hands scoop water up, grin) -> at `at` the cold hits: recoil, arms hug the chest, a small shiver + chattering teeth
//   rimLeap   {at}     seated on the tub rim, calm smile -> at `at` she yelps and LEAPS up and away (slapstick; the spec covers it with a steam burst)
//   tubMeh    {hardAt} in the tub, arms crossed on her chest, talking, unimpressed (flat) -> `hardAt`: a firm nod, brows down
//   tubBliss  {at}     in the tub: neutral -> at `at` spa-relaxed: leans back, small happy smile, shoulders drop, one soft sigh (no open mouth after)
//   doorHi    {}       at the door: a grin, a small wave at shoulder height (the towel is drawn by the spec, draped over her shoulder)
//   proudNod  {at}     YOU: proud face, one nod + a small chest puff at `at`
import { clamp, lerp } from '../engine.js';
import { ACTIONS, CAST, sampleClip, reach, shoulderOf, mouthOf, LIB } from './people.js';
import { p2p } from './v3cacts.js';
const { sin, cos, max, min, PI, abs } = Math, A = ACTIONS;
const ss = (x) => { const u = clamp(x); return u * u * u * (u * (u * 6 - 15) + 10); };
const BODY = '#1C1C1E';
CAST.gf200 = { ...CAST.you, top: '#F2705E', kind: 'swim', sleeve: BODY, pants: BODY, shoe: BODY, sole: BODY, hair: 'wavy', hairCol: '#2A1A14', s: 0.95, slim: 0.9 };
CAST.gf200c = { ...CAST.you, top: '#B9A2E8', kind: 'sweater', pants: '#4A6A9A', shoe: '#F6F6F2', sole: '#C9CED6', hair: 'wavy', hairCol: '#2A1A14', s: 0.95 };
const base = (t, clip = 'idle') => { const p = sampleClip(clip, t) || { rx: 0, ry: -98, lean: 0, head: 0, aF: [0.05, 0.35, 0], aB: [-0.05, 0.3, 0], lF: [0.05, -0.05, 0], lB: [-0.05, -0.08, 0] };
  return { ...p, hF: 'open', hB: 'open', ex: 'neutral', look: 0, mouth: 0, hold: {}, back: [], front: [], grips: [], targets: [], dx: 0 }; };
const restArm = (P, side, t, k = 0) => { P['a' + side] = [0.06 + 0.04 * sin(t * 1.3 + k), 0.32 + 0.05 * sin(t * 1.3 + k + 0.5), 0.1]; };
A.lakeShock = (t, o = {}) => { const P = base(t, 'idle'), at = o.at ?? 1.5, S = shoulderOf(P);
  if (t < at - 0.1) {   // splashing: each hand scoops up from the water in turn (the water line clips the low part = the hand goes in)
    const r = 1.5, k1 = 0.5 + 0.5 * sin(t * r * 2 * PI), k2 = 0.5 + 0.5 * sin((t * r + 0.5) * 2 * PI);   // angles, not IK: no elbow flips
    P.aF = [lerp(0.7, 2.2, k1), lerp(1.1, 2.5, k1), 0]; P.aB = [lerp(0.6, 2.0, k2), lerp(1.0, 2.3, k2), 0]; P.hF = P.hB = 'spread';
    P.ex = 'grin'; P.mouth = 0; P.head = -0.08 + 0.05 * sin(t * r * 2 * PI); P.lean = 0.03; P.lookCam = 0.6; return P; }
  const k = clamp(p2p(t, at, 0.3, 0.1, 0.15), -0.4, 1.2), kk = clamp(k, 0, 1), sh = kk * (1 - 0.4 * clamp((t - at - 1.0) / 0.6));
  P.lean -= 0.1 * kk; P.head -= 0.08 * kk; P.rx += 0.6 * sh * sin(t * 2 * PI * 6); P.head += 0.012 * sh * sin(t * 2 * PI * 5);
  reach(P, 'F', [S[0] + lerp(40, 4, kk), S[1] + lerp(-20, 36, kk)], 1.6); reach(P, 'B', [S[0] + lerp(36, 14, kk), S[1] + lerp(-18, 30, kk)], 1.6); P.hF = P.hB = 'palm';
  { const t0 = at - 0.1, r = 1.5, k1 = 0.5 + 0.5 * sin(t0 * r * 2 * PI), k2 = 0.5 + 0.5 * sin((t0 * r + 0.5) * 2 * PI), A0 = { F: [lerp(0.7, 2.2, k1), lerp(1.1, 2.5, k1), 0], B: [lerp(0.6, 2.0, k2), lerp(1.0, 2.3, k2), 0] }, kb = ss((t - t0) / 0.3);
    for (const sd of ['F', 'B']) P['a' + sd] = P['a' + sd].map((v, i) => lerp(A0[sd][i], v, kb)); }   // blend from the last splash pose (no snap)
  P.ex = kk > 0.25 ? 'scared' : 'grin'; P.mouth = kk > 0.25 ? 0.14 + 0.08 * abs(sin(t * 2 * PI * 4)) : 0; P.lookCam = 0.8; return P; };
A.rimLeap = (t, o = {}) => { const at = o.at ?? 0.6, P = A.seated(min(t, at), { furn: false }), S = shoulderOf(P);
  if (t < at - 0.08) { restArm(P, 'F', t); restArm(P, 'B', t, 1); P.ex = 'happy'; P.mouth = 0; P.lookCam = 0.7; P.head = 0.03 * sin(t * 1.4); return P; }
  const u = t - at, k = ss(u / 0.42), jolt = clamp(u / 0.06);
  delete P.seat; P.ry -= 230 * k + 14 * jolt; P.rx += 150 * k; P.lean = -0.25 * jolt + 0.35 * k; P.rot = 0.5 * k;
  P.lF = [lerp(P.lF[0], 0.6, jolt), lerp(P.lF[1], -0.2, jolt), 0]; P.lB = [lerp(P.lB[0], -0.3, jolt), lerp(P.lB[1], -0.6, jolt), 0];
  const ka = ss((u + 0.08) / 0.3), w = 0.12 * sin(u * 14) * ka, r0 = { F: [...P.aF], B: [...P.aB] }, up = { F: [2.7 + w, 2.95 + w, 0], B: [2.45 - w, 2.7 - w, 0] };   // arms fly up over 0.3 s (angles, no IK snap)
  for (const sd of ['F', 'B']) P['a' + sd] = r0[sd].map((v, i) => lerp(v, up[sd][i], ka)); P.hF = P.hB = 'spread';
  P.ex = 'shocked'; P.mouth = 0.85; P.mouthO = true; P.lookCam = 0.9; return P; };
A.tubMeh = (t, o = {}) => { const P = base(t, 'idle'), S = shoulderOf(P), hard = o.hardAt ?? 1.0, k = clamp(p2p(t, hard, 0.3, 0.12, 0.1), -0.3, 1.2);
  reach(P, 'F', [S[0] + 24, S[1] + 40], 1.0); reach(P, 'B', [S[0] + 18, S[1] + 44], 1.0);
  P.head = -0.03 + 0.04 * sin(t * 1.7) + 0.12 * clamp(k, 0, 1) * (1 - clamp((t - hard - 0.35) / 0.3)); P.lean = 0.02;
  P.ex = t < hard - 0.1 ? 'flat' : 'determined'; P.mouth = t < hard + 0.4 ? 0.12 + 0.18 * max(0, sin(t * 2 * PI * 3.1)) : 0; P.lookCam = 0.9; return P; };
A.tubBliss = (t, o = {}) => { const P = base(t, 'idle'), at = o.at ?? 0.4, k = ss((t - at) / 0.6), sigh = clamp((t - at - 0.15) / 0.2) * (1 - clamp((t - at - 0.7) / 0.3));
  restArm(P, 'F', t); restArm(P, 'B', t, 1); P.lean = -0.1 * k; P.head = -0.12 * k + 0.02 * sin(t * 0.9);
  P.ex = k > 0.3 ? 'happy' : 'curious'; P.mouth = 0.22 * sigh; P.lookUp = 0.35 * k; P.lookCam = 0.4 * (1 - k); return P; };
A.doorHi = (t, o = {}) => { const P = base(t, 'idle'), S = shoulderOf(P), wv = sin(t * 2 * PI * 1.6);
  restArm(P, 'F', t); reach(P, 'B', [S[0] + 30 + 6 * wv, S[1] - 30], 1.4); P.hB = 'wave';
  P.ex = 'grin'; P.mouth = 0.25; P.head = 0.04 * sin(t * 2.2); P.lookCam = 1; return P; };
A.proudNod = (t, o = {}) => { const P = base(t, 'idle'), at = o.at ?? 0.3, k = clamp(p2p(t, at, 0.28, 0.1, 0.1), -0.3, 1.2), nod = clamp(k, 0, 1) * (1 - clamp((t - at - 0.3) / 0.25));
  restArm(P, 'F', t); restArm(P, 'B', t, 1); P.head = 0.16 * nod - 0.03; P.lean = -0.05 * clamp(k, 0, 1);
  P.ex = o.ex || 'proud'; P.mouth = o.talk ? 0.15 : 0; P.lookCam = 1; return P; };
// yawnShort {at, hold}: a big yawn (head back, mouth wide, a hand over it) that closes after `hold` s (the lib's yawn holds 1.4 s)
A.yawnShort = (t, o = {}) => { const P = base(t, 'idle'), at = o.at ?? 0.2, hold = o.hold ?? 0.6, k = ss((t - at) / 0.4) * (1 - ss((t - at - hold) / 0.3)), S = shoulderOf(P);
  P.head -= 0.28 * k; P.lean -= 0.05 * k; P.mouth = 0.95 * k; P.ex = 'tired'; const M = mouthOf(P);
  reach(P, 'F', [lerp(S[0] + 26, M[0] + 6, k), lerp(S[1] + 62, M[1] + 2, k)], 1.5); P.hF = 'palm'; restArm(P, 'B', t, 1); P.lookCam = 0.5; return P; };
LIB.push('yawnShort', 'lakeShock', 'rimLeap', 'tubMeh', 'tubBliss', 'doorHi', 'proudNod');
