// kit/wide/v3l260.js (W3i 12-18): s260 "What If You Bit Your Nails Too Much". From spec-skeleton.js (U1) + the v3l259 (living_a couch, class desk, class_orb, bed_door) +
// v3l256 (er2_a propped, er2_w staff, bath_m mirror, kitchen2_b table) + v3l252 (field_a) patterns. Shot list: Videos\Powerbound\shorts-v3\READY-1218\s260-SHOTLIST.md.
// Real look: hero = guyB look (s1 skin, blonde quiff), orange tee; mom = girlB with the hero's skin + blonde hair (family); nurseA; docA; teammates guyA/guyC/guyE (blue jerseys).
// NAIL-BITING = a curled fist with its top at the LOWER LIP (thumb up, teeth showing), the nibble in the jaw/head; the hand sits below the eye zone (never a finger in the mouth).
// The thumb is shown big only on the boards (rip / germs / bump / drain / polish); in scenes a red throb glow tracks the live hand joint (same t - t0 as the act).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, headOf } from './people.js';
import * as B from '../lib/boards260.js';
import { phone } from '../lib/boards259.js';
const ANG = ['living_a', 'er2_a', 'er2_w', 'class_a', 'class_orb', 'class_b', 'bed_teen_a', 'bed_door', 'bath_m', 'kitchen2_b', 'field_a'];
const X = await S0('s260-bit-nails-er', ANG);
const { sin, cos, max, min, PI, abs, atan2, hypot } = Math;
CAST.hero = { ...REAL_CAST.guyB, kind: 'tee', top: '#FF7A2A', inner: undefined, pants: '#2A2E5A' };   // never change skin for a gag (red glow only)
CAST.heroF = { ...CAST.hero, top: '#1E5AE8', pants: '#F4F4F4' };                                       // the same guy in the team jersey
CAST.mom = { ...REAL_CAST.girlB, skin: CAST.hero.skin, hair: 'long', hairCol: CAST.hero.hairCol, brow: CAST.hero.brow, freckles: 0, kind: 'sweater', top: '#E84A8A', pants: '#4A3A6A' };
CAST.nurse = { ...REAL_CAST.nurseA };
CAST.doc = { ...REAL_CAST.docA };
CAST.tm1 = { ...REAL_CAST.guyA, kind: 'tee', top: '#1E5AE8', pants: '#F4F4F4' };
CAST.tm2 = { ...REAL_CAST.guyC, beard: null, kind: 'tee', top: '#1E5AE8', pants: '#F4F4F4' };
CAST.tm3 = { ...REAL_CAST.guyE, beard: null, kind: 'tee', top: '#1E5AE8', pants: '#F4F4F4' };
const SK = CAST.hero.skin;
// the DRAWN mouth of a real-look head (real.js: face centre line 11*yaw, mouth 18 design units down, hk 0.86, head drawn 2.5 u lower), in rig units
const mouthR = (P, yaw) => { const H = headOf(P), a = P.lean + P.head, mx = 0.86 * 0.9 * 11 * yaw, my = 0.86 * 18 + 2.5; return [H[0] + cos(a) * mx - sin(a) * my, H[1] + sin(a) * mx + cos(a) * my]; };
const yawOf = (o, t) => max(-1, min(1, o.yawAt ? o.yawAt(t) : o.yaw ?? 0.15));
// bite260 {seated, dangle, yaw|yawAt, back: 'phone'|'desk'|'lap', hard}: biting his thumbnail: the fist's top at his lower lip, thumb up; the nibble is in the head + jaw
ACTIONS.bite260 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: o.seated, dangle: o.dangle }), n = sin(t * (o.hard ? 21 : 16)), n2 = sin(t * 7.3);
  P.head += 0.34 + 0.18 * max(0, 0.4 - yawOf(o, t)) + 0.045 * n + 0.02 * n2; P.lean += 0.07 + 0.025 * sin(t * 4.6);
  const M = mouthR(P, yawOf(o, t)), S = shoulderOf(P); reach(P, 'F', [M[0] + 6 + 1.1 * sin(t * 23), M[1] + 3 + 1.0 * cos(t * 19)], -2.4 + 0.12 * n); P.hF = 'fist'; P._m = M;
  if (o.back === 'desk') { reach(P, 'B', [S[0] + 30 + 3 * sin(t * 2.9), S[1] + 54], 0.3); P.hB = 'palm'; } else if (o.back === 'phone') { reach(P, 'B', [S[0] + 32 + 2 * sin(t * 3.1), S[1] + 44 + 3 * sin(t * 4.3)], 0.5 + 0.15 * sin(t * 2.7)); P.hB = 'fist'; } else { reach(P, 'B', [S[0] + 26, S[1] + 60], 0.6); P.hB = 'open'; }
  P.ex = o.ex || 'scared'; P.mouth = 0.2 + 0.07 * max(0, n); P.mouthO = 0; return P; };
// flinch260 {at}: the hand jerks away from his mouth at `at`, shakes, then he stares at the thumb (pain)
ACTIONS.flinch260 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), k = ss((t - (o.at ?? 0.1)) / 0.15) * (1 - ss((t - (o.rebite ?? 99)) / 0.3)), sh = k * (1 - ss((t - 0.9) / 0.4)) * sin(t * 34);
  P.head += lerp(0.34, 0.2, k) - 0.08 * k * (1 - ss((t - 0.4) / 0.3)); P.lean += lerp(0.07, 0.03, k);
  const M = mouthR(P, o.yaw ?? 0.4), S = shoulderOf(P), A = [M[0] + 6, M[1] + 3], Bp = [S[0] + 34, S[1] + 22 + 3 * sh]; P._m = M;
  reach(P, 'F', [lerp(A[0], Bp[0], k) + 2 * sh, lerp(A[1], Bp[1], k)], lerp(-2.4, -1.25, k)); P.hF = 'fist'; reach(P, 'B', [S[0] + 30, S[1] + 54], 0.3); P.hB = 'palm';
  P._m = k < 0.15 ? M : null; P.ex = k > 0.3 ? 'pain' : 'scared'; P.mouth = k > 0.3 ? 0.35 : 0.2; P.mouthO = k > 0.3 ? 1 : 0; return P; };
// look260 {seated, up, ex}: he holds his sore thumb up in front of his chest (fist, thumb up) and stares at it; a small throb tremor
ACTIONS.look260 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: o.seated, dangle: o.dangle }), k = o.up ?? 1, S = shoulderOf(P), ph = (t % 0.62) / 0.62, th = ph < 0.25 ? sin(PI * ph / 0.25) : 0;
  P.head += 0.16 + 0.07 * sin(t * 2.6) + 0.05 * th; P.lean += 0.03 + 0.03 * sin(t * 1.9);
  const F = [S[0] + 30 + 3 * sin(t * 2.2), S[1] + lerp(52, 12, k) + 5 * th]; reach(P, 'F', F, -1.35 + 0.35 * sin(t * 2.5)); P.hF = 'fist';
  if (o.bed) { reach(P, 'B', [S[0] + 24, S[1] + 44 + 3 * sin(t * 3)], 1.0); P.hB = 'palm'; } else { reach(P, 'B', [F[0] - 10 + 3 * sin(t * 5), F[1] + 12 + 2 * sin(t * 5)], -0.9); P.hB = 'open'; }   // the other hand cradles it
  const wince = th > 0.4; P.ex = o.ex === 'shocked' ? 'shocked' : wince ? 'pain' : (o.ex === 'pain' ? 'scared' : o.ex || 'worried'); P.mouth = o.ex === 'shocked' ? 0.4 + 0.15 * th : 0.12 + 0.2 * th; P.mouthO = o.ex === 'shocked' ? 1 : 0; return P; };
// hold260 {what}: standing staff, the front hand holds a small thing up at chest height (syringe / gauze), calm
ACTIONS.hold260 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss(t / 0.35);
  P.head += 0.06 + 0.07 * sin(t * 2.6); P.lean += 0.03 * sin(t * 1.7); reach(P, 'F', [S[0] + 34 + 3 * sin(t * 3.3), S[1] + lerp(50, 10, k) + 4 * sin(t * 4.1)], -1.3 + 0.2 * sin(t * 3.3)); P.hF = 'fist'; reach(P, 'B', [S[0] + 24, S[1] + 62], 0.4); P.hB = 'open';
  P.ex = o.ex || 'calm'; P.mouth = 0.05; return P; };
// hand260: seated at the table, his front hand out flat on the table toward mom, fingers spread; a sheepish look
ACTIONS.hand260 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P); P.head += 0.1 + 0.07 * sin(t * 2.4); P.lean += 0.08 + 0.03 * sin(t * 1.6);
  reach(P, 'F', [S[0] + 46, S[1] + 44], 0.15); P.hF = 'spread'; reach(P, 'B', [S[0] + 28, S[1] + 56], 0.3); P.hB = 'palm'; P.ex = 'tired'; P.mouth = 0.04; return P; };
// mom260 {tgt}: seated, her front hand at his nails (tgt, rig units) with a tiny back-and-forth brush stroke; focused
ACTIONS.mom260 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), st = sin(t * 6);
  P.head += 0.16 + 0.05 * sin(t * 2.2); P.lean += 0.1 + 0.02 * st; reach(P, 'F', [o.tgt[0] + 5 * st, o.tgt[1] - 4 + 2.5 * st], 0.5 + 0.2 * st); P.hF = 'fist'; reach(P, 'B', [S[0] + 30, S[1] + 56], 0.3); P.hB = 'palm';
  P.ex = 'happy'; P.mouth = 0.04; return P; };
// show260: standing, he holds up his freshly polished hand (spread, back of the hand out) at shoulder height, an embarrassed grin
ACTIONS.show260 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss(t / 0.3);
  P.head += 0.07 * sin(t * 3); P.lean += 0.03 * sin(t * 2.2); reach(P, 'F', [S[0] + 38 + 3 * sin(t * 4), S[1] + lerp(44, 14, k) + 2 * sin(t * 5)], -1.3 + 0.3 * sin(t * 4)); P.hF = 'spread'; reach(P, 'B', [S[0] + 24, S[1] + 62], 0.4); P.hB = 'open';
  P.ex = 'grin'; P.mouth = 0.2; return P; };
// point260 {tgt, talk, laugh}: a teammate points at the target (rig units) with an arm from the shoulder, laughing / asking
ACTIONS.point260 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), d = [o.tgt[0] - S[0], o.tgt[1] - S[1]], L = hypot(d[0], d[1]) || 1, k = ss((t - (o.at ?? 0.15)) / 0.3), lf = 0.5 + 0.5 * sin(t * 13 + (o.ph || 0));
  const Ld = max(30, min(50, L - 12)); const pm = 3 * k * sin(t * 9 + (o.ph || 0)); reach(P, 'F', [S[0] + lerp(26, d[0] / L * (Ld + pm), k), S[1] + lerp(58, d[1] / L * (Ld + pm), k)], lerp(0.6, atan2(d[1], d[0]), k)); P.hF = k > 0.5 ? 'point' : 'open';
  reach(P, 'B', [S[0] + 22, S[1] + 60], 0.5); P.hB = 'open'; P.head += 0.07 * sin(t * 3.4) - (o.laugh ? 0.12 * lf : 0); P.lean += o.laugh ? -0.04 * lf : 0.02 * sin(t * 2.5);
  P.ex = 'happy'; P.mouth = o.talk ? 0.25 + 0.3 * max(0, sin(t * 11)) : 0.3 + 0.25 * lf; P.mouthO = 0; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const desk = (ang, key = 'head', y) => { const m = ppm(ang, key); return [pt(ang, key)[0], (y ?? pt(ang, 'deskTop')[1]) - 0.4 * m, m]; };
  const propped = (ang, who, act, o, f = 1, dy = 1.05) => { const p0 = X.place(ang, 'head', who, act, o, 0.25, f), hd = pt(ang, 'head'); return X.place(ang, [hd[0] - 0.4 * p0.r * f, hd[1] - dy * p0.r, ppm(ang, 'head')], who, act, o, 0.25, f); };
  const toRig = (p, s) => [(s[0] - p.x) / (p.sc * p.f), (s[1] - p.y) / p.sc];
  const jW = (p, act, o, t0, n = 'CF') => (t) => X.jointAt(p, act, t - t0, o, n);
  const sore = (p, act, o, t0, k = 1) => (g, tl, v, t) => { const h = X.jointAt(p, act, t - t0, o, 'CF'); B.soreThumb(g, h[0], h[1] - 0.08 * p.r, p.r, t, typeof k === 'function' ? k(t) : k); };
  const phoneAt = (p, act, o, t0) => (g, tl, v, t) => { const h = X.jointAt(p, act, t - t0, o, 'CB'); phone(g, h[0], h[1] + 0.05 * p.r, p.r / 44, -0.15 * p.f, t); };
  const cyIn = (cy, z) => min(cy, 2880 - 960 / z - 12);
  const tips = (p, act, o, t0, t1, ta = t0) => X.tops(ta, t1, [(g, tl, v, t) => { const P = ACTIONS[act](t - t0, o); if (!P._m) return; const c = X.jointAt(p, act, t - t0, o, 'CF'); B.biteTips(g, c, [p.x + P._m[0] * p.sc * p.f, p.y + P._m[1] * p.sc], p.r); }]);
  // ---- word times (exact cloud words) ----
  const c1 = w(1, 'and') - 0.05, c2 = w(1, "Here's") - 0.05, c3 = w(2, 'During') - 0.05, c4 = w(2, 'nails') - 0.05, c5 = w(3, 'Then') - 0.05, c6 = w(3, 'next') - 0.05, c7 = w(4, 'Germs') - 0.05;
  const c8 = w(4, 'get') - 0.05, c9 = w(5, 'By') - 0.05, c10 = w(5, 'thumb') - 0.05, c11 = w(6, 'A') - 0.05, c12 = w(6, 'puffs') - 0.05, c13 = w(7, 'In') - 0.05, c14 = w(7, 'numbs') - 0.05;
  const c15 = w(8, 'Now') - 0.05, c16 = w(8, 'bitter') - 0.05, tGag = w(8, 'and') - 0.05;
  // ---------- V1 FRAME 0 (living_a couch): he gnaws his thumbnail, a phone game in the other hand, worried eyes ----------
  const LA = 'living_a', T1 = -0.4, o1 = { back: 'phone', hard: 1, yaw: 0.6 }, q1 = seated(LA, 'couchHip', 'hero', 'bite260', o1), p1 = q1.p, z1 = X.headZ(p1, 420);
  X.shot(LA, 0, c1, { label: '1 he bites his nails (frame 0)', cam: X.KC(0, [[0, p1.hx + 0.2 * p1.r, p1.hy + 80 / z1, z1 * 0.97], [c1, p1.hx + 0.2 * p1.r, p1.hy + 80 / (z1 * 1.06), z1 * 1.06]]),
    people: [{ ...X.who('me', p1, [[T1, 'bite260', q1.o]]), yaw: 0.6 }], fore: [layer(LA, 'table'), phoneAt(p1, 'bite260', q1.o, T1)] });
  tips(p1, 'bite260', q1.o, T1, c1, 0);
  // ---------- V2 "and ended up in the ER." (er2_a): propped up in the ER bed, holding up a red throbbing thumb, scared ----------
  const EA = 'er2_a', o2 = { seated: 1, bed: 1, ex: 'scared' }, p2 = propped(EA, 'hero', 'look260', o2, 1, 1.7), z2 = X.headZ(p2, 400); sit(EA, { p: p2, act: 'look260', o: o2 });
  X.whip(c1, { dx: 150 });
  X.shot(EA, c1, c2, { label: '2 he ended up in the ER (flash-forward)', cam: X.KC(c1, [[c1, p2.hx - 0.2 * p2.r, p2.hy + 1.4 * p2.r, z2 * 0.96], [c2, p2.hx - 0.2 * p2.r, p2.hy + 1.35 * p2.r, z2 * 1.04]]),
    people: [{ ...X.who('me', p2, [[c1, 'look260', o2]]), yaw: 0.4 }], fore: [layer(EA, 'blanket'), layer(EA, 'rails'), sore(p2, 'look260', o2, c1)] });
  // ---------- V3 "Here's why." (er2_w): the nurse alone, waist-up, holds up a gauze pad (no SFX on Here's) ----------
  const EW = 'er2_w', oN = {}, pN = X.place(EW, 'nurse', 'nurse', 'hold260', oN, 0.25, -1), zW = X.headZ(pN, 430), hN = jW(pN, 'hold260', oN, c2);
  X.whip(c2, { dx: -150 });
  X.shot(EW, c2, c3, { label: "3 here's why (the nurse with gauze)", cam: X.KC(c2, [[c2, pN.hx - 0.9 * pN.r, pN.hy + 0.6 * pN.r, zW * 0.97], [c3, pN.hx - 0.9 * pN.r, pN.hy + 0.55 * pN.r, zW * 1.03]]),
    people: [X.who('nurse', pN, [[c2, 'hold260', oN]], { clipBelow: pN.hy + 3.45 * pN.r })], fore: [layer(EW, 'mid'), (g, tl, v, t) => { const h = hN(t); B.gauzePad(g, h[0], h[1] - 0.05 * pN.r, pN.r); }] });
  // ---------- V4 "During a test, he chews" (class_a desk): the test on the desk, he chews his nails ----------
  const CA = 'class_a', o4 = { seated: 1, back: 'desk', yaw: 0.35 }, p4 = X.place(CA, desk(CA), 'hero', 'bite260', o4, 0.25, 1), z4 = X.headZ(p4, 410), dA = pt(CA, 'deskTop')[1]; sit(CA, { p: p4, act: 'bite260', o: o4 });
  X.whip(c3, { dx: 150 });
  X.shot(CA, c3, c4, { label: '4 during a test he chews his nails', cam: X.KC(c3, [[c3, p4.hx + 0.3 * p4.r, p4.hy + 1.35 * p4.r, z4 * 0.97], [c4, p4.hx + 0.3 * p4.r, p4.hy + 1.3 * p4.r, z4 * 1.05]]),
    people: [{ ...X.who('me', p4, [[c3, 'bite260', o4]], { clipBelow: dA + 30 }), yaw: 0.35 }], fore: [(g) => B.testSheet(g, p4.hx + 1.15 * p4.r, dA + 0.25 * p4.r, 1.5 * p4.r)] });
  tips(p4, 'bite260', o4, c3, c4);
  // ---------- V5 ORBIT "his nails right down to the skin." (class_orb): he gnaws harder; the camera goes round him ----------
  const CO = 'class_orb', OR = X.orbit(CO, c4, c5, { yaw0: 0.15, u: (x) => 0.9 * ss(x) }), o5 = { seated: 1, back: 'desk', hard: 1, yawAt: OR.yawAt }, p5 = X.place(CO, desk(CO), 'hero', 'bite260', o5, 0.25, 1), z5 = X.headZ(p5, 380); sit(CO, { p: p5, act: 'bite260', o: o5 });
  X.whip(c4, { dx: -150 });
  X.shot(CO, c4, c5, { label: '5 orbit: he chews his nails down to the skin', so: OR.so, cam: X.KC(c4, [[c4, p5.hx, p5.hy + 1.5 * p5.r, z5 * 0.98], [c5, p5.hx, p5.hy + 1.4 * p5.r, z5 * 1.03]]),
    people: [{ ...X.who('me', p5, [[c4, 'bite260', o5]], { clipBelow: 2012 }), yawAt: OR.yawAt }] });
  tips(p5, 'bite260', o5, c4, c5);
  // ---------- V6 [board] "Then he rips off a strip of skin" (the thumb macro on the test desk: the hangnail tears off on 'rips') ----------
  X.whip(c5, { zoom: 0.16 });
  X.board(B.thumbBoard, c5, c6, { label: '6 board: he rips a strip of skin off by the nail', bg: '#C98A4E', o: { mode: 'rip', skin: SK, at: w(3, 'rips') - c5 }, cam: X.KC(c5, [[c5, 540, 960, 1.0], [c6, 540, 990, 1.06]], false) });
  // ---------- V7 "next to his thumbnail. Germs from his mouth" (class_b, facing the other way): the hand jerks away, shakes, he stares at it; on 'Germs' straight back to chewing it (push in) ----------
  const CB = 'class_b', o7 = { at: 0.1, yaw: 0.4, rebite: w(4, 'Germs') - c6 - 0.2 }, p7 = X.place(CB, [pt(CB, 'head')[0], 2240 - 0.4 * ppm(CB, 'head'), ppm(CB, 'head')], 'hero', 'flinch260', o7, 0.25, -1), z7 = X.headZ(p7, 400); sit(CB, { p: p7, act: 'flinch260', o: o7 });
  X.whip(c6, { dx: 150 });
  X.shot(CB, c6, c8, { label: '7 ow: next to his thumbnail, then germs from his mouth (back to chewing)', cam: X.KC(c6, [[c6, p7.hx - 0.2 * p7.r, p7.hy + 1.2 * p7.r, z7 * 0.96], [c7, p7.hx - 0.2 * p7.r, p7.hy + 1.15 * p7.r, z7 * 1.0], [c8, p7.hx - 0.1 * p7.r, p7.hy + 1.05 * p7.r, z7 * 1.16]]),
    people: [{ ...X.who('me', p7, [[c6, 'flinch260', o7]], { clipBelow: 2250 }), yaw: 0.4 }], fore: [sore(p7, 'flinch260', o7, c6, (t) => 0.55 * ss((t - c6 - 0.1) / 0.2) * (1 - ss((t - c6 - o7.rebite + 0.15) / 0.2)))] });
  tips(p7, 'flinch260', o7, c6, c8);
  // ---------- V9 [board] "get into the tiny cut." (germs in the spit crawl into the cut on 'into') ----------
  X.whip(c8, { zoom: 0.16 });
  X.board(B.thumbBoard, c8, c9, { label: '9 board: mouth germs crawl into the cut', bg: '#137A86', o: { mode: 'germs', skin: SK, at: w(4, 'into') - c8 }, cam: X.KC(c8, [[c8, 540, 960, 1.0], [c9, 540, 1000, 1.07]], false) });
  // ---------- V10 "By the next day, the side of his" (bed_teen_a, morning): on the bed edge he looks at his thumb ----------
  const BA = 'bed_teen_a', o10 = { seated: 1, up: 0.7 }, p10 = X.place(BA, 'head', 'hero', 'look260', o10, 0.25, 1), z10 = X.headZ(p10, 400); (SE[BA] = SE[BA] || []).push(clinicSeat(X, { p: p10, act: 'look260', o: o10 }));
  X.whip(c9, { dx: 150 });
  X.shot(BA, c9, c10, { label: '10 the next day (morning, bed edge)', cam: X.KC(c9, [[c9, p10.hx - 0.4 * p10.r, p10.hy + 1.0 * p10.r, z10 * 0.97], [c10, p10.hx - 0.4 * p10.r, p10.hy + 1.0 * p10.r, z10 * 1.04]]),
    people: [{ ...X.who('me', p10, [[c9, 'look260', o10]]), yaw: 0.4 }], fore: [layer(BA, 'mid'), sore(p10, 'look260', o10, c9, 0.7)] });
  // ---------- V11 "thumb is swollen and throbbing." (bed_door, the other side of the room): thumb held up close, red + throb rings ----------
  const BS = 'bed_door', o11 = { seated: 1, up: 1, ex: 'pain' }, p11 = X.place(BS, 'head', 'hero', 'look260', o11, 0.25, 1), z11 = X.headZ(p11, 440); (SE[BS] = SE[BS] || []).push(clinicSeat(X, { p: p11, act: 'look260', o: o11 }));
  X.whip(c10, { dx: -150 });
  X.shot(BS, c10, c11, { label: '11 swollen and throbbing', cam: X.KC(c10, [[c10, p11.hx + 0.6 * p11.r, p11.hy + 1.3 * p11.r, z11 * 0.97], [c11, p11.hx + 0.6 * p11.r, p11.hy + 1.25 * p11.r, z11 * 1.05]]),
    people: [{ ...X.who('me', p11, [[c10, 'look260', o11]]), yaw: 0.5 }], fore: [sore(p11, 'look260', o11, c10, 1)] });
  // ---------- V12 "A painful bump full of pus" (bath_m mirror): under the sink light, shocked at the thumb ----------
  const BM = 'bath_m', o12 = { up: 1, ex: 'shocked' }, p12 = standOn(X, BM, 'mir', 'hero', 'look260', o12, 1), z12 = X.headZ(p12, 440);
  X.whip(c11, { dx: 150 });
  X.shot(BM, c11, c12, { label: '12 a painful bump (mirror)', cam: X.KC(c11, [[c11, p12.hx + 0.2 * p12.r, p12.hy + 110 / z12, z12 * 0.97], [c12, p12.hx + 0.3 * p12.r, p12.hy + 110 / z12, z12 * 1.06]]),
    people: [{ ...X.who('me', p12, [[c11, 'look260', o12]]), yaw: 0.3 }], fore: [layer(BM, 'vanity'), sore(p12, 'look260', o12, c11, 1)] });
  // ---------- V13 [board] "puffs up next to the nail." (bathroom tiles: the bump puffs up on 'puffs') ----------
  X.whip(c12, { zoom: 0.16 });
  X.board(B.thumbBoard, c12, c13, { label: '13 board: the bump puffs up by the nail', bg: '#F28CA8', o: { mode: 'bump', skin: SK, at: w(6, 'puffs') - c12 }, cam: X.KC(c12, [[c12, 540, 960, 1.0], [c13, 540, 990, 1.07]], false) });
  // ---------- V14 "In the ER, the doctor" (er2_w): the doctor alone, waist-up, holds up a tiny numbing syringe ----------
  const oD = {}, pD = X.place(EW, 'nurse', 'doc', 'hold260', oD, 0.25, -1), zD = X.headZ(pD, 430), hD = jW(pD, 'hold260', oD, c13);
  X.whip(c13, { dx: -150 });
  X.shot(EW, c13, c14, { label: '14 in the ER the doctor (syringe)', cam: X.KC(c13, [[c13, pD.hx - 0.8 * pD.r, pD.hy + 0.7 * pD.r, zD * 0.96], [c14, pD.hx - 0.8 * pD.r, pD.hy + 0.65 * pD.r, zD * 1.03]]),
    people: [X.who('doc', pD, [[c13, 'hold260', oD]], { clipBelow: pD.hy + 3.45 * pD.r })], fore: [layer(EW, 'mid'), (g, tl, v, t) => { const h = hD(t); B.syringe(g, h[0] - 0.1 * pD.r, h[1] + 0.05 * pD.r, pD.r, -0.75); }] });
  // ---------- V15 [board] "numbs his thumb and drains it." (gloved fingers: numb ring on 'numbs', gauze on 'drains', a bandage) ----------
  X.whip(c14, { zoom: 0.16 });
  X.board(B.thumbBoard, c14, c15, { label: '15 board: numbed + drained, gauze, bandage', bg: '#2A5AB8', o: { mode: 'drain', skin: SK, numbAt: w(7, 'numbs') - c14, drainAt: w(7, 'drains') - c14 }, cam: X.KC(c14, [[c14, 540, 960, 1.0], [c15, 540, 1000, 1.06]], false) });
  // ---------- V16 "Now his mom paints his nails with" (kitchen2_b two-shot): mom brushes polish on his nails at the table ----------
  const KB = 'kitchen2_b', oH = {}, pH = X.place(KB, [-0.17, 1.15, -1.18], 'hero', 'hand260', oH, 0.25, 1), tb = X.proj(KB, [0, 0.78, -1.03])[1];
  const hH = X.jointAt(pH, 'hand260', 0.5, oH, 'CF'), pM0 = X.place(KB, [0.21, 1.15, -1.18], 'mom', 'calmWatch', { seated: 1 }, 0.25, -1), oM = { tgt: toRig(pM0, [hH[0] + 0.05 * pH.r, hH[1] - 0.12 * pH.r]) }, pM = X.place(KB, [0.21, 1.15, -1.18], 'mom', 'mom260', oM, 0.25, -1);
  sit(KB, { p: pH, act: 'hand260', o: oH }); sit(KB, { p: pM, act: 'mom260', o: oM });
  const xa = pH.hx - 1.55 * pH.r, xb = pM.hx + 1.55 * pM.r, z16 = min(1080 / (xb - xa), X.headZ(pH, 420)), cx16 = (xa + xb) / 2, cy16 = (pH.hy + pM.hy) / 2 + 1.1 * pH.r, bt = X.proj(KB, [0.02, 0.78, -1.12]);
  X.whip(c15, { dx: 150 });
  X.shot(KB, c15, c16, { label: '16 mom paints his nails', cam: X.KC(c15, [[c15, cx16, cy16, z16 * 0.97], [c16, cx16, cy16, z16 * 1.04]]),
    people: [{ ...X.who('mom', pM, [[c15, 'mom260', oM]], { clipBelow: tb }), yaw: 0.5 }, { ...X.who('me', pH, [[c15, 'hand260', oH]], { clipBelow: tb }), yaw: 0.5 }],
    fore: [layer(KB, 'mid'), (g, tl, v, t) => { const h = X.jointAt(pM, 'mom260', t - c15, oM, 'CF'); B.brush(g, h[0], h[1], pM.r, PI + 0.5); B.bottle(g, bt[0] + 0.9 * pH.r, bt[1], pH.r / 75, t); }] });
  // ---------- V17 [board] "bitter polish," (the kitchen table: a glossy coat goes on, the BITTER bottle) ----------
  X.whip(c16, { zoom: 0.16 });
  X.board(B.thumbBoard, c16, tGag, { label: '17 board: bitter polish goes on', bg: '#1E9A72', o: { mode: 'polish', skin: SK, at: 0.1 }, cam: X.KC(c16, [[c16, 540, 960, 1.02], [tGag, 540, 990, 1.08]], false) });
  // ---------- V18 THE GAG, HARD CUT (music stops) "and his whole soccer team asks where he got his manicure." (field_a): he holds up his shiny nails, 3 teammates point + laugh ----------
  const FD = 'field_a', HZ = 1386;   // field_a horizon (cam y 0.75 m): head y = HZ - 0.078 ppm, feet y = HZ + 0.75 ppm
  const stand = (x, m, who, act, o, f) => { const p = X.place(FD, [x, HZ - 0.078 * m, m], who, act, o, 0.25, f), a = X.jointAt(p, act, 0, o, 'AB'), dy = HZ + 0.75 * m - a[1] - 0.12 * p.r; p.y += dy; p.hy += dy; return p; };
  const oS = {}, pS = standOn(X, FD, 'field', 'heroF', 'show260', oS, 1), hS = X.jointAt(pS, 'show260', 1.0, oS, 'CF'), F0 = pt(FD, 'fieldHead')[0];
  const mk = (x, m, who, f, extra) => { const p0 = X.place(FD, [x, HZ - 0.078 * m, m], who, 'calmWatch', {}, 0.25, f), o = { tgt: toRig(p0, hS), ...extra }, p = stand(x, m, who, 'point260', o, f); o.tgt = toRig(p, hS); return { p, o }; };
  const T1m = mk(F0 - 330, 1250, 'tm1', 1, { talk: 1, at: 0.25 }), T2m = mk(F0 + 360, 1250, 'tm2', -1, { laugh: 1, at: 0.15, ph: 1 }), T3m = mk(F0 + 610, 1000, 'tm3', -1, { laugh: 1, at: 0.45, ph: 2 });
  const gL = T1m.p.hx - 1.6 * T1m.p.r, gR = T3m.p.hx + 1.6 * T3m.p.r, cxIn = (cx, z) => max(540 / z + 4, min(cx, 1620 - 540 / z - 4)), gz = 1080 / (gR - gL), gcx = cxIn((gL + gR) / 2, gz), gcy = cyIn(HZ + 0.75 * 1436 + 150 - 960 / gz, gz), c19 = w(8, 'asks') - 0.05;
  X.shot(FD, tGag, c19, { label: '18 gag: his whole soccer team (wide, all four)', cam: X.KC(tGag, [[tGag, gcx, gcy, gz * 0.98], [c19, gcx, gcy - 20, gz * 1.03]]),
    people: [X.who('tm1', T1m.p, [[tGag, 'point260', T1m.o]]), X.who('tm3', T3m.p, [[tGag, 'point260', T3m.o]]), X.who('tm2', T2m.p, [[tGag, 'point260', T2m.o]]), { ...X.who('me', pS, [[tGag - 1.0, 'show260', oS]]), yaw: 0.2 }],
    fore: [(g, tl, v, t) => { const h = X.jointAt(pS, 'show260', t - tGag + 1.0, oS, 'CF'); B.sparkleNails(g, h[0], h[1], pS.r, t); }] });
  // ---------- V19 "asks where he got his manicure." (field_a, a teammate up close = the main subject): he points at the shiny nails and asks; the hero grins, hand up ----------
  const Q2 = mk(F0 + 390, 1600, 'tm2', -1, { talk: 1, at: 0.05 }), xL = pS.hx - 1.55 * pS.r, xR = Q2.p.hx + 1.55 * Q2.p.r, z19 = 1080 / (xR - xL), cx19 = cxIn((xL + xR) / 2, z19), cy19 = min(2380 - 960 / z19, cyIn(9e9, z19));
  X.whip(c19, { dx: 150 });
  X.shot(FD, c19, END, { label: '19 gag: a teammate asks where he got his manicure', cam: X.KC(c19, [[c19, cx19, cy19, z19 * 0.98], [END, cx19, cy19 - 10, z19 * 1.04]]),
    people: [{ ...X.who('me', pS, [[c19 - 1.0, 'show260', oS]]), yaw: 0.35 }, { ...X.who('tm2', Q2.p, [[c19, 'point260', Q2.o]]), yaw: 0.3 }],
    fore: [(g, tl, v, t) => { const h = X.jointAt(pS, 'show260', t - c19 + 1.0, oS, 'CF'); B.sparkleNails(g, h[0], h[1], pS.r, t); }] });
  // ---------- plates: seats ----------
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['bit', 'nails', 'er', "here's", 'test', 'chews', 'skin', 'rips', 'thumbnail', 'germs', 'mouth', 'cut', 'swollen', 'throbbing', 'bump', 'pus', 'puffs', 'numbs', 'drains', 'mom', 'bitter', 'polish', 'soccer', 'team', 'manicure'], yAt: () => 1480 });
  X.sf(c1 - 0.1, 'whoosh', -12); X.sf(w(3, 'rips'), 'pop', -12); X.sf(c8 - 0.1, 'whoosh', -11); X.sf(w(5, 'throbbing'), 'thump', -14); X.sf(w(6, 'puffs'), 'pop', -12);
  X.sf(c14 - 0.1, 'whoosh', -11); X.sf(tGag, 'lowhit', -10); X.sf(w(8, 'asks'), 'laugh', -18);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c3, c5, 'room']] });
}
