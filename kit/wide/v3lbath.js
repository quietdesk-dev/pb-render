// kit/wide/v3lbath.js (builder 13, 2026-11-26): the BATHROOM set acceptance stills test (rig-scale bath_*, BA_S 0.5).
// Mediums hide the legs BY CONSTRUCTION: in the tub (layer tub: shoulders up over the foam, clothed), at the mirror behind the vanity (layer vanity), in the shower
// behind the frosted glass band (layer glass: only the head shows); seated on the toilet lid = legs in view (seated is fine). The wide shows feet (<= 1.5 s).
// The stub only lends a timeline (no captions drawn).
import { S0, regPlate, standOn, layer, clinicSeat } from '../lib/short.js';
const ANG = ['bath_w', 'bath_m', 'bath_t', 'bath_s', 'bath_h', 'bath_w_night', 'bath_m_night', 'bath_t_night', 'bath_s_night', 'bath_h_night'];
const X = await S0('s202-choking-alone', ANG);
const SEATS = {}; const seatOf = (ang) => (SEATS[ang] = SEATS[ang] || []);
const stand = (ang, ts, id, who, key, act = 'calmWatch', f = 1, o = {}) => { const p = standOn(X, ang, key, who, act, o, f); return { p, who: X.who(id, p, [[ts, act, o]]) }; };
const sit = (ang, ts, id, who, key, act = 'calmWatch', f = 1, o = {}) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }); seatOf(ang).push(clinicSeat(X, { p, act, o: oo })); return { p, who: X.who(id, p, [[ts, act, oo]]) }; };
const LAY = { w: ['tub', 'glass'], m: ['vanity'], t: ['tub'], s: [], h: ['glass'] };
// row: frame the FIRST person's head at hp px, head centre at screen y headY; the x = mean of the heads (+ dx head radii)
function row(ang, t0, t1, Q, hp, headY, dx = 0) { const p = Q[0].p, z = X.headZ(p, hp), mx = Q.reduce((a, q) => a + q.p.hx, 0) / Q.length, cx = mx + dx * p.r, cy = p.hy + (960 - headY) / z;
  X.shot(ang, t0, t1, { label: `T ${ang}`, cam: X.KC(t0, [[t0, cx, cy, z], [t1, cx, cy - 0.06 * p.r, z * 1.03]]), people: Q.map((q) => q.who), fore: LAY[ang.split('_')[1]].map((l) => layer(ang, l)) }); }
export default function spec() {
  let t = 0; const R = (d) => [t, t += d];
  for (const s of ['', '_night']) {
    const end = s ? X.dur : null;
    { const [a, b] = R(2.6); row('bath_w' + s, a, b, [stand('bath_w' + s, a, 'me', 'you', 'mid', 'calmWatch', -1), sit('bath_w' + s, a, 'mom', 'momP', 'tubHip', 'calmWatch', 1)], 170, 900); }
    { const [a, b] = R(2.6); row('bath_m' + s, a, b, [stand('bath_m' + s, a, 'me', 'you', 'mir', 'calmWatch', 1)], 440, 860); }
    { const [a, b] = R(2.6); row('bath_t' + s, a, b, [sit('bath_t' + s, a, 'me', 'you', 'tubHip', 'calmWatch', 1)], 420, 880); }
    { const [a, b] = R(2.6); row('bath_s' + s, a, b, [sit('bath_s' + s, a, 'dad', 'dadP', 'loHip', 'calmWatch', -1)], 420, 860); }
    { const [a, b] = R(2.6); row('bath_h' + s, a, end || b, [stand('bath_h' + s, a, 'me', 'you', 'sh', 'calmWatch', 1)], 420, 900); }
  }
  for (const a of ANG) regPlate(a, () => seatOf(a).forEach((f) => f()));   // REQUIRED: WSETS[angle] (film.js bounds) + the seats for the SIT check
  return X.done({});
}
