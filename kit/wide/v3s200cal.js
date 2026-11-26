// kit/wide/v3s200.js (s200 "How You Invented the Hot Tub", HYBRID D library build, 2026-11-25). Built on kit/lib (short.js) + NEW files only:
// kit/plates/sets200.js (one lakeside backyard, 6 cameras), v3s200gfx.js (4 one-off invention boards + flames/steam/frost/bubbles), v3s200acts.js (the girlfriend).
// Journey: the freezing lake -> the backyard tub (fill, fire, too hot) -> INTO the tub's cross-section (blueprint -> thermal -> pump paper) -> the pump all night
//          -> her in the tub (wants it harder) -> into the x-ray (air jets) -> back out: the jet on her back -> TWIST: the back door, every night.
// Continuity: dusk -> night (the pump, moon arcs) -> dawn ("Genius") -> the tub at dawn -> nights at the door. The fire moves from UNDER the tub (yard200_a/s)
// to the side box (boards, yard200_b/c, door). Innocent pictures only: the jokes live in the words; nobody touches; a normal one-piece swimsuit.
import { S0, ss, cl, lerp, contact, pt, layer, regPlate, PW, PH } from '../lib/short.js';
import * as G from './v3s200gfx.js';
import './v3s200acts.js';
const ANG = ['lake200_a', 'yard200_a', 'yard200_s', 'yard200_b', 'yard200_c', 'door200_a'];
const X = await S0('s200-invented-hot-tub', ANG);
const { sin, cos, max, min, PI, abs, hypot } = Math;
const TUB = { x: 0, z: -1.6, r: 0.78, rim: 1.25, water: 1.05 };   // = kit/plates/sets200.js TUB
// measured word onsets (ffmpeg silencedetect on _take.wav, -32 dB / 35 ms gaps): [word index in the line, start s]; the letters spread between them
const ANCH = { 1: [[5, 1.55], [9, 1.98]], 3: [[1, 7.17], [6, 8.17]], 4: [[1, 9.99], [8, 11.49]], 5: [[1, 13.31]], 6: [[5, 15.85]], 7: [[1, 18.72]], 8: [[7, 22.17]], 9: [[2, 24.89]] };
for (const [n, A] of Object.entries(ANCH)) { const L = X.T.lines[n - 1], W = L.words, B = [[0, L.t0 + 0.04], ...A, [W.length, L.t1 - 0.08]];
  for (let s = 0; s + 1 < B.length; s++) { const [i0, a] = B[s], [i1, b] = B[s + 1], wt = W.slice(i0, i1).map((w) => max(2, w[0].replace(/[^A-Za-z0-9]/g, '').length) + 1.2), tot = wt.reduce((p, q) => p + q, 0); let c = a;
    for (let i = i0; i < i1; i++) { const d = (b - a) * wt[i - i0] / tot; W[i][1] = c; W[i][2] = c + d; c += d; } } }
// a 3D circle (radius r at height y around the tub) projected into a plate -> polygon
const ring = (ang, r, y, n = 48) => { const P = []; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; P.push(X.proj(ang, [TUB.x + r * sin(a), y, TUB.z + r * cos(a)])); } return P; };
const poly = (g, P) => { g.beginPath(); P.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); };
const ellOf = (P) => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y] of P) { x0 = min(x0, x); x1 = max(x1, x); y0 = min(y0, y); y1 = max(y1, y); } return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, rx: (x1 - x0) / 2, ry: (y1 - y0) / 2 }; };
export default function spec() {
  const { w, L0 } = X, END = X.dur;
  const tFreeze = w(1, 'freezing'), tCold = w(1, 'but');
  const tFill = w(2, 'fill'), tTub = w(2, 'tub'), tLight = w(2, 'light'), tFire = w(2, 'fire');
  const tClever = L0(3), tBut3 = w(3, 'but'), tHot = w(3, 'hot'), tShe = w(3, 'she'), tSit = w(3, 'sit'), tLeap = tSit + 0.08;
  const tSo4 = L0(4), tMove = w(4, 'move'), tBox = w(4, 'box'), tSide = w(4, 'side');
  const tExc = L0(5), tOne = w(5, 'one');
  const tSo6 = L0(6), tPump = w(6, 'pump'), tKeep = w(6, 'and'), tAll = w(6, 'all');
  const tGen = L0(7), tBut7 = w(7, 'but'), tHarder = w(7, 'harder');
  const tSo8 = L0(8), tJets = w(8, 'jets'), tAnd8 = w(8, 'and'), tHits = w(8, 'hits');
  const tNow9 = L0(9), tEvery = w(9, 'every');
  // ===== A. FRAME 0 -> line 1: the freezing lake. ONE continuous creep on her: splashing, grinning (water flying) -> "freezing": frost races
  //          out across the water from her, she recoils + hugs herself, teeth chattering, a frost edge on the frame. Out: a whip pan to the shore =====
  const LK = 'lake200_a', gl = X.place(LK, 'head', 'gf200', 'lakeShock', {}, 0.25, 1), wy = gl.hy + 2.75 * gl.r, zL = X.headZ(gl, 400);
  const camA = X.KC(0, [[0, gl.hx + 0.9 * gl.r, gl.hy + 0.45 * gl.r, zL * 0.98], [tFreeze - 0.05, gl.hx + 0.8 * gl.r, gl.hy + 0.7 * gl.r, zL * 1.1], [tFreeze + 0.3, gl.hx + 0.5 * gl.r, gl.hy + 0.65 * gl.r, zL * 1.04], [L0(2), gl.hx + 0.4 * gl.r, gl.hy + 0.75 * gl.r, zL * 1.12]]);
  const lakeFx = (g, tl, v, t) => { const k0 = 1 - ss((t - tFreeze + 0.1) / 0.25), kF = cl((t - tFreeze) / 0.7), r = gl.r;
    G.ripples(g, gl.hx, wy + 6, r * 2.6, r * 0.55, t, 1, kF > 0.3 ? '235,248,255' : '255,255,255');
    G.frost(g, gl.hx, wy + 0.4 * r, r * 5.5, r * 1.2, kF, t, wy - 4);
    if (k0 > 0) { G.splash(g, gl.hx - 1.6 * r, wy - 10, t, k0, { per: 0.53, sp: 9 * r, r: 0.1 * r }); G.splash(g, gl.hx + 2.0 * r, wy - 10, t + 0.26, k0, { per: 0.53, sp: 9 * r, r: 0.1 * r }); }
    if (t > tFreeze + 0.15) for (let i = 0; i < 3; i++) { const ph = ((t - tFreeze) * 1.3 + i / 3) % 1, mx = gl.hx + 0.85 * r + ph * r * 1.4, my = gl.hy + 0.35 * r - ph * r * 0.9; g.fillStyle = `rgba(255,255,255,${(0.7 * sin(PI * ph)).toFixed(3)})`; g.beginPath(); g.arc(mx, my, r * (0.12 + 0.25 * ph), 0, 7); g.fill(); } };   // breath puffs
  X.shot(LK, 0, L0(2), { label: 'A the freezing lake: splash -> frost, she recoils', cam: camA, people: [X.who('gf', gl, [[-0.6, 'lakeShock', { at: tFreeze + 0.6 }]], { clipBelow: wy })], fore: [lakeFx] });
  regPlate(LK, (g, tl, v, so, t) => { const sx = gl.hx + 220; for (let i = 0; i < 14; i++) { const y = wy - 380 + i * 32, wd = 30 + 150 * (1 - i / 14) * (0.6 + 0.4 * sin(t * 2 + i)); g.fillStyle = `rgba(255,220,170,${(0.35 + 0.25 * sin(t * 3 + i * 1.7)).toFixed(3)})`; g.fillRect(sx - wd / 2 + 20 * sin(t + i), y, wd, 6); } });   // sunset glitter on the water
  X.over.push((g, t) => { if (t >= tFreeze && t < L0(2) + 0.1) G.frostEdge(g, ss((t - tFreeze) / 0.5), t); });
  // ===== B. line 2-3a in the yard (one plate, the camera follows the action): YOU beside the tub; the hose FILLS it (water rises); tilt down: the fire
  //          bursts on "fire"; "Clever." back up to YOU: a proud nod; "But it gets so hot": the water boils, steam pours up -> a steam wipe =====
  const YA = 'yard200_a', you = X.place(YA, 'you', 'you05', 'calmWatch', { ex: 'proud' }, 0.27, 1), zY = X.headZ(you, 410), FIRE = pt(YA, 'fire'), HOSE = pt(YA, 'hose');
  const rimA = ring(YA, TUB.r - 0.05, TUB.rim), eRim = ellOf(rimA), tW = (t) => lerp(0.82, TUB.water, ss((t - tFill + 0.1) / (tTub + 0.35 - tFill)));
  const tSteam = tBut3 + 0.95;
  const camB = X.KC(L0(2), [[L0(2), you.hx + 250, you.hy + 1.4 * you.r, zY], [tFill - 0.05, you.hx + 330, you.hy + 1.6 * you.r, zY * 1.02], [tFill + 0.45, 1050, eRim.cy - 40, 1.06], [tLight, 1040, eRim.cy + 20, 1.08],
    [tFire, FIRE[0] + 40, FIRE[1] - 620, 1.08], [tClever - 0.15, FIRE[0] + 40, FIRE[1] - 660, 1.08], [tClever + 0.25, you.hx + 260, you.hy + 1.4 * you.r, zY * 1.05], [tBut3, you.hx + 280, you.hy + 1.4 * you.r, zY * 1.07],
    [tBut3 + 0.5, 1050, eRim.cy + 60, 1.08], [tSteam, 1050, eRim.cy - 40, 1.16]]);
  const yardFx = (g, tl, v, t) => { const kf = t < tFire ? 0 : min(1.15, 1.15 * ss((t - tFire) / 0.3)) - 0.15 * ss((t - tFire - 0.3) / 0.3);
    if (kf > 0) G.fire(g, FIRE[0] + 20, FIRE[1] + 30, 2.2, t, kf, { spread: 1.5 });
    else G.glow(g, FIRE[0] + 20, FIRE[1] + 10, 120, 'rgba(255,110,40,0.35)', 0.6); };
  // the water inside the tub (2D: it rises while the hose pours), the hose stream, then the boil + steam
  regPlate(YA, (g, tl, v, so, t) => { const h = tW(t), wp = ring(YA, TUB.r * 0.965, h), e = ellOf(wp); g.save(); poly(g, rimA); g.clip();
    const gr = g.createLinearGradient(0, e.cy - e.ry, 0, e.cy + e.ry); gr.addColorStop(0, '#5FC8D8'); gr.addColorStop(1, '#2F98B0'); g.fillStyle = gr; poly(g, wp); g.fill(); g.lineWidth = 6; g.strokeStyle = 'rgba(18,14,24,0.6)'; g.stroke();
    const hk = t > tFill - 0.25 && t < tTub + 0.45 ? 1 : 0, hit = [HOSE[0] + 30, e.cy - 0.2 * e.ry];
    if (hk) G.ripples(g, hit[0], hit[1], 120, 30, t * 2, 1);
    const bk = ss((t - tBut3 - 0.1) / 0.5), vx = min(e.cx, 1240); G.boil(g, vx, e.cy, e.rx * 0.9, e.ry * 0.85, t, bk);
    if (hk) { g.save(); g.lineCap = 'round'; const x0 = HOSE[0] + 10, y0 = HOSE[1] + 10, x1 = hit[0], y1 = hit[1]; for (const [c, wd] of [['#120e18', 30], ['#9FE6F2', 20], ['rgba(255,255,255,0.8)', 6]]) { g.strokeStyle = c; g.lineWidth = wd; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + 40, y0 + 10, x1, y1); g.stroke(); }
      for (let i = 0; i < 6; i++) { const ph = (t * 3 + i / 6) % 1; g.fillStyle = `rgba(220,250,255,${(1 - ph).toFixed(3)})`; g.beginPath(); g.arc(x1 + (i - 2.5) * 22 * ph, y1 - 70 * sin(PI * ph), 7, 0, 7); g.fill(); } g.restore(); }
    g.restore();
    if (t > tBut3) G.steam(g, min(e.cx, 1240), e.cy, e.rx * 1.2, t, ss((t - tBut3) / 0.5), { n: 16, rise: 900, r: 70, life: 1.3 }); });
  X.shot(YA, L0(2), tSteam, { label: 'B the yard: fill, fire, Clever, boiling', cam: camB, people: [X.who('you', you, [[2.0, 'calmWatch', { ex: 'proud' }], [tClever - 0.2, 'proudNod', { at: 0.45 }]], {})],
    fore: [layer(YA, 'mid', { after: yardFx })] });
  X.whip(L0(2), { dx: 150 });
  // the steam wipe (screen space): billows up from the bottom and covers the cut into the rim close-up
  X.over.push((g, t) => { const u = (t - (tSteam - 0.3)) / 0.55; if (u <= 0 || u >= 1) return; const k = sin(PI * u); g.save(); for (let i = 0; i < 18; i++) { const x = (i * 131) % 1180 - 50, y = 2100 - 2200 * k + ((i * 97) % 500), r = 260 + (i % 4) * 60; g.fillStyle = `rgba(250,252,255,${(0.92 * k).toFixed(3)})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.restore(); });
  // ===== C. line 3b: the rim close-up (steam drifting): she sits on the back rim, feet in the water, smiling -> "sit": the rim sizzles, she YELPS and leaps
  //          up and out (steam burst, a shake); the empty rim steams; push INTO the tub (portal) -> the cross-section =====
  const YS = 'yard200_s', gs = X.place(YS, 'seat', 'gf200', 'rimLeap', { at: 9 }, 0.25, 1, { by: 'hip' }), zS = X.headZ(gs, 400), FA = Math.atan2(0.75 - TUB.x, 0.25 - TUB.z), knee = X.proj(YS, [TUB.x - sin(FA) * (TUB.r - 0.16), TUB.water, TUB.z - cos(FA) * (TUB.r - 0.16)]), rimS = ring(YS, TUB.r - 0.03, TUB.rim), wS = ring(YS, TUB.r * 0.965, TUB.water), eW = ellOf(wS);
  const SEAT = pt(YS, 'seat');
  const portalAt = [eW.cx, eW.cy + 40], tP0 = tSo4 - 0.25, tP1 = tSo4 + 0.25;
  const camC = X.KC(tSteam, [[tSteam, gs.hx + 40, gs.hy + 1.5 * gs.r, zS * 0.98], [tLeap - 0.05, gs.hx + 30, gs.hy + 1.5 * gs.r, zS * 1.05], [tLeap + 0.5, gs.hx + 60, gs.hy + 1.9 * gs.r, zS * 0.98], [tP0, portalAt[0], portalAt[1] - 120, zS * 1.0], [tP1, portalAt[0], portalAt[1], zS * 1.6]]);
  regPlate(YS, (g, tl, v, so, t) => { (globalThis.SEATS = globalThis.SEATS || []).push([SEAT[0] - 260, SEAT[0] + 260, SEAT[1]]);   // the tub rim is her seat (the SIT check resets SEATS every frame)
    g.save(); poly(g, wS); g.clip(); G.boil(g, eW.cx, eW.cy, eW.rx, eW.ry, t, 0.8); g.restore(); G.steam(g, eW.cx, eW.cy, eW.rx * 1.6, t, 0.8, { n: 14, rise: 800, r: 60, life: 1.5, alpha: 0.8 }); });
  const rimFx = (g, tl, v, t) => { const u = t - tLeap; if (u > -0.35 && u < 0.2) { const k = cl((u + 0.35) / 0.3); G.glow(g, pt(YS, 'seat')[0], pt(YS, 'seat')[1], 260, 'rgba(255,80,40,0.7)', k); G.steam(g, pt(YS, 'seat')[0], pt(YS, 'seat')[1], 260, t * 2, k, { n: 8, rise: 260, r: 34, life: 0.5 }); }
    G.steamBurst(g, pt(YS, 'seat')[0], pt(YS, 'seat')[1] - 40, u, 1.4); };
  X.shot(YS, tSteam, tP1, { label: 'C the hot rim: she sits, yelps, leaps', cam: camC, people: [X.who('gf', gs, [[tSteam - 0.6, 'rimLeap', { at: tLeap - tSteam + 0.6 }]], { clipBelow: knee[1] })], fore: [layer(YS, 'mid', { after: rimFx })] });
  X.shake(tLeap, 22, 0.35);
  const BPO = { moveAt: tMove + 0.1 - tP0, boxAt: tBox - tP0, sideAt: tSide - tP0 };
  X.portal({ t0: tP0, t1: tP1, at: (t) => X.scr(t, portalAt), fn: (t) => X.pic(G.blueprintBoard, t - tP0, BPO) });
  // ===== D. line 4: the BLUEPRINT: the fire slides out from under the tub into a box on the side, the chimney pops up, heat flows in =====
  X.board(G.blueprintBoard, tP1, tExc, { tl0: tP0, o: BPO, label: 'D blueprint: the fire moves into a side box', bg: '#1D4E8F', push: 1.05, drift: 20 });
  // ===== E. line 5: a scan line turns the same tub into a THERMAL camera view: white-hot at the box end, frozen at the other =====
  const THO = { bp: BPO, bpU: tExc - tP0, endAt: tOne - tExc };
  X.board(G.thermalBoard, tExc, tSo6, { o: THO, label: 'E thermal: hot at one end only', bg: '#05030C', push: 1.04, drift: 10 });
  // ===== F. line 6a: engineering paper: the PUMP draws on, pipes loop through the box, the water mixes warm; a whip-zoom INTO the pump ->
  //          G. a MATCH CUT pump-to-pump: the real pump at night; pull back to YOU behind it, yawning; the moon arcs over (all night) -> dawn -> "Genius." =====
  const YC = 'yard200_c', PC = pt(YC, 'pump'), PB = G.PUMP_BOARD_C, zMc = 2.8, tMc = tAll - 0.05, cy0 = min(max(PC[1] - 320, 960), 1920), PSY = PC[1] - cy0 + 960;   // the pump sits at screen y PSY (YOU's head stays in frame)
  const camF = X.KC(tSo6, [[tSo6, 540, 960, 1.0], [tMc - 0.45, 540, 990, 1.06], [tMc, PB[0] - (PC[0] - 540) / zMc, PB[1] - (PSY - 960) / zMc, zMc]], false);
  X.whip(tSo6, { zoom: 0.16 });
  X.board(G.pumpBoard, tSo6, tMc, { o: { pumpAt: tPump - tSo6 - 0.25, flowAt: tKeep - tSo6 }, label: 'F pump paper: the loop, the water mixes', bg: '#F4EBD6', cam: camF });
  const yc = X.place(YC, 'you', 'you05', 'yawnShort', {}, 0.27, 1), zC = X.headZ(yc, 400), FAN = pt(YC, 'fan'), tDawn = tGen - 0.35;
  const camG = X.KC(tMc, [[tMc, 540, cy0, 1.0], [tMc + 0.55, (PC[0] + yc.hx) / 2 + 60, yc.hy + 2.4 * yc.r, zC * 0.92], [tGen, yc.hx + 120, yc.hy + 1.6 * yc.r, zC * 1.0], [tBut7, yc.hx + 110, yc.hy + 1.5 * yc.r, zC * 1.08]]);
  const skyFx = (g, tl, v, so, t) => { const u = cl((t - tMc) / (tDawn - tMc)), ax = lerp(120, 1500, u), ay = 820 - 520 * sin(PI * u), dawn = ss((t - tDawn) / 0.5);
    g.save(); for (let i = 0; i < 70; i++) { const a = i * 2.4 + u * 1.2, rr = 300 + (i * 37) % 900, sx = 810 + cos(a) * rr, sy = 1500 + sin(a) * rr * 0.9; if (sy > 930) continue; g.fillStyle = `rgba(255,255,240,${((0.4 + 0.6 * ((i * 0.37) % 1)) * (1 - dawn)).toFixed(3)})`; g.fillRect(sx, sy, 3, 3); } g.restore();
    if (dawn < 1) { g.save(); g.globalAlpha = 1 - dawn; G.moon(g, ax, ay, 46, 0); g.restore(); }
    if (dawn > 0) { const gr = g.createLinearGradient(0, 300, 0, 980); gr.addColorStop(0, `rgba(255,150,120,${(0.25 * dawn).toFixed(3)})`); gr.addColorStop(1, `rgba(255,190,110,${(0.75 * dawn).toFixed(3)})`); g.fillStyle = gr; g.fillRect(0, 0, PW, 980); G.glow(g, 1250, 960, 520 * dawn, 'rgba(255,210,140,0.8)', dawn); } };
  regPlate(YC, skyFx);
  const pumpFx = (g, tl, v, t) => { const sp = t * 26, r = 0.135 * 1570; g.save(); g.translate(FAN[0], FAN[1]); g.scale(0.32, 1); g.rotate(sp); g.strokeStyle = 'rgba(18,14,24,0.85)'; g.lineWidth = 10; for (let i = 0; i < 3; i++) { g.rotate(2 * PI / 3); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(r * 0.5, -r * 0.2, r * 0.85, r * 0.2); g.stroke(); } g.restore();
    g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 6; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const j = 8 * sin(t * 40 + i); g.beginPath(); g.moveTo(PC[0] - 140 + i * 90 + j, PC[1] - 190); g.lineTo(PC[0] - 150 + i * 90 + j, PC[1] - 240); g.stroke(); }
    const dawn = ss((t - tDawn) / 0.5); if (dawn > 0) G.glow(g, yc.hx + 80, yc.hy - 2.2 * yc.r, 260, 'rgba(255,240,170,0.9)', dawn * (t > tGen + 0.1 ? 1 : 0)); };   // a 'genius' gleam over his head
  X.shot(YC, tMc, tBut7, { label: 'G the pump at night: yawning, moon, dawn, Genius', cam: camG, people: [X.who('you', yc, [[tMc - 0.4, 'yawnShort', { at: 0.45, hold: 0.35 }], [tGen - 0.05, 'proudNod', { at: 0.22 }]], {})], fore: [layer(YC, 'mid', { after: pumpFx })] });
  // ===== H. line 7b: whip pan to her IN the tub at dawn: arms crossed, unimpressed, talking ("harder": a firm nod); a weak little trickle of bubbles =====
  const YB = 'yard200_b', gb = X.place(YB, 'head', 'gf200', 'tubMeh', {}, 0.25, 1), wB = pt(YB, 'water')[1], zB = X.headZ(gb, 400), backPt = [gb.hx - 1.25 * gb.r, wB + 8];
  const tQ0 = tSo8 - 0.12, tQ1 = tSo8 + 0.35, tR1 = tAnd8 + 0.42;
  const camH = X.KC(tBut7, [[tBut7, gb.hx + 40, gb.hy + 1.5 * gb.r, zB * 0.98], [tHarder, gb.hx + 30, gb.hy + 1.4 * gb.r, zB * 1.08], [tQ0, backPt[0] + 60, backPt[1] - 160, zB * 1.1], [tQ1, backPt[0], backPt[1], zB * 1.6]]);
  const tubFx = (bliss) => (g, tl, v, t) => { G.ripples(g, gb.hx + 0.2 * gb.r, wB + 6, gb.r * 2.0, gb.r * 0.42, t, 0.9);
    if (!bliss) { G.bubbles(g, gb.hx + 2.6 * gb.r, wB + 4, 30, 40, t, 0.8, { n: 4, r: 6, speed: 0.6 }); return; }
    const k = ss((t - tAnd8 - 0.1) / 0.35); if (k <= 0) return; const [bx, by] = backPt; g.save(); g.fillStyle = `rgba(245,255,255,${(0.85 * k).toFixed(3)})`;
    for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI + t * 6, rr = gb.r * (0.5 + 0.25 * sin(t * 13 + i)); g.beginPath(); g.ellipse(bx + cos(a) * rr * 0.9, by + sin(a) * rr * 0.22, gb.r * 0.32, gb.r * 0.12, 0, 0, 7); g.fill(); } g.restore();
    G.splash(g, bx, by - 6, t, k * 0.8, { per: 0.36, sp: 8 * gb.r, r: 0.13 * gb.r }); G.bubbles(g, bx + 0.3 * gb.r, by + 6, gb.r * 1.2, gb.r * 0.5, t, k, { n: 14, r: 0.14 * gb.r, speed: 2.4 });
    G.steam(g, gb.hx, wB - 10, gb.r * 5, t, 0.5 * k, { n: 6, rise: 500, r: 46, life: 2.2, alpha: 0.6 }); };
  regPlate(YB, (g, tl, v, so, t) => { G.steam(g, gb.hx + 3.5 * gb.r, wB - 20, gb.r * 6, t, 0.35, { n: 6, rise: 600, r: 50, life: 2.6, alpha: 0.5 }); });   // morning mist off the warm water
  X.shot(YB, tBut7, tQ1, { label: 'H her in the tub: unimpressed, harder', cam: camH, people: [X.who('gf', gb, [[tBut7 - 0.5, 'tubMeh', { hardAt: tHarder - tBut7 + 0.5 }]], { clipBelow: wB })], fore: [layer(YB, 'mid', { after: tubFx(false) })] });
  X.whip(tBut7, { dx: -150 });
  // ===== I. line 8a: push INTO the tub wall behind her -> the X-RAY: a blower pushes air through a pipe to tiny nozzles; bubble streams burst out =====
  const JO = { jetsAt: tJets - 0.15 - tQ0 };
  X.portal({ t0: tQ0, t1: tQ1, at: (t) => X.scr(t, backPt), fn: (t) => X.pic(G.jetsBoard, t - tQ0, JO) });
  X.board(G.jetsBoard, tQ1, tAnd8, { tl0: tQ0, o: JO, label: 'I x-ray: air through tiny jets', bg: '#04212A', cam: X.KC(tQ1, [[tQ1, 540, 960, 1.0], [tAnd8, 470, 1000, 1.12]], false) });
  // ===== J. line 8b: back OUT (the portal closes onto the spot behind her): the jet hits her upper back, the water churns there, she melts (spa-relaxed) =====
  X.portal({ t0: tAnd8, t1: tR1, open: false, at: (t) => X.scr(t, backPt), fn: (t) => X.pic(G.jetsBoard, t - tQ0, JO) });
  const camJ = X.KC(tAnd8, [[tAnd8, backPt[0] + 20, backPt[1] - 40, zB * 1.5], [tR1 + 0.15, gb.hx + 10, gb.hy + 1.6 * gb.r, zB * 1.0], [tNow9, gb.hx + 10, gb.hy + 1.4 * gb.r, zB * 1.12]]);
  X.shot(YB, tAnd8, tNow9, { label: 'J the jet on her back: she relaxes', cam: camJ, people: [X.who('gf', gb, [[tAnd8 - 0.4, 'tubBliss', { at: tHits - tAnd8 + 0.5 }]], { clipBelow: wB })], fore: [layer(YB, 'mid', { after: tubFx(true) })] });
  // ===== K. THE TWIST (line 9): music stops + a low hit + a push-in. From inside the house: the Dutch back door; she's there in a sweater, a towel over
  //          her shoulder, grinning and waving. Every night: the doorbell, a new towel colour, the moon changes behind her (three nights) =====
  const DR = 'door200_a', gd = X.place(DR, 'head', 'gf200c', 'doorHi', {}, 0.3, 1), zD = X.headZ(gd, 330), SKY = pt(DR, 'sky');
  const NIGHTS = [tNow9, tNow9 + (tEvery - tNow9) * 0.95, tEvery + 0.42], TOW = ['#4FC8B0', '#FFD24A', '#FF8AB8'], nightOf = (t) => (t < NIGHTS[1] ? 0 : t < NIGHTS[2] ? 1 : 2);
  const camK = X.KC(tNow9, [[tNow9, gd.hx + 10, gd.hy + 1.9 * gd.r, zD * 0.98], [END, gd.hx + 5, gd.hy + 1.7 * gd.r, zD * 1.22]]);
  regPlate(DR, (g, tl, v, so, t) => { const n = nightOf(t); G.moon(g, SKY[0] - 120 + n * 140, SKY[1] - 60 - n * 30, 40, [0, 0.35, 0.65][n]); });
  const towelFx = (g, tl, v, t) => { const n = nightOf(t), S = X.jointAt(gd, 'doorHi', t - (tNow9 - 0.5), {}, 'S'); G.towel(g, [S[0] + 0.1 * gd.r, S[1] - 0.05 * gd.r], gd.r, TOW[n], t); };
  X.shot(DR, tNow9, END, { label: 'K twist: the back door, every night', cam: camK, people: [X.who('gf', gd, [[tNow9 - 0.5, 'doorHi', {}]], {})], fore: [layer(DR, 'mid'), towelFx] });
  X.over.push((g, t) => { for (const n of NIGHTS.slice(1)) { const u = (t - n + 0.05) / 0.12; if (u > 0 && u < 1) { g.fillStyle = `rgba(5,8,25,${(0.35 * sin(PI * u)).toFixed(3)})`; g.fillRect(0, 0, 1080, 1920); } } });
  X.shake(tNow9 + 0.02, 10, 0.2);
  // CALIBRATION COPY (framing_check, 2026-11-26): the old hot tub + its key prop (the tub) registered per plate window
  const tubBox = (ang) => { const P = [...ring(ang, TUB.r + 0.04, TUB.rim, 24), ...ring(ang, TUB.r + 0.04, 0.3, 24)], e = ellOf(P); return [e.cx - e.rx, e.cy - e.ry, e.cx + e.rx, e.cy + e.ry]; };
  for (const [ang, a0, a1] of [['yard200_a', L0(2), tSteam], ['yard200_s', tSteam, tP1], ['yard200_c', tMc, tBut7], ['yard200_b', tBut7, tQ1], ['yard200_b', tAnd8, tNow9]]) { const B = tubBox(ang); X.key(a0, a1, 'tub', () => B); }
  // ---------- captions (the facts words in green; never the double-meaning words) + sound ----------
  X.caps({ em: ['freezing', 'tub', 'fire', 'box', 'pump', 'jets'], yAt: () => 1400 });
  for (const t of [0.05, 0.58, 1.11, 1.64]) X.sf(t, 'splash', -15);
  X.sf(tFreeze - 0.05, 'crack', -11); X.sf(tFreeze, 'wind', -15); X.sf(tFreeze + 0.25, 'rattle', -18);
  X.sf(L0(2) - 0.1, 'whoosh', -12); X.sf(tFill - 0.2, 'pour', -14); X.sf(tFire - 0.05, 'fwoosh', -9); X.sf(tFire + 0.25, 'sizzle', -20);
  X.sf(tClever + 0.12, 'ding', -18); X.sf(tBut3 + 0.1, 'bubbles', -12); X.sf(tSteam - 0.3, 'whoosh', -13);
  X.sf(tLeap - 0.3, 'sizzle', -12); X.sf(tLeap, 'yelp', -10); X.sf(tLeap + 0.05, 'boing', -12);
  X.sf(tP0, 'whoosh', -12); X.sf(tMove + 0.1, 'whoosh', -16); X.sf(tBox, 'stamp', -14); X.sf(tSide, 'pop', -12);
  X.sf(tExc, 'scan', -13); X.sf(tOne, 'crack', -14);
  X.sf(tSo6 - 0.05, 'whoosh', -12); X.sf(tPump - 0.2, 'pop', -14); X.sf(tKeep, 'hum', -16); X.sf(tMc - 0.3, 'whoosh', -12); X.sf(tMc + 0.2, 'hum', -16); X.sf(tGen + 0.12, 'ding', -12);
  X.sf(tBut7 - 0.05, 'whoosh', -13); X.sf(tQ0, 'whoosh', -12); X.sf(tJets - 0.2, 'bubbles', -10); X.sf(tAnd8, 'whoosh', -13); X.sf(tAnd8 + 0.25, 'bubbles', -12);
  X.sf(tNow9, 'lowhit', -8); NIGHTS.forEach((n, i) => X.sf(n + 0.04, 'doorbell', i ? -12 : -11));
  return X.done({ music: { t0: 0, t1: tNow9, gainRel: -18 }, beds: [] });
}
