// kit/wide/v3lu1t.js (U1 12-17): the TEST spec for the new gates + the orbit. Deliberate BAD cases (each gate must FAIL on its own case):
//   S1 -> S2 the same view (living_a, same man, only zoomed)          -> SAME VIEW FAIL
//   S3 the ORBIT (living_orb, 56 deg around the seated man)           -> counted as 2 views (~), the look checked on a stills strip
//   S4 his near hand over his own eyes (kitchen2_i_night)              -> FACE ZONE FAIL
//   S5 a board label half off the frame                               -> CLIP (TEXT CUT) FAIL
// Audio: the pilot take (s206p). Not for upload.
import { S0, ss, cl, pt, layer, regPlate, clinicSeat, ACTIONS, CAST } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, headOf } from './people.js';
const ANG = ['living_a', 'living_orb', 'kitchen2_i_night'];
const X = await S0('s206p-held-in-pee', ANG);
CAST.tst = { ...REAL_CAST.guyD, kind: 'tee', top: '#6CC24A', pants: '#2A2E5A' };
ACTIONS.eyeBad = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), H = headOf(P); reach(P, 'F', [H[0] + 8, H[1] - 2], 0); P.ex = 'pain'; return P; };
export default function spec() {
  const END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, 1, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const LA = 'living_a', a1 = seated(LA, 'couchHip', 'tst', 'calmWatch'), p1 = a1.p, z1 = X.headZ(p1, 400);
  X.shot(LA, 0, 3, { label: 'S1 couch medium', cam: X.KC(0, [[0, p1.hx, p1.hy + 1.5 * p1.r, z1], [3, p1.hx, p1.hy + 1.5 * p1.r, z1 * 1.03]]), people: [X.who('me', p1, [[0, 'calmWatch', a1.o]])], fore: [layer(LA, 'table')] });
  X.whip(3, { dx: 150 });
  X.shot(LA, 3, 5, { label: 'S2 BAD: the same view, zoomed', cam: X.KC(3, [[3, p1.hx, p1.hy + 1.2 * p1.r, z1 * 1.3], [5, p1.hx, p1.hy + 1.2 * p1.r, z1 * 1.35]]), people: [X.who('me', p1, [[0, 'calmWatch', a1.o]])], fore: [layer(LA, 'table')] });
  const LO = 'living_orb', OR = X.orbit(LO, 5, 9), a3 = seated(LO, 'couchHip2', 'tst', 'calmWatch'), p3 = a3.p, z3 = X.headZ(p3, 400);
  X.whip(5, { dx: -150 });
  X.shot(LO, 5, 9, { label: 'S3 ORBIT 56 deg', so: OR.so, cam: X.KC(5, [[5, p3.hx, p3.hy + 1.5 * p3.r, z3], [9, p3.hx, p3.hy + 1.5 * p3.r, z3]]), people: [{ ...X.who('me', p3, [[5, 'calmWatch', a3.o]], { clipBelow: p3.hy + 3.2 * p3.r }), yawAt: OR.yawAt }] });
  const KI = 'kitchen2_i_night', clipK = pt(KI, 'islandBack')[1] - 4, pK = X.place(KI, 'islandHead', 'tst', 'eyeBad', {}, 0.25, 1), zK = X.headZ(pK, 420);
  X.whip(9, { dx: 150 });
  X.shot(KI, 9, 12, { label: 'S4 BAD: hand over his own eyes', cam: X.KC(9, [[9, pK.hx, pK.hy + 1.3 * pK.r, zK], [12, pK.hx, pK.hy + 1.3 * pK.r, zK * 1.04]]), people: [X.who('me', pK, [[9, 'eyeBad', {}]], { clipBelow: clipK })], fore: [layer(KI, 'island')] });
  X.board((g, u) => { g.fillStyle = '#2A1E5A'; g.fillRect(0, 0, 1080, 1920); g.font = '900 150px "Arial Black", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#FFE14A'; g.fillText('BATHROOM', 1000, 700); }, 12, END, { label: 'S5 BAD: a label half off the frame' });
  regPlate(LA, () => (SE[LA] || []).forEach((f) => f())); regPlate(LO, () => (SE[LO] || []).forEach((f) => f())); regPlate(KI);
  X.caps({ em: ['pee'], yAt: () => 1400 });
  X.sf(0.05, 'whoosh', -10); X.sf(0.06, 'pop', -16); X.sf(3, 'whoosh', -10); X.sf(5, 'whoosh', -10); X.sf(9, 'whoosh', -10); X.sf(12, 'whoosh', -10);
  return X.done({ music: { t0: 0, t1: END } });
}
