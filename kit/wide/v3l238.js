// kit/wide/v3l238.js (W2z 12-18): s238 "What If You Blasted Music in Your Headphones", from spec-skeleton.js (U1) + the v3l237 / v3l242 / v3l243 patterns.
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s238-SHOTLIST.md. Real look: hero guyA (curly black hair) in a violet tee; little brother = kidA with the
// hero's skin + hair (family rule); doctor docB (female); strangers girlB + guyB (clearly different). Earbuds are drawn ON his ears (X.tops, from the head joint).
// Library sets only (kitchen, bath, street, bedroom, clinic). Boards + props in kit/lib/boards238.js. Every cut hangs on a word time (cloud take, exact words).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST, SKIN, HAIRC } from '../lib/real.js';
import { reach, shoulderOf, headOf, holdAt } from './people.js';
import * as BX from '../lib/boards238.js';
import { brushDraw } from '../lib/boards243.js';
const ANG = ['living_a_day', 'bath_m_night', 'street_c', 'street_b', 'street_a', 'kitchen_b_night', 'bed_teen_b_dark', 'bath_m', 'bed_teen_b', 'clinic_c', 'clinic_a', 'bed_kid_s', 'bed_teen_s'];
const X = await S0('s238-music-too-loud', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const R = 31;
CAST.hero = { ...REAL_CAST.guyA, kind: 'tee', top: '#8A4CF0', pants: '#2A2E5A' };   // never change skin for a gag
CAST.bro = { ...REAL_CAST.kidA, skin: REAL_CAST.guyA.skin, hair: 'curly', hairCol: REAL_CAST.guyA.hairCol, brow: REAL_CAST.guyA.hairCol, eye: REAL_CAST.guyA.eye, freckles: 0, kind: 'tee', top: '#FFB23A', pants: '#2A3E6A' };   // same skin + hair as the hero
CAST.doc = { ...REAL_CAST.girlD, kind: 'coat', top: '#F4F4F4', inner: '#2E9E6A', pants: '#30343C', shoe: '#2A2A2E', sole: '#4A4A50' };   // female doctor, clearly not the hero's look
CAST.st1 = { ...REAL_CAST.girlB, top: '#2FBF9F' };   // not the hero's violet
CAST.st2 = { ...REAL_CAST.guyB };
// ---- acts (arms from the shoulder; nothing crosses the eyes) ----
const beat = (t) => max(0, sin(t * 2 * PI * 1.9));
// jam238 {seated, dangle, walk, rate, low}: phone held at the chest in the front hand, the back thumb on it, the head bobs to the beat, a grin
ACTIONS.jam238 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: o.seated, dangle: o.dangle });
  if (o.walk) { const W = ACTIONS.walk(t, { rate: o.rate || 0.5 }); P.lF = W.lF; P.lB = W.lB; P.rx = W.rx; P.ry = W.ry; P.dx = W.dx; }
  const b = beat(t), S = shoulderOf(P), C = [S[0] + 34, S[1] + (o.low ? 52 : 34)]; holdAt(P, 'F', 'phone', C, 0.75); P.grips.push({ side: 'F', name: 'phone' });
  reach(P, 'B', [C[0] - 6, C[1] + 4], PI / 2); P.hB = 'point';
  P.head += 0.05 + 0.12 * b; P.lean += 0.03 * b; P.ex = o.ex || 'grin'; P.mouth = 0.15 + 0.15 * b; return P; };
// write238: seated at the table, the front hand writes (the pencil drawn by the spec), the back hand flat on the paper, the head bobs
ACTIONS.write238 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), b = beat(t), S = shoulderOf(P);
  reach(P, 'F', [S[0] + 46 + 7 * sin(t * 9), S[1] + 54 + 2 * sin(t * 18)], 0.3); P.hF = 'grip'; reach(P, 'B', [S[0] + 30, S[1] + 58], 0.3);
  P.head += 0.16 + 0.1 * b; P.lean += 0.06; P.ex = 'focus'; P.mouth = 0.1 * b; return P; };
// ears238 {seated, dangle, at}: the front hand comes up to the front ear (outside the eye zone), wince, a small head shake
ACTIONS.ears238 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: o.seated, dangle: o.dangle }), S = shoulderOf(P), Hd = headOf(P), k = ss((t - (o.at ?? 0.1)) / 0.3);
  reach(P, 'F', [lerp(S[0] + 22, Hd[0] + 1.02 * R, k), lerp(S[1] + 56, Hd[1] + 0.2 * R, k)], 0); P.hF = 'palm'; reach(P, 'B', [S[0] + 14, S[1] + 60], 0.2);
  P.head += 0.06 * k + 0.04 * sin(t * 11) * k; P.lean += 0.03 * sin(t * 3); P.ex = k > 0.4 ? 'pain' : 'worried'; P.mouth = 0.2 + 0.1 * abs(sin(t * 7)); return P; };
// brush238: at the sink, the toothbrush at his mouth (scrub), the head bobs (the earbuds are in)
ACTIONS.brush238 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), b = beat(t), sc = sin(t * 19); P.head += 0.08 * b; const Hd = headOf(P), S = shoulderOf(P);
  reach(P, 'F', [Hd[0] + 1.25 * R + 8 * sc, Hd[1] + 0.95 * R + 2 * sc], 0); P.hF = 'grip'; reach(P, 'B', [S[0] + 12, S[1] + 54], 0.2); P.ex = 'grin'; P.mouth = 0.3; return P; };
// stare238 {at, cover}: a stranger behind the car jerks back and stares; cover = the front hand to the front ear
ACTIONS.stare238 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss((t - (o.at ?? 0.2)) / 0.3);
  P.lean -= 0.08 * k; P.head -= 0.06 * k + 0.02 * sin(t * 3); P.ex = k > 0.4 ? (o.cover ? 'pain' : 'shocked') : 'calm'; P.mouth = 0.35 * k;
  if (o.cover) { const Hd = headOf(P); reach(P, 'F', [lerp(S[0] + 24, Hd[0] + 1.02 * R, k), lerp(S[1] + 56, Hd[1] + 0.2 * R, k)], 0); P.hF = 'palm'; } else reach(P, 'F', [S[0] + 20, S[1] + 60], 0.2);
  reach(P, 'B', [S[0] + 14, S[1] + 60], 0.2); return P; };
// talk238 {wagAt}: the doctor (seated) talks, palm out, then a slow finger wag in front of her chest (never over her face)
ACTIONS.talk238 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1 }), S = shoulderOf(P), k = ss((t - (o.wagAt ?? 99)) / 0.3), pd = ss((t - 0.05) / 0.3);
  const A = [S[0] + 54, S[1] + 34 + 6 * sin(t * 4)], W = [S[0] + 60 + 5 * k * sin(t * 10), S[1] + 8], Rr = [S[0] + 26, S[1] + 62];
  const T = k > 0 ? [lerp(A[0], W[0], k), lerp(A[1], W[1], k)] : [lerp(Rr[0], A[0], pd), lerp(Rr[1], A[1], pd)];
  reach(P, 'F', T, lerp(0.2, PI / 2, k)); P.hF = k > 0.5 ? 'point' : 'palm'; reach(P, 'B', [S[0] + 20, S[1] + 62], 0.2);
  P.mouth = 0.35 * max(0, sin(t * 11)); P.ex = o.ex || 'calm'; P.head += 0.04 * sin(t * 5); return P; };
// listen238: the patient on the exam table in the test headphones, hands on his knees, worried
ACTIONS.listen238 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1, swing: 0.03 }), S = shoulderOf(P); reach(P, 'F', [S[0] + 30, S[1] + 60], 0.3); reach(P, 'B', [S[0] + 22, S[1] + 62], 0.3);
  P.head += 0.05 * sin(t * 2.3); P.ex = 'worried'; for (const [a, e] of o.exAt || []) if (t >= a) P.ex = e; P.mouth = P.ex === 'shocked' ? 0.4 : 0.05; return P; };
// bang238: the little brother head-bangs on his bed, both fists pump at chest height
ACTIONS.bang238 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), b = max(0, sin(t * 2 * PI * 2.1)), S = shoulderOf(P);
  P.head += 0.05 + 0.22 * b; P.lean += 0.08 * b; reach(P, 'F', [S[0] + 44, S[1] + 26 - 14 * b], 0.6); P.hF = 'fist'; reach(P, 'B', [S[0] + 34, S[1] + 34 - 10 * b], 0.6); P.hB = 'fist';
  P.ex = 'grin'; P.mouth = 0.45 + 0.25 * b; return P; };
// glare238 {at}: on his bed, annoyed, he looks back at the wall (yawAt on the shot), both hands on the bed edge, a twitch on each bass hit
ACTIONS.glare238 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), b = max(0, sin(t * 2 * PI * 2.1)) ** 4, S = shoulderOf(P);
  reach(P, 'F', [S[0] + 26, S[1] + 62], 0.2); reach(P, 'B', [S[0] + 18, S[1] + 64], 0.2); P.head += 0.03 * b - 0.04; P.lean -= 0.03 * b; P.ex = 'determined'; P.mouth = 0.05; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
  // a joint WITH the walk travel (the engine adds P.dx * f * sc; X.jointAt does not)
  const JX = (p, act, o, t0, nm = 'Hd') => (t) => { const J = X.jointAt(p, act, t - t0, o, nm), d = (ACTIONS[act](t - t0, o).dx || 0) * p.f * p.sc; return [J[0] + d, J[1]]; };
  const HD = (p, act, o, t0) => (t) => X.jointAt(p, act, t - t0, o, 'Hd');
  // the ears on screen (real.js head: ears at +-26.5 design units, the back one moves in by 8 * |yaw|; the front one hides past yaw 0.6)
  const ears = (p, H, yaw = 0.15) => { const rh = p.rh || p.r, y = abs(yaw), f = p.f * (yaw < 0 ? -1 : 1), ey = H[1] + 0.097 * rh;
    return [[H[0] + f * (-26.5 + 8 * y) / 31 * rh, ey], y < 0.6 ? [H[0] + f * 26.5 / 31 * rh, ey] : null]; };
  const buds = (p, hd, yaw = 0.15, nt = 0) => (g, tl, v, t) => { const H = hd(t), Y = typeof yaw === 'function' ? yaw(tl) : yaw, rh = p.rh || p.r;
    for (const e of ears(p, H, Y)) if (e) { BX.earbud(g, e[0], e[1], rh, p.f); if (nt) BX.notes(g, e[0], e[1] - 0.2 * rh, rh / 70 * nt, t, 3, e[0] < H[0] ? -1 : 1, e[0] < H[0] ? 0 : 2); } };
  // ---- word times (exact cloud words) ----
  const c1 = w(1, 'and') - 0.05, c2 = w(1, "Here's") - 0.05, c3 = w(2, 'he') - 0.05, c4 = w(3, 'People') - 0.05, c5 = w(3, 'can') - 0.05, c6 = w(4, 'He') - 0.05;
  const c7 = w(4, 'then') - 0.05, c8 = w(5, 'Inside') - 0.05, c9 = w(5, 'catch') - 0.05, c10 = w(5, 'bending') - 0.05, c11 = w(6, 'One') - 0.05, c12 = w(6, 'to') - 0.05;
  const c13 = w(7, 'The') - 0.05, c14 = w(7, 'never') - 0.05, tGag = w(8, 'Now') - 0.05, c16 = w(8, 'next') - 0.05, c17 = w(8, 'banging') - 0.05;
  // ---------- V1 FRAME 0: the kitchen table (kitchen_b, lit): earbuds in, phone up, thumb on it, head bobbing hard, notes pour out of his ears ----------
  const LA = 'living_a_day', o1 = { seated: 1 }, q1 = seated(LA, 'couchHip', 'hero', 'jam238', o1), p1 = q1.p, z1 = X.headZ(p1, 420), T1 = -1;
  X.shot(LA, 0, c1, { label: '1 he blasts music in his earbuds (frame 0, the couch)', cam: X.KC(0, [[0, p1.hx + 0.2 * p1.r, p1.hy + (960 - 880) / z1, z1 * 0.96], [c1, p1.hx + 0.2 * p1.r, p1.hy + (960 - 880) / (z1 * 1.05), z1 * 1.05]]),
    people: [X.who('me', p1, [[T1, 'jam238', o1]])], fore: [layer(LA, 'table')] });
  X.tops(0, c1, [buds(p1, HD(p1, 'jam238', o1, T1), 0.15, 1.4)]);
  // ---------- V2 "and the ringing never stopped.": at the bathroom mirror at night (bath_m_night), the hand to his ear, wincing, a ringing line above him ----------
  const BN = 'bath_m_night', o2 = { at: 0.15 }, p2 = standOn(X, BN, 'mir', 'hero', 'ears238', o2, 1), z2 = X.headZ(p2, 430);
  X.whip(c1, { dx: 150 });
  X.shot(BN, c1, c2, { label: '2 the ringing never stopped (flash-forward, the mirror at night)', cam: X.KC(c1, [[c1, p2.hx, p2.hy + (960 - 880) / z2, z2 * 0.96], [c2, p2.hx, p2.hy + (960 - 880) / (z2 * 1.05), z2 * 1.05]]),
    people: [X.who('me', p2, [[c1, 'ears238', o2]])], fore: [layer(BN, 'vanity'), (g, tl, v, t) => BX.ringLine(g, p2.hx - 3.2 * p2.r, p2.hx + 3.2 * p2.r, p2.hy - 1.7 * p2.r, t, ss((t - c1 - 0.15) / 0.3), 0.25 * p2.r)] });
  // ---------- V3 "Here's why. On the walk to school,": he walks along the sidewalk, tracked, earbuds in, bobbing (street_c) ----------
  const SC = 'street_c', W3 = { walk: 1, rate: 0.45, low: 1 }, p3 = slide(standOn(X, SC, 'walk', 'hero', 'jam238', W3, -1), 430), z3 = X.headZ(p3, 400), T3 = c2 - 0.4;
  const hx3 = (t) => JX(p3, 'jam238', W3, T3)(t)[0];
  X.whip(c2, { dx: -150 });
  X.shot(SC, c2, c3, { label: '3 the walk to school (tracked)', cam: X.KC(c2, [[c2, hx3(c2) - 0.5 * p3.r, p3.hy + 1.8 * p3.r, z3 * 0.97], [c3, hx3(c3) - 0.5 * p3.r, p3.hy + 1.7 * p3.r, z3 * 1.04, (u) => u]]),
    people: [{ ...X.who('me', p3, [[T3, 'jam238', W3]]), yaw: 0.4 }] });
  X.tops(c2, c3, [buds(p3, JX(p3, 'jam238', W3, T3), 0.4, 1)]);
  // ---------- V4 [board] "he turns his earbuds all the way up.": the phone, the thumb drags the volume to MAX ----------
  X.whip(c3, { zoom: 0.16 });
  X.board(BX.phoneBoard, c3, c4, { label: '4 board: the volume bar all the way up', bg: '#3C8CF0', diagram: false, o: { upAt0: w(2, 'turns') - c3, upAt1: w(2, 'up') - c3 + 0.1 }, cam: X.KC(c3, [[c3, 540, 960, 1.0], [c4, 540, 940, 1.07]], false) });
  // ---------- V5 "People at the crosswalk": at the curb under the red hand, bobbing, notes leak out of his ears (street_b) ----------
  const SB = 'street_b', o5 = { low: 1 }, p5 = standOn(X, SB, 'curb', 'hero', 'jam238', o5, 1), z5 = X.headZ(p5, 430);
  X.whip(c4, { dx: 150 });
  X.shot(SB, c4, c5, { label: '5 at the crosswalk (bobbing)', cam: X.KC(c4, [[c4, p5.hx - 0.3 * p5.r, p5.hy + (960 - 1000) / z5, z5 * 0.97], [c5, p5.hx - 0.3 * p5.r, p5.hy + (960 - 1000) / (z5 * 1.05), z5 * 1.05]]),
    people: [X.who('me', p5, [[c4 - 1, 'jam238', o5]])] });
  X.tops(c4, c5, [buds(p5, HD(p5, 'jam238', o5, c4 - 1), 0.15, 1.6)]);
  // ---------- V6 "can hear every word.": two strangers behind the parked car turn and stare, one covers her ear, notes drift in (street_a) ----------
  const SA = 'street_a', o6a = { at: 0.15, cover: 1 }, o6b = { at: 0.3 }, pA = standOn(X, SA, 'hood', 'st1', 'stare238', o6a, -1), pB = slide(standOn(X, SA, 'hood', 'st2', 'stare238', o6b, -1), -2.3 * pA.r);   // run 3: s2 on the RIGHT touched the edge (the camera is clamped to the plate), so he stands LEFT of her
  const z6 = min(X.headZ(pA, 320), 1080 / (abs(pB.hx - pA.hx) + 6.2 * pA.r)), cx6 = (pA.hx + pB.hx) / 2,   // s2's head leans right (FACE-CUT run 1)
    cy6 = (pA.hy + pB.hy) / 2 + (960 - 800) / z6;
  X.whip(c5, { dx: -150 });
  X.shot(SA, c5, c6, { label: '6 strangers hear every word (they stare)', cam: X.KC(c5, [[c5, cx6, cy6, z6 * 0.97], [c6, cx6, cy6, z6 * 1.04]]),
    people: [{ ...X.who('s1', pA, [[c5, 'stare238', o6a]]), yaw: 0.45 }, { ...X.who('s2', pB, [[c5, 'stare238', o6b]]), yaw: 0.45 }], fore: [layer(SA, 'car'), (g, tl, v, t) => BX.notes(g, cx6 - 540 / z6 + 20, pA.hy - 1.5 * pA.r, pA.r / 60, t, 4, 1, 1)] });
  // ---------- V7 "He keeps going through his homework,": the kitchen table at night (kitchen_b_night), writing, earbuds in, bobbing ----------
  const KN = 'kitchen_b_night', q7 = seated(KN, 'seatHip', 'hero', 'write238', {}), p7 = q7.p, z7 = X.headZ(p7, 410), pap = pt(KN, 'plate');
  const pen7 = (g, tl, v, t) => { const h = X.jointAt(p7, 'write238', t - c6, q7.o, 'CF'); BX.pencil(g, h[0], h[1] + 0.1 * p7.r, p7.r / 30, 0.5 * p7.f); };
  X.whip(c6, { dx: 150 });
  X.shot(KN, c6, c7, { label: '7 homework at night, still blasting', cam: X.KC(c6, [[c6, p7.hx + 0.4 * p7.r, p7.hy + 1.35 * p7.r, z7 * 0.97], [c7, p7.hx + 0.4 * p7.r, p7.hy + 1.3 * p7.r, z7 * 1.04]]),
    people: [X.who('me', p7, [[c6, 'write238', q7.o]], { clipBelow: pt(KN, 'table')[1] + 40 })], fore: [layer(KN, 'mid'), (g, tl, v, t) => BX.paper(g, X.jointAt(p7, 'write238', 0, q7.o, 'CF')[0] - 0.3 * p7.r, pap[1] - 4, p7.r / 40, t, (t - c6) / 1.5), pen7] });
  X.tops(c6, c7, [buds(p7, HD(p7, 'write238', q7.o, c6), 0.15, 1.2)]);
  // ---------- V8 "then in bed.": asleep in bed at night (bed_teen_b_dark), earbuds still in, notes still pulse ----------
  const BD = 'bed_teen_b_dark', o8 = { ex: 'asleep' }, p8 = X.place(BD, 'lieHead', 'hero', 'bedHead', o8, 0.25, 1), z8 = X.headZ(p8, 420);
  X.whip(c7, { dx: -150 });
  X.shot(BD, c7, c8, { label: '8 then in bed (asleep, earbuds in)', cam: X.KC(c7, [[c7, p8.hx + 0.6 * p8.r, p8.hy + 0.9 * p8.r, z8 * 0.96], [c8, p8.hx + 0.6 * p8.r, p8.hy + 0.8 * p8.r, z8 * 1.04]]),
    people: [{ ...X.who('me', p8, [[c7 - 1, 'bedHead', o8]], { clipBelow: p8.hy + p8.r * 0.95 }), front: true }], fore: [layer(BD, 'blanket')] });
  X.tops(c7, c8, [buds(p8, HD(p8, 'bedHead', o8, c7 - 1), 0.15, 0.9)]);
  // ---------- V9 [board] "Inside his ear, tiny hairs that catch": the bright ear tunnel, waves roll in, the hairs sway ----------
  X.whip(c8, { zoom: 0.16 });
  X.board(BX.earBoard, c8, c9, { label: '9 board: tiny hairs catch sound (sway)', bg: '#F0507A', o: { mode: 'sway' }, cam: X.KC(c8, [[c8, 540, 960, 1.0], [c9, 540, 1000, 1.07]], false) });
  // ---------- V10 "sound start": the bathroom mirror (bath_m, day): brushing his teeth, earbuds still in, bobbing ----------
  const BM = 'bath_m', p10 = standOn(X, BM, 'mir', 'hero', 'brush238', {}, 1), z10 = X.headZ(p10, 430), sK = (p10.rh || p10.r) / 9;
  const brush10 = (g, tl, v, t) => { const c = X.jointAt(p10, 'brush238', t - c9, {}, 'CF'); g.save(); g.translate(c[0], c[1]); g.rotate(p10.f > 0 ? PI + 0.08 : 0.08); g.scale(sK, sK); brushDraw(g); g.restore(); };
  X.whip(c9, { dx: 150 });
  X.shot(BM, c9, c10, { label: '10 brushing his teeth, still blasting', cam: X.KC(c9, [[c9, p10.hx + 0.3 * p10.r, p10.hy + (960 - 860) / z10, z10 * 0.97], [c10, p10.hx + 0.3 * p10.r, p10.hy + (960 - 860) / (z10 * 1.05), z10 * 1.05]]),
    people: [X.who('me', p10, [[c9, 'brush238', {}]])], fore: [layer(BM, 'vanity')] });
  X.tops(c9, c10, [buds(p10, HD(p10, 'brush238', {}, c9), 0.15, 1.2), brush10]);
  X.key(c9, c10, 'brush', (t) => { const c = X.jointAt(p10, 'brush238', t - c9, {}, 'CF'); return [c[0] - 8 * sK, c[1] - 2 * sK, c[0] + 8 * sK, c[1] + 2 * sK]; });
  // ---------- V11 [board] "bending and breaking.": loud red waves bend the hairs flat; on 'breaking' they SNAP ----------
  X.whip(c10, { zoom: 0.16 });
  X.board(BX.earBoard, c10, c11, { label: '11 board: the hairs bend and break', bg: '#C0306A', o: { mode: 'snap', snapAt: w(5, 'breaking') - c10 }, cam: X.KC(c10, [[c10, 540, 1000, 1.04], [c11, 540, 1060, 1.12]], false) });
  // ---------- V12 "One morning, he wakes up": in bed, morning (bed_teen_b): his eyes snap open on 'wakes' ----------
  const BB = 'bed_teen_b', o12 = { exAt: [[0, 'asleep'], [w(6, 'wakes') - c11 + 0.05, 'shocked']] }, p12 = X.place(BB, 'lieHead', 'hero', 'bedHead', o12, 0.25, 1), z12 = X.headZ(p12, 420);
  X.whip(c11, { dx: -150 });
  X.shot(BB, c11, c12, { label: '12 one morning he wakes up (eyes snap open)', cam: X.KC(c11, [[c11, p12.hx + 0.6 * p12.r, p12.hy + 0.9 * p12.r, z12 * 0.96], [c12, p12.hx + 0.6 * p12.r, p12.hy + 0.8 * p12.r, z12 * 1.05]]),
    people: [{ ...X.who('me', p12, [[c11, 'bedHead', o12]], { clipBelow: p12.hy + p12.r * 0.95 }), front: true }], fore: [layer(BB, 'blanket')] });
  // ---------- V13 "to a high ringing that won't stop.": on the bed edge (bed_teen_a), the hand to his ear, wincing, the ringing line above ----------
  const o13 = { at: 0.1 }, p13 = standOn(X, BM, 'mir', 'hero', 'ears238', o13, 1), z13 = X.headZ(p13, 430);
  X.whip(c12, { dx: 150 });
  X.shot(BM, c12, c13, { label: "13 a high ringing that won't stop (the mirror, morning)", cam: X.KC(c12, [[c12, p13.hx - 0.3 * p13.r, p13.hy + (960 - 880) / z13, z13 * 0.96], [c13, p13.hx - 0.3 * p13.r, p13.hy + (960 - 880) / (z13 * 1.05), z13 * 1.05]]),
    people: [X.who('me', p13, [[c12, 'ears238', o13]])], fore: [layer(BM, 'vanity'), (g, tl, v, t) => BX.ringLine(g, p13.hx - 3.4 * p13.r, p13.hx + 3.6 * p13.r, p13.hy - 1.75 * p13.r, t, ss((t - w(6, 'ringing')) / 0.25), 0.25 * p13.r)] });
  // ---------- V14 "The doctor says those": the exam room two-shot (clinic_c): him on the table in test headphones, the doctor talks ----------
  const KC_ = 'clinic_c', q14 = seated(KC_, 'patHip', 'hero', 'listen238', { dangle: 1 }, 1), q14d = seated(KC_, 'docHip', 'doc', 'talk238', { dangle: 1 }, -1), pP = q14.p, pD = q14d.p;
  const z14 = X.headZ(pP, 290), cx14 = (pP.hx - pP.r + pD.hx + pD.r) / 2, cy14 = (pP.hy + pD.hy) / 2 + 1.0 * pP.r;
  X.whip(c13, { dx: -150 });
  X.shot(KC_, c13, c14, { label: '14 the doctor (hearing test headphones on him)', cam: X.KC(c13, [[c13, cx14, cy14, z14 * 0.97], [c14, cx14, cy14, z14 * 1.04]]),
    people: [X.who('me', pP, [[c13, 'listen238', q14.o]]), X.who('doc', pD, [[c13, 'talk238', q14d.o]])] });
  X.tops(c13, c14, [(g, tl, v, t) => { const H = X.jointAt(pP, 'listen238', t - c13, q14.o, 'Hd'); BX.cans(g, H[0], H[1], pP.rh || pP.r, 0); }]);
  // ---------- V15 "hairs never grow back.": the doctor medium (clinic_b) shakes her head, a slow finger wag ----------
  const KA = 'clinic_a', o15 = { dangle: 1, exAt: [[0, 'worried'], [0.2, 'shocked']] }, q15 = seated(KA, 'patHip', 'hero', 'listen238', o15, 1), p15 = q15.p, z15 = X.headZ(p15, 340);
  X.whip(c14, { dx: 150 });
  X.shot(KA, c14, tGag, { label: '15 they never grow back (his face drops)', cam: X.KC(c14, [[c14, p15.hx - 0.6 * p15.r, p15.hy + 2.0 * p15.r, z15 * 0.97], [tGag, p15.hx - 0.6 * p15.r, p15.hy + 1.95 * p15.r, z15 * 1.05]]),
    people: [X.who('me', p15, [[c14, 'listen238', q15.o]])] });
  X.tops(c14, tGag, [(g, tl, v, t) => { const H = X.jointAt(p15, 'listen238', t - c14, q15.o, 'Hd'); BX.cans(g, H[0], H[1], p15.rh || p15.r, 0); }]);
  // ---------- V16 THE GAG (hard cut, music stops): "Now his little brother blasts music": his room (bed_kid_s), head-banging next to a big speaker ----------
  const KS = 'bed_kid_s', q16 = sit(KS, { p: X.place(KS, 'seat', 'bro', 'bang238', { seated: 1 }, 0.25, 1, { by: 'hip' }), act: 'bang238', o: { seated: 1 } }), p16 = q16.p, z16 = X.headZ(p16, 380), seatY = pt(KS, 'seat')[1];
  const spk = [p16.hx - 1.85 * p16.r, seatY - 0.2 * p16.r], sS = p16.r / 42;
  X.shot(KS, tGag, c16, { label: '16 gag: his little brother blasts music (speaker)', cam: X.KC(tGag, [[tGag, p16.hx - 0.85 * p16.r, p16.hy + 1.6 * p16.r, z16 * 0.97], [c16, p16.hx - 0.85 * p16.r, p16.hy + 1.55 * p16.r, z16 * 1.04]]),
    people: [X.who('kid', p16, [[tGag, 'bang238', q16.o]])], fore: [(g, tl, v, t) => { BX.speaker(g, spk[0], spk[1], sS, t); BX.notes(g, spk[0] - 20 * sS, spk[1] - 100 * sS, sS * 1.3, t, 5, -1, 0); }] });
  X.key(tGag, c16, 'speaker', () => [spk[0] - 40 * sS, spk[1] - 100 * sS, spk[0] + 40 * sS, spk[1] + 8 * sS]);
  // ---------- V17 "next door, and he's the one": his own bed (bed_teen_s), the wall behind him shakes with notes, he glares back at it ----------
  const TS = 'bed_teen_s', q17 = sit(TS, { p: X.place(TS, 'seat', 'hero', 'glare238', { seated: 1 }, 0.25, 1, { by: 'hip' }), act: 'glare238', o: { seated: 1 } }), p17 = q17.p, z17 = X.headZ(p17, 400);
  X.whip(c16, { dx: 150 });
  X.shot(TS, c16, c17, { label: "17 next door: now HE glares at the wall", cam: X.KC(c16, [[c16, p17.hx + 0.6 * p17.r, p17.hy + 1.5 * p17.r, z17 * 0.97], [c17, p17.hx + 0.6 * p17.r, p17.hy + 1.45 * p17.r, z17 * 1.05]]),
    people: [{ ...X.who('me', p17, [[c16, 'glare238', q17.o]]), yawAt: (tl) => lerp(0.2, -0.8, ss((tl - 0.1) / 0.35)) }],
    fore: [(g, tl, v, t) => { BX.notes(g, p17.hx - 3.2 * p17.r, p17.hy - 0.2 * p17.r, p17.r / 50, t, 5, 1, 1); for (let i = 0; i < 3; i++) { const k = ((t * 2.1 + i / 3) % 1); g.strokeStyle = `rgba(255,255,255,${0.45 * (1 - k)})`; g.lineWidth = 6; g.beginPath(); g.arc(p17.hx - 4.2 * p17.r, p17.hy - 0.4 * p17.r, (1 + 2.5 * k) * p17.r, -0.7, 0.7); g.stroke(); } }] });
  for (const b of [0.1, 0.58, 1.06]) X.shake(c16 + b, 8, 0.18);
  // ---------- V18 [board] "banging on the wall.": his fist pounds the wall (contact rings, the poster jumps) ----------
  X.board(BX.wallBoard, c17, END, { label: '18 gag: he bangs on the wall', diagram: false, o: { hits: [w(8, 'banging') - c17 + 0.02, w(8, 'on') - c17 + 0.02, w(8, 'wall') - c17 + 0.04, w(8, 'wall') - c17 + 0.5] }, cam: X.KC(c17, [[c17, 540, 1000, 1.0], [END, 540, 980, 1.06]], false) });
  // ---------- plates: seats ----------
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed is automatic) ----------
  X.caps({ em: ['blasted', 'music', 'ringing', 'school', 'all', 'up', 'crosswalk', 'every', 'homework', 'bed', 'ear', 'tiny', 'hairs', 'breaking', 'morning', 'high', 'doctor', 'never', 'brother', 'blasts', 'banging', 'wall'], yAt: () => 1400 });
  X.sf(0.1, 'thump', -18); X.sf(0.62, 'thump', -18); X.sf(1.14, 'thump', -18);
  X.sf(c1 - 0.1, 'whoosh', -12); X.sf(c1 + 0.2, 'beep', -16);
  X.sf(w(2, 'all') + 0.1, 'tick', -16); X.sf(w(2, 'up') + 0.1, 'pop', -12); X.sf(c4 - 0.1, 'whoosh', -12); X.sf(c5 + 0.25, 'sting', -18);
  X.sf(c7 - 0.1, 'whoosh', -12); X.sf(c8 - 0.1, 'whoosh', -10); X.sf(c9 + 0.2, 'thump', -18); X.sf(w(5, 'breaking') + 0.03, 'crack', -8); X.sf(w(5, 'breaking') + 0.06, 'lowhit', -12);
  X.sf(c11 - 0.1, 'whoosh', -12); X.sf(w(6, 'wakes') + 0.05, 'sting', -16); X.sf(w(6, 'ringing') + 0.02, 'beep', -14); X.sf(c13 - 0.1, 'whoosh', -12);
  X.sf(tGag, 'lowhit', -8); for (let i = 0; i < 4; i++) X.sf(tGag + 0.3 + i * 0.48, 'thump', -14); X.sf(c16 + 0.1, 'thump', -16); X.sf(c16 + 0.58, 'thump', -16);
  for (const h of [w(8, 'banging') + 0.02, w(8, 'on') + 0.02, w(8, 'wall') + 0.04, w(8, 'wall') + 0.5]) X.sf(h, 'thump', -6);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c13, tGag, 'ward']] });
}
