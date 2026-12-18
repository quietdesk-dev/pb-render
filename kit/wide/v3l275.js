// kit/wide/v3l275.js (W4k 12-18): s275 "What If You Carried All the Groceries at Once". From spec-skeleton.js (U1) + the proven patterns of v3l271 (er2_a propped bed,
// car_ps rider, car_d mom, kitchen2_i two-shot), v3l257 (bedUp: shoulders + both arms above the blanket, er2_w staff), v3l265 (clinic_c two-shot + tablet, yard_c),
// v3l272 (street_a hood), v3l244 (yard_b at the back door), v3l267 (kitchen2_b seat). Shot list: Videos\Powerbound\shorts-v3\READY-1218\s275-SHOTLIST.md.
// Real look: hero = guyB face (s1 skin, blonde quiff) in a coral tee (the bare upper arm shows the lump); mom = girlD (female cast) with the hero's skin + hair, adult size;
// doctor = docA; surgeon = docB in scrubs. The hurt arm is always his FRONT arm (F). Props on an arm follow the DRAWN arm (K1: armS / armE), bags hang from the live hands.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carDriver, carRider, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, headOf, joints, armE, armS } from './people.js';
import * as B from '../lib/boards275.js';
import { fist } from '../lib/boards264.js';
const ANG = ['yard_c', 'er2_a', 'car_d', 'car_ps', 'street_a', 'yard_b', 'living_b', 'clinic_c', 'er2_w', 'living_a', 'kitchen2_i'];
const X = await S0('s275-carried-every-bag', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = REAL_CAST.guyB, SK = HE.skin, HC = HE.hairCol, TOP = '#E8503A';
CAST.hero = { ...HE, kind: 'tee', top: TOP, pants: '#2A3A6A' };   // never change skin for a gag
CAST.mom = { ...REAL_CAST.girlD, skin: SK, hairCol: HC, hair: 'bob', kind: 'sweater', top: '#2EA8A0', pants: '#3A3F5A', s: 1.0 };
CAST.doc = { ...REAL_CAST.docA };
CAST.surg = { ...REAL_CAST.docB, kind: 'scrubs', top: '#3A7FD8', pants: '#2F68B8' };
// ---- acts (rig units; the rig faces +x) ----
const lowB = (P, dx = 14) => { const S = shoulderOf(P); reach(P, 'B', [S[0] + dx, S[1] + 56], 0.2); };
// carry275: standing, both forearms out in front at waist-chest height (bags hang off them), straining, swaying under the weight
ACTIONS.carry275 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), b = sin(t * 7);
  reach(P, 'F', [S[0] + 46, S[1] + 24 + 3 * b], 0.6); P.hF = 'fist'; reach(P, 'B', [S[0] + 36, S[1] + 28 + 3 * sin(t * 7 + 1.3)], 0.6); P.hB = 'fist';
  P.lean += -0.07 + 0.035 * sin(t * 3.3); P.head += 0.05 * sin(t * 4.6) - 0.03; P.ex = o.ex || 'worried'; P.mouth = 0.28 + 0.08 * sin(t * 5); P.mouthO = o.ex ? 0 : 1; return P; };
// bed275: propped up in the ER bed (bed rule: shoulders + both arms above the blanket), the wrapped front forearm out on the blanket; a wince
ACTIONS.bed275 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), br = sin(t * 2.2), w = max(0, sin(t * 2.6));
  P.lean += -0.06 + 0.03 * br; P.head += 0.06 + 0.08 * w; reach(P, 'F', [S[0] + 36, S[1] + 40 + 2 * br], 1.0); reach(P, 'B', [S[0] + 24, S[1] + 44 + 2 * br], 1.0); P.hF = P.hB = 'palm';
  P.ex = 'pain'; P.mouth = 0.1 + 0.15 * w; return P; };
// buried275: seated in the car, both hands hug the pile of bags on his lap, peeking over it
ACTIONS.buried275 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P); reach(P, 'F', [S[0] + 42, S[1] + 36 + 2 * sin(t * 3)], 0.4); P.hF = 'palm';
  reach(P, 'B', [S[0] + 32, S[1] + 40], 0.4); P.hB = 'palm'; P.head += 0.04 * sin(t * 2.4) - 0.04; P.ex = 'worried'; P.mouth = 0.05; return P; };
// load275 {beats}: standing behind the hood, both forearms out; on each beat a bag lands on an arm and the arms dip with the weight
ACTIONS.load275 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P); let d = 0; (o.beats || []).forEach((b) => { d += max(0, sin(cl((t - b) / 0.3) * PI)); });
  const n = (o.beats || []).filter((b) => t > b).length; reach(P, 'F', [S[0] + 46, S[1] + 22 + 2 * n + 7 * d], 0.6); P.hF = 'fist'; reach(P, 'B', [S[0] + 36, S[1] + 26 + 2 * n + 7 * d], 0.6); P.hB = 'fist';
  P.lean += -0.03 * n / 4 + 0.02 * sin(t * 4); P.head += 0.05 * d - 0.02; P.ex = 'determined'; P.mouth = 0.08 + 0.12 * d; return P; };
// jerk275 {slip, jerk}: loaded at the door; the case slips (scared), then the front arm JERKS up and out in front (never across the face); pain
ACTIONS.jerk275 = (t, o = {}) => { const P = ACTIONS.carry275(t, { ex: 'determined' }), S = shoulderOf(P), sl = ss((t - (o.slip ?? 0)) / 0.15), k = ss((t - (o.jerk ?? 0.6)) / 0.12);
  if (k > 0) { reach(P, 'F', [S[0] + lerp(46, 58, k), S[1] + lerp(24, -22, k)], lerp(0.6, -0.8, k)); P.hF = 'open'; }
  P.lean += 0.05 * sl - 0.08 * k; P.head += -0.06 * k + 0.04 * sin(t * 9) * k; P.ex = k > 0.3 ? 'pain' : sl > 0.3 ? 'scared' : 'determined'; P.mouth = k > 0.3 ? 0.45 : 0.1 + 0.3 * sl; P.mouthO = k > 0.3 ? 1 : 0; return P; };
// stare275 {at}: standing behind the couch, the front arm hangs, he looks down at his upper arm; at o.at the lump rolls up: shocked
ACTIONS.stare275 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss((t - (o.at ?? 1)) / 0.3); reach(P, 'F', [S[0] + 20, S[1] + 58], 0.2); P.hF = 'open'; lowB(P, 10);
  P.head += 0.2 + 0.03 * sin(t * 2) - 0.08 * k; P.lean += -0.04 * k; P.ex = k > 0.4 ? 'shocked' : 'worried'; P.mouth = 0.05 + 0.4 * k; P.mouthO = k > 0.4 ? 1 : 0; return P; };
// exam275: on the exam table, worried, hands on his knees
ACTIONS.exam275 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1, swing: 0.02 }), S = shoulderOf(P);
  P.head += -0.02 + 0.06 * sin(t * 4); reach(P, 'F', [S[0] + 30, S[1] + 58], 0.3); P.hF = 'palm'; reach(P, 'B', [S[0] + 22, S[1] + 60], 0.3); P.hB = 'palm'; P.ex = 'worried'; P.mouth = 0.2; P.mouthO = 1; return P; };
// tab275 (the doctor, v3l265 tab265): seated on the stool, the front fist holds the tablet up at chest height toward the patient; talking
ACTIONS.tab275 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1 }), S = shoulderOf(P), k = ss((t - 0.05) / 0.3);
  P.head += 0.08 * sin(t * 3.4); P.lean += 0.04 * sin(t * 2.6); reach(P, 'F', [S[0] + lerp(30, 40, k) + 5 * sin(t * 4.5), S[1] + lerp(56, 30, k) + 5 * sin(t * 3)], lerp(0.3, -0.4, k)); P.hF = 'fist';
  reach(P, 'B', [S[0] + 22, S[1] + 58], 0.3); P.hB = 'palm'; P.ex = 'calm'; P.mouth = 0.12 + 0.2 * max(0, sin(t * 11)); return P; };
// surg275: the surgeon, standing, the front fist holds the needle holder up at chest height, a calm nod
ACTIONS.surg275 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss(t / 0.35); reach(P, 'F', [S[0] + 34, S[1] + lerp(46, 18, k)], lerp(0.3, -0.6, k)); P.hF = 'fist'; lowB(P);
  P.head += 0.05 * sin(t * 3.5); P.ex = 'determined'; P.mouth = 0.05; return P; };
// sling275: seated at the table, the front forearm across his belly (in the sling), the back palm on the table; a glum sigh
ACTIONS.sling275 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), b = sin(t * 1.8); reach(P, 'F', [S[0] + 24, S[1] + 32], 0.9); P.hF = 'open';
  reach(P, 'B', [S[0] + 22, S[1] + 58], 0.3); P.hB = 'palm'; P.lean += 0.03 * b; P.head += 0.1 + 0.04 * b; P.ex = 'sad'; P.mouth = 0.05; return P; };
// show275 (mom): standing behind the island, both fists hold the open egg carton up at chest height, beaming, a proud little bounce
ACTIONS.show275 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), b = 3 * sin(t * 6), k = ss(t / 0.3); reach(P, 'F', [S[0] + 46, S[1] + lerp(52, 30, k) + b], 0.2); P.hF = 'fist';
  reach(P, 'B', [S[0] + 40, S[1] + lerp(54, 32, k) + b], 0.2); P.hB = 'fist'; P.head += 0.05 * sin(t * 4); P.ex = 'happy'; P.mouth = 0.15 + 0.25 * max(0, sin(t * 10)); return P; };
// dead275 {at}: standing in the sling, a flat deadpan stare; at o.at an eye-twitch head shake
ACTIONS.dead275 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss((t - (o.at ?? 1)) / 0.15); reach(P, 'F', [S[0] + 24, S[1] + 32], 0.9); P.hF = 'open'; lowB(P, 10);
  P.head += 0.03 * sin(t * 1.4) + 0.05 * sin(t * 30) * k * (1 - ss((t - (o.at ?? 1) - 0.4) / 0.2)); P.ex = 'flat'; P.mouth = 0.02; return P; };
export default function spec() {
  const { w } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const propped = (ang, who, act, o, f = 1, dy = 1.05) => { const p0 = X.place(ang, 'head', who, act, o, 0.25, f), hd = pt(ang, 'head'); return X.place(ang, [hd[0] - 0.4 * p0.r * f, hd[1] - dy * p0.r, ppm(ang, 'head')], who, act, o, 0.25, f); };
  const jW = (p, act, o, t0, n = 'CF') => (t) => X.jointAt(p, act, t - t0, o, n);
  const scr = (p, Q) => [p.x + Q[0] * p.sc * p.f, p.y + Q[1] * p.sc];
  // the DRAWN arm (K1): shoulder + elbow of side sd, screen px
  const arm = (p, who, act, o, T, sd = 'F') => { const P = ACTIONS[act](T, o), J = joints(P), C = CAST[who]; return { S: scr(p, armS(J, P, C, sd)), E: scr(p, armE(J, P, C, sd)), W: scr(p, J['W' + sd]), H: scr(p, J['C' + sd]), N: scr(p, [lerp(J.S[0], J.Hd[0], 0.32), lerp(J.S[1], J.Hd[1], 0.32)]) }; };
  // bags hanging off a forearm (elbow -> hand): hooks at fractions fs, the last one gripped in the fist
  const bagsOn = (A, r, fs, cols, t, s = 1.9, off = 0) => fs.forEach((f, i) => { const x = lerp(A.E[0], A.H[0], f), y = lerp(A.E[1], A.H[1], f) + 0.06 * r; B.groceryBag(g_, x, y, s * r / 100, cols[i % cols.length], (i + off) % 4, 0.07 * sin(t * 5 + i * 1.7)); });
  let g_ = null;
  const bagsBoth = (p, who, act, o, t0, nF, nB, s = 1.9) => (g, tl, v, t) => { g_ = g; const T = t - t0, F = arm(p, who, act, o, T, 'F'), Bk = arm(p, who, act, o, T, 'B');
    bagsOn(Bk, p.r, [0.35, 0.7, 0.98].slice(3 - nB), B.BAGC.slice(4), t, s, 2); bagsOn(F, p.r, [0.3, 0.55, 0.78, 0.98].slice(4 - nF), B.BAGC, t, s, 0); fist(g, F.H[0], F.H[1], p.r, SK); };
  // ---- word times (exact cloud words; every cut on a word) ----
  const c1 = w(1, 'needed') - 0.05, c2 = w(2, 'after') - 0.05, c3 = w(2, 'car') - 0.05, c4 = w(3, 'he') - 0.05, c5 = w(3, 'hooks') - 0.05, c6 = w(4, 'at') - 0.05, c7 = w(4, 'slips') - 0.05;
  const c8 = w(5, 'something') - 0.05, c9 = w(5, 'rubber') - 0.05, c10 = w(6, 'lump') - 0.05, c11 = w(7, 'the') - 0.05, c12 = w(7, 'tore') - 0.05, c13 = w(8, 'a') - 0.05, c14 = w(8, 'sews') - 0.05;
  const c15 = w(9, 'back') - 0.05, tGag = w(9, 'shows') - 0.05, tNot = w(9, 'not');
  // ---------- V1 FRAME 0 "This guy carried every bag at once and" (yard_c garden, standing): bags hang off both forearms, he sways under the weight ----------
  const YC = 'yard_c', o1 = {}, p1 = standOn(X, YC, 'bed', 'hero', 'carry275', o1, 1), z1 = X.headZ(p1, 400), T1 = -0.4;
  X.shot(YC, 0, c1, { label: '1 he carries every bag at once (frame 0)', cam: X.KC(0, [[0, p1.hx + 0.5 * p1.r, p1.hy + 130 / z1, z1 * 0.97], [c1, p1.hx + 0.5 * p1.r, p1.hy + 120 / z1, z1 * 1.05]]),
    people: [{ ...X.who('me', p1, [[T1, 'carry275', o1]]), yaw: 0.35 }], fore: [layer(YC, 'bed'), bagsBoth(p1, 'hero', 'carry275', o1, T1, 4, 3, 2.1)] });
  // ---------- V2 "needed surgery. Here's why." (er2_a flash-forward): propped up in the ER bed, the elbow wrapped, a wince ----------
  const EA = 'er2_a', o2 = { seated: 1 }, p2 = propped(EA, 'hero', 'bed275', o2, 1, 1.7), z2 = X.headZ(p2, 400); sit(EA, { p: p2, act: 'bed275', o: o2 });
  X.whip(c1, { dx: 150 });
  X.shot(EA, c1, c2, { label: '2 needed surgery (ER bed, elbow wrapped)', cam: X.KC(c1, [[c1, p2.hx + 0.1 * p2.r, p2.hy + 1.4 * p2.r, z2 * 0.96], [c2, p2.hx + 0.2 * p2.r, p2.hy + 1.35 * p2.r, z2 * 1.05]]),
    people: [{ ...X.who('me', p2, [[c1, 'bed275', o2]], { clipBelow: p2.hy + 3.3 * p2.r }), yaw: 0.5 }],
    fore: [layer(EA, 'blanket'), layer(EA, 'rails'), (g, tl, v, t) => { const A = arm(p2, 'hero', 'bed275', o2, t - c1, 'F'); B.wrap(g, A.E, A.W, p2.r); }] });
  // ---------- V3 "After a big shopping trip, the" (car_d): mom drives home, happy ----------
  const CD = 'car_d', qD = sit(CD, carDriver(X, CD, 'mom', -1, { steer: 0.2, ex: 'happy' })), pD = qD.p, zD = X.headZ(pD, 410);
  X.whip(c2, { dx: -150 });
  X.shot(CD, c2, c3, { label: '3 after a big shopping trip: mom drives', cam: X.KC(c2, [[c2, pD.hx, pD.hy + 0.25 * pD.r, zD * 0.97], [c3, pD.hx, pD.hy + 0.2 * pD.r, zD * 1.05]]),
    people: [X.who('mom', pD, [[c2 - 1, qD.act, qD.o]])], fore: [layer(CD, 'dash')] });
  // ---------- V4 "car is packed with groceries." (car_ps): he sits buried under a pile of bags on his lap, the EGG CARTON on top (the setup) ----------
  const CS = 'car_ps', o4 = {}, q4 = sit(CS, carRider(X, CS, 'hero', -1, 'buried275', o4)), p4 = q4.p, z4 = X.headZ(p4, 420), T4 = c3 - 0.5;
  const pile = (t) => { const Hp = X.jointAt(p4, 'buried275', 0, o4, 'H'), r = p4.r; return [Hp[0] + p4.f * 0.75 * r, Hp[1] + 0.1 * r]; };
  X.whip(c3, { dx: 150 });
  X.shot(CS, c3, c4, { label: '4 the car is packed: buried under bags, eggs on top', cam: X.KC(c3, [[c3, p4.hx + 0.8 * p4.r * p4.f, p4.hy + 1.4 * p4.r, z4 * 0.97], [c4, p4.hx + 0.8 * p4.r * p4.f, p4.hy + 1.35 * p4.r, z4 * 1.05]]),
    people: [X.who('me', p4, [[T4, 'buried275', o4]])], fore: [(g, tl, v, t) => { const [x, y] = pile(t), r = p4.r, s = 2.4 * r / 100;
      B.groceryBag(g, x + 0.65 * r * p4.f, y - 2.4 * r, s, B.BAGC[1], 1, 0.02 * sin(t * 3)); B.groceryBag(g, x - 0.45 * r * p4.f, y - 2.55 * r, s, B.BAGC[3], 0, -0.02 * sin(t * 3 + 1)); B.groceryBag(g, x + 0.1 * r * p4.f, y - 2.1 * r, s, B.BAGC[0], 2, 0);
      const h1 = X.jointAt(p4, 'buried275', t - T4, o4, 'CF'), h2 = X.jointAt(p4, 'buried275', t - T4, o4, 'CB'); fist(g, h1[0], h1[1], r, SK); fist(g, h2[0], h2[1], r, SK);
      B.eggCarton(g, x + 0.1 * r * p4.f, y - 2.05 * r + 0.03 * r * sin(t * 6), 1.9 * r, 0, 0, t); }] });
  X.key(c3, c4, 'eggs', () => { const [x, y] = pile(c3), r = p4.r; return [x + 0.1 * r * p4.f - 0.95 * r, y - 2.7 * r, x + 0.1 * r * p4.f + 0.95 * r, y - 2.05 * r]; });
  // ---------- V5 [board] "He won't make two trips, so" (the driveway from above: TRIP 2 stamped out) ----------
  X.whip(c4, { zoom: 0.16 });
  X.board(B.tripsBoard, c4, c5, { label: '5 board: no second trip', bg: '#3FB84A', diagram: false, o: { x: w(3, 'two') - c4 + 0.15 }, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 930, 1.06]], false) });
  // ---------- V6 "he hooks every bag on his arms." (street_a, behind the hood): bag after bag lands on his forearms, on 'hooks', 'every', 'bag', 'arms' ----------
  const SA = 'street_a', BE = [w(3, 'hooks'), w(3, 'every'), w(3, 'bag'), w(3, 'arms')].map((x) => x - c5 + 0.05), o6 = { beats: BE }, p6 = standOn(X, SA, 'hood', 'hero', 'load275', o6, 1), z6 = X.headZ(p6, 430);
  const drop = (t, b) => 0.5 * p6.r * (1 - ss((t - b) / 0.2));
  X.whip(c5, { dx: -150 });
  X.shot(SA, c5, c6, { label: '6 he hooks every bag on his arms (street, by the car)', cam: X.KC(c5, [[c5, p6.hx + 0.4 * p6.r, p6.hy + 160 / z6, z6 * 0.97], [c6, p6.hx + 0.4 * p6.r, p6.hy + 150 / z6, z6 * 1.05]]),
    people: [{ ...X.who('me', p6, [[c5, 'load275', o6]]), yaw: 0.3 }], fore: [(g, tl, v, t) => { const T = t - c5, r = p6.r, s = 1.8 * r / 100, F = arm(p6, 'hero', 'load275', o6, T, 'F'), Bk = arm(p6, 'hero', 'load275', o6, T, 'B');
      [[Bk, 0.4, -9], [Bk, 0.75, BE[1]], [F, 0.35, -9], [F, 0.6, BE[0]], [F, 0.82, BE[2]], [Bk, 0.98, BE[3]], [F, 0.98, BE[3]]].forEach(([A, f, b], i) => { if (T < b) return; const x = lerp(A.E[0], A.H[0], f), y = lerp(A.E[1], A.H[1], f) + 0.06 * r - drop(T, b);
        B.groceryBag(g, x, y, s, B.BAGC[(i * 3) % 8], i % 4, 0.08 * sin(t * 6 + i)); }); fist(g, F.H[0], F.H[1], r, SK); }, layer(SA, 'car')] });
  // ---------- V7 [board] "At the back door, the case of water" (insert at the red back door: the case teeters on top of the stack) ----------
  X.whip(c6, { dx: 150 });
  X.board(B.caseBoard, c6, c7, { label: '7 board: the water case teeters at the back door', bg: '#4F74D8', diagram: false, o: { skin: SK, sleeve: TOP }, cam: X.KC(c6, [[c6, 540, 960, 1.0], [c7, 540, 930, 1.06]], false) });
  // ---------- V8 "slips, and he jerks his arm up." (yard_b, at the back door): the case slides off and drops, the front arm jerks up, its bags fall ----------
  const YB = 'yard_b', o8 = { slip: w(4, 'slips') - c7 + 0.05, jerk: w(4, 'jerks') - c7 + 0.05 }, p8 = X.place(YB, [0.74, 0.9, 2.6], 'hero', 'jerk275', o8, 0.25, 1), z8 = X.headZ(p8, 420), r8 = p8.r;
  const caseAt = (T) => { const A = arm(p8, 'hero', 'jerk275', o8, min(T, o8.slip), 'F'), Bk = arm(p8, 'hero', 'jerk275', o8, min(T, o8.slip), 'B'), x0 = (A.H[0] + Bk.H[0]) / 2 - 0.2 * r8, y0 = (A.H[1] + Bk.H[1]) / 2 - 0.55 * r8, u = max(0, T - o8.slip);
    return [x0 + 1.3 * r8 * u, y0 + 9 * r8 * u * u, 0.9 * u]; };
  X.whip(c7, { dx: -150 });
  X.shot(YB, c7, c8, { label: '8 the case slips, he jerks his arm up (back door)', cam: X.KC(c7, [[c7, p8.hx + 0.7 * r8, p8.hy + 1.8 * r8, z8 * 0.97], [c8, p8.hx + 0.7 * r8, p8.hy + 1.75 * r8, z8 * 1.05]]),
    people: [X.who('me', p8, [[c7, 'jerk275', o8]], { clipBelow: p8.hy + 3.4 * r8 })], fore: [(g, tl, v, t) => { const T = t - c7, s = 1.8 * r8 / 100, Bk = arm(p8, 'hero', 'jerk275', o8, T, 'B'), F = arm(p8, 'hero', 'jerk275', o8, T, 'F'), Fj = arm(p8, 'hero', 'jerk275', o8, o8.jerk, 'F');
      [0.4, 0.75, 0.98].forEach((f, i) => B.groceryBag(g, lerp(Bk.E[0], Bk.H[0], f), lerp(Bk.E[1], Bk.H[1], f) + 0.06 * r8, s, B.BAGC[4 + i], i + 1, 0.08 * sin(t * 6 + i)));
      [0.35, 0.65, 0.95].forEach((f, i) => { const u = max(0, T - o8.jerk), A = u > 0 ? Fj : F; B.groceryBag(g, lerp(A.E[0], A.H[0], f) + 0.6 * r8 * u, lerp(A.E[1], A.H[1], f) + 0.06 * r8 + 10 * r8 * u * u, s, B.BAGC[i], i, 0.08 * sin(t * 6 + i) + 1.5 * u); });
      const C = caseAt(T); B.waterCase(g, C[0], C[1], 2.0 * r8, C[2]); }, layer(YB, 'grill'), (g, tl, v, t) => { const k = ss((t - c7 - o8.jerk) / 0.06) * (1 - ss((t - c7 - o8.jerk - 0.3) / 0.3)); if (k > 0) { const A = arm(p8, 'hero', 'jerk275', o8, t - c7, 'F'); glow(g, A.E[0], A.E[1], 0.9 * r8, 'rgba(255,230,120,0.95)', 0.7 * k); } }] });
  X.key(c7, w(4, 'slips') + 0.3, 'case', (t) => { const C = caseAt((t ?? c7) - c7); return [C[0] - r8, C[1] - 0.6 * r8, C[0] + r8, C[1] + 0.6 * r8]; });
  X.shake(w(4, 'jerks') + 0.05, 14, 0.3);
  // ---------- V9 [board] "Something in his elbow snaps" (the cutaway: the tendon stretches like a rubber band, SNAPS on 'snaps') ----------
  X.whip(c8, { zoom: 0.16 });
  X.board(B.elbowBoard, c8, c9, { label: '9 board: the elbow tendon snaps', bg: '#7A2A8A', o: { mode: 'snap', at: w(5, 'snaps') - c8 }, cam: X.KC(c8, [[c8, 540, 960, 1.0], [c9, 540, 990, 1.06]], false) });
  // ---------- V10 "like a rubber band. His bicep rolls up into a" (living_b, behind the couch): he stares at his upper arm; the lump rises on 'rolls' ----------
  const LB = 'living_b', o10 = { at: w(6, 'rolls') - c9 }, p10 = standOn(X, LB, 'behind', 'hero', 'stare275', o10, 1), z10 = X.headZ(p10, 440);
  X.whip(c9, { dx: 150 });
  X.shot(LB, c9, c10, { label: '10 his bicep rolls up into a lump (living room)', cam: X.KC(c9, [[c9, p10.hx + 0.3 * p10.r, p10.hy + 110 / z10, z10 * 0.97], [c10, p10.hx + 0.3 * p10.r, p10.hy + 100 / z10, z10 * 1.05]]),
    people: [{ ...X.who('me', p10, [[c9, 'stare275', o10]]), yaw: 0.45 }], fore: [layer(LB, 'couch')] });
  X.tops(c9, c10, [(g, a, b, t) => { const A = arm(p10, 'hero', 'stare275', o10, t - c9, 'F'), k = ss((t - c9 - o10.at) / 0.35); B.lump(g, lerp(A.S[0], A.E[0], 0.42) + 0.12 * p10.r, lerp(A.S[1], A.E[1], 0.42), p10.r, k * (1 + 0.06 * sin(t * 14)), SK); }]);
  // ---------- V11 [board] "lump near his shoulder." (close on his upper arm: the bicep balls up near the shoulder) ----------
  X.whip(c10, { zoom: 0.16 });
  X.board(B.lumpBoard, c10, c11, { label: '11 board: the lump near his shoulder', bg: '#7A4AC8', diagram: false, o: { skin: SK, sleeve: TOP, at: 0.05 }, cam: X.KC(c10, [[c10, 540, 960, 1.0], [c11, 540, 930, 1.06]], false) });
  // ---------- V12 "The doctor says the tendon" (clinic_c two-shot): the doctor holds up a tablet (an arm, the elbow ringed); he sits worried on the exam table ----------
  const KC_ = 'clinic_c', q12 = seated(KC_, 'patHip', 'hero', 'exam275', { dangle: 1 }, 1), q12d = seated(KC_, 'docHip', 'doc', 'tab275', { dangle: 1 }, -1), pP = q12.p, pDc = q12d.p;
  const z12 = X.headZ(pP, 300), cx12 = (pP.hx - pP.r + pDc.hx + pDc.r) / 2, cy12 = (pP.hy + pDc.hy) / 2 + 1.0 * pP.r, hT = jW(pDc, 'tab275', q12d.o, c11), sT = 0.95 * pDc.r / 120;
  X.whip(c11, { dx: -150 });
  X.shot(KC_, c11, c12, { label: '12 the doctor explains (tablet)', cam: X.KC(c11, [[c11, cx12, cy12, z12 * 0.97], [c12, cx12, cy12, z12 * 1.04]]),
    people: [{ ...X.who('me', pP, [[c11, 'exam275', q12.o]]), yaw: 0.5 }, { ...X.who('doc', pDc, [[c11, 'tab275', q12d.o]]), yaw: 0.5 }],
    fore: [(g, tl, v, t) => { const h = hT(t); B.tabletArm(g, h[0] + pDc.f * 0.1 * pDc.r, h[1] + 0.15 * pDc.r, sT, t); fist(g, h[0], h[1], pDc.r, CAST.doc.skin); }] });
  X.key(c11 + 0.3, c12, 'tablet', (t) => { const h = hT(t ?? c11 + 0.3), x = h[0] + pDc.f * 0.1 * pDc.r, y = h[1] + 0.15 * pDc.r; return [x - 120 * sT, y - 170 * sT, x + 120 * sT, y + 6 * sT]; });
  // ---------- V13 [board] "tore right off the bone." (the cutaway: the tendon end hangs free, the muscle balled up, a red ring on the bone) ----------
  X.whip(c12, { zoom: 0.16 });
  X.board(B.elbowBoard, c12, c13, { label: '13 board: the tendon tore off the bone', bg: '#7A2A8A', o: { mode: 'torn' }, cam: X.KC(c12, [[c12, 540, 990, 1.0], [c13, 540, 950, 1.07]], false) });
  // ---------- V14 "A few days later, a surgeon" (er2_w): the surgeon in scrubs holds up the needle holder, ready ----------
  const EW = 'er2_w', pS = X.place(EW, 'nurse', 'surg', 'surg275', {}, 0.25, -1), zS = X.headZ(pS, 380), hS = jW(pS, 'surg275', {}, c13), sN = pS.r / 60;
  X.whip(c13, { dx: 150 });
  X.shot(EW, c13, c14, { label: '14 a few days later: the surgeon', cam: X.KC(c13, [[c13, pS.hx - 0.4 * pS.r, pS.hy + 1.0 * pS.r, zS * 0.96], [c14, pS.hx - 0.4 * pS.r, pS.hy + 0.95 * pS.r, zS * 1.04]]),
    people: [X.who('surg', pS, [[c13, 'surg275', {}]], { clipBelow: pS.hy + 3.45 * pS.r })], fore: [layer(EW, 'mid'), (g, tl, v, t) => { const h = hS(t); B.needleHolder(g, h[0], h[1] - 0.05 * pS.r, sN, t); fist(g, h[0], h[1], pS.r, CAST.surg.skin); }] });
  X.key(c13, c14, 'needle', (t) => { const h = hS(t ?? c13); return [h[0] - 25 * sN, h[1] - 95 * sN, h[0] + 45 * sN, h[1] + 30 * sN]; });
  // ---------- V15 [board] "sews it back on." (the cutaway: needle + thread pull the tendon back onto the bone) ----------
  X.whip(c14, { zoom: 0.16 });
  X.board(B.elbowBoard, c14, c15, { label: '15 board: the surgeon sews it back on', bg: '#7A2A8A', o: { mode: 'sew' }, cam: X.KC(c14, [[c14, 540, 960, 1.0], [c15, 540, 930, 1.06]], false) });
  // ---------- V16 "Back home in a sling, his mom" (living_a, seated on the couch): the arm in a blue sling, glum ----------
  const K2 = 'living_a', q16 = seated(K2, 'couchHip', 'hero', 'sling275', {}, 1), p16 = q16.p, z16 = X.headZ(p16, 430);
  const slingOn = (p, act, o, t0) => (g, a, b, t) => { const A = arm(p, 'hero', act, o, t - t0, 'F'); B.sling(g, A.N, A.E, A.W, p.r); };
  X.whip(c15, { dx: -150 });
  X.shot(K2, c15, tGag, { label: '16 back home in a sling', cam: X.KC(c15, [[c15, p16.hx + 0.3 * p16.r, p16.hy + 90 / z16, z16 * 0.97], [tGag, p16.hx + 0.3 * p16.r, p16.hy + 80 / z16, z16 * 1.05]]),
    people: [{ ...X.who('me', p16, [[c15, 'sling275', q16.o]]), yaw: 0.3 }], fore: [layer(K2, 'table')] });
  X.tops(c15, tGag, [slingOn(p16, 'sling275', q16.o, c15)]);
  // ---------- V17 THE GAG, HARD CUT (music stops) "shows him the eggs. Not one cracked." (kitchen2_i two-shot): mom holds up the OPEN carton, beaming; he stares in his sling ----------
  const KI = 'kitchen2_i', clipK = pt(KI, 'islandBack')[1] - 4, ppK = ppm(KI, 'islandHead'), hK0 = X.place(KI, 'islandHead', 'hero', 'dead275', {}, 0.25, -1);
  const o17 = { at: tNot - tGag }, hK = X.place(KI, [hK0.hx, clipK - 3.1 * hK0.r, ppK], 'hero', 'dead275', o17, 0.25, -1);
  const m0 = X.place(KI, 'islandHead', 'mom', 'show275', {}, 0.25, 1), mm = X.place(KI, [hK.hx - 2.8 * hK.r, clipK - 3.0 * m0.r, ppK], 'mom', 'show275', {}, 0.25, 1);
  const L17 = mm.hx - 1.8 * mm.r, R17 = hK.hx + 2.0 * hK.r, z17 = min(X.headZ(hK, 420), 1000 / (R17 - L17)), cx17 = (L17 + R17) / 2, cy17 = (hK.hy + mm.hy) / 2 + 0.8 * hK.r;
  const cart = (t) => { const a = X.jointAt(mm, 'show275', t - tGag, {}, 'CF'), b = X.jointAt(mm, 'show275', t - tGag, {}, 'CB'); return [(a[0] + b[0]) / 2, max(a[1], b[1]) + 0.1 * mm.r, a, b]; };
  X.shot(KI, tGag, END, { label: '17 gag: mom shows him the eggs, not one cracked', cam: X.KC(tGag, [[tGag, cx17, cy17, z17 * 0.98], [END, cx17, cy17 - 6, z17 * 1.04]]),
    people: [{ ...X.who('mom', mm, [[tGag, 'show275', {}]], { clipBelow: clipK }), yaw: 0.8 }, { ...X.who('me', hK, [[tGag, 'dead275', o17]], { clipBelow: clipK }), yaw: 0.45 }],
    fore: [layer(KI, 'island'), (g, tl, v, t) => { const [x, y, a, b] = cart(t); B.eggCarton(g, x, y, 2.8 * mm.r, ss((t - tGag) / 0.3), ss((t - tNot + 0.05) / 0.25), t); fist(g, a[0], a[1], mm.r, SK); fist(g, b[0], b[1], mm.r, SK); }] });
  X.tops(tGag, END, [slingOn(hK, 'dead275', o17, tGag)]);
  X.key(tGag, END, 'eggs', (t) => { const [x, y] = cart(t ?? tGag), W = 2.8 * mm.r; return [x - W / 2, y - 0.6 * W, x + W / 2, y]; });
  // ---------- plates: seats ----------
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done: <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['carried', 'every', 'bag', 'surgery', 'shopping', 'groceries', 'two', 'trips', 'hooks', 'arms', 'back', 'door', 'water', 'slips', 'jerks', 'elbow', 'snaps', 'rubber', 'band', 'bicep', 'lump', 'shoulder', 'doctor', 'tendon', 'tore', 'bone', 'surgeon', 'sews', 'sling', 'mom', 'eggs', 'cracked'], yAt: () => 1480 });
  X.sf(c1 - 0.1, 'whoosh', -12); X.sf(w(3, 'two') + 0.2, 'pop', -13); X.sf(w(4, 'jerks') + 0.05, 'thump', -8); X.sf(w(5, 'snaps') + 0.02, 'crack', -9);
  X.sf(c9 - 0.1, 'whoosh', -12); X.sf(w(6, 'rolls') + 0.1, 'boing', -14); X.sf(c13 - 0.1, 'whoosh', -12); X.sf(tGag, 'lowhit', -9); X.sf(tNot + 0.02, 'ding', -14);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[c1, c2, 'ward'], [c13, c14, 'ward']] });
}
