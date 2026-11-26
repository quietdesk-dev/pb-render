// kit/wide/v3l196.js (s196 "What If You Slept in Your Contact Lenses", HYBRID D library build, v2 2026-11-25: PICTURE PACE rule; v1 = .pre-pace).
// One new picture per spoken phrase (1.5-2.5 s), 4 places (tent, camp wide, camp side day/night, the ER v2) + eye boards; people big.
// Per-phrase shot list (written before building):
//  1 slept in his contact lenses -> tent asleep, lenses glint | 2 a hole in his eye -> eye cutaway (portal) | 3 hunting two days -> camp wide day, sun races, a deer
//  4 left them in -> camp side night, dozing, the lens glints | 5 day three, hurts -> same angle, dawn, he rubs | 6 red + watering -> side close (whip-zoom)
//  7 even light hurts -> camp wide, the sun flares, recoil | 8 drops don't help -> side close, drops bounce | 9 germs -> eye cutaway, push onto the sore
//  10 the towel -> camp wide night | 11 a pop -> side close night | 12 all the way through -> the hole | 13 surgeons -> ER v2 doctor side | 14 a donor's -> a clear new front
//  15-16 eight times -> risk bars, push to the 8 bar | 17 dreams in HD -> the dream screen, pull back to him on a cloud (music stops + low hit)
import { S0, ss, cl, lerp, glow, contact, onQuad, quad, pt, layer, regPlate, PL, PW, PH, CAST } from '../lib/short.js';
import * as B from '../lib/boards.js';
const ANG = ['camp_b', 'camp_a_day', 'camp_a', 'camp_c', 'camp_c_day', 'er2_b'];
const X = await S0('s196-slept-in-contacts', ANG);
const { sin, cos, max, min, PI } = Math;
const SHIRT = CAST.hunter.top;
export default function spec() {
  const { w, L0 } = X, END = X.dur;
  const tNow = w(1, 'Now'), tHole = w(1, 'hole'), tSo = w(2, 'so'), tRed = L0(4), tEven = w(4, 'Even'), tDrops = L0(5), tGerm = L0(6), tSore = w(6, 'sore');
  const tWipe = L0(7), tAnd = w(7, 'and'), tPop = w(7, 'pop'), tThru = L0(8), tSurg = L0(9), tFor = w(9, 'for'), tRisk = L0(10), tUp = w(10, 'up'), tThis = w(10, 'This') - 0.04;
  const eyeOf = (p, act, t0, o) => (t) => { const H = X.jointAt(p, act, t - t0, o, 'Hd'); return [H[0] + 0.32 * p.r, H[1] - 0.12 * p.r]; };
  const glint = (p) => (g, tl, v, t) => { for (const sd of [-1, 1]) { const x = p.hx + sd * 0.32 * p.r - 0.05 * p.r, y = p.hy - 0.1 * p.r, a = 0.6 + 0.4 * sin(t * 4 + sd); g.strokeStyle = `rgba(120,220,255,${a})`; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 0.2 * p.r, 0, 7); g.stroke(); glow(g, x - 0.06 * p.r, y - 0.08 * p.r, 0.18 * p.r, 'rgba(200,240,255,0.9)', a); } };
  const seatA = X.proj('camp_a_day', [0.05, 0.42, -1.3]), seatC = X.proj('camp_c', [0.05, 0.42, -1.3]);
  const huA = X.place('camp_a_day', seatA, 'hunter', 'calmWatch', {}, 0.25, 1, { by: 'hip' }), huC = X.place('camp_c', seatC, 'hunter', 'rubEye', {}, 0.25, 1, { by: 'hip' }), zCA = X.headZ(huA, 380), zCC = X.headZ(huC, 400);
  const clipA = huA.belly[1] + 0.6 * huA.r, clipC = huC.belly[1] + 0.6 * huC.r;
  // 1. frame 0: dozing by the fire at night (camp side), the lenses still in (glints), zz; push INTO his eye on "Now"
  const D1 = { ex: 'tired', ph: 0.2, doze: 1 }, eyeA = [huC.hx + 0.32 * huC.r, huC.hy - 0.12 * huC.r];
  const tP = Math.max(tHole - 0.2, 3.1);   // a person on screen for the first 3 s (OPENING check); a new framing on "Now" (picture pace)
  X.whip(tNow, { zoom: 0.14 });
  X.shot('camp_c', 0, tP, { label: '1 dozing by the fire, lenses in; on Now a close-up', cam: X.KC(0, [[0, huC.hx + 40, huC.hy + 1.6 * huC.r, zCC * 0.95], [tNow - 0.12, huC.hx + 20, huC.hy + 1.0 * huC.r, zCC * 1.15], [tNow + 0.12, huC.hx + 0.2 * huC.r, huC.hy + 0.2 * huC.r, zCC * 1.9], [tP - 0.35, huC.hx + 0.25 * huC.r, huC.hy + 0.1 * huC.r, zCC * 2.0], [tP, eyeA[0], eyeA[1], zCC * 2.8]]),
    people: [X.who('hu', huC, [[-1, 'calmWatch', D1]], { clipBelow: clipC })], fore: [glint(huC), (g, tl, v, t) => { for (let i = 0; i < 3; i++) { const ph = (t * 0.6 + i / 3) % 1; g.fillStyle = `rgba(255,255,255,${1 - ph})`; g.font = `900 ${50 + 50 * ph}px "Arial Black", Arial`; g.fillText('z', huC.hx + 1.0 * huC.r + 80 * ph, huC.hy - 1.2 * huC.r - 200 * ph); } }, layer('camp_c', 'mid')] });
  X.portal({ t0: tP - 0.35, t1: tP, at: (t) => X.scr(t, eyeA), fn: (t) => X.pic(B.eyeBoard, t - (tP - 0.35), { mode: 'hole', popAt: tHole - (tP - 0.35) }) });
  X.board(B.eyeBoard, tP, L0(2), { tl0: tP - 0.35, o: { mode: 'hole', popAt: tHole - (tP - 0.35) }, label: '2 the hole in his eye', bg: '#1E0E18' });
  // 3. camp wide, day
  X.whip(L0(2), { dx: 130 });
  X.shot('camp_a_day', L0(2), tSo, { label: '3 hunting for two days', so: { sun: 1 }, cam: X.KC(L0(2), [[L0(2), huA.hx + 80, huA.hy + 3.0 * huA.r, zCA * 0.72], [tSo, huA.hx + 60, huA.hy + 2.6 * huA.r, zCA * 0.8]]),
    people: [X.who('hu', huA, [[L0(2) - 1, 'calmWatch', { ph: 0.3, ex: 'happy' }]], { clipBelow: clipA })], fore: [layer('camp_a_day', 'mid')] });
  // 4. the tent: asleep with the lenses in
  const tb = 'camp_b', me = X.place(tb, 'lieHead', 'hunter', 'bedHead', {}, 0.32, -1), zA = X.headZ(me, 460);
  X.whip(tSo, { dx: -130 });
  X.shot(tb, tSo, L0(3), { label: '4 asleep in the tent, lenses in', cam: X.KC(tSo, [[tSo, me.hx + 0.2 * me.r, me.hy + 0.5 * me.r, zA * 0.98], [L0(3), me.hx, me.hy + 0.2 * me.r, zA * 1.12]]),
    people: [X.who('me', me, [[tSo - 1, 'bedHead', { ex: 'tired', lookAt: [[0, 0]], shake: [[0, 99, 0.2]], shakeEx: 'tired' }]], { clipBelow: me.hy + me.r * 0.95 })],
    fore: [glint(me), (g, tl, v, t) => { g.save(); g.beginPath(); g.rect(-1e5, me.hy + 0.75 * me.r, 2e5, 1e5); g.clip(); layer(tb, 'blanket')(g, tl, v, t); g.restore(); }] });
  // 5. camp side at dawn: day three, he rubs his eye
  const R0 = L0(3) - 0.5, RUB = { at: w(3, 'hurt') - R0 - 0.35, ex: 'worried' };
  X.whip(L0(3), { dx: 130 });
  X.shot('camp_c', L0(3), tRed, { label: '5 dawn, day three, his eye hurts', so: { dawn: [L0(3) - 0.1, L0(3) + 0.6] }, cam: X.KC(L0(3), [[L0(3), huC.hx + 30, huC.hy + 1.4 * huC.r, zCC * 1.0], [tRed, huC.hx + 10, huC.hy + 0.9 * huC.r, zCC * 1.25]]),
    people: [X.who('hu', huC, [[R0, 'rubEye', RUB]], { clipBelow: clipC })], fore: [layer('camp_c', 'mid')] });
  // 6. close: red + watering
  const C6 = tRed - 0.6, O6 = { at: 99, ex: 'pain' }, e6 = eyeOf(huC, 'rubEye', C6, O6);
  const redEye = (eyeFn, t0) => (g, tl, v, t) => { const e = eyeFn(t), r = huC.r, red = ss((t - t0) / 0.4); g.save(); g.globalAlpha = 0.55 * red; g.fillStyle = '#FF3A3A'; g.beginPath(); g.ellipse(e[0], e[1], 0.26 * r, 0.2 * r, 0, 0, 7); g.fill(); g.restore(); glow(g, e[0], e[1], 0.5 * r, 'rgba(255,60,60,0.7)', 0.6 * red);
    for (let i = 0; i < 3; i++) { const ph = (t * 0.9 + i / 3) % 1; g.fillStyle = 'rgba(160,220,255,0.9)'; g.beginPath(); g.ellipse(e[0] + 0.05 * r, e[1] + 0.2 * r + ph * 0.9 * r, 0.05 * r, 0.08 * r, 0, 0, 7); g.fill(); } };
  X.whip(tRed, { zoom: 0.16 });
  X.shot('camp_c_day', tRed, tEven, { label: '6 the eye turns red, waters', cam: X.KC(tRed, [[tRed, e6(tRed)[0] - 0.5 * huC.r, e6(tRed)[1] + 0.6 * huC.r, zCC * 1.3], [tEven, e6(tEven)[0] - 0.4 * huC.r, e6(tEven)[1] + 0.5 * huC.r, zCC * 1.42]]),
    people: [X.who('hu', huC, [[C6, 'rubEye', O6]], { clipBelow: clipC })], fore: [redEye(e6, tRed), layer('camp_c_day', 'mid')] });
  // 7. camp wide: the sun flares, he recoils
  X.whip(tEven, { dx: 130 });
  X.shot('camp_a_day', tEven, tDrops, { label: '7 even light hurts', so: { flare: tEven + 0.2 }, cam: X.KC(tEven, [[tEven, huA.hx + 60, huA.hy + 2.2 * huA.r, zCA * 0.85], [tDrops, huA.hx + 40, huA.hy + 2.0 * huA.r, zCA * 0.92]]),
    people: [X.who('hu', huA, [[tEven - 0.2, 'recoil', { at: 0.35 }]], { clipBelow: clipA })], fore: [layer('camp_a_day', 'mid')] });
  // 8. close: eye drops bounce off
  const C8 = tDrops - 0.6, e8 = eyeOf(huC, 'rubEye', C8, O6);
  X.whip(tDrops, { dx: -130 });
  X.shot('camp_c_day', tDrops, tGerm, { label: '8 eye drops dont help', cam: X.KC(tDrops, [[tDrops, e8(tDrops)[0] - 0.3 * huC.r, e8(tDrops)[1], zCC * 2.0], [tGerm, e8(tGerm)[0] - 0.3 * huC.r, e8(tGerm)[1] + 0.1 * huC.r, zCC * 2.3]]),
    people: [X.who('hu', huC, [[C8, 'rubEye', O6]], { clipBelow: clipC })], fore: [redEye(e8, tDrops - 1), (g, tl, v, t) => { const e = e8(t), r = huC.r, dr = t - tDrops + 0.2, bx = e[0] + 0.1 * r, by = e[1] - lerp(2.0 * r, 1.0 * r, ss(dr / 0.3)); g.save(); g.fillStyle = '#F2F6FA'; g.beginPath(); g.roundRect(bx - 0.18 * r, by - 0.6 * r, 0.36 * r, 0.5 * r, 0.06 * r); g.fill(); g.lineWidth = 5; g.strokeStyle = B.INK; g.stroke(); g.fillStyle = '#3FA8D8'; g.fillRect(bx - 0.18 * r, by - 0.36 * r, 0.36 * r, 0.12 * r); g.restore();
      for (let i = 0; i < 3; i++) { const k = dr - 0.25 - i * 0.22; if (k < 0 || k > 0.5) continue; g.fillStyle = 'rgba(120,200,255,0.95)'; g.beginPath(); g.arc(bx + (k > 0.25 ? (k - 0.25) * 2.5 * r : 0), min(by + 0.15 * r + k * 2.4 * r, e[1]) - (k > 0.25 ? (k - 0.25) * 1.2 * r : 0), 0.06 * r, 0, 7); g.fill(); } }, layer('camp_c_day', 'mid')] });
  X.portal({ t0: tGerm - 0.35, t1: tGerm + 0.05, at: (t) => X.scr(t, e8(t)), fn: (t) => X.pic(B.eyeBoard, t - (tGerm - 0.35), { mode: 'germs', vivid: true }) });
  // 9. the germs (wide, then a push onto the sore)
  X.board(B.eyeBoard, tGerm + 0.05, tWipe, { tl0: tGerm - 0.35, o: { mode: 'germs', vivid: true }, label: '9 germs eat a sore', bg: '#1E0E18', cam: X.KC(tGerm + 0.05, [[tGerm + 0.05, 540, 960, 1.0], [tSore - 0.2, 540, 960, 1.04], [tSore + 0.3, 330, 900, 2.0], [tWipe, 320, 900, 2.1]], false) });
  // 10. camp wide, night: the towel
  const W0 = tWipe - 0.6, WIPE = { at: 0.5, ex: 'worried' }, huN = X.place('camp_a', seatA, 'hunter', 'rubEye', {}, 0.25, 1, { by: 'hip' }), clipN = huN.belly[1] + 0.6 * huN.r;
  const towel = (p, t0, o) => (g, tl, v, t) => { const k = cl((t - t0 - o.at + 0.1) / 0.3); if (k <= 0) return; const h = X.jointAt(p, 'rubEye', t - t0, o, 'CF'), r = p.r; g.save(); g.translate(h[0], h[1]); g.rotate(-0.4 + 0.1 * sin(t * 14)); g.scale(0.6, 0.6); g.fillStyle = '#E8F2F8'; g.beginPath(); g.moveTo(-0.5 * r, -0.3 * r); g.quadraticCurveTo(0, -0.45 * r, 0.5 * r, -0.25 * r); g.lineTo(0.35 * r, 0.9 * r * k); g.quadraticCurveTo(0, 1.0 * r * k, -0.4 * r, 0.8 * r * k); g.closePath(); g.fill(); g.lineWidth = 5; g.strokeStyle = B.INK; g.stroke(); g.restore(); };
  X.whip(tWipe, { dx: 130 });
  X.shot('camp_a', tWipe, tAnd, { label: '10 night: the towel', cam: X.KC(tWipe, [[tWipe, huN.hx + 50, huN.hy + 2.0 * huN.r, zCA * 0.95], [tAnd, huN.hx + 30, huN.hy + 1.6 * huN.r, zCA * 1.05]]),
    people: [X.who('hu', huN, [[W0, 'rubEye', WIPE]], { clipBelow: clipN })], fore: [towel(huN, W0, WIPE), layer('camp_a', 'mid')] });
  // 11. side, close, night: the pop
  const P0 = tAnd - 0.7, POP = { at: 0.2, ex: 'pain' }, e11 = eyeOf(huC, 'rubEye', P0, POP);
  X.whip(tAnd, { zoom: 0.16 });
  X.shot('camp_c', tAnd, tThru, { label: '11 the pop', cam: X.KC(tAnd, [[tAnd, huC.hx + 10, huC.hy + 0.6 * huC.r, zCC * 1.5], [tThru - 0.3, huC.hx, huC.hy + 0.4 * huC.r, zCC * 1.65], [tThru, e11(tThru)[0], e11(tThru)[1], zCC * 2.8]]),
    people: [X.who('hu', huC, [[P0, 'rubEye', POP]], { clipBelow: clipC })], fore: [towel(huC, P0, POP), (g, tl, v, t) => { const p = t - tPop; if (p > 0 && p < 0.5) { const e = e11(t); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; g.strokeStyle = `rgba(255,230,120,${1 - p / 0.5})`; g.lineWidth = 8; g.beginPath(); g.moveTo(e[0] + cos(a) * 0.5 * huC.r, e[1] + sin(a) * 0.5 * huC.r); g.lineTo(e[0] + cos(a) * (0.9 + p) * huC.r, e[1] + sin(a) * (0.9 + p) * huC.r); g.stroke(); } } }, layer('camp_c', 'mid')] });
  X.shake(tPop, 14, 0.3); X.over.push((g, t) => { const p = t - tPop; if (p > 0 && p < 0.25) { g.save(); g.globalAlpha = 0.5 * (1 - p / 0.25); g.fillStyle = '#FFF'; g.fillRect(0, 0, 1080, 1920); g.restore(); } });
  X.portal({ t0: tThru - 0.3, t1: tThru + 0.1, at: (t) => X.scr(t, e11(t)), fn: (t) => X.pic(B.eyeBoard, t - (tThru - 0.3), { mode: 'hole', popAt: 0.15 }) });
  X.board(B.eyeBoard, tThru + 0.1, tSurg, { tl0: tThru - 0.3, o: { mode: 'hole', popAt: 0.15 }, label: '12 the hole', bg: '#1E0E18', push: 1.12 });
  // 13. ER v2, doctor side
  const er = 'er2_b', doc = X.place(er, 'doc', 'doctorL', 'docScope', {}, 0.25, 1), pE = X.place(er, 'head', 'hunter', 'bedHead', {}, 0.25, -1), zD = X.headZ(doc, 400), D0 = tSurg - 0.4;
  X.whip(tSurg, { dx: -130 });
  X.shot(er, tSurg, tFor, { label: '13 the surgeon', cam: X.KC(tSurg, [[tSurg, lerp(doc.hx, pE.hx, 0.12) + 60, doc.hy + 1.8 * doc.r, zD * 0.82], [tFor, lerp(doc.hx, pE.hx, 0.18) + 60, doc.hy + 1.9 * doc.r, zD * 0.9]]),
    people: [X.who('doc', doc, [[D0, 'docScope', { at: 0.3 }]], { z: 1 }), X.who('pt', pE, [[tSurg - 1, 'bedHead', { ex: 'tired', lookAt: [[0, 0]] }]], { clipBelow: pE.hy + pE.r * 0.95, z: 2 })],
    fore: [(g, tl, v, t) => { const h = X.jointAt(doc, 'docScope', t - D0, { at: 0.3 }, 'CF'); glow(g, pE.hx, pE.hy - 3 * pE.r, 5 * pE.r, 'rgba(255,255,240,0.6)', 0.6); g.strokeStyle = 'rgba(150,230,255,0.95)'; g.lineWidth = 6; g.beginPath(); g.ellipse(h[0] + 10, h[1] - 18, 22, 12, 0.2, 0, 7); g.stroke(); glow(g, h[0] + 10, h[1] - 18, 40, 'rgba(180,240,255,0.9)', 0.6 + 0.3 * sin(t * 8)); }, layer(er, 'mid')] });
  X.whip(tFor, { zoom: 0.16 });
  X.board(B.eyeBoard, tFor, tRisk, { o: { mode: 'lens' }, label: '14 a donor front', bg: '#1E0E18', push: 1.1 });
  X.whip(tRisk, { dx: 130 });
  // 15. "Sleeping in contact lenses makes eye infections": back in the tent, asleep, germs swarm round the glinting lens (a person picture)
  X.shot(tb, tRisk, tUp, { label: '15 asleep in lenses, germs gather', cam: X.KC(tRisk, [[tRisk, me.hx - 0.1 * me.r, me.hy + 0.1 * me.r, zA * 1.0], [tUp, me.hx - 0.2 * me.r, me.hy, zA * 1.12]]),
    people: [X.who('me', me, [[tRisk - 1, 'bedHead', { ex: 'tired', lookAt: [[0, 0]], shake: [[0, 99, 0.2]], shakeEx: 'tired' }]], { clipBelow: me.hy + me.r * 0.95 })],
    fore: [glint(me), (g, tl, v, t) => { const n = 3 + Math.floor(9 * cl((t - tRisk) / 1.6)); for (let i = 0; i < n; i++) { const a = i * 2.4 + t * (i % 2 ? 1.6 : -1.2), rr = me.r * (0.75 + 0.2 * sin(t * 3 + i)), x = me.hx - 0.3 * me.r + cos(a) * rr, y = me.hy - 0.1 * me.r + sin(a) * rr * 0.8; g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = '#8AD84A'; g.beginPath(); g.ellipse(0, 0, 0.14 * me.r, 0.08 * me.r, 0, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = B.INK; g.stroke(); g.restore(); } },
      (g, tl, v, t) => { g.save(); g.beginPath(); g.rect(-1e5, me.hy + 0.75 * me.r, 2e5, 1e5); g.clip(); layer(tb, 'blanket')(g, tl, v, t); g.restore(); }] });
  // 16. "up to eight times more likely": the honest bars (1 vs 8) rise
  X.whip(tUp, { zoom: 0.16 });
  X.board(B.riskBoard, tUp, tThis, { tl0: tUp - 0.2, o: { ratio: 8 }, label: '16 the bars: 1 vs 8', bg: '#0E1636', cam: X.KC(tUp, [[tUp, 540, 900, 1.05], [tThis, 560, 860, 1.12]], false) });
  const tPB = (tThis + END) / 2;
  X.board(B.dreamBoard, tThis, END, { o: { shirt: SHIRT }, label: '17 twist: dreams in HD', diagram: false, cam: X.KC(tThis, [[tThis, 540, 680, 1.55], [tPB - 0.2, 540, 660, 1.6], [tPB + 0.4, 540, 1000, 1.0], [END, 540, 980, 1.03]], false) });
  // ---------- living details ----------
  regPlate('camp_a_day', (g, tl, v, so, t) => { if (so.sun) { const u = (t - L0(2)) / (tSo - L0(2)), sx = 200 + 1300 * u, sy = 520 - 380 * sin(PI * u); glow(g, sx, sy, 380, 'rgba(255,240,180,0.9)', 1); g.fillStyle = '#FFF8D2'; g.beginPath(); g.arc(sx, sy, 70, 0, 7); g.fill();
      for (let i = 0; i < 4; i++) { const x = ((t * 300 + i * 420) % 2000) - 200, y = 250 + i * 70; g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(x, y, 160, 40, 0, 0, 7); g.fill(); }
      const dx = ((t - L0(2)) * 420) % 2200 - 300; g.fillStyle = '#6A4A2E'; g.beginPath(); g.ellipse(dx, 1500, 70, 34, 0, 0, 7); g.fill(); g.fillRect(dx - 50, 1500, 10, 60 + 6 * sin(t * 12)); g.fillRect(dx + 40, 1500, 10, 60 - 6 * sin(t * 12)); g.beginPath(); g.ellipse(dx + 70, 1470, 24, 20, 0, 0, 7); g.fill(); }
    if (so.flare != null) { const f = t - so.flare; if (f > 0 && f < 1.0) glow(g, 1300, 400, 1100, 'rgba(255,250,210,0.98)', 1 - f); } });
  regPlate('camp_c_day', (g, tl, v, so, t) => contact(g, huC.belly[0], huC.belly[1] + 0.8 * huC.r, 2 * huC.r, 0.4 * huC.r, 0.4));
  regPlate('camp_c', (g, tl, v, so, t) => { if (so.dawn) { const k = ss((t - so.dawn[0]) / (so.dawn[1] - so.dawn[0])); if (k > 0) { g.save(); g.globalAlpha = k; g.drawImage(PL['camp_c_day'].img.back, 0, 0, PW, PH); g.restore(); } } const f = pt('camp_c', 'fire'); glow(g, f[0], f[1] - 120, 700, 'rgba(255,150,60,0.6)', 0.6 + 0.15 * sin(t * 9) + 0.1 * sin(t * 23)); });
  regPlate('camp_a', (g, tl, v, so, t) => { const f = pt('camp_a', 'fire'); glow(g, f[0], f[1] - 80, 520, 'rgba(255,150,60,0.6)', 0.6 + 0.15 * sin(t * 9) + 0.1 * sin(t * 23)); });
  regPlate(tb, (g, tl, v, so, t) => { const l = pt(tb, 'lantern'); glow(g, l[0], l[1], 420, 'rgba(255,200,120,0.6)', 0.7 + 0.08 * sin(t * 7)); for (let i = 0; i < 3; i++) { const ph = (t * 0.5 + i / 3) % 1; g.fillStyle = `rgba(255,255,255,${1 - ph})`; g.font = `900 ${50 + 50 * ph}px "Arial Black", Arial`; g.fillText('z', me.hx + 1.2 * me.r + 80 * ph, me.hy - 1.5 * me.r - 200 * ph); } });
  regPlate(er, (g, tl, v, so, t) => { onQuad(g, quad(er, 'monitor'), (q) => B.monitorScreenD(q, t, { f: 1.4 })); contact(g, doc.hx, pE.hy + 2.6 * pE.r, 3 * doc.r, 0.5 * doc.r, 0.3); });
  X.caps({ em: ['lenses', 'hole', 'hunting', 'hurt', 'red', 'light', 'drops', 'germs', 'pop', 'through', 'donor', 'eight', 'hd'], yAt: () => 1400 });
  X.sf(tNow - 0.1, 'whoosh', -11); X.sf(tHole, 'pop', -8); X.sf(L0(2) - 0.1, 'whoosh', -12); X.sf(L0(2) + 0.3, 'rewind', -18); X.sf(tSo - 0.1, 'whoosh', -12); X.sf(L0(3), 'ding', -18); X.sf(w(3, 'hurt'), 'strain', -14);
  X.sf(tRed - 0.1, 'whoosh', -13); X.sf(tRed + 0.2, 'thump', -12); X.sf(tEven - 0.1, 'whoosh', -12); X.sf(tEven + 0.2, 'zap', -16); X.sf(tDrops - 0.1, 'whoosh', -13); X.sf(tDrops + 0.2, 'beep', -22); X.sf(tGerm - 0.35, 'whoosh', -11); X.sf(tGerm + 0.4, 'sizzle', -14);
  X.sf(tWipe - 0.1, 'whoosh', -12); X.sf(tWipe + 0.3, 'towel', -10); X.sf(tAnd - 0.1, 'whoosh', -13); X.sf(tPop, 'pop', -5); X.sf(tPop, 'lowhit', -14); X.sf(tThru - 0.3, 'whoosh', -12); X.sf(tSurg - 0.1, 'whoosh', -12); X.sf(tSurg + 0.2, 'beep', -16);
  X.sf(tFor - 0.1, 'whoosh', -13); X.sf(tRisk - 0.1, 'whoosh', -12); X.sf(w(10, 'eight'), 'ding', -12); X.sf(tThis, 'lowhit', -8); X.sf(tThis + 0.8, 'ding', -10); X.sf(tPB, 'whoosh', -14);
  return X.done({ music: { t0: 0, t1: tThis, gainRel: -18 }, beds: [[0, tNow, 'room'], [tSurg, tFor, 'ward']] });
}
