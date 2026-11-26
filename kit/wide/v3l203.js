// kit/wide/v3l203.js (s203 "What If You Woke Up During Surgery", HYBRID D library build, builder 7, 2026-11-26). Shot list: READY-NEXT\s203-SHOTLIST.md.
// Journey: your eyes open on the table (POV) -> frozen under the sheet -> the tube -> the machine breathes -> the drugs -> the cut is felt -> the tear -> 1 in 19,000 -> the podcast.
// Innocent on purpose: no blood, no cut shown (the hands go down BEHIND the drape screen; the pain is the nerve board). Big-head rig: the surgeons' legs are hidden
// (POV: the drape layer + clipBelow at the screen top; side: the table = mid layer); you = a head on the pillow, clipped under the sheet (the ER bedHead pattern).
import { S0, ss, cl, lerp, glow, contact, pt, layer, regPlate, quad, onQuad, clockFace, clockHands, scrubs, INK, PW, PH } from '../lib/short.js';
import * as B3 from '../lib/boards203.js';
import { monitorScreenD } from './v3d195gfx.js';
const ANG = ['or_p', 'or_q', 'or_s', 'or_m'];
const X = await S0('s203-awake-surgery', ANG);
const { sin, cos, max, min, PI, abs, hypot } = Math;
export default function spec() {
  const { w, L0, L1 } = X, END = X.dur;
  const tOn = w(1, 'on'), tAnd2 = w(2, 'and'), tRight = w(3, 'right'), tBut4 = w(4, 'but'), tA5 = w(5, 'a'), tBut6 = w(6, 'but'), tAnd7 = w(7, 'and'), tA8 = w(8, 'a'), tThe9 = w(9, 'the'), tYours = w(10, 'yours');
  // ---------- the people ----------
  const SA = 'surgeonA', SB = 'surgeonB';
  const pL = X.place('or_p', [-0.15, 1.6, -1.35], SA, 'calmWatch', {}, 0.25, 1), pR = X.place('or_p', [0.19, 1.62, -1.5], SB, 'calmWatch', {}, 0.25, -1);
  const qR = X.place('or_q', [0.3, 1.75, -1.45], SB, 'calmWatch', {}, 0.25, -1);
  const sL = X.place('or_s', [-0.45, 1.6, -0.95], SA, 'calmWatch', {}, 0.25, 1);
  const me = (ang) => X.place(ang, [0, 1.07, -0.43], 'patientG', 'bedHead', {}, 0.25, -1);
  const mS = me('or_s'), mM = me('or_m');
  const clipP = X.proj('or_p', [0, 1.22, -0.86])[1], clipQ = X.proj('or_q', [0, 1.22, -0.86])[1], clipS = X.proj('or_s', [-0.45, 1.08, -0.95])[1];
  // a surgeon: the rig + the cap and mask drawn over the head with the SAME act / options / start (scrubs re-evaluates the act)
  const doc = (id, p, act, o, t0, clip) => ({ who: { ...X.who(id, p, [[t0, act, o]], { clipBelow: clip }), front: true }, cap: (g, tl, v, t) => scrubs(g, p, act, o, t0, t, p.who === SA ? '#5FC8E0' : '#7FE0B8') });
  const docs = (list) => ({ people: list.map((d) => d.who), caps: list.map((d) => d.cap) });
  // you on the pillow: the head clipped under the sheet; the tube runs into your mouth (drawn over the face)
  const you = (p, t0, o) => ({ ...X.who('me', p, [[t0, 'bedHead', o]], { clipBelow: p.hy + p.r * 0.95 }), front: true });
  // on-top drawings (caps + masks, the tube end, arcs, the tear) in plate-world px, drawn in X.over through the shot's camera, outside any open portal disc
  const TOPS = [], S = (ang, t0, t1, o, tops = []) => { X.shot(ang, t0, t1, o); if (tops.length) TOPS.push([t0, t1, tops]); };
  const tubeEnd = (ang, p) => (g, tl, v, t) => { const a = X.proj(ang, [-0.22, 1.24, -0.32]), b = X.proj(ang, [-0.12, 1.18, -0.42]), m = [p.hx - 0.05 * p.r, p.hy + 0.42 * p.r], wd = 0.24 * p.r;
    g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = wd + 10; g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo(b[0], b[1], m[0], m[1]); g.stroke(); g.strokeStyle = '#8FD0F0'; g.lineWidth = wd; g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = wd * 0.3; g.stroke(); g.fillStyle = '#F4F1E6'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.roundRect(m[0] - 0.42 * p.r, m[1] - 0.1 * p.r, 0.84 * p.r, 0.2 * p.r, 6); g.fill(); g.stroke(); g.restore(); };
  // ---------- drawn props ----------
  const ivBag = (ang, P, level) => (g, tl, v, t) => { const [x, y, pp] = X.proj(ang, P), s = pp / 1000, bw = 150 * s, bh = 210 * s, lv = level(t);
    g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 16 * s; g.beginPath(); g.moveTo(x, y - 260 * s); g.lineTo(x, y - bh * 0.6); g.stroke(); g.strokeStyle = '#C9CED6'; g.lineWidth = 9 * s; g.stroke();
    g.fillStyle = 'rgba(230,244,252,0.9)'; g.beginPath(); g.roundRect(x - bw / 2, y - bh / 2, bw, bh, 26 * s); g.fill(); g.lineWidth = 6 * s; g.strokeStyle = INK; g.stroke();
    g.fillStyle = 'rgba(160,120,255,0.85)'; g.beginPath(); g.roundRect(x - bw / 2 + 8 * s, y + bh / 2 - 8 * s - (bh - 16 * s) * lv, bw - 16 * s, (bh - 16 * s) * lv, 18 * s); g.fill();
    g.fillStyle = '#FFE680'; g.beginPath(); g.arc(x, y - 40 * s, 34 * s, 0, 2 * PI); g.fill(); g.fillStyle = 'rgba(230,244,252,1)'; g.beginPath(); g.arc(x + 16 * s, y - 52 * s, 30 * s, 0, 2 * PI); g.fill();   // the moon = the sleep drug
    g.strokeStyle = INK; g.lineWidth = 5 * s; g.beginPath(); g.moveTo(x, y + bh / 2); g.lineTo(x, y + bh / 2 + 70 * s); g.stroke(); g.fillStyle = 'rgba(214,238,250,0.9)'; g.beginPath(); g.roundRect(x - 18 * s, y + bh / 2 + 40 * s, 36 * s, 60 * s, 8 * s); g.fill(); g.stroke();
    const dk = (t * 0.9) % 1; g.fillStyle = '#B79BFF'; g.beginPath(); g.arc(x, y + bh / 2 + 52 * s + dk * 40 * s, 7 * s, 0, 2 * PI); g.fill();
    g.strokeStyle = '#8FD0F0'; g.lineWidth = 7 * s; g.beginPath(); g.moveTo(x, y + bh / 2 + 100 * s); g.quadraticCurveTo(x - 60 * s, y + 600 * s, x - 200 * s, y + 1400 * s); g.stroke();
    if (lv < 0.2) glow(g, x, y + bh * 0.35, 160 * s, 'rgba(255,80,80,0.7)', 0.35 + 0.25 * sin(t * 8)); g.restore(); };
  const tool = (p, act, o, t0) => (g, tl, v, t) => { const h = X.jointAt(p, act, t - t0, o, 'CF'), r = p.r, a = -0.9 + 0.1 * sin(t * 2);
    g.save(); g.translate(h[0], h[1]); g.rotate(a); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.16 * r; g.beginPath(); g.moveTo(-0.1 * r, 0); g.lineTo(0.95 * r, 0); g.stroke(); g.strokeStyle = '#E8EEF2'; g.lineWidth = 0.09 * r; g.stroke();
    const gl = 0.5 + 0.5 * sin(t * 5); glow(g, 0.9 * r, 0, 0.5 * r, 'rgba(255,255,255,0.95)', gl); g.strokeStyle = `rgba(255,255,255,${gl})`; g.lineWidth = 4; for (let i = 0; i < 4; i++) { const b = i * PI / 4; g.beginPath(); g.moveTo(0.9 * r - cos(b) * 0.3 * r, -sin(b) * 0.3 * r); g.lineTo(0.9 * r + cos(b) * 0.3 * r, sin(b) * 0.3 * r); g.stroke(); } g.restore(); };
  const talkArcs = (p, ph) => (g, tl, v, t) => { const r = p.r, x = p.hx + p.f * 0.9 * r, y = p.hy + 0.25 * r; g.save(); g.lineCap = 'round';
    for (let i = 0; i < 3; i++) { const u = (t * 1.6 + i / 3 + ph) % 1; g.strokeStyle = `rgba(255,255,255,${0.85 * (1 - u)})`; g.lineWidth = 9; g.beginPath(); g.arc(x, y, (0.25 + 0.7 * u) * r, p.f > 0 ? -0.7 : PI - 0.7, p.f > 0 ? 0.7 : PI + 0.7); g.stroke(); } g.restore(); };
  // ---------- 1. frame 0 (POV): your eyes open on the table, the lights blaze, two masked surgeons lean in; creep ----------
  const d1L = doc('sL', pL, 'calmWatch', { talk: 1, ph: 0.2 }, -2, clipP), d1R = doc('sR', pR, 'docScope', { at: 0.4 }, -0.2, clipP), D1 = docs([d1L, d1R]);
  S('or_p', 0, tOn, { label: '1 you wake up (POV)', cam: X.KC(0, [[0, 820, 1440, 0.8], [tOn, 820, 1420, 0.88]]), people: D1.people, fore: [layer('or_p', 'drape')] }, [...D1.caps]);
  // ---------- 2. the side view: you on the table under the blue sheet, your eyes snap open ----------
  const zS = X.headZ(mS, 400), sx = (mS.hx + sL.hx) / 2;
  const dS2 = doc('sL', sL, 'calmWatch', { ph: 0.5 }, tOn - 2, clipS);
  X.whip(tOn, { dx: 150 });
  S('or_s', tOn, L0(2), { label: '2 you are the patient (side)', cam: X.KC(tOn, [[tOn, sx, 1380, zS * 0.98], [L0(2), sx - 20, 1385, zS * 1.04]]),
    people: [dS2.who, you(mS, tOn - 0.3, { ex: 'neutral', exAt: [[0.5, 'scared']], startle: 0.5, lookAt: [[0, 0], [0.6, 1]] })], fore: [layer('or_s', 'mid')] }, [tubeEnd('or_s', mS), dS2.cap]);
  // ---------- 3. can't move a muscle: frost creeps over the sheet, only the eyes dart (push) ----------
  const frost = (ang, t0) => (g, tl, v, t) => { const k = ss((t - t0) / 1.0); if (k <= 0) return; g.save();
    const P = [[0, 1.1, -1.85], [0, 1.12, -1.35], [0, 1.15, -0.95], [0, 1.1, -0.66]].map((q) => X.proj(ang, q));
    P.forEach(([x, y, pp], i) => { const a = cl(k * 4 - i); if (a <= 0) return; g.globalAlpha = 0.8 * a; const r = 0.34 * pp; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(210,245,255,0.95)'); gr.addColorStop(1, 'rgba(120,200,255,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, r, r * 0.55, 0, 0, 2 * PI); g.fill();
      g.globalAlpha = a; g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 3; for (let j = 0; j < 5; j++) { const cx = x + ((j * 53) % 9 - 4) * 0.05 * pp, cy = y + ((j * 31) % 5 - 2) * 0.03 * pp, s = 0.025 * pp * (0.6 + 0.4 * sin(t * 3 + j)); for (let b = 0; b < 3; b++) { const an = b * PI / 3; g.beginPath(); g.moveTo(cx - cos(an) * s, cy - sin(an) * s); g.lineTo(cx + cos(an) * s, cy + sin(an) * s); g.stroke(); } } });
    g.restore(); };
  const T3 = L0(2) - 0.5, O3 = { ex: 'scared', lookAt: [[0, 1], [0.6, 0], [1.0, 1], [1.4, 0], [1.8, 1], [2.2, 0], [2.6, 1]] };
  S('or_s', L0(2), tAnd2, { label: '3 frozen: frost creeps over the sheet', cam: X.KC(L0(2), [[L0(2), sx - 20, 1385, zS * 1.04], [tAnd2, 650, 1380, zS * 1.14]]),
    people: [dS2.who, you(mS, T3, O3)], fore: [layer('or_s', 'mid'), frost('or_s', L0(2) + 0.1)] }, [tubeEnd('or_s', mS), dS2.cap]);
  // ---------- 4. (POV up-right) the surgeons haven't started: the right surgeon lifts a silver tool, holds it, waits ----------
  const O4 = { at: 0.3 }, d4 = doc('sR', qR, 'docScope', O4, tAnd2 - 0.1, clipQ);
  const ivLv = (t) => (t < L0(6) ? 0.55 : lerp(0.55, 0.1, ss((t - tBut6) / 1.2)));
  X.whip(tAnd2, { dx: -150 });
  S('or_q', tAnd2, L0(3), { label: '4 the surgeon lifts a tool, waits', cam: X.KC(tAnd2, [[tAnd2, 900, 1700, 0.84], [L0(3), 880, 1690, 0.9]]), people: [d4.who],
    fore: [ivBag('or_q', [0.4, 2.0, -1.2], ivLv), layer('or_q', 'drape')] }, [d4.cap, tool(qR, 'docScope', O4, tAnd2 - 0.1)]);
  X.key(tAnd2, L0(3), 'tool', (t) => { const h = X.jointAt(qR, 'docScope', t - tAnd2 + 0.1, O4, 'CF'); return [h[0] - 0.2 * qR.r, h[1] - 0.6 * qR.r, h[0] + 0.9 * qR.r, h[1] + 0.6 * qR.r]; });
  // ---------- 5. you can hear them talking (POV, both surgeons chat: sound arcs from the masks) ----------
  const d5L = doc('sL', pL, 'calmWatch', { talk: 1, ph: 0.6 }, L0(3) - 2, clipP), d5R = doc('sR', pR, 'calmWatch', { talk: 1, ph: 0.1 }, L0(3) - 1, clipP), D5 = docs([d5L, d5R]);
  X.whip(L0(3), { dx: 150 });
  S('or_p', L0(3), tRight, { label: '5 you hear them talking', cam: X.KC(L0(3), [[L0(3), 825, 1500, 0.92], [tRight, 825, 1470, 0.97]]), people: D5.people,
    fore: [layer('or_p', 'drape')] }, [...D5.caps, talkArcs(pL, 0), talkArcs(pR, 0.5)]);
  // ---------- 6. right above your face (side): MATCH CUT head-to-head onto the far surgeon leaning over your head ----------
  const zM6 = X.matchZ(pL, 1.0, sL), d6 = doc('sL', sL, 'docScope', { at: 0.2 }, tRight - 0.1, clipS);
  S('or_s', tRight, L0(4), { label: '6 right above your face (match cut)', cam: X.KC(tRight, [[tRight, sL.hx, sL.hy + 0.3 * sL.r, min(zM6, 1.9)], [tRight + 0.6, sx, 1380, zS * 1.0], [L0(4), sx + 10, 1385, zS * 1.06]]),
    people: [d6.who, you(mS, tRight - 1, { ex: 'scared', lookAt: [[0, 1]] })], fore: [layer('or_s', 'mid')] }, [tubeEnd('or_s', mS), d6.cap, talkArcs(sL, 0.3)]);
  // ---------- 7. you try to yell (head end): the mouth strains round the tube, a silent shake, the sound rings die at the lips ----------
  const zMh = X.headZ(mM, 360), T7 = L0(4) - 0.3, O7 = { ex: 'pain', lookAt: [[0, 1]], shake: [[0.4, 1.6, 1]], shakeEx: 'pain' };
  const rings = (p, t0) => (g, tl, v, t) => { const u = t - t0; if (u < 0) return; const m = [p.hx + 0.2 * p.r, p.hy + 0.4 * p.r]; g.save(); g.lineCap = 'round';
    for (let i = 0; i < 3; i++) { const q = (u * 1.8 + i / 3) % 1, r = (0.3 + 0.35 * q) * p.r; g.strokeStyle = `rgba(255,214,80,${0.9 * (1 - q)})`; g.lineWidth = 10; g.beginPath(); g.arc(m[0], m[1], r, -0.9, 0.9); g.stroke(); } g.restore(); };
  X.whip(L0(4), { zoom: 0.12 });
  S('or_m', L0(4), tBut4, { label: '7 you try to yell', cam: X.KC(L0(4), [[L0(4), 1060, 1440, zMh * 0.8], [tBut4 - 0.3, mM.hx - 40, mM.hy + 20, zMh * 0.98], [tBut4, mM.hx - 20, mM.hy + 30, zMh * 1.08]]),
    people: [you(mM, T7, O7)], fore: [layer('or_m', 'mid')] }, [tubeEnd('or_m', mM), rings(mM, L0(4) + 0.3)]);
  // ---------- 8. [board] the tube down your throat (push into the throat at the mouth) ----------
  const mouthM = [mM.hx - 0.05 * mM.r, mM.hy + 0.42 * mM.r], mouthS = [mS.hx - 0.05 * mS.r, mS.hy + 0.42 * mS.r];
  X.portal({ t0: tBut4 - 0.3, t1: tBut4 + 0.05, at: (t) => X.scr(t, mouthM), fn: (t) => X.pic(B3.tubeBoard, t - (tBut4 - 0.3)) });
  X.board(B3.tubeBoard, tBut4 + 0.05, L0(5), { tl0: tBut4 - 0.3, label: '8 board: a tube down your throat', bg: '#2A0E4A', push: 1.08 });
  // ---------- 9. you can't even breathe (side, portal out): the sheet over your chest stays flat, eyes wide ----------
  X.portal({ t0: L0(5), t1: L0(5) + 0.35, open: false, at: (t) => X.scr(t, mouthS), fn: (t) => X.pic(B3.tubeBoard, t - (tBut4 - 0.3)) });
  const d9 = doc('sL', sL, 'calmWatch', { ph: 0.3, talk: 1 }, L0(5) - 3, clipS);
  S('or_s', L0(5), tA5, { label: '9 you cannot breathe: the chest stays flat', cam: X.KC(L0(5), [[L0(5), 670, 1390, zS * 1.15], [tA5, 690, 1385, zS * 1.04]]),
    people: [d9.who, you(mS, L0(5) - 1, { ex: 'scared', lookAt: [[0, 1], [0.5, 0], [0.9, 1]] })], fore: [layer('or_s', 'mid')] }, [tubeEnd('or_s', mS), d9.cap]);
  // ---------- 10. a machine breathes for you (head end): the bellows pump, the monitor's breath wave; push to the bellows ----------
  const bel = pt('or_m', 'bellows'), zB = 1.75;
  X.whip(tA5, { dx: -150 });
  S('or_m', tA5, L0(6), { label: '10 the machine breathes for you', so: { pump: 1 }, cam: X.KC(tA5, [[tA5, 860, 1380, 1.0], [tA5 + 1.3, 830, 1370, 1.06], [tA5 + 1.65, bel[0] + 40, bel[1] - 10, zB], [L0(6), bel[0] + 20, bel[1] - 20, zB * 1.1]]),
    people: [you(mM, tA5 - 1, { ex: 'scared', lookAt: [[0, 1]] })], fore: [layer('or_m', 'mid')] }, [tubeEnd('or_m', mM)]);
  X.key(tA5 + 1.65, L0(6), 'bellows', () => [bel[0] - 95, bel[1] - 150, bel[0] + 95, bel[1] + 130]);
  // ---------- 11. [board] one drug froze your body (whip-zoom into the machine) ----------
  X.whip(L0(6), { zoom: 0.16 });
  X.board(B3.drugBoard, L0(6), tBut6, { label: '11 board: one drug froze your body', bg: '#0B3A44', push: 1.08 });
  // ---------- 12. not enough sleep drug (POV up-right): frame in frame out of the board onto the real bag; nearly EMPTY, a slow drip; the surgeon chats under it ----------
  const ivP = X.proj('or_q', [0.4, 2.0, -1.2]), d12 = doc('sR', qR, 'calmWatch', { talk: 1, ph: 0.4 }, tBut6 - 2, clipQ);
  X.portal({ t0: tBut6, t1: tBut6 + 0.35, open: false, at: (t) => X.scr(t, ivP), fn: (t) => X.pic(B3.drugBoard, t - L0(6)) });
  S('or_q', tBut6, L0(7), { label: '12 not enough sleep drug: the bag runs low', cam: X.KC(tBut6, [[tBut6, ivP[0] - 60, ivP[1] + 514, 1.15], [tBut6 + 0.9, ivP[0] - 120, ivP[1] + 560, 1.05], [L0(7), 940, 1600, 0.88]]), people: [d12.who],
    fore: [ivBag('or_q', [0.4, 2.0, -1.2], ivLv), layer('or_q', 'drape')] }, [d12.cap, talkArcs(qR, 0.2)]);
  X.key(tBut6, L0(7), 'ivbag', () => { const s = ivP[2] / 1000; return [ivP[0] - 80 * s, ivP[1] - 110 * s, ivP[0] + 80 * s, ivP[1] + 170 * s]; });
  // ---------- 13. then the cutting starts (POV): the right surgeon's hands go down BEHIND the drape screen, the left one nods ----------
  const d13L = doc('sL', pL, 'calmWatch', { ph: 0.8 }, L0(7) - 2, clipP), d13R = doc('sR', pR, 'docScope', { at: 0.15 }, L0(7) - 0.1, clipP), D13 = docs([d13L, d13R]);
  X.whip(L0(7), { dx: 150 });
  S('or_p', L0(7), tAnd7, { label: '13 the cutting starts (behind the screen)', cam: X.KC(L0(7), [[L0(7), 810, 1560, 0.88], [tAnd7, 810, 1620, 0.92]]), people: D13.people, fore: [layer('or_p', 'drape')] }, [...D13.caps]);
  // ---------- 14. [board] and you feel it (push into the body at the drape) ----------
  const bellyP = X.proj('or_p', [0, 1.14, -1.1]);
  X.portal({ t0: tAnd7 - 0.3, t1: tAnd7 + 0.05, at: (t) => X.scr(t, bellyP), fn: (t) => X.pic(B3.nerveBoard, t - (tAnd7 - 0.3)) });
  X.board(B3.nerveBoard, tAnd7 + 0.05, L0(8), { tl0: tAnd7 - 0.3, label: '14 board: and you feel it', bg: '#2A0A14', push: 1.08 });
  // ---------- 15. your heart pounds (head end, portal out): the monitor jumps 72 -> 140, the ECG spikes ----------
  const chestM = X.proj('or_m', [0, 1.12, -0.85]);
  X.portal({ t0: L0(8), t1: L0(8) + 0.35, open: false, at: (t) => X.scr(t, chestM), fn: (t) => X.pic(B3.nerveBoard, t - (tAnd7 - 0.3)) });
  S('or_m', L0(8), tA8, { label: '15 your heart pounds (the monitor)', so: { hr: L0(8) + 0.2 }, cam: X.KC(L0(8), [[L0(8), 870, 1330, 1.0], [tA8, 860, 1300, 1.04]]),
    people: [you(mM, L0(8) - 1, { ex: 'pain', lookAt: [[0, 1]] })], fore: [layer('or_m', 'mid')] }, [tubeEnd('or_m', mM)]);
  // ---------- 16. a tear rolls down your cheek (side, push to your face) ----------
  const tear = (p, t0) => (g, tl, v, t) => { const u = cl((t - t0) / 1.1), r = p.r, ex = p.hx + 0.3 * r, x = ex + 0.06 * r * u, y = p.hy - 0.05 * r + 0.9 * r * ss(u); if (t < t0) return;
    g.save(); g.fillStyle = 'rgba(170,225,255,0.95)'; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y - 0.22 * r); g.quadraticCurveTo(x + 0.14 * r, y, x, y + 0.11 * r); g.quadraticCurveTo(x - 0.14 * r, y, x, y - 0.22 * r); g.fill(); g.stroke();
    g.strokeStyle = 'rgba(170,225,255,0.6)'; g.lineWidth = 0.05 * r; g.beginPath(); g.moveTo(ex, p.hy - 0.05 * r); g.lineTo(x, y - 0.18 * r); g.stroke(); glow(g, x, y, 0.3 * r, 'rgba(255,255,255,0.9)', 0.6); g.restore(); };
  const d16 = doc('sL', sL, 'calmWatch', { ph: 0.1 }, tA8 - 2, clipS);
  X.whip(tA8, { dx: 150 });
  S('or_s', tA8, L0(9), { label: '16 a tear rolls down your cheek', cam: X.KC(tA8, [[tA8, sx, 1380, zS * 1.0], [tA8 + 0.6, 560, 1450, zS * 1.3], [L0(9), 550, 1460, zS * 1.4]]),
    people: [you(mS, tA8 - 1, { ex: 'sad', lookAt: [[0, 1]] })], fore: [layer('or_s', 'mid')] }, [tubeEnd('or_s', mS), tear(mS, tA8 + 0.35)]);
  // ---------- 17. nobody notices (POV): the surgeons laugh at their own chat, looking at each other ----------
  const d17L = doc('sL', pL, 'calmWatch', { talk: 1, ex: 'grin', ph: 0.3 }, L0(9) - 2, clipP), d17R = doc('sR', pR, 'calmWatch', { talk: 1, ex: 'grin', ph: 0.8 }, L0(9) - 1, clipP), D17 = docs([d17L, d17R]);
  const haha = (p, ph) => (g, tl, v, t) => { const r = p.r; g.save(); g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const u = (t * 2.2 + i / 3 + ph) % 1, a = -PI / 2 + p.f * (0.5 + 0.35 * i); g.strokeStyle = `rgba(255,226,90,${0.95 * (1 - u)})`; g.lineWidth = 10;
    const x0 = p.hx + cos(a) * (1.15 + 0.4 * u) * r, y0 = p.hy + sin(a) * (1.15 + 0.4 * u) * r; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + cos(a) * 0.35 * r, y0 + sin(a) * 0.35 * r); g.stroke(); } g.restore(); };
  X.whip(L0(9), { dx: -150 });
  S('or_p', L0(9), tThe9, { label: '17 nobody notices (they laugh)', cam: X.KC(L0(9), [[L0(9), 820, 1400, 0.84], [tThe9, 820, 1380, 0.9]]), people: D17.people, fore: [layer('or_p', 'drape')] }, [...D17.caps, haha(pL, 0), haha(pR, 0.5)]);
  // ---------- 18. the surgeons keep going (POV up-right): the lights blaze, he works behind the screen, the clock ticks on ----------
  const ckQ = X.proj('or_q', [-0.1, 2.35, -3.18]), d18 = doc('sR', qR, 'docScope', { at: 0.1 }, tThe9 - 0.2, clipQ);
  X.whip(tThe9, { dx: 150 });
  S('or_q', tThe9, L0(10), { label: '18 they keep going, the clock ticks on', so: { clock: 1 }, cam: X.KC(tThe9, [[tThe9, 820, 1720, 0.86], [L0(10), 800, 1700, 0.92]]), people: [d18.who],
    fore: [ivBag('or_q', [0.4, 2.0, -1.2], ivLv), layer('or_q', 'drape')] }, [d18.cap]);
  // ---------- 19. [board] one in nineteen thousand ----------
  X.whip(L0(10), { dx: -150 });
  X.board(B3.oddsBoard, L0(10), tYours, { label: '19 board: one in 19,000', bg: '#1A0E36', cam: X.KC(L0(10), [[L0(10), 540, 960, 1.0], [tYours, 540, 940, 1.05]], false) });
  // ---------- 20. THE TWIST: yours came with a podcast (music stops + low hit + push) ----------
  X.board(B3.podcastBoard, tYours, END, { label: '20 twist: yours came with a podcast', diagram: false, cam: X.KC(tYours, [[tYours, 540, 1000, 1.0], [END, 540, 960, 1.12]], false) });
  // ---------- plates: the live details ----------
  const lampGlow = (ang) => (g, t) => { for (const k of ['lamp1', 'lamp2']) { const l = pt(ang, k); glow(g, l[0], l[1], 420, 'rgba(255,240,200,0.55)', 0.45 + 0.08 * sin(t * 2 + l[0])); } };
  const ckP = X.proj('or_p', [-0.1, 2.35, -3.18]);
  regPlate('or_p', (g, tl, v, so, t) => { lampGlow('or_p')(g, t); clockFace(g, ckP, 0.19 * ckP[2]); clockHands(g, ckP, 0.19 * ckP[2], 9 * 60 + 40 + t * 2); });
  regPlate('or_q', (g, tl, v, so, t) => { lampGlow('or_q')(g, t); clockFace(g, ckQ, 0.19 * ckQ[2]); clockHands(g, ckQ, 0.19 * ckQ[2], 9 * 60 + 40 + t * 2 + (so.clock ? 8 * (t - tThe9) : 0)); });
  regPlate('or_s', (g, tl, v, so, t) => { const l = X.proj('or_s', [-0.32, 2.13, -1.43]); glow(g, l[0], l[1] + 200, 520, 'rgba(255,236,196,0.5)', 0.5); contact(g, mS.hx + 20, mS.hy + 0.8 * mS.r, 1.6 * mS.r, 0.5 * mS.r, 0.8); });
  regPlate('or_m', (g, tl, v, so, t) => { const Q = quad('or_m', 'monitor'), panic = so.hr != null ? ss((t - so.hr) / 0.6) : 0, hr = Math.round(lerp(72, 140, panic));
    onQuad(g, Q, (q) => { monitorScreenD(q, t, { f: lerp(1.2, 2.6, panic), alarm: panic > 0.5, chaos: 0.3 * panic, blink: lerp(1.2, 2.4, panic) }); q.save(); q.scale(1 / 540, 1 / 370); q.fillStyle = 'rgba(2,20,10,0.75)'; q.fillRect(250, 70, 230, 130);
      q.fillStyle = panic > 0.5 ? '#FF4A3A' : '#3CF08A'; q.font = 'bold 120px Arial'; q.textAlign = 'right'; q.fillText(String(hr), 470, 185); q.restore(); });
    glow(g, (Q[0][0] + Q[2][0]) / 2, (Q[0][1] + Q[2][1]) / 2, 300, panic > 0.5 ? 'rgba(255,70,60,0.55)' : 'rgba(60,240,138,0.45)', 0.7);
    const b = bel, br = 0.1 * X.proj('or_m', [-0.82, 1.33, 0.12])[2], ph = 0.5 + 0.5 * sin(t * 2 * PI * 0.55), hgt = lerp(0.35, 1.15, ph) * br * 1.6;   // the bellows in the clear cylinder rise + fall
    g.save(); g.fillStyle = '#2F7FD8'; g.strokeStyle = INK; g.lineWidth = 4; const by = b[1] + 1.4 * br; for (let i = 0; i < 5; i++) { const y = by - (i + 1) * hgt / 5; g.beginPath(); g.ellipse(b[0], y, 0.78 * br, 0.2 * br, 0, 0, 2 * PI); g.fill(); g.stroke(); }
    glow(g, b[0], by - hgt, 1.3 * br, 'rgba(140,210,255,0.7)', 0.4 + 0.3 * ph); g.restore(); contact(g, mM.hx + 10, mM.hy + 0.8 * mM.r, 1.6 * mM.r, 0.5 * mM.r, 0.8); });
  // the tops through the camera, clipped OUT of any open portal disc (same radius as short.js drawPortals)
  X.over.push((g, t) => { for (const [t0, t1, fns] of TOPS) { if (t < t0 || t >= t1) continue; const c = X.camNow(t); g.save(); g.beginPath(); g.rect(0, 0, 1080, 1920);
    for (const q of X.portals) if (t >= q.t0 && t < q.t1) { const u = (t - q.t0) / (q.t1 - q.t0), k = q.open !== false ? ss(u) : 1 - ss(u), [x, y] = q.at(t); g.moveTo(x + 30 + 2300 * k * k + 20, y); g.arc(x, y, 30 + 2300 * k * k + 20, 0, 2 * PI, true); }
    g.clip('evenodd'); g.translate(540, 960); g.scale(c.z, c.z); g.translate(-c.x, -c.y); for (const f of fns) f(g, null, null, t); g.restore(); } });
  X.over.push((g, t) => { if (t >= 0.75) return; const k = ss(t / 0.6), h = 300 * (1 - k); g.save(); g.fillStyle = '#06040A';
    g.beginPath(); g.moveTo(0, 0); g.lineTo(1080, 0); g.lineTo(1080, h); g.quadraticCurveTo(540, h * 2.1, 0, h); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(0, 1920); g.lineTo(1080, 1920); g.lineTo(1080, 1920 - h); g.quadraticCurveTo(540, 1920 - h * 2.1, 0, 1920 - h); g.closePath(); g.fill();
    g.fillStyle = `rgba(255,248,226,${0.45 * (1 - k)})`; g.fillRect(0, 0, 1080, 1920); g.restore(); });
  // the colour grade (gate: colourfulness >= 65; render 1 = 62): a light saturate over the film picture, before the captions
  X.over.push((g) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.filter = 'saturate(1.2)'; g.drawImage(g.canvas, 0, 0); g.restore(); });
  // ---------- captions + sound ----------
  X.caps({ em: ['wake', 'operating', 'muscle', 'cutting', 'hear', 'face', 'yell', 'tube', 'breathe', 'machine', 'froze', 'sleep', 'feel', 'heart', 'tear', 'nobody', 'keep', 'nineteen', 'podcast'], yAt: () => 1400 });
  X.sf(0.05, 'heartbeat', -16); X.sf(0.3, 'beep', -22); X.sf(tOn - 0.1, 'whoosh', -12); X.sf(tOn + 0.5, 'lowhit', -16); X.sf(L0(2) + 0.2, 'scan', -18); X.sf(tAnd2 - 0.1, 'whoosh', -12); X.sf(tAnd2 + 0.6, 'pop', -18);
  X.sf(L0(3) - 0.1, 'whoosh', -12); X.sf(tRight, 'whoosh', -14); X.sf(L0(4) - 0.1, 'whoosh', -12); X.sf(L0(4) + 0.4, 'strain', -14); X.sf(tBut4 - 0.3, 'whoosh', -11); X.sf(L0(5), 'whoosh', -13); X.sf(L0(5) + 0.3, 'heartbeat', -16);
  X.sf(tA5 - 0.1, 'whoosh', -12); for (let k = 0; k < 2; k++) X.sf(tA5 + 0.3 + k * 1.8, 'scan', -20); X.sf(L0(6) - 0.1, 'whoosh', -10); X.sf(tBut6, 'whoosh', -13); X.sf(tBut6 + 0.6, 'beep', -22);
  X.sf(L0(7) - 0.1, 'whoosh', -12); X.sf(tAnd7 - 0.3, 'whoosh', -11); X.sf(tAnd7 + 0.3, 'lowhit', -12); X.sf(L0(8), 'whoosh', -13); X.sf(L0(8) + 0.25, 'beepfast', -16); X.sf(L0(8) + 0.3, 'heartbeat', -10);
  X.sf(tA8 - 0.1, 'whoosh', -12); X.sf(L0(9) - 0.1, 'whoosh', -12); X.sf(tThe9 - 0.1, 'whoosh', -12); X.sf(tThe9 + 0.3, 'tick', -16); X.sf(L0(10) - 0.1, 'whoosh', -12); X.sf(L0(10) + 0.5, 'tick', -18); X.sf(tYours, 'lowhit', -8); X.sf(tYours + 0.9, 'pop', -14);
  return X.done({ music: { t0: 0, t1: tYours, gainRel: -18 }, beds: [[0, L0(10), 'room']] });
}
