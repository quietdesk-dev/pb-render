// kit/wide/v3dacts.js (s195 READY-D, 2026-11-25): the opening's new acts (imported by v3d195.js; v3cacts.js stays as it is).
//   hype     {ph, rate}   a roommate hypes the chug: fists pump overhead in turn, shouting, a bounce in the knees (feet stay down)
//   clapHype {ph, rate}   a roommate claps over his head and shouts
//   chugLoop {per}        the time-lapse: chug, lower, chug again (one cycle per `per` s)
// The new roommate look: CAST.roomie (orange hoodie, black head) next to the kit's jax (red varsity jacket).
import { clamp, lerp } from '../engine.js';
import { ACTIONS, CAST, sampleClip, reach, shoulderOf, LIB } from './people.js';
import './v3cacts.js';
const { sin, abs, max, PI } = Math;
const A = ACTIONS;
CAST.roomie = { ...CAST.you, top: '#F28C28', pants: '#3A3F58' };
const base = (t, clip = 'idle') => { const p = sampleClip(clip, t) || { rx: 0, ry: -98, lean: 0, head: 0, aF: [0.05, 0.35, 0], aB: [-0.05, 0.3, 0], lF: [0.05, -0.05, 0], lB: [-0.05, -0.08, 0] };
  return { ...p, hF: 'open', hB: 'open', ex: 'neutral', look: 0, mouth: 0, hold: {}, back: [], front: [], grips: [], targets: [], dx: 0 }; };
A.hype = (t, o = {}) => { const P = base(t, 'idle'), r = o.rate || 2.3, ph = o.ph || 0, k1 = 0.5 + 0.5 * sin((t * r + ph) * 2 * PI), k2 = 0.5 + 0.5 * sin((t * r + ph + 0.5) * 2 * PI);
  P.aF = [lerp(1.5, 2.75, k1), lerp(1.95, 3.0, k1), 0]; P.aB = [lerp(1.45, 2.7, k2), lerp(1.9, 2.95, k2), 0]; P.hF = P.hB = 'fist';
  const b = abs(sin((t * r + ph) * 2 * PI)); P.lean = 0.04 + 0.05 * b; P.head = -0.06 + 0.1 * b; P.ex = 'grin'; P.mouth = 0.45 + 0.35 * b; P.lookCam = 0; return P; };
A.clapHype = (t, o = {}) => { const P = base(t, 'idle'), r = o.rate || 2.6, ph = o.ph || 0, c = abs(sin((t * r + ph) * PI)), S = shoulderOf(P), gap = 4 + 22 * c;
  reach(P, 'F', [S[0] + 26 + gap / 2, S[1] - 56], 1.2); reach(P, 'B', [S[0] + 26 - gap / 2, S[1] - 52], 1.2); P.hF = P.hB = 'open';
  P.lean = 0.05; P.head = -0.1 + 0.06 * c; P.ex = 'happy'; P.mouth = 0.4 + 0.4 * (1 - c); return P; };
A.chugLoop = (t, o = {}) => { const per = o.per || 0.5, u = ((t % per) + per) % per; return A.chug(u, { up: 0.05, down: per - 0.3, ex: 'focus' }); };
// calmCheer (boss 11-25): a roommate cheers CALMLY: one slow fist pump, small nods, a smile (no one goes crazy behind him)
A.calmCheer = (t, o = {}) => { const P = base(t, 'idle'), ph = o.ph || 0, k = 0.5 + 0.5 * sin((t * 0.75 + ph) * 2 * PI), S = shoulderOf(P);
  P.aF = [lerp(1.85, 2.45, k), lerp(2.2, 2.7, k), 0]; P.hF = 'fist'; reach(P, 'B', [S[0] + 26, S[1] + 64], 1.0); P.hB = 'open';
  P.head = (o.nod ? 0.08 : 0.04) * sin((t * 1.5 + ph) * 2 * PI) - 0.03; P.lean = 0.03; P.ex = 'happy'; P.mouth = 0.25 + 0.15 * k; return P; };
LIB.push('hype', 'clapHype', 'chugLoop', 'calmCheer');
