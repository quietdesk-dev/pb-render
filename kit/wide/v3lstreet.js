// kit/wide/v3lstreet.js (builder 11, 2026-11-26): the STREET set acceptance stills test (rig-scale street_*: STANDING people with their feet on the sidewalk).
// standOn(X, ang, key, ...) lands the feet on <key>Feet. The stub only lends a timeline (no captions drawn).
import { S0, regPlate, standOn } from '../lib/short.js';
const ANG = ['street_w', 'street_a', 'street_b', 'street_c', 'street_w_night', 'street_a_night', 'street_b_night', 'street_c_night'];
const X = await S0('s202-choking-alone', ANG);
// one standing person: [id, who, key, act, f, o]
const man = (ang, ts, [id, who, key, act, f, o = {}]) => { const p = standOn(X, ang, key, who, act, o, f); return { p, who: X.who(id, p, [[ts, act, o]]) }; };
function row(ang, t0, t1, people, hp = 320, headY = 600) { const Q = people.map((q) => man(ang, t0 - 0.5, q)), p = Q[0].p, z = X.headZ(p, hp), mx = Q.reduce((a, q) => a + q.p.hx, 0) / Q.length;
  const cy = p.hy + (960 - headY) / z;
  X.shot(ang, t0, t1, { label: `T ${ang}`, cam: X.KC(t0, [[t0, mx, cy, z], [t1, mx, cy - 0.08 * p.r, z * 1.04]]), people: Q.map((q) => q.who), fore: [] }); }
export default function spec() {
  const D = 2.2; let t = 0;
  for (const s of ['', '_night']) {
    row('street_w' + s, t, t += D, [['me', 'you', 'car', 'calmWatch', -1], ['mom', 'momP', 'curb', 'calmWatch', 1]], 200, 760);
    row('street_a' + s, t, t += D, [['me', 'you', 'car', 'calmWatch', -1, s ? { ex: 'worried' } : {}]]);
    row('street_b' + s, t, t += D, [['me', 'you', 'curb', 'calmWatch', 1]]);
    row('street_c' + s, t, t += D, [['me', 'you', 'walk', 'calmWatch', 1]]);
  }
  for (const a of ANG) regPlate(a);   // REQUIRED: registers WSETS[angle] (film.js bounds) even with no seats
  return X.done({});
}
