// kit/lib/boards253.js (W2y 12-18): s253 "What If You Fell Asleep With Your Earbuds In" boards + plate FX. Boards 1080x1920, u = s since the board started.
// Facts (v3\s253-slept-in-earbuds\facts.md): an earbud can be swallowed in sleep; 'play sound' can make it beep; an X-ray finds it; the button battery inside
// can leak and burn the gut lining; most small objects pass on their own (doctors may give a laxative). No numbers on screen, no text on the boards.
//   earBoard   a close-up of his ear on the pillow: the white earbud sits in it, music notes pop out and rise; the bud wobbles looser
//   xrayBoard  an X-ray: ribs, spine, the stomach outline; a scan bar sweeps down and reveals the earbud's white shape inside the stomach; a red ring finds it
//   gutBoard   the gut wall cut-away: the earbud lies on the pink wall, its shell cracks, the little battery glows red, sizzle wisps, a dark burn spot grows
// Plate-px FX: bud (a white earbud at an ear point), notes (rising music notes), beeps (pulsing rings from a point, e.g. his belly), spark (a ding sparkle)
import { INK, cl, ss, lerp, fr } from './boards.js';
import { fitText } from './short.js';   // W3a 12-18: labels on the phone board
const { sin, cos, max, min, PI, abs, hypot } = Math;

// ---------- plate FX ----------
// a white earbud at E (the ear point), facing s (+1 right / -1 left), size r = head radius; k = how far in (1 = seated in the ear)
export function bud(g, E, r, s = 1, a = 1) { g.save(); g.globalAlpha = a; g.fillStyle = INK; g.beginPath(); g.ellipse(E[0], E[1], 0.2 * r, 0.17 * r, 0, 0, 7); g.fill();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(E[0], E[1], 0.16 * r, 0.13 * r, 0, 0, 7); g.fill();
  g.strokeStyle = INK; g.lineWidth = 0.13 * r; g.lineCap = 'round'; g.beginPath(); g.moveTo(E[0], E[1] + 0.08 * r); g.lineTo(E[0] + s * 0.05 * r, E[1] + 0.42 * r); g.stroke();
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 0.08 * r; g.stroke(); g.fillStyle = '#BFC6D0'; g.beginPath(); g.arc(E[0] - s * 0.04 * r, E[1] - 0.02 * r, 0.05 * r, 0, 7); g.fill(); g.restore(); }
// rising music notes from (x, y): n notes, size r, u = time, a = alpha
export function notes(g, x, y, r, u, n = 4, a = 1, cols = ['#FFE14A', '#7FE3FF', '#FF8AC8']) { g.save(); for (let i = 0; i < n; i++) { const ph = fr(u * 0.7 + i / n), xx = x + (i % 2 ? 1 : -1) * 0.3 * r + 0.25 * r * sin(u * 3 + i * 2), yy = y - ph * 2.2 * r, s = 0.32 * r * (0.7 + 0.5 * sin(ph * PI));
  g.globalAlpha = a * min(1, 4 * ph) * (1 - ph); g.fillStyle = INK; g.beginPath(); g.ellipse(xx, yy, 0.62 * s, 0.46 * s, -0.4, 0, 7); g.fill(); g.fillStyle = cols[i % cols.length]; g.beginPath(); g.ellipse(xx, yy, 0.46 * s, 0.32 * s, -0.4, 0, 7); g.fill();
  g.strokeStyle = INK; g.lineWidth = 0.22 * s; g.beginPath(); g.moveTo(xx + 0.5 * s, yy); g.lineTo(xx + 0.5 * s, yy - 1.6 * s); g.lineTo(xx + 1.1 * s, yy - 1.2 * s); g.stroke(); } g.restore(); }
// pulsing beep rings from C (full circles growing and fading), r = head radius
export function beeps(g, C, r, u, a = 1) { if (a <= 0) return; g.save(); for (let i = 0; i < 3; i++) { const ph = fr(u * 2.2 + i / 3), R = (0.3 + 1.3 * ph) * r; g.globalAlpha = a * (1 - ph);
  g.strokeStyle = INK; g.lineWidth = 0.12 * r; g.beginPath(); g.arc(C[0], C[1], R, 0, 7); g.stroke(); g.strokeStyle = i % 2 ? '#FF5A5A' : '#FFE14A'; g.lineWidth = 0.07 * r; g.stroke(); }
  g.globalAlpha = a; g.fillStyle = '#FF5A5A'; g.beginPath(); g.arc(C[0], C[1], (0.1 + 0.04 * sin(u * 30)) * r, 0, 7); g.fill(); g.restore(); }
// a ding sparkle at (x, y), size r, k = 0..1 grow
export function spark(g, x, y, r, u, k = 1) { if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(u * 1.5); g.scale(k, k); g.fillStyle = INK;
  const star = (R, w) => { g.beginPath(); for (let i = 0; i < 8; i++) { const A = i * PI / 4, L = i % 2 ? w : R; g.lineTo(L * cos(A), L * sin(A)); } g.closePath(); g.fill(); };
  star(0.75 * r, 0.24 * r); g.fillStyle = '#FFE14A'; star(0.6 * r, 0.16 * r); g.restore(); }

// ---------- boards ----------
const bg = (g, c0, c1) => { const G = g.createRadialGradient(540, 900, 80, 540, 960, 1250); G.addColorStop(0, c0); G.addColorStop(1, c1); g.fillStyle = G; g.fillRect(0, 0, 1080, 1920); };
// the ear close-up on the pillow, the bud wobbling, notes popping out
export function earBoard(g, u, o = {}) { bg(g, '#9ED8FF', '#3C6FB8'); const cx = 540, cy = 980, sk = '#6B4430', skD = '#4A2C1E', wob = 0.06 * sin(u * 9) + 0.12 * ss(u / 1.4);
  g.save(); g.fillStyle = '#F4F7FF'; g.beginPath(); g.ellipse(540, 1560, 760, 380, 0, 0, 7); g.fill(); g.restore();   // pillow
  g.save(); g.translate(cx, cy); g.scale(1 + 0.03 * sin(u * 2), 1); g.fillStyle = INK; g.beginPath(); g.ellipse(0, 0, 330, 450, 0, 0, 7); g.fill(); g.fillStyle = sk; g.beginPath(); g.ellipse(0, 0, 315, 435, 0, 0, 7); g.fill();
  g.strokeStyle = skD; g.lineWidth = 38; g.lineCap = 'round'; g.beginPath(); g.arc(10, -40, 230, -2.6, 1.3); g.stroke(); g.fillStyle = skD; g.beginPath(); g.ellipse(-20, 40, 95, 115, 0, 0, 7); g.fill(); g.restore();
  g.save(); g.translate(cx - 20, cy + 30); g.rotate(wob); bud(g, [0, 0], 520, 1); g.restore();
  notes(g, cx + 40, cy - 120, 230, u, 5, 1); }
// the X-ray: a scan bar sweeps down; the earbud glows white inside the stomach; a red ring finds it
export function xrayBoard(g, u, o = {}) { bg(g, '#16325A', '#03060E'); const sc = cl(u / 1.0), Y = lerp(260, 1700, ss(sc)), C = [600, 1120], line = (w, c, a) => { g.strokeStyle = c; g.lineWidth = w; g.globalAlpha = a; };
  g.save(); g.beginPath(); g.rect(0, 0, 1080, Y); g.clip(); g.lineCap = 'round';
  line(46, '#DCEBFF', 0.85); g.beginPath(); g.moveTo(540, 300); g.lineTo(540, 1800); g.stroke();   // spine
  for (let i = 0; i < 7; i++) { const y = 470 + i * 105, wd = 300 + 30 * min(i, 4); line(26, '#DCEBFF', 0.75); g.beginPath(); g.ellipse(540, y, wd, 120, 0, PI * 0.1, PI * 0.9); g.stroke(); }   // ribs
  line(14, '#9CC6FF', 0.6); g.beginPath(); g.ellipse(C[0], C[1], 230, 160, -0.35, 0, 7); g.stroke();   // stomach
  g.globalAlpha = 1; g.translate(C[0], C[1]); g.rotate(-0.6); g.fillStyle = 'rgba(255,255,255,0.95)'; g.beginPath(); g.ellipse(0, 0, 70, 60, 0, 0, 7); g.fill(); g.beginPath(); g.roundRect(-22, 30, 44, 150, 22); g.fill();
  g.fillStyle = '#5A6A80'; g.beginPath(); g.roundRect(-14, 90, 28, 60, 8); g.fill(); g.restore();
  g.save(); g.globalAlpha = 0.9; g.fillStyle = '#7FE3FF'; g.fillRect(0, Y - 6, 1080, 12); g.globalAlpha = 0.25; g.fillRect(0, Y - 40, 1080, 34); g.restore();
  const k = ss((u - 1.05) / 0.25); if (k > 0) { g.save(); g.globalAlpha = k; g.strokeStyle = INK; g.lineWidth = 26; const R = 190 + 14 * sin(u * 10); g.beginPath(); g.arc(C[0], C[1] + 40, R, 0, 7); g.stroke(); g.strokeStyle = '#FF3B3B'; g.lineWidth = 16; g.stroke(); g.restore(); } }
// the gut wall: the earbud's shell cracks, the battery glows red, wisps rise, a dark burn spot grows on the wall
export function gutBoard(g, u, o = {}) { bg(g, '#F59AA6', '#A8344A'); const C = [540, 1040], hot = ss((u - 0.35) / 0.8), pu = 0.5 + 0.5 * sin(u * 12);
  g.save(); g.fillStyle = '#C2485E'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(120 + i * 110, 1480 + 30 * sin(i * 1.7 + u * 1.5), 90, 60, 0, 0, 7); g.fill(); } g.fillStyle = '#D9586E'; g.fillRect(0, 1500, 1080, 420); g.restore();   // the wall
  g.save(); g.globalAlpha = 0.85 * hot; g.fillStyle = '#3A0E12'; g.beginPath(); g.ellipse(C[0], 1500, 80 + 220 * hot, 30 + 60 * hot, 0, 0, 7); g.fill(); g.restore();   // the burn spot
  g.save(); g.translate(C[0] - 120, C[1] + 200); g.rotate(0.25 + 0.03 * sin(u * 20) * hot); g.fillStyle = INK; g.beginPath(); g.ellipse(0, 0, 150, 125, 0, 0, 7); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(0, 0, 132, 108, 0, 0, 7); g.fill();
  g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(-40, -100); g.lineTo(-5, -30); g.lineTo(-45, 20); g.lineTo(10, 95); g.globalAlpha = ss((u - 0.2) / 0.3); g.stroke(); g.restore();   // shell + crack
  const B = [C[0] + 80, C[1] + 330]; g.save(); g.shadowColor = '#FF2A1A'; g.shadowBlur = 90 * hot * (0.6 + 0.4 * pu); g.fillStyle = INK; g.beginPath(); g.roundRect(B[0] - 95, B[1] - 60, 190, 120, 30); g.fill();
  g.shadowBlur = 0; g.fillStyle = lerpC(hot * (0.7 + 0.3 * pu)); g.beginPath(); g.roundRect(B[0] - 80, B[1] - 46, 160, 92, 22); g.fill(); g.fillStyle = INK; g.fillRect(B[0] - 22, B[1] - 6, 44, 12); g.fillRect(B[0] - 6, B[1] - 22, 12, 44); g.restore();   // the battery (+)
  g.save(); g.lineCap = 'round'; for (let i = 0; i < 5; i++) { const ph = fr(u * 1.4 + i / 5), x = B[0] - 80 + i * 40 + 20 * sin(u * 4 + i), y = B[1] - 70 - ph * 420; g.globalAlpha = hot * (1 - ph) * 0.8; g.strokeStyle = '#F4F0F0'; g.lineWidth = 16;
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 30 * sin(u * 6 + i), y - 60, x, y - 120); g.stroke(); } g.restore(); }
const lerpC = (k) => { const a = [176, 184, 196], b = [255, 64, 32], c = a.map((v, i) => Math.round(lerp(v, b[i], cl(k)))); return `rgb(${c[0]},${c[1]},${c[2]})`; };

// ---------- W3a 12-18: props + the phone board ----------
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
// a phone (screen to us) centred at (x, y), height H, its screen lit with the bud app (k = 0..1 the play ring)
export function phone(g, x, y, H, u, k = 0) { const W = 0.5 * H; g.save(); g.translate(x, y); g.fillStyle = INK; rr(g, -W / 2 - 4, -H / 2 - 4, W + 8, H + 8, 0.12 * W); g.fill();
  g.fillStyle = '#7FE3FF'; rr(g, -W / 2 + 0.07 * W, -H / 2 + 0.06 * H, 0.86 * W, 0.88 * H, 0.08 * W); g.fill();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(0, -0.05 * H, 0.14 * W, 0.12 * W, 0, 0, 7); g.fill(); g.restore(); if (k > 0) beeps(g, [x, y - 0.05 * H], 0.35 * H, u, k); }
// an X-ray film held up (top-left corner at hand h), w wide: ribs + a white earbud blob in the belly
export function film(g, h, w, u, side = 1) { const H = 1.25 * w; g.save(); g.translate(side > 0 ? h[0] - 0.15 * w : h[0] - 0.85 * w, h[1] - 0.75 * H); g.rotate(-0.06 + 0.02 * sin(u * 2)); g.fillStyle = INK; rr(g, -6, -6, w + 12, H + 12, 10); g.fill();
  g.fillStyle = '#123056'; rr(g, 0, 0, w, H, 6); g.fill(); g.strokeStyle = 'rgba(220,235,255,0.8)'; g.lineWidth = 0.035 * w; g.lineCap = 'round'; g.beginPath(); g.moveTo(w / 2, 0.08 * H); g.lineTo(w / 2, 0.95 * H); g.stroke();
  for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(w / 2, 0.18 * H + i * 0.11 * H, 0.32 * w, 0.07 * H, 0, PI * 0.1, PI * 0.9); g.stroke(); }
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(0.6 * w, 0.78 * H, 0.08 * w, 0.065 * w, 0, 0, 7); g.fill(); g.restore(); }
// a little white medicine cup at the hand h, size s (px tall)
export function medCup(g, h, s) { g.save(); g.translate(h[0], h[1] - 0.35 * s); g.fillStyle = INK; g.beginPath(); g.moveTo(-0.45 * s - 5, -0.5 * s - 5); g.lineTo(0.45 * s + 5, -0.5 * s - 5); g.lineTo(0.33 * s + 4, 0.5 * s + 4); g.lineTo(-0.33 * s - 4, 0.5 * s + 4); g.closePath(); g.fill();
  g.fillStyle = '#F4F7FF'; g.beginPath(); g.moveTo(-0.45 * s, -0.5 * s); g.lineTo(0.45 * s, -0.5 * s); g.lineTo(0.33 * s, 0.5 * s); g.lineTo(-0.33 * s, 0.5 * s); g.closePath(); g.fill();
  g.fillStyle = '#FF8A3D'; g.fillRect(-0.38 * s, -0.25 * s, 0.76 * s, 0.25 * s); g.restore(); }
// belly rumble: wavy lines around C, size r, k = strength
export function rumble(g, C, r, u, k = 1) { if (k <= 0) return; g.save(); g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const R = (0.7 + 0.25 * i) * r, a0 = -0.5 + 0.2 * sin(u * 9 + i);
  g.globalAlpha = k * (0.9 - 0.2 * i); for (const [c, lw] of [[INK, 0.13 * r], ['#FFE14A', 0.07 * r]]) { g.strokeStyle = c; g.lineWidth = lw; for (const s of [-1, 1]) { g.beginPath(); for (let j = 0; j <= 8; j++) { const a = a0 + j * 0.12, rr2 = R + 0.06 * r * sin(j * 2.6 + u * 20); const x = C[0] + s * rr2 * cos(a), y = C[1] + rr2 * sin(a); j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } } } g.restore(); }
// the PHONE BOARD: a big phone on the couch cushions, the bud app; on o.tapAt the PLAY SOUND button is pressed (a thumb press ring), the bud icon rings
export function phoneBoard(g, u, o = {}) { bg(g, '#FF9F6A', '#B8366A'); const tap = o.tapAt ?? 0.6, k = ss((u - tap) / 0.15), cx = 540, cy = 980;
  g.save(); g.fillStyle = '#E2577A'; for (let i = 0; i < 3; i++) { rr(g, -60 + i * 400, 1500 + 20 * sin(i * 2 + u), 420, 520, 80); g.fill(); } g.restore();   // couch cushions
  g.save(); g.translate(cx, cy); g.rotate(-0.05 + 0.015 * sin(u * 2.4)); g.scale(1 + 0.02 * u, 1 + 0.02 * u);
  g.fillStyle = 'rgba(0,0,0,0.25)'; rr(g, -300, -560, 620, 1150, 70); g.fill(); g.fillStyle = INK; rr(g, -320, -600, 640, 1180, 70); g.fill(); g.fillStyle = '#1B2333'; rr(g, -296, -576, 592, 1132, 52); g.fill();
  g.fillStyle = '#F4F7FF'; rr(g, -270, -540, 540, 1060, 34); g.fill();
  fitText(g, 'FIND MY BUDS', 0, -440, 440, 80, { col: '#1B2333' });
  g.save(); g.translate(-90, -170); bud(g, [0, 0], 260, 1); g.restore(); g.save(); g.translate(110, -170); g.globalAlpha = 0.35; bud(g, [0, 0], 260, -1); g.restore();
  fitText(g, 'LEFT BUD MISSING', 0, 40, 440, 64, { col: '#E8364A' });
  const press = k * (1 - ss((u - tap - 0.25) / 0.2)); g.fillStyle = INK; rr(g, -220, 200, 440, 150, 75); g.fill(); g.fillStyle = k > 0 ? '#2FBF71' : '#3C8CE0'; rr(g, -210 + 8 * press, 210 + 8 * press, 420 - 16 * press, 130 - 16 * press, 65); g.fill();
  fitText(g, 'PLAY SOUND', 0, 275, 340, 70, { col: '#FFFFFF' });
  g.restore(); if (k > 0) beeps(g, [cx - 90, cy - 170], 420, u - tap, k); }
// W3a 12-18: earSide = the SIDE OF HIS HEAD on the pillow at night (curly hair, cheek, a real ear shape), the bud seated in the ear, notes popping (the old earBoard read as a brown egg)
export function earSide(g, u, o = {}) { const G = g.createLinearGradient(0, 0, 0, 1920); G.addColorStop(0, '#1E2A6E'); G.addColorStop(1, '#0E1440'); g.fillStyle = G; g.fillRect(0, 0, 1080, 1920);
  const sk = '#5E3B27', skL = '#7A4E35', skD = '#3E2518', z = 1 + 0.04 * ss(u / 1.5), br = 6 * sin(u * 2.2);
  g.save(); g.fillStyle = '#E8EEFF'; g.beginPath(); g.ellipse(540, 1700 + br, 900, 420, -0.08, 0, 7); g.fill(); g.fillStyle = '#C9D4F4'; g.beginPath(); g.ellipse(540, 1760 + br, 860, 300, -0.08, 0, 7); g.fill(); g.restore();   // pillow
  g.save(); g.translate(540, 960 + br); g.scale(z, z); g.translate(-540, -960);
  g.fillStyle = INK; g.beginPath(); g.ellipse(560, 900, 650, 700, 0.15, 0, 7); g.fill(); g.fillStyle = sk; g.beginPath(); g.ellipse(560, 900, 630, 680, 0.15, 0, 7); g.fill();   // the side of the head
  g.fillStyle = skL; g.beginPath(); g.ellipse(900, 1060, 220, 300, 0.2, 0, 7); g.fill();   // the cheek light
  g.fillStyle = '#1A1412'; g.beginPath(); g.moveTo(-60, 1100); g.lineTo(-60, 200); g.lineTo(1140, 120); g.lineTo(1140, 420);   // curly hair over the top + back
  for (let i = 0; i <= 14; i++) { const x = 1140 - i * 86, y = 430 + 40 * sin(i * 1.3) + (i > 8 ? (i - 8) * 70 : 0); g.quadraticCurveTo(x + 43, y + 70, x - 43, y); } g.lineTo(-60, 1100); g.closePath(); g.fill();
  g.fillStyle = '#2E2420'; for (let i = 0; i < 26; i++) { const x = 40 + (i * 157) % 1060, y = 220 + ((i * 97) % 6) * 60; g.beginPath(); g.arc(x, y, 26, 0, 7); g.fill(); }
  // the ear (the face is to the right): outer rim, the inner fold, the bowl, the lobe
  const E = [470, 1000]; g.save(); g.translate(E[0], E[1]); g.rotate(0.12);
  g.fillStyle = INK; g.beginPath(); g.moveTo(40, -250); g.bezierCurveTo(-200, -270, -230, 60, -110, 170); g.bezierCurveTo(-60, 230, -20, 300, 40, 290); g.bezierCurveTo(110, 280, 110, 200, 80, 140); g.bezierCurveTo(140, 60, 180, -210, 40, -250); g.closePath(); g.fill();
  g.fillStyle = skL; g.beginPath(); g.moveTo(40, -232); g.bezierCurveTo(-180, -250, -208, 60, -96, 160); g.bezierCurveTo(-48, 214, -16, 278, 40, 272); g.bezierCurveTo(92, 262, 92, 196, 64, 140); g.bezierCurveTo(122, 60, 160, -196, 40, -232); g.closePath(); g.fill();
  g.strokeStyle = skD; g.lineWidth = 26; g.lineCap = 'round'; g.beginPath(); g.moveTo(60, -170); g.bezierCurveTo(-120, -190, -150, 40, -70, 120); g.stroke();   // the inner fold
  g.fillStyle = skD; g.beginPath(); g.ellipse(10, 20, 80, 100, 0.2, 0, 7); g.fill(); g.restore();   // the bowl
  const wob = 0.05 * sin(u * 9); g.save(); g.translate(E[0] + 12, E[1] + 26); g.rotate(wob); bud(g, [0, 0], 300, 1); g.restore();
  g.restore(); notes(g, 640, 760, 260, u, 5, 1); }
