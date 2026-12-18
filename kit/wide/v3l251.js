// kit/wide/v3l251.js (W2v 12-18): s251 "What If You Ate Way Too Fast". From kit/lib/spec-skeleton.js (U1) + the proven acts of v3l231 / v3l247.
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s251-SHOTLIST.md. Real look: hero guyA (blue soccer jersey), friend guyB (driver), mom girlE (same s6 skin +
// black hair = family; female cast), doctor docA. Places: car (p/ps/w/s/d), kitchen2 (i/b), field_a, street (a/c), clinic_c + 4 boards (kit/lib/boards251.js).
// Props never float: every prop is in a hand or on a surface. Every cut hangs on a word. No orbit (no library orbit fits a car/field/street story).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carDriver, carRider, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, mouthOf, headOf } from './people.js';
import * as B from '../lib/boards251.js';
const ANG = ['car_p', 'car_ps', 'kitchen2_i', 'car_w', 'car_s', 'field_a', 'street_a', 'street_c', 'car_d', 'clinic_c', 'kitchen2_b'];
const X = await S0('s251-ate-too-fast', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.h251 = { ...REAL_CAST.guyA, kind: 'tee', top: '#2F7FE0', pants: '#24283A' };      // blue soccer jersey; never change skin for a gag
CAST.m251 = { ...REAL_CAST.girlA, skin: REAL_CAST.guyA.skin, top: '#F2B233' };         // mom: female cast (long hair), the hero's s6 skin + black hair (family ruling)
CAST.f251 = { ...REAL_CAST.guyB };                                                     // the friend (light skin, blond: clearly not the hero)
// ---------- acts (seated or standing via o: calmWatch(t, o) keeps o.seated) ----------
const lowB = (P, dx = 14) => { const S = shoulderOf(P); reach(P, 'B', [S[0] + dx, S[1] + 56], 0.2); };
const chestOf = (P) => { const S = shoulderOf(P), M = mouthOf(P); return [M[0] - 6, S[1] + 32]; };   // gate 1: the headOf-based x put the seated palm off the body
const neckOf = (P) => { const S = shoulderOf(P), H = headOf(P); return [lerp(S[0], H[0], 0.55) + 8, lerp(S[1], H[1], 0.55) + 4]; };   // = acts.js choke's neck (proven seated in car_ps, s225)
// a big bite: the fist brings the burger (drawn at CF by the spec) to his mouth on each o.bites time, then he chews (no held prop: no WRIST flip)
ACTIONS.bite251 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), M0 = mouthOf(P), S = shoulderOf(P); let near = 0; for (const b of o.bites || [0.3]) near = max(near, ss((t - b + 0.35) / 0.3) * (1 - ss((t - b - 0.08) / 0.3)));
  reach(P, 'F', [lerp(S[0] + 30, M0[0] + 12, near), lerp(S[1] + 30, M0[1] + 9, near)], 0.6); P.hF = 'fist'; lowB(P);
  P.head += 0.12 * near + 0.03 * sin(t * 5); P.lean += 0.05 * near + 0.02 * sin(t * 3); P.ex = o.ex || 'happy'; P.mouth = 0.6 * near; P.chew = 1 - near; P.chewT = t; return P; };
// frozen mid-chew: on o.at the palm goes flat on the middle of his chest, the eyes bulge, a small jolt
ACTIONS.chest251 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), C = chestOf(P), at = o.at ?? 0.2, k = ss((t - at) / 0.25);
  const N = neckOf(P); reach(P, 'B', [lerp(S[0] + 14, N[0] + 16, k), lerp(S[1] + 56, N[1] + 24, k)], 1.1); P.hB = 'palm'; reach(P, 'F', [S[0] + 26, S[1] + 56], 0.2);   // gate 2: the centre-chest target folded the arm across the body (hand hidden): the far hand to the base of the throat / top of the chest = choke's lower-hand target (proven seated in car_ps)
  P.head += 0.08 * k * sin(t * 7) + (o.wince ? 0.08 * k : 0); P.lean -= 0.03 * k; P.ex = k > 0.5 ? (o.wince ? 'pain' : 'shocked') : 'happy'; P.mouth = k > 0.5 ? 0.2 : 0; P.chew = k < 0.5 ? 1 : 0; P.chewT = t; return P; };
// a hard gulp at practice: the head dips, the eyes squeeze, the neck bulge is drawn by the spec
ACTIONS.gulp251 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), at = o.at ?? 0.3, k = max(0, sin(PI * cl((t - at) / 0.6))); lowB(P); const S = shoulderOf(P); reach(P, 'F', [S[0] + 26, S[1] + 56], 0.2);
  P.head += 0.16 * k + 0.03 * sin(t * 3); P.lean += 0.04 * k; P.ex = t > at ? 'pain' : 'worried'; P.mouth = 0; return P; };
// by the car: big easy breaths (the chest rises), then on o.at he strains to swallow: head forward, a hand to the throat
ACTIONS.breathe251 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), at = o.at ?? 1, b = 0.5 + 0.5 * sin(t * 4.5), k = ss((t - at) / 0.3), S = shoulderOf(P), N = neckOf(P);
  P.lean -= 0.05 * b * (1 - k); P.head -= 0.06 * b * (1 - k); P.head += 0.12 * k; P.mouth = (1 - k) * 0.35 * b; P.mouthO = 1;
  reach(P, 'F', [lerp(S[0] + 26, N[0] + 12, k), lerp(S[1] + 56, N[1] + 6, k)], 0.8); P.hF = k > 0.5 ? 'palm' : 'open'; lowB(P); P.ex = k > 0.5 ? 'pain' : 'worried'; return P; };
// a sip from the paper cup (o.sip), the cup comes down under his chin (o.down), and on o.up the water comes right back out into it
ACTIONS.sip251 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), M0 = mouthOf(P), S = shoulderOf(P), k1 = ss((t - (o.sip ?? 0.3) + 0.3) / 0.3), k2 = ss((t - (o.down ?? 1)) / 0.3), up = max(0, sin(PI * cl((t - (o.up ?? 1.5)) / 0.7)));
  const atM = [M0[0] + 8, M0[1] + 10], atC = [M0[0] + 10, M0[1] + 30], lap = [S[0] + 30, S[1] + 46];
  const T = k2 > 0 ? [lerp(atM[0], atC[0], k2), lerp(atM[1], atC[1], k2)] : [lerp(lap[0], atM[0], k1), lerp(lap[1], atM[1], k1)];
  reach(P, 'F', T, 0.7); P.hF = 'fist'; lowB(P); P.head += 0.14 * up + 0.04 * k1 * (1 - k2); P.lean += 0.06 * up; P.mouth = 0.55 * up; P.mouthO = 1; P.ex = up > 0.2 ? 'pain' : (k2 > 0.5 ? 'worried' : 'calm'); return P; };
// in the passenger seat: the cup held under his chin, the head hangs, drool drips (drawn by the spec)
ACTIONS.drool251 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), M0 = mouthOf(P); reach(P, 'F', [M0[0] + 3, M0[1] + 36], 0.7); P.hF = 'fist'; lowB(P);
  P.head += 0.14 + 0.03 * sin(t * 2.4); P.lean += 0.05 + 0.03 * sin(t * 6); P.mouth = 0.22; P.mouthO = 1; P.ex = 'sad'; return P; };
// the clinic: the doctor (seated on the stool) feeds the scope with both hands at chest height, small push-pull strokes
ACTIONS.scopeDoc251 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), f = 3 * sin(max(0, t - 0.3) * 2 * PI * 1.1);
  reach(P, 'F', [S[0] + 40 + f, S[1] + 36], 0.4); reach(P, 'B', [S[0] + 30 + f, S[1] + 40], 0.4); P.hF = 'fist'; P.hB = 'fist'; P.ex = 'focus'; P.head = 0.1 + 0.03 * sin(t * 2); P.mouth = 0; return P; };
ACTIONS.scopePat251 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o); lowB(P); const S = shoulderOf(P); reach(P, 'F', [S[0] + 24, S[1] + 58], 0.2); P.head = -0.12 + 0.03 * sin(t * 3); P.mouth = 0.45; P.mouthO = 1; P.ex = 'worried'; return P; };
// home at the table: relieved, a gentle rub at the throat, then a smile
ACTIONS.home251 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), N = neckOf(P), S = shoulderOf(P), k = ss((t - 0.2) / 0.3) * (1 - ss((t - 0.9) / 0.3));
  reach(P, 'F', [lerp(S[0] + 28, N[0] + 12, k), lerp(S[1] + 54, N[1] + 6 + 3 * sin(t * 9), k)], 0.8); P.hF = 'palm'; lowB(P); P.ex = t > 0.8 ? 'happy' : 'tired'; P.head = 0.05 * sin(t * 2); P.mouth = t > 0.8 ? 0.25 : 0.05; return P; };
// mom behind the island: on o.at both open hands spread out over the platter (ta-da), a big proud smile
ACTIONS.mom251 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), k = ss((t - (o.at ?? 0.6)) / 0.3);
  reach(P, 'F', [lerp(S[0] + 26, S[0] + 46, k), lerp(S[1] + 56, S[1] + 44, k)], 0.5); reach(P, 'B', [lerp(S[0] + 14, S[0] + 34, k), lerp(S[1] + 56, S[1] + 46, k)], 0.5);
  P.hF = P.hB = 'open'; P.head = 0.06 * sin(t * 3) - 0.05 * k; P.lean -= 0.02 * k; P.ex = 'grin'; P.mouth = 0.35 + 0.15 * k; return P; };

export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  // a drawn prop at a live joint (CF = the front fist): fn(g) in prop units, s = units -> px
  const atJ = (p, act, o, t0, J, s, fn, dx = 0, dy = 0) => (g, tl, v, t) => { const c = X.jointAt(p, act, t - t0, o, J); g.save(); g.translate(c[0] + dx * p.r * p.f, c[1] + dy * p.r); g.scale(s * p.f, s); fn(g, t); g.restore(); };
  const keyAt = (t0, t1, name, p, act, o, T0, J, hw, hh, dy = 0) => X.key(t0, t1, name, (t) => { const c = X.jointAt(p, act, t - T0, o, J); return [c[0] - hw, c[1] + dy - hh, c[0] + hw, c[1] + dy + hh]; });
  const chestGlow = (p, act, o, t0, ton) => (g, tl, v, t) => { const h = X.jointAt(p, act, t - t0, o, 'CB'); glow(g, h[0], h[1] + 0.1 * p.r, 0.55 * p.r, 'rgba(255,40,40,0.9)', 0.35 * ss((t - ton) / 0.3) * (0.7 + 0.3 * sin(t * 9))); };
  const bK = (p) => 0.95 * p.r / 14.4, cK = (p) => 0.065 * p.r;
  const burgerAt = (p, act, o, t0, left) => atJ(p, act, o, t0, 'CF', bK(p), (g, t) => B.burger251(g, left(t)), 0.1, -0.05);
  const cupAt = (p, act, o, t0) => atJ(p, act, o, t0, 'CF', cK(p), (g) => B.paperCup(g), 0, -0.2);
  const mouthAt = (p, act, o, t0, t) => { const h = X.jointAt(p, act, t - t0, o, 'Hd'), rh = p.rh || p.r; return [h[0] + 0.1 * rh * p.f, h[1] + 0.52 * rh]; };
  // ---- word times (cloud take, exact) ----
  const t2 = w(1, 'got') - 0.05, t3 = w(2, 'Late') - 0.3, t4 = w(2, 'burger') - 0.05, t5 = w(2, 'his') - 0.05, tL3 = w(3, 'A') - 0.05, t7 = w(3, 'barely') - 0.05;
  const tL4 = w(4, 'It') - 0.05, t9 = w(4, 'right') - 0.05, tL5 = w(5, 'He') - 0.05, tBut = w(5, 'but'), t11 = w(5, 'swallow') - 0.05, tL6 = w(6, 'Every') - 0.05, tSip = w(6, 'sip'), tBack = w(6, 'back');
  const tL7 = w(7, 'His') - 0.05, t14 = w(7, 'while') - 0.05, tL8 = w(8, 'Doctors') - 0.05, t16 = w(8, 'and') - 0.05, tL9 = w(9, 'When') - 0.05, tGag = w(9, 'his') - 0.05, tBurgers = w(9, 'burgers');
  // ---------- V1 FRAME 0: in the passenger seat he crams the burger in huge bites (car_p, bright day, already moving) ----------
  const CP = 'car_p', E1 = { bites: [0.12, 0.75, 1.4] }, q1 = sit(CP, carRider(X, CP, 'h251', -1, 'bite251', E1)), p1 = q1.p, z1 = X.headZ(p1, 420), T1 = -0.2;
  const left1 = (t) => 0.9 - 0.18 * E1.bites.filter((b) => t - T1 > b).length;
  X.shot(CP, 0, t2, { label: '1 he crams a burger in the car', cam: X.KC(0, [[0, p1.hx, p1.hy + 0.35 * p1.r, z1 * 0.97], [t2, p1.hx, p1.hy + 0.3 * p1.r, z1 * 1.05]]),
    people: [X.who('me', p1, [[T1, 'bite251', q1.o]])], fore: [layer(CP, 'dash'), burgerAt(p1, 'bite251', q1.o, T1, left1)] });
  keyAt(0, t2, 'burger', p1, 'bite251', q1.o, T1, 'CF', 0.5 * p1.r, 0.35 * p1.r);
  // ---------- V2 got stuck: the other side (profile), he freezes, the palm flat on his chest, eyes bulge ----------
  const CS2 = 'car_ps', C2 = { at: w(1, 'stuck') - t2 }, q2 = sit(CS2, carRider(X, CS2, 'h251', -1, 'chest251', C2)), p2 = q2.p, z2 = X.headZ(p2, 420);
  X.whip(t2, { dx: 150 });
  X.shot(CS2, t2, t3, { label: '2 got stuck: hand on the chest', cam: X.KC(t2, [[t2, p2.hx + 0.9 * p2.r * p2.f, p2.hy + 1.4 * p2.r, z2 * 0.97], [t3, p2.hx + 0.85 * p2.r * p2.f, p2.hy + 1.35 * p2.r, z2 * 1.05]]),
    people: [X.who('me', p2, [[t2, 'chest251', q2.o]])], fore: [layer(CS2, 'console')] });
  X.tops(t2, t3, [chestGlow(p2, 'chest251', q2.o, t2, w(1, 'stuck'))]);
  // ---------- V3 late for practice: behind the kitchen island, ball + bag on top, he bites the burger on 'eats' (kitchen2_i: the ending's room) ----------
  const KI = 'kitchen2_i', clipK = pt(KI, 'islandBack')[1] - 4, yIs = lerp(pt(KI, 'islandBack')[1], pt(KI, 'islandTop')[1], 0.45);
  const island = (who, act, o) => { const q0 = X.place(KI, 'islandHead', who, act, o, 0.25, 1); return X.place(KI, [q0.hx, clipK - 3.1 * q0.r, ppm(KI, 'islandHead')], who, act, o, 0.25, 1); };
  const E3 = { bites: [w(2, 'eats') + 0.1 - t3] }, p3 = island('h251', 'bite251', E3), z3 = X.headZ(p3, 420);
  const ball3 = (g) => { const s = 0.11 * p3.r, x = p3.hx - 1.9 * p3.r; g.save(); g.translate(x, yIs - 6 * s); g.scale(s, s); B.soccerBall(g); g.restore(); };
  X.whip(t3, { dx: -150 });
  X.shot(KI, t3, t4, { label: '3 late for practice: he bites the burger (kitchen)', cam: X.KC(t3, [[t3, p3.hx - 0.4 * p3.r, p3.hy + 1.6 * p3.r, z3 * 0.97], [t4, p3.hx - 0.4 * p3.r, p3.hy + 1.55 * p3.r, z3 * 1.05]]),
    people: [X.who('me', p3, [[t3, 'bite251', E3]], { clipBelow: clipK })], fore: [layer(KI, 'island'), ball3, burgerAt(p3, 'bite251', E3, t3, () => 1)] });
  keyAt(t3, t4, 'burger', p3, 'bite251', E3, t3, 'CF', 0.5 * p3.r, 0.35 * p3.r);
  // ---------- V4 a burger in four bites: the wide through the windshield, the friend drives, he chomps (car_w <= 1.5 s) ----------
  const CW = 'car_w', E4 = { bites: [0.15, w(2, 'four') - t4, w(2, 'bites') - t4 + 0.1, 1.2] }, qD4 = sit(CW, carDriver(X, CW, 'f251', -1, { steer: 0.15 })), qR4 = sit(CW, carRider(X, CW, 'h251', -1, 'bite251', E4));
  const pR4 = qR4.p, z4 = X.headZ(pR4, 230), left4 = (t) => 1 - 0.2 * E4.bites.filter((b) => t - t4 > b).length;
  X.whip(t4, { dx: 150 });
  X.shot(CW, t4, t5, { label: '4 four bites (wide: the friend drives)', cam: X.KC(t4, [[t4, 810, pR4.hy - 50 / z4, z4], [t5, 810, pR4.hy - 60 / z4, z4 * 1.04]]),
    people: [X.who('pal', qD4.p, [[t4 - 1, qD4.act, qD4.o]]), X.who('me', pR4, [[t4, 'bite251', E4]])], fore: [layer(CW, 'dash'), burgerAt(pR4, 'bite251', E4, t4, left4)] });
  // ---------- V5 in his friend's car: the friend at the wheel in profile, grinning (car_s: another subject) ----------
  const CSd = 'car_s', qD5 = sit(CSd, carDriver(X, CSd, 'f251', 1, { steer: 0.25, ex: 'happy' })), pD5 = qD5.p, z5 = X.headZ(pD5, 400);
  X.shot(CSd, t5, tL3, { label: '5 his friend\'s car (the friend drives)', cam: X.KC(t5, [[t5, pD5.hx + 0.9 * pD5.r * pD5.f, pD5.hy + 1.5 * pD5.r, z5 * 0.97], [tL3, pD5.hx + 0.9 * pD5.r * pD5.f, pD5.hy + 1.45 * pD5.r, z5 * 1.04]]),
    people: [X.who('pal', pD5, [[t5 - 1, qD5.act, qD5.o]])], fore: [layer(CSd, 'console')] });
  // ---------- V6 [board] a big chunk of meat goes down ----------
  X.whip(tL3, { zoom: 0.16 });
  X.board(B.downBoard, tL3, t7, { label: '6 board: the chunk slides down', bg: '#8FD4FF', cam: X.KC(tL3, [[tL3, 540, 960, 1.0], [t7, 540, 980, 1.06]], false) });
  // ---------- V7 barely chewed: at practice he gulps hard, a bulge goes down his neck (field_a, waist-up by crop) ----------
  const FD = 'field_a', G7 = { at: 0.25 }, p7 = standOn(X, FD, 'field', 'h251', 'gulp251', G7, 1), z7 = X.headZ(p7, 440), cy7 = p7.hy + (960 - 1000) / z7;
  const bulge = (g, tl, v, t) => { const u = t - t7 - G7.at; if (u < 0 || u > 0.7) return; const h = X.jointAt(p7, 'gulp251', t - t7, G7, 'Hd'), y = h[1] + lerp(0.95, 1.45, ss(u / 0.6)) * p7.r;
    g.fillStyle = REAL_CAST.guyA.skin; g.strokeStyle = 'rgba(30,15,8,0.6)'; g.lineWidth = 0.05 * p7.r; g.beginPath(); g.ellipse(h[0] + 0.12 * p7.r * p7.f, y, 0.16 * p7.r, 0.12 * p7.r, 0, 0, 7); g.fill(); g.stroke(); };
  X.whip(t7, { dx: -150 });
  X.shot(FD, t7, tL4, { label: '7 barely chewed: a hard gulp at practice', cam: X.KC(t7, [[t7, p7.hx + 0.3 * p7.r, cy7, z7 * 0.98], [tL4, p7.hx + 0.3 * p7.r, cy7, z7 * 1.04]]),
    people: [X.who('me', p7, [[t7, 'gulp251', G7]])] });
  X.tops(t7, tL4, [bulge]);
  // ---------- V8 [board] it jams halfway down, behind his chest ----------
  X.whip(tL4, { zoom: 0.16 });
  X.board(B.jamBoard, tL4, t9, { label: '8 board: it jams behind the breastbone', bg: '#F28A4A', cam: X.KC(tL4, [[tL4, 540, 960, 1.0], [t9, 540, 960, 1.04]], false) });
  // ---------- V9 right behind his chest: the palm presses the middle of his chest, a wince (field_a, closer, from the other side of him) ----------
  const C9 = { at: 0.1, wince: 1 }, p9 = standOn(X, FD, 'field', 'h251', 'chest251', C9, -1), z9 = X.headZ(p9, 460), cy9 = p9.hy + (960 - 960) / z9;
  X.whip(t9, { dx: 150 });
  X.shot(FD, t9, tL5, { label: '9 right behind his chest (palm on it)', cam: X.KC(t9, [[t9, p9.hx - 0.3 * p9.r, cy9, z9 * 0.98], [tL5, p9.hx - 0.3 * p9.r, cy9, z9 * 1.04]]),
    people: [X.who('me', p9, [[t9, 'chest251', C9]])] });
  X.tops(t9, tL5, [chestGlow(p9, 'chest251', C9, t9, t9 + 0.1)]);
  // ---------- V10 he can still breathe (big breaths) but he can't swallow (street_a, behind the friend's car) ----------
  const SA = 'street_a', R10 = { at: tBut - tL5 + 0.1 }, p10 = standOn(X, SA, 'hood', 'h251', 'breathe251', R10, 1), z10 = X.headZ(p10, 440);
  X.whip(tL5, { dx: -150 });
  X.shot(SA, tL5, t11, { label: '10 he can still breathe, but can\'t swallow (by the car)', cam: X.KC(tL5, [[tL5, p10.hx, p10.hy + (960 - 800) / z10, z10 * 0.97], [t11, p10.hx, p10.hy + (960 - 810) / z10, z10 * 1.04]]),
    people: [X.who('me', p10, [[tL5, 'breathe251', R10]])], fore: [layer(SA, 'car')] });
  // ---------- V11 [board] he can't swallow his own spit ----------
  X.whip(t11, { zoom: 0.16 });
  X.board(B.spitBoard, t11, tL6, { label: '11 board: spit pools above the jam', bg: '#B83A5A', cam: X.KC(t11, [[t11, 540, 960, 1.0], [tL6, 540, 980, 1.06]], false) });
  // ---------- V12 every sip of water comes right back up: the paper cup (street_c, the sidewalk profile) ----------
  const SC = 'street_c', S12 = { sip: tSip - tL6, down: tSip - tL6 + 0.45, up: tBack - tL6 - 0.1 }, p12 = standOn(X, SC, 'walk', 'h251', 'sip251', S12, 1), z12 = X.headZ(p12, 460);
  const spill = (g, tl, v, t) => { const u = t - tL6 - S12.up; if (u < 0.05 || u > 0.75) return; const M = mouthAt(p12, 'sip251', S12, tL6, t), C = X.jointAt(p12, 'sip251', t - tL6, S12, 'CF'), a = sin(PI * cl(u / 0.7));
    g.strokeStyle = `rgba(150,215,255,${0.9 * a})`; g.lineWidth = 0.13 * p12.r; g.lineCap = 'round'; g.beginPath(); g.moveTo(M[0], M[1] + 0.05 * p12.r); g.quadraticCurveTo(M[0] + 0.25 * p12.r * p12.f, M[1] + 0.3 * p12.r, C[0], C[1] - 0.7 * p12.r); g.stroke();
    for (let i = 0; i < 3; i++) { const q = (u * 3 + i / 3) % 1; g.fillStyle = `rgba(190,230,255,${0.9 * a})`; g.beginPath(); g.arc(lerp(M[0], C[0], q) + 0.1 * p12.r * p12.f, lerp(M[1], C[1] - 0.7 * p12.r, q), 0.06 * p12.r, 0, 7); g.fill(); } };
  X.whip(tL6, { dx: 150 });
  X.shot(SC, tL6, tL7, { label: '12 every sip of water comes right back up', cam: X.KC(tL6, [[tL6, p12.hx + 0.5 * p12.r * p12.f, p12.hy + (960 - 960) / z12 + 0.2 * p12.r, z12 * 0.97], [tL7, p12.hx + 0.5 * p12.r * p12.f, p12.hy + 0.2 * p12.r, z12 * 1.04]]),
    people: [X.who('me', p12, [[tL6, 'sip251', S12]])], fore: [cupAt(p12, 'sip251', S12, tL6), spill] });
  keyAt(tL6, tL7, 'cup', p12, 'sip251', S12, tL6, 'CF', 0.35 * p12.r, 0.4 * p12.r, -0.2 * p12.r);
  // ---------- V13 his friend drives him to the ER: fast, the car shakes (car_d) ----------
  const CD = 'car_d', qD = sit(CD, carDriver(X, CD, 'f251', -1, { steer: 0.6, shake: 1, ex: 'determined' })), pD = qD.p, zD = X.headZ(pD, 410);
  X.whip(tL7, { dx: -150 });
  X.shot(CD, tL7, t14, { label: '13 his friend drives him to the ER', cam: X.KC(tL7, [[tL7, pD.hx, pD.hy + 0.15 * pD.r, zD * 0.96], [t14, pD.hx, pD.hy + 0.1 * pD.r, zD * 1.04]]),
    people: [X.who('pal', pD, [[tL7 - 1, qD.act, qD.o]])], fore: [layer(CD, 'dash')] });
  X.shake(tL7 + 0.3, 10, 0.5);
  // ---------- V14 while he drools into a cup (car_ps, the rider profile) ----------
  const D14 = {}, q14 = sit(CS2, carRider(X, CS2, 'h251', -1, 'drool251', D14)), p14 = q14.p, z14 = X.headZ(p14, 420);
  const drool = (g, tl, v, t) => { const M = mouthAt(p14, 'drool251', q14.o, t14 - 1, t), C = X.jointAt(p14, 'drool251', t - t14 + 1, q14.o, 'CF'), top = C[1] - 0.85 * p14.r;
    g.strokeStyle = 'rgba(215,240,255,0.85)'; g.lineWidth = 0.05 * p14.r; g.beginPath(); const L = 0.55 + 0.2 * sin(t * 3); g.moveTo(M[0], M[1]); g.lineTo(lerp(M[0], C[0], L), lerp(M[1], top, L)); g.stroke();
    const q = ((t - t14) * 1.3) % 1; g.fillStyle = 'rgba(215,240,255,0.95)'; g.beginPath(); g.ellipse(lerp(M[0], C[0], 0.3 + 0.7 * q), lerp(M[1] + 0.3 * p14.r, top, q), 0.05 * p14.r, 0.08 * p14.r, 0, 0, 7); g.fill(); };
  X.shot(CS2, t14, tL8, { label: '14 he drools into a cup (riding)', cam: X.KC(t14, [[t14, p14.hx + 0.9 * p14.r * p14.f, p14.hy + 1.3 * p14.r, z14 * 0.98], [tL8, p14.hx + 0.85 * p14.r * p14.f, p14.hy + 1.25 * p14.r, z14 * 1.05]]),
    people: [X.who('me', p14, [[t14 - 1, 'drool251', q14.o]])], fore: [layer(CS2, 'console'), cupAt(p14, 'drool251', q14.o, t14 - 1), drool] });
  keyAt(t14, tL8, 'cup', p14, 'drool251', q14.o, t14 - 1, 'CF', 0.35 * p14.r, 0.4 * p14.r, -0.2 * p14.r);
  // ---------- V15 doctors slide a camera down his throat: the scope tube from her hands into his mouth (clinic_c two-shot, both seated) ----------
  const KC_ = 'clinic_c', T15 = tL8 - 0.3, qP = seated(KC_, 'patHip', 'h251', 'scopePat251', { dangle: 1 }, 1), qDc = seated(KC_, 'docHip', 'docA', 'scopeDoc251', { dangle: 1 }, -1), pa = qP.p, pd = qDc.p;
  const z15 = X.headZ(pa, 290), cx15 = (pa.hx - pa.r + pd.hx + pd.r) / 2, cy15 = (pa.hy + pd.hy) / 2 + 1.0 * pa.r;
  const tube = (g, tl, v, t) => { const H = X.jointAt(pd, 'scopeDoc251', t - T15, qDc.o, 'CF'), M = mouthAt(pa, 'scopePat251', qP.o, T15, t);
    g.strokeStyle = INK; g.lineWidth = 0.13 * pa.r; g.lineCap = 'round'; g.beginPath(); g.moveTo(H[0], H[1]); g.bezierCurveTo(H[0], H[1] + 0.9 * pa.r, M[0] + 0.6 * pa.r * (pd.hx > pa.hx ? 1 : -1), M[1] + 0.6 * pa.r, M[0], M[1]); g.stroke();
    g.strokeStyle = '#3A3F4A'; g.lineWidth = 0.07 * pa.r; g.stroke(); g.fillStyle = '#5FC8E0'; g.beginPath(); g.arc(H[0], H[1] - 0.05 * pa.r, 0.12 * pa.r, 0, 7); g.fill(); };
  X.whip(tL8, { dx: 150 });
  X.shot(KC_, tL8, t16, { label: '15 doctors slide a camera down his throat', cam: X.KC(tL8, [[tL8, cx15, cy15, z15 * 0.97], [t16, cx15, cy15 - 10, z15 * 1.03]]),
    people: [X.who('doc', pd, [[T15, 'scopeDoc251', qDc.o]]), X.who('me', pa, [[T15, 'scopePat251', qP.o]])], fore: [tube] });
  // ---------- V16 [board] and pull the meat out (the scope's camera view) ----------
  X.whip(t16, { zoom: 0.16 });
  X.board(B.scopeBoard, t16, tL9, { label: '16 board: the scope pulls the meat out', bg: '#5A4AB8', cam: X.KC(t16, [[t16, 540, 960, 1.0], [tL9, 540, 960, 1.05]], false) });
  // ---------- V17 when he gets home: at the kitchen table, relieved (kitchen2_b) ----------
  const KB = 'kitchen2_b', p17 = X.place(KB, [0, 1.15, -1.18], 'h251', 'home251', {}, 0.25, 1), z17 = X.headZ(p17, 400), tb17 = X.proj(KB, [0, 0.78, -1.03])[1];
  X.whip(tL9, { dx: -150 });
  X.shot(KB, tL9, tGag, { label: '17 when he gets home (relieved at the table)', cam: X.KC(tL9, [[tL9, p17.hx + 0.2 * p17.r, p17.hy + 1.0 * p17.r, z17 * 0.97], [tGag, p17.hx + 0.2 * p17.r, p17.hy + 0.95 * p17.r, z17 * 1.04]]),
    people: [X.who('me', p17, [[tL9, 'home251', {}]], { clipBelow: tb17 })], fore: [layer(KB, 'mid')] });
  // ---------- V18 THE GAG (hard cut, music stops): mom behind the island, a tall platter of burgers ON the island, ta-da on 'burgers' ----------
  const M18 = { at: tBurgers - tGag - 0.1 }, pM = island('m251', 'mom251', M18), zM = X.headZ(pM, 470), sP = 2.6 * pM.r / 43, plX = pM.hx + 0.1 * pM.r;
  const platter = (g, tl, v, t) => { g.save(); g.translate(plX, yIs); g.scale(sP, sP); B.platter251(g, t); g.restore(); };
  X.shot(KI, tGag, END, { label: '18 gag: mom made burgers for dinner', cam: X.KC(tGag, [[tGag, pM.hx, pM.hy + 1.5 * pM.r, zM * 1.0], [END, pM.hx, pM.hy + 1.45 * pM.r, zM * 1.05]]),
    people: [X.who('mom', pM, [[tGag - 0.3, 'mom251', M18]], { clipBelow: clipK })], fore: [layer(KI, 'island'), platter] });
  X.key(tGag, END, 'platter', () => [plX - 22 * sP, yIs - 28 * sP, plX + 22 * sP, yIs + 1]);
  // ---------- plates: seats ----------
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['fast,', 'stuck.', 'practice,', 'burger', 'four', 'chunk', 'chewed.', 'jams', 'chest.', 'breathe,', 'spit.', 'water', 'back', 'ER', 'drools', 'camera', 'meat', 'mom', 'burgers'], yAt: () => 1400 });
  X.sf(t2 - 0.1, 'whoosh', -12); X.sf(tL3 - 0.1, 'whoosh', -12); X.sf(tL4 + 0.5, 'heartbeat', -14); X.sf(tL7 - 0.1, 'whoosh', -11); X.sf(tGag, 'lowhit', -8);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, t2, 'room']] });
}
