// kit/wide/v3lyard.js (builder 12, 2026-11-26): the BACKYARD set acceptance stills test (rig-scale yard_*, BY_S 0.5).
// Mediums hide the legs BY CONSTRUCTION: seated behind the gingham table (layer patio), the cook behind the griddle cart (layer grill), standing behind the
// garden bed (layer bed). The wide shows feet (an establishing beat <= 1.5 s). The stub only lends a timeline (no captions drawn).
import { S0, regPlate, standOn, layer, clinicSeat } from '../lib/short.js';
const ANG = ['yard_w', 'yard_a', 'yard_b', 'yard_c', 'yard_w_dusk', 'yard_a_dusk', 'yard_b_dusk', 'yard_c_dusk'];
const X = await S0('s202-choking-alone', ANG);
const SEATS = {}; const seatOf = (ang) => (SEATS[ang] = SEATS[ang] || []);
const stand = (ang, ts, id, who, key, act = 'calmWatch', f = 1, o = {}) => { const p = standOn(X, ang, key, who, act, o, f); return { p, who: X.who(id, p, [[ts, act, o]]) }; };
const sit = (ang, ts, id, who, key, act = 'calmWatch', f = 1, o = {}) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }); seatOf(ang).push(clinicSeat(X, { p, act, o: oo })); return { p, who: X.who(id, p, [[ts, act, oo]]) }; };
const LAY = { w: 'bed', a: 'patio', b: 'grill', c: 'bed' };
function row(ang, t0, t1, Q, hp, headY, dx = 0) { const p = Q[0].p, z = X.headZ(p, hp), mx = Q.reduce((a, q) => a + q.p.hx, 0) / Q.length, cx = mx + dx * p.r, cy = p.hy + (960 - headY) / z;
  X.shot(ang, t0, t1, { label: `T ${ang}`, cam: X.KC(t0, [[t0, cx, cy, z], [t1, cx, cy - 0.06 * p.r, z * 1.03]]), people: Q.map((q) => q.who), fore: [layer(ang, LAY[ang.split('_')[1]])] }); }
export default function spec() {
  let t = 0; const R = (d) => [t, t += d];
  for (const s of ['', '_dusk']) {
    const end = s ? X.dur : null;
    { const [a, b] = R(2.4); row('yard_w' + s, a, b, [stand('yard_w' + s, a, 'me', 'you', 'lawn', 'calmWatch', 1), stand('yard_w' + s, a, 'mom', 'momP', 'bed', 'calmWatch', -1)], 150, 820); }
    { const [a, b] = R(2.6); row('yard_a' + s, a, b, [sit('yard_a' + s, a, 'me', 'you', 'tblHip', 'calmWatch', 1)], 420, 880); }
    { const [a, b] = R(2.6); row('yard_b' + s, a, b, [stand('yard_b' + s, a, 'dad', 'dadP', 'cook', 'calmWatch', -1)], 420, 860); }
    { const [a, b] = R(2.6); row('yard_c' + s, a, end || b, [stand('yard_c' + s, a, 'mom', 'momP', 'bed', 'calmWatch', 1)], 420, 860); }
  }
  for (const a of ANG) regPlate(a, () => seatOf(a).forEach((f) => f()));   // REQUIRED: WSETS[angle] (film.js bounds) + the seats for the SIT check
  return X.done({});
}
