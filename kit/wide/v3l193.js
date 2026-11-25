// kit/wide/v3l193.js (s193 "What If You Held In a Sneeze", HYBRID D library build, 2026-11-25). Built from kit/lib.
// Journey: the AIR's path (his room -> the ER -> back to his room: the sneeze -> into his chest -> up the windpipe -> the throat tears -> the ER) + the hurricane-in-a-jar gag.
// Continuity: one day. His room in the afternoon (window day), the ER at 9:10 PM; "here's why" spins the ER clock back to 4:10 PM. The symptoms come
// over the evening: during line 6 the room light fades from day to night (the clock runs on). The neck swelling only grows.
import { S0, ss, cl, lerp, clockFace, erLook, glow, contact, onQuad, quad, pt, layer, regPlate, PL, PW, PH, CAST } from '../lib/short.js';
import * as B from '../lib/boards.js';
const ANG = ['bed_teen_a', 'bed_teen_a_dark', 'er_adult_a', 'er_adult_b'];
const X = await S0('s193-held-in-sneeze', ANG);
const { sin, cos, max, min, PI, hypot } = Math;
const SHIRT = CAST.guyR.top;
export default function spec() {
  const { w, L0 } = X, END = X.dur;
  const tSn = w(1, 'sneeze'), tNow = w(1, 'Now') - 0.04, tWhy = w(1, "Here's"), tB = L0(2) - 0.05;
  const tPinch = w(2, 'pinched'), tPush = w(3, 'pushed'), tLung = tPush + 0.15, tThroat = L0(4), tPop = w(4, 'pop');
  const tStart = L0(5), tSw = L0(6), tVoice = w(6, 'voice'), tSwell = w(6, 'swelled'), tTorn = L0(7) - 0.04, tAir = w(7, 'Air'), tDocs = L0(8) - 0.05, tThis = w(8, 'This') - 0.04;
  const bed = 'bed_teen_a', seat = X.proj(bed, [-0.3, 0.54, -1.08]), chestY = pt(bed, 'chestTop')[1];
  const guy = X.place(bed, seat, 'guyR', 'pinch', {}, 0.25, 1, { by: 'hip' }), zG = X.headZ(guy, 400), gx = guy.hx, gy = guy.hy;
  const neckOf = (act, t0, o) => (t) => { const H = X.jointAt(guy, act, t - t0, o, 'Hd'), S = X.jointAt(guy, act, t - t0, o, 'S'); return [lerp(H[0], S[0], 0.55), lerp(H[1], S[1], 0.55)]; };
  // ---- the clock story (minutes after midnight): ER 21:10 -> spins back to 16:10 -> the evening runs on through line 6 ----
  const clockAt = (t) => (t < tWhy ? 21 * 60 + 10 + t / 60 : t < tB ? lerp(21 * 60 + 10, 16 * 60 + 10, ss((t - tWhy) / (tB - tWhy - 0.05))) : t < tSw ? 16 * 60 + 10 + (t - tB) / 30 : t < L0(7) ? lerp(16 * 60 + 20, 20 * 60 + 30, ss((t - tSw) / (L0(7) - tSw))) : 21 * 60 + 12 + (t - L0(7)) / 60);
  const dark = (t) => (t < tSw ? 0 : ss((t - tSw) / (L0(7) - tSw - 0.2)));
  // ===== A. FRAME 0: he's mid-pinch, holding the sneeze in, cheeks puffed; "sneeze": the jolt inside; a creep in, then a push to his face =====
  const PA = { joltAt: tSn + 0.95 }, camA = X.KC(0, [[0, gx + 30, gy + 2.2 * guy.r, zG * 0.95], [tSn + 0.3, gx + 20, gy + 2.0 * guy.r, zG * 1.0], [tNow - 0.35, gx + 10, gy + 1.2 * guy.r, zG * 1.12], [tNow, gx, gy, zG * 1.55]]);
  X.shot(bed, 0, tNow, { label: 'A his room: holding the sneeze in', cam: camA, people: [X.who('guy', guy, [[-1.0, 'pinch', PA]], { clipBelow: chestY - 4 })], fore: [layer(bed, 'mid')] });
  // ===== B. "Now he's in the hospital": a MATCH CUT on his head into the ER bed (swollen neck), pull back; "here's why": tilt up to the clock, it spins back =====
  const er = 'er_adult_a', pE = X.place(er, [0, 0.95, -2.28], 'guyR', 'bedHead', {}, 0.25, -1), zE = X.headZ(pE, 400), zM = X.matchZ(guy, zG * 1.55, pE);
  const cE = pt(er, 'clock'), rE = 1.45 * hypot(pt(er, 'clockR')[0] - cE[0], pt(er, 'clockR')[1] - cE[1]);
  const camB = X.KC(tNow, [[tNow, pE.hx, pE.hy, zM], [tNow + 0.65, pE.hx - 180, pE.hy - 1.0 * pE.r, zE * 0.82], [tWhy - 0.05, pE.hx - 200, pE.hy - 1.3 * pE.r, zE * 0.84], [tWhy + 0.45, cE[0], cE[1] + 60, 1080 / (rE * 3.4)], [tB, cE[0], cE[1], 1080 / (rE * 2.6)]]);
  X.shot(er, tNow, tB, { label: 'B ER: match cut, swollen neck, the clock spins back', cam: camB, people: [X.who('guy', pE, [[tNow - 1, 'bedHead', { exAt: [[0, 'pain'], [1.0, 'scared']], lookAt: [[0, 0], [0.9, 1]], gasp: 1.0 }]], { clipBelow: pE.hy + pE.r * 0.95 })],
    fore: [(g, tl, v, t) => swell(g, [pE.hx + 0.15 * pE.r, pE.hy + 0.95 * pE.r], pE.r, 1, t), layer(er, 'blanket', { tf: (t) => ({ ax: 600, ay: 2400, sy: 1 + 0.01 * sin(t * 2 * PI * 0.5) }) }), layer(er, 'rails')] });
  X.whip(tWhy + 0.25, { dy: 150 });
  // ===== C. hours earlier, his room: clock-to-clock MATCH CUT, pull back; "a big sneeze was coming" (ah-ah); "pinched his nose and shut his mouth" =====
  const cR = pt(bed, 'clock'), rR = 1.45 * hypot(pt(bed, 'clockR')[0] - cR[0], pt(bed, 'clockR')[1] - cR[1]), PC = { joltAt: tPush - (tPinch - 0.2) + 0.1 };
  const camC = X.KC(tB, [[tB, cR[0], cR[1], 1080 / (rR * 2.6)], [tB + 0.9, gx + 40, gy + 1.9 * guy.r, zG * 0.98], [tPinch, gx + 20, gy + 1.6 * guy.r, zG * 1.08], [L0(3), gx + 10, gy + 1.8 * guy.r, zG * 1.1], [tLung, guy.chest[0], guy.chest[1], zG * 2.6]]);
  X.shot(bed, tB, tLung, { label: 'C his room: ah-ah, he pinches + shuts his mouth, push into the chest', cam: camC,
    people: [X.who('guy', guy, [[tB - 1.0, 'sneezeUp', {}], [tPinch - 0.2, 'pinch', PC]], { clipBelow: chestY - 4 })], fore: [layer(bed, 'mid')] });
  X.portal({ t0: tPush - 0.3, t1: tLung, at: (t) => X.scr(t, guy.chest), fn: (t) => X.pic(B.lungsBoard, t - (tPush - 0.3), { mode: 'push', shirt: SHIRT }) });
  // ===== D. line 3: the lungs push; the air packs up the windpipe against the shut nose + mouth (the dial climbs) =====
  X.board(B.lungsBoard, tLung, tThroat, { tl0: tPush - 0.3, o: { mode: 'push', shirt: SHIRT }, label: 'D the lungs push, the air has nowhere to go', bg: '#0B2A3A' });
  // ===== E. line 4: follow the air UP (whip) into the throat: it slams the back of the throat; "pop": the tear =====
  X.whip(tThroat, { dy: -160 });
  X.board(B.throatBoard, tThroat, tStart, { tl0: tThroat - 0.1, o: { mode: 'air', tear: 1, tearAt: tPop - tThroat + 0.05, shirt: SHIRT }, label: 'E the air slams the throat, the pop', bg: '#141C30' });
  // ===== F. line 5: back OUT onto his neck (the portal closes); he grabs it, worried (the re-hook) =====
  const NG0 = tStart - 0.3, neckF = neckOf('neckGrab', NG0, {});
  X.portal({ t0: tStart, t1: tStart + 0.45, open: false, at: (t) => X.scr(t, neckF(t)), fn: (t) => X.pic(B.throatBoard, t - (tThroat - 0.1), { mode: 'air', tear: 1, tearAt: tPop - tThroat + 0.05, shirt: SHIRT }) });
  // ===== G. line 6 (same room, the evening runs on, the light fades to night): he sips water and winces; his voice cracks (a jagged wave); the neck swells =====
  const SW0 = tSw - 1.25, neckG = neckOf('sipWince', SW0, { prop: 'cup' }), neckH = neckOf('neckGrab', tVoice - 0.2, {});
  const camF = X.KC(tStart, [[tStart, neckF(tStart)[0], neckF(tStart)[1], zG * 2.4], [tStart + 0.7, gx + 20, gy + 1.5 * guy.r, zG * 1.12], [tSw, gx + 10, gy + 1.3 * guy.r, zG * 1.2], [tVoice, gx, gy + 1.0 * guy.r, zG * 1.3], [tSwell, gx - 10, gy + 1.0 * guy.r, zG * 1.45], [tTorn, gx - 10, gy + 0.6 * guy.r, zG * 1.7]]);
  const neckAt = (t) => (t < SW0 + 0.2 ? neckF(t) : t < tVoice - 0.2 ? neckG(t) : neckH(t));
  X.shot(bed, tStart, tTorn, { label: 'F-G his room: grabs his neck; sip + wince; voice cracks; the neck swells (day -> night)', cam: camF, so: { dark },
    people: [X.who('guy', guy, [[NG0, 'neckGrab', {}], [SW0, 'sipWince', { prop: 'cup' }], [tVoice - 0.2, 'neckGrab', {}]], { clipBelow: chestY - 4 })],
    fore: [(g, tl, v, t) => { const k = ss((t - tSwell + 0.1) / 0.9); if (k > 0) swell(g, neckAt(t), guy.r, k, t); voiceWave(g, guy, t, tVoice); }, layer(bed, 'mid', { after: (g, tl, v, t) => { const k = dark(t); if (k > 0) { g.save(); g.globalAlpha = k; g.drawImage(PL['bed_teen_a_dark'].img.mid, 0, 0, PW, PH); g.restore(); } } })] });
  // ===== H. line 7: the ER again (same angle as B: a match cut on his head), push INTO his neck: the tear, the air leaking into the neck =====
  const zM2 = X.matchZ(guy, zG * 1.7, pE), neckE = [pE.hx + 0.15 * pE.r, pE.hy + 0.95 * pE.r];
  X.shot(er, tTorn, tAir, { label: 'H ER: match cut, push into his neck', cam: X.KC(tTorn, [[tTorn, pE.hx, pE.hy, zM2], [tTorn + 0.8, pE.hx - 60, pE.hy, zE * 1.0], [tAir, neckE[0], neckE[1], zE * 2.4]]),
    people: [X.who('guy', pE, [[tTorn - 1, 'bedHead', { ex: 'pain', lookAt: [[0, 0]] }]], { clipBelow: pE.hy + pE.r * 0.95 })],
    fore: [(g, tl, v, t) => swell(g, neckE, pE.r, 1, t), layer(er, 'blanket'), layer(er, 'rails')] });
  X.portal({ t0: tAir - 0.45, t1: tAir, at: (t) => X.scr(t, neckE), fn: (t) => X.pic(B.throatBoard, t - (tAir - 0.45) + 1.2, { mode: 'air', tear: 1, tearAt: 0.2, shirt: SHIRT }) });
  X.board(B.throatBoard, tAir, tDocs, { tl0: tAir - 0.45 - 1.2, o: { mode: 'air', tear: 1, tearAt: 0.2, shirt: SHIRT }, label: 'I air leaking into his neck', bg: '#141C30' });
  // ===== J. line 8a: the doctor behind his bed: "never block a sneeze" (a wagging finger) =====
  const erB = 'er_adult_b', doc = X.place(erB, 'doc', 'doctorL', 'point', {}, 0.25, 1), pB = X.place(erB, [0, 0.95, -2.28], 'guyR', 'bedHead', {}, 0.25, -1), zD = X.headZ(doc, 380);
  X.whip(tDocs, { dx: 120 });
  X.shot(erB, tDocs, tThis, { label: 'J the doctor: never block a sneeze', cam: X.KC(tDocs, [[tDocs, lerp(doc.hx, pB.hx, 0.35), doc.hy + 1.6 * doc.r, zD * 0.9], [tThis, lerp(doc.hx, pB.hx, 0.3), doc.hy + 1.4 * doc.r, zD * 0.98]]),
    people: [X.who('doc', doc, [[tDocs - 0.4, 'point', {}]], { z: 1 }), X.who('guy', pB, [[tDocs - 1, 'bedHead', { ex: 'sad', lookAt: [[0, 0]] }]], { clipBelow: pB.hy + pB.r * 0.95, z: 2 })],
    fore: [(g, tl, v, t) => swell(g, [pB.hx + 0.15 * pB.r, pB.hy + 0.95 * pB.r], pB.r, 1, t), layer(erB, 'mid')] });
  // ===== K. THE TWIST: music stops + a low hit + a push-in: on a stormy beach he holds a HURRICANE shut in a jar (the lid pops at the end) =====
  X.board(B.hurricaneBoard, tThis, END, { label: 'K twist: a hurricane in a jar', diagram: false, o: { shirt: SHIRT, popAt: END - tThis - 0.45 }, cam: X.KC(tThis, [[tThis, 540, 980, 1.0], [END, 540, 960, 1.07]], false) });
  X.shake(END - 0.45, 14, 0.4);
  // ---------- living details ----------
  const roomLive = (g, tl, v, so, t) => { const k = so.dark ? so.dark(t) : 0; if (k > 0) { g.save(); g.globalAlpha = k; g.drawImage(PL['bed_teen_a_dark'].img.back, 0, 0, PW, PH); g.restore(); }
    clockFace(g, cR, rR); hands(g, cR, rR, clockAt(t), t); const lp = pt(bed, 'lamp'); if (k > 0) glow(g, lp[0], lp[1] - 60, 420, 'rgba(255,190,110,0.7)', k);
    contact(g, guy.belly[0], chestY - 10, guy.r * 2.2, guy.r * 0.4, 0.4);
    for (let i = 0; i < 8; i++) { const ph = (t * 0.05 + i * 0.125) % 1, x = 300 + 1000 * ((i * 0.37) % 1) + 30 * sin(t * 0.6 + i), y = 1700 - 900 * ph; g.fillStyle = `rgba(255,245,215,${0.5 * sin(ph * PI) * (1 - k)})`; g.beginPath(); g.arc(x, y, 3 + (i % 3), 0, 7); g.fill(); } };
  regPlate(bed, roomLive);
  regPlate(er, (g, tl, v, so, t) => { const Q = quad(er, 'monitor'); onQuad(g, Q, (q) => B.monitorScreenD(q, t, { f: 1.9 })); glow(g, (Q[0][0] + Q[2][0]) / 2, (Q[0][1] + Q[2][1]) / 2, 340, 'rgba(60,240,138,0.45)', 0.7);
    clockFace(g, cE, rE); hands(g, cE, rE, clockAt(t), t, so.part && /^B/.test(so.part) && t > tWhy); erLook(g, pE, t); });
  regPlate(erB, (g, tl, v, so, t) => { const Q = quad(erB, 'monitor'); onQuad(g, Q, (q) => B.monitorScreenD(q, t, { f: 1.8 })); erLook(g, pB, t, { iv: false }); contact(g, doc.hx, pB.hy + 2.6 * pB.r, 3 * doc.r, 0.5 * doc.r, 0.3); });
  // ---------- captions (top during the two head match cuts), sound ----------
  X.caps({ em: ['sneeze', 'hospital', 'pinched', 'nowhere', 'pop', 'start', 'swelled', 'torn', 'leaking', 'hurricane'], yAt: (t) => ((t >= tNow - 0.1 && t < tNow + 0.8) || (t >= tTorn - 0.1 && t < tTorn + 0.8) ? 340 : 1400) });
  X.sf(0, 'strain', -14); X.sf(tSn + 0.95, 'thump', -9); X.sf(tNow - 0.35, 'whoosh', -11); X.sf(tNow, 'beepfast', -15); X.sf(tWhy + 0.1, 'rewind', -12); X.sf(tB - 0.1, 'whoosh', -11);
  X.sf(L0(2) + 0.3, 'sneeze', -16); X.sf(tPinch, 'strain', -12); X.sf(tPush - 0.3, 'whoosh', -12); X.sf(tPush + 0.2, 'wind', -14); X.sf(tThroat - 0.1, 'whoosh', -11); X.sf(tThroat + 0.5, 'thump', -8); X.sf(tPop, 'pop', -5); X.sf(tPop + 0.05, 'lowhit', -14);
  X.sf(tStart, 'whoosh', -13); X.sf(tSw + 0.1, 'gulp', -12); X.sf(tVoice, 'zap', -20); X.sf(tSwell, 'squish', -12); X.sf(tTorn - 0.1, 'whoosh', -11); X.sf(tTorn + 0.05, 'beep', -16); X.sf(tAir - 0.45, 'whoosh', -12); X.sf(tAir + 0.2, 'sizzle', -16);
  X.sf(tDocs - 0.1, 'whoosh', -12); X.sf(tThis, 'lowhit', -8); X.sf(tThis + 0.1, 'wind', -10); X.sf(tThis + 0.4, 'thunder', -12); X.sf(END - 0.45, 'pop', -5);
  return X.done({ music: { t0: 0, t1: tThis, gainRel: -18 }, beds: [[0, tNow, 'room'], [tNow, tB, 'ward'], [tB, tLung, 'room'], [tStart, tTorn, 'room'], [tTorn, tAir, 'ward'], [tDocs, tThis, 'ward']] });
}
// the neck swelling: a soft red bulge with a pulse (o.k grows 0..1)
function swell(g, c, r, k, t) { if (k <= 0) return; g.save(); g.globalAlpha = (0.45 + 0.12 * sin(t * 6)) * k; g.fillStyle = '#FF5A4E'; g.beginPath(); g.ellipse(c[0], c[1], r * (0.55 + 0.25 * k) * (1 + 0.04 * sin(t * 6)), r * (0.38 + 0.12 * k), 0, 0, 2 * PI); g.fill(); g.restore();
  glow(g, c[0], c[1], r * 1.4, 'rgba(255,90,70,0.6)', 0.5 * k); }
// his voice cracking: a sound wave from his mouth, smooth -> jagged (one beat on "his voice changed")
function voiceWave(g, p, t, t0) { const u = t - t0; if (u < 0 || u > 1.3) return; const a = min(1, u / 0.15, (1.3 - u) / 0.2), x0 = p.hx + 1.3 * p.r, y0 = p.hy + 0.4 * p.r; g.save(); g.globalAlpha = a; g.lineCap = 'round';
  for (const [w2, c] of [[18, '#120e18'], [9, '#FFE14A']]) { g.strokeStyle = c; g.lineWidth = w2; g.beginPath(); for (let i = 0; i <= 40; i++) { const x = x0 + i * p.r * 0.07, j = i > 14 ? (((i * 7) % 5) - 2) * p.r * 0.12 * min(1, u * 2) : 0; const y = y0 + sin(i * 0.9 + u * 12) * p.r * 0.12 + j; if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke(); }
  g.restore(); }
function hands(g, c, r, m, t, trails = false) { const h = (m / 60) % 12, mm = m % 60, hand = (a, len, wd, col) => { g.strokeStyle = col; g.lineWidth = wd; g.lineCap = 'round'; g.beginPath(); g.moveTo(c[0], c[1]); g.lineTo(c[0] + sin(a) * len, c[1] - cos(a) * len); g.stroke(); };
  g.save(); for (let i = 0; i < 12; i++) { const a = i * PI / 6; g.strokeStyle = '#2B2F38'; g.lineWidth = r * (i % 3 ? 0.03 : 0.06); g.beginPath(); g.moveTo(c[0] + sin(a) * r * 0.78, c[1] - cos(a) * r * 0.78); g.lineTo(c[0] + sin(a) * r * 0.9, c[1] - cos(a) * r * 0.9); g.stroke(); }
  hand(h * PI / 6, r * 0.5, r * 0.09, '#16161A'); hand(mm * PI / 30, r * 0.74, r * 0.06, '#16161A'); hand(((t * 6) % 60) * PI / 30, r * 0.8, r * 0.025, '#D84A3A'); g.fillStyle = '#D84A3A'; g.beginPath(); g.arc(c[0], c[1], r * 0.06, 0, 7); g.fill(); g.restore(); }
