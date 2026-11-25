// kit/wide/acts11.js: p11 (Bolt time loop) additions to the wide rig: the cast (Bolt as a real-person caricature, YOU in race kit,
// Mom, the starter, young Grandpa), the props (mic, rules card, FAN card, ticket envelope, starting pistol, spikes, sunscreen) and the
// actions a sprint film needs (set position in the blocks, the drive, the sprint with look-back / arms wide / chest lean, the stumble,
// sitting on the track, hands on knees, kneel, laugh, dance, lightning pose, arms up, pat, handshake, bed poses, the table slap).
// Import BEFORE loadClips() (the new props are sized to real size at boot). Runners get a.mAt (metres) + a.xAt (world x).
import { clamp, lerp, E, circ, ell, line, rr, poly, shade } from '../engine.js';
import { ACTIONS, sampleClip, reach, legTo, shoulderOf, headOf, mouthOf, CAST, person, HELD, holdAt, joints, U_IN, LIB, PK } from './people.js';
import { SIZE } from '../sizes.js';
const { sin, cos, PI, abs, max, min } = Math;
const sm = (x) => E.inOut(clamp(x)), seg = (t, a, b) => sm((t - a) / (b - a)), bump = (t, a, b) => max(0, sin(clamp((t - a) / (b - a)) * PI));
const base = (t, clip = 'idle') => { const p = sampleClip(clip, t) || { rx: 0, ry: -98, lean: 0, head: 0, aF: [0.05, 0.35, 0], aB: [-0.05, 0.3, 0], lF: [0.05, -0.05, 0], lB: [-0.05, -0.08, 0] };
  return { ...p, hF: 'open', hB: 'open', ex: 'neutral', look: 0, mouth: 0, hold: {}, back: [], front: [], grips: [], targets: [], dx: 0 }; };
const plant = (P, xF, xB, lF = 0, lB = 0) => { legTo(P, 'F', [xF, -lF]); legTo(P, 'B', [xB, -lB]); };
// keep both feet on or above the floor (a faster stride must not push a foot through the track)
const ground = (P) => { const J = joints(P), low = max(J.AF[1], J.AB[1]); if (low > 0) P.ry -= low; return P; };
const plantFeet = (P) => { const J = joints(P); for (const sd of ['F', 'B']) if (J['A' + sd][1] < -2) legTo(P, sd, [J['A' + sd][0], 0]); return P; };
const mixA = (A, B, k) => A.map((v, i) => lerp(v, B[i] ?? 0, k));
const IU = (n) => SIZE[n][0] * U_IN;
// ---------- cast ----------
CAST.bolt = person({ skin: '#5B3A28', hair: 'crop', hairCol: '#121010', ht: SIZE.bolt[0], build: 'slim', col: '#FFD21F', trim: '#0E8F3E', shorts: '#16161A', shoe: '#F2C230', sole: '#16161A' });
Object.assign(CAST.bolt, { panel: '#0E8F3E', bib: 'BOLT', num: null, slim: 0.9 });
CAST.youRace = { top: '#17B3A6', kind: 'tee', sleeveShort: 1, pants: '#16161A', shorts: 1, skin: '#1C1C1E', shoe: '#F4F4EE', sole: '#C9CED6', s: 1, bib: 'FAN' };
CAST.mom = { top: '#F0E6D2', kind: 'shirt', pants: '#4A6FA5', shoe: '#E9E4DA', sole: '#B9B2A2', hair: 'sunhat', hat: '#F2DDA4', hat2: '#D2584E', s: 0.95 };
CAST.starter = { top: '#F6F6F2', kind: 'coat', inner: '#DADDE2', pants: '#30343C', shoe: '#2A2A2E', sole: '#4A4A50', hair: 'cap', hat: '#FFFFFF', s: 1 };
CAST.youngGrandpa = { top: '#F4F4EE', kind: 'tee', sleeveShort: 1, pants: '#2C3E66', shorts: 1, skin: '#1C1C1E', shoe: '#E8E8E8', sole: '#9AA0A8', s: 0.98 };
CAST.schoolKid = { top: '#E8473B', kind: 'tee', sleeveShort: 1, pants: '#2F4C82', shorts: 1, skin: '#1C1C1E', shoe: '#F4F4EE', sole: '#C9CED6', s: 0.97 };
CAST.youGym = { top: '#9AA8B8', kind: 'tee', sleeveShort: 1, pants: '#2F4C82', shorts: 1, skin: '#1C1C1E', shoe: '#F4F4EE', sole: '#C9CED6', s: 0.92 };
CAST.runner = { top: '#2F7FD8', kind: 'tee', sleeveShort: 1, pants: '#16161A', shorts: 1, skin: '#1C1C1E', shoe: '#F4F4EE', sole: '#C9CED6', s: 1.02 };
CAST.waiter = { top: '#FFFFFF', kind: 'vest', vest: '#1E1E22', pants: '#1E1E22', shoe: '#1E1E22', sole: '#3A3A40', s: 1 };
// ---------- props (drawn upright, sized to sizes.js at boot) ----------
HELD.mic = { rot: -PI / 2, use: [0, -14], band: 3.4, draw(g) { rr(g, -1.7, -8, 3.4, 18, 1.4); g.fillStyle = '#26282E'; g.fill(); rr(g, -2.2, -9.5, 4.4, 2.4, 1); g.fillStyle = '#8D939B'; g.fill(); circ(g, 0, -13, 4.4, '#3A3D46'); circ(g, -1.3, -14.3, 1.4, '#55596A'); } };
HELD.rulesCard = { rot: -PI / 2, use: [0, -10], band: 1.6, draw(g) { rr(g, -1, -11, 2, 22, 0.6); g.fillStyle = '#F6F6F2'; g.fill(); line(g, [[1.1, -10], [1.1, 10]], '#2F7FD8', 0.8); } };
HELD.fanCard = { rot: -PI / 2, use: [0, -7], band: 1.4, draw(g) { rr(g, -0.8, -7, 1.6, 14, 0.5); g.fillStyle = '#FFE46B'; g.fill(); } };
HELD.envelope = { rot: 0, use: [0, -3], band: 2, draw(g) { rr(g, -7, -1, 14, 2, 0.6); g.fillStyle = '#F2E6C9'; g.fill(); rr(g, -6, -1.8, 4, 1, 0.3); g.fillStyle = '#D2584E'; g.fill(); } };
HELD.pistol = { rot: -PI / 2, use: [0, -12], band: 3, draw(g) { rr(g, -1.6, -12, 3.2, 12, 1); g.fillStyle = '#2E3038'; g.fill(); rr(g, -1.4, 0, 6, 3.2, 1); g.fillStyle = '#2E3038'; g.fill(); rr(g, -2, -1, 4, 9, 1.4); g.fillStyle = '#4A3A2E'; g.fill(); } };
HELD.spikes = { rot: 0, use: [0, 0], band: 4, draw(g) { for (const [dx, c] of [[-1, '#E8E8E8'], [1.5, '#FFFFFF']]) { rr(g, -10 + dx, -2 + dx * 0.6, 20, 5, 2.2); g.fillStyle = c; g.fill(); rr(g, -10 + dx, 2 + dx * 0.6, 20, 1.6, 0.8); g.fillStyle = '#F2C230'; g.fill(); } } };
HELD.sunscreen = { rot: -PI / 2, use: [0, -9], band: 4.5, draw(g) { rr(g, -3.2, -6, 6.4, 15, 2); g.fillStyle = '#FAFAF6'; g.fill(); rr(g, -2, -9, 4, 3.4, 1); g.fillStyle = '#FF8A3D'; g.fill(); rr(g, -3.2, -1, 6.4, 4, 0.5); g.fillStyle = '#FFB34A'; g.fill(); } };
// ---------- actions ----------
const A = ACTIONS;
// the set position in the blocks: o.setAt = when "Set!" lifts the hips (before it: on your marks, the back knee down)
A.crouchSet = (t, o) => { const P = base(t, 'idle2'), k = seg(t, o.setAt ?? 1e9, (o.setAt ?? 1e9) + 0.55), br = 0.6 * sin(t * 2.2);
  P.rx = lerp(-6, 2, k); P.ry = lerp(-44, -80, k) + br * (1 - k); P.lean = lerp(1.22, 1.68, k); P.head = lerp(0.42, 0.22, k); P.ex = 'focus'; P.mouth = 0;
  plant(P, 26, -12, 3, 3); const S = shoulderOf(P); reach(P, 'F', [S[0] + 5, -1.5], 0.05); reach(P, 'B', [S[0] + 1, -1.5], 0.05); P.hF = P.hB = 'open'; return ground(P); };
// the sprint: o._m metres (from a.mAt) drives the stride phase; o.step = step length (m); o.drive = coming out of the blocks
// o.look [t0, t1] the look back over the shoulder; o.wide t = arms out wide from t; o.lean t = the chest lean at t; o.scream; o.strain
A.sprint = (t, o) => { const m = o._m ?? t * 8, step = o.step || 1.9, ct = (m / (2 * step)) * 0.633, P = base(ct, 'run'), amp = o.amp || 1.18;
  P.lF[0] *= amp; P.lB[0] *= amp; P.aF = [P.aF[0] * 1.35, P.aF[0] * 1.35 + (P.aF[1] - P.aF[0]), 0.1]; P.aB = [P.aB[0] * 1.35, P.aB[0] * 1.35 + (P.aB[1] - P.aB[0]), 0.1];
  const dr = o.drive ? 1 - seg(t, 0.05, 1.5) : 0; P.lean = (P.lean || 0) + 0.14 + 0.5 * dr; P.ry += 10 * dr; P.head = (P.head || 0) - 0.3 * dr;
  P.ex = o.ex || (o.strain ? 'pain' : 'determined'); P.hF = P.hB = 'fist'; P.mouth = o.scream ? 0.9 : o.strain ? 0.35 : 0.15;
  if (o.look) { const lb = seg(t, o.look[0], o.look[0] + 0.32) * (1 - seg(t, o.look[1] - 0.3, o.look[1])); P.lookBack = lb; P.head -= 0.2 * lb; if (lb > 0.5) P.ex = o.lookEx || 'grin'; }
  if (o.wide != null && t > o.wide) { const k = seg(t, o.wide, o.wide + 0.45) * (o.wideEnd ? 1 - seg(t, o.wideEnd, o.wideEnd + 0.4) : 1); P.aF = mixA(P.aF, [1.52, 1.56, 0], k); P.aB = mixA(P.aB, [-1.52, -1.56, 0], k); if (k > 0.5) { P.hF = P.hB = 'spread'; P.ex = o.wideEx || 'grin'; P.mouth = 0.45; } P.lean -= 0.12 * k; }
  if (o.lean != null) { const k = bump(t, o.lean - 0.25, o.lean + 0.35); P.lean += 0.62 * k; P.head -= 0.3 * k; P.aF = mixA(P.aF, [-0.7, -0.4, 0], k); P.aB = mixA(P.aB, [-0.9, -0.6, 0], k); }
  return ground(P); };
A.jog = (t, o) => { const P = base(t, 'jog'); P.dx = t * 150 * (o.rate || 1); P.ex = o.ex || 'happy'; if (o.wide) { P.aF = [1.45, 1.5, 0]; P.aB = [-1.45, -1.5, 0]; P.hF = P.hB = 'spread'; P.ex = 'grin'; P.mouth = 0.4; }
  if (o.wave) { const S = shoulderOf(P); reach(P, 'F', [S[0] + 20, S[1] - 60 + 6 * sin(t * 9)], 2.6); P.hF = 'spread'; } if (o.thumb) { const S = shoulderOf(P); reach(P, 'F', [S[0] + 40, S[1] + 2], 1.9); P.hF = 'fist'; P.ex = 'grin'; } return P; };
// the stumble a stride early (o.at = when the lean goes wrong) -> down on the track (the fall), then sitting up
A.stumble = (t, o) => { if (t < 0.38) { const P = A.sprint(t, { ...o, lean: 0.25 }); P.lean += 0.4 * seg(t, 0.1, 0.38); P.ex = 'shocked'; P.mouth = 0.6; return P; } const P = A.fall(t - 0.38, o);
  // boss (p16 v1): the sprint -> fall switch was a one-frame pop (a HARD CUT at 142 / 146 / 420 s); blend the two poses over 0.22 s
  if (t < 0.6) { const Q = A.sprint(0.379, { ...o, lean: 0.25 }); Q.lean += 0.4; const u = sm((t - 0.38) / 0.22), L = (a, b) => a + (b - a) * u; for (const k of ['rx', 'ry', 'lean', 'head']) P[k] = L(Q[k] || 0, P[k] || 0); P.rot = L(Q.rot || 0, P.rot || 0); for (const k of ['aF', 'aB', 'lF', 'lB']) if (P[k] && Q[k]) P[k] = P[k].map((v, j) => L(Q[k][j] || 0, v)); }
  return P; };
A.sitTrack = (t, o) => { const P = base(t, 'idle2'); P.rx = 0; P.ry = -16; P.lean = -0.18 + 0.03 * sin(t * 2); P.head = 0.1; legTo(P, 'F', [92, -3]); legTo(P, 'B', [86, -3]); const S = shoulderOf(P);
  reach(P, 'B', [S[0] - 22, -1], -0.4); if (o.slap != null && t > o.slap - 0.4) { const k = bump(t, o.slap - 0.4, o.slap + 0.3); reach(P, 'F', [S[0] + 30, lerp(-24, -1, clamp(k * 1.6))], 0.2); P.hF = 'palm'; } else reach(P, 'F', [S[0] - 14, -1], -0.3);
  P.ex = o.ex || 'shocked'; P.mouth = o.ex === 'grin' ? 0.4 : 0.2; return P; };
A.handsKnees = (t, o) => { const P = base(t, 'idle2'); const br = sin(t * 5.5); P.rx = -8; P.ry = -90 + 1.5 * br; P.lean = 0.78 + 0.03 * br; P.head = -0.5; plant(P, 16, -14); const J = joints(P);
  reach(P, 'F', [J.KF[0] + 2, J.KF[1] - 4], 0.5); reach(P, 'B', [J.KB[0] + 3, J.KB[1] - 4], 0.5); P.ex = 'tired'; P.mouth = 0.3 + 0.15 * br; return P; };
A.kneel = (t, o) => { const P = base(t, 'idle2'); P.rx = 0; P.ry = -56; P.lean = 0.32; P.head = 0.15; legTo(P, 'F', [36, 0]); legTo(P, 'B', [-44, -2]); const S = shoulderOf(P), J = joints(P);
  reach(P, 'F', [J.KF[0] + 6, J.KF[1] - 4], 0.6); reach(P, 'B', [S[0] + 30 + 4 * sin(t * 3), -2], 0.1); P.ex = 'calm'; return P; };
A.laugh = (t, o) => { const P = base(t, 'idle2'); const sh = sin(t * 15), k = seg(t, 0.05, 0.45) * (1 - seg(t, (o.dur || 9) - 0.4, o.dur || 9)); P.lean += (0.55 + 0.06 * sh) * k; P.head += -0.25 * k; P.ry += 4 * k; P.ex = 'grin'; P.mouth = 0.55 + 0.3 * abs(sh);
  const S = shoulderOf(P); if (o.pat) { const pt = o.pat, kk = bump((t * 2.2) % 1, 0, 1); reach(P, 'F', [pt[0], pt[1] - 6 * kk], 1.5); P.hF = 'palm'; } else reach(P, 'F', [S[0] + 10, S[1] + 48], 0.6); reach(P, 'B', [S[0] + 4, S[1] + 40], 0.3); return ground(P); };
A.dance = (t, o) => { const P = base(t, 'idle2'), b = sin(t * 7); P.rx = 7 * b; P.ry = -97 - 4 * abs(b); P.lean = 0.06 * b; plant(P, 18 + 6 * b, -14 + 6 * b, b > 0 ? 6 * b : 0, b < 0 ? -6 * b : 0); const S = shoulderOf(P);
  reach(P, 'F', [S[0] + 30, S[1] + 10 + 18 * b], 1.6); reach(P, 'B', [S[0] + 22, S[1] + 12 - 18 * b], 1.4); P.hF = P.hB = 'fist'; P.ex = 'grin'; P.mouth = 0.4; return P; };
// Bolt's lightning pose ("to di world"): the near arm points up and out, the far hand at the chest, a wide stance
A.lightning = (t, o) => { const P = base(t, 'idle2'), k = seg(t, 0.1, 0.55); P.lean = -0.12 * k; P.head = -0.18 * k; plant(P, lerp(12, 30, k), lerp(-10, -26, k)); const S = shoulderOf(P);
  P.aF = mixA([0.1, 0.4, 0], [2.3, 2.38, 0.05], k); reach(P, 'B', [S[0] + 14, S[1] + 16], 1.7); P.hF = k > 0.5 ? 'point' : 'open'; P.hB = 'fist'; P.ex = 'proud'; P.mouth = 0.2; return P; };
A.armsUp = (t, o) => { const P = base(t, 'idle'), k = seg(t, 0.05, 0.45), w = sin(t * 8) * 0.12 * (o.wave ? 1 : 0.3); P.aF = mixA(P.aF, [2.75 + w, 2.85 + w, 0], k); P.aB = mixA(P.aB, [2.55 - w, 2.65 - w, 0], k); P.hF = P.hB = 'spread'; P.ex = o.ex || 'grin'; P.mouth = o.mouth ?? 0.6; P.ry -= 2 * abs(sin(t * 6)) * k; return P; };
// a person's palm onto a point (o.at, actor-local u), pats (o.pats) or a handshake pump (o.shake)
A.reachTo = (t, o) => { const P = base(t, o.clip || 'idle'), k = seg(t, 0.1, 0.6) * (o.until ? 1 - seg(t, o.until, o.until + 0.5) : 1), S = shoulderOf(P); const rest = [S[0] + 14, S[1] + 62];
  let at = o.at; if (o.pats) at = [at[0], at[1] - 5 * bump((t * 2.4) % 1, 0, 1)]; if (o.shake) at = [at[0], at[1] + 5 * sin(t * 10) * seg(t, 0.6, 0.9)];
  reach(P, 'F', [lerp(rest[0], at[0], k), lerp(rest[1], at[1], k)], o.h ?? 1.5); P.hF = k > 0.6 ? (o.shake ? 'grip' : 'palm') : 'open'; P.ex = o.ex || 'happy'; P.mouth = o.mouth ?? 0.2; if (o.lean) P.lean += o.lean * k; return P; };
// a host announcing: the mic a hand's width from the mouth (R), the rules card (L) at chest height; o.point t = points at the lanes
A.announce = (t, o) => { const P = base(t, 'talk1'), S = shoulderOf(P), M = mouthOf(P); holdAt(P, 'F', 'mic', [M[0] + 16, M[1] + 12], -0.25); P.grips.push({ side: 'F', name: 'mic' });
  if (o.point != null && t > o.point) { const k = seg(t, o.point, o.point + 0.4) * (1 - seg(t, o.point + 1.8, o.point + 2.2)); reach(P, 'B', [S[0] + lerp(18, 66, k), S[1] + lerp(40, 4, k)], lerp(0.5, 1.6, k)); P.hB = k > 0.5 ? 'point' : 'open'; }
  else if (o.card !== false) { holdAt(P, 'B', 'rulesCard', [S[0] + 20, S[1] + 42], 0.2 + 0.08 * sin(t * 2.3)); P.grips.push({ side: 'B', name: 'rulesCard' }); }
  if (o.wag) { const S2 = shoulderOf(P); holdAt(P, 'B', 'rulesCard', [S2[0] + 26, S2[1] + 28 + 4 * sin(t * 9)], 0.3 * sin(t * 9)); }
  P.ex = o.ex || 'happy'; P.mouth = o.laugh ? 0.6 : 0; return P; };
// the starter: the pistol straight up, muzzle to the sky; smoke at the muzzle from o.fire
A.fire = (t, o) => { const P = base(t, 'idle2'), S = shoulderOf(P), k = seg(t, 0.05, 0.6); P.aF = [lerp(0.15, 3.08, k), lerp(0.5, 3.1, k), 0]; P.hF = 'fist'; P.front.push((g) => { const J = joints(P), a = P.aF[1]; g.save(); g.translate(J.WF[0], J.WF[1]); g.rotate(PI - a); g.translate(0, -3); g.scale(PK, PK); HELD.pistol.draw(g, {}); g.restore(); });   // the arm swings straight up (angles, no IK flip); the pistol rides the fist
  if (o.fire != null && t > o.fire) { const u = t - o.fire; if (u < 1.6) P.front.push((g) => { g.save(); g.globalAlpha = max(0, 1 - u / 1.6); for (let i = 0; i < 5; i++) circ(g, S[0] + 3 + i * 2 * u * 8, S[1] - 96 - u * 26 - i * 3, 5 + u * 9 + i * 1.5, '#ECEFF2'); if (u < 0.08) circ(g, S[0] + 3, S[1] - 94, 6, '#FFE46B'); g.restore(); }); }
  restArm(P, 'B', t); P.ex = 'focus'; return P; };
const restArm = (P, side, t) => { P['a' + side] = [0.06 + 0.04 * sin(t * 1.3), 0.32 + 0.05 * sin(t * 1.3 + 0.5), 0.1]; };
// bed poses: sitting on the bed edge (seat o.h inches, feet on the floor), or the long sit / lying under the covers (o.lie 0..1, o.up [t0, t1] = sits up)
A.sitBed = (t, o) => { const P = A.seated(t, { furn: false }), J = joints(P), dh = ((o.h || 24) - 18) * U_IN; P.ry -= dh; legTo(P, 'F', J.AF); legTo(P, 'B', J.AB); P.seat = 1; P.ex = o.ex || 'flat'; if (o.handsOn) { const S = shoulderOf(P); reach(P, 'F', [S[0] + 18, P.ry + 6], 0.4); } return P; };
A.lieBed = (t, o) => { const P = base(t, 'idle'), hb = IU('bed'), lie = o.up ? 1 - seg(t, o.up[0], o.up[1]) : o.lie ?? 1; P.rx = 0; P.ry = -hb - 2; P.lean = lerp(-0.12, -1.5, lie); P.head = lerp(0.05, 0.2, lie);
  P.lF = [PI / 2, PI / 2, -0.3]; P.lB = [PI / 2 - 0.04, PI / 2 - 0.04, -0.3]; const S = shoulderOf(P); reach(P, 'F', [S[0] + lerp(30, 46, lie), P.ry - lerp(4, 14, lie)], lerp(1.2, 1.9, lie)); reach(P, 'B', [S[0] + lerp(26, 40, lie), P.ry - lerp(5, 12, lie)], lerp(1.2, 1.9, lie));
  P.seat = 1; P.ex = o.up && t > o.up[0] && t < o.up[0] + 1.5 ? 'shocked' : o.ex || 'flat'; P.mouth = o.mouthing ? 0.18 + 0.15 * abs(sin(t * 9)) : 0;
  if (o.covers !== false) P.front.push((g) => { const y = P.ry - 1; g.beginPath(); g.moveTo(-14, y - 14); g.quadraticCurveTo(40, y - 22, 104, y - 12); g.lineTo(112, y + 4); g.lineTo(-18, y + 4); g.closePath(); g.fillStyle = o.cover || '#F4F1EA'; g.fill(); g.lineWidth = 1; g.strokeStyle = '#C9C4B6'; g.stroke(); });
  return P; };
// hands on the head (the false start), or at the chin (thinking)
A.handsHead = (t, o) => { const P = base(t, 'idle2'), k = seg(t, 0.05, 0.4), Hd = headOf(P); reach(P, 'F', [lerp(Hd[0] + 34, Hd[0] + 10, k), lerp(Hd[1] + 110, Hd[1] - 18, k)], lerp(0.9, 2.4, k)); reach(P, 'B', [lerp(Hd[0] + 28, Hd[0] + 2, k), lerp(Hd[1] + 110, Hd[1] - 20, k)], lerp(0.9, 2.5, k)); P.ex = o.ex || 'pain'; P.mouth = 0.2; return P; };
// sunscreen: a dot in the L palm, the R hand rubs the forearm
A.rub = (t, o) => { const P = o.seated ? A.seated(t, { furn: false }) : base(t, 'idle2'), S = shoulderOf(P), c = sin(t * 9); reach(P, 'B', [S[0] + 26, S[1] + 46], 1.2); reach(P, 'F', [S[0] + 18 + 8 * c, S[1] + 40 + 2 * c], 1.3); P.hF = 'palm'; P.ex = o.ex || 'flat'; return P; };
// seated at a table: o.cup = holds the coffee cup (sips at o.sip), o.slap t = a flat palm on the table top (o.top = table top y, u), o.hands = the story hands
A.sitTable = (t, o) => { const P = A.seated(t, { furn: false, talk: o.talk }), S = shoulderOf(P), top = -(o.top ?? 30) * U_IN;
  if (o.cup) { const sp = o.sip != null ? bump(t, o.sip, o.sip + 1.4) : 0, M = mouthOf(P); holdAt(P, 'F', 'cup', [lerp(S[0] + 30, M[0] + 10, sp), lerp(top - 9, M[1] + 6, sp)], 0); P.grips.push({ side: 'F', name: 'cup' }); }
  else if (o.slap != null && t > o.slap - 0.5) { const k = bump(t, o.slap - 0.5, o.slap + 0.35); reach(P, 'F', [S[0] + 34, lerp(top - 30, top - 2.5, clamp(k * 1.7))], 0.2); P.hF = 'palm'; }
  else if (o.hands) { const w = sin(t * 3.1); reach(P, 'F', [S[0] + 34 + 6 * w, top - 16 - 8 * abs(w)], 1.6); reach(P, 'B', [S[0] + 28 - 5 * w, top - 14], 1.5); P.hF = P.hB = 'palm'; }
  else if (o.finger) { reach(P, 'F', [S[0] + 26, S[1] + 6 + 3 * sin(t * 7)], 2.6); P.hF = 'point'; }
  else reach(P, 'F', [S[0] + 30, top - 3], 0.6);
  if (o.env) { holdAt(P, 'B', 'envelope', [S[0] + 26, S[1] + 30], 0.1); P.grips.push({ side: 'B', name: 'envelope' }); } else if (!o.hands) reach(P, 'B', [S[0] + 24, top - 3], 0.6);
  P.ex = o.ex || 'happy'; if (o.lean) P.lean += o.lean; return P; };
// holding a prop out to someone (Mom's sunscreen, Grandpa's card): o.prop, o.out 0..1
A.holdOut = (t, o) => { const P = base(t, o.seated ? 'sitIdle' : 'talk1'); if (o.seated) Object.assign(P, A.seated(t, { furn: false })); const S = shoulderOf(P), k = seg(t, 0.1, 0.6);
  holdAt(P, 'F', o.prop, [S[0] + lerp(22, 44, k), S[1] + lerp(36, 26, k)], o.a ?? 0); P.grips.push({ side: 'F', name: o.prop }); P.ex = o.ex || 'happy'; return P; };
// dropping the spikes into the bin (o.bin = bin x, u; released at o.rel)
A.dropBin = (t, o) => { const P = base(t, 'idle2'), S = shoulderOf(P); if (t < (o.rel ?? 1.2)) { holdAt(P, 'F', 'spikes', [S[0] + 30, S[1] + 30], 0); P.grips.push({ side: 'F', name: 'spikes' }); } else reach(P, 'F', [S[0] + 30, S[1] + 34], 0.8); P.lean += 0.12; P.head = 0.2; P.ex = 'flat'; return P; };
// a long look (head up / turn), still breathing
A.look = (t, o) => { const P = base(t, 'idle'); P.head += o.up ? -0.3 : 0; P.ex = o.ex || 'neutral'; if (o.back) P.lookBack = seg(t, 0.1, 0.5); return P; };
for (const nm of ['standUp', 'sitDown']) { const f0 = A[nm]; A[nm] = (t, o) => plantFeet(f0(t, o)); }
LIB.push('crouchSet', 'sprint', 'jog', 'stumble', 'sitTrack', 'handsKnees', 'kneel', 'laugh', 'dance', 'lightning', 'armsUp', 'reachTo', 'announce', 'fire', 'sitBed', 'lieBed', 'handsHead', 'rub', 'sitTable', 'holdOut', 'dropBin', 'look');
export const STEP = { bolt: 2.44, you: 1.85 };
