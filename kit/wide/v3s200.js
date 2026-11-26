// kit/wide/v3s200.js v3 (2026-11-26 builder 3; v2 = v3s200.js.v2, too wide: heads 9-16%). v3 SEQUENCES a whole-tub wide (< 1.5 s, the tub = key prop) with a MEDIUM
// on the person (head ~260-330 px), 23 pictures, the x-ray tagged [cutaway] (a board inside the story), no push onto the stove, a translucent cool x-ray. Shot list: READY-NEXT\s200-SHOTLIST.md
// v2 header: (s200 "How You Invented the Hot Tub", REBUILD 2026-11-26 after the creator: "zoomed in too much, you can't see anything",
// "the pictures were not flowing", graphics "more alive, more professional"). v1 = v3s200.js.v1. Shot list: READY-NEXT\s200-SHOTLIST.md.
// Same voice + timeline + script. Every new place opens WIDE or MEDIUM-WIDE (new plates lake200_w, yard200_w, yard200_x, yard200_m in kit/plates/sets200.js),
// people in medium shots (head ~25-35% of the width), and ONE living X-ray of the REAL tub in the yard (kit/wide/v3s200xray.js) replaces the 3 abstract
// boards: it wipes over the tub in the scene (the fire moves from under the tub into the side box, hot at one end, the pump loop, the air jets). No full-screen boards.
// Innocent pictures only: a normal one-piece swimsuit, nobody touches, the bubbles hit her UPPER BACK, smiles only.
import { S0, ss, cl, lerp, pt, ppm, layer, regPlate, PL, PW, PH } from '../lib/short.js';
import * as G from './v3s200gfx.js';
import { xray, tubBox } from './v3s200xray.js';
import './v3s200acts.js';
const ANG = ['lake200_w', 'lake200_a', 'yard200_w', 'yard200_a', 'yard200_s', 'yard200_x', 'yard200_m', 'yard200_b', 'yard200_c', 'door200_a'];
const X = await S0('s200-invented-hot-tub', ANG);
const { sin, cos, max, min, PI } = Math;
const TUB = { x: 0, z: -1.6, r: 0.78, rim: 1.25, water: 1.05 };   // = kit/plates/sets200.js TUB
// measured word onsets (ffmpeg silencedetect on _take.wav, -32 dB / 35 ms gaps): [word index in the line, start s]; the letters spread between them (v1, unchanged)
const ANCH = { 1: [[5, 1.55], [9, 1.98]], 3: [[1, 7.17], [6, 8.17]], 4: [[1, 9.99], [8, 11.49]], 5: [[1, 13.31]], 6: [[5, 15.85]], 7: [[1, 18.72]], 8: [[7, 22.17]], 9: [[2, 24.89]] };
for (const [n, A] of Object.entries(ANCH)) { const L = X.T.lines[n - 1], W = L.words, B = [[0, L.t0 + 0.04], ...A, [W.length, L.t1 - 0.08]];
  for (let s = 0; s + 1 < B.length; s++) { const [i0, a] = B[s], [i1, b] = B[s + 1], wt = W.slice(i0, i1).map((w) => max(2, w[0].replace(/[^A-Za-z0-9]/g, '').length) + 1.2), tot = wt.reduce((p, q) => p + q, 0); let c = a;
    for (let i = i0; i < i1; i++) { const d = (b - a) * wt[i - i0] / tot; W[i][1] = c; W[i][2] = c + d; c += d; } } }
const ring = (ang, r, y, n = 48) => { const P = []; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; P.push(X.proj(ang, [TUB.x + r * sin(a), y, TUB.z + r * cos(a)])); } return P; };
const poly = (g, P) => { g.beginPath(); P.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); };
const ellOf = (P) => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y] of P) { x0 = min(x0, x); x1 = max(x1, x); y0 = min(y0, y); y1 = max(y1, y); } return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, rx: (x1 - x0) / 2, ry: (y1 - y0) / 2 }; };
const pjOf = (ang) => (p) => X.proj(ang, p);
const faceOf = (ang) => { const c = PL[ang].meta.cam.pos; return Math.atan2(c[0] - TUB.x, c[2] - TUB.z); };
export default function spec() {
  const { w, L0 } = X, END = X.dur;
  const tB = w(1, 'but') - 0.05, tFreeze = w(1, 'freezing'), tFill = w(2, 'fill'), tTub = w(2, 'tub'), tLight = w(2, 'light'), tFire = w(2, 'fire');
  const tClever = L0(3), tBut3 = w(3, 'but'), tSit = w(3, 'sit'), tLeap = tSit + 0.08;
  const tSo4 = L0(4), tMove = w(4, 'move'), tBox = w(4, 'box'), tSide = w(4, 'side');
  const tExc = L0(5), tOne = w(5, 'one');
  const tSo6 = L0(6), tPump = w(6, 'pump'), tKeep = w(6, 'and'), tAll = w(6, 'all');
  const tGen = L0(7), tBut7 = w(7, 'but'), tHarder = w(7, 'harder');
  const tSo8 = L0(8), tTiny = w(8, 'tiny'), tJets = w(8, 'jets'), tAnd8 = w(8, 'and'), tHits = w(8, 'hits'), tRight = w(8, 'right');
  const tNow9 = L0(9), tEvery = w(9, 'every');
  const CUT = (a, b) => `[cutaway ${a.toFixed(2)}-${b.toFixed(2)}]`;   // framing_check: an in-scene x-ray = a board (boss 11-26)
  const fitZ = (x0, x1) => Math.max(0.68, Math.min(1.3, 1080 * 0.86 / (x1 - x0)));
  // ---------- the lake: splash fx + frost (per person, so the wide and the medium share it) ----------
  const lakeFx = (p, wy, spread) => (g, tl, v, t) => { const k0 = 1 - ss((t - tFreeze + 0.1) / 0.25), kF = cl((t - tFreeze) / 0.7), r = p.r;
    G.ripples(g, p.hx, wy + 6, r * 2.6, r * 0.55, t, 1, kF > 0.3 ? '235,248,255' : '255,255,255'); G.frost(g, p.hx, wy + 0.4 * r, r * spread, r * 1.2 * spread / 5.5, kF, t, wy - 4);
    if (k0 > 0) { G.splash(g, p.hx - 1.6 * r, wy - 10, t, k0, { per: 0.53, sp: 9 * r, r: 0.1 * r }); G.splash(g, p.hx + 2.0 * r, wy - 10, t + 0.26, k0, { per: 0.53, sp: 9 * r, r: 0.1 * r }); }
    if (t > tFreeze + 0.15) for (let i = 0; i < 3; i++) { const ph = ((t - tFreeze) * 1.3 + i / 3) % 1; g.fillStyle = `rgba(255,255,255,${(0.7 * sin(PI * ph)).toFixed(3)})`; g.beginPath(); g.arc(p.hx + 0.85 * r + ph * r * 1.4, p.hy + 0.35 * r - ph * r * 0.9, r * (0.12 + 0.25 * ph), 0, 7); g.fill(); } };
  const glint = (wy, sx, n, step, wd0) => (g, tl, v, so, t) => { for (let i = 0; i < n; i++) { const y = wy - n * step * 0.85 + i * step, wd = wd0 + 140 * (1 - i / n) * (0.6 + 0.4 * sin(t * 2 + i)); g.fillStyle = `rgba(255,220,170,${(0.32 + 0.25 * sin(t * 3 + i * 1.7)).toFixed(3)})`; g.fillRect(sx - wd / 2 + 18 * sin(t + i), y, wd, 6); } };
  // ===== P1 (frame 0) MEDIUM: her waist-deep in the lake, splashing (line 1's action), a slow creep in =====
  const LK = 'lake200_a', gl = X.place(LK, 'head', 'gf200', 'lakeShock', {}, 0.25, 1), wy = gl.hy + 2.75 * gl.r, zL = X.headZ(gl, 320);
  X.shot(LK, 0, tB, { label: 'P1 MEDIUM her splashing in the lake', cam: X.KC(0, [[0, gl.hx + 0.45 * gl.r, gl.hy + 1.7 * gl.r, zL * 0.97], [tB, gl.hx + 0.4 * gl.r, gl.hy + 1.6 * gl.r, zL * 1.05]]),
    people: [X.who('gf', gl, [[-0.6, 'lakeShock', { at: tFreeze + 0.6 }]], { clipBelow: wy })], fore: [lakeFx(gl, wy, 5.5)] });
  regPlate(LK, glint(wy, gl.hx + 220, 14, 32, 30));
  // ===== P2 WIDE the whole lake ("but the lake is"), whip-zoom out -> P3 "freezing": frost races over the lake, push in to her shivering =====
  const LW = 'lake200_w', glw = X.place(LW, 'head', 'gf200', 'lakeShock', {}, 0.25, 1), wyW = glw.hy + 2.75 * glw.r, zW0 = X.headZ(glw, 165), zWP = X.headZ(glw, 290);
  X.shot(LW, tB, L0(2), { label: 'P2 WIDE the lake -> P3 freezing: push in, she shivers', cam: X.KC(tB, [[tB, glw.hx + 0.4 * glw.r, glw.hy + 2.4 * glw.r, zW0], [tFreeze, glw.hx + 0.4 * glw.r, glw.hy + 2.3 * glw.r, zW0 * 1.03], [tFreeze + 0.45, glw.hx + 0.3 * glw.r, glw.hy + 1.5 * glw.r, zWP], [L0(2), glw.hx + 0.3 * glw.r, glw.hy + 1.45 * glw.r, zWP * 1.04]]),
    people: [X.who('gf', glw, [[-0.6, 'lakeShock', { at: tFreeze + 0.6 }]], { clipBelow: wyW })], fore: [lakeFx(glw, wyW, 9)] });
  regPlate(LW, glint(wyW, glw.hx + 260, 16, 22, 20));
  X.whip(tB, { zoom: 0.12 });
  X.over.push((g, t) => { if (t >= tFreeze && t < L0(2) + 0.1) G.frostEdge(g, ss((t - tFreeze) / 0.5), t); });
  // ---------- the yard: the water fill / boil (drawn into the tub on the plate) ----------
  const tW = (t) => lerp(0.82, TUB.water, ss((t - tFill + 0.1) / (tTub + 0.35 - tFill)));
  const waterFx = (ang, hoseOn) => (g, tl, v, so, t) => { const rimP = ring(ang, TUB.r - 0.05, TUB.rim), h = tW(t), wp = ring(ang, TUB.r * 0.965, h), e = ellOf(wp), HO = pt(ang, 'hose');
    g.save(); poly(g, rimP); g.clip(); const gr = g.createLinearGradient(0, e.cy - e.ry, 0, e.cy + e.ry); gr.addColorStop(0, '#5FC8D8'); gr.addColorStop(1, '#2F98B0'); g.fillStyle = gr; poly(g, wp); g.fill(); g.lineWidth = 4; g.strokeStyle = 'rgba(18,14,24,0.6)'; g.stroke();
    const hk = hoseOn && t > tFill - 0.25 && t < tTub + 0.45, hit = [HO[0] + e.rx * 0.08, e.cy - 0.2 * e.ry]; if (hk) G.ripples(g, hit[0], hit[1], e.rx * 0.25, e.ry * 0.25, t * 2, 1);
    G.boil(g, e.cx, e.cy, e.rx * 0.9, e.ry * 0.85, t, ss((t - tBut3 - 0.1) / 0.5));
    if (hk) { g.save(); g.lineCap = 'round'; const x0 = HO[0] + 4, y0 = HO[1] + 4; for (const [c, wd] of [['#120e18', 16], ['#9FE6F2', 10], ['rgba(255,255,255,0.8)', 3]]) { g.strokeStyle = c; g.lineWidth = wd; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + 20, y0 + 6, hit[0], hit[1]); g.stroke(); } g.restore(); }
    g.restore(); if (t > tBut3) G.steam(g, e.cx, e.cy, e.rx * 1.2, t, ss((t - tBut3) / 0.5), { n: 16, rise: 900, r: 70 * e.rx / 400, life: 1.3 }); };
  const fireK = (t) => (t < tFire ? 0 : min(1.15, 1.15 * ss((t - tFire) / 0.3)) - 0.15 * ss((t - tFire - 0.3) / 0.3));
  // ===== P4 WIDE yard (< 1.5 s, whip pan): the WHOLE tub filling from the hose, YOU beside it =====
  const YW = 'yard200_w', youW = X.place(YW, 'you', 'you05', 'calmWatch', { ex: 'proud' }, 0.27, 1), FW = pt(YW, 'fire'), bW = tubBox(pjOf(YW)), tP5 = tTub - 0.22;
  const zWw = fitZ(youW.hx - 1.6 * youW.r, bW[2] + 40), cxW = (youW.hx - 1.6 * youW.r + bW[2] + 40) / 2, cyW = (bW[1] + bW[3]) / 2 - 120;
  const yardFire = layer(YW, 'mid', { after: (g, tl, v, t) => { const kf = fireK(t); if (kf > 0) G.fire(g, FW[0], FW[1] + 12, 1.0, t, kf, { spread: 1.3 }); else G.glow(g, FW[0], FW[1], 70, 'rgba(255,110,40,0.35)', 0.6); } });
  X.shot(YW, L0(2), tP5, { label: 'P4 WIDE yard: the whole tub fills', cam: X.KC(L0(2), [[L0(2), cxW, cyW, zWw], [tP5, cxW + 10, cyW + 10, zWw * 1.05]]),
    people: [X.who('you', youW, [[2.0, 'calmWatch', { ex: 'proud' }]], {})], fore: [yardFire] });
  regPlate(YW, waterFx(YW, true));
  X.key(L0(2), tP5, 'tub', () => bW);
  X.whip(L0(2), { dx: 150 });
  // ===== P5 MEDIUM: YOU beside the tub, the hose pouring, a proud nod on "tub" -> P6 a fast tilt down to the fire pit: the fire bursts under it =====
  const YA = 'yard200_a', you = X.place(YA, 'you', 'you05', 'proudNod', { at: 0.3 }, 0.27, 1), zY = X.headZ(you, 320), FA = pt(YA, 'fire');
  X.shot(YA, tP5, tClever, { label: 'P5 MEDIUM YOU + the hose -> P6 tilt down: the fire bursts', cam: X.KC(tP5, [[tP5, you.hx + 1.35 * you.r, you.hy + 2.2 * you.r, zY], [tLight - 0.05, you.hx + 1.45 * you.r, you.hy + 2.3 * you.r, zY * 1.03], [tLight + 0.3, FA[0] - 60, FA[1] - 380, 1.0], [tClever, FA[0] - 50, FA[1] - 390, 1.05]]),
    people: [X.who('you', you, [[tP5 - 0.5, 'proudNod', { at: tTub - tP5 + 0.55 }]], {})],
    fore: [layer(YA, 'mid', { after: (g, tl, v, t) => { const kf = fireK(t); if (kf > 0) G.fire(g, FA[0], FA[1] - 20, 2.4, t, kf, { spread: 1.2 }); else G.glow(g, FA[0], FA[1] - 40, 160, 'rgba(255,110,40,0.35)', 0.6); } })] });
  regPlate(YA, waterFx(YA, true));
  X.whip(tP5, { dx: -140 });
  // ===== P7 "Clever." WIDE again (whole tub, fire roaring, YOU nods) -> P8 "so hot": push into the boiling water, steam pours up -> a steam wipe =====
  const tSteam = tBut3 + 0.78, WC = pt(YW, 'water');
  X.shot(YW, tClever, tSteam, { label: 'P7 WIDE Clever: fire roars -> P8 push into the boiling water', cam: X.KC(tClever, [[tClever, cxW + 20, cyW + 40, zWw * 1.02], [tBut3, cxW + 30, cyW + 40, zWw * 1.07], [tBut3 + 0.45, WC[0] + 20, WC[1] + 30, 1.5], [tSteam, WC[0] + 20, WC[1] + 20, 1.58]]),
    people: [X.who('you', youW, [[tClever - 0.4, 'proudNod', { at: 0.6 }]], {})], fore: [yardFire] });
  X.key(tClever, tBut3, 'tub', () => bW);
  X.whip(tClever, { zoom: -0.1 });
  X.over.push((g, t) => { const u = (t - (tSteam - 0.3)) / 0.55; if (u <= 0 || u >= 1) return; const k = sin(PI * u); g.save(); for (let i = 0; i < 18; i++) { const x = (i * 131) % 1180 - 50, y = 2100 - 2200 * k + ((i * 97) % 500), r = 260 + (i % 4) * 60; g.fillStyle = `rgba(250,252,255,${(0.92 * k).toFixed(3)})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.restore(); });
  // ===== P9 MEDIUM-WIDE the hot rim: she sits (feet in the water), it sizzles on "sit", she yelps and leaps (P10 = the push on the leap) =====
  const YS = 'yard200_s', gs = X.place(YS, 'seat', 'gf200', 'rimLeap', { at: 9 }, 0.25, 1, { by: 'hip' }), zS = X.headZ(gs, 280), FAa = Math.atan2(0.75 - TUB.x, 0.25 - TUB.z), knee = X.proj(YS, [TUB.x - sin(FAa) * (TUB.r - 0.16), TUB.water, TUB.z - cos(FAa) * (TUB.r - 0.16)]), wS = ring(YS, TUB.r * 0.965, TUB.water), eWS = ellOf(wS), SEAT = pt(YS, 'seat');
  X.shot(YS, tSteam, tSo4, { label: 'P9 MEDIUM-WIDE the hot rim: she sits -> P10 yelps, leaps', cam: X.KC(tSteam, [[tSteam, gs.hx + 20, gs.hy + 2.6 * gs.r, zS * 0.98], [tLeap - 0.05, gs.hx + 10, gs.hy + 2.6 * gs.r, zS * 1.03], [tLeap + 0.35, gs.hx + 40, gs.hy + 2.2 * gs.r, zS * 1.25], [tSo4, gs.hx + 40, gs.hy + 2.2 * gs.r, zS * 1.28]]),
    people: [X.who('gf', gs, [[tSteam - 0.6, 'rimLeap', { at: tLeap - tSteam + 0.6 }]], { clipBelow: knee[1] })],
    fore: [layer(YS, 'mid', { after: (g, tl, v, t) => { const u = t - tLeap; if (u > -0.35 && u < 0.2) { const k = cl((u + 0.35) / 0.3); G.glow(g, SEAT[0], SEAT[1], 260, 'rgba(255,80,40,0.7)', k); G.steam(g, SEAT[0], SEAT[1], 260, t * 2, k, { n: 8, rise: 260, r: 34, life: 0.5 }); } G.steamBurst(g, SEAT[0], SEAT[1] - 40, u, 1.4); } })] });
  regPlate(YS, (g, tl, v, so, t) => { (globalThis.SEATS = globalThis.SEATS || []).push([SEAT[0] - 260, SEAT[0] + 260, SEAT[1]]); g.save(); poly(g, wS); g.clip(); G.boil(g, eWS.cx, eWS.cy, eWS.rx, eWS.ry, t, 0.8); g.restore(); G.steam(g, eWS.cx, eWS.cy, eWS.rx * 1.6, t, 0.8, { n: 14, rise: 800, r: 60, life: 1.5, alpha: 0.8 }); });
  X.shake(tLeap, 22, 0.35);
  // ===== P11 the X-RAY of the real tub (whole tub + stove; a board INSIDE the story): the scan opens it, the fire under it -> P12 glide (no push onto the stove): the fire slides into the side box, heat flows in the pipes =====
  const YX = 'yard200_x', youX = X.place(YX, 'you', 'you05', 'calmWatch', { ex: 'proud' }, 0.27, 1), bX = tubBox(pjOf(YX)), ST = pt(YX, 'stove'), pjX = pjOf(YX), xL = youX.hx - 1.8 * youX.r, xR = ST[0] + 200, zX0 = fitZ(xL, xR), cX0 = (xL + xR) / 2, cyX = (bX[1] + bX[3]) / 2 - 60, cX1 = (bX[0] + bX[2]) / 2 + 0.6 * (ST[0] - (bX[0] + bX[2]) / 2);
  X.shot(YX, tSo4, tExc, { label: 'P11 x-ray: the scan opens the tub -> P12 the fire moves into the box ' + CUT(tSo4, tExc), so: { diagram: true }, cam: X.KC(tSo4, [[tSo4, cX0, cyX, zX0], [tBox - 0.5, cX0 + 10, cyX + 10, zX0 * 1.04], [tBox + 0.05, cX1, cyX + 60, 1.08], [tExc, cX1 + 10, cyX + 50, 1.11]]), people: [X.who('you', youX, [[tSo4 - 1, 'proudNod', { at: tMove - tSo4 + 1.1 }]], {})], fore: [layer(YX, 'mid')] });   // YOU beside the whole tub in the wide (EMPTY FRAME), he leaves on the glide
  regPlate(YX, (g, tl, v, so, t) => { if (t < tSo4 - 0.05 || t > tExc + 0.05) return; xray(g, pjX, t, { k: ss((t - tSo4 - 0.05) / 0.5), fireX: ss((t - tMove) / (tBox - tMove + 0.2)), heat: t < tBox ? 'under' : 'mix', flowK: ss((t - tBox - 0.1) / 0.4) });
    const sr = 0.42 * ppm(YX, 'stove'); g.save(); g.globalCompositeOperation = 'multiply'; const og = g.createRadialGradient(ST[0], ST[1] - 0.3 * sr, 0, ST[0], ST[1] - 0.3 * sr, sr); og.addColorStop(0, 'rgba(255,120,40,1)'); og.addColorStop(0.6, 'rgba(255,150,70,1)'); og.addColorStop(1, 'rgba(255,255,255,1)'); g.fillStyle = og; g.fillRect(ST[0] - sr, ST[1] - 1.3 * sr, 2 * sr, 2 * sr); g.restore(); });   // the stove window read as a white blow-out: tint it fire-orange
  X.key(tSo4, tBox - 0.5, 'tub', () => bX);
  X.sf(tSo4 + 0.05, 'scan', -13);
  // ===== P13 x-ray MEDIUM-WIDE her in the whole tub: red at the stove end, blue at hers -> P14 push in: she shivers in the frost (head ~260 px) =====
  const YM = 'yard200_m', gmC = X.place(YM, [TUB.x - 0.38, TUB.water + 0.3, TUB.z - 0.22], 'gf200', 'lakeShock', {}, 0.25, 1), wMC = X.proj(YM, [TUB.x - 0.38, TUB.water, TUB.z - 0.22])[1], pjM = pjOf(YM), faceM = faceOf(YM), bM = tubBox(pjM), STM = pt(YM, 'stove'), zM = fitZ(bM[0] - 40, STM[0] + 120), cM = (bM[0] - 40 + STM[0] + 120) / 2, zMC = X.headZ(gmC, 260);
  X.shot(YM, tExc, tSo6, { label: 'P13 x-ray: only hot at one end -> P14 push in: she shivers ' + CUT(tExc, tSo6), so: { diagram: true }, cam: X.KC(tExc, [[tExc, cM, (gmC.hy + bM[3]) / 2, zM], [tOne - 0.4, cM - 10, (gmC.hy + bM[3]) / 2 - 10, zM * 1.04], [tOne + 0.05, gmC.hx + 0.6 * gmC.r, gmC.hy + 2.0 * gmC.r, zMC], [tSo6, gmC.hx + 0.6 * gmC.r, gmC.hy + 1.9 * gmC.r, zMC * 1.04]]),
    people: [X.who('gf', gmC, [[tExc - 1.0, 'lakeShock', { at: 0.75 }]], { clipBelow: wMC })],
    fore: [layer(YM, 'mid', { after: (g, tl, v, t) => xray(g, pjM, t, { k: ss((t - tExc + 0.05) / 0.35), face: faceM, fireX: 1, heat: 'oneEnd', ice: ss((t - tOne + 0.3) / 0.5), flowK: 1 }) })] });
  X.key(tExc, tOne - 0.45, 'tub', () => bM);
  // ===== P15 night: the pump on its crate, the x-ray pipes flowing in a loop -> P16 pull back: YOU yawning, the moon arcs over, dawn -> P17 "Genius.": push in, a gleam =====
  const YC = 'yard200_c', PC = pt(YC, 'pump'), yc = X.place(YC, 'you', 'you05', 'yawnShort', {}, 0.27, 1), zC = X.headZ(yc, 330), FAN = pt(YC, 'fan'), tDawn = tGen - 0.35, tPB = tKeep + 0.1, pjC = pjOf(YC);
  X.shot(YC, tSo6, tBut7, { label: 'P15 night: the pump loop -> P16 pull back: all night -> P17 Genius ' + CUT(tSo6, tPB), so: { diagram: true }, cam: X.KC(tSo6, [[tSo6, (PC[0] + yc.hx) / 2 + 40, (PC[1] + yc.hy) / 2 + 60, zC * 0.95], [tPB, (PC[0] + yc.hx) / 2 + 60, (PC[1] + yc.hy) / 2 + 80, zC * 1.02], [tPB + 0.7, 810, 1500, 0.72], [tGen - 0.15, 820, 1490, 0.74], [tGen + 0.25, yc.hx + 40, yc.hy + 1.9 * yc.r, zC * 0.92], [tBut7, yc.hx + 40, yc.hy + 1.85 * yc.r, zC * 0.95]]),
    people: [X.who('you', yc, [[tSo6 - 0.4, 'calmWatch', { ex: 'proud' }], [tAll - 0.3, 'yawnShort', { at: 0.45, hold: 0.35 }], [tGen - 0.05, 'proudNod', { at: 0.22 }]], {})],
    fore: [layer(YC, 'mid', { after: (g, tl, v, t) => { const sp = t * 26, r = 0.135 * 1570; g.save(); g.translate(FAN[0], FAN[1]); g.scale(0.32, 1); g.rotate(sp); g.strokeStyle = 'rgba(18,14,24,0.85)'; g.lineWidth = 10; for (let i = 0; i < 3; i++) { g.rotate(2 * PI / 3); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(r * 0.5, -r * 0.2, r * 0.85, r * 0.2); g.stroke(); } g.restore();
      xray(g, pjC, t, { k: ss((t - tPump + 0.25) / 0.4), shell: false, pump: 1 - 0.6 * ss((t - tDawn) / 0.5) });
      const dawn = ss((t - tDawn) / 0.5); if (dawn > 0 && t > tGen + 0.1) G.glow(g, yc.hx + 80, yc.hy - 2.2 * yc.r, 260, 'rgba(255,240,170,0.9)', dawn); } })] });
  regPlate(YC, (g, tl, v, so, t) => { const u = cl((t - tPB) / (tDawn - tPB)), ax = lerp(120, 1500, u), ay = 820 - 520 * sin(PI * u), dawn = ss((t - tDawn) / 0.5);
    g.save(); for (let i = 0; i < 70; i++) { const a = i * 2.4 + u * 1.2, rr = 300 + (i * 37) % 900, sx = 810 + cos(a) * rr, sy = 1500 + sin(a) * rr * 0.9; if (sy > 930) continue; g.fillStyle = `rgba(255,255,240,${((0.4 + 0.6 * ((i * 0.37) % 1)) * (1 - dawn)).toFixed(3)})`; g.fillRect(sx, sy, 3, 3); } g.restore();
    if (dawn < 1) { g.save(); g.globalAlpha = 1 - dawn; G.moon(g, ax, ay, 46, 0); g.restore(); }
    if (dawn > 0) { const gr = g.createLinearGradient(0, 300, 0, 980); gr.addColorStop(0, `rgba(255,150,120,${(0.25 * dawn).toFixed(3)})`); gr.addColorStop(1, `rgba(255,190,110,${(0.75 * dawn).toFixed(3)})`); g.fillStyle = gr; g.fillRect(0, 0, PW, 980); G.glow(g, 1250, 960, 520 * dawn, 'rgba(255,210,140,0.8)', dawn); } });
  X.key(tSo6, tPB, 'pump', () => [PC[0] - 200, PC[1] - 160, PC[0] + 200, PC[1] + 260]);
  X.whip(tSo6, { dx: 150 });
  // ===== P18 dawn MEDIUM: her in the tub, unimpressed, a firm nod on "harder" -> P19 the x-ray wipes on + pull back to the whole tub: the blower, the air pipe -> P20 push to the tiny jets: bubble streams to her UPPER BACK =====
  const gm = X.place(YM, 'head', 'gf200', 'tubMeh', {}, 0.25, 1), wM = pt(YM, 'water')[1], zM2 = X.headZ(gm, 270), BACK = [TUB.x - Math.sin(faceM) * 0.48, TUB.water - 0.12, TUB.z - Math.cos(faceM) * 0.48], BK = X.proj(YM, BACK), zJ = 1.3, cyJ = BK[1] - (1000 - 960) / zJ;
  const dawnTint = (g, tl, v, so, t) => { g.save(); const gr = g.createLinearGradient(0, 0, 0, PH * 0.45); gr.addColorStop(0, 'rgba(255,160,120,0.30)'); gr.addColorStop(1, 'rgba(255,200,130,0.12)'); g.fillStyle = gr; g.fillRect(0, 0, PW, PH * 0.45); g.restore(); G.steam(g, gm.hx + 3.5 * gm.r, wM - 20, gm.r * 6, t, 0.35, { n: 6, rise: 600, r: 50, life: 2.6, alpha: 0.5 }); };
  X.shot(YM, tBut7, tAnd8, { label: 'P18 MEDIUM harder -> P19 x-ray: air pipe -> P20 the tiny jets ' + CUT(tSo8, tAnd8), so: { diagram: true, dawn: 1 }, cam: X.KC(tBut7, [[tBut7, gm.hx + 30, gm.hy + 2.0 * gm.r, zM2], [tSo8 - 0.05, gm.hx + 20, gm.hy + 1.9 * gm.r, zM2 * 1.05], [tSo8 + 0.35, cM, (gm.hy + bM[3]) / 2, zM], [tTiny - 0.4, cM + 10, (gm.hy + bM[3]) / 2, zM * 1.03], [tTiny + 0.05, (BK[0] + gm.hx) / 2, cyJ, zJ], [tAnd8, (BK[0] + gm.hx) / 2 + 10, cyJ - 10, zJ * 1.03]]),
    people: [X.who('gf', gm, [[tBut7 - 0.5, 'tubMeh', { hardAt: tHarder - tBut7 + 0.5 }]], { clipBelow: wM })],
    fore: [layer(YM, 'mid', { after: (g, tl, v, t) => { G.ripples(g, gm.hx + 0.2 * gm.r, wM + 6, gm.r * 2.0, gm.r * 0.42, t, 0.9); if (t > tSo8 - 0.05) xray(g, pjM, t, { k: ss((t - tSo8 + 0.05) / 0.5), face: faceM, fireX: 1, heat: 'cool', jets: ss((t - tJets + 0.45) / 0.4), jetAt: BACK }); } })] });
  X.key(tSo8 + 0.35, tTiny - 0.4, 'tub', () => bM);
  regPlate(YM, (g, tl, v, so, t) => { if (t > tBut7 - 0.1 && t < tAnd8 + 0.1) dawnTint(g, tl, v, so, t); });
  X.whip(tBut7, { dx: -150 });
  // ===== P21 MEDIUM: the bubbles hit her UPPER BACK, she relaxes -> P22 push in: a spa-happy smile =====
  const YB = 'yard200_b', gb = X.place(YB, 'head', 'gf200', 'tubMeh', {}, 0.25, 1), wB = pt(YB, 'water')[1], zB = X.headZ(gb, 320), backPt = [gb.hx - 1.25 * gb.r, wB + 8];
  X.shot(YB, tAnd8, tNow9, { label: 'P21 MEDIUM the jet on her back -> P22 push in: she relaxes', cam: X.KC(tAnd8, [[tAnd8, gb.hx - 0.2 * gb.r, gb.hy + 1.9 * gb.r, zB * 0.97], [tRight - 0.05, gb.hx - 0.15 * gb.r, gb.hy + 1.85 * gb.r, zB * 1.0], [tRight + 0.3, gb.hx - 0.1 * gb.r, gb.hy + 1.45 * gb.r, zB * 1.25], [tNow9, gb.hx - 0.1 * gb.r, gb.hy + 1.4 * gb.r, zB * 1.29]]),
    people: [X.who('gf', gb, [[tAnd8 - 0.4, 'tubBliss', { at: tHits - tAnd8 + 0.5 }]], { clipBelow: wB })],
    fore: [layer(YB, 'mid', { after: (g, tl, v, t) => { G.ripples(g, gb.hx + 0.2 * gb.r, wB + 6, gb.r * 2.0, gb.r * 0.42, t, 0.9); const k = ss((t - tAnd8 - 0.05) / 0.3); if (k <= 0) return; const [bx, by] = backPt;
      g.save(); g.fillStyle = `rgba(245,255,255,${(0.85 * k).toFixed(3)})`; for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI + t * 6, rr = gb.r * (0.5 + 0.25 * sin(t * 13 + i)); g.beginPath(); g.ellipse(bx + cos(a) * rr * 0.9, by + sin(a) * rr * 0.22, gb.r * 0.32, gb.r * 0.12, 0, 0, 7); g.fill(); } g.restore();
      G.splash(g, bx, by - 6, t, k * 0.8, { per: 0.36, sp: 8 * gb.r, r: 0.13 * gb.r }); G.bubbles(g, bx + 0.3 * gb.r, by + 6, gb.r * 1.2, gb.r * 0.5, t, k, { n: 14, r: 0.14 * gb.r, speed: 2.4 }); G.steam(g, gb.hx, wB - 10, gb.r * 5, t, 0.5 * k, { n: 6, rise: 500, r: 46, life: 2.2, alpha: 0.6 }); } })] });
  regPlate(YB, (g, tl, v, so, t) => { G.steam(g, gb.hx + 3.5 * gb.r, wB - 20, gb.r * 6, t, 0.35, { n: 6, rise: 600, r: 50, life: 2.6, alpha: 0.5 }); });
  X.whip(tAnd8, { zoom: 0.14 });
  // ===== P23 THE TWIST (music stops + a low hit + a push-in): the Dutch back door from inside; every night she is there with a towel (3 nights) =====
  const DR = 'door200_a', gd = X.place(DR, 'head', 'gf200c', 'doorHi', {}, 0.3, 1), zD = X.headZ(gd, 320), SKY = pt(DR, 'sky');
  const NIGHTS = [tNow9, tNow9 + (tEvery - tNow9) * 0.95, tEvery + 0.42], TOW = ['#4FC8B0', '#FFD24A', '#FF8AB8'], nightOf = (t) => (t < NIGHTS[1] ? 0 : t < NIGHTS[2] ? 1 : 2);
  regPlate(DR, (g, tl, v, so, t) => { const n = nightOf(t); G.moon(g, SKY[0] - 120 + n * 140, SKY[1] - 60 - n * 30, 40, [0, 0.35, 0.65][n]); });
  X.shot(DR, tNow9, END, { label: 'P23 twist: the back door, every night', cam: X.KC(tNow9, [[tNow9, gd.hx + 10, gd.hy + 2.1 * gd.r, zD * 0.96], [END, gd.hx + 5, gd.hy + 1.9 * gd.r, zD * 1.16]]),
    people: [X.who('gf', gd, [[tNow9 - 0.5, 'doorHi', {}]], {})], fore: [layer(DR, 'mid'), (g, tl, v, t) => { const S = X.jointAt(gd, 'doorHi', t - (tNow9 - 0.5), {}, 'S'); G.towel(g, [S[0] + 0.1 * gd.r, S[1] - 0.05 * gd.r], gd.r, TOW[nightOf(t)], t); }] });
  X.over.push((g, t) => { for (const n of NIGHTS.slice(1)) { const u = (t - n + 0.05) / 0.12; if (u > 0 && u < 1) { g.fillStyle = `rgba(5,8,25,${(0.35 * sin(PI * u)).toFixed(3)})`; g.fillRect(0, 0, 1080, 1920); } } });
  X.shake(tNow9 + 0.02, 10, 0.2);
  // ---------- captions (the facts words in green; never the double-meaning words) + sound ----------
  X.caps({ em: ['freezing', 'tub', 'fire', 'box', 'pump', 'jets'], yAt: () => 1400 });
  for (const t of [0.05, 0.58, 1.11]) X.sf(t, 'splash', -15);
  X.sf(tB - 0.05, 'whoosh', -15); X.sf(tFreeze - 0.05, 'crack', -11); X.sf(tFreeze, 'wind', -15); X.sf(tFreeze + 0.25, 'rattle', -18);
  X.sf(L0(2) - 0.1, 'whoosh', -12); X.sf(tFill - 0.2, 'pour', -14); X.sf(tP5 - 0.05, 'whoosh', -16); X.sf(tLight, 'whoosh', -15); X.sf(tFire - 0.05, 'fwoosh', -9); X.sf(tFire + 0.25, 'sizzle', -20);
  X.sf(tClever + 0.12, 'ding', -18); X.sf(tBut3 + 0.1, 'bubbles', -12); X.sf(tSteam - 0.3, 'whoosh', -13);
  X.sf(tLeap - 0.3, 'sizzle', -12); X.sf(tLeap, 'yelp', -10); X.sf(tLeap + 0.05, 'boing', -12);
  X.sf(tMove + 0.1, 'whoosh', -16); X.sf(tBox, 'fwoosh', -14); X.sf(tSide, 'pop', -12);
  X.sf(tExc, 'scan', -15); X.sf(tOne, 'crack', -14);
  X.sf(tSo6 - 0.05, 'whoosh', -12); X.sf(tPump - 0.2, 'pop', -14); X.sf(tKeep, 'hum', -16); X.sf(tPB + 0.2, 'whoosh', -15); X.sf(tGen + 0.12, 'ding', -12);
  X.sf(tBut7 - 0.05, 'whoosh', -13); X.sf(tSo8, 'scan', -14); X.sf(tJets - 0.2, 'bubbles', -10); X.sf(tAnd8, 'whoosh', -13); X.sf(tAnd8 + 0.25, 'bubbles', -12);
  X.sf(tNow9, 'lowhit', -8); NIGHTS.forEach((n, i) => X.sf(n + 0.04, 'doorbell', i ? -12 : -11));
  return X.done({ music: { t0: 0, t1: tNow9, gainRel: -18 }, beds: [] });
}
