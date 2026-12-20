// K2b 12-20 TEST spec (not a Short): the pose kit on REAL plates: lieBed in a bed, drive in a car, sitChair on a kitchen chair, sitCouch on a couch. Poses only.
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carDriver, carSeat, CAST, pose } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
const ANG = ['bed_teen_b', 'car_d', 'kitchen_b', 'living_a_day'];
const X = await S0('s262-skipped-water-er', ANG);
CAST.hero = { ...REAL_CAST.guyE, beard: null, kind: 'tee', top: '#2F6FE8', pants: '#2A2E5A' };
CAST.mom = { ...REAL_CAST.girlA, kind: 'sweater', top: '#E84A8A', pants: '#4A3A6A' };
export default function spec() {
  const { L0 } = X, END = X.dur, SE = {}, add = (a, f) => (SE[a] = SE[a] || []).push(f);
  const c1 = L0(3) - 0.05, c2 = L0(5) - 0.05, c3 = L0(7) - 0.05;
  const BL = 'bed_teen_b', pB = X.place(BL, 'lieHead', 'hero', 'pose', { pose: 'lieBed' }, 0.25, 1), zB = X.headZ(pB, 400);
  X.shot(BL, 0, c1, { label: '1 lieBed', cam: X.KC(0, [[0, pB.hx, pB.hy + 1.2 * pB.r, zB], [c1, pB.hx, pB.hy + 1.2 * pB.r, zB * 1.03]]),
    people: [{ ...X.who('me', pB, [[-1, 'pose', { pose: 'lieBed' }]], { clipBelow: pB.hy + pB.r * 0.95 }), front: true }], fore: [layer(BL, 'blanket')] });
  const CD = 'car_d', qD = carDriver(X, CD, 'mom', -1, { steer: 0.6 }), pD = qD.p, zD = X.headZ(pD, 410); add(CD, carSeat(X, qD));
  X.shot(CD, c1, c2, { label: '2 drive', cam: X.KC(c1, [[c1, pD.hx, pD.hy + 0.15 * pD.r, zD], [c2, pD.hx, pD.hy + 0.1 * pD.r, zD * 1.03]]),
    people: [X.who('mom', pD, [[c1 - 1, qD.act, qD.o]])], fore: [layer(CD, 'dash')] });
  const KB = 'kitchen_b', oK = { pose: 'sitChair', seated: 1, furn: false }, pK = X.place(KB, 'seatHip', 'hero', 'pose', oK, 0.25, 1, { by: 'hip' }), zK = X.headZ(pK, 380); add(KB, clinicSeat(X, { p: pK, act: 'pose', o: oK }));
  X.shot(KB, c2, c3, { label: '3 sitChair (kitchen chair)', cam: X.KC(c2, [[c2, pK.hx, pK.hy + 1.6 * pK.r, zK], [c3, pK.hx, pK.hy + 1.6 * pK.r, zK * 1.03]]),
    people: [X.who('me', pK, [[c2 - 1, 'pose', oK], [lerp(c2, c3, 0.5), 'pose', { pose: 'drink', seated: 1 }]])] });
  const LA = 'living_a_day', oC = { pose: 'sitCouch', seated: 1 }, pC = X.place(LA, 'couchHip', 'hero', 'pose', oC, 0.25, 1, { by: 'hip' }), zC = X.headZ(pC, 400); add(LA, clinicSeat(X, { p: pC, act: 'pose', o: oC }));
  X.shot(LA, c3, END, { label: '4 sitCouch', cam: X.KC(c3, [[c3, pC.hx, pC.hy + 1.3 * pC.r, zC], [END, pC.hx, pC.hy + 1.3 * pC.r, zC * 1.03]]),
    people: [X.who('me', pC, [[c3 - 1, 'pose', oC], [lerp(c3, END, 0.5), 'pose', { pose: 'thinking', seated: 1 }]])] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: [], yAt: () => 1400 });
  return X.done({ music: { t0: 0, t1: END }, beds: [[0, END, 'room']] });
}
