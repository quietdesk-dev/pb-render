// kit/wide/v3lcart.js (builder 9, 2026-11-26): the CAR set acceptance stills test (a person in EVERY angle) before any car Short.
// Rows of 2 s: wide (both) | driver front steering | driver front brake + belt | profile steering | profile brake + belt | passenger front + belt | passenger profile
// | POV insert 1.5 s | night d / s / w | lot d / s / ps | lot wide to the end. The stub only lends a timeline (no captions drawn).
import { S0, pt, layer, regPlate } from '../lib/short.js';
import { driveGrips } from '../lib/acts.js';
const ANG = ['car_w', 'car_d', 'car_s', 'car_p', 'car_ps', 'car_v', 'car_d_night', 'car_s_night', 'car_w_night', 'car_d_lot', 'car_s_lot', 'car_ps_lot', 'car_w_lot'];
const X = await S0('s202-choking-alone', ANG);
// the seatbelt as a 2D strap: the pillar anchor -> over the near shoulder -> across the chest -> the buckle (draw it BEFORE the dash/console layer so they cover its end)
export const belt = (X, ang, p, act, o, t0, top, low, w = 0.16) => (g, tl, v, t) => { const S = X.jointAt(p, act, t - t0, o, 'S'), H = X.jointAt(p, act, t - t0, o, 'H'), A = pt(ang, top), B = pt(ang, low), r = p.r;
  const side = Math.sign(A[0] - S[0]) || 1, sh = [S[0] + side * 0.55 * r, S[1] - 0.05 * r], hip = [H[0] - side * 0.5 * r, H[1] - 0.1 * r];
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; for (const [col, lw] of [['#120e18', w * r * 1.35], ['#3A3F52', w * r]]) { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(...A); g.lineTo(...sh); g.lineTo(...hip); g.lineTo(...B); g.stroke(); }
  g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = w * r * 0.25; g.beginPath(); g.moveTo(...sh); g.lineTo(...hip); g.stroke(); g.restore(); };
const isProf = (ang) => /^car_(s|ps)(_|$)/.test(ang);
// a driver on dHip with the hands on the rim (front views: F to the grip on the facing side; profile: squash 0.35)
const driver = (ang, f, extra) => { const p = X.place(ang, 'dHip', 'you', 'drive', {}, 0.25, f, { by: 'hip' }), sq = isProf(ang) ? 0.35 : 1;
  const [a, b] = sq < 1 || f === 1 ? ['gripL', 'gripR'] : ['gripR', 'gripL']; return { p, act: 'drive', o: { ...driveGrips(p, pt(ang, a), pt(ang, b), pt(ang, 'hub'), sq), ...extra } }; };
const rider = (ang, f, extra, who = 'jax') => { const o = { seated: 1, ...extra }; return { p: X.place(ang, 'pHip', who, 'calmWatch', o, 0.25, f, { by: 'hip' }), act: 'calmWatch', o }; };
const local = (o, ts) => ({ ...o, ...(o.jolt ? { jolt: o.jolt.map((q) => q - ts) } : {}), ...(o.exAt ? { exAt: o.exAt.map(([q, e]) => [q - ts, e]) } : {}) });
// one test row: people = [[who, kind, f, extra, beltTop, beltLow]], the camera on the first person (medium) or the plate centre (wide)
function row(ang, t0, t1, people, wide = false) { const ts = t0 - 0.5, fl = isProf(ang) ? 'console' : 'dash', fore = [], ppl = [];
  let main = null; for (const [id, kind, f, extra, bt, bl] of people) { const q = kind === 'drive' ? driver(ang, f, extra) : rider(ang, f, extra), o = local(q.o, ts); main = main || q.p;
    if (bt) fore.push(belt(X, ang, q.p, q.act, o, ts, bt, bl)); ppl.push(X.who(id, q.p, [[ts, q.act, o]])); }
  fore.push(layer(ang, fl)); const p = main, z = wide ? 0.68 : X.headZ(p, 400), dx = isProf(ang) ? 0.9 * p.r * p.f : 0, cx = wide ? 810 : p.hx + dx, cy = p.hy + (wide ? 2.2 : 1.5) * p.r;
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
  for (const a of ANG) regPlate(a);
  return X.done({});
}
