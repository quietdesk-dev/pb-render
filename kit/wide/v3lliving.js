// kit/wide/v3lliving.js (builder 13, 2026-11-26): the LIVING ROOM set acceptance stills test (rig-scale living_*, LV_S 0.5).
// Seated on the couch behind the SOLID coffee table (layer table), standing behind the couch (layer couch = back + arms: waist-up), seated in the armchair
// (legs in view, clinic framing ~330 px), the TV POV insert (no person, so.pov). The wide shows feet (<= 1.5 s).
// The stub only lends a timeline (no captions drawn).
import { S0, regPlate, standOn, layer, clinicSeat } from '../lib/short.js';
const ANG = ['w', 'a', 'b', 'c', 'v'].flatMap((k) => ['', '_day', '_party'].map((s) => 'living_' + k + s));
const X = await S0('s202-choking-alone', ANG);
const SEATS = {}; const seatOf = (ang) => (SEATS[ang] = SEATS[ang] || []);
const stand = (ang, ts, id, who, key, act = 'calmWatch', f = 1, o = {}) => { const p = standOn(X, ang, key, who, act, o, f); return { p, who: X.who(id, p, [[ts, act, o]]) }; };
const sit = (ang, ts, id, who, key, act = 'calmWatch', f = 1, o = {}) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }); seatOf(ang).push(clinicSeat(X, { p, act, o: oo })); return { p, who: X.who(id, p, [[ts, act, oo]]) }; };
const LAY = { w: ['table'], a: ['table'], b: ['couch'], c: ['arm'], v: [] };
// row: frame the FIRST person's head at hp px, head centre at screen y headY; the x = mean of the heads (+ dx head radii)
function row(ang, t0, t1, Q, hp, headY, dx = 0) { const p = Q[0].p, z = X.headZ(p, hp), mx = Q.reduce((a, q) => a + q.p.hx, 0) / Q.length, cx = mx + dx * p.r, cy = p.hy + (960 - headY) / z;
  X.shot(ang, t0, t1, { label: `T ${ang}`, cam: X.KC(t0, [[t0, cx, cy, z], [t1, cx, cy - 0.06 * p.r, z * 1.03]]), people: Q.map((q) => q.who), fore: LAY[ang.split('_')[1]].map((l) => layer(ang, l)) }); }
export default function spec() {
  let t = 0; const R = (d) => [t, t += d];
  for (const s of ['', '_day', '_party']) {
    const end = s === '_party' ? X.dur : null;
    { const [a, b] = R(2.2); row('living_w' + s, a, b, [sit('living_w' + s, a, 'me', 'you', 'couchHip', 'calmWatch', 1), stand('living_w' + s, a, 'mom', 'momP', 'stand', 'calmWatch', 1)], 170, 900); }
    { const [a, b] = R(2.2); row('living_a' + s, a, b, [sit('living_a' + s, a, 'me', 'you', 'couchHip', 'calmWatch', 1)], 420, 880); }
    { const [a, b] = R(2.2); row('living_b' + s, a, b, [stand('living_b' + s, a, 'dad', 'dadP', 'behind', 'calmWatch', 1)], 440, 860); }
    { const [a, b] = R(2.2); row('living_c' + s, a, b, [sit('living_c' + s, a, 'mom', 'momP', 'armHip', 'calmWatch', -1)], 330, 800); }
    { const [a, b] = R(1.4); const v = 'living_v' + s; X.shot(v, a, end || b, { label: `T ${v}`, cam: X.KC(a, [[a, 810, 1440, 0.72], [end || b, 810, 1420, 0.75]]), people: [], fore: [], so: { pov: true } }); }
  }
  for (const a of ANG) regPlate(a, () => seatOf(a).forEach((f) => f()));   // REQUIRED: WSETS[angle] (film.js bounds) + the seats for the SIT check
  return X.done({});
}
