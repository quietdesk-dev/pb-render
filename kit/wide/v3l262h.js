// kit/wide/v3l262h.js (K11 12-21): v3l262 with HYBRID people (old cartoon head on a 3D clip body, kit/lib/hybrid.js). STEP 1 = 4 test shots: V4 couch, V5 field, V10 class, V13 doctor.
// kit/wide/v3l262.js (W3k 12-18): s262 "What If You Barely Drank Any Water". From spec-skeleton.js (U1) + the proven patterns of v3l260 (er2 propped, er2_w staff,
// class_orb, class_b), v3l251 (car_p rider, car_d driver), v3l253 (bath_s lid, bath_m mirror), v3l256 (er2_c bed), v3l235 (kitchen_b seat).
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s262-SHOTLIST.md. Real look: hero = guyE look (s5 skin, black buzz, no beard), cobalt tee; mom = girlA
// (s5 skin + black hair = family); nurseA; docA; teacher = girlD (not family). Props are always on a surface or at a live hand joint (same t0 as the act).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carDriver, carRider, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, headOf } from './people.js';
import { fitText } from '../lib/short.js';
import * as B from '../lib/boards262.js';
import { useClips } from '../lib/clips.js';
import { useHybrid } from '../lib/hybrid.js';
const ANG = ['kitchen2_i', 'er2_a', 'er2_w', 'living_a_day', 'field_a', 'bath_s', 'bed_teen_a', 'class_orb', 'car_p', 'car_d', 'er2_c', 'bath_m', 'class_b', 'class_a'];
const X = await S0('s262-skipped-water-er', ANG);
const { sin, cos, max, min, PI, abs, atan2, hypot } = Math;
HTMLImageElement.prototype.decode = async () => {};
const C = await useClips(X, ['g_eat_34', 'g_run_side', 'g_clutch_stomach_34', 'dr_hold_up_front']), HY = useHybrid(C);
CAST.hero = { ...REAL_CAST.guyE, beard: null, kind: 'tee', top: '#2F6FE8', pants: '#2A2E5A' };   // never change skin for a gag (red glow only)
CAST.mom = { ...REAL_CAST.girlA, skin: CAST.hero.skin, hairCol: CAST.hero.hairCol, kind: 'sweater', top: '#E84A8A', pants: '#4A3A6A' };
CAST.nurse = { ...REAL_CAST.nurseA };
CAST.doc = { ...REAL_CAST.docA };
CAST.teach = { ...REAL_CAST.girlD, kind: 'sweater', top: '#3EA86A', pants: '#34405A' };
// the DRAWN mouth of a real-look head (as v3l260), rig units
const mouthR = (P, yaw) => { const H = headOf(P), a = P.lean + P.head, mx = 0.86 * 0.9 * 11 * yaw, my = 0.86 * 18 + 2.5; return [H[0] + cos(a) * mx - sin(a) * my, H[1] + sin(a) * mx + cos(a) * my]; };
const wav = (t) => 0.5 + 0.5 * sin(2 * PI * t / 0.9);   // the pain comes in waves (0.9 s)
// push262 {g0, g1, a0, a1}: seated at the table, the front palm slides the glass (rig target g0 -> g1) away; "nah" (the head shake is the yaw)
ACTIONS.push262 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o.stand ? {} : { seated: 1 }), S = shoulderOf(P), k = ss((t - o.a0) / (o.a1 - o.a0));
  const nb = ss((t - o.a1 - 0.05) / 0.25); reach(P, 'F', [lerp(lerp(o.g0[0], o.g1[0], k), S[0] + 36 + 3 * sin(t * 10), nb), lerp(lerp(o.g0[1], o.g1[1], k), S[1] + 14, nb)], lerp(0.15, -1.3, nb)); P.hF = nb > 0.5 ? 'spread' : 'palm'; reach(P, 'B', [S[0] + 24, S[1] + 52], 0.3); P.hB = 'palm';
  P.head += 0.06 + 0.04 * sin(t * 3); P.lean += 0.05 + 0.05 * k + 0.02 * sin(t * 2.3); P.ex = 'angry'; P.mouth = 0.06; return P; };
// clutch262 {seated, bed, dangle}: both hands at his side (the kidney side), rocking in waves of pain
ACTIONS.clutch262 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: o.seated ?? 1, dangle: o.dangle }), S = shoulderOf(P), q = wav(t);
  P.lean += 0.08 + 0.07 * q; P.head += 0.1 + 0.08 * q + 0.03 * sin(t * 9);
  reach(P, 'F', [S[0] + 14 + 2 * sin(t * 5), S[1] + 44 + 3 * q], 1.2); P.hF = 'palm'; reach(P, 'B', [S[0] + 22, S[1] + 40 + 2 * q], 1.0); P.hB = 'palm';
  P.ex = q > 0.45 ? 'pain' : 'scared'; P.mouth = 0.15 + 0.25 * q; P.mouthO = q > 0.6 ? 1 : 0; return P; };
// hold262: standing staff, the front fist up at chest height (a bag / a film hangs from it), calm bob
ACTIONS.hold262 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss(t / 0.3);
  P.head += 0.06 + 0.07 * sin(t * 2.6); P.lean += 0.03 * sin(t * 1.7); reach(P, 'F', [S[0] + 34 + 3 * sin(t * 3.3), S[1] + lerp(50, o.hy ?? 8, k) + 4 * sin(t * 4.1)], -1.3 + 0.2 * sin(t * 3.3)); P.hF = 'fist';
  reach(P, 'B', [S[0] + 24, S[1] + 62], 0.4); P.hB = 'open'; P.ex = o.ex || 'calm'; P.mouth = o.talk ? 0.15 + 0.2 * max(0, sin(t * 11)) : 0.05; return P; };
// chug262 {at, yaw}: seated, the can comes up to his lips at `at`, head back, gulps
ACTIONS.chug262 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), k = ss((t - (o.at ?? 0.2)) / 0.3);
  P.head += -0.22 * k + 0.04 * sin(t * 13) * k + 0.05 * sin(t * 2); P.lean += -0.04 * k + 0.02 * sin(t * 2.5);
  const M = mouthR(P, o.yaw ?? 0.5); reach(P, 'F', [lerp(S[0] + 30, M[0] + 9, k), lerp(S[1] + 50, M[1] + 7, k)], lerp(0.3, -1.2, k)); P.hF = 'fist'; P._m = M;
  reach(P, 'B', [S[0] + 24, S[1] + 56], 0.3); P.hB = 'palm'; P.ex = k > 0.5 ? 'happy' : 'calm'; P.mouth = 0.05; return P; };
// pant262: standing on the field, hands on his hips, the chest heaving, mouth open panting
ACTIONS.pant262 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), b = sin(t * 9);
  P.lean += 0.1 + 0.05 * b; P.head += 0.05 - 0.06 * b; reach(P, 'F', [S[0] + 16 + 2 * b, S[1] + 60], 0.5); P.hF = 'open'; reach(P, 'B', [S[0] + 8 + 2 * b, S[1] + 62], 0.6); P.hB = 'open';
  P.ex = 'tired'; P.mouth = 0.35 + 0.15 * b; P.mouthO = 1; return P; };
// wait262: on the closed lid (bath_s), hands on his knees, bored, fingers tapping, looks down then up
ACTIONS.wait262 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1, swing: 0 }), S = shoulderOf(P);
  P.lean += 0.2 + 0.04 * sin(t * 2.2); P.head += 0.02 + 0.08 * sin(t * 2.8);
  reach(P, 'F', [S[0] + 30, S[1] + 52 + 2 * sin(t * 12)], 0.2); P.hF = 'palm'; reach(P, 'B', [S[0] + 24, S[1] + 56], 0.2); P.hB = 'palm'; P.ex = 'flat'; P.mouth = 0.06; return P; };
// stretch262: on the bed edge, a big morning stretch (arms up and out, away from the face), a yawn; he feels nothing yet
ACTIONS.stretch262 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), k = ss((t - 0.1) / 0.45) * (1 - ss((t - 1.35) / 0.35));
  P.head += -0.12 * k + 0.04 * sin(t * 2.4); P.lean += -0.06 * k + 0.02 * sin(t * 1.8);
  reach(P, 'F', [lerp(S[0] + 28, S[0] + 46, k), lerp(S[1] + 54, S[1] - 34, k)], lerp(0.3, -1.0, k)); P.hF = 'open'; reach(P, 'B', [S[0] + 18 - 6 * k, S[1] + 56], 0.4); P.hB = 'palm';
  P.ex = k > 0.4 ? 'tired' : 'calm'; P.mouth = 0.1 + 0.45 * k; P.mouthO = k > 0.4 ? 1 : 0; return P; };
// stab262 {at, yaw}: at his desk writing; at `at` a jolt: both hands to his side, he hunches (moderate lean: the head stays on the collar)
ACTIONS.stab262 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), k = ss((t - (o.at ?? 0.6)) / 0.18), q = wav(t);
  const j = k * (1 - ss((t - o.at - 0.25) / 0.3)); P.head += 0.18 - 0.12 * j + 0.06 * k * q + 0.03 * sin(t * 7); P.lean += 0.06 + 0.12 * k + 0.03 * k * q - 0.05 * j;
  reach(P, 'F', [lerp(S[0] + 34 + 4 * sin(t * 9), S[0] + 14, k), lerp(S[1] + 50, S[1] + 44 + 2 * q, k)], lerp(0.2, 1.2, k)); P.hF = k > 0.5 ? 'palm' : 'fist';
  reach(P, 'B', [lerp(S[0] + 28, S[0] + 22, k), lerp(S[1] + 54, S[1] + 40, k)], 1.0); P.hB = 'palm';
  P.ex = k > 0.3 ? (q > 0.4 ? 'pain' : 'scared') : 'focus'; P.mouth = k > 0.3 ? 0.3 + 0.15 * q : 0.04; P.mouthO = k > 0.3 ? 1 : 0; return P; };
// rest262: lying in the ER bed (bedHead: bed.js draws the shoulders, arms and body), the ache easing
ACTIONS.rest262 = (t, o = {}) => { const P = ACTIONS.bedHead(t, { exAt: [[0, 'tired']] }); P.ex = t > 0.6 ? 'calm' : 'tired'; P.mouth = 0.1 + 0.08 * sin(t * 3); P.head += 0.08 * sin(t * 2.6); P.lean += 0.02 * sin(t * 2); return P; };
// cup262 {at}: at the mirror, the front fist brings up the little cup at `at` (from behind the vanity), a big relieved grin + bob
ACTIONS.cup262 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss((t - (o.at ?? 0.5)) / 0.3);
  P.head += 0.05 * sin(t * 4) - 0.06 * k; P.lean += 0.03 * sin(t * 3); reach(P, 'F', [S[0] + 38 + 2 * sin(t * 5), S[1] + lerp(66, 2, k) + 3 * sin(t * 6)], lerp(0.4, -1.3, k)); P.hF = 'fist';
  reach(P, 'B', [S[0] + 22, S[1] + 62], 0.4); P.hB = 'open'; P.ex = k > 0.3 ? 'grin' : 'tired'; P.mouth = k > 0.3 ? 0.35 : 0.1; return P; };
// slurp262 {up, yaw}: at his desk, leaning to the straw (hands flat by the jug), then at `up` the front hand shoots up high and waves
ACTIONS.slurp262 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), k = ss((t - (o.up ?? 1)) / 0.2);
  P.head += lerp(0.2, -0.05, k) + 0.04 * sin(t * 10); P.lean += lerp(0.14, 0.02, k) + 0.02 * sin(t * 3); P._m = mouthR(P, o.yaw ?? 0.4);
  reach(P, 'F', [lerp(S[0] + 34, S[0] + 30 + 4 * sin(t * 12), k), lerp(S[1] + 52, S[1] - 52, k)], lerp(0.2, -1.4, k)); P.hF = k > 0.5 ? 'open' : 'palm';
  reach(P, 'B', [S[0] + 28, S[1] + 54], 0.3); P.hB = 'palm'; P.ex = k > 0.4 ? 'scared' : 'happy'; P.mouth = k > 0.4 ? 0.2 : 0.06; return P; };
// teach262: the teacher, standing, back fist on her hip, front fist holds the pass up and taps it; a flat squint (she doesn't buy it)
ACTIONS.teach262 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), tp = max(0, sin(t * 7));
  P.head += 0.08 * sin(t * 2.2) - 0.05; P.lean += 0.03 * sin(t * 1.9); reach(P, 'F', [S[0] + 32, S[1] + 16 - 5 * tp], -1.2 + 0.25 * tp); P.hF = 'fist';
  reach(P, 'B', [S[0] - 6, S[1] + 50], 1.6); P.hB = 'fist'; P.ex = 'flat'; P.mouth = 0.05; return P; };
export default function spec() {
  // the camera on a hybrid head: px = the cartoon head's width on screen (the old Short: about 380), at screen (sx, sy)
  const hcam = (h, t0, t1, px, sx, sy, k = 1.07, HK = 1.55) => { const f = (t, q) => { const [x, y, r] = h.headAt(t), z = max(px * q / (1.63 * HK * r), 0.67); return [x + (540 - sx) / z, y - 0.45 * r + (960 - sy) / z, z]; }; return X.KC(t0, [[t0, ...f(t0 + 0.03, 1)], [t1, ...f(t1 - 0.03, k), (u) => 0.6 * u + 0.4 * ss(u)]]); };
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const desk = (ang, key = 'head', y) => { const m = ppm(ang, key); return [pt(ang, key)[0], (y ?? pt(ang, 'deskTop')[1]) - 0.4 * m, m]; };
  const propped = (ang, who, act, o, f = 1, dy = 1.05) => { const p0 = X.place(ang, 'head', who, act, o, 0.25, f), hd = pt(ang, 'head'); return X.place(ang, [hd[0] - 0.4 * p0.r * f, hd[1] - dy * p0.r, ppm(ang, 'head')], who, act, o, 0.25, f); };
  const toRig = (p, s) => [(s[0] - p.x) / (p.sc * p.f), (s[1] - p.y) / p.sc];
  const jW = (p, act, o, t0, n = 'CF') => (t) => X.jointAt(p, act, t - t0, o, n);
  const keyAt = (t0, t1, name, p, act, o, T0, J, hw, hh, dy = 0) => X.key(t0, t1, name, (t) => { const c = X.jointAt(p, act, t - T0, o, J); return [c[0] - hw, c[1] + dy - hh, c[0] + hw, c[1] + dy + hh]; });
  const pain = (p, act, o, t0, J = 'CF', k = 1) => (g, tl, v, t) => { const h = X.jointAt(p, act, t - t0, o, J); B.painPulse(g, h[0], h[1], p.r, t - t0, typeof k === 'function' ? k(t) : k); };
  // ---- word times (exact cloud words) ----
  const c1 = w(1, 'ended') - 0.05, c2 = w(1, "here's") - 0.05, c3 = w(2, 'he') - 0.05, c4 = w(2, 'and') - 0.05, c5 = w(3, 'hardly') - 0.05, c6 = w(3, 'and') - 0.05;
  const c7 = w(4, 'inside') - 0.05, c8 = w(4, 'pee') - 0.05, c9 = w(5, 'in') - 0.05, c10 = w(6, 'the') - 0.05, c11 = w(6, 'the', 1) - 0.05, c12 = w(7, 'a') - 0.05, c13 = w(7, 'the') - 0.05;
  const c14 = w(8, 'with') - 0.05, c15 = w(8, 'he') - 0.05, tGag = w(9, 'now') - 0.05, c17 = w(9, "he's") - 0.05;
  // ---------- V1 FRAME 0 (kitchen2_i, standing behind the island): he slides a full glass of water away, palm out "nah", head shake ----------
  const KI = 'kitchen2_i', T1 = -0.5, clipK = pt(KI, 'islandBack')[1] - 4, yT = lerp(pt(KI, 'islandBack')[1], pt(KI, 'islandTop')[1], 0.45), F1 = -1;
  const isl = (act, o) => { const q0 = X.place(KI, 'islandHead', 'hero', act, o, 0.25, F1); return X.place(KI, [q0.hx, clipK - 3.1 * q0.r, ppm(KI, 'islandHead')], 'hero', act, o, 0.25, F1); };
  const p1a = isl('calmWatch', {}), sG = 1.1 * p1a.r / 175;
  const gx0 = p1a.hx - 0.8 * p1a.r, gx1 = p1a.hx - 1.45 * p1a.r, hy1 = yT - 0.5 * 175 * sG, hOff = -0.33 * p1a.r;
  const o1 = { stand: 1, g0: toRig(p1a, [gx0 - hOff, hy1]), g1: toRig(p1a, [gx1 - hOff, hy1]), a0: 0.25, a1: 0.95 }, p1 = isl('push262', o1), z1 = X.headZ(p1, 440);
  const gX = (t) => lerp(gx0, gx1, ss((t - T1 - o1.a0) / (o1.a1 - o1.a0)));
  X.shot(KI, 0, c1, { label: '1 he slides the water away (frame 0)', cam: X.KC(0, [[0, p1.hx - 0.5 * p1.r, p1.hy + 1.5 * p1.r, z1 * 0.97], [c1, p1.hx - 0.55 * p1.r, p1.hy + 1.45 * p1.r, z1 * 1.06]]),
    people: [{ ...X.who('me', p1, [[T1, 'push262', o1]], { clipBelow: clipK }), yawAt: (tl) => 0.4 + 0.5 * sin(tl * 11) * ss((tl - 0.25) / 0.2) }], fore: [layer(KI, 'island'), (g, tl, v, t) => B.waterGlass(g, gX(t), yT, sG, t)] });
  X.key(0, c1, 'glass', (t) => [gX(t) - 45 * sG, yT - 175 * sG, gX(t) + 45 * sG, yT]);
  // ---------- V2 "ended up in the ER." (er2_a): propped up in the ER bed, both hands at his side, waves of pain ----------
  const EA = 'er2_a', o2 = { seated: 1, bed: 1 }, p2 = propped(EA, 'hero', 'clutch262', o2, 1, 1.7), z2 = X.headZ(p2, 400); sit(EA, { p: p2, act: 'clutch262', o: o2 });
  X.whip(c1, { dx: 150 });
  X.shot(EA, c1, c2, { label: '2 he ended up in the ER', cam: X.KC(c1, [[c1, p2.hx - 0.2 * p2.r, p2.hy + 1.4 * p2.r, z2 * 0.96], [c2, p2.hx - 0.2 * p2.r, p2.hy + 1.35 * p2.r, z2 * 1.05]]),
    people: [{ ...X.who('me', p2, [[c1, 'clutch262', o2]]), yaw: 0.4 }], fore: [layer(EA, 'blanket'), layer(EA, 'rails'), pain(p2, 'clutch262', o2, c1)] });
  // ---------- V3 "Here's why." (er2_w): the nurse alone holds up an IV fluid bag (no SFX on Here's) ----------
  const EW = 'er2_w', oN = { hy: -6 }, pN = X.place(EW, 'nurse', 'nurse', 'hold262', oN, 0.25, -1), zW = X.headZ(pN, 430), hN = jW(pN, 'hold262', oN, c2), sI = 1.1 * pN.r / 180;
  X.whip(c2, { dx: -150 });
  X.shot(EW, c2, c3, { label: "3 here's why (nurse, IV bag)", cam: X.KC(c2, [[c2, pN.hx - 0.9 * pN.r, pN.hy + 0.7 * pN.r, zW * 0.97], [c3, pN.hx - 0.9 * pN.r, pN.hy + 0.65 * pN.r, zW * 1.03]]),
    people: [X.who('nurse', pN, [[c2, 'hold262', oN]], { clipBelow: pN.hy + 3.45 * pN.r })], fore: [layer(EW, 'mid'), (g, tl, v, t) => { const h = hN(t); B.ivBag(g, h[0], h[1] - 0.05 * pN.r, sI, t); }] });
  keyAt(c2, c3, 'ivbag', pN, 'hold262', oN, c2, 'CF', 60 * sI, 95 * sI, 100 * sI);
  // ---------- V4 "He drinks soda, not water," (living_a_day couch): he chugs a soda; a full water glass stands untouched on the coffee table ----------
  const LA = 'living_a_day', o4 = { at: w(2, 'drinks') - c3 - 0.15, yaw: 0.5 }, q4 = seated(LA, 'couchHip', 'hero', 'chug262', o4), p4 = q4.p, z4 = X.headZ(p4, 420), sC = 0.55 * p4.r / 110, tt = pt(LA, 'tableTop');
  X.whip(c3, { dx: 150 });
  { const HK = 1.55, hp = X.jointAt(p4, 'chug262', 0, o4, 'H'), tB = w(2, 'drinks') - 0.2, h = C.person(LA, { id: 'me', at: [hp[0], hp[1], ppm(LA, 'couchHip')], shadow: false, acts: [[c3, 'g_eat_34', { root: false, trim: [5, 16], hold: max(0, tB - c3 - 0.45), loop: false }]] });
    const im = new Image(); im.src = `/cliplib/g_eat_34/${C.meta('g_eat_34').frames[9].f}`;
    X.shot(LA, c3, c4, { label: '4 he drinks soda, not water', cam: hcam(h, c3, c4, 370, 500, 600), people: [],
      fore: [...C.fore([HY.wrap(h, { C: CAST.hero, k: HK, handFrom: { im, k: 9, rot: -0.15, dx: 0.015, dy: 0.035 }, under: (g, t, q) => { const s0 = q.M * 0.00145, [hx, hy] = q.hand; if (!q.near) return B.sodaCan(g, hx, hy - 0.03 * q.M, s0, 0.1); const [mx, my] = q.mouth, a = atan2(hy - my, hx - mx); B.sodaCan(g, mx + cos(a) * 68 * s0, my + sin(a) * 68 * s0, s0, a - PI / 2); }, face: (t) => { const k = ss((t - tB) / 0.3); return { ex: k > 0.5 ? 'happy' : 'calm', yaw: 0.7, tilt: -0.1 * k }; } })], [layer(LA, 'table')]), (g, tl, v, t) => B.waterGlass(g, p4.hx + 1.25 * p4.r, tt[1] + 6, 0.8 * p4.r / 175, t)] }); }
  // ---------- V5 "and sweats through soccer practice." (field_a, waist-up): hands on hips, panting, sweat flying ----------
  const FD = 'field_a', o5 = {}, p5 = standOn(X, FD, 'field', 'hero', 'pant262', o5, 1), z5 = X.headZ(p5, 470);
  X.whip(c4, { dx: -150 });
  { const a = [420, 1950], b = [1180, 1950], h = C.person(FD, { id: 'me', path: [[c4, ...a], [c5, ...b]], flip: 'auto', shadowA: 0.7, acts: [[c4, 'g_run_side', {}]] }), H = (t) => h.headAt(t), z = 0.86;
    X.shot(FD, c4, c5, { label: '5 he sweats through soccer practice (he runs)', cam: X.KC(c4, [[c4, H(c4 + 0.02)[0] + 90, 1500, z], [c5, H(c5 - 0.05)[0] + 20, 1480, z * 1.1, (u) => u]]), people: [],
      fore: [...C.fore([HY.wrap(h, { C: CAST.hero, k: 1.55, face: (t) => ({ ex: 'tired', mouth: 0.4 + 0.15 * sin(t * 9), mouthO: 1, yaw: 1, neck: 0.6 }) })]), (g, tl, v, t) => { const [x, y, r] = H(t); B.sweat(g, x, y - 0.3 * r, 2.1 * r, t, 1); }] }); }
  // ---------- V6 "He hardly ever pees," (bath_s): on the closed lid, bored, waiting ----------
  const BS = 'bath_s', o6 = { dangle: 1, swing: 0 }, q6 = seated(BS, 'loHip', 'hero', 'wait262', o6, -1), p6 = q6.p, z6 = X.headZ(p6, 400);
  X.whip(c5, { dx: 150 });
  X.shot(BS, c5, c6, { label: '6 he hardly ever pees (on the lid)', cam: X.KC(c5, [[c5, p6.hx - 0.3 * p6.r, p6.hy + 1.4 * p6.r, z6 * 0.96], [c6, p6.hx - 0.3 * p6.r, p6.hy + 1.35 * p6.r, z6 * 1.04]]),
    people: [X.who('me', p6, [[c5, 'wait262', o6]])] });
  // ---------- V7 [board] "and when he does, it's dark yellow." (the PEE CHECK chart on the bathroom wall: the marker slides to DARK) ----------
  X.whip(c6, { zoom: 0.16 });
  X.board(B.chartBoard, c6, c7, { label: '7 board: the pee chart, dark yellow', bg: '#2EC4B6', o: { at: w(3, 'dark') - c6 }, cam: X.KC(c6, [[c6, 540, 960, 1.0], [c7, 540, 990, 1.06]], false) });
  // ---------- V8 "Inside his kidney, stuff in his" (bed_teen_a, morning): a big stretch on the bed edge; a soft glow at his lower back (he feels nothing) ----------
  const BA = 'bed_teen_a', o8 = { seated: 1 }, p8 = X.place(BA, 'head', 'hero', 'stretch262', o8, 0.25, 1), z8 = X.headZ(p8, 400); (SE[BA] = SE[BA] || []).push(clinicSeat(X, { p: p8, act: 'stretch262', o: o8 }));
  X.whip(c7, { dx: -150 });
  X.shot(BA, c7, c8, { label: '8 inside his kidney (morning stretch, kidney glow)', cam: X.KC(c7, [[c7, p8.hx - 0.3 * p8.r, p8.hy + 1.0 * p8.r, z8 * 0.97], [c8, p8.hx - 0.4 * p8.r, p8.hy + 1.05 * p8.r, z8 * 1.12]]),
    people: [{ ...X.who('me', p8, [[c7, 'stretch262', o8]]), yaw: 0.4 }], fore: [layer(BA, 'mid'), (g, tl, v, t) => { const H = X.jointAt(p8, 'stretch262', t - c7, o8, 'H'), S = X.jointAt(p8, 'stretch262', t - c7, o8, 'S');
      glow(g, lerp(H[0], S[0], 0.35) - 0.32 * p8.r, lerp(H[1], S[1], 0.35), 0.5 * p8.r, 'rgba(255,200,60,1)', 0.35 + 0.25 * sin(t * 6)); }] });
  // ---------- V9 [board] "pee clumps into a tiny stone." (inside the kidney: crystals clump on 'clumps', the stone on 'stone') ----------
  X.whip(c8, { zoom: 0.16 });
  X.board(B.kidneyBoard, c8, c9, { label: '9 board: crystals clump into a stone', bg: '#7A1A3A', o: { clumpAt: w(4, 'clumps') - c8, stoneAt: w(4, 'stone') - c8 }, cam: X.KC(c8, [[c8, 540, 960, 1.0], [c9, 540, 980, 1.05]], false) });
  // ---------- V10 ORBIT "In class, a stabbing pain hits his back and side." (class_orb): writing, then on 'stabbing' he clutches his side; the camera goes round him ----------
  const CO = 'class_orb', OR = X.orbit(CO, c9, c10, { yaw0: 0.15, u: (x) => 0.9 * ss(x) }), o10 = { seated: 1, at: w(5, 'stabbing') - c9 }, p10 = X.place(CO, desk(CO), 'hero', 'stab262', o10, 0.25, 1), z10 = X.headZ(p10, 450); sit(CO, { p: p10, act: 'stab262', o: o10 });
  X.whip(c9, { dx: 150 });
  { const tS = c9 + o10.at, S = X.jointAt(p10, 'stab262', 0.1, o10, 'S'), pp = ppm(CO, 'head'), m = C.meta('g_clutch_stomach_34'), f0 = m.frames[10], dy = (f0.org[1] - (f0.head[1] + 1.35 * f0.head[2])) / m.pxPerM * pp;
    const h = C.person(CO, { id: 'me', k: 0.86, at: [S[0] - 0.04 * pp, S[1] + 0.86 * dy - 0.1 * pp, pp], shadow: false, clipBelow: 2012, acts: [[c9, 'g_clutch_stomach_34', { root: false, speed: 1.3 }]] });
    X.shot(CO, c9, c10, { label: '10 orbit: a stabbing pain in class', so: OR.so, cam: hcam(h, c9, c10, 385, 560, 640), people: [],
      fore: [...C.fore([HY.wrap(h, { C: CAST.hero, k: 1.55, face: (t) => { const k = ss((t - tS) / 0.15), q = wav(t - c9); return { ex: k > 0.3 ? (q > 0.4 ? 'pain' : 'scared') : 'focus', mouth: k > 0.3 ? 0.3 + 0.15 * q : 0.04, mouthO: k > 0.3 ? 1 : 0, yaw: 0.6, tilt: 0.05 * k * q }; } })]),
        (g, tl, v, t) => { const [x, y, r] = h.headAt(t); B.painPulse(g, x - 0.45 * r, y + 4.0 * r, 1.3 * r, t - c9, ss((t - tS) / 0.15)); }] }); }
  // ---------- V11 "The pain comes in waves" (car_p): curled in the passenger seat, pain pulses ----------
  const CP = 'car_p', o11 = { seated: 1 }, q11 = sit(CP, carRider(X, CP, 'hero', -1, 'clutch262', o11)), p11 = q11.p, z11 = X.headZ(p11, 420);
  X.whip(c10, { dx: -150 });
  X.shot(CP, c10, c11, { label: '11 the pain comes in waves (car)', cam: X.KC(c10, [[c10, p11.hx, p11.hy + 0.35 * p11.r, z11 * 0.97], [c11, p11.hx, p11.hy + 0.3 * p11.r, z11 * 1.05]]),
    people: [X.who('me', p11, [[c10, 'clutch262', o11]])], fore: [layer(CP, 'dash'), pain(p11, 'clutch262', o11, c10)] });
  // ---------- V12 "the whole ride to the ER." (car_d): mom drives fast, the car shakes ----------
  const CD = 'car_d', qD = sit(CD, carDriver(X, CD, 'mom', -1, { steer: 0.6, shake: 1, ex: 'determined' })), pD = qD.p, zD = X.headZ(pD, 410);
  X.shot(CD, c11, c12, { label: '12 mom drives him to the ER', cam: X.KC(c11, [[c11, pD.hx, pD.hy + 0.15 * pD.r, zD * 0.96], [c12, pD.hx, pD.hy + 0.1 * pD.r, zD * 1.04]]),
    people: [X.who('mom', pD, [[c11 - 1, qD.act, qD.o]])], fore: [layer(CD, 'dash')] });
  X.shake(c11 + 0.3, 10, 0.5);
  // ---------- V13 "A scan shows" (er2_w): the doctor alone holds up the scan film ----------
  const oD = { hy: 12, talk: 1 }, pDc = X.place(EW, 'nurse', 'doc', 'hold262', oD, 0.25, -1), zDc = X.headZ(pDc, 430), hD = jW(pDc, 'hold262', oD, c12), sF = 1.0 * pDc.r / 230;
  X.whip(c12, { dx: 150 });
  { const pp = ppm(EW, 'nurse'), m = C.meta('dr_hold_up_front'), f0 = m.frames[0], S = X.jointAt(pDc, 'hold262', 0.1, oD, 'S'), dy = (f0.org[1] - (f0.head[1] + 1.35 * f0.head[2])) / m.pxPerM * pp, dx = (f0.org[0] - f0.head[0]) / m.pxPerM * pp;
    const h = C.person(EW, { id: 'doc', at: [S[0] + dx, S[1] + dy, pp], shadow: false, clipBelow: pDc.hy + 3.45 * pDc.r, acts: [[c12, 'dr_hold_up_front', { root: false }]] });
    X.shot(EW, c12, c13, { label: '13 a scan shows (doctor, film)', cam: hcam(h, c12, c13, 365, 640, 640, 1.07, 1.5), people: [],
      fore: C.fore([HY.wrap(h, { C: CAST.doc, k: 1.5, under: (g, t, q) => { const s0 = q.M * 0.0014; B.scanFilm(g, q.hand[0] - 152 * s0, q.hand[1] + 0.02 * q.M, s0, -0.06 + 0.03 * sin(t * 3), t); }, face: (t) => ({ ex: 'calm', mouth: 0.15 + 0.2 * max(0, sin(t * 11)), yaw: -0.35, eyeY: 1 }) })], [layer(EW, 'mid')]) }); }
  // ---------- V14 [board] "the stone stuck in the tube to his bladder." (the scan screen: the stone slides down and sticks on 'stuck') ----------
  X.whip(c13, { zoom: 0.16 });
  X.board(B.scanBoard262, c13, c14, { label: '14 board: the stone stuck in the tube', bg: '#1C2A4A', o: { stuckAt: w(7, 'stuck') - c13 + 0.1 }, cam: X.KC(c13, [[c13, 540, 960, 1.0], [c14, 540, 990, 1.06]], false) });
  // ---------- V15 "With fluids and medicine," (er2_c): in the ER bed (bed.js body), the IV bag drips above him ----------
  const E15 = 'er2_c', o15 = {}, p15 = X.place(E15, 'head', 'hero', 'rest262', o15, 0.25, 1), z15 = X.headZ(p15, 400), IV = pt(E15, 'iv');
  X.whip(c14, { dx: -150 });
  X.shot(E15, c14, c15, { label: '15 fluids and medicine (IV)', cam: X.KC(c14, [[c14, p15.hx + 0.5 * p15.r, p15.hy + 0.5 * p15.r, z15 * 0.97], [c15, p15.hx + 0.5 * p15.r, p15.hy + 0.45 * p15.r, z15 * 1.04]]),
    people: [{ ...X.who('me', p15, [[c14 - 1, 'rest262', o15]], { clipBelow: p15.hy + 0.95 * p15.r }), front: true }], fore: [layer(E15, 'blanket'), layer(E15, 'rails')],
    so: { under: (g, tl, v, t) => { const bx = p15.hx + 1.55 * p15.r, by = p15.hy - 1.9 * p15.r; g.save(); g.strokeStyle = '#9AA4B4'; g.lineWidth = 0.07 * p15.r; g.beginPath(); g.moveTo(bx + 0.5 * p15.r, by - 1.5 * p15.r); g.lineTo(bx + 0.5 * p15.r, by + 4 * p15.r); g.moveTo(bx + 0.5 * p15.r, by - 0.1 * p15.r); g.lineTo(bx, by - 0.1 * p15.r); g.stroke(); g.restore(); B.ivBag(g, bx, by, 1.15 * p15.r / 180, t); } } });
  // ---------- V16 "he finally pees it out." (bath_m mirror): he holds up a little cup with the tiny stone, a big relieved grin ----------
  const BM = 'bath_m', o16 = { at: w(8, 'out') - c15 - 0.35 }, p16 = standOn(X, BM, 'mir', 'hero', 'cup262', o16, 1), z16 = X.headZ(p16, 420), hC = jW(p16, 'cup262', o16, c15), sU = 0.85 * p16.r / 110;
  X.whip(c15, { dx: 150 });
  X.shot(BM, c15, tGag, { label: '16 he finally pees it out (the stone in a cup)', cam: X.KC(c15, [[c15, p16.hx + 0.3 * p16.r, p16.hy + 0.75 * p16.r, z16 * 0.97], [tGag, p16.hx + 0.3 * p16.r, p16.hy + 0.7 * p16.r, z16 * 1.05]]),
    people: [{ ...X.who('me', p16, [[c15, 'cup262', o16]]), yaw: 0.3 }], fore: [(g, tl, v, t) => { const h = hC(t); B.stoneCup(g, h[0], h[1] - 0.05 * p16.r, sU, t); }, layer(BM, 'vanity')] });
  keyAt(c15 + o16.at + 0.35, tGag, 'cup', p16, 'cup262', o16, c15, 'CF', 0.3 * p16.r, 0.35 * p16.r);
  // ---------- V17 THE GAG, HARD CUT (music stops) "Now he drinks so much water, his teacher" (class_b): a giant jug on his desk, a straw to his lips, then his hand shoots up ----------
  const CB = 'class_b', o17 = { up: w(9, 'his') - tGag, yaw: 0.4 }, p17 = X.place(CB, [pt(CB, 'head')[0], 2240 - 0.4 * ppm(CB, 'head'), ppm(CB, 'head')], 'hero', 'slurp262', o17, 0.25, -1), z17 = X.headZ(p17, 400); sit(CB, { p: p17, act: 'slurp262', o: o17 });
  const sJ = 1.7 * p17.r / 380, jx = p17.hx - 1.75 * p17.r, jy = 2238, jTop = [jx, jy - 380 * sJ], rest = [jx - 0.15 * p17.r, jy - 380 * sJ - 0.55 * p17.r];
  const straw = (g, tl, v, t) => { const P = ACTIONS.slurp262(t - tGag, o17), M = [p17.x + P._m[0] * p17.sc * p17.f, p17.y + P._m[1] * p17.sc], k = ss((t - tGag - o17.up) / 0.2), E = [lerp(M[0], rest[0], k), lerp(M[1], rest[1], k)];
    g.save(); g.lineCap = 'round'; for (const [c, lw] of [[INK, 0.13], ['#FF5AA0', 0.08]]) { g.strokeStyle = c; g.lineWidth = lw * p17.r; g.beginPath(); g.moveTo(jTop[0], jTop[1] + 0.1 * p17.r); g.quadraticCurveTo(jTop[0], E[1] - 0.05 * p17.r, E[0], E[1]); g.stroke(); } g.restore(); };
  X.shot(CB, tGag, c17, { label: '17 gag: a giant jug, then his hand shoots up', cam: X.KC(tGag, [[tGag, (p17.hx + jx) / 2, p17.hy + 1.0 * p17.r, z17 * 0.95], [c17, (p17.hx + jx) / 2, p17.hy + 0.95 * p17.r, z17 * 1.02]]),
    people: [{ ...X.who('me', p17, [[tGag, 'slurp262', o17]], { clipBelow: 2250 }), yaw: 0.4 }], fore: [(g, tl, v, t) => B.jug(g, jx, jy, sJ, t), straw] });
  X.key(tGag, c17, 'jug', () => [jx - 95 * sJ, jy - 385 * sJ, jx + 155 * sJ, jy]);
  // ---------- V18 "thinks he's faking all the bathroom trips." (class_a): the teacher alone, a flat squint, the BATHROOM pass; the trip tally on the chalkboard behind her ----------
  const CA = 'class_a', oT = {}, pT = X.place(CA, 'head', 'teach', 'teach262', oT, 0.25, -1), zT = X.headZ(pT, 420), hT = jW(pT, 'teach262', oT, c17), BD = pt(CA, 'board');
  const pass = (g, tl, v, t) => { const h = hT(t), r = pT.r; g.save(); g.translate(h[0] - 0.05 * r, h[1]); g.rotate(-0.25); g.scale(1.3, 1.3); g.fillStyle = '#C98A4E'; g.strokeStyle = INK; g.lineWidth = max(3, 0.04 * r); g.beginPath(); g.roundRect(-0.16 * r, -0.95 * r, 0.32 * r, 0.75 * r, 0.06 * r); g.fill(); g.stroke();
    g.fillStyle = '#A86A34'; g.fillRect(-0.06 * r, -0.25 * r, 0.12 * r, 0.3 * r); g.save(); g.translate(0, -0.58 * r); g.rotate(-PI / 2); fitText(g, 'BATHROOM', 0, 0, 0.64 * r, 0.22 * r, { col: '#FFFFFF' }); g.restore(); g.restore(); };
  X.whip(c17, { dx: -150 });
  X.shot(CA, c17, END, { label: '18 gag: the teacher thinks he is faking (tally)', so: { under: (g) => B.tallySign(g, pT.hx - 0.3 * pT.r, pT.hy - 1.15 * pT.r - 0.7 * pT.r, 2.9 * pT.r, 1.4 * pT.r, 17) },
    cam: X.KC(c17, [[c17, pT.hx - 0.7 * pT.r, pT.hy + 0.75 * pT.r, zT * 0.97], [END, pT.hx - 0.7 * pT.r, pT.hy + 0.7 * pT.r, zT * 1.04]]),
    people: [{ ...X.who('teach', pT, [[c17, 'teach262', oT]], { clipBelow: pt(CA, 'deskTop')[1] + 30 }), yaw: 0.5 }], fore: [layer(CA, 'mid'), pass] });
  keyAt(c17, END, 'pass', pT, 'teach262', oT, c17, 'CF', 0.25 * pT.r, 0.5 * pT.r, -0.55 * pT.r);
  // ---------- plates: seats ----------
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['barely', 'water', 'er', "here's", 'soda', 'sweats', 'soccer', 'pees', 'dark', 'yellow', 'kidney', 'clumps', 'stone', 'stabbing', 'pain', 'waves', 'scan', 'stuck', 'bladder', 'fluids', 'medicine', 'out', 'much', 'teacher', 'faking', 'bathroom'], yAt: () => 1480 });
  X.sf(c1 - 0.1, 'whoosh', -12); X.sf(w(3, 'dark'), 'pop', -13); X.sf(w(4, 'stone'), 'pop', -12); X.sf(w(5, 'stabbing'), 'thump', -12); X.sf(c13 - 0.1, 'whoosh', -11);
  X.sf(tGag, 'lowhit', -10);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c9, c10, 'room']] });
}
