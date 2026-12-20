// K2 12-19 TEST spec (not a Short): the pose kit through the real engine + gates, on s262's audio and plates. Every person posed only with [t, 'pose', { pose }].
import { S0, ss, cl, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST, pose } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
const ANG = ['living_a_day', 'er2_w', 'field_a', 'kitchen2_i'];
const X = await S0('s262-skipped-water-er', ANG);
CAST.hero = { ...REAL_CAST.guyE, beard: null, kind: 'tee', top: '#2F6FE8', pants: '#2A2E5A' };
CAST.nurse = { ...REAL_CAST.docA };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const c1 = L0(3) - 0.05, c2 = L0(5) - 0.05, c3 = L0(7) - 0.05, cs = (a, b, n) => Array.from({ length: n }, (_, i) => a + (b - a) * i / n);
  const seq = (t0, t1, names, o = {}) => cs(t0, t1, names.length).map((t, i) => [i ? t : -1, 'pose', { pose: names[i], ...o }]);
  // 1 field: standing poses one after another
  const FD = 'field_a', p1 = standOn(X, FD, 'field', 'hero', 'pose', { pose: 'stand' }, 1), z1 = X.headZ(p1, 380);
  X.shot(FD, 0, c1, { label: '1 stand poses', cam: X.KC(0, [[0, p1.hx, p1.hy + 1.6 * p1.r, z1], [c1, p1.hx, p1.hy + 1.6 * p1.r, z1 * 1.03]]),
    people: [X.who('me', p1, seq(0, c1, ['wave', 'point', 'shrug', 'phone', 'clutchStomach', 'handsOnHead', 'armsCrossed', 'thinking']))] });
  // 2 couch: seated poses
  const LA = 'living_a_day', q2 = seated(LA, 'couchHip', 'hero', 'pose', { pose: 'sitCouch' }), p2 = q2.p, z2 = X.headZ(p2, 400);
  X.shot(LA, c1, c2, { label: '2 couch poses', cam: X.KC(c1, [[c1, p2.hx, p2.hy + 1.3 * p2.r, z2], [c2, p2.hx, p2.hy + 1.3 * p2.r, z2 * 1.03]]),
    people: [X.who('me', p2, seq(c1, c2, ['sitCouch', 'phone', 'drink', 'eat', 'clutchChest'], { seated: 1 }))] });
  // 3 doctor
  const EW = 'er2_w', p3 = X.place(EW, 'nurse', 'nurse', 'pose', { pose: 'docTool' }, 0.25, -1), z3 = X.headZ(p3, 420);
  X.shot(EW, c2, c3, { label: '3 doctor poses', cam: X.KC(c2, [[c2, p3.hx, p3.hy + 1.0 * p3.r, z3], [c3, p3.hx, p3.hy + 1.0 * p3.r, z3 * 1.03]]),
    people: [X.who('doc', p3, seq(c2, c3, ['docTool', 'docExam', 'talk', 'holdCup']))] });
  // 4 field again: drama
  const p4 = standOn(X, FD, 'field', 'hero', 'pose', { pose: 'winceHand' }, -1);
  X.shot(FD, c3, END, { label: '4 drama poses', cam: X.KC(c3, [[c3, p4.hx, p4.hy + 1.6 * p4.r, z1], [END, p4.hx, p4.hy + 1.6 * p4.r, z1 * 1.03]]),
    people: [X.who('me', p4, seq(c3, END, ['winceHand', 'handsFace', 'shocked', 'cheer', 'hug', 'carryBag']))] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: [], yAt: () => 1400 });
  return X.done({ music: { t0: 0, t1: END }, beds: [[0, END, 'room']] });
}
