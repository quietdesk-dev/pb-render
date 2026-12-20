// kit/lib/boards298.js (W6w 12-20): s298 "What If You Warmed Up Your Car in the Snow" boards + overlays + zoom-ring art. Boards 1080x1920, u = s since the board started.
// Cartoon level: no gore, NO faces on objects, NO flashing (soft pulses only). The danger is outdoors in snow (the voiced script: snow piled over the tailpipe), not a garage.
// Facts (v3\s298-warmed-up-his-car\facts.md): snow blocking the tailpipe lets carbon monoxide (no smell, no color) leak into the cabin: headache, sleepiness; oxygen treats it.
//   tailBoard  the car's rear, the tailpipe buried in a snow pile, grey exhaust piles up and curls back toward the cabin
//   ventBoard  a dashboard vent, grey wisps drift out; "no smell, no color" icons
//   dragBoard  silhouettes: the dad drags the limp son out through the snow (no faces)
//   phoneBoard a hand holds a phone, an unread-message badge glows (text hidden)
//   overlays: oxMask (oxygen mask over mouth + nose only), wisps (car), flakes; zoom ring: ringText (the message), ringClock (hours)
import { INK, cl, ss, lerp, grain, vig, rad, lin, shade, rnd } from './boards.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs, hypot } = Math;
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const bgf = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1350, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };
const stroke = (g, x0, y0, x1, y1, w, col, o = 8) => { g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = w + o; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
const SNOW = '#F4F8FF', SNOW2 = '#C9DAF2', CAR = '#2A6FD8';
const flakesBg = (g, u, n = 46, a = 0.8) => { g.save(); for (let i = 0; i < n; i++) { const x = (rnd(i * 3 + 1) * 1200 + u * (30 + 40 * rnd(i))) % 1100 - 10, y = (rnd(i * 5 + 2) * 2000 + u * (120 + 120 * rnd(i + 9))) % 1960 - 20, r = 4 + 7 * rnd(i * 7 + 3); g.fillStyle = `rgba(255,255,255,${a * (0.5 + 0.5 * rnd(i + 4))})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.restore(); };
const puff = (g, x, y, r, a) => { g.fillStyle = `rgba(150,152,160,${a})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = `rgba(190,192,200,${a * 0.7})`; g.beginPath(); g.arc(x - r * 0.25, y - r * 0.25, r * 0.6, 0, 7); g.fill(); };

// ---------- 1. tailBoard: the car's rear (side view), the tailpipe buried in a snow pile, grey exhaust builds up and curls back under the car toward the cabin ----------
export function tailBoard(g, u) { bgf(g, '#B6D4F5', '#2E4A8A', 540, 600); g.fillStyle = SNOW; g.fillRect(0, 1380, 1080, 540); g.fillStyle = INK; g.fillRect(0, 1374, 1080, 8);
  // the car (side view, left part), bumper at x 640
  g.fillStyle = INK; rr(g, -40, 1000, 700, 330, 70); g.fill(); g.fillStyle = CAR; rr(g, -32, 1008, 684, 314, 64); g.fill();
  g.fillStyle = INK; rr(g, 60, 780, 430, 240, 70); g.fill(); g.fillStyle = '#8FC6F0'; rr(g, 70, 790, 410, 220, 62); g.fill(); g.fillStyle = 'rgba(255,255,255,0.4)'; rr(g, 90, 805, 120, 190, 50); g.fill();
  g.fillStyle = INK; ell(g, 380, 1320, 105, 105); g.fill(); g.fillStyle = '#3A3F52'; ell(g, 380, 1320, 84, 84); g.fill(); g.fillStyle = '#C9D2DC'; ell(g, 380, 1320, 36, 36); g.fill();
  g.fillStyle = '#E8473B'; rr(g, 610, 1030, 40, 70, 12); g.fill();   // tail light
  // the tailpipe sticks out under the bumper, buried in a mound of snow
  stroke(g, 600, 1290, 760, 1290, 34, '#9AA3B0'); const mound = (x0, w, h) => { g.beginPath(); g.moveTo(x0, 1390); g.bezierCurveTo(x0 + w * 0.1, 1390 - h * 1.1, x0 + w * 0.9, 1390 - h * 1.1, x0 + w, 1390); g.closePath(); };
  mound(640, 440, 330); g.fillStyle = INK; g.fill(); g.save(); g.translate(5, 6); mound(650, 420, 310); g.fillStyle = SNOW; g.fill(); g.fillStyle = SNOW2; g.beginPath(); g.ellipse(840, 1330, 130, 36, 0, 0, 7); g.fill(); g.restore();
  // exhaust: puffs go out, hit the snow, and pile up back toward the car, then climb along the car's side toward the cabin
  const k = ss(u / 1.6); for (let i = 0; i < 14; i++) { const ph = (u * 0.9 + i / 14) % 1, a = (0.55 - 0.4 * ph) * (0.4 + 0.6 * k); const t = i / 14; const x = lerp(700, 520, ph) - 120 * sin(ph * 3), y = lerp(1300, 1060, ph) - 60 * ph; puff(g, x, y - 80 * ph, 26 + 30 * ph, a); }
  for (let i = 0; i < 8; i++) { const ph = (u * 0.7 + i / 8) % 1, a = 0.5 * k * (1 - ph); puff(g, lerp(560, 330, ph), lerp(1050, 880, ph), 20 + 20 * ph, a); }
  flakesBg(g, u, 40, 0.75); vig(g, 0.3, 540, 1000); grain(g, u); }

// ---------- 2. ventBoard: a dashboard vent, grey wisps drift out; "no smell, no color" icons (a nose and a paint drop, each crossed out) ----------
export function ventBoard(g, u) { bgf(g, '#3A4A7A', '#10162E', 540, 700);
  g.fillStyle = INK; rr(g, 200, 520, 680, 330, 60); g.fill(); g.fillStyle = '#2B2F44'; rr(g, 212, 532, 656, 306, 54); g.fill();
  for (let i = 0; i < 6; i++) { g.fillStyle = INK; rr(g, 250, 570 + i * 44, 580, 30, 12); g.fill(); g.fillStyle = '#8A92A8'; rr(g, 254, 573 + i * 44, 572, 20, 9); g.fill(); }
  for (let i = 0; i < 16; i++) { const ph = (u * 0.5 + i / 16) % 1, x = 300 + 460 * ((i * 7) % 16) / 15 + 60 * sin(ph * 6 + i), y = 880 + ph * 620; puff(g, x, y, 34 + 70 * ph, 0.5 * (1 - ph) * ss(u / 0.4)); }
  const icon = (cx, cy, t0, draw) => { const k = ss((u - t0) / 0.25); if (k <= 0) return; g.save(); g.translate(cx, cy); g.scale(k, k); g.fillStyle = '#F4F6FA'; g.beginPath(); g.arc(0, 0, 150, 0, 7); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); draw(); g.strokeStyle = '#E8473B'; g.lineWidth = 24; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, 135, 0, 7); g.stroke(); g.beginPath(); g.moveTo(-95, -95); g.lineTo(95, 95); g.stroke(); g.restore(); };
  icon(310, 1560, 0.5, () => { g.fillStyle = '#D9A07A'; g.beginPath(); g.moveTo(0, -80); g.bezierCurveTo(30, -20, 70, 20, 60, 50); g.bezierCurveTo(40, 75, -40, 75, -60, 50); g.bezierCurveTo(-70, 20, -30, -20, 0, -80); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.fillStyle = INK; ell(g, -22, 52, 12, 8); g.fill(); ell(g, 22, 52, 12, 8); g.fill(); });
  icon(770, 1560, 0.85, () => { g.fillStyle = '#4A90E0'; g.beginPath(); g.moveTo(0, -85); g.bezierCurveTo(60, -10, 70, 20, 60, 45); g.bezierCurveTo(40, 85, -40, 85, -60, 45); g.bezierCurveTo(-70, 20, -60, -10, 0, -85); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); });
  vig(g, 0.32, 540, 1000); grain(g, u); }

// ---------- 3. dragBoard: silhouettes (no faces): the dad hauls the limp son out of the car through the snow ----------
export function dragBoard(g, u, o = {}) { const sk = o.skin || '#8A5A3A'; bgf(g, '#CFE0F8', '#3A5A9A', 540, 600); g.fillStyle = SNOW; g.fillRect(0, 1250, 1080, 670); g.fillStyle = INK; g.fillRect(0, 1244, 1080, 8);
  const m = ss(u / 1.4), dx = lerp(0, 220, m);   // they slide to the right
  // the open car door + the car's side on the left
  g.fillStyle = INK; rr(g, -60, 620, 360, 640, 70); g.fill(); g.fillStyle = CAR; rr(g, -52, 628, 344, 624, 64); g.fill(); g.fillStyle = '#8FC6F0'; rr(g, -40, 660, 300, 200, 50); g.fill();
  // the son (limp, on his back, head right), dragged by the arms
  g.save(); g.translate(560 + dx, 1170); g.rotate(-0.06);
  stroke(g, -250, 20, -40, 0, 64, '#3D4A8A'); stroke(g, -60, 0, 110, -6, 80, '#E8704A'); stroke(g, -200, 40, -310, 90, 52, '#3D4A8A');   // legs, torso (hoodie), a trailing foot
  g.fillStyle = INK; ell(g, 190, -8, 70, 76); g.fill(); g.fillStyle = sk; ell(g, 190, -8, 62, 68); g.fill(); g.fillStyle = '#241812'; ell(g, 192, -40, 58, 36); g.fill();
  g.restore();
  // the dad, leaning back, hauling (side view, blue coat)
  g.save(); g.translate(880 + dx, 1200); g.rotate(0.22);
  stroke(g, -30, -10, -60, -250, 90, '#2F5A8A'); stroke(g, -30, 40, 30, 90, 60, '#3D4250'); stroke(g, 0, 20, -40, 130, 60, '#3D4250');
  g.fillStyle = INK; ell(g, -70, -330, 74, 80); g.fill(); g.fillStyle = sk; ell(g, -70, -330, 66, 72); g.fill(); g.fillStyle = '#241812'; ell(g, -66, -366, 62, 38); g.fill();
  stroke(g, -60, -220, -250, -100, 44, '#2F5A8A'); g.fillStyle = sk; ell(g, -262, -92, 26, 22); g.fill();   // the arm reaches down to the son's shoulders
  g.restore();
  for (let i = 0; i < 6; i++) { g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 10; g.lineCap = 'round'; const y = 1260 + i * 24; g.beginPath(); g.moveTo(80 + dx * 0.5 + 40 * i, y); g.lineTo(180 + dx * 0.5 + 40 * i, y); g.stroke(); }   // drag marks in the snow
  flakesBg(g, u, 50, 0.8); vig(g, 0.32, 540, 1000); grain(g, u); }

// ---------- 4. phoneBoard: a hand holds a phone, an unread-message badge pulses (the text is hidden: the reveal is the punchline) ----------
export function phoneBoard(g, u, o = {}) { const sk = o.skin || '#8A5A3A'; bgf(g, '#27324E', '#0C1020', 540, 800);
  g.fillStyle = INK; rr(g, 270, 380, 540, 1000, 80); g.fill(); g.fillStyle = '#10182E'; rr(g, 286, 396, 508, 968, 68); g.fill();
  const gl = 0.5 + 0.12 * sin(u * 4); g.fillStyle = `rgba(110,170,255,${gl * 0.35})`; rr(g, 300, 420, 480, 900, 56); g.fill();
  g.fillStyle = '#E8F0FF'; g.font = '900 120px Arial Black, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('6:02', 540, 560);
  const k = ss((u - 0.3) / 0.3); g.save(); g.translate(540, 840); g.scale(0.9 + 0.1 * k, 0.9 + 0.1 * k); g.globalAlpha = k; g.fillStyle = INK; rr(g, -230, -120, 460, 240, 50); g.fill(); g.fillStyle = '#F4F8FF'; rr(g, -218, -108, 436, 216, 42); g.fill();
  g.fillStyle = '#B6C2D8'; rr(g, -170, -60, 340, 30, 12); g.fill(); rr(g, -170, 0, 240, 30, 12); g.fill(); g.restore();
  if (k > 0) { g.fillStyle = INK; g.beginPath(); g.arc(740, 740, 66, 0, 7); g.fill(); g.fillStyle = '#E8473B'; g.beginPath(); g.arc(740, 740, 58 + 4 * sin(u * 5), 0, 7); g.fill(); g.fillStyle = '#FFFFFF'; g.font = '900 80px Arial Black, Arial'; g.fillText('1', 740, 746); }
  // the hand: a thumb + four fingers wrapped around the phone from below
  g.lineCap = 'round'; for (let i = 0; i < 4; i++) { stroke(g, 270, 1060 + i * 70, 320, 1070 + i * 70, 60, sk, 10); } stroke(g, 810, 1200, 760, 1110, 64, sk, 10); g.fillStyle = INK; rr(g, 330, 1340, 420, 480, 90); g.fill(); g.fillStyle = sk; rr(g, 340, 1350, 400, 470, 84); g.fill(); g.fillStyle = '#E8704A'; rr(g, 330, 1640, 420, 300, 30); g.fill();
  vig(g, 0.32, 540, 1000); grain(g, u); }

// ---------- overlays (plate px) ----------
// an oxygen mask over the mouth + nose ONLY (eyes clear): centre x, y (head centre), head radius r, facing f, k 0..1
export function oxMask(g, x, y, r, f, k = 1) { if (k <= 0) return; g.save(); g.globalAlpha = k; g.lineJoin = 'round'; g.lineCap = 'round';
  const cx = x + 0.12 * r * f, cy = y + 0.56 * r;
  g.strokeStyle = 'rgba(40,40,50,0.75)'; g.lineWidth = 0.05 * r; g.beginPath(); g.moveTo(cx - 0.55 * r, cy - 0.1 * r); g.lineTo(x - 0.98 * r, y + 0.05 * r); g.moveTo(cx + 0.55 * r, cy - 0.1 * r); g.lineTo(x + 0.98 * r, y + 0.05 * r); g.stroke();   // the strap
  g.beginPath(); g.moveTo(cx - 0.55 * r, cy - 0.28 * r); g.quadraticCurveTo(cx, cy - 0.4 * r, cx + 0.55 * r, cy - 0.28 * r); g.quadraticCurveTo(cx + 0.5 * r, cy + 0.42 * r, cx, cy + 0.5 * r); g.quadraticCurveTo(cx - 0.5 * r, cy + 0.42 * r, cx - 0.55 * r, cy - 0.28 * r); g.closePath();
  g.fillStyle = 'rgba(170,225,215,0.8)'; g.fill(); g.lineWidth = 0.05 * r; g.strokeStyle = INK; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.5)'; ell(g, cx - 0.18 * r, cy - 0.12 * r, 0.14 * r, 0.1 * r, -0.4); g.fill();
  g.strokeStyle = '#9ED6CB'; g.lineWidth = 0.1 * r; g.beginPath(); g.moveTo(cx, cy + 0.5 * r); g.quadraticCurveTo(cx - 0.2 * r * f, cy + 1.2 * r, cx - 0.8 * r * f, cy + 1.5 * r); g.stroke(); g.restore(); }
// soft grey wisps drifting up inside the car (low contrast), centre x, y, width W
export function wisps(g, x, y, W, t, a = 1) { g.save(); for (let i = 0; i < 9; i++) { const ph = (t * 0.35 + i / 9) % 1, px = x + (-0.5 + ((i * 5) % 9) / 8) * W + 0.05 * W * sin(ph * 6 + i), py = y - ph * 0.7 * W; puff(g, px, py, W * (0.04 + 0.05 * ph), 0.38 * a * (1 - ph)); } g.restore(); }

// ---------- zoom-ring art (r = ring radius) ----------
export function ringText(g, r, t) { g.fillStyle = '#10182E'; g.fillRect(-r, -r, 2 * r, 2 * r); g.fillStyle = '#F4F8FF'; g.save(); g.beginPath(); g.roundRect(-0.86 * r, -0.62 * r, 1.72 * r, 1.24 * r, 0.2 * r); g.fill(); g.lineWidth = 0.05 * r; g.strokeStyle = INK; g.stroke(); g.restore();
  fitText(g, 'NO SCHOOL', 0, -0.26 * r, 1.5 * r, 0.42 * r, { col: '#120e18' }); fitText(g, 'TODAY: SNOW DAY', 0, 0.22 * r, 1.5 * r, 0.3 * r, { col: '#2A6FD8' });
  g.fillStyle = '#E8473B'; g.beginPath(); g.arc(0.74 * r, -0.62 * r, 0.14 * r + 0.01 * r * sin(t * 5), 0, 7); g.fill(); }
export function ringClock(g, r, t) { g.fillStyle = '#E8F4F0'; g.fillRect(-r, -r, 2 * r, 2 * r); g.fillStyle = INK; g.beginPath(); g.arc(0, 0, 0.82 * r, 0, 7); g.fill(); g.fillStyle = '#F4F6FA'; g.beginPath(); g.arc(0, 0, 0.76 * r, 0, 7); g.fill();
  g.strokeStyle = INK; g.lineCap = 'round'; for (let i = 0; i < 12; i++) { const a = i * PI / 6; g.lineWidth = 0.04 * r; g.beginPath(); g.moveTo(cos(a) * 0.62 * r, sin(a) * 0.62 * r); g.lineTo(cos(a) * 0.72 * r, sin(a) * 0.72 * r); g.stroke(); }
  const a = -PI / 2 + t * 2.2; g.lineWidth = 0.07 * r; g.beginPath(); g.moveTo(0, 0); g.lineTo(cos(a) * 0.46 * r, sin(a) * 0.46 * r); g.stroke(); g.lineWidth = 0.05 * r; g.beginPath(); g.moveTo(0, 0); g.lineTo(cos(a * 8) * 0.62 * r, sin(a * 8) * 0.62 * r); g.stroke(); }
export { flakesBg };
