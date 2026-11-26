// kit/wide/v3lclin.js (builder 10, 2026-11-26): the CLINIC set acceptance stills test (a person in EVERY angle) before any clinic Short.
// The patient (YOU) sits on the exam table behind the desk (patHip, by hip), the doctor sits on the stool behind the desk (docHip) or stands at the X-ray lightbox (standHead).
// The stub only lends a timeline (no captions drawn).
import { S0, layer, regPlate } from '../lib/short.js';
const ANG = ['clinic_w', 'clinic_a', 'clinic_b', 'clinic_c', 'clinic_w_b', 'clinic_a_b', 'clinic_b_b', 'clinic_c_b'];
const X = await S0('s202-choking-alone', ANG);
const SEATS_BY = {};
// one seated / standing person: [id, who, kind, act, f, extra]; kind 'pat' | 'doc' (seated by hip) | 'stand' (by head)
function person(ang, ts, [id, who, kind, act, f, extra = {}]) {
  const o = kind === 'stand' ? { ...extra } : { seated: 1, ...extra }, p = kind === 'stand' ? X.place(ang, 'standHead', who, act, o, 0.25, f) : X.place(ang, kind === 'pat' ? 'patHip' : 'docHip', who, act, o, 0.25, f, { by: 'hip' });
  if (kind !== 'stand') { const H = X.jointAt(p, act, 0, o, 'H'); (SEATS_BY[ang] = SEATS_BY[ang] || []).push(() => { if (globalThis.SEATS) globalThis.SEATS.push([H[0] - 0.8 * p.r, H[0] + 0.8 * p.r, H[1]]); }); }
  return { p, who: X.who(id, p, [[ts, act, o]]) }; }
function row(ang, t0, t1, people, wide = false, noDesk = false) { const ts = t0 - 0.5, Q = people.map((q) => person(ang, ts, q)), p = Q[0].p;
  const z = X.headZ(p, wide ? 230 : 400), cx = wide ? Q.reduce((a, q) => a + q.p.hx, 0) / Q.length : p.hx, cy = wide ? Q.reduce((a, q) => a + q.p.hy, 0) / Q.length + 40 / z : p.hy + (/clinic_c/.test(ang) ? 0.35 : 0.1) * p.r;
  X.shot(ang, t0, t1, { label: `T ${ang}`, cam: X.KC(t0, [[t0, cx, cy, z], [t1, cx, cy - 0.08 * p.r, z * 1.04]]), people: Q.map((q) => q.who), fore: noDesk ? [] : [layer(ang, 'desk')] }); }
export default function spec() {
  const both = [['me', 'you', 'pat', 'calmWatch', 1], ['doc', 'doctorL', 'doc', 'calmWatch', -1]];
  row('clinic_w', 0, 2.2, both, true, true);
  row('clinic_a', 2.2, 4.4, [['me', 'you', 'pat', 'calmWatch', 1]], false, true);
  row('clinic_a', 4.4, 6.6, [['me', 'you', 'pat', 'bellyClutch', 1, { ex: 'pain' }]], false, true);
  row('clinic_b', 6.6, 8.8, [['doc', 'doctorL', 'doc', 'calmWatch', -1]]);
  row('clinic_c', 8.8, 11, [['doc', 'doctorL', 'stand', 'calmWatch', -1]]);
  row('clinic_w_b', 11, 13.2, both, true);
  row('clinic_a_b', 13.2, 15.4, [['me', 'you', 'pat', 'calmWatch', 1, { ex: 'worried' }]]);
  row('clinic_b_b', 15.4, 17.6, [['doc', 'doctorL', 'doc', 'calmWatch', -1]]);
  row('clinic_c_b', 17.6, 19.8, [['doc', 'doctorL', 'stand', 'calmWatch', -1]]);
  row('clinic_a', 19.8, X.dur, [['me', 'you', 'pat', 'calmWatch', -1, { ex: 'shocked' }]]);
  for (const a of ANG) regPlate(a, () => (SEATS_BY[a] || []).forEach((f) => f()));
  return X.done({});
}
