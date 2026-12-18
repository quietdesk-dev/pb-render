// kit/wide/v3l272.js (W4h 12-18): s272 "What If You Leaned Back in Your Chair". From spec-skeleton.js (U1) + the proven patterns of v3l270 (class_a teacher,
// clinic_c standing flash-forward, clinic_a patHip, kitchen_w seat, car_d mom, class_orb desk), v3l267 (street_w_walk tracked walk, street_a hood), v3l265 (street_c walk spot),
// v3l261 (cutaway bubble, bed), v3l271 (car_p rider). Shot list: Videos\Powerbound\shorts-v3\READY-1218\s272-SHOTLIST.md (W4d draft, re-cut by W4h: no same pose back to back).
// Real look: hero = guyB (s1 skin, blond quiff) in a raspberry tee; mom = girlD with the hero's skin + hair (family), adult; friend = guyE without the goatee; teacher = girlA in a blazer
// + glasses (adult, not family); doctor docA. The chair tip is drawn (chair272 in the rig's back layer, rotating about its back legs); the floor hit is the line-3 board.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carDriver, carRider, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, headOf, SEAT_U } from './people.js';
import * as B from '../lib/boards272.js';
const ANG = ['class_b', 'clinic_c', 'class_a', 'class_orb', 'street_w_walk', 'street_a', 'street_c', 'kitchen_w', 'car_d', 'car_p', 'clinic_b', 'clinic_a', 'bed_teen_b_dark', 'diner2_a'];
const X = await S0('s272-tipped-chair-back', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HB = REAL_CAST.guyB, SK = HB.skin, HC = HB.hairCol, TOP = '#E83A6A';
CAST.hero = { ...HB, kind: 'tee', top: TOP, pants: '#2F4C82' };   // never change skin for a gag
CAST.mom = { ...REAL_CAST.girlD, skin: SK, hairCol: HC, hair: 'long', kind: 'sweater', top: '#2E9E8A', pants: '#3A3F5A', s: 1.03 };   // family: same skin + hair; adult
CAST.pal = { ...REAL_CAST.guyE, beard: undefined, kind: 'tee', top: '#F2B233', pants: '#24262E' };
CAST.teach = { ...REAL_CAST.girlA, glasses: '#2A2A30', hair: 'bun', blush: 0, kind: 'blazer', top: '#6A3AC8', inner: '#F6E7D8', pants: '#2A2E3A', s: 1.02 };
CAST.doc = { ...REAL_CAST.docA };
// ---- helpers (rig units) ----
const lowB = (P, dx = 14) => { const S = shoulderOf(P); reach(P, 'B', [S[0] + dx, S[1] + 56], 0.2); };
// tilt the whole seated body + a drawn school chair about the chair's back-leg foot by th (rad, < 0 = back)
const tilt = (P, th) => { const pv = [-15, 0]; P.lean += th;   // the hip stays on its seat (SEAT check); only the torso + the drawn chair tip
  P.back.push((g) => { g.save(); g.translate(pv[0], pv[1]); g.rotate(th); g.translate(-pv[0], -pv[1]); B.chair272(g, SEAT_U + 2); g.restore(); }); };
// tip272 {slip, ty}: seated, rocked back on two chair legs, a grin, the front hand on the desk edge; at o.slip the chair goes: arms flail forward, shocked
ACTIONS.tip272 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), sl = o.slip ?? 9, k = ss((t - sl) / 0.3), w = sin(t * 5);
  tilt(P, -0.5 - 0.08 * w * (1 - k) - 0.45 * k); const S = shoulderOf(P), f = sin(t * 17) * k;
  reach(P, 'F', [S[0] + lerp(40, 46, k), S[1] + lerp(14 + 4 * w, -18 + 6 * f, k)], lerp(0.2, -0.6, k)); P.hF = 'open';
  reach(P, 'B', [S[0] + lerp(22, 38, k), S[1] + lerp(24 - 4 * w, -10 - 6 * f, k)], lerp(0.2, -0.5, k)); P.hB = 'open';
  P.head += 0.12 * (1 - k) + 0.22 * k; P.ex = k > 0.3 ? 'shocked' : 'happy'; P.mouth = k > 0.3 ? 0.55 : 0.25; P.mouthO = k > 0.3 ? 1 : 0; return P; };
// rock272 {ty}: seated at his desk, rocking back on two legs, the front hand on the desk edge, the back hand low on the seat, a cocky grin
ACTIONS.rock272 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), r = 0.5 + 0.5 * sin(t * 4.2); tilt(P, -0.18 - 0.36 * r); const S = shoulderOf(P);
  reach(P, 'F', [S[0] + 42, S[1] + 30 - 10 * r], 0.3); P.hF = 'open'; reach(P, 'B', [S[0] + 26, S[1] + 40 - 8 * r], 0.3); P.hB = 'open';
  P.head += 0.1 - 0.08 * r; P.ex = 'happy'; P.mouth = 0.25; return P; };
// ice272: standing (flash-forward), the back hand holds the ice pack on the BACK of his head, dazed sway, the front hand low
ACTIONS.ice272 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), H = headOf(P), b = sin(t * 2.6);
  P.lean += 0.04 * b; P.head += 0.08 * sin(t * 1.9); reach(P, 'B', [H[0] - 16, H[1] + 6], 1.9); P.hB = 'grip'; reach(P, 'F', [S[0] + 18, S[1] + 60], 0.2); P.hF = 'open';
  P.ex = 'dizzy'; P.mouth = 0.15; return P; };
// gasp272: the teacher, standing: both hands come up at shoulder height, palms out, mouth open, looking down at the floor
ACTIONS.gasp272 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss((t - 0.05) / 0.25), b = sin(t * 7);
  reach(P, 'F', [S[0] + lerp(20, 36, k), S[1] + lerp(56, 4, k) + 2 * b], lerp(0.3, -1.2, k)); P.hF = 'open'; reach(P, 'B', [S[0] + lerp(14, 26, k), S[1] + lerp(58, 8, k) + 2 * b], lerp(0.3, -1.2, k)); P.hB = 'open';
  P.lean += 0.05 * k; P.head = 0.16 * k; P.ex = 'shocked'; P.mouth = 0.5 * k; P.mouthO = 1; return P; };
// dazed272 {ty}: seated back at his desk after the fall, both palms flat on the desk, swaying, dizzy eyes
ACTIONS.dazed272 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), b = sin(t * 3.1), ty = o.ty ?? S[1] + 56;
  P.lean += 0.07 * b; P.head = 0.1 * sin(t * 3.1 + 0.8); reach(P, 'F', [S[0] + 40, ty - 4], 1.3); P.hF = 'palm'; reach(P, 'B', [S[0] + 30, ty - 4], 1.3); P.hB = 'palm';
  P.ex = 'dizzy'; P.mouth = 0.2; P.mouthO = 1; return P; };
// ask272: standing behind the car hood, the front palm up, asking (talking), head tilt
ACTIONS.ask272 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss(t / 0.3);
  reach(P, 'F', [S[0] + 40, S[1] + lerp(56, 30, k) + 2 * sin(t * 6)], -1.0); P.hF = 'palm'; lowB(P); P.head = 0.1 + 0.05 * sin(t * 2); P.ex = 'worried'; P.mouth = 0.12 + 0.25 * max(0, sin(t * 11)); return P; };
// count272: the friend, standing: the front hand up at chest height, the back index finger taps its fingers one by one, worried
ACTIONS.count272 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), n = Math.floor(t / 0.35) % 4;
  reach(P, 'F', [S[0] + 34, S[1] + 26], -0.6); P.hF = 'open'; reach(P, 'B', [S[0] + 28 + 2 * n, S[1] + 22 - 3 * n], -0.4); P.hB = 'point';
  P.head = 0.12 + 0.03 * sin(t * 2); P.ex = 'worried'; P.mouth = 0.1 + 0.15 * max(0, sin(t * 9)); return P; };
// blank272 {ty}: seated at the kitchen table, both palms flat on it, a slow blank head shake
ACTIONS.blank272 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), ty = o.ty ?? S[1] + 60;
  reach(P, 'F', [S[0] + 40, ty - 4], 1.3); P.hF = 'palm'; reach(P, 'B', [S[0] + 30, ty - 4], 1.3); P.hB = 'palm'; P.head = 0.04 + 0.12 * sin(t * 4); P.ex = 'worried'; P.mouth = 0.05; return P; };
// pack272: riding, the back hand holds the ice pack on the back of his head, the front hand low, tired
ACTIONS.pack272 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P); reach(P, 'F', [S[0] + 30, S[1] + 50], 0.4); P.hF = 'open'; reach(P, 'B', [S[0] + 22, S[1] + 54], 0.4); P.hB = 'open';
  P.head = 0.06 + 0.04 * sin(t * 2); P.ex = 'tired'; P.mouth = 0.08; return P; };
// light272: the doctor, standing straight: the front hand holds the penlight out at eye height, the back hand low; focus
ACTIONS.light272 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P); reach(P, 'F', [S[0] + 52, S[1] - 4 + 2 * sin(t * 3)], -0.1); P.hF = 'grip'; lowB(P); P.head = 0.02; P.ex = 'focus'; P.mouth = 0.05; return P; };
// shrug272 {at}: seated on the exam table, both palms turn up in a shrug, a confused face; at o.at (concussion) the dizzy face
ACTIONS.shrug272 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1, swing: 0.02 }), S = shoulderOf(P), k = ss((t - 0.1) / 0.3), d = ss((t - (o.at ?? 9)) / 0.3);
  reach(P, 'F', [S[0] + lerp(24, 42, k), S[1] + lerp(60, 34, k)], -1.0); P.hF = 'palm'; reach(P, 'B', [S[0] + lerp(16, 30, k), S[1] + lerp(60, 36, k)], -1.0); P.hB = 'palm';
  P.head = 0.1 * sin(t * 2) * (1 - d) + 0.06; P.ex = d > 0.5 ? 'dizzy' : 'worried'; P.mouth = 0.1; return P; };
// scratch272: seated at the diner table, the back hand scratches the back of his head, puzzled, the front hand flat on the table
ACTIONS.scratch272 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), H = headOf(P), s2 = sin(t * 14);
  reach(P, 'B', [H[0] - 14 + 3 * s2, H[1] + 2 + 3 * s2], 1.9); P.hB = 'open'; reach(P, 'F', [S[0] + 40, o.ty ?? S[1] + 58], 1.3); P.hF = 'palm';
  P.head = 0.1 + 0.04 * sin(t * 2.4); P.ex = 'worried'; P.mouth = 0.08; return P; };
// bear272: the friend, seated: both hands up as claws out in FRONT (away from the face), a roar, a lunge
ACTIONS.bear272 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), k = ss(t / 0.25), sw = sin(t * 9);
  reach(P, 'F', [S[0] + lerp(30, 54, k), S[1] + lerp(50, -8, k) + 5 * sw], lerp(0.3, -1.4, k)); P.hF = 'open'; reach(P, 'B', [S[0] + lerp(20, 44, k), S[1] + lerp(52, -2, k) - 5 * sw], lerp(0.3, -1.4, k)); P.hB = 'open';
  P.lean += 0.12 * k; P.head = -0.05 * k; P.ex = 'angry'; P.mouth = 0.65 * k; P.mouthO = 1; return P; };
// awe272: seated, he leans back wide-eyed, both fists low at his chest, mouth open (he believes it)
ACTIONS.awe272 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), k = ss(t / 0.3);
  P.lean -= 0.08 * k; reach(P, 'F', [S[0] + 30, S[1] + 40 + 2 * sin(t * 8)], 0.2); P.hF = 'fist'; reach(P, 'B', [S[0] + 24, S[1] + 42], 0.2); P.hB = 'fist';
  P.head = -0.08 * k + 0.03 * sin(t * 3); P.ex = 'shocked'; P.mouth = 0.45 * k; P.mouthO = 1; return P; };
export default function spec() {
  const { w } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const rigY = (p, Y) => (Y - p.y) / p.sc;
  const starsOn = (p, act, o, t0, k = 1) => (g, a, b, t) => { const h = X.jointAt(p, act, t - t0, o, 'Hd'); B.stars(g, h[0], h[1], p.r, t, typeof k === 'function' ? k(t) : k); };
  const packOn = (p, act, o, t0, J = 'CB') => (g, a, b, t) => { const h = X.jointAt(p, act, t - t0, o, J); B.icePack(g, h[0], h[1] - 0.1 * p.r, 0.95 * p.r, t, -0.5); B.fist(g, h[0], h[1], p.r, SK); };
  // ---- word times (exact cloud words; every cut on a word) ----
  const c1 = w(1, 'and') - 0.05, c2 = w(1, "here's") - 0.05, c3 = w(2, 'in') - 0.05, c4 = w(3, 'his') - 0.05, c5 = w(3, 'brain') - 0.05, c6 = w(4, 'walking') - 0.05, c7 = w(4, 'asks') - 0.05;
  const c8 = w(4, 'over') - 0.05, c9 = w(5, 'he') - 0.05, c10 = w(5, 'so') - 0.05, c11 = w(5, 'er') - 0.05, c12 = w(6, 'doctors') - 0.05, c13 = w(6, 'eyes') - 0.05, c14 = w(6, 'memory') - 0.05;
  const c15 = w(7, 'for') - 0.05, c16 = w(7, 'stay') - 0.05, c17 = w(8, 'he') - 0.05, tGag = w(8, 'friends') - 0.05, c19 = w(8, 'knocked') - 0.05;
  // ---------- V1 FRAME 0 "This guy tipped his chair back" (class_b, 3/4): rocked far back on two chair legs, grinning; on 'back' the chair slips, arms flail ----------
  const CB = 'class_b', m1 = ppm(CB, 'head'), H1 = [pt(CB, 'head')[0], 2240 - 0.4 * m1, m1], p1a = X.place(CB, H1, 'hero', 'calmWatch', { seated: 1 }, 0.25, 1);
  const o1 = { slip: w(1, 'back') - 0.05, ty: rigY(p1a, 2240 - 0.1 * p1a.r) }, p1 = X.place(CB, H1, 'hero', 'tip272', o1, 0.25, 1), z1 = X.headZ(p1, 400); sit(CB, { p: p1, act: 'tip272', o: o1 });
  const h1e = X.jointAt(p1, 'tip272', c1, o1, 'Hd');
  X.shot(CB, 0, c1, { label: '1 he tipped his chair back (frame 0, it slips)', cam: X.KC(0, [[0, p1.hx - 0.2 * p1.r + 120 / z1, p1.hy + 1.3 * p1.r, z1 * 0.92], [o1.slip, p1.hx - 0.3 * p1.r + 120 / z1, p1.hy + 1.3 * p1.r, z1 * 0.94], [c1, (p1.hx + h1e[0]) / 2 - 0.2 * p1.r + 120 / z1, (p1.hy + h1e[1]) / 2 + 1.3 * p1.r, z1 * 0.92]]),
    people: [{ ...X.who('me', p1, [[0, 'tip272', o1]]), yaw: 0.8 }], fore: [layer(CB, 'mid')] });
  // ---------- V2 "and hurt his brain." (clinic_c flash-forward, standing): the ice pack on the back of his head, dizzy stars ----------
  const CC = 'clinic_c', p2 = X.place(CC, [900, 1330, ppm(CC, 'docHead')], 'hero', 'ice272', {}, 0.25, 1), z2 = X.headZ(p2, 420);
  X.whip(c1, { dx: 150 });
  X.shot(CC, c1, c2, { label: '2 hurt his brain (flash-forward: ice pack, stars)', cam: X.KC(c1, [[c1, p2.hx + 0.1 * p2.r, p2.hy + 1.0 * p2.r, z2 * 1.08], [c2, p2.hx + 0.1 * p2.r, p2.hy + 0.95 * p2.r, z2 * 1.15]]),
    people: [{ ...X.who('me', p2, [[c1, 'ice272', {}]], { clipBelow: p2.hy + 4.2 * p2.r }), yaw: 0.4 }] });
  X.tops(c1, c2, [packOn(p2, 'ice272', {}, c1), starsOn(p2, 'ice272', {}, c1, (t) => ss((t - w(1, 'brain')) / 0.2))]);
  X.key(c1, c2, 'icepack', (t) => { const h = X.jointAt(p2, 'ice272', (t ?? c1) - c1, {}, 'CB'), s = 0.6 * p2.r; return [h[0] - s, h[1] - s, h[0] + s, h[1] + s]; });
  // ---------- V3 "Here's what happened." (class_a): the teacher gasps, hands up, looking down at the floor (no SFX on Here's) ----------
  const CL = 'class_a', pT = X.place(CL, 'head', 'teach', 'gasp272', {}, 0.25, -1), zT = X.headZ(pT, 420);
  X.whip(c2, { dx: -150 });
  X.shot(CL, c2, c3, { label: "3 here's what happened (the teacher gasps)", cam: X.KC(c2, [[c2, pT.hx - 0.3 * pT.r, pT.hy + 1.1 * pT.r, zT * 0.97], [c3, pT.hx - 0.3 * pT.r, pT.hy + 1.05 * pT.r, zT * 1.04]]),
    people: [{ ...X.who('teach', pT, [[c2, 'gasp272', {}]], { clipBelow: pt(CL, 'deskTop')[1] + 30 }), yaw: 0.4 }], fore: [layer(CL, 'mid')] });
  // ---------- V4 "In class, he leans back on two chair legs." (class_b wider, profile): he rocks on two legs, cocky ----------
  const o4 = {}, p4 = X.place(CB, H1, 'hero', 'rock272', o4, 0.25, 1), z4 = X.headZ(p4, 300), tTwo = w(2, 'two') - 0.05; sit(CB, { p: p4, act: 'rock272', o: o4 });
  X.whip(c3, { dx: 150 });
  X.shot(CB, c3, c4, { label: '4 in class he leans back on two chair legs (wider, rocking)', cam: X.KC(c3, [[c3, p4.hx - 0.5 * p4.r, p4.hy + 1.9 * p4.r, z4 * 0.97], [c3 + 0.75, p4.hx - 0.5 * p4.r, p4.hy + 1.9 * p4.r, z4 * 0.99], [c3 + 0.97, p4.hx - 0.55 * p4.r, p4.hy + 1.75 * p4.r, z4 * 1.14], [tTwo, p4.hx - 0.55 * p4.r, p4.hy + 1.75 * p4.r, z4 * 1.15], [tTwo + 0.22, p4.hx - 0.6 * p4.r, p4.hy + 1.6 * p4.r, z4 * 1.31], [c4, p4.hx - 0.6 * p4.r, p4.hy + 1.6 * p4.r, z4 * 1.33]]),
    people: [{ ...X.who('me', p4, [[c3, 'rock272', o4]]), yaw: 0.8 }], fore: [layer(CB, 'mid')] });
  // ---------- V5 [board] "His head smacks the floor," (floor level: the chair goes over, the back of his head bonks the tiles on 'smacks') ----------
  X.whip(c4, { zoom: 0.16 });
  X.board(B.floorBoard, c4, c5, { label: '5 board: his head smacks the floor', bg: '#F2B233', diagram: false, o: { hit: w(3, 'smacks') - c4, skin: SK, hair: HC, top: TOP }, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 990, 1.06]], false) });
  // ---------- V6 ORBIT "brain bounces inside his skull." (class_orb): up at his desk, swaying dizzy; the cutaway beside him: the brain slams the back of the skull ----------
  const CO = 'class_orb', OR = X.orbit(CO, c5, c6, { yaw0: 0.15, u: (x) => 0.9 * ss(x) }), mO = ppm(CO, 'head'), dk = [pt(CO, 'head')[0], pt(CO, 'deskTop')[1] - 0.4 * mO, mO], p6a = X.place(CO, dk, 'hero', 'calmWatch', { seated: 1 }, 0.25, 1), o6 = { seated: 1, ty: rigY(p6a, pt(CO, 'deskTop')[1] - 0.05 * p6a.r) }, p6 = X.place(CO, dk, 'hero', 'dazed272', o6, 0.25, 1), z6 = X.headZ(p6, 400); sit(CO, { p: p6, act: 'dazed272', o: o6 });
  const bR6 = 0.2 * 1080 / z6, bub6 = [p6.hx + 1.9 * p6.r, p6.hy - 2.0 * p6.r];
  X.whip(c5, { dx: -150 });
  X.shot(CO, c5, c6, { label: '6 orbit: his brain bounces inside his skull (cutaway)', so: OR.so, cam: X.KC(c5, [[c5, p6.hx + 0.9 * p6.r, p6.hy + 0.2 * p6.r, z6 * 0.97], [c6, p6.hx + 0.9 * p6.r, p6.hy + 0.3 * p6.r, z6 * 1.02]]),
    people: [{ ...X.who('me', p6, [[c5, 'dazed272', o6]], { clipBelow: 2012 }), yawAt: OR.yawAt }] });
  X.tops(c5, c6, [(g, a, b, t) => { const h = X.jointAt(p6, 'dazed272', t - c5, o6, 'Hd'); B.skullBubble(g, bub6[0], bub6[1], bR6, t - c5, h[0] + 0.7 * p6.r, h[1] - 0.6 * p6.r, w(3, 'bounces') - c5, ss((t - c5) / 0.2), SK, HC); }]);
  X.key(c5, c6, 'skull', () => [bub6[0] - bR6, bub6[1] - bR6, bub6[0] + bR6, bub6[1] + bR6]);
  // ---------- V7 "Walking home," (street_w_walk wide <= 1.5 s): he and his friend walk down the sidewalk, tracked ----------
  const SW = 'street_w_walk', R7 = { rate: 0.55 }, T7 = c6 - 0.3, p7 = standOn(X, SW, 'walk', 'hero', 'walk', R7, -1), q7 = standOn(X, SW, 'far', 'pal', 'walk', { rate: 0.55 }, -1), z7 = X.headZ(p7, 210);
  const hx7 = (t) => X.jointAt(p7, 'walk', t - T7, R7, 'Hd')[0] + (ACTIONS.walk(t - T7, R7).dx || 0) * p7.f * p7.sc;
  X.whip(c6, { dx: 150 });
  X.shot(SW, c6, c7, { label: '7 walking home with his friend (wide)', cam: X.KC(c6, [[c6, hx7(c6) + 0.2 * p7.r, p7.hy + 3.0 * p7.r, z7 * 0.98], [c7, hx7(c7) + 0.2 * p7.r, p7.hy + 3.0 * p7.r, z7 * 1.02, (u) => u]]),
    people: [X.who('pal', q7, [[T7 + 0.2, 'walk', { rate: 0.55 }]]), X.who('me', p7, [[T7, 'walk', R7]])], fore: [layer(SW, 'car')] });
  // ---------- V8 "he asks his friend the same question" (street_a, behind the car hood): palm up, asking again ----------
  const SA = 'street_a', p8 = standOn(X, SA, 'hood', 'hero', 'ask272', {}, 1), z8 = X.headZ(p8, 430);
  X.whip(c7, { dx: -150 });
  X.shot(SA, c7, c8, { label: '8 he asks his friend the same question', cam: X.KC(c7, [[c7, p8.hx + 0.4 * p8.r, p8.hy + 1.2 * p8.r, z8 * 0.97], [c8, p8.hx + 0.4 * p8.r, p8.hy + 1.15 * p8.r, z8 * 1.05]]),
    people: [X.who('me', p8, [[c7, 'ask272', {}]])], fore: [layer(SA, 'car')] });
  // ---------- V9 "over and over." (street_c, sidewalk profile): the friend counts the times on his fingers, worried ----------
  const SC = 'street_c', p9 = standOn(X, SC, 'walk', 'pal', 'count272', {}, -1), z9 = X.headZ(p9, 420);
  X.whip(c8, { dx: 150 });
  X.shot(SC, c8, c9, { label: '9 over and over (the friend counts, worried)', cam: X.KC(c8, [[c8, p9.hx - 0.3 * p9.r, p9.hy + 1.3 * p9.r, z9 * 0.97], [c9, p9.hx - 0.3 * p9.r, p9.hy + 1.25 * p9.r, z9 * 1.05]]),
    people: [{ ...X.who('pal', p9, [[c8, 'count272', {}]]), yaw: 0.4 }] });
  // ---------- V10 "He can't remember falling at all," (kitchen_w, seated at the table): palms flat, a slow blank head shake ----------
  const KW = 'kitchen_w', tbW = pt(KW, 'table')[1], p10a = X.place(KW, 'seatHip', 'hero', 'calmWatch', { seated: 1 }, 0.25, 1, { by: 'hip' }), o10 = { ty: rigY(p10a, tbW - 0.3 * p10a.r) };
  const q10 = seated(KW, 'seatHip', 'hero', 'blank272', o10, 1), p10 = q10.p, z10 = X.headZ(p10, 360);
  X.whip(c9, { dx: -150 });
  X.shot(KW, c9, c10, { label: "10 he can't remember falling (kitchen, blank)", cam: X.KC(c9, [[c9, p10.hx + 0.2 * p10.r, p10.hy + 1.5 * p10.r, z10 * 0.97], [c10, p10.hx + 0.2 * p10.r, p10.hy + 1.45 * p10.r, z10 * 1.05]]),
    people: [{ ...X.who('me', p10, [[c9, 'blank272', q10.o]]), yaw: 0.25 }], fore: [layer(KW, 'mid')] });
  // ---------- V11 "so his mom takes him" (car_d): mom drives, worried, steering ----------
  const CDd = 'car_d', qD = sit(CDd, carDriver(X, CDd, 'mom', -1, { steer: 0.5, ex: 'worried' })), pD = qD.p, zD = X.headZ(pD, 420);
  X.whip(c10, { dx: 150 });
  X.shot(CDd, c10, c11, { label: '11 his mom takes him (driving)', cam: X.KC(c10, [[c10, pD.hx, pD.hy + 0.25 * pD.r, zD * 0.97], [c11, pD.hx, pD.hy + 0.2 * pD.r, zD * 1.05]]),
    people: [X.who('mom', pD, [[c10 - 1, qD.act, qD.o]])], fore: [layer(CDd, 'dash')] });
  // ---------- V12 "to the ER." (car_p, passenger): the ice pack on the back of his head, tired ----------
  const CP = 'car_p', q12 = sit(CP, carRider(X, CP, 'hero', -1, 'pack272', {})), p12 = q12.p, z12 = X.headZ(p12, 420);
  X.whip(c11, { dx: -150 });
  X.shot(CP, c11, c12, { label: '12 to the ER (dazed)', cam: X.KC(c11, [[c11, p12.hx, p12.hy + 0.45 * p12.r, z12 * 0.97], [c12, p12.hx, p12.hy + 0.4 * p12.r, z12 * 1.05]]),
    people: [X.who('me', p12, [[c11 - 0.5, 'pack272', q12.o]])], fore: [layer(CP, 'dash')] });
  // V12: no ice pack drawn (in his lap it read as floating below the dash); he rides dazed, hands low.
  // ---------- V13 "Doctors check his" (clinic_b, the doctor standing straight): the penlight out at eye height, the beam ----------
  const CBb = 'clinic_b', pDc = X.place(CBb, [900, 1330, ppm(CBb, 'docHead')], 'doc', 'light272', {}, 0.25, -1), zDc = X.headZ(pDc, 420);
  X.whip(c12, { dx: 150 });
  X.shot(CBb, c12, c13, { label: '13 doctors check his eyes (penlight)', cam: X.KC(c12, [[c12, pDc.hx - 0.8 * pDc.r, pDc.hy + 1.2 * pDc.r, zDc * 0.97], [c13, pDc.hx - 0.8 * pDc.r, pDc.hy + 1.15 * pDc.r, zDc * 1.04]]),
    people: [{ ...X.who('doc', pDc, [[c12, 'light272', {}]], { clipBelow: pDc.hy + 4.2 * pDc.r }), yaw: -0.4 }] });
  X.tops(c12, c13, [(g, a, b, t) => { const h = X.jointAt(pDc, 'light272', t - c12, {}, 'CF'); B.penlight(g, h[0] - 0.15 * pDc.r, h[1] - 0.05 * pDc.r, PI, 0.9 * pDc.r, 1.6 * pDc.r, 1); B.fist(g, h[0], h[1], pDc.r, REAL_CAST.docA.skin); }]);
  // ---------- V14 [board] "eyes and his" (his eye, huge: the beam, the pupil snaps small) ----------
  X.whip(c13, { zoom: 0.16 });
  X.board(B.eyeBoard, c13, c14, { label: '14 board: the light, his pupil shrinks', bg: '#C68A5A', diagram: false, o: { skin: SK }, cam: X.KC(c13, [[c13, 540, 960, 1.0], [c14, 540, 960, 1.08]], false) });
  // ---------- V15 "memory. It's a concussion." (clinic_a, seated on the exam table): a shrug, palms up; on 'concussion' the stars come back ----------
  const CA = 'clinic_a', o15 = { dangle: 1, at: w(6, 'concussion') - c14 }, q15 = seated(CA, 'patHip', 'hero', 'shrug272', o15, 1), p15 = q15.p, z15 = X.headZ(p15, 400);
  X.whip(c14, { dx: -150 });
  X.shot(CA, c14, c15, { label: "15 memory: it's a concussion (shrug, stars)", cam: X.KC(c14, [[c14, p15.hx - 0.1 * p15.r, p15.hy + 1.6 * p15.r, z15 * 0.97], [c15, p15.hx - 0.1 * p15.r, p15.hy + 1.55 * p15.r, z15 * 1.05]]),
    people: [{ ...X.who('me', p15, [[c14, 'shrug272', q15.o]]), yaw: 0.4 }] });
  X.tops(c14, c15, [starsOn(p15, 'shrug272', q15.o, c14, (t) => ss((t - w(6, 'concussion')) / 0.2))]);
  // ---------- V16 [board] "For a couple of days," (his dark bedroom wall: day-night-day-night behind the curtains, the calendar flips) ----------
  X.whip(c15, { zoom: 0.16 });
  X.board(B.daysBoard, c15, c16, { label: '16 board: a couple of days (curtains shut)', bg: '#2A2458', diagram: false, o: { dur: c16 - c15 }, cam: X.KC(c15, [[c15, 540, 960, 1.0], [c16, 540, 940, 1.06]], false) });
  // ---------- V17 "stay home and rest." (bed_teen_b_dark): lying in bed, shoulders + arms over the blanket, staring at the ceiling ----------
  const BB = 'bed_teen_b_dark', o17 = { ex: 'tired', up: 0.7, toss: 0.05 }, p17 = X.place(BB, 'lieHead', 'hero', 'lieAwake', o17, 0.25, 1), z17 = X.headZ(p17, 400);
  X.whip(c16, { dx: 150 });
  X.shot(BB, c16, c17, { label: '17 stay home and rest (bed, dark)', cam: X.KC(c16, [[c16, p17.hx + 0.6 * p17.r, p17.hy + 1.1 * p17.r, z17 * 0.97], [c17, p17.hx + 0.6 * p17.r, p17.hy + 1.05 * p17.r, z17 * 1.04]]),
    people: [{ ...X.who('me', p17, [[c16 - 0.5, 'lieAwake', o17]], { clipBelow: p17.hy + 0.95 * p17.r }), front: true }], fore: [layer(BB, 'blanket')] });
  // ---------- V18 "He still can't remember the fall, so his" (diner2_a, seated): scratching the back of his head, puzzled ----------
  const DN = 'diner2_a', tbD = pt(DN, 'tableTop')[1], mD = ppm(DN, 'head'), p18a = X.place(DN, 'head', 'hero', 'calmWatch', { seated: 1 }, 0.25, 1), o18 = { ty: rigY(p18a, tbD - 0.1 * p18a.r) };
  const p18 = X.place(DN, 'head', 'hero', 'scratch272', o18, 0.25, 1), z18 = X.headZ(p18, 410); sit(DN, { p: p18, act: 'scratch272', o: o18 });
  X.whip(c17, { dx: -150 });
  X.shot(DN, c17, tGag, { label: "18 he still can't remember (diner, puzzled)", cam: X.KC(c17, [[c17, p18.hx + 0.2 * p18.r, p18.hy + 1.3 * p18.r, z18 * 0.97], [tGag, p18.hx + 0.2 * p18.r, p18.hy + 1.25 * p18.r, z18 * 1.05]]),
    people: [{ ...X.who('me', p18, [[c17, 'scratch272', o18]]), yaw: 0.3 }], fore: [layer(DN, 'mid')] });
  // ---------- V19 THE GAG, HARD CUT (music stops) "friends tell him he got" (diner2_a, the friend): bear claws up, a roar ----------
  const pF = X.place(DN, 'headR', 'pal', 'bear272', {}, 0.25, -1), zF = X.headZ(pF, 420); sit(DN, { p: pF, act: 'bear272', o: {} });
  X.shot(DN, tGag, c19, { label: '19 gag: his friend does the bear (claws, roar)', cam: X.KC(tGag, [[tGag, pF.hx - 0.3 * pF.r, pF.hy + 1.1 * pF.r, zF * 0.98], [c19, pF.hx - 0.3 * pF.r, pF.hy + 1.05 * pF.r, zF * 1.05]]),
    people: [{ ...X.who('pal', pF, [[tGag, 'bear272', {}]]), yaw: 0.5 }], fore: [layer(DN, 'mid')] });
  // ---------- V20 "knocked out by a bear." (diner2_a WIDE two-shot): he believes it, wide-eyed; the thought bubble: a bear swats his chair over ----------
  const L20 = p18.hx - 2.5 * p18.r, R20 = pF.hx + 2.3 * pF.r, z20 = min(X.headZ(p18, 330), 1000 / (R20 - L20)), cx20 = (L20 + R20) / 2, bR = 0.3 * 1080 / z20, cy20 = p18.hy + 1.4 * p18.r - 0.1 * 1920 / z20;
  const bub = [cx20, cy20 - 0.25 * 1920 / z20];
  X.whip(c19, { dx: 120 });
  X.shot(DN, c19, END, { label: '20 gag: knocked out by a bear (he believes it, the thought bubble)', cam: X.KC(c19, [[c19, cx20, cy20, z20 * 0.98], [END, cx20, cy20 - 10, z20 * 1.0]]),
    people: [{ ...X.who('me', p18, [[c19, 'awe272', {}]]), yaw: 0.45 }, { ...X.who('pal', pF, [[c19 - 0.6, 'bear272', {}]]), yaw: 0.5 }], fore: [layer(DN, 'mid')] });
  X.tops(c19, END, [(g, a, b, t) => B.bearBubble(g, bub[0], bub[1], bR, t - c19, p18.hx + 0.2 * p18.r, p18.hy - 1.3 * p18.r, ss((t - c19) / 0.2), { top: TOP, hair: HC, skin: SK })]);
  X.key(c19, END, 'bubble', () => [bub[0] - 1.25 * bR, bub[1] - 1.1 * bR, bub[0] + 1.25 * bR, bub[1] + 1.1 * bR]);
  // ---------- plates: the diner banner covered (a neon, no words), seats ----------
  regPlate(DN, (g, tl, v, so, t) => { B.neonCover(g, pt(DN, 'banner'), t); (SE[DN] || []).forEach((f) => f()); });
  for (const a of ANG) if (a !== DN) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done: <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['tipped', 'chair', 'brain', 'leans', 'two', 'legs', 'smacks', 'floor', 'bounces', 'skull', 'same', 'question', "can't", 'remember', 'mom', 'er', 'eyes', 'memory', 'concussion', 'days', 'rest', 'friends', 'knocked', 'bear'], yAt: () => 1480 });
  X.sf(o1.slip + 0.05, 'whoosh', -12); X.sf(w(3, 'smacks') + 0.02, 'thump', -7); X.sf(w(3, 'bounces') + 0.02, 'pop', -13); X.sf(c6 - 0.1, 'whoosh', -12); X.sf(c12 - 0.1, 'whoosh', -12);
  X.sf(w(6, 'concussion'), 'ding', -15); X.sf(tGag, 'lowhit', -9); X.sf(w(8, 'bear'), 'thump', -10);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c2, c4, 'room'], [c12, c15, 'ward']] });
}
