// kit/wide/v3l237.js (W2h 12-18): s237 "What If You Coughed So Hard You Broke a Rib". From spec-skeleton.js (U1) + the v3l206p / v3l235 / v3l216 patterns.
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s237-SHOTLIST.md. Real look (guyA: curly black hair) in a blue tee, the same skin in every view.
// The cough never goes into the elbow: the near hand goes to his SIDE (ribs), never over the face. Library sets only; orbit living_orb.
// Boards + props in kit/lib/boards237.js. Every cut hangs on a word time (cloud take, exact words). Every prop is held by a hand or rests on something.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carSeat, standOn, quad, onQuad, clockHands, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, holdAt } from './people.js';
import * as B from '../lib/boards237.js';
const ANG = ['bed_teen_a', 'clinic_d', 'kitchen_b', 'bed_teen_b', 'living_orb', 'class_a', 'class_b', 'bath_m', 'street_b', 'bed_teen_a_dark', 'bed_teen_b_dark', 'clinic_w', 'clinic_b', 'clinic_a', 'living_a'];
const X = await S0('s237-coughed-broke-rib', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const fr = (x) => ((x % 1) + 1) % 1;
CAST.hero = { ...REAL_CAST.guyA, kind: 'tee', top: '#2F7FD8', pants: '#2A2E3A' };
CAST.mate = { ...REAL_CAST.girlA };
CAST.doc = { ...REAL_CAST.docB };
// ---- acts (hands come from the shoulder; the near hand goes to his side = the ribs; nothing crosses the face) ----
const pulse = (t, cs, d = 0.42) => { let k = 0; for (const c of cs) { const q = t - c; if (q > 0 && q < d) k = max(k, sin(q / d * PI)); } return k; };
const ribT = (P) => { const S = shoulderOf(P), l = P.lean; return [P.rx + 0.62 * (S[0] - P.rx) + 15 * cos(l), P.ry + 0.62 * (S[1] - P.ry) + 15 * sin(l)]; };
// cough237 {c: [spasm times], big, handAt, seated, dangle, ex}: each spasm throws him forward, the head drops, the mouth opens; the near hand on his side
ACTIONS.cough237 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: o.seated, dangle: o.dangle }), k = pulse(t, o.c || []), bg = o.big != null ? pulse(t, [o.big], 0.6) : 0, K = max(k, bg);
  P.lean += 0.3 * k + 0.45 * bg + 0.03 * sin(t * 5); P.head += 0.22 * K; P.ry += 5 * K; P.rx += 3 * bg * sin(t * 30); P.mouth = 0.2 + 0.75 * K; P.ex = K > 0.2 ? 'pain' : (o.ex || 'tired');
  const S = shoulderOf(P), R = ribT(P), h = o.handAt == null ? 1 : ss((t - o.handAt) / 0.3); reach(P, 'F', [lerp(S[0] + 24, R[0], h), lerp(S[1] + 62, R[1], h)], 1.1); P.hF = 'palm';
  reach(P, 'B', [S[0] + 16, S[1] + 64], 0.2); return P; };
// achoo237 {at}: at the table, ah-ah (head back) then CHOO forward; both hands rest on the table
ACTIONS.achoo237 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), at = o.at ?? 0.7, ah = ss((t - at + 0.6) / 0.5) * (1 - ss((t - at) / 0.06)), hit = max(0, sin(cl((t - at) / 0.4) * PI));
  P.head -= 0.3 * ah - 0.4 * hit; P.lean += -0.06 * ah + 0.26 * hit + 0.03 * sin(t * 4); P.mouth = 0.5 * ah + 0.8 * hit; P.ex = t < at ? 'worried' : t < at + 0.45 ? 'pain' : 'tired';
  const S = shoulderOf(P); reach(P, 'F', [S[0] + 44, S[1] + 52 - 6 * hit], 0.3); reach(P, 'B', [S[0] + 30, S[1] + 56], 0.3); return P; };
// breath237 {at}: standing, a deep breath in (chest up) ... then the wince: hunch, the hand flies to his side, a tremble
ACTIONS.breath237 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), at = o.at ?? 0.3, b = ss((t - at) / 0.45) * (1 - ss((t - at - 0.5) / 0.15)), wv = ss((t - at - 0.5) / 0.15), tr = wv * sin(t * 26);
  P.lean += -0.07 * b + 0.3 * wv + 0.02 * tr; P.head += -0.14 * b + 0.18 * wv; P.ry += -4 * b + 4 * wv; P.mouth = 0.35 * b + 0.3 * wv; P.ex = wv > 0.3 ? 'pain' : b > 0.3 ? 'focus' : 'worried';
  const S = shoulderOf(P), R = ribT(P), h = max(wv, 0.25); reach(P, 'F', [lerp(S[0] + 20, R[0], h), lerp(S[1] + 64, R[1], h)], 1.1); P.hF = 'palm'; reach(P, 'B', [S[0] + 14, S[1] + 64], 0.2); return P; };
// roll237 {at}: lying, he tries to roll over (the head + body turn) ... and freezes in pain (a shake), back down
ACTIONS.roll237 = (t, o = {}) => { const at = o.at ?? 0.3, P = ACTIONS.bedHead(t, { ex: 'tired', shake: [[at + 0.3, at + 1.5, 1]], shakeEx: 'pain' }), k = ss((t - at) / 0.3) * (1 - 0.6 * ss((t - at - 0.35) / 0.4));
  P.head += 0.35 * k; P.rx += 10 * k; if (t > at) P.ex = 'pain'; P.mouth = max(P.mouth || 0, 0.4 * k); return P; };
// nod237 {lockAt}: on the exam table he nods, lips pressed, the near hand on his ribs; at lockAt he freezes, eyes wide (don't laugh)
ACTIONS.nod237 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1, swing: 0.04 }), lk = ss((t - (o.lockAt ?? 99)) / 0.2), n = max(0, sin(t * 7)) * (1 - 0.8 * lk);
  P.head += 0.13 * n + 0.04 * lk; P.mouth = 0; P.ex = lk > 0.5 ? 'scared' : 'worried'; P.lean += 0.03 * sin(t * 3) + 0.03 * lk * sin(t * 24);
  const S = shoulderOf(P); reach(P, 'F', ribT(P), 1.1); P.hF = 'palm'; reach(P, 'B', [S[0] + 26, S[1] + 62], 0.2); return P; };
// talk237 {wagAt}: the doctor (seated) talks, palm out (rest), then the finger wags in front of her (never over her face)
ACTIONS.talk237 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1 }), S = shoulderOf(P), k = ss((t - (o.wagAt ?? 0.8)) / 0.3), pd = ss((t - 0.05) / 0.3);
  const A = [S[0] + 54, S[1] + 34 + 6 * sin(t * 4)], W = [S[0] + 62 + 4 * k * sin(t * 13), S[1] - 6 + 9 * k * sin(t * 13)], R = [S[0] + 26, S[1] + 62];
  const T = k > 0 ? [lerp(A[0], W[0], k), lerp(A[1], W[1], k)] : [lerp(R[0], A[0], pd), lerp(R[1], A[1], pd)];
  reach(P, 'F', T, lerp(0.2, PI / 2 + 0.05, k)); P.hF = k > 0.5 ? 'point' : 'palm'; reach(P, 'B', [S[0] + 20, S[1] + 62], 0.2);
  P.mouth = 0.35 * max(0, sin(t * 11)); P.ex = k > 0.5 ? 'determined' : 'calm'; P.head += 0.04 * sin(t * 5); return P; };
// stare237 {at}: a classmate at her desk jerks back and stares (the head turn = yawAt on the shot)
ACTIONS.stare237 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), k = ss((t - (o.at ?? 0.2)) / 0.35); P.lean -= 0.1 * k; P.head -= 0.06 * k + 0.03 * sin(t * 3); P.ex = k > 0.4 ? 'shocked' : 'calm'; P.mouth = 0.4 * k;
  const S = shoulderOf(P); reach(P, 'F', [S[0] + 30, S[1] + 56], 0.3); reach(P, 'B', [S[0] + 22, S[1] + 58], 0.3); return P; };
// laugh237 {at}: on the couch, the phone in his near hand at chest height; he cracks up (shoulders shake) ... OW (hunch, wince) ... laughs again
ACTIONS.laugh237 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), L = ss((t - (o.at ?? 0.25)) / 0.2), ow = fr(t / 0.75) > 0.55 ? 1 : 0;
  P.ry -= 4 * L * abs(sin(t * 15)); P.lean += 0.05 * L * sin(t * 15) + 0.14 * L * ow; P.head += -0.1 * L * (1 - ow) + 0.12 * ow * L + 0.2 * (1 - L);
  P.mouth = L * (ow ? 0.35 : 0.75); P.ex = L < 0.5 ? 'focus' : ow ? 'pain' : 'grin';
  const S = shoulderOf(P); holdAt(P, 'F', 'phone', [S[0] + 34, S[1] + 36], 0.75); P.grips.push({ side: 'F', name: 'phone' }); reach(P, 'B', [S[0] + 20, S[1] + 62], 0.2); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const puffAt = (p, act, o, t0, cs) => (g, tl, v, t) => { try { const H = X.jointAt(p, act, t - t0, o, 'Hd'); B.puff(g, H[0] + p.f * 0.95 * p.r, H[1] + 0.45 * p.r, p.f, p.r / 60, pulse(t - t0, cs)); } catch (e) { /* no head joint: no puff */ } };
  // ---- word times (exact cloud words) ----
  const c1 = w(1, 'broke') - 0.05, c2 = w(1, "Here's") - 0.05, c3 = w(2, 'He') - 0.05, c4 = w(2, 'and') - 0.05, c5 = w(3, 'he') - 0.05, c6 = w(3, 'that') - 0.05, c7 = w(4, 'Then') - 0.05;
  const c8 = w(4, 'and') - 0.05, c9 = w(5, 'Every') - 0.05, c10 = w(5, 'like') - 0.05, c11 = w(6, 'That') - 0.05, c12 = w(6, 'roll') - 0.05, c13 = w(7, 'At') - 0.05;
  const c14 = w(7, 'shows') - 0.05, c15 = w(8, 'The') - 0.05, c16 = w(8, 'and') - 0.05, tGag = w(9, 'His') - 0.05, c18 = w(9, 'sending') - 0.05;
  // ---------- V1 FRAME 0: the bedroom (bed_teen_a, morning): on the bed edge he coughs and coughs, doubled over, the near hand on his side ----------
  const BT = 'bed_teen_a', C1 = [0.0, 0.42, 0.9, 1.35], o1 = { c: C1, seated: 1 }, q1 = seated(BT, X.proj(BT, [-0.3, 0.54, -1.08]), 'hero', 'cough237', o1, 1), p1 = q1.p, z1 = X.headZ(p1, 400);
  X.shot(BT, 0, c1, { label: '1 he coughs so hard (bed edge)', cam: X.KC(0, [[0, p1.hx + 0.5 * p1.r, p1.hy + 1.3 * p1.r, z1 * 0.96], [c1, p1.hx + 0.45 * p1.r, p1.hy + 1.25 * p1.r, z1 * 1.04]]),
    people: [X.who('me', p1, [[0, 'cough237', o1]])], fore: [layer(BT, 'mid'), puffAt(p1, 'cough237', o1, 0, C1)] });
  // ---------- V2 "broke a rib." flash-forward: lying on the exam table (clinic_d), gasping, holding still in pain ----------
  const KD = 'clinic_d', o2 = { ex: 'pain', shake: [[0.15, 0.75, 1]], shakeEx: 'pain' }, p2 = X.place(KD, 'lieHead', 'hero', 'bedHead', o2, 0.25, 1), z2 = X.headZ(p2, 360);
  X.whip(c1, { dx: 150 });
  X.shot(KD, c1, c2, { label: '2 broke a rib (flash-forward: the exam table)', cam: X.KC(c1, [[c1, p2.hx + 0.9 * p2.r, p2.hy + 0.6 * p2.r, z2 * 0.97], [c2, p2.hx + 0.9 * p2.r, p2.hy + 0.55 * p2.r, z2 * 1.04]]),
    people: [{ ...X.who('me', p2, [[c1 - 0.2, 'bedHead', o2]], { clipBelow: pt(KD, 'drapeTop')[1] }), front: true }], fore: [layer(KD, 'sheet'), (g, tl, v, t) => B.sweatDrops(g, p2.hx, p2.hy, p2.rh, t, 2)] });
  // ---------- V3 "Here's what happened." the kitchen table: ah-ah-CHOO, a tissue box on the table (no SFX on Here's) ----------
  const KB = 'kitchen_b', o3 = { at: 0.65 }, q3 = seated(KB, 'seatHip', 'hero', 'achoo237', o3), p3 = q3.p, z3 = X.headZ(p3, 400), sB = p3.r / 105, box = [p3.hx + 1.55 * p3.r, pt(KB, 'plate')[1] + 8];
  X.whip(c2, { dx: -150 });
  X.shot(KB, c2, c3, { label: '3 it starts with a cold (a sneeze at breakfast)', cam: X.KC(c2, [[c2, (p3.hx + box[0]) / 2, p3.hy + 1.5 * p3.r, z3 * 0.97], [c3, (p3.hx + box[0]) / 2 + 0.1 * p3.r, p3.hy + 1.45 * p3.r, z3 * 1.04]]),
    people: [X.who('me', p3, [[c2, 'achoo237', o3]])], fore: [layer(KB, 'mid'), (g, tl, v, t) => { B.tissueBox(g, box[0], box[1], sB * 1.2, t); B.tissues(g, box[0] - 2.4 * p3.r, box[1], sB, 2); }] });
  X.key(c2, c3, 'box', () => [box[0] - 90 * sB, box[1] - 190 * sB, box[0] + 90 * sB, box[1] + 6]);
  // ---------- V4 "He catches a bad cold," in bed (bed_teen_b): sweating, coughing under the blanket, tissues on the blanket ----------
  const BL = 'bed_teen_b', o4 = { ex: 'tired', shake: [[0.35, 0.75, 0.8], [0.95, 1.25, 0.8]], shakeEx: 'pain' }, p4 = X.place(BL, 'lieHead', 'hero', 'bedHead', o4, 0.25, 1), z4 = X.headZ(p4, 420), cl4 = p4.hy + p4.r * 0.95;
  X.whip(c3, { dx: 150 });
  X.shot(BL, c3, c4, { label: '4 a bad cold (in bed, sweating)', cam: X.KC(c3, [[c3, p4.hx + 0.6 * p4.r, p4.hy + 0.9 * p4.r, z4 * 0.96], [c4, p4.hx + 0.6 * p4.r, p4.hy + 0.8 * p4.r, z4 * 1.04]]),
    people: [{ ...X.who('me', p4, [[c3, 'bedHead', o4]], { clipBelow: cl4 }), front: true }], fore: [layer(BL, 'blanket'), (g, tl, v, t) => { B.sweatDrops(g, p4.hx, p4.hy, p4.rh, t, 3); B.tissues(g, p4.hx + 1.7 * p4.r, cl4 + 0.25 * p4.r, p4.r / 90, 3); }] });
  // ---------- V5 ORBIT "and the cough won't quit. Three weeks later,": the couch, coughing on and on; the camera travels 56 deg around him ----------
  const LO = 'living_orb', OR = X.orbit(LO, c4, c5, { yaw0: 0.15 }), C5 = [0.15, 0.6, 1.05, 1.5, 1.95], o5 = { c: C5 }, q5 = seated(LO, 'couchHip2', 'hero', 'cough237', o5), p5 = q5.p, z5 = X.headZ(p5, 400);
  X.whip(c4, { dx: -150 });
  X.shot(LO, c4, c5, { label: "5 orbit: the cough won't quit (weeks on the couch)", so: OR.so, cam: X.KC(c4, [[c4, p5.hx + 0.3 * p5.r, p5.hy + 1.6 * p5.r, z5 * 0.96], [c5, p5.hx + 0.4 * p5.r, p5.hy + 1.7 * p5.r, z5 * 1.02]]),
    people: [{ ...X.who('me', p5, [[c4, 'cough237', q5.o]], { clipBelow: p5.hy + 3.2 * p5.r }), yawAt: OR.yawAt }] });
  // ---------- V6 "he coughs so hard in class": at his desk (class_a), a huge cough ----------
  const desk = (ang, key = 'head', y) => { const m = ppm(ang, key); return [pt(ang, key)[0], (y ?? pt(ang, 'deskTop')[1]) - 0.4 * m, m]; };
  const CA = 'class_a', C6 = [w(3, 'coughs') - c5, w(3, 'hard') - c5 + 0.05, w(3, 'class') - c5 + 0.1], o6 = { c: C6, seated: 1 }, p6 = X.place(CA, desk(CA), 'hero', 'cough237', o6, 0.25, 1), z6 = X.headZ(p6, 380), clip6 = pt(CA, 'deskTop')[1] + 30;
  (SE[CA] = SE[CA] || []).push(carSeat(X, { p: p6, act: 'cough237', o: o6 }));
  X.whip(c5, { dx: 150 });
  X.shot(CA, c5, c6, { label: '6 he coughs so hard in class', cam: X.KC(c5, [[c5, p6.hx + 0.3 * p6.r, p6.hy + 140 / z6, z6 * 0.97], [c6, p6.hx + 0.25 * p6.r, p6.hy + 140 / (z6 * 1.05), z6 * 1.05]]),
    people: [X.who('me', p6, [[c5, 'cough237', o6]], { clipBelow: clip6 })], fore: [layer(CA, 'mid'), puffAt(p6, 'cough237', o6, c5, C6)] });
  // ---------- V7 "that everyone turns.": a classmate (girlA, class_b desk headL) jerks back and turns to stare at him (he is off to her right) ----------
  const CB = 'class_b', mL = ppm(CB, 'headL'), dkL = pt(CB, 'headL')[1] + (pt(CB, 'deskTop')[1] - pt(CB, 'head')[1]) * mL / ppm(CB, 'head'), o7 = { at: 0.2 };
  const p7 = X.place(CB, [pt(CB, 'headL')[0], dkL - 0.4 * mL, mL], 'mate', 'stare237', o7, 0.25, 1), z7 = X.headZ(p7, 400); (SE[CB] = SE[CB] || []).push(carSeat(X, { p: p7, act: 'stare237', o: o7 }));
  X.whip(c6, { dx: -150 });
  X.shot(CB, c6, c7, { label: '7 everyone turns (a classmate stares)', cam: X.KC(c6, [[c6, p7.hx + 0.2 * p7.r, p7.hy + 140 / z7, z7 * 0.97], [c7, p7.hx + 0.25 * p7.r, p7.hy + 140 / (z7 * 1.05), z7 * 1.05]]),
    people: [{ ...X.who('mate', p7, [[c6, 'stare237', o7]], { clipBelow: dkL + 30 * mL / ppm(CB, 'head') }), yawAt: (tl) => lerp(-0.9, 0.9, ss((tl - 0.15) / 0.35)) }], fore: [layer(CB, 'mid')] });
  // ---------- V8 "Then one giant cough,": at the bathroom sink (bath_m), the giant cough throws him forward ----------
  const BM = 'bath_m', o8 = { c: [0.05], big: w(4, 'cough') - c7 - 0.1, handAt: w(4, 'cough') - c7 + 0.15 }, p8 = standOn(X, BM, 'mir', 'hero', 'cough237', o8, 1), z8 = X.headZ(p8, 440);
  X.whip(c7, { dx: 150 });
  X.shot(BM, c7, c8, { label: '8 one giant cough (bathroom mirror)', cam: X.KC(c7, [[c7, p8.hx, p8.hy + (960 - 860) / z8, z8 * 0.97], [c8, p8.hx, p8.hy + (960 - 860) / (z8 * 1.05), z8 * 1.05]]),
    people: [X.who('me', p8, [[c7, 'cough237', o8]])], fore: [layer(BM, 'vanity'), puffAt(p8, 'cough237', o8, c7, [o8.big])] });
  // ---------- V9 [board] "and he feels a pop in his side.": inside his chest, a rib bends ... SNAPS ----------
  X.whip(c8, { zoom: 0.16 });
  X.board(B.chestBoard, c8, c9, { label: '9 board: a rib snaps (pop)', bg: '#C23A55', o: { popAt: w(4, 'pop') - c8 + 0.03 }, cam: X.KC(c8, [[c8, 540, 960, 1.0], [c9, 540, 990, 1.07]], false) });
  // ---------- V10 "Every breath now feels": the street curb (street_b), a deep breath in ... the wince, the hand to his side ----------
  const SB = 'street_b', o10 = { at: w(5, 'breath') - c9 - 0.25 }, p10 = standOn(X, SB, 'curb', 'hero', 'breath237', o10, 1), z10 = X.headZ(p10, 440);
  X.whip(c9, { dx: -150 });
  X.shot(SB, c9, c10, { label: '10 every breath hurts (the street)', cam: X.KC(c9, [[c9, p10.hx - 0.3 * p10.r, p10.hy + (960 - 1000) / z10, z10 * 0.97], [c10, p10.hx - 0.3 * p10.r, p10.hy + (960 - 1000) / (z10 * 1.05), z10 * 1.05]]),
    people: [X.who('me', p10, [[c9, 'breath237', o10]])] });
  // ---------- V11 [board] "like a knife in his ribs.": a window into his side, each breath presses the crack: red pain bolts ----------
  X.whip(c10, { zoom: 0.16 });
  X.board(B.stabBoard, c10, c11, { label: '11 board: every breath presses the crack', bg: '#0E2A5A', o: { top: CAST.hero.top, skin: CAST.hero.skin, hair: CAST.hero.hairCol }, cam: X.KC(c10, [[c10, 540, 960, 1.0], [c11, 540, 940, 1.06]], false) });
  // ---------- V12 "That night, he can't even": insert on the bedroom wall clock (bed_teen_a_dark), the hands spin to 2 AM ----------
  const BD = 'bed_teen_a_dark', CK = pt(BD, 'clock'), Rc = 0.16 * ppm(BD, 'clock'), zC = 1.7, cyC = max(CK[1] + 160, 960 / zC + 8);
  X.whip(c11, { dx: 150 });
  X.shot(BD, c11, c12, { label: '12 that night (the wall clock spins to 2 AM)', so: { pov: true }, cam: X.KC(c11, [[c11, CK[0], cyC, zC], [c12, CK[0], cyC - 20, zC * 1.05]]),
    fore: [(g, tl, v, t) => { g.fillStyle = INK; g.beginPath(); g.arc(CK[0], CK[1], Rc + 14, 0, 7); g.fill(); g.fillStyle = '#F4F0FF'; g.beginPath(); g.arc(CK[0], CK[1], Rc, 0, 7); g.fill();
      glow(g, CK[0], CK[1], Rc * 1.6, 'rgba(160,190,255,0.5)', 0.35); clockHands(g, CK, Rc, 23 * 60 + 180 * ss((t - c11) / (c12 - c11))); }] });
  X.key(c11, c12, 'clock', () => [CK[0] - Rc - 14, CK[1] - Rc - 14, CK[0] + Rc + 14, CK[1] + Rc + 14]);
  // ---------- V13 "roll over in bed.": lying in the dark (bed_teen_b_dark), he tries to roll ... and freezes in pain ----------
  const BLD = 'bed_teen_b_dark', o13 = { at: w(6, 'roll') - c12 - 0.05 }, p13 = X.place(BLD, 'lieHead', 'hero', 'roll237', o13, 0.25, 1), z13 = X.headZ(p13, 420);
  X.whip(c12, { dx: -150 });
  X.shot(BLD, c12, c13, { label: "13 he can't roll over in bed", cam: X.KC(c12, [[c12, p13.hx + 0.6 * p13.r, p13.hy + 0.9 * p13.r, z13 * 0.96], [c13, p13.hx + 0.6 * p13.r, p13.hy + 0.8 * p13.r, z13 * 1.04]]),
    people: [{ ...X.who('me', p13, [[c12, 'roll237', o13]], { clipBelow: p13.hy + p13.r * 0.95 }), front: true }], fore: [layer(BLD, 'blanket'), (g, tl, v, t) => B.sweatDrops(g, p13.hx, p13.hy, p13.rh, t, 2)] });
  // ---------- V14 "At the clinic, the X-ray": the exam room wide (clinic_w): him on the table, the doctor, the film on the lightbox ----------
  const KW = 'clinic_w', o14 = { seated: 1, dangle: 1, swing: 0.04 }, q14 = seated(KW, 'patHip', 'hero', 'nod237', o14, 1), q14d = seated(KW, 'docHip', 'doc', 'talk237', { dangle: 1, wagAt: 99 }, -1);
  const pW = q14.p, pWd = q14d.p, x0 = pt(KW, 'roll')[0] - 40, x1 = pWd.hx + 1.3 * pWd.r, zW = 1040 / (x1 - x0), cyW = (pW.hy + pWd.hy) / 2 + 140 / zW;
  const film = (ang, k) => (g, tl, v, t) => onQuad(g, quad(ang, 'xray'), (gg) => { gg.scale(1 / 500, 1 / 450); B.xrayFilm(gg, 500, 450, t, typeof k === 'function' ? k(t) : k); });
  X.whip(c13, { dx: 150 });
  X.shot(KW, c13, c14, { label: '14 at the clinic (the wide)', cam: X.KC(c13, [[c13, (x0 + x1) / 2, cyW, zW * 0.98], [c14, (x0 + x1) / 2, cyW, zW * 1.03]]),
    people: [X.who('me', pW, [[c13, 'nod237', q14.o]]), X.who('doc', pWd, [[c13, 'talk237', q14d.o]])] });
  // ---------- V15 [board] "shows a crack in one of his ribs.": the X-ray film, a red circle around the crack ----------
  X.whip(c14, { zoom: 0.16 });
  X.board(B.xrayBoard, c14, c15, { label: '15 board: the X-ray shows the crack', bg: '#5A4AC8', o: { circleAt: w(7, 'crack') - c14 - 0.05 }, cam: X.KC(c14, [[c14, 540, 960, 1.0], [c15, 540, 1000, 1.08]], false) });
  // ---------- V16 "The doctor tells him to rest,": the doctor medium (clinic_b), talking, then the finger wag; the film with the red circle behind her ----------
  const K2 = 'clinic_b', o16 = { dangle: 1, wagAt: w(8, 'rest') - c15 - 0.2 }, q16 = seated(K2, 'docHip', 'doc', 'talk237', o16, -1), p16 = q16.p, z16 = X.headZ(p16, 330);
  X.whip(c15, { dx: -150 });
  X.shot(K2, c15, c16, { label: '16 the doctor: rest (finger wag)', cam: X.KC(c15, [[c15, p16.hx + 0.5 * p16.r, p16.hy + 1.6 * p16.r, z16 * 0.97], [c16, p16.hx + 0.5 * p16.r, p16.hy + 1.55 * p16.r, z16 * 1.04]]),
    people: [X.who('doc', p16, [[c15, 'talk237', q16.o]])] });
  // ---------- V17 "and whatever he does, don't laugh.": him on the table (clinic_a), nodding, lips pressed, hand on his ribs; on 'laugh' he freezes ----------
  const KA = 'clinic_a', o17 = { dangle: 1, swing: 0.04, lockAt: w(8, "don't") - c16 }, q17 = seated(KA, 'patHip', 'hero', 'nod237', o17, 1), p17 = q17.p, z17 = X.headZ(p17, 330);
  X.whip(c16, { dx: 150 });
  X.shot(KA, c16, tGag, { label: "17 don't laugh (he nods, freezes)", cam: X.KC(c16, [[c16, p17.hx - 0.6 * p17.r, p17.hy + 2.0 * p17.r, z17 * 0.97], [tGag, p17.hx - 0.6 * p17.r, p17.hy + 1.95 * p17.r, z17 * 1.05]]),
    people: [X.who('me', p17, [[c16, 'nod237', q17.o]])] });
  // ---------- V18 THE GAG [board] (hard cut, music stops): his hand holds his phone, the friends' chat floods with memes ----------
  X.board(B.memeBoard, tGag, c18, { label: '18 gag: his friends send memes', diagram: false, o: { skin: CAST.hero.skin }, cam: X.KC(tGag, [[tGag, 540, 960, 1.0], [c18, 540, 940, 1.06]], false) });
  // ---------- V19 "sending him memes.": the couch (living_a), the phone buzzing in his hand, he cracks up ... OW ... ----------
  const LA = 'living_a', o19 = { at: 0.15 }, q19 = seated(LA, 'couchHip', 'hero', 'laugh237', o19), p19 = q19.p, z19 = X.headZ(p19, 420);
  X.whip(c18, { dx: 150 });
  X.shot(LA, c18, END, { label: '19 he cracks up ... ow', cam: X.KC(c18, [[c18, p19.hx + 0.2 * p19.r, p19.hy + (960 - 880) / z19, z19 * 0.97], [END, p19.hx + 0.2 * p19.r, p19.hy + (960 - 880) / (z19 * 1.05), z19 * 1.05]]),
    people: [X.who('me', p19, [[c18, 'laugh237', o19]])], fore: [layer(LA, 'table'), (g, tl, v, t) => { const h = X.jointAt(p19, 'laugh237', t - c18, o19, 'CF'); B.buzz(g, h[0], h[1] - 0.3 * p19.r, p19.r / 70, t); }] });
  // ---------- plates: seats ----------
  const FILM = { [KW]: film(KW, 0), [K2]: film(K2, 1) };   // the X-ray film on the lightbox (plate live detail: behind the people)
  for (const a of ANG) regPlate(a, (g, tl, v, so, t) => { (SE[a] || []).forEach((f) => f()); if (FILM[a]) FILM[a](g, tl, v, t); });
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed is automatic) ----------
  X.caps({ em: ['coughed', 'hard', 'rib', "here's", 'cold', 'cough', 'weeks', 'class', 'everyone', 'giant', 'pop', 'breath', 'knife', 'night', 'roll', 'clinic', 'x-ray', 'crack', 'rest', 'laugh', 'friends', 'memes'], yAt: () => 1400 });
  for (const c of C1) X.sf(c + 0.05, 'thump', -18);
  X.sf(c1 - 0.1, 'whoosh', -12); X.sf(c1 + 0.3, 'crack', -12); X.sf(c3 + 0.2, 'sneeze', -16); X.sf(c4 - 0.1, 'whoosh', -12); for (const c of C5) X.sf(c4 + c + 0.05, 'thump', -18);
  X.sf(c5 - 0.1, 'whoosh', -12); for (const c of C6) X.sf(c5 + c + 0.05, 'thump', -16); X.sf(c6 + 0.3, 'sting', -18); X.sf(c7 - 0.1, 'whoosh', -12); X.sf(c7 + o8.big + 0.1, 'thump', -10);
  X.sf(c8 - 0.1, 'whoosh', -10); X.sf(w(4, 'pop') + 0.03, 'crack', -6); X.sf(w(4, 'pop') + 0.06, 'lowhit', -12); X.sf(c9 - 0.1, 'whoosh', -12); X.sf(w(5, 'breath') + 0.3, 'strain', -14);
  X.sf(c10 - 0.1, 'whoosh', -10); X.sf(c10 + 0.6, 'zap', -14); X.sf(c11 - 0.1, 'whoosh', -12); for (let i = 0; i < 4; i++) X.sf(c11 + 0.15 + i * 0.25, 'tick', -18); X.sf(c12 + 0.4, 'strain', -14);
  X.sf(c13 - 0.1, 'whoosh', -12); X.sf(c14 - 0.1, 'whoosh', -10); X.sf(w(7, 'crack') + 0.1, 'ding', -14); X.sf(c15 - 0.1, 'whoosh', -12); X.sf(c16 - 0.1, 'whoosh', -12);
  X.sf(tGag, 'lowhit', -8); for (let i = 0; i < 4; i++) X.sf(tGag + 0.3 + i * 0.28, 'ding', -18); X.sf(c18 + 0.25, 'laugh', -14);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c2, 'room'], [c13, c15, 'ward']] });
}
