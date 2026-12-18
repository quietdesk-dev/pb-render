// kit/wide/v3l267.js (W4e 12-18): s267 "What If You Closed a Car Door on Your Finger". From kit/lib/spec-skeleton.js (U1) + v3l266 (car, diner2 lift, tracked walk),
// v3l264 (clinic_c two-shot, kitchen2_i island, inserts). Shot list: Videos\Powerbound\shorts-v3\READY-1218\s267-SHOTLIST.md (17 views, no same pose back to back).
// Real look: hero guyB (s1 skin, blond quiff) in a teal tee; MOM = girlD face with the hero's s1 skin + blond hair, bun + glasses, adult size; doctor docB (she); clerk guyE.
// Places: car 3.3 s, bath 1.3, diner 2.0, street 3.0, clinic 9.2, kitchen 4.5, boards 6.2 (kit/lib/boards267.js). No board in 0-3 s, never 2 boards in a row. No orbit (none fits).
// Cartoon injury only: a door edge + a star, a red flush on the SAME skin, a purple nail, a thin dark split line; no blood. Props are always in a hand or on a surface.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carRider, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf } from './people.js';
import * as B from '../lib/boards267.js';
const ANG = ['car_d_lot', 'bath_m', 'diner2_a', 'street_w_walk', 'street_a', 'car_w_lot', 'clinic_d', 'clinic_c', 'clinic_w', 'clinic_b', 'kitchen2_i', 'kitchen2_b', 'kitchen2_e'];
const X = await S0('s267-crushed-finger-car-door', ANG);
const { sin, cos, max, min, PI, abs, atan2, hypot } = Math;
const SK = REAL_CAST.guyB.skin;
CAST.hero = { ...REAL_CAST.guyB, kind: 'tee', top: '#2EB8A8', pants: '#2A2E5A' };                                                       // never change skin for a gag
CAST.mom = { ...REAL_CAST.girlD, skin: REAL_CAST.guyB.skin, hairCol: REAL_CAST.guyB.hairCol, hair: 'bun', glasses: '#5A3A2A', kind: 'sweater', top: '#C84A8A', pants: '#3A3F5A', s: 1.03 };   // family: same skin + hair; adult
CAST.doc = { ...REAL_CAST.docB };
CAST.clerk = { ...REAL_CAST.guyE, kind: 'polo', top: '#FF8FB8', pants: '#2A2E3A' };
// ---------- acts (arms from the shoulder at the side; nothing near the eyes; small leans only) ----------
const lowB = (P, dx = 14) => { const S = shoulderOf(P); reach(P, 'B', [S[0] + dx, S[1] + 56], 0.2); };
// slam267 {at, rel}: seated; the front arm out to the side at shoulder height (the door); at o.at the door pins it (pain, yell); at o.rel he pulls the hand in and shakes it
ACTIONS.slam267 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), at = o.at ?? 0.2, rel = o.rel ?? 99, hit = ss((t - at) / 0.08), back = ss((t - rel) / 0.2), sh = 5 * sin(t * 34) * back;
  const drop = o.drop ? 8 * (1 - ss(t / 0.3)) : 0; P.ry -= drop;
  reach(P, 'F', [lerp(S[0] + 50, S[0] + 26, back) + sh, lerp(S[1] + 8, S[1] + 40, back) + 0.6 * sh], lerp(0.1, 0.5, back)); P.hF = back > 0.5 ? 'open' : 'fist'; lowB(P);
  P.head = 0.03 * hit * sin(t * 20) * (1 - back) - 0.04 * hit; P.lean += -0.03 * hit; P.ex = hit > 0.5 ? 'pain' : 'determined'; P.mouth = hit > 0.5 ? 0.6 : 0.1; P.mouthO = hit > 0.5 ? 1 : 0; return P; };
// point267 {ex, out}: the front forearm up in front of the chest, index finger up (or out toward a doctor with o.out), he looks at it
ACTIONS.point267 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), out = o.out || 0;
  reach(P, 'F', [S[0] + lerp(34, 46, out), S[1] + lerp(6, 20, out) + 2.5 * sin(t * 3)], lerp(0.15, 0.3, out)); P.hF = 'point'; lowB(P);
  P.head = 0.1 + 0.05 * sin(t * 2.5); P.lean += 0.03 * sin(t * 1.8); P.ex = o.ex || 'worried'; P.mouth = o.mo ?? 0.15; P.mouthO = o.mo ? 1 : 0; return P; };
// clerk267: behind the counter, the tub held out in the front fist, wiping... no: the back hand fans low at his side, sweating, cheerful
ACTIONS.clerk267 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss((t - (o.at ?? 0.3)) / 0.4);
  reach(P, 'F', [S[0] + lerp(26, 40, k), S[1] + lerp(46, 36, k)], 0.6); P.hF = 'fist'; reach(P, 'B', [S[0] + 18 + 6 * sin(t * 14), S[1] + 50], 0.3); P.hB = 'open';
  P.head = 0.05 * sin(t * 4); P.ex = 'happy'; P.mouth = 0.3; return P; };
// hold267: standing behind the car hood, the tub held up proudly in the front fist, eager bob
ACTIONS.hold267 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P); reach(P, 'F', [S[0] + 32, S[1] + 26 + 3 * sin(t * 6)], 0.6); P.hF = 'fist'; lowB(P);
  P.head = -0.04 + 0.04 * sin(t * 6); P.ex = 'happy'; P.mouth = 0.35; return P; };
// runTub: the run legs + the front fist holding the tub at the chest (not swinging), the back arm swings
ACTIONS.runTub = (t, o = {}) => { const P = ACTIONS.run(t, o), S = shoulderOf(P); reach(P, 'F', [S[0] + 26, S[1] + 34], 0.6); P.hF = 'fist'; P.ex = 'determined'; return P; };
// light267 {tgt}: the doctor stands, the penlight held out at the target (rig units), leaning in a little, focused
ACTIONS.light267 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), T = o.tgt || [S[0] + 50, S[1] + 20]; reach(P, 'F', [T[0] + 3 * sin(t * 3), T[1] + 3 * sin(t * 4)], 0.4); P.hF = 'grip'; lowB(P);
  P.head = 0.12 + 0.04 * sin(t * 2.2); P.ex = 'focus'; P.mouth = 0.05; return P; };
// shot267 {tgt, at}: the seated doctor brings the syringe from her chest to the target at o.at
ACTIONS.shot267 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), k = ss((t - (o.at ?? 0.4)) / 0.3), T = o.tgt || [S[0] + 50, S[1] + 20];
  reach(P, 'F', [lerp(S[0] + 28, T[0], k), lerp(S[1] + 34, T[1], k)], 0.4); P.hF = 'grip'; lowB(P); P.head = 0.08; P.ex = 'focus'; P.mouth = 0.05; return P; };
// tweez267 {at}: the standing doctor lifts the tweezers (the nail in them) from her waist up to shoulder height in front, and looks at it, satisfied
ACTIONS.tweez267 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss((t - (o.at ?? 0.3)) / 0.4);
  reach(P, 'F', [S[0] + lerp(30, 46, k), S[1] + lerp(50, 8, k)], lerp(0.3, 0.6, k)); P.hF = 'grip'; lowB(P); P.head = lerp(0.14, -0.02, k); P.ex = k > 0.5 ? 'happy' : 'focus'; P.mouth = 0.15; return P; };
// mom267: behind the island, the little jar held up at her chest in the front fist, a proud beaming smile
ACTIONS.mom267 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P); reach(P, 'F', [S[0] + 32, S[1] + 30 + 2 * sin(t * 5)], 0.6); P.hF = 'fist'; lowB(P);
  P.head = -0.05 + 0.04 * sin(t * 5); P.lean += 0.02 * sin(t * 5); P.ex = 'happy'; P.mouth = 0.4; return P; };

export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const J = (p, act, o, t0, t, nm) => X.jointAt(p, act, t - t0, o, nm);
  // the fingertip of a 'point' hand: the wrist->hand direction extended (plate px) + its angle
  const tip = (p, act, o, t0, t, k = 0.2) => { const C = J(p, act, o, t0, t, 'CF'), W = J(p, act, o, t0, t, 'WF'), d = hypot(C[0] - W[0], C[1] - W[1]) || 1, ux = (C[0] - W[0]) / d, uy = (C[1] - W[1]) / d;
    return [C[0] + ux * k * p.r, C[1] + uy * k * p.r, atan2(uy, ux)]; };
  const local = (p, P) => [(P[0] - p.x) / (p.sc * p.f), (P[1] - p.y) / p.sc];          // plate px -> rig units of person p
  const propAt = (p, act, o, t0, draw, s, dy = 0) => (g, tl, v, t) => { const c = J(p, act, o, t0, t, 'CF'); g.save(); g.translate(c[0], c[1] + dy * p.r); g.scale(s * p.r, s * p.r); draw(g, t); g.restore(); };
  const keyAt = (t0, t1, name, p, act, o, T0, hw, hh) => X.key(t0, t1, name, (t) => { const c = J(p, act, o, T0, t ?? t0, 'CF'); return [c[0] - hw, c[1] - hh, c[0] + hw, c[1] + hh]; });
  // ---- word times (cloud take 50382885633, exact) ----
  const c1 = w(1, 'and') - 0.05, tH = w(1, "Here's") - 0.05, c3 = w(2, 'he') - 0.05, c4 = w(2, 'with') - 0.05, tL3 = w(3, 'He') - 0.05, tSlams = w(3, 'slams'), c6 = w(3, 'with') - 0.05;
  const tL4 = w(4, 'At') - 0.05, c8 = w(4, 'and') - 0.05, tPur = w(4, 'purple'), tL5 = w(5, 'Under') - 0.05, tCrack = w(5, 'cracked'), c10 = w(5, 'and') - 0.05, tSplit = w(5, 'split');
  const tL6 = w(6, 'The') - 0.05, tNumb = w(6, 'numbs'), c12 = w(6, 'and') - 0.05, tOff = w(6, 'off'), tL7 = w(7, 'Then') - 0.05, tGag = w(8, 'Now') - 0.05, c15 = w(8, 'fingernail') - 0.05, c16 = w(8, 'right') - 0.05, tNext = w(8, 'next');
  // ---------- V1 FRAME 0 "This guy slammed a car door": in the driver seat his arm is out on the door frame; the door slams on his fingers; pain star, a yell (car_d_lot) ----------
  const CD = 'car_d_lot', E1 = { at: 0.05, rel: 1.15 }, q1 = sit(CD, carRider(X, CD, 'hero', 1, 'slam267', E1, 'dHip')), p1 = q1.p, z1 = X.headZ(p1, 420);
  const door = (p, act, o, t0, tAt, tRel) => (g, tl, v, t) => { const u = t - t0, H = J(p, act, o, t0, tAt + 0.01, 'CF'), r = p.r, k = ss((t - tAt + 0.2) / 0.2), back = ss((t - tRel) / 0.2);
    const ex = lerp(H[0] + 5 * r, H[0] - 0.12 * r, k) + 1.4 * r * back; B.doorSlab(g, ex, H[1] - 2.6 * r, H[1] + 6 * r, H[1] + 0.35 * r, 1, r);
    const a = ss((t - tAt) / 0.06) * (1 - ss((t - tRel - 0.3) / 0.3)); if (a > 0) B.painStar(g, H[0] - 0.1 * r, H[1] - 0.75 * r, 0.42 * r, a, t); };
  X.shot(CD, 0, c1, { label: '1 the door slams on his fingers (frame 0)', cam: X.KC(0, [[0, p1.hx + 0.85 * p1.r, p1.hy + 0.9 * p1.r, z1 * 0.97], [c1, p1.hx + 0.85 * p1.r, p1.hy + 0.85 * p1.r, z1 * 1.05]]),
    people: [X.who('me', p1, [[-0.0001, 'slam267', q1.o]])], fore: [layer(CD, 'dash'), door(p1, 'slam267', q1.o, 0, E1.at, E1.rel)] });
  // ---------- V2 "and lost his fingernail.": at the bathroom mirror, standing, the bandaged finger up, scared (bath_m) ----------
  const BM = 'bath_m', A2 = { ex: 'scared' }, p2 = standOn(X, BM, 'mir', 'hero', 'point267', A2, 1), z2 = X.headZ(p2, 430);
  const band = (p, act, o, t0) => (g, tl, v, t) => { const T = tip(p, act, o, t0, t, 0.12); B.bandTip(g, T[0], T[1], p.r * 1.5, T[2]); };
  X.whip(c1, { dx: 150 });
  X.shot(BM, c1, tH, { label: '2 lost his fingernail (bandaged finger)', cam: X.KC(c1, [[c1, p2.hx + 0.3 * p2.r, p2.hy + 1.3 * p2.r, z2 * 0.97], [tH, p2.hx + 0.3 * p2.r, p2.hy + 1.25 * p2.r, z2 * 1.05]]),
    people: [X.who('me', p2, [[c1, 'point267', A2]])], fore: [layer(BM, 'vanity'), band(p2, 'point267', A2, c1)] });
  // ---------- V3 "Here's what happened. On a hot day,": the ice-cream shop clerk holds out a big tub, sun blazing in the window (diner2_a) ----------
  const DN = 'diner2_a', hD = pt(DN, 'head'), lift = 0.8 * (pt(DN, 'chest')[1] - hD[1]), p3 = X.place(DN, [hD[0] - 40, hD[1] - lift, ppm(DN, 'head')], 'clerk', 'clerk267', {}, 0.25, 1), z3 = X.headZ(p3, 420);
  const C3 = { at: 0.3 }, yC3 = J(p3, 'clerk267', { at: 0 }, 0, 0.0, 'CF')[1] + 0.75 * p3.r;
  const counter3 = (g) => { g.fillStyle = '#F4E6F0'; g.fillRect(p3.hx - 1400, yC3, 2800, 0.12 * p3.r); g.fillStyle = '#8FD8F8'; g.fillRect(p3.hx - 1400, yC3 + 0.12 * p3.r, 2800, 900); g.fillStyle = '#FF8FB8'; for (let x = -1400; x < 1400; x += 120) g.fillRect(p3.hx + x, yC3 + 0.2 * p3.r, 60, 900); g.lineWidth = 0.03 * p3.r; g.strokeStyle = INK; g.strokeRect(p3.hx - 1400, yC3, 2800, 900); };
  X.whip(tH, { dx: -150 });
  X.shot(DN, tH, c3, { label: '3 a hot day: the clerk holds out a big tub', cam: X.KC(tH, [[tH, p3.hx + 0.3 * p3.r, p3.hy + 1.2 * p3.r, z3 * 0.97], [c3, p3.hx + 0.3 * p3.r, p3.hy + 1.15 * p3.r, z3 * 1.04]]),
    people: [X.who('clerk', p3, [[tH, 'clerk267', C3]], { clipBelow: yC3 })], fore: [counter3, propAt(p3, 'clerk267', C3, tH, B.tub, 0.06), (g, tl, v, t) => B.sweat(g, p3.hx, p3.hy, p3.rh || p3.r, t, -1)] });
  keyAt(tH, c3, 'tub', p3, 'clerk267', C3, tH, 0.4 * p3.r, 0.45 * p3.r);
  // ---------- V4 "he runs to the car": the wide down the sidewalk, he runs toward the parked car with the tub, tracked (street_w_walk <= 1.5 s) ----------
  const SW = 'street_w_walk', R4 = { rate: 0.6 }, T4 = c3 - 0.3, p4 = standOn(X, SW, 'walk', 'hero', 'run', R4, -1), z4 = X.headZ(p4, 210);
  const hx4 = (t) => { const Jh = X.jointAt(p4, 'runTub', t - T4, R4, 'Hd'), d = (ACTIONS.runTub(t - T4, R4).dx || 0) * p4.f * p4.sc; return Jh[0] + d; };
  X.whip(c3, { dx: 150 });
  X.shot(SW, c3, c4, { label: '4 he runs to the car (wide, tracked)', cam: X.KC(c3, [[c3, hx4(c3) - 0.8 * p4.r, p4.hy + 3.0 * p4.r, z4 * 0.98], [c4, hx4(c4) - 0.8 * p4.r, p4.hy + 3.0 * p4.r, z4 * 1.02, (u) => u]]),
    people: [X.who('me', p4, [[T4, 'runTub', R4]])], fore: [layer(SW, 'car'), (g, tl, v, t) => { const c = X.jointAt(p4, 'runTub', t - T4, R4, 'CF'), d = (ACTIONS.runTub(t - T4, R4).dx || 0) * p4.f * p4.sc;
      g.save(); g.translate(c[0] + d, c[1]); g.scale(0.06 * p4.r, 0.06 * p4.r); B.tub(g, t); g.restore(); }] });
  // ---------- V5 "with a big tub of ice cream.": behind the hood of his car, he holds the big tub up, eager (street_a) ----------
  const SA = 'street_a', p5 = standOn(X, SA, 'hood', 'hero', 'hold267', {}, 1), z5 = X.headZ(p5, 430);
  X.shot(SA, c4, tL3, { label: '5 a big tub of ice cream (at the car)', cam: X.KC(c4, [[c4, p5.hx + 0.4 * p5.r, p5.hy + 1.2 * p5.r, z5 * 0.97], [tL3, p5.hx + 0.4 * p5.r, p5.hy + 1.15 * p5.r, z5 * 1.05]]),
    people: [X.who('me', p5, [[c4, 'hold267', {}]])], fore: [propAt(p5, 'hold267', {}, c4, B.tub, 0.075), layer(SA, 'car')] });
  keyAt(c4, tL3, 'tub', p5, 'hold267', {}, c4, 0.5 * p5.r, 0.55 * p5.r);
  // ---------- V6 "He jumps in and slams the door,": through the windshield, he drops into the driver seat, the door swings in on 'slams' (car_w_lot) ----------
  const CW = 'car_w_lot', E6 = { at: tSlams - tL3 + 0.05 }, q6 = sit(CW, carRider(X, CW, 'hero', 1, 'slam267', E6, 'dHip')), p6 = q6.p, z6 = X.headZ(p6, 330);
  X.whip(tL3, { dx: -150 });
  X.shot(CW, tL3, c6, { label: '6 he jumps in and slams the door', cam: X.KC(tL3, [[tL3, p6.hx + 1.0 * p6.r, p6.hy + 1.0 * p6.r, z6 * 0.97], [c6, p6.hx + 1.0 * p6.r, p6.hy + 0.95 * p6.r, z6 * 1.05]]),
    people: [X.who('me', p6, [[tL3, 'slam267', q6.o]])], fore: [layer(CW, 'dash'), door(p6, 'slam267', q6.o, tL3, tL3 + E6.at, 99)] });
  // ---------- V7 [board] "with his fingertips still in it.": the door edge on his fingertips ----------
  X.whip(c6, { zoom: 0.16 });
  X.board(B.crushBoard, c6, tL4, { label: '7 board: the door edge pins his fingertips', bg: '#2A50E8', o: { slam: 0.12, skin: SK }, cam: X.KC(c6, [[c6, 540, 960, 1.0], [tL4, 540, 980, 1.05]], false) });
  // ---------- V8 "At the ER, his fingertip throbs,": standing in the exam room, the finger up, red throb rings, EMERGENCY sign (clinic_d) ----------
  const KD = 'clinic_d', A8 = { ex: 'pain' }, p8 = X.place(KD, [640, 1060, ppm(KD, 'patHead')], 'hero', 'point267', A8, 0.25, 1), z8 = X.headZ(p8, 430);
  const nailTip = (p, act, o, t0, col) => (g, tl, v, t) => { const T = tip(p, act, o, t0, t, 0.1); B.fingerTip(g, T[0], T[1], p.r * 1.7, T[2], col(t), SK); };
  X.whip(tL4, { dx: 150 });
  X.shot(KD, tL4, c8, { label: '8 at the ER his fingertip throbs', cam: X.KC(tL4, [[tL4, p8.hx + 0.4 * p8.r, p8.hy + 0.6 * p8.r, z8 * 0.97], [c8, p8.hx + 0.4 * p8.r, p8.hy + 0.55 * p8.r, z8 * 1.05]]),
    people: [X.who('me', p8, [[tL4, 'point267', A8]])], fore: [nailTip(p8, 'point267', A8, tL4, () => '#E86A8A'), (g, tl, v, t) => { const T = tip(p8, 'point267', A8, tL4, t, 0.25); B.throb(g, T[0], T[1], 0.32 * p8.r, t); }] });
  // ---------- V9 "and the nail turns dark purple.": clinic_c two-shot, he sits on the table, his finger out; the doctor stands with a penlight; the nail goes purple ----------
  const CC = 'clinic_c', A9 = { out: 1, ex: 'worried', dangle: 1 }, q9 = seated(CC, 'patHip', 'hero', 'point267', A9, 1), p9 = q9.p;
  const T9 = tip(p9, 'point267', q9.o, c8, c8 + 0.5, 0.1), pD9 = X.place(CC, [p9.hx + 2.6 * p9.r, p9.hy - 0.2 * p9.r, ppm(CC, 'patHead')], 'doc', 'light267', {}, 0.25, -1);
  const L9 = { tgt: local(pD9, [T9[0] + 0.75 * p9.r, T9[1] - 0.1 * p9.r]) };
  const Lx = p9.hx - 1.6 * p9.r, Rx = pD9.hx + 1.6 * pD9.r, z9 = min(X.headZ(p9, 330), 980 / (Rx - Lx)), cx9 = (Lx + Rx) / 2, cy9 = (p9.hy + pD9.hy) / 2 + 1.0 * p9.r;
  const purp = (t) => { const k = ss((t - tPur + 0.4) / 0.5); return k > 0.5 ? '#4A2466' : '#E86A8A'; };
  X.whip(c8, { dx: -150 });
  X.shot(CC, c8, tL5, { label: '9 the nail turns dark purple (two-shot, penlight)', cam: X.KC(c8, [[c8, cx9, cy9, z9 * 0.97], [tL5, cx9 - 10, cy9 - 8, z9 * 1.07]]),
    people: [X.who('doc', pD9, [[c8, 'light267', L9]]), { ...X.who('me', p9, [[c8, 'point267', q9.o]]), yaw: 0.6 }],
    fore: [nailTip(p9, 'point267', q9.o, c8, purp), (g, tl, v, t) => { const c = J(pD9, 'light267', L9, c8, t, 'CF'); B.penlight(g, c[0], c[1], pD9.r * 1.4, PI); }] });
  // ---------- V10 [board] "Under the nail, the bone tip is cracked," ----------
  X.whip(tL5, { zoom: 0.16 });
  X.board(B.nailBoard, tL5, c10, { label: '10 board: under the nail the bone tip cracks', bg: '#3A2A8A', o: { crack: tCrack - tL5, skin: SK }, cam: X.KC(tL5, [[tL5, 540, 960, 1.0], [c10, 540, 980, 1.05]], false) });
  // ---------- V11 "and the skin is split open.": insert, his hand on the blue paper tray, a thin split opens under the nail edge (clinic_c, no people) ----------
  const TT = pt(CC, 'tableTop'), cxI = TT[0] + 120, cyI = TT[1] - 120, zI = 1.25, sI = 0.62;
  X.whip(c10, { dx: 150 });
  X.shot(CC, c10, tL6, { label: '11 insert: the skin under the nail splits', people: [], cam: X.KC(c10, [[c10, cxI, cyI, zI * 0.98], [tL6, cxI + 10, cyI, zI * 1.06]]),
    fore: [(g, tl, v, t) => B.trayHand(g, cxI - 60, cyI - 160, sI, t - c10, { split: tSplit - c10, skin: SK })] });
  X.key(c10, tL6, 'finger', () => [cxI - 60 + (-110) * sI, cyI - 160 + 120 * sI, cxI - 60 + 360 * sI, cyI - 160 + 224 * sI]);
  // ---------- V12 "The doctor numbs his finger": the wide, he sits on the table, his finger out; the seated doctor brings the syringe to it on 'numbs' (clinic_w <= 1.5 s) ----------
  const KW = 'clinic_w', A12 = { out: 1, ex: 'scared', dangle: 1 }, q12 = seated(KW, 'patHip', 'hero', 'point267', A12, 1), qd12 = seated(KW, 'docHip', 'doc', 'shot267', { dangle: 1 }, -1), p12 = q12.p, d12 = qd12.p;
  const T12 = tip(p12, 'point267', q12.o, tL6, tL6 + 0.5, 0.15); qd12.o.tgt = local(d12, [T12[0] + 0.45 * p12.r, T12[1]]); qd12.o.at = tNumb - tL6 - 0.3;
  const z12 = X.headZ(p12, 260), cx12 = (p12.hx - p12.r + d12.hx + d12.r) / 2, cy12 = (p12.hy + d12.hy) / 2 + 1.2 * p12.r;
  X.whip(tL6, { dx: -150 });
  X.shot(KW, tL6, c12, { label: '12 the doctor numbs his finger (wide)', cam: X.KC(tL6, [[tL6, cx12, cy12, z12 * 0.98], [c12, cx12, cy12 - 10, z12 * 1.03]]),
    people: [X.who('doc', d12, [[tL6, 'shot267', qd12.o]]), X.who('me', p12, [[tL6, 'point267', q12.o]])],
    fore: [(g, tl, v, t) => { const c = J(d12, 'shot267', qd12.o, tL6, t, 'CF'); B.syringe(g, c[0], c[1], d12.r * 1.5, PI); }] });
  // ---------- V13 "and takes off the whole nail.": the doctor (standing, another subject) lifts the tweezers with the purple nail and looks at it (clinic_b) ----------
  const KB = 'clinic_b', W13 = { at: tOff - c12 - 0.2 }, p13 = X.place(KB, 'docHead', 'doc', 'tweez267', W13, 0.25, -1), z13 = X.headZ(p13, 420);
  X.whip(c12, { dx: 150 });
  X.shot(KB, c12, tL7, { label: '13 she takes off the whole nail (tweezers)', cam: X.KC(c12, [[c12, p13.hx + 0.5 * p13.r * p13.f, p13.hy + 1.1 * p13.r, z13 * 0.97], [tL7, p13.hx + 0.5 * p13.r * p13.f, p13.hy + 1.05 * p13.r, z13 * 1.05]]),
    people: [X.who('doc', p13, [[c12, 'tweez267', W13]])], fore: [(g, tl, v, t) => { const c = J(p13, 'tweez267', W13, c12, t, 'CF'); B.tweezers(g, c[0], c[1], p13.r * 1.4, p13.f > 0 ? -0.3 : PI + 0.3, 1); }] });
  X.key(c12, tL7, 'tweezers', (t) => { const c = J(p13, 'tweez267', W13, c12, t ?? c12, 'CF'), r = p13.r; return [c[0] - 0.75 * r, c[1] - 0.3 * r, c[0] + 0.75 * r, c[1] + 0.3 * r]; });
  // ---------- V14 [board] "Then she stitches the split skin under it." ----------
  X.whip(tL7, { zoom: 0.16 });
  X.board(B.stitchBoard, tL7, tGag, { label: '14 board: she stitches the split skin', bg: '#1E7A8A', o: { dur: tGag - tL7 - 0.3, skin: SK }, cam: X.KC(tL7, [[tL7, 540, 960, 1.0], [tGag, 540, 940, 1.06]], false) });
  // ---------- V15 THE GAG, HARD CUT (music stops) "Now his mom keeps the": mom behind the island holds up a little jar, beaming (kitchen2_i) ----------
  const KI = 'kitchen2_i', clipK = pt(KI, 'islandBack')[1] - 4, ppK = ppm(KI, 'islandHead'), pK0 = X.place(KI, 'islandHead', 'mom', 'mom267', {}, 0.25, 1);
  const pM = X.place(KI, [pK0.hx + 0.9 * pK0.r, clipK - 3.1 * pK0.r, ppK], 'mom', 'mom267', {}, 0.25, -1), zM = X.headZ(pM, 420);
  X.shot(KI, tGag, c15, { label: '15 gag: mom holds up a little jar', cam: X.KC(tGag, [[tGag, pM.hx + 0.3 * pM.r * pM.f, pM.hy + 0.9 * pM.r, zM * 0.97], [c15, pM.hx + 0.3 * pM.r * pM.f, pM.hy + 0.85 * pM.r, zM * 1.04]]),
    people: [X.who('mom', pM, [[tGag, 'mom267', {}]], { clipBelow: clipK })], fore: [layer(KI, 'island'), propAt(pM, 'mom267', {}, tGag, (g) => B.jar(g, 'nail'), 0.065, -0.1)] });
  keyAt(tGag, c15, 'jar', pM, 'mom267', {}, tGag, 0.3 * pM.r, 0.45 * pM.r);
  // ---------- V16 "fingernail in a jar,": he sits at the kitchen table, the bandaged finger up, a flat horrified stare (kitchen2_b) ----------
  const K2 = 'kitchen2_b', A16 = { ex: 'shocked', mo: 0.3 }, q16 = seated(K2, 'seatHip', 'hero', 'point267', A16, 1), p16 = q16.p, z16 = X.headZ(p16, 430);
  X.whip(c15, { dx: -150 });
  X.shot(K2, c15, c16, { label: '16 fingernail in a jar (his stare)', cam: X.KC(c15, [[c15, p16.hx + 0.3 * p16.r, p16.hy + 1.1 * p16.r, z16 * 0.97], [c16, p16.hx + 0.3 * p16.r, p16.hy + 1.05 * p16.r, z16 * 1.05]]),
    people: [X.who('me', p16, [[c15, 'point267', q16.o]])], fore: [layer(K2, 'mid'), band(p16, 'point267', q16.o, c15)] });
  // ---------- V17 "right next to his baby teeth.": insert, a wall shelf by the fridge: BABY TEETH jar + the NAIL jar side by side, a push (kitchen2_e) ----------
  const KE = 'kitchen2_e', FR = pt(KE, 'fridge'), zE = 1.45, shX = FR[0], shY = FR[1] + 40;
  X.whip(c16, { dx: 150 });
  X.shot(KE, c16, END, { label: '17 gag: right next to his baby teeth (the shelf)', so: { pov: true }, people: [], cam: X.KC(c16, [[c16, shX, shY - 100, zE * 0.97], [END, shX, shY - 110, zE * 1.08]]),
    fore: [(g, tl, v, t) => B.shelfJars(g, shX, shY, 640, 22, 1, t)] });
  X.key(c16, END, 'jars', () => [shX - 320, shY - 260, shX + 320, shY + 40]);
  // ---------- plates: the ice-cream sign + sun window in the diner, the ER sign on the clinic walls; seats ----------
  regPlate(DN, (g, tl, v, so, t) => { B.iceSign(g, pt(DN, 'banner'), t); B.sunWindow(g, 1135, 615, 1620, 1225, t); (SE[DN] || []).forEach((f) => f()); });
  regPlate(CC, (g, tl, v, so, t) => { B.erSign(g, 840, 600, 0.8, t); (SE[CC] || []).forEach((f) => f()); });
  regPlate(KD, (g, tl, v, so, t) => { B.erSign(g, p8.hx + 1.0 * p8.r, p8.hy - 2.2 * p8.r, p8.r / 230, t); (SE[KD] || []).forEach((f) => f()); });
  for (const a of ANG) if (a !== DN && a !== CC && a !== KD) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done: <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['slammed', 'fingernail.', 'hot', 'runs', 'tub', 'slams', 'fingertips', 'ER,', 'throbs,', 'purple.', 'bone', 'cracked,', 'split', 'numbs', 'whole', 'stitches', 'mom', 'jar,', 'baby', 'teeth.'], yAt: () => 1480 });
  X.sf(0.2, 'thump', -8); X.sf(c3 - 0.1, 'whoosh', -12); X.sf(tSlams + 0.07, 'thump', -8); X.sf(c6 - 0.1, 'whoosh', -12); X.sf(tL4 + 0.4, 'heartbeat', -14);
  X.sf(tCrack, 'pop', -11); X.sf(tL7 - 0.1, 'whoosh', -12); X.sf(tGag, 'lowhit', -8); X.sf(tNext + 0.1, 'ding', -14);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [tL4, c8, 'ward']] });
}
