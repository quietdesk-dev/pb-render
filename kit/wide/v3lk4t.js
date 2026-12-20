// K4 12-20 TEST spec (not a Short): the K4 body kit on real plates: in bed (lying + sitting up, teen beds + ER beds), walk + run that TRAVEL
// (a wide, still camera: the feet must stay planted while the body crosses the set), standing / talking / pain, light + dark skin. s262 audio.
import { S0, pt, ppm, layer, regPlate, clinicSeat, standOn, CAST, ACTIONS } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
const ANG = ['bed_teen_a', 'bed_teen_b', 'er_adult_b', 'er2_a', 'street_c', 'yard_a', 'kitchen_e', 'living_a'];
const X = await S0('s262-skipped-water-er', ANG, { K4: true });
CAST.hero = { ...REAL_CAST.guyA, kind: 'hoodie', top: '#E8704A' };
CAST.pal = { ...REAL_CAST.guyB };
CAST.doc = { ...REAL_CAST.docA };
export default function spec() {
  const END = X.dur, SE = {}, add = (a, f) => (SE[a] = SE[a] || []).push(f);
  const T = [0, 2.4, 4.8, 7.2, 9.6, 12, 14.4, 16.8, 19.2, 21.6, 24, 26.4, END];
  const PS = (pose, o = {}) => ({ pose, ...o });
  const cam = (i, x, y, z) => X.KC(T[i], [[T[i], x, y, z], [T[i + 1], x, y, z]]);
  // 1 sitting up in bed, drinking (bed_teen_a head point): quilt over the legs, pillow behind
  const B1 = 'bed_teen_a', o1 = PS('drink', { seated: 1, furn: false, at: 0.3, ex: 'tired' }), p1 = X.place(B1, 'head', 'hero', 'pose', o1, 0.25, 1), z1 = X.headZ(p1, 300);
  X.shot(B1, T[0], T[1], { label: '1 sitBed drink (bed_teen_a)', cam: cam(0, p1.hx, p1.hy + 1.9 * p1.r, z1), people: [X.who('me', p1, [[-1, 'pose', o1]])], fore: [layer(B1, 'mid')] });
  // 2 lying in bed (bed_teen_b lieHead), clipBelow at the chin: pillow + quilt + arms on top
  const B2 = 'bed_teen_b', o2 = PS('lieBed', { ex: 'tired' }), p2 = X.place(B2, 'lieHead', 'pal', 'pose', o2, 0.25, 1), z2 = X.headZ(p2, 300);
  X.shot(B2, T[1], T[2], { label: '2 lieBed (bed_teen_b, light skin)', cam: cam(1, p2.hx + 1.5 * p2.r, p2.hy + 1.2 * p2.r, z2), people: [{ ...X.who('me', p2, [[-1, 'pose', o2]], { clipBelow: p2.hy + p2.r * 0.95 }), front: true }], fore: [layer(B2, 'blanket')] });
  // 3 lying in the ER bed + the doctor talking (front facing)
  const EB = 'er_adult_b', o3 = PS('lieBed', { ex: 'tired' }), o3d = PS('talk', { beats: [0.3, 1.1, 1.9], ex: 'focus', face: 'front' }), p3 = X.place(EB, 'head', 'hero', 'pose', o3, 0.25, 1), pd = X.place(EB, 'doc', 'doc', 'pose', o3d, 0.25, 1);
  const zD = Math.min(X.headZ(p3, 300), 1080 / (Math.abs(p3.hx - pd.hx) + 3.0 * pd.r));
  X.shot(EB, T[2], T[3], { label: '3 lieBed ER + doctor talk (front)', cam: cam(2, (p3.hx + pd.hx) / 2, (p3.hy + pd.hy) / 2 + 0.6 * pd.r, zD), people: [X.who('doc', pd, [[-1, 'pose', o3d]], { clipBelow: pt(EB, 'bedEdge')[1] }), { ...X.who('me', p3, [[-1, 'pose', o3]], { clipBelow: p3.hy + p3.r * 0.95 }), front: true }], fore: [layer(EB, 'mid')] });
  // 4 sitting up in the ER bed holding a cup (er2_a)
  const EA = 'er2_a', o4 = PS('holdCup', { seated: 1, furn: false, ex: 'calm' }), h4 = pt(EA, 'head'), q4 = X.place(EA, 'head', 'hero', 'pose', o4, 0.25, 1), p4 = X.place(EA, [h4[0] - 0.4 * q4.r, h4[1] - 1.7 * q4.r, ppm(EA, 'head')], 'hero', 'pose', o4, 0.25, 1);
  add(EA, clinicSeat(X, { p: p4, act: 'pose', o: o4 }));
  X.shot(EA, T[3], T[4], { label: '4 sitBed holdCup (er2_a)', cam: cam(3, p4.hx, p4.hy + 1.6 * p4.r, X.headZ(p4, 300)), people: [X.who('me', p4, [[-1, 'pose', o4]])], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // 5 WALK that travels (street_c, still wide camera: planted feet must not slide)
  const SC = 'street_c', o5 = PS('walk', { ex: 'neutral' }), p5 = standOn(X, SC, 'stroll', 'pal', 'pose', o5, 1), f5 = pt(SC, 'strollFeet')[1];
  X.shot(SC, T[4], T[5], { label: '5 walk travels (wide, still camera)', cam: cam(4, p5.hx + 1.6 * p5.r, (p5.hy - p5.r + f5) / 2, 0.62), people: [X.who('me', p5, [[T[4], 'pose', o5]])] });
  // 6 RUN that travels (yard_a), rate 0.6: slower cadence AND slower travel, feet planted
  const YA = 'yard_a', o6 = PS('run', { rate: 0.6, ex: 'worried' }), p6 = standOn(X, YA, 'swing', 'hero', 'pose', o6, -1), f6 = pt(YA, 'swingFeet')[1];
  X.shot(YA, T[5], T[6], { label: '6 run travels (rate 0.6)', cam: cam(5, p6.hx - 1.6 * p6.r, (p6.hy - p6.r + f6) / 2, 0.62), people: [X.who('me', p6, [[T[5], 'pose', o6]])] });
  // 7 standing, talking (front) + a turn to 3/4 at 1.2 s (kitchen_e)
  const KE = 'kitchen_e', o7 = PS('talk', { beats: [0.2, 0.9, 1.6], face: 'front' }), o7b = PS('stand', { face: 'q3' }), p7 = X.place(KE, 'fridgeHead', 'hero', 'pose', o7, 0.25, 1);
  X.shot(KE, T[6], T[7], { label: '7 talk front, turns to 3/4 at 1.2 s (no sway)', cam: cam(6, p7.hx, p7.hy + 2.2 * p7.r, X.headZ(p7, 260)), people: [X.who('me', p7, [[T[6] - 1, 'pose', o7], [T[6] + 1.2, 'pose', o7b]])] });
  // 8 clutchStomach front (kitchen_e), 9 holdUp 3/4 light skin (living_a), 10 bendOver side (kitchen_e), 11 sitCouch (living_a)
  const o8 = PS('clutchStomach', { ex: 'pain', face: 'front' }), p8 = X.place(KE, 'fridgeHead', 'hero', 'pose', o8, 0.25, 1);
  X.shot(KE, T[7], T[8], { label: '8 clutchStomach front', cam: cam(7, p8.hx, p8.hy + 2.2 * p8.r, X.headZ(p8, 260)), people: [X.who('me', p8, [[T[7] - 1, 'pose', o8]])] });
  const LA = 'living_a', o9 = PS('holdUp', { prop: 'phone', ex: 'focus' }), p9 = standOn(X, LA, 'stand', 'pal', 'pose', o9, 1), f9 = pt(LA, 'standFeet')[1];
  X.shot(LA, T[8], T[9], { label: '9 holdUp 3/4 light skin', cam: cam(8, p9.hx + 0.5 * p9.r, (p9.hy - p9.r + f9) / 2, 0.75), people: [X.who('me', p9, [[T[8] - 1, 'pose', o9]])] });
  const o10 = PS('bendOver', { at: 0.2, ex: 'pain', heave: 1 }), p10 = X.place(KE, 'fridgeHead', 'hero', 'pose', PS('stand'), 0.25, -1);
  X.shot(KE, T[9], T[10], { label: '10 bendOver side', cam: cam(9, p10.hx, p10.hy + 2.2 * p10.r, X.headZ(p10, 230)), people: [X.who('me', p10, [[T[9] - 1, 'pose', o10]])] });
  const o11 = PS('sitCouch', { ex: 'calm', face: 'front' }), p11 = X.place(LA, 'couchHip', 'hero', 'pose', o11, 0.25, 1, { by: 'hip' }); add(LA, clinicSeat(X, { p: p11, act: 'pose', o: o11 }));
  X.shot(LA, T[10], END, { label: '11 sitCouch front', cam: cam(10, p11.hx, p11.hy + 1.6 * p11.r, X.headZ(p11, 330)), people: [X.who('me', p11, [[T[10] - 1, 'pose', o11]])], fore: [layer(LA, 'table')] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: [] });
  return X.done({ music: { t0: 0, t1: END } });
}
