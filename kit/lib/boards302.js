// kit/lib/boards302.js (W6y 12-20): s302 "What If You Slept in Your Smartwatch" boards + wrist overlays + the held watch prop. Boards 1080x1920, u = s since the board started.
// NO flashing (soft glows <= 0.3 alpha swing, <= 1.5 Hz). No blood, no gore, no brand: a generic square watch.
// Facts (v3\s302-slept-in-his-smartwatch\facts.md): a recalled smartwatch model's battery could overheat and burn wrists (CPSC 2022).
//   batteryBoard  a cutaway of the watch: the battery pack goes green -> yellow -> red, heat waves rise, a thermometer climbs
//   wristBoard    the sleeping wrist on the sheet at night: the watch glows hotter, the skin under it flushes pink, Z's float up (he feels nothing)
//   blisterBoard  the wrist with the strap lifted away: a pale ring where the watch sat and a big blister dome under it
//   recallBoard   a news-style RECALLED card: a warning triangle, the generic watch with heat waves, a BURN HAZARD bar
//   overlays (plate px, follow the wrist joint): watchOn, glowOn (red heat + soft steam), bandageOn; scoreRing (the punchline ring); watch302 held prop
import { INK, cl, ss, lerp, grain, vig, rad, lin, shade, rnd } from './boards.js';
import { fitText } from './short.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI, hypot, atan2 } = Math;
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const bgf = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1350, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };
const HOT = (k) => { const a = [[70, 190, 90], [250, 200, 50], [235, 60, 40]], f = cl(k) * 2, i = min(1, Math.floor(f)), q = f - i, A = a[i], B = a[i + 1]; return `rgb(${Math.round(lerp(A[0], B[0], q))},${Math.round(lerp(A[1], B[1], q))},${Math.round(lerp(A[2], B[2], q))})`; };

// ---------- the held watch (S10: the watch he took off): a square face on a strap loop, upright ----------
addProp('watch302', 3.4, 'd', { rot: -PI / 2, use: [0, 0], band: 0, draw(g) {
  g.lineJoin = 'round'; g.lineWidth = 0.4; g.strokeStyle = '#120E18';
  g.beginPath(); g.ellipse(0, 0.2, 1.9, 2.3, 0, 0, 7); g.lineWidth = 1.5; g.strokeStyle = '#120E18'; g.stroke(); g.lineWidth = 0.9; g.strokeStyle = '#4A5160'; g.stroke();
  g.lineWidth = 0.4; g.strokeStyle = '#120E18'; g.beginPath(); g.roundRect(-1.5, -3.1, 3.0, 2.8, 0.6); g.fillStyle = '#1B1E26'; g.fill(); g.stroke();
  g.beginPath(); g.roundRect(-1.15, -2.8, 2.3, 2.2, 0.4); g.fillStyle = '#FF7A3D'; g.fill(); g.fillStyle = '#FFE9C8'; g.fillRect(-0.15, -2.4, 0.3, 1.0); g.fillRect(-0.15, -1.5, 0.8, 0.3); } });

// ---------- wrist overlays: W = wrist point, E = elbow point (world plate px), r = head radius ----------
const wr = (W, E) => { const a = atan2(W[1] - E[1], W[0] - E[0]); return { a, cx: lerp(W[0], E[0], 0.1), cy: lerp(W[1], E[1], 0.1) }; };
// the watch on the wrist: a strap across the forearm + a square face; hot = 0..1 turns the face orange then red
export function watchOn(g, W, E, r, t = 0, hot = 0) { const { a, cx, cy } = wr(W, E); g.save(); g.translate(cx, cy); g.rotate(a);   // +x along the forearm toward the hand
  const L = 0.26 * r, T = 0.4 * r;   // along the arm / across the arm
  g.fillStyle = INK; rr(g, -L * 0.62 - 0.04 * r, -T * 0.64 - 0.04 * r, L * 1.24 + 0.08 * r, T * 1.28 + 0.08 * r, 0.06 * r); g.fill(); g.fillStyle = '#343B4A'; rr(g, -L * 0.62, -T * 0.64, L * 1.24, T * 1.28, 0.05 * r); g.fill();
  g.fillStyle = INK; rr(g, -L * 0.8 - 0.035 * r, -T * 0.5 - 0.035 * r, L * 1.6 + 0.07 * r, T * 1.0 + 0.07 * r, 0.09 * r); g.fill();
  g.fillStyle = hot > 0.02 ? HOT(hot) : '#161922'; rr(g, -L * 0.8, -T * 0.5, L * 1.6, T * 1.0, 0.07 * r); g.fill();
  g.fillStyle = hot > 0.02 ? 'rgba(255,255,255,0.8)' : '#7FD8FF'; g.fillRect(-0.02 * r, -0.12 * r, 0.04 * r, 0.14 * r); g.fillRect(-0.02 * r, -0.02 * r, 0.1 * r, 0.04 * r);
  g.restore(); }
// a red heat glow around the wrist + two soft steam wisps (k = 0..1)
export function glowOn(g, W, E, r, t = 0, k = 1, steam = true) { if (k <= 0) return; const { cx, cy } = wr(W, E); g.save();
  const q = 0.5 + 0.5 * sin(t * 6), R = (0.75 + 0.1 * q) * r, gr = g.createRadialGradient(cx, cy, 0.05 * r, cx, cy, R); gr.addColorStop(0, `rgba(255,90,40,${0.55 * k})`); gr.addColorStop(1, 'rgba(255,90,40,0)'); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
  if (steam) { g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const ph = (t * 0.7 + i / 3) % 1, x0 = cx + (i - 1) * 0.28 * r; g.strokeStyle = `rgba(255,245,235,${0.55 * (1 - ph) * k})`; g.lineWidth = 0.07 * r; g.beginPath(); for (let s = 0; s <= 8; s++) { const yy = cy - 0.3 * r - ph * 1.1 * r - s * 0.1 * r; const xx = x0 + 0.1 * r * sin(s * 0.9 + t * 3 + i * 2); if (s) g.lineTo(xx, yy); else g.moveTo(xx, yy); } g.stroke(); } }
  g.restore(); }
// a gauze wrap on the wrist: a white pad across the forearm with two tape strips
export function bandageOn(g, W, E, r) { const { a, cx, cy } = wr(W, E); g.save(); g.translate(cx, cy); g.rotate(a); const L = 0.5 * r, T = 0.46 * r;
  g.fillStyle = INK; rr(g, -L / 2 - 0.04 * r, -T / 2 - 0.04 * r, L + 0.08 * r, T + 0.08 * r, 0.07 * r); g.fill(); g.fillStyle = '#F7F3EA'; rr(g, -L / 2, -T / 2, L, T, 0.06 * r); g.fill();
  g.fillStyle = '#FFFFFF'; rr(g, -L * 0.3, -T * 0.34, L * 0.6, T * 0.68, 0.04 * r); g.fill(); g.strokeStyle = 'rgba(190,160,120,0.6)'; g.lineWidth = 0.02 * r; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * L * 0.44, -T / 2 + 0.04 * r); g.lineTo(s * L * 0.44, T / 2 - 0.04 * r); g.stroke(); }
  g.restore(); }

// ---------- the punchline ring: the app's SLEEP SCORE 100 ----------
export function scoreRing(g, cx, cy, R, k, t = 0) { if (k <= 0) return; g.save(); g.translate(cx, cy); g.scale(k, k);
  g.beginPath(); g.arc(0, 0, R * 1.08, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(0, 0, R, 0, 7); g.fillStyle = '#1B2A5E'; g.fill();
  g.lineCap = 'round'; g.lineWidth = 0.1 * R; g.strokeStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.arc(0, 0, 0.82 * R, 0, 7); g.stroke(); g.strokeStyle = '#43E39A'; g.beginPath(); g.arc(0, 0, 0.82 * R, -PI / 2, -PI / 2 + 2 * PI * 0.999); g.stroke();
  fitText(g, '100', 0, -0.06 * R, 1.1 * R, 0.5 * R, { col: '#FFFFFF', stroke: [INK, 8] }); fitText(g, 'SLEEP SCORE', 0, 0.36 * R, 1.25 * R, 0.17 * R, { col: '#9FE8FF', stroke: [INK, 5] });
  g.save(); g.translate(0, 0.62 * R); g.fillStyle = INK; rr(g, -0.62 * R, -0.13 * R, 1.24 * R, 0.26 * R, 0.07 * R); g.fill(); g.fillStyle = '#FFD84A'; rr(g, -0.59 * R, -0.1 * R, 1.18 * R, 0.2 * R, 0.05 * R); g.fill(); fitText(g, 'BEST EVER', 0, 0, 1.08 * R, 0.15 * R, { col: INK }); g.restore();
  for (const s of [-1, 1]) { g.fillStyle = '#FFD84A'; g.strokeStyle = INK; g.lineWidth = 0.025 * R; g.beginPath(); for (let i = 0; i < 10; i++) { const an = -PI / 2 + i * PI / 5, rd = (i % 2 ? 0.07 : 0.17) * R * (1 + 0.1 * sin(t * 4 + s)); const x = s * 0.7 * R + cos(an) * rd, y = -0.62 * R + sin(an) * rd; if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.closePath(); g.fill(); g.stroke(); }
  g.restore(); }

// ---------- 1. batteryBoard: the watch cutaway, the battery heats up ----------
export function batteryBoard(g, u, o = {}) { const k = ss(u / 2.2);
  bgf(g, '#FFC27A', '#7A1A22', 540, 860); g.fillStyle = 'rgba(255,255,255,0.1)'; for (let i = 0; i < 5; i++) { ell(g, 120 + i * 210, 1750 + 30 * sin(i * 2.7), 110, 110); g.fill(); }
  const cx = 470, cy = 980;
  // the strap, top and bottom
  for (const s of [-1, 1]) { g.fillStyle = INK; rr(g, cx - 190, cy + s * 560 - (s < 0 ? 330 : -20) - 10, 380, 350, 60); g.fill(); g.fillStyle = '#4A5160'; rr(g, cx - 175, cy + s * 560 - (s < 0 ? 330 : -20), 350, 330, 50); g.fill(); }
  // the case
  g.fillStyle = INK; rr(g, cx - 370, cy - 400, 740, 800, 140); g.fill(); g.fillStyle = '#9AA3B2'; rr(g, cx - 350, cy - 380, 700, 760, 125); g.fill(); g.fillStyle = '#2B2F3A'; rr(g, cx - 310, cy - 340, 620, 680, 100); g.fill();
  // the battery pack inside: color by heat
  g.fillStyle = INK; rr(g, cx - 235, cy - 200, 470, 420, 40); g.fill(); g.fillStyle = HOT(k); rr(g, cx - 220, cy - 185, 440, 390, 30); g.fill();
  g.fillStyle = INK; rr(g, cx - 40, cy - 245, 80, 50, 12); g.fill(); g.fillStyle = '#E6EDF5'; rr(g, cx - 28, cy - 238, 56, 36, 8); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.28)'; for (let i = 0; i < 3; i++) { rr(g, cx - 190, cy - 150 + i * 120, 380, 80, 20); g.fill(); }
  g.fillStyle = 'rgba(255,255,255,0.35)'; rr(g, cx - 200, cy - 170, 90, 30, 14); g.fill();
  // heat waves rising from the case
  g.lineCap = 'round'; for (let i = 0; i < 4; i++) { const ph = (u * 0.6 + i / 4) % 1, x0 = cx - 240 + i * 160; g.strokeStyle = `rgba(255,${200 - 120 * k},70,${(0.15 + 0.7 * k) * (1 - ph)})`; g.lineWidth = 26; g.beginPath(); for (let s = 0; s <= 10; s++) { const yy = cy - 430 - ph * 300 - s * 24, xx = x0 + 22 * sin(s * 0.9 + u * 3 + i); if (s) g.lineTo(xx, yy); else g.moveTo(xx, yy); } g.stroke(); }
  // the thermometer on the right: the red climbs
  const tx = 930, ty = 1380; g.fillStyle = INK; rr(g, tx - 52, ty - 760, 104, 800, 52); g.fill(); g.beginPath(); g.arc(tx, ty + 40, 100, 0, 7); g.fill(); g.fillStyle = '#F4F0E6'; rr(g, tx - 38, ty - 745, 76, 770, 38); g.fill(); g.fillStyle = HOT(k); rr(g, tx - 38, ty - 740 * k - 20, 76, 740 * k + 60, 30); g.fill(); g.beginPath(); g.arc(tx, ty + 40, 84, 0, 7); g.fill();
  g.strokeStyle = INK; g.lineWidth = 8; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(tx + 52, ty - 700 + i * 120); g.lineTo(tx + 96, ty - 700 + i * 120); g.stroke(); }
  vig(g, 0.34, 520, 1300); grain(g, u); }

// ---------- 2. wristBoard: night, the sleeping wrist, the watch glows, he feels nothing ----------
export function wristBoard(g, u, o = {}) { const sk = o.skin || '#E0A47A', k = ss(u / 1.4);
  bgf(g, '#5A5AB0', '#12123A', 540, 700);
  g.fillStyle = '#F6E7A8'; g.beginPath(); g.arc(860, 330, 120, 0, 7); g.fill(); g.fillStyle = '#12123A'; g.beginPath(); g.arc(905, 300, 112, 0, 7); g.fill();   // a crescent moon
  for (let i = 0; i < 5; i++) { fitText(g, 'Z', 190 + i * 130, 560 - i * 70 - 22 * ((u * 1.2 + i * 0.2) % 1), 90 + 22 * i, 100 + 22 * i, { col: '#CFE3FF', stroke: [INK, 6] }); }
  // the sheet + the arm lying across it
  g.fillStyle = INK; rr(g, -20, 1010, 1120, 930, 0); g.fill(); g.fillStyle = '#6E8FD8'; g.fillRect(0, 1030, 1080, 900); g.fillStyle = 'rgba(0,0,0,0.12)'; for (let i = 0; i < 4; i++) { g.fillRect(0, 1250 + i * 150, 1080, 8); }
  const ay = 1010; g.fillStyle = INK; rr(g, -30, ay - 205, 900, 410, 200); g.fill(); g.fillStyle = sk; rr(g, -20, ay - 195, 880, 390, 195); g.fill();
  g.fillStyle = 'rgba(255,90,90,' + (0.5 * k) + ')'; ell(g, 560, ay, 150, 215); g.fill();
  g.fillStyle = INK; ell(g, 930, ay + 20, 170, 150, 0.1); g.fill(); g.fillStyle = sk; ell(g, 930, ay + 20, 158, 138, 0.1); g.fill();   // the relaxed hand
  g.strokeStyle = INK; g.lineWidth = 10; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(880 + i * 40, ay + 70); g.lineTo(900 + i * 40, ay + 130); g.stroke(); }
  // the watch on the wrist, glowing hotter
  g.fillStyle = INK; rr(g, 470, ay - 235, 190, 470, 30); g.fill(); g.fillStyle = '#343B4A'; rr(g, 482, ay - 223, 166, 446, 22); g.fill();
  g.fillStyle = INK; rr(g, 440, ay - 130, 250, 260, 50); g.fill(); g.fillStyle = HOT(0.4 + 0.6 * k); rr(g, 454, ay - 116, 222, 232, 40); g.fill(); g.fillStyle = 'rgba(255,255,255,0.8)'; g.fillRect(556, ay - 70, 12, 70); g.fillRect(556, ay - 12, 60, 12);
  { const q = 0.5 + 0.5 * sin(u * 6), R = 360 + 30 * q, gr = g.createRadialGradient(565, ay, 40, 565, ay, R); gr.addColorStop(0, `rgba(255,110,50,${0.45 * k})`); gr.addColorStop(1, 'rgba(255,110,50,0)'); g.fillStyle = gr; g.beginPath(); g.arc(565, ay, R, 0, 7); g.fill(); }
  g.lineCap = 'round'; for (let i = 0; i < 4; i++) { const ph = (u * 0.7 + i / 4) % 1, x0 = 470 + i * 62; g.strokeStyle = `rgba(255,235,215,${0.55 * k * (1 - ph)})`; g.lineWidth = 20; g.beginPath(); for (let s = 0; s <= 8; s++) { const yy = ay - 260 - ph * 260 - s * 24, xx = x0 + 16 * sin(s * 0.9 + u * 3 + i); if (s) g.lineTo(xx, yy); else g.moveTo(xx, yy); } g.stroke(); }
  vig(g, 0.4, 520, 1300); grain(g, u); }

// ---------- 3. blisterBoard: the strap is lifted away, a big blister under it ----------
export function blisterBoard(g, u, o = {}) { const sk = o.skin || '#E0A47A', k = ss(u / 0.7);
  bgf(g, '#FFE3C2', '#D86A5A', 540, 800);
  const ay = 1000; g.fillStyle = INK; rr(g, -30, ay - 300, 1140, 600, 250); g.fill(); g.fillStyle = sk; rr(g, -20, ay - 290, 1120, 580, 245); g.fill();
  // a red ring where the strap sat, and the pale line of the strap edge
  g.strokeStyle = 'rgba(220,70,70,0.55)'; g.lineWidth = 70; g.beginPath(); g.ellipse(540, ay, 150, 285, 0, 0, 7); g.stroke();
  g.fillStyle = 'rgba(235,90,90,0.35)'; ell(g, 540, ay, 210, 285); g.fill();
  // the blister dome
  const R = (40 + 150 * k) * (1 + 0.025 * sin(u * 5)); g.fillStyle = INK; ell(g, 540, ay, R + 14, R * 0.86 + 14); g.fill(); g.fillStyle = '#F7DDB0'; ell(g, 540, ay, R, R * 0.86); g.fill(); g.fillStyle = '#FFF4DA'; ell(g, 505, ay - 0.2 * R, 0.62 * R, 0.4 * R); g.fill(); g.fillStyle = 'rgba(255,255,255,0.8)'; ell(g, 470, ay - 0.36 * R, 0.2 * R, 0.1 * R, -0.5); g.fill();
  // the watch, lifted away, upper right (strap open)
  g.save(); g.translate(850, 380); g.rotate(0.35); g.fillStyle = INK; rr(g, -95, -250, 190, 500, 40); g.fill(); g.fillStyle = '#343B4A'; rr(g, -82, -237, 164, 474, 30); g.fill(); g.fillStyle = INK; rr(g, -130, -120, 260, 240, 50); g.fill(); g.fillStyle = '#FF8A4D'; rr(g, -116, -106, 232, 212, 40); g.fill(); g.fillStyle = 'rgba(255,255,255,0.85)'; g.fillRect(-6, -60, 12, 64); g.fillRect(-6, -6, 56, 12); g.restore();
  vig(g, 0.34, 520, 1300); grain(g, u); }

// ---------- 4. recallBoard: a news-style RECALLED card ----------
export function recallBoard(g, u, o = {}) { const k = ss(u / 0.5);
  bgf(g, '#E04040', '#4A0A12', 540, 800); g.fillStyle = 'rgba(255,255,255,0.08)'; for (let i = 0; i < 6; i++) { g.save(); g.translate(180 + i * 160, 1500); g.rotate(-0.4); g.fillRect(-14, -400, 28, 800); g.restore(); }
  g.save(); g.translate(0, 220 * (1 - k)); g.globalAlpha = k;
  g.fillStyle = INK; rr(g, 100, 380, 880, 980, 50); g.fill(); g.fillStyle = '#FFFFFF'; rr(g, 116, 396, 848, 948, 38); g.fill();
  g.fillStyle = INK; rr(g, 116, 396, 848, 260, 38); g.fill(); g.fillStyle = '#F2C21A'; rr(g, 128, 408, 824, 236, 30); g.fill(); fitText(g, 'RECALLED', 540, 526, 760, 150, { col: '#B5121B', stroke: [INK, 8] });
  // the warning triangle
  g.fillStyle = INK; g.beginPath(); g.moveTo(300, 740); g.lineTo(470, 1060); g.lineTo(130, 1060); g.closePath(); g.fill(); g.fillStyle = '#F2C21A'; g.beginPath(); g.moveTo(300, 780); g.lineTo(430, 1036); g.lineTo(170, 1036); g.closePath(); g.fill(); g.fillStyle = INK; rr(g, 286, 850, 28, 110, 12); g.fill(); g.beginPath(); g.arc(300, 1000, 17, 0, 7); g.fill();
  // the generic watch with heat waves
  const wx = 740, wy = 930; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const ph = (u * 0.6 + i / 3) % 1; g.strokeStyle = `rgba(235,80,50,${0.7 * (1 - ph)})`; g.lineWidth = 18; g.beginPath(); for (let s = 0; s <= 8; s++) { const yy = wy - 170 - ph * 130 - s * 16, xx = wx - 70 + i * 70 + 14 * sin(s * 0.9 + u * 3 + i); if (s) g.lineTo(xx, yy); else g.moveTo(xx, yy); } g.stroke(); }
  g.fillStyle = INK; rr(g, wx - 70, wy - 230, 140, 460, 34); g.fill(); g.fillStyle = '#4A5160'; rr(g, wx - 58, wy - 218, 116, 436, 26); g.fill(); g.fillStyle = INK; rr(g, wx - 120, wy - 110, 240, 220, 46); g.fill(); g.fillStyle = '#FF7A3D'; rr(g, wx - 106, wy - 96, 212, 192, 36); g.fill(); g.fillStyle = 'rgba(255,255,255,0.85)'; g.fillRect(wx - 6, wy - 56, 12, 58); g.fillRect(wx - 6, wy - 6, 50, 12);
  // the ticker bar
  g.fillStyle = INK; rr(g, 150, 1090, 780, 210, 30); g.fill(); g.fillStyle = '#B5121B'; rr(g, 162, 1102, 756, 186, 22); g.fill(); fitText(g, 'BURN HAZARD', 540, 1195, 700, 100, { col: '#FFFFFF', stroke: [INK, 7] });
  g.restore(); vig(g, 0.34, 520, 1300); grain(g, u); }

// ---------- 5. sleepBoard: the watch counts his sleep (a moon on the watch face, a sleep-stage chart drawing itself) ----------
export function sleepBoard(g, u, o = {}) { const k = ss(u / 0.4), dr = cl(u / 1.2);
  bgf(g, '#4A58B8', '#10143A', 540, 700); for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(255,255,255,${0.35 + 0.3 * sin(u * 3 + i)})`; g.beginPath(); g.arc(70 + rnd(i + 5) * 940, 80 + rnd(i + 41) * 600, 4 + 4 * rnd(i + 9), 0, 7); g.fill(); }
  g.save(); g.translate(540, 560 + 40 * (1 - k)); g.globalAlpha = k;
  g.fillStyle = INK; rr(g, -330, -330, 660, 660, 130); g.fill(); g.fillStyle = '#8D96A8'; rr(g, -312, -312, 624, 624, 116); g.fill(); g.fillStyle = INK; rr(g, -268, -268, 536, 536, 92); g.fill(); g.fillStyle = '#0E1330'; rr(g, -254, -254, 508, 508, 82); g.fill();
  g.fillStyle = '#F6E7A8'; g.beginPath(); g.arc(-40, -30, 120, 0, 7); g.fill(); g.fillStyle = '#0E1330'; g.beginPath(); g.arc(10, -60, 112, 0, 7); g.fill();
  for (let i = 0; i < 3; i++) fitText(g, 'Z', 100 + i * 60, -120 - i * 40, 50 + 16 * i, 56 + 16 * i, { col: '#CFE3FF', stroke: [INK, 5] });
  g.restore();
  // the sleep-stage chart: a step line that goes deep and stays there
  g.save(); g.translate(0, -170);
  g.fillStyle = INK; rr(g, 70, 1000, 940, 640, 50); g.fill(); g.fillStyle = '#1B2257'; rr(g, 84, 1014, 912, 612, 40); g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.14)'; g.lineWidth = 6; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(130, 1100 + i * 140); g.lineTo(950, 1100 + i * 140); g.stroke(); }
  const pts = [[130, 1100], [260, 1100], [260, 1380], [420, 1380], [420, 1240], [520, 1240], [520, 1520], [760, 1520], [760, 1380], [950, 1380]]; let len = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const l = hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); len += l; }
  g.lineWidth = 26; g.lineCap = 'round'; g.lineJoin = 'round'; for (const [w, col] of [[40, INK], [22, '#43E39A']]) { g.lineWidth = w; g.strokeStyle = col; g.beginPath(); g.moveTo(...pts[0]); let rem = dr * len; for (let i = 1; i < pts.length && rem > 0; i++) { const f = min(1, rem / seg[i - 1]); g.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f); rem -= seg[i - 1]; } g.stroke(); }
  g.restore(); vig(g, 0.36, 520, 1300); grain(g, u); }
