// kit/wide/v3l262h.js (K11 12-21): v3l262 with HYBRID people (old cartoon head on a 3D clip body, kit/lib/hybrid.js). STEP 2 = all 18 shots + constant edit motion (drift, tilt, push, layers at different speeds, props pop in on the word).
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
const ANG = ['kitchen2_i', 'er2_a', 'er2_w', 'living_a_day', 'field_a', 'bath_s', 'bed_teen_a', 'class_orb', 'car_p', 'car_d', 'car_s', 'er2_c', 'bath_m', 'class_b', 'class_a'];
const X = await S0('s262-skipped-water-er', ANG);
const { sin, cos, max, min, PI, abs, atan2, hypot } = Math;
HTMLImageElement.prototype.decode = async () => {};
const C = await useClips(X, ['g_eat_34', 'g_run_side', 'g_clutch_stomach_34', 'dr_hold_up_front', 'g_reach_34', 'm_hold_up_front', 'g_sit_phone_34', 'g_arms_up_front', 'g_clutch_chest_34', 'm_drive_side', 'g_sit_34', 'g_hold_up_front', 'f_wave_front', 'm_point_34']), HY = useHybrid(C);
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
  // the camera on a hybrid head: px = the cartoon head's width on screen, at screen (sx, sy); the picture always slides LEFT (DR px) while it pushes in, so every shot moves into the next one the same way
  const DR = 46, hcam = (h, t0, t1, px, sx, sy, k = 1.09, HK = 1.55, dy = 0) => { const f = (t, q, dx, ddy) => { const [x, y, r] = h.headAt(t), z = max(px * q / (1.63 * HK * r), 0.67); return [x + (540 - sx - dx) / z, y - 0.45 * r + (960 - sy - ddy) / z, z]; }; return X.KC(t0, [[t0, ...f(t0 + 0.03, 1, DR, dy)], [t1, ...f(t1 - 0.03, k, -DR, -dy), (u) => 0.7 * u + 0.3 * ss(u)]]); };
  // parallax: the person slides a little over the room, the foreground slides more (world px, same direction as the camera drift)
  const par = (t0, t1, A) => (t) => [A * (0.5 - cl((t - t0) / (t1 - t0))) * 2, 0], fgx = (t0, t1, A) => ({ tf: (t) => ({ dx: A * (0.5 - cl((t - t0) / (t1 - t0))) * 2 }) }), PA = 12, FA = 34;
  const back = (u) => { const x = cl(u) - 1; return 1 + 2.4 * x * x * x + 1.4 * x * x; };   // pop in: overshoots, then settles
  const popAt = (t, at, len = 0.3) => t < at ? 0 : back((t - at) / len);
  // a hybrid person: the clip's head bone at plate (hx, hy) in the frame trim[0]; handAt / toW give world points
  const hyb = (ang, id, clip, pos, pp, t0, o = {}) => { const m = C.meta(clip), tr = o.trim || [0, m.n - 1], f0 = m.frames[tr[0]], fl = o.flip ? -1 : 1, k = o.k ?? 1, S = k * pp / m.pxPerM, og0 = f0.org || m.origin;
    const at = o.hip ? [pos[0], pos[1], pp] : [pos[0] - (f0.head[0] - og0[0]) * S * fl, pos[1] - (f0.head[1] - og0[1]) * S, pp], sp = o.speed ?? 1, lp = o.loop ?? m.loop, len = tr[1] - tr[0] + 1;
    const P = C.person(ang, { id, at, k, flip: !!o.flip, shadow: false, clipBelow: o.clipBelow, acts: [[t0, clip, { root: false, trim: tr, speed: sp, loop: lp, hold: o.hold || 0 }]] });
    const fr = (t) => { const g = max(0, Math.floor(max(0, t - t0 - (o.hold || 0)) * sp * m.fps + 1e-6)); return m.frames[tr[0] + (lp ? g % len : min(g, len - 1))]; };
    P.toW = (t, q) => { const og = fr(t).org || m.origin; return [at[0] + (q[0] - og[0]) * S * fl, at[1] + (q[1] - og[1]) * S]; }; P.handAt = (t, n = 'R') => P.toW(t, fr(t).hands[n]); P.S = S; P.pp = pp * k; return P; };
  // the ER tray table is painted in the back plate: drawn again over a person who stands behind it
  const trayTop = [[760, 1587], [922, 1541], [954, 1546], [954, 1507], [1013, 1507], [1013, 1552], [1110, 1559], [1362, 1587], [1478, 1608], [1478, 1641], [1395, 1686], [1374, 2360], [1340, 2360], [1358, 1710], [1140, 1676], [1118, 1728], [1105, 1728], [1090, 1668], [760, 1626]];
  const tray = (g) => { const im = globalThis.__PLB || null; g.save(); g.beginPath(); trayTop.forEach((q, i) => (i ? g.lineTo(...q) : g.moveTo(...q))); g.closePath(); g.clip(); layer('er2_w', 'back')(g, 0, { x0: 0, x1: 1620, y0: 0, y1: 2880, z: 1 }, 0); g.restore(); };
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
  { const pp = ppm(KI, 'islandHead'), h = hyb(KI, 'me', 'g_reach_34', [p1a.hx, clipK - 0.66 * pp], pp, 0, { flip: true, trim: [11, 47], loop: false, clipBelow: clipK, speed: 0.95 }), sg = 0.3 * pp / 175, gw = 42 * sg, x0 = h.handAt(0)[0] - gw * 0.75, xE = h.handAt(0.7)[0] - gw * 0.75;
    const gx = (t) => (t < 0.7 ? min(x0, h.handAt(t)[0] - gw * 0.75) : lerp(xE, xE - 0.1 * pp, 1 - Math.pow(1 - cl((t - 0.7) / 0.5), 3)));
    X.shot(KI, 0, c1, { label: '1 he slides the water away (frame 0)', cam: hcam(h, 0, c1, 350, 730, 640), people: [],
      fore: [...C.fore([HY.wrap(h, { C: CAST.hero, k: 1.55, move: par(0, c1, PA), face: (t) => ({ ex: 'angry', mouth: 0.06, yaw: 0.45 + 0.45 * sin(t * 11) * ss((t - 0.35) / 0.2) * (1 - ss((t - 1.5) / 0.4)), tilt: 0.05 * sin(t * 5), eyeY: 1 }) })], [layer(KI, 'island', fgx(0, c1, FA))]),
        (g, tl, v, t) => { const d = fgx(0, c1, FA).tf(t).dx, w0 = ss((t - 0.7) / 0.12) * (1 - ss((t - 1.1) / 0.3)); g.save(); g.translate(gx(t) + d, yT); g.rotate(-0.07 * w0 * sin((t - 0.7) * 26)); g.translate(-gx(t) - d, -yT); B.waterGlass(g, gx(t) + d, yT, sg, t * (1 + 2 * w0)); g.restore(); }] });
    X.key(0, c1, 'glass', (t) => [gx(t) - 45 * sg, yT - 175 * sg, gx(t) + 45 * sg, yT]); }
  // ---------- V2 "ended up in the ER." (er2_a): propped up in the ER bed, both hands at his side, waves of pain ----------
  const EA = 'er2_a', o2 = { seated: 1, bed: 1 }, p2 = propped(EA, 'hero', 'clutch262', o2, 1, 1.7), z2 = X.headZ(p2, 400); sit(EA, { p: p2, act: 'clutch262', o: o2 });
  X.whip(c1, { dx: -150 });
  { const pp = ppm(EA, 'head'), h = hyb(EA, 'me', 'g_clutch_stomach_34', [p2.hx, p2.hy - 0.24 * pp], pp, c1, { flip: true, clipBelow: 2330, speed: 1.5, trim: [8, 47] });
    X.shot(EA, c1, c2, { label: '2 he ended up in the ER', cam: hcam(h, c1, c2, 360, 600, 600), people: [],
      fore: [...C.fore([HY.wrap(h, { C: CAST.hero, k: 1.55, move: par(c1, c2, PA), face: (t) => { const q = wav(t - c1); return { ex: q > 0.45 ? 'pain' : 'scared', mouth: 0.15 + 0.25 * q, mouthO: q > 0.6 ? 1 : 0, yaw: 0.55, tilt: 0.08 * q + 0.03 * sin(t * 9) }; } })], [layer(EA, 'blanket'), layer(EA, 'rails', fgx(c1, c2, FA))]),
        (g, tl, v, t) => { const [x, y] = h.headAt(t); B.painPulse(g, x + 0.06 * pp, y + 0.52 * pp, 0.16 * pp, t - c1); }] }); }
  // ---------- V3 "Here's why." (er2_w): the nurse alone holds up an IV fluid bag (no SFX on Here's) ----------
  const EW = 'er2_w', oN = { hy: -6 }, pN = X.place(EW, 'nurse', 'nurse', 'hold262', oN, 0.25, -1), zW = X.headZ(pN, 430), hN = jW(pN, 'hold262', oN, c2), sI = 1.1 * pN.r / 180;
  X.whip(c2, { dx: -150 });
  { const pp = ppm(EW, 'nurse'), h = hyb(EW, 'nurse', 'm_hold_up_front', [pN.hx, pN.hy], pp, c2, { trim: [19, 47], speed: 1.3 });
    X.shot(EW, c2, c3, { label: "3 here's why (nurse, IV bag)", cam: hcam(h, c2, c3, 360, 640, 580, 1.08), people: [],
      fore: C.fore([HY.wrap(h, { C: CAST.nurse, k: 1.5, handOnly: true, move: par(c2, c3, PA), under: (g, t, q) => { g.save(); g.translate(...q.hand); g.rotate(0.1 * sin((t - c2) * 6) * (1 - 0.6 * cl(t - c2))); B.ivBag(g, 0, 0.01 * q.M, q.M * 0.00155, t); g.restore(); }, face: (t) => ({ ex: 'calm', mouth: 0.06, yaw: -0.3 - 0.15 * sin(t * 2), tilt: 0.05 * sin(t * 3), browUp: 0.6 }) })], [layer(EW, 'mid'), tray, (g, tl, v, t) => { const [x, y] = h.handAt(t); g.save(); g.beginPath(); g.rect(x - pp, y + 0.075 * pp, 2 * pp, 2 * pp); g.clip(); g.translate(x + par(c2, c3, PA)(t)[0], y); g.rotate(0.1 * sin((t - c2) * 6) * (1 - 0.6 * cl(t - c2))); B.ivBag(g, 0, 0.01 * pp, 0.00155 * pp, t); g.restore(); }]) });
    X.key(c2, c3, 'ivbag', (t) => { const [x, y] = h.handAt(t); return [x - 0.1 * pp, y, x + 0.1 * pp, y + 0.3 * pp]; }); }
  // ---------- V4 "He drinks soda, not water," (living_a_day couch): he chugs a soda; a full water glass stands untouched on the coffee table ----------
  const LA = 'living_a_day', o4 = { at: w(2, 'drinks') - c3 - 0.15, yaw: 0.5 }, q4 = seated(LA, 'couchHip', 'hero', 'chug262', o4), p4 = q4.p, z4 = X.headZ(p4, 420), sC = 0.55 * p4.r / 110, tt = pt(LA, 'tableTop');
  X.whip(c3, { dx: -150 });
  { const HK = 1.55, hp = X.jointAt(p4, 'chug262', 0, o4, 'H'), tB = w(2, 'drinks') - 0.2, h = C.person(LA, { id: 'me', at: [hp[0], hp[1], ppm(LA, 'couchHip')], shadow: false, acts: [[c3, 'g_eat_34', { root: false, trim: [5, 16], hold: max(0, tB - c3 - 0.45), loop: false }]] });
    const im = new Image(); im.src = `/cliplib/g_eat_34/${C.meta('g_eat_34').frames[9].f}`;
    X.shot(LA, c3, c4, { label: '4 he drinks soda, not water', cam: hcam(h, c3, c4, 370, 500, 600), people: [],
      fore: [...C.fore([HY.wrap(h, { C: CAST.hero, k: HK, move: par(c3, c4, PA * 0.5), handFrom: { im, k: 9, rot: -0.15, dx: 0.015, dy: 0.035 }, under: (g, t, q) => { const s0 = q.M * 0.00145, [hx, hy] = q.hand; const [mx, my] = q.mouth, a = atan2(hy - my, hx - mx), u = q.up; B.sodaCan(g, lerp(hx, mx + cos(a) * 68 * s0, u), lerp(hy - 0.03 * q.M, my + sin(a) * 68 * s0, u), s0, lerp(0.1, a - PI / 2, u)); }, face: (t) => { const k = ss((t - tB) / 0.3); return { ex: k > 0.5 ? 'happy' : 'calm', yaw: 0.7, tilt: -0.1 * k }; } })], [layer(LA, 'table', fgx(c3, c4, FA))]), (g, tl, v, t) => { const u = back((t - w(2, 'water') + 0.12) / 0.35), d = fgx(c3, c4, FA).tf(t).dx; B.waterGlass(g, p4.hx + 1.25 * p4.r + d + (1 - u) * 5 * p4.r, tt[1] + 6, 0.8 * p4.r / 175, t); }] }); }
  // ---------- V5 "and sweats through soccer practice." (field_a, waist-up): hands on hips, panting, sweat flying ----------
  const FD = 'field_a', o5 = {}, p5 = standOn(X, FD, 'field', 'hero', 'pant262', o5, 1), z5 = X.headZ(p5, 470);
  X.whip(c4, { dx: -150 });
  // he runs at the clip's REAL speed (a new pose every 2 video frames): the path leaves the plate, the field goes on as mirrored copies of the same plate
  { const mr = C.meta('g_run_side'), gp = C.floorAt(FD, 420, 1950)[2], a = [420, 1950], b = [420 + mr.mps * gp * (c5 - c4) * 0.92, 1950], h = C.person(FD, { id: 'me', path: [[c4, ...a], [c5, ...b]], flip: 'auto', shadowA: 0.7, acts: [[c4, 'g_run_side', {}]] }), H = (t) => h.headAt(t), z = 0.86;
    X.shot(FD, c4, c5, { label: '5 he sweats through soccer practice (he runs)', cam: X.KC(c4, [[c4, a[0] + 130, 1500, z], [c5, b[0] + 190, 1480, z * 1.1, (u) => u]], false), so: { under: (g) => { for (let n = 1; n < 6; n++) { g.save(); if (n % 2) { g.translate(1620 * (n + 1), 0); g.scale(-1, 1); } else g.translate(1620 * n, 0); layer(FD, 'back')(g, 0, { x0: 0, x1: 1620, y0: 0, y1: 2880, z: 1 }, 0); g.restore(); } } }, people: [],
      fore: [...C.fore([HY.wrap(h, { C: CAST.hero, k: 1.55, face: (t) => ({ ex: 'tired', mouth: 0.4 + 0.15 * sin(t * 9), mouthO: 1, yaw: 1, neck: 0.55, eyeX: 3 }), neckW: 1.35 })]), (g, tl, v, t) => { const [x, y, r] = H(t); B.sweat(g, x, y - 0.3 * r, 2.1 * r, t, 1); }] }); }
  // ---------- V6 "He hardly ever pees," (bath_s): on the closed lid, bored, waiting ----------
  const BS = 'bath_s', o6 = { dangle: 1, swing: 0 }, q6 = seated(BS, 'loHip', 'hero', 'wait262', o6, -1), p6 = q6.p, z6 = X.headZ(p6, 400);
  X.whip(c5, { dx: -150 });
  { const hp = pt(BS, 'loHip'), pp = ppm(BS, 'loHip'), h = hyb(BS, 'me', 'g_sit_phone_34', hp, pp, c5, { hip: true, flip: true, trim: [24, 53], speed: 1.25 });
    X.shot(BS, c5, c6, { label: '6 he hardly ever pees (on the lid)', cam: hcam(h, c5, c6, 350, 580, 640, 1.1), people: [],
      fore: C.fore([HY.wrap(h, { C: CAST.hero, k: 1.55, move: par(c5, c6, 4), face: (t) => ({ ex: 'flat', mouth: 0.05, yaw: 0.6, tilt: 0.06 + 0.04 * sin(t * 3), eyeY: 2 }) })]) }); }
  // ---------- V7 [board] "and when he does, it's dark yellow." (the PEE CHECK chart on the bathroom wall: the marker slides to DARK) ----------
  X.whip(c6, { zoom: 0.16 });
  X.board(B.chartBoard, c6, c7, { label: '7 board: the pee chart, dark yellow', bg: '#2EC4B6', o: { at: w(3, 'dark') - c6 }, cam: X.KC(c6, [[c6, 512, 960, 1.05], [c7, 568, 990, 1.13]], false) });
  // ---------- V8 "Inside his kidney, stuff in his" (bed_teen_a, morning): a big stretch on the bed edge; a soft glow at his lower back (he feels nothing) ----------
  const BA = 'bed_teen_a', o8 = { seated: 1 }, p8 = X.place(BA, 'head', 'hero', 'stretch262', o8, 0.25, 1), z8 = X.headZ(p8, 400); (SE[BA] = SE[BA] || []).push(clinicSeat(X, { p: p8, act: 'stretch262', o: o8 }));
  X.whip(c7, { dx: -150 });
  { const pp = ppm(BA, 'head'), h = hyb(BA, 'me', 'g_arms_up_front', [p8.hx, p8.hy - 0.24 * pp], pp, c7, { speed: 1.2 });
    X.shot(BA, c7, c8, { label: '8 inside his kidney (morning stretch, kidney glow)', cam: hcam(h, c7, c8, 300, 560, 700, 1.13), people: [],
      fore: [...C.fore([HY.wrap(h, { C: CAST.hero, k: 1.55, move: par(c7, c8, PA), face: (t) => ({ ex: 'tired', mouth: 0.55, mouthO: 1, yaw: 0.3, tilt: -0.1 + 0.05 * sin(t * 2.4), blink: t - c7 > 0.35 && t - c7 < 1.2 ? 1 : undefined }) })], [layer(BA, 'mid', fgx(c7, c8, FA))]),
        (g, tl, v, t) => { const [x, y] = h.headAt(t); glow(g, x - 0.1 * pp, y + 0.56 * pp, 0.13 * pp * (0.6 + 0.4 * popAt(t, w(4, 'kidney'))), 'rgba(255,200,60,1)', 0.45 + 0.3 * sin(t * 6)); }] }); }
  // ---------- V9 [board] "pee clumps into a tiny stone." (inside the kidney: crystals clump on 'clumps', the stone on 'stone') ----------
  X.whip(c8, { zoom: 0.16 });
  X.board(B.kidneyBoard, c8, c9, { label: '9 board: crystals clump into a stone', bg: '#7A1A3A', o: { clumpAt: w(4, 'clumps') - c8, stoneAt: w(4, 'stone') - c8 }, cam: X.KC(c8, [[c8, 512, 960, 1.05], [c9, 568, 980, 1.13]], false) });
  // ---------- V10 ORBIT "In class, a stabbing pain hits his back and side." (class_orb): writing, then on 'stabbing' he clutches his side; the camera goes round him ----------
  const CO = 'class_orb', OR = X.orbit(CO, c9, c10, { yaw0: 0.15, u: (x) => 0.9 * ss(x) }), o10 = { seated: 1, at: w(5, 'stabbing') - c9 }, p10 = X.place(CO, desk(CO), 'hero', 'stab262', o10, 0.25, 1), z10 = X.headZ(p10, 450); sit(CO, { p: p10, act: 'stab262', o: o10 });
  X.whip(c9, { dx: -150 });
  { const tS = c9 + o10.at, S = X.jointAt(p10, 'stab262', 0.1, o10, 'S'), pp = ppm(CO, 'head'), m = C.meta('g_clutch_stomach_34'), f0 = m.frames[10], dy = (f0.org[1] - (f0.head[1] + 1.35 * f0.head[2])) / m.pxPerM * pp;
    const h = C.person(CO, { id: 'me', k: 0.86, at: [S[0] - 0.04 * pp, S[1] + 0.86 * dy - 0.1 * pp, pp], shadow: false, acts: [[c9, 'g_clutch_stomach_34', { root: false, speed: 1.3 }]] });
    // the desk's back edge (measured in each orbit frame): he is hidden exactly below it
    const EDGE = [[-0.031, 2035], [-0.012, 2018], [0.007, 2003.5], [0.02, 1995], [0.04, 1979], [0.058, 1964], [0.083, 1944], [0.099, 1933], [0.117, 1920], [0.144, 1899], [0.167, 1884], [0.192, 1866], [0.218, 1849], [0.25, 1825], [0.292, 1798]];
    const edge = (t) => { const u = 14 * 0.9 * ss(cl((t - c9) / (c10 - c9))), i = min(13, Math.floor(u)), q = u - i; return [0, 1].map((j) => lerp(EDGE[i][j], EDGE[i + 1][j], q)); };
    const desk10 = (g, t) => { const [a, b] = edge(t); g.moveTo(-400, -400); g.lineTo(2100, -400); g.lineTo(2100, a * 2100 + b + 2); g.lineTo(-400, -400 * a + b + 2); g.closePath(); };
    X.shot(CO, c9, c10, { label: '10 orbit: a stabbing pain in class', so: OR.so, cam: hcam(h, c9, c10, 385, 560, 640), people: [],
      fore: [...C.fore([HY.wrap(h, { C: CAST.hero, k: 1.55, clip: desk10, face: (t) => { const k = ss((t - tS) / 0.15), q = wav(t - c9); return { ex: k > 0.3 ? (q > 0.4 ? 'pain' : 'scared') : 'focus', mouth: k > 0.3 ? 0.3 + 0.15 * q : 0.04, mouthO: k > 0.3 ? 1 : 0, yaw: 0.6, tilt: 0.05 * k * q }; } })]),
        (g, tl, v, t) => { const [x, y, r] = h.headAt(t); B.painPulse(g, x - 0.45 * r, y + 4.0 * r, 1.3 * r, t - c9, ss((t - tS) / 0.15)); }] }); }
  // ---------- V11 "The pain comes in waves" (car_p): curled in the passenger seat, pain pulses ----------
  const CP = 'car_p', o11 = { seated: 1 }, q11 = sit(CP, carRider(X, CP, 'hero', -1, 'clutch262', o11)), p11 = q11.p, z11 = X.headZ(p11, 420);
  X.whip(c10, { dx: -150 });
  { const pp = ppm(CP, 'pHip'), h = hyb(CP, 'me', 'g_clutch_chest_34', [p11.hx, p11.hy - 0.05 * pp], pp, c10, { flip: true, speed: 1.5 });
    X.shot(CP, c10, c11, { label: '11 the pain comes in waves (car)', cam: hcam(h, c10, c11, 370, 540, 640), people: [],
      fore: [...C.fore([HY.wrap(h, { C: CAST.hero, k: 1.55, move: par(c10, c11, PA * 0.6), face: (t) => { const q = wav(t - c10); return { ex: q > 0.45 ? 'pain' : 'scared', mouth: 0.2 + 0.25 * q, mouthO: q > 0.6 ? 1 : 0, yaw: 0.5, tilt: 0.1 * q }; } })], [layer(CP, 'dash', fgx(c10, c11, FA))]),
        (g, tl, v, t) => { const [x, y] = h.headAt(t); B.painPulse(g, x + 0.05 * pp, y + 0.4 * pp, 0.16 * pp, t - c10); }] }); }
  // ---------- V12 "the whole ride to the ER." (car_d): mom drives fast, the car shakes ----------
  const CD = 'car_d', qD = sit(CD, carDriver(X, CD, 'mom', -1, { steer: 0.6, shake: 1, ex: 'determined' })), pD = qD.p, zD = X.headZ(pD, 410);
  { const CS = 'car_s', pp = ppm(CS, 'dHip'), h = hyb(CS, 'mom', 'm_drive_side', pt(CS, 'dHip'), pp, c11, { hip: true, speed: 1.4 }); X.whip(c11, { dx: -150 });
    X.shot(CS, c11, c12, { label: '12 mom drives him to the ER', cam: hcam(h, c11, c12, 320, 350, 680), people: [],
      fore: [(g, tl, v, t) => { const [x, y] = h.handAt(t); g.save(); g.translate(x + 0.02 * pp, y + 0.07 * pp + 3 * sin(t * 31)); g.lineCap = 'round'; for (const [c, k] of [[INK, 1], ['#4A4F60', 0.6]]) { g.strokeStyle = c; g.lineWidth = 0.075 * pp * k; g.beginPath(); g.moveTo(0, 0.02 * pp); g.lineTo(0.42 * pp, 0.24 * pp); g.stroke(); g.lineWidth = 0.05 * pp * k; g.beginPath(); g.ellipse(0, 0, 0.075 * pp, 0.2 * pp, -0.35 + 0.05 * sin(t * 9), 0, 2 * PI); g.stroke(); } g.restore(); }, ...C.fore([HY.wrap(h, { C: CAST.mom, k: 1.5, move: (t) => [par(c11, c12, 6)(t)[0], 3 * sin(t * 31)], face: (t) => ({ ex: 'angry', mouth: 0.12, yaw: 0.95, tilt: 0.05 + 0.03 * sin(t * 12), eyeX: 3, neck: 0.4 }) })], [layer(CS, 'console', fgx(c11, c12, 16))])] }); }
  X.shake(c11 + 0.3, 10, 0.5);
  // ---------- V13 "A scan shows" (er2_w): the doctor alone holds up the scan film ----------
  const oD = { hy: 12, talk: 1 }, pDc = X.place(EW, 'nurse', 'doc', 'hold262', oD, 0.25, -1), zDc = X.headZ(pDc, 430), hD = jW(pDc, 'hold262', oD, c12), sF = 1.0 * pDc.r / 230;
  X.whip(c12, { dx: -150 });
  { const pp = ppm(EW, 'nurse'), m = C.meta('dr_hold_up_front'), f0 = m.frames[0], S = X.jointAt(pDc, 'hold262', 0.1, oD, 'S'), dy = (f0.org[1] - (f0.head[1] + 1.35 * f0.head[2])) / m.pxPerM * pp, dx = (f0.org[0] - f0.head[0]) / m.pxPerM * pp;
    const h = C.person(EW, { id: 'doc', at: [S[0] + dx, S[1] + dy, pp], shadow: false, acts: [[c12, 'dr_hold_up_front', { root: false, trim: [19, 47], speed: 1.2 }]] });
    X.shot(EW, c12, c13, { label: '13 a scan shows (doctor, film)', cam: hcam(h, c12, c13, 365, 640, 640, 1.07, 1.5), people: [],
      fore: C.fore([HY.wrap(h, { C: CAST.doc, k: 1.5, handOnly: true, move: par(c12, c13, PA), under: (g, t, q) => { const s0 = q.M * 0.0014; g.save(); g.translate(q.hand[0], q.hand[1]); g.rotate(-0.12 + 0.05 * sin(t * 3)); B.scanFilm(g, -132 * s0, 14 * s0, s0, 0, t); g.restore(); }, face: (t) => ({ ex: 'calm', mouth: 0.15 + 0.2 * max(0, sin(t * 11)), yaw: -0.35 - 0.1 * sin(t * 2.2), tilt: 0.05 * sin(t * 3), eyeY: 1 }) })], [layer(EW, 'mid'), tray]) }); }
  // ---------- V14 [board] "the stone stuck in the tube to his bladder." (the scan screen: the stone slides down and sticks on 'stuck') ----------
  X.whip(c13, { zoom: 0.16 });
  X.board(B.scanBoard262, c13, c14, { label: '14 board: the stone stuck in the tube', bg: '#1C2A4A', o: { stuckAt: w(7, 'stuck') - c13 + 0.1 }, cam: X.KC(c13, [[c13, 512, 960, 1.05], [c14, 568, 990, 1.13]], false) });
  // ---------- V15 "With fluids and medicine," (er2_c): in the ER bed (bed.js body), the IV bag drips above him ----------
  const MED = [430, 1600], E15 = 'er2_c', o15 = {}, p15 = X.place(E15, 'head', 'hero', 'rest262', o15, 0.25, 1), z15 = X.headZ(p15, 400), IV = pt(E15, 'iv');
  X.whip(c14, { dx: -150 });
  { const pp = ppm(E15, 'head'), h = hyb(E15, 'me', 'g_sit_34', [p15.hx - 0.02 * pp, p15.hy - 0.2 * pp], pp, c14, { flip: true, clipBelow: p15.hy + 0.52 * pp, speed: 1.6 }), tM = w(8, 'medicine') - 0.05, R = 0.16 * pp;
    const iv = (g, t) => { const u = back((t - c14 + 0.12) / 0.4), bx = p15.hx + 2.05 * R, by = p15.hy - 3.6 * R - (1 - u) * 5 * R; g.save(); g.strokeStyle = INK; g.lineCap = 'round'; for (const [c, lw] of [[INK, 0.13], ['#9AA4B4', 0.08]]) { g.strokeStyle = c; g.lineWidth = lw * R; g.beginPath(); g.moveTo(bx + 0.5 * R, by - 1.5 * R); g.lineTo(bx + 0.5 * R, by + 9 * R); g.moveTo(bx + 0.5 * R, by - 0.1 * R); g.lineTo(bx, by - 0.1 * R); g.stroke(); } g.translate(bx, by); g.rotate(0.12 * sin((t - c14) * 7) * (1 - cl((t - c14) / 1.4))); B.ivBag(g, 0, 0, 1.25 * R / 100, t); g.restore(); };
    const pills = (g, t) => { const k = popAt(t, tM); if (k <= 0) return; g.save(); g.translate(...MED); g.scale(k * pp / 900, k * pp / 900); g.strokeStyle = INK; g.lineWidth = 7; g.fillStyle = '#F28A1E'; g.beginPath(); g.roundRect(-55, -150, 110, 150, 16); g.fill(); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-64, -190, 128, 46, 10); g.fill(); g.stroke(); g.fillRect(-52, -112, 104, 70); g.fillStyle = '#D8323A'; g.fillRect(-9, -104, 18, 54); g.fillRect(-27, -86, 54, 18); g.restore(); };
    X.shot(E15, c14, c15, { label: '15 fluids and medicine (IV)', cam: hcam(h, c14, c15, 340, 440, 700), people: [],
      fore: [(g, tl, v, t) => { iv(g, t); pills(g, t); }, ...C.fore([HY.wrap(h, { C: CAST.hero, k: 1.55, move: par(c14, c15, PA), face: (t) => ({ ex: t - c14 > 0.7 ? 'calm' : 'tired', mouth: 0.08, yaw: 0.35, tilt: -0.08 + 0.05 * sin(t * 2.6), eyeX: 1.5, eyeY: -1 }) })], [layer(E15, 'blanket'), layer(E15, 'rails', fgx(c14, c15, FA))])] }); }
  // ---------- V16 "he finally pees it out." (bath_m mirror): he holds up a little cup with the tiny stone, a big relieved grin ----------
  const BM = 'bath_m', o16 = { at: w(8, 'out') - c15 - 0.35 }, p16 = standOn(X, BM, 'mir', 'hero', 'cup262', o16, 1), z16 = X.headZ(p16, 420), hC = jW(p16, 'cup262', o16, c15), sU = 0.85 * p16.r / 110;
  X.whip(c15, { dx: -150 });
  { const pp = ppm(BM, 'mirHead'), h = hyb(BM, 'me', 'g_hold_up_front', [p16.hx, p16.hy], pp, c15, { trim: [24, 47], speed: 1.2 }), tP = w(8, 'out') - 0.35;
    X.shot(BM, c15, tGag, { label: '16 he finally pees it out (the stone in a cup)', cam: hcam(h, c15, tGag, 370, 590, 660, 1.1), people: [],
      fore: C.fore([HY.wrap(h, { C: CAST.hero, k: 1.55, handOnly: true, move: (t) => [par(c15, tGag, PA)(t)[0], -10 * abs(sin((t - tP) * 8)) * ss((t - tP) / 0.1) * (1 - ss((t - tP - 0.7) / 0.3))], under: (g, t, q) => { const k = 0.35 + 0.65 * popAt(t, c15 + 0.1); B.stoneCup(g, q.hand[0], q.hand[1] - 0.02 * q.M, q.M * 0.00155 * k, t); }, face: (t) => { const k = ss((t - tP) / 0.15); return { ex: k > 0.3 ? 'grin' : 'tired', mouth: k > 0.3 ? 0.35 : 0.1, yaw: -0.25, tilt: 0.06 * sin(t * 6) * k, browUp: k }; } })], [layer(BM, 'vanity', fgx(c15, tGag, FA))]) });
    X.key(c15 + 0.4, tGag, 'cup', (t) => { const [x, y] = h.handAt(t); return [x - 0.1 * pp, y - 0.16 * pp, x + 0.1 * pp, y + 0.08 * pp]; }); }
  // ---------- V17 THE GAG, HARD CUT (music stops) "Now he drinks so much water, his teacher" (class_b): a giant jug on his desk, a straw to his lips, then his hand shoots up ----------
  const CB = 'class_b', o17 = { up: w(9, 'his') - tGag, yaw: 0.4 }, p17 = X.place(CB, [pt(CB, 'head')[0], 2240 - 0.4 * ppm(CB, 'head'), ppm(CB, 'head')], 'hero', 'slurp262', o17, 0.25, -1), z17 = X.headZ(p17, 400); sit(CB, { p: p17, act: 'slurp262', o: o17 });
  const sJ = 2.3 * p17.r / 380, jx = p17.hx - 1.75 * p17.r, jy = 2262, jTop = [jx, jy - 380 * sJ], rest = [jx - 0.15 * p17.r, jy - 380 * sJ - 0.55 * p17.r];
  { const pp = ppm(CB, 'head'), tU = tGag + o17.up, pos = [p17.hx, p17.hy], ha = hyb(CB, 'me', 'g_sit_34', [pos[0] - 0.04 * pp, pos[1] + 0.05 * pp], pp, tGag, { flip: true, speed: 1.6 }), hb = hyb(CB, 'me', 'f_wave_front', [pos[0] - 0.14 * pp, pos[1]], pp, tU, { flip: true, speed: 1.7 }), MO = { p: null };
    const dJ = fgx(tGag, c17, FA).tf, straw = (g, tl, v, t) => { const k = ss((t - tU) / 0.15), d = dJ(t).dx, M = MO.p || rest, E = [lerp(M[0], rest[0] + d, k), lerp(M[1], rest[1], k)], J = [jTop[0] + d, jTop[1]];
      g.save(); g.lineCap = 'round'; for (const [c, lw] of [[INK, 0.13], ['#FF5AA0', 0.08]]) { g.strokeStyle = c; g.lineWidth = lw * p17.r; g.beginPath(); g.moveTo(J[0], J[1] + 0.1 * p17.r); g.quadraticCurveTo(J[0], min(E[1], J[1]) - 0.35 * p17.r, E[0], E[1]); g.stroke(); } g.restore(); };
    const fa = (t) => ({ ex: 'happy', mouth: 0.12, mouthO: 1, yaw: 0.65, tilt: 0.16 + 0.04 * sin(t * 10), eyeY: 1.5 }), fb = (t) => ({ ex: 'scared', mouth: 0.3 + 0.1 * sin(t * 12), mouthO: 1, yaw: 0.25 * sin(t * 5), tilt: 0.07 * sin(t * 13), browUp: 1 });
    X.shot(CB, tGag, c17, { label: '17 gag: a giant jug, then his hand shoots up', cam: hcam(ha, tGag, c17, 310, 660, 690, 1.08), people: [],
      fore: [...C.fore([HY.wrap(ha, { C: CAST.hero, k: 1.55, on: [tGag, tU], move: par(tGag, c17, PA), under: (g, t, q) => { MO.p = ha.toW(t, q.mouth); }, handBehind: true, face: fa }), HY.wrap(hb, { C: CAST.hero, k: 1.55, on: [tU, 99], move: (t) => [par(tGag, c17, PA)(t)[0] + 5 * sin(t * 26), 60 * Math.exp(-(t - tU) * 9) * cos((t - tU) * 22)], face: fb })], [layer(CB, 'mid', fgx(tGag, c17, FA))]),
        (g, tl, v, t) => { const k = 0.6 + 0.4 * back((t - tGag + 0.1) / 0.35), jj = t > tU ? 0.04 * Math.exp(-(t - tU) * 5) * sin((t - tU) * 30) : 0; g.save(); g.translate(jx + dJ(t).dx, jy); g.rotate(jj); g.scale(k, k); B.jug(g, 0, 0, sJ, t); g.restore(); }, straw] }); }
  X.key(tGag, c17, 'jug', () => [jx - 95 * sJ, jy - 385 * sJ, jx + 155 * sJ, jy]);
  // ---------- V18 "thinks he's faking all the bathroom trips." (class_a): the teacher alone, a flat squint, the BATHROOM pass; the trip tally on the chalkboard behind her ----------
  const CA = 'class_a', oT = {}, pT = X.place(CA, 'head', 'teach', 'teach262', oT, 0.25, -1), zT = X.headZ(pT, 420), hT = jW(pT, 'teach262', oT, c17), BD = pt(CA, 'board');
  const pass = (g, tl, v, t) => { const h = hT(t), r = pT.r; g.save(); g.translate(h[0] - 0.05 * r, h[1]); g.rotate(-0.25); g.scale(1.3, 1.3); g.fillStyle = '#C98A4E'; g.strokeStyle = INK; g.lineWidth = max(3, 0.04 * r); g.beginPath(); g.roundRect(-0.16 * r, -0.95 * r, 0.32 * r, 0.75 * r, 0.06 * r); g.fill(); g.stroke();
    g.fillStyle = '#A86A34'; g.fillRect(-0.06 * r, -0.25 * r, 0.12 * r, 0.3 * r); g.save(); g.translate(0, -0.58 * r); g.rotate(-PI / 2); fitText(g, 'BATHROOM', 0, 0, 0.64 * r, 0.22 * r, { col: '#FFFFFF' }); g.restore(); g.restore(); };
  X.whip(c17, { dx: -150 });
  { const pp = ppm(CA, 'head'), h = hyb(CA, 'teach', 'm_point_34', [pT.hx - 0.3 * pp, pT.hy], pp, c17, { trim: [7, 33], loop: false, speed: 1.0 }), tS = c17 + 0.05, tB = w(9, 'bathroom') - 0.05, nb = pt(CA, 'notebook');
    const sign = (g, t) => { const k = back((t - tS + 0.1) / 0.35), q = popAt(t, w(9, 'faking') - 0.03, 0.25) > 0 ? 1 + 0.07 * Math.exp(-(t - w(9, 'faking')) * 5) * cos((t - w(9, 'faking')) * 24) : 1; g.save(); g.translate(pT.hx + 0.19 * pp, pT.hy - 0.07 * pp - (1 - k) * 0.8 * pp); g.rotate(0.05 * sin((t - tS) * 9) * Math.exp(-(t - tS) * 2.5)); g.scale(q, q); B.tallySign(g, 0, 0, 0.6 * pp, 0.32 * pp, 17); g.restore(); };
    const pass2 = (g, t) => { const [x, y] = h.handAt(t), k = popAt(t, tB, 0.35), R = 0.2 * pp, a = (0.12 + 0.5 * Math.exp(-(t - tB) * 2)) * sin((t - tB) * 7); if (k <= 0) return; g.save(); g.translate(x + 0.055 * pp + par(c17, END, PA)(t)[0], y + 0.005 * pp); g.rotate(a); g.scale(k, k); g.strokeStyle = INK; g.lineWidth = 0.045 * R; g.beginPath(); g.moveTo(0, 0); g.lineTo(-0.35 * R, 0.62 * R); g.moveTo(0, 0); g.lineTo(0.35 * R, 0.62 * R); g.stroke(); g.fillStyle = '#C98A4E'; g.lineWidth = 0.06 * R; g.beginPath(); g.roundRect(-0.95 * R, 0.56 * R, 1.9 * R, 0.62 * R, 0.1 * R); g.fill(); g.stroke(); fitText(g, 'BATHROOM', 0, 0.87 * R, 1.7 * R, 0.4 * R, { col: '#FFFFFF' }); g.restore(); };
    X.shot(CA, c17, END, { label: '18 gag: the teacher thinks he is faking (tally)', so: { under: (g, tl, v, t) => sign(g, t ?? c17 + tl) }, cam: hcam(h, c17, END, 296, 285, 690, 1.1, 1.5), people: [],
      fore: [...C.fore([HY.wrap(h, { C: CAST.teach, k: 1.5, move: par(c17, END, PA), face: (t) => ({ ex: 'flat', mouth: 0.05, yaw: 0.45, tilt: 0.05 * sin(t * 2.2) - 0.03, eyeX: 0, browUp: (t - c17) > 0.8 ? 0.8 : 0 }) })], [layer(CA, 'mid', fgx(c17, END, FA))]), (g, tl, v, t) => pass2(g, t)] }); }
  // ---------- plates: seats ----------
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['barely', 'water', 'er', "here's", 'soda', 'sweats', 'soccer', 'pees', 'dark', 'yellow', 'kidney', 'clumps', 'stone', 'stabbing', 'pain', 'waves', 'scan', 'stuck', 'bladder', 'fluids', 'medicine', 'out', 'much', 'teacher', 'faking', 'bathroom'], yAt: () => 1480 });
  X.sf(c1 - 0.1, 'whoosh', -12); X.sf(w(3, 'dark'), 'pop', -13); X.sf(w(4, 'stone'), 'pop', -12); X.sf(w(5, 'stabbing'), 'thump', -12); X.sf(c13 - 0.1, 'whoosh', -11);
  X.sf(tGag, 'lowhit', -10);
  const F = X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c9, c10, 'room']] }), fx0 = F.fx; F.fx = (t) => { const o = fx0(t); return { ...o, roll: (o.roll || 0) + 0.017 * sin(2 * PI * t / 4.6 + 0.6) }; };
  return F;
}
