// kit/wide/v3l196.js (s196 "What If You Slept in Your Contact Lenses", HYBRID D library build, 2026-11-25). Built from kit/lib.
// Journey: HIS EYE (asleep in the tent -> two days at the hunting camp -> day three: the eye hurts, turns red, waters, light hurts, drops fail ->
// the germs eat a sore -> the towel, the pop -> the hole -> surgery) + the honest risk bars + the dreams-in-HD gag.
// People on screen most of the time (boards <= ~50%, boss 11-25). Continuity: two days + nights at camp (the light cycles), day three, that night the towel.
import { S0, ss, cl, lerp, glow, contact, onQuad, quad, pt, layer, regPlate, PL, PW, PH, CAST } from '../lib/short.js';
import * as B from '../lib/boards.js';
const ANG = ['camp_b', 'camp_a_day', 'camp_a', 'er_alt_b'];
const X = await S0('s196-slept-in-contacts', ANG);
const { sin, cos, max, min, PI } = Math;
const SHIRT = CAST.hunter.top;
export default function spec() {
  const { w, L0 } = X, END = X.dur;
  const tNow = w(1, 'Now'), tHole = w(1, 'hole'), tHurt = w(3, 'hurt'), tRed = w(4, 'red'), tWater = w(4, 'watering'), tLight = w(4, 'light'), tDrops = L0(5);
  const tGerm = L0(6), tWipe = w(7, 'wipes'), tPop = w(7, 'pop'), tThru = L0(8), tSurg = L0(9), tRisk = L0(10), tThis = w(10, 'This') - 0.04;
  // ===== A. FRAME 0: asleep in the tent, the lenses still in (a blue glint on each eye); a creep in; "a hole in his eye": push INTO his eye =====
  const tb = 'camp_b', me = X.place(tb, 'lieHead', 'hunter', 'bedHead', {}, 0.3, -1), zA = X.headZ(me, 440), eyeA = [me.hx - 0.3 * me.r, me.hy - 0.12 * me.r];
  X.shot(tb, 0, tNow + 0.35, { label: 'A asleep in the tent with the lenses in, push into his eye', cam: X.KC(0, [[0, me.hx + 0.4 * me.r, me.hy + 0.6 * me.r, zA * 0.95], [tNow - 0.3, me.hx + 0.1 * me.r, me.hy + 0.2 * me.r, zA * 1.08], [tNow + 0.35, eyeA[0], eyeA[1], zA * 2.8]]),
    people: [X.who('me', me, [[-1, 'bedHead', { exAt: [[0, 'tired'], [tNow - 0.7 + 1, 'scared']], lookAt: [[0, 0], [tNow - 0.7 + 1, 1]], startle: tNow - 0.6 + 1, shake: [[0, 99, 0.25]], shakeEx: 'tired' }]], { clipBelow: me.hy + me.r * 0.95 })],
    fore: [(g, tl, v, t) => { for (const sd of [-1, 1]) { const x = me.hx + sd * 0.32 * me.r - 0.05 * me.r, y = me.hy - 0.1 * me.r, a = 0.6 + 0.4 * sin(t * 4 + sd); g.strokeStyle = `rgba(120,220,255,${a})`; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 0.2 * me.r, 0, 7); g.stroke(); glow(g, x - 0.06 * me.r, y - 0.08 * me.r, 0.18 * me.r, 'rgba(200,240,255,0.9)', a); } }, (g, tl, v, t) => { g.save(); g.beginPath(); g.rect(-1e5, me.hy + 0.75 * me.r, 2e5, 1e5); g.clip(); layer(tb, 'blanket')(g, tl, v, t); g.restore(); }] });   // the bag only below his chin (the full layer hid his face)
  X.portal({ t0: tNow - 0.05, t1: tNow + 0.35, at: (t) => X.scr(t, eyeA), fn: (t) => X.pic(B.eyeBoard, t - (tNow - 0.05), { mode: 'hole', popAt: tHole - (tNow - 0.05) }) });
  X.board(B.eyeBoard, tNow + 0.35, L0(2), { tl0: tNow - 0.05, o: { mode: 'hole', popAt: tHole - (tNow - 0.05) }, label: 'B the hole in his eye', bg: '#1E0E18' });
  // ===== C. lines 2-5: the hunting camp in daylight, ONE long people shot that keeps changing: two days pass (the light cycles day -> night -> day),
  //       day three he rubs his eye; it turns red + waters (tears drip), the sun flares and he flinches, eye drops bounce off; push into the eye =====
  const cp = 'camp_a_day', seat = X.proj(cp, [0.05, 0.42, -1.3]), hu = X.place(cp, seat, 'hunter', 'rubEye', {}, 0.25, 1, { by: 'hip' }), zC = X.headZ(hu, 400);
  const R0 = L0(2) - 0.4, RUB = { at: tHurt - R0 - 0.4, until: tRed - R0 - 0.1, look: 1, exAt: [[0, 'happy'], [tHurt - R0 - 0.4, 'worried']] };
  const eyeOf = (t) => { const H = X.jointAt(hu, 'rubEye', t - R0, RUB, 'Hd'); return [H[0] + 0.32 * hu.r, H[1] - 0.12 * hu.r]; };
  const night = (t) => (t < L0(2) || t > L0(3) ? 0 : 0.5 - 0.5 * cos(2 * PI * (t - L0(2)) / (L0(3) - L0(2))));
  const camC = X.KC(L0(2), [[L0(2), hu.hx + 60, hu.hy + 2.6 * hu.r, zC * 0.8], [L0(3) - 0.3, hu.hx + 40, hu.hy + 2.2 * hu.r, zC * 0.86], [tHurt, hu.hx + 20, hu.hy + 1.4 * hu.r, zC * 1.0], [tWater, hu.hx + 10, hu.hy + 0.9 * hu.r, zC * 1.2],
    [tDrops + 0.3, hu.hx + 10, hu.hy + 0.6 * hu.r, zC * 1.35], [tGerm - 0.05, eyeOf(tGerm)[0], eyeOf(tGerm)[1], zC * 3.0]]);
  const sick = (g, tl, v, t) => { const e = eyeOf(t), r = hu.r, red = ss((t - tRed) / 0.6); if (red > 0) { g.save(); g.globalAlpha = 0.55 * red; g.fillStyle = '#FF3A3A'; g.beginPath(); g.ellipse(e[0], e[1], 0.26 * r, 0.2 * r, 0, 0, 7); g.fill(); g.restore(); glow(g, e[0], e[1], 0.5 * r, 'rgba(255,60,60,0.7)', 0.6 * red);
      for (let i = 0; i < 3; i++) { const ph = (t * 0.9 + i / 3) % 1; if (t < tWater) break; g.fillStyle = 'rgba(160,220,255,0.9)'; g.beginPath(); g.ellipse(e[0] + 0.05 * r, e[1] + 0.2 * r + ph * 0.9 * r, 0.05 * r, 0.08 * r, 0, 0, 7); g.fill(); } }   // the eye red + tears running down
    const fl = t - tLight; if (fl > 0 && fl < 0.9) glow(g, e[0] + 2.2 * r, e[1] - 3 * r, 3.5 * r, 'rgba(255,250,210,0.95)', 1 - fl / 0.9);   // the sun flares: light hurts
    const dr = t - tDrops; if (dr > -0.3 && dr < 1.3) { const bx = e[0] + 0.1 * r, by = e[1] - lerp(2.2 * r, 1.1 * r, ss((dr + 0.3) / 0.4)); g.save(); g.fillStyle = '#F2F6FA'; g.beginPath(); g.roundRect(bx - 0.18 * r, by - 0.6 * r, 0.36 * r, 0.5 * r, 0.06 * r); g.fill(); g.lineWidth = 5; g.strokeStyle = B.INK; g.stroke(); g.fillStyle = '#3FA8D8'; g.fillRect(bx - 0.18 * r, by - 0.36 * r, 0.36 * r, 0.12 * r); g.beginPath(); g.moveTo(bx - 0.07 * r, by - 0.1 * r); g.lineTo(bx, by + 0.12 * r); g.lineTo(bx + 0.07 * r, by - 0.1 * r); g.fill(); g.stroke(); g.restore();
      for (let i = 0; i < 3; i++) { const k = dr - 0.15 - i * 0.28; if (k < 0 || k > 0.5) continue; const y = by + 0.15 * r + k * 2.4 * r * (k < 0.25 ? 1 : 1), bounce = k > 0.25 ? (k - 0.25) * 2.5 * r : 0; g.fillStyle = 'rgba(120,200,255,0.95)'; g.beginPath(); g.arc(bx + bounce, min(y, e[1]) - (k > 0.25 ? (k - 0.25) * 1.2 * r : 0), 0.06 * r, 0, 7); g.fill(); } } };   // drops fall, hit, roll off: no help
  X.whip(L0(2), { dx: 130 });
  X.shot(cp, L0(2), tGerm, { label: 'C camp: two days, day three the eye hurts, red, watering, light, drops', cam: camC, so: { night },
    people: [X.who('hu', hu, [[R0, 'rubEye', RUB]], { clipBelow: hu.belly[1] + 0.6 * hu.r })], fore: [sick, layer(cp, 'mid')] });
  X.portal({ t0: tGerm - 0.4, t1: tGerm + 0.05, at: (t) => X.scr(t, eyeOf(t)), fn: (t) => X.pic(B.eyeBoard, t - (tGerm - 0.4), { mode: 'germs' }) });
  // ===== D. line 6: inside the eye: germs eat an open sore into the front (the cornea) =====
  X.board(B.eyeBoard, tGerm + 0.05, L0(7), { tl0: tGerm - 0.4, o: { mode: 'germs' }, label: 'D germs eat a sore into the cornea', bg: '#1E0E18' });
  // ===== E. line 7: that night at camp: he wipes his eye with a towel; "pop": a flash, a jolt =====
  const cn = 'camp_a', hn = X.place(cn, seat, 'hunter', 'rubEye', {}, 0.25, 1, { by: 'hip' }), W0 = L0(7) - 0.6, WIPE = { at: tWipe - W0 - 0.1, ex: 'worried' };
  const eyeN = (t) => { const H = X.jointAt(hn, 'rubEye', t - W0, WIPE, 'Hd'); return [H[0] + 0.32 * hn.r, H[1] - 0.12 * hn.r]; };
  X.portal({ t0: L0(7), t1: L0(7) + 0.4, open: false, at: (t) => X.scr(t, eyeN(t)), fn: (t) => X.pic(B.eyeBoard, t - (tGerm - 0.4), { mode: 'germs' }) });
  const towel = (g, tl, v, t) => { const k = cl((t - tWipe + 0.2) / 0.3); if (k <= 0) return; const h = X.jointAt(hn, 'rubEye', t - W0, WIPE, 'CF'), r = hn.r; g.save(); g.translate(h[0], h[1]); g.rotate(-0.4 + 0.1 * sin(t * 14)); g.scale(0.6, 0.6); g.fillStyle = '#E8F2F8'; g.beginPath(); g.moveTo(-0.5 * r, -0.3 * r); g.quadraticCurveTo(0, -0.45 * r, 0.5 * r, -0.25 * r); g.lineTo(0.35 * r, 0.9 * r * k); g.quadraticCurveTo(0, 1.0 * r * k, -0.4 * r, 0.8 * r * k); g.closePath(); g.fill(); g.lineWidth = 5; g.strokeStyle = B.INK; g.stroke();
    g.strokeStyle = '#3FA8D8'; g.lineWidth = 6; g.beginPath(); g.moveTo(-0.35 * r, 0.55 * r * k); g.lineTo(0.3 * r, 0.65 * r * k); g.stroke(); g.restore();
    const p = t - tPop; if (p > 0 && p < 0.5) { const e = eyeN(t); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; g.strokeStyle = `rgba(255,230,120,${1 - p / 0.5})`; g.lineWidth = 8; g.beginPath(); g.moveTo(e[0] + cos(a) * 0.5 * r, e[1] + sin(a) * 0.5 * r); g.lineTo(e[0] + cos(a) * (0.8 + p) * r, e[1] + sin(a) * (0.8 + p) * r); g.stroke(); } } };
  X.shot(cn, L0(7), tThru + 0.1, { label: 'E night at camp: the towel, the pop', cam: X.KC(L0(7), [[L0(7), eyeN(L0(7))[0], eyeN(L0(7))[1], zC * 2.6], [L0(7) + 0.7, hn.hx + 20, hn.hy + 1.3 * hn.r, zC * 1.1], [tPop, hn.hx + 10, hn.hy + 0.9 * hn.r, zC * 1.25], [tThru - 0.3, hn.hx, hn.hy + 0.5 * hn.r, zC * 1.4], [tThru + 0.1, eyeN(tThru)[0], eyeN(tThru)[1], zC * 3.0]]),
    people: [X.who('hn', hn, [[W0, 'rubEye', WIPE]], { clipBelow: hn.belly[1] + 0.6 * hn.r })], fore: [towel, layer(cn, 'mid')] });
  X.shake(tPop, 14, 0.3); X.over.push((g, t) => { const p = t - tPop; if (p > 0 && p < 0.25) { g.save(); g.globalAlpha = 0.5 * (1 - p / 0.25); g.fillStyle = '#FFF'; g.fillRect(0, 0, 1080, 1920); g.restore(); } });
  X.portal({ t0: tThru - 0.3, t1: tThru + 0.1, at: (t) => X.scr(t, eyeN(t)), fn: (t) => X.pic(B.eyeBoard, t - (tThru - 0.3), { mode: 'hole', popAt: 0.15 }) });
  // ===== F. line 8: the sore went all the way through: the hole =====
  X.board(B.eyeBoard, tThru + 0.1, tSurg, { tl0: tThru - 0.3, o: { mode: 'hole', popAt: 0.15 }, label: 'F the hole', bg: '#1E0E18' });
  // ===== G. line 9: surgery: the surgeon behind his bed under the bright lamp, the donor cornea (a glinting disc) in his tweezers =====
  const er = 'er_alt_b', doc = X.place(er, 'doc', 'doctorL', 'docScope', {}, 0.25, 1), pt9 = X.place(er, [0, 0.95, -2.28], 'hunter', 'bedHead', {}, 0.25, -1), zD = X.headZ(doc, 400), D0 = tSurg - 0.4;
  X.whip(tSurg, { dx: -130 });
  X.shot(er, tSurg, tRisk, { label: 'G surgery: the donor cornea', cam: X.KC(tSurg, [[tSurg, lerp(doc.hx, pt9.hx, 0.12) + 60, doc.hy + 1.8 * doc.r, zD * 0.82], [tRisk, lerp(doc.hx, pt9.hx, 0.16) + 60, doc.hy + 1.9 * doc.r, zD * 0.86]]),
    people: [X.who('doc', doc, [[D0, 'docScope', { at: 0.3 }]], { z: 1 }), X.who('pt', pt9, [[tSurg - 1, 'bedHead', { ex: 'tired', lookAt: [[0, 0]] }]], { clipBelow: pt9.hy + pt9.r * 0.95, z: 2 })],
    fore: [(g, tl, v, t) => { const h = X.jointAt(doc, 'docScope', t - D0, { at: 0.3 }, 'CF'), k = cl((t - tSurg - 0.6) / 0.4); glow(g, pt9.hx, pt9.hy - 3 * pt9.r, 5 * pt9.r, 'rgba(255,255,240,0.6)', 0.6); if (k > 0) { g.save(); g.globalAlpha = k; g.strokeStyle = 'rgba(150,230,255,0.95)'; g.lineWidth = 6; g.beginPath(); g.ellipse(h[0] + 10, h[1] - 18, 22, 12, 0.2, 0, 7); g.stroke(); glow(g, h[0] + 10, h[1] - 18, 40, 'rgba(180,240,255,0.9)', 0.6 + 0.3 * sin(t * 8)); g.restore(); } }, layer(er, 'mid')] });
  // ===== H. line 10a: up to eight times more likely: two sleepers, honest bars from zero (1 vs 8), germs swarm the one with lenses in =====
  X.whip(tRisk, { zoom: 0.16 });
  X.board(B.riskBoard, tRisk, tThis, { tl0: tRisk - 0.1, o: { ratio: 8 }, label: 'H up to eight times more likely', bg: '#0E1636' });
  // ===== I. THE TWIST: music stops + a low hit + a push-in: asleep on a cloud, his dream on a giant screen snaps razor sharp, HD =====
  X.board(B.dreamBoard, tThis, END, { o: { shirt: SHIRT }, label: 'I twist: dreams in HD', diagram: false, cam: X.KC(tThis, [[tThis, 540, 980, 1.0], [END, 540, 900, 1.08]], false) });
  // ---------- living details ----------
  regPlate(cp, (g, tl, v, so, t) => { const k = so.night ? so.night(t) : 0; if (k > 0) { g.save(); g.globalAlpha = k; g.drawImage(PL['camp_a'].img.back, 0, 0, PW, PH); g.restore(); }
    { const u = (t - L0(2)) / (L0(3) - L0(2)), sx = 200 + 1300 * ((u * 2) % 1), sy = 500 - 380 * Math.sin(PI * ((u * 2) % 1)); if (t < L0(3) && k < 0.6) { glow(g, sx, sy, 380, 'rgba(255,240,180,0.9)', 1 - k); g.fillStyle = `rgba(255,248,210,${1 - k})`; g.beginPath(); g.arc(sx, sy, 70, 0, 7); g.fill(); } }   // the sun races across the sky: two days pass
    for (let i = 0; i < 4; i++) { const x = ((t * 140 + i * 420) % 2000) - 200, y = 250 + i * 70; g.fillStyle = `rgba(255,255,255,${0.7 * (1 - k)})`; g.beginPath(); g.ellipse(x, y, 160, 40, 0, 0, 7); g.ellipse(x + 70, y - 25, 90, 40, 0, 0, 7); g.fill(); }   // clouds racing (time-lapse)
    { const dx = ((t - L0(2)) * 220) % 2200 - 300, dy = 1500; g.fillStyle = '#6A4A2E'; g.beginPath(); g.ellipse(dx, dy, 70, 34, 0, 0, 7); g.fill(); g.fillRect(dx - 50, dy, 10, 60 + 6 * sin(t * 12)); g.fillRect(dx + 40, dy, 10, 60 - 6 * sin(t * 12)); g.beginPath(); g.ellipse(dx + 70, dy - 30, 24, 20, 0, 0, 7); g.fill(); }   // a deer trots by far off (he's hunting)
    contact(g, hu.belly[0], hu.belly[1] + 0.8 * hu.r, 2 * hu.r, 0.4 * hu.r, 0.4); });
  regPlate(cn, (g, tl, v, so, t) => { const f = pt(cn, 'fire'); glow(g, f[0], f[1] - 80, 520, 'rgba(255,150,60,0.6)', 0.6 + 0.15 * sin(t * 9) + 0.1 * sin(t * 23)); });
  regPlate(tb, (g, tl, v, so, t) => { const l = pt(tb, 'lantern'); glow(g, l[0], l[1], 420, 'rgba(255,200,120,0.6)', 0.7 + 0.08 * sin(t * 7)); for (let i = 0; i < 3; i++) { const ph = (t * 0.5 + i / 3) % 1; g.fillStyle = `rgba(255,255,255,${1 - ph})`; g.font = `900 ${40 + 40 * ph}px "Arial Black", Arial`; g.fillText('z', me.hx + 1.2 * me.r + 60 * ph, me.hy - 1.5 * me.r - 160 * ph); } });
  regPlate(er, (g, tl, v, so, t) => { onQuad(g, quad(er, 'monitor'), (q) => B.monitorScreenD(q, t, { f: 1.4 })); contact(g, doc.hx, pt9.hy + 2.6 * pt9.r, 3 * doc.r, 0.5 * doc.r, 0.3); });
  // ---------- captions + sound ----------
  X.caps({ em: ['lenses', 'hole', 'hunting', 'hurt', 'red', 'light', 'drops', 'germs', 'pop', 'through', 'donor', 'eight', 'hd'], yAt: (t) => (t < tNow + 0.4 ? 340 : 1400) });
  X.sf(tNow - 0.1, 'whoosh', -11); X.sf(tHole, 'pop', -8); X.sf(L0(2) - 0.1, 'whoosh', -12); X.sf(L0(2) + 1.2, 'rewind', -18); X.sf(tHurt, 'strain', -14);
  X.sf(tRed, 'thump', -12); X.sf(tLight, 'zap', -16); X.sf(tDrops + 0.2, 'beep', -22); X.sf(tGerm - 0.4, 'whoosh', -11); X.sf(tGerm + 0.4, 'sizzle', -14); X.sf(L0(7), 'whoosh', -12); X.sf(tWipe, 'towel', -10); X.sf(tPop, 'pop', -5); X.sf(tPop, 'lowhit', -14);
  X.sf(tThru - 0.3, 'whoosh', -12); X.sf(tSurg - 0.1, 'whoosh', -12); X.sf(tSurg + 0.2, 'beep', -16); X.sf(tRisk - 0.1, 'whoosh', -12); X.sf(w(10, 'eight'), 'ding', -12); X.sf(tThis, 'lowhit', -8); X.sf(tThis + 0.8, 'ding', -10);
  return X.done({ music: { t0: 0, t1: tThis, gainRel: -18 }, beds: [[0, tNow, 'room'], [tSurg, tRisk, 'ward']] });
}
