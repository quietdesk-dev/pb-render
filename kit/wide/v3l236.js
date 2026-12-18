// kit/wide/v3l236.js (W2e 12-18): s236 "What If You Snored Really Loud". From kit/lib/spec-skeleton.js (U1). Shot list: Videos\Powerbound\shorts-v3\READY-1218\s236-SHOTLIST.md.
// Real look: hero guyA (curly, coral tee), roommate guyB (blonde, teal tee). No dorm plate (boss): his bed = bed_teen_b (lamp lit), the roommate's bed = bed_teen_b_dark
// (lying) + bed_adult_a (sitting on the edge). Others: kitchen_e (morning), class_orb (orbit), er2_a_night (sleep lab). Boards: kit/lib/boards236.js.
// Same-view plan: consecutive bedroom views always switch the main subject (hero <-> roommate) or go through a board. Dark plates only <= 2.2 s, next to bright views.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carSeat, quad, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, holdAt } from './people.js';
import { addProp } from '../lib/acts.js';
import * as B from '../lib/boards236.js';
const ANG = ['bed_teen_b', 'bed_teen_b_dark', 'bed_adult_a', 'kitchen_e', 'class_orb', 'er2_a_night'];
const X = await S0('s236-snored-stopped-breathing', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.s236 = { ...REAL_CAST.guyA, kind: 'tee', top: '#FF7A4A', pants: '#2F4C82' };   // never change skin for a gag
CAST.rm236 = { ...REAL_CAST.guyB, kind: 'tee', top: '#17C3B2', pants: '#2A2E5A' };
addProp('pillow236', 18, 'w', { rot: 0, use: [0, 0], band: 3, draw: B.pillowDraw });
// ---------- acts ----------
// lying asleep, head on the pillow. o.snore: big open-mouth snore cycle + a head jolt; o.stopAt: silent + straining; o.gaspAt / o.chokeAt: jerks; o.mask: calm slow breaths
ACTIONS.snore236 = (t, o = {}) => { const P = ACTIONS.bedHead(t, { ex: 'asleep', lookAt: [[0, 0]] }), per = 0.9, ph = ((t + 0.3) % per) / per, k = max(0, sin(ph * PI));
  P.ex = 'asleep'; P.mouth = 0.25 + 0.6 * k; P.head = 0.09 * k - 0.03;
  if (o.still && o.stopAt != null) { P.breath = k * (1 - ss((t - o.stopAt) / 0.25)); if (t > o.stopAt) { const u = ss((t - o.stopAt) / 0.2); P.mouth = (0.25 + 0.6 * k) * (1 - u); P.head = (0.09 * k - 0.03) * (1 - u); P.puff = u > 0.5 ? 1 : 0; P.ex = u > 0.5 ? 'pain' : 'asleep'; P.breath = 0; } return P; }   // W2n (boss 12-18 b): on 'stopped' he goes STILL: mouth shut, cheeks puffed (no air), the chest under the blanket stops
  if (o.stopAt != null && t > o.stopAt) { P.mouth = 0.03; P.head = 0.07 * sin(t * 11) * ss((t - o.stopAt) / 0.4); P.mouth = 0.03 + 0.06 * abs(sin(t * 5)); P.ex = 'pain'; }
  if (o.gaspAt != null && t > o.gaspAt) { const g = max(0, sin(cl((t - o.gaspAt) / 0.5) * PI)), c = o.chokeAt != null && t > o.chokeAt ? max(0, sin(cl((t - o.chokeAt) / 0.4) * PI)) : 0;
    P.mouth = 0.85 * max(g, c) + 0.3; P.head = 0.16 * g + 0.1 * c * sin(t * 30); P.ex = 'pain'; if (t > o.gaspAt + 0.5 && c === 0 && o.chokeAt != null && t > o.chokeAt + 0.4) { P.ex = 'asleep'; P.mouth = 0.25 + 0.6 * k; P.head = 0.06 * k; } }
  if (o.mask) { P.mouth = 0; P.ex = 'asleep'; P.head = 0.07 * sin(t * 2.2) + 0.04 * sin(t * 0.9); }
  return P; };
// the roommate lying with a pillow on his head: squeezed eyes, a flinch on every snore wave
ACTIONS.cover236 = (t, o = {}) => { const P = ACTIONS.bedHead(t, { ex: 'pain', lookAt: [[0, 0]] }), k = max(0, sin(((t + 0.3) % 0.9) / 0.9 * PI)); P.ex = 'pain'; P.mouth = 0.12 + 0.15 * k; P.head = -0.03 + 0.09 * k; return P; };
// the roommate sitting on his bed edge. o.mode: listen (pillow in the lap, eyes wide), groan (slumps, groans, hugs the pillow), phone (leans in, phone light on)
ACTIONS.room236 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), m = o.mode || 'listen';
  if (m === 'phone') { holdAt(P, 'F', 'phone', [S[0] + 40, S[1] + 26 + 2 * sin(t * 2)], 0); P.grips.push({ side: 'F', name: 'phone' }); reach(P, 'B', [S[0] + 22, S[1] + 62], 0.2); P.lean += 0.12 + 0.07 * sin(t * 2.4); P.ex = 'scared'; P.mouth = 0.15 + 0.1 * abs(sin(t * 3)); P.head = 0.05 + 0.08 * sin(t * 1.9); return P; }
  holdAt(P, 'F', 'pillow236', [S[0] + 24, S[1] + 60], 0); P.grips.push({ side: 'F', name: 'pillow236' }); reach(P, 'B', [S[0] + 26, S[1] + 58], 0.3);
  if (m === 'listen') { const k = ss((t - (o.at ?? 0.1)) / 0.35); P.ex = k > 0.5 ? 'shocked' : 'tired'; P.head = -0.08 * k + 0.07 * sin(t * 2.2); P.lean += 0.08 * k + 0.04 * sin(t * 1.7); P.mouth = 0.08 + 0.1 * k; return P; }
  const k = ss((t - (o.at ?? 0.1)) / 0.3); P.ex = 'pain'; P.mouth = 0.3 + 0.15 * sin(t * 6) * k; P.head = 0.14 * k + 0.06 * sin(t * 5) * k; P.lean -= 0.04 * k; return P; };
// breakfast: a mug at his chest, a big clueless smile
ACTIONS.mug236 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P); holdAt(P, 'F', 'cup', [S[0] + 22, S[1] + 34 + 2 * sin(t * 1.8)], 0); P.grips.push({ side: 'F', name: 'cup' });
  P.ex = 'grin'; P.mouth = 0.45; P.head = 0.08 * sin(t * 2.6); P.lean += 0.06 * sin(t * 1.6); return P; };
// the test at his desk: writing, dozing nods, then the head drops at o.at
ACTIONS.test236 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), at = o.at ?? 1.4, k = ss((t - at) / 0.45), wr = 1 - k, T = o.hand || [S[0] + 46, S[1] + 64];
  reach(P, 'B', [T[0] + 3 * sin(t * 14) * wr, T[1] + 2 * sin(t * 9) * wr], 1.2);
  P.head = 0.1 * max(0, sin(t * 2.6)) * wr + 0.3 * k; P.lean += 0.2 * k; P.ex = k > 0.3 ? 'asleep' : 'tired'; P.mouth = 0.05 + 0.2 * k; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const J = (p, act, o, t0, name) => (t) => X.jointAt(p, act, t - t0, o, name);
  const loc = (p, q) => [(q[0] - p.x) / (p.sc * p.f), (q[1] - p.y) / p.sc];
  // ---- word times (cloud take, exact) ----
  const tStop = w(1, 'stopped') - 0.05, tL2 = w(2, 'In') - 0.05 - 0.01, tWith = w(2, 'over') + 0.1, tSnor = w(3, 'snoring') - 0.05, tL4 = w(4, 'His') - 0.08;
  const tAir = w(4, 'air') + 0.22, tGasp = w(5, 'gasps'), tChoke = w(5, 'chokes'), tAnd5 = w(5, 'and') - 0.05, tL6 = w(6, 'It') - 0.05 - 0.21, tAnd6 = w(6, 'and') - 0.05;
  const tL7 = w(7, 'In') - 0.05 - 0.14, tFalls = w(7, 'falls'), tL8 = w(8, 'A') - 0.05 - 0.37, tBre8 = w(8, 'breathing') - 0.05, tL9 = w(9, 'Now') - 0.05, tSo = w(9, 'so') - 0.1;
  const tCheck = w(9, 'checking') - 0.05, tBre9 = w(9, 'breathing');
  // ---------- V1 FRAME 0: he snores like a jet engine (bed_teen_b, lamp lit) ----------
  // W2j (boss 12-18): V1 holds on the HERO through 'stopped breathing': on 'stopped' the waves cut out, his mouth shuts, he goes still + strains. No cut at 'stopped' (a hero->hero cut in bed_teen = SAME VIEW); the cut comes after 'breathing.' (V1 2.40 s, under the 2.5 s still-view cap).
  const tCut1 = w(1, 'breathing') + 0.39, BT = 'bed_teen_b', S1 = { stopAt: tStop + 0.3, still: 1 }, p1 = X.place(BT, 'lieHead', 's236', 'snore236', S1, 0.25, 1), z1 = X.headZ(p1, 330);   // W2n: V1 runs to the end of 'breathing.' (2.47 s; the first view stays <= 2.5 s), wide enough to show him in bed (the bed.js body)
  const mouth = (p, act, o, t0) => (t) => { const h = X.jointAt(p, act, t - t0, o, 'Hd'); return [h[0] + 0.15 * p.rh, h[1] + 0.45 * p.rh]; };
  const snoreFx = (p, act, o, t0, kf) => (g, tl, v, t) => { const k = kf(t); if (k <= 0.01) return; const m = mouth(p, act, o, t0)(t); B.waves(g, m[0] + 0.3 * p.rh, m[1] - 0.2 * p.rh, -0.75, k, t, p.rh / 90); };
  X.shot(BT, 0, tCut1, { label: '1 he snores like a jet engine, then stops breathing', cam: X.KC(0, [[0, p1.hx + 1.5 * p1.r, p1.hy + 1.25 * p1.r, z1 * 0.97], [tStop + 0.3, p1.hx + 1.25 * p1.r, p1.hy + 1.05 * p1.r, z1 * 1.04], [tCut1, p1.hx + 0.55 * p1.r, p1.hy + 0.6 * p1.r, z1 * 1.3]]),   // W2n: a push in onto his still face on 'stopped breathing'
    people: [{ ...X.who('me', p1, [[-0.3, 'snore236', S1]], { clipBelow: p1.hy + p1.r * 0.95 }), front: true }], fore: [layer(BT, 'blanket'), snoreFx(p1, 'snore236', S1, -0.3, (t) => 1 - ss((t - tStop) / 0.15))] });
  // ---------- V2 'Here's why': the roommate jerks up on his bed, wide-eyed (bed_adult_a; a person in every frame of the first 3 s: OPENING) ----------
  // W2j fix (b): the lap pillow sat at the LEFT frame edge: it is held closer (room236) and the camera sits 0.5 r further left in V2 / V5 / V8; it is a key prop (CLIP).
  const BA = 'bed_adult_a', seatA = X.proj(BA, [-0.3, 0.54, -1.08]), O2 = { mode: 'listen', at: 0.12 }, q2 = seated(BA, seatA, 'rm236', 'room236', O2, -1), p2 = q2.p, z2 = X.headZ(p2, 450);
  const pilKey = (p, o, t0) => (t) => { const c = X.jointAt(p, 'room236', t - t0, o, 'CF'), s = p.rh; return [c[0] - 1.25 * s, c[1] - 0.6 * s, c[0] + 1.25 * s, c[1] + 0.6 * s]; };
  X.whip(tCut1, { dx: -150 });
  X.shot(BA, tCut1, tL2, { label: '2 Here\'s why: the roommate jerks up, wide-eyed', cam: X.KC(tCut1, [[tCut1, p2.hx - 0.5 * p2.r, p2.hy + 0.8 * p2.r, z2 * 0.97], [tL2, p2.hx - 0.5 * p2.r, p2.hy + 0.75 * p2.r, z2 * 1.05]]),
    people: [X.who('rm', p2, [[tCut1, 'room236', O2]], { clipBelow: p2.hy + 3.6 * p2.r })], fore: [layer(BA, 'mid')] });
  X.key(tCut1 + 0.2, tL2, 'pillow236', pilKey(p2, O2, tCut1));
  // ---------- V3 the roommate lies with a pillow clamped on his head (bed_teen_b_dark) ----------
  const BD = 'bed_teen_b_dark', p3 = X.place(BD, 'lieHead', 'rm236', 'cover236', {}, 0.25, 1), z3 = X.headZ(p3, 400);
  const pillowTop = (p, act, o, t0) => (g, n1, n2, t) => { const h = X.jointAt(p, act, t - t0, o, 'Hd'), r = p.rh; g.save(); g.translate(h[0] - 0.05 * r, h[1] - 0.88 * r); g.rotate(-0.1);
    g.beginPath(); g.moveTo(-1.75 * r, 0.55 * r); g.quadraticCurveTo(-1.9 * r, -0.55 * r, -0.9 * r, -0.62 * r); g.quadraticCurveTo(0, -0.75 * r, 0.9 * r, -0.62 * r); g.quadraticCurveTo(1.9 * r, -0.55 * r, 1.75 * r, 0.55 * r); g.quadraticCurveTo(1.2 * r, 0.12 * r, 0, 0.36 * r); g.quadraticCurveTo(-1.2 * r, 0.12 * r, -1.75 * r, 0.55 * r); g.closePath(); g.fillStyle = '#F4F0FF'; g.fill(); g.lineWidth = 0.09 * r; g.strokeStyle = INK; g.stroke(); g.fillStyle = 'rgba(150,140,230,0.35)'; g.fillRect(-1.1 * r, -0.2 * r, 2.2 * r, 0.14 * r); g.restore(); };
  X.whip(tL2, { dx: 150 });
  X.shot(BD, tL2, tWith, { label: '3 the roommate, a pillow clamped on his head', cam: X.KC(tL2, [[tL2, p3.hx + 0.5 * p3.r, p3.hy + 0.6 * p3.r, z3 * 0.95], [tL2 + 1.1, p3.hx + 0.5 * p3.r, p3.hy + 0.6 * p3.r, z3 * 0.98], [tL2 + 1.35, p3.hx + 0.3 * p3.r, p3.hy + 0.45 * p3.r, z3 * 1.15], [tWith, p3.hx + 0.3 * p3.r, p3.hy + 0.42 * p3.r, z3 * 1.18]]),
    people: [{ ...X.who('rm', p3, [[tL2 - 0.5, 'cover236', {}]], { clipBelow: p3.hy + p3.r * 0.95 }), front: true }],
    fore: [layer(BD, 'blanket'), (g, tl, v, t) => { glow(g, p3.hx + 2 * p3.r, p3.hy - p3.r, 3 * p3.r, 'rgba(255,190,120,0.55)', 0.4); B.waves(g, p3.hx + 3.2 * p3.r, p3.hy - 0.6 * p3.r, PI + 0.2, 0.9, t, p3.rh / 90); }] });
  X.tops(tL2, tWith, [pillowTop(p3, 'cover236', {}, tL2 - 0.5)]);
  // ---------- V4 [board] the dorm at night, one window rattling ----------
  X.whip(tWith, { zoom: 0.16 });
  X.board(B.dormBoard, tWith, tSnor, { label: '4 board: the dorm at night, one window rattling', bg: '#4A3AB8', cam: X.KC(tWith, [[tWith, 540, 900, 1.0], [tSnor, 540, 860, 1.08]], false) });
  // ---------- V5 the snoring stops: the roommate sits up, listening (bed_adult_a, the other bed) ----------
  const O5 = { mode: 'listen', at: w(3, 'stops') - tSnor + 0.05 }, q5 = seated(BA, seatA, 'rm236', 'room236', O5, -1), p5 = q5.p, z5 = X.headZ(p5, 420);
  const clk = pt(BA, 'clock'), lamp = (p) => (g, tl, v, t) => glow(g, p.hx - 2.5 * p.r, p.hy - 0.5 * p.r, 4 * p.r, 'rgba(255,190,110,0.6)', 0.45);
  X.whip(tSnor, { dx: -150 });
  X.shot(BA, tSnor, tL4, { label: '5 silence: the roommate sits up, listening', cam: X.KC(tSnor, [[tSnor, p5.hx - 0.5 * p5.r, p5.hy + 0.95 * p5.r, z5 * 0.97], [tL4, p5.hx - 0.5 * p5.r, p5.hy + 0.9 * p5.r, z5 * 1.04]]),
    people: [X.who('rm', p5, [[tSnor, 'room236', q5.o]], { clipBelow: p5.hy + 3.6 * p5.r })], fore: [layer(BA, 'mid'), lamp(p5)] });
  X.key(tSnor + 0.2, tL4, 'pillow236', pilKey(p5, q5.o, tSnor));
  // ---------- V6 [board] his throat goes loose and closes ----------
  X.whip(tL4, { zoom: 0.16 });
  X.board(B.throatBoard, tL4, tAir, { label: '6 board: the throat sags shut, no air', bg: '#E8607A', cam: X.KC(tL4, [[tL4, 540, 960, 1.0], [tAir, 540, 1000, 1.07]], false) });
  // ---------- V7 no air gets in: still, straining; then he gasps + chokes (bed_teen_b) ----------
  const S7 = { stopAt: 0, gaspAt: tGasp - tAir - 0.05, chokeAt: tChoke - tAir - 0.05 }, p7 = X.place(BT, 'lieHead', 's236', 'snore236', S7, 0.25, 1), z7 = X.headZ(p7, 450);
  X.whip(tAir, { dx: 150 });
  X.shake(tGasp, 14, 0.3);
  X.shot(BT, tAir, tAnd5, { label: '7 no air: still, straining, then he gasps and chokes', cam: X.KC(tAir, [[tAir, p7.hx + 0.4 * p7.r, p7.hy + 0.5 * p7.r, z7 * 0.97], [tGasp, p7.hx + 0.4 * p7.r, p7.hy + 0.5 * p7.r, z7 * 1.03], [tAnd5, p7.hx + 0.4 * p7.r, p7.hy + 0.5 * p7.r, z7 * 1.0]]),
    people: [{ ...X.who('me', p7, [[tAir, 'snore236', S7]], { clipBelow: p7.hy + p7.r * 0.95 }), front: true }], fore: [layer(BT, 'blanket')] });
  // ---------- V8 and the snoring starts again: the roommate slumps, groaning (bed_adult_a) ----------
  const O8 = { mode: 'groan', at: 0.15 }, q8 = seated(BA, seatA, 'rm236', 'room236', O8, -1), p8 = q8.p, z8 = X.headZ(p8, 400);
  X.whip(tAnd5, { dx: -150 });
  X.shot(BA, tAnd5, tL6, { label: '8 the snoring is back: the roommate slumps, groaning', cam: X.KC(tAnd5, [[tAnd5, p8.hx - 0.1 * p8.r, p8.hy + 1.0 * p8.r, z8 * 0.98], [tL6, p8.hx - 0.1 * p8.r, p8.hy + 0.95 * p8.r, z8 * 1.05]]),
    people: [X.who('rm', p8, [[tAnd5, 'room236', q8.o]], { clipBelow: p8.hy + 3.6 * p8.r })], fore: [layer(BA, 'mid'), lamp(p8), (g, tl, v, t) => B.waves(g, p8.hx - 2.6 * p8.r, p8.hy - 0.4 * p8.r, 0.15, ss((t - tAnd5) / 0.3), t, p8.rh / 90)] });
  X.key(tAnd5 + 0.2, tL6, 'pillow236', pilKey(p8, q8.o, tAnd5));
  // ---------- V9 [board] all night: the clock races, the stop marks pile up ----------
  X.whip(tL6, { zoom: 0.16 });
  X.board(B.clockBoard, tL6, tAnd6, { label: '9 board: all night, the clock races, stop marks pile up', bg: '#4A2AA8', cam: X.KC(tL6, [[tL6, 540, 960, 1.0], [tAnd6, 540, 1020, 1.07]], false) });
  // ---------- V10 he never remembers: breakfast, a mug, a big clueless smile (kitchen_e, morning) ----------
  const KE = 'kitchen_e', p10 = X.place(KE, [0.45, 1.49, -1.55], 's236', 'mug236', {}, 0.3, -1), z10 = X.headZ(p10, 410);
  X.whip(tAnd6, { dx: 150 });
  X.shot(KE, tAnd6, tL7, { label: '10 he never remembers: breakfast, smiling', cam: X.KC(tAnd6, [[tAnd6, p10.hx - 0.6 * p10.r, p10.hy + 1.3 * p10.r, z10 * 0.97], [tL7, p10.hx - 0.6 * p10.r, p10.hy + 1.3 * p10.r, z10 * 1.04]]),
    people: [X.who('me', p10, [[tAnd6 - 0.3, 'mug236', {}]], { clipBelow: p10.hy + 4.2 * p10.r })] });
  // ---------- V11 ORBIT: the test, his head nods and drops onto the paper (class_orb, ~54 deg) ----------
  const CO = 'class_orb', DESK_EDGE = 2012, desk = [pt(CO, 'head')[0], pt(CO, 'deskTop')[1] - 0.4 * ppm(CO, 'head'), ppm(CO, 'head')];
  const o11 = { seated: 1, at: tFalls - tL7 + 0.1 }, p11 = X.place(CO, desk, 's236', 'test236', o11, 0.25, 1); o11.hand = loc(p11, [p11.hx + 1.5 * p11.r, DESK_EDGE - 0.12 * p11.r]); (SE[CO] = SE[CO] || []).push(carSeat(X, { p: p11, act: 'test236', o: o11 }));
  const OR = X.orbit(CO, tL7, tL8, { yaw0: 0, u: (x) => 1 - ss(x) }), z11 = X.headZ(p11, 400);
  const pencil = (g, tl, v, t) => { const c = X.jointAt(p11, 'test236', t - tL7, o11, 'CB'), r = p11.r; g.save(); g.translate(c[0], c[1]); g.rotate(-0.9); g.fillStyle = '#FFC83A'; g.fillRect(-0.1 * r, -0.95 * r, 0.2 * r, 0.9 * r); g.fillStyle = '#F2B48A'; g.beginPath(); g.moveTo(-0.1 * r, -0.05 * r); g.lineTo(0.1 * r, -0.05 * r); g.lineTo(0, 0.18 * r); g.closePath(); g.fill(); g.fillStyle = '#E86A8A'; g.fillRect(-0.1 * r, -1.08 * r, 0.2 * r, 0.14 * r); g.lineWidth = 0.05 * r; g.strokeStyle = INK; g.strokeRect(-0.1 * r, -0.95 * r, 0.2 * r, 0.9 * r); g.restore(); };
  const paper = (g, t) => { const c = X.jointAt(p11, 'test236', t - tL7, o11, 'CB'), r = p11.r; g.save(); g.translate(c[0] - 0.9 * r, DESK_EDGE - 0.22 * r); g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(0, 0); g.lineTo(2.0 * r, 0); g.lineTo(2.2 * r, 0.3 * r); g.lineTo(-0.2 * r, 0.3 * r); g.closePath(); g.fill(); g.lineWidth = 0.04 * r; g.strokeStyle = INK; g.stroke();
    g.strokeStyle = '#5A7AC8'; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(0.1 * r, 0.07 * r * i); g.lineTo(1.9 * r, 0.07 * r * i); g.stroke(); } g.restore(); };
  X.whip(tL7, { dx: -150 });
  X.shot(CO, tL7, tL8, { label: '11 orbit: the test, he falls asleep on the paper', so: OR.so, cam: X.KC(tL7, [[tL7, p11.hx + 0.3 * p11.r, p11.hy + 1.5 * p11.r, z11 * 0.97], [tL8, p11.hx + 0.3 * p11.r, p11.hy + 1.7 * p11.r, z11 * 1.02]]),
    people: [{ ...X.who('me', p11, [[tL7, 'test236', o11]], { clipBelow: DESK_EDGE }), yawAt: OR.yawAt }], fore: [pencil] });
  // ---------- V12 the sleep lab: sensor wires on his head, the monitor's breath line gets red marks (er2_a_night) ----------
  const EN = 'er2_a_night', p12 = X.place(EN, 'head', 's236', 'snore236', {}, 0.25, 1), z12 = X.headZ(p12, 400), MQ = quad(EN, 'monitor');
  const mx0 = min(MQ[0][0], MQ[3][0]), my0 = min(MQ[0][1], MQ[1][1]), mw = max(MQ[1][0], MQ[2][0]) - mx0, mh = max(MQ[2][1], MQ[3][1]) - my0;
  const wires = (g, n1, n2, t) => { const r = p12.rh, h = X.jointAt(p12, 'snore236', t - (tL8 - 2), {}, 'Hd'), cols = ['#FF5A5A', '#5AE0FF', '#FFE04A']; g.save(); g.lineWidth = 0.07 * r; g.lineCap = 'round';
    [[-0.45, -0.6], [0.1, -0.85], [0.6, -0.55]].forEach(([dx, dy], i) => { const a = [h[0] + dx * r, h[1] + dy * r]; g.strokeStyle = cols[i]; g.beginPath(); g.moveTo(a[0], a[1]); g.bezierCurveTo(a[0] - 0.6 * r, a[1] - 1.4 * r, mx0 + mw * 0.7, my0 + mh + 2.5 * r, mx0 + mw * (0.3 + 0.2 * i), my0 + mh); g.stroke();
      g.fillStyle = '#F4F4F8'; g.beginPath(); g.arc(a[0], a[1], 0.12 * r, 0, 7); g.fill(); g.lineWidth = 0.04 * r; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.07 * r; }); g.restore(); };
  X.whip(tL8, { dx: 150 });
  const lx0 = mx0 - 10, lx1 = p12.hx + 1.15 * p12.r, ly0 = my0 - 10, ly1 = p12.hy + 1.2 * p12.r, z12b = min(z12, 1000 / (lx1 - lx0), 1500 / (ly1 - ly0)), cx12 = (lx0 + lx1) / 2, cy12 = (ly0 + ly1) / 2;
  X.shot(EN, tL8, tBre8, { label: '12 the sleep lab: wires on his head, red marks on the screen', so: { lab: tL8 }, cam: X.KC(tL8, [[tL8, cx12, cy12, z12b * 0.98], [tBre8, cx12, cy12, z12b * 1.03]]),
    people: [{ ...X.who('me', p12, [[tL8 - 2, 'snore236', {}]], { clipBelow: p12.hy + p12.r * 0.95 }), front: true }], fore: [layer(EN, 'blanket'), layer(EN, 'rails')] });
  X.tops(tL8, tBre8, [wires]);
  X.key(tL8, tBre8, 'monitor', () => [mx0, my0, mx0 + mw, my0 + mh]);
  // ---------- V13 [board] the report: hundreds of stops ----------
  X.whip(tBre8, { zoom: 0.16 });
  X.board(B.reportBoard, tBre8, tL9, { label: '13 board: the night chart, hundreds of stops', bg: '#1E6AC8', cam: X.KC(tBre8, [[tBre8, 540, 960, 1.0], [tL9, 540, 920, 1.07]], false) });
  // ---------- V14 now he sleeps in an air mask, calm (bed_teen_b) ----------
  const S14 = { mask: 1 }, p14 = X.place(BT, 'lieHead', 's236', 'snore236', S14, 0.25, 1), z14 = X.headZ(p14, 420);
  const maskOn = (p, act, o, t0) => (g, n1, n2, t) => { const h = X.jointAt(p, act, t - t0, o, 'Hd'), r = p.rh, br = 0.5 + 0.5 * sin(t * 2.2); g.save(); g.translate(h[0] + 0.05 * r, h[1] + 0.32 * r);
    g.lineWidth = 0.08 * r; g.strokeStyle = '#3A4A6A'; g.beginPath(); g.moveTo(-0.3 * r, -0.05 * r); g.lineTo(-0.95 * r, -0.25 * r); g.moveTo(0.3 * r, -0.05 * r); g.lineTo(0.95 * r, -0.25 * r); g.stroke();   // the straps
    g.strokeStyle = '#8AA4C8'; g.lineWidth = 0.22 * r; g.lineCap = 'round'; g.beginPath(); g.moveTo(0.05 * r, 0.3 * r); g.bezierCurveTo(0.4 * r, 0.9 * r, 1.4 * r, 0.8 * r, 2.2 * r, 1.4 * r); g.stroke();   // the hose, down onto the blanket
    g.fillStyle = `rgba(220,240,255,${0.82 + 0.1 * br})`; g.beginPath(); g.moveTo(0, -0.38 * r); g.quadraticCurveTo(0.42 * r, -0.05 * r, 0.32 * r, 0.3 * r); g.lineTo(-0.32 * r, 0.3 * r); g.quadraticCurveTo(-0.42 * r, -0.05 * r, 0, -0.38 * r); g.fill();
    g.lineWidth = 0.06 * r; g.strokeStyle = INK; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(-0.1 * r, -0.08 * r, 0.06 * r, 0.14 * r, 0.3, 0, 7); g.fill(); g.restore(); };
  X.whip(tL9, { dx: -150 });
  X.shot(BT, tL9, tSo, { label: '14 now he sleeps in an air mask, calm', cam: X.KC(tL9, [[tL9, p14.hx + 1.0 * p14.r, p14.hy + 0.8 * p14.r, z14 * 0.9], [tSo, p14.hx + 1.0 * p14.r, p14.hy + 0.75 * p14.r, z14 * 0.99]]),
    people: [{ ...X.who('me', p14, [[tL9, 'snore236', S14]], { clipBelow: p14.hy + p14.r * 0.95 }), front: true }], fore: [layer(BT, 'blanket')] });
  X.tops(tL9, tSo, [maskOn(p14, 'snore236', S14, tL9)]);
  // ---------- V15 so quiet his roommate keeps... : wide awake on his bed edge, phone light on (bed_adult_a) ----------
  const O15 = { mode: 'phone' }, q15 = seated(BA, seatA, 'rm236', 'room236', O15, -1), p15 = q15.p, z15 = X.headZ(p15, 420);
  const beam = (g, tl, v, t) => { const c = X.jointAt(p15, 'room236', t - tSo, O15, 'CF'); glow(g, c[0] - 0.5 * p15.r, c[1] - 0.3 * p15.r, 0.7 * p15.r, 'rgba(255,255,230,0.9)', 0.35); g.save(); g.globalAlpha = 0.28; g.fillStyle = '#FFF8D8'; g.beginPath(); g.moveTo(c[0] - 0.5 * p15.r, c[1] - 0.3 * p15.r); g.lineTo(c[0] - 6 * p15.r, c[1] - 2.2 * p15.r); g.lineTo(c[0] - 6 * p15.r, c[1] + 1.6 * p15.r); g.closePath(); g.fill(); g.restore(); };
  X.whip(tSo, { dx: 150 });
  X.shot(BA, tSo, tCheck, { label: '15 the roommate, wide awake, phone light on', cam: X.KC(tSo, [[tSo, p15.hx - 0.4 * p15.r, p15.hy + 0.95 * p15.r, z15 * 0.97], [tCheck, p15.hx - 0.4 * p15.r, p15.hy + 0.9 * p15.r, z15 * 1.04]]),
    people: [X.who('rm', p15, [[tSo, 'room236', O15]], { clipBelow: p15.hy + 3.6 * p15.r })], fore: [layer(BA, 'mid'), beam] });
  X.key(tSo, tCheck, 'phone', (t) => { const c = X.jointAt(p15, 'room236', t - tSo, O15, 'CF'), s = 0.6 * p15.r; return [c[0] - s, c[1] - 1.2 * s, c[0] + s, c[1] + 0.6 * s]; });
  // ---------- V16 checking if he's breathing: the phone light finds him; the mask fogs, the hose puffs: he IS breathing (bed_teen_b, hard cut) ----------
  const S16 = { mask: 1 }, p16 = X.place(BT, 'lieHead', 's236', 'snore236', S16, 0.25, 1), z16 = X.headZ(p16, 440);
  const light = (g, tl, v, t) => { const k = ss((t - tCheck) / 0.6), x = lerp(p16.hx + 4 * p16.r, p16.hx + 0.2 * p16.r, k); glow(g, x, p16.hy + 0.4 * p16.r, 2.2 * p16.r, 'rgba(255,250,220,0.85)', 0.45); };
  const puff = (g, n1, n2, t) => { const k = max(0, sin(cl((t - tBre9 + 0.1) / 0.9) * PI)); if (k <= 0) return; const r = p16.rh; for (let i = 0; i < 3; i++) { g.fillStyle = `rgba(235,248,255,${0.75 * k})`; g.beginPath(); g.arc(p16.hx + (0.6 + 0.35 * i) * r, p16.hy + (0.55 - 0.15 * i) * r - 0.3 * r * k, (0.12 + 0.05 * i) * r * (0.6 + k), 0, 7); g.fill(); } };
  X.shot(BT, tCheck, END, { label: '16 the light finds him: the mask puffs, he IS breathing', cam: X.KC(tCheck, [[tCheck, p16.hx + 0.6 * p16.r, p16.hy + 0.6 * p16.r, z16 * 0.95], [END, p16.hx + 0.5 * p16.r, p16.hy + 0.55 * p16.r, z16 * 1.05]]),
    people: [{ ...X.who('me', p16, [[tCheck - 1, 'snore236', S16]], { clipBelow: p16.hy + p16.r * 0.95 }), front: true }], fore: [layer(BT, 'blanket'), light] });
  X.tops(tCheck, END, [maskOn(p16, 'snore236', S16, tCheck - 1), puff]);
  // ---------- plates: living details ----------
  regPlate(EN, (g, tl, v, so, t) => { const u = so.lab != null ? t - so.lab : 0; g.save(); g.beginPath(); g.rect(mx0, my0, mw, mh); g.clip(); g.fillStyle = '#081A2A'; g.fillRect(mx0, my0, mw, mh);
    g.lineWidth = mh * 0.03; g.strokeStyle = '#7CFFA0'; g.beginPath(); for (let i = 0; i <= 40; i++) { const x = mx0 + mw * i / 40, y = my0 + mh * (0.5 + 0.22 * sin(i * 0.9 + u * 6)); if (i === 0) g.moveTo(x, y); else g.lineTo(x, y); } g.stroke();
    const n = Math.floor(2 + u * 5); g.fillStyle = '#FF3A4A'; for (let i = 0; i < n; i++) g.fillRect(mx0 + mw * ((i * 0.137) % 1), my0 + mh * 0.12, mw * 0.03, mh * 0.76); g.restore(); glow(g, mx0 + mw / 2, my0 + mh / 2, mw, 'rgba(120,255,170,0.5)', 0.3); });
  regPlate(BA, (g, tl, v, so, t) => { (SE[BA] || []).forEach((f) => f());   // night in the window (the lit plate shows a day sky): navy, a moon, city lights
    g.save(); g.beginPath(); g.rect(1118, 506, 504, 776); g.clip(); g.fillStyle = '#16205A'; g.fillRect(1118, 506, 504, 776); g.fillStyle = '#FFF4C8'; g.beginPath(); g.arc(1300, 640, 46, 0, 7); g.fill(); glow(g, 1300, 640, 160, 'rgba(255,245,200,0.6)', 0.4);
    for (let i = 0; i < 60; i++) { g.fillStyle = i % 3 ? '#FFD86A' : '#8AE0FF'; g.fillRect(1130 + (i * 97) % 480, 900 + (i * 61) % 360, 10, 14); } g.restore(); const r = 0.42 * (pt(BA, 'clockR')[0] - clk[0]); g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = r * 0.12;   // the wall clock at 3:00
    g.beginPath(); g.moveTo(clk[0], clk[1]); g.lineTo(clk[0] + 0.5 * r, clk[1]); g.moveTo(clk[0], clk[1]); g.lineTo(clk[0] + 0.03 * r * sin(t), clk[1] - 0.75 * r); g.stroke(); g.restore(); });
  regPlate(CO, (g, tl, v, so, t) => { (SE[CO] || []).forEach((f) => f()); if (t >= tL7 && t < tL8) paper(g, t); });
  for (const a of [BT, BD, KE]) regPlate(a);
  // ---------- captions + sound ----------
  // W2n (boss c): over the roommate (V2) the caption sits ABOVE his head (y 330)
  X.caps({ em: ['snored', 'stopped', 'breathing.', 'roommate', 'pillow', 'stops.', 'throat', 'closes,', 'air', 'gasps,', 'chokes,', 'night,', 'never', 'remembers.', 'class', 'asleep', 'test.', 'hundreds', 'mask,', 'quiet', 'checking'], yAt: (t) => (t >= tCut1 - 0.01 && t < tL2 ? 330 : t >= tL8 - 0.05 && t < tBre8 + 0.05 ? 1720 : 1400) });
  X.sf(0.08, 'rattle', -16); X.sf(0.98, 'rattle', -16);   // W2j: no whoosh at the V1->V2 cut (it sits just before "Here's")
  X.sf(tWith + 0.2, 'rattle', -18); X.sf(tL4 - 0.1, 'whoosh', -12); X.sf(tGasp, 'gulp', -10); X.sf(tChoke, 'thump', -16); X.sf(tAnd5 + 0.3, 'rattle', -16);
  for (let i = 0; i < 3; i++) X.sf(tL6 + 0.1 + i * 0.35, 'tick', -16);
  X.sf(tL7 - 0.1, 'whoosh', -12); X.sf(tFalls + 0.45, 'thump', -14); X.sf(tL8 + 0.3, 'beep', -16); X.sf(tBre8 + 0.2, 'scan', -16); X.sf(tBre9, 'ding', -14);
  return X.done({ music: { t0: 0, t1: tCheck }, beds: [[0, tStop, 'room']] });
}
