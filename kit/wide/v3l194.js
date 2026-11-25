// kit/wide/v3l194.js (s194 "What If You Swallowed 40 Pieces of Gum", HYBRID D library build, 2026-11-25). Built from kit/lib (sets, boards, acts, short).
// Journey: INSIDE the boy (bedroom -> his stomach -> the ER -> the scan -> the scope down the throat -> the gum out) + the gum-snowman gag outdoors.
// Continuity: one afternoon. His room (lit, day), then the kids' ER (day window, teddy + balloon). Wrappers on his toy chest only grow.
// Every time comes from the words (X.w / X.L0), so a re-voice keeps the cuts on their words.
import { S0, ss, cl, lerp, clockFace, erLook, glow, contact, onQuad, quad, pt, layer, regPlate, CAST } from '../lib/short.js';
import * as B from '../lib/boards.js';
const ANG = ['bed_kid_a', 'er_kid_a', 'er_kid_b'];
const X = await S0('s194-swallowed-gum', ANG);
const { sin, cos, max, min, PI, floor, hypot } = Math;
const SHIRT = CAST.kidL.top;
export default function spec() {
  const { w, L0, L1 } = X, END = X.dur;
  const tGiant = w(1, 'giant'), tBall = w(1, 'ball'), tForty = w(1, 'forty');
  const tHurt = w(3, 'hurt'), tRush = w(3, 'rushed') - 0.04, tScan = w(4, 'scan'), tQuarter = w(4, 'quarter');
  const tScanCut = tScan + 0.42, tScanU0 = tScan - 0.75, SCAN = { fillAt: tQuarter - tScanU0 - 0.05 };
  const tDoc = L0(6), tSlid = w(6, 'slid'), tDown = w(6, 'down'), tThr = w(6, 'throat') + 0.1, tPull = L0(7) - 0.05, tOne = L0(8) - 0.05, tThis = w(8, 'This') - 0.04;
  // ===== A. FRAME 0 -> "giant ball": ONE continuous move in his room. He's popping gum, mid-chew, wrappers everywhere; a creep in;
  //       on "forty" the wrapper pile bursts up; on "giant ball" a push INTO his belly (portal) -> the stomach with the gum ball =====
  const bed = 'bed_kid_a', seat = X.proj(bed, [-0.3, 0.54, -1.08]);
  const EAT = { prop: 'gum', bites: 7, gap: 0.62 }, kid = X.place(bed, seat, 'kidL', 'eat', EAT, 0.21, 1, { by: 'hip' }), chestY = pt(bed, 'chestTop')[1];
  const zK = X.headZ(kid, 400), hx = kid.hx, hy = kid.hy;
  const camA = X.KC(0, [[0, hx + 60, hy + 2.2 * kid.r, zK * 0.96], [tForty + 0.4, hx + 40, hy + 2.1 * kid.r, zK * 1.02], [tGiant - 0.4, hx + 20, hy + 2.2 * kid.r, zK * 1.06], [tBall + 0.25, kid.belly[0], kid.belly[1], zK * 2.6]]);
  const wrappers = (g, t, n) => { const [x0, y0] = pt(bed, 'chestTop'), pp = 1500; for (let i = 0; i < n; i++) { const a = i * 2.39996, r = 0.06 * pp * Math.sqrt(i / n) * 3.2, x = x0 + cos(a) * r * 1.6, y = y0 - 4 - 0.012 * pp * (1 - i / n) * 2 + sin(a) * r * 0.25;
      g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = i % 3 ? '#E8EEF4' : '#F2B8D0'; g.beginPath(); g.roundRect(-26, -10, 52, 20, 4); g.fill(); g.lineWidth = 3; g.strokeStyle = B.INK; g.stroke(); g.fillStyle = i % 2 ? '#FF6FA8' : '#3FC8A0'; g.fillRect(-10, -10, 20, 20); g.restore(); } };
  const tub = (g) => { const [x0, y0] = pt(bed, 'chestR'); const x = x0 - 300, y = y0 - 2; contact(g, x, y, 90, 16, 0.8); g.save(); g.fillStyle = '#FF6FA8'; g.beginPath(); g.roundRect(x - 70, y - 150, 140, 150, 18); g.fill(); g.lineWidth = 6; g.strokeStyle = B.INK; g.stroke();
    g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(x - 52, y - 110, 104, 56, 10); g.fill(); g.fillStyle = '#3FC8A0'; g.beginPath(); g.arc(x, y - 82, 18, 0, 7); g.fill(); g.fillStyle = '#E0E6EE'; g.beginPath(); g.ellipse(x - 80, y - 8, 60, 16, -0.2, 0, 7); g.fill(); g.stroke(); g.restore(); };   // the gum tub, its lid off
  const nW = (t) => (t < tForty ? 14 + floor(t * 4) : 14 + floor(tForty * 4) + floor(22 * ss((t - tForty) / 0.5)));
  const kidPeople = (t0, acts) => [X.who('kid', kid, acts, { clipBelow: chestY - 4 })];
  X.shot(bed, 0, tBall + 0.25, { label: 'A his room: popping gum, push into the belly', cam: camA, people: kidPeople(0, [[-0.8, 'eat', EAT]]),
    fore: [layer(bed, 'mid', { after: (g, tl, v, t) => { wrappers(g, t, nW(t)); tub(g); if (t > tForty && t < tForty + 0.6) glow(g, pt(bed, 'chestTop')[0], pt(bed, 'chestTop')[1] - 40, 300, 'rgba(255,140,190,0.9)', 1 - (t - tForty) / 0.6); } })] });
  X.portal({ t0: tGiant - 0.25, t1: tBall + 0.25, at: (t) => X.scr(t, kid.belly), fn: (t) => X.pic(B.stomachBoard, t - (tGiant - 0.25), { mode: 'ball', shirt: SHIRT }) });
  // ===== B. the gum ball in his stomach (the portal's board, full screen) =====
  X.board(B.stomachBoard, tBall + 0.25, L0(2), { tl0: tGiant - 0.25, o: { mode: 'ball', shirt: SHIRT }, label: 'B the gum ball in his stomach', bg: '#3A0E12' });
  // ===== C. line 2: the stomach can't break it down (acid sizzles, pieces stay whole), the pieces glue together =====
  X.whip(L0(2), { zoom: 0.16 });
  X.board(B.stomachBoard, L0(2), L0(3) + 0.45, { o: { mode: 'stick', shirt: SHIRT, glueAt: w(2, 'So') - L0(2) }, label: 'C acid vs gum: the pieces glue', bg: '#3A0E12' });
  // ===== D. line 3: back OUT of the belly (the portal closes onto it), he clutches his belly; on "rushed": a MATCH CUT on his head into the ER bed =====
  X.portal({ t0: L0(3), t1: L0(3) + 0.45, open: false, at: (t) => X.scr(t, kid.belly), fn: (t) => X.pic(B.stomachBoard, t - L0(2), { mode: 'stick', shirt: SHIRT, glueAt: w(2, 'So') - L0(2) }) });
  const zFace = zK * 1.5, BC0 = L0(3) - 1.2, BCO = { at: tHurt - BC0 - 0.25 }, hR = X.jointAt(kid, 'bellyClutch', tRush - BC0, BCO, 'Hd');
  const camD = X.KC(L0(3), [[L0(3), kid.belly[0], kid.belly[1], zK * 2.6], [L0(3) + 0.75, hx, hy + 2.0 * kid.r, zK * 1.05], [tRush - 0.3, hR[0], hR[1] + 1.2 * kid.r, zK * 1.15], [tRush, hR[0], hR[1], zFace]]);
  X.shot(bed, L0(3), tRush, { label: 'D belly ache, push to his face', cam: camD, people: kidPeople(L0(3), [[BC0, 'bellyClutch', BCO]]),
    fore: [layer(bed, 'mid', { after: (g, tl, v, t) => { wrappers(g, t, nW(t)); tub(g); } })] });
  // ===== E. the kids' ER (day): match cut on his head, pull back (monitor, IV, the teddy + balloon); "a scan": whip-zoom INTO the monitor =====
  const er = 'er_kid_a', kE = X.place(er, [0, 0.92, -2.26], 'kidL', 'bedHead', {}, 0.2, -1), Q = quad(er, 'monitor'), mC = [(Q[0][0] + Q[2][0]) / 2, (Q[0][1] + Q[2][1]) / 2], zE = X.headZ(kE, 400);
  const zMc = X.matchZ(kid, zFace, kE);
  const camE = X.KC(tRush, [[tRush, kE.hx, kE.hy, zMc], [tRush + 0.7, kE.hx - 210, kE.hy - 1.2 * kE.r, zE * 0.82], [tScan - 0.3, kE.hx - 250, kE.hy - 1.6 * kE.r, zE * 0.8], [tScanCut, mC[0], mC[1], 1920 / (Q[2][1] - Q[0][1]) * 0.98]]);
  X.shot(er, tRush, tScanCut, { label: 'E the kids ER: match cut, pull back, into the monitor', cam: camE, people: [X.who('kid', kE, [[tRush - 1, 'bedHead', { exAt: [[0, 'pain'], [1.4, 'scared']], lookAt: [[0, 0], [1.0, 1]], gasp: 1.0 }]], { clipBelow: kE.hy + kE.r * 0.95 })],
    fore: [layer(er, 'blanket', { tf: (t) => ({ ax: 600, ay: 2400, sy: 1 + 0.01 * sin(t * 2 * PI * 0.6) }) }), layer(er, 'rails')] });
  // ===== F. line 4: the CT scan (full screen), the ball lights up, ONE quarter of the pie fills on "quarter" =====
  X.board(B.scanBoard, tScanCut, L0(5), { tl0: tScanU0, o: SCAN, label: 'F the scan: a quarter of his stomach', bg: '#05070C', push: 1.04 });
  X.whip(tScanCut, { zoom: 0.14 });
  // ===== G. line 5: stuck: food piles up behind the ball wedged in the exit (red pulse) =====
  X.whip(L0(5), { zoom: 0.16 });
  X.board(B.stomachBoard, L0(5), tDoc, { tl0: L0(5) - 0.1, o: { mode: 'blocked', shirt: SHIRT }, label: 'G stuck: nothing gets past', bg: '#3A0E12' });
  // ===== H. line 6: the doctor (behind the bed) feeds the scope; follow the tube to the boy's mouth; push INTO his throat (portal) =====
  const erB = 'er_kid_b', doc = X.place(erB, 'doc', 'doctorL', 'docScope', {}, 0.25, 1), kB = X.place(erB, [0, 0.92, -2.26], 'kidL', 'bedHead', {}, 0.2, -1), zD = X.headZ(doc, 380), mouthB = [kB.hx - 0.75 * kB.r, kB.hy + 0.35 * kB.r];
  const camH = X.KC(tDoc, [[tDoc, doc.hx + 0.6 * doc.r, doc.hy + 2.2 * doc.r, zD], [tSlid + 0.1, doc.hx + 2.0 * doc.r, doc.hy + 2.5 * doc.r, zD * 1.02], [tDown - 0.25, lerp(doc.hx, kB.hx, 0.72), lerp(doc.hy, kB.hy, 0.75), zD * 1.0], [tThr, mouthB[0], mouthB[1], zD * 2.4]]);
  const docAct = { at: 0.5 }, docT0 = tDoc - 0.4;
  const scope = (g, tl, v, t) => { const h1 = X.jointAt(doc, 'docScope', t - docT0, docAct, 'CF'), h2 = X.jointAt(doc, 'docScope', t - docT0, docAct, 'CB'), m = mouthB, k = cl((t - tDoc - 0.2) / 0.5);
    if (k <= 0) return; g.save(); g.lineCap = 'round'; const P2 = [[h2[0] - 60, h2[1] + 160], h2, h1, [lerp(h1[0], m[0], 0.5), min(h1[1], m[1]) - 60], m];
    const tr = (col, wd) => { g.strokeStyle = col; g.lineWidth = wd; g.beginPath(); g.moveTo(...P2[0]); g.lineTo(...P2[1]); g.lineTo(...P2[2]); g.quadraticCurveTo(P2[3][0], P2[3][1], lerp(P2[2][0], m[0], k), lerp(P2[2][1], m[1], k)); g.stroke(); };
    tr(B.INK, 26); tr('#2B2F38', 16); tr('rgba(255,255,255,0.3)', 4); const tip = [lerp(h1[0], m[0], k), lerp(h1[1], m[1], k)]; glow(g, tip[0], tip[1], 70, 'rgba(255,250,210,0.9)', 0.8); g.restore(); };
  X.shot(erB, tDoc, tThr, { label: 'H the doctor feeds the scope to his mouth', cam: camH,
    people: [X.who('doc', doc, [[docT0, 'docScope', docAct]], { z: 1 }), X.who('kid', kB, [[tDoc - 1, 'bedHead', { ex: 'worried', lookAt: [[0, 0]] }]], { clipBelow: kB.hy + kB.r * 0.95, z: 2 })],
    fore: [layer(erB, 'mid'), scope] });
  X.whip(tDoc, { dx: 120 });
  X.portal({ t0: tDown - 0.25, t1: tThr, at: (t) => X.scr(t, mouthB), fn: (t) => X.pic(B.throatBoard, t - tSlid, { mode: 'scope', shirt: SHIRT }) });
  // ===== I. the scope goes down (the camera view inset), then line 7: the claw pulls the ball up and OUT of his mouth (pop) =====
  X.board(B.throatBoard, tThr, tPull, { tl0: tSlid, o: { mode: 'scope', shirt: SHIRT }, label: 'I the scope goes down', bg: '#141C30' });
  X.board(B.throatBoard, tPull, tOne, { tl0: tPull - 0.05, o: { mode: 'pull', shirt: SHIRT }, label: 'J the gum comes out through his mouth', bg: '#141C30' });
  // ===== K. line 8a: ONE piece is no big deal: a single piece slides through, easy (calm green) =====
  X.whip(tOne, { zoom: 0.16 });
  X.board(B.stomachBoard, tOne, tThis, { tl0: tOne - 0.15, o: { mode: 'one', shirt: SHIRT }, label: 'K one piece slides through', bg: '#3A0E12' });
  // ===== L. THE TWIST: music stops + a low hit + a push-in: the gum SNOWMAN on a snowy hill (balls roll + stack, a bubble pops) =====
  X.board(B.snowBoard, tThis, END, { label: 'L twist: the gum snowman', bg: '#BFDDF5', cam: X.KC(tThis, [[tThis, 540, 980, 1.0], [END, 540, 940, 1.07]], false), diagram: false });
  X.shake(tThis + 0.55 + 0.35, 10, 0.25); X.shake(tThis + 0.9 + 0.35, 8, 0.2);
  // ---------- living details ----------
  regPlate(bed, (g, tl, v, so, t) => { const c = pt(bed, 'clock'), r = 1.45 * hypot(pt(bed, 'clockR')[0] - c[0], pt(bed, 'clockR')[1] - c[1]); X.clockR = r; clockFace(g, c, r); B && clockHandsAt(g, c, r, 15 * 60 + 40 + t / 60, t);
    contact(g, kid.belly[0], pt(bed, 'chestTop')[1] - 10, kid.r * 2.2, kid.r * 0.4, 0.4);
    for (let i = 0; i < 8; i++) { const ph = (t * 0.05 + i * 0.125) % 1, x = 300 + 1000 * ((i * 0.37) % 1) + 30 * sin(t * 0.6 + i), y = 1700 - 900 * ph; g.fillStyle = `rgba(255,245,215,${0.5 * sin(ph * PI)})`; g.beginPath(); g.arc(x, y, 3 + (i % 3), 0, 7); g.fill(); } });   // dust in the window light
  regPlate(er, (g, tl, v, so, t) => { onQuad(g, Q, (q) => { if (t < tScan - 0.35) B.monitorScreenD(q, t, { f: 1.7 }); else { q.drawImage(X.pic(B.scanBoard, t - tScanU0, SCAN), 100, 520, 880, 680, 0, 0, 1, 1); } });
    glow(g, mC[0], mC[1], 340, t < tScan - 0.35 ? 'rgba(60,240,138,0.4)' : 'rgba(120,200,255,0.5)', 0.7);
    const c = pt(er, 'clock'), r = 1.45 * hypot(pt(er, 'clockR')[0] - c[0], pt(er, 'clockR')[1] - c[1]); clockFace(g, c, r); clockHandsAt(g, c, r, 17 * 60 + 10 + t / 60, t); erLook(g, kE, t, { cool: 'rgba(110,140,190,0.35)' }); });
  regPlate(erB, (g, tl, v, so, t) => { const QB = quad(erB, 'monitor'); onQuad(g, QB, (q) => B.monitorScreenD(q, t, { f: 1.6 })); erLook(g, kB, t, { iv: false, cool: 'rgba(110,140,190,0.3)' }); contact(g, doc.hx, kB.hy + 2.6 * kB.r, 3 * doc.r, 0.5 * doc.r, 0.3); });
  // ---------- captions (clear of faces: at the top during the match cut), sound ----------
  X.caps({ em: ['forty', 'giant', 'glued', 'er', 'quarter', 'stuck', 'camera', 'mouth', 'snowman'], yAt: (t) => (t >= tRush - 0.1 && t < tRush + 0.8 ? 340 : 1400) });
  for (let i = 0; i < 4; i++) X.sf(0.25 + i * 0.6, 'pop', -20); X.sf(0.1, 'chew', -18); X.sf(tForty, 'pop', -12); X.sf(tForty + 0.12, 'pop', -14); X.sf(tGiant - 0.3, 'whoosh', -11); X.sf(tBall, 'gulp', -12);
  X.sf(L0(2) - 0.1, 'whoosh', -12); X.sf(L0(2) + 0.4, 'sizzle', -14); X.sf(w(2, 'So'), 'squish', -12); X.sf(w(2, 'glued'), 'squish', -10);
  X.sf(L0(3), 'whoosh', -13); X.sf(tHurt - 0.2, 'thump', -9); X.sf(tRush - 0.1, 'whoosh', -10); X.sf(tRush + 0.05, 'beep', -16); X.sf(tScan - 0.2, 'whoosh', -11); X.sf(tScanCut, 'scan', -12); X.sf(tQuarter, 'ding', -12);
  X.sf(L0(5) - 0.1, 'whoosh', -11); X.sf(L0(5) + 0.3, 'thump', -8); X.sf(L0(5) + 0.9, 'thump', -10); X.sf(tDoc - 0.1, 'whoosh', -12); X.sf(tDown - 0.25, 'whoosh', -12);
  X.sf(tPull + 0.3, 'squish', -10); X.sf(tPull + 1.55, 'pop', -6); X.sf(tOne - 0.1, 'whoosh', -12); X.sf(tOne + 1.2, 'ding', -16);
  X.sf(tThis, 'lowhit', -8); X.sf(tThis + 0.5, 'boing', -12); X.sf(tThis + 0.9, 'boing', -13); X.sf(tThis + 1.25, 'boing', -14); X.sf(tThis + 2.5, 'pop', -6);
  return X.done({ music: { t0: 0, t1: tThis, gainRel: -18 }, beds: [[0, L0(2), 'room'], [tRush, tScanCut, 'ward'], [tDoc, tThr, 'ward']] });
}
// clock hands at clock time m (minutes after midnight), with the second hand ticking
function clockHandsAt(g, c, r, m, t) { const h = (m / 60) % 12, mm = m % 60, hand = (a, len, wd, col) => { g.strokeStyle = col; g.lineWidth = wd; g.lineCap = 'round'; g.beginPath(); g.moveTo(c[0], c[1]); g.lineTo(c[0] + sin(a) * len, c[1] - cos(a) * len); g.stroke(); };
  g.save(); for (let i = 0; i < 12; i++) { const a = i * PI / 6; g.strokeStyle = '#2B2F38'; g.lineWidth = r * (i % 3 ? 0.03 : 0.06); g.beginPath(); g.moveTo(c[0] + sin(a) * r * 0.78, c[1] - cos(a) * r * 0.78); g.lineTo(c[0] + sin(a) * r * 0.9, c[1] - cos(a) * r * 0.9); g.stroke(); }
  hand(h * PI / 6, r * 0.5, r * 0.09, '#16161A'); hand(mm * PI / 30, r * 0.74, r * 0.06, '#16161A'); hand(((t * 6) % 60) * PI / 30, r * 0.8, r * 0.025, '#D84A3A'); g.fillStyle = '#D84A3A'; g.beginPath(); g.arc(c[0], c[1], r * 0.06, 0, 7); g.fill(); g.restore(); }
