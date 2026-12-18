// kit/wide/v3l244.js (W2r 12-18): s244 "What If You Microwaved Water Too Long". From kit/lib/spec-skeleton.js (U1) + the v3l234 kitchen / v3l239 seated patterns.
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s244-SHOTLIST.md. Real look: hero guyC (no stubble, orange tee), dad = guyD recolored to the hero's skin + black hair
// (family rule 12-18), plumber guyB (blue polo, clearly different). Places (35% rule: bed <= 10.4 s): BEDROOM (bed_teen_a front / bed_door side, 90 deg apart; the
// eruption happens in his room, so the brown spot is on HIS ceiling), KITCHEN (kitchen_a / kitchen_e people, kitchen_d = object inserts, real scale headM 0.45),
// LIVING (he waits on the couch), BATHROOM (the cold faucet), YARD (the plumber at the door). Boards (kit/lib/boards244.js): mug, cocoa, ceiling hit, ceiling spot.
// Lit plates only (frame 0 bright); midnight = a night sky painted into the windows + the 12:00 microwave clock; morning = sun on the ceiling board + bed_door's lit hall.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, standOn, fitText, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST, SKIN, HAIRC } from '../lib/real.js';
import { reach, shoulderOf, holdAt } from './people.js';
import { addProp } from '../lib/acts.js';
import * as B from '../lib/boards244.js';
const frc = (x) => x - Math.floor(x);
const ANG = ['bed_teen_a', 'bed_door', 'kitchen_a', 'kitchen_d', 'kitchen_e', 'living_a', 'living_w', 'bath_m', 'yard_b'];
const X = await S0('s244-microwaved-water', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.hero = { ...REAL_CAST.guyC, beard: null, kind: 'tee', top: '#F2852A', pants: '#2A2E5A' };   // never change skin for a gag (burn = red flush + steam)
CAST.dad = { ...REAL_CAST.guyD, skin: SKIN.s4, hairCol: HAIRC.black, brow: HAIRC.black, beardCol: HAIRC.black, top: '#3A6AC8', hair: REAL_CAST.guyC.hair, pants: '#2E3A5C', shoe: '#2A2A30' };   // same skin + hair as the hero
CAST.plumb = { ...REAL_CAST.guyB, kind: 'polo', top: '#2A52C4', pants: '#2A2E3A' };
addProp('mug244', 7.5, 'h', { rot: 0, use: [0, 0], band: 3, draw: B.mugDraw });
addProp('tin244', 8.5, 'h', { rot: 0, use: [0, 0], band: 3, draw: B.tinDraw });
addProp('tool244', 22, 'w', { rot: 0, use: [0, 0], band: 3, draw: B.toolDraw });
addProp('coffee244', 6.5, 'h', { rot: 0, use: [0, 0], band: 3, draw: B.coffeeDraw });
// ---------- acts (hands from the shoulder, at chest height; nothing near the face) ----------
// the mug / tin / coffee are drawn UPRIGHT by the spec over the front fist (heldOn), so the hand only reaches + makes a fist
const mugHands = (P, j = 0, dx = 0) => { const S = shoulderOf(P); reach(P, 'F', [S[0] + 30 + dx, S[1] + 40 + j], 0.6); P.hF = 'fist'; reach(P, 'B', [S[0] + 20 + dx, S[1] + 50 + j], 0.4); P.hB = 'open'; };
// erupt244 {at, seated}: holding the mug at his chest, looking down into it ... at 'at' the water blasts up: the mug hand jerks out + shakes, the head pulls back, shocked
ACTIONS.erupt244 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: o.seated ?? 1 }), at = o.at ?? 0, k = ss((t - at) / 0.15), sh = k * sin(t * 34) * 2.5, S = shoulderOf(P);
  if (t < at) { mugHands(P, 0, 0); P.head += 0.12; P.ex = 'curious'; P.mouth = 0.1; return P; }
  reach(P, 'F', [S[0] + 38 + 8 * k + sh, S[1] + 42 - 6 * k], 0.6); P.hF = 'fist'; reach(P, 'B', [S[0] + 6, S[1] + 58], 0.4); P.hB = 'open';
  P.head -= 0.1 * k; P.lean -= 0.05 * k + 0.02 * sin(t * 20) * k; P.ex = 'shocked'; P.mouth = 0.65 * k; return P; };
// yawn244: standing at the counter at midnight, the mug in both hands, a big sleepy yawn (eyes shut), a slow sway
ACTIONS.yawn244 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), y = ss((t - 0.1) / 0.4) * (1 - 0.6 * ss((t - 0.9) / 0.3)); mugHands(P, 2 * sin(t * 2), 0);
  P.head -= 0.12 * y; P.lean += 0.03 * sin(t * 1.8); P.mouth = 0.1 + 0.7 * y; P.ex = y > 0.3 ? 'asleep' : 'tired'; return P; };
// tin244: by the fridge, the cocoa tin held up at chest height and shaken, a big grin (hot chocolate!)
ACTIONS.tin244 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), sk = sin(t * 16) * 4 * ss(t / 0.3);
  reach(P, 'F', [S[0] + 40 + sk, S[1] + 24], 0.9); P.hF = 'fist'; reach(P, 'B', [S[0] + 16, S[1] + 58], 0.3); P.lean += 0.03 * sin(t * 3); P.head += 0.03 * sin(t * 4); P.ex = 'grin'; P.mouth = 0.3; return P; };
// scroll244 {seated}: on the couch, the phone at chest height, thumb tapping, head bowed (the microwave forgotten); o.look = he looks up (the DING), curious
ACTIONS.scroll244 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), tap = max(0, sin(t * 2 * PI * 3));
  holdAt(P, 'F', 'phone', [S[0] + 30, S[1] + 38 + 3 * sin(t * 1.7)], 0.75); reach(P, 'B', [S[0] + 26 - 7 * tap, S[1] + 34 + 3 * tap], PI / 2); P.hB = 'point'; P.glow = 1;
  const k = o.look != null ? ss((t - o.look) / 0.2) : 0; P.head = lerp(0.3 + 0.07 * sin(t * 3.1), -0.04, k); P.ex = k > 0.5 ? 'curious' : (frc(t * 0.6) < 0.35 ? 'happy' : 'focus'); P.mouth = (k > 0.5 ? 0.3 : 0.05 + 0.3 * max(0, sin(t * 5)) * (frc(t * 0.6) < 0.35 ? 1 : 0)); return P; };
// grab244: facing the open microwave (f -1), the front hand reaches in and comes back with the mug (the back hand at his side), pleased
ACTIONS.grab244 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), r = ss(t / 0.3), b = ss((t - 0.4) / 0.35);
  if (t < 0.4) { reach(P, 'F', [S[0] + lerp(24, 54, r), S[1] + lerp(56, 30, r)], lerp(0.3, 1.2, r)); P.hF = 'open'; }
  else { reach(P, 'F', [S[0] + lerp(54, 32, b), S[1] + lerp(30, 40, b)], lerp(1.2, 0.6, b)); P.hF = 'fist'; }
  reach(P, 'B', [S[0] + 14, S[1] + 58], 0.3); P.lean += 0.04 * (1 - b); P.ex = 'happy'; P.mouth = 0.2; return P; };
// hand244: seated on the bed edge, the burned front hand held out in front of his chest, palm up, shaking; the back hand at his wrist (never near the face)
ACTIONS.hand244 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), sh = sin(t * 30) * 2.5;
  reach(P, 'F', [S[0] + 48 + sh, S[1] + 32], 1.3); P.hF = 'open'; reach(P, 'B', [S[0] + 36, S[1] + 42], 1.0); P.hB = 'open';
  P.lean += 0.05 + 0.03 * sin(t * 9); P.head += 0.14; P.ex = 'pain'; P.mouth = 0.5 + 0.15 * sin(t * 11); return P; };
// faucet244 {tgt}: at the bathroom sink, the front hand down in the cold stream (tgt = rig coords), the back hand on the counter; pain easing into relief
ACTIONS.faucet244 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss((t - 0.2) / 0.3), rel = ss((t - 1.0) / 0.5);
  reach(P, 'F', o.tgt ? [lerp(S[0] + 40, o.tgt[0], k), lerp(S[1] + 30, o.tgt[1], k)] : [S[0] + 40, S[1] + 60], 0.9); P.hF = 'open';
  reach(P, 'B', [S[0] + 10, S[1] + 60], 0.4); P.lean += 0.1 * k; P.head += 0.12 * k - 0.04 * rel; P.ex = rel > 0.5 ? 'tired' : 'pain'; P.mouth = lerp(0.5, 0.2, rel); return P; };
// dad244 {up}: at the bedroom door with his morning coffee at his chest ... at 'up' he looks up at the ceiling, puzzled
ACTIONS.dad244 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss((t - (o.up ?? 0.6)) / 0.3);
  reach(P, 'F', [S[0] + 32, S[1] + 40 + 2 * sin(t * 2)], 0.6); P.hF = 'fist'; reach(P, 'B', [S[0] + 14, S[1] + 58], 0.3);
  P.head -= 0.18 * k; P.lookUp = k; P.ex = k > 0.5 ? 'curious' : 'tired'; P.mouth = k > 0.5 ? 0.3 : 0.1; P.lean += 0.02 * sin(t * 1.6); return P; };
// knock244 (the v3l234 pizza-guy knock): the toolbox in his back hand, the front fist knocking on the door, a flat serious face
ACTIONS.knock244 = (t, o = {}) => { const P = ACTIONS.stand(t, {}), S = shoulderOf(P), per = o.per || 0.38, k = max(0, sin((t / per) * 2 * PI));
  holdAt(P, 'B', 'tool244', [S[0] - 2, S[1] + 44], 0); P.grips.push({ side: 'B', name: 'tool244' });
  reach(P, 'F', [S[0] + 30 + 12 * k, S[1] + 2], 1.4); P.hF = 'fist'; P.ex = o.ex || 'determined'; P.mouth = 0.1; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const J = (p, act, o, t0, name = 'CF') => (t) => X.jointAt(p, act, t - t0, o, name);
  const camOn = (p, t0, t1, z, dx = 0, dy = 1.2, k0 = 0.97, k1 = 1.04) => X.KC(t0, [[t0, p.hx + dx * p.r, p.hy + dy * p.r, z * k0], [t1, p.hx + dx * p.r, p.hy + dy * p.r, z * k1]]);
  // the mug top (plate px) from the front hand; the geyser overlay (fore, so it sits over the people); s = px per prop unit (head r / 6)
  const mugTop = (p, act, o, t0) => (t) => { const h = X.jointAt(p, act, t - t0, o, 'CF'); return [h[0], h[1] - 0.48 * p.r]; };
  const heldOn = (p, act, o, t0, draw, hR = 0.9, when = () => true) => (g, tl, v, t) => { if (!when(t)) return; const h = X.jointAt(p, act, t - t0, o, 'CF'), s = hR * p.r / 12.6; g.save(); g.translate(h[0], h[1]); g.scale(s, s); draw(g); g.restore(); };
  const geyserOn = (p, act, o, t0, tB, h = 9) => (g, tl, v, t) => { const m = mugTop(p, act, o, t0)(t); B.geyser(g, m[0], m[1], p.r / 6, t - tB, { h: h * p.r }); };
  const sitAt = (ang, p, act, o) => (SE[ang] = SE[ang] || []).push(clinicSeat(X, { p, act, o: { seated: 1, ...o } }));
  const keyMug = (p, act, o, t0) => (t) => { const m = mugTop(p, act, o, t0)(t), s = 0.5 * p.r; return [m[0] - s, m[1], m[0] + s, m[1] + 1.9 * s]; };
  const quadOf = (ang, c, wd, ht) => [[c[0] - wd / 2, c[1] + ht / 2, c[2]], [c[0] + wd / 2, c[1] + ht / 2, c[2]], [c[0] + wd / 2, c[1] - ht / 2, c[2]], [c[0] - wd / 2, c[1] - ht / 2, c[2]]].map((q) => X.proj(ang, q));
  const HM = 0.45;   // real-scale standing adults in the kitchen (feet on the real floor)
  // ---- word times (exact cloud words) ----
  const t2 = w(1, 'and') - 0.05, tExp1 = w(1, 'exploded'), tL2 = L0(2), tHe2 = w(2, 'he') - 0.05, tMic = w(2, 'microwaves'), tFor2 = w(2, 'for') - 0.05, tL3 = w(3, 'He') - 0.05;
  const tL4 = w(4, 'In') - 0.05, tThan = w(4, 'than') - 0.05, tBut = w(4, 'but') - 0.05, tL5 = w(5, 'He') - 0.05, tAnd5 = w(5, 'and') - 0.05, tDrops = w(5, 'drops'), tCocoa = w(5, 'cocoa');
  const tL6 = w(6, 'The') - 0.05, tExpl = w(6, 'explodes'), tHand6 = w(6, 'hand'), tAnd6 = w(6, 'and') - 0.05, tL7 = w(7, 'His') - 0.05, tRed = w(7, 'red'), tAnd7 = w(7, 'and') - 0.05, tShoves = w(7, 'shoves');
  const tL8 = w(8, 'In') - 0.05, tSees = w(8, 'sees') - 0.05, tSpot = w(8, 'brown') - 0.05, tGag = w(8, 'and') - 0.05;
  // ---------- V1 FRAME 0: on his bed edge at midnight, the mug in his hands ERUPTS (bed_teen_a, the night painted in the window) ----------
  const BA = 'bed_teen_a', O1 = { at: -0.25 }, p1 = X.place(BA, 'head', 'hero', 'erupt244', O1, 0.25, 1), z1 = X.headZ(p1, 430); sitAt(BA, p1, 'erupt244', O1);
  X.shot(BA, 0, t2, { label: '1 the mug of water explodes in his hands', cam: X.KC(0, [[0, p1.hx + 0.5 * p1.r, p1.hy + 0.9 * p1.r, z1 * 0.96], [t2, p1.hx + 0.5 * p1.r, p1.hy + 0.7 * p1.r, z1 * 1.03]]),
    people: [X.who('me', p1, [[-0.25, 'erupt244', O1]])], fore: [layer(BA, 'mid'), heldOn(p1, 'erupt244', O1, -0.25, B.mugDraw), geyserOn(p1, 'erupt244', O1, -0.25, -0.25, 6)] });
  X.key(0, t2, 'mug', keyMug(p1, 'erupt244', O1, -0.25));
  // ---------- V2 'and it exploded. Here's what happened.' the side view (bed_door, 90 deg): the column shoots up, a second burst on 'exploded' ----------
  const BD = 'bed_door', O2 = { at: -2 }, p2 = X.place(BD, 'head', 'hero', 'erupt244', O2, 0.25, 1), z2 = X.headZ(p2, 400); sitAt(BD, p2, 'erupt244', O2);
  X.whip(t2, { dx: 150 });
  X.shot(BD, t2, tL2, { label: '2 it exploded (side view, the hall light)', cam: camOn(p2, t2, tL2, z2, 1.3, 0.6, 0.97, 1.03),
    people: [X.who('me', p2, [[t2 - 2, 'erupt244', O2]])], fore: [heldOn(p2, 'erupt244', O2, t2 - 2, B.mugDraw), geyserOn(p2, 'erupt244', O2, t2 - 2, -0.25, 7)] });
  X.key(t2, tL2, 'mug', keyMug(p2, 'erupt244', O2, t2 - 2));
  // ---------- V3 'At midnight,' the kitchen at night: he yawns at the counter, mug in hand, the microwave clock says 12:00 (kitchen_a) ----------
  const KA = 'kitchen_a', p3 = X.place(KA, [-1.3, 1.49, -1.95], 'hero', 'yawn244', {}, HM, -1), z3 = X.headZ(p3, 400);
  X.whip(tL2, { dx: -150 });
  X.shot(KA, tL2, tHe2, { label: '3 midnight: he yawns at the microwave, mug in hand', cam: camOn(p3, tL2, tHe2, z3, 0.6, 1.4), people: [X.who('me', p3, [[tL2 - 0.3, 'yawn244', {}]])], fore: [layer(KA, 'mid'), heldOn(p3, 'yawn244', {}, tL2 - 0.3, B.mugDraw)] });
  // ---------- V4 'he microwaves a mug of water' INSERT: the microwave hums, the mug turns inside behind the glass (kitchen_d, nobody) ----------
  const KD = 'kitchen_d', mwQ = quadOf(KD, [-1.85, 1.08, -2.16], 0.56, 0.33), mx0 = min(...mwQ.map((q) => q[0])), mx1 = max(...mwQ.map((q) => q[0])), my0 = min(...mwQ.map((q) => q[1])), my1 = max(...mwQ.map((q) => q[1])), mwC = [(mx0 + mx1) / 2, (my0 + my1) / 2], z4 = min(1.4, 960 / (mx1 - mx0));
  X.whip(tHe2, { zoom: 0.14 });
  X.shot(KD, tHe2, tFor2, { label: '4 INSERT: the microwave runs, the mug spins inside', so: { mwOn: tMic - 0.1 }, cam: X.KC(tHe2, [[tHe2, mwC[0], mwC[1] + 140, z4 * 0.94], [tFor2, mwC[0], mwC[1] + 120, z4 * 1.0]]) });
  X.key(tHe2, tFor2, 'microwave', () => [mx0, my0, mx1, my1]);
  // ---------- V5 'for hot chocolate': by the fridge he shakes the cocoa tin, grinning (kitchen_e) ----------
  const KE = 'kitchen_e', p5 = X.place(KE, [0.7, 1.49, -1.75], 'hero', 'tin244', {}, HM, 1), z5 = X.headZ(p5, 420);
  X.whip(tFor2, { dx: 150 });
  X.shot(KE, tFor2, tL3, { label: '5 hot chocolate: he shakes the cocoa tin', cam: camOn(p5, tFor2, tL3, z5, 0.3, 1.5), people: [X.who('me', p5, [[tFor2 - 0.2, 'tin244', {}]])], fore: [heldOn(p5, 'tin244', {}, tFor2 - 0.2, B.tinDraw, 1.0)] });
  X.key(tFor2, tL3, 'tin', (t) => { const h = J(p5, 'tin244', {}, tFor2 - 0.2)(t), s = 0.4 * p5.r; return [h[0] - s, h[1] - 1.3 * s, h[0] + s, h[1] + 1.3 * s]; });
  // ---------- V6 'He leaves it in way too long': on the couch, scrolling his phone (living_a) ----------
  const LA = 'living_a', q6 = seated(LA, 'couchHip', 'hero', 'scroll244'), p6 = q6.p, z6 = X.headZ(p6, 420);
  X.whip(tL3, { dx: -150 });
  X.shot(LA, tL3, tL4, { label: '6 he forgets it: scrolling on the couch', cam: camOn(p6, tL3, tL4, z6, 0.2, 1.3), people: [X.who('me', p6, [[tL3 - 1, 'scroll244', q6.o]])], fore: [layer(LA, 'table')] });
  // ---------- V7 [board] inside the microwave: the clean smooth mug, glass-flat water, the red climbs past BOILING ----------
  X.whip(tL4, { zoom: 0.16 });
  X.board(B.mugBoard, tL4, tThan, { label: '7 board: hotter than boiling, not a bubble', bg: '#F08A2A', cam: X.KC(tL4, [[tL4, 540, 960, 1.0], [tThan, 540, 900, 1.07]], false) });
  // ---------- V8 'boiling,' the DING: he looks up from his phone (living_w, the wide) ----------
  const LW = 'living_w', O8 = { look: 0.1 }, q8 = seated(LW, 'couchHip', 'hero', 'scroll244', O8), p8 = q8.p, z8 = X.headZ(p8, 260);
  X.whip(tThan, { dx: 150 });
  X.shot(LW, tThan, tBut, { label: '8 DING: he looks up', cam: camOn(p8, tThan, tBut, z8, 0.4, 1.6), people: [X.who('me', p8, [[tThan, 'scroll244', O8]])], fore: [layer(LW, 'table')] });
  // ---------- V9 'but it looks totally calm' INSERT: the mug behind the microwave glass, dead calm, END on the display (kitchen_d, nobody) ----------
  X.whip(tBut, { dx: -150 });
  X.shot(KD, tBut, tL5, { label: '9 INSERT: the water looks totally calm', so: { mwOn: -99, done: tBut }, cam: X.KC(tBut, [[tBut, mwC[0] - 20, mwC[1] + 60, z4 * 0.92], [tL5, mwC[0] - 10, mwC[1] + 40, z4 * 0.99]]) });
  X.key(tBut, tL5, 'microwave', () => [mx0, my0, mx1, my1]);
  // ---------- V10 'He grabs the mug': he reaches into the microwave and takes it (kitchen_a) ----------
  const p10 = X.place(KA, [-1.3, 1.49, -1.95], 'hero', 'grab244', {}, HM, -1), z10 = X.headZ(p10, 420);
  X.whip(tL5, { dx: 150 });
  X.shot(KA, tL5, tAnd5, { label: '10 he grabs the mug', cam: camOn(p10, tL5, tAnd5, z10, 0.4, 1.4), people: [X.who('me', p10, [[tL5 - 0.1, 'grab244', {}]])], fore: [layer(KA, 'mid'), heldOn(p10, 'grab244', {}, tL5 - 0.1, B.mugDraw, 0.9, (t) => t - tL5 + 0.1 >= 0.4)] });
  // ---------- V11 [board] on his nightstand: the spoonful of cocoa drops into the glass-flat water, the bubbles flash ----------
  X.whip(tAnd5, { zoom: 0.16 });
  X.board(B.cocoaBoard, tAnd5, tL6, { label: '11 board: a spoonful of cocoa drops in', bg: '#2A2A78', o: { fizzAt: tCocoa + 0.35 - tAnd5 }, cam: X.KC(tAnd5, [[tAnd5, 540, 1000, 1.0], [tL6, 540, 1080, 1.08]], false) });
  // ---------- V12 'The water explodes out, all over his hand' (bed_teen_a, wider than frame 0: the column goes up) ----------
  const O12 = { at: tExpl - 0.05 - tL6 }, p12 = X.place(BA, 'head', 'hero', 'erupt244', O12, 0.25, 1), z12 = X.headZ(p12, 360); sitAt(BA, p12, 'erupt244', O12);
  X.shake(tExpl, 18, 0.35);
  X.shot(BA, tL6, tAnd6, { label: '12 the water explodes out, all over his hand', cam: X.KC(tL6, [[tL6, p12.hx + 0.3 * p12.r, p12.hy + 0.6 * p12.r, z12 * 1.0], [tAnd6, p12.hx + 0.3 * p12.r, p12.hy + 0.1 * p12.r, z12 * 0.96]]),
    people: [X.who('me', p12, [[tL6, 'erupt244', O12]])], fore: [layer(BA, 'mid'), heldOn(p12, 'erupt244', O12, tL6, B.mugDraw), geyserOn(p12, 'erupt244', O12, tL6, tExpl - 0.05, 8),
      (g, tl, v, t) => { const h = J(p12, 'erupt244', O12, tL6)(t); B.redHand(g, h[0], h[1], 0.5 * p12.r, ss((t - tHand6) / 0.4), t); }] });
  X.key(tL6, tAnd6, 'mug', keyMug(p12, 'erupt244', O12, tL6));
  // ---------- V13 [board] 'and up to the ceiling': looking straight up, the brown column slams the ceiling ----------
  X.whip(tAnd6, { dy: -160 });
  X.board(B.ceilingBoard, tAnd6, tL7, { label: '13 board: up to the ceiling (splat)', bg: '#9A8AD8', o: { hit: 1 }, cam: X.KC(tAnd6, [[tAnd6, 540, 960, 1.06], [tL7, 540, 960, 1.0]], false) });
  // ---------- V14 'His hand turns bright red': on the bed edge, he holds the burned hand out, red + steaming (bed_door) ----------
  const p14 = X.place(BD, 'head', 'hero', 'hand244', {}, 0.25, 1), z14 = X.headZ(p14, 400); sitAt(BD, p14, 'hand244', {});
  X.whip(tL7, { dx: 150 });
  X.shot(BD, tL7, tAnd7, { label: '14 his hand turns bright red', cam: camOn(p14, tL7, tAnd7, z14, 0.6, 0.9), people: [X.who('me', p14, [[tL7 - 0.2, 'hand244', {}]])],
    fore: [(g, tl, v, t) => { const h = J(p14, 'hand244', {}, tL7 - 0.2)(t); B.redHand(g, h[0], h[1], 0.55 * p14.r, ss((t - tL7 + 0.1) / 0.5), t); }] });
  // ---------- V15 'and he shoves it under the cold faucet' (bath_m, the mirror view): the stream on his hand, steam, relief ----------
  const BM = 'bath_m', sinkP = pt(BM, 'sink'), cnt15 = pt(BM, 'counter'), p15 = standOn(X, BM, 'mir', 'hero', 'faucet244', {}, 1), z15 = X.headZ(p15, 420);
  const tgt15 = [(sinkP[0] + 0.5 * p15.r - p15.x) / (p15.sc * p15.f), (sinkP[1] - 0.9 * p15.r - p15.y) / p15.sc], F15 = { tgt: tgt15 };
  X.whip(tAnd7, { dx: -150 });
  X.shot(BM, tAnd7, tL8, { label: '15 his hand under the cold faucet', cam: camOn(p15, tAnd7, tL8, z15, 0.2, 1.6), people: [X.who('me', p15, [[tShoves - 0.25, 'faucet244', F15]])],
    fore: [(g, tl, v, t) => { const h = J(p15, 'faucet244', F15, tShoves - 0.25)(t); B.faucet(g, h[0], h[1] - 1.0 * p15.r, cnt15[1], 0.32 * p15.r); if (t > tShoves) B.stream(g, h[0], h[1] - 0.95 * p15.r, h[1] + 0.1 * p15.r, 0.12 * p15.r, t); B.redHand(g, h[0], h[1], 0.5 * p15.r, 1 - 0.6 * ss((t - tShoves - 0.6) / 1.0), t); }, layer(BM, 'vanity')] });
  // ---------- V16 'In the morning, his dad': at the bedroom door with his coffee, he stops and looks up (bed_door, morning) ----------
  const p16 = X.place(BD, 'dadHead', 'dad', 'dad244', { up: tSees - 0.25 - (tL8 - 0.2) }, 0.25, -1), z16 = X.headZ(p16, 400), O16 = { up: tSees - 0.25 - (tL8 - 0.2) };
  X.whip(tL8, { dx: 150 });
  X.shot(BD, tL8, tSpot, { label: '16 morning: dad at the door with his coffee, looks up', cam: camOn(p16, tL8, tSpot, z16, 0.2, 1.1), people: [X.who('dad', p16, [[tL8 - 0.2, 'dad244', O16]], { clipBelow: pt(BD, 'footTop')[1] + 2 })], fore: [layer(BD, 'foot'), heldOn(p16, 'dad244', O16, tL8 - 0.2, B.coffeeDraw, 0.75)] });
  // ---------- V17 [board] 'sees a brown spot on the ceiling': the dried brown spot, morning sun, a drip falls ----------
  X.whip(tSpot, { dy: -160 });
  X.board(B.ceilingBoard, tSpot, tGag, { label: '17 board: the brown spot on the ceiling', bg: '#F2D8B0', o: { dry: 1 }, cam: X.KC(tSees, [[tSpot, 540, 960, 1.0], [tGag, 540, 940, 1.08]], false) });
  // ---------- V18 THE GAG (hard cut, music stops): 'and calls a plumber' - the plumber at the door with his toolbox, knocking (yard_b) ----------
  const YB = 'yard_b', pZ = X.place(YB, [0.74, 0.9, 2.6], 'plumb', 'knock244', {}, 0.25, 1), zZ = X.headZ(pZ, 420), doorP = pt(YB, 'door');
  X.shot(YB, tGag, END, { label: '18 gag: the plumber arrives with his toolbox', cam: X.KC(tGag, [[tGag, pZ.hx + 0.9 * pZ.r, pZ.hy + 1.9 * pZ.r, zZ * 0.95], [END, pZ.hx + 0.9 * pZ.r, pZ.hy + 1.9 * pZ.r, zZ * 1.02]]),
    people: [X.who('pz', pZ, [[tGag - 0.2, 'knock244', {}]], { clipBelow: pZ.hy + 3.4 * pZ.r })], fore: [layer(YB, 'grill')] });
  X.key(tGag, END, 'toolbox', (t) => { const h = X.jointAt(pZ, 'knock244', t - tGag + 0.2, {}, 'CB'), s = 1.4 * pZ.r; return [h[0] - s, h[1] - 0.5 * s, h[0] + s, h[1] + 0.5 * s]; });
  // ---------- plates: living details (the night in the windows, the microwave light + display, seats) ----------
  const nightIn = (g, Q, seed = 1) => { g.save(); g.beginPath(); Q.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip(); const xs = Q.map((q) => q[0]), ys = Q.map((q) => q[1]), x0 = min(...xs), x1 = max(...xs), y0 = min(...ys), y1 = max(...ys);
    g.fillStyle = '#141C56'; g.fillRect(x0, y0, x1 - x0, y1 - y0); g.fillStyle = '#FFF4C8'; g.beginPath(); g.arc(x0 + 0.3 * (x1 - x0), y0 + 0.25 * (y1 - y0), 0.07 * (x1 - x0), 0, 7); g.fill();
    for (let i = 0; i < 40; i++) { g.fillStyle = i % 3 ? '#FFD86A' : '#8AE0FF'; g.fillRect(x0 + ((i * 97 + seed * 31) % 100) / 100 * (x1 - x0), y0 + (0.55 + ((i * 61) % 45) / 100) * (y1 - y0), 0.02 * (x1 - x0), 0.03 * (y1 - y0)); } g.restore(); };
  const glassD = quadOf(KD, [-1.93, 1.08, -2.15], 0.36, 0.23), glassA = quadOf(KA, [-1.93, 1.08, -2.15], 0.36, 0.23), winA = quadOf(KA, [-0.65, 1.78, -2.59], 0.9, 0.72);
  const clkD = pt(KD, 'mwClock'), clkA = pt(KA, 'mwClock');
  const inGlass = (g, Q, t, on, u, mug = true) => { const xs = Q.map((q) => q[0]), ys = Q.map((q) => q[1]), x0 = min(...xs), x1 = max(...xs), y0 = min(...ys), y1 = max(...ys), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    g.save(); g.beginPath(); Q.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip(); g.fillStyle = on ? '#F2A23A' : '#5A3A2A'; g.fillRect(x0, y0, x1 - x0, y1 - y0);
    const s = (y1 - y0) / 36; g.translate(cx + (on ? 0.2 * (x1 - x0) * sin(u * 3.4) : 0), cy + 0.12 * (y1 - y0)); g.scale(s * (on ? 0.75 + 0.25 * abs(cos(u * 3.4)) : 1), s); if (mug) B.mugDraw(g); g.restore(); if (on) glow(g, cx, cy, 0.9 * (x1 - x0), 'rgba(255,190,90,0.8)', 0.5); };
  const display = (g, c, txt, h) => { g.save(); g.fillStyle = '#0A1A12'; g.fillRect(c[0] - 1.6 * h, c[1] - 0.6 * h, 3.2 * h, 1.2 * h); g.fillStyle = '#5AFF9A'; fitText(g, txt, c[0], c[1], 3.0 * h, 1.0 * h, { col: '#5AFF9A', font: '700 {px}px "Courier New", monospace' }); g.restore(); glow(g, c[0], c[1], 2.4 * h, 'rgba(90,255,150,0.6)', 0.35); };
  regPlate(KD, (g, tl, v, so, t) => { const on = so.mwOn != null && t >= so.mwOn; inGlass(g, glassD, t, on, t); if (so.done != null) display(g, clkD, fr2(t) ? 'END' : '', 34); else display(g, clkD, on ? '12:00' : '12:00', 34); });
  const fr2 = (t) => ((t * 2) % 1) < 0.7;
  regPlate(KA, (g, tl, v, so, t) => { nightIn(g, winA, 2); inGlass(g, glassA, t, false, t, t > tBut && t < tL5 + 0.3); display(g, clkA, '12:00', 18); });
  const winB = quadOf(BA, [0.55, 1.6, -2.205], 1.0, 0.9), barB = [X.proj(BA, [0.55, 2.05, -2.19]), X.proj(BA, [0.55, 1.15, -2.19])];   // the bedroom window glass (sets.js bedroom backWindow)
  regPlate(BA, (g, tl, v, so, t) => { (SE[BA] || []).forEach((f) => f()); nightIn(g, winB, 3); g.save(); g.strokeStyle = '#E0D8EE'; g.lineWidth = 0.05 * barB[0][2]; g.beginPath(); g.moveTo(barB[0][0], barB[0][1]); g.lineTo(barB[1][0], barB[1][1]); g.stroke(); g.restore(); });
  for (const a of [LA, LW, BD]) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  regPlate(YB, (g, tl, v, so, t) => { glow(g, doorP[0], doorP[1] - 300, 260, 'rgba(255,230,170,0.6)', 0.35); });
  for (const a of [KE, BM]) regPlate(a);
  // ---------- captions + sound ----------
  X.caps({ em: ['microwaved', 'exploded.', 'midnight,', 'hot', 'chocolate.', 'too', 'long.', 'hotter', 'boiling,', 'calm.', 'grabs', 'cocoa.', 'explodes', 'hand', 'ceiling.', 'red,', 'cold', 'faucet.', 'brown', 'spot', 'plumber.'], yAt: () => 1400 });
  X.sf(0.02, 'pop', -10); X.sf(tExp1 - 0.1, 'pop', -9); X.sf(t2, 'whoosh', -13);
  X.sf(tMic + 0.1, 'beep', -16); X.sf(tFor2 + 0.2, 'rattle', -18); X.sf(tL4 - 0.1, 'whoosh', -12); X.sf(tThan + 0.05, 'ding', -10);
  X.sf(tAnd5 - 0.1, 'whoosh', -12); X.sf(tCocoa + 0.35, 'pop', -12); X.sf(tExpl - 0.05, 'pop', -8); X.sf(tExpl + 0.1, 'lowhit', -12);
  X.sf(tAnd6 + 0.2, 'squish', -9); X.sf(tRed - 0.1, 'sizzle', -14); X.sf(tShoves + 0.05, 'sizzle', -16);
  X.sf(tSpot + 0.1, 'whoosh', -13); X.sf(tGag, 'lowhit', -8); for (let i = 0; i < 3; i++) X.sf(tGag + 0.25 + i * 0.38, 'thump', -13);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, tL2, 'room']] });
}
