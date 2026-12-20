// K3 12-20 TEST spec (not a Short): the K3 poses on REAL plates (bed, kitchen chair, couch, living room, street, clinic). Poses only. s262 audio.
import { S0, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, CAST, ACTIONS, joints } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
const ANG = ['bed_teen_b', 'kitchen_b', 'living_a_day', 'living_w', 'street_a', 'street_b', 'street_c', 'clinic_c'];
const X = await S0('s262-skipped-water-er', ANG);
CAST.hero = { ...REAL_CAST.guyA };
CAST.mom = { ...REAL_CAST.girlA };
CAST.doc = { ...REAL_CAST.docA };
export default function spec() {
  const END = X.dur, SE = {}, add = (a, f) => (SE[a] = SE[a] || []).push(f);
  const T = [0, 2.4, 4.8, 7.2, 9.6, 12, 14.4, 16.8, 19.2, 21.6, 24, 26.4, 28.8, END];
  const fr = (p, fy) => { const h = fy - (p.hy - p.r); return { x: p.hx, y: (p.hy - p.r + fy) / 2, z: Math.min(1.6, 1650 / h) }; };
  const cam = (i, c) => X.KC(T[i], [[T[i], c.x, c.y, c.z], [T[i + 1], c.x, c.y, c.z * 1.03]]);
  const PS = (pose, o = {}) => ({ pose, ...o });
  const follow = (i, p, o, ts, fy) => { const c = fr(p, fy); return X.KC(T[i], Array.from({ length: 7 }, (_, j) => { const t = T[i] + j * 0.4, dx = (ACTIONS.pose(Math.max(0, t - ts), o).dx || 0) * p.sc * p.f; return [t, c.x + dx, c.y, c.z * 0.85]; })); };
  const wide = (i, p, fy, dx, zk) => { const c = fr(p, fy); return cam(i, { x: c.x + dx * p.sc * p.f, y: c.y, z: c.z * zk }); };
  // 1 lieBedPhone: holds the phone up, drops it on the face at 1.2 s
  const BL = 'bed_teen_b', o1 = PS('lieBedPhone', { drop: 2.2 }), p1 = X.place(BL, 'lieHead', 'hero', 'pose', o1, 0.25, 1), z1 = X.headZ(p1, 400);
  X.shot(BL, T[0], T[1], { label: '1 lieBedPhone (drop at 1.2 s)', cam: cam(0, { x: p1.hx, y: p1.hy + 1.2 * p1.r, z: z1 }), people: [{ ...X.who('me', p1, [[-1, 'pose', o1]], { clipBelow: p1.hy + p1.r * 0.95 }), front: true }], fore: [layer(BL, 'blanket')] });
  // 2 handsThroat seated at the kitchen table
  const KB = 'kitchen_b', o2 = PS('handsThroat', { seated: 1, furn: false }), p2 = X.place(KB, 'seatHip', 'hero', 'pose', o2, 0.25, 1, { by: 'hip' }); add(KB, clinicSeat(X, { p: p2, act: 'pose', o: o2 }));
  X.shot(KB, T[1], T[2], { label: '2 handsThroat seated', cam: cam(1, { x: p2.hx, y: p2.hy + 1.6 * p2.r, z: X.headZ(p2, 380) }), people: [X.who('me', p2, [[T[1] - 1, 'pose', o2]])], fore: [layer(KB, 'mid')] });
  // 3 armSling seated on the couch, talking with the free hand
  const LA = 'living_a_day', o3 = PS('armSling', { seated: 1, talk: 1 }), p3 = X.place(LA, 'couchHip', 'hero', 'pose', o3, 0.25, 1, { by: 'hip' }); add(LA, clinicSeat(X, { p: p3, act: 'pose', o: o3 }));
  X.shot(LA, T[2], T[3], { label: '3 armSling seated (talk)', cam: cam(2, { x: p3.hx, y: p3.hy + 1.6 * p3.r, z: X.headZ(p3, 380) }), people: [X.who('me', p3, [[T[2] - 1, 'pose', o3]])], fore: [layer(LA, 'table')] });
  // 4 kneelLift a box (living room floor)
  const LW = 'living_w', o4 = PS('kneelLift', { prop: 'box', at: 0.5 }), p4 = standOn(X, LW, 'floor', 'mom', 'pose', o4, 1), f4 = pt(LW, 'floorFeet')[1];
  X.shot(LW, T[3], T[4], { label: '4 kneelLift (box)', cam: cam(3, fr(p4, f4)), people: [X.who('mom', p4, [[T[3], 'pose', o4]])] });
  // 5 standOnChair (rolling desk chair), reaches up at 0.9 s
  const o5 = PS('standOnChair', { reach: 1, reachAt: 0.9 }), p5 = standOn(X, LW, 'stand', 'hero', 'pose', o5, 1), f5 = pt(LW, 'standFeet')[1];
  X.shot(LW, T[4], T[5], { label: '5 standOnChair (desk, reach)', cam: cam(4, fr(p5, f5 + 0.3 * p5.r)), people: [X.who('me', p5, [[T[4], 'pose', o5]])] });
  // 6 crutches on the new street_a spot (side)
  const SA = 'street_a', o6 = PS('crutches'), p6 = standOn(X, SA, 'side', 'hero', 'pose', o6, 1), f6 = pt(SA, 'sideFeet')[1];
  X.shot(SA, T[5], T[6], { label: '6 crutches (street_a side)', cam: cam(5, fr(p6, f6)), people: [X.who('me', p6, [[T[5] - 1, 'pose', o6]])], fore: [layer(SA, 'car')] });
  // 7 carryBags walking (3 a hand)
  const SC3 = 'street_c', o7 = PS('carryBags', { n: 3, walk: 1, rate: 0.8 }), p7 = standOn(X, SC3, 'walk', 'mom', 'pose', o7, 1), f7 = pt(SC3, 'walkFeet')[1];
  X.shot(SC3, T[6], T[7], { label: '7 carryBags (walk, 3 bags)', cam: follow(6, p7, o7, T[6] - 0.6, f7), people: [X.who('mom', p7, [[T[6] - 0.6, 'pose', o7]])] });
  // 8 patBack: mom chokes (handsThroat) at the curb, the hero behind pats her back
  const SB = 'street_b', o8a = PS('handsThroat'), o8b = PS('patBack'), pA = standOn(X, SB, 'curb', 'mom', 'pose', o8a, 1), pB0 = standOn(X, SB, 'curb', 'hero', 'pose', o8b, 1), pB = { ...pB0, x: pA.x - 64 * pB0.sc, hx: pB0.hx - 64 * pB0.sc }, f8 = pt(SB, 'curbFeet')[1];
  X.shot(SB, T[7], T[8], { label: '8 patBack + handsThroat', cam: cam(7, fr({ ...pA, hx: (pA.hx + pB.hx) / 2 }, f8)), people: [X.who('mom', pA, [[T[7] - 1, 'pose', o8a]]), X.who('me', pB, [[T[7] - 1, 'pose', o8b]])] });
  // 9 docSqueeze: the patient sits on the exam table end, the doctor squeezes his calf
  const CC = 'clinic_c', o9p = PS('sitChair', { seated: 1, furn: false }), p9 = X.place(CC, 'patHip', 'hero', 'pose', o9p, 0.25, 1, { by: 'hip' }); add(CC, clinicSeat(X, { p: p9, act: 'pose', o: o9p }));
  const K = X.jointAt(p9, 'pose', 0, o9p, 'KF'), Af = X.jointAt(p9, 'pose', 0, o9p, 'AF'), calf = [lerp(K[0], Af[0], 0.45), lerp(K[1], Af[1], 0.45)], to = [64, -66], o9 = PS('docSqueeze', { to }), sc9 = 0.25 * ppm(CC, 'patHip') / 62;
  const J9 = joints(ACTIONS.pose(1.5, o9)), p9d = X.place(CC, [calf[0] - (J9.Hd[0] - to[0]) * sc9, calf[1] + (J9.Hd[1] - to[1]) * sc9, ppm(CC, 'patHip')], 'doc', 'pose', { ...o9, _t0: 1.5 }, 0.25, -1);
  X.shot(CC, T[8], T[9], { label: '9 docSqueeze (calf)', cam: cam(8, { x: (p9.hx + p9d.hx) / 2, y: calf[1] - 1.2 * p9.r, z: X.headZ(p9, 300) }), people: [X.who('me', p9, [[T[8] - 1, 'pose', o9p]]), X.who('doc', p9d, [[T[8] - 1, 'pose', o9]])] });
  // 10 bendOver (living room)
  const o10 = PS('bendOver', { at: 0.3 }), p10 = standOn(X, LW, 'stand', 'hero', 'pose', o10, 1);
  X.shot(LW, T[9], T[10], { label: '10 bendOver', cam: wide(9, p10, f5, 25, 0.85), people: [X.who('me', p10, [[T[9], 'pose', o10]])] });
  // 11 stuckBent shuffling (street_c)
  const o11 = PS('stuckBent', { walk: 1 }), p11 = standOn(X, SC3, 'walk', 'hero', 'pose', o11, 1);
  X.shot(SC3, T[10], T[11], { label: '11 stuckBent (walk)', cam: follow(10, p11, o11, T[10] - 0.8, f7), people: [X.who('me', p11, [[T[10] - 0.8, 'pose', o11]])] });
  // 12 tieShoe (living room floor)
  const o12 = PS('tieShoe'), p12 = standOn(X, LW, 'floor', 'hero', 'pose', o12, 1);
  X.shot(LW, T[11], T[12], { label: '12 tieShoe', cam: wide(11, p12, f4, 30, 0.8), people: [X.who('me', p12, [[T[11] - 0.6, 'pose', o12]])] });
  // 13 fall { stay: 1 } at 0.3 s: the lying body stays on the spot where he stood (camera fixed on the standing spot)
  const o13 = PS('fall', { stay: 1, ex: 'pain' }), p13 = standOn(X, LW, 'stand', 'hero', 'pose', PS('stand'), 1);
  X.shot(LW, T[12], T[13], { label: '13 fall stay', cam: wide(12, p13, f5, -10, 0.62), people: [X.who('me', p13, [[T[12] - 1, 'pose', PS('stand')], [T[12] + 0.3, 'pose', o13]])] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: [], yAt: () => 1400 });
  return X.done({ music: { t0: 0, t1: END }, beds: [[0, END, 'room']] });
}
