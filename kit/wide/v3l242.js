// kit/wide/v3l242.js (W2i 2026-12-18): s242 "What If You Texted While Walking", from spec-skeleton.js (U1). Shot list: Videos\Powerbound\shorts-v3\READY-1218\s242-SHOTLIST.md.
// Real look: hero guyA (orange tee); the driver girlD (blonde bun, blue jacket); the friends girlB + guyE (green tee); the doctor docB. No skin change, no gore.
// Library sets: street_c/b/a, er2_a/w, diner2_a, car_d/s/v. Boards in kit/lib/boards242.js (+ headStars / bandage from boards241.js). Every cut hangs on a word time.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, carDriver, carSeat, carPovHands, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, headOf } from './people.js';
import * as BX from '../lib/boards242.js';
import { headStars, bandage } from '../lib/boards241.js';
const ANG = ['street_c', 'er2_a', 'diner2_a', 'street_b', 'car_d', 'car_s', 'car_v', 'street_a', 'er2_w'];
const X = await S0('s242-texting-while-walking', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.hero = { ...REAL_CAST.guyA, kind: 'tee', top: '#FF6A3D', pants: '#2A2E5A' };
CAST.drv = { ...REAL_CAST.girlD };
CAST.f1 = { ...REAL_CAST.girlB };
CAST.f2 = { ...REAL_CAST.guyE, top: '#3FBF8F' };
CAST.doc = { ...REAL_CAST.docB };
// ---- acts ----
// texting: the phone up in the front hand, the back thumb taps, head bowed; o.walk = the legs walk (rate); o.lookAt = he looks up, shocked (phone still in hand)
ACTIONS.text242 = (t, o = {}) => { const P = ACTIONS.phone(t + 3, {});
  if (o.walk) { const W = ACTIONS.walk(t, { rate: o.rate || 0.7 }); P.lF = W.lF; P.lB = W.lB; P.rx = W.rx; P.ry = W.ry; P.dx = W.dx; }
  P.ex = o.ex || 'focus'; P.mouth = 0.05; P.lookUp = -1.1;
  if (t > (o.lookAt ?? 99)) { const k = ss((t - o.lookAt) / 0.2); P.head = lerp(P.head, -0.08, k); P.ex = 'shocked'; P.mouth = 0.6 * k; P.ry -= 4 * k; P.lookUp = 0; }
  return P; };
// draped over the hood: airborne until o.at, then he slams down chest-first over the hood, arms down onto it, dizzy
ACTIONS.hood242 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'shocked' }), at = o.at ?? 0.3, k = ss((t - at) / 0.18), up = t < at ? ss((t + 0.2) / (at + 0.2)) : 1 - k;
  P.ry -= 30 * up; P.lean += 0.35 * up + 1.15 * k; P.ry += 40 * k; P.head += 0.3 * k + 0.03 * sin(t * 3);
  const S = shoulderOf(P); reach(P, 'F', [S[0] + 18, S[1] + 58 - 12 * up], 0); reach(P, 'B', [S[0] - 8, S[1] + 62 - 12 * up], 0); P.hF = P.hB = 'open';
  P.ex = t > at + 0.2 ? 'dizzy' : 'shocked'; P.mouth = t > at + 0.2 ? 0.2 : 0.55; return P; };
// rolls off onto the road: the rig fall, a slide (the roll), then dazed
// flies in from the side + drops, then the rig fall's landing on his back (on the hood)
ACTIONS.land242 = (t, o = {}) => { const P = ACTIONS.fall(t + 0.35, {}), d = 1 - ss((t + 0.05) / 0.4); P.ry -= 80 * d; P.rx -= 70 * d; P.ex = t < 0.45 ? 'shocked' : 'dizzy'; return P; };
ACTIONS.road242 = (t, o = {}) => { const P = ACTIONS.fall(t, {}); P.rx += 26 * ss(t / 0.9); return P; };
// sitting up in the bed, texting with both hands (upper body only; the blanket hides the rest)
// bedUp242 {ex} (boss 12-18 bed rule, from bedUp239): PROPPED UP in the hospital bed, shoulders + both arms above the blanket, hands resting on his belly
ACTIONS.bedUp242 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), br = sin(t * 2.2);
  P.lean += -0.06 + 0.02 * br; P.head += 0.05 + 0.03 * sin(t * 1.7); reach(P, 'F', [S[0] + 26, S[1] + 64 + 2 * br], 1.0); reach(P, 'B', [S[0] + 18, S[1] + 66 + 2 * br], 1.0); P.hF = P.hB = 'palm';
  P.ex = o.ex || 'tired'; P.mouth = 0.05; return P; };
ACTIONS.bedText242 = (t, o = {}) => { const P = ACTIONS.phone(t + 3, {}); P.head = 0.3 + 0.03 * sin(t * 2); P.ex = 'tired'; if (t > (o.smileAt ?? 99)) { P.ex = 'happy'; P.mouth = 0.25; } return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seat = (ang, q) => (SE[ang] = SE[ang] || []).push(carSeat(X, q));
  // a standing person whose FEET land on a 3D point F (final metres), as in kit/wide/v3lstreet.js
  const standAt = (ang, F, who, act, o, f) => { const p = X.place(ang, [F[0], F[1] + 0.83, F[2]], who, act, o, 0.25, f), ay = X.jointAt(p, act, 0, o, 'AB')[1], dy = X.proj(ang, F)[1] - ay - 0.12 * p.r;
    p.y += dy; p.hy += dy; p.chest = [p.chest[0], p.chest[1] + dy]; p.belly = [p.belly[0], p.belly[1] + dy]; return p; };
  // a standing person whose ankle lands on plate pixel (fx, fy), size from pp (plate px per metre)
  const standPx = (ang, fx, fy, pp, who, act, o, f) => { const p = X.place(ang, [fx, fy - 6 * pp * 0.25, pp], who, 'calmWatch', {}, 0.25, f), A = X.jointAt(p, 'calmWatch', 0, {}, 'AB'), dx = fx - A[0], dy = fy - A[1] - 0.12 * p.r;
    p.x += dx; p.hx += dx; p.y += dy; p.hy += dy; p.chest = [p.chest[0] + dx, p.chest[1] + dy]; p.belly = [p.belly[0] + dx, p.belly[1] + dy]; return p; };
  const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
  const HD = (p, act, o, t0) => (t) => X.jointAt(p, act, t - t0, o, 'Hd');
  // a joint WITH the walk travel (the engine adds P.dx * f * sc; X.jointAt does not)
  const JX = (p, act, o, t0, nm = 'Hd') => (t) => { const J = X.jointAt(p, act, t - t0, o, nm), d = (ACTIONS[act](t - t0, o).dx || 0) * p.f * p.sc; return [J[0] + d, J[1]]; };
  // ---- word times ----
  const tAlmost = w(1, 'almost') - 0.05, tHere = w(1, 'what') - 0.05,   // the board starts after 3.0 s (a board in the first 3 s zeroes OPENING)
    tL2 = w(2, "He's") - 0.05, tEyes = w(2, 'eyes') - 0.05;
  const tL3 = L0(3), tLook = w(3, 'looking') - 0.05, tRed = w(4, 'red'), tAnd4 = w(4, 'and') - 0.05, tL5 = w(5, 'driver') - 0.15, tSlams = w(5, 'slams'), tBut = w(5, 'but') - 0.05, tToo = w(5, 'too');
  const tL6 = w(6, 'car') - 0.17, tHits = w(6, 'hits'), tAnd6 = w(6, 'and') - 0.05, tOnto = w(6, 'onto'), tL7 = w(7, 'rolls') - 0.2, tRolls = w(7, 'rolls'), tAnd7 = w(7, 'and') - 0.05, tEvery = w(7, 'everything');
  const tL8 = w(8, 'In') - 0.05, tBroken = w(8, 'broken') - 0.05, tConc = w(8, 'concussion'), tL9 = w(9, 'From') - 0.05, tHits9 = w(9, 'hits') - 0.05, tSend = w(9, 'send'), tGag = w(9, 'running') - 0.05;
  // ---------- V1 frame 0: he walks along the sidewalk, head down, thumbs typing (street_c, the camera tracks him) ----------
  const SC = 'street_c', W1 = { walk: 1, rate: 0.45 }, p1 = slide(standOn(X, SC, 'walk', 'hero', 'text242', W1, -1), 430), z1 = X.headZ(p1, 400), T1 = -0.4;
  const hx1 = (t) => JX(p1, 'text242', W1, T1)(t)[0];
  X.shot(SC, 0, tAlmost, { label: '1 he walks, texting (frame 0)', cam: X.KC(0, [[0, hx1(0) - 0.5 * p1.r, p1.hy + 1.9 * p1.r, z1 * 0.97], [tAlmost, hx1(tAlmost) - 0.5 * p1.r, p1.hy + 1.8 * p1.r, z1 * 1.04, (u) => u]]),
    people: [{ ...X.who('me', p1, [[T1, 'text242', W1]]), yaw: 0.55 }] });
  X.key(0, tAlmost, 'phone', (t) => { const h = JX(p1, 'text242', W1, T1, 'CF')(t); return [h[0] - 0.5 * p1.r, h[1] - 0.6 * p1.r, h[0] + 0.5 * p1.r, h[1] + 0.4 * p1.r]; });
  // ---------- V2 almost died: flash-forward to the ER bed, head bandage, the monitor alarm (er2_a) ----------
  const propped = (ang, who, act, o, f = 1, dy = 1.05) => { const p0 = X.place(ang, 'head', who, act, o, 0.25, f), hd = pt(ang, 'head'); return X.place(ang, [hd[0] - 0.4 * p0.r * f, hd[1] - dy * p0.r, ppm(ang, 'head')], who, act, o, 0.25, f); };
  const EA = 'er2_a', oE = { ex: 'asleep' }, pE = propped(EA, 'hero', 'bedUp242', oE), zE = X.headZ(pE, 400); seat(EA, { p: pE, act: 'bedUp242', o: oE });   // the bed under his hips (SIT check)
  X.whip(tAlmost, { dx: 150 });
  X.shot(EA, tAlmost, tHere, { label: '2 almost died (ER flash-forward, alarm)', so: { alarm: 1 }, cam: X.KC(tAlmost, [[tAlmost, pE.hx - 0.3 * pE.r, pE.hy + 1.6 * pE.r, zE * 0.93], [tHere, pE.hx - 0.2 * pE.r, pE.hy + 1.5 * pE.r, zE * 1.04]]),
    people: [X.who('me', pE, [[tAlmost - 2, 'bedUp242', oE]], { clipBelow: pE.hy + 3.3 * pE.r })], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  X.tops(tAlmost, tHere, [(g, tl, v, t) => { const H = HD(pE, 'bedUp242', oE, tAlmost - 2)(t); bandage(g, H[0], H[1], pE.rh); }]);
  // ---------- V3 [board] here's what happened: his phone, the friends' chat, he types "omw" ----------
  X.whip(tHere, { zoom: 0.16 });
  X.board(BX.chatBoard, tHere, tL2, { label: '3 board: the group chat, he types omw', bg: '#4FB2FF', diagram: false, o: { mode: 'omw' }, cam: X.KC(tHere, [[tHere, 540, 960, 1.0], [tL2, 540, 940, 1.06]], false) });
  // ---------- V4 he's walking to meet his friends: the two friends wait at the diner table, she checks her phone (diner2_a) ----------
  const DA = 'diner2_a', pF1 = X.place(DA, 'head', 'f1', 'phone', {}, 0.25, 1), pF2a = X.place(DA, 'headR', 'f2', 'calmWatch', {}, 0.25, -1), pF2 = X.place(DA, [pF2a.hx - 140, pF2a.hy, ppm(DA, 'headR')], 'f2', 'calmWatch', {}, 0.25, -1),   // f2 moved in from the plate edge (FACE-CUT at 5.4 s, run 1)
    clipD = pt(DA, 'tableTop')[1] - 10;
  const zD = min(X.headZ(pF1, 330), 1080 / (abs(pF2.hx - pF1.hx) + 3.6 * pF1.r)), cxD = (pF1.hx + pF2.hx) / 2, cyD = (pF1.hy + pF2.hy) / 2 + 1.3 * pF1.r;
  const friends = (t0, a1, o1, a2, o2) => [{ ...X.who('f1', pF1, [[t0, a1, o1]], { clipBelow: clipD }), yaw: 0.5 }, { ...X.who('f2', pF2, [[t0, a2, o2]], { clipBelow: clipD }), yaw: 0.5 }];
  X.whip(tL2, { dx: 150 });
  X.shot(DA, tL2, tEyes, { label: '4 his friends wait at the diner', cam: X.KC(tL2, [[tL2, cxD, 1650, 0.93], [tEyes, cxD, 1640, 0.96]]), people: friends(tL2 - 1, 'phone', {}, 'calmWatch', { ex: 'tired' }), fore: [layer(DA, 'mid')] });
  // ---------- V5 eyes glued to his phone: closer on him walking, the phone glow on his face (street_c, tracking) ----------
  const T5 = tEyes - 0.2, W5 = { walk: 1, rate: 0.45 }, p5 = slide(standOn(X, SC, 'walk', 'hero', 'text242', W5, -1), 380), z5 = X.headZ(p5, 380), hx5 = (t) => JX(p5, 'text242', W5, T5)(t)[0];
  const phGlow = (p, act, o, t0) => (g, tl, v, t) => { const h = JX(p, act, o, t0, 'CF')(t); glow(g, h[0], h[1] - 0.4 * p.r, 1.4 * p.r, 'rgba(120,220,255,0.8)', 0.4 + 0.1 * sin(t * 5)); };
  X.whip(tEyes, { dx: -150 });
  X.shot(SC, tEyes, tL3, { label: '5 eyes glued to his phone (tracking)', cam: X.KC(tEyes, [[tEyes, hx5(tEyes) - 0.5 * p5.r, p5.hy + 1.5 * p5.r, z5 * 0.96], [tL3, hx5(tL3) - 0.5 * p5.r, p5.hy + 1.4 * p5.r, z5 * 1.04, (u) => u]]),
    people: [{ ...X.who('me', p5, [[T5, 'text242', W5]]), yaw: 0.55 }], fore: [phGlow(p5, 'text242', W5, T5)] });
  // ---------- V6 [board] he steps off the curb: the sneaker steps down onto the crosswalk ----------
  X.whip(tL3, { zoom: 0.16 });
  X.board(BX.curbBoard, tL3, tLook, { label: '6 board: his sneaker steps off the curb', bg: '#7FD0FF', diagram: false, o: { stepAt: w(3, 'steps') - tL3 }, cam: X.KC(tL3, [[tL3, 540, 960, 1.0], [tLook, 540, 990, 1.06]], false) });
  // ---------- V7 without looking up: at the curb, head down, the red hand glowing above him (street_b) ----------
  const SB = 'street_b', T7 = tLook - 0.5, W7 = { walk: 1, rate: 0.35 }, p7 = standOn(X, SB, 'curb', 'hero', 'text242', W7, -1), z7 = X.headZ(p7, 400), sig = pt(SB, 'pedSig'), hx7 = (t) => JX(p7, 'text242', W7, T7)(t)[0];
  X.whip(tLook, { dx: 150 });
  X.shot(SB, tLook, tAnd4, { label: '7 no look up; the crossing light is red', so: { red: 1 }, cam: X.KC(tLook, [[tLook, hx7(tLook) - 0.1 * p7.r, p7.hy + 0.6 * p7.r, z7 * 0.95], [tRed - 0.3, hx7(tRed - 0.3) - 0.1 * p7.r, (p7.hy + sig[1]) / 2 + 0.4 * p7.r, z7 * 0.97], [tAnd4, hx7(tAnd4) - 0.1 * p7.r, (p7.hy + sig[1]) / 2 + 0.3 * p7.r, z7 * 1.02]]),
    people: [X.who('me', p7, [[T7, 'text242', W7]])] });
  // ---------- V8 and a car is coming fast: the driver at the wheel (car_d), speed streaks behind ----------
  const CD = 'car_d', q8 = carDriver(X, CD, 'drv', -1, { steer: 0.08 }), p8 = q8.p, z8 = X.headZ(p8, 400); seat(CD, q8);
  X.whip(tAnd4, { dx: -150 });
  X.shot(CD, tAnd4, tL5, { label: '8 a car is coming fast (the driver)', so: { fast: 1 }, cam: X.KC(tAnd4, [[tAnd4, p8.hx, p8.hy + 0.15 * p8.r, z8 * 0.95], [tL5, p8.hx, p8.hy + 0.1 * p8.r, z8 * 1.04]]),
    people: [{ ...X.who('drv', q8.p, [[tAnd4 - 1, q8.act, q8.o]]), yaw: 0.1 }], fore: [layer(CD, 'dash')] });
  // ---------- V9 the driver slams the brakes: her profile, the lurch on 'slams', eyes wide (car_s) ----------
  const CS = 'car_s', T9 = tL5 - 0.5, q9 = carDriver(X, CS, 'drv', 1, { jolt: [tSlams - T9], ex: 'shocked', shake: 0.6 }), p9 = q9.p, z9 = X.headZ(p9, 400); seat(CS, q9);
  X.shot(CS, tL5, tBut, { label: '9 the driver slams the brakes (profile, lurch)', cam: X.KC(tL5, [[tL5, p9.hx + 0.9 * p9.r, p9.hy + 1.5 * p9.r, z9 * 0.96], [tBut, p9.hx + 0.9 * p9.r, p9.hy + 1.4 * p9.r, z9 * 1.05]]),
    people: [X.who('drv', q9.p, [[T9, q9.act, q9.o]])], fore: [layer(CS, 'console')] });
  X.shake(tSlams + 0.05, 14, 0.4);
  // ---------- V10 but it's too late: the driver's POV, him in the crosswalk ahead, he looks up (car_v; the car closes in) ----------
  const CV = 'car_v', T10 = tBut - 1, O10 = { walk: 1, rate: 0.3, lookAt: tToo - T10 - 0.1 }, p10 = X.place(CV, [700, 1100, 700], 'hero', 'text242', O10, 0.25, -1);
  X.whip(tBut, { dx: 150 });
  X.shot(CV, tBut, tL6, { label: "10 too late: he's in the crosswalk (driver POV)", so: { pov: true, xw: 1 }, cam: X.KC(tBut, [[tBut, 790, 1500, 0.8], [tL6, 730, 1300, 1.25]]),
    people: [X.who('me', p10, [[T10, 'text242', O10]])], fore: [layer(CV, 'dash'), carPovHands(CV, { t0: tBut - 1, grip: [[0, 1]], shake: 0.4 })] });
  X.shake(tToo, 10, 0.5);
  // ---------- V11 [board] the car hits him: headlights rush in, the flash, THUMP, the phone flies (hard cut) ----------
  X.board(BX.hitBoard, tL6, tAnd6, { label: '11 board: the car hits him', bg: '#3FA0FF', diagram: false, o: { hitAt: tHits - tL6 }, cam: X.KC(tL6, [[tL6, 540, 960, 1.0], [tAnd6, 540, 960, 1.04]], false) });
  X.shake(tHits, 30, 0.35);
  // ---------- V12 and he flies onto the hood: he sails in and lands on his back across the hood, dizzy stars (street_a; drawn ON the hood, no car layer) ----------
  const SA = 'street_a', T12 = tOnto - 0.35, p12 = standPx(SA, 1330, 1905, 1150, 'hero', 'land242', {}, 1), hd12 = (t) => X.jointAt(p12, 'land242', t - T12, {}, 'Hd'), af12 = X.jointAt(p12, 'land242', 1.0, {}, 'AF');
  const z12 = min(1.15, 1080 / (abs(af12[0] - hd12(tL7)[0]) + 4.4 * p12.r)), cx12 = (af12[0] + hd12(tL7)[0]) / 2, cy12 = (af12[1] + hd12(tL7)[1]) / 2 + 0.6 * p12.r;
  X.shot(SA, tAnd6, tL7, { label: '12 he flies onto the hood', so: { under: layer(SA, 'car') }, cam: X.KC(tAnd6, [[tAnd6, (hd12(tAnd6)[0] + cx12) / 2, (hd12(tAnd6)[1] + cy12) / 2, z12 * 0.9], [tOnto + 0.2, cx12, cy12, z12 * 1.0], [tL7, cx12, cy12, z12 * 1.04]]),
    people: [X.who('me', p12, [[T12, 'land242', {}]])], fore: [(g, tl, v, t) => { const H = hd12(t); headStars(g, H[0], H[1], p12.rh, t, ss((t - tOnto - 0.3) / 0.3)); }] });
  X.shake(tOnto + 0.15, 22, 0.35);
  // ---------- V13 he rolls onto the road: the driver's POV through the cracked windshield, he drops onto the crosswalk and lies dazed (car_v) ----------
  const T13 = tL7 - 0.15, p13 = standPx(CV, 740, 1385, 480, 'hero', 'road242', {}, 1);
  const cracks = (g, tl, v, t) => { const O = [1060, 1060]; g.save(); g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 5; for (let i = 0; i < 9; i++) { let q = O; g.beginPath(); g.moveTo(...q); for (let k = 1; k < 5; k++) { const a = i * 0.7 + 0.35 * sin(i * 3 + k); q = [q[0] + cos(a) * (60 + 25 * k), q[1] + sin(a) * (60 + 25 * k)]; g.lineTo(...q); } g.stroke(); } g.beginPath(); g.arc(O[0], O[1], 40, 0, 7); g.stroke(); g.restore(); };
  X.whip(tL7, { dx: -150 });
  X.shot(CV, tL7, tAnd7, { label: '13 he rolls onto the road (driver POV, cracked windshield)', so: { pov: true, xw: 2 }, cam: X.KC(tL7, [[tL7, 790, 1250, 1.0], [tAnd7, 780, 1270, 1.18]]),
    people: [X.who('me', p13, [[T13, 'road242', {}]])], fore: [cracks, layer(CV, 'dash'), carPovHands(CV, { t0: tL7 - 1, grip: [[0, 1]], shake: 0.2 })] });
  // ---------- V14 [board] and everything goes black: his POV on his back, the sky, the signal, the eyelids close (never full black) ----------
  X.whip(tAnd7, { zoom: 0.16 });
  X.board(BX.blackBoard, tAnd7, tL8, { label: '14 board: everything goes black (POV)', bg: '#2E7BFF', diagram: false, o: { closeAt: tEvery - tAnd7 }, cam: X.KC(tAnd7, [[tAnd7, 540, 960, 1.0], [tL8, 540, 960, 1.06]], false) });
  // ---------- V15 in the ER, doctors find a: the wide, him in the bed, the doctor beside him points at his leg (er2_w) ----------
  const EW = 'er2_w', oW = { ex: 'tired' }, pW0 = X.place(EW, 'head', 'hero', 'bedUp242', oW, 0.25, 1), pW = propped(EW, 'hero', 'bedUp242', oW), pDw = X.place(EW, [pW0.hx - 2.7 * pW0.r, pW0.hy - 2.6 * pW0.r, ppm(EW, 'head') * 0.95], 'doc', 'point', {}, 0.25, 1), zW = min(X.headZ(pW, 330), 1080 / (abs(pW.hx - pDw.hx) + 3.4 * pW.r));
  seat(EW, { p: pW, act: 'bedUp242', o: oW });
  const cxW = (pW.hx + pDw.hx) / 2, cyW = (pW.hy + pDw.hy) / 2 + 1.3 * pW.r, clipWm = pt(EW, 'bedEdge')[1];
  X.whip(tL8, { dx: 150 });
  X.shot(EW, tL8, tBroken, { label: '15 in the ER, the doctor checks him', so: { calm: 1 }, cam: X.KC(tL8, [[tL8, cxW, cyW, zW * 0.95], [tBroken, cxW, cyW - 0.1 * pW.r, zW * 1.04]]),
    people: [X.who('doc', pDw, [[tL8 - 0.3, 'point', {}]], { clipBelow: clipWm }), { ...X.who('me', pW, [[tL8 - 1, 'bedUp242', oW]], { clipBelow: pW.hy + 3.3 * pW.r }), front: true }], fore: [layer(EW, 'mid')] });
  X.tops(tL8, tBroken, [(g, tl, v, t) => { const H = HD(pW, 'bedUp242', oW, tL8 - 1)(t); bandage(g, H[0], H[1], pW.rh); }]);
  // ---------- V16 [board] a broken leg and a bad concussion: the lightbox, the shin cracks, then the brain bruise pulses ----------
  X.whip(tBroken, { zoom: 0.16 });
  X.board(BX.scanBoard242, tBroken, tL9, { label: '16 board: broken leg + concussion (lightbox)', bg: '#1FA8B8', o: { legAt: w(8, 'leg') - tBroken - 0.1, headAt: tConc - tBroken }, cam: X.KC(tBroken, [[tBroken, 540, 960, 1.0], [tL9, 540, 950, 1.06]], false) });
  // ---------- V17 from his hospital bed: sitting up, bandaged, he types on his phone (er2_a) ----------
  const hd17 = pt(EA, 'head'), pS = X.place(EA, [hd17[0] - 0.4 * pE.r, hd17[1] - 1.0 * pE.r, ppm(EA, 'head')], 'hero', 'bedText242', {}, 0.25, 1), zS = X.headZ(pS, 380), clipS = pt(EA, 'blanket')[1];
  X.whip(tL9, { dx: -150 });
  X.shot(EA, tL9, tHits9, { label: '17 from his hospital bed he types', cam: X.KC(tL9, [[tL9, pS.hx + 0.3 * pS.r, pS.hy + 1.5 * pS.r, zS * 0.95], [tHits9, pS.hx + 0.3 * pS.r, pS.hy + 1.4 * pS.r, zS * 1.04]]),
    people: [X.who('me', pS, [[tL9 - 0.5, 'bedText242', {}]], { clipBelow: clipS })], fore: [layer(EA, 'blanket'), layer(EA, 'rails'), phGlow(pS, 'bedText242', {}, tL9 - 0.5)] });
  X.tops(tL9, tHits9, [(g, tl, v, t) => { const H = HD(pS, 'bedText242', {}, tL9 - 0.5)(t); bandage(g, H[0], H[1], pS.rh); }]);
  X.key(tL9, tHits9, 'phone', (t) => { const h = X.jointAt(pS, 'bedText242', t - tL9 + 0.5, {}, 'CF'); return [h[0] - 0.5 * pS.r, h[1] - 0.6 * pS.r, h[0] + 0.5 * pS.r, h[1] + 0.4 * pS.r]; });
  // ---------- V18 [board] hits send: the cracked phone, his thumb presses SEND ----------
  X.whip(tHits9, { zoom: 0.16 });
  X.board(BX.chatBoard, tHits9, tGag, { label: '18 board: he hits send', bg: '#3FB8C8', diagram: false, o: { mode: 'send', sendAt: tSend - tHits9 }, cam: X.KC(tHits9, [[tHits9, 540, 960, 1.0], [tGag, 540, 960, 1.05]], false) });
  // ---------- V19 THE GAG (hard cut, music stops, low hit): at the diner the friends' phone pops "running a little late"; they stare at it ----------
  const HS = { prop: 'phone', at: 0 }, bub = (g, tl, v, t) => { const k = ss((t - tGag - 0.1) / 0.3); BX.msgBubble(g, cxD, 950, 900, 190, 'running a little late', k); };
  X.shot(DA, tGag, END, { label: '19 gag: the friends get "running a little late"', cam: X.KC(tGag, [[tGag, cxD, 1650, 0.95], [END, cxD, 1640, 0.98]]),
    people: friends(tGag - 0.4, 'holdShow', HS, 'calmWatch', { ex: 'shocked' }), fore: [layer(DA, 'mid'), bub] });
  // ---------- plates: the ER alarm / calm monitor, the red hand, the speed streaks, the crosswalk ----------
  regPlate(EA, (g, tl, v, so, t) => { (SE[EA] || []).forEach((f) => f()); const M = pt(EA, 'monitor'); if (so.alarm) glow(g, M[0], M[1], 320, 'rgba(255,40,40,0.9)', 0.35 + 0.35 * (sin(t * 12) > 0 ? 1 : 0)); else glow(g, M[0], M[1], 300, 'rgba(80,255,140,0.8)', 0.35 + 0.1 * sin(t * 3)); });
  regPlate(EW, (g, tl, v, so, t) => { (SE[EW] || []).forEach((f) => f()); const M = pt(EW, 'monitor'); glow(g, M[0], M[1], 260, 'rgba(80,255,140,0.8)', 0.3 + 0.1 * sin(t * 3)); });
  regPlate(SB, (g, tl, v, so, t) => { if (so.red) BX.redHandGlow(g, sig[0] + 60, sig[1], 240, t); });
  regPlate(CD, (g, tl, v, so, t) => { (SE[CD] || []).forEach((f) => f()); if (so.fast) for (let i = 0; i < 9; i++) { const y = 400 + 140 * i, x = ((t * 2600 + 377 * i) % 2400) - 400; g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 10; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 420, y); g.stroke(); } });
  regPlate(CS, () => (SE[CS] || []).forEach((f) => f()));
  regPlate(CV, (g, tl, v, so, t) => { if (so.xw) BX.crosswalk(g, 790, so.xw === 2 ? 1450 : 1560, so.xw === 2 ? 1300 : 1700, so.xw === 2 ? 1330 : 1420, so.xw === 2 ? 950 : 1100, 7); });
  for (const a of [SC, DA, SA]) regPlate(a);
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  const lowCap = (t) => (t >= tHere && t < tL2) || (t >= tBroken && t < tL9) || (t >= tHits9 && t < tGag);
  X.caps({ em: ['texted', 'died', 'friends', 'phone', 'curb', 'red', 'fast', 'brakes', 'late', 'hits', 'hood', 'road', 'black', 'leg', 'concussion', 'send'], yAt: (t) => (lowCap(t) ? 1700 : 1400) });
  X.sf(tAlmost - 0.1, 'whoosh', -11); X.sf(tAlmost + 0.05, 'beep', -12); X.sf(tAlmost + 0.4, 'beep', -12);
  X.sf(tL2 + 0.4, 'tick', -18); X.sf(w(3, 'steps') + 0.35, 'thump', -14); X.sf(tRed, 'beep', -16);
  X.sf(tAnd4 + 0.2, 'whoosh', -12); X.sf(tSlams, 'strain', -12); X.sf(tToo, 'heartbeat', -12);
  X.sf(tHits, 'thump', -4); X.sf(tHits + 0.13, 'lowhit', -10); X.sf(tOnto + 0.15, 'thump', -8); X.sf(tRolls + 0.4, 'thump', -14);
  X.sf(tEvery + 0.3, 'heartbeat', -12); X.sf(tL8 + 0.2, 'beep', -16); X.sf(w(8, 'leg'), 'crack', -10); X.sf(tConc, 'heartbeat', -14);
  X.sf(tSend + 0.05, 'pop', -12); X.sf(tGag, 'lowhit', -8); X.sf(tGag + 0.2, 'ding', -12);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, tAlmost, 'room'], [tL8, tGag, 'ward']] });
}
