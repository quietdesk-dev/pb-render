// kit/wide/v3l280.js (W6e 12-20, K2): s280 "What If You Bent Over to Tie Your Shoes". Poses ONLY from the K2 kit (bend = the kit's o.tilt), clean cuts, no pans/orbits, no same pose back to back.
// Shot list (hero pose): 1 stand+tilt kitchen_c (bends, frame 0) | 2 board laces (hands tie) | 3 clutchStomach+tilt kitchen_b (stuck, rising fails) | 4 mom drive car_s (honk) | 5 stand+tilt kitchen_a (bends fast) |
//   6 shocked+tilt kitchen_g (the back grabs) | 7 board spine clamp | 8 walk+tilt living_b (shuffles bent) | 9 sitChair+tilt car_ps (folded in) | 10 mom drive car_s | 11 doc talk clinic_b |
//   12 lieBed clinic_d | 13 walk+tilt street_c (a week bent) | 14 stand+tilt living_a (GAG: finds the lost things under the couch, hero big).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carDriver, carRider, carSeat, standOn, ACTIONS, CAST } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards280.js';
const ANG = ['kitchen_c', 'kitchen_b', 'car_s', 'kitchen_a', 'kitchen_g', 'living_b', 'car_ps', 'clinic_b', 'clinic_d', 'street_c', 'living_a'];
const X = await S0('s280-tied-shoes-back-locked', ANG);
const { sin, min, max, PI, hypot } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', s: 0.96 };   // a TEEN (school story): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#8A4AE0', pants: '#2A3E7A' };
CAST.mom = { ...REAL_CAST.girlA, skin: HE.skin, hairCol: HE.hairCol, brow: HE.hairCol, hair: 'long', kind: 'sweater', top: '#2E9E8A', pants: '#3A3F5A', s: 1.02 };   // family: his skin + hair
CAST.doc = { ...REAL_CAST.docB };
const PS = (pose, o = {}) => ({ pose, ...o });
// bend280 (a kit pose + the kit's o.tilt animated: the whole upper body turns forward about the hip, the arms keep their pose; the face stays up). o.p = base pose, o.a -> o.b = tilt rad, o.t0/o.dur = when
ACTIONS.bend280 = (t, o = {}) => { const th = lerp(o.a ?? 0, o.b ?? 1, ss((t - (o.t0 ?? 0)) / (o.dur ?? 1))) + (o.wob ?? 0) * sin(t * (o.wf ?? 5)); const P = ACTIONS.pose(t, { ...o, pose: o.p ?? 'stand', tilt: th }); P.head -= (o.hc ?? 0.5) * th + (o.hw ?? 0.05) * sin(t * 3.1); return P; };
export default function spec() {
  const { w } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const JX = (p, act, o, t0, nm = 'Hd') => (t) => { const J = X.jointAt(p, act, t - t0, o, nm), d = (ACTIONS[act](t - t0, o).dx || 0) * p.f * p.sc; return [J[0] + d, J[1]]; };
  // camera that follows the head of a bent person: [x, y] = head + (dx, dy) radii
  const follow = (p, act, o, ts, t0, t1, z, dx = 0, dy = 1.3, k0 = 0.97, k1 = 1.04) => { const H = JX(p, act, o, ts), mid = (t0 + t1) / 2;
    return X.KC(t0, [[t0, H(t0)[0] + dx * p.r, H(t0)[1] + dy * p.r, z * k0], [mid, H(mid)[0] + dx * p.r, H(mid)[1] + dy * p.r, z * (k0 + k1) / 2], [t1, H(t1)[0] + dx * p.r, H(t1)[1] + dy * p.r, z * k1]]); };
  // ---- word times ----
  const c1 = w(1, 'and') - 0.05, c2 = w(1, "here's") - 0.05, c3 = w(2, 'ride') - 0.05, c4 = w(3, 'he') - 0.05, c5 = w(3, 'something') - 0.05, c6 = w(4, 'muscles') - 0.05, c7 = w(4, 'fist') + 0.1;
  const c8 = w(6, 'mom') - 0.05, c9 = w(6, 'like') - 0.05, c10 = w(7, 'doctor') - 0.05, c11 = w(7, 'locked') - 0.05, c12 = w(8, 'so') - 0.05, c13 = w(9, 'down') - 0.05, tFind = w(9, 'finds');
  // ---- V1 FRAME 0 "This guy tied his shoes" (kitchen_c): he is already bending to his shoe (the tilt eases down in the first second) ----
  const K1 = 'kitchen_c', o1 = { p: 'stand', a: 0.1, b: 1.05, t0: 0.1, dur: 0.9, ex: 'determined' }, p1 = standOn(X, K1, 'chair', 'hero', 'pose', PS('stand'), 1), z1 = X.headZ(p1, 400);
  X.shot(K1, 0, c1, { label: '1 he bends down to his shoe (frame 0)', cam: follow(p1, 'bend280', o1, -0.2, 0, c1, z1, 0.2, 1.2, 0.98, 1.05), people: [{ ...X.who('me', p1, [[-0.2, 'bend280', o1]]), yaw: 0.2 }] });
  // ---- V2 [board] "shoes and couldn't stand back up." the hands tie the laces; a jolt on 'stand' ----
  X.board(B.laceBoard, c1, c2, { label: '2 board: his hands tie the laces tight', bg: '#F2B84A', diagram: false, o: { skin: HE.skin, sleeve: CAST.hero.top, jolt: w(1, 'stand') - c1 }, cam: X.KC(c1, [[c1, 540, 960, 1.0], [c2, 540, 985, 1.05]], false) });
  // ---- V3 "Here's why." (kitchen_b): stuck bent, hands on his belly, tries to rise and can't ----
  const K3 = 'kitchen_b', o3 = { p: 'clutchStomach', a: 0.7, b: 0.95, t0: 0.2, dur: 1.2, wob: 0.07, wf: 4, ex: 'pain' }, p3 = standOn(X, K3, 'chair', 'hero', 'pose', PS('stand'), -1), z3 = X.headZ(p3, 400);
  X.shot(K3, c2, c3, { label: "3 he's stuck bent over and can't rise", cam: follow(p3, 'bend280', o3, c2 - 0.1, c2, c3, z3, -0.2, 1.2), people: [{ ...X.who('me', p3, [[c2 - 0.1, 'bend280', o3]]), yaw: 0.3 }] });
  // ---- V4 "his ride is honking outside." (car_s): mom at the wheel, hand on the horn ----
  const CS = 'car_s', qD = sit(CS, carDriver(X, CS, 'mom', 1, { steer: [[0, -0.3], [1.6, -0.36], [2.6, -0.3]], ex: 'worried' })), pD = qD.p, zD = X.headZ(pD, 390), gX = pt(CS, 'gripL')[0];
  X.shot(CS, c3, c4, { label: '4 his mom honks outside (car)', cam: X.KC(c3, [[c3, (pD.hx + gX) / 2, pD.hy + 1.25 * pD.r, zD * 0.97], [c4, (pD.hx + gX) / 2, pD.hy + 1.25 * pD.r, zD * 1.04]]), people: [X.who('mom', pD, [[c3 - 1, qD.act, qD.o]])], fore: [layer(CS, 'console')] });
  // ---- V5 "He bends down fast to tie his shoe," (kitchen_a): a fast bend at the counter side ----
  const K5 = 'kitchen_a', o5 = { p: 'stand', a: 0, b: 1.2, t0: w(3, 'bends') - c4 - 0.05, dur: 0.8, ex: 'worried' }, p5 = standOn(X, K5, 'counter', 'hero', 'pose', PS('stand'), 1), z5 = X.headZ(p5, 400);
  X.shot(K5, c4, c5, { label: '5 he bends down fast to tie his shoe', cam: follow(p5, 'bend280', o5, c4 - 0.1, c4, c5, z5, 0.2, 1.3), people: [{ ...X.who('me', p5, [[c4 - 0.1, 'bend280', o5]]), yaw: 0.25 }] });
  // ---- V6 "something in his back grabs." (kitchen_g): a jolt, hands fly out ----
  const K6 = 'kitchen_g', o6 = { p: 'shocked', a: 0.45, b: 0.8, t0: 0.5, dur: 0.8, at: w(3, 'grabs') - c5 - 0.3, ex: 'pain' }, p6 = standOn(X, K6, 'chair', 'hero', 'pose', PS('stand'), -1), z6 = X.headZ(p6, 410);
  X.shot(K6, c5, c6, { label: '6 something in his back grabs (jolt)', cam: follow(p6, 'bend280', o6, c5 - 0.1, c5, c6, z6, -0.2, 1.2), people: [{ ...X.who('me', p6, [[c5 - 0.1, 'bend280', o6]]), yaw: 0.3 }] });
  // ---- V7 [board] "The muscles along his spine clamp down like a fist." ----
  X.board(B.spineBoard, c6, c7, { label: '7 board: the muscles along the spine clamp like a fist', bg: '#C0392B', o: { clamp: w(4, 'clamp') - c6 }, cam: X.KC(c6, [[c6, 540, 960, 1.0], [c7, 540, 990, 1.05]], false) });
  X.shake(w(4, 'clamp') + 0.05, 14, 0.25);
  // ---- V8 "He's stuck bent over like a question mark." (living_b): he shuffles past the couch, bent ----
  const LB = 'living_b', W8 = { p: 'walk', rate: 0.28, a: 1.05, b: 1.1, t0: 0, dur: 1, wob: 0.03, wf: 3, ex: 'pain' }, p8 = standOn(X, LB, 'stand', 'hero', 'pose', PS('stand'), 1), z8 = X.headZ(p8, 380);
  X.shot(LB, c7, c8, { label: "8 he's stuck bent like a question mark, shuffling", cam: follow(p8, 'bend280', W8, c7 - 0.2, c7, c8, z8, 0.3, 1.3, 0.98, 1.04), people: [{ ...X.who('me', p8, [[c7 - 0.2, 'bend280', W8]]), yaw: 0.35 }], fore: [layer(LB, 'couch')] });
  // ---- V9 "His mom has to fold him into the car" (car_ps): he folds in, knees up, bent forward ----
  const CP = 'car_ps', o9 = { p: 'sitChair', seated: 1, furn: false, a: 0.15, b: 1.0, t0: w(6, 'fold') - c8 - 0.2, dur: 0.7, ex: 'pain' }, q9 = sit(CP, carRider(X, CP, 'hero', 1, 'bend280', o9)), p9 = q9.p, z9 = X.headZ(p9, 400);
  X.shot(CP, c8, c9, { label: '9 mom folds him into the car (bent, knees up)', cam: follow(p9, 'bend280', q9.o, c8 - 0.1, c8, c9, z9, 0.1, 1.3), people: [X.who('me', p9, [[c8 - 0.1, 'bend280', q9.o]])], fore: [layer(CP, 'console')] });
  // ---- V10 "like a lawn chair." (car_s): mom at the wheel, a glance ----
  X.shot(CS, c9, c10, { label: '10 mom drives, "like a lawn chair"', cam: X.KC(c9, [[c9, (pD.hx + gX) / 2, pD.hy + 1.25 * pD.r, zD * 0.97], [c10, (pD.hx + gX) / 2, pD.hy + 1.25 * pD.r, zD * 1.04]]), people: [X.who('mom', pD, [[c9 - 1, qD.act, qD.o]])], fore: [layer(CS, 'console')] });
  // ---- V11 "The doctor says his back muscles locked up," (clinic_b): the doctor explains ----
  const KB = 'clinic_b', o11 = PS('talk', { beats: [0.3, 0.9, 1.4] }), q11 = seated(KB, 'docHip', 'doc', 'pose', o11, -1), p11 = q11.p, z11 = X.headZ(p11, 420);
  X.shot(KB, c10, c11, { label: '11 the doctor: his back muscles locked up', cam: X.KC(c10, [[c10, p11.hx - 0.3 * p11.r, p11.hy + 1.3 * p11.r, z11 * 0.97], [c11, p11.hx - 0.3 * p11.r, p11.hy + 1.3 * p11.r, z11 * 1.04]]), people: [{ ...X.who('doc', p11, [[c10 - 1, 'pose', q11.o]]), yaw: -0.3 }] });
  // ---- V12 "and it'll take days." (clinic_d): he lies on the exam table, in pain ----
  const CD = 'clinic_d', o12 = PS('lieBed', { ex: 'pain' }), p12 = X.place(CD, 'lieHead', 'hero', 'pose', o12, 0.25, 1), z12 = X.headZ(p12, 400);
  X.shot(CD, c11, c12, { label: "12 he lies on the table: it'll take days", cam: X.KC(c11, [[c11, p12.hx + 0.5 * p12.r, p12.hy + 1.2 * p12.r, z12 * 0.97], [c12, p12.hx + 0.5 * p12.r, p12.hy + 1.15 * p12.r, z12 * 1.05]]), people: [{ ...X.who('me', p12, [[c11 - 1, 'pose', o12]], { clipBelow: p12.hy + 1.1 * p12.r }), front: true }], fore: [layer(CD, 'sheet')] });
  // ---- V13 "So for a week, he walks around bent in half." (street_c): walking to school, bent in half ----
  const SC = 'street_c', W13 = { p: 'walk', rate: 0.3, a: 1.2, b: 1.3, t0: 0, dur: 2, wob: 0.03, wf: 3, ex: 'pain' }, p13 = standOn(X, SC, 'walk', 'hero', 'pose', PS('stand'), 1), z13 = X.headZ(p13, 380), T13 = c12 - 0.3;
  X.shot(SC, c12, c13, { label: '13 a week, bent in half, walking', cam: follow(p13, 'bend280', W13, T13, c12, c13, z13, 0.4, 1.4, 0.98, 1.04), people: [{ ...X.who('me', p13, [[T13, 'bend280', W13]]), yaw: 0.4 }] });
  // ---- V14 THE GAG "Down there, he finds everything he ever lost under the couch." (living_a): bent in half at the couch, the lost things pop out ----
  const LA = 'living_a', o14 = { p: 'stand', a: 1.1, b: 1.35, t0: 0, dur: 1.5, ex: 'happy' }, p14 = standOn(X, LA, 'stand', 'hero', 'pose', PS('stand'), -1), z14 = X.headZ(p14, 340), H14 = JX(p14, 'bend280', o14, c13 - 0.1), fl = pt(LA, 'standFeet'), sI = p14.r / 70;
  const items = (g, a, b, t) => B.itemsUnder(g, H14(c13 + 1.2)[0] - p14.f * 0.5 * p14.r, fl[1] - 0.2 * p14.r, sI, t, tFind + 0.1, 0.33);
  X.shot(LA, c13, END, { label: '14 gag: he finds everything he lost under the couch', cam: follow(p14, 'bend280', o14, c13 - 0.1, c13, END, z14, -1.0, 1.9, 0.98, 1.04), people: [{ ...X.who('me', p14, [[c13 - 0.1, 'bend280', o14]]), yaw: 0.3 }], fore: [layer(LA, 'table'), items] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['shoes', 'stand', 'back', 'honking', 'bends', 'fast', 'grabs', 'muscles', 'spine', 'clamp', 'fist', 'stuck', 'bent', 'question', 'mark', 'fold', 'car', 'lawn', 'chair', 'doctor', 'locked', 'days', 'week', 'half', 'lost', 'couch', 'everything'], yAt: () => 1480 });
  X.sf(w(2, 'honking') + 0.02, 'beep', -13); X.sf(w(3, 'grabs') + 0.02, 'thump', -10); X.sf(w(4, 'clamp') + 0.03, 'pop', -9); X.sf(w(9, 'everything') + 0.02, 'ding', -14); X.sf(w(9, 'couch') + 0.03, 'boing', -13);
  return X.done({ music: { t0: 0, t1: c13 }, beds: [[0, c2, 'room'], [c10, c12, 'ward']] });
}
