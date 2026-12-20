// kit/lib/poses.js (K2 12-19): THE POSE KIT, the only way to pose people in a Short. Specs never type arm angles or hand targets.
//   people: [X.who('me', p, [[t0, 'pose', { pose: 'holdCup' }], [t1, 'pose', { pose: 'drink', at: 0.2 }]])]     or   pose('holdCup', { seated: 1 })
// Every pose is built on the OLD rig's tested bones + mocap (idle / talk1 / walk / run / sit clips, the people.js + acts.js actions) and goes through one
// joint-limited solver (put / limitArm: the shoulder stays in its range, the elbow folds only the natural way, the wrist stays near straight).
// P.k2 flags tell the body draw (k2body.js) what the pose means: { B: 'front' | 'back' | 'hide', F: ..., straight: 'F' | 'B' | 'FB', backOK: 'F' | 'B' | 'FB' }.
// Options every pose takes: ex (face), seated (1 = the same pose on a chair / bed edge / couch; furn: false = no chair drawn), at (s, when the move starts).
// The list with one line each: POSE_LIST below (also printed at the top of HUNDRED-BUILD-BRIEF.md "K2 POSE KIT").
import { ACTIONS, CAST, HELD, LEN, reach, shoulderOf, headOf, mouthOf, holdAt, useAt, joints, legTo, wrap, K4S } from '../wide/people.js';
import { faceTh } from './k4face.js';
import { k4life } from './k4life.js';   // K4b 12-20: weight shifts, head turns, gestures on stressed words, prop lift (no sway)
import { addProp } from './acts.js';
import { clamp, lerp } from '../engine.js';
const { sin, cos, PI, max, min, abs } = Math, A = ACTIONS;
const ss = (x) => { const u = clamp(x); return u * u * u * (u * (u * 6 - 15) + 10); };
const bump = (t, t0, up = 0.25, hold = 0.5, dn = 0.35) => ss((t - t0) / up) * (1 - ss((t - t0 - up - hold) / dn));

// ---------- the joint-limited solver ----------
export const JL = { shoulderBack: -1.05, elbow: [0.04, 2.6], wrist: 0.6 };
export function limitArm(P, sd, o = {}) {
  let [u, f, w] = P['a' + sd]; const rel = wrap(u + P.lean), lo = o.backOK ? -1.7 : JL.shoulderBack;
  if (rel < lo && rel > -2.3) u = lo - P.lean;   // (an arm raised overhead past vertical wraps to < -2.3: that is fine)                                             // the shoulder range: an arm never swings far behind the back
  const e = clamp(wrap(f - u), JL.elbow[0], JL.elbow[1]); f = u + e;         // the elbow folds only the natural way, never past closed
  if (!o.hold) w = clamp(wrap(w), -JL.wrist, JL.wrist);                      // the wrist near straight (a held prop keeps its solved angle)
  P['a' + sd] = [u, f, w];
}
export function putAt(P, sd, C, h, o = {}) { reach(P, sd, C, h); limitArm(P, sd, o); }
export function put(P, sd, dx, dy, h, o = {}) { const S = shoulderOf(P); putAt(P, sd, [S[0] + dx, S[1] + dy], h, o); }
// rest: the near hand hangs by the front edge of the body, the far hand just behind its back edge (both visible, like a front view)
// (torso-frame points, so a leaning body keeps them outside its outline: hip = 0, up = -y, front = +x)
const RQ = { F: [21, -4, 0.2], B: [-21, -4, -0.1] }, RQ4 = { F: [2, -1, 0.08], B: [0, -1, 0.05] };   // K4: the hands hang straight under the shoulders (k4body.js spreads them sideways by the facing)
const torsoPt = (P, x, y) => { const c = cos(P.lean), s = sin(P.lean); return [P.rx + x * c - y * s, P.ry + x * s + y * c]; };
const restQ = (sd, t, k = 0) => (P) => { const q = K4S.cur ? RQ4[sd] : RQ[sd], j = K4S.cur ? 0 : 1.5; return [torsoPt(P, q[0] + j * sin(t * 1.3 + k), q[1] + j * sin(t * 1.1 + k)), q[2]]; };   // K4: no hand jiggle
const rest = (P, sd, t, k = 0) => { const [C, h] = restQ(sd, t, k)(P); putAt(P, sd, C, h); P['h' + sd] = 'open'; };
// POSE-TO-POSE in JOINT space (no straight-line hand paths through the shoulder = no IK flips): solve the arm at both ends, blend the angles
const normU = (u) => { let x = wrap(u); if (x < -1.6) x += 2 * PI; return x; };
function solveArm(P, sd, q, o = {}) { const lean = P.lean, S = shoulderOf(P); let C, h; if (typeof q === 'function') [C, h] = q(P, S); else { C = [S[0] + q[0], S[1] + q[1]]; h = q[2]; }
  reach(P, sd, C, h); P.lean = lean; limitArm(P, sd, o); const [u, f, w] = P['a' + sd]; return [normU(u), wrap(f - u), w]; }
export function armTo(P, sd, from, to, k, o = {}) { const A0 = k < 1 ? solveArm(P, sd, from, o) : null, A1 = k > 0 ? solveArm(P, sd, to, o) : null;
  const B = !A0 ? A1 : !A1 ? A0 : A0.map((v, i) => lerp(v, A1[i], k)); P['a' + sd] = [B[0], B[0] + B[1], B[2]]; }
// a held prop moving from the rest hand to its goal (holdAt / useAt at the goal), the prop angle blends with the arm
function holdTo(P, sd, name, from, a0, goal, k, o = {}) { let a1 = a0; const A0 = k < 1 ? solveArm(P, sd, from, o) : null; let A1 = null;
  if (k > 0) { const lean = P.lean; a1 = goal(P); P.lean = lean; limitArm(P, sd, { hold: 1 }); const [u, f, w] = P['a' + sd]; A1 = [normU(u), wrap(f - u), w]; }
  const B = !A0 ? A1 : !A1 ? A0 : A0.map((v, i) => lerp(v, A1[i], k)); P['a' + sd] = [B[0], B[0] + B[1], B[2]]; P.hold[sd] = { name, a: lerp(a0, a1, k) }; P['h' + sd] = 'grip'; if (k < 0.98) P.targets = P.targets.filter((T) => T.side !== sd); }
const restBoth = (P, t) => { rest(P, 'F', t, 0); rest(P, 'B', t, 1.7); };
// the same pose sitting: the act's upper body (lean, arms, head, held props) on the seated hips + legs; hand targets / grips move with it
function sitify(P, t, o) {
  const Q = A.seated(t, { furn: o.furn ?? false, col: o.col })   /* K2: seated:1 = on a seat in the plate (no chair drawn); furn:true draws one */, dx = Q.rx - P.rx, dy = Q.ry - P.ry, mv = (q) => (q ? [q[0] + dx, q[1] + dy] : q);
  P.rx = Q.rx; P.ry = Q.ry; P.lF = Q.lF; P.lB = Q.lB; P.seat = Q.seat; if (Q.chair) P.chair = Q.chair; P.back.push(...Q.back); P.dx = 0;
  for (const G of P.grips) G.at = mv(G.at); for (const T of P.targets) { T.at = mv(T.at); if (T.p) T.p = mv(T.p); } P.ballAt = mv(P.ballAt); P.phoneC = mv(P.phoneC);
  return P;
}
// the REAL-LOOK face points (real.js draws a near-front face inside the head circle: the mouth at (1.5, 15.5), the near ear at (22, 3), turned with the head)
const facePt = (P, x, y) => { const Hd = headOf(P), a = P.lean + P.head, c = cos(a), s = sin(a); return [Hd[0] + x * c - y * s, Hd[1] + x * s + y * c]; };
export const realMouth = (P) => facePt(P, 1.5, 15.5), realEar = (P) => facePt(P, 22, 3);
// K2b 12-20 (boss: standing knees bow like bananas): a STANDING pose keeps only a soft knee (the idle mocap stands with ~30 deg of knee); the hip is lifted so the feet stay on the floor
const STANDING = new Set(['stand', 'talk', 'point', 'wave', 'shrug', 'armsCrossed', 'thinking', 'handsOnHead', 'handsFace', 'shocked', 'clutchStomach', 'clutchChest', 'winceHand', 'holdCup', 'drink', 'phone', 'phoneCall', 'eat', 'holdUp', 'carryBag', 'openDoor', 'hug', 'docExam', 'docTool']);
const straightLegs = (P, k = 0.25) => { const J0 = joints(P), y0 = Math.max(J0.AF[1], J0.AB[1]); for (const n of ['lF', 'lB']) { const [a, b, c] = P[n], m = 0.6 * a + 0.4 * b; P[n] = [m + (a - m) * k, m + (b - m) * k, c * k]; } const J1 = joints(P); P.ry -= Math.max(J1.AF[1], J1.AB[1]) - y0; };
// W5a 12-20 o.tilt (rad, < 0 = back): the whole upper body (torso, head, both arms as solved) turns rigidly about the hip, e.g. rocking back on two chair legs.
//   The arms keep their pose relative to the body (joint limits unchanged); a spec draws the tipped chair itself. Hands holding props: avoid (the prop angle is not turned).
const tiltAll = (P, th) => { P.lean += th; for (const sd of ['F', 'B']) { const q = P['a' + sd]; P['a' + sd] = [q[0] - th, q[1] - th, q[2]]; } };   // arm angles are world, V(a) = [sin a, cos a]: a rigid turn by +th of the body is -th for them
const fin = (P, name, o, k2 = {}) => { if (o.k4) { P.k4 = 1; P.face = faceTh(name, o); if (P.dx) P.dx *= Math.abs(sin(P.face)); if (P.lean > 0.5 && !P.seatless && name !== 'fall') P.head = Math.min(P.head, 0.62 - P.lean); }   /* K4: bent over = the head stays up-ish (<= 35 deg); the near-front face rotated 60-90 deg read as a head lying sideways */   // K4: the walk / run travel is foreshortened like the stride (feet stay planted)
  if (o.tilt) tiltAll(P, o.tilt); P.pose = name; P.k2 = { ...k2, ...(o.k2 || {}) }; if (o.ex) P.ex = o.ex; if (STANDING.has(name) && !P.seat && !o.seated && o.knees !== 'soft') straightLegs(P); return P; };
const at0 = (o, d = 0.15) => o.at ?? d;

// ---------- props for the kit (real sizes; the SCALE check measures them) ----------
const fillPath = (g, pts, col) => { g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) g.lineTo(...p); g.closePath(); g.fillStyle = col; g.fill(); };
addProp('shopBag', 11, 'h', { rot: 0, use: [0, 9], draw(g) { g.lineWidth = 1.1; g.strokeStyle = '#7A5534'; g.beginPath(); g.moveTo(-2.6, 3); g.quadraticCurveTo(-2.6, -2.2, 0, -2.2); g.quadraticCurveTo(2.6, -2.2, 2.6, 3); g.stroke();
  fillPath(g, [[-4.8, 3], [4.8, 3], [5.3, 18], [-5.3, 18]], '#C99A62'); fillPath(g, [[-4.8, 3], [4.8, 3], [4.9, 5], [-4.9, 5]], '#B3854F'); g.globalAlpha = 0.18; fillPath(g, [[1.8, 5], [5.1, 5], [5.3, 18], [2.2, 18]], '#000'); g.globalAlpha = 1; } });
addProp('stetho', 3.2, 'h', { rot: 0, use: [0, 4.2], draw(g) { g.lineWidth = 0.9; g.strokeStyle = '#2B2F38'; g.beginPath(); g.moveTo(0, 0.8); g.quadraticCurveTo(0.3, -4, -1.6, -6.2); g.stroke();
  g.beginPath(); g.arc(0, 2.7, 2.1, 0, 2 * PI); g.fillStyle = '#C9CED6'; g.fill(); g.lineWidth = 0.5; g.strokeStyle = '#6E747E'; g.stroke(); g.beginPath(); g.arc(0, 2.7, 1.2, 0, 2 * PI); g.fillStyle = '#8D939B'; g.fill(); } });
addProp('syringe', 5.5, 'h', { rot: 0, use: [0, 13], draw(g) { fillPath(g, [[-0.25, 6], [0.25, 6], [0.1, 13], [-0.1, 13]], '#B8BEC6'); g.beginPath(); g.roundRect(-1.4, -6, 2.8, 12, 0.6); g.fillStyle = 'rgba(225,240,250,0.95)'; g.fill(); g.lineWidth = 0.4; g.strokeStyle = '#7C8A96'; g.stroke();
  g.fillStyle = '#5FB2E8'; g.fillRect(-1.1, 0, 2.2, 5.6); g.fillStyle = '#E6E9EC'; g.fillRect(-2.6, -6.6, 5.2, 0.9); g.fillRect(-0.4, -10, 0.8, 3.6); g.fillRect(-1.6, -10.6, 3.2, 0.8); } });
addProp('penlight', 5.2, 'h', { rot: 0, use: [0, -7], draw(g) { g.beginPath(); g.roundRect(-0.9, -7, 1.8, 13, 0.8); g.fillStyle = '#2F6FD0'; g.fill(); g.fillStyle = '#D9DEE4'; g.fillRect(-0.9, -7, 1.8, 1.6); g.globalAlpha = 0.5; g.beginPath(); g.arc(0, -8.2, 1.6, 0, 2 * PI); g.fillStyle = '#FFF6B0'; g.fill(); g.globalAlpha = 1; } });

// ---------- the poses ----------
export const POSES = {
  // --- standing, talking, moving ---
  stand: (t, o) => { const P = A.stand(t); restBoth(P, t); return fin(P, 'stand', o); },
  talk: (t, o) => { const P = A.talk(t), per = o.per ?? 1.7, bs = o.beats || Array.from({ length: 12 }, (_, i) => 0.2 + i * per); let kF = 0, kB = 0;
    bs.forEach((b, i) => { const k = bump(t, b, 0.22, 0.45, 0.35); if (i % 2) kB = max(kB, k * 0.8); else kF = max(kF, k); });
    armTo(P, 'F', restQ('F', t), [34, 34, 1.35], kF); P.hF = kF > 0.35 ? 'palm' : 'open'; armTo(P, 'B', restQ('B', t, 1.7), [28, 40, 1.25], kB); P.hB = kB > 0.35 ? 'palm' : 'open';
    P.ex = P.ex === 'neutral' ? 'calm' : P.ex; if (o.seated) sitify(P, t, o); return fin(P, 'talk', o); },
  walk: (t, o) => { const P = A.walk(t, o), sw = o.swing ?? 0.6; for (const sd of ['F', 'B']) { const r = sd === 'F' ? [0.12, 0.42, 0.1] : [-0.12, 0.3, -0.05]; P['a' + sd] = P['a' + sd].map((v, i) => lerp(r[i], v, sw)); limitArm(P, sd); }   // a calmer arm swing than the raw mocap (arms read as crossing the chest)
    return fin(P, 'walk', o, { backOK: 'FB', hideOK: 'B', side: 'FB' }); },
  run: (t, o) => { const P = A.run(t, o), sw = o.swing ?? 0.75; for (const sd of ['F', 'B']) { const r = [0.2, 1.7, 0]; P['a' + sd] = P['a' + sd].map((v, i) => lerp(r[i], v, sw)); limitArm(P, sd); } return fin(P, 'run', o, { backOK: 'FB', hideOK: 'B', side: 'FB' }); },   // bent running arms, a calmer pump
  // --- sitting, lying, driving ---
  sitChair: (t, o) => { const P = A.seated(t, { furn: o.furn, col: o.col, talk: o.talk }), J = joints(P);
    putAt(P, 'F', [lerp(J.H[0], J.KF[0], 0.62), lerp(J.H[1], J.KF[1], 0.62) - 6], 1.2); putAt(P, 'B', [lerp(J.H[0], J.KB[0], 0.55), lerp(J.H[1], J.KB[1], 0.55) - 6], 1.15); P.hF = P.hB = 'palm'; return fin(P, 'sitChair', o); },
  sitCouch: (t, o) => { const P = A.seated(t, { furn: false }); P.lean -= 0.14; P.head += 0.08; const J = joints(P);
    putAt(P, 'F', [lerp(J.H[0], J.KF[0], 0.7), lerp(J.H[1], J.KF[1], 0.7) - 6], 1.3); putAt(P, 'B', [J.H[0] - 17, J.H[1] + 4], 0.4); P.hF = 'palm'; P.hB = 'palm'; return fin(P, 'sitCouch', o); },
  lieBed: (t, o) => fin(A.bedHead(t, o), 'lieBed', o, { F: 'hide', B: 'hide' }),
  lieCouch: (t, o) => fin(A.bedHead(t, o), 'lieCouch', o, { F: 'hide', B: 'hide' }),   // K4b: lying on a couch, head on a cushion on the armrest (K4 only; bed.js couchLie + k4Couch draw the body)   // with clipBelow at the chin on a bed plate: bed.js draws the body + arms on the blanket
  drive: (t, o) => fin(A.drive(t, o), 'drive', o, { straight: 'FB', backOK: 'B', B: 'front' }),   // W5a 12-20: BOTH hands show on the rim (the far arm is drawn in front of the torso; it was hidden behind the body in every driver shot)
  // --- hands + props ---
  holdCup: (t, o) => { const P = A.hold(t, { prop: o.prop || 'cup' }); rest(P, 'B', t, 1); limitArm(P, 'F', { hold: 1 }); if (o.seated) sitify(P, t, o); return fin(P, 'holdCup', o); },
  drink: (t, o) => { const P = A.stand(t), t0 = at0(o, 0.2), up = ss((t - t0) / 0.5) * (1 - ss((t - t0 - 0.5 - (o.sip ?? 1.3)) / 0.5)), tip = ss((t - t0 - 0.45) / 0.35) * (1 - ss((t - t0 - 0.35 - (o.sip ?? 1.3)) / 0.35)), nm = o.prop || 'cup';
    P.head -= 0.05 * tip; P.lean -= 0.03 * tip; P.ex = o.ex || (tip > 0.5 ? 'calm' : 'neutral'); P.mouth = tip > 0.5 ? 0.25 : 0;
    holdTo(P, 'F', nm, (Q) => [shoulderOf(Q).map((v, i) => v + [26, 48][i]), 0.6], 0, (Q) => { const M = realMouth(Q); return useAt(Q, 'F', nm, [M[0] + 2, M[1] + 7], (nm === 'cup' ? 0.35 : 0.5) + (o.tipA ?? (nm === 'cup' ? 1.9 : 1.6)) * tip, up > 0.98); }, up);
    rest(P, 'B', t, 1); if (o.seated) sitify(P, t, o); return fin(P, 'drink', o, { low: 'F', lowK: up }); },   // K2b: the elbow hangs low, the cup comes up from below and tilts
  phone: (t, o) => { const P = A.stand(t), k = ss((t - at0(o, 0.1)) / 0.45), tap = k > 0.9 ? max(0, sin(t * 2 * PI * 3.2)) : 0; P.head += 0.4 * k; P.lean += 0.04 * k; P.ex = o.ex || (k > 0.5 ? 'focus' : 'neutral'); P.glow = k;
    holdTo(P, 'F', 'phone', restQ('F', t), 0.2, (Q) => { const S = shoulderOf(Q); return holdAt(Q, 'F', 'phone', [S[0] + 27, S[1] + 46], 0.65); }, k); const J = joints(P);
    armTo(P, 'B', restQ('B', t, 1.7), [J.CF[0] - 4 - 1.5 * tap - shoulderOf(P)[0], J.CF[1] - 9 - shoulderOf(P)[1], PI / 2 + 0.25], k); P.hB = k > 0.5 ? 'point' : 'open'; P.phoneC = J.CF;
    if (o.seated) sitify(P, t, o); return fin(P, 'phone', o, { B: k > 0.4 ? 'front' : 'auto' }); },
  phoneCall: (t, o) => { const P = A.talk(t), k = ss((t - at0(o)) / 0.4); P.head += 0.06 * k;
    holdTo(P, 'F', 'phone', restQ('F', t), 0.3, (Q) => { const E = realEar(Q); return holdAt(Q, 'F', 'phone', [E[0] + 2, E[1] + 4], PI - 0.15); }, k); rest(P, 'B', t, 1);
    if (o.seated) sitify(P, t, o); return fin(P, 'phoneCall', o, { low: 'F', lowK: k }); },
  eat: (t, o) => { const P = A.eat(max(0, t - at0(o, 0)), { prop: o.prop || 'sandwich', bites: o.bites }), nm = o.prop || 'sandwich', tt = max(0, t - at0(o, 0)), N = o.bites ?? 2, GAP = 1.2, T1 = 0.85;
    const upk = ss(tt / 0.55), bt = Array.from({ length: N }, (_, k) => T1 + k * GAP), last = bt[N - 1], dn = ss((tt - last - 0.75) / 0.55); let near = 0; for (const b of bt) near = max(near, ss((tt - b + 0.38) / 0.38) * (1 - ss((tt - b - 0.05) / 0.33)));
    const hold0 = P.hold.F, k = upk * (1 - dn); P.head -= 0.36 * near * 0.6; P.targets = P.targets.filter((T) => T.name !== nm && T.prop !== nm);
    holdTo(P, 'F', nm, (Q) => [shoulderOf(Q).map((v, i) => v + [26, 48][i]), 0.6], -0.05, (Q) => { const M = realMouth(Q), R2 = [M[0] + 17, M[1] + 16], G = [lerp(R2[0], M[0] + 3, near), lerp(R2[1], M[1] + 6, near)]; const H = HELD[nm], use = H.useOf ? H.useOf({ bite: hold0 && hold0.o ? hold0.o.bite : 0 }) : H.use; return useAt(Q, 'F', nm, G, 1.2, false, use, 2.62); }, k);
    if (hold0) P.hold.F.o = hold0.o; rest(P, 'B', t, 1); if (o.seated) sitify(P, t, o); return fin(P, 'eat', o, { low: 'F', lowK: k }); },
  holdUp: (t, o) => { const P = A.holdShow(t, { prop: o.prop || 'phone', at: at0(o) }); if (K4S.cur) rest(P, 'B', t, 1);   /* K4b: the free arm hangs at the side (holdShow's restArm put the hand in front of the crotch) */ if (o.seated) sitify(P, t, o); return fin(P, 'holdUp', o); },
  carryBag: (t, o) => { const P = A.walk(o.walk ? t : 0.4, o.walk ? o : {}); if (!o.walk) { const Q = A.stand(t); Object.assign(P, { rx: Q.rx, ry: Q.ry, lean: Q.lean, head: Q.head, lF: Q.lF, lB: Q.lB, dx: 0 }); }
    P.lean -= 0.05; const S = shoulderOf(P); holdAt(P, 'F', 'shopBag', [S[0] + 9, S[1] + 64 + 1.2 * sin(t * 5)], 0.04 * sin(t * 2.5)); limitArm(P, 'F', { hold: 1 }); rest(P, 'B', t, 1); P.hB = 'open';
    return fin(P, 'carryBag', o, { straight: 'F' }); },
  openDoor: (t, o) => fin(A.openDoor(t, o), 'openDoor', o),
  // --- gestures ---
  point: (t, o) => { const P = A.stand(t), k = ss((t - at0(o, 0.1)) / 0.35), ov = 0.05 * sin(clamp((t - at0(o, 0.1) - 0.3) / 0.25) * PI); P.lean += 0.05 * k; P.head -= 0.05 * k; P.ex = o.ex || 'determined';
    armTo(P, 'F', restQ('F', t), [68, -6, PI / 2 + 0.06 + ov], k); P.hF = k > 0.4 ? 'point' : 'open'; rest(P, 'B', t, 1.7); if (o.seated) sitify(P, t, o); return fin(P, 'point', o, { straight: 'F' }); },
  wave: (t, o) => fin(A.wave(t, o), 'wave', o, { straight: 'F', side: 'F' }),
  shrug: (t, o) => { const P = A.talk(t), k = ss((t - at0(o)) / 0.3) * (1 - ss((t - at0(o) - (o.hold ?? 1.2)) / 0.35)); P.ry -= 2.5 * k; P.head += 0.14 * k; P.lean -= 0.04 * k;
    armTo(P, 'F', restQ('F', t), [32, 42, 1.95], k); armTo(P, 'B', restQ('B', t, 1.7), [26, 44, 1.85], k); P.hF = P.hB = k > 0.4 ? 'palm' : 'open';
    P.ex = o.ex || (k > 0.4 ? 'flat' : 'neutral'); P.mouth = 0.08; if (o.seated) sitify(P, t, o); return fin(P, 'shrug', o, { B: k > 0.3 ? 'front' : 'auto' }); },
  armsCrossed: (t, o) => { const P = A.stand(t), k = ss((t - at0(o, 0)) / 0.35); P.lean -= 0.03 * k; armTo(P, 'B', restQ('B', t, 1.7), [21, 44, 1.75], k); armTo(P, 'F', restQ('F', t), [6, 46, -1.45], k); P.hF = P.hB = k > 0.6 ? 'fist' : 'open';
    if (o.seated) sitify(P, t, o); return fin(P, 'armsCrossed', o, { B: k > 0.3 ? 'front' : 'auto' }); },
  thinking: (t, o) => { const P = A.stand(t), k = ss((t - at0(o)) / 0.4); P.head += 0.05 * k;
    armTo(P, 'F', restQ('F', t), (Q) => { const Hd = headOf(Q); return [[Hd[0] + 3, Hd[1] + 31], PI - 0.15]; }, k); P.hF = k > 0.5 ? 'fist' : 'open';
    armTo(P, 'B', restQ('B', t, 1.7), [16, 46, 1.65], k); P.hB = k > 0.5 ? 'palm' : 'open'; P.ex = o.ex || 'curious'; if (o.seated) sitify(P, t, o); return fin(P, 'thinking', o, { B: k > 0.3 ? 'front' : 'auto', low: 'F', lowK: k }); },   // K2b: fist under the chin, the elbow low by the chest
  handsOnHead: (t, o) => { const P = A.stand(t), k = ss((t - at0(o)) / 0.35); P.head -= 0.06 * k; P.ex = o.ex || 'shocked'; P.mouth = 0.6 * k;
    armTo(P, 'F', restQ('F', t), (Q) => { const Hd = headOf(Q); return [[Hd[0] + 19, Hd[1] - 7], PI + 0.5]; }, k); armTo(P, 'B', restQ('B', t, 1.7), (Q) => { const Hd = headOf(Q); return [[Hd[0] - 21, Hd[1] - 7], PI - 0.5]; }, k);
    P.hF = P.hB = 'palm'; if (o.seated) sitify(P, t, o); return fin(P, 'handsOnHead', o); },
  handsFace: (t, o) => { const P = A.stand(t), k = ss((t - at0(o)) / 0.3); P.ex = o.ex || 'shocked'; P.mouth = 0.85 * k; P.mouthO = 1;
    armTo(P, 'F', restQ('F', t), (Q) => { const Hd = headOf(Q); return [[Hd[0] + 21, Hd[1] + 27], PI - 0.2]; }, k); armTo(P, 'B', restQ('B', t, 1.7), (Q) => { const Hd = headOf(Q); return [[Hd[0] - 13, Hd[1] + 22], PI + 0.05]; }, k);
    P.hF = P.hB = 'palm'; if (o.seated) sitify(P, t, o); return fin(P, 'handsFace', o, { B: k > 0.5 ? 'front' : 'auto', low: 'FB', lowK: k }); },   // K2b: palms on the cheeks, forearms up from below (never across the eyes)
  cheer: (t, o) => { const P = A.cheer(t, o), k = ss((t - 0.05) / 0.25), pump = 4 * sin(t * 2 * PI * 1.6); armTo(P, 'F', restQ('F', t), [30, -64 + pump, PI - 0.5], k); armTo(P, 'B', restQ('B', t, 1.7), [-30, -62 - pump, PI + 0.5], k); P.hF = P.hB = k > 0.5 ? 'fist' : 'open';
    return fin(P, 'cheer', o, { straight: 'FB' }); },   // a V: both fists up and OUT (the far arm shows beside the head, never a stub on top of it)
  shocked: (t, o) => { const P = A.shocked(t, o), k = ss(t / 0.15), tr = (q) => 1.2 * sin(t * 23 + q) * ss((t - 0.4) / 0.2); armTo(P, 'F', restQ('F', t), [32 + tr(1), 18 + tr(2), PI - 0.6], k); armTo(P, 'B', restQ('B', t, 1.7), [24 + tr(3), 24 + tr(4), PI - 0.5], k); P.hF = P.hB = 'spread';
    return fin(P, 'shocked', o, { B: k > 0.4 ? 'front' : 'auto' }); },   // palms out at the chest (never over the face)
  // --- pain ---
  clutchStomach: (t, o) => { const P = o.seated ? A.seated(t, { furn: o.furn ?? false }) : A.stand(t), k = ss((t - at0(o, 0.2)) / 0.3), rk = (o.rock ?? (o.k4 ? 0 : 1)) * k * sin((t - at0(o, 0.2)) * 2 * PI * 0.9);
    P.lean += 0.2 * k + 0.04 * rk; P.head += 0.14 * k; P.ex = o.ex || (k > 0.5 ? 'pain' : 'neutral'); P.mouth = 0.25 * k; P.mouthO = 1;
    armTo(P, 'F', restQ('F', t), (Q) => [torsoPt(Q, 9, -33), 2.0], k); armTo(P, 'B', restQ('B', t, 1.7), (Q) => [torsoPt(Q, 4, -24), 1.9], k); P.hF = P.hB = 'palm';
    return fin(P, 'clutchStomach', o, { B: k > 0.3 ? 'front' : 'auto' }); },
  clutchChest: (t, o) => { const P = o.seated ? A.seated(t, { furn: o.furn ?? false }) : A.stand(t), k = ss((t - at0(o)) / 0.3), b = sin(t * 2.4) * k; P.lean += 0.16 * k + 0.02 * b; P.head += 0.12 * k; P.ex = o.ex || (k > 0.5 ? 'pain' : 'neutral'); P.mouth = 0.3 * k;
    armTo(P, 'F', restQ('F', t), [10, 34, 1.9], k); armTo(P, 'B', restQ('B', t, 1.7), [8, 42, 2.0], k); P.hF = P.hB = 'palm'; return fin(P, 'clutchChest', o, { B: k > 0.3 ? 'front' : 'auto' }); },
  winceHand: (t, o) => { const P = o.seated ? A.seated(t, { furn: o.furn ?? false }) : A.stand(t), k = ss((t - at0(o)) / 0.3), sh = k * 2.2 * sin(t * 26) * (1 - ss((t - at0(o) - 0.9) / 0.6)); P.lean += 0.06 * k; P.head += 0.1 * k; P.ex = o.ex || (k > 0.5 ? 'pain' : 'neutral'); P.mouth = 0.35 * k; P.mouthO = 1;
    armTo(P, 'F', restQ('F', t), [30, 34 + sh, 2.3], k); P.hF = k > 0.5 ? 'spread' : 'open'; const J = joints(P);
    armTo(P, 'B', restQ('B', t, 1.7), [J.WF[0] - 3 - shoulderOf(P)[0], J.WF[1] + 3 - shoulderOf(P)[1], 1.4], k); P.hB = k > 0.5 ? 'grip' : 'open'; return fin(P, 'winceHand', o, { B: k > 0.3 ? 'front' : 'auto' }); },
  fall: (t, o) => fin(A.fall(t, o), 'fall', o, { backOK: 'FB', straight: 'FB', side: 'FB' }),
  getUp: (t, o) => { const P = A.stand(0); const a = ss(t / 0.6), b = ss((t - 0.45) / 0.95), c2 = ss((t - 0.2) / 0.5);
    P.rx = lerp(-8, 0, b); P.ry = lerp(-14, -98, b); P.lean = lerp(lerp(-1.05, 0.55, a), 0.02, b); P.head = lerp(0.3, 0.08, a) - 0.08 * b;
    legTo(P, 'F', [lerp(56, 12, c2), 0]); legTo(P, 'B', [lerp(46, -6, c2), 0]); const J = joints(P);
    const push = 1 - ss((t - 0.7) / 0.35); putAt(P, 'B', [lerp(J.H[0] - 14, J.H[0] + 12, 1 - push), lerp(-3, J.H[1] + 6, 1 - push)], lerp(0.3, 0.25, 1 - push), { backOK: 1 }); P.hB = push > 0.5 ? 'palm' : 'open';
    const kn = bump(t, 0.35, 0.3, 0.45, 0.4); putAt(P, 'F', [lerp(J.H[0] + 16, J.KF[0] + 2, kn), lerp(J.H[1] + 8, J.KF[1] - 5, kn)], lerp(0.4, 1.4, kn)); P.hF = kn > 0.5 ? 'palm' : 'open';
    P.ex = o.ex || (t < 0.9 ? 'pain' : 'determined'); P.mouth = 0.2; P.floor = t < 0.5 ? 1 : 0; return fin(P, 'getUp', o, { backOK: 'B', hideOK: 'B', straight: 'B', side: 'FB' }); },
  // --- two people ---
  hug: (t, o) => { const P = A.stand(t), k = ss((t - at0(o)) / 0.45); P.lean += 0.1 * k; P.head += 0.12 * k; P.ex = o.ex || (k > 0.5 ? 'calm' : 'happy');
    armTo(P, 'F', restQ('F', t), [30, 22, 2.2], k); armTo(P, 'B', restQ('B', t, 1.7), [28, 26, 2.1], k); P.hF = 'palm'; P.hB = 'palm';
    return fin(P, 'hug', o, { B: k > 0.6 ? 'hide' : 'auto', hideOK: 'B' }); },
  // --- the doctor ---
  docExam: (t, o) => { const P = A.stand(t), k = ss((t - at0(o)) / 0.5); P.lean += 0.16 * k; P.head += 0.18 * k; P.ex = o.ex || 'focus';
    holdTo(P, 'F', 'stetho', restQ('F', t), 0, (Q) => { const S = shoulderOf(Q), tg = o.to || [S[0] + 50, S[1] + 32]; return useAt(Q, 'F', 'stetho', tg, PI / 2, true); }, k);
    armTo(P, 'B', restQ('B', t, 1.7), [12, 52, 0.5], k); P.hB = k > 0.5 ? 'palm' : 'open'; if (o.seated) sitify(P, t, o); return fin(P, 'docExam', o); },
  docTool: (t, o) => { const P = A.talk(t), k = ss((t - at0(o)) / 0.4), nm = o.prop || 'syringe'; P.head += 0.08 * k; P.ex = o.ex || 'focus';
    holdTo(P, 'F', nm, restQ('F', t), 0.2, (Q) => { const S = shoulderOf(Q); return holdAt(Q, 'F', nm, [S[0] + 30, S[1] + 22 + 1.2 * sin(t * 3)], 0); }, k); rest(P, 'B', t, 1);
    if (o.seated) sitify(P, t, o); return fin(P, 'docTool', o); },
  // --- transitions (the old rig's mocap) ---
  sitDown: (t, o) => fin(A.sitDown(t, o), 'sitDown', o, { hideOK: 'B', straight: 'B' }),
  standUp: (t, o) => fin(A.standUp(t, o), 'standUp', o, { hideOK: 'B', straight: 'B' }),
};
export const POSE_LIST = {
  stand: 'idle standing, hands relaxed at the sides', talk: 'talking with open-palm gestures (o.beats = act-local times, o.per)', walk: 'walk (o.rate)', run: 'run (o.rate)',
  sitChair: 'sit on a chair, palms on the thighs (o.talk, o.furn)', sitCouch: 'sit back on a couch, one palm on the thigh (no chair drawn)', lieBed: 'in bed (bedHead + clipBelow at the chin; bed.js draws the arms)', lieCouch: 'K4 only: lying on a couch, head on an armrest cushion (place the head at couchLie(PL, ang).head; clipBelow at the chin; o.quilt 0 = no throw)',
  drive: 'both hands on the wheel (o.gF / o.gB / o.hub from driveGrips, o.steer)', holdCup: 'holds a cup at the chest (o.prop)', drink: 'lifts the cup and sips (o.prop)',
  phone: 'looks at the phone, the other thumb taps', phoneCall: 'phone at the ear', eat: 'bites food (o.prop sandwich|apple|..., o.bites)', holdUp: 'shows a prop up at chest height (o.prop)',
  carryBag: 'a shopping bag hanging from the hand (o.walk = walking)', openDoor: 'grips the knob, pulls the door open (draws its own door)', point: 'points forward', wave: 'waves',
  shrug: 'palms up, shoulders up, head tilt', armsCrossed: 'arms crossed', thinking: 'hand at the chin, the other arm across the belly', handsOnHead: 'both hands on top of the head (oh no)',
  handsFace: 'both hands on the cheeks (shock)', cheer: 'fists up, a hop', shocked: 'a jump back, hands spread', clutchStomach: 'both hands on the belly, hunched (o.rock)',
  clutchChest: 'both palms on the chest, hunched', winceHand: 'the hurt hand held up and shaking, the other hand holds its wrist', fall: 'slips back onto the floor', getUp: 'gets up from the floor',
  hug: 'hugs a partner standing ~30 u in front (facing back)', docExam: 'the doctor leans in with the stethoscope on a point (o.to = actor-local u)', docTool: 'the doctor holds a tool up (o.prop syringe|penlight|stetho)',
  sitDown: 'sits down onto a chair (mocap)', standUp: 'stands up from a chair (mocap)',
};
export const pose = (name, o = {}) => ['pose', { ...o, pose: name }];
A.pose = (t, o = {}) => { const f = POSES[o.pose]; if (!f) throw new Error(`K2 pose kit: no pose "${o.pose}" (see POSE_LIST in kit/lib/poses.js)`); const k0 = K4S.cur; K4S.cur = o.k4 ? o : null; try { const P = f(t, o); return o.k4 ? k4life(P, t, o, o.pose, limitArm) : P; } finally { K4S.cur = k0; } };   // K4: still clips + no jiggle while a K4 pose is built
// K3 12-20: twelve more poses (bendOver stuckBent tieShoe kneelLift carryBags armSling standOnChair crutches handsThroat patBack lieBedPhone docSqueeze) + fall { stay: 1 }: kit/lib/poses3.js (additive)
import { k3 } from './poses3.js';
k3({ POSES, POSE_LIST, STANDING, restQ, rest, armTo, putAt, limitArm, torsoPt, fin, sitify, at0, ss, bump, straightLegs });
