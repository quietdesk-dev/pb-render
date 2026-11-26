// kit/wide/v3lcart.js (builder 9, 2026-11-26): the CAR set acceptance stills test (a person in EVERY angle) before any car Short.
// Rows of 2 s: wide (both) | driver front steering | driver front brake + belt | profile steering | profile brake + belt | passenger front + belt | passenger profile
// | POV insert 1.5 s | night d / s / w | lot d / s / ps | lot wide to the end. The stub only lends a timeline (no captions drawn).
import { S0, layer, regPlate, carDriver, carRider, carBelt, carSeat } from '../lib/short.js';
const SEATS_BY = {};
const ANG = ['car_w', 'car_d', 'car_s', 'car_p', 'car_ps', 'car_v', 'car_d_night', 'car_s_night', 'car_w_night', 'car_d_lot', 'car_s_lot', 'car_ps_lot', 'car_w_lot'];
const X = await S0('s202-choking-alone', ANG);
const isProf = (ang) => /^car_(s|ps)(_|$)/.test(ang);
const local = (o, ts) => ({ ...o, ...(o.jolt ? { jolt: o.jolt.map((q) => q - ts) } : {}), ...(o.exAt ? { exAt: o.exAt.map(([q, e]) => [q - ts, e]) } : {}) });
// one test row: people = [[who, kind, f, extra, beltTop, beltLow]], the camera on the first person (medium) or the plate centre (wide)
function row(ang, t0, t1, people, wide = false) { const ts = t0 - 0.5, fl = isProf(ang) ? 'console' : 'dash', fore = [], ppl = [];
  let main = null; for (const [id, kind, f, extra, bt, bl] of people) { const q0 = kind === 'drive' ? carDriver(X, ang, 'you', f, extra) : carRider(X, ang, 'jax', f, 'calmWatch', extra), o = local(q0.o, ts), q = { ...q0, o }; main = main || q.p; (SEATS_BY[ang] = SEATS_BY[ang] || []).push(carSeat(X, q));
    if (bt) fore.push(carBelt(X, ang, q, ts, bt, bl)); ppl.push(X.who(id, q.p, [[ts, q.act, o]])); }
  fore.push(layer(ang, fl)); const p = main, z = wide ? 0.68 : X.headZ(p, 400), dx = isProf(ang) ? 0.9 * p.r * p.f : 0, cx = wide ? 810 : p.hx + dx, cy = p.hy + (wide ? 2.2 : isProf(ang) ? 1.5 : 0.9) * p.r;   // front mediums frame higher (the hood fills the bottom)
  X.shot(ang, t0, t1, { label: `T ${ang}`, cam: X.KC(t0, [[t0, cx, cy, z], [t1, cx, cy - 0.1 * p.r, z * 1.04]]), people: ppl, fore }); }
export default function spec() {
  row('car_w', 0, 2, [['me', 'drive', -1, { steer: 0.2 }], ['pal', 'ride', 1, {}]], true);
  row('car_d', 2, 4, [['me', 'drive', -1, { steer: 0.25 }]]);
  row('car_d', 4, 6, [['me', 'drive', 1, { jolt: [4.8], ex: 'shocked', exAt: [[5.0, 'worried']] }, 'beltTopD', 'beltLowD']]);
  row('car_s', 6, 8, [['me', 'drive', 1, { steer: 0.3 }]]);
  row('car_s', 8, 10, [['me', 'drive', 1, { jolt: [8.8], ex: 'shocked', shake: 0.6 }, 'beltTopD', 'beltLowD']]);
  row('car_p', 10, 12, [['pal', 'ride', -1, {}, 'beltTopP', 'beltLowP']]);
  row('car_ps', 12, 14, [['pal', 'ride', -1, {}, 'beltTopP', 'beltLowP']]);
  X.shot('car_v', 14, 15.5, { label: 'T car_v (insert)', cam: X.KC(14, [[14, 810, 1500, 0.72], [15.5, 810, 1400, 0.8]]), people: [], fore: [layer('car_v', 'dash')] });
  row('car_d_night', 15.5, 17.5, [['me', 'drive', -1, { steer: 0.2, ex: 'worried' }, 'beltTopD', 'beltLowD']]);
  row('car_s_night', 17.5, 19.5, [['me', 'drive', 1, { steer: 0.2 }, 'beltTopD', 'beltLowD']]);
  row('car_w_night', 19.5, 21.5, [['me', 'drive', -1, {}], ['pal', 'ride', 1, {}]], true);
  row('car_d_lot', 21.5, 23.5, [['me', 'drive', -1, { ex: 'worried' }]]);
  row('car_s_lot', 23.5, 25.5, [['me', 'drive', 1, { ex: 'pain' }]]);
  row('car_ps_lot', 25.5, 27.5, [['pal', 'ride', -1, {}]]);
  row('car_w_lot', 27.5, X.dur, [['me', 'drive', -1, {}], ['pal', 'ride', 1, {}]], true);
  for (const a of ANG) regPlate(a, () => (SEATS_BY[a] || []).forEach((f) => f()));
  return X.done({});
}
