// kit/wide/v3s200.js v2 (s200 "How You Invented the Hot Tub", REBUILD 2026-11-26 after the creator: "zoomed in too much, you can't see anything",
// "the pictures were not flowing", graphics "more alive, more professional"). v1 = v3s200.js.v1. Shot list: READY-NEXT\s200-SHOTLIST.md.
// Same voice + timeline + script. Every new place opens WIDE or MEDIUM-WIDE (new plates lake200_w, yard200_w, yard200_x, yard200_m in kit/plates/sets200.js),
// people in medium shots (head ~25-35% of the width), and ONE living X-ray of the REAL tub in the yard (kit/wide/v3s200xray.js) replaces the 3 abstract
// boards: it wipes over the tub in the scene (the fire moves from under the tub into the side box, hot at one end, the pump loop, the air jets). No full-screen boards.
// Innocent pictures only: a normal one-piece swimsuit, nobody touches, the bubbles hit her UPPER BACK, smiles only.
import { S0, ss, cl, lerp, pt, layer, regPlate, PL, PW, PH } from '../lib/short.js';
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
  const tFreeze = w(1, 'freezing'), tFill = w(2, 'fill'), tTub = w(2, 'tub'), tLight = w(2, 'light'), tFire = w(2, 'fire');
  const tClever = L0(3), tBut3 = w(3, 'but'), tSit = w(3, 'sit'), tLeap = tSit + 0.08;
  const tSo4 = L0(4), tMove = w(4, 'move'), tBox = w(4, 'box'), tSide = w(4, 'side');
  const tExc = L0(5), tOne = w(5, 'one');
  const tSo6 = L0(6), tPump = w(6, 'pump'), tKeep = w(6, 'and'), tAll = w(6, 'all');
  const tGen = L0(7), tBut7 = w(7, 'but'), tHarder = w(7, 'harder');
  const tSo8 = L0(8), tJets = w(8, 'jets'), tAnd8 = w(8, 'and'), tHits = w(8, 'hits');
  const tNow9 = L0(9), tEvery = w(9, 'every');
  // ===== 1. WIDE lake at sunset (frame 0): her waist-deep, splashing, a slow creep in -> 2. "freezing": MEDIUM on her, frost races out, she hugs herself =====
  const LW = 'lake200_w', glw = X.place(LW, 'head', 'gf200', 'lakeShock', {}, 0.25, 1), wyW = glw.hy + 2.75 * glw.r, tA2 = tFreeze - 0.32;
  const zLW = X.headZ(glw, 170);
  X.shot(LW, 0, tA2, { label: '1 WIDE the lake: she loves getting wet', cam: X.KC(0, [[0, glw.hx + 0.5 * glw.r, glw.hy + 2.2 * glw.r, zLW], [tA2, glw.hx + 0.4 * glw.r, glw.hy + 1.8 * glw.r, zLW * 1.12]]),
    people: [X.who('gf', glw, [[-0.6, 'lakeShock', { at: tFreeze + 0.6 }]], { clipBelow: wyW })],
    fore: [(g, tl, v, t) => { const r = glw.r; G.ripples(g, glw.hx, wyW + 6, r * 2.6, r * 0.55, t, 1); G.splash(g, glw.hx - 1.6 * r, wyW - 10, t, 1, { per: 0.53, sp: 9 * r, r: 0.12 * r }); G.splash(g, glw.hx + 2.0 * r, wyW - 10, t + 0.26, 1, { per: 0.53, sp: 9 * r, r: 0.12 * r }); }] });
  regPlate(LW, (g, tl, v, so, t) => { for (let i = 0; i < 16; i++) { const y = wyW - 260 + i * 22, wd = 20 + 120 * (1 - i / 16) * (0.6 + 0.4 * sin(t * 2 + i)); g.fillStyle = `rgba(255,220,170,${(0.3 + 0.25 * sin(t * 3 + i * 1.7)).toFixed(3)})`; g.fillRect(glw.hx + 260 - wd / 2 + 16 * sin(t + i), y, wd, 5); } });
  const LK = 'lake200_a', gl = X.place(LK, 'head', 'gf200', 'lakeShock', {}, 0.25, 1), wy = gl.hy + 2.75 * gl.r, zL = X.headZ(gl, 330);
  const lakeFx = (g, tl, v, t) => { const k0 = 1 - ss((t - tFreeze + 0.1) / 0.25), kF = cl((t - tFreeze) / 0.7), r = gl.r;
    G.ripples(g, gl.hx, wy + 6, r * 2.6, r * 0.55, t, 1, kF > 0.3 ? '235,248,255' : '255,255,255'); G.frost(g, gl.hx, wy + 0.4 * r, r * 5.5, r * 1.2, kF, t, wy - 4);
    if (k0 > 0) { G.splash(g, gl.hx - 1.6 * r, wy - 10, t, k0, { per: 0.53, sp: 9 * r, r: 0.1 * r }); G.splash(g, gl.hx + 2.0 * r, wy - 10, t + 0.26, k0, { per: 0.53, sp: 9 * r, r: 0.1 * r }); }
    if (t > tFreeze + 0.15) for (let i = 0; i < 3; i++) { const ph = ((t - tFreeze) * 1.3 + i / 3) % 1; g.fillStyle = `rgba(255,255,255,${(0.7 * sin(PI * ph)).toFixed(3)})`; g.beginPath(); g.arc(gl.hx + 0.85 * r + ph * r * 1.4, gl.hy + 0.35 * r - ph * r * 0.9, r * (0.12 + 0.25 * ph), 0, 7); g.fill(); } };
  X.shot(LK, tA2, L0(2), { label: '2 MEDIUM freezing: frost, she shivers', cam: X.KC(tA2, [[tA2, gl.hx + 0.6 * gl.r, gl.hy + 1.5 * gl.r, zL * 0.96], [L0(2), gl.hx + 0.5 * gl.r, gl.hy + 1.4 * gl.r, zL * 1.04]]),
    people: [X.who('gf', gl, [[-0.6, 'lakeShock', { at: tFreeze + 0.6 }]], { clipBelow: wy })], fore: [lakeFx] });
  regPlate(LK, (g, tl, v, so, t) => { const sx = gl.hx + 220; for (let i = 0; i < 14; i++) { const y = wy - 380 + i * 32, wd = 30 + 150 * (1 - i / 14) * (0.6 + 0.4 * sin(t * 2 + i)); g.fillStyle = `rgba(255,220,170,${(0.35 + 0.25 * sin(t * 3 + i * 1.7)).toFixed(3)})`; g.fillRect(sx - wd / 2 + 20 * sin(t + i), y, wd, 6); } });
  X.whip(tA2, { zoom: 0.12 });
  X.over.push((g, t) => { if (t >= tFreeze && t < L0(2) + 0.1) G.frostEdge(g, ss((t - tFreeze) / 0.5), t); });
  // ===== 3. WIDE yard (whip pan): YOU beside the whole tub, the hose fills it -> 4. push in to the tub on "light a fire": the fire bursts under it =====
  const tW = (t) => lerp(0.82, TUB.water, ss((t - tFill + 0.1) / (tTub + 0.35 - tFill)));
  const waterFx = (ang, hoseOn) => (g, tl, v, so, t) => { const rimP = ring(ang, TUB.r - 0.05, TUB.rim), h = tW(t), wp = ring(ang, TUB.r * 0.965, h), e = ellOf(wp), HO = pt(ang, 'hose');
    g.save(); poly(g, rimP); g.clip(); const gr = g.createLinearGradient(0, e.cy - e.ry, 0, e.cy + e.ry); gr.addColorStop(0, '#5FC8D8'); gr.addColorStop(1, '#2F98B0'); g.fillStyle = gr; poly(g, wp); g.fill(); g.lineWidth = 4; g.strokeStyle = 'rgba(18,14,24,0.6)'; g.stroke();
    const hk = hoseOn && t > tFill - 0.25 && t < tTub + 0.45, hit = [HO[0] + e.rx * 0.08, e.cy - 0.2 * e.ry]; if (hk) G.ripples(g, hit[0], hit[1], e.rx * 0.25, e.ry * 0.25, t * 2, 1);
    G.boil(g, e.cx, e.cy, e.rx * 0.9, e.ry * 0.85, t, ss((t - tBut3 - 0.1) / 0.5));
    if (hk) { g.save(); g.lineCap = 'round'; const x0 = HO[0] + 4, y0 = HO[1] + 4; for (const [c, wd] of [['#120e18', 16], ['#9FE6F2', 10], ['rgba(255,255,255,0.8)', 3]]) { g.strokeStyle = c; g.lineWidth = wd; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + 20, y0 + 6, hit[0], hit[1]); g.stroke(); } g.restore(); }
    g.restore(); if (t > tBut3) G.steam(g, e.cx, e.cy, e.rx * 1.2, t, ss((t - tBut3) / 0.5), { n: 16, rise: 900, r: 70 * e.rx / 400, life: 1.3 }); };
  const YW = 'yard200_w', youW = X.place(YW, 'you', 'you05', 'calmWatch', { ex: 'proud' }, 0.27, 1), FW = pt(YW, 'fire'), eW = ellOf(ring(YW, TUB.r, TUB.rim)), bW = tubBox(pjOf(YW));
  const fitZ = (x0, x1) => Math.max(0.68, Math.min(1.3, 1080 * 0.86 / (x1 - x0))), zW0 = fitZ(youW.hx - 1.6 * youW.r, bW[2]), cxW = (youW.hx - 1.6 * youW.r + bW[2]) / 2, zW1 = 1.12;
  X.shot(YW, L0(2), tClever, { label: '3+4 WIDE yard: fill the tub, then push in: the fire', cam: X.KC(L0(2), [[L0(2), cxW, (bW[1] + bW[3]) / 2 - 120, zW0], [tLight - 0.2, cxW + 10, (bW[1] + bW[3]) / 2 - 100, zW0 * 1.04], [tFire + 0.15, (bW[0] + bW[2]) / 2 + 20, (bW[1] + bW[3]) / 2 + 60, zW1], [tClever, (bW[0] + bW[2]) / 2 + 20, (bW[1] + bW[3]) / 2 + 50, zW1 * 1.03]]),
    people: [X.who('you', youW, [[2.0, 'calmWatch', { ex: 'proud' }]], {})],
    fore: [layer(YW, 'mid', { after: (g, tl, v, t) => { const kf = t < tFire ? 0 : min(1.15, 1.15 * ss((t - tFire) / 0.3)) - 0.15 * ss((t - tFire - 0.3) / 0.3); if (kf > 0) G.fire(g, FW[0], FW[1] + 12, 1.0, t, kf, { spread: 1.3 }); else G.glow(g, FW[0], FW[1], 70, 'rgba(255,110,40,0.35)', 0.6); } })] });
  regPlate(YW, waterFx(YW, true));
  X.key(L0(2), tClever, 'tub', () => bW);
  X.whip(L0(2), { dx: 150 });
  // ===== 5. "Clever." MEDIUM: YOU beside the tub, a proud nod; "But it gets so hot": the water boils, steam pours up -> a steam wipe =====
  const YA = 'yard200_a', you = X.place(YA, 'you', 'you05', 'calmWatch', { ex: 'proud' }, 0.27, 1), zY = X.headZ(you, 320), eA = ellOf(ring(YA, TUB.r, TUB.rim)), tSteam = tBut3 + 0.78;
  X.shot(YA, tClever, tSteam, { label: '5 MEDIUM Clever: YOU nods, the water boils', cam: X.KC(tClever, [[tClever, you.hx + 1.3 * you.r, you.hy + 2.2 * you.r, zY], [tBut3, you.hx + 1.5 * you.r, you.hy + 2.3 * you.r, zY * 1.02], [tSteam, you.hx + 2.2 * you.r, you.hy + 2.6 * you.r, zY * 0.98]]),
    people: [X.who('you', you, [[tClever - 0.2, 'proudNod', { at: 0.45 }]], {})], fore: [layer(YA, 'mid')] });
  regPlate(YA, waterFx(YA, false));
  X.over.push((g, t) => { const u = (t - (tSteam - 0.3)) / 0.55; if (u <= 0 || u >= 1) return; const k = sin(PI * u); g.save(); for (let i = 0; i < 18; i++) { const x = (i * 131) % 1180 - 50, y = 2100 - 2200 * k + ((i * 97) % 500), r = 260 + (i % 4) * 60; g.fillStyle = `rgba(250,252,255,${(0.92 * k).toFixed(3)})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.restore(); });
  // ===== 6. MEDIUM-WIDE rim: she sits on the back rim (feet in the water), it sizzles on "sit", she yelps and leaps =====
  const YS = 'yard200_s', gs = X.place(YS, 'seat', 'gf200', 'rimLeap', { at: 9 }, 0.25, 1, { by: 'hip' }), zS = X.headZ(gs, 270), FA = Math.atan2(0.75 - TUB.x, 0.25 - TUB.z), knee = X.proj(YS, [TUB.x - sin(FA) * (TUB.r - 0.16), TUB.water, TUB.z - cos(FA) * (TUB.r - 0.16)]), wS = ring(YS, TUB.r * 0.965, TUB.water), eWS = ellOf(wS), SEAT = pt(YS, 'seat');
  X.shot(YS, tSteam, tSo4, { label: '6 MEDIUM-WIDE the hot rim: she sits, yelps, leaps', cam: X.KC(tSteam, [[tSteam, gs.hx + 20, gs.hy + 2.6 * gs.r, zS * 0.98], [tLeap - 0.05, gs.hx + 10, gs.hy + 2.6 * gs.r, zS * 1.02], [tLeap + 0.5, gs.hx + 40, gs.hy + 2.9 * gs.r, zS * 0.97], [tSo4, gs.hx + 40, gs.hy + 3.0 * gs.r, zS * 0.95]]),
    people: [X.who('gf', gs, [[tSteam - 0.6, 'rimLeap', { at: tLeap - tSteam + 0.6 }]], { clipBelow: knee[1] })],
    fore: [layer(YS, 'mid', { after: (g, tl, v, t) => { const u = t - tLeap; if (u > -0.35 && u < 0.2) { const k = cl((u + 0.35) / 0.3); G.glow(g, SEAT[0], SEAT[1], 260, 'rgba(255,80,40,0.7)', k); G.steam(g, SEAT[0], SEAT[1], 260, t * 2, k, { n: 8, rise: 260, r: 34, life: 0.5 }); } G.steamBurst(g, SEAT[0], SEAT[1] - 40, u, 1.4); } })] });
  regPlate(YS, (g, tl, v, so, t) => { (globalThis.SEATS = globalThis.SEATS || []).push([SEAT[0] - 260, SEAT[0] + 260, SEAT[1]]); g.save(); poly(g, wS); g.clip(); G.boil(g, eWS.cx, eWS.cy, eWS.rx, eWS.ry, t, 0.8); g.restore(); G.steam(g, eWS.cx, eWS.cy, eWS.rx * 1.6, t, 0.8, { n: 14, rise: 800, r: 60, life: 1.5, alpha: 0.8 }); });
  X.shake(tLeap, 22, 0.35);
  // ===== 7+8. WIDE x-ray yard: the scan line opens the real tub; the fire slides from under it into the side box; push in: heat flows through the pipes =====
  const YX = 'yard200_x', youX = X.place(YX, 'you', 'you05', 'calmWatch', { ex: 'proud' }, 0.27, 1), bX = tubBox(pjOf(YX)), ST = pt(YX, 'stove'), pjX = pjOf(YX);
  const zX0 = fitZ(youX.hx - 1.6 * youX.r, ST[0] + 0.3 * (ST[0] - bX[2]) + 60), cX0 = (youX.hx - 1.6 * youX.r + ST[0] + 60) / 2, zX1 = 1.15, tPush = tBox - 0.55;
  X.shot(YX, tSo4, tExc, { label: '7+8 WIDE x-ray: the fire moves into a box on the side', so: { diagram: true }, cam: X.KC(tSo4, [[tSo4, cX0, (bX[1] + bX[3]) / 2 - 140, zX0], [tPush, cX0 + 20, (bX[1] + bX[3]) / 2 - 120, zX0 * 1.04], [tBox + 0.2, (bX[2] + ST[0]) / 2 - 60, (bX[1] + bX[3]) / 2 - 40, zX1], [tExc, (bX[2] + ST[0]) / 2 - 50, (bX[1] + bX[3]) / 2 - 40, zX1 * 1.03]]),
    people: [X.who('you', youX, [[tSo4 - 1, 'calmWatch', { ex: 'proud' }], [tSide - 0.2, 'proudNod', { at: 0.3 }]], {})], fore: [layer(YX, 'mid')] });
  regPlate(YX, (g, tl, v, so, t) => { if (t < tSo4 - 0.05 || t > tExc + 0.05) return; xray(g, pjX, t, { k: ss((t - tSo4 - 0.05) / 0.5), fireX: ss((t - tMove) / (tBox - tMove + 0.2)), heat: t < tBox ? 'under' : 'mix', flowK: ss((t - tBox - 0.1) / 0.4) }); });
  X.key(tSo4, tPush, 'tub', () => bX);
  X.sf(tSo4 + 0.05, 'scan', -13);
  // ===== 9. MEDIUM-WIDE her in the tub, the x-ray stays on: hot (red) at the stove end, frozen blue at her end, she shivers =====
  const YM = 'yard200_m', gmC = X.place(YM, [TUB.x - 0.38, TUB.water + 0.3, TUB.z - 0.22], 'gf200', 'lakeShock', {}, 0.25, 1), wMC = X.proj(YM, [TUB.x - 0.38, TUB.water, TUB.z - 0.22])[1], pjM = pjOf(YM), faceM = faceOf(YM), bM = tubBox(pjM), STM = pt(YM, 'stove'), zM = fitZ(bM[0] - 40, STM[0] + 120), cM = (bM[0] - 40 + STM[0] + 120) / 2;
  X.shot(YM, tExc, tSo6, { label: '9 MEDIUM-WIDE x-ray: only hot at one end, she shivers', so: { diagram: true }, cam: X.KC(tExc, [[tExc, cM, (gmC.hy + bM[3]) / 2, zM], [tSo6, cM - 10, (gmC.hy + bM[3]) / 2 - 10, zM * 1.05]]),
    people: [X.who('gf', gmC, [[tExc - 1.0, 'lakeShock', { at: 0.75 }]], { clipBelow: wMC })],
    fore: [layer(YM, 'mid', { after: (g, tl, v, t) => xray(g, pjM, t, { k: ss((t - tExc + 0.05) / 0.35), face: faceM, fireX: 1, heat: 'oneEnd', ice: ss((t - tOne + 0.3) / 0.5), flowK: 1 }) })] });
  // ===== 10+11. night: the pump on its crate, the x-ray pipes flowing in a loop -> pull back: YOU yawning, the moon arcs over, dawn; "Genius." a gleam =====
  const YC = 'yard200_c', PC = pt(YC, 'pump'), yc = X.place(YC, 'you', 'you05', 'yawnShort', {}, 0.27, 1), zC = X.headZ(yc, 330), FAN = pt(YC, 'fan'), tDawn = tGen - 0.35, tPB = tKeep + 0.1, pjC = pjOf(YC);
  X.shot(YC, tSo6, tBut7, { label: '10+11 night: the pump loop, pull back: all night, Genius', so: { diagram: true }, cam: X.KC(tSo6, [[tSo6, (PC[0] + yc.hx) / 2 + 40, (PC[1] + yc.hy) / 2 + 60, zC * 0.95], [tPB, (PC[0] + yc.hx) / 2 + 60, (PC[1] + yc.hy) / 2 + 80, zC * 1.02], [tPB + 0.7, 810, 1500, 0.7], [tBut7, 810, 1500, 0.72]]),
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
  // ===== 12. dawn, MEDIUM-WIDE: her in the tub, unimpressed, "harder": a firm nod -> 13. the x-ray wipes on: a blower, the air pipe, tiny nozzles, bubble streams =====
  const gm = X.place(YM, 'head', 'gf200', 'tubMeh', {}, 0.25, 1), wM = pt(YM, 'water')[1], zM2 = X.headZ(gm, 250), BACK = [TUB.x - Math.sin(faceM) * 0.48, TUB.water - 0.12, TUB.z - Math.cos(faceM) * 0.48];
  const dawnTint = (g, tl, v, so, t) => { g.save(); const gr = g.createLinearGradient(0, 0, 0, PH * 0.45); gr.addColorStop(0, 'rgba(255,160,120,0.30)'); gr.addColorStop(1, 'rgba(255,200,130,0.12)'); g.fillStyle = gr; g.fillRect(0, 0, PW, PH * 0.45); g.restore(); G.steam(g, gm.hx + 3.5 * gm.r, wM - 20, gm.r * 6, t, 0.35, { n: 6, rise: 600, r: 50, life: 2.6, alpha: 0.5 }); };
  X.shot(YM, tBut7, tAnd8, { label: '12+13 MEDIUM-WIDE harder -> x-ray: air through tiny jets', so: { diagram: true, dawn: 1 }, cam: X.KC(tBut7, [[tBut7, gm.hx + 30, gm.hy + 2.3 * gm.r, zM2], [tSo8, gm.hx + 20, gm.hy + 2.2 * gm.r, zM2 * 1.05], [tSo8 + 0.5, (bM[0] + bM[2]) / 2 + 60, gm.hy + 2.6 * gm.r, zM2 * 0.94], [tAnd8, (bM[0] + bM[2]) / 2 + 50, gm.hy + 2.6 * gm.r, zM2 * 0.97]]),
    people: [X.who('gf', gm, [[tBut7 - 0.5, 'tubMeh', { hardAt: tHarder - tBut7 + 0.5 }]], { clipBelow: wM })],
    fore: [layer(YM, 'mid', { after: (g, tl, v, t) => { G.ripples(g, gm.hx + 0.2 * gm.r, wM + 6, gm.r * 2.0, gm.r * 0.42, t, 0.9); if (t > tSo8 - 0.05) xray(g, pjM, t, { k: ss((t - tSo8 + 0.05) / 0.5), face: faceM, fireX: 1, heat: 'cool', jets: ss((t - tJets + 0.25) / 0.4), jetAt: BACK }); } })] });
  regPlate(YM, (g, tl, v, so, t) => { if (t > tBut7 - 0.1 && t < tAnd8 + 0.1) dawnTint(g, tl, v, so, t); });
  X.whip(tBut7, { dx: -150 });
  // ===== 14. MEDIUM: closer on her: the bubbles hit her UPPER BACK, she relaxes (spa-happy smile) =====
  const YB = 'yard200_b', gb = X.place(YB, 'head', 'gf200', 'tubMeh', {}, 0.25, 1), wB = pt(YB, 'water')[1], zB = X.headZ(gb, 330), backPt = [gb.hx - 1.25 * gb.r, wB + 8];
  X.shot(YB, tAnd8, tNow9, { label: '14 MEDIUM the jet on her back: she relaxes', cam: X.KC(tAnd8, [[tAnd8, gb.hx - 0.2 * gb.r, gb.hy + 1.9 * gb.r, zB * 0.97], [tNow9, gb.hx - 0.1 * gb.r, gb.hy + 1.7 * gb.r, zB * 1.04]]),
    people: [X.who('gf', gb, [[tAnd8 - 0.4, 'tubBliss', { at: tHits - tAnd8 + 0.5 }]], { clipBelow: wB })],
    fore: [layer(YB, 'mid', { after: (g, tl, v, t) => { G.ripples(g, gb.hx + 0.2 * gb.r, wB + 6, gb.r * 2.0, gb.r * 0.42, t, 0.9); const k = ss((t - tAnd8 - 0.05) / 0.3); if (k <= 0) return; const [bx, by] = backPt;
      g.save(); g.fillStyle = `rgba(245,255,255,${(0.85 * k).toFixed(3)})`; for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI + t * 6, rr = gb.r * (0.5 + 0.25 * sin(t * 13 + i)); g.beginPath(); g.ellipse(bx + cos(a) * rr * 0.9, by + sin(a) * rr * 0.22, gb.r * 0.32, gb.r * 0.12, 0, 0, 7); g.fill(); } g.restore();
      G.splash(g, bx, by - 6, t, k * 0.8, { per: 0.36, sp: 8 * gb.r, r: 0.13 * gb.r }); G.bubbles(g, bx + 0.3 * gb.r, by + 6, gb.r * 1.2, gb.r * 0.5, t, k, { n: 14, r: 0.14 * gb.r, speed: 2.4 }); G.steam(g, gb.hx, wB - 10, gb.r * 5, t, 0.5 * k, { n: 6, rise: 500, r: 46, life: 2.2, alpha: 0.6 }); } })] });
  regPlate(YB, (g, tl, v, so, t) => { G.steam(g, gb.hx + 3.5 * gb.r, wB - 20, gb.r * 6, t, 0.35, { n: 6, rise: 600, r: 50, life: 2.6, alpha: 0.5 }); });
  X.whip(tAnd8, { zoom: 0.14 });
  // ===== 15. THE TWIST (music stops + a low hit + a push-in): the Dutch back door from inside; every night she is there with a towel (3 nights) =====
  const DR = 'door200_a', gd = X.place(DR, 'head', 'gf200c', 'doorHi', {}, 0.3, 1), zD = X.headZ(gd, 320), SKY = pt(DR, 'sky');
  const NIGHTS = [tNow9, tNow9 + (tEvery - tNow9) * 0.95, tEvery + 0.42], TOW = ['#4FC8B0', '#FFD24A', '#FF8AB8'], nightOf = (t) => (t < NIGHTS[1] ? 0 : t < NIGHTS[2] ? 1 : 2);
  regPlate(DR, (g, tl, v, so, t) => { const n = nightOf(t); G.moon(g, SKY[0] - 120 + n * 140, SKY[1] - 60 - n * 30, 40, [0, 0.35, 0.65][n]); });
  X.shot(DR, tNow9, END, { label: '15 twist: the back door, every night', cam: X.KC(tNow9, [[tNow9, gd.hx + 10, gd.hy + 2.1 * gd.r, zD * 0.96], [END, gd.hx + 5, gd.hy + 1.9 * gd.r, zD * 1.16]]),
    people: [X.who('gf', gd, [[tNow9 - 0.5, 'doorHi', {}]], {})], fore: [layer(DR, 'mid'), (g, tl, v, t) => { const S = X.jointAt(gd, 'doorHi', t - (tNow9 - 0.5), {}, 'S'); G.towel(g, [S[0] + 0.1 * gd.r, S[1] - 0.05 * gd.r], gd.r, TOW[nightOf(t)], t); }] });
  X.over.push((g, t) => { for (const n of NIGHTS.slice(1)) { const u = (t - n + 0.05) / 0.12; if (u > 0 && u < 1) { g.fillStyle = `rgba(5,8,25,${(0.35 * sin(PI * u)).toFixed(3)})`; g.fillRect(0, 0, 1080, 1920); } } });
  X.shake(tNow9 + 0.02, 10, 0.2);
  // ---------- captions (the facts words in green; never the double-meaning words) + sound ----------
  X.caps({ em: ['freezing', 'tub', 'fire', 'box', 'pump', 'jets'], yAt: () => 1400 });
  for (const t of [0.05, 0.58, 1.11, 1.64]) X.sf(t, 'splash', -15);
  X.sf(tFreeze - 0.05, 'crack', -11); X.sf(tFreeze, 'wind', -15); X.sf(tFreeze + 0.25, 'rattle', -18);
  X.sf(L0(2) - 0.1, 'whoosh', -12); X.sf(tFill - 0.2, 'pour', -14); X.sf(tFire - 0.05, 'fwoosh', -9); X.sf(tFire + 0.25, 'sizzle', -20);
  X.sf(tClever + 0.12, 'ding', -18); X.sf(tBut3 + 0.1, 'bubbles', -12); X.sf(tSteam - 0.3, 'whoosh', -13);
  X.sf(tLeap - 0.3, 'sizzle', -12); X.sf(tLeap, 'yelp', -10); X.sf(tLeap + 0.05, 'boing', -12);
  X.sf(tMove + 0.1, 'whoosh', -16); X.sf(tBox, 'fwoosh', -14); X.sf(tSide, 'pop', -12);
  X.sf(tExc, 'scan', -15); X.sf(tOne, 'crack', -14);
  X.sf(tSo6 - 0.05, 'whoosh', -12); X.sf(tPump - 0.2, 'pop', -14); X.sf(tKeep, 'hum', -16); X.sf(tPB + 0.2, 'whoosh', -15); X.sf(tGen + 0.12, 'ding', -12);
  X.sf(tBut7 - 0.05, 'whoosh', -13); X.sf(tSo8, 'scan', -14); X.sf(tJets - 0.2, 'bubbles', -10); X.sf(tAnd8, 'whoosh', -13); X.sf(tAnd8 + 0.25, 'bubbles', -12);
  X.sf(tNow9, 'lowhit', -8); NIGHTS.forEach((n, i) => X.sf(n + 0.04, 'doorbell', i ? -12 : -11));
  return X.done({ music: { t0: 0, t1: tNow9, gainRel: -18 }, beds: [] });
}
