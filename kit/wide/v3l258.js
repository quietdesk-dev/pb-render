// kit/wide/v3l258.js (W3j 12-18): s258 "What If You Yelled at Your Game Too Loud". From spec-skeleton.js (U1) + the v3l241 (couch gaming orbit + controller pad),
// v3l256 (class desk, kitchen2 island + table, neckOf) and v3l254 (clinic flash-forward, clinic_b doctor + lightbox) patterns. Shot list: Videos\Powerbound\shorts-v3\READY-1218\s258-SHOTLIST.md.
// Real look: hero = guyA base with s3 skin + dark-brown curly hair, a cyan gamer tee, a 2D headset (X.tops, follows the head); mom = girlA in the SAME s3 skin + dark-brown hair
// (family rule, female cast); doctor = docB. Hands go to the controller or the NECK (below the face), never the eyes. No stand-up, no lean in 0-2 s. No two-shots.
// Place budget (31.0 s): living 22% (runs <= 4.4 s), kitchen 16%, bed 14%, clinic 13%, class 6%, boards 29%. No board in 0-3 s; boards never back to back. Hard cut only at the gag.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carSeat, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST, SKIN, HAIRC } from '../lib/real.js';
import { reach, shoulderOf, headOf } from './people.js';
import * as B from '../lib/boards258.js';
const ANG = ['living_a', 'clinic_a', 'living_w', 'living_orb', 'bed_teen_s_dark', 'kitchen2_i', 'kitchen2_b', 'clinic_b', 'class_a', 'bed_teen_s'];
const X = await S0('s258-yelled-at-game-lost-voice', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.hero = { ...REAL_CAST.guyA, skin: SKIN.s3, hairCol: HAIRC.dkbrown, kind: 'tee', top: '#2FB8E8', pants: '#2A2E5A' };   // never change skin for a gag
CAST.mom = { ...REAL_CAST.girlA, skin: SKIN.s3, hairCol: HAIRC.dkbrown, top: '#F07A9A' };                                  // family rule: his s3 skin + dark-brown hair
CAST.doc = { ...REAL_CAST.docB };
const SKH = CAST.hero.skin;
const neckOf = (P) => { const S = shoulderOf(P), H = headOf(P); return [lerp(S[0], H[0], 0.55) + 8, lerp(S[1], H[1], 0.55) + 4]; };   // s251 / s256 neck
const inWin = (t, W) => (W || []).some(([a, b]) => t >= a && t < b);
// ---------- acts (seated unless said; hands from the shoulder; the back hand goes to the NECK, never the face) ----------
// game258 {scr: [[a, b]] scream windows, grab: t (the back hand to his throat from then, the controller stays in the front hand), gex, gm, ex, seated}
ACTIONS.game258 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: o.seated ?? 1 }), S = shoulderOf(P), sc = inWin(t, o.scr) ? 1 : 0, gk = ss((t - (o.grab ?? 99)) / 0.25);
  P.lean += 0.08 + 0.08 * sc + 0.03 * sin(t * 7) * sc; P.head += -0.1 * sc + 0.04 * sin(t * 13) * sc + 0.1 * gk;
  reach(P, 'F', [S[0] + 40 + 3 * sin(t * 13), S[1] + 50 - 5 * sc], 0); P.hF = 'grip';
  const N = neckOf(P), B0 = [S[0] + 8 - 2 * sin(t * 11), S[1] + 54 - 5 * sc];
  reach(P, 'B', [lerp(B0[0], N[0] + 14, gk), lerp(B0[1], N[1] + 12, gk)], 1.1 * gk); P.hB = gk > 0.5 ? 'palm' : 'grip';
  P.ex = gk > 0.3 ? (o.gex || 'shocked') : sc ? 'angry' : (o.ex || 'focus'); P.mouth = gk > 0.3 ? (o.gm ?? 0.35) : sc ? 0.85 + 0.1 * sin(t * 25) : 0.1; P.mouthO = sc || gk > 0.3 ? 1 : 0; return P; };
// mute258 {at, seated, dangle}: he tries to answer: at 'at' the mouth opens wide, nothing; the back hand comes up to his throat, shocked; the front hand rests low
ACTIONS.mute258 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: o.seated, dangle: o.dangle, swing: o.dangle ? 0.03 : 0 }), S = shoulderOf(P), at = o.at ?? 0.3, k = ss((t - at) / 0.25), N = neckOf(P);
  reach(P, 'F', [S[0] + 34, S[1] + 58], 0.3); P.hF = 'fist'; reach(P, 'B', [lerp(S[0] + 22, N[0] + 14, k), lerp(S[1] + 58, N[1] + 12, k)], 1.1); P.hB = k > 0.5 ? 'palm' : 'fist';
  P.ex = k > 0.3 ? 'shocked' : 'calm'; P.mouth = 0.08 + 0.6 * k * (0.85 + 0.15 * sin(t * 9)); P.mouthO = k > 0.2 ? 1 : 0; P.head += 0.04 * sin(t * 3) - 0.05 * k; return P; };
// talk258 {talk: [a, b]}: mom (standing behind the island), a coffee mug in the front hand at her chest, the back hand open at her side; her mouth moves while she asks
ACTIONS.talk258 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), on = inWin(t, [o.talk || [0, 1]]);
  reach(P, 'F', [S[0] + 34, S[1] + 34 + 2 * sin(t * 2)], 0.8); P.hF = 'fist'; reach(P, 'B', [S[0] + 26 + 6 * sin(t * 3), S[1] + 50 - 8 * on], 0.3); P.hB = 'open';
  P.ex = 'curious'; P.mouth = on ? 0.15 + 0.3 * abs(sin(t * 11)) : 0.08; P.mouthO = on ? 1 : 0; P.head += 0.06 * sin(t * 2.4) - 0.05 * on; return P; };
// pad258: standing behind the island, both hands hold a notepad up at chest height (below the chin); lips pressed, a small nod
ACTIONS.pad258 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss(t / 0.3);
  reach(P, 'F', [S[0] + 48, lerp(S[1] + 56, S[1] + 22, k)], 1.0); P.hF = 'fist'; reach(P, 'B', [S[0] + 30, lerp(S[1] + 60, S[1] + 28, k)], 1.0); P.hB = 'fist';
  P.ex = 'flat'; P.mouth = 0.02; P.head += 0.06 * sin(t * 4); return P; };
// desk258 {shake}: at his school desk, hands folded on the desk, lips pressed; from 'shake' a slow 'no' head shake
ACTIONS.desk258 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), sk = ss((t - (o.shake ?? 99)) / 0.2);
  reach(P, 'F', [S[0] + 44, S[1] + 50], 0.2); P.hF = 'fist'; reach(P, 'B', [S[0] + 30, S[1] + 52], 0.2); P.hB = 'fist';
  P.ex = sk > 0 ? 'worried' : 'flat'; P.mouth = 0.02; P.head = 0.05 + 0.12 * sk * sin(t * 9); return P; };
// point258: the doctor on her stool points up and back at the screen (front hand), the back hand on her knee (= v3l254 point254)
ACTIONS.point258 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), k = ss(t / 0.35); reach(P, 'F', [lerp(S[0] + 30, S[0] + 62, k), lerp(S[1] + 50, S[1] - 18, k)], 1.0); P.hF = 'open';
  reach(P, 'B', [S[0] + 26, S[1] + 62], 0.3); P.ex = 'focus'; P.head = -0.1 + 0.04 * sin(t * 2); P.mouth = 0.1 + 0.15 * max(0, sin(t * 7)); return P; };
// win258 {shrug}: on the bed edge, the controller in the front hand; from 'shrug' the back hand opens out at the side (palm up), shoulders up, a sheepish grin
ACTIONS.win258 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), k = ss((t - (o.shrug ?? 0.4)) / 0.3) * (0.85 + 0.15 * sin(t * 4));
  reach(P, 'F', [S[0] + 40, S[1] + 50], 0); P.hF = 'grip'; reach(P, 'B', [lerp(S[0] + 8, S[0] - 34, k), lerp(S[1] + 54, S[1] + 12, k)], 0.6); P.hB = k > 0.5 ? 'open' : 'grip';
  P.head = 0.12 * k + 0.04 * sin(t * 3); P.ex = 'grin'; P.mouth = 0.12; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const desk = (ang, key = 'head', y) => { const m = ppm(ang, key); return [pt(ang, key)[0], (y ?? pt(ang, 'deskTop')[1]) - 0.4 * m, m]; };
  const jW = (p, act, o, t0, n = 'CF') => (t) => X.jointAt(p, act, t - t0, o, n);
  const HD = (p, act, o, t0) => (t) => X.jointAt(p, act, t - t0, o, 'Hd');
  const mouthW = (p, act, o, t0) => (t) => { const h = X.jointAt(p, act, t - t0, o, 'Hd'), r = p.rh || p.r; return [h[0] + p.f * 0.08 * r, h[1] + 0.55 * r]; };
  // the headset on his head (+ the mute badge from tMute)
  const hsT = (p, act, o, t0, mute = () => 0) => (g, tl, v, t) => { B.headset(g, HD(p, act, o, t0)(t), p.rh || p.r, p.f, t, mute(t)); };
  // the controller between his hands (both, or the front hand alone once 'grab' has happened)
  // kf(t) 0..1 = how far the controller has moved into the front hand alone (eased with the grab, so it never floats or snaps)
  const pad = (p, act, o, t0, kf = () => 0) => (g, tl, v, t) => { const a = X.jointAt(p, act, t - t0, o, 'CF'), b = X.jointAt(p, act, t - t0, o, 'CB'), s = p.r / 80, k = cl(kf(t)), c = [lerp((a[0] + b[0]) / 2, a[0], k), lerp((a[1] + b[1]) / 2, a[1], k)];
    B.controller(g, c[0], c[1], s, -0.3 * p.f * k, t); for (const h of k > 0.05 ? [a] : [a, b]) { g.fillStyle = INK; g.beginPath(); g.arc(h[0], h[1], 0.3 * p.r, 0, 7); g.fill(); g.fillStyle = SKH; g.beginPath(); g.arc(h[0], h[1], 0.24 * p.r, 0, 7); g.fill(); } };
  const padKey = (p, act, o, t0) => (t) => { const a = X.jointAt(p, act, (t ?? t0 + 0.5) - t0, o, 'CF'), s = p.r / 80; return [a[0] - 1.7 * s * 80 / 2, a[1] - 0.6 * s * 80, a[0] + 1.7 * s * 80 / 2, a[1] + 0.6 * s * 80]; };
  const tvGlow = (p) => (g, tl, v, t) => glow(g, p.hx + 2.5 * p.r * p.f, p.hy, 3.2 * p.r, 'rgba(120,170,255,1)', 0.1 + 0.05 * sin(t * 17));
  // ---- word times (exact cloud words) ----
  const c1 = w(1, 'lost') - 0.05, c2 = w(2, 'Late') - 0.05, c3 = w(2, 'and') - 0.05, c4 = w(3, 'Suddenly') - 0.05, c5 = w(4, 'Inside') - 0.05, c6 = w(4, 'on') + 0.0;
  const c7 = w(4, 'bursts') - 0.05, c8 = w(5, 'yelling'), c9 = w(6, 'In') - 0.15, c10 = w(6, 'and') - 0.05, c11 = w(7, 'The') - 0.05, c12 = w(7, 'throat') - 0.05;
  const c13 = w(8, "He's") - 0.05, c14 = w(8, 'or') - 0.05, tGag = w(9, 'His') - 0.05, c16 = w(9, 'and') - 0.05;
  // ---------- V1 FRAME 0 (living_a, evening): on the couch, headset on, controller in both hands, SCREAMING at his game ----------
  const LA = 'living_a', o1 = { scr: [[-1, 9]] }, q1 = seated(LA, 'couchHip', 'hero', 'game258', o1), p1 = q1.p, z1 = X.headZ(p1, 400), T1 = -0.5;
  X.shot(LA, 0, c1, { label: '1 he yells at his game (frame 0)', cam: X.KC(0, [[0, p1.hx + 0.3 * p1.r, p1.hy + 1.5 * p1.r, z1 * 0.97], [c1, p1.hx + 0.3 * p1.r, p1.hy + 1.45 * p1.r, z1 * 1.05]]),
    people: [X.who('me', p1, [[T1, 'game258', q1.o]])], fore: [layer(LA, 'table'), pad(p1, 'game258', q1.o, T1), tvGlow(p1), (g, tl, v, t) => B.shout(g, mouthW(p1, 'game258', q1.o, T1)(t), 1.1 * p1.r, t, 1, p1.f)] });
  X.tops(0, c1, [hsT(p1, 'game258', q1.o, T1)]); X.key(0, c1, 'pad', padKey(p1, 'game258', q1.o, T1));
  // ---------- V2 "lost his voice. Here's why." flash-forward (clinic_a): on the exam table, he tries to talk, nothing; the hand to his throat, an empty bubble ----------
  const CA = 'clinic_a', o2 = { at: w(1, 'voice') - c1, dangle: 1 }, q2 = seated(CA, 'patHip', 'hero', 'mute258', o2, 1), p2 = q2.p, z2 = X.headZ(p2, 380), m2 = mouthW(p2, 'mute258', q2.o, c1);
  X.whip(c1, { dx: 150 });
  X.shot(CA, c1, c2, { label: '2 lost his voice (flash-forward, clinic)', cam: X.KC(c1, [[c1, p2.hx + 0.5 * p2.r, p2.hy + 1.3 * p2.r, z2 * 0.97], [c2, p2.hx + 0.5 * p2.r, p2.hy + 1.25 * p2.r, z2 * 1.04]]),
    people: [X.who('me', p2, [[c1, 'mute258', q2.o]])] });
  X.tops(c1, c2, [(g, tl, v, t) => { const M = m2(t), r = p2.rh; B.bubble(g, M[0] + 2.0 * r, M[1] - 1.6 * r, 1.9 * r, 1.0 * r, '...', M[0] + 0.6 * r, M[1], ss((t - w(1, 'voice') - 0.1) / 0.3)); }]);
  // ---------- V3 [board] "Late at night, his team is losing," the TV (whole), the clock near midnight, LOSING ----------
  X.whip(c2, { zoom: 0.16 });
  X.board(B.tvBoard, c2, c3, { label: '3 board: late at night, his team is losing (the TV)', bg: '#1A1046', diagram: false, o: { skin: SKH }, cam: X.KC(c2, [[c2, 540, 960, 1.0], [c3, 540, 930, 1.06]], false) });
  // ---------- V4 "and he screams into his headset." (living_w, the high side): screaming into the mic ----------
  const LW = 'living_w', o4 = { scr: [[w(2, 'screams') - c3 - 0.1, 9]] }, q4 = seated(LW, 'couchHip', 'hero', 'game258', o4), p4 = q4.p, z4 = X.headZ(p4, 320);
  X.whip(c3, { dx: -150 });
  X.shot(LW, c3, c4, { label: '4 he screams into his headset', cam: X.KC(c3, [[c3, p4.hx + 0.2 * p4.r, p4.hy + 1.6 * p4.r, z4 * 0.97], [c4, p4.hx + 0.2 * p4.r, p4.hy + 1.55 * p4.r, z4 * 1.05]]),
    people: [X.who('me', p4, [[c3, 'game258', q4.o]])], fore: [layer(LW, 'table'), pad(p4, 'game258', q4.o, c3), tvGlow(p4), (g, tl, v, t) => B.shout(g, mouthW(p4, 'game258', q4.o, c3)(t), 1.1 * p4.r, t, ss((t - w(2, 'screams')) / 0.15), p4.f)] });
  X.tops(c3, c4, [hsT(p4, 'game258', q4.o, c3)]); X.key(c3, c4, 'pad', padKey(p4, 'game258', q4.o, c3));
  // ---------- V5 ORBIT "Suddenly, his voice cracks and goes rough." (living_orb): mid-scream; on 'cracks' his hand flies to his throat, a broken sound wave ----------
  const LO = 'living_orb', OR = X.orbit(LO, c4, c5, { yaw0: 0.15 }), tCr = w(3, 'cracks'), o5 = { scr: [[-1, tCr - c4]], grab: tCr - c4 - 0.05, gex: 'shocked', gm: 0.45 }, q5 = seated(LO, 'couchHip2', 'hero', 'game258', o5), p5 = q5.p, z5 = X.headZ(p5, 400);
  X.whip(c4, { dx: 150 });
  X.shot(LO, c4, c5, { label: '5 orbit: his voice cracks, the hand to his throat', so: OR.so, cam: X.KC(c4, [[c4, p5.hx + 0.3 * p5.r, p5.hy + 1.6 * p5.r, z5 * 0.97], [c5, p5.hx + 0.4 * p5.r, p5.hy + 1.7 * p5.r, z5 * 1.03]]),
    people: [{ ...X.who('me', p5, [[c4, 'game258', q5.o]], { clipBelow: p5.hy + 3.2 * p5.r }), yawAt: OR.yawAt }],
    fore: [pad(p5, 'game258', q5.o, c4, (t) => ss((t - tCr + 0.05) / 0.08)), (g, tl, v, t) => { const M = mouthW(p5, 'game258', q5.o, c4)(t); if (t < tCr) B.shout(g, M, 1.1 * p5.r, t, 1, p5.f); else B.crack(g, M, 1.0 * p5.r, t, ss((t - tCr) / 0.12), p5.f); }] });
  X.tops(c4, c5, [hsT(p5, 'game258', q5.o, c4)]); X.key(c4, c5, 'pad', padKey(p5, 'game258', q5.o, c4));
  // ---------- V6 [board] "Inside his throat, a tiny blood vessel" (push into his mouth, down to the cords slapping; the vessel) ----------
  X.whip(c5, { zoom: 0.16 });
  X.board(B.throatBoard, c5, c6, { label: '6 board: inside his throat, the cords + a tiny blood vessel', bg: '#7A1838', o: { mode: 'yell', vesAt: w(4, 'blood') - c5, skin: SKH }, cam: X.KC(c5, [[c5, 540, 960, 1.0], [c6, 540, 970, 1.04]], false) });
  // ---------- V7 "on his vocal cords" (living_a, close): still screaming, straining ----------
  const o7 = { scr: [[-1, 9]] }, q7 = seated(LA, 'couchHip', 'hero', 'game258', o7), p7 = q7.p, z7 = X.headZ(p7, 460);
  X.whip(c6, { dx: -150 });
  X.shot(LA, c6, c7, { label: '7 he keeps screaming (close)', cam: X.KC(c6, [[c6, p7.hx + 0.3 * p7.r, p7.hy + 1.3 * p7.r, z7 * 0.98], [c7, p7.hx + 0.3 * p7.r, p7.hy + 1.25 * p7.r, z7 * 1.04]]),
    people: [X.who('me', p7, [[c6, 'game258', q7.o]])], fore: [layer(LA, 'table'), pad(p7, 'game258', q7.o, c6), tvGlow(p7), (g, tl, v, t) => B.shout(g, mouthW(p7, 'game258', q7.o, c6)(t), 1.1 * p7.r, t, 1, p7.f)] });
  X.tops(c6, c7, [hsT(p7, 'game258', q7.o, c6)]);
  // ---------- V8 [board] "bursts." the vessel bursts, the bleed spreads over the cord ----------
  X.whip(c7, { zoom: 0.16 });
  X.board(B.throatBoard, c7, c8, { label: '8 board: the vessel bursts (bleed on the cord)', bg: '#7A1838', o: { mode: 'burst', at: w(4, 'bursts') - c7 + 0.05, skin: SKH }, cam: X.KC(c7, [[c7, 560, 1140, 1.3], [c8, 570, 1130, 1.38]], false) });
  // ---------- V9 "yelling anyway, until only a squeak comes out." (bed_teen_s_dark): on his bed at night, still yelling into the headset; then only a tiny squeak ----------
  const BD = 'bed_teen_s_dark', tSq = w(5, 'squeak'), o9 = { seated: 1, scr: [[-1, w(5, 'until') - c8 + 0.2]], grab: tSq - c8 - 0.1, gex: 'shocked', gm: 0.3 };
  const q9 = sit(BD, { p: X.place(BD, 'seat', 'hero', 'game258', o9, 0.25, 1, { by: 'hip' }), act: 'game258', o: o9 }), p9 = q9.p, z9 = X.headZ(p9, 400), m9 = mouthW(p9, 'game258', o9, c8);
  X.whip(c8, { dx: 150 });
  X.shot(BD, c8, c9, { label: '9 at night in bed, still yelling, then only a squeak', cam: X.KC(c8, [[c8, p9.hx + 0.3 * p9.r, p9.hy + 1.5 * p9.r, z9 * 0.97], [c9, p9.hx + 0.3 * p9.r, p9.hy + 1.45 * p9.r, z9 * 1.05]]),
    people: [X.who('me', p9, [[c8, 'game258', o9]])], fore: [pad(p9, 'game258', o9, c8, (t) => ss((t - tSq + 0.1) / 0.08)), (g, tl, v, t) => glow(g, p9.hx + 2 * p9.r, p9.hy + 0.5 * p9.r, 3.4 * p9.r, 'rgba(140,190,255,1)', 0.16 + 0.06 * sin(t * 15)),
      (g, tl, v, t) => { const M = m9(t); if (t < w(5, 'until') + 0.2) B.shout(g, M, 1.1 * p9.r, t, 1, p9.f); else B.squeak(g, M, 1.0 * p9.r, t, ss((t - tSq) / 0.1) * (1 - ss((t - tSq - 0.7) / 0.3)), p9.f); }] });
  X.tops(c8, c9, [hsT(p9, 'game258', o9, c8)]); X.key(c8, c9, 'pad', padKey(p9, 'game258', o9, c8));
  // ---------- V10 "In the morning, his mom asks him something," (kitchen2_i): mom behind the island, a coffee mug, she asks "HUNGRY?" ----------
  const KI = 'kitchen2_i', clipK = pt(KI, 'islandBack')[1] - 4, yIs = lerp(pt(KI, 'islandBack')[1], pt(KI, 'islandTop')[1], 0.45);
  const island = (who, act, o) => { const q0 = X.place(KI, 'islandHead', who, act, o, 0.25, 1); return X.place(KI, [q0.hx, clipK - 3.1 * q0.r, ppm(KI, 'islandHead')], who, act, o, 0.25, 1); };
  const o10 = { talk: [w(6, 'asks') - c9, w(6, 'something') + 0.3 - c9] }, pM = island('mom', 'talk258', o10), zM = X.headZ(pM, 400), hM = jW(pM, 'talk258', o10, c9);
  X.whip(c9, { dx: -150 });
  X.shot(KI, c9, c10, { label: '10 morning: mom asks him something', so: { morn: 1 }, cam: X.KC(c9, [[c9, pM.hx + 0.3 * pM.r, pM.hy + 1.3 * pM.r, zM * 0.97], [c10, pM.hx + 0.3 * pM.r, pM.hy + 1.25 * pM.r, zM * 1.04]]),
    people: [X.who('mom', pM, [[c9, 'talk258', o10]], { clipBelow: clipK })],
    fore: [layer(KI, 'island'), (g, tl, v, t) => { glow(g, pM.hx + 3 * pM.r, pM.hy - 1.5 * pM.r, 5 * pM.r, 'rgba(255,230,160,1)', 0.25); const h = hM(t), s = 0.5 * pM.r;
      g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 0.08 * s; g.beginPath(); g.roundRect(h[0] - 0.45 * s, h[1] - 0.55 * s, 0.9 * s, 1.0 * s, 0.12 * s); g.fill(); g.stroke(); g.fillStyle = '#E8443A'; g.fillRect(h[0] - 0.45 * s, h[1] - 0.2 * s, 0.9 * s, 0.25 * s);
      g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 0.06 * s; for (let i = 0; i < 2; i++) { const q = (t * 0.7 + i / 2) % 1; g.globalAlpha = sin(PI * q); g.beginPath(); g.moveTo(h[0] - 0.15 * s + 0.3 * s * i, h[1] - 0.7 * s - q * s); g.quadraticCurveTo(h[0] + 0.1 * s, h[1] - 1.0 * s - q * s, h[0] - 0.1 * s + 0.3 * s * i, h[1] - 1.3 * s - q * s); g.stroke(); } g.globalAlpha = 1; }] });
  X.tops(c9, c10, [(g, tl, v, t) => { const h = X.jointAt(pM, 'talk258', t - c9, o10, 'Hd'), r = pM.rh; B.bubble(g, h[0] - 1.0 * r * pM.f, h[1] - 2.4 * r, 2.4 * r, 1.0 * r, 'HUNGRY?', h[0] - 0.3 * r * pM.f, h[1] - 1.0 * r, ss((t - w(6, 'asks')) / 0.25)); }]);
  // ---------- V11 "and nothing comes out." (kitchen2_b): at the table over his cereal, he opens his mouth: nothing; the hand to his throat ----------
  const KB = 'kitchen2_b', o11 = { at: w(6, 'nothing') - c10 }, p11 = X.place(KB, [0, 1.15, -1.18], 'hero', 'mute258', o11, 0.25, 1), z11 = X.headZ(p11, 410), tb11 = X.proj(KB, [0, 0.78, -1.03])[1], m11 = mouthW(p11, 'mute258', o11, c10);
  const bowl = X.proj(KB, [0.18, 0.8, -0.95]);
  X.whip(c10, { dx: 150 });
  X.shot(KB, c10, c11, { label: '11 nothing comes out (kitchen table)', so: { morn: 1 }, cam: X.KC(c10, [[c10, p11.hx + 0.3 * p11.r, p11.hy + 1.0 * p11.r, z11 * 0.97], [c11, p11.hx + 0.3 * p11.r, p11.hy + 0.95 * p11.r, z11 * 1.04]]),
    people: [X.who('me', p11, [[c10, 'mute258', o11]], { clipBelow: tb11 })], fore: [layer(KB, 'mid'), (g, tl, v, t) => { const s = 0.9 * p11.r, x = bowl[0], y = bowl[1];
      g.fillStyle = '#4AB8E8'; g.strokeStyle = INK; g.lineWidth = 0.06 * s; g.beginPath(); g.moveTo(x - s, y - 0.3 * s); g.quadraticCurveTo(x, y + 0.7 * s, x + s, y - 0.3 * s); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#F2C230'; for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(x - 0.7 * s + i * 0.23 * s, y - 0.32 * s - 0.06 * s * (i % 2), 0.11 * s, 0, 7); g.fill(); } }] });
  X.tops(c10, c11, [(g, tl, v, t) => { const M = m11(t), r = p11.rh; B.bubble(g, M[0] + 1.9 * r, M[1] - 1.6 * r, 1.9 * r, 1.0 * r, '...', M[0] + 0.6 * r, M[1], ss((t - w(6, 'nothing') - 0.1) / 0.3)); }]);
  // ---------- V12 [board] "The doctor slides a tiny camera into his" (profile, the gloved hand, the light travels down inside his neck) ----------
  X.whip(c11, { zoom: 0.16 });
  X.board(B.scopeBoard, c11, c12, { label: '12 board: the doctor slides a tiny camera into his throat', bg: '#22226A', o: { skin: SKH }, cam: X.KC(c11, [[c11, 540, 960, 1.0], [c12, 540, 980, 1.05]], false) });
  // ---------- V13 "throat and sees the bleed." (clinic_b): the doctor points at the screen: the cords, a red bleed on one (ring on 'bleed') ----------
  const CB = 'clinic_b', q13 = seated(CB, 'docHip', 'doc', 'point258', {}, -1), p13 = q13.p, xc = (713 + 1214) / 2, z13 = X.headZ(p13, 330);
  X.whip(c12, { dx: -150 });
  X.shot(CB, c12, c13, { label: '13 the doctor sees the bleed on the screen', so: { scr: 1 }, cam: X.KC(c12, [[c12, (p13.hx + xc) / 2, p13.hy - 0.3 * p13.r, z13 * 0.97], [c13, (p13.hx + xc) / 2, p13.hy - 0.35 * p13.r, z13 * 1.03]]),
    people: [X.who('doc', p13, [[c12, 'point258', q13.o]])] });
  X.key(c12, c13, 'screen', () => [713, 634, 1215, 1112]);
  // ---------- V14 "He's not allowed to talk," (kitchen2_i): behind the island he holds up a notepad: NO TALKING ----------
  const p14 = island('hero', 'pad258', {}), z14 = X.headZ(p14, 400), hF14 = jW(p14, 'pad258', {}, c13, 'CF'), hB14 = jW(p14, 'pad258', {}, c13, 'CB'), Hd14 = HD(p14, 'pad258', {}, c13), PS = 2.3 * p14.r;
  const padC = (t) => { const a = hF14(t), b = hB14(t), H = Hd14(t), y = max((a[1] + b[1]) / 2 - 0.15 * PS, H[1] + 1.15 * p14.rh + 0.39 * PS); return [(a[0] + b[0]) / 2, y]; };
  X.whip(c13, { dx: 150 });
  X.shot(KI, c13, c14, { label: "14 he's not allowed to talk (NO TALKING notepad)", so: { morn: 1 }, cam: X.KC(c13, [[c13, p14.hx + 0.3 * p14.r, p14.hy + 1.5 * p14.r, z14 * 0.97], [c14, p14.hx + 0.3 * p14.r, p14.hy + 1.45 * p14.r, z14 * 1.04]]),
    people: [X.who('me', p14, [[c13, 'pad258', {}]], { clipBelow: clipK })], fore: [layer(KI, 'island'), (g, tl, v, t) => { const C = padC(t); B.notepad(g, C[0], C[1], PS, ['NO', 'TALKING'], 0.04 * sin(t * 3)); for (const sd of [-1, 1]) { const hx = C[0] + sd * 0.4 * PS, hy = C[1] + 0.33 * PS; g.fillStyle = INK; g.beginPath(); g.arc(hx, hy, 0.3 * p14.r, 0, 7); g.fill(); g.fillStyle = SKH; g.beginPath(); g.arc(hx, hy, 0.24 * p14.r, 0, 7); g.fill(); } }] });
  X.key(c13, c14, 'notepad', (t) => { const C = padC(t ?? c13 + 0.5); return [C[0] - PS / 2, C[1] - 0.39 * PS, C[0] + PS / 2, C[1] + 0.39 * PS]; });
  // ---------- V15 "or even whisper, for days." (class_a): at his desk, a zipper closes his lips on 'whisper'; the day card on the board flips MON -> TUE -> WED ----------
  const CL = 'class_a', o15 = { shake: w(8, 'whisper') - c14 + 0.2 }, p15 = X.place(CL, desk(CL), 'hero', 'desk258', o15, 0.25, 1), z15 = X.headZ(p15, 420), clipA = pt(CL, 'deskTop')[1] + 30; sit(CL, { p: p15, act: 'desk258', o: o15 });
  const m15 = mouthW(p15, 'desk258', o15, c14), dc = [p15.hx - 1.75 * p15.r, p15.hy - 0.9 * p15.r], flips = [w(8, 'for'), w(8, 'days') + 0.15, w(8, 'days') + 0.5];
  X.whip(c14, { dx: -150 });
  X.shot(CL, c14, tGag, { label: '15 or even whisper, for days (class, zipped lips, the days flip)', cam: X.KC(c14, [[c14, p15.hx - 0.3 * p15.r, p15.hy + 1.0 * p15.r, z15 * 0.97], [tGag, p15.hx - 0.3 * p15.r, p15.hy + 0.95 * p15.r, z15 * 1.04]]),
    people: [X.who('me', p15, [[c14, 'desk258', o15]], { clipBelow: clipA })], fore: [layer(CL, 'mid'), (g, tl, v, t) => B.dayCard(g, dc[0], dc[1], 1.5 * p15.r, ['MON', 'TUE', 'WED', 'THU'], flips, t)] });
  X.tops(c14, tGag, [(g, tl, v, t) => B.zipper(g, m15(t), p15.rh, ss((t - w(8, 'whisper')) / 0.3))]);
  // ---------- V16 THE GAG, HARD CUT (music stops) [board] "His team wins the next match," VICTORY ----------
  X.board(B.winBoard, tGag, c16, { label: '16 gag board: his team wins the next match (VICTORY)', bg: '#5A7AF0', diagram: false, cam: X.KC(tGag, [[tGag, 540, 960, 1.0], [c16, 540, 960, 1.05]], false) });
  // ---------- V17 "and they say it's because he can't talk." (bed_teen_s, day): headset on, mic MUTED; his team's voices: "IT'S 'CAUSE YOU CAN'T TALK!"; he shrugs, grinning ----------
  const BS = 'bed_teen_s', o17 = { shrug: w(9, 'because') - c16 }, q17 = sit(BS, { p: X.place(BS, 'seat', 'hero', 'win258', { seated: 1, ...o17 }, 0.25, 1, { by: 'hip' }), act: 'win258', o: { seated: 1, ...o17 } }), p17 = q17.p, z17 = X.headZ(p17, 380);
  X.whip(c16, { dx: 150 });
  X.shot(BS, c16, END, { label: "17 they say it's because he can't talk (muted mic, shrug)", cam: X.KC(c16, [[c16, p17.hx + 0.2 * p17.r, p17.hy + 0.6 * p17.r, z17 * 0.97], [END, p17.hx + 0.2 * p17.r, p17.hy + 0.55 * p17.r, z17 * 1.04]]),
    people: [X.who('me', p17, [[c16, 'win258', q17.o]])], fore: [pad(p17, 'win258', q17.o, c16, () => 1)] });
  X.tops(c16, END, [hsT(p17, 'win258', q17.o, c16, () => 1), (g, tl, v, t) => { const H = HD(p17, 'win258', q17.o, c16)(t), r = p17.rh;
    B.bubble(g, H[0] - 0.2 * r, H[1] - 3.2 * r, 4.2 * r, 1.9 * r, ["IT'S 'CAUSE", "YOU CAN'T TALK!"], H[0] + 1.0 * r, H[1] - 0.6 * r, ss((t - w(9, 'say')) / 0.25), { fill: '#FFE873' });
    B.bubble(g, H[0] - 1.9 * r, H[1] - 1.1 * r, 1.4 * r, 0.8 * r, 'GG!', H[0] - 1.0 * r, H[1] - 0.2 * r, ss((t - c16 - 0.05) / 0.2)); }]);
  X.key(c16, END, 'pad', padKey(p17, 'win258', q17.o, c16));
  // ---------- plates: the scope image on the clinic_b lightbox + seats ----------
  // the kitchen2 windows show a night city in the plates: paint a morning sky into the glass (plate px, measured on the plates) for 'In the morning'
  const SKY = { kitchen2_i: [[1222, 524, 1620, 1176]], kitchen2_b: [[112, 372, 448, 948], [496, 372, 800, 740], [496, 740, 636, 948]] };
  const morning = (a) => (g, tl, v, so, t) => { (SE[a] || []).forEach((f) => f()); if (so.morn) for (const R of SKY[a]) B.morningSky(g, R, t); };
  for (const a of ANG) regPlate(a, SKY[a] ? morning(a) : a === CB ? (g, tl, v, so, t) => { (SE[a] || []).forEach((f) => f()); if (so.scr) B.scopeScreen(g, [[712.9, 634.1], [1214.9, 690.2], [1213.2, 1112], [713.3, 1093.5]], t, ss((t - w(7, 'bleed')) / 0.25)); } : () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['yelled', 'game', 'lost', 'voice.', 'night,', 'losing,', 'screams', 'headset.', 'cracks', 'rough.', 'throat,', 'blood', 'vessel', 'vocal', 'cords', 'bursts.', 'yelling', 'squeak', 'morning,', 'mom', 'nothing', 'doctor', 'camera', 'bleed.', 'talk,', 'whisper,', 'days.', 'wins', "can't", 'talk.'], yAt: () => 1480 });
  X.sf(tCr, 'crack', -10); X.sf(w(4, 'bursts') + 0.05, 'pop', -9); X.sf(c5 - 0.1, 'whoosh', -12); X.sf(c11 - 0.1, 'whoosh', -12); X.sf(w(7, 'bleed'), 'ding', -14);
  X.sf(tGag, 'lowhit', -9); X.sf(tGag + 0.15, 'cheer', -16); X.sf(w(9, 'say') - 0.05, 'pop', -14);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c1, c2, 'ward'], [c12, c13, 'ward']] });
}
