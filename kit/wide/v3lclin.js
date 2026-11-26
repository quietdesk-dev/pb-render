// kit/wide/v3lclin.js (builder 10 + 11, 2026-11-26): the CLINIC v2 set acceptance stills test (a person in EVERY angle) before any clinic Short.
// The patient (YOU) sits at the FOOT END of the exam table (patHip, by hip, f 1), the doctor sits on the rolling stool (docHip, by hip, f -1) with a 2D stethoscope
// (clinicScope), angle d = lying on the table (lieHead, sleepHead/bedHead + clipBelow at the drape hem, the drape = layer 'sheet'). v1 (tall desk) kept in v3lclin.js.v1.
// The stub only lends a timeline (no captions drawn). Framing per kind: see row() (the SHORT-TEMPLATE clinic row repeats it).
import { S0, layer, regPlate, pt, clinicScope, clinicSeat } from '../lib/short.js';
const PALS = ['', '_b'], ANG = PALS.flatMap((s) => ['w', 'a', 'b', 'c', 'd'].map((k) => 'clinic_' + k + s));
const X = await S0('s202-choking-alone', ANG);
const SEATS_BY = {};
// one seated person: [id, who, kind, act, f, extra]; kind 'pat' | 'doc' (seated by hip)
function person(ang, ts, [id, who, kind, act, f, extra = {}]) {
  const o = { seated: 1, dangle: 1, ...(kind === 'pat' ? { swing: 0.05 } : {}), ...extra }, p = X.place(ang, kind === 'pat' ? 'patHip' : 'docHip', who, act, o, 0.25, f, { by: 'hip' }), q = { p, act, o };
  (SEATS_BY[ang] = SEATS_BY[ang] || []).push(clinicSeat(X, q));
  return { p, q, kind, ts, who: X.who(id, p, [[ts, act, o]]) }; }
function row(ang, t0, t1, people, kind) { const ts = t0 - 0.5, Q = people.map((q) => person(ang, ts, q)), p = Q[0].p, mx = Q.reduce((a, q) => a + q.p.hx, 0) / Q.length, my = Q.reduce((a, q) => a + q.p.hy, 0) / Q.length;
  let z, cx, cy;
  if (kind === 'wide') { const d = Q.find((q) => q.kind === 'doc').p, x0 = pt(ang, 'roll')[0] - 40, x1 = d.hx + 1.3 * d.r; z = 1040 / (x1 - x0); cx = (x0 + x1) / 2; cy = my + 140 / z; }
  else if (kind === 'two') { const d = Q[1].p; z = X.headZ(p, 280); cx = (p.hx - p.r + d.hx + d.r) / 2; cy = my + 1.0 * p.r; }
  else if (kind === 'doc') { z = X.headZ(p, 330); cx = p.hx + 0.5 * p.r; cy = p.hy + 1.6 * p.r; }
  else { z = X.headZ(p, 320); cx = p.hx - 0.6 * p.r; cy = p.hy + 2.0 * p.r; }
  const fore = Q.filter((q) => q.kind === 'doc').map((q) => clinicScope(X, q.q, q.ts));
  X.shot(ang, t0, t1, { label: `T ${ang}`, cam: X.KC(t0, [[t0, cx, cy, z], [t1, cx, cy - 0.08 * p.r, z * 1.04]]), people: Q.map((q) => q.who), fore }); }
function lying(ang, t0, t1, act = 'sleepHead', o = {}) { const p = X.place(ang, 'lieHead', 'you', act, o, 0.25, 1), z = X.headZ(p, 340), hem = pt(ang, 'drapeTop')[1];
  X.shot(ang, t0, t1, { label: `T ${ang}`, cam: X.KC(t0, [[t0, p.hx + 0.9 * p.r, p.hy + 0.6 * p.r, z], [t1, p.hx + 0.9 * p.r, p.hy + 0.5 * p.r, z * 1.04]]), people: [X.who('me', p, [[t0 - 0.5, act, o]], { clipBelow: hem })], fore: [layer(ang, 'sheet')] }); }
export default function spec() {
  const PAT = ['me', 'you', 'pat', 'calmWatch', 1], DOC = ['doc', 'doctorL', 'doc', 'calmWatch', -1];
  let t = 0; const D = 2.2;
  for (const s of PALS) {
    row('clinic_w' + s, t, t += D, [PAT, DOC], 'wide');
    row('clinic_a' + s, t, t += D, [s ? ['me', 'you', 'pat', 'calmWatch', 1, { ex: 'worried' }] : PAT], 'pat');
    if (!s) row('clinic_a', t, t += D, [['me', 'you', 'pat', 'bellyClutch', 1, { ex: 'pain' }]], 'pat');
    row('clinic_b' + s, t, t += D, [DOC], 'doc');
    row('clinic_c' + s, t, t += D, [PAT, DOC], 'two');
    lying('clinic_d' + s, t, t += D, s ? 'bedHead' : 'sleepHead', s ? {} : { at: 0.3 });
  }
  for (const a of ANG) regPlate(a, () => (SEATS_BY[a] || []).forEach((f) => f()));
  return X.done({});
}
