// kit/wide/v3l245.js (W2o 12-18): s245 "What If You Took a Pill Without Water", from spec-skeleton.js (U1) + the v3l237 / v3l240 / v3l201 patterns.
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s245-SHOTLIST.md. Real look: hero guyE (no goatee) in a yellow tee; mom girlA (family ruling: the same skin + black hair); doctor docA.
// Library sets only; bed shots = bedHead + the W2n in-bed body (bed.js, automatic). Boards in kit/lib/boards245.js. Every cut hangs on a word time. No gore (the sore = a soft red patch).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carSeat, standOn, quad, onQuad, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, headOf, holdAt } from './people.js';
import * as B from '../lib/boards245.js';
const ANG = ['bed_teen_s', 'clinic_a', 'bed_teen_a', 'bath_m_night', 'bed_teen_b', 'bed_teen_b_dark', 'bath_m', 'kitchen2_b', 'kitchen2_i', 'clinic_w', 'clinic_b', 'kitchen2_e'];
const X = await S0('s245-pill-without-water', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.hero = { ...REAL_CAST.guyE, beard: null, kind: 'tee', top: '#F2B233', pants: '#4A6FD0' };   // lighter jeans: the legs read against the dark bed base
CAST.mom = { ...REAL_CAST.girlA, skin: REAL_CAST.guyE.skin };   // 12-18 family ruling: his skin, black hair
CAST.doc = { ...REAL_CAST.docA };
const bump = (t, a, d) => max(0, sin(cl((t - a) / d) * PI));
// ---- acts (hands from the shoulder; a hand at the mouth or throat, never over the eyes) ----
// pill245 {at, seated, dangle}: the front hand (a pill in it) rises to his mouth, tosses it in at `at` (the head tips back), then a hard dry gulp, worried
ACTIONS.pill245 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: o.seated, dangle: o.dangle }), at = o.at ?? 0.5, rs = o.rise ?? 0.5, up = ss((t - at + rs) / (rs - 0.1)) * (1 - ss((t - at - 0.2) / 0.35)), arc = sin(PI * up);
  const S = shoulderOf(P), Hd = headOf(P), back = bump(t, at - 0.05, 0.45), gulp = bump(t, at + 0.45, 0.4); P.head += -0.2 * back + 0.12 * gulp; P.lean += -0.03 * back + 0.04 * gulp;
  const hop = o.hop ? (1 - ss((t - at + rs + 0.1) / 0.15)) * abs(sin(t * 14)) : 0;   // frame 0 (run 2): the pill hops in his palm, he eyes it, then the fast toss
  P.head += 0.07 * hop - 0.05 * (o.hop ? 1 - up : 0); P.lean += 0.04 * hop;
  const R = [S[0] + 24, S[1] + 62 - 16 * hop], gk = o.grab ? ss((t - at - 0.45) / 0.3) : 0, N = [lerp(S[0] + 16, Hd[0] + 22, gk), lerp(S[1] + 60, Hd[1] + 40, gk) + 1.5 * sin(t * 23) * gk];   // grab: the neckGrab target (v3acts.js)
  const R2 = gk > 0 ? N : R; reach(P, 'F', [lerp(R2[0], Hd[0] + 15, up) + 22 * arc, lerp(R2[1], Hd[1] + 16, up)], lerp(gk > 0 ? 1.1 : 1.1, 1.6, up)); P.hF = up > 0.5 ? 'fist' : 'open';
  reach(P, 'B', [S[0] + 18, S[1] + 64], 0.2); P.mouth = up > 0.6 && t < at + 0.1 ? 0.55 : 0.05; P.ex = t > at + 0.4 ? 'worried' : 'calm';
  if (gk > 0.3 && up < 0.3) { P.hF = 'palm'; P.ex = 'pain'; P.head += 0.08 * gk; } return P; };
// throat245 {at, ex, gulpAt}: the front hand goes to the front of his throat (the sipHurt target: an open elbow), a wince + a small tremble; a painful gulp at gulpAt
ACTIONS.throat245 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: o.seated, dangle: o.dangle }), S = shoulderOf(P), Hd = headOf(P), k = o.at == null ? 1 : ss((t - o.at) / 0.3), g = o.gulpAt == null ? 0 : bump(t, o.gulpAt, 0.45);
  reach(P, 'F', [lerp(S[0] + 16, Hd[0] + 22 + 3 * (o.seated ? 0 : 1), k), lerp(S[1] + 60, Hd[1] + 40 + 3 * (o.seated ? 0 : 1), k) + 1.5 * sin(t * 23) * k], 1.1); P.hF = 'palm'; reach(P, 'B', [S[0] + 18, S[1] + 64], 0.2);   // the neckGrab target (v3acts.js)
  P.head += 0.08 * k + 0.12 * g + 0.02 * sin(t * 19) * k; P.lean += 0.04 * k; P.ex = k > 0.4 ? (o.ex || 'pain') : 'tired'; P.mouth = 0.15 + 0.3 * g; return P; };
// bottle245 {shakeAt}: at the mirror he holds the pill bottle at his chest and shakes one pill out (the bottle is drawn by the spec at the hand)
ACTIONS.bottle245 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: o.seated }), S = shoulderOf(P), sh = bump(t, o.shakeAt ?? 0.5, 0.7);
  reach(P, 'F', [S[0] + 36 + 3 * sh * sin(t * 40), S[1] + 32 + 4 * sh * sin(t * 33)], 1.3); P.hF = 'fist'; reach(P, 'B', [S[0] + 18, S[1] + 64], 0.2);
  P.head += 0.18 + 0.03 * sin(t * 2); P.ex = 'tired'; P.mouth = 0.05; return P; };
// spoon245 {at}: at the table the spoon of cereal comes up ... stops short of his mouth (a wince), and goes back down
ACTIONS.spoon245 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), Hd = headOf(P), at = o.at ?? 0.6, up = ss((t - at + 0.55) / 0.5) * (1 - ss((t - at - 0.45) / 0.4)), w = bump(t, at, 0.6);
  holdAt(P, 'F', 'spoon245', [lerp(S[0] + 34, Hd[0] + 20, up), lerp(S[1] + 46, Hd[1] + 30, up)], lerp(0.3, 0.9, up)); P.grips.push({ side: 'F', name: 'spoon245' });
  reach(P, 'B', [S[0] + 30, S[1] + 54], 0.2); P.head += 0.05 * w + 0.03 * sin(t * 20) * w; P.ex = w > 0.3 ? 'pain' : 'tired'; P.mouth = up > 0.7 && w < 0.3 ? 0.4 : 0.05; return P; };
// push245 {at}: behind the island, the front hand reaches forward to the cereal bowl and pushes it away; a sad sigh
ACTIONS.push245 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), at = o.at ?? 0.5, r = ss((t - at + 0.45) / 0.4), pu = ss((t - at) / 0.4);
  reach(P, 'F', [S[0] + lerp(26, 50, r) + 18 * pu, S[1] + lerp(62, 50, r)], lerp(1.1, 0.3, r)); P.hF = 'palm'; reach(P, 'B', [S[0] + 18, S[1] + 64], 0.2);
  P.head += 0.12 + 0.06 * pu; P.lean += 0.04 * r - 0.03 * pu; P.ex = pu > 0.5 ? 'sad' : 'tired'; P.mouth = 0.1; return P; };
// gulp245: the drink act with the full glass (held like the cup: the same angles)
ACTIONS.gulp245 = (t, o = {}) => { const P = ACTIONS.drink(t, { prop: 'cup' }); if (P.hold.F) P.hold.F.name = 'glass245'; for (const q of [...P.grips, ...P.targets]) if (q.name === 'cup') q.name = 'glass245'; P.ex = t > 2.0 ? 'tired' : P.ex; return P; };
// stern245: mom, hands on her hips, watching, a slow small nod
ACTIONS.worry245 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'worried' }); P.head += 0.08 * sin(t * 2.4) + 0.05; P.lean += 0.03 * sin(t * 1.7); P.mouth = 0.15; return P; };
ACTIONS.stern245 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P); reach(P, 'F', [S[0] + 22, S[1] + 50], 0.9); reach(P, 'B', [S[0] + 14, S[1] + 52], 0.9); P.hF = P.hB = 'fist';
  P.head += 0.06 * sin(t * 3.2); P.ex = 'determined'; P.mouth = 0; return P; };
// show245 {at}: the doctor on her stool raises a pointing hand at the screen ("right there")
ACTIONS.show245 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1 }), S = shoulderOf(P), k = ss((t - (o.at ?? 0.2)) / 0.35);
  reach(P, 'F', [S[0] + lerp(26, 58, k), S[1] + lerp(62, 8, k) + 2 * sin(t * 4) * k], lerp(1.1, PI / 2 + 0.05, k)); P.hF = k > 0.5 ? 'point' : 'open'; reach(P, 'B', [S[0] + 20, S[1] + 62], 0.2);
  P.ex = 'determined'; P.mouth = 0.3 * max(0, sin(t * 10)); P.head += 0.03 * sin(t * 4); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const pillAt = (p, act, o, t0) => (g, tl, v, t) => { if (t - t0 >= o.at - 0.02) return; const h = X.jointAt(p, act, t - t0, o, 'CF'); B.pill(g, h[0] + p.f * 0.1 * p.r, h[1] - 0.15 * p.r, p.r / 60, 0.4); };
  const neckGlow = (p, act, o, t0, k) => (g, tl, v, t) => { const H = X.jointAt(p, act, t - t0, o, 'Hd'); glow(g, H[0] + p.f * 0.25 * p.r, H[1] + 1.25 * p.r, 1.1 * p.r, 'rgba(255,50,60,0.95)', k(t) * (0.55 + 0.15 * sin(t * 9))); };
  // ---- word times (exact cloud words) ----
  const c1 = w(1, 'burned') - 0.05, c2 = w(1, 'why') - 0.05, c3 = w(2, 'swallows') - 0.05, c4 = w(2, 'lies') - 0.05, c5 = w(3, 'pill'), c6 = w(4, 'All') - 0.1,   // every person shot without a big action stays < 1.5 s (SUBJECT MOTION v2)
    c7 = w(4, 'and') - 0.05;
  const c8 = w(5, 'In') - 0.05, c9 = w(5, 'like') - 0.05, c10 = w(6, 'At') - 0.05, c11 = w(6, 'bite') - 0.05, c12 = w(7, 'A') - 0.05, c13 = w(7, 'finds') - 0.05, c14 = w(7, 'the') - 0.05;
  const tGag = w(8, 'Now') - 0.05, c16 = w(8, 'take') - 0.05, c17 = w(8, 'like') - 0.05;
  // ---------- V1 FRAME 0: on the bed edge (bed_teen_s, lamp lit) the hand is already rising with the pill; he tosses it in, gulps it dry ----------
  // V1 frame 0 = mid-toss (pill on the way to his open mouth), gulp ~0.85 s, then a hand to the burning throat
  const BS = 'bed_teen_s', T1 = -0.9, o1 = { at: 0.4 - T1, rise: 0.55, grab: 1, seated: 1 }, q1 = sit(BS, { p: X.place(BS, 'seat', 'hero', 'pill245', o1, 0.25, 1, { by: 'hip' }), act: 'pill245', o: o1 }), p1 = q1.p, z1 = X.headZ(p1, 390);
  X.shot(BS, 0, c1, { label: '1 he swallows a pill dry (frame 0)', cam: X.KC(0, [[0, p1.hx + 0.9 * p1.r, p1.hy + 1.5 * p1.r, z1 * 0.96], [c1, p1.hx + 0.9 * p1.r, p1.hy + 1.45 * p1.r, z1 * 1.05]]),
    people: [{ ...X.who('me', p1, [[T1, 'pill245', o1]]), yaw: 0.6 }], fore: [pillAt(p1, 'pill245', o1, T1)] });
  // ---------- V2 "burned his throat" flash-forward: the exam table (clinic_a), the hand at his throat, a red glow under it ----------
  const KA = 'clinic_a', o2 = { dangle: 1, at: 0.1 }, q2 = seated(KA, 'patHip', 'hero', 'throat245', o2, 1), p2 = q2.p, z2 = X.headZ(p2, 340);
  X.whip(c1, { dx: 150 });
  X.shot(KA, c1, c2, { label: '2 burned his throat (flash-forward)', cam: X.KC(c1, [[c1, p2.hx - 0.4 * p2.r, p2.hy + 1.9 * p2.r, z2 * 0.97], [c2, p2.hx - 0.4 * p2.r, p2.hy + 1.85 * p2.r, z2 * 1.05]]),
    people: [{ ...X.who('me', p2, [[c1, 'throat245', q2.o]]), yaw: 0.4 }], fore: [neckGlow(p2, 'throat245', q2.o, c1, (t) => ss((t - c1 - 0.2) / 0.4))] });
  // ---------- V3 "Right before bed, he": on the bed edge (bed_teen_a, lamp lit) he shakes one pill out of the bottle ----------
  const BT = 'bed_teen_a', o3 = { shakeAt: w(2, 'bed') - c2, seated: 1 }, q3 = seated(BT, X.proj(BT, [-0.3, 0.54, -1.08]), 'hero', 'bottle245', o3, 1), p3 = q3.p, z3 = X.headZ(p3, 400);
  const btl = (t) => X.jointAt(p3, 'bottle245', t - c2, o3, 'CF');
  X.whip(c2, { dx: -150 });
  X.shot(BT, c2, c3, { label: '3 right before bed: the pill bottle', cam: X.KC(c2, [[c2, p3.hx + 0.5 * p3.r, p3.hy + 1.3 * p3.r, z3 * 0.96], [c3, p3.hx + 0.45 * p3.r, p3.hy + 1.25 * p3.r, z3 * 1.05]]),
    people: [{ ...X.who('me', p3, [[c2, 'bottle245', o3]]), yaw: 0.5 }], fore: [layer(BT, 'mid'), (g, tl, v, t) => { const h = btl(t); B.bottle(g, h[0], h[1] + 0.25 * p3.r, p3.r / 55, 0.1 * sin(t * 30) * bump(t - c2, o3.shakeAt, 0.7)); }] });
  X.key(c2, c3, 'bottle', (t) => { const h = btl(t); return [h[0] - 0.35 * p3.r, h[1] - 0.8 * p3.r, h[0] + 0.35 * p3.r, h[1] + 0.3 * p3.r]; });
  // ---------- V4 "swallows his acne pill dry": at the bathroom sink at night (bath_m_night), water right there, and he swallows it dry ----------
  const BN = 'bath_m_night', T4 = c3 - 0.4, o4 = { at: w(2, 'pill') + 0.05 - T4 }, p4 = standOn(X, BN, 'mir', 'hero', 'pill245', o4, 1), z4 = X.headZ(p4, 430);
  X.whip(c3, { dx: 150 });
  X.shot(BN, c3, c4, { label: '4 he swallows his pill dry (at the sink)', cam: X.KC(c3, [[c3, p4.hx, p4.hy + (960 - 860) / z4, z4 * 0.97], [c4, p4.hx, p4.hy + (960 - 860) / (z4 * 1.05), z4 * 1.05]]),
    people: [{ ...X.who('me', p4, [[T4, 'pill245', o4]]), yaw: 0.6 }], fore: [layer(BN, 'vanity'), pillAt(p4, 'pill245', o4, T4)] });
  // ---------- V5 "and lies down.": in bed (bed_teen_b, lamp lit), he settles onto the pillow, eyes close ----------
  const BL = 'bed_teen_b', o5 = { ex: 'tired' }, p5 = X.place(BL, 'lieHead', 'hero', 'bedHead', o5, 0.25, 1), z5 = X.headZ(p5, 420);
  X.whip(c4, { dx: -150 });
  X.shot(BL, c4, c5, { label: '5 he lies down', cam: X.KC(c4, [[c4, p5.hx + 0.6 * p5.r, p5.hy + 0.9 * p5.r, z5 * 0.96], [c5, p5.hx + 0.6 * p5.r, p5.hy + 0.8 * p5.r, z5 * 1.04]]),
    people: [{ ...X.who('me', p5, [[c4, 'bedHead', { ex: 'tired', shake: [[0.1, 0.5, 0.5]] }]], { clipBelow: p5.hy + p5.r * 0.95 }), front: true }], fore: [layer(BL, 'blanket')] });
  // ---------- V6 [board] "The pill gets stuck halfway down his food pipe.": the cutaway, the pill slides down and jams halfway ----------
  X.whip(c5, { zoom: 0.16 });
  X.board(B.pipeBoard, c5, c6, { label: '6 board: the pill gets stuck halfway', bg: '#8FD8F2', o: { mode: 'stick', stuckAt: w(3, 'stuck') - c5 + 0.1 }, cam: X.KC(c5, [[c5, 540, 960, 1.0], [c6, 540, 1000, 1.07]], false) });
  // ---------- V7 "All night, it melts there": asleep in the dark (bed_teen_b_dark), wincing in his sleep, a red glow at his chest ----------
  const BD = 'bed_teen_b_dark', o7 = { ex: 'tired', shake: [[0.2, 1.2, 0.8]], shakeEx: 'pain' }, p7 = X.place(BD, 'lieHead', 'hero', 'bedHead', o7, 0.25, 1), z7 = X.headZ(p7, 420), LC = pt(BD, 'lieChest');
  X.whip(c6, { dx: 150 });
  X.shot(BD, c6, c7, { label: '7 all night it melts (asleep, wincing)', cam: X.KC(c6, [[c6, p7.hx + 0.7 * p7.r, p7.hy + 0.9 * p7.r, z7 * 0.96], [c7, p7.hx + 0.7 * p7.r, p7.hy + 0.85 * p7.r, z7 * 1.04]]),
    people: [{ ...X.who('me', p7, [[c6, 'bedHead', o7]], { clipBelow: p7.hy + p7.r * 0.95 }), front: true }], fore: [layer(BD, 'blanket'), (g, tl, v, t) => glow(g, (p7.hx + LC[0]) / 2, (p7.hy + LC[1]) / 2 + 0.6 * p7.r, 1.0 * p7.r, 'rgba(255,60,60,0.9)', 0.3 + 0.15 * sin(t * 7))] });
  // ---------- V8 [board] "and burns a sore into the wall.": night: the pill fizzes and shrinks, a red sore spreads; the clock spins ----------
  X.whip(c7, { zoom: 0.16 });
  X.board(B.pipeBoard, c7, c8, { label: '8 board: it melts and burns a sore', bg: '#24306A', o: { mode: 'melt' }, cam: X.KC(c7, [[c7, 540, 960, 1.0], [c8, 540, 940, 1.06]], false) });
  // ---------- V9 "In the morning, every swallow feels": the bathroom mirror (bath_m, morning), he swallows: the hand flies to his throat, a wince ----------
  const BM = 'bath_m', o9 = { at: w(5, 'swallow') - c8 - 0.1, gulpAt: w(5, 'swallow') - c8 }, p9 = standOn(X, BM, 'mir', 'hero', 'throat245', o9, 1), z9 = X.headZ(p9, 430);
  X.whip(c8, { dx: -150 });
  X.shot(BM, c8, c9, { label: '9 every swallow hurts (morning mirror)', cam: X.KC(c8, [[c8, p9.hx, p9.hy + (960 - 860) / z9, z9 * 0.97], [c9, p9.hx, p9.hy + (960 - 860) / (z9 * 1.05), z9 * 1.05]]),
    people: [{ ...X.who('me', p9, [[c8, 'throat245', o9]]), yaw: 0.5 }], fore: [layer(BM, 'vanity'), neckGlow(p9, 'throat245', o9, c8, (t) => ss((t - w(5, 'swallow')) / 0.3))] });
  // ---------- V10 [board] "like broken glass.": the throat lined with broken glass, a swallow squeezes past ----------
  X.whip(c9, { zoom: 0.16 });
  X.board(B.glassBoard, c9, c10, { label: '10 board: like broken glass', bg: '#FFD08A', diagram: false, cam: X.KC(c9, [[c9, 540, 960, 1.0], [c10, 540, 960, 1.06]], false) });
  // ---------- V11 "At breakfast, he can't get down a": the kitchen table (kitchen2_b), the spoon of cereal stops short of his mouth, a wince ----------
  const KB = 'kitchen2_b', o11 = { at: w(6, "can't") - c10 + 0.1 }, q11 = seated(KB, 'seatHip', 'hero', 'spoon245', o11), p11 = q11.p, z11 = X.headZ(p11, 400), PB = pt(KB, 'plate'), sB = p11.r / 70;
  X.whip(c10, { dx: 150 });
  X.shot(KB, c10, c11, { label: "11 at breakfast he can't take a bite", cam: X.KC(c10, [[c10, p11.hx + 0.4 * p11.r, p11.hy + 1.5 * p11.r, z11 * 0.97], [c11, p11.hx + 0.4 * p11.r, p11.hy + 1.45 * p11.r, z11 * 1.05]]),
    people: [{ ...X.who('me', p11, [[c10, 'spoon245', o11]]), yaw: 0.5 }], fore: [layer(KB, 'mid'), (g) => B.bowl(g, PB[0], PB[1] + 6, sB * 1.4, 0.9)] });
  X.key(c10, c11, 'bowl', () => [PB[0] - 50 * sB, PB[1] - 40 * sB, PB[0] + 50 * sB, PB[1] + 6]);
  // ---------- V12 "single bite of cereal.": mom at the kitchen island watches him, worried (another subject; she arrives by a cut) ----------
  const KI = 'kitchen2_i', p12 = X.place(KI, [-1.5, 1.45, -1.62], 'mom', 'worry245', {}, 0.25, 1), z12 = X.headZ(p12, 400), clipI = pt(KI, 'islandBack')[1] - 4;
  X.whip(c11, { dx: -150 });
  X.shot(KI, c11, c12, { label: '12 mom watches him, worried', cam: X.KC(c11, [[c11, p12.hx - 0.2 * p12.r, p12.hy + 1.5 * p12.r, z12 * 0.97], [c12, p12.hx - 0.1 * p12.r, p12.hy + 1.45 * p12.r, z12 * 1.05]]),
    people: [{ ...X.who('mom', p12, [[c11, 'worry245', {}]], { clipBelow: clipI }), yaw: 0.3 }], fore: [layer(KI, 'island')] });
  // ---------- V13 "A doctor's camera": the exam room wide (clinic_w): him on the table, the doctor on her stool, the scope picture on the lightbox ----------
  const KW = 'clinic_w', q13 = seated(KW, 'patHip', 'hero', 'throat245', { dangle: 1 }, 1), q13d = seated(KW, 'docHip', 'doc', 'show245', { dangle: 1, at: 0.3 }, -1);
  const pW = q13.p, pWd = q13d.p, x0 = pt(KW, 'roll')[0] - 40, x1 = pWd.hx + 1.3 * pWd.r, zW = 1040 / (x1 - x0), cyW = (pW.hy + pWd.hy) / 2 + 140 / zW;
  X.whip(c12, { dx: 150 });
  X.shot(KW, c12, c13, { label: "13 the doctor's camera (exam room wide)", so: { scope: 1 }, cam: X.KC(c12, [[c12, (x0 + x1) / 2, cyW, zW * 0.98], [c13, (x0 + x1) / 2, cyW, zW * 1.03]]),
    people: [X.who('me', pW, [[c12 - 1, 'throat245', q13.o]]), X.who('doc', pWd, [[c12, 'show245', q13d.o]])] });
  // ---------- V14 [board] "finds a raw sore right where": the scope monitor, the pink tunnel, the raw sore; a yellow ring draws around it ----------
  X.whip(c13, { zoom: 0.16 });
  X.board(B.scopeBoard, c13, c14, { label: '14 board: the camera finds a raw sore', bg: '#121626', o: { circleAt: w(7, 'sore') - c13 }, cam: X.KC(c13, [[c13, 540, 960, 1.0], [c14, 540, 940, 1.07]], false) });
  // ---------- V15 "the pill sat.": the doctor medium (clinic_b), she points at the scope picture on the lightbox behind her ----------
  const K2 = 'clinic_b', o15 = { dangle: 1, at: 0.15 }, q15 = seated(K2, 'docHip', 'doc', 'show245', o15, -1), p15 = q15.p, z15 = X.headZ(p15, 330);
  X.whip(c14, { dx: -150 });
  X.shot(K2, c14, tGag, { label: '15 right where the pill sat (the doctor points)', so: { scope: 2 }, cam: X.KC(c14, [[c14, p15.hx + 0.5 * p15.r, p15.hy + 1.6 * p15.r, z15 * 0.97], [tGag, p15.hx + 0.5 * p15.r, p15.hy + 1.55 * p15.r, z15 * 1.04]]),
    people: [X.who('doc', p15, [[c14, 'show245', q15.o]])] });
  // ---------- V16 THE GAG (hard cut, music stops): night, the kitchen island: mom, hands on her hips, watching him ----------
  const KN = 'kitchen2_i', pM = X.place(KN, [-1.5, 1.45, -1.62], 'mom', 'stern245', {}, 0.25, 1), zM = X.headZ(pM, 400), clipN = pt(KN, 'islandBack')[1] - 4;
  X.shot(KN, tGag, c16, { label: '16 gag: now mom watches (hands on hips, the same day kitchen as his glass)', cam: X.KC(tGag, [[tGag, pM.hx - 0.2 * pM.r, pM.hy + 1.5 * pM.r, zM * 0.96], [c16, pM.hx - 0.2 * pM.r, pM.hy + 1.45 * pM.r, zM * 1.04]]),
    people: [{ ...X.who('mom', pM, [[tGag, 'stern245', {}]], { clipBelow: clipN }), yaw: 0.3 }], fore: [layer(KN, 'island')] });
  // ---------- V17 "every pill with a full glass of water,": the kitchen table, he gulps down a full glass ----------
  const p17 = X.place(KB, 'seatHip', 'hero', 'gulp245', {}, 0.25, 1, { by: 'hip' }), z17 = X.headZ(p17, 400);
  X.whip(c16, { dx: 150 });
  X.shot(KB, c16, c17, { label: '17 every pill with a full glass of water', cam: X.KC(c16, [[c16, p17.hx + 0.4 * p17.r, p17.hy + 1.5 * p17.r, z17 * 0.97], [c17, p17.hx + 0.4 * p17.r, p17.hy + 1.45 * p17.r, z17 * 1.05]]),
    people: [{ ...X.who('me', p17, [[c16 - 0.1, 'gulp245', {}]], { clipBelow: PB[1] + 8 }), yaw: 0.4 }], fore: [layer(KB, 'mid')] });   // the standing drink act: clipped at the table top (no legs under it)
  // ---------- V18 "like he's five.": the fridge (kitchen2_e): a kid's PILL CHART, a gold star sticker slaps on today's box (another place view: no cut back to mom) ----------
  const KE = 'kitchen2_e', FR = pt(KE, 'fridge'), zE = 1.45, starAt = w(8, 'five') - 0.1;
  X.whip(c17, { dx: -150 });
  X.shot(KE, c17, END, { label: "18 like he's five: a gold star on his pill chart", so: { pov: true }, cam: X.KC(c17, [[c17, FR[0], FR[1], zE * 0.97], [END, FR[0], FR[1] - 10, zE * 1.06]]),
    fore: [(g, tl, v, t) => B.chart(g, FR[0], FR[1], 300, t, ss((t - starAt) / 0.18))] });
  X.key(c17, END, 'chart', () => [FR[0] - 165, FR[1] - 215, FR[0] + 165, FR[1] + 215]);
  // ---------- plates: seats; the scope picture on the lightbox ----------
  const scope = (ang, ring) => (g, tl, v, t) => onQuad(g, quad(ang, 'xray'), (gg) => { gg.scale(1 / 500, 1 / 450); B.scopeImg(gg, 500, 450, t, ring); });
  for (const a of ANG) regPlate(a, (g, tl, v, so, t) => { (SE[a] || []).forEach((f) => f()); if (so.scope) scope(a, so.scope === 2 ? 1 : 0)(g, tl, v, t); });
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  const lowCap = (t) => (t >= c5 && t < c6) || (t >= c7 && t < c8) || (t >= c13 && t < c14);
  X.caps({ em: ['pill', 'dry', 'burned', 'throat', 'bed', 'acne', 'stuck', 'halfway', 'night', 'melts', 'burns', 'sore', 'morning', 'swallow', 'glass', 'breakfast', 'cereal', 'camera', 'raw', 'mom', 'full', 'five'], yAt: (t) => (lowCap(t) ? 1700 : 1400) });
  X.sf(o1.at + T1 + 0.05, 'pop', -14); X.sf(c1 - 0.1, 'whoosh', -11); X.sf(c1 + 0.25, 'sting', -16); X.sf(c2 + 0.9, 'tick', -16); X.sf(T4 + o4.at + 0.05, 'pop', -14);
  X.sf(c4 + 0.3, 'thump', -16); X.sf(c5 - 0.1, 'whoosh', -12); X.sf(w(3, 'stuck') + 0.1, 'thump', -10); X.sf(c6 + 0.3, 'heartbeat', -14); X.sf(c7 + 0.4, 'zap', -16);
  X.sf(w(5, 'swallow') + 0.05, 'strain', -14); X.sf(c9 - 0.1, 'whoosh', -12); X.sf(c9 + 0.3, 'crack', -12); X.sf(w(6, "can't") + 0.2, 'strain', -16); X.sf(w(7, 'sore') + 0.1, 'ding', -14);
  X.sf(tGag, 'lowhit', -8); X.sf(w(8, 'five') - 0.05, 'pop', -12); X.sf(w(8, 'five') + 0.05, 'ding', -14);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c12, c14, 'ward']] });
}
