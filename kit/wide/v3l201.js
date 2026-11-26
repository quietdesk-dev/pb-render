// kit/wide/v3l201.js (s201 "What If You Ate 5-Day-Old Pasta", HYBRID D library build, builder 8, 2026-11-26). Shot list: READY-NEXT\s201-SHOTLIST.md.
// Journey: he eats the old pasta -> the still bed + the alarm (the result, vague) -> rewind -> 5 days on the counter -> not in the fridge -> the microwave (germs die,
// the poison stays) -> he eats it -> soccer -> home sick -> headache + throwing up -> asleep, the poison at the liver -> morning: the parents at the door -> the 2-hour rule -> the gag.
// Standing big-head rig, by construction: at the kitchen he stands BEHIND the island (kitchen2_i, layer 'island'), at the table he sits behind it (mid), on the field he stands
// on the grass at real size, the parents stand behind the tall footboard (bed_door, layer 'foot'). Nothing graphic: no body shown, no vomit, the liver inside ribs + spine.
import { S0, ss, cl, lerp, glow, contact, pt, layer, regPlate, clockFace, clockHands, INK, PW, PH } from '../lib/short.js';
import * as B1 from '../lib/boards201.js';
const ANG = ['kitchen2_b', 'bed_door', 'kitchen2_d', 'kitchen2_e', 'kitchen2_i', 'kitchen2_w', 'field_a', 'kitchen2_i_night', 'bed_teen_a_dark', 'bed_teen_b_dark', 'bed_teen_b', 'kitchen2_e_night'];
const X = await S0('s201-old-pasta', ANG);
const { sin, cos, max, min, PI, abs, floor, hypot } = Math;
const WHO = 'pastaKid', SEATY = 1.15;
const shiftP = (p, dx, dy) => { p.x += dx; p.y += dy; p.hx += dx; p.hy += dy; p.chest = [p.chest[0] + dx, p.chest[1] + dy]; p.belly = [p.belly[0] + dx, p.belly[1] + dy]; return p; };
export default function spec() {
  const { w, L0, L1 } = X, END = X.dur;
  // word times: letter estimates, except the in-line pauses measured on _take.wav (silencedetect): see the shot list
  const tPush1 = 1.40, tBed = 2.0, tWoke = 3.39, tWhy = 3.74, tK = L0(2), tNot = 6.30, tL3 = 7.64, tMw = 9.40, tL4 = L0(4), tAnd4 = 12.96, tL5 = L0(5), tAnd5 = 16.12, tSick = 17.05;
  const tL6 = L0(6), tAnd6 = w(6, 'and'), tL7 = L0(7), tBut7 = 22.81, tLiver = w(7, 'attacking') + 0.15, tL8 = L0(8), tHis8 = 26.22, tL9 = L0(9), tOut9 = w(9, 'out'), tNot9 = 30.17;
  const shotF = (ang, extra = []) => [layer(ang, 'mid'), ...extra];
  // ---------- 1-2. frame 0: him at the table, a forkful of the five-day-old pasta going in; push to his happy chewing face ----------
  const B = 'kitchen2_b', kb = X.place(B, [0, SEATY, -1.18], WHO, 'eat', { prop: 'forkPasta', bites: 2, gap: 0.9 }, 0.25, 1), zB = X.headZ(kb, 400), tbB = X.proj(B, [0, 0.78, -1.03])[1];
  const bowlB = X.proj(B, [0, 0.8, -0.86]), sB = bowlB[2] / 1000;
  const bowlFore = (P, s, o) => (g, tl, v, t) => { B1.pastaBowl(g, P[0], P[1], s, t, o(t)); };
  const flyFore = (P, s) => (g, tl, v, t) => B1.fly(g, P[0] + 40 * s, P[1] - 160 * s, s * 1.6, t);
  const cy1 = (z) => bowlB[1] - 690 / z;   // keeps the bowl below the caption band
  X.shot(B, 0, tBed, { label: '1 he eats the five-day-old pasta', cam: X.KC(0, [[0, kb.hx + 30, cy1(zB * 0.95), zB * 0.95], [tPush1, kb.hx + 20, cy1(zB * 1.02), zB * 1.02], [tBed, kb.hx, kb.hy + 0.35 * kb.r, zB * 1.5]]),
    people: [X.who('me', kb, [[-0.55, 'eat', { prop: 'forkPasta', bites: 2, gap: 0.9 }]], { clipBelow: tbB })], fore: [layer(B, 'mid'), layer(B, 'island'), bowlFore(bowlB, sB * 0.62, () => ({ fuzz: 0.55, steam: 0.7, tag: '5 DAYS OLD' })), flyFore(bowlB, sB)] });
  X.key(0, tPush1, 'bowl', () => [bowlB[0] - 110 * sB, bowlB[1] - 60 * sB, bowlB[0] + 110 * sB, bowlB[1] + 80 * sB]);
  // ---------- 3-4. never woke up: morning, his head asleep on the pillow (bed_teen_b), the phone alarm buzzing; Here's why: push + the room drains + a REWIND HUD ----------
  const BL = 'bed_teen_b', pm = X.place(BL, 'lieHead', WHO, 'sleepHead', {}, 0.25, 1), zL = X.headZ(pm, 400), phM = X.proj(BL, [-1.0, 0.7, -1.02]), sPL = phM[2] * 0.15 / 250;
  X.whip(tBed, { zoom: 0.14 });
  const phoneFore = (P, s, mode) => (g, tl, v, t) => B1.phoneProp(g, P[0], P[1], s, t, { mode: mode(t), rot: -0.2 });
  X.shot(BL, tBed, tK, { label: '3 never woke up (the alarm), 4 here is why (rewind)', so: { sun: 1 }, cam: X.KC(tBed, [[tBed, (pm.hx + phM[0]) / 2 + 40, pm.hy + 0.9 * pm.r, zL * 0.95], [tWoke, (pm.hx + phM[0]) / 2 + 30, pm.hy + 0.85 * pm.r, zL * 1.0], [tWhy + 0.4, (pm.hx + phM[0]) / 2 + 20, pm.hy + 0.7 * pm.r, zL * 1.18], [tK, (pm.hx + phM[0]) / 2 + 20, pm.hy + 0.65 * pm.r, zL * 1.24]]),
    people: [{ ...X.who('me', pm, [[tBed - 3, 'sleepHead', { at: 0 }]], { clipBelow: pm.hy + pm.r * 0.95 }), front: true }], fore: [layer(BL, 'blanket'), phoneFore(phM, sPL, (t) => (t < tWhy ? 'alarm' : 'rewind'))] });
  X.over.push((g, t) => { if (t < tWhy - 0.1 || t >= tK) return; const k = ss((t - tWhy + 0.1) / 0.3); g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = `rgba(128,128,128,${0.6 * k})`; g.fillRect(0, 0, 1080, 1920); g.restore();
    g.save(); g.globalAlpha = k; g.translate(540, 360); const sc = 1 + 0.06 * Math.sin(t * 9); g.scale(sc, sc); g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 10; for (const dx of [-70, 70]) { g.beginPath(); g.moveTo(dx + 80, -90); g.lineTo(dx - 70, 0); g.lineTo(dx + 80, 90); g.closePath(); g.fill(); g.stroke(); } g.restore(); });
  // ---------- 5. it sat out in the kitchen: the bowl on the counter by the microwave, a time-lapse (light cycles), DAY 1 -> 5, the fuzz grows ----------
  const Dd = 'kitchen2_d', bD = X.proj(Dd, [-1.42, 0.95, -2.2]), sD = bD[2] / 1000, mwD = pt(Dd, 'mw');
  X.whip(tK, { zoom: 0.16 });
  const dayOf = (t) => 1 + min(4, floor(cl((t - tK - 0.15) / 1.3) * 5));
  X.shot(Dd, tK, tNot, { label: '5 it sat out (5 days on the counter)', so: { lapse: tK }, cam: X.KC(tK, [[tK, bD[0], bD[1] - 120, 2.0], [tK + 0.5, bD[0] - 260, bD[1] - 300, 1.12], [tNot, bD[0] - 240, bD[1] - 320, 1.18]]),
    fore: [layer(Dd, 'island'), bowlFore(bD, sD * 0.62, (t) => ({ fuzz: cl((t - tK) / 1.4), tag: `DAY ${dayOf(t)}` })), flyFore(bD, sD)] });
  X.key(tK + 0.5, tNot, 'bowl', () => [bD[0] - 110 * sD, bD[1] - 60 * sD, bD[0] + 110 * sD, bD[1] + 80 * sD]);
  X.over.push((g, t) => { if (t < tK + 0.1 || t >= tNot) return; const u = (t - tK - 0.1) / 1.3, ph2 = (u * 5) % 1, night = cl(u) < 1 ? 0.5 - 0.5 * cos(ph2 * 2 * PI) : 0; g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(70,90,200,${0.45 * night})`; g.fillRect(0, 0, 1080, 1920); g.restore(); });
  // ---------- 6. [cutaway] not in the fridge: the fridge goes X-ray, the empty shelf with the dashed bowl ----------
  const E = 'kitchen2_e', fA = X.proj(E, [0.62, 1.8, -1.91]), fB = X.proj(E, [1.38, 0.12, -1.91]), FR = [fA[0], fA[1], fB[0], fB[1]];
  X.whip(tNot, { dx: 150 });
  X.shot(E, tNot, tL3, { label: `6 [cutaway ${tNot.toFixed(2)}-${tL3.toFixed(2)}] not in the fridge`, cam: X.KC(tNot, [[tNot, (FR[0] + FR[2]) / 2 - 60, (FR[1] + FR[3]) / 2 - 40, 1.02], [tL3, (FR[0] + FR[2]) / 2 - 40, (FR[1] + FR[3]) / 2 - 60, 1.1]]),
    fore: [layer(E, 'mid'), layer(E, 'island'), (g, tl, v, t) => B1.fridgeXray(g, FR, ss((t - tNot - 0.12) / 0.45), t, { empty: true })] });
  // ---------- 7. he figured the microwave would fix it: behind the island, a proud nod, the microwave glowing behind him ----------
  const I = 'kitchen2_i', IN = 'kitchen2_i_night', pi = X.place(I, [-1.5, 1.45, -1.62], WHO, 'proudNod', {}, 0.25, 1), zI = X.headZ(pi, 400), clipI = pt(I, 'islandBack')[1] - 4, mwI = pt(I, 'mw');
  X.whip(tL3, { dx: -150 });
  X.shot(I, tL3, tMw, { label: '7 he trusts the microwave', so: { mw: 1 }, cam: X.KC(tL3, [[tL3, pi.hx - 0.7 * pi.r, pi.hy + 1.5 * pi.r, zI * 0.96], [tMw - 0.3, pi.hx - 0.9 * pi.r, pi.hy + 1.6 * pi.r, zI * 1.02], [tMw, mwI[0] + 40, mwI[1], 2.1]]),
    people: [X.who('me', pi, [[tL3 - 0.1, 'proudNod', { at: 0.2 }]], { clipBelow: clipI })], fore: [layer(I, 'island')] });
  // ---------- 8-9. [board] INSIDE the microwave: the germs shrivel + pop... but the poison they made stays (push into the bowl) ----------
  X.whip(tMw, { zoom: 0.16 });
  X.board(B1.microBoard, tMw, tAnd4, { label: '8-9 board: inside the microwave', bg: '#3A1606', o: { poisonAt: 2.0, popAt: 1.1 }, cam: X.KC(tMw, [[tMw, 540, 960, 1.0], [tL4, 540, 1010, 1.07], [tL4 + 0.55, 540, 1110, 1.85], [tAnd4, 540, 1120, 2.0]], false) });
  // ---------- 10. heat can't destroy it: portal out of the bowl onto the real bowl at the table; he eats it, steaming, the crystals still glow ----------
  const Wk = 'kitchen2_w', kw = X.place(Wk, [0, SEATY, -1.18], WHO, 'eat', { prop: 'forkPasta', bites: 1 }, 0.25, 1), zW = X.headZ(kw, 330), bW = X.proj(Wk, [0, 0.8, -0.86]), sW = bW[2] / 1000;
  X.portal({ t0: tAnd4, t1: tAnd4 + 0.35, open: false, at: (t) => X.scr(t, bW), fn: (t) => X.pic(B1.microBoard, t - tMw, { poisonAt: 2.0, popAt: 1.1 }) });
  X.shot(Wk, tAnd4, tL5, { label: '10 heat cannot destroy it: he eats it', cam: X.KC(tAnd4, [[tAnd4, bW[0], bW[1] - 60, 2.2], [tAnd4 + 0.5, (kw.hx + bW[0]) / 2, (kw.hy + bW[1]) / 2, 1.5], [tL5, (kw.hx + bW[0]) / 2, (kw.hy + bW[1]) / 2 - 10, zW]]),
    people: [X.who('me', kw, [[tAnd4 - 0.3, 'eat', { prop: 'forkPasta', bites: 1 }]], { clipBelow: X.proj(Wk, [0, 0.78, -1.03])[1] })], fore: [layer(Wk, 'mid'), layer(Wk, 'island'), bowlFore(bW, sW * 0.62, () => ({ steam: 1, poison: 1, fuzz: 0.3 }))] });
  // ---------- 11. he goes out to play sports: the soccer field at dusk, the kick ----------
  const Fd = 'field_a', pf = X.place(Fd, 'fieldHead', WHO, 'kick', {}, 0.25, 1), zF = X.headZ(pf, 340), K0 = tL5 - 0.3, KT = 0.72 + 0.43 * 0.45;
  { const a = X.jointAt(pf, 'kick', 0, {}, 'AB'), fl = pt(Fd, 'fieldFeet'); shiftP(pf, 0, fl[1] - a[1] - 0.12 * pf.r); }
  const hipF = X.jointAt(pf, 'kick', KT, {}, 'H');
  const foot = X.jointAt(pf, 'kick', KT, {}, 'AF'), ballAt = (t) => { const u = t - (K0 + KT); if (u < 0) return [foot[0] + 0.3 * pf.r, foot[1] - 0.2 * pf.r, 0.42 * pf.r, 0]; const k = 1 - Math.exp(-u * 2.2); return [foot[0] + 0.3 * pf.r + 900 * k, foot[1] - 0.2 * pf.r - 620 * k - 200 * sin(min(1, u) * PI), 0.42 * pf.r * (1 - 0.7 * k), u * 14]; };
  X.whip(tL5, { dx: 150 });
  X.shot(Fd, tL5, tAnd5, { label: '11 he plays soccer', cam: X.KC(tL5, [[tL5, X.jointAt(pf, 'kick', tL5 - K0, {}, 'H')[0] + 60 * pf.sc, pf.hy + 2.8 * pf.r, zF * 0.78], [K0 + KT, X.jointAt(pf, 'kick', KT, {}, 'H')[0] + 60 * pf.sc + 0.4 * pf.r, pf.hy + 2.75 * pf.r, zF * 0.8], [tAnd5, X.jointAt(pf, 'kick', tAnd5 - K0, {}, 'H')[0] + 60 * pf.sc + 0.3 * pf.r, pf.hy + 2.7 * pf.r, zF * 0.84]]),
    people: [X.who('me', pf, [[K0, 'kick', {}]])], fore: [(g, tl, v, t) => { const [x, y, r, rot] = ballAt(t); if (t < K0 + KT) contact(g, x, y + r * 0.9, r * 1.1, r * 0.3, 0.6); B1.soccerBall(g, x, y, r, rot); }] });
  // ---------- 12-13. home 30 minutes later, sick: the dark kitchen, behind the island, clutching his belly; the microwave clock jumps +30; push to his sick face ----------
  const pn = X.place(IN, [-1.5, 1.45, -1.62], WHO, 'bellyClutch', { at: 0.1, rock: 1 }, 0.25, 1), zN = X.headZ(pn, 400), mwN = pt(IN, 'mw'), mcN = pt(IN, 'mwClock');
  X.whip(tAnd5, { dx: -150 });
  X.shot(IN, tAnd5, tL6, { label: '12 home 30 min later, 13 sick', so: { clockJump: tAnd5 + 0.45, sick: tSick }, cam: X.KC(tAnd5, [[tAnd5, pn.hx - 0.8 * pn.r, pn.hy + 1.5 * pn.r, zN * 0.96], [tSick, pn.hx - 0.75 * pn.r, pn.hy + 1.45 * pn.r, zN * 1.0], [tSick + 0.7, pn.hx - 0.1 * pn.r, pn.hy + 0.9 * pn.r, zN * 1.35], [tL6, pn.hx - 0.1 * pn.r, pn.hy + 0.85 * pn.r, zN * 1.4]]),
    people: [X.who('me', pn, [[tAnd5 - 0.4, 'bellyClutch', { at: 0.1, rock: 1 }]], { clipBelow: pt(IN, 'islandBack')[1] - 4 })], fore: [layer(IN, 'island'), (g, tl, v, t) => { if (t < tSick + 0.2) return; for (let i = 0; i < 2; i++) { const q = ((t - tSick) * 0.9 + i * 0.5) % 1, x = pn.hx + (i ? -1.15 : 1.1) * pn.r, y = pn.hy - 0.5 * pn.r + q * 0.9 * pn.r; g.fillStyle = `rgba(160,225,255,${0.95 * (1 - q)})`; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y - 22); g.quadraticCurveTo(x + 13, y, x, y + 11); g.quadraticCurveTo(x - 13, y, x, y - 22); g.fill(); g.stroke(); } }] });
  // ---------- 14-15. his head pounds (both hands at the temples, red throb rings), then he throws up over the bucket for hours (the wall clock spins) ----------
  const A = 'bed_teen_a_dark', seat = X.proj(A, [-0.3, 0.54, -1.08]), SBo = { seated: 1, gagAt: tAnd6 - tL6 + 0.4 }, pa = X.place(A, seat, WHO, 'sickBed', SBo, 0.25, 1, { by: 'hip' }), zA = X.headZ(pa, 400), chA = pt(A, 'chestTop'), ckA = X.proj(A, [-0.3, 1.95, -2.18]);
  X.whip(tL6, { dx: 150 });
  X.shot(A, tL6, tL7, { label: '14 his head pounds, 15 throws up for hours', so: { spin: tAnd6 + 0.2 }, cam: X.KC(tL6, [[tL6, pa.hx + 30, pa.hy + 0.9 * pa.r, zA * 1.0], [tAnd6, pa.hx + 20, pa.hy + 0.95 * pa.r, zA * 1.05], [tAnd6 + 0.6, pa.hx + 0.6 * pa.r, pa.hy + 0.5 * pa.r, zA * 0.84], [tL7, pa.hx + 0.6 * pa.r, pa.hy + 0.45 * pa.r, zA * 0.88]]),
    people: [X.who('me', pa, [[tL6 - 0.2, 'sickBed', { ...SBo, gagAt: SBo.gagAt + 0.2 }]], { clipBelow: chA[1] })], fore: [layer(A, 'mid'), (g, tl, v, t) => { glow(g, chA[0] + 0.5 * pa.r, chA[1] + 1.4 * pa.r, 4 * pa.r, 'rgba(255,170,100,0.55)', 0.6); B1.bucket(g, pa.hx + 2.0 * pa.r, chA[1] + 6, pa.r / 150 * 1.6); if (t < tAnd6 + 0.2) B1.throbRings(g, pa.hx, pa.hy, pa.r, t); }] });
  // ---------- 16-18. after midnight he falls asleep (the phone 12:41), but the poison is still attacking his liver: the X-ray wipe over him in bed, push to the liver ----------
  const BD = 'bed_teen_b_dark', pl = X.place(BD, 'lieHead', WHO, 'sleepHead', {}, 0.25, 1), chL = pt(BD, 'lieChest'), phL = X.proj(BD, [-1.0, 0.7, -1.02]);
  const Hl = [pl.hx, pl.hy], axis = Math.atan2(chL[1] - pl.hy, chL[0] - pl.hx), liver = [pl.hx + cos(axis) * 3.6 * pl.r + sin(axis) * 0.2 * pl.r, pl.hy + sin(axis) * 3.6 * pl.r - cos(axis) * 0.2 * pl.r];
  X.whip(tL7, { dx: 150 });
  X.shot(BD, tL7, tL8, { label: `16 asleep, 17-18 [cutaway ${tBut7.toFixed(2)}-${tL8.toFixed(2)}] the poison at his liver`, cam: X.KC(tL7, [[tL7, pl.hx + 1.0 * pl.r, pl.hy + 0.8 * pl.r, zL * 1.0], [tBut7, pl.hx + 1.1 * pl.r, pl.hy + 0.9 * pl.r, zL * 1.02], [tLiver - 0.35, (pl.hx + liver[0]) / 2 + 0.3 * pl.r, (pl.hy + liver[1]) / 2 + 40, zL * 0.86], [tLiver, liver[0], liver[1], 1.9], [tL8, liver[0] + 10, liver[1] + 10, 2.05]]),
    people: [{ ...X.who('me', pl, [[tL7 - 0.5, 'sleepHead', { at: w(7, 'asleep') - tL7 + 0.6 }]], { clipBelow: pl.hy + pl.r * 0.95 }), front: true }],
    fore: [layer(BD, 'blanket'), phoneFore(phL, sPL, () => 'night'), (g, tl, v, t) => B1.liverXray(g, Hl, chL, pl.r, ss((t - tBut7) / 0.5), t, { flow: ss((t - tBut7 - 0.3) / 0.4), hurt: ss((t - tLiver) / 0.8) })] });
  // ---------- 19-20. the next morning (HARD cut to sunlight): his bed from behind the headboard, the parents at the door; push to their worried faces, mom calls ----------
  const D = 'bed_door', mom = X.place(D, 'momHead', 'momP', 'calmWatch', {}, 0.25, 1), dad = X.place(D, 'dadHead', 'dadP', 'calmWatch', {}, 0.25, -1), zD = X.headZ(mom, 320), ftD = pt(D, 'footTop')[1], cxD = (mom.hx + dad.hx) / 2;
  const calls = (p) => (g, tl, v, t) => { const r = p.r, x = p.hx + p.f * 0.95 * r, y = p.hy + 0.25 * r; g.save(); g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const u = (t * 1.5 + i / 3) % 1; g.strokeStyle = `rgba(255,236,150,${0.9 * (1 - u)})`; g.lineWidth = 9; g.beginPath(); g.arc(x, y, (0.25 + 0.75 * u) * r, p.f > 0 ? -0.7 : PI - 0.7, p.f > 0 ? 0.7 : PI + 0.7); g.stroke(); } g.restore(); };
  X.shot(D, tL8, tL9, { label: '19 the next morning (hard cut), 20 his parents cannot wake him', so: { sun: 1 }, cam: X.KC(tL8, [[tL8, cxD - 60, ftD + 120, 1.0], [tHis8 - 0.15, cxD - 50, ftD + 60, 1.08], [tHis8 + 0.35, cxD, (mom.hy + dad.hy) / 2 + 1.2 * mom.r, zD * 0.97], [tL9, cxD, (mom.hy + dad.hy) / 2 + 1.15 * mom.r, zD * 1.04]]),
    people: [X.who('mom', mom, [[tL8 - 2, 'calmWatch', { talk: 1, ex: 'worried', ph: 0.2 }]], { clipBelow: ftD }), X.who('dad', dad, [[tL8 - 2, 'calmWatch', { ex: 'scared', ph: 0.7 }]], { clipBelow: ftD })], fore: [layer(D, 'foot'), (g, tl, v, t) => { if (t >= tHis8) calls(mom)(g, tl, v, t); }] });
  // ---------- 21-22. leftovers get two hours: the bowl by the fridge, a 2 HOURS ring sweeps; then out of the fridge... into it: the X-ray shelf fills ----------
  const EN = 'kitchen2_e_night', fA2 = X.proj(EN, [0.62, 1.8, -1.91]), fB2 = X.proj(EN, [1.38, 0.12, -1.91]), FR2 = [fA2[0], fA2[1], fB2[0], fB2[1]], bE = X.proj(EN, [0.25, 0.95, -2.12]), sE = bE[2] / 1000;
  X.whip(tL9, { dx: 150 });
  X.shot(EN, tL9, tNot9, { label: `21 two hours, 22 [cutaway ${tOut9.toFixed(2)}-${tNot9.toFixed(2)}] into the fridge`, cam: X.KC(tL9, [[tL9, bE[0] + 120, bE[1] - 200, 1.25], [tOut9, bE[0] + 160, bE[1] - 230, 1.32], [tOut9 + 0.4, (FR2[0] + FR2[2]) / 2 - 40, (FR2[1] + FR2[3]) / 2 - 80, 1.08], [tNot9, (FR2[0] + FR2[2]) / 2 - 30, (FR2[1] + FR2[3]) / 2 - 90, 1.14]]),
    fore: [layer(EN, 'mid'), layer(EN, 'island'), (g, tl, v, t) => { if (t < tOut9 + 0.25) { B1.pastaBowl(g, bE[0], bE[1], sE * 0.62, t, { steam: 0.4 }); B1.timerRing(g, bE[0], bE[1] + 10 * sE, 190 * sE, ss((t - tL9 - 0.1) / 1.0), '2 HOURS', t); }
      B1.fridgeXray(g, FR2, ss((t - tOut9) / 0.35), t, { empty: true, fill: ss((t - tOut9 - 0.25) / 0.5) }); }] });
  // ---------- 23. THE TWIST: not a five-day free trial (music stops + low hit + push) ----------
  X.board(B1.trialBoard, tNot9, END, { label: '23 twist: not a free trial', diagram: false, cam: X.KC(tNot9, [[tNot9, 540, 900, 1.0], [END, 560, 860, 1.12]], false) });
  // ---------- plates: the live details ----------
  regPlate(B, (g, tl, v, so, t) => { const l = X.proj(B, [0.2, 2.1, -0.6]); glow(g, l[0], l[1], 380, 'rgba(255,220,150,0.6)', 0.55 + 0.05 * sin(t * 3)); });
  regPlate(Wk); regPlate(E); regPlate(Fd, (g, tl, v, so, t) => { for (const k of [[-11, 12.2, -16], [11, 12.2, -16]]) { const q = X.proj(Fd, k); glow(g, q[0], q[1], 160, 'rgba(255,244,200,0.8)', 0.7); } });
  regPlate(Dd, (g, tl, v, so, t) => { const m = pt(Dd, 'mwClock'); glow(g, m[0], m[1], 60, 'rgba(80,255,140,0.8)', 0.7); });
  const mwGlow = (ang) => (g, tl, v, so, t) => { const d = X.proj(ang, [-1.93, 1.08, -2.15]), s = d[2] / 1000; if (so.mw) { g.save(); g.fillStyle = `rgba(255,170,70,${0.75 + 0.1 * sin(t * 20)})`; g.fillRect(d[0] - 175 * s, d[1] - 112 * s, 350 * s, 224 * s); B1.pastaBowl(g, d[0], d[1] + 40 * s, 0.42 * s, t, { spin: t * 1.6 }); g.restore(); glow(g, d[0], d[1], 300 * s, 'rgba(255,170,80,0.9)', 0.8); } };
  regPlate(I, (g, tl, v, so, t) => mwGlow(I)(g, tl, v, so, t));
  regPlate(IN, (g, tl, v, so, t) => { const c = mcN, s = X.proj(IN, [-1.66, 1.17, -2.14])[2] / 1000, jump = so.clockJump != null && t >= so.clockJump; g.save(); g.fillStyle = '#06140A'; g.fillRect(c[0] - 62 * s, c[1] - 26 * s, 124 * s, 52 * s);
    g.fillStyle = '#4AFF8A'; g.font = `900 ${40 * s}px Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(jump ? '6:42' : '6:12', c[0], c[1] + 2 * s); g.restore(); glow(g, c[0], c[1], 140 * s, 'rgba(80,255,140,0.9)', jump && t < so.clockJump + 0.4 ? 1 : 0.6);
    if (so.sick != null && t >= so.sick) { const k = ss((t - so.sick) / 0.4) * (0.6 + 0.4 * sin(t * 6)); glow(g, pn.hx - 2.2 * pn.r, pn.hy - 0.4 * pn.r, 3.2 * pn.r, 'rgba(120,255,120,0.75)', 0.7 * k); } });
  const seatMark = (p, act, o) => { const H = X.jointAt(p, act, 0, o, 'H'); return () => { if (globalThis.SEATS) globalThis.SEATS.push([H[0] - 0.8 * p.r, H[0] + 0.8 * p.r, H[1]]); }; }, smA = seatMark(pa, 'sickBed', SBo);
  regPlate(A, (g, tl, v, so, t) => { smA(); clockFace(g, ckA, 0.14 * ckA[2]); const u = so.spin != null ? max(0, t - so.spin) : 0; clockHands(g, ckA, 0.14 * ckA[2], 21 * 60 + 30 + 240 * u); if (u > 0) glow(g, ckA[0], ckA[1], 0.3 * ckA[2], 'rgba(255,230,150,0.8)', 0.5); const l = pt(A, 'lamp'); glow(g, l[0], l[1], 300, 'rgba(255,190,110,0.6)', 0.6); });
  regPlate(BD, (g, tl, v, so, t) => contact(g, pl.hx + 10, pl.hy + 0.8 * pl.r, 1.6 * pl.r, 0.5 * pl.r, 0.7));
  regPlate(BL, (g, tl, v, so, t) => { contact(g, pm.hx + 10, pm.hy + 0.8 * pm.r, 1.6 * pm.r, 0.5 * pm.r, 0.7); glow(g, pm.hx + 2 * pm.r, pm.hy - 2.5 * pm.r, 6 * pm.r, 'rgba(255,226,150,0.55)', 0.6); });
  regPlate(D, (g, tl, v, so, t) => { const q = X.proj(D, [0.55, 1.6, -2.2]); glow(g, q[0], q[1], 700, 'rgba(255,226,160,0.5)', 0.55); });
  regPlate(EN, (g, tl, v, so, t) => { const q = X.proj(EN, [1.0, 1.0, -1.9]); glow(g, q[0], q[1], 500, 'rgba(150,220,255,0.35)', 0.4 + 0.05 * sin(t * 2)); });
  // ---------- captions + sound ----------
  X.caps({ em: ['five-day-old', 'never', "here's", 'kitchen', 'fridge', 'microwave', 'germs', 'poison', 'destroy', 'sports', 'thirty', 'sick', 'pounds', 'hours', 'midnight', 'liver', 'morning', 'parents', 'two', 'free'], yAt: (t) => (t >= tNot9 ? 300 : 1400) });
  X.sf(0.05, 'chew', -16); X.sf(0.9, 'chew', -18); X.sf(tBed - 0.1, 'whoosh', -12); X.sf(tBed + 0.1, 'alarm', -20); X.sf(tWhy, 'rewind', -14); X.sf(tK - 0.1, 'whoosh', -11); X.sf(tK + 0.3, 'tick', -18); X.sf(tK + 0.9, 'tick', -18);
  X.sf(tNot - 0.1, 'whoosh', -12); X.sf(tNot + 0.15, 'scan', -18); X.sf(tL3 - 0.1, 'whoosh', -12); X.sf(tL3 + 0.4, 'beep', -20); X.sf(tMw - 0.1, 'whoosh', -10); X.sf(tMw + 0.2, 'sizzle', -18); X.sf(tMw + 1.1, 'pop', -16); X.sf(tMw + 1.4, 'pop', -18);
  X.sf(tL4 + 0.5, 'lowhit', -16); X.sf(tAnd4, 'whoosh', -12); X.sf(tAnd4 + 0.5, 'chew', -18); X.sf(tL5 - 0.1, 'whoosh', -12); X.sf(tL5 - 0.3 + 0.915, 'thump', -10); X.sf(tAnd5 - 0.1, 'whoosh', -12); X.sf(tAnd5 + 0.45, 'beep', -20);
  X.sf(tSick + 0.2, 'heartbeat', -16); X.sf(tL6 - 0.1, 'whoosh', -12); X.sf(tL6 + 0.2, 'heartbeat', -12); X.sf(tL6 + 0.6, 'heartbeat', -12); X.sf(tAnd6 + 0.2, 'tick', -16); X.sf(tL7 - 0.1, 'whoosh', -12); X.sf(tBut7, 'scan', -16); X.sf(tLiver, 'lowhit', -16);
  X.sf(tL8, 'alarm', -18); X.sf(tHis8 - 0.1, 'whoosh', -12); X.sf(tL9 - 0.1, 'whoosh', -12); X.sf(tL9 + 0.2, 'tick', -18); X.sf(tOut9, 'scan', -18); X.sf(tNot9, 'lowhit', -8); X.sf(tNot9 + 1.0, 'pop', -14);
  return X.done({ music: { t0: 0, t1: tNot9, gainRel: -18 }, beds: [[0, tL5, 'room']] });
}
