// kit/wide/v3lstreet.js (builder 11 v1, builder 12 v2, 2026-11-26): the STREET set acceptance stills test (rig-scale street_*).
// Boss ruling 11-26: feet show only in WIDES <= 1.5 s; MEDIUMS are framed WAIST-UP (street_a: behind the hood = layer 'car'; b / c: camera crop).
// standOn(X, ang, key, ...) lands the feet on <key>Feet (walk: the lowest ankle). The stub only lends a timeline (no captions drawn).
import { S0, regPlate, standOn, layer } from '../lib/short.js';
const ANG = ['street_w_walk', 'street_a', 'street_b', 'street_b_walk', 'street_c', 'street_w_night', 'street_a_night', 'street_b_night', 'street_c_night'];
const X = await S0('s202-choking-alone', ANG);
// one standing person: [id, who, key, act, f, o]
// key = a plate point name (<key>Feet/<key>Head) or a 3D FEET point [x, y, z] (final metres) = standOn by projection (b12: no re-render needed)
const standAt = (ang, F, who, act, o, f) => { const p = X.place(ang, [F[0], F[1] + 0.83, F[2]], who, act, o, 0.25, f), ay = /^(walk|run)$/.test(act) ? p.y + 0.02 * p.r : X.jointAt(p, act, 0, o, 'AB')[1], dy = X.proj(ang, F)[1] - ay - 0.12 * p.r;
  p.y += dy; p.hy += dy; p.chest = [p.chest[0], p.chest[1] + dy]; p.belly = [p.belly[0], p.belly[1] + dy]; return p; };
const man = (ang, ts, [id, who, key, act, f, o = {}]) => { const p = typeof key === 'string' ? standOn(X, ang, key, who, act, o, f) : standAt(ang, key, who, act, o, f); return { p, who: X.who(id, p, [[ts, act, o]]) }; };
const FAR = [1.62, 0.06, -3.9], XW = [0.0, 0.006, -5.25], STROLL = [1.35, 0.06, -5.35];   // b12: mom further down the block (not head-to-head with you), the walker clear of the car, the stroll ends before the signal pole
const fore = (ang) => (ang.startsWith('street_w') || ang.startsWith('street_a') ? [layer(ang, 'car')] : []);
// WIDE: everyone in frame (heads ~160 px, feet in view: an establishing beat <= 1.5 s in a real Short)
function wide(ang, t0, t1, people) { const Q = people.map((q) => man(ang, t0, q)), x0 = Math.min(...Q.map((q) => q.p.hx - 1.6 * q.p.r)), x1 = Math.max(...Q.map((q) => q.p.hx + 1.6 * q.p.r));
  const z = Math.min(1.2, 1000 / (x1 - x0)), cx = (x0 + x1) / 2 - 40 / z, hy = Q[0].p.hy, cy = hy + (960 - 760) / z;
  X.shot(ang, t0, t1, { label: `T ${ang} wide`, cam: X.KC(t0, [[t0, cx, cy, z], [t1, cx, cy - 10, z * 1.03]]), people: Q.map((q) => q.who), fore: fore(ang) }); }
// MEDIUM waist-up: head `hp` px at screen y `headY` (b: the ped signal above the head)
function medium(ang, t0, t1, q, hp = 440, headY = 960, dx = 0) { const { p, who } = man(ang, t0, q), z = X.headZ(p, hp), cx = p.hx + dx * p.r, cy = p.hy + (960 - headY) / z;
  X.shot(ang, t0, t1, { label: `T ${ang} medium`, cam: X.KC(t0, [[t0, cx, cy, z], [t1, cx, cy - 0.06 * p.r, z * 1.03]]), people: [who], fore: fore(ang) }); }
// WALK along the sidewalk (street_c, strollFeet): a wide <= 1.5 s, the whole walk inside the plate
function walkWide(ang, t0, t1, q) { const { p, who } = man(ang, t0, q), z = X.headZ(p, 240), cy = p.hy + (960 - 760) / z, end = X.jointAt(p, 'walk', t1 - t0, {}, 'Hd')[0], cx = (p.hx + end) / 2;
  X.shot(ang, t0, t1, { label: `T ${ang} walk`, cam: X.KC(t0, [[t0, cx - 25, cy, z], [t1, cx + 25, cy, z]]), people: [who], fore: [] }); }
export default function spec() {
  let t = 0; const R = (d) => [t, t += d];
  wide('street_w_walk', ...R(1.5), [['me', 'you', 'car', 'calmWatch', -1], ['mom', 'momP', FAR, 'calmWatch', -1], ['dad', 'dadP', XW, 'walk', 1]]);
  medium('street_a', ...R(2.8), ['me', 'you', 'hood', 'calmWatch', -1], 440, 800);
  medium('street_b', ...R(2.8), ['me', 'you', 'curb', 'calmWatch', 1], 440, 1000, -0.3);
  medium('street_b_walk', ...R(2.8), ['mom', 'momP', 'curb', 'calmWatch', 1], 440, 1000, -0.3);
  walkWide('street_c', ...R(1.2), ['me', 'you', STROLL, 'walk', 1]);
  medium('street_c', ...R(2.6), ['mom', 'momP', 'walk', 'calmWatch', -1], 460, 960);
  wide('street_w_night', ...R(2.6), [['me', 'you', 'car', 'calmWatch', -1], ['mom', 'momP', FAR, 'calmWatch', -1]]);
  medium('street_a_night', ...R(2.8), ['me', 'you', 'hood', 'calmWatch', -1, { ex: 'worried' }], 440, 800);
  medium('street_b_night', ...R(2.8), ['me', 'you', 'curb', 'calmWatch', 1], 440, 1000, -0.3);
  medium('street_c_night', t, X.dur, ['me', 'you', 'walk', 'calmWatch', -1], 460, 960);
  for (const a of ANG) regPlate(a);   // REQUIRED: registers WSETS[angle] (film.js bounds) even with no seats
  return X.done({});
}
