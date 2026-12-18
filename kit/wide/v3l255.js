// kit/wide/v3l255.js (W3c 12-18): s255 "What If You Rolled Over and the Room Started Spinning". From kit/lib/spec-skeleton.js (U1) + the v3l248 (bed), v3l250 (bath / bed edge),
// v3l235 (kitchen_b seat), v3l251 (clinic two-shot) patterns. Shot list: Videos\Powerbound\shorts-v3\READY-1218\s255-SHOTLIST.md.
// Real look: hero guyA (s6, curly black hair) in a blue tee; doctor docA; grandpa = oldA in the hero's s6 skin (family rule), white hair + tash.
// In bed: bed.js draws the body (shoulders, arms on the blanket). Dizzy = a small camera sway (X.roll, the film scales over the corners) + swirl arcs ABOVE the head.
// Place budget: bedroom ~24%, kitchen ~26%, clinic ~23%, bath ~8%, boards ~19%. No board in 0-3 s, never 2 boards in a row. No orbit (none fits these rooms).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carSeat, standOn, fitText, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST, SKIN, HAIRC } from '../lib/real.js';
import { reach, shoulderOf, headOf } from './people.js';
import * as B from '../lib/boards255.js';
const ANG = ['bed_teen_b', 'kitchen_w', 'bed_teen_s', 'bath_w', 'bath_m', 'kitchen_b', 'clinic_a', 'clinic_w', 'clinic_c', 'bed_teen_a'];
const X = await S0('s255-rolled-over-room-spinning', ANG);
const { sin, cos, max, min, PI, abs, hypot } = Math;
CAST.hero = { ...REAL_CAST.guyA, kind: 'tee', top: '#3A7BD5', pants: '#2A2E3A' };   // never change skin for a gag
CAST.doc = { ...REAL_CAST.docA };
CAST.gramps = { ...REAL_CAST.oldA, skin: SKIN.s6, hairCol: HAIRC.white, beardCol: HAIRC.white, brow: HAIRC.white, kind: 'sweater', top: '#C8503A', pants: '#4A4A52' };
// ---- acts ----
// lie255 {rollAt}: in bed (bed.js body); the head rolls over toward the nightstand at rollAt, then wobbles, eyes wide
ACTIONS.lie255 = (t, o = {}) => { const P = ACTIONS.bedHead(t, { ex: 'calm', lookAt: [[0, 0]] }), k = ss((t - (o.rollAt ?? 0.2)) / 0.4);
  P.head = lerp(-0.3, 0.32, k) + 0.07 * k * sin(t * 7.5) + 0.03 * sin(t * 3); P.ex = k > 0.4 ? 'shocked' : 'calm'; P.mouth = 0.05 + 0.4 * k; return P; };
// sit255 {slow}: on a bed edge, both hands GRIP the mattress beside the hips, swaying; slow = inching forward very carefully
ACTIONS.sit255 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: o.dangle, swing: 0.03 }), S = shoulderOf(P);
  reach(P, 'F', [S[0] + 16, S[1] + 70], 0.3); reach(P, 'B', [S[0] + 6, S[1] + 72], 0.3); P.hF = P.hB = 'grip';
  if (o.slow) { P.lean += 0.12 * ss(t / 1.9) + 0.015 * sin(t * 2); P.head = 0.08 * sin(t * 1.3) - 0.05; P.ex = 'worried'; P.mouth = 0.12; return P; }
  P.lean += 0.08 * sin(t * 4.2); P.head = 0.13 * sin(t * 5.1); P.ex = 'scared'; P.mouth = 0.35 + 0.1 * sin(t * 6); return P; };
// stag255: stumbling in, one arm out for the wall (the v3l234 stagger)
ACTIONS.stag255 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), sw = sin(t * 5); P.lean += 0.12 + 0.07 * sw; P.head += 0.12 + 0.06 * sin(t * 6.3);
  reach(P, 'F', [S[0] + 46, S[1] + 26], 0.6); P.hF = 'open'; reach(P, 'B', [S[0] + 14, S[1] + 52], 0.2); P.ex = 'scared'; P.mouth = 0.4; return P; };
// grip255 {tgtF, tgtB}: both hands on a surface (local rig coords), swaying, scared (sink / table)
ACTIONS.grip255 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: o.seated ?? 0 }), sw = sin(t * 4.4), S0_ = shoulderOf(P); P.lean += 0.06 + 0.07 * sw; P.head = 0.12 * sin(t * 5.3);
  reach(P, 'F', o.tgtF || [S0_[0] + 40, S0_[1] + 50], 0.5); reach(P, 'B', o.tgtB || [S0_[0] + 30, S0_[1] + 54], 0.5); P.hF = P.hB = 'grip'; P.ex = 'scared'; P.mouth = 0.38 + 0.1 * sin(t * 6); return P; };
// look255 {hand, downAt}: at the table, spoon hand at the bowl; on 'down' the head drops to look into the bowl
ACTIONS.look255 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), k = ss((t - (o.downAt ?? 1)) / 0.3), S = shoulderOf(P);
  reach(P, 'F', o.hand || [S[0] + 40, S[1] + 60], 1.4); reach(P, 'B', [S[0] + 18, S[1] + 64], 0.3); P.head = -0.05 + 0.4 * k + 0.05 * sin(t * 2.5); P.lean += 0.08 * k; P.ex = k > 0.6 ? 'shocked' : 'happy'; P.mouth = k > 0.6 ? 0.4 : 0.1 + 0.15 * max(0, sin(t * 6)); return P; };
// ear255: on the exam table, a palm cupped over his ear (the v3l250 ear act), dizzy sway
ACTIONS.ear255 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1, swing: 0.04 }), S = shoulderOf(P), Hd = headOf(P);
  reach(P, 'B', [Hd[0] - 13, Hd[1] + 14], 1.4); P.hB = 'palm'; reach(P, 'F', [S[0] + 24, S[1] + 58], 0.4); P.hF = 'open';
  P.head += 0.08 + 0.06 * sin(t * 4); P.lean += 0.05 * sin(t * 2.6); P.ex = 'worried'; P.mouth = 0.3 + 0.1 * sin(t * 5); return P; };
// pat255 {backAt, back, turnAt}: on the exam table; tips back at backAt (to 'back'); after turnAt the head turns side to side
ACTIONS.pat255 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1, swing: 0.03 }), S = shoulderOf(P), k = ss((t - (o.backAt ?? -9)) / 0.5);
  P.lean -= (o.back ?? 0.3) * k; reach(P, 'F', [S[0] + 26, S[1] + 60], 0.3); reach(P, 'B', [S[0] + 14, S[1] + 64], 0.3);
  const tk = ss((t - (o.turnAt ?? 99)) / 0.2); P.head = 0.16 * tk * sin((t - (o.turnAt ?? 0)) * 3.4); P.ex = o.ex || 'worried'; P.mouth = o.ex === 'happy' ? 0.25 : 0.2; return P; };
// doc255 {tgt(t)}: the doctor on the stool, one hand on the patient (tgt = local rig coords at act time t), calm
ACTIONS.doc255 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1 }), S = shoulderOf(P);
  if (o.tgt) { reach(P, 'F', o.tgt(t), 0.9); P.hF = 'open'; } else if (o.gest) { reach(P, 'F', [S[0] + 44, S[1] + 24 + 8 * ss((t - 0.3) / 0.6)], 0.6); P.hF = 'open'; P.lean += 0.08; } else reach(P, 'F', [S[0] + 28, S[1] + 60], 0.3); reach(P, 'B', [S[0] + 16, S[1] + 64], 0.3);
  P.ex = o.ex || 'focus'; P.head = 0.05 * sin(t * 2); P.mouth = 0.12; return P; };
// happy255: sitting up, the spin gone: a relieved grin, small nods
ACTIONS.happy255 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1, swing: 0.05 }), S = shoulderOf(P); reach(P, 'F', [S[0] + 28, S[1] + 60], 0.3); reach(P, 'B', [S[0] + 16, S[1] + 64], 0.3);
  P.head = 0.08 * sin(t * 4.5); P.ex = t > 0.35 ? 'happy' : 'curious'; P.mouth = 0.3; return P; };
// gramps255: grandpa at the table, spoon up at shoulder height, beaming, chewing
ACTIONS.gramps255 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P); reach(P, 'F', [S[0] + 38, S[1] + 18 + 5 * sin(t * 5)], 1.2); reach(P, 'B', [S[0] + 20, S[1] + 62], 0.3);
  P.head = 0.06 * sin(t * 3); P.ex = 'happy'; P.mouth = 0.15 + 0.2 * max(0, sin(t * 7)); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const loc = (p, q) => [(q[0] - p.x) / (p.sc * p.f), (q[1] - p.y) / p.sc];
  const HD = (p, act, o, t0) => (t) => X.jointAt(p, act, t - t0, o, 'Hd');
  const dizzy = (p, act, o, t0, a = () => 1) => (g, tl, v, t) => { const h = HD(p, act, o, t0)(t); B.swirl(g, h[0], h[1], p.r, t, a(t)); };
  // the room sways: alternating roll ramps that all end at the cut (tB), so it snaps back only on the cut
  const sway = (tA, tB, amp = 0.05, per = 0.42) => { let prev = 0, i = 0; for (let t = tA; t < tB - 0.08; t += per, i++) { const tg = (i % 2 ? -1 : 1) * amp, t1 = min(t + per, tB); X.roll(t, t1, tg - prev, max(0, tB - t1)); prev = tg; } };
  // ---- word times (exact cloud words) ----
  const c1 = w(1, 'and') - 0.05, c2 = L0(2), tRolls = w(2, 'rolls'), c3 = w(2, 'to') - 0.05, tGrab = w(2, 'grab'), c4 = w(3, 'The') - 0.05, c5 = w(3, 'he') - 0.05, c6 = w(4, 'He') - 0.05;
  const c7 = w(4, 'grabbing') - 0.05, c8 = w(5, 'At') - 0.05, tDown = w(5, 'down'), c9 = w(5, 'the') - 0.05, c10 = w(6, 'Inside') - 0.05, c11 = w(6, 'broke') - 0.05, c12 = L0(7);
  const tLays = w(7, 'lays'), c13 = w(7, 'and') - 0.05, tTurns = w(7, 'turns'), c14 = w(8, 'The') - 0.05, c15 = w(8, 'and') - 0.05, tStops = w(8, 'stops'), c16 = w(9, 'Now') - 0.05, tGag = w(9, 'his') - 0.05;
  // ---------- V1 FRAME 0 (bed_teen_b, morning light): lying in bed, he rolls his head over and the room starts to sway ----------
  const BB = 'bed_teen_b', L1 = { rollAt: 0.15 }, p1 = X.place(BB, 'lieHead', 'hero', 'lie255', L1, 0.25, 1), z1 = X.headZ(p1, 420);
  const lieMe = (p, t0, o) => ({ ...X.who('me', p, [[t0, 'lie255', o]], { clipBelow: p.hy + 0.95 * p.r }), front: true, yawAt: (tl) => lerp(-0.5, 0.7, ss((tl - o.rollAt) / 0.4)) });
  X.shot(BB, 0, c1, { label: '1 he rolls over in bed (frame 0)', cam: X.KC(0, [[0, p1.hx + 0.5 * p1.r, p1.hy + 1.15 * p1.r, z1 * 0.95], [c1, p1.hx + 0.45 * p1.r, p1.hy + 1.1 * p1.r, z1 * 1.05]]),
    people: [lieMe(p1, -0.1, L1)], fore: [layer(BB, 'blanket'), dizzy(p1, 'lie255', L1, -0.1, (t) => ss((t - 0.35) / 0.4))] });
  sway(0.3, c1, 0.035, 0.45);
  // ---------- V2 "and the room started spinning. Here's why." (kitchen_w, flash-forward): at the breakfast table, both hands clamp the table, the room sways ----------
  const KW = 'kitchen_w', tbW = pt(KW, 'table')[1], o2a = {}, q2 = seated(KW, 'seatHip', 'hero', 'grip255', o2a, -1), p2 = q2.p, z2 = X.headZ(p2, 330);
  Object.assign(q2.o, { tgtF: loc(p2, [p2.hx - 1.25 * p2.r, tbW - 0.1 * p2.r]), tgtB: loc(p2, [p2.hx - 0.75 * p2.r, tbW - 0.05 * p2.r]) });
  X.whip(c1, { dx: 150 });
  X.shot(KW, c1, c2, { label: '2 the room started spinning (breakfast, flash-forward)', cam: X.KC(c1, [[c1, p2.hx - 0.3 * p2.r, p2.hy + 1.3 * p2.r, z2 * 0.97], [c2, p2.hx - 0.3 * p2.r, p2.hy + 1.25 * p2.r, z2 * 1.05]]),
    people: [{ ...X.who('me', p2, [[c1 - 0.5, 'grip255', q2.o]], { clipBelow: tbW - 6 }), front: true }], fore: [layer(KW, 'mid'), dizzy(p2, 'grip255', q2.o, c1 - 0.5)] });
  sway(c1 + 0.05, c2, 0.06, 0.4);
  // ---------- V3 "One morning, he rolls over" (bed_teen_b): calm in bed, then he rolls over toward the nightstand on 'rolls' ----------
  const L3 = { rollAt: tRolls - c2 + 0.05 };
  X.shot(BB, c2, c3, { label: '3 one morning he rolls over', cam: X.KC(c2, [[c2, p1.hx + 0.6 * p1.r, p1.hy + 1.2 * p1.r, z1 * 0.96], [c3, p1.hx + 0.55 * p1.r, p1.hy + 1.15 * p1.r, z1 * 1.04]]),
    people: [lieMe(p1, c2, L3)], fore: [layer(BB, 'blanket')] });
  // ---------- V4 insert "to grab his phone." (bed_teen_b nightstand): the phone buzzes, his hand comes in from the bed and grabs it ----------
  const NS = { x: 930, y: 2300, s: 230, grabAt: tGrab - c3 + 0.1 };
  X.shot(BB, c3, c4, { label: '4 he grabs his phone (nightstand insert)', cam: X.KC(c3, [[c3, 860, 2160, 1.45], [c4, 855, 2140, 1.56]]), people: [], fore: [(g, tl, v, t) => B.grabPhone(g, t - c3, NS)] });
  X.key(c3, c4, 'phone', () => [NS.x - 0.7 * NS.s, NS.y - 1.4 * NS.s, NS.x + 0.7 * NS.s, NS.y + 0.2 * NS.s]);
  // ---------- V5 [board] "The ceiling whips around so fast," his view from the pillow ----------
  X.whip(c4, { zoom: 0.16 });
  X.board(B.ceilingBoard, c4, c5, { label: '5 board: the ceiling whips around', bg: '#F4E2C4', cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 960, 1.06]], false) });
  // ---------- V6 "he grabs the mattress." (bed_teen_s): sitting up on the bed edge, both hands clamp the mattress, swaying ----------
  const TS = 'bed_teen_s', O6 = { seated: 1, dangle: 1 }, p6 = X.place(TS, 'seat', 'hero', 'sit255', O6, 0.25, 1, { by: 'hip' }), z6 = X.headZ(p6, 430); (SE[TS] = SE[TS] || []).push(carSeat(X, { p: p6, act: 'sit255', o: O6 }));
  X.whip(c5, { dx: 150 });
  X.shot(TS, c5, c6, { label: '6 he grabs the mattress', cam: X.KC(c5, [[c5, p6.hx + 0.5 * p6.r, p6.hy + 1.3 * p6.r, z6 * 0.97], [c6, p6.hx + 0.5 * p6.r, p6.hy + 1.25 * p6.r, z6 * 1.05]]),
    people: [X.who('me', p6, [[c5 - 0.4, 'sit255', O6]])], fore: [dizzy(p6, 'sit255', O6, c5 - 0.4)] });
  sway(c5 + 0.05, c6, 0.05, 0.4);
  // ---------- V7 "He stumbles to the bathroom," (bath_w): he staggers in, an arm out for the wall ----------
  const BW = 'bath_w', p7 = standOn(X, BW, 'mid', 'hero', 'stag255', {}, 1), z7 = X.headZ(p7, 400);
  X.whip(c6, { dx: -150 });
  X.shot(BW, c6, c7, { label: '7 he stumbles to the bathroom', cam: X.KC(c6, [[c6, p7.hx + 0.4 * p7.r, p7.hy + 1.25 * p7.r, z7 * 0.96], [c7, p7.hx + 0.6 * p7.r, p7.hy + 1.2 * p7.r, z7 * 1.03]]),
    people: [X.who('me', p7, [[c6 - 0.3, 'stag255', {}]])], fore: [dizzy(p7, 'stag255', {}, c6 - 0.3)] });
  // ---------- V8 "grabbing the walls." (bath_m, the mirror): both hands clamp the sink counter, swaying ----------
  const BM = 'bath_m', O8 = {}, p8 = standOn(X, BM, 'mir', 'hero', 'grip255', O8, 1), z8 = X.headZ(p8, 420), ctr = pt(BM, 'counter')[1];
  Object.assign(O8, { tgtF: loc(p8, [p8.hx + 0.95 * p8.r, ctr]), tgtB: loc(p8, [p8.hx - 0.7 * p8.r, ctr + 0.05 * p8.r]) });
  X.shot(BM, c7, c8, { label: '8 grabbing the walls (the sink)', cam: X.KC(c7, [[c7, p8.hx - 0.2 * p8.r, p8.hy + 1.5 * p8.r, z8 * 0.96], [c8, p8.hx - 0.2 * p8.r, p8.hy + 1.45 * p8.r, z8 * 1.04]]),
    people: [X.who('me', p8, [[c7 - 0.3, 'grip255', O8]])], fore: [layer(BM, 'vanity'), dizzy(p8, 'grip255', O8, c7 - 0.3)] });
  sway(c7 + 0.05, c8, 0.05, 0.4);
  // ---------- V9 "At breakfast, when he looks down at his cereal," (kitchen_b): spoon at the bowl, his head drops to look on 'down' ----------
  const KB = 'kitchen_b', O9 = { downAt: tDown - c8 + 0.25 }, q9 = seated(KB, 'seatHip', 'hero', 'look255', O9), p9 = q9.p, sB = p9.r / 190, bowl = [p9.hx + 1.55 * p9.r, pt(KB, 'plate')[1] + 8], tbB = pt(KB, 'table')[1], z9 = X.headZ(p9, 400);
  q9.o.hand = loc(p9, [bowl[0] + 130 * sB, bowl[1] - 140 * sB]);
  X.whip(c8, { dx: 150 });
  X.shot(KB, c8, c9, { label: '9 at breakfast he looks down at his cereal', cam: X.KC(c8, [[c8, (p9.hx + bowl[0]) / 2, p9.hy + 1.5 * p9.r, z9 * 0.97], [c9, (p9.hx + bowl[0]) / 2 + 0.1 * p9.r, p9.hy + 1.45 * p9.r, z9 * 1.05]]),
    people: [X.who('me', p9, [[c8, 'look255', q9.o]], { clipBelow: tbB })], fore: [layer(KB, 'mid'), (g, tl, v, t) => B.cereal(g, bowl[0], bowl[1], sB, t, 0)] });
  X.key(c8, c9, 'bowl', () => [bowl[0] - 150 * sB, bowl[1] - 160 * sB, bowl[0] + 160 * sB, bowl[1] + 10 * sB]);
  // ---------- V10 "the room spins again." (kitchen_b, the bowl from his eyes): the table + bowl sway, the milk sloshes ----------
  const sl10 = (t) => sin((t - c9) * 7) * ss((t - c9) / 0.3);
  X.shot(KB, c9, c10, { label: '10 the room spins again (the bowl from his eyes)', cam: X.KC(c9, [[c9, bowl[0], bowl[1] - 120 * sB, 1.9], [c10, bowl[0] + 10, bowl[1] - 125 * sB, 2.1]]), people: [],
    fore: [layer(KB, 'mid'), (g, tl, v, t) => { B.cereal(g, bowl[0], bowl[1], sB, t, sl10(t)); B.swirl(g, bowl[0], bowl[1] - 40 * sB, 150 * sB, t, ss((t - c9) / 0.3)); }] });
  X.key(c9, c10, 'bowl', () => [bowl[0] - 150 * sB, bowl[1] - 160 * sB, bowl[0] + 160 * sB, bowl[1] + 10 * sB]);
  sway(c9 + 0.05, c10, 0.08, 0.35);
  // ---------- V11 "Inside his ear, tiny" (clinic_a): on the exam table, a palm cupped over his ear, dizzy ----------
  const CA = 'clinic_a', O11 = { dangle: 1 }, q11 = seated(CA, 'patHip', 'hero', 'ear255', O11, 1), p11 = q11.p, z11 = X.headZ(p11, 360);
  X.whip(c10, { dx: -150 });
  X.shot(CA, c10, c11, { label: '11 inside his ear (palm over the ear, exam table)', cam: X.KC(c10, [[c10, p11.hx - 0.5 * p11.r, p11.hy + 1.9 * p11.r, z11 * 0.97], [c11, p11.hx - 0.5 * p11.r, p11.hy + 1.85 * p11.r, z11 * 1.06]]),
    people: [X.who('me', p11, [[c10 - 0.5, 'ear255', q11.o]])], fore: [dizzy(p11, 'ear255', q11.o, c10 - 0.5)] });
  // ---------- V12 [board] "crystals broke loose and rolled into the wrong tube." ----------
  X.whip(c11, { zoom: 0.16 });
  X.board(B.earBoard, c11, c12, { label: '12 board: the crystals break loose and roll into the wrong tube', bg: '#E8806E', o: { mode: 'loose', breakAt: 0.1, rollAt: w(6, 'rolled') - c11 - 0.05 }, cam: X.KC(c11, [[c11, 540, 960, 1.0], [c12, 560, 1000, 1.07]], false) });
  // ---------- V13 "The doctor lays him back" (clinic_w, wide): the doctor's hand on his shoulder, he tips back on 'lays' ----------
  const CW = 'clinic_w', P13 = { backAt: tLays - c12, back: 0.35 }, q13p = seated(CW, 'patHip', 'hero', 'pat255', P13, 1), q13d = seated(CW, 'docHip', 'doc', 'doc255', { gest: 1 }, -1), pa13 = q13p.p, pd13 = q13d.p;
  const x0w = min(pa13.hx, pd13.hx) - 2.0 * pa13.r, x1w = max(pa13.hx, pd13.hx) + 2.0 * pa13.r, z13 = min(1.25, 1040 / (x1w - x0w)), cx13 = (x0w + x1w) / 2, cy13 = (pa13.hy + pd13.hy) / 2 + 1.6 * pa13.r;
  X.whip(c12, { dx: 150 });
  X.shot(CW, c12, c13, { label: '13 the doctor lays him back', cam: X.KC(c12, [[c12, cx13, cy13, z13 * 0.98], [c13, cx13, cy13, z13 * 1.04]]),
    people: [X.who('doc', pd13, [[c12, 'doc255', q13d.o]]), X.who('me', pa13, [[c12, 'pat255', q13p.o]])] });
  // ---------- V14 "and turns his head side to side." (clinic_c two-shot): the doctor guides him (open hand), his head turns left, right on 'turns' (no contact: the stool is out of arm's reach, gate 3 FLOP) ----------
  const CC = 'clinic_c', P14 = { backAt: -9, back: 0.22, turnAt: tTurns - c13 - 0.05 }, q14p = seated(CC, 'patHip', 'hero', 'pat255', P14, 1), q14d = seated(CC, 'docHip', 'doc', 'doc255', { gest: 1, ex: 'happy' }, -1), pa = q14p.p, pd = q14d.p;
  const sd = pd.hx > pa.hx ? 1 : -1;
  const L14 = pa.hx - 1.6 * pa.r, R14 = pd.hx + 1.7 * pd.r, z14 = Math.min(X.headZ(pa, 265), 960 / (R14 - L14) / 1.02), cx14 = (L14 + R14) / 2, cy14 = (pa.hy + pd.hy) / 2 + 1.0 * pa.r;
  X.shot(CC, c13, c14, { label: '14 the doctor turns his head side to side', cam: X.KC(c13, [[c13, cx14, cy14, z14 * 0.97], [c14, cx14, cy14 - 10, z14 * 1.0]]),
    people: [X.who('doc', pd, [[c13, 'doc255', q14d.o]]), { ...X.who('me', pa, [[c13, 'pat255', q14p.o]]), yawAt: (tl) => (tl > P14.turnAt ? 0.75 * sin((tl - P14.turnAt) * 3.4) : 0.15) }] });
  // ---------- V15 [board] "The crystals roll back into place," ----------
  X.whip(c14, { zoom: 0.16 });
  X.board(B.earBoard, c14, c15, { label: '15 board: the crystals roll back into place', bg: '#E8806E', o: { mode: 'back' }, cam: X.KC(c14, [[c14, 540, 960, 1.04], [c15, 540, 940, 1.1]], false) });
  // ---------- V16 "and the spinning stops." (clinic_a): sitting up, a relieved grin, the last swirl fades on 'stops' ----------
  const O16 = {}, q16 = seated(CA, 'patHip', 'hero', 'happy255', O16, 1), p16 = q16.p;
  X.whip(c15, { dx: -150 });
  X.shot(CA, c15, c16, { label: '16 the spinning stops (he grins)', cam: X.KC(c15, [[c15, p16.hx - 0.4 * p16.r, p16.hy + 1.9 * p16.r, z11 * 0.98], [c16, p16.hx - 0.4 * p16.r, p16.hy + 1.85 * p16.r, z11 * 1.06]]),
    people: [X.who('me', p16, [[c15, 'happy255', q16.o]])], fore: [dizzy(p16, 'happy255', q16.o, c15, (t) => 1 - ss((t - tStops + 0.1) / 0.35))] });
  // ---------- V17 "Now he gets out of bed so slowly," (bed_teen_a): on the bed edge he inches forward, scared; the wall clock races ----------
  const BA = 'bed_teen_a', O17 = { seated: 1, slow: 1 }, p17 = X.place(BA, 'head', 'hero', 'sit255', O17, 0.25, 1), z17 = X.headZ(p17, 410); (SE[BA] = SE[BA] || []).push(clinicSeat(X, { p: p17, act: 'sit255', o: O17 }));
  const ck = [p17.hx - 1.75 * p17.r, p17.hy - 0.75 * p17.r], cr = 0.55 * p17.r;
  X.whip(c16, { dx: 150 });
  X.shot(BA, c16, tGag, { label: '17 he gets out of bed so slowly (the clock races)', cam: X.KC(c16, [[c16, p17.hx - 0.4 * p17.r, p17.hy + 1.0 * p17.r, z17 * 0.97], [tGag, p17.hx - 0.4 * p17.r, p17.hy + 1.0 * p17.r, z17 * 1.04]]),
    people: [X.who('me', p17, [[c16, 'sit255', O17]], { clipBelow: p17.hy + 3.4 * p17.r })], fore: [layer(BA, 'mid'), (g, tl, v, t) => B.spinClock(g, ck, cr, t - c16, 1.6)] });
  // ---------- V18 THE GAG, HARD CUT (music stops) "his grandpa beats him to breakfast.": grandpa already at the table, cereal, spoon up, beaming ----------
  const OG = {}, qG = seated(KB, 'seatHip', 'gramps', 'gramps255', OG), pG = qG.p, sG = pG.r / 190, bowlG = [pG.hx + 1.6 * pG.r, pt(KB, 'plate')[1] + 8], zG = X.headZ(pG, 400);
  const spoonG = (g, tl, v, t) => { const h = X.jointAt(pG, 'gramps255', t - tGag + 0.3, OG, 'CF'); g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.16 * pG.r; g.beginPath(); g.moveTo(h[0], h[1] + 0.05 * pG.r); g.lineTo(h[0] + 0.25 * pG.r, h[1] - 0.6 * pG.r); g.stroke(); g.strokeStyle = '#D8DEE6'; g.lineWidth = 0.09 * pG.r; g.stroke(); g.fillStyle = INK; g.beginPath(); g.ellipse(h[0] + 0.28 * pG.r, h[1] - 0.68 * pG.r, 0.14 * pG.r, 0.19 * pG.r, 0.35, 0, 7); g.fill(); g.fillStyle = '#E8ECF2'; g.beginPath(); g.ellipse(h[0] + 0.28 * pG.r, h[1] - 0.68 * pG.r, 0.1 * pG.r, 0.14 * pG.r, 0.35, 0, 7); g.fill(); g.restore(); };
  X.shot(KB, tGag, END, { label: '18 gag: grandpa beat him to breakfast', cam: X.KC(tGag, [[tGag, (pG.hx + bowlG[0]) / 2, pG.hy + 1.4 * pG.r, zG * 0.97], [END, (pG.hx + bowlG[0]) / 2, pG.hy + 1.35 * pG.r, zG * 1.06]]),
    people: [X.who('gramps', pG, [[tGag - 0.3, 'gramps255', OG]], { clipBelow: tbB })], fore: [layer(KB, 'mid'), (g, tl, v, t) => B.cereal(g, bowlG[0], bowlG[1], sG, t, 0)] });
  X.tops(tGag, END, [spoonG]);
  // ---------- plates: seats ----------
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['rolled', 'spinning', 'morning', 'phone', 'ceiling', 'mattress', 'stumbles', 'walls', 'breakfast', 'cereal', 'again', 'ear', 'crystals', 'wrong', 'doctor', 'head', 'place', 'stops', 'slowly', 'grandpa'], yAt: () => 1480 });
  X.sf(0.2, 'whoosh', -16); X.sf(c1 - 0.1, 'whoosh', -12); X.sf(c2 + 0.3, 'beep', -18); X.sf(c3 + 0.1, 'beep', -16); X.sf(c4 - 0.1, 'whoosh', -10); X.sf(c6 - 0.1, 'whoosh', -12);
  X.sf(c9 + 0.1, 'whoosh', -12); X.sf(c11 - 0.1, 'whoosh', -11); X.sf(c11 + 0.15, 'tick', -16); X.sf(c14 - 0.1, 'whoosh', -12); X.sf(c15 + 0.3, 'ding', -16); X.sf(c16 + 0.3, 'tick', -18); X.sf(tGag, 'lowhit', -9);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c2, c4, 'room']] });
}
