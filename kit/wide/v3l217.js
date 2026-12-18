// kit/wide/v3l217.js (W1a 2026-12-17): s217 "What If You Got Bitten on the Toilet", from spec-skeleton.js (U1).
// Real look (guyE in blue pajamas). Library sets: bath_s / bath_w / bath_m (the toilet drawn SEAT UP over the plate's closed lid), clinic_a / b / c, bed_teen_b, street_a (police),
// living_b_day / living_w_day (the neighbor). Boards in kit/lib/boards217.js. Every cut hangs on a word time (cloud take, exact words).
import { S0, ss, cl, lerp, glow, pt, layer, regPlate, clinicSeat, standOn, fitText, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf } from './people.js';
import * as BX from '../lib/boards217.js';
const ANG = ['bath_s', 'clinic_a', 'bed_teen_b', 'bath_w', 'bath_m', 'street_a', 'living_b_day', 'clinic_b', 'clinic_c', 'living_w_day'];
const X = await S0('s217-python-toilet', ANG);
const { sin, cos, max, min, PI, abs, atan2 } = Math;
CAST.me = { ...REAL_CAST.guyE, kind: 'tee', top: '#3A8AE8', pants: '#2A5AB8' };
CAST.nb = { ...REAL_CAST.guyB };
CAST.xp = { ...REAL_CAST.girlD, kind: 'tee', top: '#3AA84A', pants: '#4A5A3A' };
CAST.cop = { ...REAL_CAST.guyA, kind: 'shirt', top: '#1E2A5A', pants: '#1E2A5A' };
CAST.doc = { ...REAL_CAST.docA }; CAST.nurse = { ...REAL_CAST.nurseA };
// acts
ACTIONS.sleepy217 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: o.seated, dangle: o.dangle, ex: o.ex || 'tired' }); P.head += 0.1 * max(0, sin(t * 2.4)) - 0.03; P.lean += 0.03 * sin(t * 1.2); return P; };
ACTIONS.startle217 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, ex: 'tired' }), at = o.at ?? 99, S = shoulderOf(P), k = ss((t - at) / 0.3), j = 2 * sin(t * 40) * k * (1 - ss((t - at - 0.4) / 0.4));
  P.head += lerp(0.22 * max(0, sin(t * 3.4)) - 0.05, -0.1, k); P.lean += lerp(0.04 * sin(t * 1.7), -0.08, k);
  reach(P, 'F', [S[0] + lerp(24, 26, k), S[1] + lerp(30 + 5 * sin(t * 9), 8, k) + j], 0); reach(P, 'B', [S[0] + lerp(14, 18, k), S[1] + lerp(42, 14, k) - j], 0);
  P.hF = 'grip'; P.hB = k > 0.5 ? 'open' : P.hB; if (k > 0.2) { P.ex = 'shocked'; P.mouth = 0.6 * k; } return P; };
ACTIONS.aim217 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'curious' }), S = shoulderOf(P), k = ss((t - (o.at ?? 0.2)) / 0.35); reach(P, 'F', [S[0] + lerp(16, 32, k), S[1] + lerp(44, 26, k) + 2 * sin(t * 5)], 0); P.hF = 'grip'; P.lean += 0.06 * k; P.head += 0.08 * k; return P; };
ACTIONS.pull217 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'curious' }), S = shoulderOf(P), k = ss((t - (o.at ?? 0)) / 0.4), tug = 5 * max(0, sin(t * 7)) * k;
  reach(P, 'F', [S[0] + lerp(24, 32, k), S[1] + lerp(36, 4, k) - tug], 0); reach(P, 'B', [S[0] + lerp(18, 22, k), S[1] + lerp(40, 22, k) - tug], 0); P.hF = 'grip'; P.hB = 'grip'; P.lean -= 0.05 * k; return P; };
ACTIONS.pet217 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'happy' }), S = shoulderOf(P); reach(P, 'F', [S[0] + 14 + 4 * sin(t * 3), S[1] + 32], 0); reach(P, 'B', [S[0] + 6, S[1] + 36], 0); P.hF = 'grip'; return P; };
ACTIONS.reachTo217 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1, ex: o.ex || 'curious' }), S = shoulderOf(P), k = ss((t - (o.at ?? 0)) / 0.35), tg = o.tgt || [S[0] + 50, S[1] + 40];
  reach(P, 'F', [lerp(S[0] + 22, tg[0], k) + 3 * sin(t * 9) * k, lerp(S[1] + 44, tg[1], k)], 0); P.hF = 'grip'; return P; };
ACTIONS.wince217 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1, ex: 'tired' }); if (t > (o.at ?? 99)) { P.ex = 'pain'; P.head -= 0.08 * ss((t - o.at) / 0.15); } return P; };
export default function spec() {
  const { w } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1, dangle = 0) => { const oo = { seated: 1, ...(dangle ? { dangle: 1 } : {}), ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  // ---- word times ----
  const tGot = w(1, 'got') - 0.05, tBitten = w(1, 'bitten'), tHere = w(1, "Here's") - 0.05, tAt = w(2, 'At') - 0.05, tSix = w(2, 'six'), tHe2 = w(2, 'he') - 0.05, tAnd2 = w(2, 'and') - 0.05, tBite = w(2, 'bite');
  const tHe3 = w(3, 'He') - 0.05, tAnd3 = w(3, 'and') - 0.05, tCurled = w(3, 'curled') - 0.05, tThe4 = w(4, 'The') - 0.05, tAnd4 = w(4, 'and') - 0.05, tDrags = w(4, 'drags');
  const tIts = w(5, "It's") - 0.05, tAnd5 = w(5, 'and') - 0.05, tPy = w(6, 'Pythons') - 0.05, tSo = w(6, 'so') - 0.05, tClean = w(6, 'clean'), tThen = w(7, 'Then') - 0.05, tHas = w(7, 'has') - 0.05;
  const tNow = w(8, 'Now') - 0.05, tFlash = w(8, 'flashlight') - 0.05, tEvery = w(8, 'every') - 0.05;
  // ---- the toilet, seat up (bath_s / bath_w), drawn on the plate under the people ----
  const BS = 'bath_s', BW = 'bath_w', BM = 'bath_m', lidS = pt(BS, 'lid'), lidW = pt(BW, 'lid');
  const q1 = seated(BS, 'loHip', 'me', 'sleepy217', {}, -1), p1 = q1.p, z1 = X.headZ(p1, 400), r1 = p1.r, sc8 = [lidS[0] + 0.1 * r1, lidS[1]];
  // ---------- V1 frame 0: on the toilet half asleep, nodding; on 'bitten' he jolts, eyes huge, CHOMP (bath_s) ----------
  const ST = { at: tBitten - 0.05 + 1 }, chomp = (g, tl, v, t) => { const k = ss((t - tBitten + 0.05) / 0.1), e = 1 - ss((t - tBitten - 0.5) / 0.3); if (k <= 0 || e <= 0) return; const x = sc8[0] + 0.9 * r1, y = sc8[1] - 1.2 * r1, s = r1 / 110;
    g.save(); g.globalAlpha = e; g.translate(x, y); g.rotate(-0.12); g.scale(s * (0.7 + 0.35 * k), s * (0.7 + 0.35 * k)); g.fillStyle = INK; g.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI, r = i % 2 ? 120 : 190; g.lineTo(cos(a) * r, sin(a) * r * 0.62); } g.closePath(); g.fill();
    g.fillStyle = '#FFE14A'; g.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI, r = i % 2 ? 104 : 170; g.lineTo(cos(a) * r, sin(a) * r * 0.58); } g.closePath(); g.fill(); fitText(g, 'CHOMP!', 0, 0, 210, 76, { col: '#E8302A' }); g.restore(); };
  const phone = (g, tl, v, t) => { const h = X.jointAt(p1, 'startle217', t + 1, ST, 'CF'), s = r1 / 90; g.save(); g.translate(h[0] + 4 * s * p1.f, h[1] - 18 * s); g.rotate(-0.2 * p1.f); g.fillStyle = INK; g.beginPath(); g.roundRect(-16 * s, -30 * s, 32 * s, 60 * s, 6 * s); g.fill();
    g.fillStyle = '#6AC8FF'; g.fillRect(-12 * s, -25 * s, 24 * s, 48 * s); g.fillStyle = 'rgba(255,255,255,0.7)'; for (let i = 0; i < 4; i++) g.fillRect(-9 * s, (-22 + ((i * 12 + t * 40) % 44)) * s, 18 * s, 5 * s); g.restore(); };
  X.shot(BS, 0, tHere, { label: '1 he sits on the toilet, half asleep (CHOMP)', cam: X.KC(0, [[0, p1.hx - 0.2 * r1, p1.hy + 1.6 * r1, z1 * 0.97], [tBitten, p1.hx - 0.2 * r1, p1.hy + 1.5 * r1, z1 * 1.04], [tHere, p1.hx - 0.1 * r1, p1.hy + 1.4 * r1, z1 * 1.1]]),
    people: [X.who('me', p1, [[-1, 'startle217', ST]])], fore: [phone, chomp] });
  X.shake(tBitten, 10, 0.35);
  // ---------- V3 here's what happened: flash-forward, he winces on the exam table (clinic_a) ----------
  const CA = 'clinic_a', q3 = seated(CA, 'patHip', 'me', 'wince217', { at: 0.2 }, 1, 1), p3 = q3.p, z3 = X.headZ(p3, 400);
  X.whip(tHere, { dx: 150 });
  X.shot(CA, tHere, tAt, { label: '3 flash-forward: he winces at the clinic', cam: X.KC(tHere, [[tHere, p3.hx - 0.5 * p3.r, p3.hy + 1.8 * p3.r, z3 * 0.96], [tAt, p3.hx - 0.6 * p3.r, p3.hy + 1.7 * p3.r, z3 * 1.04]]),
    people: [X.who('me', p3, [[tHere - 0.3, 'wince217', q3.o]])] });
  // ---------- V4 at six a.m.: in bed, the alarm says 6:00 (bed_teen_b) ----------
  const BB = 'bed_teen_b', LW = { ex: 'tired' }, pB = X.place(BB, 'lieHead', 'me', 'lieAwake', LW, 0.25, 1), zB = X.headZ(pB, 420), ck = [pB.hx + 2.2 * pB.r, pB.hy - 0.6 * pB.r];
  const alarm = (g, tl, v, t) => { const s = pB.r / 60, k = ss((t - tSix + 0.1) / 0.2), b = 0.5 + 0.5 * sin(t * 18); g.save(); g.translate(ck[0], ck[1]); g.rotate(0.04 * sin(t * 30) * k);
    g.fillStyle = INK; g.beginPath(); g.roundRect(-78 * s, -46 * s, 156 * s, 92 * s, 16 * s); g.fill(); g.fillStyle = '#2A2A34'; g.beginPath(); g.roundRect(-70 * s, -38 * s, 140 * s, 76 * s, 12 * s); g.fill();
    fitText(g, '6:00', 0, 0, 124 * s, 60 * s, { col: k > 0 && b > 0.3 ? '#FF4A3A' : '#8A2A2A', font: '700 {px}px "Courier New", monospace' }); g.restore(); if (k > 0) glow(g, ck[0], ck[1], 120 * s, 'rgba(255,60,50,0.8)', 0.5 * b); };
  X.whip(tAt, { dx: -150 });
  X.shot(BB, tAt, tHe2, { label: '4 at six a.m. (the alarm, he wakes)', cam: X.KC(tAt, [[tAt, pB.hx + 0.9 * pB.r, pB.hy + 0.6 * pB.r, zB * 0.96], [tHe2, pB.hx + 0.9 * pB.r, pB.hy + 0.5 * pB.r, zB * 1.04]]),
    people: [{ ...X.who('me', pB, [[tAt - 1, 'lieAwake', LW]], { clipBelow: pB.hy + pB.r * 0.95 }), front: true }], fore: [layer(BB, 'blanket'), alarm] });
  X.key(tAt, tHe2, 'clock6', () => { const s = pB.r / 60; return [ck[0] - 80 * s, ck[1] - 48 * s, ck[0] + 80 * s, ck[1] + 48 * s]; });
  // ---------- V5 he sits down half asleep: the bathroom wide, on the toilet (bath_w) ----------
  const q5 = seated(BW, 'loHip', 'me', 'sleepy217', {}, -1), p5 = q5.p, z5 = X.headZ(p5, 300);
  X.whip(tHe2, { dx: 150 });
  X.shot(BW, tHe2, tAnd2, { label: '5 he sits down half asleep (wide)', cam: X.KC(tHe2, [[tHe2, p5.hx - 1.4 * p5.r, p5.hy + 2.2 * p5.r, z5 * 0.97], [tAnd2, p5.hx - 1.3 * p5.r, p5.hy + 2.1 * p5.r, z5 * 1.04]]),
    people: [X.who('me', p5, [[tHe2 - 1, 'sleepy217', q5.o]])] });
  // ---------- V6 [board] and feels a sharp bite ----------
  X.whip(tAnd2, { zoom: 0.16 });
  X.board(BX.bowlBoard, tAnd2, tHe3, { label: '6 board: the bowl', bg: '#1A5AA8', o: { biteAt: tBite - tAnd2 } });
  // ---------- V7 he jumps up: backed against the sink, terrified (bath_m) ----------
  const pM = standOn(X, BM, 'mir', 'me', 'recoil', {}, 1), zM = X.headZ(pM, 400);
  X.whip(tHe3, { dx: -150 });
  X.shot(BM, tHe3, tAnd3, { label: '7 he jumps up (backed to the sink)', cam: X.KC(tHe3, [[tHe3, pM.hx + 0.4 * pM.r, pM.hy + 1.1 * pM.r, zM * 0.95], [tAnd3, pM.hx + 0.4 * pM.r, pM.hy + 1.0 * pM.r, zM * 1.04]]),
    people: [X.who('me', pM, [[tHe3 - 0.05, 'recoil', {}]], { clipBelow: pt(BM, 'counter')[1] + 40 })], fore: [layer(BM, 'vanity')] });
  // ---------- V8 and sees a five-foot python curled in the bowl: the toilet insert, the python rises (bath_s, nobody) ----------
  const z8 = 1080 / (5.2 * r1);
  const pyS = (g, tl, v, t) => { const k = ss((t - tAnd3) / 0.5), hx = sc8[0] - 0.6 * r1 + 0.25 * r1 * sin(t * 2.2), hy = sc8[1] - lerp(0.2, 1.9, k) * r1;
    g.save(); g.beginPath(); g.ellipse(sc8[0] - 0.08 * r1, sc8[1] + 0.03 * r1, 1.2 * r1, 0.28 * r1, 0, 0, 7); g.clip(); BX.snake(g, [[sc8[0] - r1, sc8[1]], [sc8[0], sc8[1] + 0.15 * r1], [sc8[0] + r1, sc8[1]], [sc8[0], sc8[1] - 0.1 * r1]], 0.34 * r1, t, { head: false }); g.restore();
    BX.snake(g, [[sc8[0] + 0.3 * r1, sc8[1] + 0.05 * r1], [sc8[0] + 0.1 * r1, sc8[1] - 0.6 * r1], [hx + 0.3 * r1, hy + 0.5 * r1], [hx, hy]], 0.36 * r1, t); };
  X.whip(tAnd3, { dx: 150 });
  X.shot(BS, tAnd3, tCurled, { label: '8 a python curled in the bowl (insert)', cam: X.KC(tAnd3, [[tAnd3, sc8[0], sc8[1] - 0.8 * r1, z8 * 0.92], [tCurled, sc8[0], sc8[1] - 0.9 * r1, z8 * 1.0]]), fore: [pyS] });
  X.key(tAnd3, tCurled, 'python', () => [sc8[0] - 1.3 * r1, sc8[1] - 2.3 * r1, sc8[0] + 1.3 * r1, sc8[1] + 0.4 * r1]);
  // ---------- V9 [board] five feet of python coiled in the bowl ----------
  X.whip(tCurled, { zoom: 0.16 });
  X.board(BX.coilBoard, tCurled, tThe4, { label: '9 board: five feet coiled in the bowl', bg: '#2AC8C0' });
  // ---------- V10 the police show up: a cop behind the car hood, the light bar flashing (street_a) ----------
  const SA = 'street_a', pC = standOn(X, SA, 'hood', 'cop', 'point', {}, -1), zC = X.headZ(pC, 400), roof = pt(SA, 'carRoof');
  X.whip(tThe4, { dx: -150 });
  X.shot(SA, tThe4, tAnd4, { label: '10 the police show up', cam: X.KC(tThe4, [[tThe4, pC.hx - 0.4 * pC.r, pC.hy + 1.3 * pC.r, zC * 0.96], [tAnd4, pC.hx - 0.4 * pC.r, pC.hy + 1.2 * pC.r, zC * 1.04]]),
    people: [X.who('cop', pC, [[tThe4 - 0.2, 'point', {}]])], fore: [layer(SA, 'car'), (g, tl, v, t) => BX.lightBar(g, roof[0], roof[1] - 0.2 * pC.r, pC.r / 70, t)] });
  X.tops(tThe4, tAnd4, [(g, tl, v, t) => { const D = X.jointAt(pC, 'point', t - tThe4 + 0.2, {}, 'Hd'); BX.copCap(g, D[0], D[1], pC.rh || pC.r, pC.f); }]);
  // ---------- V11 a snake expert drags it out: she pulls the long python up out of the bowl (bath_s) ----------
  const pX = X.place(BS, 'loHead', 'xp', 'pull217', { at: 0.3 }, 0.25, -1), dX = [1.9 * r1, -1.1 * r1]; pX.x += dX[0]; pX.hx += dX[0]; pX.y += dX[1]; pX.hy += dX[1];
  const PO = { at: tDrags - tAnd4 - 0.3 }, zX = X.headZ(pX, 380), hands = (t) => [X.jointAt(pX, 'pull217', t - tAnd4, PO, 'CF'), X.jointAt(pX, 'pull217', t - tAnd4, PO, 'CB')];
  const pyPull = (g, tl, v, t) => { const [F, B] = hands(t), k = ss((t - tDrags + 0.3) / 0.5), m = [(F[0] + B[0]) / 2, (F[1] + B[1]) / 2];
    BX.snake(g, [[sc8[0], sc8[1] + 0.05 * r1], [sc8[0] + 0.2 * r1, sc8[1] - 0.5 * r1 - 0.6 * r1 * k], [B[0], B[1]], [m[0], m[1] - 0.2 * r1], [F[0], F[1]], [F[0] - 0.7 * r1, F[1] + 0.9 * r1 + 0.2 * r1 * sin(t * 4)]], 0.3 * r1, t); };
  X.whip(tAnd4, { dx: 150 });
  X.shot(BS, tAnd4, tIts, { label: '11 a snake expert drags it out', cam: X.KC(tAnd4, [[tAnd4, (pX.hx + sc8[0]) / 2, pX.hy + 1.6 * r1, zX * 0.95], [tIts, (pX.hx + sc8[0]) / 2, pX.hy + 1.5 * r1, zX * 1.03]]),
    people: [X.who('xp', pX, [[tAnd4, 'pull217', PO]], { clipBelow: pX.hy + 4.2 * r1 })], fore: [pyPull] });
  // ---------- V12 it's the neighbor's pet: the neighbor, the python over his shoulders (living_b_day) ----------
  const LB = 'living_b_day', pN = standOn(X, LB, 'behind', 'nb', 'pet217', {}, 1), zN = X.headZ(pN, 400), hipN = X.jointAt(pN, 'pet217', 0, {}, 'H')[1] + 0.3 * pN.r;
  const drape = (p, t0) => (g, tl, v, t) => { const J = (n) => X.jointAt(p, 'pet217', t - t0, {}, n), F = J('CF'), B = J('CB'), S = J('S'), D = J('Hd'), r = p.r;
    BX.snake(g, [[B[0] - 0.4 * r * p.f, B[1] + 0.8 * r], [B[0], B[1]], [S[0] - 0.9 * r * p.f, S[1] + 0.1 * r], [D[0], D[1] + 1.25 * r], [S[0] + 0.7 * r * p.f, S[1] + 0.2 * r], [F[0], F[1]], [F[0] + 0.6 * r * p.f, F[1] - 0.5 * r + 0.15 * r * sin(t * 2)]], 0.3 * r, t); };
  X.whip(tIts, { dx: -150 });
  X.shot(LB, tIts, tAnd5, { label: "12 it's the neighbor's pet", cam: X.KC(tIts, [[tIts, pN.hx + 0.3 * pN.r, pN.hy + 1.3 * pN.r, zN * 0.96], [tAnd5, pN.hx + 0.3 * pN.r, pN.hy + 1.2 * pN.r, zN * 1.04]]),
    people: [X.who('nb', pN, [[tIts - 0.5, 'pet217', {}]], { clipBelow: hipN })], fore: [layer(LB, 'couch'), drape(pN, tIts - 0.5)] });
  // ---------- V13 [board] it came up through the pipes ----------
  X.whip(tAnd5, { zoom: 0.16 });
  X.board(BX.pipesBoard, tAnd5, tPy, { label: '13 board: through the pipes', bg: '#F2B26A' });
  // ---------- V14 pythons have no venom: the doctor shows the NO VENOM chart (clinic_b) ----------
  const CB = 'clinic_b', HS = { prop: 'mint', at: 0.2 }, qD = seated(CB, 'docHip', 'doc', 'holdShow', HS, -1, 1), pD = qD.p, zD = X.headZ(pD, 400);
  const chartAt = (t) => { const h = X.jointAt(pD, 'holdShow', t - tPy + 0.2, HS, 'CF'); return [h[0] - 0.2 * pD.r, h[1] - 0.6 * pD.r]; };
  X.whip(tPy, { dx: 150 });
  X.shot(CB, tPy, tSo, { label: '14 pythons have no venom (the doctor, the chart)', cam: X.KC(tPy, [[tPy, pD.hx - 0.8 * pD.r, pD.hy + 1.4 * pD.r, zD * 0.96], [tSo, pD.hx - 0.8 * pD.r, pD.hy + 1.3 * pD.r, zD * 1.04]]),
    people: [X.who('doc', pD, [[tPy - 0.2, 'holdShow', HS]])], fore: [(g, tl, v, t) => { const c = chartAt(t); BX.clipboard(g, c[0], c[1], pD.r / 95, t); }] });
  X.key(tPy, tSo, 'chart', (t) => { const c = chartAt(t), s = pD.r / 95; return [c[0] - 112 * s, c[1] - 165 * s, c[0] + 112 * s, c[1] + 152 * s]; });
  // ---------- V15 at the hospital they just clean his bite: the nurse dabs his leg with a swab, he winces (clinic_c two-shot) ----------
  const CC = 'clinic_c', qP = seated(CC, 'patHip', 'me', 'wince217', { at: tClean - tSo + 0.1 }, 1, 1), qN = seated(CC, 'docHip', 'nurse', 'reachTo217', { at: 0.3 }, -1, 1), pP = qP.p, pNu = qN.p;
  const knee = X.jointAt(pP, 'wince217', 0, qP.o, 'KF'); qN.o.tgt = [(knee[0] - pNu.x) / (pNu.sc * pNu.f), (knee[1] - pNu.y) / pNu.sc];
  const zCC = min(X.headZ(pP, 320), 1080 / (abs(pNu.hx - pP.hx) + 3.2 * pP.r)), cxC = (pP.hx + pNu.hx) / 2, cyC = (pP.hy + pNu.hy) / 2 + 1.2 * pP.r;
  const swab = (g, tl, v, t) => { const h = X.jointAt(pNu, 'reachTo217', t - tSo + 0.3, qN.o, 'CF'), r = pNu.r, d = -pNu.f; g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.12 * r; g.beginPath(); g.moveTo(h[0], h[1]); g.lineTo(h[0] - d * 0.55 * r, h[1] - 0.1 * r); g.stroke(); g.strokeStyle = '#F4F4F8'; g.lineWidth = 0.06 * r; g.stroke();
    g.fillStyle = INK; g.beginPath(); g.arc(h[0] - d * 0.6 * r, h[1] - 0.11 * r, 0.12 * r, 0, 7); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(h[0] - d * 0.6 * r, h[1] - 0.11 * r, 0.09 * r, 0, 7); g.fill(); g.restore(); };
  X.whip(tSo, { dx: -150 });
  X.shot(CC, tSo, tThen, { label: '15 at the hospital they clean his bite', cam: X.KC(tSo, [[tSo, cxC, cyC, zCC * 0.96], [tThen, cxC, cyC - 0.1 * pP.r, zCC * 1.04]]),
    people: [X.who('me', pP, [[tSo - 0.5, 'wince217', qP.o]]), X.who('nurse', pNu, [[tSo - 0.3, 'reachTo217', qN.o]])], fore: [swab] });
  // ---------- V16 then he finds out: the neighbor proud with the python, him shocked (living_w_day) ----------
  const LWD = 'living_w_day', pH = standOn(X, LWD, 'stand', 'me', 'recoil', {}, -1), pN2 = standOn(X, LWD, 'behind', 'nb', 'pet217', {}, 1), zW = min(X.headZ(pH, 340), 1080 / (abs(pH.hx - pN2.hx) + 2.8 * pH.r));
  X.whip(tThen, { dx: 150 });
  X.shot(LWD, tThen, tHas, { label: '16 he finds out (the neighbor, proud)', cam: X.KC(tThen, [[tThen, (pH.hx + pN2.hx) / 2, (pH.hy + pN2.hy) / 2 + 1.6 * pH.r, zW * 0.97], [tHas, (pH.hx + pN2.hx) / 2, (pH.hy + pN2.hy) / 2 + 1.5 * pH.r, zW * 1.04]]),
    people: [X.who('nb', pN2, [[tThen - 0.5, 'pet217', {}]]), X.who('me', pH, [[tThen + 0.3, 'recoil', {}]])], fore: [drape(pN2, tThen - 0.5)] });
  // ---------- V17 [board] ten more snakes ----------
  X.whip(tHas, { zoom: 0.16 });
  X.board(BX.tanksBoard, tHas, tNow, { label: '17 board: ten more snakes', bg: '#4A2A7A' });
  // ---------- V18 now he checks the bowl with a flashlight (bath_w) ----------
  const pF = standOn(X, BW, 'mid', 'me', 'aim217', {}, 1), zF = X.headZ(pF, 320);
  X.whip(tNow, { dx: -150 });
  X.shot(BW, tNow, tFlash, { label: '18 now he checks the bowl with a flashlight', cam: X.KC(tNow, [[tNow, pF.hx + 1.2 * pF.r, pF.hy + 1.9 * pF.r, zF * 0.96], [tFlash, pF.hx + 1.3 * pF.r, pF.hy + 1.8 * pF.r, zF * 1.04]]),
    people: [X.who('me', pF, [[tNow - 0.3, 'aim217', {}]])], fore: [(g, tl, v, t) => { const h = X.jointAt(pF, 'aim217', t - tNow + 0.3, {}, 'CF'), a = atan2(lidW[1] - h[1], lidW[0] - h[0]); BX.flashlight(g, h[0], h[1], pF.r / 110, a, true, t); }] });
  // ---------- V19 every time: the beam into the empty bowl (bath_s insert) ----------
  X.whip(tFlash, { dx: 150 });
  X.shot(BS, tFlash, tEvery, { label: '19 the beam into the bowl (insert)', cam: X.KC(tFlash, [[tFlash, sc8[0], sc8[1] - 0.6 * r1, z8 * 0.98], [tEvery, sc8[0], sc8[1] - 0.6 * r1, z8 * 1.05]]),
    fore: [(g, tl, v, t) => { BX.flashlight(g, sc8[0] + 2.0 * r1, sc8[1] - 1.6 * r1, r1 / 90, 2.45, true, t); glow(g, sc8[0], sc8[1], 1.0 * r1, 'rgba(255,250,200,0.9)', 0.6); }] });
  // ---------- V20 THE GAG: even on airplanes ----------
  X.board(BX.planeBoard, tEvery, END, { label: 'gag: even on airplanes', diagram: false, bg: '#DCE4EE', o: { skin: CAST.me.skin }, cam: X.KC(tEvery, [[tEvery, 540, 1000, 1.0], [END, 540, 960, 1.08]], false) });
  // ---------- plates ----------
  regPlate(BS, (g, tl, v, so, t) => { (SE[BS] || []).forEach((f) => f()); if (t > tAnd3 - 0.1) BX.toiletOpen(g, sc8, 2.0 * r1, 0.5 * r1); });
  regPlate(BW, (g, tl, v, so, t) => { (SE[BW] || []).forEach((f) => f()); if (t > tNow - 0.1) BX.toiletOpen(g, [lidW[0], lidW[1]], 1.5 * p5.r, 0.38 * p5.r); });
  for (const a of [CA, CB, CC]) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  for (const a of [BB, BM, SA, LB, LWD]) regPlate(a);
  // ---------- captions + sound ----------
  X.caps({ em: ['toilet', 'bitten', 'six', 'asleep', 'bite', 'jumps', 'python', 'bowl', 'police', 'expert', 'neighbor', 'pipes', 'venom', 'hospital', 'ten', 'snakes', 'flashlight', 'airplanes'], yAt: () => 1400 });
  X.sf(tBitten - 0.03, 'lowhit', -8); X.sf(tBitten + 0.05, 'pop', -12);
  X.sf(tSix, 'beep', -13); X.sf(tSix + 0.3, 'beep', -13); X.sf(tBite + 0.02, 'lowhit', -8); X.sf(tHe3, 'thump', -10); X.sf(tAnd3 + 0.3, 'strain', -16);
  X.sf(tThe4 - 0.1, 'whoosh', -11); X.sf(tThe4 + 0.1, 'beep', -16); X.sf(tDrags, 'strain', -14); X.sf(tAnd5 - 0.1, 'whoosh', -12); X.sf(tSo + 0.2, 'ding', -16);
  X.sf(tHas, 'pop', -14); X.sf(tNow - 0.1, 'whoosh', -11); X.sf(tFlash + 0.1, 'tick', -14); X.sf(tEvery, 'lowhit', -9);
  return X.done({ music: { t0: 0, t1: tEvery }, beds: [[0, tGot, 'room'], [tPy, tThen, 'ward']] });
}
