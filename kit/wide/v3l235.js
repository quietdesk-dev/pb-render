// kit/wide/v3l235.js (W2c 12-18): s235 "What If You Slept on Your Arm Too Long". From spec-skeleton.js (U1) + the v3l206p / v3l216 patterns.
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s235-SHOTLIST.md. Real look (guyB: blonde) in a red soccer jersey, the same skin in every view.
// The dead arm is his NEAR (F) arm in every view. Library sets only: living_a / living_w (night couch), bed_teen_a, field_a, living_orb, kitchen_b, clinic_c, class_orb.
// Boards + props in kit/lib/boards235.js. Every cut hangs on a word time (cloud take, exact words). Every prop is held by a hand or rests on something.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, headOf, joints, holdAt } from './people.js';
import * as B from '../lib/boards235.js';
const ANG = ['living_a', 'bed_teen_a', 'field_a', 'living_w', 'living_orb', 'kitchen_b', 'clinic_c', 'class_orb'];
const X = await S0('s235-slept-on-arm', ANG);
const { sin, cos, max, min, PI, abs, exp } = Math;
CAST.hero = { ...REAL_CAST.guyB, kind: 'tee', top: '#E8302A', pants: '#1E2A5A' };
CAST.mate = { ...REAL_CAST.guyE, kind: 'tee', top: '#E8302A', pants: '#1E2A5A' };
CAST.doc = { ...REAL_CAST.docA };
// ---- acts (hand targets are LOCAL rig units: loc() below converts a plate point) ----
const rest = (P, side, dx = 26) => { const S = shoulderOf(P); reach(P, side, [S[0] + dx, S[1] + 62], 0.2); };
// slump235: seated, he flops sideways onto the couch arm (o.at), the near arm drapes over the arm-roll and the hand hangs + swings (o.hand = local hang point)
ACTIONS.slump235 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), at = o.at ?? -9, k = ss((t - at) / (o.dur ?? 0.45)), tt = max(0, t - at - (o.dur ?? 0.45));
  P.lean += lerp(0.05, -0.5, k) + 0.06 * sin(t * 4.2); P.head += lerp(0.05, 0.3, k) + 0.1 * sin(t * 4.2 + 0.8); P.ex = k > 0.55 ? 'asleep' : 'tired'; P.mouth = 0.12 * k;
  const S = shoulderOf(P), R = [S[0] + 26, S[1] + 62], T = o.hand || R, A = (26 * exp(-tt * 0.7) + 12) * k, sw = sin(tt * 5.2);
  reach(P, 'F', [lerp(R[0], T[0], k) + A * sw, lerp(R[1], T[1], k) - 0.25 * A * abs(sw)], lerp(0.3, 0.05, k) + 0.12 * sw * k); rest(P, 'B', 12); return P; };
// lift235: on the bed edge his good (B) hand grips the dead wrist, lifts it to chest height, lets go at o.drop -> it flops down onto his lap
ACTIONS.lift235 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), up = ss((t - (o.at ?? 0)) / 0.35), dn = ss((t - (o.drop ?? 99)) / 0.18), bo = dn > 0 ? 5 * exp(-(t - o.drop - 0.18) * 7) * sin((t - o.drop) * 26) * dn : 0;
  const S = shoulderOf(P), lap = [S[0] + 30, S[1] + 66], hi = [S[0] + 44, S[1] + 22], k = up * (1 - dn), F = [lerp(lap[0], hi[0], k) + 6 * sin(t * 14) * k, lerp(lap[1], hi[1], k) + bo + 8 * sin(t * 14) * k];
  reach(P, 'F', F, 0.15 + 0.1 * k); const J = joints(P), gr = dn < 0.4; reach(P, 'B', gr ? [J.WF[0] - 4, J.WF[1] - 6] : [S[0] + 18, S[1] + 60], gr ? 1.3 : 0.2);
  P.ex = up > 0.4 ? (dn > 0.3 ? 'shocked' : 'worried') : 'worried'; P.head += 0.12 * k; P.mouth = dn > 0.3 ? 0.4 : 0.1; return P; };
// wake235: morning on the couch: the good hand holds the dead forearm up, the dead hand hangs at the wrist and wobbles; he stares at it
ACTIONS.wake235 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), up = ss((t - (o.at ?? 0.2)) / 0.4), S = shoulderOf(P), wb = sin(t * 7) * up;
  const F = [lerp(S[0] + 30, S[0] + 46, up) + 6 * wb, lerp(S[1] + 66, S[1] + 30, up) + 10 * wb]; P.lean += 0.05 * sin(t * 3.1); reach(P, 'F', F, lerp(0.2, 0.05, up) + 0.15 * wb);
  const J = joints(P); reach(P, 'B', up > 0.15 ? [lerp(J.EF[0], J.WF[0], 0.55), lerp(J.EF[1], J.WF[1], 0.55) + 4] : [S[0] + 18, S[1] + 60], 1.4);
  P.head += 0.16 * up; P.ex = up > 0.5 ? 'shocked' : 'tired'; P.mouth = 0.35 * up; return P; };
// spoon235: at the table the dead hand lies on the spoon handle (o.hand local), he strains: the shoulder heaves, the fingers stay down
ACTIONS.spoon235 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), k = ss((t - (o.at ?? 0.3)) / 0.3), pu = k * (0.5 + 0.5 * sin((t - (o.at ?? 0.3)) * 9));
  P.lean -= 0.16 * pu + 0.05 * sin(t * 5); P.head += 0.1 * k + 0.14 * sin(t * 11) * k; P.ry -= 6 * pu; const S = shoulderOf(P), T = o.hand || [S[0] + 40, S[1] + 60]; reach(P, 'F', [T[0], T[1] - 2 * pu], 1.45);
  rest(P, 'B', 14); P.ex = k > 0.3 ? 'pain' : 'focus'; P.mouth = 0.25 * pu; return P; };
// held235: on the exam table the dead forearm held out (limp hand), looking at it
ACTIONS.held235 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1, swing: 0.04 }), S = shoulderOf(P), wb = 0.08 * sin(t * 3); reach(P, 'F', [S[0] + 50, S[1] + 34], 0.05 + wb);
  const J = joints(P); reach(P, 'B', [lerp(J.EF[0], J.WF[0], 0.4), lerp(J.EF[1], J.WF[1], 0.4) + 4], 1.4); P.ex = 'worried'; P.head += 0.1 + 0.12 * sin(t * 5); P.lean += 0.05 * sin(t * 3.3); return P; };
// tap235: the doctor taps the dead forearm (o.tgt(t) = local point), talking
ACTIONS.tap235 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), k = ss((t - (o.at ?? 0.15)) / 0.3), tp = k * max(0, sin(t * 11)) * 14, T = o.tgt ? o.tgt(t) : [S[0] + 50, S[1] + 40];
  reach(P, 'F', [lerp(S[0] + 26, T[0], k), lerp(S[1] + 62, T[1], k) - tp], 1.5); rest(P, 'B', 10); P.ex = 'focus'; P.mouth = 0.3 * max(0, sin(t * 10)); return P; };
// lunch235: at his desk, the dead forearm rests on the desk in a splint (o.hand local), the good hand brings the sandwich to his mouth
ACTIONS.lunch235 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), T = o.hand || [S[0] + 46, S[1] + 64]; reach(P, 'B', T, 1.2);
  const H = headOf(P), c = ((t + 0.4) * 0.75) % 1, b = c < 0.35 ? ss(c / 0.35) : c < 0.6 ? 1 : 1 - ss((c - 0.6) / 0.4), C = [lerp(S[0] + 34, H[0] + 42, b), lerp(S[1] + 40, H[1] + 28, b)];
  holdAt(P, 'F', 'sandwich', C, -0.4); P.grips.push({ side: 'F', name: 'sandwich' }); P.mouth = 0.3 * max(0, sin(t * 12)) * (c > 0.4 && c < 0.7 ? 1 : 0.3); P.ex = 'tired'; P.head += 0.04 + 0.08 * sin(t * 2.7); P.lean += 0.05 * sin(t * 3.3); return P; };
// hi5235: the teammate grins, hand up for a high five
ACTIONS.hi5235 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}); P.ry -= 9 * abs(sin(t * 6)); P.lean += 0.06 * sin(t * 6); const S = shoulderOf(P), up = ss((t - (o.at ?? 0.1)) / 0.3); reach(P, 'F', [lerp(S[0] + 26, S[0] + 30 + 10 * sin(t * 9) * up, up), lerp(S[1] + 62, S[1] - 56, up) + 6 * sin(t * 6) * up], lerp(0.2, PI * 0.9, up));
  rest(P, 'B', 8); P.ex = 'grin'; P.mouth = 0.5; P.head -= 0.05; return P; };
// lifted235 (hero): the dead hand rides on the teammate's grip: o.path(t) = local hand point; o.slap = when it is slapped (a jolt)
ACTIONS.lifted235 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), T = o.path ? o.path(t) : [S[0] + 18, S[1] + 64], sl = o.slap != null && t > o.slap ? exp(-(t - o.slap) * 9) : 0;
  reach(P, 'F', [T[0], T[1] + 6 * sl], 0.3 + 0.4 * sl); rest(P, 'B', 10); P.ex = t > (o.grin ?? 99) ? 'grin' : 'worried'; P.mouth = t > (o.grin ?? 99) ? 0.5 : 0.1; return P; };
// slap235 (teammate): the back hand grips the hero's wrist (o.grip(t) local), the front hand comes down onto his palm at o.slap
ACTIONS.slap235 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), G = o.grip ? o.grip(t) : [S[0] + 40, S[1] + 40], H = o.palm ? o.palm(t) : [S[0] + 40, S[1] + 20];
  reach(P, 'B', G, 1.5); const s0 = (o.slap ?? 9) - 0.35, k = ss((t - s0) / 0.3), back = ss((t - (o.slap ?? 9) - 0.15) / 0.3), up = [S[0] + 50, S[1] - 6];
  reach(P, 'F', [lerp(up[0], H[0], k * (1 - back * 0.6)), lerp(up[1], H[1] - 10, k * (1 - back * 0.6))], 1.8); P.ex = 'grin'; P.mouth = 0.5; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const loc = (p, q) => [(q[0] - p.x) / (p.sc * p.f), (q[1] - p.y) / p.sc];
  const wld = (p, l) => [p.x + l[0] * p.sc * p.f, p.y + l[1] * p.sc];
  // ---- word times (exact cloud words) ----
  const t2 = w(1, 'stopped') - 0.05, tHere = w(1, "Here's") - 0.05, tHe2 = w(2, 'he') - 0.05, tArm2 = w(2, 'arm') - 0.05, tPress = w(3, 'presses') - 0.05, tL4 = w(4, 'In') - 0.05;
  const tL5 = w(5, 'His') - 0.05, tLift5 = w(5, 'lift'), tL6 = w(6, 'The') - 0.05, tNerve6 = w(6, 'nerve') - 0.05, tL7 = w(7, 'For') - 0.05, tSplint = w(7, 'splint'), tL8 = w(8, 'His') - 0.05;
  const tSo = w(8, 'so') - 0.05, tLift8 = w(8, 'lift'), tSlap = w(8, 'slap') + 0.05;
  // ---------- V1 FRAME 0: the couch (living_a, lamps lit): he flops onto the couch arm asleep, the near arm over the arm-roll, the hand swinging ----------
  const LA = 'living_a', ROLL_A = [235, 1598];
  const q1 = seated(LA, [560, pt(LA, 'couchHip')[1], ppm(LA, 'couchHip')], 'hero', 'slump235', { at: -0.3, dur: 0.55 }, 1), p1 = q1.p; q1.o.hand = loc(p1, [ROLL_A[0] - 0.5 * p1.r, ROLL_A[1] + 0.6 * p1.r]);
  const z1 = X.headZ(p1, 360), cx1 = (p1.hx + ROLL_A[0]) / 2 - 0.1 * p1.r;
  X.shot(LA, 0, t2, { label: '1 he flops asleep, his arm over the couch arm', cam: X.KC(0, [[0, cx1, p1.hy + 1.1 * p1.r, z1 * 0.94], [t2, cx1 - 0.15 * p1.r, p1.hy + 1.0 * p1.r, z1 * 1.04]]),
    people: [X.who('me', p1, [[0, 'slump235', q1.o]])], fore: [layer(LA, 'table'), (g, tl, v, t) => B.zzz(g, p1.hx + 0.2 * p1.r, p1.hy - 1.1 * p1.r, p1.r / 90, t)] });
  X.key(0, t2, 'arm', (t) => { const c = X.jointAt(p1, 'slump235', t, q1.o, 'CF'), e = X.jointAt(p1, 'slump235', t, q1.o, 'EF'); return [min(c[0], e[0]) - 30, min(c[1], e[1]) - 30, max(c[0], e[0]) + 30, max(c[1], e[1]) + 30]; });
  // ---------- V2 "it stopped working" (flash-forward, morning): on the bed edge his good hand lifts the dead hand and lets go: it flops ----------
  const BT = 'bed_teen_a', seatB = X.proj(BT, [-0.3, 0.54, -1.08]), LO2 = { at: 0.1, drop: w(1, 'working') + 0.1 - t2 }, q2 = seated(BT, seatB, 'hero', 'lift235', LO2, 1), p2 = q2.p, z2 = X.headZ(p2, 400);
  X.whip(t2, { dx: 150 });
  X.shot(BT, t2, tHere, { label: '2 the dead hand flops (flash-forward)', cam: X.KC(t2, [[t2, p2.hx + 0.5 * p2.r, p2.hy + 1.3 * p2.r, z2 * 0.97], [tHere, p2.hx + 0.5 * p2.r, p2.hy + 1.25 * p2.r, z2 * 1.04]]),
    people: [X.who('me', p2, [[t2, 'lift235', q2.o]])], fore: [layer(BT, 'mid')] });
  // ---------- V3 "Here's why. After a soccer tournament": the field at dusk, he cheers after a goal (no SFX on Here's) ----------
  const FD = 'field_a', pF = standOn(X, FD, 'field', 'hero', 'cheer', {}, 1), zF = X.headZ(pF, 330), ballP = pt(FD, 'ball');
  X.whip(tHere, { dx: -150 });
  X.shot(FD, tHere, tHe2, { label: '3 the soccer tournament (he cheers)', cam: X.KC(tHere, [[tHere, pF.hx + 0.4 * pF.r, pF.hy + 2.0 * pF.r, zF * 0.96], [tHe2, pF.hx + 0.3 * pF.r, pF.hy + 1.9 * pF.r, zF * 1.04]]),
    people: [X.who('me', pF, [[tHere - 0.25, 'cheer', {}]])], fore: [(g) => B.ball(g, ballP[0] - 120, ballP[1], pF.r * 0.55)] });
  // ---------- V4 "he falls asleep" (living_w wide, <= 1.5 s): he sinks onto the couch arm, the arm slides over it ----------
  const LW = 'living_w', ROLL_W = [478, 1404], q4 = seated(LW, 'couchHip', 'hero', 'slump235', { at: 0.15, dur: 0.8 }, 1), p4 = q4.p; q4.o.hand = loc(p4, [ROLL_W[0] - 0.5 * p4.r, ROLL_W[1] + 0.6 * p4.r]);
  const z4 = X.headZ(p4, 230);
  X.whip(tHe2, { dx: 150 });
  X.shot(LW, tHe2, tArm2, { label: '4 he falls asleep on the couch (wide)', cam: X.KC(tHe2, [[tHe2, p4.hx + 0.8 * p4.r, p4.hy + 1.4 * p4.r, z4 * 0.98], [tArm2, p4.hx + 0.7 * p4.r, p4.hy + 1.4 * p4.r, z4 * 1.03]]),
    people: [X.who('me', p4, [[tHe2, 'slump235', q4.o]])], fore: [layer(LW, 'table'), (g, tl, v, t) => B.zzz(g, p4.hx + 0.2 * p4.r, p4.hy - 1.1 * p4.r, p4.r / 90, t)] });
  // ---------- V5 "his arm over the couch edge. The edge": INSERT on the arm-roll (no head in frame): the forearm over it, the hand hanging ----------
  const o5 = { ...q1.o, at: -9 };
  X.whip(tArm2, { zoom: 0.14 });
  X.shot(LA, tArm2, tPress, { label: '5 insert: his arm over the couch edge (no rig, drawn arm)', cam: X.KC(tArm2, [[tArm2, 230, 1690, 2.15], [tPress, 225, 1700, 2.3]]),
    fore: [layer(LA, 'table'), (g, tl, v, t) => B.armInsert(g, ROLL_A[0], ROLL_A[1], p1.r, t, CAST.hero.skin || '#F2C6A0', CAST.hero.top)] });
  X.key(tArm2, tPress, 'arm', () => [ROLL_A[0] - 0.75 * p1.r, ROLL_A[1] - 0.3 * p1.r, ROLL_A[0] + 0.6 * p1.r, ROLL_A[1] + 1.95 * p1.r]);
  // ---------- V6 [board] the edge presses on a nerve all night ----------
  X.whip(tPress, { zoom: 0.16 });
  X.board(B.nerveBoard, tPress, tL4, { label: '6 board: the couch edge squeezes the nerve all night', bg: '#3A2280', cam: X.KC(tPress, [[tPress, 540, 960, 1.0], [tL4, 540, 990, 1.08]], false) });
  // ---------- V7 ORBIT "In the morning, his hand just hangs there like a wet sock": the camera travels 56 deg around him (living_orb, seat 2) ----------
  const LO = 'living_orb', OR = X.orbit(LO, tL4, tL5, { yaw0: 0.15 }), q7 = seated(LO, 'couchHip2', 'hero', 'wake235', { at: 0.05 }), p7 = q7.p, z7 = X.headZ(p7, 400);
  X.whip(tL4, { dx: -150 });
  X.shot(LO, tL4, tL5, { label: '7 orbit: morning, his hand hangs like a wet sock', so: OR.so, cam: X.KC(tL4, [[tL4, p7.hx + 0.3 * p7.r, p7.hy + 1.6 * p7.r, z7 * 0.96], [tL5, p7.hx + 0.4 * p7.r, p7.hy + 1.7 * p7.r, z7 * 1.02]]),
    people: [{ ...X.who('me', p7, [[tL4, 'wake235', q7.o]], { clipBelow: p7.hy + 3.2 * p7.r }), yawAt: OR.yawAt }] });
  // ---------- V8 "His fingers won't even lift his spoon": the kitchen table, the dead hand on the spoon handle, the spoon stays in the bowl ----------
  const KB = 'kitchen_b', q8 = seated(KB, 'seatHip', 'hero', 'spoon235', { at: tLift5 - 0.25 - tL5 }), p8 = q8.p, sB = p8.r / 105, bowl = [p8.hx + 1.45 * p8.r, pt(KB, 'plate')[1] + 8];
  q8.o.hand = loc(p8, [bowl[0] + 128 * sB, bowl[1] - 86 * sB]); const z8 = X.headZ(p8, 400);
  X.whip(tL5, { dx: 150 });
  X.shot(KB, tL5, tL6, { label: "8 his fingers won't lift the spoon", cam: X.KC(tL5, [[tL5, (p8.hx + bowl[0]) / 2, p8.hy + 1.5 * p8.r, z8 * 0.97], [tL6, (p8.hx + bowl[0]) / 2 + 0.1 * p8.r, p8.hy + 1.45 * p8.r, z8 * 1.04]]),
    people: [X.who('me', p8, [[tL5, 'spoon235', q8.o]])], fore: [layer(KB, 'mid'), (g) => B.bowlSpoon(g, bowl[0], bowl[1], sB, 0)] });
  X.key(tL5, tL6, 'spoon', () => [bowl[0] - 100 * sB, bowl[1] - 110 * sB, bowl[0] + 140 * sB, bowl[1] + 10 * sB]);
  // ---------- V9 "The doctor says the squeezed": clinic two-shot, the doctor taps his limp forearm ----------
  const KC = 'clinic_c', q9p = seated(KC, 'patHip', 'hero', 'held235', { dangle: 1, swing: 0.04 }, 1), pP = q9p.p;
  const armMid = (t) => { const e = X.jointAt(pP, 'held235', t, q9p.o, 'EF'), c = X.jointAt(pP, 'held235', t, q9p.o, 'WF'); return [lerp(e[0], c[0], 0.6), lerp(e[1], c[1], 0.6) - 0.1 * pP.r]; };
  const q9d = seated(KC, 'docHip', 'doc', 'tap235', {}, -1), pD = q9d.p; q9d.o.tgt = (t) => loc(pD, armMid(t + tL6 - tL6));
  const z9 = X.headZ(pP, 290), cx9 = (pP.hx - pP.r + pD.hx + pD.r) / 2, cy9 = (pP.hy + pD.hy) / 2 + 1.0 * pP.r;
  X.whip(tL6, { dx: -150 });
  X.shot(KC, tL6, tNerve6, { label: '9 the doctor checks the arm', cam: X.KC(tL6, [[tL6, cx9, cy9, z9 * 0.97], [tNerve6, cx9, cy9, z9 * 1.03]]),
    people: [X.who('me', pP, [[tL6, 'held235', q9p.o]]), X.who('doc', pD, [[tL6, 'tap235', q9d.o]])] });
  // ---------- V10 [board] "nerve needs weeks to wake up": the calendar flips WEEK 1..6, the nerve lights back up ----------
  X.whip(tNerve6, { zoom: 0.16 });
  X.board(B.weeksBoard, tNerve6, tL7, { label: '10 board: weeks for the nerve to wake up', bg: '#1A6AB8', cam: X.KC(tNerve6, [[tNerve6, 540, 960, 1.0], [tL7, 540, 940, 1.07]], false) });
  // ---------- V11 ORBIT "For six weeks, he wears a splint and eats with his other hand" (class_orb, 54 deg) ----------
  const CO = 'class_orb', DESK_EDGE = 2012, desk = [pt(CO, 'head')[0], pt(CO, 'deskTop')[1] - 0.4 * ppm(CO, 'head'), ppm(CO, 'head')];
  const o11 = { seated: 1 }, p11 = X.place(CO, desk, 'hero', 'lunch235', o11, 0.25, 1); o11.hand = loc(p11, [p11.hx + 1.6 * p11.r, DESK_EDGE - 0.12 * p11.r]); (SE[CO] = SE[CO] || []).push(carSeat(X, { p: p11, act: 'lunch235', o: o11 }));
  const OR2 = X.orbit(CO, tL7, tL8, { yaw0: 0, u: (x) => 1 - ss(x) }), z11 = X.headZ(p11, 400);
  const spl = (p, act, o, t0, sd = 'F') => (g, tl, v, t) => B.splint(g, X.jointAt(p, act, t - t0, o, 'E' + sd), X.jointAt(p, act, t - t0, o, 'W' + sd), X.jointAt(p, act, t - t0, o, 'C' + sd), p.r);
  X.whip(tL7, { dx: 150 });
  X.shot(CO, tL7, tL8, { label: '11 orbit: six weeks in a splint, eating with the other hand', so: OR2.so, cam: X.KC(tL7, [[tL7, p11.hx + 0.3 * p11.r, p11.hy + 1.5 * p11.r, z11 * 0.97], [tL8, p11.hx + 0.3 * p11.r, p11.hy + 1.6 * p11.r, z11 * 1.02]]),
    people: [{ ...X.who('me', p11, [[tL7, 'lunch235', o11]], { clipBelow: DESK_EDGE }), yawAt: OR2.yawAt }], fore: [spl(p11, 'lunch235', o11, tL7, 'B')] });
  // ---------- V12 "His team still wants high fives": the teammate (main subject), grinning, hand up ----------
  const pM = standOn(X, FD, 'field', 'mate', 'hi5235', {}, -1), zM = X.headZ(pM, 360);
  X.whip(tL8, { dx: -150 });
  X.shot(FD, tL8, tSo, { label: '12 his teammate wants a high five', cam: X.KC(tL8, [[tL8, pM.hx - 0.4 * pM.r, pM.hy + 1.5 * pM.r, zM * 0.97], [tSo, pM.hx - 0.4 * pM.r, pM.hy + 1.45 * pM.r, zM * 1.04]]),
    people: [X.who('mate', pM, [[tL8, 'hi5235', {}]])] });
  // ---------- V13 THE PUNCH (hard cut, music stops): the teammate lifts his dead hand by the wrist and slaps it himself; he grins ----------
  const fH = pt(FD, 'fieldHead'), mP = ppm(FD, 'fieldHead'), oH = { grin: tSlap - tSo + 0.1, slap: tSlap - tSo };
  const pH = X.place(FD, [fH[0] - 0.95 * 0.25 * mP, fH[1], mP], 'hero', 'lifted235', oH, 0.25, 1), pT = X.place(FD, [fH[0] + 0.95 * 0.25 * mP, fH[1], mP], 'mate', 'slap235', {}, 0.25, -1);
  const lowW = wld(pH, [shoulderOf(ACTIONS.calmWatch(0, {}))[0] + 18, shoulderOf(ACTIONS.calmWatch(0, {}))[1] + 64]), midX = (pH.hx + pT.hx) / 2, hiW = [midX - 0.1 * pH.r, pH.hy + 0.9 * pH.r];
  const pathW = (t) => { const k = ss((t - (tLift8 - 0.2 - tSo)) / 0.45); return [lerp(lowW[0], hiW[0], k), lerp(lowW[1], hiW[1], k)]; };
  oH.path = (t) => loc(pH, pathW(t));
  const oT = { slap: tSlap - tSo, grip: (t) => { const W = X.jointAt(pH, 'lifted235', t, oH, 'WF'); return loc(pT, [W[0], W[1] + 0.05 * pT.r]); }, palm: (t) => { const C = X.jointAt(pH, 'lifted235', t, oH, 'CF'); return loc(pT, C); } };
  const z13 = min(X.headZ(pH, 330), 1080 / (abs(pT.hx - pH.hx) + 3.2 * pH.r)), cx13 = midX, cy13 = pH.hy + 1.4 * pH.r;
  const tHand8 = w(8, 'hand') - 0.05;
  X.shot(FD, tSo, tHand8, { label: '13 punch: they lift his hand', cam: X.KC(tSo, [[tSo, cx13, cy13, z13 * 0.96], [tHand8, cx13, cy13 - 0.2 * pH.r, z13 * 1.16]]),
    people: [X.who('me', pH, [[tSo, 'lifted235', oH]]), X.who('mate', pT, [[tSo, 'slap235', oT]])], fore: [spl(pH, 'lifted235', oH, tSo)] });
  X.board(B.slapBoard, tHand8, END, { label: '14 punch close-up: the teammate slaps his floppy hand', diagram: false, o: { lift: -0.2, slap: tSlap - tHand8, skin: CAST.hero.skin, skin2: CAST.mate.skin, top: CAST.hero.top }, cam: X.KC(tHand8, [[tHand8, 540, 960, 1.0], [END, 540, 940, 1.08]], false) });
  // ---------- plates: seats ----------
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed is automatic) ----------
  X.caps({ em: ['arm', 'stopped', 'working', "here's", 'soccer', 'asleep', 'edge', 'nerve', 'night', 'morning', 'hangs', 'sock', 'spoon', 'doctor', 'weeks', 'splint', 'other', 'team', 'high', 'slap'], yAt: () => 1400 });
  X.sf(0.3, 'thump', -14); X.sf(t2 - 0.1, 'whoosh', -12); X.sf(w(1, 'working') + 0.12, 'thump', -14);
  X.sf(tHe2 - 0.1, 'whoosh', -12); X.sf(tArm2 - 0.1, 'whoosh', -13); X.sf(tPress - 0.1, 'whoosh', -10); X.sf(tPress + 0.4, 'crush', -12); for (let i = 0; i < 5; i++) X.sf(tPress + 1.1 + i * 0.22, 'tick', -18);
  X.sf(tL4 - 0.1, 'whoosh', -12); X.sf(tL5 - 0.1, 'whoosh', -12); X.sf(tLift5 + 0.1, 'strain', -16); X.sf(tL6 - 0.1, 'whoosh', -12); X.sf(tNerve6 - 0.1, 'whoosh', -10); X.sf(tNerve6 + 0.4, 'ding', -16);
  X.sf(tL7 - 0.1, 'whoosh', -12); X.sf(tL7 + 1.6, 'chew', -18); X.sf(tL8 - 0.1, 'whoosh', -12); X.sf(tL8 + 0.2, 'cheer', -18); X.sf(tSo, 'lowhit', -10); X.sf(tSlap, 'pop', -6); X.sf(tSlap + 0.35, 'laugh', -16);
  return X.done({ music: { t0: 0, t1: tSo }, beds: [[0, t2, 'room']] });
}
