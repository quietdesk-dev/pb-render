// kit/wide/v3l198.js (s198 "What If You Ate the Hottest Pepper in the World", HYBRID D library build, 2026-11-25). Built from kit/lib.
// Journey: the HEAT's path (the contest table -> his mouth + throat on fire -> days of neck pain in his room -> thunderclap headaches -> the night ER -> the
// squeezed brain arteries) + the honest heat comparison + the breath-mint gag. Continuity: contest in the evening; days pass in his room (light cycles);
// the headaches at night; the ER at night.
import { S0, ss, cl, lerp, clockFace, erLook, glow, contact, onQuad, quad, pt, layer, regPlate, PL, PW, PH, CAST } from '../lib/short.js';
import * as B from '../lib/boards.js';
const ANG = ['diner_a', 'bed_adult_a', 'bed_adult_a_dark', 'er_alt_a'];
const X = await S0('s198-hottest-pepper', ANG);
const { sin, cos, max, min, PI, hypot } = Math;
const SHIRT = CAST.guyG.top;
export default function spec() {
  const { w, L0 } = X, END = X.dur;
  const tWorld = w(1, 'world'), tContest = w(2, 'eating'), tGag = w(3, 'gagging'), tBurn = w(4, 'burning'), tMouth = w(4, 'mouth') + 0.1;
  const tDays = L0(5), tHit = w(6, 'hit'), tEach = w(6, 'Each'), tThunder = w(6, 'thunder'), tSec = w(7, 'seconds'), tBack = w(7, 'back');
  const tER = w(8, 'ER') - 0.3, tScan = w(9, 'scan'), tScanCut = tScan + 0.4, tSq = w(9, 'squeezed'), tThree = w(10, 'three'), tThis = w(10, 'This') - 0.04;
  // ===== A. FRAME 0 -> line 2: ONE continuous move at the contest table: tight on him lifting the glowing pepper (frame 0), the bite on "world",
  //       then a PULL-BACK REVEAL on "at an eating contest" (the banner, the timer, two calm contestants); line 3 he gags =====
  const dn = 'diner_a', hero = X.place(dn, 'head', 'guyG', 'eat', { prop: 'pepper', bites: 1 }, 0.25, 1), cL = X.place(dn, 'headL', 'contestL', 'calmWatch', {}, 0.23, 1), cR = X.place(dn, 'headR', 'contestR', 'calmWatch', {}, 0.23, -1);
  const zH = X.headZ(hero, 420), tbl = pt(dn, 'tableTop')[1], EAT = { prop: 'pepper', bites: 1, gap: 1 }, eat0 = tWorld - 0.85;
  const mouthAt = (t) => { const H = X.jointAt(hero, t < tGag - 0.1 ? 'eat' : 'gag', t < tGag - 0.1 ? t - eat0 : t - (tGag - 0.1), t < tGag - 0.1 ? EAT : {}, 'Hd'); return [H[0] + 0.5 * hero.r, H[1] + 0.45 * hero.r]; };
  const camA = X.KC(0, [[0, hero.hx + 40, hero.hy + 0.9 * hero.r, zH * 1.25], [tWorld, hero.hx + 30, hero.hy + 1.0 * hero.r, zH * 1.32], [tContest - 0.2, hero.hx + 10, hero.hy + 1.4 * hero.r, zH * 1.2], [L0(3), hero.hx, hero.hy + 3.2 * hero.r, zH * 0.56],
    [tGag + 0.4, hero.hx, hero.hy + 2.2 * hero.r, zH * 0.8], [tBurn - 0.1, hero.hx + 10, hero.hy + 1.2 * hero.r, zH * 1.15], [tMouth, mouthAt(tMouth)[0], mouthAt(tMouth)[1], zH * 2.6]]);
  X.shot(dn, 0, tMouth, { label: 'A the contest: the bite, pull back, he gags, push into his mouth', cam: camA,
    people: [X.who('cL', cL, [[-1, 'calmWatch', { ph: 0.2, exAt: [[tGag, 'worried']] }]], { clipBelow: tbl - 2, z: 1 }), X.who('cR', cR, [[-1, 'calmWatch', { ph: 0.6, exAt: [[tGag + 0.2, 'shocked']] }]], { clipBelow: tbl - 2, z: 1 }),
      X.who('hero', hero, [[-1, 'holdShow', { prop: 'pepper', at: 0.1, ex: 'determined', lookCam: 0 }], [eat0, 'eat', EAT], [tGag - 0.1, 'gag', { at: 0.15 }]], { clipBelow: tbl - 2, z: 3 })],
    fore: [(g, tl, v, t) => { if (t > tWorld + 0.1) return; const h = t < eat0 ? X.jointAt(hero, 'holdShow', t + 1, { prop: 'pepper', at: 0.1 }, 'CF') : X.jointAt(hero, 'eat', t - eat0, EAT, 'CF'); glow(g, h[0], h[1], hero.r * 1.3, 'rgba(255,70,30,0.9)', 0.7 + 0.2 * sin(t * 9));
      g.save(); g.strokeStyle = 'rgba(255,150,80,0.6)'; g.lineWidth = 6; for (let i = 0; i < 3; i++) { const ph = (t * 1.4 + i / 3) % 1; g.beginPath(); g.moveTo(h[0] - 20 + i * 20, h[1] - 30 - 120 * ph); g.quadraticCurveTo(h[0] + 10 * sin(t * 6 + i), h[1] - 60 - 120 * ph, h[0] - 20 + i * 20, h[1] - 90 - 120 * ph); g.stroke(); } g.restore(); },
      layer(dn, 'mid', { after: (g, tl, v, t) => { const pl = pt(dn, 'plate'); glow(g, pl[0], pl[1] - 20, 160, 'rgba(255,90,40,0.7)', 0.5 + 0.2 * sin(t * 5)); timer(g, t); } })] });
  X.portal({ t0: tBurn - 0.1, t1: tMouth, at: (t) => X.scr(t, mouthAt(t)), fn: (t) => X.pic(B.throatBoard, t - (tBurn - 0.1), { mode: 'burn', shirt: SHIRT }) });
  X.board(B.throatBoard, tMouth, tDays, { tl0: tBurn - 0.1, o: { mode: 'burn', shirt: SHIRT }, label: 'B his mouth + throat on fire (the easy part)', bg: '#141C30' });
  // ===== C. line 5: his room, the next days in a time-lapse: the window light cycles day -> night -> day -> night, his neck pain throbs harder each day =====
  const rm = 'bed_adult_a', seat = X.proj(rm, [-0.3, 0.54, -1.08]), guy = X.place(rm, seat, 'guyG', 'neckGrab', {}, 0.25, 1, { by: 'hip' }), zG = X.headZ(guy, 400), chestY = pt(rm, 'chestTop')[1];
  const cycle = (t) => (t < tDays ? 0 : t < L0(6) ? 0.5 - 0.5 * cos(2 * PI * 1.5 * (t - tDays) / (L0(6) - tDays)) : 1), neck = (t) => { const H = X.jointAt(guy, 'neckGrab', t - (tDays - 0.3), {}, 'Hd'), S = X.jointAt(guy, 'neckGrab', t - (tDays - 0.3), {}, 'S'); return [lerp(H[0], S[0], 0.85), lerp(H[1], S[1], 0.85)]; };
  X.whip(tDays, { dx: -130 });
  const camC = X.KC(tDays, [[tDays, guy.hx + 20, guy.hy + 2.0 * guy.r, zG * 0.95], [L0(6) - 0.2, guy.hx + 10, guy.hy + 1.4 * guy.r, zG * 1.15], [tHit, guy.hx, guy.hy + 1.0 * guy.r, zG * 1.25], [tEach, guy.hx, guy.hy, zG * 2.3]]);
  const PAIN = (g, tl, v, t) => { if (t >= L0(6)) return; const day = Math.floor(1.5 * (t - tDays) / (L0(6) - tDays) * 2) + 1, p = 0.5 + 0.5 * sin(t * 9), c = neck(t), r = guy.r * (0.22 + 0.07 * day) * (1 + 0.15 * p);
    g.save(); g.globalAlpha = 0.35 + 0.15 * p; g.fillStyle = '#FF4A3A'; g.beginPath(); g.arc(c[0], c[1], r, 0, 7); g.fill(); g.restore(); for (let i = 0; i < 6; i++) { const a = i * PI / 3 + t; g.strokeStyle = 'rgba(255,90,60,0.8)'; g.lineWidth = 9; g.beginPath(); g.moveTo(c[0] + cos(a) * r * 1.2, c[1] + sin(a) * r * 1.2); g.lineTo(c[0] + cos(a) * r * (1.5 + 0.2 * p), c[1] + sin(a) * r * (1.5 + 0.2 * p)); g.stroke(); } };
  X.shot(rm, tDays, tEach, { label: 'C his room: days of neck pain (time-lapse), then the headache hits', cam: camC, so: { dark: (t) => (t < L0(6) ? cycle(t) : 1), flash: [tHit, tThunder] },
    people: [X.who('guy', guy, [[tDays - 0.3, 'neckGrab', {}], [tHit - 0.25, 'handsHead', { ex: 'pain' }]], { clipBelow: chestY - 4 })],
    fore: [PAIN, layer(rm, 'mid', { after: (g, tl, v, t) => { const k = t < L0(6) ? cycle(t) : 1; if (k > 0) { g.save(); g.globalAlpha = k; g.drawImage(PL['bed_adult_a_dark'].img.mid, 0, 0, PW, PH); g.restore(); } } })] });
  // ===== D. line 6 end + line 7: INSIDE his head: the brain storm, a thunderclap flash on "thunder", again on "seconds" and "back" =====
  X.portal({ t0: tHit + 0.1, t1: tEach, at: (t) => X.scr(t, [guy.hx, guy.hy - 0.2 * guy.r]), fn: (t) => X.pic(B.stormBoard, t - (tHit + 0.1)) });
  X.board(B.stormBoard, tEach, L0(8), { tl0: tHit + 0.1, label: 'D the thunderclap headaches (inside his head)', bg: '#12082A' });
  for (const tf of [tThunder, tSec, tBack]) X.over.push((g, t) => { const k = t - tf; if (k < 0 || k > 0.35) return; g.save(); g.globalAlpha = 0.55 * (1 - k / 0.35); g.fillStyle = '#F4F8FF'; g.fillRect(0, 0, 1080, 1920); g.restore(); });
  [tThunder, tSec, tBack].forEach((tf) => X.shake(tf, 12, 0.3));
  // ===== E. line 8: the night ER: a MATCH CUT on his head, pull back; line 9 "a scan": into the monitor -> the angiogram, the arteries squeeze =====
  const er = 'er_alt_a', pE = X.place(er, [0, 0.95, -2.28], 'guyG', 'bedHead', {}, 0.25, -1), zE = X.headZ(pE, 400), Q = quad(er, 'monitor'), mC = [(Q[0][0] + Q[2][0]) / 2, (Q[0][1] + Q[2][1]) / 2];
  X.whip(L0(8), { zoom: 0.16 });
  X.shot(er, L0(8), tScanCut, { label: 'E the night ER, then into the monitor', cam: X.KC(L0(8), [[L0(8), pE.hx, pE.hy, zE * 1.1], [tER + 0.6, pE.hx - 210, pE.hy - 1.2 * pE.r, zE * 0.82], [tScan - 0.3, pE.hx - 250, pE.hy - 1.6 * pE.r, zE * 0.8], [tScanCut, mC[0], mC[1], 1920 / (Q[2][1] - Q[0][1]) * 0.98]]),
    people: [X.who('guy', pE, [[L0(8) - 1, 'bedHead', { exAt: [[0, 'pain'], [1.6, 'worried']], lookAt: [[0, 0], [1.2, 1]] }]], { clipBelow: pE.hy + pE.r * 0.95 })],
    fore: [layer(er, 'blanket', { tf: (t) => ({ ax: 600, ay: 2400, sy: 1 + 0.01 * sin(t * 2 * PI * 0.5) }) }), layer(er, 'rails')] });
  const VS = { squeeze: 1, squeezeAt: tSq - (tScan - 0.7) - 0.2 };
  X.whip(tScanCut, { zoom: 0.14 });
  X.board(B.vesselsBoard, tScanCut, L0(10), { tl0: tScan - 0.7, o: VS, label: 'F the angiogram: arteries squeezed tight', bg: '#04060A', push: 1.05 });
  // ===== G. line 10a: the honest comparison (bars from zero): the jalapeno's heat a sliver, the record pepper's 300x towers =====
  X.whip(L0(10), { dx: 130 });
  X.board(B.compareBoard, L0(10), tThis, { tl0: tThree - 0.5, o: { ratio: 300 }, label: 'G 300 times hotter (honest bars)', bg: '#2A0E0A' });
  // ===== H. THE TWIST: music stops + a low hit + a push-in: cool as ice, he pops the pepper from a breath-mint tin =====
  X.board(B.mintBoard, tThis, END, { label: 'H twist: like a breath mint', diagram: false, o: { shirt: SHIRT }, cam: X.KC(tThis, [[tThis, 540, 980, 1.0], [END, 540, 950, 1.08]], false) });
  // ---------- living details ----------
  function timer(g, t) { const tp = pt(dn, 'timer'); if (sin(t * 2 * PI * 1.2) > 0) glow(g, tp[0], tp[1], 50, 'rgba(255,60,40,0.95)', 0.9); }   // the contest timer blinks (no numbers on screen)
  regPlate(dn, (g, tl, v, so, t) => { const b = pt(dn, 'banner'); glow(g, b[0], b[1], 520, 'rgba(255,210,74,0.35)', 0.6 + 0.1 * sin(t * 4));
    for (let i = 0; i < 6; i++) { const ph = (t * 0.06 + i * 0.17) % 1, x = 300 + 1000 * ((i * 0.37) % 1), y = 1500 - 800 * ph; g.fillStyle = `rgba(255,230,190,${0.4 * sin(ph * PI)})`; g.beginPath(); g.arc(x, y, 3 + (i % 3), 0, 7); g.fill(); } });
  const cR2 = pt(rm, 'clock'), rR = 1.45 * hypot(pt(rm, 'clockR')[0] - cR2[0], pt(rm, 'clockR')[1] - cR2[1]);
  regPlate(rm, (g, tl, v, so, t) => { const k = so.dark ? so.dark(t) : 0; if (k > 0) { g.save(); g.globalAlpha = k; g.drawImage(PL['bed_adult_a_dark'].img.back, 0, 0, PW, PH); g.restore(); }
    clockFace(g, cR2, rR); hands(g, cR2, rR, 18 * 60 + (t < L0(6) ? (t - tDays) * 900 : 1350 + (t - L0(6)) / 60), t);   // the time-lapse: the hands race through the days
    const lp = pt(rm, 'lamp'); if (k > 0.3) glow(g, lp[0], lp[1] - 60, 420, 'rgba(255,190,110,0.7)', k);
    if (so.flash) for (const tf of so.flash) { const q = t - tf; if (q > 0 && q < 0.3) { const wp = pt(rm, 'window'); glow(g, wp[0], wp[1], 700, 'rgba(230,240,255,0.95)', 1 - q / 0.3); } }
    contact(g, guy.belly[0], chestY - 10, guy.r * 2.2, guy.r * 0.4, 0.4); });
  regPlate(er, (g, tl, v, so, t) => { onQuad(g, Q, (q) => { if (t < tScan - 0.35) B.monitorScreenD(q, t, { f: 1.9 }); else q.drawImage(X.pic(B.vesselsBoard, t - (tScan - 0.7), VS), 140, 360, 800, 1040, 0, 0, 1, 1); });
    glow(g, mC[0], mC[1], 340, 'rgba(160,200,255,0.5)', 0.7); const c = pt(er, 'clock'), r = 1.45 * hypot(pt(er, 'clockR')[0] - c[0], pt(er, 'clockR')[1] - c[1]); clockFace(g, c, r); hands(g, c, r, 23 * 60 + 40 + t / 60, t); erLook(g, pE, t); });
  // ---------- captions + sound ----------
  X.caps({ em: ['hottest', 'contest', 'gagging', 'easy', 'worse', 'thunder', 'seconds', 'er', 'squeezed', 'three', 'mint'], yAt: () => 1400 });
  X.sf(0, 'crack', -20); X.sf(tWorld, 'crush', -12); X.sf(tWorld + 0.2, 'chew', -14); X.sf(tContest - 0.2, 'whoosh', -14); X.sf(tGag, 'thump', -10); X.sf(tGag + 0.1, 'strain', -14);
  X.sf(tBurn - 0.15, 'whoosh', -11); X.sf(tMouth, 'sizzle', -10); X.sf(tDays - 0.1, 'whoosh', -12); X.sf(tDays + 0.2, 'rewind', -16); X.sf(tHit - 0.1, 'thump', -8);
  X.sf(tThunder, 'thunder', -6); X.sf(tSec, 'thunder', -9); X.sf(tBack, 'thunder', -9); X.sf(L0(8) - 0.1, 'whoosh', -11); X.sf(L0(8) + 0.1, 'beep', -16); X.sf(tScan - 0.2, 'whoosh', -11); X.sf(tScanCut, 'scan', -12); X.sf(tSq, 'strain', -12);
  X.sf(L0(10) - 0.1, 'whoosh', -12); X.sf(tThree, 'sizzle', -12); X.sf(tThis, 'lowhit', -8); X.sf(tThis + 0.25, 'ding', -12); X.sf(tThis + 0.95, 'pop', -12); X.sf(tThis + 1.2, 'chew', -14); X.sf(tThis + 1.55, 'ding', -10);
  return X.done({ music: { t0: 0, t1: tThis, gainRel: -18 }, beds: [[0, tMouth, 'room'], [tDays, tEach, 'room'], [L0(8), tScanCut, 'ward']] });
}
function hands(g, c, r, m, t) { const h = (m / 60) % 12, mm = m % 60, hand = (a, len, wd, col) => { g.strokeStyle = col; g.lineWidth = wd; g.lineCap = 'round'; g.beginPath(); g.moveTo(c[0], c[1]); g.lineTo(c[0] + sin(a) * len, c[1] - cos(a) * len); g.stroke(); };
  g.save(); for (let i = 0; i < 12; i++) { const a = i * PI / 6; g.strokeStyle = '#2B2F38'; g.lineWidth = r * (i % 3 ? 0.03 : 0.06); g.beginPath(); g.moveTo(c[0] + sin(a) * r * 0.78, c[1] - cos(a) * r * 0.78); g.lineTo(c[0] + sin(a) * r * 0.9, c[1] - cos(a) * r * 0.9); g.stroke(); }
  hand(h * PI / 6, r * 0.5, r * 0.09, '#16161A'); hand(mm * PI / 30, r * 0.74, r * 0.06, '#16161A'); g.fillStyle = '#D84A3A'; g.beginPath(); g.arc(c[0], c[1], r * 0.06, 0, 7); g.fill(); g.restore(); }
