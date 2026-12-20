// kit/lib/k4face.js (K4 12-20): ONE facing per person per act. th (rad) = how far the body is turned from the camera toward its facing side:
//   front 0.12 | q3 (3/4) 0.55 | side 1.0 (a strong 3/4: the head has no true profile, so 'side' never goes past what the face can show).
// Feet, hips, chest, arms and head ALL draw from this one th (k4body.js). f (+1 / -1 on the person) picks left or right, as before.
// A spec sets it per act: [t, 'pose', { pose: 'talk', face: 'front' }] (or a number). A change of face between two acts is a 0.4 s turn, never drift.
export const FACE = { front: 0.12, q3: 0.55, side: 1.0 };
// poses that only read from the side (legs stepping, bending at the hips, kneeling, driving, a partner in front)
const SIDE = new Set(['walk', 'run', 'carryBag', 'carryBags', 'crutches', 'bendOver', 'stuckBent', 'tieShoe', 'kneelLift', 'fall', 'getUp', 'sitDown', 'standUp', 'drive', 'openDoor', 'docExam', 'docSqueeze', 'patBack', 'hug', 'standOnChair']);
export const faceTh = (name, o = {}) => { const v = o.face; let th = typeof v === 'number' ? v : v && FACE[v] != null ? FACE[v] : SIDE.has(name) ? FACE.side : FACE.q3; if (SIDE.has(name) && Math.abs(th) < 0.75) th = 0.75 * (th < 0 ? -1 : 1); return th; };   // a side-only pose never turns to the front (a bend seen from the front reads as a squat)
export const TURN = 0.4;
// the facing of person a at scene time t: an orbit (a.yawAt) drives the whole body; else the current act's face, turning over TURN s from the last act's
export function faceAt(a, t, P) {
  if (typeof a.yawAt === 'function') return Math.max(-1.1, Math.min(1.1, a.yawAt(t)));
  if (a.k4face != null) return a.k4face;   // set by the K4 bed (sitting up side on)
  const acts = a.act || []; let i = 0; while (i + 1 < acts.length && t >= acts[i + 1][0]) i++;
  const thOf = (A) => (A ? faceTh((A[2] || {}).pose || A[1], A[2] || {}) : null);
  let th = P && P.face != null ? P.face : thOf(acts[i]); if (th == null) th = FACE.q3;
  if (typeof a.yaw === 'number' && !(acts[i] && acts[i][2] && acts[i][2].face != null)) th = a.yaw;   // an old spec's head yaw now turns the whole body
  if (i > 0) { const th0 = typeof a.yaw === 'number' && !(acts[i - 1][2] || {}).face ? a.yaw : thOf(acts[i - 1]), u = (t - acts[i][0]) / TURN; if (th0 != null && u < 1) { const k = u <= 0 ? 0 : u * u * (3 - 2 * u); th = th0 + (th - th0) * k; } }
  return th;
}
