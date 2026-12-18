// kit/wide/v3l239.js (W2m 12-18): s239 "What If You Ignored a Stomachache". From spec-skeleton.js (U1) + the v3l234 / v3l237 / v3l206p / v3l242 patterns.
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s239-SHOTLIST.md. Real look: hero guyE (green tee), mom girlD (female cast), surgeon docA.
// Bed rule (boss 12-18): never a head on the pillow. In every ER bed shot he is PROPPED UP (shoulders + both arms above the blanket, hands on his belly).
// Hands come from the shoulder; nothing crosses the face. Props: the controller (one hand when the other is on his belly), the wrapper, the thermometer = rig-held.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carSeat, carDriver, carRider, standOn, clockHands, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, holdAt } from './people.js';
import { addProp } from '../lib/acts.js';
import * as B from '../lib/boards239.js';
import * as B6 from '../lib/boards206.js';
const ANG = ['living_a_day', 'er2_a', 'living_orb', 'kitchen2_i', 'living_a', 'bed_teen_a_dark', 'living_w_party', 'bath_m', 'kitchen2_e', 'living_c_day', 'car_d', 'car_ps', 'er2_b', 'hall_b', 'er2_c', 'er2_w'];
const X = await S0('s239-ignored-stomachache', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.hero = { ...REAL_CAST.guyE, kind: 'tee', top: '#3FA34D', pants: '#2A2E5A' };   // never change skin for a gag
CAST.mom = { ...REAL_CAST.girlD };
CAST.surg = { ...REAL_CAST.docA };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const dot = (g, x, y, r, c) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = c; g.fill(); };
const padDraw = (g) => { rr(g, -6, -2.4, 12, 4.8, 2.2); g.fillStyle = '#1E1E22'; g.fill(); dot(g, -3.6, 1.6, 2, '#1E1E22'); dot(g, 3.6, 1.6, 2, '#1E1E22'); dot(g, 3.4, -0.6, 0.7, '#E8473B'); dot(g, 2.2, 0.4, 0.7, '#3AD86A'); g.fillStyle = 'rgba(120,190,255,0.9)'; g.fillRect(-1.2, -1.9, 2.4, 0.8); };
addProp('pad239', 6, 'w', { rot: 0, use: [0, 0], band: 3, draw: padDraw });
addProp('wrap239', 6, 'w', { rot: 0, use: [0, 0], band: 3, draw: B.wrapperDraw });
addProp('therm239', 6, 'h', { rot: 0, use: [0, 0], band: 3, draw: B.thermDraw });
// ---- acts (belly = about [S + 22, S + 74] like bellyClutch; nothing goes above the shoulder) ----
const BEL = (S, k = 0) => [S[0] + 26 - 4 * k, S[1] + 54 + 6 * k];   // mid-tee (run 1 had S+74 = the lap: read rude)
// game239 {bellyAt, ex}: seated, the controller in the front hand, thumbs mashing; from bellyAt the back hand presses his belly, a wince pulse
ACTIONS.game239 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), b = o.bellyAt == null ? 0 : ss((t - o.bellyAt) / 0.3), w = b * max(0, sin(t * 5.5));
  P.lean += 0.08 + 0.05 * w + 0.02 * sin(t * 2.3); P.head = 0.04 + 0.06 * w + 0.02 * sin(t * 2.1);
  holdAt(P, 'B', 'pad239', [S[0] + 40, S[1] + 46 + 1.2 * sin(t * 13)], 0); P.grips.push({ side: 'B', name: 'pad239' });
  const pad = [S[0] + 34, S[1] + 50 + 1.2 * sin(t * 13)], bel = BEL(S); reach(P, 'F', [lerp(pad[0], bel[0] + 4, b), lerp(pad[1], bel[1] - 4, b)], lerp(0.3, 1.1, b)); if (b > 0.5) P.hF = 'palm';
  P.ex = b > 0.3 && w > 0.5 ? 'pain' : o.ex || 'determined'; P.mouth = 0.1 + 0.25 * w; return P; };
// shrug239 {shrugAt}: standing behind the island, the wrapper in the front hand at chest height; he looks at it ... shrugs (head tilt, palm up)
ACTIONS.shrug239 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss((t - (o.shrugAt ?? 0.9)) / 0.3) * (1 - 0.4 * ss((t - (o.shrugAt ?? 0.9) - 0.7) / 0.3));
  holdAt(P, 'F', 'wrap239', [S[0] + 36, S[1] + 34 - 8 * k], 0); P.grips.push({ side: 'F', name: 'wrap239' });
  reach(P, 'B', [S[0] + 20 + 18 * k, S[1] + 58 - 14 * k], 0.4 + 0.6 * k); P.hB = k > 0.4 ? 'open' : P.hB;
  P.head = 0.1 * (1 - k) - 0.12 * k + 0.02 * sin(t * 3); P.lean += 0.03 * sin(t * 2); P.ex = k > 0.3 ? 'grin' : 'curious'; P.mouth = 0.15 + 0.2 * k; return P; };
// night239 {slideAt}: on the bed edge, hunched, both hands on his belly; at slideAt the front hand slides down to his lower right side
ACTIONS.night239 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), k = ss((t - (o.slideAt ?? 0.3)) / 0.5), w = max(0, sin(t * 4));
  P.lean += 0.14 + 0.05 * w; P.head += 0.12 + 0.05 * w; reach(P, 'F', [S[0] + 24 - 2 * k, S[1] + 54 + 10 * k], 1.1); reach(P, 'B', [S[0] + 16, S[1] + 54], 1.1); P.hF = P.hB = 'palm';
  P.ex = 'pain'; P.mouth = 0.2 + 0.2 * w; return P; };
// fever239: standing at the mirror, hunched, the thermometer in the front hand at chest height (he looks at it), the back hand on his belly, a slow sway
ACTIONS.fever239 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), sw = sin(t * 2.6), rd = ss((t - 0.3) / 0.4);
  P.lean += 0.1 + 0.03 * sw; P.head += 0.08 + 0.1 * rd + 0.03 * sin(t * 3.1);
  holdAt(P, 'F', 'therm239', [S[0] + 38, S[1] + 30 - 6 * rd], 0); P.grips.push({ side: 'F', name: 'therm239' }); reach(P, 'B', BEL(S), 1.1); P.hB = 'palm';
  P.ex = rd > 0.5 ? 'worried' : 'tired'; P.mouth = 0.25; return P; };
// bent239 {tries}: standing bent over, both hands on his belly; at each try he pushes up a little ... and folds back (wince)
ACTIONS.bent239 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P); let up = 0; for (const c of o.tries || [0.4]) { const q = t - c; if (q > 0 && q < 0.8) up = max(up, sin(q / 0.8 * PI)); }
  P.lean += 0.2 - 0.12 * up + 0.02 * sin(t * 5); P.head += 0.12 - 0.1 * up; reach(P, 'F', BEL(S, 0.3), 1.1); reach(P, 'B', [S[0] + 16, S[1] + 56], 1.1); P.hF = P.hB = 'palm';
  P.ex = up > 0.6 ? 'pain' : 'tired'; P.mouth = 0.2 + 0.4 * up; return P; };
// jolt239 {at}: in the armchair, hands on his belly; at 'bursts' a sharp jolt, he folds forward, eyes wide
ACTIONS.jolt239 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), at = o.at ?? 0.9, j = max(0, sin(cl((t - at) / 0.35) * PI)), f = ss((t - at) / 0.3);
  P.lean += 0.06 + 0.22 * f + 0.1 * j + 0.02 * sin(t * 3); P.head += 0.04 + 0.12 * f - 0.08 * j; reach(P, 'F', BEL(S, f), 1.1); reach(P, 'B', [S[0] + 16, S[1] + 54 + 4 * f], 1.1); P.hF = P.hB = 'palm';
  P.ex = t < at ? 'worried' : t < at + 0.4 ? 'shocked' : 'pain'; P.mouth = t < at ? 0.1 : 0.6; return P; };
// bedUp239 {ex, wakeAt, talkAt, talkTo}: PROPPED UP in the hospital bed, shoulders + both arms above the blanket, the hands rest on his belly
ACTIONS.bedUp239 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), br = sin(t * 2.2);
  P.lean += -0.06 + 0.02 * br; P.head += 0.05 + 0.03 * sin(t * 1.7); reach(P, 'F', [S[0] + 28, S[1] + 54 + 2 * br], 1.0); reach(P, 'B', [S[0] + 20, S[1] + 56 + 2 * br], 1.0); P.hF = P.hB = 'palm';
  P.ex = o.wakeAt != null ? (t < o.wakeAt ? 'asleep' : (t - o.wakeAt) % 0.9 < 0.1 ? 'asleep' : 'tired') : o.ex || 'pain';
  if (o.talkAt != null && t > o.talkAt && t < (o.talkTo ?? 99)) P.mouth = 0.15 + 0.3 * max(0, sin((t - o.talkAt) * 14)); else P.mouth = o.mouth ?? 0.1;
  if (o.shake) { P.lean += 0.03 * sin(t * 26); P.head += 0.03 * sin(t * 23); } return P; };
// mom239 {rollAt}: standing straight at the bedside, hands together at her waist; she listens ... on 'saved' her eyes roll up + a small head shake
ACTIONS.mom239 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss((t - (o.rollAt ?? 1.2)) / 0.25);
  reach(P, 'F', [S[0] + 26, S[1] + 60], 0.4); reach(P, 'B', [S[0] + 20, S[1] + 62], 0.4); P.head += 0.03 * sin(t * 2) - 0.05 * k; P.lean += 0.02 * sin(t * 1.6);
  P.ex = k > 0.4 ? 'tired' : 'worried'; P.lookUp = k; P.mouth = k > 0.4 ? 0.05 : 0.15; if (k > 0.4) P.head += 0.05 * sin(t * 9); return P; };
// rush239 {arrive}: the surgeon hurries in to the bed, then points at the bed (never at a face)
ACTIONS.rush239 = (t, o = {}) => { const T0 = o.arrive ?? 0.3; if (t < T0) { const P = ACTIONS.run(t, {}); P.dx = (t - T0) * 200; P.ex = 'determined'; return P; } const P = ACTIONS.calmWatch(t - T0, {}), S = shoulderOf(P);
  reach(P, 'F', [S[0] + 52, S[1] + 40], 0.9); P.hF = 'palm'; reach(P, 'B', [S[0] + 16, S[1] + 58], 0.3); P.lean += 0.06; P.ex = 'determined'; P.mouth = 0.4 * max(0, sin(t * 10)); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const J = (p, act, o, t0, name) => (t) => X.jointAt(p, act, t - t0, o, name);
  const sweatAt = (p, act, o, t0, n = 2) => (g, tl, v, t) => { const H = X.jointAt(p, act, t - t0, o, 'Hd'); B.sweatDrops(g, H[0], H[1], p.rh, t, n); };
  const ache = (p, act, o, t0, side = 'CB', a = 1) => (g, tl, v, t) => { const h = X.jointAt(p, act, t - t0, o, side); B.painGlow(g, h[0], h[1], 0.55 * p.r, t, typeof a === 'function' ? a(t) : a); };
  // propped up in an ER bed: the head 1.05 r above the pillow point, cut at mid-belly (the plate blanket covers the lap)
  const propped = (ang, who, act, o, f = 1, dy = 2.8) => { const p0 = X.place(ang, 'head', who, act, o, 0.25, f), hd = pt(ang, 'head'); return X.place(ang, [hd[0] - 0.4 * p0.r * f, hd[1] - dy * p0.r, ppm(ang, 'head')], who, act, o, 0.25, f); };
  // ---- word times (exact cloud words; no punctuation in w()) ----
  const c1 = w(1, 'almost') - 0.05, c2 = w(1, "Here's") - 0.05, c3 = w(2, 'button') - 0.35, c4 = w(3, 'He') - 0.05, c5 = w(3, 'and') - 0.05, c6 = w(4, 'By') - 0.05, c7 = w(4, 'moves') - 0.05;
  const c8 = w(5, 'Inside') - 0.05, c9 = w(5, 'like') - 0.05, c10 = w(6, 'By') - 0.05, c11 = w(6, 'and') - 0.05, c12 = w(7, 'Then') - 0.05, c13 = w(7, 'and') - 0.05;
  const c14 = w(8, 'His') - 0.05, c15 = w(8, 'him') - 0.05, c16 = w(8, 'then') - 0.05, c17 = w(8, 'surgery') - 0.05, tGag = w(9, 'When') - 0.05, c19 = w(9, 'asks') - 0.05;
  // ---------- V1 FRAME 0: on the couch (living_a_day), gaming, controller in one hand, the other pressing his belly, sweating ----------
  const LD = 'living_a_day', o1 = { bellyAt: -1 }, q1 = seated(LD, 'couchHip', 'hero', 'game239', o1), p1 = q1.p, z1 = X.headZ(p1, 420);
  X.shot(LD, 0, c1, { label: '1 gaming, a hand on his aching belly', cam: X.KC(0, [[0, p1.hx + 0.2 * p1.r, p1.hy + 330 / z1, z1 * 0.97], [c1, p1.hx + 0.2 * p1.r, p1.hy + 330 / (z1 * 1.05), z1 * 1.05]]),
    people: [X.who('me', p1, [[-1, 'game239', o1]])], fore: [ache(p1, 'game239', o1, -1, 'CF'), sweatAt(p1, 'game239', o1, -1)] });
  // ---------- V2 "almost died." flash-forward: propped up in the ER bed, eyes shut, the monitor alarm (er2_a) ----------
  const EA = 'er2_a', o2 = { ex: 'asleep', shake: 1 }, p2 = propped(EA, 'hero', 'bedUp239', o2), z2 = X.headZ(p2, 380);
  X.whip(c1, { dx: 150 });
  X.shot(EA, c1, c2, { label: '2 almost died (ER flash-forward, alarm)', so: { alarm: 1 }, cam: X.KC(c1, [[c1, p2.hx + 0.3 * p2.r, p2.hy + 1.5 * p2.r, z2 * 0.95], [c2, p2.hx + 0.3 * p2.r, p2.hy + 1.4 * p2.r, z2 * 1.04]]),
    people: [X.who('me', p2, [[c1 - 1, 'bedUp239', o2]], { clipBelow: p2.hy + 3.7 * p2.r })], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- V3 ORBIT "Here's why. While gaming, his belly starts to ache near his": the couch, gaming; on 'ache' the hand goes to his belly ----------
  const LO = 'living_orb', OR = X.orbit(LO, c2, c3, { yaw0: 0.15 }), o3 = { bellyAt: w(2, 'ache') - c2 - 0.2 }, q3 = seated(LO, 'couchHip2', 'hero', 'game239', o3), p3 = q3.p, z3 = X.headZ(p3, 400);
  X.whip(c2, { dx: -150 });
  X.shot(LO, c2, c3, { label: '3 orbit: gaming, the ache starts', so: OR.so, cam: X.KC(c2, [[c2, p3.hx + 0.3 * p3.r, p3.hy + 1.6 * p3.r, z3 * 0.96], [c3, p3.hx + 0.4 * p3.r, p3.hy + 1.7 * p3.r, z3 * 1.02]]),
    people: [{ ...X.who('me', p3, [[c2, 'game239', o3]], { clipBelow: p3.hy + 3.2 * p3.r }), yawAt: OR.yawAt }] });
  // ---------- V4 [board] "belly button.": close on his belly, the red ache pulses by the belly button ----------
  X.whip(c3, { zoom: 0.16 });
  X.board(B.buttonBoard, c3, c4, { label: '4 board: the ache by his belly button', bg: '#2A1E5A', o: { top: CAST.hero.top, skin: CAST.hero.skin }, cam: X.KC(c3, [[c3, 540, 960, 1.0], [c4, 540, 990, 1.07]], false) });
  // ---------- V5 "He figures it's the gas station burrito": behind the kitchen island (kitchen2_i), the wrapper in his hand, a shrug ----------
  const KI = 'kitchen2_i', o5 = { shrugAt: w(3, 'burrito') - c4 }, clipK = pt(KI, 'islandBack')[1] - 4, pK0 = X.place(KI, 'islandHead', 'hero', 'shrug239', o5, 0.25, 1), p5 = X.place(KI, [pK0.hx, clipK - 3.1 * pK0.r, ppm(KI, 'islandHead')], 'hero', 'shrug239', o5, 0.25, 1), z5 = X.headZ(p5, 420);
  X.whip(c4, { dx: 150 });
  X.shot(KI, c4, c5, { label: '5 he blames the gas station burrito (the wrapper)', cam: X.KC(c4, [[c4, p5.hx + 0.3 * p5.r, p5.hy + 1.4 * p5.r, z5 * 0.97], [c5, p5.hx + 0.3 * p5.r, p5.hy + 1.35 * p5.r, z5 * 1.04]]),
    people: [X.who('me', p5, [[c4, 'shrug239', o5]], { clipBelow: clipK })], fore: [layer(KI, 'island')] });
  X.key(c4, c5, 'wrapper', (t) => { const h = X.jointAt(p5, 'shrug239', t - c4, o5, 'CF'); return [h[0] - 0.6 * p5.r, h[1] - 0.6 * p5.r, h[0] + 0.6 * p5.r, h[1] + 0.6 * p5.r]; });
  // ---------- V6 "and keeps playing.": the couch in the evening (living_a), back at the game, the hand on his belly ----------
  const LA = 'living_a', o6 = { bellyAt: -1, ex: 'focus' }, q6 = seated(LA, 'couchHip', 'hero', 'game239', o6), p6 = q6.p, z6 = X.headZ(p6, 400);
  X.whip(c5, { dx: -150 });
  X.shot(LA, c5, c6, { label: '6 and keeps playing (evening)', cam: X.KC(c5, [[c5, p6.hx - 0.3 * p6.r, p6.hy + 330 / z6, z6 * 0.97], [c6, p6.hx - 0.3 * p6.r, p6.hy + 330 / (z6 * 1.05), z6 * 1.05]]),
    people: [X.who('me', p6, [[c5 - 1, 'game239', o6]])], fore: [ache(p6, 'game239', o6, c5 - 1, 'CF', 0.7)] });
  // ---------- V7 "By night, the pain": the bedroom wall clock (bed_teen_a_dark insert), the hands spin to 11 PM ----------
  const BD = 'bed_teen_a_dark', CK = pt(BD, 'clock'), Rc = 0.16 * ppm(BD, 'clock'), zC = 1.7, cyC = max(CK[1] + 160, 960 / zC + 8);
  X.whip(c6, { dx: 150 });
  X.shot(BD, c6, c7, { label: '7 by night (the wall clock spins to 11 PM)', so: { pov: true }, cam: X.KC(c6, [[c6, CK[0], cyC, zC], [c7, CK[0], cyC - 20, zC * 1.05]]),
    fore: [(g, tl, v, t) => { g.fillStyle = INK; g.beginPath(); g.arc(CK[0], CK[1], Rc + 14, 0, 7); g.fill(); g.fillStyle = '#F4F0FF'; g.beginPath(); g.arc(CK[0], CK[1], Rc, 0, 7); g.fill();
      glow(g, CK[0], CK[1], Rc * 1.6, 'rgba(160,190,255,0.5)', 0.35); clockHands(g, CK, Rc, 18 * 60 + 300 * ss((t - c6) / (c7 - c6))); }] });
  X.key(c6, c7, 'clock', () => [CK[0] - Rc - 14, CK[1] - Rc - 14, CK[0] + Rc + 14, CK[1] + Rc + 14]);
  // ---------- V8 "moves down to the right side.": on the bed edge in the dark, hunched; his hand + the red ache slide down to his lower right ----------
  const o8 = { slideAt: w(4, 'down') - c7 - 0.1 }, q8 = seated(BD, X.proj(BD, [-0.3, 0.54, -1.08]), 'hero', 'night239', o8, 1), p8 = q8.p, z8 = X.headZ(p8, 440);
  X.whip(c7, { dx: -150 });
  X.shot(BD, c7, c8, { label: '8 the pain moves down to the right (bed edge, night)', cam: X.KC(c7, [[c7, p8.hx + 0.5 * p8.r, p8.hy + 1.1 * p8.r, z8 * 0.96], [c8, p8.hx + 0.45 * p8.r, p8.hy + 1.05 * p8.r, z8 * 1.04]]),
    people: [X.who('me', p8, [[c7, 'night239', o8]])], fore: [layer(BD, 'mid'), ache(p8, 'night239', o8, c7, 'CF', 1.2), sweatAt(p8, 'night239', o8, c7)] });
  // ---------- V9 [board] "Inside, his appendix is swelling up": inside his belly, the appendix swells and throbs ----------
  X.whip(c8, { zoom: 0.16 });
  X.board(B.appendixBoard, c8, c9, { label: '9 board: the appendix swells', bg: '#C84A6A', cam: X.KC(c8, [[c8, 540, 960, 1.0], [c9, 540, 990, 1.07]], false) });
  // ---------- V10 "like a balloon about to pop.": a red balloon on the helium tank stretches to the brink (living_w_party insert) ----------
  const LP = 'living_w_party', TK = pt(LP, 'tank'), sT = 3.4, zT = 1.9, cxT = max(TK[0], 540 / zT + 8), cyT = TK[1] - 190;
  X.whip(c9, { dx: 150 });
  let bb = [0, 0, 0, 0];
  X.shot(LP, c9, c10, { label: '10 like a balloon about to pop (the helium tank)', so: { pov: true }, cam: X.KC(c9, [[c9, cxT, cyT, zT * 0.96], [c10, cxT, cyT - 30, zT * 1.04]]),
    fore: [(g, tl, v, t) => { bb = B.balloonOnTank(g, TK[0], TK[1], sT, t - c9); }] });
  X.key(c9, c10, 'balloon', () => bb);
  // ---------- V11 "By morning, he has a fever": at the bathroom mirror (bath_m), hunched, reading the thermometer ----------
  const BM = 'bath_m', o11 = {}, p11 = standOn(X, BM, 'mir', 'hero', 'fever239', o11, 1), z11 = X.headZ(p11, 440);
  X.whip(c10, { dx: -150 });
  X.shot(BM, c10, c11, { label: '11 by morning, a fever (the thermometer)', cam: X.KC(c10, [[c10, p11.hx, p11.hy + (960 - 860) / z11, z11 * 0.97], [c11, p11.hx, p11.hy + (960 - 860) / (z11 * 1.05), z11 * 1.05]]),
    people: [X.who('me', p11, [[c10, 'fever239', o11]])], fore: [layer(BM, 'vanity'), sweatAt(p11, 'fever239', o11, c10, 3)] });
  X.key(c10, c11, 'therm', (t) => { const h = X.jointAt(p11, 'fever239', t - c10, o11, 'CF'); return [h[0] - 0.4 * p11.r, h[1] - 0.9 * p11.r, h[0] + 0.4 * p11.r, h[1] + 0.9 * p11.r]; });
  // ---------- V12 "and can't stand up straight.": in the kitchen (kitchen2_e, the clock), bent over, he tries to straighten ... can't ----------
  const KE = 'kitchen2_e', o12 = { tries: [w(6, 'stand') - c11 - 0.2, w(6, 'straight') - c11 - 0.1] }, p12a = X.place(KE, 'fridgeHead', 'hero', 'bent239', o12, 0.25, -1), MIDY = 2529, p12 = X.place(KE, [p12a.hx, MIDY - 2.9 * p12a.r, ppm(KE, 'fridgeHead')], 'hero', 'bent239', o12, 0.25, -1), z12 = X.headZ(p12, 420), cy12 = (z) => min(p12.hy + (960 - 900) / z, 2880 - 960 / z);
  X.whip(c11, { dx: 150 });
  X.shot(KE, c11, c12, { label: "12 he can't stand up straight (kitchen)", cam: X.KC(c11, [[c11, p12.hx + 0.3 * p12.r, cy12(z12 * 0.97), z12 * 0.97], [c12, p12.hx + 0.3 * p12.r, cy12(z12 * 1.05), z12 * 1.05]]),
    people: [X.who('me', p12, [[c11, 'bent239', o12]], { clipBelow: MIDY + 20 })], fore: [layer(KE, 'mid'), ache(p12, 'bent239', o12, c11, 'CF', 0.8)] });
  // ---------- V13 "Then his appendix bursts,": in the armchair (living_c_day), a sharp jolt, he folds over; a red flash at his belly ----------
  const LC = 'living_c_day', o13 = { at: w(7, 'bursts') - c12 }, q13 = seated(LC, 'armHip', 'hero', 'jolt239', o13, -1), p13 = q13.p, z13 = X.headZ(p13, 340);
  X.whip(c12, { dx: -150 });
  X.shot(LC, c12, c13, { label: '13 his appendix bursts (the jolt)', cam: X.KC(c12, [[c12, p13.hx, p13.hy + (960 - 800) / z13, z13 * 0.97], [c13, p13.hx, p13.hy + (960 - 800) / (z13 * 1.05), z13 * 1.05]]),
    people: [X.who('me', p13, [[c12, 'jolt239', o13]])], fore: [layer(LC, 'arm'), ache(p13, 'jolt239', o13, c12, 'CF', (t) => 0.5 + 1.2 * cl(1 - abs(t - c12 - o13.at - 0.1) / 0.4))] });
  X.shake(w(7, 'bursts'), 12, 0.3);
  // ---------- V14 [board] "and the infection spreads through his belly.": the torn appendix, the red-green haze spreads ----------
  X.whip(c13, { zoom: 0.16 });
  X.board(B.spreadBoard, c13, c14, { label: '14 board: the infection spreads', bg: '#7A1E48', cam: X.KC(c13, [[c13, 540, 960, 1.0], [c14, 540, 930, 1.08]], false) });
  // ---------- V15 "His mom rushes": mom at the wheel (car_d), fast, worried ----------
  const CD = 'car_d', q15 = carDriver(X, CD, 'mom', -1, { steer: 0.3, shake: 1, ex: 'worried' }), p15 = q15.p, z15 = X.headZ(p15, 400);
  X.whip(c14, { dx: 150 });
  X.shot(CD, c14, c15, { label: '15 his mom rushes (driving)', so: { fast: 1 }, cam: X.KC(c14, [[c14, p15.hx, p15.hy + 0.15 * p15.r, z15 * 0.95], [c15, p15.hx, p15.hy + 0.1 * p15.r, z15 * 1.04]]),
    people: [{ ...X.who('mom', p15, [[c14 - 1, q15.act, q15.o]]), yaw: 0.1 }], fore: [layer(CD, 'dash')] });
  X.shake(c14 + 0.3, 8, 0.4);
  // ---------- V16 "him to the ER,": him in the passenger seat (car_ps), clutching his belly ----------
  const CP = 'car_ps', q16 = carRider(X, CP, 'hero', -1, 'bellyClutch', { at: 0 }), p16 = q16.p, z16 = X.headZ(p16, 400);
  X.shot(CP, c15, c16, { label: '16 him to the ER (riding, clutching his belly)', cam: X.KC(c15, [[c15, p16.hx + 0.9 * p16.r * p16.f, p16.hy + 1.5 * p16.r, z16 * 0.98], [c16, p16.hx + 0.9 * p16.r * p16.f, p16.hy + 1.45 * p16.r, z16 * 1.04]]),
    people: [X.who('me', p16, [[c15 - 1, q16.act, q16.o]])], fore: [layer(CP, 'console')] });
  // ---------- V17 "then straight": the surgeon hurries to his bed (er2_b), him propped up in pain ----------
  const EB = 'er2_b', RU = { arrive: 0.3 }, pDc = X.place(EB, [-0.42, 1.62, -1.86], 'surg', 'rush239', RU, 0.25, 1), o17 = { ex: 'pain' }, pP = propped(EB, 'hero', 'bedUp239', o17, -1);
  const zDc = min(X.headZ(pP, 360), 1080 / (abs(pP.hx - pDc.hx) + 3.4 * pP.r)), cxB = (pP.hx + pDc.hx) / 2, cyB = (pP.hy + pDc.hy) / 2 + 0.9 * pP.r, clipMid = pt(EB, 'blanket')[1];
  X.whip(c16, { dx: -150 });
  X.shot(EB, c16, c17, { label: '17 then straight (the surgeon rushes in)', so: { alarm: 1 }, cam: X.KC(c16, [[c16, cxB - 0.8 * pP.r, cyB, zDc * 0.93], [c17, cxB - 0.7 * pP.r, cyB, zDc * 1.0]]),
    people: [X.who('doc', pDc, [[c16, 'rush239', RU]], { clipBelow: clipMid }), X.who('me', pP, [[c16 - 1, 'bedUp239', o17]], { clipBelow: pP.hy + 3.7 * pP.r })], fore: [layer(EB, 'mid')] });
  // ---------- V18 "into surgery.": the SURGERY doors at the end of the hall swing, the red light comes on (insert) ----------
  const HB = 'hall_b', dB = [810, 1560], dW = 330;
  X.whip(c17, { zoom: 0.16 });
  X.shot(HB, c17, tGag, { label: '18 into surgery (the doors, the red light)', so: { pov: true }, cam: X.KC(c17, [[c17, dB[0], dB[1] - 300, 1.0], [tGag, dB[0], dB[1] - 320, 1.25]]),
    fore: [(g, tl, v, t) => B6.surgeryDoors(g, dB[0], dB[1], dW, 0.9 * (1 - ss((t - c17) / 0.6)) + 0.08 * sin(max(0, t - c17) * 14) * (1 - ss((t - c17) / 0.8)), cl((t - c17 - 0.15) / 0.1), t)] });
  X.key(c17, tGag, 'doors', () => [dB[0] - dW, dB[1] - dW * 1.25 - 120, dB[0] + dW, dB[1]]);
  // ---------- V19 THE TWIST, HARD CUT (music stops) "When he wakes up, the first thing he": propped up in recovery (er2_c), he blinks awake ----------
  const EC = 'er2_c', o19 = { wakeAt: w(9, 'wakes') - tGag + 0.1 }, p19 = propped(EC, 'hero', 'bedUp239', o19), z19 = X.headZ(p19, 400);
  X.shot(EC, tGag, c19, { label: '19 he wakes up after surgery (hard cut)', cam: X.KC(tGag, [[tGag, p19.hx + 0.3 * p19.r, p19.hy + 1.5 * p19.r, z19 * 0.97], [c19, p19.hx + 0.3 * p19.r, p19.hy + 1.45 * p19.r, z19 * 1.04]]),
    people: [X.who('me', p19, [[tGag, 'bedUp239', o19]], { clipBelow: p19.hy + 3.7 * p19.r })], fore: [layer(EC, 'blanket'), layer(EC, 'rails')] });
  // ---------- V20 "asks is if his game saved.": mom at the bedside (er2_w, her head biggest), he croaks; his bubble: a game screen + SAVED?; her eyes roll ----------
  const EW = 'er2_w', o20m = { rollAt: w(9, 'saved') - c19 }, pM = X.place(EW, 'nurse', 'mom', 'mom239', o20m, 0.25, -1), o20 = { ex: 'tired', talkAt: 0.05, talkTo: w(9, 'saved') - c19 + 0.4 }, pW = propped(EW, 'hero', 'bedUp239', o20);
  const zW = X.headZ(pM, 360), cxW = (pM.hx + pW.hx) / 2 - 0.4 * pW.r, cyW = (pM.hy + pW.hy) / 2 + 0.8 * pW.r, bW = 3.4 * pW.r, bx = pW.hx - 2.2 * pW.r, by = pW.hy - 1.6 * pW.r;
  X.whip(c19, { dx: 150 });
  X.shot(EW, c19, END, { label: '20 he asks if his game saved (mom at the bedside)', cam: X.KC(c19, [[c19, cxW, cyW, zW * 0.97], [END, cxW, cyW, zW * 1.04]]),
    people: [X.who('me', pW, [[c19, 'bedUp239', o20]], { clipBelow: pW.hy + 3.7 * pW.r }), { ...X.who('mom', pM, [[c19, 'mom239', o20m]]), front: true }], fore: [layer(EW, 'mid'),
      (g, tl, v, t) => B.saveBubble(g, bx, by, bW, ss((t - c19 - 0.1) / 0.25), t)] });
  X.key(c19 + 0.4, END, 'bubble', () => [bx - bW / 2 - 8, by - bW * 0.31 - 8, bx + bW / 2 + 8, by + bW * 0.31 + 78]);
  // ---------- plates: seats ----------
  SE[CD] = [carSeat(X, q15)]; SE[CP] = [carSeat(X, q16)];
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the twist) ----------
  X.caps({ em: ['ignored', 'stomachache', 'died', "here's", 'gaming', 'belly', 'burrito', 'playing', 'night', 'right', 'appendix', 'balloon', 'pop', 'fever', 'straight', 'bursts', 'infection', 'mom', 'surgery', 'wakes', 'game', 'saved'], yAt: () => 1400 });
  X.sf(c1 - 0.1, 'whoosh', -12); X.sf(c1 + 0.2, 'ding', -16); X.sf(c3 - 0.1, 'whoosh', -12); X.sf(c6 - 0.1, 'whoosh', -12); for (let i = 0; i < 4; i++) X.sf(c6 + 0.15 + i * 0.25, 'tick', -18);
  X.sf(w(4, 'down'), 'strain', -14); X.sf(c8 - 0.1, 'whoosh', -10); X.sf(c9 + 0.3, 'strain', -16); X.sf(c10 - 0.1, 'whoosh', -12); X.sf(w(7, 'bursts') + 0.02, 'lowhit', -8); X.sf(w(7, 'bursts') + 0.05, 'crack', -12);
  X.sf(c13 - 0.1, 'whoosh', -10); X.sf(c14 - 0.1, 'whoosh', -12); X.sf(c16 - 0.1, 'whoosh', -12); X.sf(c17 + 0.2, 'thump', -14); X.sf(tGag, 'lowhit', -10); X.sf(c19 + 0.15, 'ding', -16);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c1, c2, 'ward'], [tGag, END, 'ward']] });
}
