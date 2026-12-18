// kit/wide/v3l259.js (W3f 12-18): s259 "What If You Swallowed Your Spit Wrong". From spec-skeleton.js (U1) + the v3l252 (living_a / living_orb / class_orb / desk) + v3l244 (kitchen at real scale, HM 0.45) + v3l213 (class_b two-shot) + v3l245 (bed edge) + v3l253 (bed.js) patterns.
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s259-SHOTLIST.md. Real look: hero = guyE look, no goatee (s5 skin, black buzz), lime tee; dad = the hero's skin + black hair, full beard (family match); friend girlB.
// Choking = the hands at the NECK (choke targets), never over the face. Places: living ~18%, kitchen ~31%, bed_teen ~11%, class ~16%, boards ~25% (4 beats, none in 0-3 s, never 2 in a row).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, headOf } from './people.js';
import * as B from '../lib/boards259.js';
const ANG = ['living_a', 'kitchen_e', 'living_w', 'living_orb', 'kitchen_a', 'bed_teen_b_dark', 'bed_door', 'class_a', 'class_b', 'class_orb'];
const X = await S0('s259-swallowed-spit-wrong', ANG);
const { sin, cos, max, min, PI, abs, exp } = Math;
CAST.hero = { ...REAL_CAST.guyE, beard: null, kind: 'tee', top: '#7ED83A', pants: '#2A2E5A' };   // never change skin for a gag
CAST.dad = { ...REAL_CAST.guyC, skin: CAST.hero.skin, hair: 'short', hairCol: CAST.hero.hairCol, beard: 'full', beardCol: CAST.hero.hairCol, kind: 'shirt', top: '#3A6AC8', pants: '#5A4A3A', s: 1.04 };
CAST.pal = { ...REAL_CAST.girlB };
const HM = 0.45;   // the kitchens are real scale: head 1.49 m + headM 0.45 = feet on the floor
// ---- acts (hands from the shoulder; the throat hand lands on the NECK) ----
const neckOf = (P) => { const S = shoulderOf(P), Hd = headOf(P); return [lerp(S[0], Hd[0], 0.55) + 8, lerp(S[1], Hd[1], 0.55) + 4]; };
const pulse = (t, hs, d = 0.42) => { let k = 0; for (const h of hs || []) { const u = t - h; if (u > 0 && u < d) k = max(k, sin(PI * u / d)); } return k; };
// laugh259 {seated, dangle, gulpAt, coughs, desk}: laughing hard at the phone (back hand, chest height); at gulpAt the front hand flies to his neck, eyes wide, dry coughs
ACTIONS.laugh259 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: o.seated, dangle: o.dangle }), k = ss((t - (o.gulpAt ?? 99)) / 0.18), lf = (1 - k) * (0.5 + 0.5 * sin(t * 15)), sp = pulse(t, o.coughs);
  P.head += 0.06 * sin(t * 3.1) - 0.1 * lf + 0.1 * k + 0.16 * sp; P.lean += 0.03 * sin(t * 2.3) - 0.03 * lf + 0.05 * k + 0.1 * sp;
  const S = shoulderOf(P), N = neckOf(P), R = o.desk ? [S[0] + 40, S[1] + 52] : [S[0] + 26, S[1] + 62];
  reach(P, 'F', [lerp(R[0], N[0] + 12, k), lerp(R[1], N[1] + 4, k)], 1.1); P.hF = k > 0.5 ? 'palm' : 'open';
  if (o.desk) { reach(P, 'B', [S[0] + 30, S[1] + 54], 0.3); P.hB = 'palm'; } else { reach(P, 'B', [S[0] + 36, S[1] + 40 + 3 * lf], 0.7); P.hB = 'fist'; }
  P.ex = k > 0.3 ? 'scared' : 'grin'; P.mouth = k > 0.3 ? 0.45 + 0.3 * sp : 0.35 + 0.3 * lf; P.mouthO = k > 0.3 ? 1 : 0; return P; };
// choke259 {coughs, heaves, ex}: standing, both hands at the neck (the choking sign); coughs jerk forward, heaves pull the shoulders up with the mouth wide (no air)
ACTIONS.choke259 = (t, o = {}) => { const P = ACTIONS.choke(t, { at: -1, cough: o.coughs }), hv = pulse(t, o.heaves, 0.5);
  P.head -= 0.1 * hv; P.lean -= 0.05 * hv; P.ry -= 3 * hv; P.mouth = max(P.mouth, 0.5 + 0.3 * hv); P.mouthO = 1; P.ex = o.ex || 'scared'; return P; };
// run259 {arrive}: runs in (in his facing direction), then the choke
ACTIONS.run259 = (t, o = {}) => { const T0 = o.arrive ?? 0.5; if (t < T0) { const P = ACTIONS.run(t, {}); P.dx = (t - T0) * 210; P.ex = 'scared'; P.mouth = 0.5; P.mouthO = 1; const S = shoulderOf(P), N = neckOf(P); reach(P, 'F', [N[0] + 12, N[1] + 4], 1.1); P.hF = 'palm'; return P; }
  return ACTIONS.choke259(t - T0 + 1, { coughs: [1.15] }); };
// dad259 {arrive, tgt}: runs in, then his front hand grabs the hero's shoulder (tgt in rig units), worried
ACTIONS.dad259 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), k = ss(t / 0.35), st = 1 - ss(t / 0.4); P.rx -= 22 * st; P.head += 0.06 * sin(t * 4) + 0.08 + 0.1 * st; P.lean += 0.1 + 0.14 * st;
  const S = shoulderOf(P); reach(P, 'F', [lerp(S[0] + 40, o.tgt[0], k), lerp(S[1] + 40, o.tgt[1], k)], 1.1); reach(P, 'B', [S[0] + 26, S[1] + 62], 0.4); P.hF = P.hB = 'open';
  P.ex = 'scared'; P.mouth = 0.3 + 0.25 * max(0, sin(t * 9)); return P; };
// swallow259 {gulps}: seated on the bed edge, a hand gently at the front of his throat, careful tiny swallows (head dips), scared
ACTIONS.swallow259 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), gp = pulse(t, o.gulps, 0.5);
  P.head += 0.05 * sin(t * 2.2) + 0.12 * gp; P.lean += 0.04 + 0.03 * sin(t * 1.7);
  const S = shoulderOf(P), N = neckOf(P); reach(P, 'F', [N[0] + 14, N[1] + 16], 1.1); P.hF = 'palm'; reach(P, 'B', [S[0] + 30, S[1] + 64], 0.3); P.hB = 'palm';
  P.ex = gp > 0.3 ? 'worried' : 'scared'; P.mouth = 0.05; return P; };
// talk259: seated at the desk telling the story: the front hand waves palm-up, laughing while he talks
ACTIONS.talk259 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), wv = sin(t * 5.5), lf = 0.5 + 0.5 * sin(t * 13);
  P.head += 0.07 * sin(t * 3.3) - 0.05 * lf; P.lean += 0.03 * sin(t * 2.1);
  const S = shoulderOf(P); reach(P, 'F', [S[0] + 46 + 8 * wv, S[1] + 34 - 14 * wv], 1.0); P.hF = 'palm'; reach(P, 'B', [S[0] + 30, S[1] + 54], 0.3); P.hB = 'palm';
  P.ex = 'grin'; P.mouth = 0.25 + 0.3 * max(0, sin(t * 10)); return P; };
// friend259: seated, laughing along (head bobs, hands on the desk)
ACTIONS.friend259 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), rc = ss((t - (o.recoil ?? 99)) / 0.25), lf = (0.5 + 0.5 * sin(t * 14 + 1)) * (1 - rc);
  P.head += 0.05 * sin(t * 2.7) - 0.08 * lf - 0.12 * rc; P.lean += 0.02 * sin(t * 2) - 0.12 * rc;
  const S = shoulderOf(P); reach(P, 'F', [S[0] + 40, S[1] + 52], 0.3); reach(P, 'B', [S[0] + 30, S[1] + 54], 0.3); P.hF = P.hB = 'palm'; P.ex = rc > 0.3 ? 'shocked' : 'happy'; P.mouth = rc > 0.3 ? 0.4 : 0.3 + 0.25 * lf; P.mouthO = rc > 0.3 ? 1 : 0; return P; };
// pat259 {tgt}: dad behind him, his front hand on the hero's back, a small rub; worried
ACTIONS.pat259 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), k = ss(t / 0.25), rb = sin(t * 7); P.head += 0.05 * sin(t * 3) + 0.06; P.lean += 0.08;
  const S = shoulderOf(P); reach(P, 'F', [lerp(S[0] + 30, o.tgt[0], k), lerp(S[1] + 60, o.tgt[1], k) + 3 * rb], 1.1); reach(P, 'B', [S[0] + 26, S[1] + 62], 0.4); P.hF = P.hB = 'open'; P.ex = 'worried'; P.mouth = 0.1; return P; };
// breathe259: upright, huge breaths (shoulders rise, the head tips back a little, mouth wide on each gulp), a palm flat on his chest, relief
ACTIONS.breathe259 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), br = 0.5 + 0.5 * sin(t * 2 * PI * 0.85 - 1.2);
  P.ry -= 4 * br; P.head += -0.08 * br + 0.04 * sin(t * 2.3); P.lean += 0.03 * sin(t * 1.9);
  const S = shoulderOf(P); reach(P, 'F', [S[0] + 22, S[1] + 34 + 3 * br], 1.0); P.hF = 'palm'; reach(P, 'B', [S[0] + 26, S[1] + 64], 0.3); P.hB = 'open';
  P.ex = t > 0.5 ? 'tired' : 'shocked'; P.mouth = 0.2 + 0.45 * br; P.mouthO = 1; return P; };
// awake259: on the pillow at night, eyes wide at the ceiling, a careful swallow now and then (bed.js body)
ACTIONS.awake259 = (t, o = {}) => { const P = ACTIONS.lieAwake(t, { ex: 'scared', up: 0.6 }), gp = pulse(t, o.gulps, 0.5); P.head += 0.08 * gp; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const desk = (ang, key = 'head', y) => { const m = ppm(ang, key); return [pt(ang, key)[0], (y ?? pt(ang, 'deskTop')[1]) - 0.4 * m, m]; };
  const toRig = (p, s) => [(s[0] - p.x) / (p.sc * p.f), (s[1] - p.y) / p.sc];
  const phoneAt = (p, act, o, t0, k = () => 1) => (g, tl, v, t) => { if (k(t) <= 0) return; const h = X.jointAt(p, act, t - t0, o, 'CB'); B.phone(g, h[0], h[1] + 0.05 * p.r, p.r / 44, -0.15 * p.f, t); };
  const sweatOn = (p, n = 3) => (g, tl, v, t) => B.sweat(g, p.hx, p.hy, p.rh, t, n);
  const cyIn = (cy, z) => min(cy, 2880 - 960 / z - 12);   // keep the frame inside the plate bottom (no black band)
  const camMed = (p, t0, t1, z, dx = 0, dy = 1.3) => X.KC(t0, [[t0, p.hx + dx * p.r, cyIn(p.hy + dy * p.r, z * 0.97), z * 0.97], [t1, p.hx + dx * p.r, cyIn(p.hy + (dy - 0.05) * p.r, z * 1.05), z * 1.05]]);
  const KH = 0.3;   // kitchen_e + two-shots: the s225/s252 scale (feet below the frame)
  // ---- word times (exact cloud words) ----
  const c1 = w(1, 'and') - 0.05, c2 = w(1, 'why') - 0.05, c3 = w(2, "he's") - 0.05, c4 = w(2, 'wrong') - 0.05, c5 = w(3, 'He') - 0.05, c6 = w(3, 'but') - 0.05, c7 = w(4, 'Inside') - 0.05;
  const c8 = w(4, 'shut'), c9 = w(5, 'Every') - 0.05, c10 = w(5, 'and') - 0.05, c11 = w(6, 'After') - 0.05, c12 = w(6, 'and') - 0.05, c13 = w(7, 'That') - 0.05, c14 = w(7, 'scared') - 0.05;
  const c15 = w(8, 'At') - 0.05, c16 = w(8, 'while') - 0.05, tGag = w(8, 'and') - 0.05;
  // ---------- V1 FRAME 0 (living_a couch): phone in one hand, the other already at his neck, coughing, eyes wide ----------
  const LA = 'living_a', T1 = -0.5, o1 = { gulpAt: 0.15, coughs: [0.75, 1.3, 1.85] }, q1 = seated(LA, 'couchHip', 'hero', 'laugh259', o1), p1 = q1.p, z1 = X.headZ(p1, 420);
  X.shot(LA, 0, c1, { label: '1 he swallows his spit wrong (frame 0)', cam: X.KC(0, [[0, p1.hx + 0.2 * p1.r, p1.hy + 80 / z1, z1 * 0.97], [c1, p1.hx + 0.2 * p1.r, p1.hy + 80 / (z1 * 1.05), z1 * 1.05]]),
    people: [{ ...X.who('me', p1, [[T1, 'laugh259', q1.o]]), yaw: 0.6 }], fore: [layer(LA, 'table'), phoneAt(p1, 'laugh259', q1.o, T1)] });
  X.tops(0, c1, [sweatOn(p1, 2)]);
  const phBox = (p, act, o, t0, tt) => () => { const h = X.jointAt(p, act, tt - t0, o, 'CB'); return [h[0] - 0.5 * p.r, h[1] - 1.3 * p.r, h[0] + 0.5 * p.r, h[1] + 0.3 * p.r]; };
  X.key(0, c1, 'phone', phBox(p1, 'laugh259', q1.o, T1, 0.5));
  // ---------- V2 "and couldn't breathe. Here's" (kitchen_e, the fridge): both hands at his neck, mouth wide, no air (flash-forward) ----------
  const KE = 'kitchen_e', SPE = [0.45, 1.49, -1.55], o2 = { heaves: [0.25, 0.95], coughs: [0.6] }, p2 = X.place(KE, SPE, 'hero', 'choke259', o2, KH, -1), z2 = X.headZ(p2, 430);
  X.whip(c1, { dx: 150 });
  X.shot(KE, c1, c2, { label: "2 he couldn't breathe (kitchen, flash-forward)", cam: camMed(p2, c1, c2, z2, -0.6), people: [X.who('me', p2, [[c1, 'choke259', o2]])], fore: [sweatOn(p2, 3)] });
  // ---------- V3 "why. On the couch," (living_w wide): the evening living room, he laughs at his phone ----------
  const LW = 'living_w', o3 = {}, q3 = seated(LW, 'couchHip', 'hero', 'laugh259', o3), p3 = q3.p, z3 = X.headZ(p3, 270);
  X.whip(c2, { dx: -150 });
  X.shot(LW, c2, c3, { label: '3 on the couch (wide)', cam: X.KC(c2, [[c2, p3.hx + 0.8 * p3.r, p3.hy + 2.0 * p3.r, z3 * 0.97], [c3, p3.hx + 0.7 * p3.r, p3.hy + 1.9 * p3.r, z3 * 1.05]]),
    people: [{ ...X.who('me', p3, [[c2, 'laugh259', q3.o]]), yaw: 0.5 }], fore: [layer(LW, 'table'), phoneAt(p3, 'laugh259', q3.o, c2)] });
  // ---------- V4 ORBIT "he's laughing at a video when his spit goes down" (living_orb, 56 deg): he laughs, then gulps: the hand flies to his neck ----------
  const LO = 'living_orb', OR = X.orbit(LO, c3, c4, { yaw0: 0.5, yawK: 0.5 }), g4 = w(2, 'down') - c3 - 0.1, o4 = { gulpAt: g4, coughs: [g4 + 0.3] };
  const q4 = seated(LO, 'couchHip2', 'hero', 'laugh259', o4), p4 = q4.p, z4 = X.headZ(p4, 400);
  X.whip(c3, { dx: 150 });
  X.shot(LO, c3, c4, { label: '4 orbit: laughing at a video, then the spit goes down', so: OR.so, cam: X.KC(c3, [[c3, p4.hx + 0.3 * p4.r, p4.hy + 1.6 * p4.r, z4 * 0.96], [c4, p4.hx + 0.4 * p4.r, p4.hy + 1.7 * p4.r, z4 * 1.02]]),
    people: [{ ...X.who('me', p4, [[c3, 'laugh259', q4.o]], { clipBelow: p4.hy + 3.2 * p4.r }), yawAt: OR.yawAt }] });
  X.tops(c3, c4, [phoneAt(p4, 'laugh259', q4.o, c3)]);
  X.key(c3, c4, 'phone', phBox(p4, 'laugh259', q4.o, c3, c3 + 0.8));
  // ---------- V5 [board] "the wrong pipe." ----------
  X.whip(c4, { zoom: 0.16 });
  X.board(B.pipeBoard, c4, c5, { label: '5 board: the spit drop goes into the windpipe', bg: '#3A2A8A', cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 1000, 1.06]], false) });
  // ---------- V6 "He runs to the kitchen," (living_w wide): he jumps off and runs across the rug toward the kitchen, a hand at his neck ----------
  const o6 = { arrive: 0.6 }, p6 = standOn(X, LW, 'stand', 'hero', 'run259', o6, -1), z6 = X.headZ(p6, 240);
  X.whip(c5, { dx: -150 });
  X.shot(LW, c5, c6, { label: '6 he runs to the kitchen (wide)', cam: X.KC(c5, [[c5, p6.hx + 1.2 * p6.r, cyIn(p6.hy + 2.6 * p6.r, z6 * 0.98), z6 * 0.98], [c6, p6.hx + 0.6 * p6.r, cyIn(p6.hy + 2.5 * p6.r, z6 * 1.04), z6 * 1.04]]),
    people: [X.who('me', p6, [[c5, 'run259', o6]])] });
  // ---------- V7 "but he can barely pull in any air." (kitchen_e): hands at his neck, he heaves, nothing goes in ----------
  const o7 = { heaves: [0.3, 0.95, 1.6], coughs: [] }, p7 = X.place(KE, SPE, 'hero', 'choke259', o7, KH, -1), z7 = X.headZ(p7, 440);
  X.whip(c6, { dx: 150 });
  X.shot(KE, c6, c7, { label: '7 he can barely pull in any air', cam: camMed(p7, c6, c7, z7, -0.6), people: [X.who('me', p7, [[c6, 'choke259', o7]])], fore: [sweatOn(p7, 3)] });
  // ---------- V8 [board] "Inside his throat, his vocal cords clamp" (the cords snap shut on 'clamp') ----------
  X.whip(c7, { zoom: 0.16 });
  X.board(B.cordsBoard, c7, c8, { label: '8 board: the vocal cords clamp shut', bg: '#2A1A6A', o: { mode: 'clamp', clampAt: w(4, 'clamp') - c7 }, cam: X.KC(c7, [[c7, 540, 960, 1.0], [c8, 540, 990, 1.07]], false) });
  // ---------- V9 "shut to keep the spit out." (kitchen_a, the counter): he coughs hard ----------
  const KA = 'kitchen_a', SPA = [-1.3, 1.49, -1.95], o9 = { coughs: [0.15, 0.75, 1.35], heaves: [] }, p9 = X.place(KA, SPA, 'hero', 'choke259', o9, HM, -1), z9 = X.headZ(p9, 420);
  X.whip(c8, { dx: -150 });
  X.shot(KA, c8, c9, { label: '9 the cords keep the spit out (he coughs)', cam: camMed(p9, c8, c9, z9, -0.3, 1.4), people: [X.who('me', p9, [[c8, 'choke259', o9]])], fore: [layer(KA, 'mid'), sweatOn(p9, 2)] });
  // ---------- V10 [board] "Every breath in makes a high squeak," ----------
  X.whip(c9, { zoom: 0.16 });
  X.board(B.cordsBoard, c9, c10, { label: '10 board: each breath in squeaks through the slit', bg: '#2A1A6A', o: { mode: 'squeak', breaths: [w(5, 'breath') - c9 - 0.05, w(5, 'squeak') - c9 - 0.1] }, cam: X.KC(c9, [[c9, 540, 980, 1.04], [c10, 540, 940, 1.1]], false) });
  // ---------- V11 "and his dad runs in." (kitchen_e two-shot): dad runs in from the right and grabs his shoulder ----------
  const o11h = { heaves: [0.2, 0.9], coughs: [] }, p11 = X.place(KE, SPE, 'hero', 'choke259', o11h, KH, -1), SPD = [0.8, 1.49, -1.5];
  const pd0 = X.place(KE, SPD, 'dad', 'calmWatch', {}, KH, -1), shH = X.jointAt(p11, 'choke259', 0.5, o11h, 'S'), o11d = { tgt: toRig(pd0, [shH[0] + 0.35 * p11.r, shH[1] + 0.35 * p11.r]) };
  const pd = X.place(KE, SPD, 'dad', 'dad259', o11d, KH, -1), x11a = p11.hx - 1.7 * p11.r, x11b = pd.hx + 1.5 * pd.r, z11 = max(200 / p11.r, min(1080 / (x11b - x11a), X.headZ(p11, 400))), cx11 = (x11a + x11b) / 2, cy11 = cyIn((p11.hy + pd.hy) / 2 + 1.3 * p11.r, z11 * 0.98);
  X.whip(c10, { dx: 150 });
  X.shot(KE, c10, c11, { label: '11 his dad runs in', cam: X.KC(c10, [[c10, cx11, cy11, z11 * 0.98], [c11, cx11, cy11, z11 * 1.04]]),
    people: [X.who('dad', pd, [[c10, 'dad259', o11d]]), X.who('me', p11, [[c10, 'choke259', o11h]])] });
  // ---------- V12 [board] "After a few long seconds, the cords let go," (the seconds ring ticks; on 'let go' they spring open) ----------
  X.whip(c11, { zoom: 0.16 });
  X.board(B.cordsBoard, c11, c12, { label: '12 board: after a few seconds the cords let go', bg: '#2A1A6A', o: { mode: 'open', openAt: w(6, 'let') - c11 }, cam: X.KC(c11, [[c11, 540, 960, 1.0], [c12, 540, 1000, 1.08]], false) });
  // ---------- V13 "and he gulps in air." (kitchen_a, as V9's framing): he stands up straight and heaves in huge breaths, a palm on his chest, relief ----------
  const o13 = {}, p13 = X.place(KA, SPA, 'hero', 'breathe259', o13, HM, -1), z13 = X.headZ(p13, 420);
  X.whip(c12, { dx: -150 });
  X.shot(KA, c12, c13, { label: '13 he gulps in air (relief)', cam: camMed(p13, c12, c13, z13, -0.3, 1.4), people: [X.who('me', p13, [[c12, 'breathe259', o13]])], fore: [layer(KA, 'mid')] });
  // ---------- V14 "That night, he lies awake in bed," (bed_teen_b_dark, bed.js): eyes wide at the ceiling ----------
  const BB = 'bed_teen_b_dark', o14 = { gulps: [1.1] }, p14 = X.place(BB, 'lieHead', 'hero', 'awake259', o14, 0.25, 1), z14 = X.headZ(p14, 400);
  X.whip(c13, { dx: 150 });
  X.shot(BB, c13, c14, { label: '14 that night he lies awake', cam: X.KC(c13, [[c13, p14.hx + 0.9 * p14.r, p14.hy + 1.3 * p14.r, z14 * 0.97], [c14, p14.hx + 0.85 * p14.r, p14.hy + 1.25 * p14.r, z14 * 1.05]]),
    people: [{ ...X.who('me', p14, [[c13, 'awake259', o14]], { clipBelow: p14.hy + 0.95 * p14.r }), front: true }], fore: [layer(BB, 'blanket')] });
  // ---------- V15 "scared to swallow." (bed_door, the reverse side of the room): he sits up on the bed, a hand at his throat, a careful tiny swallow ----------
  const BS = 'bed_door', o15 = { seated: 1, gulps: [w(7, 'swallow') - c14 - 0.05] }, p15 = X.place(BS, 'head', 'hero', 'swallow259', o15, 0.25, 1), z15 = X.headZ(p15, 400);
  (SE[BS] = SE[BS] || []).push(clinicSeat(X, { p: p15, act: 'swallow259', o: o15 }));
  X.whip(c14, { dx: -150 });
  X.shot(BS, c14, c15, { label: '15 scared to swallow (sits up on the bed)', cam: X.KC(c14, [[c14, p15.hx + 0.6 * p15.r, p15.hy + 1.3 * p15.r, z15 * 0.97], [c15, p15.hx + 0.6 * p15.r, p15.hy + 1.25 * p15.r, z15 * 1.05]]),
    people: [{ ...X.who('me', p15, [[c14, 'swallow259', o15]]), yaw: 0.5 }] });
  // ---------- V16 "At school, he laughs" (class_a, his desk) ----------
  const CA = 'class_a', o16 = { seated: 1, desk: 1 }, p16 = X.place(CA, desk(CA), 'hero', 'laugh259', o16, 0.25, 1), z16 = X.headZ(p16, 390); sit(CA, { p: p16, act: 'laugh259', o: o16 });
  X.whip(c15, { dx: 150 });
  X.shot(CA, c15, c16, { label: '16 at school he laughs', cam: X.KC(c15, [[c15, p16.hx, p16.hy + 1.4 * p16.r, z16 * 0.97], [c16, p16.hx, p16.hy + 1.35 * p16.r, z16 * 1.05]]),
    people: [{ ...X.who('me', p16, [[c15, 'laugh259', o16]], { clipBelow: pt(CA, 'deskTop')[1] + 30 }), yaw: 0.3 }] });
  // ---------- V17 "while telling his friends the story," (class_b): his friend laughs in front (the main subject); he tells it behind her, waving a hand ----------
  const CB = 'class_b', o17 = { seated: 1 }, mc = X.place(CB, [pt(CB, 'head')[0], 2240 - 0.4 * ppm(CB, 'head'), ppm(CB, 'head')], 'pal', 'friend259', o17, 0.25, -1);
  const pc = X.place(CB, [pt(CB, 'headL')[0], 1760 - 0.4 * ppm(CB, 'headL'), ppm(CB, 'headL')], 'hero', 'talk259', o17, 0.25, 1);
  sit(CB, { p: pc, act: 'talk259', o: o17 }); sit(CB, { p: mc, act: 'friend259', o: o17 });
  const xa = pc.hx - 1.3 * pc.r, xb = mc.hx + 1.4 * mc.r, cx17 = (xa + xb) / 2, z17 = min(1080 / (xb - xa), X.headZ(mc, 400)), cy17 = (pc.hy + mc.hy) / 2 + 1.0 * mc.r;
  X.whip(c16, { dx: -150 });
  X.shot(CB, c16, tGag, { label: '17 telling his friends the story', cam: X.KC(c16, [[c16, cx17, cy17, z17 * 0.97], [tGag, cx17, cy17, z17 * 1.03]]),
    people: [{ ...X.who('me', pc, [[c16, 'talk259', o17]], { clipBelow: 2250 }), yaw: 0.5 }, { ...X.who('pal', mc, [[c16, 'friend259', o17]], { clipBelow: 2250 }), yaw: 0.6 }] });
  // ---------- V18 THE GAG, HARD CUT (music stops) "and his spit goes the wrong way again." (class_orb, -8 -> 40 deg): mid-laugh the hand flies to his neck again ----------
  const CO = 'class_orb', OR2 = X.orbit(CO, tGag, END, { yaw0: 0, u: (x) => 0.89 * ss(x) }), gG = w(8, 'spit') - tGag - 0.05, o18 = { seated: 1, desk: 1, gulpAt: gG, coughs: [gG + 0.35, gG + 1.0] };
  const p18 = X.place(CO, desk(CO), 'hero', 'laugh259', o18, 0.25, 1), z18 = X.headZ(p18, 380); sit(CO, { p: p18, act: 'laugh259', o: o18 });
  X.shot(CO, tGag, END, { label: '18 gag: his spit goes the wrong way again (orbit)', so: OR2.so, cam: X.KC(tGag, [[tGag, p18.hx, p18.hy + 1.5 * p18.r, z18 * 1.0], [END, p18.hx, p18.hy + 1.4 * p18.r, z18 * 0.94]]),
    people: [{ ...X.who('me', p18, [[tGag, 'laugh259', o18]], { clipBelow: 2012 }), yawAt: OR2.yawAt }] });
  // ---------- plates: seats ----------
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['swallowed', 'spit', 'wrong', 'breathe', "here's", 'couch', 'laughing', 'pipe', 'kitchen', 'air', 'throat', 'cords', 'clamp', 'shut', 'squeak', 'dad', 'seconds', 'go', 'gulps', 'night', 'awake', 'scared', 'school', 'laughs', 'friends', 'again'], yAt: () => 1480 });
  X.sf(0.75, 'strain', -16); X.sf(c1 - 0.1, 'whoosh', -12); X.sf(w(2, 'laughing'), 'laugh', -18); X.sf(w(2, 'down') - 0.05, 'gulp', -12); X.sf(c4 - 0.1, 'whoosh', -11);
  X.sf(c7 + w(4, 'clamp') - c7, 'thump', -8); X.sf(w(5, 'breath'), 'wind', -18); X.sf(c10 + 0.3, 'thump', -16);
  for (let i = 0; i < 3; i++) X.sf(c11 + 0.25 + i * 0.5, 'tick', -18); X.sf(w(6, 'let'), 'pop', -12); X.sf(w(6, 'gulps'), 'wind', -14);
  X.sf(w(8, 'laughs'), 'laugh', -20); X.sf(tGag, 'lowhit', -10); X.sf(w(8, 'spit'), 'gulp', -12);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c2, c4, 'room']] });
}
