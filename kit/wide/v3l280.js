// kit/wide/v3l280.js (W6k 12-20, K3): s280 "What If You Bent Over to Tie Your Shoes". Poses ONLY from the K2/K3 kit (tieShoe, bendOver, stuckBent, no tilt), clean cuts, no pans/orbits, no same pose back to back.
// Shot list (hero pose): 1 tieShoe kitchen_c (frame 0) | 2 board laces | 3 stuckBent kitchen_b (stuck) | 4 mom drive car_s | 5 bendOver kitchen_a (bends fast) | 6 stuckBent street_b (the back grabs) | 7 board spine |
//   8 stuckBent+walk living_b | 9 sitChair car_ps (folded in) | 10 mom drive car_s | 11 doc talk clinic_b | 12 lieBed clinic_d | 13 stuckBent+walk street_c | 14 bendOver living_a (GAG: the lost things under the couch, big).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carDriver, carRider, carSeat, standOn, ACTIONS, CAST } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards280.js';
const ANG = ['kitchen_c', 'kitchen_b', 'car_s', 'kitchen_a', 'kitchen_g', 'living_b', 'street_b', 'car_ps', 'clinic_b', 'clinic_d', 'street_c', 'living_a'];
const X = await S0('s280-tied-shoes-back-locked', ANG);
const { sin, min, max, PI, hypot } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', s: 0.96 };   // a TEEN (school story): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#8A4AE0', pants: '#2A3E7A' };
CAST.mom = { ...REAL_CAST.girlA, skin: HE.skin, hairCol: HE.hairCol, brow: HE.hairCol, hair: 'long', kind: 'sweater', top: '#2E9E8A', pants: '#3A3F5A', s: 1.02 };   // family: his skin + hair
CAST.doc = { ...REAL_CAST.docB };
const PS = (pose, o = {}) => ({ pose, ...o });
export default function spec() {
  const { w } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  // ---- bent-person framing (W6k): the K3 bent heads were measured on gate 50599205978: stuckBent head = standing head + (2.76 r ahead, 3.3 r down); bendOver = (2.54 r, 3.53 r) ----
  const MODEL = { stuckBent: [2.76, 3.3], bendOver: [2.54, 3.53] }, clampN = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const shiftP = (p, dx, dy) => { p.x += dx; p.hx += dx; p.y += dy; p.hy += dy; p.chest = [p.chest[0] + dx, p.chest[1] + dy]; p.belly = [p.belly[0] + dx, p.belly[1] + dy]; return p; };
  // bentShot: sets the person's x so the bent figure centres on cx0, moves him UP the plate when the camera would hit the plate bottom, returns the camera centre. H = [x, y] of the bent head (a measured one for walks / tieShoe), hy = the screen y of the head (px)
  const bentShot = (p, kind, o = {}) => { const z = Math.max(0.68, X.headZ(p, o.head ?? 300)), cx0 = o.cx ?? 810; let H;
    if (o.H) { H = o.H.slice(); if (o.slideX) shiftP(p, o.slideX, 0); } else { const [mx, my] = MODEL[kind]; shiftP(p, cx0 - (p.hx + p.f * mx * p.r / 2), 0); H = [p.hx + p.f * mx * p.r, p.hy + my * p.r]; }
    if (o.slideX && o.H) H[0] += o.slideX;
    let cy = H[1] - ((o.hy ?? 880) - 960) / z; const hi = 2880 - 960 / z, dy = Math.max(0, cy - hi); if (dy > 0) { shiftP(p, 0, -dy); H[1] -= dy; cy -= dy; }
    const cx = clampN(o.camX ?? (o.H ? H[0] : (p.hx + H[0]) / 2 + (o.shift ?? 0) * p.r * p.f), 540 / z, 1620 - 540 / z);
    return { x: cx, y: clampN(cy, 960 / z, hi), z }; };
  const still = (t0, t1, c, k0 = 0.98, k1 = 1.03) => X.KC(t0, [[t0, c.x, c.y, c.z * k0], [t1, c.x, c.y, c.z * k1]]);
  // ---- word times ----
  const c1 = w(1, 'and') - 0.05, c2 = w(1, "here's") - 0.05, c3 = w(2, 'ride') - 0.05, c4 = w(3, 'he') - 0.05, c5 = w(3, 'something') - 0.05, c6 = w(4, 'muscles') - 0.05, c7 = w(4, 'fist') + 0.1;
  const c8 = w(6, 'mom') - 0.05, c9 = w(6, 'like') - 0.05, c10 = w(7, 'doctor') - 0.05, c11 = w(7, 'locked') - 0.05, c12 = w(8, 'so') - 0.05, c13 = w(9, 'down') - 0.05, tFind = w(9, 'finds');
  // ---- V1 FRAME 0 "This guy tied his shoes" (kitchen_c): already down on one knee, tying (tieShoe) ----
  const K1 = 'kitchen_c', o1 = PS('tieShoe', { at: 0, ex: 'determined' }), p1 = standOn(X, K1, 'chair', 'hero', 'pose', o1, 1), c1c = bentShot(p1, 'tieShoe', { H: [750, 2150], slideX: 250, camX: 900, hy: 820 });
  X.shot(K1, 0, c1, { label: '1 he ties his shoe on one knee (frame 0)', cam: still(0, c1, c1c, 0.97, 1.05), people: [X.who('me', p1, [[-0.2, 'pose', o1]])] });
  // ---- V2 [board] "shoes and couldn't stand back up." the hands tie the laces; a jolt on 'stand' ----
  X.board(B.laceBoard, c1, c2, { label: '2 board: his hands tie the laces tight', bg: '#F2B84A', diagram: false, o: { skin: HE.skin, sleeve: CAST.hero.top, jolt: w(1, 'stand') - c1 }, cam: X.KC(c1, [[c1, 540, 960, 1.0], [c2, 540, 985, 1.05]], false) });
  // ---- V3 "Here's why." (kitchen_b): stuck bent over (stuckBent: hand on the lower back, frozen) ----
  const K3 = 'kitchen_b', o3 = PS('stuckBent', { at: 0, ex: 'pain' }), p3 = standOn(X, K3, 'chair', 'hero', 'pose', o3, 1), c3c = bentShot(p3, 'stuckBent');
  X.shot(K3, c2, c3, { label: "3 he's stuck bent over and can't rise", cam: still(c2, c3, c3c), people: [X.who('me', p3, [[c2 - 0.1, 'pose', PS('bendOver', { at: 0, ex: 'worried' })], [c2 + 1.3, 'pose', o3]])] });
  // ---- V4 "his ride is honking outside." (car_s): mom at the wheel, hand on the horn ----
  const CS = 'car_s', qD = sit(CS, carDriver(X, CS, 'mom', 1, { steer: [[0, -0.3], [1.6, -0.36], [2.6, -0.3]], ex: 'worried' })), pD = qD.p, zD = X.headZ(pD, 390), gX = pt(CS, 'gripL')[0];
  X.shot(CS, c3, c4, { label: '4 his mom honks outside (car)', cam: X.KC(c3, [[c3, (pD.hx + gX) / 2, pD.hy + 1.25 * pD.r, zD * 0.97], [c4, (pD.hx + gX) / 2, pD.hy + 1.25 * pD.r, zD * 1.04]]), people: [X.who('mom', pD, [[c3 - 1, qD.act, qD.o]])], fore: [layer(CS, 'console')] });
  // ---- V5 "He bends down fast to tie his shoe," (kitchen_a): bendOver, the fast bend on 'bends' ----
  const K5 = 'kitchen_a', o5 = PS('bendOver', { at: w(3, 'bends') - c4 - 0.1, ex: 'worried' }), p5 = standOn(X, K5, 'counter', 'hero', 'pose', PS('stand'), 1), c5c = bentShot(p5, 'bendOver');
  X.shot(K5, c4, c5, { label: '5 he bends down fast to tie his shoe', cam: still(c4, c5, c5c), people: [X.who('me', p5, [[c4 - 0.1, 'pose', o5]])] });
  // ---- V6 "something in his back grabs." (street_b): the pose snaps to stuckBent (hand to the lower back) ----
  const K6 = 'street_b', o6 = PS('stuckBent', { at: w(3, 'grabs') - c5 - 0.2, ex: 'pain' }), p6 = standOn(X, K6, 'curb', 'hero', 'pose', PS('stand'), -1), c6c = bentShot(p6, 'stuckBent');
  X.shot(K6, c5, c6, { label: '6 something in his back grabs (hand to the lower back)', cam: still(c5, c6, c6c), people: [X.who('me', p6, [[c5 - 0.1, 'pose', PS('stand', { ex: 'worried' })], [c5 + 0.2, 'pose', o6]])] });
  // ---- V7 [board] "The muscles along his spine clamp down like a fist." ----
  X.board(B.spineBoard, c6, c7, { label: '7 board: the muscles along the spine clamp like a fist', bg: '#C0392B', o: { clamp: w(4, 'clamp') - c6 }, cam: X.KC(c6, [[c6, 540, 960, 1.0], [c7, 540, 990, 1.05]], false) });
  X.shake(w(4, 'clamp') + 0.05, 14, 0.25);
  // ---- V8 "He's stuck bent over like a question mark." (living_b): he shuffles past the couch, bent (stuckBent walk) ----
  const LB = 'living_b', o8 = PS('stuckBent', { walk: 1, rate: 0.09, ex: 'pain' }), p8 = standOn(X, LB, 'stand', 'hero', 'pose', o8, 1), c8c = bentShot(p8, 'stuckBent', { H: [800, 2124], slideX: 560, camX: 850, hy: 880, head: 280 });
  X.shot(LB, c7, c8, { label: "8 he's stuck bent like a question mark, shuffling", cam: still(c7, c8, c8c, 0.98, 1.04), people: [X.who('me', p8, [[c7 - 0.2, 'pose', o8]])], fore: [layer(LB, 'couch')] });
  // ---- V9 "His mom has to fold him into the car like a lawn chair" (car_ps): he sits folded in, knees up ----
  const CP = 'car_ps', o9 = PS('sitChair', { seated: 1, furn: false, ex: 'pain' }), q9 = sit(CP, carRider(X, CP, 'hero', -1, 'pose', o9)), p9 = q9.p, z9 = X.headZ(p9, 320);
  X.shot(CP, c8, c9, { label: '9 mom folds him into the car (knees up)', cam: X.KC(c8, [[c8, p9.hx, p9.hy + 1.5 * p9.r, z9 * 0.97], [c9, p9.hx, p9.hy + 1.5 * p9.r, z9 * 1.04]]), people: [X.who('me', p9, [[c8 - 0.1, 'pose', q9.o]])], fore: [layer(CP, 'console')] });
  // ---- V10 "like a lawn chair." (car_s): mom at the wheel, a glance ----
  X.shot(CS, c9, c10, { label: '10 mom drives, "like a lawn chair"', cam: X.KC(c9, [[c9, (pD.hx + gX) / 2, pD.hy + 1.25 * pD.r, zD * 0.97], [c10, (pD.hx + gX) / 2, pD.hy + 1.25 * pD.r, zD * 1.04]]), people: [X.who('mom', pD, [[c9 - 1, qD.act, { ...qD.o, steer: [[0, -0.3], [0.6, -0.5], [1.2, -0.25], [2.4, -0.45]] }], [w(6, 'lawn') - 0.05, qD.act, { ...qD.o, steer: [[0, -0.3], [0.6, -0.5], [1.2, -0.25], [2.4, -0.45]], ex: 'shocked' }]])], fore: [layer(CS, 'console')] });
  // ---- V11 "The doctor says his back muscles locked up," (clinic_b): the doctor explains ----
  const KB = 'clinic_b', o11 = PS('talk', { beats: [0.3, 0.9, 1.4] }), q11 = seated(KB, 'docHip', 'doc', 'pose', o11, -1), p11 = q11.p, z11 = X.headZ(p11, 420);
  X.shot(KB, c10, c11, { label: '11 the doctor: his back muscles locked up', cam: X.KC(c10, [[c10, p11.hx - 0.3 * p11.r, p11.hy + 1.3 * p11.r, z11 * 0.97], [c11, p11.hx - 0.3 * p11.r, p11.hy + 1.3 * p11.r, z11 * 1.04]]), people: [{ ...X.who('doc', p11, [[c10 - 1, 'pose', q11.o]]), yaw: -0.3 }] });
  // ---- V12 "and it'll take days." (clinic_d): he lies on the exam table, in pain ----
  const CD = 'clinic_d', o12 = PS('lieBed', { ex: 'pain' }), p12 = X.place(CD, 'lieHead', 'hero', 'pose', o12, 0.25, 1), z12 = X.headZ(p12, 330);
  X.shot(CD, c11, c12, { label: "12 he lies on the table: it'll take days", cam: X.KC(c11, [[c11, p12.hx + 0.5 * p12.r, p12.hy + 1.2 * p12.r, z12 * 0.97], [c12, p12.hx + 0.5 * p12.r, p12.hy + 1.15 * p12.r, z12 * 1.05]]), people: [{ ...X.who('me', p12, [[c11 - 1, 'pose', o12]], { clipBelow: p12.hy + 1.1 * p12.r }), front: true }], fore: [layer(CD, 'sheet')] });
  // ---- V13 "So for a week, he walks around bent in half." (street_c): stuckBent walking to school ----
  const SC = 'street_c', o13 = PS('stuckBent', { walk: 1, rate: 0.25, ex: 'pain' }), p13 = standOn(X, SC, 'stroll', 'hero', 'pose', o13, 1), c13c = bentShot(p13, 'stuckBent', { H: [810, 1699], slideX: -90, camX: 850, hy: 880, head: 280 });
  X.shot(SC, c12, c13, { label: '13 a week, bent in half, walking', cam: still(c12, c13, c13c, 0.98, 1.04), people: [X.who('me', p13, [[c12 - 0.3, 'pose', o13]])] });
  // ---- V14 THE GAG "Down there, he finds everything he ever lost under the couch." (living_a): bendOver, hands to the floor; the lost things pop out BIG above the caption ----
  const LA = 'living_a', o14 = PS('bendOver', { at: 0, ex: 'happy' }), p14 = standOn(X, LA, 'stand', 'hero', 'pose', PS('stand'), 1);
  const cg = bentShot(p14, 'bendOver', { shift: 0.55, hy: 760 }), zG = cg.z, camY = cg.y;   // the body on the left/top; the floor + the items sit lower, above the caption row (1480)
  const s3 = 3.8 / zG, P0 = [[-150, 8], [-70, 24], [20, 4], [110, 26], [190, 6]], T0 = [[500, 1085], [735, 1070], [620, 1290], [870, 1290], [935, 1085]];   // item i lands at screen T0[i] (px); each call is clipped to its own cell
  const items = (g, a, b, t) => T0.forEach(([tx, ty], i) => { const ax = cg.x + (tx - 540) / zG, ay = camY + (ty - 960) / zG; g.save(); g.beginPath(); g.rect(ax - 130 / zG, ay - 130 / zG, 260 / zG, 260 / zG); g.clip(); B.itemsUnder(g, ax - P0[i][0] * s3, ay - P0[i][1] * s3, s3, t, tFind + 0.1 + (0 - i) * 0 , 0.33); g.restore(); });
  X.shot(LA, c13, END, { label: '14 gag: he finds everything he lost under the couch', cam: X.KC(c13, [[c13, cg.x, camY, zG * 0.98], [END, cg.x, camY, zG * 1.02]]), people: [X.who('me', p14, [[c13 - 0.1, 'pose', PS('stand')], [c13 + 0.1, 'pose', o14]])], fore: [layer(LA, 'table'), items] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['shoes', 'stand', 'back', 'honking', 'bends', 'fast', 'grabs', 'muscles', 'spine', 'clamp', 'fist', 'stuck', 'bent', 'question', 'mark', 'fold', 'car', 'lawn', 'chair', 'doctor', 'locked', 'days', 'week', 'half', 'lost', 'couch', 'everything'], yAt: () => 1480 });
  X.sf(w(2, 'honking') + 0.02, 'beep', -13); X.sf(w(3, 'grabs') + 0.02, 'thump', -10); X.sf(w(4, 'clamp') + 0.03, 'pop', -9); X.sf(w(9, 'everything') + 0.02, 'ding', -14); X.sf(w(9, 'couch') + 0.03, 'boing', -13);
  return X.done({ music: { t0: 0, t1: c13 }, beds: [[0, c2, 'room'], [c10, c12, 'ward']] });
}
