// kit/wide/v3l204.js (s204 "What If You Stayed in a Sauna Too Long", B1 night build 2026-12-17). Shot list: Videos\Powerbound\shorts-v3\READY-1217\s204-SHOTLIST.md.
// Real-people look (real.js). New sets in kit/plates/sets204.js: sauna_a/w/s/c (the contest sauna) + spa_a/b/c (the lobby outside it); er_adult_a from the library.
// 17 views, places: sauna (33%), spa (29%), er_adult, boards (desert / skin x2 / dizzy / prize). Every cut hangs on a word time from the cloud take (timeline.json, exact words).
import { S0, ss, cl, lerp, glow, pt, layer, regPlate, clinicSeat, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B4 from '../lib/boards204.js';
const ANG = ['sauna_a', 'sauna_c', 'spa_a', 'sauna_w', 'spa_b', 'sauna_s', 'spa_c', 'er_adult_a'];
const X = await S0('s204-sauna-contest', ANG);
const { sin, cos, max, min, PI, hypot } = Math;
// the cast: the hero (light skin so the heat reads), cool before the sauna, flushed inside it; the judge, the buddy, two rivals
CAST.coolGuy = { ...REAL_CAST.guyB, kind: 'tee', top: '#16B0A8', pants: '#2A2E5A' };
CAST.hotGuy = { ...CAST.coolGuy, skin: '#F2967E' };
CAST.rivalL = { ...REAL_CAST.guyC }; CAST.rivalR = { ...REAL_CAST.guyE, skin: '#A8664A' };
CAST.judge = { ...REAL_CAST.guyD, kind: 'polo', top: '#E8302A' }; CAST.buddy = { ...REAL_CAST.guyA };
// the rival who tips over: fadeOut + a slow topple toward his facing side (one act, no blend)
ACTIONS.tip204 = (t, o = {}) => { const P = ACTIONS.fadeOut(t, o), k = ss((t - (o.at ?? 0)) / 0.7); P.lean += 0.55 * k; P.head += 0.25 * k; P.ex = k > 0.2 ? 'asleep' : 'dizzy'; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, dangle: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const who = (id, q, t0, extra = {}, yaw) => ({ ...X.who(id, q.p, [[t0, q.act, q.o]], extra), ...(yaw != null ? { yaw } : {}) });
  const dial = (g, c, R, frac) => { const a = PI * 0.75 + PI * 1.5 * frac; g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = R * 0.13; g.beginPath(); g.moveTo(c[0], c[1]); g.lineTo(c[0] + cos(a) * R * 0.78, c[1] + sin(a) * R * 0.78); g.stroke();
    g.strokeStyle = '#E8302A'; g.lineWidth = R * 0.07; g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(c[0], c[1], R * 0.1, 0, 7); g.fill(); g.restore(); };
  const R_ = (ang, a, b) => hypot(pt(ang, a)[0] - pt(ang, b)[0], pt(ang, a)[1] - pt(ang, b)[1]);
  const F230 = 0.89;   // 230 F on the dial (60-250 F range)
  // word times (cloud take, exact)
  const tSauna = w(1, 'and') - 0.12, tBurn = w(1, 'burned'), tHere = w(1, "Here's"), tLast = w(2, 'last'), tL3 = w(3, "It's"), tEvery = w(3, 'every'), tSome = w(3, 'someone'), tWater = w(3, 'water');
  const tL4 = L0(4), tThan = w(4, 'hotter') + 0.0, tMin3 = w(5, 'Minute'), tSkin5 = w(5, 'skin'), tL6 = L0(6), tThe6 = w(6, 'The'), tTips = w(6, 'tips'), tL7 = L0(7), tL8 = L0(8), tRight = w(8, 'right'), tBlis = w(8, 'blister'), tL9 = L0(9), tFree = w(9, 'free') - 0.05, tFirst = w(9, 'First');
  // ---------- V1 0-1.5 frame 0: him on the top bench, flushed, sweating, steam rolling (sauna_a) ----------
  const A = 'sauna_a', a1 = seated(A, 'heroHip', 'hotGuy', 'calmWatch', { ex: 'pain' }), aL = seated(A, 'lHip', 'rivalL', 'calmWatch', { ex: 'tired', ph: 0.3 }), aR = seated(A, 'rHip', 'rivalR', 'calmWatch', { ex: 'tired', ph: 0.7 }, -1), pA = a1.p, zA = X.headZ(pA, 420);
  X.shot(A, 0, tSauna, { label: '1 he sits in the sauna', so: { tmr: 372 }, cam: X.KC(0, [[0, pA.hx, pA.hy + 1.25 * pA.r, zA * 0.96], [tSauna, pA.hx, pA.hy + 1.1 * pA.r, zA * 1.04]]),
    people: [who('me', a1, -2, {}, 0)], fore: [(g, tl, v, t) => { B4.sweatDrops(g, pA.hx, pA.hy, pA.rh, t, 3); B4.steamPuff(g, pA.hx - 2.9 * pA.r, pA.hy + 3.4 * pA.r, 1.2 * pA.r, t, 0.6); B4.steamPuff(g, pA.hx + 3.0 * pA.r, pA.hy + 3.0 * pA.r, 1.1 * pA.r, t + 0.5, 0.55); }] });
  // ---------- V2 almost got burned: from the stove side, the steam blast rolls off the rocks over him, hands to his head ----------
  const C = 'sauna_c', c1 = seated(C, 'heroHip', 'hotGuy', 'calmWatch', { ex: 'pain' }), pC = c1.p, zC = X.headZ(pC, 420), rkC = pt(C, 'rocks');
  X.whip(tSauna, { dx: 150 });
  const blast = (t0, P, s) => (g, tl, v, t) => { const k = ss((t - t0) / 0.5); if (k <= 0) return; for (let i = 0; i < 3; i++) B4.steamPuff(g, lerp(P[0], s.hx + 1.8 * s.r, k * (0.35 + 0.15 * i)), lerp(P[1], s.hy + 3.9 * s.r, k * (0.35 + 0.15 * i)), (0.8 + 0.8 * k) * s.r, t + i * 0.4, 0.7 * k); glow(g, P[0], P[1], 4 * s.r, 'rgba(255,120,40,0.8)', 0.6 * k); };
  X.shot(C, tSauna, tHere, { label: '2 almost got burned (steam blast)', so: { tmr: 373 }, cam: X.KC(tSauna, [[tSauna, pC.hx + 0.4 * pC.r, pC.hy + 1.6 * pC.r, zC * 0.9], [tBurn, pC.hx + 0.3 * pC.r, pC.hy + 1.3 * pC.r, zC * 0.96], [tBurn + 0.35, pC.hx + 0.1 * pC.r, pC.hy + 0.9 * pC.r, zC * 1.14], [tHere, pC.hx, pC.hy + 0.85 * pC.r, zC * 1.18]]),
    people: [who('me', c1, tSauna)], fore: [blast(tSauna + 0.3, rkC, pC), (g, tl, v, t) => B4.sweatDrops(g, pC.hx, pC.hy, pC.rh, t, 4)] });
  // ---------- V3 here's what happened, he enters a contest: at the sign-up counter (seen from behind it), the LAST MAN SITTING WINS poster behind ----------
  const SA = 'spa_a', pS = X.place(SA, 'custHead', 'coolGuy', 'proudNod', { at: w(2, 'contest') - tHere }, 0.25, 1), zS = X.headZ(pS, 420), clipS = pt(SA, 'counterFront')[1] - 4, clip = pt(SA, 'clip');
  X.whip(tHere, { zoom: 0.16 });
  X.shot(SA, tHere, tLast, { label: '3 he enters the contest (sign-up)', cam: X.KC(tHere, [[tHere, pS.hx + 0.4 * pS.r, pS.hy + 1.9 * pS.r, zS * 0.9], [tHere + 1.25, pS.hx + 0.3 * pS.r, pS.hy + 1.8 * pS.r, zS * 0.93], [tHere + 1.6, pS.hx + 0.1 * pS.r, pS.hy + 1.2 * pS.r, zS * 1.1], [tLast, pS.hx, pS.hy + 1.15 * pS.r, zS * 1.13]]),
    people: [{ ...X.who('me', pS, [[tHere, 'proudNod', { at: w(2, 'contest') - tHere }]], { clipBelow: clipS }), yaw: 0 }], fore: [layer(SA, 'counter'), (g, tl, v, t) => clipboard(g, clip, pS.r, t, ss((t - tHere - 0.3) / 1.2))] });
  // ---------- V4 last man sitting wins: the wide, three men on the top bench, the timer at 0:00 ----------
  const W = 'sauna_w', wH = seated(W, 'heroHip', 'coolGuy', 'calmWatch', { ex: 'determined' }), wL = seated(W, 'lHip', 'rivalL', 'calmWatch', { ex: 'determined', ph: 0.4 }), wR = seated(W, 'rHip', 'rivalR', 'calmWatch', { ex: 'proud', ph: 0.8 }, -1), pW = wH.p, zW = X.headZ(pW, 250), cxW = (pW.hx + wR.p.hx) / 2;
  X.whip(tLast, { dx: -150 });
  X.shot(W, tLast, tL3, { label: '4 last man sitting wins (the line-up)', so: { tmr: 0, run: tLast + 0.3 }, fore: [(g, tl, v, t) => { for (let i = 0; i < 3; i++) B4.steamPuff(g, pW.hx + (i - 1) * 3.6 * pW.r, pW.hy + 6.0 * pW.r, 1.0 * pW.r, t + i * 0.6, 0.45); }], cam: X.KC(tLast, [[tLast, cxW, pW.hy + 2.4 * pW.r, zW * 0.97], [tL3, cxW, pW.hy + 2.3 * pW.r, zW * 1.03]]),
    people: [who('me', wH, tLast - 2, {}, 0), who('r', wR, tLast - 2)] });
  // ---------- V5 230 degrees: the judge behind the counter, the big dial by the sauna door swings to 230; every thirty seconds: his stopwatch ----------
  const SB = 'spa_b', jo = { at: 0.35 }, pJ = X.place(SB, 'judgeHead', 'judge', 'proudNod', jo, 0.25, -1), zJ = X.headZ(pJ, 400), clipJ = pt(SB, 'counterBack')[1] - 4, th2 = pt(SB, 'thermo2'), r2 = R_(SB, 'thermo2', 'thermo2R');
  const watchAt = (p, act, o, t0) => (t) => X.jointAt(p, act, t - t0, o, 'CF');
  const wJ = watchAt(pJ, 'proudNod', jo, tL3), midX = (pJ.hx + th2[0]) / 2;
  X.whip(tL3, { dx: 150 });
  X.shot(SB, tL3, tEvery, { label: '5 230 degrees (the dial, the judge times it)', so: { dial: [tL3 + 0.2, F230] }, cam: X.KC(tL3, [[tL3, midX, (pJ.hy + th2[1]) / 2 + 1.4 * pJ.r, zJ * 0.86], [tL3 + 1.0, midX + 0.1 * pJ.r, (pJ.hy + th2[1]) / 2 + 1.3 * pJ.r, zJ * 0.9], [tL3 + 1.3, pJ.hx - 0.3 * pJ.r, pJ.hy + 1.3 * pJ.r, zJ * 1.1], [tEvery, pJ.hx - 0.3 * pJ.r, pJ.hy + 1.25 * pJ.r, zJ * 1.14]]),
    people: [{ ...X.who('j', pJ, [[tL3, 'proudNod', jo]], { clipBelow: clipJ }), yaw: 0 }], fore: [layer(SB, 'counter'), (g, tl, v, t) => { if (t > tL3 + 0.45) { const h = wJ(t); B4.stopwatch(g, h[0], h[1] - 0.5 * pJ.r, pJ.r * 0.55 / 112, t < tEvery ? min(29.5, max(0, t - tL3 - 0.45) * 12) : 30 + (t - tEvery), t); } }, (g, tl, v, t) => { for (let i = 0; i < 2; i++) B4.steamPuff(g, pt(SB, 'doorWin')[0], pt(SB, 'doorWin')[1] - 80, 150, t + i * 0.7, 0.7); }] });
  // ---------- V5b every thirty seconds: outside on the bench, the buddy's stopwatch hits 0:30 (beep), steam puffs from the door ----------
  const b5 = seated('spa_c', 'bench2Hip', 'buddy', 'calmWatch', { ex: 'worried' }, -1), p5 = b5.p, z5 = X.headZ(p5, 400), door5 = pt('spa_c', 'doorWin'), w5 = (t) => X.jointAt(p5, 'calmWatch', t - tEvery + 2, b5.o, 'CF');
  X.whip(tEvery, { dx: -150 });
  X.shot('spa_c', tEvery, tSome, { label: '5b every thirty seconds (the buddy, stopwatch 0:30)', cam: X.KC(tEvery, [[tEvery, p5.hx - 0.6 * p5.r, p5.hy + 1.5 * p5.r, z5 * 0.98], [tSome, p5.hx - 0.6 * p5.r, p5.hy + 1.45 * p5.r, z5 * 1.06]]),
    people: [who('b', b5, tEvery - 2)], fore: [(g, tl, v, t) => { for (let i = 0; i < 3; i++) B4.steamPuff(g, door5[0] - 40 + i * 30, door5[1] + 160 - i * 150, 190, t + i * 0.5, 0.4 + 0.4 * ss((t - tEvery - 0.3) / 0.5)); }, (g, tl, v, t) => { const h = w5(t); B4.stopwatch(g, h[0], h[1] - 0.6 * p5.r, p5.r * 0.6 / 112, min(30, 28.6 + (t - tEvery) * 4), t); }] });
  X.key(tEvery, tSome, 'stopwatch', (t) => { const h = w5(t), s = p5.r * 0.6; return [h[0] - s, h[1] - 0.6 * p5.r - s * 1.4, h[0] + s, h[1] - 0.6 * p5.r + s]; });
  // ---------- V6 someone throws water on the rocks: the stove insert, a ladle tips, the steam explodes ----------
  const SS = 'sauna_s', rk = pt(SS, 'rocks'), sR = 160;
  X.whip(tSome, { zoom: 0.16 });
  X.shot(SS, tSome, tL4, { label: '6 water on the rocks (stove insert)', so: { pov: true }, cam: X.KC(tSome, [[tSome, rk[0] - 60, rk[1] - 120, 1.0], [tWater, rk[0] - 50, rk[1] - 140, 1.04], [tWater + 0.35, rk[0] - 30, rk[1] - 260, 1.2], [tL4, rk[0] - 20, rk[1] - 300, 1.24]]),
    fore: [(g, tl, v, t) => { const k = ss((t - tWater + 0.35) / 0.35); B4.ladlePour(g, rk[0] - 150 + 60 * (1 - k), rk[1] - 380 - 120 * (1 - k), 1.15, k, t); const e = ss((t - tWater) / 0.4); if (e > 0) { for (let i = 0; i < 4; i++) B4.steamPuff(g, rk[0] + (i - 1.5) * 150, rk[1] - 80 - 240 * e, sR * (1 + 1.1 * e), t + i * 0.3, 0.8 * e); glow(g, rk[0], rk[1], 500, 'rgba(255,110,40,0.85)', 0.7 * (1 - 0.5 * e)); } }] });
  X.key(tSome, tL4, 'rocks', () => [rk[0] - 300, rk[1] - 160, rk[0] + 300, rk[1] + 220]);
  // ---------- V7 a hundred degrees hotter: the steam rolls over all three (from the stove side again, pulled wider) ----------
  const c7 = seated(C, 'heroHip', 'hotGuy', 'calmWatch', { ex: 'pain' }), c7L = seated(C, 'lHip', 'rivalL', 'calmWatch', { ex: 'pain', ph: 0.5 }, -1), p7 = c7.p;
  X.whip(tL4, { dx: 150 });
  X.shot(C, tL4, tThan, { label: '7 a hundred degrees hotter (steam over him)', so: { tmr: 45 }, cam: X.KC(tL4, [[tL4, p7.hx - 0.6 * p7.r, p7.hy + 1.5 * p7.r, zC * 0.82], [tThan, p7.hx - 0.7 * p7.r, p7.hy + 1.4 * p7.r, zC * 0.88]]),
    people: [who('me', c7, tL4 - 1)], fore: [blast(tL4 - 0.6, rkC, p7), (g, tl, v, t) => B4.sweatDrops(g, p7.hx, p7.hy, p7.rh, t, 4)] });
  // ---------- V8 [board] than the hottest day on Earth: Death Valley, 134 F, then the mercury shoots to the sauna's 230 F ----------
  X.whip(tThan, { zoom: 0.16 });
  X.board(B4.desertBoard, tThan, tMin3, { label: '8 board: hottest day on Earth 134 F vs the sauna 230 F', bg: '#FF9A3A', o: { riseAt: w(4, 'Earth') + 0.1 - tThan }, cam: X.KC(tThan, [[tThan, 540, 960, 1.0], [tMin3, 540, 900, 1.08]], false) });
  // ---------- V9 minute three: outside, his buddy on the bench by the sauna door, the stopwatch at 3:00 ----------
  const SC2 = 'spa_c', b9 = seated(SC2, 'bench2Hip', 'buddy', 'calmWatch', { ex: 'worried' }, -1), pB = b9.p, zB = X.headZ(pB, 400), door = pt(SC2, 'doorWin');
  const doorSteam = (k0) => (g, tl, v, t) => { const k = typeof k0 === 'function' ? k0(t) : k0; for (let i = 0; i < 3; i++) B4.steamPuff(g, door[0] - 40 + i * 30, door[1] + 160 - i * 150, 190, t + i * 0.5, 0.8 * k); };
  X.whip(tMin3, { dx: -150 });
  X.shot(SC2, tMin3, tSkin5, { label: '9 minute three (the buddy waits, stopwatch 3:00)', cam: X.KC(tMin3, [[tMin3, pB.hx - 0.8 * pB.r, pB.hy + 1.6 * pB.r, zB * 0.95], [tSkin5, pB.hx - 0.8 * pB.r, pB.hy + 1.5 * pB.r, zB * 1.02]]),
    people: [who('b', b9, tMin3 - 2)], fore: [doorSteam(0.5), (g, tl, v, t) => { const h = X.jointAt(pB, 'calmWatch', t - tMin3 + 2, b9.o, 'CF'); B4.stopwatch(g, h[0], h[1] - 0.6 * pB.r, pB.r * 0.6 / 112, 180 + (t - tMin3), t); }] });
  // ---------- V10 [board] his skin turns bright red ----------
  X.whip(tSkin5, { zoom: 0.16 });
  X.board(B4.skinBoard, tSkin5, tL6, { label: '10 board: his skin turns bright red', bg: '#C8602A', o: { blis: false, coolAt: 99 }, cam: X.KC(tSkin5, [[tSkin5, 540, 960, 1.0], [tL6, 560, 980, 1.08]], false) });
  // ---------- V11 minute six: the judge's stopwatch at 6:00 (spa_b again, tight) ----------
  const j11 = { at: -1 };
  X.whip(tL6, { dx: 150 });
  X.shot(SB, tL6, tThe6, { label: '11 minute six (the judge, stopwatch 6:00)', so: { dial: [tL6 - 5, F230 + 0.02] }, cam: X.KC(tL6, [[tL6, pJ.hx - 0.4 * pJ.r, pJ.hy + 1.0 * pJ.r, zJ * 1.12], [tThe6, pJ.hx - 0.4 * pJ.r, pJ.hy + 0.95 * pJ.r, zJ * 1.18]]),
    people: [{ ...X.who('j', pJ, [[tL6 - 2, 'proudNod', j11]], { clipBelow: clipJ }), yaw: 0.3 }], fore: [layer(SB, 'counter'), (g, tl, v, t) => { const h = X.jointAt(pJ, 'proudNod', t - tL6 + 2, j11, 'CF'); B4.stopwatch(g, h[0], h[1] - 0.5 * pJ.r, pJ.r * 0.6 / 112, 360 + (t - tL6), t); }] });
  // ---------- V12 the guy next to him tips over (the wide, push to the two of them) ----------
  const tO = { at: tTips - tThe6 }, w12 = seated(W, 'heroHip', 'hotGuy', 'calmWatch', { ex: 'shocked' }), w12L = seated(W, 'lHip', 'rivalL', 'calmWatch', { ex: 'pain', ph: 0.2 }), w12R = seated(W, 'rHip', 'rivalR', 'tip204', tO, -1), pT = w12R.p;
  X.whip(tThe6, { dx: -150 });
  const mx = (w12.p.hx + pT.hx) / 2;
  X.shot(W, tThe6, tL7, { label: '12 the guy next to him tips over', so: { tmr: 362 }, cam: X.KC(tThe6, [[tThe6, mx - 0.4 * pT.r, pT.hy + 2.0 * pT.r, zW * 1.0], [tTips - 0.2, mx - 0.3 * pT.r, pT.hy + 1.9 * pT.r, zW * 1.03], [tTips + 0.2, mx, pT.hy + 1.5 * pT.r, zW * 1.3], [tL7, mx + 0.1 * pT.r, pT.hy + 1.6 * pT.r, zW * 1.34]]),
    people: [who('me', w12, tThe6 - 2, {}, 0), who('r', w12R, tThe6)], fore: [(g, tl, v, t) => B4.sweatDrops(g, w12.p.hx, w12.p.hy, w12.p.rh, t, 3)] });
  // ---------- V13 [board] his own head starts spinning (his view) ----------
  X.whip(tL7, { zoom: 0.18 });
  X.board(B4.dizzyBoard, tL7, tL8, { label: '13 board: his head spins (his view)', bg: '#C8602A', cam: X.KC(tL7, [[tL7, 540, 960, 1.0], [tL8, 540, 960, 1.1]], false) });
  // ---------- V14 his buddy drags him out: on the bench by the open door, steam pouring out, the buddy holding him up ----------
  const h14 = seated(SC2, 'benchHip', 'hotGuy', 'calmWatch', { ex: 'dizzy' }), b14 = seated(SC2, 'bench2Hip', 'buddy', 'calmWatch', { ex: 'scared' }, -1), p14 = h14.p, z14 = X.headZ(p14, 380);
  X.whip(tL8, { dx: 150 });
  X.shot(SC2, tL8, tRight, { label: '14 his buddy drags him out (the open door, steam)', cam: X.KC(tL8, [[tL8, (p14.hx + b14.p.hx) / 2, p14.hy + 1.5 * p14.r, z14 * 0.9], [tRight, (p14.hx + b14.p.hx) / 2 - 0.2 * p14.r, p14.hy + 1.4 * p14.r, z14 * 0.98]]),
    people: [who('me', h14, tL8 - 0.6), who('b', b14, tL8 - 1)], fore: [doorSteam((t) => 1 - 0.3 * ss((t - tL8) / 1.5))] });
  // ---------- V15 [board] right before his skin starts to blister: the needle hits BLISTER, then cold water ----------
  X.whip(tRight, { zoom: 0.16 });
  X.board(B4.skinBoard, tRight, tL9, { label: '15 board: right before the blister (cold water)', bg: '#C8602A', o: { coolAt: tBlis + 0.15 - tRight }, cam: X.KC(tRight, [[tRight, 540, 960, 1.04], [tL9, 520, 940, 1.12]], false) });
  // ---------- V16 he came in second: the ER bed, a silver 2ND ribbon on his blanket ----------
  const ER = 'er_adult_a', pE = X.place(ER, [0, 0.93, -2.27], 'hotGuy', 'sleepHead', { at: 99 }, 0.25, 1), zE = X.headZ(pE, 400), rib = [pE.hx - 2.2 * pE.r, pE.hy + 2.4 * pE.r];
  X.whip(tL9, { dx: 150 });
  X.shot(ER, tL9, tFirst, { label: '16 he came in second (ER, the 2ND ribbon)', cam: X.KC(tL9, [[tL9, pE.hx - 0.7 * pE.r, pE.hy + 1.2 * pE.r, zE * 0.92], [tFirst, pE.hx - 0.8 * pE.r, pE.hy + 1.25 * pE.r, zE * 0.98]]),
    people: [{ ...X.who('me', pE, [[tL9 - 2, 'sleepHead', { at: 99 }]], { clipBelow: pE.hy + pE.r * 0.95 }), front: true }], fore: [layer(ER, 'blanket'), layer(ER, 'rails'), (g, tl, v, t) => B4.ribbon2(g, rib[0], rib[1], pE.r / 80, t)] });
  // ---------- V17 THE TWIST (hard cut, music stops, low hit): first prize was a year of free saunas ----------
  X.board(B4.prizeBoard, tFirst, tFree, { label: '17 twist: first prize = a year of free saunas', diagram: false, cam: X.KC(tFirst, [[tFirst, 540, 960, 1.0], [tFree, 540, 930, 1.08]], false) });
  // ---------- V18 the gag lands: back in the ER bed, he hears "free saunas", eyes wide, a bead of sweat ----------
  X.whip(tFree, { dx: 150 });
  X.shot(ER, tFree, END, { label: '18 free saunas (his face in the ER bed)', cam: X.KC(tFree, [[tFree, pE.hx, pE.hy + 0.9 * pE.r, zE * 1.05], [END, pE.hx, pE.hy + 0.85 * pE.r, zE * 1.16]]),
    people: [{ ...X.who('me', pE, [[tFree - 2, 'calmWatch', { ex: 'shocked' }]], { clipBelow: pE.hy + pE.r * 0.95 }), front: true }], fore: [layer(ER, 'blanket'), layer(ER, 'rails'), (g, tl, v, t) => B4.sweatDrops(g, pE.hx, pE.hy, pE.r, t, 3, ss((t - tFree) / 0.4))] });
  // ---------- plate details: dial needles, the contest timer, glows; seats ----------
  const thA = (ang) => [pt(ang, 'thermo'), R_(ang, 'thermo', 'thermoR')], tmA = (ang) => [pt(ang, 'timer'), R_(ang, 'timer', 'timerR')];
  const saunaLive = (ang) => (g, tl, v, so, t) => { (SE[ang] || []).forEach((f) => f()); const [c, r] = thA(ang); dial(g, c, r, F230 + 0.01 * sin(t * 7)); const [m, rr] = tmA(ang), secs = (so.tmr ?? 0) + (so.run != null ? max(0, t - so.run) : 0);
    g.save(); g.fillStyle = '#FF3A2A'; g.font = `900 ${rr * 0.75}px "Arial Black", Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(`${Math.floor(secs / 60)}:${String(Math.floor(secs % 60)).padStart(2, '0')}`, m[0], m[1] + 2); g.restore(); glow(g, m[0], m[1], rr * 1.6, 'rgba(255,60,40,0.7)', 0.5);
    const l = pt(ang, 'lamp'); glow(g, l[0], l[1], 260, 'rgba(255,210,140,0.7)', 0.5); };
  for (const a of ['sauna_a', 'sauna_c', 'sauna_w', 'sauna_s']) regPlate(a, saunaLive(a));
  regPlate(SB, (g, tl, v, so, t) => { const d = so.dial || [0, F230]; dial(g, th2, r2, lerp(0.15, d[1], ss((t - d[0]) / 1.3)) + 0.01 * sin(t * 9)); const dw = pt(SB, 'doorWin'); glow(g, dw[0], dw[1], 300, 'rgba(255,170,90,0.6)', 0.5 + 0.05 * sin(t * 3)); });
  regPlate(SA); regPlate(SC2, (g, tl, v, so, t) => { (SE[SC2] || []).forEach((f) => f()); glow(g, door[0], door[1], 340, 'rgba(255,170,90,0.6)', 0.55); });
  regPlate(ER, (g, tl, v, so, t) => { const l = X.proj(ER, [0.4, 1.9, -2.6]); glow(g, l[0], l[1], 600, 'rgba(255,226,170,0.45)', 0.5); });
  // ---------- captions + sound ----------
  X.caps({ em: ['sauna', 'burned', "here's", 'contest', 'last', 'thirty', 'degrees', 'water', 'rocks', 'hundred', 'hottest', 'three', 'red', 'six', 'tips', 'spinning', 'buddy', 'blister', 'second', 'free'], yAt: (t) => (t >= tFirst ? 300 : 1400) });
  X.sf(0.05, 'sizzle', -20); X.sf(tSauna - 0.1, 'whoosh', -12); X.sf(tSauna + 0.3, 'sizzle', -12); X.sf(tBurn, 'lowhit', -16); X.sf(tHere - 0.1, 'whoosh', -10); X.sf(w(2, 'contest') + 0.2, 'pop', -16);
  X.sf(tLast - 0.1, 'whoosh', -12); X.sf(tL3 - 0.1, 'whoosh', -12); X.sf(tL3 + 0.3, 'tick', -18); X.sf(tEvery + 0.1, 'beep', -18); X.sf(tSome - 0.1, 'whoosh', -11); X.sf(tWater, 'sizzle', -8);
  X.sf(tL4 - 0.1, 'whoosh', -12); X.sf(tThan - 0.1, 'whoosh', -10); X.sf(w(4, 'Earth') + 0.15, 'scan', -16); X.sf(tMin3 - 0.1, 'whoosh', -12); X.sf(tMin3 + 0.1, 'tick', -16); X.sf(tSkin5 - 0.1, 'whoosh', -12); X.sf(tSkin5 + 0.4, 'heartbeat', -14);
  X.sf(tL6 - 0.1, 'whoosh', -12); X.sf(tL6 + 0.1, 'beep', -16); X.sf(tThe6 - 0.1, 'whoosh', -12); X.sf(tTips + 0.4, 'thump', -10); X.sf(tL7 - 0.1, 'whoosh', -10); X.sf(tL7 + 0.2, 'heartbeat', -12); X.sf(tL7 + 0.7, 'heartbeat', -12);
  X.sf(tL8 - 0.1, 'whoosh', -11); X.sf(tL8 + 0.2, 'thump', -14); X.sf(tRight - 0.1, 'whoosh', -12); X.sf(tBlis + 0.15, 'sizzle', -12); X.sf(tL9 - 0.1, 'whoosh', -12); X.sf(tL9 + 0.2, 'beep', -20); X.sf(tFirst, 'lowhit', -8); X.sf(tFirst + 0.5, 'pop', -14);
  return X.done({ music: { t0: 0, t1: tFirst, gainRel: -18 }, beds: [[0, tHere, 'room']] });
}
// the sign-up clipboard on the counter (plate px): a sheet with lines; his name gets written (k 0-1)
function clipboard(g, P, r, t, k) { const s = r / 60; g.save(); g.translate(P[0], P[1] - 6 * s); g.scale(s, s); g.rotate(-0.08);
  g.fillStyle = INK; g.beginPath(); g.roundRect(-58, -40, 116, 80, 6); g.fill(); g.fillStyle = '#B8782E'; g.beginPath(); g.roundRect(-54, -36, 108, 72, 5); g.fill(); g.fillStyle = '#FFFFFF'; g.fillRect(-46, -30, 92, 62);
  g.fillStyle = '#C8CCD4'; g.fillRect(-14, -44, 28, 12); g.strokeStyle = '#7A8496'; g.lineWidth = 2; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-40, -20 + i * 11); g.lineTo(40, -20 + i * 11); g.stroke(); }
  g.strokeStyle = '#2A4AD8'; g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= 20 * k; i++) { const x = -38 + i * 3.8, y = 13 + 3 * sin(i * 1.7); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore(); }
