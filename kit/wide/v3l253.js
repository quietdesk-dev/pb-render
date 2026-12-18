// kit/wide/v3l253.js (W3a 12-18): s253 "What If You Fell Asleep With Your Earbuds In". From spec-skeleton.js (U1) + the v3l248 (lieShot), v3l249 (er2 beds, bath_s, bath_m, living_orb) and v3l247 (er2_w doctor) patterns.
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s253-SHOTLIST.md (W2y plan, W3a timing). Real look: hero guyA (s6 skin, curly black hair) in a coral tee; the little brother = kidA in the hero's skin + curly black hair (family rule); doctor docA.
// In bed: bed.js draws the body (front + clipBelow ~0.95 r + a bedHead pose). Buds/phone/film/cup are 2D at live joints. Nothing over a face: hands go to the EAR (outer ring), never the eyes.
// Place budget (28.4 s): bed_teen 19%, er2 28%, living 8%, bath 13%, bed_kid 7%, boards 26%. No board in 0-3 s. Gross stays off screen (bath_s = a relieved fist pump on the closed lid).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, standOn, fitText, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST, SKIN, HAIRC } from '../lib/real.js';
import { reach, shoulderOf, joints } from './people.js';
import * as B from '../lib/boards253.js';
const ANG = ['bed_teen_b', 'er2_b', 'er2_w', 'bed_teen_b_dark', 'bed_teen_a', 'living_orb', 'er2_a', 'er2_c', 'bath_s', 'bath_m', 'bed_kid_a'];
const X = await S0('s253-slept-in-earbuds', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.hero = { ...REAL_CAST.guyA, kind: 'tee', top: '#FF6B5A', pants: '#2F4C82' };   // never change skin for a gag
CAST.bro = { ...REAL_CAST.kidA, skin: SKIN.s6, hair: 'curly', hairCol: HAIRC.black, freckles: 0, kind: 'tee', top: '#3FB8E0', pants: '#3A3F58' };
CAST.doc = { ...REAL_CAST.docA };
// ---- acts (hands come from the shoulder; a hand only ever goes to the ear, the lap, the sink or out in front) ----
const earT = (P, s = 1) => { const H = joints(P).Hd, a = P.lean + P.head; return [H[0] + s * 27 * cos(a) - 6 * sin(a), H[1] + s * 27 * sin(a) + 6 * cos(a)]; };   // rig coords of the ear (s = +1 the front side)
// sleep253: asleep on his back, the head bobbing to the music, mouth open (snoring)
ACTIONS.sleep253 = (t, o = {}) => { const P = ACTIONS.bedHead(t, { ex: 'asleep', lookAt: [[0, 0]] }); P.ex = 'asleep'; P.head = (o.tilt ?? 0.12) + 0.1 * sin(t * 5.2); P.mouth = 0.3 + 0.2 * max(0, sin(t * 2.6)); P.mouthO = 1; return P; };
// doze253 {at}: eyes heavy, then asleep at 'at', a slow bob
ACTIONS.doze253 = (t, o = {}) => { const P = ACTIONS.bedHead(t, { ex: 'tired', lookAt: [[0, 0]] }); P.ex = t >= (o.at ?? 0.9) ? 'asleep' : 'tired'; P.head = 0.1 + 0.07 * sin(t * 3.4); P.mouth = t >= (o.at ?? 0.9) ? 0.2 : 0.05; return P; };
// er253 {ex}: in the ER bed, scared, the head shaking a little, mouth open
ACTIONS.er253 = (t, o = {}) => { const P = ACTIONS.bedHead(t, { exAt: [[0, o.ex || 'scared']] }); P.mouth = (o.m ?? 0.35) + 0.15 * sin(t * 7); P.head += 0.1 * sin(t * 4.2); P.lean += 0.04 * sin(t * 4.2 + 1); return P; };
// touch253 {at}: on the bed edge, the front hand comes up to the front ear and pats it: empty (shocked from 'at')
ACTIONS.touch253 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), at = o.at ?? 0.6, k = ss(t / 0.4);
  P.head = -0.08 + 0.06 * sin(t * 3); P.lean += 0.03 * sin(t * 2.2); const E = earT(P, 1); reach(P, 'F', [lerp(S[0] + 26, E[0] + 4, k), lerp(S[1] + 60, E[1] + 2 * sin(t * 14), k)], 1.0); P.hF = 'open';
  reach(P, 'B', [S[0] + 20, S[1] + 66], 0.3); P.ex = t < at ? 'tired' : 'shocked'; P.mouth = t < at ? 0.05 : 0.45; return P; };
// couch253 {look}: on the couch, the phone held up in the front hand; from 'look' he stares down at his belly, shocked
ACTIONS.couch253 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), lk = ss((t - (o.look ?? 0.4)) / 0.25);
  reach(P, 'F', [S[0] + 40 - 8 * lk, S[1] + 28 + 10 * lk], 1.2); P.hF = 'fist'; reach(P, 'B', [S[0] + 18, S[1] + 64], 0.3);
  P.ex = lk > 0.5 ? 'shocked' : 'focus'; P.lookUp = -0.7 * lk; P.head = 0.05 * sin(t * 3) + 0.12 * lk; P.lean += 0.08 * lk + 0.03 * sin(t * 2); P.mouth = 0.08 + 0.45 * lk; return P; };
// doc253 {up}: standing straight, the front hand holds something up at shoulder height (the film / the cup), the back hand at the waist
ACTIONS.doc253 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss(t / 0.35), y = o.up ? -18 : 22;
  reach(P, 'F', [S[0] + (o.up ? 50 : 40), lerp(S[1] + 50, S[1] + y, k) + 2 * sin(t * 2.4)], 1.2); P.hF = 'fist'; reach(P, 'B', [S[0] + 16, S[1] + 54], 0.2);
  P.ex = o.ex || 'focus'; P.head = -0.06 + 0.05 * sin(t * 1.8); P.mouth = 0.1 + 0.15 * max(0, sin(t * 6)); return P; };
// relief253 {at}: on the closed toilet lid, a big relieved fist pump at 'at'
ACTIONS.relief253 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1, swing: 0 }), S = shoulderOf(P), at = o.at ?? 0.7, k = ss((t - at) / 0.25);
  reach(P, 'F', [lerp(S[0] + 26, S[0] + 30, k), lerp(S[1] + 60, S[1] - 26 + 6 * sin(t * 9) * k, k)], 1.0); P.hF = 'fist'; reach(P, 'B', [S[0] + 20, S[1] + 66], 0.3);
  P.ex = k > 0.3 ? 'happy' : 'pain'; P.mouth = k > 0.3 ? 0.5 : 0.2; P.head = 0.1 * sin(t * 3) - 0.1 * k; P.lean += 0.04 * sin(t * 2.4) - 0.05 * k; return P; };
// clean253 {up}: at the sink, both hands scrub low; from 'up' the front hand brings the bud to the front ear and he bobs, happy
ACTIONS.clean253 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), up = o.up ?? 0.9, k = ss((t - up) / 0.3);
  P.head = 0.04 * sin(t * 3) + 0.12 * k * sin(t * 6); P.lean += 0.05 * (1 - k) + 0.03 * sin(t * 2); const E = earT(P, 1), sc = 5 * sin(t * 16) * (1 - k);
  reach(P, 'F', [lerp(S[0] + 34 + sc, E[0] + 3, k), lerp(S[1] + 56, E[1] + 2, k)], 1.0); P.hF = 'fist'; reach(P, 'B', [S[0] + 26 - sc, S[1] + 58], 1.0); P.hB = 'fist';
  P.ex = k > 0.4 ? 'happy' : 'focus'; P.mouth = 0.1 + 0.3 * k; return P; };
// bro253: the brother on his bed edge, the front hand at his ear holding the bud, bobbing his head to the music, grinning
ACTIONS.bro253 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P); P.head = 0.14 * sin(t * 6.5); P.lean += 0.04 * sin(t * 6.5 + 0.6);
  const E = earT(P, 1); reach(P, 'F', [E[0] + 3, E[1] + 2], 1.0); P.hF = 'fist'; reach(P, 'B', [S[0] + 22, S[1] + 64], 0.3); P.ex = 'happy'; P.mouth = 0.35 + 0.1 * sin(t * 6.5); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  // world px of the ear (s = +1 front side) / of a joint, live at film time t for a person who started act at t0
  const earW = (p, act, o, t0, s) => (t) => { const tl = t - t0, P = ACTIONS[act](tl, o), H = X.jointAt(p, act, tl, o, 'Hd'), a = (P.lean + P.head) * p.f, dx = s * 0.9 * p.r * p.f, dy = 0.2 * p.r; return [H[0] + dx * cos(a) - dy * sin(a), H[1] + dx * sin(a) + dy * cos(a)]; };
  const jW = (p, act, o, t0, n = 'CF') => (t) => X.jointAt(p, act, t - t0, o, n);
  const buds = (p, act, o, t0, loose = null) => (g, tl, v, t) => { const r = p.r, A = earW(p, act, o, t0, 1)(t), C = earW(p, act, o, t0, -1)(t), sl = loose ? loose(t) : 0;
    B.bud(g, [A[0] + 0.25 * r * sl, A[1] + 0.35 * r * sl], 0.55 * r, 1); B.bud(g, C, 0.55 * r, -1); B.notes(g, (A[0] + C[0]) / 2 + 0.6 * r, min(A[1], C[1]) - 0.9 * r, 0.9 * r, t, 4, 1); };
  // ---- word times (exact cloud words) ----
  const c1 = w(1, 'ended') - 0.05, c2 = w(1, "Here's") - 0.05, c3 = w(2, 'He') - 0.05, c4 = w(2, 'earbuds') - 0.05, c5 = w(3, 'In') - 0.05, c6 = w(4, 'So') - 0.05;
  const c7 = w(4, 'and') - 0.05, c8 = w(5, 'In') - 0.05, c9 = w(5, 'an') - 0.05, c10 = w(5, 'him') + 0.3, c11 = w(6, 'it') - 0.05, c12 = w(7, 'Doctors') - 0.05;
  const c13 = w(7, 'to') - 0.05, c14 = w(7, 'and') - 0.05, c15 = w(8, 'He') - 0.05, tGag = w(8, 'His') - 0.05;
  // ---------- V1 FRAME 0 (bed_teen_b, lamp lit): asleep on his back, both earbuds in, head bobbing to the music, mouth open; the front bud works loose ----------
  const S1 = { tilt: 0.12 }, p1 = X.place('bed_teen_b', 'lieHead', 'hero', 'sleep253', S1, 0.25, 1), z1 = X.headZ(p1, 440);
  X.shot('bed_teen_b', 0, c1, { label: '1 asleep with his earbuds in (frame 0)', cam: X.KC(0, [[0, p1.hx + 0.3 * p1.r, p1.hy + 1.0 * p1.r, z1 * 0.97], [c1, p1.hx + 0.3 * p1.r, p1.hy + 0.95 * p1.r, z1 * 1.06]]),
    people: [{ ...X.who('me', p1, [[-1, 'sleep253', S1]], { clipBelow: p1.hy + 0.95 * p1.r }), front: true }], fore: [layer('bed_teen_b', 'blanket')] });
  X.tops(0, c1, [buds(p1, 'sleep253', S1, -1, (t) => ss(t / 1.6))]);
  // ---------- V2 "and ended up in the ER." flash-forward (er2_b): the same guy in an ER bed, scared, the monitor beeping ----------
  const E2 = 'er2_b', o2 = { ex: 'scared' }, p2 = X.place(E2, 'head', 'hero', 'er253', o2, 0.25, 1), z2 = X.headZ(p2, 400);
  X.whip(c1, { dx: 150 });
  X.shot(E2, c1, c2, { label: '2 ended up in the ER (flash-forward)', so: { alarm: 1 }, cam: X.KC(c1, [[c1, p2.hx + 0.3 * p2.r, p2.hy + 0.9 * p2.r, z2 * 0.96], [c2, p2.hx + 0.3 * p2.r, p2.hy + 0.85 * p2.r, z2 * 1.05]]),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'er253', o2]], { clipBelow: p2.hy + 0.95 * p2.r }), front: true }], fore: [layer(E2, 'mid')] });
  // ---------- V3 "Here's what happened." (er2_w): the doctor alone, waist-up, holds up an X-ray film (no SFX on Here's) ----------
  const EW = 'er2_w', oD = { up: 1 }, pD = X.place(EW, 'nurse', 'doc', 'doc253', oD, 0.25, -1), zW = X.headZ(pD, 440), hD = jW(pD, 'doc253', oD, c2);
  X.whip(c2, { dx: -150 });
  X.shot(EW, c2, c3, { label: "3 here's what happened (the doctor holds up an X-ray)", cam: X.KC(c2, [[c2, pD.hx - 0.9 * pD.r, pD.hy + 0.6 * pD.r, zW * 0.97], [c3, pD.hx - 0.9 * pD.r, pD.hy + 0.55 * pD.r, zW * 1.03]]),
    people: [X.who('doc', pD, [[c2, 'doc253', oD]], { clipBelow: pD.hy + 3.45 * pD.r })], fore: [layer(EW, 'mid'), (g, tl, v, t) => B.film(g, hD(t), 1.5 * pD.r, t, -1)] });
  X.key(c2 + 0.4, c3, 'film', (t) => { const h = hD(t), wd = 1.5 * pD.r; return [h[0] - 0.9 * wd, h[1] - 1.0 * wd, h[0] + 0.15 * wd, h[1] + 0.3 * wd]; });
  // ---------- V4 "He dozes off with music playing," (bed_teen_b_dark, the night before): eyes droop shut, the phone glowing on the nightstand side, notes ----------
  const o4 = { at: w(2, 'off') - c3 }, p4 = X.place('bed_teen_b_dark', 'lieHead', 'hero', 'doze253', o4, 0.25, 1), z4 = X.headZ(p4, 380);
  X.whip(c3, { dx: 150 });
  X.shot('bed_teen_b_dark', c3, c4, { label: '4 he dozes off with music playing (night)', cam: X.KC(c3, [[c3, p4.hx + 0.9 * p4.r, p4.hy + 1.3 * p4.r, z4 * 0.97], [c4, p4.hx + 0.85 * p4.r, p4.hy + 1.25 * p4.r, z4 * 1.05]]),
    people: [{ ...X.who('me', p4, [[c3, 'doze253', o4]], { clipBelow: p4.hy + 0.95 * p4.r }), front: true }], fore: [layer('bed_teen_b_dark', 'blanket'), (g, tl, v, t) => { const r = p4.r; glow(g, p4.hx + 2.6 * r, p4.hy + 1.4 * r, 1.6 * r, 'rgba(127,227,255,0.7)', 0.5); B.phone(g, p4.hx + 2.6 * r, p4.hy + 1.6 * r, 0.9 * r, t, 0); }] });
  X.tops(c3, c4, [buds(p4, 'doze253', o4, c3)]);
  X.key(c3, c4, 'phone', () => { const r = p4.r; return [p4.hx + 2.35 * r, p4.hy + 1.1 * r, p4.hx + 2.85 * r, p4.hy + 2.1 * r]; });
  // ---------- V5 [board] "earbuds still in.": the ear close-up on the pillow, the bud in, notes popping ----------
  X.whip(c4, { zoom: 0.16 });
  X.board(B.earSide, c4, c5, { label: '5 board: the bud stays in all night', bg: '#1E2A6E', cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 990, 1.08]], false) });
  // ---------- V6 "In the morning, one of them is gone." (bed_teen_a, morning): on the bed edge he pats his front ear: empty; the other bud still in ----------
  const BT = 'bed_teen_a', o6 = { at: w(3, 'gone') - c5 }, q6 = seated(BT, X.proj(BT, [-0.3, 0.54, -1.08]), 'hero', 'touch253', o6, 1), p6 = q6.p, z6 = X.headZ(p6, 420);
  X.whip(c5, { dx: -150 });
  X.shot(BT, c5, c6, { label: '6 morning: one bud is gone (he pats the empty ear)', cam: X.KC(c5, [[c5, p6.hx + 0.4 * p6.r, p6.hy + 1.3 * p6.r, z6 * 0.97], [c6, p6.hx + 0.4 * p6.r, p6.hy + 1.25 * p6.r, z6 * 1.04]]),
    people: [X.who('me', p6, [[c5, 'touch253', o6]])], fore: [layer(BT, 'mid')] });
  X.tops(c5, c6, [(g, tl, v, t) => B.bud(g, earW(p6, 'touch253', o6, c5, -1)(t), 0.55 * p6.r, -1)]);
  // ---------- V7 [board] "So he makes it beep with his phone,": FIND MY BUDS, he taps PLAY SOUND on 'beep' ----------
  X.whip(c6, { zoom: 0.16 });
  X.board(B.phoneBoard, c6, c7, { label: '7 board: he taps PLAY SOUND', bg: '#B8366A', o: { tapAt: w(4, 'beep') - c6 }, cam: X.KC(c6, [[c6, 540, 960, 1.0], [c7, 540, 980, 1.07]], false) });
  X.key(c6, c7, 'phone', () => [220, 380, 860, 1580]);
  // ---------- V8 ORBIT "and the beeping comes from his stomach." (living_orb): on the couch, phone up; beep rings pulse out of his BELLY; he looks down, shocked ----------
  const LO = 'living_orb', OR = X.orbit(LO, c7, c8, { yaw0: 0.15 }), o8 = { look: w(4, 'comes') - c7 }, q8 = seated(LO, 'couchHip2', 'hero', 'couch253', o8), p8 = q8.p, z8 = X.headZ(p8, 400);
  const h8 = jW(p8, 'couch253', o8, c7), tBeep = w(4, 'beeping') - c7;
  X.whip(c7, { dx: 150 });
  X.shot(LO, c7, c8, { label: '8 orbit: the beeping comes from his stomach', so: OR.so, cam: X.KC(c7, [[c7, p8.hx + 0.3 * p8.r, p8.hy + 1.7 * p8.r, z8 * 0.96], [c8, p8.hx + 0.4 * p8.r, p8.hy + 1.8 * p8.r, z8 * 1.02]]),
    people: [{ ...X.who('me', p8, [[c7, 'couch253', o8]], { clipBelow: p8.hy + 3.2 * p8.r }), yawAt: OR.yawAt }],
    fore: [(g, tl, v, t) => { const h = h8(t), r = p8.r, Hp = X.jointAt(p8, 'couch253', t - c7, o8, 'H'), S = X.jointAt(p8, 'couch253', t - c7, o8, 'S'), bel = [lerp(Hp[0], S[0], 0.35), lerp(Hp[1], S[1], 0.35)];
      B.phone(g, h[0], h[1] - 0.35 * r, 0.85 * r, t, 0); B.beeps(g, bel, 0.8 * r, t, ss((t - c7 - tBeep) / 0.15)); }] });
  X.key(c7, c8, 'phone', (t) => { const h = h8(t), r = p8.r; return [h[0] - 0.25 * r, h[1] - 0.8 * r, h[0] + 0.25 * r, h[1] + 0.1 * r]; });
  // ---------- V9 "In the ER," (er2_a): propped in the ER bed, scared ----------
  const E9 = 'er2_a', o9 = { ex: 'scared', m: 0.25 }, p9 = X.place(E9, 'head', 'hero', 'er253', o9, 0.25, 1), z9 = X.headZ(p9, 380);
  X.whip(c8, { dx: -150 });
  X.shot(E9, c8, c9, { label: '9 in the ER', so: { alarm: 1 }, cam: X.KC(c8, [[c8, p9.hx + 0.5 * p9.r, p9.hy + 0.3 * p9.r, z9 * 0.97], [c9, p9.hx + 0.45 * p9.r, p9.hy + 0.25 * p9.r, z9 * 1.05]]),
    people: [{ ...X.who('me', p9, [[c8 - 1, 'er253', o9]], { clipBelow: p9.hy + 0.95 * p9.r }), front: true }], fore: [layer(E9, 'blanket'), layer(E9, 'rails')] });
  // ---------- V10 [board] "an X-ray shows it sitting inside him.": the scan bar finds the earbud in his stomach ----------
  X.whip(c9, { zoom: 0.16 });
  X.board(B.xrayBoard, c9, c10, { label: '10 board: the X-ray finds the earbud in his stomach', bg: '#03060E', cam: X.KC(c9, [[c9, 540, 960, 1.0], [c10, 560, 1040, 1.1]], false) });
  // ---------- V11 "If the battery inside gets out," (er2_b again, not the last view): he stares at his belly, scared ----------
  const o11 = { ex: 'scared', m: 0.2 }, p11 = X.place(E2, 'head', 'hero', 'er253', o11, 0.25, 1), z11 = X.headZ(p11, 430);
  X.whip(c10, { dx: 150 });
  X.shot(E2, c10, c11, { label: '11 if the battery gets out (scared)', cam: X.KC(c10, [[c10, p11.hx + 0.2 * p11.r, p11.hy + 0.8 * p11.r, z11 * 0.97], [c11, p11.hx + 0.2 * p11.r, p11.hy + 0.75 * p11.r, z11 * 1.04]]),
    people: [{ ...X.who('me', p11, [[c10 - 1, 'er253', o11]], { clipBelow: p11.hy + 0.95 * p11.r }), front: true }], fore: [layer(E2, 'mid')] });
  // ---------- V12 [board] "it could burn a hole in his gut.": the shell cracks, the battery glows red, a burn spot grows ----------
  X.whip(c11, { zoom: 0.16 });
  X.board(B.gutBoard, c11, c12, { label: '12 board: the battery burns the gut wall', bg: '#A8344A', cam: X.KC(c11, [[c11, 540, 960, 1.0], [c12, 540, 1020, 1.09]], false) });
  // ---------- V13 "Doctors give him medicine" (er2_w): the doctor holds out a little medicine cup ----------
  const oC = { up: 0 }, pC = X.place(EW, 'nurse', 'doc', 'doc253', oC, 0.25, -1), hC = jW(pC, 'doc253', oC, c12);
  X.whip(c12, { dx: -150 });
  X.shot(EW, c12, c13, { label: '13 doctors give him medicine (the cup)', cam: X.KC(c12, [[c12, pC.hx - 0.5 * pC.r, pC.hy + 0.9 * pC.r, zW * 0.95], [c13, pC.hx - 0.5 * pC.r, pC.hy + 0.85 * pC.r, zW * 1.02]]),
    people: [X.who('doc', pC, [[c12, 'doc253', oC]], { clipBelow: pC.hy + 3.45 * pC.r })], fore: [layer(EW, 'mid'), (g, tl, v, t) => B.medCup(g, hC(t), 0.6 * pC.r)] });
  X.key(c12 + 0.4, c13, 'cup', (t) => { const h = hC(t), s = 0.6 * pC.r; return [h[0] - 0.5 * s, h[1] - 0.9 * s, h[0] + 0.5 * s, h[1] + 0.2 * s]; });
  // ---------- V14 "to make him poop," (er2_c): in bed, his belly rumbles, eyes wide ----------
  const E14 = 'er2_c', o14 = { ex: 'shocked', m: 0.4 }, p14 = X.place(E14, 'head', 'hero', 'er253', o14, 0.25, 1), z14 = X.headZ(p14, 380), bel14 = [p14.hx + 0.3 * p14.r, p14.hy + 2.5 * p14.r];
  X.whip(c13, { dx: 150 });
  X.shot(E14, c13, c14, { label: '14 to make him poop (the belly rumbles)', cam: X.KC(c13, [[c13, p14.hx + 0.6 * p14.r, p14.hy + 0.6 * p14.r, z14 * 0.97], [c14, p14.hx + 0.6 * p14.r, p14.hy + 0.55 * p14.r, z14 * 1.04]]),
    people: [{ ...X.who('me', p14, [[c13 - 1, 'er253', o14]], { clipBelow: p14.hy + 0.95 * p14.r }), front: true }], fore: [layer(E14, 'blanket'), layer(E14, 'rails'), (g, tl, v, t) => B.rumble(g, bel14, 0.9 * p14.r, t, ss((t - c13 - 0.15) / 0.2))] });
  // ---------- V15 "and the next day, out it comes." (bath_s): on the closed lid, a relieved fist pump + a ding sparkle ----------
  const BS = 'bath_s', o15 = { at: w(7, 'out') - c14, dangle: 1, swing: 0 }, q15 = seated(BS, 'loHip', 'hero', 'relief253', o15, -1), p15 = q15.p, z15 = X.headZ(p15, 400);
  X.whip(c14, { dx: -150 });
  X.shot(BS, c14, c15, { label: '15 next day, out it comes (relief on the closed lid)', cam: X.KC(c14, [[c14, p15.hx - 0.3 * p15.r, p15.hy + 1.4 * p15.r, z15 * 0.96], [c15, p15.hx - 0.3 * p15.r, p15.hy + 1.35 * p15.r, z15 * 1.04]]),
    people: [X.who('me', p15, [[c14, 'relief253', o15]])], fore: [(g, tl, v, t) => { const h = X.jointAt(p15, 'relief253', t - c14, o15, 'CF'); B.spark(g, h[0] - 0.5 * p15.r, h[1] - 0.6 * p15.r, 0.7 * p15.r, t, ss((t - c14 - o15.at - 0.1) / 0.2)); }] });
  // ---------- V16 "He cleans it, and it still works." (bath_m): scrubs it at the sink, then it plays at his ear (notes) ----------
  const BM = 'bath_m', o16 = { up: w(8, 'still') - c15 }, p16 = standOn(X, BM, 'mir', 'hero', 'clean253', o16, 1), z16 = X.headZ(p16, 420), h16 = jW(p16, 'clean253', o16, c15);
  X.whip(c15, { dx: 150 });
  X.shot(BM, c15, tGag, { label: '16 he cleans it, and it still works', cam: X.KC(c15, [[c15, p16.hx, p16.hy + 1.5 * p16.r, z16 * 0.97], [tGag, p16.hx, p16.hy + 1.45 * p16.r, z16 * 1.05]]),
    people: [X.who('me', p16, [[c15, 'clean253', o16]])], fore: [layer(BM, 'vanity'), (g, tl, v, t) => { const h = h16(t), r = p16.r, k = ss((t - c15 - o16.up) / 0.3);
      if (k < 0.5) { g.save(); g.globalAlpha = 0.7; g.fillStyle = '#FFFFFF'; for (let i = 0; i < 6; i++) { const a = t * 3 + i; g.beginPath(); g.arc(h[0] + 0.5 * r * sin(a), h[1] - 0.2 * r + 0.3 * r * cos(a * 1.3), 0.12 * r, 0, 7); g.fill(); } g.restore(); }
      B.bud(g, [h[0], h[1] - 0.2 * r], 0.55 * r, 1); B.notes(g, h[0] + 0.3 * r, h[1] - 0.8 * r, 0.9 * r, t, 3, k); }] });
  // ---------- V17 THE GAG, HARD CUT (music stops) "His little brother borrows it that night." (bed_kid_a, night lamp): the brother bobs his head, the bud at his ear ----------
  const BK = 'bed_kid_a', o17 = {}, q17 = seated(BK, X.proj(BK, [-0.3, 0.54, -1.08]), 'bro', 'bro253', o17, 1), p17 = q17.p, z17 = X.headZ(p17, 420), h17 = jW(p17, 'bro253', o17, tGag);
  X.shot(BK, tGag, END, { label: '17 gag: his little brother borrows it', cam: X.KC(tGag, [[tGag, p17.hx + 0.4 * p17.r, p17.hy + 1.3 * p17.r, z17 * 0.97], [END, p17.hx + 0.4 * p17.r, p17.hy + 1.25 * p17.r, z17 * 1.06]]),
    people: [X.who('bro', p17, [[tGag, 'bro253', o17]])], fore: [layer(BK, 'mid'), (g, tl, v, t) => { const h = h17(t), r = p17.r; B.bud(g, [h[0], h[1] - 0.2 * r], 0.55 * r, 1); B.notes(g, h[0] + 0.3 * r, h[1] - 0.9 * r, 0.9 * r, t, 4, 1); }] });
  // ---------- plates: the ER alarm glow + seats ----------
  const alarm = (ang) => (g, tl, v, so, t) => { (SE[ang] || []).forEach((f) => f()); const M = pt(ang, 'monitor'); if (so.alarm && M) glow(g, M[0], M[1], 300, 'rgba(255,40,40,0.9)', 0.3 + 0.3 * (sin(t * 12) > 0 ? 1 : 0)); };
  for (const a of ANG) regPlate(a, /^er2_/.test(a) ? alarm(a) : () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['slept', 'earbuds', 'er', 'dozes', 'music', 'morning', 'gone', 'beep', 'phone', 'stomach', 'x-ray', 'inside', 'battery', 'burn', 'hole', 'gut', 'medicine', 'poop', 'next', 'day', 'out', 'cleans', 'works', 'brother', 'borrows'], yAt: () => 1480 });
  X.sf(c1 - 0.1, 'whoosh', -12); X.sf(c1 + 0.1, 'beep', -14); X.sf(c1 + 0.5, 'beep', -14); X.sf(c4 - 0.1, 'whoosh', -12);
  X.sf(w(4, 'beep') + 0.05, 'ding', -14); for (let i = 0; i < 4; i++) X.sf(w(4, 'beeping') + i * 0.45, 'beep', -16); X.sf(c9 - 0.1, 'whoosh', -12);
  X.sf(c11 + 0.4, 'sizzle', -16); X.sf(c13 + 0.2, 'squish', -14); X.sf(c9 + 0.15, 'scan', -16); X.sf(w(7, 'out') + 0.1, 'ding', -14); X.sf(tGag, 'lowhit', -10);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c1, c3, 'ward']] });
}
