// kit/wide/v3l256.js (W3d 12-18): s256 "What If You Ignored a Sore Throat". From spec-skeleton.js (U1) + the v3l240 (class desk, ER propped), v3l251 (island, neckOf, sip),
// v3l253 (er2 beds, er2_w standing staff, lying doze), v3l243 (neck swelling = a skin-coloured bump + red flush) and v3l246 (couch orbit, sweat) patterns.
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s256-SHOTLIST.md. Real look: hero guyC base (s4 skin, black hair, quiff, no beard) in a violet tee;
// mom = girlA (female cast) in the hero's s4 skin + black hair (family rule); nurse nurseA. Hands go to the NECK (below the face) or the chest, never the eyes.
// Place budget (31.4 s): class 16%, er2 22%, bed 7%, kitchen 18%, bath 4%, living 17%, boards 20%. No board in 0-3 s; boards never back to back. Hard cut only at the gag (mom).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST, SKIN, HAIRC } from '../lib/real.js';
import { reach, shoulderOf, headOf, mouthOf } from './people.js';
import { sweatDrops } from '../lib/boards204.js';
import * as B from '../lib/boards256.js';
const ANG = ['class_a', 'er2_b', 'er2_w', 'class_orb', 'bed_teen_b_dark', 'kitchen2_i', 'bath_m', 'living_a', 'living_orb', 'er2_c', 'er2_a', 'kitchen2_b'];
const X = await S0('s256-ignored-sore-throat', ANG);
const { sin, cos, max, min, PI, abs, floor } = Math;
CAST.hero = { ...REAL_CAST.guyC, beard: null, hair: 'quiff', kind: 'tee', top: '#8C5AD8', pants: '#2A2E5A' };   // never change skin for a gag (red flush = a glow)
CAST.mom = { ...REAL_CAST.girlA, skin: SKIN.s4, hairCol: HAIRC.black, top: '#E84A8A' };                      // family rule: his s4 skin + black hair, long hair, pink sweater
CAST.nurse = { ...REAL_CAST.nurseA };
const SKH = CAST.hero.skin;
const lowB = (P, dx = 14) => { const S = shoulderOf(P); reach(P, 'B', [S[0] + dx, S[1] + 56], 0.2); };
const neckOf = (P) => { const S = shoulderOf(P), H = headOf(P); return [lerp(S[0], H[0], 0.55) + 8, lerp(S[1], H[1], 0.55) + 4]; };   // s251 / acts.js choke's neck
const chestOf = (P) => { const S = shoulderOf(P), M = mouthOf(P); return [M[0] - 6, S[1] + 32]; };
const gulpK = (t, gs = []) => { let k = 0; for (const g0 of gs) k = max(k, max(0, sin(PI * cl((t - g0 + 0.1) / 0.6)))); return k; };
// ---------- acts ----------
// throat256 {up, gulps}: at a desk: the front hand comes up to the front of his throat (neck, below the jaw), the back hand writes on the test; a hard gulp = head dips, wince
ACTIONS.throat256 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), k = ss((t - (o.up ?? 0)) / 0.3), gk = gulpK(t, o.gulps);
  const wo = o.wo ?? 0; P.head += 0.1 + 0.2 * gk + 0.03 * sin(t * 2) + wo * 0.08 * sin(t * 7); P.lean += 0.05 + 0.05 * gk + wo * 0.03 * sin(t * 3.5); const N = neckOf(P), rb = (1 + wo) * 3;
  reach(P, 'F', [lerp(S[0] + 30, N[0] + 20 + rb * cos(t * 8), k), lerp(S[1] + 56, N[1] + 13 + rb * sin(t * 8), k)], 1.1); P.hF = 'palm';   // the front palm on the front side of the neck, held out from the shoulder (no fold)
  reach(P, 'B', [S[0] + 34 + 6 * sin(t * 9) * (1 - gk), S[1] + 54 + 2 * sin(t * 13)], 0.2); P.hB = 'fist';   // the back hand keeps writing
  P.ex = gk > 0.2 || k > 0.6 ? 'pain' : 'focus'; P.mouth = 0.04 + 0.12 * gk; return P; };
// er256 {ex, m}: in the ER bed (bed.js body), scared, a small head shake
ACTIONS.er256 = (t, o = {}) => { const P = ACTIONS.bedHead(t, { exAt: [[0, o.ex || 'scared']] }); P.mouth = (o.m ?? 0.3) + 0.15 * sin(t * 7); P.head += 0.13 * sin(t * 4.2); P.lean += 0.03 * sin(t * 4.2 + 1); return P; };
// hold256 {}: staff standing straight, the front hand holds something up at shoulder height on the outer side (the IV bag), the back hand at the waist
ACTIONS.hold256 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss(t / 0.35);
  reach(P, 'F', [S[0] + 52, lerp(S[1] + 50, S[1] - 14, k) + 2 * sin(t * 2.4)], 1.2); P.hF = 'fist'; reach(P, 'B', [S[0] + 16, S[1] + 54], 0.2);
  P.ex = 'focus'; P.head = -0.06 + 0.05 * sin(t * 1.8); P.mouth = 0.08; return P; };
// doze256 {at}: lying in bed, a sniff, eyes heavy, asleep from 'at', a slow bob
ACTIONS.doze256 = (t, o = {}) => { const P = ACTIONS.bedHead(t, { ex: 'tired', lookAt: [[0, 0]] }), on = t >= (o.at ?? 1); P.ex = on ? 'asleep' : 'tired'; P.head = 0.1 + 0.07 * sin(t * 3.2) + 0.12 * sin(t * 1.9); P.mouth = on ? 0.18 + 0.12 * max(0, sin(t * 2.4)) : 0.04 + 0.2 * max(0, sin(t * 6)); return P; };
// sip256 {sip, down}: behind the island: the glass up to his mouth at 'sip', a big easy gulp, down at 'down', happy (no pain now)
ACTIONS.sip256 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), M0 = mouthOf(P), S = shoulderOf(P), k1 = ss((t - (o.sip ?? 0.3) + 0.3) / 0.3), k2 = ss((t - (o.down ?? 1)) / 0.3);
  const atM = [M0[0] + 8, M0[1] + 10], atC = [S[0] + 36, S[1] + 40], lap = [S[0] + 30, S[1] + 46];
  const T = k2 > 0 ? [lerp(atM[0], atC[0], k2), lerp(atM[1], atC[1], k2)] : [lerp(lap[0], atM[0], k1), lerp(lap[1], atM[1], k1)];
  reach(P, 'F', T, 0.7); P.hF = 'fist'; lowB(P); P.head += -0.1 * k1 * (1 - k2) + 0.08 * sin(t * 3.4); P.lean += 0.03 * sin(t * 2.2); P.mouth = k2 > 0.5 ? 0.45 : 0.1; P.ex = k2 > 0.3 ? 'happy' : 'calm'; return P; };
// mirror256 {at}: at the mirror, curious; on 'at' shocked, the front hand comes up to the swollen side of his neck
ACTIONS.mirror256 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'curious' }), S = shoulderOf(P), N = neckOf(P), k = ss((t - (o.at ?? 0.6)) / 0.3);
  reach(P, 'F', [S[0] + 26 + 4 * k, S[1] + 56 - 4 * k], 0.3); P.hF = 'open'; lowB(P, 12);
  P.ex = t > (o.at ?? 0.6) ? 'shocked' : 'curious'; P.mouth = 0.08 + 0.35 * k; P.head += 0.12 * k + 0.05 * sin(t * 4); P.lean += 0.03 * sin(t * 2.5); return P; };
// neck256 {}: on the couch, the palm pressed on the swollen side of the neck, worried, the head tilted away from it
ACTIONS.neck256 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), N = neckOf(P), k = ss(t / 0.3);
  P.head += 0.12 * k + 0.04 * sin(t * 2.6); reach(P, 'F', [S[0] + 30, S[1] + 58], 0.3); P.hF = 'palm'; lowB(P, 18); P.ex = t > 0.6 ? 'scared' : 'worried';
  P.mouth = 0.1 + 0.04 * sin(t * 5); return P; };
// fever256 {chest}: on the couch, fast shallow breaths (chest + shoulders heave, mouth open); from 'chest' the front palm goes to his chest
ACTIONS.fever256 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), br = sin(t * 10), k = ss((t - (o.chest ?? 1)) / 0.3), C = chestOf(P);
  P.lean += 0.02 * br - 0.03; P.head += 0.04 * br + 0.05 * sin(t * 2); reach(P, 'F', [lerp(S[0] + 30, C[0] + 4, k), lerp(S[1] + 56, C[1] + 2 * br, k)], 0.7); P.hF = 'palm'; lowB(P, 18);
  P.ex = 'pain'; P.mouth = 0.35 + 0.15 * br; P.mouthO = 1; return P; };
// bedUp256 {ex}: PROPPED UP in the ER bed (boss bed rule: shoulders + both arms above the blanket), the front forearm out on the blanket (the IV arm)
ACTIONS.bedUp256 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), br = sin(t * 2.2);
  P.lean += -0.06 + 0.03 * br; P.head += 0.05 + 0.1 * sin(t * 1.7); reach(P, 'F', [S[0] + 36, S[1] + 40 + 2 * br], 1.0); reach(P, 'B', [S[0] + 24, S[1] + 44 + 2 * br], 1.0); P.hF = P.hB = 'palm';
  P.ex = o.ex || 'tired'; P.mouth = 0.05; return P; };
// ahem256 {ahems}: at the table, hands on the table; a small throat-clear on each time (chest pumps, head dips, mouth closed tight)
ACTIONS.ahem256 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), a = gulpK(t, o.ahems);
  reach(P, 'F', [S[0] + 40, S[1] + 50], 0.2); P.hF = 'fist'; lowB(P, 22); P.head += 0.1 * a + 0.03 * sin(t * 2); P.lean += 0.05 * a; P.ex = a > 0.2 ? 'focus' : 'calm'; P.mouth = 0.02 + 0.1 * a; return P; };
// momKeys256 {at}: mom behind the island: on 'at' the front hand snatches the keys off the island top and lifts them high (outer side), wide-eyed, ready to go
ACTIONS.momKeys256 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), at = o.at ?? 0.6, k1 = ss((t - at + 0.25) / 0.25), k2 = ss((t - at) / 0.3);
  const low = [S[0] + 44, S[1] + 64], up = [S[0] + 56, S[1] - 26 + 3 * sin(t * 12)];
  reach(P, 'F', [lerp(S[0] + 30, low[0], k1 * (1 - k2)) + (up[0] - S[0] - 30) * k2, lerp(S[1] + 52, low[1], k1 * (1 - k2)) + (up[1] - S[1] - 52) * k2], 0.6); P.hF = 'fist'; lowB(P, 16);
  P.ex = k2 > 0.3 ? 'shocked' : 'worried'; P.mouth = 0.1 + 0.35 * k2; P.head += 0.06 * sin(t * 3) - 0.06 * k2; P.lean -= 0.03 * k2; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const desk = (ang, key = 'head', y) => { const m = ppm(ang, key); return [pt(ang, key)[0], (y ?? pt(ang, 'deskTop')[1]) - 0.4 * m, m]; };
  const propped = (ang, who, act, o, f = 1, dy = 1.05) => { const p0 = X.place(ang, 'head', who, act, o, 0.25, f), hd = pt(ang, 'head'); return X.place(ang, [hd[0] - 0.4 * p0.r * f, hd[1] - dy * p0.r, ppm(ang, 'head')], who, act, o, 0.25, f); };
  const jW = (p, act, o, t0, n = 'CF') => (t) => X.jointAt(p, act, t - t0, o, n);
  // the swelling on the front side of the neck, just under the jaw (live head joint)
  const swellAt = (p, act, o, t0, kf) => (g, tl, v, t) => { const h = X.jointAt(p, act, t - t0, o, 'Hd'), r = p.rh || p.r; B.swell(g, h[0] - p.f * 0.5 * r, h[1] + 0.92 * r, 0.72 * r, kf(t), SKH, -p.f, t); };
  // ---- word times (exact cloud words) ----
  const c1 = w(1, 'almost') - 0.05, c2 = w(1, "Here's") - 0.05, c3 = w(2, 'test') - 0.05, c4 = w(3, 'He') - 0.05, c5 = w(3, 'off') + 0.3, c6 = w(4, 'but') - 0.05, c7 = w(4, 'one') - 0.05;
  const c8 = w(5, 'germs') - 0.05, c9 = w(5, 'clot') + 0.25, c10 = w(7, 'In') - 0.05, c11 = w(7, 'scan') - 0.05, c12 = w(8, 'For') - 0.05, c13 = w(8, 'through') - 0.05;
  const tN = w(9, 'Now') - 0.05, tMom = w(9, 'mom') - 0.25;
  // ---------- V1 FRAME 0 (class_a): at his desk over a test, his hand already at his throat, a hard painful gulp; the back hand keeps writing ----------
  const CA = 'class_a', T1 = -0.6, o1 = { up: 0, wo: 1, gulps: [0.3 - T1, 1.2 - T1] }, p1 = X.place(CA, desk(CA), 'hero', 'throat256', o1, 0.25, 1), z1 = X.headZ(p1, 420), clipA = pt(CA, 'deskTop')[1] + 30; sit(CA, { p: p1, act: 'throat256', o: o1 });
  X.shot(CA, 0, c1, { label: '1 sore throat at his desk, he swallows hard (frame 0)', cam: X.KC(0, [[0, p1.hx + 0.3 * p1.r, p1.hy + 130 / z1, z1 * 0.96], [c1, p1.hx + 0.3 * p1.r, p1.hy + 130 / (z1 * 1.06), z1 * 1.06]]),
    people: [{ ...X.who('me', p1, [[T1, 'throat256', o1]], { clipBelow: clipA }), yaw: 0.5 }], fore: [layer(CA, 'mid')] });
  X.tops(0, c1, [(g, tl, v, t) => { const h = X.jointAt(p1, 'throat256', t - T1, o1, 'Hd'), r = p1.rh || p1.r; glow(g, h[0], h[1] + 1.15 * r, 0.32 * r, 'rgba(255,40,40,0.9)', 0.25 + 0.12 * sin(t * 8)); }]);
  // ---------- V2 "and almost died." flash-forward (er2_b): the same guy in an ER bed, scared, the monitor alarm ----------
  const E2 = 'er2_b', o2 = { ex: 'scared' }, p2 = X.place(E2, 'head', 'hero', 'er256', o2, 0.25, 1), z2 = X.headZ(p2, 400);
  X.whip(c1, { dx: 150 });
  X.shot(E2, c1, c2, { label: '2 almost died (flash-forward, ER bed)', so: { alarm: 1 }, cam: X.KC(c1, [[c1, p2.hx + 0.3 * p2.r, p2.hy + 0.9 * p2.r, z2 * 0.96], [c2, p2.hx + 0.3 * p2.r, p2.hy + 0.85 * p2.r, z2 * 1.05]]),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'er256', o2]], { clipBelow: p2.hy + 0.95 * p2.r }), front: true }], fore: [layer(E2, 'mid')] });
  // ---------- V3 "Here's why." (er2_w): the nurse alone, waist-up, holds up an IV bag (no SFX on Here's) ----------
  const EW = 'er2_w', oN = {}, pN = X.place(EW, 'nurse', 'nurse', 'hold256', oN, 0.25, -1), zW = X.headZ(pN, 430), hN = jW(pN, 'hold256', oN, c2), sB = 1.3 * pN.r;
  X.whip(c2, { dx: -150 });
  X.shot(EW, c2, c3, { label: "3 here's why (the nurse holds up an IV bag)", cam: X.KC(c2, [[c2, pN.hx - 0.9 * pN.r, pN.hy + 0.7 * pN.r, zW * 0.97], [c3, pN.hx - 0.9 * pN.r, pN.hy + 0.65 * pN.r, zW * 1.03]]),
    people: [X.who('nurse', pN, [[c2, 'hold256', oN]], { clipBelow: pN.hy + 3.45 * pN.r })], fore: [layer(EW, 'mid'), (g, tl, v, t) => { const h = hN(t); B.ivBag(g, h[0], h[1] + 1.0 * sB, sB, t); }] });
  X.key(c2 + 0.4, c3, 'ivbag', (t) => { const h = hN(t); return [h[0] - 0.36 * sB, h[1], h[0] + 0.36 * sB, h[1] + 1.0 * sB]; });
  // ---------- V4 ORBIT "test, his throat hurts so bad, he can barely swallow." (class_orb, -8 -> 46 deg): the hand comes to his throat on 'hurts', a big painful gulp on 'swallow' ----------
  const CO = 'class_orb', OR = X.orbit(CO, c3, c4, { yaw0: 0.15, u: (x) => 0.9 * ss(x) }), o4 = { up: w(2, 'hurts') - c3 - 0.2, gulps: [w(2, 'swallow') - c3] }, p4 = X.place(CO, desk(CO), 'hero', 'throat256', o4, 0.25, 1), z4 = X.headZ(p4, 380); sit(CO, { p: p4, act: 'throat256', o: o4 });
  X.whip(c3, { dx: 150 });
  X.shot(CO, c3, c4, { label: '4 orbit: his throat hurts, he can barely swallow (the test)', so: OR.so, cam: X.KC(c3, [[c3, p4.hx, p4.hy + 1.5 * p4.r, z4 * 1.0], [c4, p4.hx, p4.hy + 1.35 * p4.r, z4 * 0.96]]),
    people: [{ ...X.who('me', p4, [[c3, 'throat256', o4]], { clipBelow: pt(CO, 'deskTop')[1] + 30 }), yawAt: OR.yawAt }] });
  // ---------- V5 "He figures it's just a cold and sleeps it off." (bed_teen_b_dark): tissues by the bed, eyes droop, asleep on 'sleeps' ----------
  const o5 = { at: w(3, 'sleeps') - c4 }, p5 = X.place('bed_teen_b_dark', 'lieHead', 'hero', 'doze256', o5, 0.25, 1), z5 = X.headZ(p5, 390);
  X.whip(c4, { dx: -150 });
  X.shot('bed_teen_b_dark', c4, c5, { label: '5 just a cold: he sleeps it off (night, tissues)', cam: X.KC(c4, [[c4, p5.hx + 0.9 * p5.r, p5.hy + 1.3 * p5.r, z5 * 0.97], [c5, p5.hx + 0.85 * p5.r, p5.hy + 1.25 * p5.r, z5 * 1.05]]),
    people: [{ ...X.who('me', p5, [[c4, 'doze256', o5]], { clipBelow: p5.hy + 0.95 * p5.r }), front: true }], fore: [layer('bed_teen_b_dark', 'blanket'), (g) => B.tissues(g, p5.hx + 2.6 * p5.r, p5.hy + 1.9 * p5.r, 0.7 * p5.r)] });
  X.key(c4, c5, 'tissues', () => { const r = p5.r; return [p5.hx + 1.9 * r, p5.hy + 1.2 * r, p5.hx + 3.1 * r, p5.hy + 1.9 * r]; });
  // ---------- V6 "Days later, his throat feels better," (kitchen2_i, morning): behind the island he gulps orange juice, easy, happy ----------
  const KI = 'kitchen2_i', clipK = pt(KI, 'islandBack')[1] - 4, yIs = lerp(pt(KI, 'islandBack')[1], pt(KI, 'islandTop')[1], 0.45);
  const island = (who, act, o) => { const q0 = X.place(KI, 'islandHead', who, act, o, 0.25, 1); return X.place(KI, [q0.hx, clipK - 3.1 * q0.r, ppm(KI, 'islandHead')], who, act, o, 0.25, 1); };
  const o6 = { sip: w(4, 'throat') - c5, down: w(4, 'better') - c5 }, p6 = island('hero', 'sip256', o6), z6 = X.headZ(p6, 420), h6 = jW(p6, 'sip256', o6, c5), s6 = 0.62 * p6.r;
  X.whip(c5, { dx: 150 });
  X.shot(KI, c5, c6, { label: '6 days later: his throat feels better (he gulps juice)', cam: X.KC(c5, [[c5, p6.hx - 0.4 * p6.r, p6.hy + 1.6 * p6.r, z6 * 0.97], [c6, p6.hx - 0.4 * p6.r, p6.hy + 1.55 * p6.r, z6 * 1.05]]),
    people: [X.who('me', p6, [[c5, 'sip256', o6]], { clipBelow: clipK })], fore: [layer(KI, 'island'), (g, tl, v, t) => { const h = h6(t); B.ojGlass(g, h[0], h[1] + 0.4 * s6, s6, 1 - 0.7 * ss((t - c5 - o6.sip) / 0.6)); }] });
  X.key(c5, c6, 'glass', (t) => { const h = h6(t); return [h[0] - 0.33 * s6, h[1] - 0.5 * s6, h[0] + 0.33 * s6, h[1] + 0.5 * s6]; });
  // ---------- V7 "but his neck swells up" (bath_m mirror): one side of his neck puffs out on 'swells' (same skin + a red flush); shocked, the hand comes up ----------
  const BM = 'bath_m', tSw = w(4, 'swells'), o7 = { at: tSw - c6 + 0.2 }, p7 = standOn(X, BM, 'mir', 'hero', 'mirror256', o7, 1), z7 = X.headZ(p7, 440);
  X.whip(c6, { dx: -150 });
  X.shot(BM, c6, c7, { label: '7 his neck swells up (mirror)', cam: X.KC(c6, [[c6, p7.hx + 0.2 * p7.r, p7.hy + 110 / z7, z7 * 0.97], [c7, p7.hx + 0.3 * p7.r, p7.hy + 110 / z7, z7 * 1.06]]),
    people: [X.who('me', p7, [[c6, 'mirror256', o7]])], fore: [layer(BM, 'vanity')] });
  X.tops(c6, c7, [swellAt(p7, 'mirror256', o7, c6, (t) => ss((t - tSw + 0.1) / 0.5))]);
  // ---------- V8 "on one side. Inside his neck," (living_a couch): the palm on the swollen side, worried; a slow creep toward the neck ----------
  const LA = 'living_a', o8 = {}, q8 = seated(LA, 'couchHip', 'hero', 'neck256', o8), p8 = q8.p, z8 = X.headZ(p8, 420);
  X.whip(c7, { dx: 150 });
  X.shot(LA, c7, c8, { label: '8 on one side: hand on the swollen neck (couch)', cam: X.KC(c7, [[c7, p8.hx + 0.2 * p8.r, p8.hy + 90 / z8, z8 * 0.97], [c8, p8.hx + 0.35 * p8.r, p8.hy + 0.5 * p8.r, z8 * 1.07]]),
    people: [X.who('me', p8, [[c7, 'neck256', q8.o]])], fore: [layer(LA, 'table')] });
  X.tops(c7, c8, [swellAt(p8, 'neck256', q8.o, c7, () => 1)]);
  // ---------- V9 [board] "the germs spread into a big vein and make a clot.": germs cross into the big neck vein and clump into a dark clot on 'clot' ----------
  X.whip(c8, { zoom: 0.16 });
  X.board(B.neckBoard, c8, c9, { label: '9 board: germs spread into the big neck vein, a clot forms', bg: '#D2604A', o: { clotAt: w(5, 'clot') - c8 }, cam: X.KC(c8, [[c8, 540, 960, 1.0], [c9, 540, 1000, 1.08]], false) });
  // ---------- V10 ORBIT "Then a fever hits, and he can't catch his breath." (living_orb): flushed, sweating, panting; the palm to his chest on 'breath' ----------
  const LO = 'living_orb', OR2 = X.orbit(LO, c9, c10, { yaw0: 0.15 }), o10 = { chest: w(6, 'catch') - c9 }, q10 = seated(LO, 'couchHip2', 'hero', 'fever256', o10), p10 = q10.p, z10 = X.headZ(p10, 400);
  X.whip(c9, { dx: -150 });
  X.shot(LO, c9, c10, { label: "10 orbit: a fever hits, he can't catch his breath", so: OR2.so, cam: X.KC(c9, [[c9, p10.hx + 0.3 * p10.r, p10.hy + 1.6 * p10.r, z10 * 0.97], [c10, p10.hx + 0.4 * p10.r, p10.hy + 1.7 * p10.r, z10 * 1.02]]),
    people: [{ ...X.who('me', p10, [[c9, 'fever256', q10.o]], { clipBelow: p10.hy + 3.2 * p10.r }), yawAt: OR2.yawAt }] });
  X.tops(c9, c10, [(g, tl, v, t) => { const h = X.jointAt(p10, 'fever256', t - c9, q10.o, 'Hd'), r = p10.rh || p10.r, k = ss((t - w(6, 'fever')) / 0.3);
    glow(g, h[0], h[1] + 0.15 * r, 0.75 * r, 'rgba(255,50,50,0.9)', 0.22 * k); sweatDrops(g, h[0], h[1], r, t - c9, 3, k); }]);
  // ---------- V11 "In the ER," (er2_c): in an ER bed, scared ----------
  const E11 = 'er2_c', o11 = { ex: 'scared', m: 0.35 }, p11 = X.place(E11, 'head', 'hero', 'er256', o11, 0.25, 1), z11 = X.headZ(p11, 390);
  X.whip(c10, { dx: 150 });
  X.shot(E11, c10, c11, { label: '11 in the ER', so: { alarm: 1 }, cam: X.KC(c10, [[c10, p11.hx + 0.6 * p11.r, p11.hy + 0.6 * p11.r, z11 * 0.97], [c11, p11.hx + 0.6 * p11.r, p11.hy + 0.55 * p11.r, z11 * 1.04]]),
    people: [{ ...X.who('me', p11, [[c10 - 1, 'er256', o11]], { clipBelow: p11.hy + 0.95 * p11.r }), front: true }], fore: [layer(E11, 'blanket'), layer(E11, 'rails')] });
  // ---------- V12 [board] "a scan shows the infection in his lungs.": the scan bar sweeps, cloudy spots bloom in both lungs ----------
  X.whip(c11, { zoom: 0.16 });
  X.board(B.lungBoard, c11, c12, { label: '12 board: the scan shows the infection in his lungs', bg: '#070A18', o: { spotsAt: w(7, 'infection') - c11 }, cam: X.KC(c11, [[c11, 540, 900, 1.0], [c12, 540, 900, 1.08]], false) });
  // ---------- V13 "For weeks, he gets antibiotics" (er2_a): propped up, the IV tube runs from the bag to his arm; a wall calendar flips WEEK 1 -> 3 ----------
  const EA = 'er2_a', oA = { ex: 'tired' }, pA = propped(EA, 'hero', 'bedUp256', oA, 1, 1.7), zA = X.headZ(pA, 400); sit(EA, { p: pA, act: 'bedUp256', o: oA });
  const IV = pt(EA, 'iv'), hA = jW(pA, 'bedUp256', oA, c12), sI = 1.1 * pA.r, ivTop = [pA.hx + 1.75 * pA.r, pA.hy - 0.7 * pA.r];
  const calX = pA.hx - 1.95 * pA.r, calY = pA.hy - 1.2 * pA.r, tW = [w(8, 'weeks'), w(8, 'gets'), w(8, 'antibiotics') + 0.3];
  X.whip(c12, { dx: -150 });
  X.shot(EA, c12, c13, { label: '13 for weeks: antibiotics through the IV (calendar flips)', cam: X.KC(c12, [[c12, pA.hx - 0.3 * pA.r, pA.hy + 1.5 * pA.r, zA * 0.95], [c13, pA.hx - 0.2 * pA.r, pA.hy + 1.45 * pA.r, zA * 1.04]]),
    people: [{ ...X.who('me', pA, [[c12, 'bedUp256', oA]], { clipBelow: pA.hy + 3.3 * pA.r }), yaw: 0.5 }],
    fore: [(g, tl, v, t) => { const n = 1 + tW.filter((d) => t > d + 0.2).length - 1, fl = tW.reduce((a, d) => (t > d - 0.2 && t < d + 0.2 ? (t - d + 0.2) / 0.4 : a), 0); B.calendar(g, calX, calY, 0.9 * pA.r, min(3, max(1, n)), fl); },
      layer(EA, 'blanket'), layer(EA, 'rails'), (g, tl, v, t) => { g.save(); g.strokeStyle = '#9AA4B4'; g.lineWidth = 0.09 * pA.r; g.beginPath(); g.moveTo(ivTop[0], ivTop[1] - 0.95 * sI); g.lineTo(ivTop[0], ivTop[1] - 4 * pA.r); g.stroke(); g.restore(); B.ivBag(g, ivTop[0], ivTop[1], sI, t); const h = hA(t); B.tube(g, [[ivTop[0], ivTop[1]], [ivTop[0], ivTop[1] + 2.5 * pA.r], [h[0] - 1.5 * pA.r, h[1] - 0.6 * pA.r], [h[0] - 0.25 * pA.r * pA.f, h[1] - 0.1 * pA.r]], pA.r); }] });
  X.key(c12, c13, 'calendar', () => [calX - 0.55 * pA.r, calY - 0.65 * pA.r, calX + 0.55 * pA.r, calY + 0.65 * pA.r]);
  // ---------- V14 [board] "through a tube in his arm.": the IV drips, the tube runs down to his taped forearm ----------
  X.whip(c13, { zoom: 0.16 });
  X.board(B.ivBoard, c13, tN, { label: '14 board: the drip runs through the tube into his arm', bg: '#3E8FB0', diagram: false, o: { skin: SKH }, cam: X.KC(c13, [[c13, 540, 960, 1.0], [tN, 540, 1000, 1.06]], false) });
  // ---------- V15 "Now if he even clears his throat," (kitchen2_b, home): at the table, a small 'ahem' on 'clears' + 'throat' (whip in, music still on) ----------
  const KB = 'kitchen2_b', o15 = { ahems: [w(9, 'clears') - tN, w(9, 'throat') - tN] }, p15 = X.place(KB, [0, 1.15, -1.18], 'hero', 'ahem256', o15, 0.25, 1), z15 = X.headZ(p15, 410), tb15 = X.proj(KB, [0, 0.78, -1.03])[1];
  X.whip(tN, { dx: 150 });
  X.shot(KB, tN, tMom, { label: '15 now if he even clears his throat (kitchen table)', cam: X.KC(tN, [[tN, p15.hx + 0.2 * p15.r, p15.hy + 1.0 * p15.r, z15 * 0.97], [tMom, p15.hx + 0.2 * p15.r, p15.hy + 0.95 * p15.r, z15 * 1.04]]),
    people: [X.who('me', p15, [[tN, 'ahem256', o15]], { clipBelow: tb15 })], fore: [layer(KB, 'mid')] });
  X.tops(tN, tMom, [(g, tl, v, t) => { const h = X.jointAt(p15, 'ahem256', t - tN, o15, 'Hd'), r = p15.rh || p15.r; B.ahem(g, h[0] + p15.f * 0.95 * r, h[1] + 0.55 * r, 0.6 * r, gulpK(t - tN, o15.ahems)); }]);
  // ---------- V16 THE GAG, HARD CUT (music stops) "his mom grabs the car keys." (kitchen2_i): mom snatches the keys off the island and holds them up, ready ----------
  const oM = { at: w(9, 'grabs') - tMom }, pM = island('mom', 'momKeys256', oM), zM = X.headZ(pM, 400), hM = jW(pM, 'momKeys256', oM, tMom), sK = 0.75 * pM.r, kx0 = pM.hx + 1.25 * pM.r * pM.f;
  X.shot(KI, tMom, END, { label: '16 gag: mom grabs the car keys', cam: X.KC(tMom, [[tMom, pM.hx + 0.2 * pM.r, pM.hy + 1.3 * pM.r, zM * 1.0], [END, pM.hx + 0.2 * pM.r, pM.hy + 1.25 * pM.r, zM * 1.05]]),
    people: [X.who('mom', pM, [[tMom - 0.3, 'momKeys256', oM]], { clipBelow: clipK })],
    fore: [layer(KI, 'island'), (g, tl, v, t) => { const held = t > tMom + oM.at - 0.05, h = hM(t); if (held) B.keys(g, h[0], h[1] + 0.35 * sK, sK, t); else B.keys(g, kx0, yIs - 0.6 * sK, sK, 0); }] });
  X.key(tMom, END, 'keys', (t) => { const held = t > tMom + oM.at - 0.05, h = held ? hM(t) : [kx0, yIs - 0.95 * sK]; return [h[0] - 0.6 * sK, h[1] - 0.45 * sK, h[0] + 0.6 * sK, h[1] + 1.25 * sK]; });
  // ---------- plates: the ER alarm glow + seats ----------
  const alarm = (ang) => (g, tl, v, so, t) => { (SE[ang] || []).forEach((f) => f()); const M = pt(ang, 'monitor'); if (so.alarm && M) glow(g, M[0], M[1], 300, 'rgba(255,40,40,0.9)', 0.3 + 0.3 * (sin(t * 12) > 0 ? 1 : 0)); };
  for (const a of ANG) regPlate(a, /^er2_/.test(a) ? alarm(a) : () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['sore', 'throat', 'died.', 'test,', 'swallow.', 'cold', 'sleeps', 'better,', 'neck', 'swells', 'germs', 'vein', 'clot.', 'fever', 'breath.', 'er,', 'scan', 'lungs.', 'weeks,', 'antibiotics', 'tube', 'arm.', 'clears', 'mom', 'car', 'keys.'], yAt: () => 1480 });
  X.sf(c1 - 0.1, 'whoosh', -12); X.sf(c1 + 0.1, 'beep', -14); X.sf(c1 + 0.5, 'beep', -14); X.sf(c8 - 0.1, 'whoosh', -12);
  X.sf(w(5, 'clot') + 0.05, 'squish', -14); X.sf(c11 + 0.15, 'scan', -16); X.sf(w(8, 'weeks') + 0.1, 'ding', -16); X.sf(tMom, 'lowhit', -9); X.sf(w(9, 'grabs') + 0.1, 'rattle', -12); X.sf(w(2, 'swallow') + 0.05, 'gulp', -14);
  return X.done({ music: { t0: 0, t1: tMom }, beds: [[0, c1, 'room'], [c1, c3, 'ward']] });
}
