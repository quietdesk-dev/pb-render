// kit/wide/v3l273.js (W4j 12-18): s273 "What If You Put On Your Shoes Without Looking". From spec-skeleton.js (U1) + the proven patterns of v3l268 (figure-4 tug,
// foot up), v3l263 (er2_c bed flash-forward, class_orb orbit, street_c walk, er2_w staff, er2_a propped), v3l270 (car_d mom, car_p rider), v3l246 (yard_c standing).
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s273-SHOTLIST.md. Real look: hero = guyC face (s4 skin, black fade, no stubble), purple tee, RED sneakers
// (the same red on every board); mom = girlA with the hero's s4 skin + black hair (family), adult size; doctor docB; nurse nurseA.
// Pose chain: seated fig-4 -> lying (ER) -> standing -> board -> walking -> standing -> board -> seated desk (orbit) -> board -> mom -> seated car -> doctor -> foot insert
// -> board -> propped -> nurse -> lying (home) -> board. No board in 0-3 s; never two boards in a row.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carDriver, carRider, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST, SKIN } from '../lib/real.js';
import { reach, shoulderOf, legTo } from './people.js';
import * as B from '../lib/boards273.js';
import { penlight } from '../lib/boards272.js';
import { ivBag } from '../lib/boards262.js';
const ANG = ['yard_a', 'er2_c', 'yard_c_dusk', 'street_c', 'street_b', 'class_orb', 'car_d', 'living_orb', 'er2_w', 'er2_a_night', 'er2_b_night', 'bed_teen_b'];
const X = await S0('s273-put-on-shoes-spider', ANG);
const { sin, cos, max, min, PI, abs, atan2, hypot } = Math;
const HE = REAL_CAST.guyC;
CAST.hero = { ...HE, beard: null, kind: 'tee', top: '#8A4AE0', pants: '#2A3E7A', shoe: B.RED, sole: '#F6F4EE' };   // never change skin for a gag
CAST.mom = { ...REAL_CAST.girlA, skin: HE.skin, hairCol: HE.hairCol, brow: HE.hairCol, hair: 'long', kind: 'sweater', top: '#2E9E8A', pants: '#3A3F5A', s: 1.02 };
CAST.doc = { ...REAL_CAST.docB };
CAST.nurse = { ...REAL_CAST.nurseA };
const SKH = HE.skin;
// ---- acts (arms from the shoulder; nothing over the eyes) ----
const foot4 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }); P.lean += (o.lean ?? 0.2) + 0.015 * sin(t * 2.3); const F = [P.rx + 38, P.ry - 8 + 1.5 * sin(t * 3.1)]; legTo(P, 'F', F); P._F = F; P.lookUp = -(o.down ?? 0.55); return P; };
// tie273: seated, the front ankle up on the other knee, both fists tug the red sneaker's heel on in little jerks; busy, in a hurry
ACTIONS.tie273 = (t, o = {}) => { const P = foot4(t, { lean: 0.22 }), F = P._F, j = max(0, sin(t * 8));
  reach(P, 'F', [F[0] + 2, F[1] - 9 + 3 * j], -0.6); P.hF = 'fist'; reach(P, 'B', [F[0] - 9 - 4 * j, F[1] - 6], 0.6); P.hB = 'fist';
  P.ex = 'focus'; P.mouth = 0.12; P.head = 0.08 + 0.03 * sin(t * 8); P.lean += 0.02 * j; return P; };
// ouch273: lying in the ER bed (bed.js body), pain, the head rolls
ACTIONS.ouch273 = (t, o = {}) => { const P = ACTIONS.bedHead(t, { exAt: [[0, 'pain']] }); P.ex = (t % 0.9) < 0.55 ? 'pain' : 'scared'; P.mouth = 0.25 + 0.1 * sin(t * 9); P.head += 0.12 * sin(t * 3.1); P.lean += 0.04 * sin(t * 2); return P; };
// drop273 {at}: standing at dusk, the front fist holds the sneakers by the laces; at `at` the fist opens (they drop), a relaxed shrug
ACTIONS.drop273 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss((t - (o.at ?? 0.9)) / 0.25), b = sin(t * 3);
  reach(P, 'F', [S[0] + lerp(32, 22, k), S[1] + lerp(30, 58, k) + 2 * b], lerp(0.2, 0.4, k)); P.hF = k > 0.3 ? 'open' : 'fist';
  reach(P, 'B', [S[0] + 14, S[1] + 60], 0.3); P.hB = 'open'; P.head = 0.05 + 0.03 * b - 0.04 * k; P.ex = k > 0.5 ? 'happy' : 'tired'; P.mouth = k > 0.5 ? 0.2 : 0.08; return P; };
// walk273: walking to school, arms swinging, relaxed
ACTIONS.walk273 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), W = ACTIONS.walk(t, { rate: o.rate || 0.5 }); P.lF = W.lF; P.lB = W.lB; P.rx = W.rx; P.ry = W.ry; P.dx = W.dx;
  const S = shoulderOf(P), sw = sin(t * 5.2); reach(P, 'F', [S[0] + 12 - 12 * sw, S[1] + 60], 0.2); P.hF = 'open'; reach(P, 'B', [S[0] + 10 + 12 * sw, S[1] + 60], 0.2); P.hB = 'open';
  P.head += 0.03 * sin(t * 5.2); P.ex = 'happy'; P.mouth = 0.12; return P; };
// flinch273 {at}: standing; at `at` a jolt, the head tips down to his foot, a wince
ACTIONS.flinch273 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), at = o.at ?? 0.5, k = ss((t - at) / 0.12), sh = k * 1.5 * sin(t * 30) * (1 - ss((t - at - 0.4) / 0.3));
  reach(P, 'F', [S[0] + 18 + sh, S[1] + 60], 0.3); P.hF = 'open'; reach(P, 'B', [S[0] + 12, S[1] + 62], 0.3); P.hB = 'open';
  P.ry -= 4 * k * (1 - ss((t - at - 0.2) / 0.3)); P.head = 0.04 + 0.18 * k; P.lookUp = -0.6 * k; P.ex = k > 0.3 ? 'pain' : 'calm'; P.mouth = k > 0.3 ? 0.4 : 0.1; P.mouthO = k > 0.3 ? 1 : 0; return P; };
// cramp273 {at}: seated at his desk, hands on the desk; at `at` both hands drop to his leg and rub, he hunches, pain
ACTIONS.cramp273 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), k = ss((t - (o.at ?? 0.7)) / 0.25), rb = 3 * sin(t * 11) * k;
  reach(P, 'F', [S[0] + lerp(36, 34, k) + rb, S[1] + lerp(46, 68, k)], 0.3); P.hF = k > 0.5 ? 'palm' : 'open'; reach(P, 'B', [S[0] + lerp(28, 26, k) - rb, S[1] + lerp(48, 70, k)], 0.3); P.hB = k > 0.5 ? 'palm' : 'open';
  P.lean += 0.1 * k + 0.02 * sin(t * 2); P.head += 0.05 + 0.1 * k; P.ex = k > 0.4 ? 'pain' : 'calm'; P.mouth = k > 0.4 ? 0.35 + 0.1 * sin(t * 8) : 0.05; P.mouthO = k > 0.4 ? 1 : 0; return P; };
// belly273 {knocks}: in the passenger seat, both hands pressed on his belly (elbows at the waist), the front fist knocks it on each knock; pain
ACTIONS.belly273 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), kn = (o.knocks || []).reduce((a, s) => max(a, 1 - min(1, abs(t - s) / 0.1)), 0);
  reach(P, 'F', [S[0] + 30 + 6 * kn, S[1] + 50 - 3 * kn], 1.3); P.hF = kn > 0.2 ? 'fist' : 'palm'; reach(P, 'B', [S[0] + 22, S[1] + 54], 1.3); P.hB = 'palm';
  P.head += 0.06 + 0.04 * sin(t * 5); P.lean += 0.05 + 0.03 * sin(t * 3); P.ex = 'pain'; P.mouth = 0.25 + 0.1 * sin(t * 7); P.mouthO = 1; return P; };
// light273: the doctor, standing straight, the front fist holds a penlight out low (aimed down at his foot), eyes down
ACTIONS.light273 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss(t / 0.3);
  reach(P, 'F', [S[0] + 40 + 3 * sin(t * 2.5), S[1] + lerp(56, 36, k) + 3 * sin(t * 3.3)], 0.4); P.hF = 'fist'; reach(P, 'B', [S[0] + 22, S[1] + 62], 0.4); P.hB = 'open';
  P.head = 0.16 + 0.03 * sin(t * 2); P.lookUp = -0.45; P.ex = 'focus'; P.mouth = 0.08; return P; };
// er273: propped up in the ER bed at night, hands low on the blanket, the head rolls in pain
ACTIONS.er273 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), q = 0.5 + 0.5 * sin(t * 6);
  P.lean += 0.06 * sin(t * 2.2); P.head += 0.06 + 0.1 * sin(t * 3.3);
  reach(P, 'F', [S[0] + 26 + 4 * sin(t * 4), S[1] + 60], 0.4); P.hF = 'palm'; reach(P, 'B', [S[0] + 20, S[1] + 62], 0.4); P.hB = 'palm';
  P.ex = q > 0.5 ? 'pain' : 'tired'; P.mouth = 0.15 + 0.1 * q; return P; };
// iv273 {tgt}: the nurse, standing straight, the front hand goes up to the IV bag and squeezes it; calm
ACTIONS.iv273 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), T = o.tgt || [S[0] + 50, S[1] + 10], k = ss(t / 0.35), sq = 2 * max(0, sin(t * 5)) * k;
  reach(P, 'F', [lerp(S[0] + 30, T[0], k), lerp(S[1] + 50, T[1], k) + sq], lerp(0.3, -0.6, k)); P.hF = 'grip'; reach(P, 'B', [S[0] + 20, S[1] + 62], 0.3); P.hB = 'open';
  P.head = -0.05 + 0.03 * sin(t * 2); P.ex = 'calm'; P.mouth = 0.08; return P; };
// sleep273: asleep in his own bed (bed.js body), calm breathing, a little smile
ACTIONS.sleep273 = (t, o = {}) => { const P = ACTIONS.bedHead(t, { ex: 'asleep', lookAt: [[0, 0]] }); P.ex = 'asleep'; P.head = 0.2 + 0.04 * sin(t * 1.6); P.mouth = 0.1; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const desk = (ang, key = 'head', y) => { const m = ppm(ang, key); return [pt(ang, key)[0], (y ?? pt(ang, 'deskTop')[1]) - 0.4 * m, m]; };
  const propped = (ang, who, act, o, f = 1, dy = 1.05) => { const p0 = X.place(ang, 'head', who, act, o, 0.25, f), hd = pt(ang, 'head'); return X.place(ang, [hd[0] - 0.4 * p0.r * f, hd[1] - dy * p0.r, ppm(ang, 'head')], who, act, o, 0.25, f); };
  const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
  const JX = (p, act, o, t0, nm = 'Hd') => (t) => { const J = X.jointAt(p, act, t - t0, o, nm), d = (ACTIONS[act](t - t0, o).dx || 0) * p.f * p.sc; return [J[0] + d, J[1]]; };
  const jW = (p, act, o, t0, n = 'CF') => (t) => X.jointAt(p, act, t - t0, o, n);
  const toRig = (p, Q) => [(Q[0] - p.x) / (p.sc * p.f), (Q[1] - p.y) / p.sc];
  // ---- word times (exact cloud words) ----
  const c1 = w(1, 'and') - 0.05, c2 = w(1, 'why') - 0.05, c3 = w(2, 'out') - 0.05, c4 = w(3, 'Walking') - 0.05, c5 = w(3, 'he') - 0.05, c6 = w(3, 'pinch') - 0.05;
  const c7 = w(4, 'In') - 0.05, c8 = w(4, 'climbs') - 0.05, c9 = w(5, 'His') - 0.05, c10 = w(5, 'and') - 0.05, c11 = w(6, 'In') - 0.05, c12 = w(6, 'find') - 0.05;
  const c13 = w(7, 'A') - 0.05, c14 = w(7, 'all') - 0.05, c15 = w(8, 'getting') - 0.05, tGag = w(9, 'Now') - 0.05, c17 = w(9, 'so') - 0.05;
  // ---------- V1 FRAME 0 "This guy put on his shoes" (yard_a, morning, the patio chair): ankle up on his knee, he tugs his red sneaker on ----------
  const YA = 'yard_a', o1 = {}, q1 = seated(YA, 'tblHip', 'hero', 'tie273', o1, 1), p1 = q1.p, z1 = X.headZ(p1, 380), A1 = X.jointAt(p1, 'tie273', 0.3, o1, 'AF');
  const cx1 = (p1.hx + A1[0]) / 2, cy1 = (p1.hy + A1[1]) / 2 + 0.3 * p1.r;
  X.shot(YA, 0, c1, { label: '1 he pulls on his red sneaker (frame 0)', cam: X.KC(0, [[0, cx1, cy1, z1 * 0.97], [c1, cx1, cy1 - 10, z1 * 1.05]]),
    people: [{ ...X.who('me', p1, [[0, 'tie273', o1]]), yaw: 0.35 }] });
  X.key(0, c1, 'sneaker', (t) => { const A = X.jointAt(p1, 'tie273', t ?? 0.3, o1, 'AF'); return [A[0] - 0.5 * p1.r, A[1] - 0.6 * p1.r, A[0] + 0.9 * p1.r, A[1] + 0.35 * p1.r]; });
  // ---------- V2 "and landed in the ER. Here's" (er2_c flash-forward): lying in the ER bed (bed.js body), pain ----------
  const E2 = 'er2_c', o2 = {}, p2 = X.place(E2, 'head', 'hero', 'ouch273', o2, 0.25, 1), z2 = X.headZ(p2, 420);
  X.whip(c1, { dx: 150 });
  X.shot(E2, c1, c2, { label: '2 landed in the ER (flash-forward, in the bed)', cam: X.KC(c1, [[c1, p2.hx + 0.5 * p2.r, p2.hy + 0.5 * p2.r, z2 * 0.97], [c2, p2.hx + 0.5 * p2.r, p2.hy + 0.45 * p2.r, z2 * 1.05]]),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'ouch273', o2]], { clipBelow: p2.hy + 0.95 * p2.r }), front: true }], fore: [layer(E2, 'blanket'), layer(E2, 'rails')] });
  // ---------- V3 "why. He left his sneakers" (yard_c_dusk, behind the garden bed): the sneakers dangle from his fist by the laces; he drops them on 'left' ----------
  const YC = 'yard_c_dusk', tDrop = w(2, 'left') + 0.05, o3 = { at: tDrop - c2 }, p3 = standOn(X, YC, 'bed', 'hero', 'drop273', o3, -1), z3 = X.headZ(p3, 420), h3 = jW(p3, 'drop273', o3, c2);
  X.whip(c2, { dx: -150 });
  X.shot(YC, c2, c3, { label: '3 the evening before: he drops his sneakers', cam: X.KC(c2, [[c2, p3.hx - 0.3 * p3.r, p3.hy + (960 - 860) / z3, z3 * 0.97], [c3, p3.hx - 0.3 * p3.r, p3.hy + (960 - 860) / z3, z3 * 1.04]]),
    people: [{ ...X.who('me', p3, [[c2, 'drop273', o3]]), yaw: 0.35 }], fore: [layer(YC, 'bed')] });
  X.tops(c2, c3, [(g, tl, v, t) => B.sneakerPair(g, h3(t), p3.r, t, cl((t - tDrop) / 0.45))]);
  X.key(c2, tDrop, 'sneakers', (t) => { const h = h3(t ?? c2); return [h[0] - 0.9 * p3.r, h[1], h[0] + 0.9 * p3.r, h[1] + 2.4 * p3.r]; });
  // ---------- V4 [board] "out on the back step overnight." (the sneakers land on the step, night falls, a tiny dark dot slips into one) ----------
  X.whip(c3, { zoom: 0.16 });
  X.board(B.stepBoard, c3, c4, { label: '4 board: the sneakers sit out on the back step overnight', bg: '#5A78E0', diagram: false, o: { land: 0.25, dot: w(2, 'overnight') - c3 }, cam: X.KC(c3, [[c3, 540, 960, 1.0], [c4, 540, 990, 1.06]], false) });
  // ---------- V5 "Walking to school," (street_c, tracked walk) ----------
  const SC = 'street_c', W5 = { rate: 0.5 }, p5 = slide(standOn(X, SC, 'walk', 'hero', 'walk273', W5, -1), 430), z5 = X.headZ(p5, 400), T5 = c4 - 0.4, hx5 = (t) => JX(p5, 'walk273', W5, T5)(t)[0];
  X.whip(c4, { dx: 150 });
  X.shot(SC, c4, c5, { label: '5 walking to school', cam: X.KC(c4, [[c4, hx5(c4) - 0.5 * p5.r, p5.hy + 1.8 * p5.r, z5 * 0.97], [c5, hx5(c5) - 0.5 * p5.r, p5.hy + 1.7 * p5.r, z5 * 1.04, (u) => u]]),
    people: [{ ...X.who('me', p5, [[T5, 'walk273', W5]]), yaw: 0.4 }] });
  // ---------- V6 "he feels a sharp" (street_b, the crosswalk curb, waist-up by crop; 52 deg from street_c): he stops with a jolt, looks down at his foot ----------
  const SA = 'street_b', o6 = { at: w(3, 'sharp') - c5 }, p6 = standOn(X, SA, 'curb', 'hero', 'flinch273', o6, 1), z6 = X.headZ(p6, 440);
  X.whip(c5, { dx: -150 });
  X.shot(SA, c5, c6, { label: '6 a sharp... he stops, looks down at his foot', cam: X.KC(c5, [[c5, p6.hx - 0.3 * p6.r, p6.hy + (960 - 1000) / z6, z6 * 0.97], [c6, p6.hx - 0.3 * p6.r, p6.hy + (960 - 1000) / z6, z6 * 1.04]]),
    people: [{ ...X.who('me', p6, [[c5, 'flinch273', o6]]), yaw: 0.3 }] });
  // ---------- V7 [board] "pinch on his toe." (the red sneaker on the sidewalk: a stab burst at the toe on 'pinch') ----------
  X.whip(c6, { zoom: 0.16 });
  X.board(B.pinchBoard, c6, c7, { label: '7 board: a sharp pinch on his toe', bg: '#D8D2C6', o: { pinch: w(3, 'pinch') - c6 + 0.02 }, cam: X.KC(c6, [[c6, 540, 960, 1.0], [c7, 540, 1000, 1.06]], false) });
  // ---------- V8 ORBIT "In class, a cramp starts in his foot" (class_orb): at his desk, both hands drop to his leg, pain; the camera travels round him ----------
  const CO = 'class_orb', OR = X.orbit(CO, c7, c8, { yaw0: 0.6, yawK: 0.5 }), o8 = { seated: 1, at: w(4, 'cramp') - c7 }, p8 = X.place(CO, desk(CO), 'hero', 'cramp273', o8, 0.25, 1), z8 = X.headZ(p8, 440); sit(CO, { p: p8, act: 'cramp273', o: o8 });
  X.whip(c7, { dx: 150 });
  X.shot(CO, c7, c8, { label: '8 orbit: in class a cramp starts (hands to his leg)', so: OR.so, cam: X.KC(c7, [[c7, p8.hx, p8.hy + 1.05 * p8.r, z8 * 0.98], [c8, p8.hx, p8.hy + 1.0 * p8.r, z8 * 1.03]]),
    people: [{ ...X.who('me', p8, [[c7, 'cramp273', o8]], { clipBelow: 2012 }), yawAt: OR.yawAt }] });
  // ---------- V9 [board] "and climbs up his leg." (under the desk: the red cramp glow climbs foot -> calf -> knee -> thigh) ----------
  X.whip(c8, { zoom: 0.16 });
  X.board(B.crampBoard, c8, c9, { label: '9 board: the cramp climbs up his leg', bg: '#F2B84A', o: { start: 0.05, climb: w(4, 'leg') - c8, pants: CAST.hero.pants }, cam: X.KC(c8, [[c8, 540, 960, 1.0], [c9, 540, 930, 1.06]], false) });
  // ---------- V10 "His mom picks him up," (car_d): mom at the wheel, worried ----------
  const CDd = 'car_d', qD = sit(CDd, carDriver(X, CDd, 'mom', -1, { steer: 0.1, ex: 'worried' })), pD10 = qD.p, zD10 = X.headZ(pD10, 420);
  X.whip(c9, { dx: -150 });
  X.shot(CDd, c9, c10, { label: '10 his mom picks him up (driving)', cam: X.KC(c9, [[c9, pD10.hx, pD10.hy + 0.25 * pD10.r, zD10 * 0.97], [c10, pD10.hx, pD10.hy + 0.2 * pD10.r, zD10 * 1.05]]),
    people: [X.who('mom', pD10, [[c9 - 1, qD.act, qD.o]])], fore: [layer(CDd, 'dash')] });
  // ---------- V11 ORBIT "and his belly is hard as a rock." (living_orb, home on the couch): both hands on his belly, the fist knocks it on 'hard' + 'rock' ----------
  const LO = 'living_orb', OR11 = X.orbit(LO, c10, c11, { yaw0: 0.15 }), q11 = seated(LO, 'couchHip2', 'hero', 'belly273', { knocks: [w(5, 'hard') - c10, w(5, 'rock') - c10] }), p11 = q11.p, z11 = X.headZ(p11, 400), h11 = jW(p11, 'belly273', q11.o, c10);
  X.whip(c10, { dx: 150 });
  X.shot(LO, c10, c11, { label: '11 orbit: home, his belly is hard as a rock (he knocks on it)', so: OR11.so, cam: X.KC(c10, [[c10, p11.hx + 0.4 * p11.r, p11.hy + 1.4 * p11.r, z11 * 0.97], [c11, p11.hx + 0.4 * p11.r, p11.hy + 1.5 * p11.r, z11 * 1.02]]),
    people: [{ ...X.who('me', p11, [[c10, 'belly273', q11.o]], { clipBelow: p11.hy + 3.2 * p11.r }), yawAt: OR11.yawAt }] });
  X.tops(c10, c11, [(g, tl, v, t) => { const k = q11.o.knocks.reduce((a, s) => max(a, 1 - min(1, abs(t - c10 - s) / 0.12)), 0); if (k > 0) { const h = h11(t); glow(g, h[0] + 0.15 * p11.r * p11.f, h[1], 0.6 * p11.r, 'rgba(255,230,120,1)', 0.7 * k); } }]);
  // ---------- V12 "In the ER, doctors" (er2_w): the doctor, standing straight, shines a penlight down at his foot ----------
  const EW = 'er2_w', oD = {}, pD = X.place(EW, 'nurse', 'doc', 'light273', oD, 0.25, -1), zD = X.headZ(pD, 430), hD = jW(pD, 'light273', oD, c11);
  X.whip(c11, { dx: -150 });
  X.shot(EW, c11, c12, { label: '12 in the ER: a doctor checks with a penlight', cam: X.KC(c11, [[c11, pD.hx - 0.7 * pD.r, pD.hy + 0.8 * pD.r, zD * 0.97], [c12, pD.hx - 0.7 * pD.r, pD.hy + 0.75 * pD.r, zD * 1.03]]),
    people: [X.who('doc', pD, [[c11, 'light273', oD]], { clipBelow: pD.hy + 3.45 * pD.r })], fore: [layer(EW, 'mid')] });
  X.tops(c11, c12, [(g, tl, v, t) => { const h = hD(t); penlight(g, h[0], h[1], pD.f > 0 ? 0.9 : PI - 0.9, 0.55 * pD.r, 1.3 * pD.r, ss((t - c11 - 0.15) / 0.2)); }]);
  X.key(c11, c12, 'penlight', (t) => { const h = hD(t ?? c11); return [h[0] - 0.4 * pD.r, h[1] - 0.3 * pD.r, h[0] + 0.4 * pD.r, h[1] + 0.3 * pD.r]; });
  // ---------- V13 "find a tiny bite on his toe." (er2_c insert): his bare foot on the blanket, the light finds two red dots on 'bite' ----------
  const FX = [820, 2120], s13 = 0.62, fx13 = FX[0] - 120, fy13 = FX[1] - 380, z13 = 1.55, tBite = w(6, 'bite');
  X.whip(c12, { dx: 150 });
  X.shot(E2, c12, c13, { label: '13 insert: a tiny bite on his toe', cam: X.KC(c12, [[c12, fx13 + 120 * s13, fy13 + 330 * s13, z13 * 0.97], [c13, fx13 + 110 * s13, fy13 + 300 * s13, z13 * 1.05]]),
    fore: [(g, tl, v, t) => B.footInsert(g, fx13, fy13, s13, t, SKH, ss((t - c12 - 0.1) / (tBite - c12 - 0.1)), ss((t - tBite) / 0.15))] });
  X.key(c12, c13, 'foot', () => [fx13 - 150 * s13, fy13 + 20 * s13, fx13 + 470 * s13, fy13 + 420 * s13]);
  // ---------- V14 [board] "A black widow had been hiding in his shoe" (inside the sneaker, cut away: the black widow in the toe) ----------
  X.whip(c13, { zoom: 0.16 });
  X.board(B.widowBoard, c13, c14, { label: '14 board: a black widow hiding in his shoe', bg: '#1A1E5A', o: { glint: w(7, 'widow') - c13 }, cam: X.KC(c13, [[c13, 540, 1000, 1.0], [c14, 560, 1080, 1.1]], false) });
  // ---------- V15 "all night. He spends the night" (er2_a_night): propped up in the ER bed, pain, the city dark outside ----------
  const EA = 'er2_a_night', o15 = { seated: 1, bed: 1 }, p15 = propped(EA, 'hero', 'er273', o15, 1, 1.7), z15 = X.headZ(p15, 430); sit(EA, { p: p15, act: 'er273', o: o15 });
  X.whip(c14, { dx: -150 });
  X.shot(EA, c14, c15, { label: '15 he spends the night in the ER (propped up)', cam: X.KC(c14, [[c14, p15.hx - 0.2 * p15.r, p15.hy + 1.2 * p15.r, z15 * 0.97], [c15, p15.hx - 0.2 * p15.r, p15.hy + 1.15 * p15.r, z15 * 1.05]]),
    people: [{ ...X.who('me', p15, [[c14, 'er273', o15]]), yaw: 0.4 }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- V16 "getting medicine for the pain." (er2_b_night): the nurse, standing straight, squeezes the IV bag ----------
  const EB = 'er2_b_night', pN0 = X.place(EB, 'nurse', 'nurse', 'iv273', {}, 0.25, -1), HK = [pN0.hx + 1.75 * pN0.r * pN0.f, pN0.hy - 0.55 * pN0.r], sB = pN0.r / 150;
  const oN = { tgt: toRig(pN0, [HK[0] - 0.42 * pN0.r * pN0.f, HK[1] + 0.6 * pN0.r]) }, pN = X.place(EB, 'nurse', 'nurse', 'iv273', oN, 0.25, -1), zN = X.headZ(pN, 420);
  X.whip(c15, { dx: 150 });
  X.shot(EB, c15, tGag, { label: '16 medicine: the nurse squeezes the IV bag', so: { under: (g, tl, v, t) => ivBag(g, HK[0], HK[1], sB, t) }, cam: X.KC(c15, [[c15, (pN.hx + HK[0]) / 2, pN.hy + 0.6 * pN.r, zN * 0.97], [tGag, (pN.hx + HK[0]) / 2, pN.hy + 0.55 * pN.r, zN * 1.04]]),
    people: [{ ...X.who('nurse', pN, [[c15, 'iv273', oN]], { clipBelow: pN.hy + 3.45 * pN.r }), yaw: 0.4 }], fore: [layer(EB, 'mid')] });
  X.key(c15, tGag, 'iv', () => [HK[0] - 0.45 * pN.r, HK[1], HK[0] + 0.45 * pN.r, HK[1] + 1.25 * pN.r]);
  // ---------- V17 THE GAG, HARD CUT (music stops) "Now he wears his shoes to bed," (bed_teen_b): asleep, smiling; his red sneakers poke up at the foot of the blanket ----------
  const BB = 'bed_teen_b', p17 = X.place(BB, 'lieHead', 'hero', 'sleep273', {}, 0.25, 1), LH = pt(BB, 'lieHead'), LC = pt(BB, 'lieChest'), ax = [LC[0] - LH[0], LC[1] - LH[1]], aL = hypot(ax[0], ax[1]), dv = [ax[0] / aL, ax[1] / aL];
  const FT = [p17.hx + dv[0] * 5.0 * p17.r, p17.hy + dv[1] * 5.0 * p17.r], aF = atan2(dv[1], dv[0]) - PI / 2, sF = p17.r / 210, nv = [-dv[1], dv[0]];
  const L17 = min(p17.hx, FT[0]) - 1.5 * p17.r, R17 = max(p17.hx, FT[0]) + 1.6 * p17.r, z17 = min(X.headZ(p17, 360), 1080 / (R17 - L17)), cx17 = (L17 + R17) / 2, cy17 = (p17.hy + FT[1]) / 2 + 0.2 * p17.r;
  const shoes = (g, tl, v, t) => { [[-0.32, 0], [0.32, 0.6]].forEach(([o, ph]) => { const x = FT[0] + nv[0] * o * p17.r, y = FT[1] + nv[1] * o * p17.r; B.sneaker(g, x, y, sF, aF + 0.05 * sin(t * 1.5 + ph), B.RED); }); };
  X.shot(BB, tGag, c17, { label: '17 gag: now he wears his shoes to bed', cam: X.KC(tGag, [[tGag, cx17, cy17, z17 * 0.98], [c17, cx17, cy17 - 6, z17 * 1.04]]),
    people: [{ ...X.who('me', p17, [[tGag, 'sleep273', {}]], { clipBelow: p17.hy + 0.95 * p17.r }), front: true }], fore: [layer(BB, 'blanket'), shoes] });
  X.key(tGag, c17, 'shoes', () => [FT[0] - 1.2 * p17.r, FT[1] - 1.2 * p17.r, FT[0] + 1.2 * p17.r, FT[1] + 1.2 * p17.r]);
  // ---------- V18 [gag board] "so nothing can move in." (the foot of his bed: a little black widow with a suitcase walks up, the shoe wiggles, she walks away) ----------
  X.whip(c17, { dx: 150 });
  X.board(B.tenantBoard, c17, END, { label: '18 gag board: nothing can move in (the spider with a suitcase walks away)', bg: '#2A3A9A', diagram: false, o: { bump: w(9, 'move') - c17, turn: w(9, 'move') - c17 + 0.3 }, cam: X.KC(c17, [[c17, 680, 1020, 1.15], [END, 700, 1030, 1.22]], false) });
  // ---------- plates: seats ----------
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['shoes', 'er', 'sneakers', 'back', 'step', 'overnight', 'sharp', 'pinch', 'toe', 'cramp', 'foot', 'climbs', 'leg', 'mom', 'belly', 'rock', 'doctors', 'tiny', 'bite', 'black', 'widow', 'hiding', 'shoe', 'night', 'medicine', 'pain', 'bed', 'nothing', 'move'], yAt: () => 1480 });
  X.sf(c1 - 0.1, 'whoosh', -12); X.sf(c3 + 0.27, 'thump', -11); X.sf(w(3, 'pinch') + 0.04, 'pop', -10); X.sf(c7 - 0.1, 'whoosh', -12); X.sf(w(5, 'hard') + 0.02, 'thump', -12); X.sf(w(5, 'rock') + 0.02, 'thump', -9);
  X.sf(tBite + 0.03, 'ding', -14); X.sf(w(7, 'widow'), 'lowhit', -11); X.sf(c14 - 0.1, 'whoosh', -12); X.sf(tGag, 'lowhit', -9); X.sf(w(9, 'move') + 0.06, 'boing', -13);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c11, c13, 'ward'], [c14, tGag, 'ward']] });
}
