// kit/wide/v3l247.js (W2q 12-18): s247 "What If You Made Toast the Wrong Way". From spec-skeleton.js (U1) + the v3l239 patterns (propped ER bed, island staging).
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s247-SHOTLIST.md. Real look: hero kidA (blue hoodie), dad guyD (same skin, a different face), doctor docA.
// PLACE BUDGET (35 %): kitchen2 = 6 views ~10.1 s (34 %); the ending is in the backyard (the twist away from the story set); boards ~29 %. No kitchen orbit exists
// (only living/class orbits): no orbit in this Short. Standing = behind the kitchen2 ISLAND (it hides the legs). The toaster, fork, bagel are 2D, tracked to the hands.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, standOn, clockHands, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf } from './people.js';
import * as B from '../lib/boards247.js';
import { painGlow } from '../lib/boards239.js';
const ANG = ['kitchen2_i', 'er2_a', 'bed_teen_a', 'kitchen2_d', 'er2_c', 'er2_w', 'yard_w_dusk', 'yard_a_dusk'];
const X = await S0('s247-made-toast', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const TOP = '#3A7BD5';
CAST.hero = { ...REAL_CAST.kidA, kind: 'hoodie', top: TOP, pants: '#2A2E5A' };   // never change skin for a gag
CAST.dad = { ...REAL_CAST.guyD, kind: 'shirt', top: '#C0392B', pants: '#3A3A4A' };  // guyD = the same skin tone as kidA (#EDBA94), a different face
CAST.doc = { ...REAL_CAST.docA };
// ---- acts (standing behind the island; hands come from the shoulder; nothing above the shoulder line near the face) ----
// jab247: the front hand jabs the fork down into the slot (a fast up-down), the back hand rests on the island edge
ACTIONS.jab247 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), j = 0.5 + 0.5 * sin(t * 13);
  reach(P, 'F', [S[0] + 46, S[1] - 16 + 12 * j], 1.0); reach(P, 'B', [S[0] + 18, S[1] + 56], 0.5); P.hF = 'fist';
  P.head += 0.07 + 0.02 * j; P.lean += 0.05; P.ex = o.ex || 'determined'; P.mouth = 0.1 + 0.1 * j; return P; };
// jam247 {stuckAt}: the front hand shoves the bagel down (two shoves) ... it won't go: a look of surprise
ACTIONS.jam247 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), at = o.stuckAt ?? 1.5, sh = t < at ? max(0, sin(t * 7)) : 0.2;
  reach(P, 'F', [S[0] + 44, S[1] - 2 + 10 * sh], 1.0); reach(P, 'B', [S[0] + 18, S[1] + 56], 0.5); P.hF = 'palm';
  P.head += 0.06; P.lean += 0.04 + 0.03 * sh; P.ex = t < at ? 'determined' : 'curious'; P.mouth = t < at ? 0.1 : 0.3; return P; };
// fork247 {grabAt}: the front hand comes up from the island with the fork, he looks at it, set on it
ACTIONS.fork247 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss((t - (o.grabAt ?? 0.3)) / 0.35);
  reach(P, 'F', [S[0] + 42, S[1] + 52 - 34 * k], 0.6 + 0.5 * k); reach(P, 'B', [S[0] + 18, S[1] + 56], 0.5); P.hF = 'fist';
  P.head += 0.04 + 0.04 * k; P.ex = k > 0.5 ? 'determined' : 'focus'; P.mouth = 0.1; return P; };
// zap247: locked rigid, the front hand stuck on the fork, the whole body buzzing
ACTIONS.zap247 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), bz = sin(t * 47), bz2 = sin(t * 39);
  reach(P, 'F', [S[0] + 46 + 2 * bz, S[1] - 14 + 2 * bz2], 1.1); reach(P, 'B', [S[0] + 26 + 3 * bz2, S[1] + 40], 1.1); P.hF = 'fist'; P.hB = 'open';
  P.lean += 0.03 * bz; P.head += 0.03 * bz2; P.ex = 'shocked'; P.mouth = 0.7; return P; };
// jolt247 {at}: the shock throws him back: arms fly out to the sides (from the shoulders), then he sags, a hand to his chest
ACTIONS.jolt247 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), at = o.at ?? 0.5, j = max(0, sin(cl((t - at) / 0.45) * PI)), sg = ss((t - at - 0.5) / 0.4);
  reach(P, 'F', [S[0] + lerp(46, 60, j) - 20 * sg, S[1] + lerp(-12, 10, j) + 40 * sg], 1.1); reach(P, 'B', [S[0] + 10 + 22 * j, S[1] + 40 - 8 * j], 1.0); P.hF = sg > 0.5 ? 'palm' : 'open'; P.hB = 'open';
  P.lean += -0.1 * j + 0.08 * sg + 0.03 * sin(t * 30) * (1 - sg); P.head += -0.06 * j + 0.08 * sg; P.ex = sg > 0.5 ? 'pain' : 'shocked'; P.mouth = 0.6 - 0.3 * sg; return P; };
// bedUp247 (= bedUp239): PROPPED UP in the hospital bed, shoulders + both arms above the blanket, the hands rest on his chest/belly
ACTIONS.bedUp247 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), br = sin(t * 2.2);
  P.lean += -0.06 + 0.02 * br; P.head += 0.05 + 0.03 * sin(t * 1.7); reach(P, 'F', [S[0] + 28, S[1] + 46 + 2 * br], 1.0); reach(P, 'B', [S[0] + 20, S[1] + 56 + 2 * br], 1.0); P.hF = P.hB = 'palm';
  P.ex = o.ex || 'pain'; P.mouth = o.mouth ?? 0.15;
  if (o.shake) { P.lean += 0.025 * sin(t * 26); P.head += 0.025 * sin(t * 23); } return P; };
// bed247 {ex, shake}: in the bed (bedHead), so bed.js draws the shoulders, both arms on the blanket and the body under it (run 3: the propped rig floated)
ACTIONS.bed247 = (t, o = {}) => { const P = ACTIONS.bedHead(t, { ex: o.ex || 'pain', lookAt: [[0, 0]] }); P.ex = o.ex || 'pain'; P.mouth = 0.15 + 0.1 * max(0, sin(t * 3));
  if (o.shake) { P.head += 0.04 * sin(t * 23); P.lean += 0.02 * sin(t * 26); } return P; };
// doc247: standing straight at the bedside, hands together at the waist, eyes up at the monitor
ACTIONS.doc247 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P);
  reach(P, 'F', [S[0] + 30, S[1] + 40], 0.6); reach(P, 'B', [S[0] + 22, S[1] + 44], 0.6); P.head += 0.02 * sin(t * 2); P.lookUp = 0.6; P.ex = 'focus'; P.mouth = 0.1; return P; };
// carry247: standing, the toaster held in both hands at the waist
ACTIONS.carry247 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), b = sin(t * 3);
  reach(P, 'F', [S[0] + 40, S[1] + 52 + 2 * b], 1.0); reach(P, 'B', [S[0] + 22, S[1] + 54 + 2 * b], 1.0); P.hF = P.hB = 'fist'; P.ex = o.ex || 'curious'; P.mouth = 0.1; return P; };
// flip247 {liftAt, flipAt}: seated at the table: both hands lift the toaster off the table to chest height, turn it over (shake), the bagel drops out
ACTIONS.flip247 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), l = ss((t - (o.liftAt ?? 0.1)) / 0.35), sh = t > (o.flipAt ?? 0.6) + 0.3 ? 2 * sin(t * 20) * (1 - ss((t - (o.flipAt ?? 0.6) - 0.9) / 0.3)) : 0;
  reach(P, 'F', [S[0] + 44, S[1] + 60 - 26 * l + sh], 1.0); reach(P, 'B', [S[0] + 24, S[1] + 62 - 26 * l + sh], 1.0); P.hF = P.hB = 'fist';
  P.ex = t > (o.dropAt ?? 1.4) ? 'grin' : 'focus'; P.mouth = t > (o.dropAt ?? 1.4) ? 0.25 : 0.1; P.head += 0.05; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const J = (p, act, o, t0, name) => (t) => X.jointAt(p, act, t - t0, o, name);
  // fists gripping a held toaster (drawn over its front so the grip reads; the rig hands sit behind it)
  const fists = (g, H, r, skin) => { for (const h of H) { g.fillStyle = INK; g.beginPath(); g.ellipse(h[0], h[1], 0.27 * r, 0.23 * r, 0, 0, 7); g.fill(); g.fillStyle = skin; g.beginPath(); g.ellipse(h[0], h[1], 0.22 * r, 0.18 * r, 0, 0, 7); g.fill(); } };
  const propped = (ang, who, act, o, f = 1, dy = 2.2) =>   // run-3 fix (not rendered): kidA is smaller than s239's guyE; at 2.8 his torso ended in a stub ABOVE the blanket (floating). Lower him so the hips go under the blanket
    { const p0 = X.place(ang, 'head', who, act, o, 0.25, f), hd = pt(ang, 'head'); return X.place(ang, [hd[0] - 0.4 * p0.r * f, hd[1] - dy * p0.r, ppm(ang, 'head')], who, act, o, 0.25, f); };
  // ---- word times (exact cloud words) ----
  const c1 = w(1, 'almost') - 0.05, c2 = w(2, 'Late') - 0.05, c3 = w(2, 'he') - 0.05, c4 = w(2, 'gets') - 0.05, c5 = w(3, 'but') - 0.05, c6 = w(4, 'He') - 0.05, c7 = w(4, 'and') - 0.05;
  const c8 = w(4, 'wire') + 0.35, c9 = w(5, 'and') - 0.05, c10 = w(6, 'The') - 0.05, c11 = w(6, 'and') - 0.05, c12 = w(7, 'In') - 0.05, c13 = w(7, 'heartbeat') - 0.05;
  const tGag = w(8, 'Back') - 0.05, c15 = w(8, 'unplugs') - 0.05, c16 = w(8, 'it') - 0.05;   // the flip starts on the cut (0.2 s after 'flips'): V17 stays <= 2.5 s
  // ---- the island set-up: he stands behind it (clipped at its back edge), the toaster sits ON the island top in front of him ----
  const KI = 'kitchen2_i', clipK = pt(KI, 'islandBack')[1] - 4, yIs = lerp(pt(KI, 'islandBack')[1], pt(KI, 'islandTop')[1], 0.45);
  const island = (act, o) => { const q0 = X.place(KI, 'islandHead', 'hero', act, o, 0.25, 1); return X.place(KI, [q0.hx, clipK - 3.1 * q0.r, ppm(KI, 'islandHead')], 'hero', act, o, 0.25, 1); };
  // the toaster under the front hand (fixed per shot: x from the hand at tx), the fork from the live hand into the slot
  const toastAt = (p, act, o, t0, tx) => { const h = X.jointAt(p, act, tx, o, 'CF'); return { x: h[0] - 0.15 * p.r * p.f, y: yIs, W: 2.0 * p.r }; };
  const forkIn = (p, act, o, t0, T, from = -1, to = 99, hot = 0) => (g, tl, v, t) => { if (t < t0 + from || t > t0 + to) return; const h = X.jointAt(p, act, t - t0, o, 'CF'), H = T.W * 0.62;
    B.fork(g, h[0], h[1], T.x, T.y - H + 0.25 * H, 0.16 * p.r, hot); };
  // ---------- V1 FRAME 0: behind the island, he jabs a fork into the smoking toaster (bright kitchen, already moving) ----------
  const o1 = {}, p1 = island('jab247', o1), z1 = X.headZ(p1, 420), T1 = toastAt(p1, 'jab247', o1, -1, 1);
  X.shot(KI, 0, c1, { label: '1 he jabs a fork into the smoking toaster', cam: X.KC(0, [[0, p1.hx + 0.6 * p1.r, p1.hy + 1.6 * p1.r, z1 * 0.97], [c1, p1.hx + 0.6 * p1.r, p1.hy + 1.55 * p1.r, z1 * 1.05]]),
    people: [X.who('me', p1, [[-1, 'jab247', o1]], { clipBelow: clipK })], fore: [layer(KI, 'island'), forkIn(p1, 'jab247', o1, -1, T1),
      (g, tl, v, t) => { B.toaster(g, T1.x, T1.y, T1.W, { bagel: 0.55, glow: 1 }); B.smoke(g, T1.x, T1.y - T1.W * 0.62, p1.r / 90, t, 0.9); B.sparks(g, T1.x, T1.y - T1.W * 0.62, p1.r / 160, t, 0.5 + 0.5 * max(0, sin(t * 9))); }] });
  X.key(0, c1, 'toaster', () => [T1.x - T1.W / 2, T1.y - T1.W * 0.62, T1.x + T1.W / 2, T1.y]);
  // ---------- V2 "almost died." flash-forward: propped up in the ER bed, the monitor alarm (er2_a) ----------
  const EA = 'er2_a', o2 = { ex: 'pain', shake: 1 }, p2 = X.place(EA, 'head', 'hero', 'bed247', o2, 0.25, 1), z2 = X.headZ(p2, 380);
  X.whip(c1, { dx: 150 });
  X.shot(EA, c1, c2, { label: '2 almost died. Here\'s what happened (ER flash-forward, alarm)', so: { alarm: 1 }, cam: X.KC(c1, [[c1, p2.hx + 0.3 * p2.r, p2.hy + 1.5 * p2.r, z2 * 0.95], [c2, p2.hx + 0.3 * p2.r, p2.hy + 1.4 * p2.r, z2 * 1.04]]),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'bed247', o2]], { clipBelow: p2.hy + p2.r * 0.95 }), front: true }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- V3 "Here's what happened. Late for school,": the bedroom wall clock spins to 7:55 (bed_teen_a, morning) ----------
  const BD = 'bed_teen_a', CK = pt(BD, 'clock'), Rc = 0.16 * ppm(BD, 'clock'), zC = 1.7, cyC = max(CK[1] + 160, 960 / zC + 8);
  X.whip(c2, { dx: -150 });
  X.shot(BD, c2, c3, { label: '3 late for school (the clock spins to 7:55)', so: { pov: true }, cam: X.KC(c2, [[c2, CK[0], cyC, zC], [c3, CK[0], cyC - 20, zC * 1.06]]),
    fore: [(g, tl, v, t) => { const k = ss((t - c2) / (c3 - c2 - 0.3)), sh = (1 - k) * 6 * sin(t * 40); g.fillStyle = INK; g.beginPath(); g.arc(CK[0] + sh, CK[1], Rc + 14, 0, 7); g.fill(); g.fillStyle = '#FFF4E0'; g.beginPath(); g.arc(CK[0] + sh, CK[1], Rc, 0, 7); g.fill();
      glow(g, CK[0], CK[1], Rc * 1.6, 'rgba(255,220,140,0.5)', 0.35); clockHands(g, [CK[0] + sh, CK[1]], Rc, 6 * 60 + 30 + 85 * k); }] });
  X.key(c2, c3, 'clock', () => [CK[0] - Rc - 20, CK[1] - Rc - 14, CK[0] + Rc + 20, CK[1] + Rc + 14]);
  // ---------- V4 "he jams a bagel in the toaster, and it": he shoves the bagel down, it sticks ----------
  const o4 = { stuckAt: w(2, 'and') - c3 }, p4 = island('jam247', o4), z4 = X.headZ(p4, 380), T4 = toastAt(p4, 'jam247', o4, c3, 0.2);
  X.whip(c3, { dx: 150 });
  X.shot(KI, c3, c4, { label: '4 he jams a bagel in the toaster', cam: X.KC(c3, [[c3, p4.hx + 0.9 * p4.r, p4.hy + 1.9 * p4.r, z4 * 0.95], [c4, p4.hx + 0.9 * p4.r, p4.hy + 1.85 * p4.r, z4 * 1.06]]),
    people: [X.who('me', p4, [[c3, 'jam247', o4]], { clipBelow: clipK })], fore: [layer(KI, 'island'),
      (g, tl, v, t) => { const u = t - c3, k = u < o4.stuckAt ? 0.2 + 0.35 * ss(u / o4.stuckAt) : 0.55; B.toaster(g, T4.x, T4.y, T4.W, { bagel: k, glow: 0.5 }); if (u > o4.stuckAt) B.smoke(g, T4.x, T4.y - T4.W * 0.62, p4.r / 100, t, ss((u - o4.stuckAt) / 0.3)); }] });
  X.key(c3, c4, 'toaster', () => [T4.x - T4.W / 2, T4.y - T4.W * 0.62 - 0.5 * p4.r, T4.x + T4.W / 2, T4.y]);
  // ---------- V5 [board] "gets stuck. The toaster's still plugged in,": the jammed bagel + smoke, slide along the cord to the glowing plug ----------
  X.whip(c4, { zoom: 0.16 });
  X.board(B.stuckBoard, c4, c5, { label: '5 board: stuck + still plugged in', bg: '#16765A', o: { panAt: w(3, 'toaster\'s') - c4 - 0.1 }, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 980, 1.06]], false) });
  // ---------- V6 "but he grabs a metal fork.": the fork comes up off the island, he looks at it ----------
  const o6 = { grabAt: w(3, 'grabs') - c5 - 0.05 }, p6 = island('fork247', o6), z6 = X.headZ(p6, 380), T6 = toastAt(p6, 'jab247', {}, 0, 0.5);
  X.whip(c5, { dx: -150 });
  X.shot(KI, c5, c6, { label: '6 he grabs a metal fork', cam: X.KC(c5, [[c5, p6.hx + 1.0 * p6.r, p6.hy + 1.3 * p6.r, z6 * 0.97], [c6, p6.hx + 1.0 * p6.r, p6.hy + 1.25 * p6.r, z6 * 1.05]]),
    people: [X.who('me', p6, [[c5, 'fork247', o6]], { clipBelow: clipK })], fore: [layer(KI, 'island'),
      (g, tl, v, t) => { B.toaster(g, T6.x + 0.9 * p6.r, T6.y, T6.W, { bagel: 0.55, glow: 0.6 }); B.smoke(g, T6.x + 0.9 * p6.r, T6.y - T6.W * 0.62, p6.r / 110, t, 0.6);
        const h = X.jointAt(p6, 'fork247', t - c5, o6, 'CF'); B.fork(g, h[0], h[1] + 0.2 * p6.r, h[0] - 0.15 * p6.r, h[1] - 1.5 * p6.r, 0.16 * p6.r); }] });
  X.key(c5, c6, 'fork', (t) => { const h = X.jointAt(p6, 'fork247', t - c5, o6, 'CF'); return [h[0] - 0.4 * p6.r, h[1] - 1.6 * p6.r, h[0] + 0.4 * p6.r, h[1] + 0.4 * p6.r]; });
  // ---------- V7 "He digs into the slot,": the counter close (kitchen2_d): his hand + the fork dig into the toaster slot (insert) ----------
  const KD = 'kitchen2_d', cD = X.proj(KD, pt(KD, 'counterL').length ? [-1.25, 0.93, -2.0] : [-1.25, 0.93, -2.0]), WD = 420;
  X.whip(c6, { dx: 150 });
  X.shot(KD, c6, c7, { label: '7 he digs the fork into the slot (insert)', so: { pov: true }, cam: X.KC(c6, [[c6, cD[0] + 40, cD[1] - 260, 1.1], [c7, cD[0] + 40, cD[1] - 270, 1.2]]),
    fore: [(g, tl, v, t) => { const u = t - c6, d = 18 * sin(u * 16), T = B.toaster(g, cD[0], cD[1], WD, { bagel: 0.55, glow: 0.8 }); B.smoke(g, cD[0] - 60, cD[1] - WD * 0.62, 1.0, t, 0.6);
      const hx = cD[0] + 170 + d * 0.3, hy = cD[1] - WD * 0.62 - 330 + d; g.save(); g.beginPath(); g.rect(-2000, -2000, 6000, 2000 + cD[1] - WD * 0.62 - 6); g.clip(); B.fork(g, hx, hy, cD[0] + 20, cD[1] - WD * 0.62 + 60, 30); g.restore();
      g.lineCap = 'round'; for (const [lw, c] of [[150, INK], [132, TOP]]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(hx + 50, hy - 30); g.lineTo(hx + 700, hy - 600); g.stroke(); }
      g.fillStyle = INK; g.beginPath(); g.ellipse(hx, hy, 82, 70, -0.6, 0, 7); g.fill(); g.fillStyle = CAST.hero.skin; g.beginPath(); g.ellipse(hx, hy, 72, 60, -0.6, 0, 7); g.fill(); }] });
  X.key(c6, c7, 'toaster', () => [cD[0] - WD / 2, cD[1] - WD * 0.62, cD[0] + WD / 2, cD[1]]);
  // ---------- V8 [board] "and the fork touches the glowing wire.": inside the slot, the tines touch a glowing wire, spark ----------
  X.whip(c7, { zoom: 0.16 });
  X.board(B.wireBoard, c7, c8, { label: '8 board: the fork touches the glowing wire', bg: '#2A1810', o: { touchAt: w(4, 'touches') - c7 + 0.05 }, cam: X.KC(c7, [[c7, 540, 960, 1.0], [c8, 540, 990, 1.08]], false) });
  // ---------- V9 "Electricity shoots up the fork": back at the island, locked rigid, sparks on the fork + his hand ----------
  const o9 = {}, p9 = island('zap247', o9), z9 = X.headZ(p9, 400), T9 = toastAt(p9, 'zap247', o9, c8, 0.1);
  X.whip(c8, { dx: -150 });
  X.shot(KI, c8, c9, { label: '9 electricity shoots up the fork (he locks up)', cam: X.KC(c8, [[c8, p9.hx + 0.8 * p9.r, p9.hy + 1.7 * p9.r, z9 * 0.92], [c9, p9.hx + 0.7 * p9.r, p9.hy + 1.5 * p9.r, z9 * 1.08]]),
    people: [X.who('me', p9, [[c8, 'zap247', o9]], { clipBelow: clipK })], fore: [layer(KI, 'island'), forkIn(p9, 'zap247', o9, c8, T9, -1, 99, 1),
      (g, tl, v, t) => { B.toaster(g, T9.x, T9.y, T9.W, { bagel: 0.55, glow: 1 }); const h = X.jointAt(p9, 'zap247', t - c8, o9, 'CF'); B.sparks(g, T9.x, T9.y - T9.W * 0.62, p9.r / 110, t, 1); B.sparks(g, h[0], h[1], p9.r / 150, t + 0.3, 0.8); }] });
  X.key(c8, c9, 'toaster', () => [T9.x - T9.W / 2, T9.y - T9.W * 0.62, T9.x + T9.W / 2, T9.y]);
  X.shake(c8 + 0.05, 10, 0.5);
  // ---------- V10 [board] "and through his chest.": the current runs up the arm, across the chest to the heart ----------
  X.whip(c9, { zoom: 0.16 });
  X.board(B.chestBoard, c9, c10, { label: '10 board: the current through his chest', bg: '#1A1440', o: { top: TOP, skin: CAST.hero.skin }, cam: X.KC(c9, [[c9, 540, 960, 1.0], [c10, 540, 930, 1.07]], false) });
  // ---------- V11 "The shock jolts his whole body,": thrown back from the island, arms out, the fork flies ----------
  const o11 = { at: w(6, 'jolts') - c10 - 0.05 }, p11 = island('jolt247', o11), z11 = X.headZ(p11, 360), T11 = toastAt(p11, 'jab247', {}, 0, 0.5);
  X.whip(c10, { dx: 150 });
  X.shot(KI, c10, c11, { label: '11 the shock jolts his whole body', cam: X.KC(c10, [[c10, p11.hx + 0.4 * p11.r, p11.hy + 1.9 * p11.r, z11 * 0.98], [c11, p11.hx + 0.4 * p11.r, p11.hy + 1.85 * p11.r, z11 * 1.05]]),
    people: [X.who('me', p11, [[c10, 'jolt247', o11]], { clipBelow: clipK })], fore: [layer(KI, 'island'),
      (g, tl, v, t) => { B.toaster(g, T11.x, T11.y, T11.W, { bagel: 0.55, glow: 0.8 }); B.smoke(g, T11.x, T11.y - T11.W * 0.62, p11.r / 100, t, 0.7); const u = t - c10 - o11.at;
        if (u < 0) { const h = X.jointAt(p11, 'jolt247', t - c10, o11, 'CF'); B.fork(g, h[0], h[1], T11.x, T11.y - T11.W * 0.5, 0.16 * p11.r, 1); }
        else if (u < 0.7) { const x = T11.x + 2.5 * p11.r * u, y = T11.y - T11.W * 0.7 - 3 * p11.r * u + 9 * p11.r * u * u; B.fork(g, x, y, x + 1.2 * p11.r * cos(u * 14), y + 1.2 * p11.r * sin(u * 14), 0.16 * p11.r); }
        if (u > -0.05 && u < 0.4) B.sparks(g, T11.x, T11.y - T11.W * 0.62, p11.r / 90, t, 1 - u / 0.4); }] });
  X.key(c10, c11, 'toaster', () => [T11.x - T11.W / 2, T11.y - T11.W * 0.62, T11.x + T11.W / 2, T11.y]);
  X.shake(w(6, 'jolts'), 14, 0.35);
  // ---------- V12 "and his heart beats all wrong.": the ER bed (er2_c), the monitor alarm, his chest glows red in an uneven beat ----------
  const EC = 'er2_c', o12 = { ex: 'pain', shake: 1 }, p12 = X.place(EC, 'head', 'hero', 'bed247', o12, 0.25, 1), z12 = X.headZ(p12, 400), CH = pt(EC, 'chest');
  X.whip(c11, { dx: -150 });
  X.shot(EC, c11, c12, { label: '12 his heart beats all wrong (ER, alarm)', so: { alarm: 1 }, cam: X.KC(c11, [[c11, p12.hx + 0.3 * p12.r, p12.hy + 1.5 * p12.r, z12 * 0.97], [c12, p12.hx + 0.3 * p12.r, p12.hy + 1.45 * p12.r, z12 * 1.04]]),
    people: [{ ...X.who('me', p12, [[c11, 'bed247', o12]], { clipBelow: p12.hy + p12.r * 0.95 }), front: true }], fore: [layer(EC, 'blanket'), layer(EC, 'rails'),
      (g, tl, v, t) => { const b = max(0, sin(t * 11)) * max(0, sin(t * 4.3 + 1)), H = X.jointAt(p12, 'bed247', t - c11, o12, 'Hd'); painGlow(g, H[0], H[1] + 1.75 * p12.r, 0.5 * p12.r, t, 0.7 + 0.6 * b); }] });
  // ---------- V13 "In the ER, doctors watch his": the doctor standing straight at the bedside, eyes on the monitor (er2_w) ----------
  // run 3: the doctor ALONE, waist-up (legs out of frame), standing straight at the bedside, eyes up on the monitor (er2_w); the hero is in V12 just before
  const EW = 'er2_w', oD = {}, pD = X.place(EW, 'nurse', 'doc', 'doc247', oD, 0.25, -1), zW = X.headZ(pD, 470);
  X.whip(c12, { dx: 150 });
  X.shot(EW, c12, c13, { label: '13 in the ER, the doctor watches', cam: X.KC(c12, [[c12, pD.hx - 0.5 * pD.r, pD.hy + 0.45 * pD.r, zW * 0.97], [c13, pD.hx - 0.5 * pD.r, pD.hy + 0.4 * pD.r, zW * 1.03]]),
    people: [X.who('doc', pD, [[c12, 'doc247', oD]], { clipBelow: pD.hy + 3.45 * pD.r })]   /* the body ends at the tray-table top: no bent leg in front of it */, fore: [layer(EW, 'mid'), (g, tl, v, t) => glow(g, pD.hx - 2.5 * pD.r, pD.hy - 1.5 * pD.r, 3 * pD.r, 'rgba(90,255,140,0.6)', 0.25 + 0.1 * sin(t * 8))] });
  // ---------- V14 [board] "heartbeat on a monitor.": the monitor close: the wild line settles into a steady beat ----------
  X.whip(c13, { zoom: 0.16 });
  X.board(B.monitorBoard, c13, tGag, { label: '14 board: his heartbeat on the monitor', bg: '#14463C', cam: X.KC(c13, [[c13, 540, 960, 1.0], [tGag, 540, 960, 1.07]], false) });
  // ---------- V15 THE TWIST, HARD CUT (music stops) "Back home, his dad": the backyard at dusk, dad carries the toaster out (yard wide, <= 1.5 s) ----------
  const YW = 'yard_w_dusk', o15 = { ex: 'curious' }, p15 = standOn(X, YW, 'lawn', 'dad', 'carry247', o15, 1), z15 = max(0.7, X.headZ(p15, 200));
  X.shot(YW, tGag, c15, { label: '15 back home: dad carries the toaster out (yard)', cam: X.KC(tGag, [[tGag, p15.hx, p15.hy + 2.6 * p15.r, z15 * 0.97], [c15, p15.hx, p15.hy + 2.6 * p15.r, z15 * 1.03]]),
    people: [X.who('dad', p15, [[tGag, 'carry247', o15]])], fore: [(g, tl, v, t) => { const a = X.jointAt(p15, 'carry247', t - tGag, o15, 'CF'), b = X.jointAt(p15, 'carry247', t - tGag, o15, 'CB'), W = 2.2 * p15.r;
      B.toaster(g, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.35 * W, W, { bagel: 0.55 }); }] });
  X.key(tGag, c15, 'toaster', (t) => { const a = X.jointAt(p15, 'carry247', t - tGag, o15, 'CF'), b = X.jointAt(p15, 'carry247', t - tGag, o15, 'CB'), W = 2.2 * p15.r, x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2 + 0.35 * W; return [x - W / 2, y - W * 0.62, x + W / 2, y]; });
  // ---------- V16 [board] "unplugs the toaster,": dad's hand pulls the plug out of the patio outlet ----------
  X.whip(c15, { zoom: 0.16 });
  X.board(B.unplugBoard, c15, c16, { label: '16 board: dad unplugs it', bg: '#6C8FD8', o: { skin: CAST.dad.skin, sleeve: '#C0392B', pullAt: 0.12 }, cam: X.KC(c15, [[c15, 540, 960, 1.0], [c16, 540, 940, 1.06]], false) });
  // run 2: the bagel lands ON the table top (run 1 landed on the cloth drape = floating)
  // ---------- V17 "flips it over, and the bagel falls right out.": dad at the patio table lifts the toaster, turns it over; the bagel drops onto the table ----------
  const YA = 'yard_a_dusk', oF = { liftAt: -0.3, flipAt: 0.02, dropAt: w(8, 'falls') - c16 }, qF = seated(YA, 'tblHip', 'dad', 'flip247', oF, 1), pF = qF.p, zF = X.headZ(pF, 380), yTab = pt(YA, 'tableTop')[1];
  const tPos = (t) => { const a = X.jointAt(pF, 'flip247', t - c16, oF, 'CF'), b = X.jointAt(pF, 'flip247', t - c16, oF, 'CB'); return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
  X.whip(c16, { dx: 150 });
  X.shot(YA, c16, END, { label: '17 dad flips it over, the bagel falls right out', cam: X.KC(c16, [[c16, pF.hx + 0.8 * pF.r, pF.hy + 2.0 * pF.r, zF * 0.92], [END, pF.hx + 0.9 * pF.r, pF.hy + 2.2 * pF.r, zF * 1.12]]),
    people: [X.who('dad', pF, [[c16, 'flip247', oF]])], fore: [layer(YA, 'patio'), (g, tl, v, t) => { const u = t - c16, W = 2.2 * pF.r, H = W * 0.62, P = tPos(t), fl = ss((u - oF.flipAt) / 0.35);
      B.toaster(g, P[0], P[1] + H * 0.35, W, { bagel: fl > 0.5 ? null : 0.55, flip: fl }); fists(g, [X.jointAt(pF, 'flip247', u, oF, 'CF'), X.jointAt(pF, 'flip247', u, oF, 'CB')].map((h, i) => [P[0] + (i ? -0.5 : 0.5) * W * pF.f, h[1] - 0.1 * pF.r]), pF.r, CAST.dad.skin);
      const d = u - oF.dropAt; if (d > 0) { const y0 = P[1] + H * 0.85, yE = yTab + 0.02 * W, y = min(yE, y0 + 2600 * d * d), land = y >= yE, xb = P[0] + W * 0.45 * ss(d / 0.35); B.bagel(g, xb, y, 0.6 * W, land ? 0 : d * 5); } }] });
  X.key(c16, END, 'toaster', (t) => { const P = tPos(t), W = 2.2 * pF.r; return [P[0] - W / 2, P[1] - 0.4 * W, P[0] + W / 2, P[1] + 0.6 * W]; });
  // ---------- plates: seats ----------
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the twist) ----------
  X.caps({ em: ['toast', 'died', "here's", 'late', 'bagel', 'stuck', 'plugged', 'metal', 'fork', 'slot', 'glowing', 'wire', 'electricity', 'chest', 'shock', 'heart', 'wrong', 'monitor', 'dad', 'unplugs', 'flips', 'bagel', 'falls'], yAt: () => 1400 });
  X.sf(0.05, 'sizzle', -16); X.sf(c1 + 0.15, 'beepfast', -16); X.sf(c3 - 0.1, 'whoosh', -12); X.sf(w(2, 'stuck'), 'thump', -14);
  X.sf(c6 + 0.1, 'rattle', -16); X.sf(c7 - 0.1, 'whoosh', -12); X.sf(w(4, 'touches') + 0.05, 'zap', -9); X.sf(c8 + 0.05, 'zap', -11); X.sf(w(6, 'jolts'), 'lowhit', -9);
  X.sf(c11 + 0.1, 'alarm', -15); X.sf(c13 + 0.1, 'heartbeat', -14); X.sf(tGag, 'lowhit', -10); X.sf(c15 + 0.15, 'pop', -14); X.sf(w(8, 'falls') + 0.15, 'thump', -12);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c1, c2, 'ward'], [c11, tGag, 'ward']] });
}
