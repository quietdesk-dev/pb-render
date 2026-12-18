// kit/wide/v3l265.js (W4g 12-18): s265 "What If You Ate Only Instant Noodles". From spec-skeleton.js (U1) + the proven patterns of v3l262 (kitchen2_i island, field_a pant,
// class_b, bed edge), v3l263 (FACE helper, street_c walk, car_p rider, living_a_day couch two-shot), v3l238 (clinic_c two-shot), v3l254 (clinic_a exam table),
// v3l258 (living_orb orbit), v3l243 (toothbrush at the mouth corner), v3l225 (yard_c behind the garden bed).
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s265-SHOTLIST.md. Real look: hero = guyC look (s4 skin, black fade, NO beard: a teen), orange tee; mom = girlD look
// (bun + glasses = an adult) in the hero's s4 skin + black hair (family); doctor = docB; classmate = girlE. Gym shorts on the field + the bed edge (heroS, same person).
// Pose chain (creator 12-18): stand island -> seated exam table -> board -> seated couch two-shot -> standing field -> seated car -> board -> seated bed edge (legs)
// -> standing mirror -> seated couch orbit -> board -> clinic two-shot -> board -> standing garden -> walking -> class (standing, classmate cheering). No board in 0-3 s.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carRider, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, headOf } from './people.js';
import * as B from '../lib/boards265.js';
import { fist } from '../lib/boards263.js';
import { sweat } from '../lib/boards262.js';
import { brushDraw } from '../lib/boards243.js';
const ANG = ['kitchen2_i', 'clinic_a', 'living_a_day', 'field_a', 'car_p', 'bed_teen_a', 'bath_m', 'living_orb', 'clinic_c', 'yard_c', 'street_c', 'class_b'];
const X = await S0('s265-ate-only-noodles', ANG);
const { sin, cos, max, min, PI, abs, atan2, hypot } = Math;
CAST.hero = { ...REAL_CAST.guyC, beard: null, kind: 'tee', top: '#FF8A2A', pants: '#2A2E5A' };   // never change skin for a gag (blush only)
CAST.heroS = { ...CAST.hero, shorts: true, pants: '#2A2E5A' };
CAST.mom = { ...REAL_CAST.girlD, skin: CAST.hero.skin, hairCol: CAST.hero.hairCol, brow: CAST.hero.brow || '#1A1210', glasses: '#5A2A4A', kind: 'sweater', top: '#3FA7A0', pants: '#4A3A6A' };
CAST.doc = { ...REAL_CAST.docB };
CAST.mate = { ...REAL_CAST.girlE, kind: 'hoodie', top: '#7A5AC8', pants: '#2A2E3A' };
CAST.mate2 = { ...REAL_CAST.guyA, kind: 'hoodie', top: '#2FB86A', pants: '#2A2E3A' };
const SKH = CAST.hero.skin;
// the DRAWN mouth of a real-look head (as v3l260/262), rig units
const mouthR = (P, yaw) => { const H = headOf(P), a = P.lean + P.head, mx = 0.86 * 0.9 * 11 * yaw, my = 0.86 * 18 + 2.5; return [H[0] + cos(a) * mx - sin(a) * my, H[1] + sin(a) * mx + cos(a) * my]; };
const pulse = (t, hs, d = 0.4) => { let k = 0; for (const h of hs || []) if (t > h && t < h + d) k = max(k, sin(PI * (t - h) / d)); return k; };
// ---- acts (arms from the shoulder; nothing over the eyes) ----
// slurp265 {seated, yaw, ex}: the front fist holds the noodle cup at chest height under the chin; slurps jerk the head down a little (strands drawn by the spec)
ACTIONS.slurp265 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: o.seated }), S = shoulderOf(P), sl = pulse(t, o.sl || [0.1, 0.65, 1.2, 1.75, 2.3], 0.35);
  P.head += 0.1 + 0.08 * sl + 0.03 * sin(t * 6); P.lean += 0.04 + 0.03 * sl; reach(P, 'F', [S[0] + 30 + 2 * sin(t * 5), S[1] + 26 - 3 * sl], 0.2); P.hF = 'fist';
  reach(P, 'B', [S[0] + 24, S[1] + 54], 0.3); P.hB = 'palm'; P.ex = o.ex || 'happy'; P.mouth = 0.12 + 0.12 * sl; P.mouthO = 1; return P; };
// gums265: on the exam table, mouth open wide (he shows his gums), the front fist holds a tissue at his chest, a wince
ACTIONS.gums265 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1, swing: 0.02 }), S = shoulderOf(P);
  P.head += -0.08 + 0.05 * sin(t * 3); P.lean += 0.02 * sin(t * 2.2); reach(P, 'F', [S[0] + 34, S[1] + 30 + 3 * sin(t * 4)], 0.1); P.hF = 'fist';
  reach(P, 'B', [S[0] + 24, S[1] + 58], 0.3); P.hB = 'palm'; P.ex = 'scared'; P.mouth = 0.8 + 0.08 * sin(t * 5); P.mouthO = 1; return P; };
// offer265 (mom): on the couch, the front fist holds an apple out toward him, a little shake
ACTIONS.offer265 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), k = ss((t - 0.1) / 0.35);
  P.head += 0.04 * sin(t * 2.5); P.lean += 0.06 * k; reach(P, 'F', [S[0] + lerp(26, 46, k) + 3 * sin(t * 9) * k, S[1] + lerp(56, 26, k)], lerp(0.3, -0.6, k)); P.hF = 'fist';
  reach(P, 'B', [S[0] + 22, S[1] + 58], 0.3); P.hB = 'palm'; P.ex = 'worried'; P.mouth = 0.1 + 0.18 * max(0, sin(t * 10)); return P; };
// pant265: standing on the field, hands on his hips, chest heaving, mouth open
ACTIONS.pant265 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), b = sin(t * 9);
  P.lean += 0.1 + 0.05 * b; P.head += 0.05 - 0.06 * b; reach(P, 'F', [S[0] + 16 + 2 * b, S[1] + 60], 0.5); P.hF = 'open'; reach(P, 'B', [S[0] + 8 + 2 * b, S[1] + 62], 0.6); P.hB = 'open';
  P.ex = 'tired'; P.mouth = 0.35 + 0.15 * b; P.mouthO = 1; return P; };
// look265: seated (car), the front forearm comes up in front of his chest, he looks down at the bruises on it, worried
ACTIONS.look265 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), k = ss((t - 0.05) / 0.35);
  P.head += 0.14 * k + 0.03 * sin(t * 3); P.lean += 0.04 * k; reach(P, 'F', [S[0] + lerp(26, 38, k) + 4 * sin(t * 4) * k, S[1] + lerp(58, 10, k) + 5 * sin(t * 5)], lerp(0.3, -0.2, k) + 0.4 * sin(t * 4) * k); P.lean += 0.04 * sin(t * 3); P.hF = 'open';
  reach(P, 'B', [S[0] + 22, S[1] + 60], 0.3); P.hB = 'palm'; P.ex = 'worried'; P.mouth = 0.12; return P; };
// shin265: on the bed edge in gym shorts, hands on his knees, he leans a little and stares down at his shins
ACTIONS.shin265 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P);
  P.head += 0.2 + 0.08 * sin(t * 5); P.lean += 0.12 + 0.04 * sin(t * 3); reach(P, 'F', [S[0] + 40 + 6 * sin(t * 9), S[1] + 60 + 8 * sin(t * 9)], 0.3); P.hF = 'palm'; reach(P, 'B', [S[0] + 32, S[1] + 58], 0.3); P.hB = 'palm';
  P.ex = 'worried'; P.mouth = 0.2; P.mouthO = 1; return P; };
// brush265 {at}: at the mirror, the front fist scrubs the brush at his mouth corner; at `at` the hand comes down to his chest and he stares at the pink brush
ACTIONS.brush265 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), Hd = headOf(P), S = shoulderOf(P), sc = sin(t * 19), k = ss((t - (o.at ?? 99)) / 0.25), R = 31;
  reach(P, 'F', [lerp(Hd[0] + 1.25 * R + 8 * sc, S[0] + 40, k), lerp(Hd[1] + 0.95 * R + 2 * sc, S[1] + 20, k)], 0); P.hF = 'grip';
  reach(P, 'B', [S[0] + 12, S[1] + 54], 0.2); P.hB = 'open'; P.lean += 0.03 * sin(t * 9) * (1 - k); P.head += 0.04 * sc * (1 - k) + 0.08 * k;
  P.ex = k > 0.5 ? 'shocked' : 'determined'; P.mouth = k > 0.5 ? 0.35 : 0.3; P.mouthO = 1; return P; };
// label265: seated on the couch, the front fist holds the noodle cup out at chest height (the label toward us), he squints at it
ACTIONS.label265 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), k = ss((t - 0.05) / 0.3);
  P.head += 0.06 + 0.04 * sin(t * 2.6); reach(P, 'F', [S[0] + lerp(30, 44, k), S[1] + lerp(50, 22, k) + 2 * sin(t * 5)], lerp(0.3, -0.3, k)); P.hF = 'fist';
  reach(P, 'B', [S[0] + 22, S[1] + 58], 0.3); P.hB = 'palm'; P.ex = 'curious'; P.mouth = 0.08; return P; };
// gape265: on the exam table, mouth wide open, shocked (hands on his knees)
ACTIONS.gape265 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1, swing: 0.02 }), S = shoulderOf(P);
  P.head += -0.04 + 0.1 * sin(t * 7); P.lean += 0.05 * sin(t * 3.5); reach(P, 'F', [S[0] + 30 + 6 * sin(t * 5), S[1] + 58], 0.3); P.hF = 'palm'; reach(P, 'B', [S[0] + 22, S[1] + 60], 0.3); P.hB = 'palm';
  P.ex = 'shocked'; P.mouth = 0.45; P.mouthO = 1; return P; };
// tab265 (doctor): seated on the stool, the front fist holds the tablet up at chest height toward the patient; talking
ACTIONS.tab265 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1 }), S = shoulderOf(P), k = ss((t - 0.05) / 0.3);
  P.head += 0.08 * sin(t * 3.4); P.lean += 0.04 * sin(t * 2.6); reach(P, 'F', [S[0] + lerp(30, 40, k) + 5 * sin(t * 4.5), S[1] + lerp(56, 30, k) + 5 * sin(t * 3)], lerp(0.3, -0.4, k)); P.hF = 'fist';
  reach(P, 'B', [S[0] + 22, S[1] + 58], 0.3); P.hB = 'palm'; P.ex = 'calm'; P.mouth = 0.12 + 0.2 * max(0, sin(t * 11)); return P; };
// eat265 {bites}: standing in the garden, the front fist brings an orange slice to his mouth corner on each bite, a big grin between
ACTIONS.eat265 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), bt = pulse(t, o.bites, 0.55), y = o.yaw ?? 0.6;
  P.head += 0.07 * sin(t * 4.2) - 0.06 * bt; P.lean += 0.05 * sin(t * 3.1); const M = mouthR(P, y); P._m = M;
  reach(P, 'F', [lerp(S[0] + 36, M[0] + 12, bt), lerp(S[1] + 24, M[1] + 8, bt)], lerp(-0.4, -1.0, bt)); P.hF = 'fist'; reach(P, 'B', [S[0] + 14, S[1] + 60], 0.3); P.hB = 'open';
  P.ex = bt > 0.3 ? 'happy' : 'grin'; P.mouth = bt > 0.3 ? 0.25 : 0.3; return P; };
// walk265: walking to school, the front fist holds his backpack strap at the chest, the back arm swings; a grin
ACTIONS.walk265 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), W = ACTIONS.walk(t, { rate: o.rate || 0.5 }); P.lF = W.lF; P.lB = W.lB; P.rx = W.rx; P.ry = W.ry; P.dx = W.dx;
  const S = shoulderOf(P); reach(P, 'F', [S[0] + 14, S[1] + 22], 0.6); P.hF = 'fist'; reach(P, 'B', [S[0] + 10 + 14 * sin(t * 5.2), S[1] + 60], 0.2); P.hB = 'open';
  P.head += 0.02 + 0.03 * sin(t * 5.2); P.ex = 'grin'; P.mouth = 0.3; return P; };
// cheer265 (classmate): seated at her desk, the front fist shoots the paper skull flag up high, mouth wide, yelling
ACTIONS.cheer265 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), k = ss((t - (o.at ?? 0.1)) / 0.25);
  P.head += -0.06 * k + 0.04 * sin(t * 8) * k; P.lean += -0.04 * k; reach(P, 'F', [S[0] + lerp(30, 26, k) + 4 * sin(t * 10) * k, S[1] + lerp(50, -62, k)], lerp(0.3, -1.5, k)); P.hF = 'fist';
  reach(P, 'B', [S[0] + 26, S[1] + 52], 0.3); P.hB = 'palm'; P.ex = k > 0.3 ? 'happy' : 'calm'; P.mouth = k > 0.3 ? 0.8 + 0.1 * sin(t * 12) : 0.1; P.mouthO = 1; return P; };
// shy265: standing in class (just walked in), the front fist on his backpack strap, a sheepish grin, the back hand gives a small wave
ACTIONS.shy265 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: o.seated }), S = shoulderOf(P), k = ss((t - 0.4) / 0.3);
  P.head += 0.05 + 0.08 * sin(t * 4.5); P.lean += 0.05 * sin(t * 3); reach(P, 'F', [S[0] + 14, S[1] + 22], 0.6); P.hF = 'fist';
  reach(P, 'B', [S[0] + lerp(10, 22, k) + 6 * sin(t * 9) * k, S[1] + lerp(60, 4, k)], lerp(0.3, -1.4, k)); P.hB = 'open'; P.ex = 'grin'; P.mouth = 0.22; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1, hm = 0.25) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, hm, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const desk = (ang, key = 'head', y) => { const m = ppm(ang, key); return [pt(ang, key)[0], (y ?? pt(ang, 'deskTop')[1]) - 0.4 * m, m]; };
  const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
  const JX = (p, act, o, t0, nm = 'Hd') => (t) => { const J = X.jointAt(p, act, t - t0, o, nm), d = (ACTIONS[act](t - t0, o).dx || 0) * p.f * p.sc; return [J[0] + d, J[1]]; };
  const jW = (p, act, o, t0, n = 'CF') => (t) => X.jointAt(p, act, t - t0, o, n);
  const mouthP = (p, act, o, t0, yaw) => (t) => { const P = ACTIONS[act](t - t0, o), M = mouthR(P, yaw); return [p.x + M[0] * p.sc * p.f, p.y + M[1] * p.sc]; };
  const keyAt = (t0, t1, name, p, act, o, T0, J, hw, hh, dy = 0) => X.key(t0, t1, name, (t) => { const c = X.jointAt(p, act, (t ?? t0) - T0, o, J); return [c[0] - hw, c[1] + dy - hh, c[0] + hw, c[1] + dy + hh]; });
  // a noodle cup gripped in the front fist (+ the strands to the mouth when slurp), the fist drawn over it
  const cupIn = (p, act, o, t0, yaw, opt = {}) => (g, tl, v, t) => { const h = X.jointAt(p, act, t - t0, o, 'CF'), s = (opt.k || 0.85) * p.r / 100, base = [h[0], h[1] + (opt.label ? 22 : 50) * s];
    if (opt.strands) { const M = mouthP(p, act, o, t0, yaw)(t); B.strands(g, [base[0], base[1] - 100 * s], M, s, t); }
    B.noodleCup(g, base[0], base[1], s, { full: 1, label: opt.label }); if (opt.tag) B.cupTag(g, opt.tag, base[0] + p.f * 0.55 * p.r, base[1] - 100 * s - 0.42 * p.r, 1.7 * p.r, 0.42 * p.r, base[0], base[1] - 100 * s, ss((t - t0 - 0.3) / 0.25)); if (!opt.strands && !opt.label) B.steam(g, base[0], base[1] - 105 * s, s, t); fist(g, h[0], h[1], p.r, (CAST[p.who] || CAST.hero).skin); };
  // the face (the real.js head transform, as v3l263): head units, x = the face centre line
  const yawOf = (yawF, u, P) => max(-1, min(1, (typeof yawF === 'function' ? yawF(u) : yawF) * (1 - 0.8 * (P.lookCam || 0))));
  const FACE = (p, act, o, t0, yawF, fn) => (g, tl, v, t) => { const u = t - t0, P = ACTIONS[act](u, o), H = X.jointAt(p, act, u, o, 'Hd'), yw = yawOf(yawF, u, P), hk = (CAST[p.who] || {}).hk || 0.86;
    g.save(); g.translate(H[0], H[1]); g.scale(p.f * p.sc, p.sc); g.translate(-2.5 * sin(P.lean), 2.5 * cos(P.lean)); g.rotate(P.lean + P.head); g.scale(hk, hk); if (yw < 0) g.scale(-1, 1);
    fn(g, 10.5 * abs(yw), t, P); g.restore(); };
  const gums = (p, act, o, t0, yaw, col = '#B8182E') => FACE(p, act, o, t0, yaw, (g, x, t, P) => { if ((P.mouth || 0) < 0.3) return; g.fillStyle = col; g.beginPath(); g.ellipse(0.94 * x, 18.0, 3.2, 1.1, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(200,20,40,0.85)'; g.beginPath(); g.ellipse(0.94 * x + 2.4, 21.3, 0.7, 1.1, 0, 0, 7); g.fill(); });
  const blush = (p, act, o, t0, yaw) => FACE(p, act, o, t0, yaw, (g, x) => { g.fillStyle = 'rgba(235,70,80,0.35)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(x + s * 9, 7, 4.2, 2.4, 0, 0, 7); g.fill(); } });
  const foam = (p, act, o, t0, yaw, k) => FACE(p, act, o, t0, yaw, (g, x, t) => { const a = typeof k === 'function' ? k(t) : k; if (a <= 0) return; for (const [dx, dy, r] of [[-5.5, 17, 1.8], [5.2, 17.4, 1.5], [-3, 19.5, 1.2], [6.5, 19, 1.1]]) { g.fillStyle = `rgba(255,150,175,${0.9 * a})`; g.beginPath(); g.arc(0.94 * x + dx, dy, r, 0, 7); g.fill(); } });
  // ---- word times (exact cloud words) ----
  const c1 = w(1, 'gums') - 0.05, c2 = w(2, 'for') - 0.05, c3 = w(2, 'every') - 0.05, c4 = w(3, 'at') - 0.05, c5 = w(3, 'bruises') - 0.05, c6 = w(4, 'then') - 0.05;
  const c7 = w(4, 'on') - 0.05, c8 = w(5, 'when') - 0.05, c9 = w(6, 'without') - 0.05, c10 = w(6, 'his') - 0.05, c11 = w(7, 'the') - 0.05, c12 = w(7, 'the', 1) - 0.05;
  const c13 = w(8, 'c') - 0.05, tGag = w(9, 'now') - 0.05, c15 = w(9, 'everyone') - 0.05;
  // ---------- V1 FRAME 0 "This guy ate only noodles, and his" (kitchen2_i, standing behind the island): slurping a cup of noodles, strands to his mouth ----------
  const KI = 'kitchen2_i', T1 = -0.4, clipK = pt(KI, 'islandBack')[1] - 4, F1 = -1;
  const isl = (act, o) => { const q0 = X.place(KI, 'islandHead', 'hero', act, o, 0.25, F1); return X.place(KI, [q0.hx, clipK - 3.1 * q0.r, ppm(KI, 'islandHead')], 'hero', act, o, 0.25, F1); };
  const o1 = { sl: [0.15, 0.7, 1.25, 1.8, 2.35] }, p1 = isl('slurp265', o1), z1 = X.headZ(p1, 440), Y1 = 0.45;
  X.shot(KI, 0, c1, { label: '1 he slurps a cup of instant noodles (frame 0)', cam: X.KC(0, [[0, p1.hx - 0.3 * p1.r, p1.hy + 1.35 * p1.r, z1 * 0.97], [c1, p1.hx - 0.35 * p1.r, p1.hy + 1.3 * p1.r, z1 * 1.06]]),
    people: [{ ...X.who('me', p1, [[T1, 'slurp265', o1]], { clipBelow: clipK }), yaw: Y1 }], fore: [layer(KI, 'island'), cupIn(p1, 'slurp265', o1, T1, Y1, { strands: 1 })] });
  keyAt(0, c1, 'cup', p1, 'slurp265', o1, T1, 'CF', 0.45 * p1.r, 0.45 * p1.r, 0.4 * p1.r);
  // ---------- V2 "gums bled. Here's why." (clinic_a, flash-forward): on the exam table, mouth wide open, red gums; a tissue with a red spot in his fist ----------
  const CA = 'clinic_a', o2 = {}, q2 = seated(CA, 'patHip', 'hero', 'gums265', o2, 1), p2 = q2.p, z2 = X.headZ(p2, 450), Y2 = 0.35, T2 = c1 - 0.3;
  X.whip(c1, { dx: 150 });
  X.shot(CA, c1, c2, { label: '2 his gums bled (flash-forward, clinic)', cam: X.KC(c1, [[c1, p2.hx + 0.2 * p2.r, p2.hy + 1.2 * p2.r, z2 * 0.97], [c2, p2.hx + 0.2 * p2.r, p2.hy + 1.15 * p2.r, z2 * 1.05]]),
    people: [{ ...X.who('me', p2, [[T2, 'gums265', q2.o]]), yaw: Y2 }], fore: [(g, tl, v, t) => { const h = X.jointAt(p2, 'gums265', t - T2, q2.o, 'CF'); B.tissueRed(g, h[0] + 0.05 * p2.r, h[1] - 0.12 * p2.r, 0.5 * p2.r / 45, 0.2); fist(g, h[0], h[1], p2.r, SKH); }] });
  X.tops(c1, c2, [gums(p2, 'gums265', q2.o, T2, Y2)]);
  keyAt(c1, c2, 'tissue', p2, 'gums265', q2.o, T2, 'CF', 0.5 * p2.r, 0.4 * p2.r, -0.1 * p2.r);
  // ---------- V3 [board] "For months, he eats instant noodles" (the counter: empty cups stack into a tower, the calendar flips) ----------
  X.whip(c2, { zoom: 0.16 });
  X.board(B.towerBoard, c2, c3, { label: '3 board: months of noodles, the empty cups stack up', bg: '#2E8A7A', o: { pops: [w(2, 'months') - c2, w(2, 'eats') - c2, w(2, 'instant') - c2, w(2, 'noodles') - c2] }, cam: X.KC(c2, [[c2, 540, 960, 1.0], [c3, 540, 980, 1.06]], false) });
  // ---------- V4 "every meal, and no fruit or veggies." (living_a_day couch two-shot): mom holds out an apple, he turns away and slurps; broccoli on the table ----------
  const LA = 'living_a_day', o4 = { seated: 1, ex: 'flat', sl: [0.2, 0.8, 1.4, 2.0] }, q4 = seated(LA, 'couchHip', 'hero', 'slurp265', o4, 1), p4 = q4.p, fM = pt(LA, 'couchHip2')[0] > p4.hx ? -1 : 1;
  const oM = {}, qM = seated(LA, 'couchHip2', 'mom', 'offer265', oM, fM), pM = qM.p, Y4 = -0.55, tt = pt(LA, 'tableTop');
  const L4 = min(p4.hx, pM.hx) - 1.75 * p4.r, R4 = max(p4.hx, pM.hx) + 1.75 * p4.r, z4 = min(X.headZ(p4, 380), 980 / (R4 - L4)), cx4 = (L4 + R4) / 2, cy4 = (p4.hy + pM.hy) / 2 + 1.15 * p4.r;
  X.whip(c3, { dx: -150 });
  X.shot(LA, c3, c4, { label: '4 every meal; mom offers an apple, he turns away', cam: X.KC(c3, [[c3, cx4, cy4, z4 * 0.98], [c4, cx4, cy4 - 6, z4 * 1.04]]),
    people: [{ ...X.who('me', p4, [[c3, 'slurp265', q4.o]]), yaw: Y4 }, { ...X.who('mom', pM, [[c3, 'offer265', qM.o]]), yaw: 0.5 }],
    fore: [layer(LA, 'table'), (g) => B.broccoli(g, (p4.hx + pM.hx) / 2 + 0.2 * p4.r, tt[1] + 4, 0.7 * p4.r / 100), cupIn(p4, 'slurp265', q4.o, c3, Y4, { strands: 1 }),
      (g, tl, v, t) => { const h = X.jointAt(pM, 'offer265', t - c3, qM.o, 'CF'); B.apple(g, h[0] + pM.f * 0.05 * pM.r, h[1] - 0.22 * pM.r, 0.42 * pM.r / 50); fist(g, h[0], h[1], pM.r, SKH); }] });
  keyAt(c3 + 0.4, c4, 'apple', pM, 'offer265', qM.o, c3, 'CF', 0.35 * pM.r, 0.35 * pM.r, -0.22 * pM.r);
  // ---------- V5 "At practice, he's wiped out, and he" (field_a, waist-up, gym shorts): hands on his hips, panting, sweat ----------
  const FD = 'field_a', o5 = {}, p5 = standOn(X, FD, 'field', 'heroS', 'pant265', o5, 1), z5 = X.headZ(p5, 460);
  X.whip(c4, { dx: 150 });
  X.shot(FD, c4, c5, { label: '5 at practice he is wiped out', cam: X.KC(c4, [[c4, p5.hx + 0.2 * p5.r, p5.hy - (1020 - 960) / z5, z5 * 0.97], [c5, p5.hx + 0.2 * p5.r, p5.hy - (1020 - 960) / z5, z5 * 1.05]]),
    people: [{ ...X.who('me', p5, [[c4, 'pant265', o5]]), yaw: 0.3 }], fore: [(g, tl, v, t) => { const h = X.jointAt(p5, 'pant265', t - c4, o5, 'Hd'); sweat(g, h[0], h[1], 1.5 * (p5.rh || p5.r), t, 1); }] });
  // ---------- V6 "bruises all over." (car_p, the ride home): his forearm comes up, purple bruises on it, worried ----------
  const CP = 'car_p', o6 = { seated: 1 }, q6 = sit(CP, carRider(X, CP, 'hero', -1, 'look265', o6)), p6 = q6.p, z6 = X.headZ(p6, 390), T6 = c5 - 0.2;
  X.whip(c5, { dx: -150 });
  X.shot(CP, c5, c6, { label: '6 he bruises all over (forearm, car)', cam: X.KC(c5, [[c5, p6.hx + 0.2 * p6.r, p6.hy + 0.75 * p6.r, z6 * 0.97], [c6, p6.hx + 0.2 * p6.r, p6.hy + 0.7 * p6.r, z6 * 1.05]]),
    people: [{ ...X.who('me', p6, [[T6, 'look265', q6.o]]), yaw: 0.3 }], fore: [layer(CP, 'dash'), (g, tl, v, t) => { const h = X.jointAt(p6, 'look265', t - T6, q6.o, 'CF'), e = X.jointAt(p6, 'look265', t - T6, q6.o, 'EF'); B.bruises(g, h, [lerp(h[0], e[0], 0.62), lerp(h[1], e[1], 0.62)], p6.r, ss((t - c5) / 0.3)); }] });
  // ---------- V7 [board] "Then tiny red dots show up around the hairs" (a macro of his shin: red dots pop round each hair) ----------
  X.whip(c6, { zoom: 0.16 });
  X.board(B.dotsBoard, c6, c7, { label: '7 board: red dots around the hairs on his leg', bg: '#B07A52', o: { skin: SKH, t0: w(4, 'red') - c6 - 0.05 }, cam: X.KC(c6, [[c6, 540, 960, 1.0], [c7, 540, 990, 1.06]], false) });
  // ---------- V8 "on his legs." (bed_teen_a, bed edge, gym shorts): hands on his knees, he stares down at the red dots on his shins ----------
  const BA = 'bed_teen_a', o8 = { seated: 1 }, p8 = X.place(BA, 'head', 'heroS', 'shin265', o8, 0.25, 1), z8 = X.headZ(p8, 380); (SE[BA] = SE[BA] || []).push(clinicSeat(X, { p: p8, act: 'shin265', o: o8 }));
  const kn8 = X.jointAt(p8, 'shin265', 0.5, o8, 'KF'), an8 = X.jointAt(p8, 'shin265', 0.5, o8, 'AF'), bot8 = lerp(kn8[1], an8[1], 0.62), cy8 = bot8 - 960 / z8;
  X.whip(c7, { dx: 150 });
  X.shot(BA, c7, c8, { label: '8 the red dots on his legs (bed edge, shorts)', cam: X.KC(c7, [[c7, p8.hx + 0.5 * p8.r, cy8, z8 * 0.98], [c8, p8.hx + 0.5 * p8.r, cy8 + 8, z8 * 1.0]]),
    people: [{ ...X.who('me', p8, [[c7, 'shin265', o8]]), yaw: 0.4 }], fore: [(g, tl, v, t) => { for (const s of ['F', 'B']) { const K = X.jointAt(p8, 'shin265', t - c7, o8, 'K' + s), A = X.jointAt(p8, 'shin265', t - c7, o8, 'A' + s); B.legDots(g, K, A, p8.r, 1); } }] });
  // ---------- V9 "When he brushes his teeth, his gums bleed." (bath_m mirror): scrubbing at his mouth corner; on 'bleed' the brush comes down: pink bristles, pink foam, shocked ----------
  const BM = 'bath_m', o9 = { at: w(5, 'bleed') - c8 - 0.1 }, p9 = standOn(X, BM, 'mir', 'hero', 'brush265', o9, 1), z9 = X.headZ(p9, 430), sK = (p9.rh || p9.r) / 9, Y9 = 0.15;
  const brush9 = (g, tl, v, t) => { const c = X.jointAt(p9, 'brush265', t - c8, o9, 'CF'), k = ss((t - c8 - o9.at) / 0.25); g.save(); g.translate(c[0], c[1]); g.rotate(lerp(p9.f > 0 ? PI + 0.08 : 0.08, p9.f > 0 ? PI + 1.2 : -1.2, k)); g.scale(sK, sK); brushDraw(g);
    if (k > 0) { g.fillStyle = `rgba(240,90,130,${0.85 * k})`; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(3.6 + i * 0.55, -1.0, 0.5, 0, 7); g.fill(); } } g.restore(); fist(g, c[0], c[1], p9.r * 0.9, SKH); };
  X.whip(c8, { dx: -150 });
  X.shot(BM, c8, c9, { label: '9 he brushes, his gums bleed (pink foam)', cam: X.KC(c8, [[c8, p9.hx + 0.2 * p9.r, p9.hy + (960 - 860) / z9, z9 * 0.93], [c8 + 1.1, p9.hx + 0.2 * p9.r, p9.hy + (960 - 860) / z9, z9 * 0.96], [c8 + 1.45, p9.hx + 0.2 * p9.r, p9.hy + (960 - 860) / (z9 * 1.12), z9 * 1.12], [c9, p9.hx + 0.2 * p9.r, p9.hy + (960 - 860) / (z9 * 1.14), z9 * 1.14]]),
    people: [{ ...X.who('me', p9, [[c8, 'brush265', o9]]), yaw: Y9 }], fore: [brush9, layer(BM, 'vanity')] });
  X.tops(c8, c9, [foam(p9, 'brush265', o9, c8, Y9, (t) => ss((t - c8 - o9.at) / 0.25))]);
  keyAt(c8, c9, 'brush', p9, 'brush265', o9, c8, 'CF', 0.5 * p9.r, 0.3 * p9.r);
  // ---------- V10 ORBIT "Without vitamin C, the glue holding" (living_orb couch): he holds the noodle cup out, the label says VITAMIN C 0%; the camera goes round him ----------
  const LO = 'living_orb', OR = X.orbit(LO, c9, c10, { yaw0: 0.15 }), q10 = seated(LO, 'couchHip2', 'hero', 'label265', {}), p10 = q10.p, z10 = X.headZ(p10, 400);
  X.whip(c9, { dx: 150 });
  X.shot(LO, c9, c10, { label: '10 orbit: no vitamin C in the cup (VITAMIN C 0%)', so: OR.so, cam: X.KC(c9, [[c9, p10.hx + 0.3 * p10.r, p10.hy + 1.5 * p10.r, z10 * 0.97], [c10, p10.hx + 0.4 * p10.r, p10.hy + 1.6 * p10.r, z10 * 1.03]]),
    people: [{ ...X.who('me', p10, [[c9, 'label265', q10.o]]), yawAt: OR.yawAt }], fore: [cupIn(p10, 'label265', q10.o, c9, 0.5, { label: 'VIT C 0%', k: 1.25, tag: 'VITAMIN C: 0%' })] });
  keyAt(c9 + 0.2, c10, 'cup', p10, 'label265', q10.o, c9, 'CF', 0.55 * p10.r, 0.65 * p10.r, -0.5 * p10.r);
  // ---------- V11 [board] "his blood vessels together breaks down." (the glue strands between the vessel-wall cells snap on 'breaks', red leaks) ----------
  X.whip(c10, { zoom: 0.16 });
  X.board(B.glueBoard, c10, c11, { label: '11 board: the glue holding his vessels breaks down', bg: '#8A1A3A', o: { snap: w(6, 'breaks') - c10 }, cam: X.KC(c10, [[c10, 540, 960, 1.0], [c11, 540, 990, 1.06]], false) });
  // ---------- V12 "The doctor says it's scurvy," (clinic_c two-shot): the doctor holds up a tablet; he gapes on the exam table ----------
  const KC_ = 'clinic_c', q12 = seated(KC_, 'patHip', 'hero', 'gape265', { dangle: 1 }, 1), q12d = seated(KC_, 'docHip', 'doc', 'tab265', { dangle: 1 }, -1), pP = q12.p, pD = q12d.p;
  const z12 = X.headZ(pP, 300), cx12 = (pP.hx - pP.r + pD.hx + pD.r) / 2, cy12 = (pP.hy + pD.hy) / 2 + 1.0 * pP.r, hT = jW(pD, 'tab265', q12d.o, c11), sT = 0.95 * pD.r / 120;
  X.whip(c11, { dx: -150 });
  X.shot(KC_, c11, c12, { label: '12 the doctor says it is scurvy (tablet)', cam: X.KC(c11, [[c11, cx12, cy12, z12 * 0.97], [c12, cx12, cy12, z12 * 1.04]]),
    people: [{ ...X.who('me', pP, [[c11, 'gape265', q12.o]]), yaw: 0.5 }, { ...X.who('doc', pD, [[c11, 'tab265', q12d.o]]), yaw: 0.5 }],
    fore: [(g, tl, v, t) => { const h = hT(t); B.tablet(g, h[0] + pD.f * 0.1 * pD.r, h[1] + 0.15 * pD.r, sT, t); fist(g, h[0], h[1], pD.r, CAST.doc.skin); }] });
  keyAt(c11 + 0.3, c12, 'tablet', pD, 'tab265', q12d.o, c11, 'CF', 120 * sT, 90 * sT, -70 * sT);
  // ---------- V13 [board] "the old pirate disease." (the tablet screen: a pirate ship with a skull flag, SCURVY) ----------
  X.whip(c12, { zoom: 0.16 });
  X.board(B.tabletBoard, c12, c13, { label: '13 board: the old pirate disease (tablet)', bg: '#1A2238', cam: X.KC(c12, [[c12, 540, 960, 1.0], [c13, 540, 980, 1.05]], false) });
  // ---------- V14 "Vitamin C fixes him in a couple of weeks." (yard_c, behind the garden bed): he bites orange slices, a big grin ----------
  const YC = 'yard_c', o14 = { bites: [0.1, w(8, 'fixes') - c13 - 0.1, w(8, 'in') - c13, w(8, 'couple') - c13 + 0.1, w(8, 'weeks') - c13 + 0.05], yaw: 0.6 }, p14 = standOn(X, YC, 'bed', 'hero', 'eat265', o14, 1), z14 = X.headZ(p14, 420);
  X.whip(c13, { dx: 150 });
  X.shot(YC, c13, tGag, { label: '14 vitamin C fixes him (orange slices, garden)', cam: X.KC(c13, [[c13, p14.hx + 0.4 * p14.r, p14.hy + (960 - 860) / z14, z14 * 0.92], [c13 + 1.2, p14.hx + 0.3 * p14.r, p14.hy + (960 - 860) / z14, z14 * 0.95], [c13 + 1.55, p14.hx + 0.2 * p14.r, p14.hy + (960 - 870) / (z14 * 1.13), z14 * 1.13], [tGag, p14.hx + 0.2 * p14.r, p14.hy + (960 - 870) / (z14 * 1.15), z14 * 1.15]]),
    people: [{ ...X.who('me', p14, [[c13, 'eat265', o14]]), yaw: 0.6 }], fore: [(g, tl, v, t) => { const h = X.jointAt(p14, 'eat265', t - c13, o14, 'CF'); B.orangeSlice(g, h[0] + p14.f * 0.12 * p14.r, h[1] - 0.12 * p14.r, 0.42 * p14.r / 44, p14.f * -0.5); fist(g, h[0], h[1], p14.r, SKH); }, layer(YC, 'bed')] });
  keyAt(c13, tGag, 'orange', p14, 'eat265', o14, c13, 'CF', 0.4 * p14.r, 0.35 * p14.r, -0.12 * p14.r);
  // ---------- V15 HARD CUT (music stops) "Now when he walks into class," (street_c, tracked walk, waist-up): healthy, backpack strap, a grin ----------
  const SC = 'street_c', W15 = { rate: 0.5 }, p15 = slide(standOn(X, SC, 'walk', 'hero', 'walk265', W15, -1), 430), z15 = X.headZ(p15, 420), T15 = tGag - 0.4, hx15 = (t) => JX(p15, 'walk265', W15, T15)(t)[0];
  const strap = (p, act, o, t0) => (g, tl, v, t) => { const S = X.jointAt(p, act, t - t0, o, 'S'), h = X.jointAt(p, act, t - t0, o, 'CF'); g.save(); g.lineCap = 'round'; for (const [c, lw] of [[INK, 0.17], ['#E8322A', 0.11]]) { g.strokeStyle = c; g.lineWidth = lw * p.r; g.beginPath(); g.moveTo(S[0] - p.f * 0.05 * p.r, S[1] - 0.15 * p.r); g.lineTo(h[0], h[1] + 0.25 * p.r); g.stroke(); } g.restore(); fist(g, h[0], h[1], p.r, SKH); };
  X.shot(SC, tGag, c15, { label: '15 now he walks to class (healthy, backpack)', cam: X.KC(tGag, [[tGag, hx15(tGag) - 0.5 * p15.r, p15.hy + 1.3 * p15.r, z15 * 0.97], [c15, hx15(c15) - 0.5 * p15.r, p15.hy + 1.25 * p15.r, z15 * 1.03, (u) => u]]),
    people: [{ ...X.who('me', p15, [[T15, 'walk265', W15]]), yaw: 0.4 }], fore: [strap(p15, 'walk265', W15, T15)] });
  // ---------- V16 THE PUNCHLINE "everyone yells, 'Ahoy, Captain!'" (class_b): his classmate shoots a paper skull flag up, yelling; he just walked in, sheepish grin + blush ----------
  // 3rd run (boss 12-18): tighter on him, two classmates at his sides (same row, same scale) jump their fists up yelling; the left one waves the skull flag
  const CB = 'class_b', oC = { at: w(9, 'yells') - c15 - 0.1 }, oC2 = { at: w(9, 'yells') - c15 + 0.05 };
  const dk0 = desk(CB), oH = { seated: 1 }, r0 = X.place(CB, dk0, 'hero', 'shy265', oH, 0.25, -1).r, off = min(0, 1610 - (dk0[0] + 4.25 * r0)), dk = [dk0[0] + off, dk0[1], dk0[2]];   // class_b plate is 1620 px wide: slide the row left so the camera never clamps
  const pH = X.place(CB, dk, 'hero', 'shy265', oH, 0.25, -1), clipH = pt(CB, 'deskTop')[1] + 30; sit(CB, { p: pH, act: 'shy265', o: oH });
  const pC = X.place(CB, [dk[0] - 2.1 * pH.r, dk[1], dk[2]], 'mate', 'cheer265', oC, 0.25, 1); sit(CB, { p: pC, act: 'cheer265', o: oC });
  const pC2 = X.place(CB, [dk[0] + 2.4 * pH.r, dk[1], dk[2]], 'mate2', 'cheer265', oC2, 0.25, -1); sit(CB, { p: pC2, act: 'cheer265', o: oC2 });
  const L16 = min(pC.hx, pC2.hx) - 1.95 * pH.r, R16 = max(pC.hx, pC2.hx) + 1.95 * pH.r, z16 = min(X.headZ(pH, 400), 1000 / (R16 - L16)), cx16 = (L16 + R16) / 2, zA16 = max(z16 * 0.98, 1080 / 1620 + 0.002), zB16 = max(z16 * 1.03, zA16 * 1.03), cy16 = min(pH.hy + 0.7 * pH.r, 2880 - 960 / zA16 - 4);   // run 3 showed a black band: the row is plate-wide, so the zoom sits at the plate floor; keep the frame bottom inside the 2880 px plate
  X.whip(c15, { dx: 150 });
  X.shot(CB, c15, END, { label: '16 gag: everyone yells Ahoy, Captain! (two classmates, flag up)', cam: X.KC(c15, [[c15, cx16, cy16, zA16], [END, cx16, cy16 - 6, zB16]]),
    people: [{ ...X.who('mate', pC, [[c15, 'cheer265', oC]], { clipBelow: clipH }), yaw: 0.5 }, { ...X.who('mate2', pC2, [[c15, 'cheer265', oC2]], { clipBelow: clipH }), yaw: 0.5 }, { ...X.who('me', pH, [[c15, 'shy265', oH]], { clipBelow: clipH }), yaw: 0.2 }],
    fore: [layer(CB, 'mid'), (g, tl, v, t) => { const h = X.jointAt(pC, 'cheer265', t - c15, oC, 'CF'); if (h[1] < clipH - 0.4 * pC.r) { B.skullFlag(g, h[0], h[1] + 0.1 * pC.r, 0.9 * pC.r / 100, t); fist(g, h[0], h[1], pC.r, CAST.mate.skin); }   // the flag comes up from under the desk with her hand
      const h2 = X.jointAt(pC2, 'cheer265', t - c15, oC2, 'CF'); if (h2[1] < clipH - 0.4 * pC2.r) fist(g, h2[0], h2[1], pC2.r, CAST.mate2.skin); }] });
  X.tops(c15, END, [blush(pH, 'shy265', oH, c15, 0.2)]);
  keyAt(c15 + 0.35, END, 'flag', pC, 'cheer265', oC, c15, 'CF', 0.8 * pC.r, 1.1 * pC.r, -1.1 * pC.r);
  // ---------- plates: seats ----------
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['noodles', 'gums', 'bled', 'months', 'every', 'meal', 'fruit', 'veggies', 'wiped', 'bruises', 'red', 'dots', 'legs', 'bleed', 'vitamin', 'glue', 'breaks', 'scurvy', 'pirate', 'fixes', 'weeks', 'class', 'ahoy', 'captain'], yAt: () => 1480 });
  X.sf(c1 - 0.1, 'whoosh', -12); X.sf(w(2, 'eats'), 'pop', -14); X.sf(w(2, 'noodles'), 'pop', -14); X.sf(w(4, 'red') + 0.1, 'pop', -14); X.sf(c10 - 0.1, 'whoosh', -12);
  X.sf(w(6, 'breaks'), 'thump', -12); X.sf(tGag, 'lowhit', -10);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room']] });
}
