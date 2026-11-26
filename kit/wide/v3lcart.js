// kit/wide/v3lcart.js (builder 9, 2026-11-26): the CAR set acceptance stills test (a person in EVERY angle) before any car Short.
// (builder 9 rows, replaced by builder 10's re-test below; backup v3lcart.js.pre-carfix) Rows of 2 s: wide (both) | driver front steering | driver front brake + belt | profile steering | profile brake + belt | passenger front + belt | passenger profile
// | POV insert 1.5 s | night d / s / w | lot d / s / ps | lot wide to the end. The stub only lends a timeline (no captions drawn).
import { S0, layer, regPlate, carDriver, carRider, carBelt, carSeat, carPovHands } from '../lib/short.js';
const SEATS_BY = {};
const ANG = ['car_w', 'car_d', 'car_p', 'car_v', 'car_d_night', 'car_p_night', 'car_ps_night', 'car_w_night', 'car_v_night', 'car_d_lot', 'car_p_lot', 'car_w_lot', 'car_v_lot', 'car_s', 'car_ps'];
const X = await S0('s202-choking-alone', ANG);
const isProf = (ang) => /^car_(s|ps)(_|$)/.test(ang);
const local = (o, ts) => ({ ...o, ...(o.jolt ? { jolt: o.jolt.map((q) => q - ts) } : {}), ...(o.exAt ? { exAt: o.exAt.map(([q, e]) => [q - ts, e]) } : {}) });
// one test row: people = [[who, kind, f, extra, beltTop, beltLow]], the camera on the first person (medium) or the plate centre (wide)
function row(ang, t0, t1, people, wide = false) { const ts = t0 - 0.5, fl = isProf(ang) ? 'console' : 'dash', fore = [], ppl = [];
  let main = null; for (const [id, kind, f, extra, bt, bl] of people) { const q0 = kind === 'drive' ? carDriver(X, ang, 'you', f, extra) : carRider(X, ang, 'jax', f, 'calmWatch', extra), o = local(q0.o, ts), q = { ...q0, o }; main = main || q.p; (SEATS_BY[ang] = SEATS_BY[ang] || []).push(carSeat(X, q));
    if (bt) fore.push(carBelt(X, ang, q, ts, bt, bl)); ppl.push(X.who(id, q.p, [[ts, q.act, o]])); }
  fore.push(layer(ang, fl)); const p = main, z = X.headZ(p, wide ? 230 : 400), dx = isProf(ang) ? 0.9 * p.r * p.f : 0, cx = wide ? 810 : p.hx + dx, cy = wide ? p.hy - 50 / z : p.hy + (isProf(ang) ? 1.5 : 0.15) * p.r;   // builder 10: front mediums put the head at y ~930 (dash band ~24%), the wide at y ~1040
  X.shot(ang, t0, t1, { label: `T ${ang}`, cam: X.KC(t0, [[t0, cx, cy, z], [t1, cx, cy - 0.1 * p.r, z * 1.04]]), people: ppl, fore }); }
export default function spec() {
  // builder 10: the re-aimed FRONT plates (d / p / w x day / night / lot), the 5 untested plates (p_night, p_lot, ps_night) + the POV hands (car_v*, so.pov: holds > 3 s)
  const pov = (ang, t0, t1, ho) => X.shot(ang, t0, t1, { label: `T ${ang} (POV hands)`, so: { pov: true }, cam: X.KC(t0, [[t0, 810, 1560, 0.74], [t1, 810, 1500, 0.78]]), people: [], fore: [layer(ang, 'dash'), carPovHands(ang, { t0, ...ho })] });
  row('car_w', 0, 1.6, [['me', 'drive', -1, { steer: 0.2 }], ['pal', 'ride', 1, {}]], true);
  row('car_d', 1.6, 3.4, [['me', 'drive', -1, { steer: 0.25 }]]);
  row('car_d', 3.4, 5.2, [['me', 'drive', 1, { jolt: [4.0], ex: 'shocked', exAt: [[4.3, 'worried']] }, 'beltTopD', 'beltLowD']]);
  row('car_p', 5.2, 6.8, [['pal', 'ride', -1, {}, 'beltTopP', 'beltLowP']]);
  pov('car_v', 6.8, 10.2, { shake: 0.4, grip: [[8.2, 1]], jolt: [9.2] });
  row('car_d_night', 10.2, 11.8, [['me', 'drive', -1, { steer: 0.2, ex: 'worried' }, 'beltTopD', 'beltLowD']]);
  row('car_p_night', 11.8, 13.4, [['pal', 'ride', -1, {}, 'beltTopP', 'beltLowP']]);
  row('car_ps_night', 13.4, 15, [['pal', 'ride', -1, {}, 'beltTopP', 'beltLowP']]);
  row('car_w_night', 15, 16.6, [['me', 'drive', -1, {}], ['pal', 'ride', 1, {}]], true);
  pov('car_v_night', 16.6, 18.4, { slide: (t) => 0.12 * Math.sin((t - 16.6) * 3) });
  row('car_d_lot', 18.4, 20, [['me', 'drive', -1, { ex: 'worried' }]]);
  row('car_p_lot', 20, 21.6, [['pal', 'ride', -1, { ex: 'pain' }]]);
  row('car_w_lot', 21.6, 23.2, [['me', 'drive', -1, {}], ['pal', 'ride', 1, {}]], true);
  pov('car_v_lot', 23.2, 24.8, { grip: [[23.6, 1]] });
  row('car_s', 24.8, 26.4, [['me', 'drive', 1, { steer: 0.3 }]]);
  row('car_ps', 26.4, 28, [['pal', 'ride', -1, {}]]);
  row('car_d', 28, X.dur, [['me', 'drive', -1, { steer: [[0, -0.3], [1.5, 0.3]] }]]);
  for (const a of ANG) regPlate(a, () => (SEATS_BY[a] || []).forEach((f) => f()));
  return X.done({});
}
