// kit/wide/v3lreal8.js = v3lreal.js with ONLY set: the 8 s cloud render test (A2, 2026-12-16): the REAL-CARTOON people look test (kit/lib/real.js, opt-in): 10 cast people with expressions in 3 accepted sets
// (kitchen2, car, clinic), framed with each set's accepted formulas (v3l201 / v3lcart / v3lclin). The stub only lends a timeline (no captions drawn).
// ONLY = a list of row numbers (v3lreal8.js renders 5 rows = 8 s in the cloud); null = every row (stills).
import { S0, layer, regPlate, pt, carDriver, carRider, carSeat, clinicSeat, clinicScope } from '../lib/short.js';
import '../lib/real.js';
const ONLY = [2, 3, 4, 6, 8], D = 1.6;
const ANG = ['kitchen2_b', 'kitchen2_i', 'car_w', 'car_d', 'car_p', 'clinic_a', 'clinic_b', 'clinic_c', 'clinic_d'];
const X = await S0('s202-choking-alone', ANG);
const SEATS_BY = {}, seat = (ang, f) => (SEATS_BY[ang] = SEATS_BY[ang] || []).push(f);
// kitchen2_b: seated behind the table (layer mid), placed by the head (s201)
function kitB(t0, t1, who, act, o, yaw) { const B = 'kitchen2_b', p = X.place(B, [0, 1.15, -1.18], who, act, o, 0.25, 1), z = X.headZ(p, 400);
  X.shot(B, t0, t1, { label: `R ${B} ${who}`, cam: X.KC(t0, [[t0, p.hx + 30, p.hy + 1.2 * p.r, z * 0.96], [t1, p.hx + 20, p.hy + 1.1 * p.r, z * 1.02]]), people: [{ ...X.who('me', p, [[t0 - 0.5, act, o]]), ...(yaw != null ? { yaw } : {}) }], fore: [layer(B, 'mid')] }); }
// kitchen2_i: standing BEHIND the island (layer island), clipped at its back edge (s201)
function kitI(t0, t1, who, act, o) { const I = 'kitchen2_i', p = X.place(I, [-1.5, 1.45, -1.62], who, act, o, 0.25, 1), z = X.headZ(p, 400), clip = pt(I, 'islandBack')[1] - 4;
  X.shot(I, t0, t1, { label: `R ${I} ${who}`, cam: X.KC(t0, [[t0, p.hx - 0.7 * p.r, p.hy + 1.5 * p.r, z * 0.96], [t1, p.hx - 0.8 * p.r, p.hy + 1.55 * p.r, z * 1.02]]), people: [X.who('me', p, [[t0 - 0.5, act, o]], { clipBelow: clip })], fore: [layer(I, 'island')] }); }
// car: [id, who, kind 'drive'|'ride', f, extra] (v3lcart row)
function car(ang, t0, t1, people, wide = false) { const ts = t0 - 0.5, ppl = []; let main = null;
  for (const [id, who, kind, f, extra] of people) { const q = kind === 'drive' ? carDriver(X, ang, who, f, extra) : carRider(X, ang, who, f, 'calmWatch', extra); main = main || q.p; seat(ang, carSeat(X, q)); ppl.push(X.who(id, q.p, [[ts, q.act, q.o]])); }
  const p = main, z = X.headZ(p, wide ? 230 : 400), cx = wide ? 810 : p.hx, cy = wide ? p.hy - 50 / z : p.hy + 0.15 * p.r;
  X.shot(ang, t0, t1, { label: `R ${ang}`, cam: X.KC(t0, [[t0, cx, cy, z], [t1, cx, cy - 0.1 * p.r, z * 1.04]]), people: ppl, fore: [layer(ang, 'dash')] }); }
// clinic: [id, who, 'pat'|'doc', act, f, extra] (v3lclin row)
function clin(ang, t0, t1, people, kind) { const ts = t0 - 0.5, Q = people.map(([id, who, k, act, f, extra = {}]) => { const o = { seated: 1, dangle: 1, ...extra }, p = X.place(ang, k === 'pat' ? 'patHip' : 'docHip', who, act, o, 0.25, f, { by: 'hip' }), q = { p, act, o }; seat(ang, clinicSeat(X, q)); return { p, q, k, who: X.who(id, p, [[ts, act, o]]) }; });
  const p = Q[0].p, my = Q.reduce((a, q) => a + q.p.hy, 0) / Q.length; let z, cx, cy;
  if (kind === 'two') { const d = Q[1].p; z = X.headZ(p, 280); cx = (p.hx - p.r + d.hx + d.r) / 2; cy = my + 1.0 * p.r; }
  else if (kind === 'doc') { z = X.headZ(p, 330); cx = p.hx + 0.5 * p.r; cy = p.hy + 1.6 * p.r; } else { z = X.headZ(p, 320); cx = p.hx - 0.6 * p.r; cy = p.hy + 2.0 * p.r; }
  X.shot(ang, t0, t1, { label: `R ${ang}`, cam: X.KC(t0, [[t0, cx, cy, z], [t1, cx, cy - 0.08 * p.r, z * 1.04]]), people: Q.map((q) => q.who), fore: Q.filter((q) => q.k === 'doc').map((q) => clinicScope(X, q.q, ts)) }); }
function lying(t0, t1, who, act, o = {}) { const ang = 'clinic_d', p = X.place(ang, 'lieHead', who, act, o, 0.25, 1), z = X.headZ(p, 340), hem = pt(ang, 'drapeTop')[1];
  X.shot(ang, t0, t1, { label: `R ${ang} ${who}`, cam: X.KC(t0, [[t0, p.hx + 0.9 * p.r, p.hy + 0.6 * p.r, z], [t1, p.hx + 0.9 * p.r, p.hy + 0.5 * p.r, z * 1.04]]), people: [X.who('me', p, [[t0 - 0.5, act, o]], { clipBelow: hem })], fore: [layer(ang, 'sheet')] }); }
const ROWS = [
  (a, b) => kitB(a, b, 'girlB', 'calmWatch', { ex: 'happy' }),
  (a, b) => car('car_d', a, b, [['me', 'guyC', 'drive', 1, { jolt: [0.6], ex: 'shocked' }]]),
  (a, b) => clin('clinic_c', a, b, [['me', 'kidA', 'pat', 'calmWatch', 1, { ex: 'scared', swing: 0.05 }], ['doc', 'docB', 'doc', 'calmWatch', -1]], 'two'),
  (a, b) => kitI(a, b, 'guyB', 'proudNod', { at: 0.2 }),
  (a, b) => car('car_p', a, b, [['pal', 'girlA', 'ride', -1, { ex: 'worried' }]]),
  (a, b) => kitB(a, b, 'guyA', 'gag', { at: 0.3 }),
  (a, b) => clin('clinic_a', a, b, [['me', 'oldA', 'pat', 'calmWatch', 1, { ex: 'sad' }]], 'pat'),
  (a, b) => car('car_w', a, b, [['me', 'youR', 'drive', -1, { steer: 0.2 }], ['pal', 'girlE', 'ride', 1, { ex: 'happy' }]], true),
  (a, b) => clin('clinic_b', a, b, [['doc', 'docA', 'doc', 'calmWatch', -1, { ex: 'curious' }]], 'doc'),
  (a, b) => kitB(a, b, 'girlC', 'eat', { prop: 'forkPasta', bites: 1 }),
  (a, b) => clin('clinic_a', a, b, [['me', 'oldB', 'pat', 'calmWatch', 1, { ex: 'worried' }]], 'pat'),
  (a, b) => kitB(a, b, 'guyE', 'shocked', {}),
  (a, b) => clin('clinic_a', a, b, [['me', 'nurseA', 'pat', 'calmWatch', 1, { ex: 'grin' }]], 'pat'),
  (a, b) => lying(a, b, 'guyD', 'sleepHead', { at: 0.3 }),
  (a, b) => kitB(a, b, 'kidB', 'calmWatch', { ex: 'grin' }),
  (a, b) => car('car_d', a, b, [['me', 'youR', 'drive', 1, { ex: 'angry' }]]),
  // A2b face-direction stills (rows 17-20): front, 3/4 right (toward his facing side), 3/4 left (toward his back), shocked front
  (a, b) => kitB(a, b, 'youR', 'calmWatch', {}, 0),
  (a, b) => kitB(a, b, 'girlB', 'calmWatch', { ex: 'happy' }, 0.9),
  (a, b) => kitB(a, b, 'guyA', 'calmWatch', { ex: 'curious' }, -0.9),
  (a, b) => kitB(a, b, 'guyB', 'shocked', {}, 0),
];
export default function spec() {
  let t = 0; ROWS.forEach((f, i) => { if (ONLY && !ONLY.includes(i + 1)) return; f(t, t + D); t += D; });
  X.dur = t;
  for (const a of ANG) regPlate(a, () => (SEATS_BY[a] || []).forEach((f) => f()));
  return X.done({});
}
