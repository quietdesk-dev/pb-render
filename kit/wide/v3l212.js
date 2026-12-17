// kit/wide/v3l212.js (s212 "What If You Ate a Spoonful of Wasabi", B4 night build 2026-12-17). Shot list: Videos\Powerbound\shorts-v3\READY-1217\s212-SHOTLIST.md (v2 re-tally).
// Real-people look (real.js). Library sets only: yard (dusk), er2, kitchen2, car (night), clinic (_b), + 3 boards (avocado, chest weight, echo). Every cut hangs on a word of the cloud take.
// THE BRIDE RULE: before w(9,'Oh') she wears a coral jacket over a plum top (brideCoat / brideHot): no white, no veil, no groom. The white top + veil + groom exist only in the last shot.
import { S0, ss, cl, lerp, glow, contact, pt, ppm, layer, regPlate, quad, onQuad, clockFace, clockHands, clinicSeat, carRider, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { addProp } from '../lib/acts.js';
import * as B from '../lib/boards212.js';
const ANG = ['yard_a_dusk', 'er2_c', 'kitchen2_i', 'yard_w_dusk', 'kitchen2_b', 'car_ps_night', 'er2_a', 'clinic_b_b', 'clinic_a_b', 'yard_c_dusk'];
const X = await S0('s212-wasabi-broken-heart', ANG);
const { sin, cos, max, min, PI, abs, hypot } = Math;
// ---------- cast (spec-local) ----------
CAST.brideCoat = { ...REAL_CAST.girlA, skin: '#EDBA94', kind: 'jacket', top: '#F0603A', inner: '#7A2A6A', pants: '#4A2A5A' };
CAST.brideHot = { ...CAST.brideCoat, skin: '#F2967E' };
CAST.brideW = { ...CAST.brideCoat, kind: 'tee', top: '#FBFBFF', pants: '#FBFBFF' };
CAST.groom = { ...REAL_CAST.guyB, kind: 'blazer', top: '#23284A', inner: '#F4F2EC', pants: '#23284A' };
CAST.guest1 = { ...REAL_CAST.girlC }; CAST.guest2 = { ...REAL_CAST.guyC };
// ---------- the big green spoonful (real size, like forkPasta) ----------
addProp('spoonWasabi', 11, 'w', { rot: -2.3, use: [6, 0], band: 2, draw(g, o = {}) { g.lineCap = 'round'; g.strokeStyle = '#120e18'; g.lineWidth = 1.7; g.beginPath(); g.moveTo(-9, 0); g.lineTo(3.6, 0); g.stroke(); g.strokeStyle = '#D8DEE6'; g.lineWidth = 1.0; g.stroke();
  g.fillStyle = '#D8DEE6'; g.beginPath(); g.ellipse(6.2, 0, 2.9, 2.0, 0, 0, 7); g.fill(); g.lineWidth = 0.4; g.strokeStyle = '#120e18'; g.stroke();
  const k = o.bite ? 0.55 : 1; g.fillStyle = '#7CC63A'; g.beginPath(); g.ellipse(6.4, -1.3 * k, 3.0, 2.4 * k, 0, 0, 7); g.fill(); g.lineWidth = 0.35; g.stroke(); g.fillStyle = '#B8EE6A'; g.beginPath(); g.ellipse(5.8, -2.2 * k, 1.0, 0.6 * k, -0.3, 0, 7); g.fill(); } });
// ---------- one-act moves (no arm-angle blends) ----------
ACTIONS.shock212 = (t, o = {}) => { const P = ACTIONS.shocked(t, o), hop = max(0, sin(cl(t / 0.35) * PI)); P.ry += 10 * hop; return P; };   // eyes snap wide, no hop (she is seated)
ACTIONS.fan212 = (t, o = {}) => { const P = ACTIONS.wave(t, o); P.ex = 'pain'; P.mouth = 0.65 + 0.1 * sin(t * 9); return P; };                // fans her burning mouth
ACTIONS.brideHold212 = (t, o = {}) => { const P = ACTIONS.hold(t, o); P.ex = 'grin'; P.mouth = 0.45; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const fit = (pts, padX, padY, zMax) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x0 = min(...xs), x1 = max(...xs), y0 = min(...ys), y1 = max(...ys), z = min(zMax, 1080 / (x1 - x0 + 2 * padX), 1920 / (y1 - y0 + 2 * padY)); return [(x0 + x1) / 2, (y0 + y1) / 2, z]; };
  const qc = (Q) => [(Q[0][0] + Q[2][0]) / 2, (Q[0][1] + Q[2][1]) / 2];
  const lower = (ang, key, who, act, o, f, hyT) => { const p0 = X.place(ang, key, who, act, o, 0.25, f); return X.place(ang, [p0.hx, hyT(p0), ppm(ang, key)], who, act, o, 0.25, f); };
  const headAt = (p, act, t0, o) => (t) => X.jointAt(p, act, t - t0, o, 'Hd');
  // word times (cloud take, exact)
  const tAnd = w(1, 'and'), tBroke = w(1, 'broke'), tHere = w(1, "here's"), tL2 = L0(2), tScoop = w(2, 'scoops'), tOf = w(2, 'of'), tIts = w(3, "it's"), tHer = w(3, 'her'), tL4 = L0(4), tPres = w(4, 'pressure'), tCrush = w(4, 'crushes');
  const tHours = w(5, 'hours'), tShe = w(6, 'she'), tA = w(7, 'a'), tHeart = w(7, 'heart'), tPuff = w(7, 'puffed'), tDoc = w(8, 'doctors'), tBroken = w(8, 'broken'), tHer9 = w(9, 'her'), tMonth = w(9, 'month'), tOh = w(9, 'oh');
  // ---------- V1 0-and: frame 0 at the gingham table, the big green spoonful already going into her mouth ----------
  const Y = 'yard_a_dusk', tbY = pt(Y, 'tableTop')[1], E1 = { prop: 'spoonWasabi', bites: 1 }, p1 = X.place(Y, 'tblHead', 'brideCoat', 'eat', E1, 0.25, 1), z1 = X.headZ(p1, 420);
  X.shot(Y, 0, tAnd, { label: '1 she eats a big green spoonful', cam: X.KC(0, [[0, p1.hx + 0.2 * p1.r, p1.hy + 80 / z1, z1 * 0.97], [tAnd, p1.hx + 0.1 * p1.r, p1.hy + 70 / z1, z1 * 1.04]]),
    people: [X.who('me', p1, [[-0.55, 'eat', E1]], { clipBelow: tbY })], fore: [layer(Y, 'patio')] });
  // ---------- V2 and-L2: the ER: her head on the pillow, the monitor heart CRACKS on "broke"; Here's why: the purple rewind ----------
  const EC = 'er2_c', pE = X.place(EC, 'head', 'brideCoat', 'sleepHead', { at: 0.3 }, 0.25, 1), QE = quad(EC, 'monitor'), mE = qc(QE), zE = min(X.headZ(pE, 380), 740 / (pE.hy - mE[1] + 0.6 * pE.r)), cxE = (pE.hx + mE[0]) / 2, cyE = pE.hy + 70 / zE;
  X.whip(tAnd, { zoom: 0.16 });
  X.shot(EC, tAnd, tL2, { label: '2 it broke her heart (ER), 3 here is why (rewind)', cam: X.KC(tAnd, [[tAnd, cxE, cyE, zE * 0.98], [tHere, cxE, cyE - 10, zE * 1.02], [tL2, cxE, cyE - 20, zE * 1.1]]),
    people: [{ ...X.who('me', pE, [[tAnd - 1, 'sleepHead', { at: 0.3 }]], { clipBelow: pE.hy + pE.r * 0.95 }), front: true }], fore: [layer(EC, 'blanket'), layer(EC, 'rails')] });
  X.key(tAnd, tL2, 'monitor', () => [min(...QE.map((q) => q[0])), min(...QE.map((q) => q[1])), max(...QE.map((q) => q[0])), max(...QE.map((q) => q[1]))]);
  X.over.push((g, t) => { if (t < tHere - 0.1 || t >= tL2) return; const k = ss((t - tHere + 0.1) / 0.3); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(150,110,255,${0.4 * k})`; g.fillRect(0, 0, 1080, 1920); g.restore();
    g.save(); g.globalAlpha = k; g.translate(540, 330); const sc = 1 + 0.06 * sin(t * 9); g.scale(sc, sc); g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 10; for (const dx of [-70, 70]) { g.beginPath(); g.moveTo(dx + 80, -90); g.lineTo(dx - 70, 0); g.lineTo(dx + 80, 90); g.closePath(); g.fill(); g.stroke(); } g.restore(); });
  // ---------- V3 L2-of: the reception buffet: behind the island she scoops + shows a heaping spoon; the green bowl, sushi, flowers ----------
  const I = 'kitchen2_i', HS = { at: tScoop - tL2 + 0.25, prop: 'spoonWasabi' }, clipI = pt(I, 'islandBack')[1] - 4, pI = lower(I, 'islandHead', 'brideCoat', 'holdShow', HS, 1, (p) => clipI - 3.1 * p.r), bowl = pt(I, 'bowlI'), sB = 2.6 * pI.r / 224;
  const bowlTop = [bowl[0], bowl[1] - 50 * sB], [cxI, cyI, zI] = fit([[pI.hx, pI.hy - 1.2 * pI.r], [bowl[0], bowl[1] + 60 * sB]], 3.2 * pI.r, 1.4 * pI.r, X.headZ(pI, 400));
  X.whip(tL2, { dx: -150 });
  X.shot(I, tL2, tOf, { label: '4 at a wedding she scoops a big spoonful', cam: X.KC(tL2, [[tL2, cxI, cyI, zI * 0.97], [tOf - 0.45, cxI, cyI + 10, zI * 1.02], [tOf, bowlTop[0], bowlTop[1], zI * 1.9]]),
    people: [X.who('me', pI, [[tL2 - 0.2, 'holdShow', HS]], { clipBelow: clipI })],
    fore: [layer(I, 'island'), (g, tl, v, t) => { B.sushiPlate(g, bowl[0] - 3.4 * pI.r, bowl[1] + 4, sB * 0.9); B.wasabiBowl(g, bowl[0], bowl[1], sB, t); B.vase(g, bowl[0] + 3.3 * pI.r, bowl[1] + 2, sB * 0.85, t); }] });
  X.key(tL2, tOf - 0.45, 'bowl', () => [bowl[0] - 112 * sB, bowl[1] - 80 * sB, bowl[0] + 112 * sB, bowl[1] + 54 * sB]);
  X.portal({ t0: tOf - 0.35, t1: tOf, open: true, at: (t) => X.scr(t, bowlTop), fn: (t) => X.pic(B.avocadoBoard, t - tOf) });
  // ---------- V4 [board] what she thinks: avocado ----------
  X.board(B.avocadoBoard, tOf, tIts, { label: '5 board: what she thinks is avocado', bg: '#FFC46A', diagram: false, cam: X.KC(tOf, [[tOf, 540, 960, 1.0], [tIts, 560, 1000, 1.08]], false) });
  // ---------- V5 It's-Her: HARD CUT (the punch): back at the table, eyes snap wide, face flushed red ----------
  const p5 = X.place(Y, 'tblHead', 'brideHot', 'shock212', {}, 0.25, 1), z5 = X.headZ(p5, 340), h5 = headAt(p5, 'shock212', tIts - 0.05, {});
  X.shake(tIts + 0.03, 16);
  X.shot(Y, tIts, tHer, { label: "6 it's wasabi (hard cut: eyes wide, red)", cam: X.KC(tIts, [[tIts, p5.hx, p5.hy + 1.6 * p5.r, z5 * 1.0], [tHer, p5.hx, p5.hy + 1.5 * p5.r, z5 * 1.06]]),
    people: [X.who('me', p5, [[tIts - 0.05, 'shock212', {}]], { clipBelow: tbY })], fore: [layer(Y, 'patio'), (g, tl, v, t) => { const h = h5(t); B.steam(g, h[0], h[1], p5.r, t, ss((t - tIts - 0.15) / 0.3)); }] });
  // ---------- V6 Her-L4: detail insert (abrupt close): steam, tears, fanning her mouth ----------
  const F6 = {}, p6 = X.place(Y, 'tblHead', 'brideHot', 'fan212', F6, 0.25, 1), z6 = X.headZ(p6, 470), h6 = headAt(p6, 'fan212', tHer - 0.1, F6);
  X.shot(Y, tHer, tL4, { label: '7 her mouth is on fire, she is crying (close insert)', cam: X.KC(tHer, [[tHer, p6.hx - 0.3 * p6.r, p6.hy + 0.55 * p6.r, z6], [tL4, p6.hx - 0.3 * p6.r, p6.hy + 0.5 * p6.r, z6 * 1.05]]),
    people: [{ ...X.who('me', p6, [[tHer - 0.1, 'fan212', F6]], { clipBelow: tbY }), front: true }], fore: [layer(Y, 'patio'), (g, tl, v, t) => { const h = h6(t); B.steam(g, h[0], h[1], p6.r, t); }] });
  X.tops(tHer, tL4, [(g, a, b, t) => { const h = h6(t); B.tears(g, h[0], h[1], p6.rh, t, ss((t - tHer) / 0.3), p6.f); }]);
  // ---------- V7 L4-pressure: the yard WIDE (<= 1.5 s): minutes later, the guests chat by the garden, she presses a hand to her chest; push into her chest ----------
  const W = 'yard_w_dusk', C7 = { at: 0.35 }, p7 = standOn(X, W, 'lawn', 'brideCoat', 'clutch', C7, 1), g1 = X.place(W, 'bedHead', 'guest1', 'calmWatch', { ph: 0.3, talk: 1 }, 0.25, -1), bh = pt(W, 'bedHead');
  const g2 = X.place(W, [bh[0] + 2.6 * g1.r, bh[1] + 0.1 * g1.r, ppm(W, 'bedHead')], 'guest2', 'calmWatch', { ph: 0.8 }, 0.25, -1);
  const ch7 = X.jointAt(p7, 'clutch', 0.8, C7, 'S'), clipW = pt(W, 'bedTop')[1], [cxW, cyW, zW] = fit([[p7.hx, p7.hy - 1.3 * p7.r], [p7.hx, pt(W, 'lawnFeet')[1]], [g2.hx + 1.5 * g2.r, g2.hy]], 1.2 * p7.r, 1.6 * p7.r, 2.0);
  X.whip(tL4, { dx: 150 });
  X.shot(W, tL4, tPres, { label: '8 minutes later: a hand to her chest (yard wide)', cam: X.KC(tL4, [[tL4, cxW, cyW, zW], [tPres - 0.4, cxW - 10, cyW - 10, zW * 1.03], [tPres, ch7[0], ch7[1] + p7.r, zW * 1.5]]),
    people: [X.who('me', p7, [[tL4 - 0.1, 'clutch', C7]]), X.who('g1', g1, [[tL4 - 2, 'calmWatch', { ph: 0.3, talk: 1 }]], { clipBelow: clipW }), X.who('g2', g2, [[tL4 - 2, 'calmWatch', { ph: 0.8 }]], { clipBelow: clipW })], fore: [layer(W, 'bed')] });
  X.portal({ t0: tPres - 0.35, t1: tPres, open: true, at: (t) => X.scr(t, [ch7[0], ch7[1] + 0.8 * p7.r]), fn: (t) => X.pic(B.chestBoard, t - tPres) });
  // ---------- V8 [board] the heavy pressure crushes down on her chest (the weight on the heart) ----------
  X.board(B.chestBoard, tPres, tHours, { label: '9 board: a heavy pressure crushes her chest', bg: '#5A1A3A', o: {}, cam: X.KC(tPres, [[tPres, 540, 960, 1.0], [tCrush + 0.4, 540, 1000, 1.06], [tHours, 540, 1020, 1.1]], false) });
  // ---------- V9 Hours-She: pull out of the board onto her chest: the reception table, hours later (the wall clock spins), still clutching ----------
  const KB = 'kitchen2_b', C9 = { at: 0.05 }, p9 = X.place(KB, [0, 1.15, -1.18], 'brideCoat', 'clutch', C9, 0.25, 1), z9 = X.headZ(p9, 400), tb9 = X.proj(KB, [0, 0.78, -1.03])[1], ch9 = X.jointAt(p9, 'clutch', 0.6, C9, 'S');
  const ck9 = [p9.hx + 2.5 * p9.r, p9.hy - 1.9 * p9.r, 0], rk9 = 0.55 * p9.r, vz9 = X.proj(KB, [0.42, 0.8, -0.92]), pl9 = X.proj(KB, [-0.3, 0.8, -0.88]);
  X.portal({ t0: tHours, t1: tHours + 0.35, open: false, at: (t) => X.scr(t, [ch9[0], ch9[1] + 0.8 * p9.r]), fn: (t) => X.pic(B.chestBoard, t - tPres) });
  X.shot(KB, tHours, tShe, { label: '10 hours later, it still will not let up (reception table)', so: { spin: tHours + 0.3 }, cam: X.KC(tHours, [[tHours, ch9[0], ch9[1] + p9.r, z9 * 1.4], [tHours + 0.45, p9.hx + 0.4 * p9.r, p9.hy + 1.3 * p9.r, z9 * 0.98], [tShe, p9.hx + 0.4 * p9.r, p9.hy + 1.25 * p9.r, z9 * 1.03]]),
    people: [X.who('me', p9, [[tHours - 0.6, 'clutch', C9]], { clipBelow: tb9 })], fore: [layer(KB, 'mid'), layer(KB, 'island'), (g, tl, v, t) => { B.vase(g, vz9[0], vz9[1], vz9[2] * 0.0011, t); B.sushiPlate(g, pl9[0], pl9[1], pl9[2] * 0.0009); }] });
  // ---------- V10 She-A: the car at night, passenger profile, hand-held pain, the streetlights sweep ----------
  const C = 'car_ps_night', qC = carRider(X, C, 'brideCoat', -1, 'calmWatch', { ex: 'pain' }), pC = qC.p, zC = X.headZ(pC, 400), seatsC = [carSeat(X, qC)];
  X.whip(tShe, { dx: 150 });
  X.shot(C, tShe, tA, { label: '11 she sneaks off to the ER (car, night)', cam: X.KC(tShe, [[tShe, pC.hx + 0.9 * pC.r * pC.f, pC.hy + 1.5 * pC.r, zC * 0.98], [tA, pC.hx + 0.9 * pC.r * pC.f, pC.hy + 1.45 * pC.r, zC * 1.05]]),
    people: [X.who('me', pC, [[tShe - 1, qC.act, qC.o]])], fore: [layer(C, 'console')] });
  // ---------- V11 A-heart: the ER (day), a probe on her chest, the monitor shows the scan; push into the monitor ----------
  const EA = 'er2_a', pA = X.place(EA, 'head', 'brideCoat', 'bedHead', { exAt: [[0, 'worried']] }, 0.25, 1), QA = quad(EA, 'monitor'), mA = qc(QA), chA = pt(EA, 'chest'), prA = [(pA.hx + chA[0]) / 2, (pA.hy + chA[1]) / 2 + 0.6 * pA.r];
  const zA = min(X.headZ(pA, 380), 740 / (pA.hy - mA[1] + 0.6 * pA.r)), cxA = (pA.hx + mA[0]) / 2, cyA = pA.hy + 60 / zA;
  X.whip(tA, { zoom: 0.16 });
  X.shot(EA, tA, tHeart, { label: '12 a scan (ER, probe on her chest)', cam: X.KC(tA, [[tA, cxA, cyA, zA * 0.98], [tHeart - 0.35, cxA, cyA, zA * 1.04], [tHeart, mA[0], mA[1], zA * 1.8]]),
    people: [{ ...X.who('me', pA, [[tA - 1, 'bedHead', { exAt: [[0, 'worried']] }]], { clipBelow: pA.hy + pA.r * 0.95 }), front: true }], fore: [layer(EA, 'blanket'), layer(EA, 'rails'), (g, tl, v, t) => B.probe(g, prA[0], prA[1], pA.r / 110, t)] });
  X.portal({ t0: tHeart - 0.35, t1: tHeart, open: true, at: (t) => X.scr(t, mA), fn: (t) => X.pic(B.echoBoard, t - tHeart, { at: tPuff - tHeart }) });
  // ---------- V12 [board] the echo: part of her heart puffs out like a balloon ----------
  X.board(B.echoBoard, tHeart, tDoc, { label: '13 board: the scan, the heart balloons', bg: '#3FC8C0', o: { at: tPuff - tHeart }, cam: X.KC(tHeart, [[tHeart, 540, 900, 1.0], [tDoc, 540, 980, 1.1]], false) });
  // ---------- V13 Doctors-Her: the clinic, the doctor on his stool, the lightbox film lights up: broken heart syndrome ----------
  const CB = 'clinic_b_b', DO = { seated: 1, dangle: 1, talk: 1, ex: 'determined' }, pD = X.place(CB, 'docHip', 'docA', 'calmWatch', DO, 0.25, -1, { by: 'hip' }), qD = { p: pD, act: 'calmWatch', o: DO }, QX = quad(CB, 'xray'), mX = qc(QX);
  const zD = min(X.headZ(pD, 380), 620 / (pD.hy - min(...QX.map((q) => q[1])) + 0.4 * pD.r)), cxD = (pD.hx + mX[0]) / 2, cyD = pD.hy - 90 / zD, seatsD = [clinicSeat(X, qD)];
  X.whip(tDoc, { dx: -150 });
  X.shot(CB, tDoc, tHer9, { label: '14 doctors call it broken heart syndrome', so: { film: tDoc + 0.15 }, cam: X.KC(tDoc, [[tDoc, cxD, cyD, zD * 0.97], [tBroken, cxD, cyD - 10, zD * 1.0], [tHer9, (cxD + mX[0]) / 2, (cyD + mX[1]) / 2, zD * 1.1]]),
    people: [X.who('doc', pD, [[tDoc - 1, 'calmWatch', DO]])], fore: [] });
  // ---------- V14 Her-Oh: the exam table (same coral jacket), she smiles; the wall calendar flips a month ----------
  const CA = 'clinic_a_b', PO = { seated: 1, dangle: 1, ex: 'happy' }, pP = X.place(CA, 'patHip', 'brideCoat', 'calmWatch', PO, 0.25, 1, { by: 'hip' }), qP = { p: pP, act: 'calmWatch', o: PO }, zP = X.headZ(pP, 330), seatsP = [clinicSeat(X, qP)];
  const cal = [pP.hx - 2.3 * pP.r, pP.hy - 0.9 * pP.r];
  X.whip(tHer9, { dx: 150 });
  X.shot(CA, tHer9, tOh, { label: '15 her heart healed in a month', so: { cal: tMonth - 0.1 }, cam: X.KC(tHer9, [[tHer9, pP.hx - 0.7 * pP.r, pP.hy + 1.9 * pP.r, zP * 0.98], [tOh, pP.hx - 0.75 * pP.r, pP.hy + 1.85 * pP.r, zP * 1.05]]),
    people: [X.who('me', pP, [[tHer9 - 1, 'calmWatch', PO]])], fore: [] });
  // ---------- V15 THE TWIST (hard cut, music stops, low hit): she was the bride: white top + veil, the groom, the green spoon, a camera flash + the photo frame ----------
  const YC = 'yard_c_dusk', HB = { prop: 'spoonWasabi' }, tomY = pt(YC, 'tomato')[1], pB = lower(YC, 'bedHead', 'brideW', 'brideHold212', HB, 1, (p) => tomY - 3.3 * p.r), clipC = tomY + 0.2 * pB.r;
  const pG = X.place(YC, [pB.hx + 2.3 * pB.r, pB.hy - 0.2 * pB.r, ppm(YC, 'bedHead')], 'groom', 'calmWatch', { ex: 'happy' }, 0.25, -1), zB = min(X.headZ(pB, 330), 1080 / (pG.hx - pB.hx + 4.4 * pB.r)), cxB = (pB.hx + pG.hx) / 2, cyB = (pB.hy + pG.hy) / 2 + 1.5 * pB.r, hB = headAt(pB, 'brideHold212', tOh - 1, HB);
  X.shot(YC, tOh, END, { label: '16 twist: she was the bride', cam: X.KC(tOh, [[tOh, cxB, cyB, zB * 1.0], [END, cxB, cyB - 15, zB * 1.06]]),
    people: [{ ...X.who('bride', pB, [[tOh - 1, 'brideHold212', HB]], { clipBelow: clipC }), front: true }, X.who('groom', pG, [[tOh - 1, 'calmWatch', { ex: 'happy' }]], { clipBelow: clipC })], fore: [layer(YC, 'bed')] });
  X.tops(tOh, END, [(g, a, b, t) => { const h = hB(t); B.tears(g, h[0], h[1], pB.rh, t, 0.9, pB.f); }]);
  X.over.push((g, t) => { if (t < tOh) return; const u = t - tOh; if (u < 0.35) { g.save(); g.fillStyle = `rgba(255,255,255,${0.75 * (1 - u / 0.35)})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
    const k = ss((u - 0.08) / 0.3); if (k <= 0) return; g.save(); g.globalAlpha = k; const bw = 44; g.lineWidth = bw; g.strokeStyle = '#D8A830'; g.strokeRect(bw / 2, bw / 2, 1080 - bw, 1920 - bw); g.lineWidth = 8; g.strokeStyle = '#FFE48A'; g.strokeRect(bw + 4, bw + 4, 1080 - 2 * bw - 8, 1920 - 2 * bw - 8);
    g.strokeStyle = '#8A6A1A'; g.lineWidth = 6; g.strokeRect(3, 3, 1074, 1914); g.restore(); });
  // ---------- plates: live details ----------
  regPlate(Y, (g, tl, v, so, t) => { for (let i = 0; i < 6; i++) { const q = [p1.hx - 4 * p1.r + i * 1.7 * p1.r, p1.hy - 3.2 * p1.r + 0.4 * p1.r * sin(i * 1.3)]; glow(g, q[0], q[1], 0.9 * p1.r, 'rgba(255,220,140,0.9)', 0.6 + 0.15 * sin(t * 3 + i)); } });
  regPlate(EC, (g, tl, v, so, t) => { onQuad(g, QE, (q) => B.monitorHeart(q, t, ss((t - tBroke) / 0.3))); glow(g, mE[0], mE[1], 260, 'rgba(255,80,90,0.55)', t > tBroke ? 0.6 + 0.2 * sin(t * 10) : 0.3); contact(g, pE.hx + 10, pE.hy + 0.8 * pE.r, 1.6 * pE.r, 0.5 * pE.r, 0.6); });
  regPlate(I, (g, tl, v, so, t) => { const l = [pI.hx + 3 * pI.r, pI.hy - 2.5 * pI.r]; glow(g, l[0], l[1], 4 * pI.r, 'rgba(255,226,160,0.6)', 0.5); });
  regPlate(W, (g, tl, v, so, t) => { for (let i = 0; i < 9; i++) { const q = [p7.hx - 3 * p7.r + i * 2.2 * p7.r, p7.hy - 4.0 * p7.r + 0.6 * p7.r * sin(i * 0.9)]; glow(g, q[0], q[1], 0.9 * p7.r, 'rgba(255,220,140,0.9)', 0.55 + 0.15 * sin(t * 3 + i)); } });
  regPlate(KB, (g, tl, v, so, t) => { clockFace(g, ck9, rk9); const u = so.spin != null ? max(0, t - so.spin) : 0; clockHands(g, ck9, rk9, 19 * 60 + 15 + 260 * u); if (u > 0) glow(g, ck9[0], ck9[1], 2.4 * rk9, 'rgba(255,230,150,0.8)', 0.5);
    for (let i = 0; i < 8; i++) { const q = [p9.hx - 4.5 * p9.r + i * 1.4 * p9.r, p9.hy - 3.0 * p9.r + 0.5 * p9.r * sin(i * 0.8)]; g.fillStyle = '#FFE8A0'; g.beginPath(); g.arc(q[0], q[1], 0.12 * p9.r, 0, 7); g.fill(); glow(g, q[0], q[1], 0.8 * p9.r, 'rgba(255,220,140,0.9)', 0.55 + 0.15 * sin(t * 3 + i)); } });
  regPlate(C, (g, tl, v, so, t) => { seatsC.forEach((f) => f()); const Q = quad(C, 'windowD'), x0 = min(...Q.map((q) => q[0])), x1 = max(...Q.map((q) => q[0])), ym = (Q[0][1] + Q[2][1]) / 2; for (let i = 0; i < 2; i++) { const u = ((t * 0.9 + i * 0.5) % 1), x = lerp(x1 + 100, x0 - 100, u); glow(g, x, ym, 260, 'rgba(255,200,110,0.9)', 0.7); } });
  regPlate(EA, (g, tl, v, so, t) => { onQuad(g, QA, (q) => B.miniEcho(q, t)); glow(g, mA[0], mA[1], 240, 'rgba(255,170,90,0.5)', 0.5); contact(g, pA.hx + 10, pA.hy + 0.8 * pA.r, 1.6 * pA.r, 0.5 * pA.r, 0.6); });
  regPlate(CB, (g, tl, v, so, t) => { seatsD.forEach((f) => f()); const k = so.film != null ? ss((t - so.film) / 0.4) : 0; onQuad(g, QX, (q) => B.filmHeart(q, t, k)); if (k > 0) glow(g, mX[0], mX[1], 420, 'rgba(220,240,255,0.8)', 0.5 * k); });
  regPlate(CA, (g, tl, v, so, t) => { seatsP.forEach((f) => f()); const k = so.cal != null ? ss((t - so.cal) / 0.35) : 0; B.calendar(g, cal[0], cal[1], pP.r / 120, 'JUNE', 'JULY', k, t); });
  regPlate(YC, (g, tl, v, so, t) => { if (t < tOh) return; B.veil(g, pB.hx, pB.hy, pB.rh, t); B.banner(g, [pB.hx - 2.0 * pB.r, pB.hy - 2.6 * pB.r], [pG.hx + 2.0 * pB.r, pG.hy - 2.6 * pB.r], pB.r / 120, t);
    for (let i = 0; i < 7; i++) { const q = [pB.hx - 3 * pB.r + i * 1.6 * pB.r, pB.hy - 3.6 * pB.r]; glow(g, q[0], q[1], 0.8 * pB.r, 'rgba(255,220,140,0.9)', 0.6 + 0.15 * sin(t * 3 + i)); } });
  // ---------- captions + sound ----------
  X.caps({ em: ['wasabi', 'broke', 'heart', "here's", 'wedding', 'spoonful', 'avocado', "it's", 'fire', 'crying', 'minutes', 'pressure', 'chest', 'hours', 'sneaks', 'scan', 'balloon', 'broken', 'syndrome', 'healed', 'month', 'bride'], yAt: (t) => 1400 });
  X.sf(0.02, 'chew', -16); X.sf(0.4, 'chew', -18); X.sf(0.9, 'chew', -20); X.sf(tAnd - 0.1, 'whoosh', -12); X.sf(tBroke + 0.05, 'crack', -12); X.sf(tAnd + 0.15, 'beep', -20); X.sf(tHere, 'rewind', -14);
  X.sf(tL2 - 0.1, 'whoosh', -12); X.sf(tScoop + 0.1, 'squish', -16); X.sf(tOf - 0.35, 'whoosh', -12); X.sf(tOf + 0.25, 'ding', -20);
  X.sf(tIts, 'thump', -8); X.sf(tIts + 0.1, 'sizzle', -14); X.sf(tHer + 0.1, 'sizzle', -18); X.sf(tL4 - 0.1, 'whoosh', -12); X.sf(tL4 + 0.4, 'heartbeat', -14); X.sf(tPres - 0.35, 'whoosh', -12);
  X.sf(tPres + 0.35, 'crush', -10); X.sf(tPres + 0.4, 'lowhit', -16); X.sf(tHours, 'whoosh', -12); X.sf(tHours + 0.4, 'tick', -18); X.sf(tHours + 0.9, 'tick', -18); X.sf(tHours + 1.2, 'heartbeat', -14);
  X.sf(tShe - 0.1, 'whoosh', -12); X.sf(tA - 0.1, 'whoosh', -12); X.sf(tA + 0.2, 'beep', -20); X.sf(tA + 0.5, 'scan', -18); X.sf(tHeart - 0.35, 'whoosh', -12); X.sf(tPuff + 0.3, 'squish', -16);
  X.sf(tDoc - 0.1, 'whoosh', -12); X.sf(tDoc + 0.2, 'ding', -18); X.sf(tHer9 - 0.1, 'whoosh', -12); X.sf(tMonth, 'pop', -18); X.sf(tOh, 'lowhit', -8); X.sf(tOh + 0.04, 'pop', -12); X.sf(tOh + 0.3, 'cheer', -14);
  return X.done({ music: { t0: 0, t1: tOh, gainRel: -18 }, beds: [[0, tAnd, 'room']] });
}
