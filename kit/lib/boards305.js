// kit/lib/boards305.js (W7d 12-20): s305 "What If You Were Thirsty All the Time" boards + prop art + zoom-ring art. Boards 1080x1920, u = s since the board started.
// Cartoon level: no faces on objects, no flashing (soft pulses only). Facts (v3\s305-always-thirsty\facts.md): without insulin, sugar stays in the blood, he is thirsty, pees a lot, loses weight.
//   glassesBoard  six tall glasses of water drain and refill one after another, a pile of empty glasses grows (glass after glass, never enough)
//   insulinBoard  the pancreas gets a red X (no insulin), sugar cubes pile up in the blood vessel, the locked cells can't take them in
//   props: bottleArt (a huge water bottle), popcornArt (a big popcorn bowl), meterArt (a small blood sugar meter); ring: ringTrips (BATHROOM TRIPS 0)
import { INK, cl, ss, lerp, grain, vig, rad, lin, rnd } from './boards.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs } = Math;
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const bgf = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1350, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };

// ---------- 1. glassesBoard: tall glasses of water, each drains in turn (a straw dips), the empties pile up ----------
export function glassesBoard(g, u) { bgf(g, '#5CC6E8', '#16508A', 540, 700);
  g.fillStyle = INK; g.fillRect(0, 1500, 1080, 10); g.fillStyle = '#C79A62'; g.fillRect(0, 1510, 1080, 410);   // the table
  const N = 6, W = 250, H = 460;
  for (let i = 0; i < N; i++) { const col = i % 3, row = (i / 3) | 0, x = 150 + col * 300, y = 520 + row * 560, t0 = 0.2 + i * 0.28, drain = ss((u - t0) / 0.5), fill = ss((u - t0 + 0.55) / 0.3), lev = fill * (1 - drain), k = ss((u - i * 0.1) / 0.3);
    if (k <= 0) continue; g.save(); g.translate(x + W / 2, y + H); g.scale(k, k); g.translate(-W / 2, -H);
    g.fillStyle = INK; g.beginPath(); g.moveTo(-8, -8); g.lineTo(W + 8, -8); g.lineTo(W - 28, H + 8); g.lineTo(28, H + 8); g.closePath(); g.fill();
    g.fillStyle = '#E8F6FF'; g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 0); g.lineTo(W - 34, H); g.lineTo(34, H); g.closePath(); g.fill();
    const wy = H * (1 - 0.88 * lev); g.save(); g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 0); g.lineTo(W - 34, H); g.lineTo(34, H); g.closePath(); g.clip(); g.fillStyle = '#2E8FE0'; g.fillRect(-10, wy, W + 20, H); g.fillStyle = '#7CC4F6'; g.fillRect(-10, wy, W + 20, 18); g.restore();
    g.fillStyle = 'rgba(255,255,255,0.55)'; rr(g, 50, 30, 26, H - 90, 12); g.fill();
    g.restore(); }
  // the pile of empties grows at the bottom edge
  const n = Math.floor(cl((u - 0.5) / 1.6) * 7); for (let i = 0; i < n; i++) { const x = 90 + i * 140 + 20 * sin(i * 3), y = 1690 + 30 * sin(i * 2.1); g.save(); g.translate(x, y); g.rotate(0.35 * sin(i * 5.3)); g.fillStyle = INK; rr(g, -50, -90, 100, 180, 14); g.fill(); g.fillStyle = '#DDF0FA'; rr(g, -42, -82, 84, 164, 10); g.fill(); g.fillStyle = '#7CC4F6'; g.fillRect(-42, 66, 84, 16); g.restore(); }
  vig(g, 0.3, 540, 900); grain(g, u); }

// ---------- 2. insulinBoard: pancreas + red X, a vessel with sugar piling up, locked cells ----------
export function insulinBoard(g, u) { bgf(g, '#3A2A6A', '#120A2A', 540, 760);
  // the pancreas (a warm, lumpy organ)
  const px = 540, py = 430; g.save(); g.translate(px, py); g.fillStyle = INK; g.beginPath(); g.moveTo(-330, 20); g.bezierCurveTo(-300, -120, -60, -150, 120, -110); g.bezierCurveTo(260, -80, 360, -20, 330, 80); g.bezierCurveTo(300, 150, 120, 120, -40, 120); g.bezierCurveTo(-200, 130, -340, 120, -330, 20); g.fill();
  g.translate(4, 4); g.scale(0.96, 0.9); g.fillStyle = '#F2A07A'; g.beginPath(); g.moveTo(-330, 20); g.bezierCurveTo(-300, -120, -60, -150, 120, -110); g.bezierCurveTo(260, -80, 360, -20, 330, 80); g.bezierCurveTo(300, 150, 120, 120, -40, 120); g.bezierCurveTo(-200, 130, -340, 120, -330, 20); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.35)'; ell(g, -90, -60, 120, 26, -0.1); g.fill(); g.restore();
  // the red X: "stopped making insulin"
  const kx = ss((u - 0.5) / 0.3); if (kx > 0) { g.save(); g.translate(px, py); g.scale(0.6 + 0.4 * kx, 0.6 + 0.4 * kx); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 62; g.beginPath(); g.moveTo(-170, -140); g.lineTo(170, 140); g.moveTo(170, -140); g.lineTo(-170, 140); g.stroke(); g.strokeStyle = '#E8473B'; g.lineWidth = 42; g.stroke(); g.restore(); }
  fitText(g, 'INSULIN: 0', 540, 690, 880, 120, { col: '#FFE9A8' });
  // the vessel (a red tube), sugar cubes piling up in it
  g.fillStyle = INK; rr(g, -40, 980, 1160, 300, 120); g.fill(); g.fillStyle = '#C92A3C'; rr(g, -28, 992, 1136, 276, 108); g.fill(); g.fillStyle = 'rgba(255,255,255,0.18)'; rr(g, 40, 1010, 1000, 60, 30); g.fill();
  const nc = Math.floor(cl((u - 0.2) / 1.7) * 14); for (let i = 0; i < nc; i++) { const col = i % 7, row = (i / 7) | 0, x = 130 + col * 135 + 12 * sin(i * 3.1), y = 1190 - row * 96 - 12 * (i % 2), k = ss((u - 0.2 - i * 0.12) / 0.2); g.save(); g.translate(x, y); g.rotate(0.3 * sin(i * 4.7)); g.scale(k, k); g.fillStyle = INK; rr(g, -50, -50, 100, 100, 12); g.fill(); g.fillStyle = '#FFFFFF'; rr(g, -42, -42, 84, 84, 8); g.fill(); g.fillStyle = '#DCE6F2'; rr(g, -42, 14, 84, 28, 8); g.fill(); g.restore(); }
  // the cells below: locked doors, the cubes can't get in
  for (let i = 0; i < 3; i++) { const x = 190 + i * 350; g.fillStyle = INK; rr(g, x - 130, 1380, 260, 330, 50); g.fill(); g.fillStyle = '#7A5CC8'; rr(g, x - 120, 1390, 240, 310, 42); g.fill();
    g.fillStyle = INK; rr(g, x - 40, 1520, 80, 70, 14); g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.beginPath(); g.arc(x, 1520, 30, PI, 0); g.stroke(); g.fillStyle = '#FFD24A'; rr(g, x - 32, 1528, 64, 54, 10); g.fill(); g.lineWidth = 9; g.strokeStyle = '#FFD24A'; g.beginPath(); g.arc(x, 1520, 28, PI, 0); g.stroke(); }
  vig(g, 0.32, 540, 1000); grain(g, u); }


// ---------- 3. movieBoard: a TV, a night-city movie, the progress bar fills all the way, THE END ----------
export function movieBoard(g, u) { bgf(g, '#4A3A8A', '#140E30', 540, 800);
  g.fillStyle = INK; rr(g, 70, 560, 940, 640, 50); g.fill(); g.fillStyle = '#2A2540'; rr(g, 86, 576, 908, 608, 40); g.fill();
  g.save(); rr(g, 110, 600, 860, 520, 24); g.clip(); g.fillStyle = lin(g, 0, 600, 0, 1120, [[0, '#1A2A6A'], [1, '#E8704A']]); g.fillRect(110, 600, 860, 520);
  for (let i = 0; i < 18; i++) { g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.arc(140 + rnd(i) * 800, 620 + rnd(i + 7) * 200, 3 + 3 * rnd(i + 3), 0, 7); g.fill(); }
  g.fillStyle = '#FFE9A8'; ell(g, 760, 720, 60, 60); g.fill();
  for (let i = 0; i < 9; i++) { const x = 110 + i * 100, h = 140 + 150 * rnd(i + 11); g.fillStyle = '#10142E'; g.fillRect(x, 1120 - h, 92, h); g.fillStyle = '#FFD24A'; for (let j = 0; j < 4; j++) g.fillRect(x + 14 + (j % 2) * 40, 1120 - h + 24 + ((j / 2) | 0) * 50, 18, 22); }
  const end = ss((u - 1.5) / 0.3); if (end > 0) { g.fillStyle = `rgba(10,8,24,${0.85 * end})`; g.fillRect(110, 600, 860, 520); fitText(g, 'THE END', 540, 860, 700, 150, { col: '#FFFFFF' }); }
  g.restore();
  const pr = ss(u / 1.7); g.fillStyle = INK; rr(g, 120, 1280, 840, 56, 28); g.fill(); g.fillStyle = '#6A6A86'; rr(g, 128, 1288, 824, 40, 20); g.fill(); g.fillStyle = '#E8473B'; rr(g, 128, 1288, max(40, 824 * pr), 40, 20); g.fill();
  fitText(g, '2 HR MOVIE', 540, 1460, 860, 110, { col: '#FFE9A8' });
  vig(g, 0.3, 540, 1000); grain(g, u); }

// ---------- prop art: horizontal, the top at +x (draw() rotates it upright); units are arbitrary, addProp scales to the real height ----------
export function bottleArt(g) { g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.8;
  g.fillStyle = '#9BDCF4'; g.beginPath(); g.moveTo(-8, -3.2); g.lineTo(4, -3.2); g.quadraticCurveTo(6.4, -3.2, 7.4, -1.4); g.lineTo(8.2, -1.2); g.lineTo(8.2, 1.2); g.lineTo(7.4, 1.4); g.quadraticCurveTo(6.4, 3.2, 4, 3.2); g.lineTo(-8, 3.2); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#2E8FE0'; g.fillRect(-7.4, -2.6, 10.4, 5.2); g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(-6.8, -2.2, 9.2, 0.9);
  g.fillStyle = '#E8473B'; g.beginPath(); g.roundRect(8.2, -1.5, 2.2, 3, 0.5); g.fill(); g.stroke(); }
export function popcornArt(g) { g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.7;
  g.fillStyle = '#FFF6D0'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(4.2 + 1.0 * (i % 2), -3.4 + i * 0.85, 1.35, 0, 7); g.fill(); g.stroke(); }
  g.fillStyle = '#E8473B'; g.beginPath(); g.moveTo(-5, -4); g.lineTo(3.8, -4.6); g.lineTo(3.8, 4.6); g.lineTo(-5, 4); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#FFFFFF'; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-5, -3 + i * 2); g.lineTo(3.8, -3.5 + i * 2.35); g.lineTo(3.8, -2.4 + i * 2.35); g.lineTo(-5, -2 + i * 2); g.closePath(); g.fill(); } }
export function meterArt(g) { g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.5;
  g.fillStyle = '#3A8FE0'; g.beginPath(); g.roundRect(-3, -1.8, 6, 3.6, 0.7); g.fill(); g.stroke();
  g.fillStyle = '#CFF0D8'; g.beginPath(); g.roundRect(-2.4, -1.3, 3.4, 2.6, 0.3); g.fill(); g.stroke(); g.fillStyle = INK; g.fillRect(-1.9, -0.7, 0.5, 1.4); g.fillRect(-1.1, -0.7, 0.5, 1.4); g.fillRect(-0.3, -0.7, 0.5, 1.4);
  g.fillStyle = '#F4F8FF'; g.fillRect(3, -0.6, 1.6, 1.2); g.strokeRect(3, -0.6, 1.6, 1.2); g.fillStyle = '#E8473B'; g.beginPath(); g.arc(3.6, 1.1, 0.35, 0, 7); g.fill(); }

// ---------- zoom-ring art (r = ring radius) ----------
export function ringTrips(g, r, t) { g.fillStyle = '#E8F4F8'; g.fillRect(-r, -r, 2 * r, 2 * r); g.fillStyle = INK; rr(g, -0.86 * r, -0.62 * r, 1.72 * r, 1.24 * r, 0.2 * r); g.fill(); g.fillStyle = '#FFF8E0'; rr(g, -0.8 * r, -0.56 * r, 1.6 * r, 1.12 * r, 0.16 * r); g.fill();
  fitText(g, 'BATHROOM', 0, -0.34 * r, 1.4 * r, 0.3 * r, { col: '#120e18' }); fitText(g, 'TRIPS', 0, -0.04 * r, 1.4 * r, 0.3 * r, { col: '#120e18' });
  g.fillStyle = '#2E8F4A'; g.font = `900 ${0.5 * r}px Arial Black, Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.save(); g.translate(0, 0.34 * r); const s = 1 + 0.05 * sin(t * 4); g.scale(s, s); g.fillText('0', 0, 0); g.restore(); }

export function ringMeter(g, r, t) { g.fillStyle = '#E8F4F8'; g.fillRect(-r, -r, 2 * r, 2 * r); g.fillStyle = INK; rr(g, -0.7 * r, -0.8 * r, 1.4 * r, 1.6 * r, 0.2 * r); g.fill(); g.fillStyle = '#3A8FE0'; rr(g, -0.64 * r, -0.74 * r, 1.28 * r, 1.48 * r, 0.16 * r); g.fill();
  g.fillStyle = '#CFF0D8'; rr(g, -0.5 * r, -0.62 * r, 1.0 * r, 0.62 * r, 0.1 * r); g.fill(); g.fillStyle = INK; g.font = `900 ${0.34 * r}px Arial Black, Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('OK', 0, -0.31 * r);
  const s = 1 + 0.06 * sin(t * 4); g.save(); g.translate(0, 0.38 * r); g.scale(s, s); g.fillStyle = INK; g.beginPath(); g.moveTo(0, -0.34 * r); g.bezierCurveTo(0.3 * r, 0.02 * r, 0.3 * r, 0.3 * r, 0, 0.3 * r); g.bezierCurveTo(-0.3 * r, 0.3 * r, -0.3 * r, 0.02 * r, 0, -0.34 * r); g.fill();
  g.fillStyle = '#E8473B'; g.beginPath(); g.moveTo(0, -0.28 * r); g.bezierCurveTo(0.24 * r, 0.03 * r, 0.24 * r, 0.24 * r, 0, 0.24 * r); g.bezierCurveTo(-0.24 * r, 0.24 * r, -0.24 * r, 0.03 * r, 0, -0.28 * r); g.fill(); g.restore(); }
