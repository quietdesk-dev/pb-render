// kit/lib/boards251.js (W2v 12-18): s251 "What If You Ate Way Too Fast". Boards: 1080x1920, u = s since the board started. Every label through fitText.
//   downBoard   in the car (sunny windshield + tomato seat behind): his neck + jersey collar, the food pipe drawn inside; a big unchewed chunk slides down
//   jamBoard    closer on his chest (soccer field at dusk behind): breastbone + ribs, the chunk wedges behind the breastbone, the pipe bulges, a red pulse, STUCK
//   spitBoard   right inside the pipe: the jammed chunk at the bottom, spit pools above it, each swallow squeeze pushes it and it sloshes back up
//   scopeBoard  the clinic monitor close: the scope's round camera view down the pink pipe, a little wire basket closes on the chunk and pulls it up and out
// Props (drawn centred, plate px): burger251 (bites taken), paperCup, platter251 (a tall stack of burgers on a big plate), soccerBall. Skin = guyA (#5E3B27), never changed.
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
import { burgerDraw } from './boards225.js';
const { sin, cos, max, min, PI, abs } = Math;
const SKIN = '#5E3B27', SKIN_L = '#7A5038', SKIN_D = '#46291A', JERSEY = '#2F7FE0';
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

// ---------- the chunk of meat: a rough brown lump (centre x,y, radius R), a few bun crumbs + lettuce, u wobbles it ----------
export function chunk(g, x, y, R, u, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0.2 * sin(u * 2));
  g.fillStyle = '#4A2614'; g.beginPath(); for (let a = 0; a <= 24; a++) { const th = a / 24 * 2 * PI, r = R * (1 + 0.13 * sin(th * 5 + 1.3) + 0.07 * sin(th * 9)); g.lineTo(r * cos(th) * 1.15, r * sin(th) * 0.9); } g.closePath(); g.fill();
  g.strokeStyle = INK; g.lineWidth = max(2, R * 0.05); g.stroke();
  g.fillStyle = '#6E3A1E'; g.beginPath(); g.ellipse(-0.25 * R, -0.2 * R, 0.6 * R, 0.4 * R, -0.3, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,220,180,0.35)'; g.beginPath(); g.ellipse(-0.35 * R, -0.35 * R, 0.3 * R, 0.14 * R, -0.4, 0, 7); g.fill();
  g.fillStyle = '#E0A050'; g.beginPath(); g.ellipse(0.55 * R, -0.45 * R, 0.28 * R, 0.16 * R, 0.5, 0, 7); g.fill();   // a bit of bun
  g.fillStyle = '#4FB040'; g.beginPath(); g.ellipse(-0.6 * R, 0.4 * R, 0.25 * R, 0.1 * R, -0.6, 0, 7); g.fill();     // lettuce
  g.restore(); }

// the food pipe: a soft pink tube along the polyline P (x,y list), width W; bulge = [y, k] widens it around the chunk
function pipe(g, P, W, bulge, u) { const wAt = (y) => W * (1 + (bulge ? 0.55 * bulge[1] * Math.exp(-(((y - bulge[0]) / (W * 1.6)) ** 2)) : 0));
  const L = [], Rr = []; for (let i = 0; i < P.length; i++) { const a = P[max(0, i - 1)], b = P[min(P.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1, w = wAt(P[i][1]) / 2;
    L.push([P[i][0] - dy / n * w, P[i][1] + dx / n * w]); Rr.push([P[i][0] + dy / n * w, P[i][1] - dx / n * w]); }
  g.fillStyle = '#C8405E'; g.beginPath(); [...L, ...Rr.reverse()].forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.closePath(); g.fill();
  g.strokeStyle = '#7A1A34'; g.lineWidth = 6; g.stroke();
  g.strokeStyle = 'rgba(255,170,190,0.55)'; g.lineWidth = W * 0.22; g.lineCap = 'round'; g.beginPath(); P.forEach((q, i) => (i ? g.lineTo(q[0] - W * 0.18, q[1]) : g.moveTo(q[0] - W * 0.18, q[1]))); g.stroke();
  for (let i = 0; i < P.length; i += 2) { const q = P[i], w = wAt(q[1]) / 2; g.strokeStyle = 'rgba(120,20,50,0.35)'; g.lineWidth = 4; g.beginPath(); g.ellipse(q[0], q[1], w * 0.95, w * 0.22, 0, 0, PI); g.stroke(); } }
const pathY = (x0, y0, y1, n = 24, bend = 0) => { const P = []; for (let i = 0; i <= n; i++) { const k = i / n; P.push([x0 + bend * sin(k * PI), lerp(y0, y1, k)]); } return P; };

// his neck + shoulders + jersey (front view, cropped under the jaw), centre x, the collar at y; s = scale
function neckChest(g, cx, cy, s, u) { g.save(); g.translate(cx, cy); g.scale(s, s);
  g.fillStyle = JERSEY; g.beginPath(); g.moveTo(-560, 1400); g.lineTo(-560, 240); g.quadraticCurveTo(-520, 40, -230, 0); g.lineTo(230, 0); g.quadraticCurveTo(520, 40, 560, 240); g.lineTo(560, 1400); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.12)'; g.beginPath(); g.ellipse(-260, 300, 180, 420, 0.2, 0, 7); g.fill();
  g.fillStyle = 'rgba(10,20,60,0.25)'; g.beginPath(); g.ellipse(330, 420, 200, 520, -0.2, 0, 7); g.fill();
  g.fillStyle = '#F4F4F4'; g.fillRect(-560, 180, 70, 1220); g.fillRect(490, 180, 70, 1220);   // jersey side stripes
  // the neck (skin) + the collar ring
  g.fillStyle = SKIN; g.beginPath(); g.moveTo(-190, -900); g.lineTo(-170, 20); g.quadraticCurveTo(0, 120, 170, 20); g.lineTo(190, -900); g.closePath(); g.fill();
  g.fillStyle = SKIN_L; g.beginPath(); g.ellipse(-90, -420, 50, 380, 0, 0, 7); g.fill(); g.fillStyle = SKIN_D; g.beginPath(); g.ellipse(130, -420, 50, 400, 0, 0, 7); g.fill();
  g.strokeStyle = '#F4F4F4'; g.lineWidth = 34; g.beginPath(); g.moveTo(-200, -10); g.quadraticCurveTo(0, 150, 200, -10); g.stroke();
  // the jaw underside at the top
  g.fillStyle = SKIN_D; g.beginPath(); g.ellipse(0, -900, 330, 120, 0, 0, PI); g.fill();
  g.restore(); }

// ---------- 1. downBoard: the chunk slides down his neck (in the car) ----------
export function downBoard(g, u, o = {}) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#8FD4FF'], [0.42, '#CDEBFF'], [0.43, '#E8503A'], [1, '#B0302A']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 4; i++) { const x = fr(u * 0.6 + i / 4) * 1400 - 160; g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x, 120 + i * 140, 260, 26); }   // the road glare sweeping past
  glow(g, 880, 260, 520, 'rgba(255,240,180,0.9)', 0.55);
  g.save(); g.translate(0, 40 * ss(u / 1.6)); neckChest(g, 540, 820, 1, u);
  const yC = lerp(-60, 1180, ss(u / 1.5)), P = pathY(540, -100, 1900, 30);
  pipe(g, P, 120, [yC, 1], u);
  for (let i = 0; i < 3; i++) { const yy = yC - 160 - i * 70; g.strokeStyle = `rgba(255,240,240,${0.6 - 0.18 * i})`; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(500, yy); g.lineTo(500, yy - 50); g.moveTo(580, yy + 10); g.lineTo(580, yy - 40); g.stroke(); }
  chunk(g, 540, yC, 92, u, { rot: 0.3 * sin(u * 5) }); g.restore();
  vig(g, 0.35); grain(g, u); }

// ---------- 2. jamBoard: it wedges behind the breastbone (at practice, dusk field behind) ----------
export function jamBoard(g, u, o = {}) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#6A3FA8'], [0.35, '#F28A4A'], [0.5, '#FFC27A'], [0.51, '#3E9A48'], [1, '#2C7A38']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)'; g.fillRect(0, 980 + i * 160, 1080, 80); }
  glow(g, 160, 180, 300, 'rgba(255,250,210,0.95)', 0.7); glow(g, 940, 140, 300, 'rgba(255,250,210,0.95)', 0.7);   // floodlights
  const z = lerp(1.0, 1.08, ss(u / 1.4)); g.save(); g.translate(540, 960); g.scale(z, z); g.translate(-540, -960);
  neckChest(g, 540, 380, 1.15, u);
  // a cutaway window on the chest (skin-edged), the ribs + breastbone over the pipe
  g.save(); g.beginPath(); g.ellipse(540, 1080, 400, 560, 0, 0, 7); g.clip();
  g.fillStyle = rad(g, 540, 1080, 40, 620, [[0, '#F7B0A8'], [1, '#B8505E']]); g.fillRect(0, 400, 1080, 1400);
  const yC = lerp(820, 1010, ss(u / 0.5)), sh = u > 0.5 ? 6 * sin(u * 40) * (1 - ss((u - 0.5) / 0.6)) : 0;
  pipe(g, pathY(540, 300, 1700, 28), 116, [yC, 1.1], u);
  chunk(g, 540 + sh, yC, 88, u, { rot: 0.15 });
  for (let i = 0; i < 5; i++) { const y = 700 + i * 150; for (const d of [-1, 1]) { g.strokeStyle = '#F6EEDC'; g.lineWidth = 46; g.lineCap = 'round'; g.beginPath(); g.moveTo(540 + d * 70, y); g.quadraticCurveTo(540 + d * 300, y + 20, 540 + d * 390, y + 140); g.stroke();
    g.strokeStyle = 'rgba(160,140,110,0.5)'; g.lineWidth = 10; g.beginPath(); g.moveTo(540 + d * 80, y + 14); g.quadraticCurveTo(540 + d * 300, y + 34, 540 + d * 385, y + 150); g.stroke(); } }
  g.fillStyle = 'rgba(246,238,220,0.88)'; rr(g, 490, 640, 100, 760, 40); g.fill(); g.strokeStyle = 'rgba(150,130,100,0.6)'; g.lineWidth = 6; g.stroke();   // the breastbone, in front of the chunk
  const pk = u > 0.45 ? 0.6 + 0.4 * sin(u * 10) : 0; glow(g, 540, yC, 260, 'rgba(255,30,40,0.95)', 0.6 * pk);
  for (let i = 0; i < 2; i++) { const q = fr(u * 1.4 + i / 2); if (u > 0.45) { g.strokeStyle = `rgba(255,60,60,${0.8 * (1 - q)})`; g.lineWidth = 10; g.beginPath(); g.arc(540, yC, 100 + 220 * q, 0, 7); g.stroke(); } }
  g.restore();
  g.strokeStyle = SKIN_D; g.lineWidth = 16; g.beginPath(); g.ellipse(540, 1080, 400, 560, 0, 0, 7); g.stroke();
  g.restore();
  // the STUCK sign (pops in on the jam)
  const k = ss((u - 0.5) / 0.2); if (k > 0) { g.save(); g.translate(820, 640); g.rotate(-0.08); g.scale(k, k); g.fillStyle = '#E8322E'; rr(g, -190, -70, 380, 140, 26); g.fill(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 10; g.stroke();
    fitText(g, 'STUCK', 0, 2, 320, 100, { col: '#FFFFFF' }); g.restore(); }
  vig(g, 0.3); grain(g, u); }

// ---------- 3. spitBoard: spit pools above the jam, every squeeze sloshes back ----------
export function spitBoard(g, u, o = {}) {
  g.fillStyle = rad(g, 540, 960, 100, 1200, [[0, '#E86A86'], [0.6, '#B83A5A'], [1, '#6A1430']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 9; i++) { const y = fr(i / 9 + u * 0.05) * 1920; g.strokeStyle = 'rgba(255,190,205,0.18)'; g.lineWidth = 30; g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(540, y + 60, 1080, y); g.stroke(); }
  // the pipe walls (left + right), squeezing in waves
  const sq = (y) => { let k = 0; for (let i = 0; i < 3; i++) { const yy = lerp(-200, 1250, fr(u / 0.55 + i / 3)); k = max(k, Math.exp(-(((y - yy) / 120) ** 2))); } return k; };
  const wall = (d) => { g.fillStyle = '#D24A6A'; g.beginPath(); g.moveTo(540 + d * 700, -10); for (let y = -10; y <= 1930; y += 30) g.lineTo(540 + d * (230 - 70 * sq(y) - (y > 1250 ? 40 : 0)), y); g.lineTo(540 + d * 700, 1930); g.closePath(); g.fill();
    g.strokeStyle = '#7A1A34'; g.lineWidth = 8; g.beginPath(); for (let y = -10; y <= 1930; y += 30) g.lineTo(540 + d * (230 - 70 * sq(y) - (y > 1250 ? 40 : 0)), y); g.stroke(); };
  g.fillStyle = '#5A1028'; g.fillRect(310, 0, 460, 1920);
  // the chunk, jammed at the bottom
  chunk(g, 540, 1400, 200, u, { rot: 0.1 + 0.04 * sin(u * 20) });
  // the spit pool: a pale-blue see-through puddle that rises, sloshing back up after each squeeze
  const lvl = lerp(1240, 760, ss(u / 1.3)) - 40 * max(0, sin(u / 0.55 * 2 * PI));
  g.fillStyle = 'rgba(190,230,255,0.72)'; g.beginPath(); g.moveTo(300, 1300); for (let x = 300; x <= 780; x += 20) g.lineTo(x, lvl + 14 * sin(x * 0.03 + u * 9)); g.lineTo(780, 1300); g.quadraticCurveTo(540, 1240, 300, 1300); g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 8; g.beginPath(); for (let x = 310; x <= 770; x += 20) g.lineTo(x, lvl + 14 * sin(x * 0.03 + u * 9)); g.stroke();
  for (let i = 0; i < 8; i++) { const q = fr(u * 0.9 + rnd(i)), by = lerp(1260, lvl + 20, q), bx = 360 + rnd(i + 4) * 360; if (by > lvl + 10) { g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 4; g.beginPath(); g.arc(bx, by, 8 + 10 * rnd(i + 9), 0, 7); g.stroke(); } }
  wall(-1); wall(1);
  vig(g, 0.35); grain(g, u); }

// ---------- 4. scopeBoard: the clinic monitor, the scope pulls the chunk out ----------
export function scopeBoard(g, u, o = {}) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#5A4AB8'], [1, '#2E2A6A']]); g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = '#26232E'; rr(g, 70, 440, 940, 1040, 50); g.fill(); g.fillStyle = '#3A3644'; rr(g, 90, 460, 900, 1000, 40); g.fill();
  g.fillStyle = '#41E06A'; g.beginPath(); g.arc(920, 1430, 10, 0, 7); g.fill(); glow(g, 920, 1430, 40, 'rgba(80,255,120,0.9)', 0.6);
  g.save(); g.beginPath(); g.arc(540, 960, 420, 0, 7); g.clip();
  const pull = ss((u - 0.35) / 0.8);
  g.fillStyle = rad(g, 540, 960, 10, 520, [[0, '#2A0812'], [0.25, '#8A2440'], [0.7, '#E2708A'], [1, '#FFB0C0']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 8; i++) { const q = fr(i / 8 - u * (0.4 + 1.4 * pull)), R = 40 + 520 * q * q; g.strokeStyle = `rgba(255,200,215,${0.5 * q})`; g.lineWidth = 6 + 22 * q; g.beginPath(); g.ellipse(540, 960, R, R * 0.92, 0, 0, 7); g.stroke(); }
  glow(g, 540, 960, 520, 'rgba(255,240,230,0.9)', 0.25);
  const R = lerp(90, 330, pull), cx = 540 + 30 * sin(u * 3) * (1 - pull), cy = lerp(940, 1000, pull);
  chunk(g, cx, cy, R, u, { rot: 0.2 });
  // the wire basket: four silver wires from the bottom close around the chunk
  const k = ss(u / 0.4); g.strokeStyle = '#E6EEF6'; g.lineWidth = lerp(6, 14, pull); g.lineCap = 'round';
  for (let i = 0; i < 4; i++) { const a = -PI / 2 + (i - 1.5) * lerp(0.9, 0.55, k), ex = cx + R * 1.25 * cos(a) * lerp(1.6, 1, k), ey = cy + R * 1.1 * sin(a) * lerp(1.6, 1, k);
    g.beginPath(); g.moveTo(540, 1400); g.quadraticCurveTo(lerp(540, ex, 0.5) + (i - 1.5) * 60, cy + R * 1.2, ex, ey); g.stroke(); }
  g.fillStyle = '#9AA4B0'; rr(g, 520, cy + R * 1.0, 40, 500, 18); g.fill();
  g.restore();
  g.strokeStyle = '#120E18'; g.lineWidth = 18; g.beginPath(); g.arc(540, 960, 420, 0, 7); g.stroke();
  vig(g, 0.3); grain(g, u); }

// ---------- props ----------
// a burger with bites taken: left = 1 (whole) .. 0.2 (the last bite); drawn centred, burgerDraw units (~15 wide)
export function burger251(g, left = 1) { g.save(); if (left < 0.99) { const bx = lerp(-8, 8, left); g.beginPath(); g.moveTo(-10, -9); g.lineTo(bx, -9); for (let y = -9; y <= 9; y += 0.5) g.lineTo(bx - 2.2 * abs(sin((y + 9) / 18 * 3 * PI)), y); g.lineTo(-10, 9); g.closePath(); g.clip(); } burgerDraw(g); g.restore(); }
// a white paper cup with a red stripe, base at y = +5 (h 10)
export function paperCup(g) { g.fillStyle = '#F6F4EE'; g.beginPath(); g.moveTo(-4, -5); g.lineTo(4, -5); g.lineTo(3, 5); g.lineTo(-3, 5); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 0.4; g.stroke();
  g.fillStyle = '#E23B3B'; g.beginPath(); g.moveTo(-3.7, -2); g.lineTo(3.7, -2); g.lineTo(3.5, 0); g.lineTo(-3.5, 0); g.closePath(); g.fill();
  g.fillStyle = '#BFE6FF'; g.beginPath(); g.ellipse(0, -5, 4, 0.9, 0, 0, 7); g.fill(); g.stroke(); }
// a big oval plate with a tall pyramid of burgers; base (plate bottom) at y = 0, width ~44
export function platter251(g, t = 0) { g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(0, 0.5, 23, 3, 0, 0, 7); g.fill();
  g.fillStyle = '#F4F1EA'; g.beginPath(); g.ellipse(0, -2, 22, 3.6, 0, 0, 7); g.fill(); g.strokeStyle = '#B8B0A0'; g.lineWidth = 0.5; g.stroke();
  const rows = [[-15, -5, 5, 15], [-10, 0, 10], [-5, 5], [0]]; rows.forEach((r, j) => r.forEach((x) => { g.save(); g.translate(x, -6.5 - 6.5 * j); burgerDraw(g); g.restore(); }));
  for (let i = 0; i < 3; i++) { const q = fr(t * 0.5 + i / 3); g.strokeStyle = `rgba(255,255,255,${0.45 * sin(q * PI)})`; g.lineWidth = 0.8; g.beginPath(); g.moveTo(-6 + i * 6, -28 - 10 * q); g.quadraticCurveTo(-4 + i * 6, -32 - 10 * q, -6 + i * 6, -36 - 10 * q); g.stroke(); } }
// a soccer ball resting at y = r (centre at 0), r = 6
export function soccerBall(g) { g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(0, 0, 6, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 0.4; g.stroke();
  g.fillStyle = '#1A1A22'; g.beginPath(); for (let a = 0; a < 5; a++) { const th = a / 5 * 2 * PI - PI / 2; g.lineTo(2 * cos(th), 2 * sin(th)); } g.fill();
  for (let a = 0; a < 5; a++) { const th = a / 5 * 2 * PI - PI / 2; g.beginPath(); g.arc(5 * cos(th), 5 * sin(th), 1.2, 0, 7); g.fill(); } }
