// kit/wide/v3l316.js (W7j 12-20, K2/K3): s316 "What If You Crossed Your Legs Too Long". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face/lean/legs tucked), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row, objects have no faces. Models: v3l306.js, v3l311.js (street walk), v3l292.js (fall), v3lk3t.js (docSqueeze).
// The crossed legs: the rig's far leg is tucked behind the near one (act flag cross: 1) and the top leg is drawn on top by boards316.crossLeg (the s306 mitt / s290 ring overlay method).
// Shots (who: pose): 1a living_a hero sitCouch crossed (frame 0) | 1b bed_teen_a hero shrug (foot dead) | 2a class_a hero thinking | 2b board crossed legs under a desk | 3a living_w hero phone (couch, crossed) |
//   3b living_c hero sitChair (armchair profile, crossed) | 4a living_a hero standUp | 4b hall_b hero walk (foot slaps) | 5 kitchen_c hero stand -> fall | 6a car_s mom drive | 6b car_ps hero winceHand? no: sitChair |
//   7a clinic_c hero sitChair + doc docSqueeze (knee) | 7b board nerve | 8 street_b hero cheer + mom stand | 9a class_a hero sitChair rigid + friend shocked | 9b bed_teen_a hero sitCouch upright BIG, feet flat (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carSeat, carRider, carDriver, standOn, ACTIONS, CAST, joints, quad } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards316.js';
const ANG = ['living_a', 'bed_teen_a', 'class_a', 'living_w', 'living_v', 'kitchen_b', 'hall_b', 'kitchen_c', 'car_s', 'car_ps', 'clinic_c', 'street_b'];
const X = await S0('s316-crossed-his-legs', ANG);
const { sin, cos, max, min, PI, abs, hypot } = Math;
const HE = { ...REAL_CAST.guyE, hair: 'buzz', beard: null, s: 0.96 };   // a TEEN (class, "his mom takes him"): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'hoodie', top: '#E0763A', pants: '#2F3A5A' };
CAST.mom = { ...REAL_CAST.girlC, skin: HE.skin, hairCol: HE.hairCol, brow: HE.hairCol, hair: 'bob', age: 1, kind: 'jacket', top: '#B8478A', inner: '#F6E7D8', pants: '#34405A', s: 1.02 };   // family: his skin + hair, clearly older
CAST.doc = { ...REAL_CAST.docA };
const a2 = (x) => (x > 0 ? 1 : -1);
const PS = (pose, o = {}) => ({ pose, ...o });
// the wrapper: only face / head / lean; cross: 1 tucks the far leg behind the near one (the top leg is the overlay)
ACTIONS.sw316 = (t, o = {}) => { const { sw = 0.2, hd = 0, ln = 0, cross = 0, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1) + hd; if (o.ticks) P.head += 0.2 * (ss((t - 0.5) / 0.06) - ss((t - 0.9) / 0.06) - ss((t - 1.1) / 0.06) + ss((t - 1.5) / 0.06)); P.lean += ln; if (cross && P.lF && P.lB) P.lB = P.lF.slice(); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  // the crossed top leg drawn on the seated hero (every frame follows the pose)
  const crossFx = (q, t0) => (g, a, b, t) => { const u = t - t0, H = X.jointAt(q.p, q.act, u, q.o, 'H'), K = X.jointAt(q.p, q.act, u, q.o, 'KF'), A = X.jointAt(q.p, q.act, u, q.o, 'AF'); B.crossLeg(g, H, K, A, q.p.f, q.p.sc, CAST.hero, 1, q.o.bob ? 0.45 + 0.45 * sin(u * 7) : (q.o.sag || 0)); };
  // ---- cut times (absolute seconds, on words) ----
  const c1 = w(1, 'stopped') - 0.05, c2 = L0(2), c2b = w(2, 'leg') - 0.05, c3 = L0(3), c3b = w(3, 'on') - 0.05, c4 = L0(4), c4b = w(4, 'foot') - 0.05, c5 = L0(5), tFall = w(5, 'trips') - 0.1, c6 = L0(6), c6b = w(6, 'him') - 0.05,
    c7 = L0(7), c7b = w(7, 'A') - 0.05, c8 = L0(8), c9 = L0(9), c9b = w(9, 'feet') - 0.05;
  // ---------- 1a FRAME 0 "This guy crossed his legs, and his foot" (living_a): on the couch, one leg crossed tight over the other ----------
  const LA = 'living_a', o1 = PS('sitCouch', { seated: 1, furn: false, at: 0.1, ex: 'determined', sw: 2.2, cross: 1, bob: 1 }), q1 = seated(LA, 'couchHip', 'hero', 'sw316', o1, 1), p1 = q1.p, z1 = X.headZ(p1, 360);
  X.shot(LA, 0, c1, { label: '1a he crossed his legs (frame 0: on the couch, one leg crossed over the other)', cam: push(0, c1, p1.hx + 0.2 * p1.r, p1.hy + 2.9 * p1.r, z1 * 0.97, 1.05),
    people: [X.who('me', p1, [[-1, 'sw316', q1.o]])], fore: [crossFx(q1, -1), layer(LA, 'table')] });
  // ---------- 1b "stopped working. Here's why." (bed_teen_a): on the bed edge, palms up, scared, staring at the dead foot ----------
  const BA = 'bed_teen_a', o2 = PS('shrug', { seated: 1, furn: false, at: 0.15, hold: 1.6, ex: 'scared', hd: 0.18, sw: 0.4 }), q2 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw316', o2, 1), p2 = q2.p, z2 = X.headZ(p2, 400);
  X.shot(BA, c1, c2, { label: '1b his foot stopped working (bed edge: palms up, scared, looking at his foot)', cam: push(c1, c2, p2.hx + 0.1 * p2.r, p2.hy + 1.5 * p2.r, z2 * 0.97, 1.05), people: [X.who('me', p2, [[c1 - 1, 'sw316', q2.o]])] });
  // ---------- 2a "He sits in class with one" (class_a): at his desk, chin on hand ----------
  const CA = 'class_a', o3 = PS('sitChair', { seated: 1, furn: false, at: 0.1, ex: 'flat', hd: 0.05, sw: 0.5 }), q3 = seated(CA, 'hip', 'hero', 'sw316', o3, 1), p3 = q3.p, z3 = X.headZ(p3, 380);
  X.shot(CA, c2, c2b, { label: '2a he sits in class (at his desk, chin on his hand)', cam: push(c2, c2b, p3.hx + 0.3 * p3.r, p3.hy + 1.5 * p3.r, z3 * 0.97, 1.05),
    people: [{ ...X.who('me', p3, [[c2 - 1, 'sw316', q3.o]], { clipBelow: 2112 }), hideBelow: 'FB' }], fore: [layer(CA, 'mid')] });
  // ---------- 2b [board] "one leg crossed over the other, right on the knee." ----------
  X.board(B.legsDesk, c2b, c3, { label: '2b board: under the desk one leg crossed over the other, a red ring pulses on the knee', bg: '#1B5E7A', diagram: false, o: { pants: CAST.hero.pants }, cam: X.KC(c2b, [[c2b, 540, 960, 1.0], [c3, 540, 975, 1.05]], false) });
  // ---------- 3a "At home, he plays games on" (living_w): wide on the couch, crossed legs, thumbs on a phone ----------
  const LW = 'living_w', o4 = PS('phone', { seated: 1, furn: false, at: 0.1, ex: 'focus', sw: 1.2, cross: 1, bob: 1 }), q4 = seated(LW, 'couchHip', 'hero', 'sw316', o4, 1), p4 = q4.p, z4 = X.headZ(p4, 300);
  X.shot(LW, c3, c3b, { label: '3a at home he plays games on the couch (wide, crossed legs, on his phone)', cam: push(c3, c3b, p4.hx + 0.2 * p4.r, p4.hy + 2.6 * p4.r, z4 * 0.97, 1.05),
    people: [X.who('me', p4, [[c3 - 1, 'sw316', q4.o]])], fore: [crossFx(q4, c3 - 1), layer(LW, 'table')] });
  // ---------- 3b "the couch the same way all evening." (living_v): the TV from the couch, his game keeps going (no person: an insert) ----------
  const LV = 'living_v', TQ = quad(LV, 'tv'), tx0 = min(TQ[0][0], TQ[3][0]), ty0 = min(TQ[0][1], TQ[1][1]), tw = max(TQ[1][0], TQ[2][0]) - tx0, th = max(TQ[2][1], TQ[3][1]) - ty0, tcx = tx0 + tw / 2, tcy = ty0 + th / 2;
  X.shot(LV, c3b, c4, { label: '3b the same way all evening (the TV from the couch: his game is still going)', cam: X.KC(c3b, [[c3b, tcx, tcy + 200, 0.95], [c4, tcx, tcy + 185, 1.03]]), people: [], fore: [(g, a, b, t) => B.gameTV(g, tx0, ty0, tw, th, t - c3b)] });
  X.key(c3b, c4, 'tv', () => [tx0, ty0, tx0 + tw, ty0 + th]);
  // ---------- 4a "When he stands up," (living_a): he rises from the couch ----------
  const o6 = PS('standUp', { furn: false, ex: 'worried' }), q6 = seated(LA, 'couchHip', 'hero', 'sw316', { ...o6, seated: 0 }, 1), p6 = q6.p, z6 = X.headZ(p6, 280), dxs = (ACTIONS.pose(2, o6).dx || 57.7) * p6.sc * p6.f;
  X.shot(LA, c4, c4b, { label: '4a when he stands up (he gets up from the couch, worried)', cam: push(c4, c4b, p6.hx + 0.6 * dxs, p6.hy + 2.3 * p6.r, z6 * 0.95, 1.04), people: [X.who('me', p6, [[c4 - 0.05, 'sw316', q6.o]])], fore: [layer(LA, 'table')] });
  // ---------- 4b "his foot is numb and slaps the floor." (hall_b): a stiff walk down the hall, the foot slaps ----------
  const HB = 'hall_b', R7 = PS('walk', { rate: 0.28, ex: 'worried', hd: 0.2 }), T7 = c4b - 0.2, p7 = X.place(HB, 'head', 'hero', 'sw316', R7, 0.25, 1), z7 = X.headZ(p7, 330) * 0.95;
  const dx7 = (t) => (ACTIONS.pose(t - T7, R7).dx || 0) * p7.f * p7.sc, hx7 = (t) => X.jointAt(p7, 'sw316', t - T7, R7, 'Hd')[0] + dx7(t);
  { const sh = (810 - dx7(c5) / 2) - p7.hx; p7.x += sh; p7.hx += sh; p7.chest = [p7.chest[0] + sh, p7.chest[1]]; p7.belly = [p7.belly[0] + sh, p7.belly[1]]; }
  const half7 = 540 / z7, cx7 = (t) => max(half7, min(1620 - half7, hx7(t) + 0.3 * p7.r)), kf7 = []; for (let t = c4b; t < c5; t += 0.2) kf7.push([t, cx7(t), p7.hy + 1.9 * p7.r, z7 * (0.98 + 0.02 * (t - c4b))]); kf7.push([c5, cx7(c5), p7.hy + 1.9 * p7.r, z7 * 1.03]);
  let yMax7 = 0; for (let t = c4b; t < c5; t += 1 / 30) yMax7 = max(yMax7, X.jointAt(p7, 'sw316', t - T7, R7, 'AF')[1]);
  const slap7 = (g, a, b, t) => { const A = X.jointAt(p7, 'sw316', t - T7, R7, 'AF'), k = 1 - (yMax7 - A[1]) / (0.16 * p7.r); if (k <= 0) return; const x = A[0] + dx7(t), y = yMax7 + 0.1 * p7.r;
    g.save(); g.globalAlpha = min(1, k * 1.4); g.strokeStyle = '#FFF4D6'; g.lineWidth = 0.08 * p7.r; g.lineCap = 'round'; for (let i = 0; i < 4; i++) { const an = -0.35 - i * 0.7; g.beginPath(); g.moveTo(x + 0.45 * p7.r * Math.cos(an), y + 0.35 * p7.r * Math.sin(an)); g.lineTo(x + 0.85 * p7.r * Math.cos(an), y + 0.65 * p7.r * Math.sin(an)); g.stroke(); } g.restore(); };
  X.shot(HB, c4b, c5, { label: '4b his foot is numb and slaps the floor (down the hall, a stiff walk, the camera follows)', cam: X.KC(c4b, kf7), people: [X.who('me', p7, [[T7, 'sw316', R7]])], fore: [slap7] });
  // ---------- 5 "He can't lift the front of his foot, and he trips over it." (kitchen_c): he steps, then drops to the tiles ----------
  const KC = 'kitchen_c', o8 = PS('stand', { ex: 'worried', hd: 0.15 }), o8f = PS('fall', { ex: 'pain', stay: 1, at: 0.05 }), p8 = standOn(X, KC, 'counter', 'hero', 'sw316', o8, 1), z8 = X.headZ(p8, 300);
  X.shot(KC, c5, c6, { label: '5 he cannot lift the front of his foot and trips (kitchen: he stands, then falls)', cam: X.KC(c5, [[c5, p8.hx - 0.3 * p8.r, p8.hy + 1.4 * p8.r, z8 * 1.0], [c5 + 1.2, p8.hx - 0.3 * p8.r, p8.hy + 1.4 * p8.r, z8 * 1.14], [tFall - 0.2, p8.hx - 0.3 * p8.r, p8.hy + 1.4 * p8.r, z8 * 1.15], [tFall + 0.5, p8.hx - 0.6 * p8.r, p8.hy + 1.9 * p8.r, z8 * 0.8], [c6, p8.hx - 0.6 * p8.r, p8.hy + 1.9 * p8.r, z8 * 0.85]]),
    people: [{ ...X.who('me', p8, [[c5 - 1, 'sw316', o8], [tFall, 'sw316', o8f]]), yaw: 0.45 }] });
  // ---------- 6a "His mom takes him" (car_s): mom at the wheel in profile ----------
  const CS = 'car_s', qS = sit(CS, carDriver(X, CS, 'mom', 1, { steer: 0.3, ex: 'worried' })), pS = qS.p, z9 = X.headZ(pS, 400);
  X.shot(CS, c6, c6b, { label: '6a his mom takes him (car: mom at the wheel in profile)', cam: push(c6, c6b, pS.hx + 0.9 * pS.r * pS.f, pS.hy + 1.5 * pS.r, z9 * 0.98, 1.04), people: [X.who('mom', pS, [[c6 - 1, qS.act, qS.o]])], fore: [layer(CS, 'console')] });
  // ---------- 6b "to the doctor." (car_ps): he rides in the passenger seat, looking down at his foot ----------
  const CP = 'car_ps', o9 = PS('sitChair', { furn: false, at: 0.1, ex: 'worried', hd: 0.2, sw: 0.4 }), q9 = sit(CP, carRider(X, CP, 'hero', 1, 'sw316', o9)), p9 = q9.p, z10 = X.headZ(p9, 380);
  X.shot(CP, c6b, c7, { label: '6b to the doctor (car: he rides in the passenger seat, looking at his foot)', cam: push(c6b, c7, p9.hx + 0.1 * p9.r, p9.hy + 1.3 * p9.r, z10 * 0.96, 1.05), people: [X.who('me', p9, [[c6b - 1, 'sw316', q9.o]])] });
  // ---------- 7a "The doctor presses the side of his knee." (clinic_c): he sits on the exam table, the doctor presses his knee ----------
  const CC = 'clinic_c', o10p = PS('sitChair', { seated: 1, furn: false, ex: 'worried' }), q10 = seated(CC, 'patHip', 'hero', 'sw316', o10p, 1), p10 = q10.p;
  const Kj = X.jointAt(p10, 'sw316', 0, q10.o, 'KF'), Kt = [Kj[0] + 0.1 * p10.r, Kj[1] - 0.15 * p10.r], to10 = [64, -66], o10d = PS('docSqueeze', { to: to10 }), sc10 = 0.25 * ppm(CC, 'patHip') / 62;
  const J10 = joints(ACTIONS.pose(1.5, o10d)), pDoc = X.place(CC, [Kt[0] - (J10.Hd[0] - to10[0]) * sc10, Kt[1] + (J10.Hd[1] - to10[1]) * sc10, ppm(CC, 'patHip')], 'doc', 'sw316', { ...o10d, _t0: 1.5 }, 0.25, -1);
  const z11 = min(X.headZ(p10, 320), 1080 / (abs(p10.hx - pDoc.hx) + 3.4 * p10.r));
  X.shot(CC, c7, c7b, { label: '7a the doctor presses the side of his knee (clinic: he sits on the table, the doctor presses his knee)', cam: push(c7, c7b, (p10.hx + pDoc.hx) / 2, Kj[1] - 1.2 * p10.r, z11 * 0.98, 1.05),
    people: [X.who('me', p10, [[c7 - 1, 'sw316', q10.o]]), X.who('doc', pDoc, [[c7 - 1, 'sw316', o10d]])] });
  // ---------- 7b [board] "A nerve got squashed by his own leg." ----------
  X.board(B.nerveBoard, c7b, c8, { label: '7b board: a nerve (yellow cord) squashed between the top leg and the knee bone, the foot below goes grey and droops', bg: '#2A1850', diagram: false, o: { skin: HE.skin, pants: CAST.hero.pants }, cam: X.KC(c7b, [[c7b, 540, 960, 1.0], [c8, 540, 975, 1.05]], false) });
  // ---------- 8 "Weeks later, his foot works again." (street_b): he hops, fists up, mom next to him smiling ----------
  const SB = 'street_b', o11 = PS('cheer', { ex: 'happy', at: 0.2 }), o11m = PS('stand', { ex: 'happy', sw: 0.5 }), p11 = standOn(X, SB, 'walk', 'hero', 'sw316', o11, 1), z12 = X.headZ(p11, 330), p11m = standOn(X, SB, 'curb', 'mom', 'sw316', o11m, 1); { const sh = 0.9 * p11m.r; p11m.x += sh; p11m.hx += sh; p11m.chest = [p11m.chest[0] + sh, p11m.chest[1]]; p11m.belly = [p11m.belly[0] + sh, p11m.belly[1]]; }
  X.shot(SB, c8, c9, { label: '8 weeks later his foot works again (street: he hops with his fists up, mom smiles beside him)', cam: push(c8, c9, (p11.hx + p11m.hx) / 2, p11.hy + 1.6 * p11.r, z12 * 0.9, 1.05),
    people: [X.who('mom', p11m, [[c8 - 1, 'sw316', o11m]]), X.who('me', p11, [[c8 - 1, 'sw316', o11]])] });
  // ---------- 9a "Now he sits with both" (kitchen_b): at the kitchen table, bolt upright, stiff ----------
  const KB = 'kitchen_b', o12 = PS('sitCouch', { seated: 1, furn: false, at: 0.1, ex: 'flat', sw: 0, ln: 0.14, hd: -0.08 }), q12 = seated(KB, 'seatHip', 'hero', 'sw316', o12, 1), p12 = q12.p, z13 = X.headZ(p12, 380);
  X.shot(KB, c9, c9b, { label: '9a now he sits with both (kitchen table: bolt upright, stiff)', cam: push(c9, c9b, p12.hx + 0.2 * p12.r, p12.hy + 1.5 * p12.r, z13 * 0.97, 1.04),
    people: [X.who('me', p12, [[c9 - 1, 'sw316', q12.o]])] });
  // ---------- 9b THE PUNCHLINE "feet flat on the floor, like a robot." (living_w): on a plain chair on the rug, bolt upright, both feet flat on the floor, BIG ----------
  const o13 = PS('sitChair', { furn: true, at: 0.1, ex: 'flat', sw: 0, hd: -0.1, ticks: 1 }), p13 = standOn(X, LW, 'stand', 'hero', 'sw316', o13, 1), z14 = X.headZ(p13, 300);
  X.shot(LW, c9b, END, { label: '9b PUNCHLINE: both feet flat on the floor like a robot (living room: on a chair, bolt upright, stiff, both feet flat on the rug)', cam: push(c9b, END, p13.hx + 0.1 * p13.r, p13.hy + 2.9 * p13.r, z14 * 0.95, 1.03),
    people: [X.who('me', p13, [[c9b - 1, 'sw316', o13]])] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['legs', 'foot', 'nerve', 'knee', 'numb', 'flat', 'robot', 'trips'], yAt: (t) => (t >= c9b ? 1560 : 1480) });
  X.sf(w(4, 'slaps') + 0.05, 'thump', -10); X.sf(tFall, 'thump', -9); X.sf(c7b + 0.2, 'ding', -12); X.sf(w(9, 'robot'), 'tick', -12); X.sf(w(2, 'crossed') + 0.1, 'pop', -13);
  return X.done({ music: { t0: 0, t1: c9b }, beds: [[c7, c7b, 'ward']] });
}
