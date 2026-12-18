// kit/lib/boards266.js (W3m 12-18): s266 "What If You Spilled Super Hot Coffee". Boards: 1080x1920, u = s since the board started. Every label through fitText.
//   heatBoard   inside her forearm: a coffee wave on top, the heat sinks through the 3 skin layers while a stopwatch ticks (180°F tag, from facts.md: drinks 160-180 F)
//   nerveBoard  the deep layer: a nerve wire carries OUCH sparks, the heat reaches it, it goes grey and the sparks stop: NUMB
//   graftBoard  the OR lamp above: a thin sheet of skin lifts off her thigh like a sticker and lays over the burn on her forearm (no wound shown)
// Props (drawn centred, prop units): toGo (a to-go cup with a lid + sleeve), pot266 (a diner coffee pot), counter266 (a diner pickup counter, plate px), steam266.
// Skin = girlC s3 (#D9A178), never changed; the burn = a red flush on the same skin.
import { INK, cl, ss, lerp, fr, grain, vig, lin, rad } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs } = Math;
const SKIN = '#D9A178', SKIN_D = '#A8714E', COFFEE = '#5A2E14';
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

// ---------- props ----------
// a to-go cup (12 units tall, centre = the grip), lid on top, a brown sleeve
export function toGo(g) { g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(-4.2, -6); g.lineTo(4.2, -6); g.lineTo(3.2, 6); g.lineTo(-3.2, 6); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 0.45; g.stroke();
  g.fillStyle = '#B07A4A'; g.beginPath(); g.moveTo(-3.95, -2.2); g.lineTo(3.95, -2.2); g.lineTo(3.6, 2.4); g.lineTo(-3.6, 2.4); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#E8503A'; g.beginPath(); g.arc(0, 0.1, 1.1, 0, 7); g.fill();
  g.fillStyle = '#F0EEE8'; rr(g, -4.8, -7.6, 9.6, 1.8, 0.8); g.fill(); g.stroke(); g.fillStyle = '#DCD8CE'; rr(g, -3.6, -8.5, 7.2, 1.1, 0.5); g.fill(); g.stroke(); }
// a diner coffee pot (glass bulb + black handle), 14 units tall, centre = the handle grip
export function pot266(g) { g.fillStyle = '#2A2A30'; rr(g, -1.5, -5.5, 3, 9, 1.2); g.fill();
  g.save(); g.translate(5.5, 0); g.fillStyle = 'rgba(200,230,240,0.55)'; g.beginPath(); g.moveTo(-2.5, -6); g.lineTo(2.5, -6); g.quadraticCurveTo(6.5, 1, 4.5, 6); g.lineTo(-4.5, 6); g.quadraticCurveTo(-6.5, 1, -2.5, -6); g.fill(); g.strokeStyle = INK; g.lineWidth = 0.45; g.stroke();
  g.fillStyle = COFFEE; g.beginPath(); g.moveTo(-5.6, 1); g.lineTo(5.6, 1); g.quadraticCurveTo(5.6, 5, 4.5, 6); g.lineTo(-4.5, 6); g.quadraticCurveTo(-5.6, 5, -5.6, 1); g.fill();
  g.fillStyle = '#2A2A30'; rr(g, -3.2, -7.2, 6.4, 1.8, 0.6); g.fill(); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(-3.8, -3, 1, 6); g.restore(); }
// a wisp of steam rising from x,y (px), size s px, phase u
export function steam266(g, x, y, s, u, a = 1) { g.save(); g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const q = fr(u * 0.9 + i / 3), yy = y - q * s * 2.2, xx = x + (i - 1) * s * 0.35 + sin(u * 4 + i * 2 + q * 5) * s * 0.18;
  g.strokeStyle = `rgba(255,255,255,${0.75 * a * sin(PI * q)})`; g.lineWidth = s * 0.16; g.beginPath(); g.moveTo(xx, yy + s * 0.5); g.quadraticCurveTo(xx + s * 0.25, yy + s * 0.25, xx, yy); g.quadraticCurveTo(xx - s * 0.25, yy - s * 0.25, xx, yy - s * 0.5); g.stroke(); } g.restore(); }
// a diner pickup counter across the bottom of the frame (plate px): chrome edge, mint front with chrome stripes; top at y, from x0 to x1
export function counter266(g, x0, x1, y, h) { g.fillStyle = '#E8E2D6'; g.fillRect(x0, y - 0.07 * h, x1 - x0, 0.07 * h);
  g.fillStyle = lin(g, 0, y, 0, y + h, [[0, '#7FD8C4'], [1, '#3E9E8A']]); g.fillRect(x0, y, x1 - x0, h);
  g.fillStyle = 'rgba(255,255,255,0.18)'; for (let i = 0; i < 3; i++) g.fillRect(x0, y + (0.25 + i * 0.22) * h, x1 - x0, 0.03 * h);
  g.fillStyle = lin(g, 0, y - 0.1 * h, 0, y + 0.02 * h, [[0, '#F4F7FA'], [1, '#9AA4B0']]); g.fillRect(x0, y - 0.1 * h, x1 - x0, 0.1 * h); g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); }

// ---------- 1. heatBoard: the heat sinks through every layer, a stopwatch ticks ----------
export function heatBoard(g, u) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#FFB347'], [0.3, '#FFD98A'], [1, '#FF8A3D']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 7; i++) { const x = fr(i * 0.37 + u * 0.08) * 1080; glow(g, x, 180 + 60 * sin(i), 140, 'rgba(255,255,255,0.8)', 0.25); }
  const z = lerp(1.0, 1.06, ss(u / 2.2)); g.save(); g.translate(540, 1000); g.scale(z, z); g.translate(-540, -1000);
  // the skin block: top layer (thin), the middle layer (pink, hair roots + nerves), the deep fat layer
  const X0 = 90, X1 = 990, Y0 = 760, L = [[Y0, Y0 + 110, '#E8B48C'], [Y0 + 110, Y0 + 520, '#F2A0A0'], [Y0 + 520, Y0 + 900, '#FFE08A']];
  g.fillStyle = 'rgba(0,0,0,0.25)'; rr(g, X0 + 18, Y0 + 24, X1 - X0, 900, 40); g.fill();
  for (const [a, b, c] of L) { g.fillStyle = c; g.fillRect(X0, a, X1 - X0, b - a); }
  for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(255,240,190,0.8)'; g.beginPath(); g.arc(X0 + 40 + (i * 67) % 860, Y0 + 600 + ((i * 131) % 260), 30 + (i % 3) * 8, 0, 7); g.fill(); g.strokeStyle = 'rgba(200,150,60,0.6)'; g.lineWidth = 4; g.stroke(); }
  for (let i = 0; i < 5; i++) { const x = X0 + 120 + i * 180; g.strokeStyle = '#6A3A22'; g.lineWidth = 7; g.beginPath(); g.moveTo(x, Y0 - 40); g.lineTo(x + 10, Y0 + 300); g.stroke(); g.fillStyle = '#C87A6A'; g.beginPath(); g.ellipse(x + 10, Y0 + 320, 22, 34, 0, 0, 7); g.fill(); }
  g.strokeStyle = '#F2C230'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(X0, Y0 + 430); for (let x = X0; x <= X1; x += 30) g.lineTo(x, Y0 + 430 + 26 * sin(x / 70)); g.stroke();
  g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(X0, Y0, X1 - X0, 900); for (const [a] of L.slice(1)) { g.lineWidth = 4; g.beginPath(); g.moveTo(X0, a); g.lineTo(X1, a); g.stroke(); }
  // the hot coffee wave on top, steaming
  g.fillStyle = COFFEE; g.beginPath(); g.moveTo(X0, Y0 + 6); for (let x = X0; x <= X1; x += 20) g.lineTo(x, Y0 - 70 - 22 * sin(x / 60 + u * 6)); g.lineTo(X1, Y0 + 6); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,200,150,0.35)'; for (let x = X0 + 40; x < X1; x += 160) { g.beginPath(); g.ellipse(x + 30 * sin(u * 3 + x), Y0 - 60, 40, 10, 0, 0, 7); g.fill(); }
  for (let i = 0; i < 5; i++) steam266(g, X0 + 100 + i * 190, Y0 - 120, 90, u * 1.3 + i * 0.2);
  // the heat front sinks down: every layer it passes glows red-hot
  const yH = lerp(Y0, Y0 + 900, ss((u - 0.15) / 1.9)); g.save(); g.beginPath(); g.rect(X0, Y0, X1 - X0, yH - Y0); g.clip();
  g.fillStyle = 'rgba(235,30,30,0.5)'; g.fillRect(X0, Y0, X1 - X0, 900); g.restore();
  g.fillStyle = lin(g, 0, yH - 90, 0, yH, [[0, 'rgba(255,60,20,0)'], [1, 'rgba(255,230,80,0.95)']]); g.fillRect(X0, yH - 90, X1 - X0, 90);
  for (let i = 0; i < 6; i++) { const x = X0 + 75 + i * 150, y = yH - 60 + 30 * sin(u * 8 + i); g.fillStyle = '#FF3A2A'; g.beginPath(); g.moveTo(x - 26, y - 40); g.lineTo(x + 26, y - 40); g.lineTo(x, y + 20); g.closePath(); g.fill(); }
  g.restore();
  // the thermometer tag + the stopwatch (seconds tick)
  g.save(); g.translate(250, 420); g.rotate(-0.06); g.fillStyle = '#E8322E'; rr(g, -170, -70, 340, 140, 30); g.fill(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 10; g.stroke(); fitText(g, '180°F', 0, 4, 290, 110, { col: '#FFFFFF' }); g.restore();
  const sec = min(3, 1 + Math.floor(max(0, u - 0.15) / 0.7)), hand = (u - 0.15) / 0.7 * 2 * PI;
  g.save(); g.translate(800, 400); g.fillStyle = '#2A2E3A'; rr(g, -40, -200, 80, 60, 14); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(0, 0, 170, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 16; g.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; g.lineWidth = 8; g.beginPath(); g.moveTo(140 * sin(a), -140 * cos(a)); g.lineTo(158 * sin(a), -158 * cos(a)); g.stroke(); }
  g.strokeStyle = '#E8322E'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(120 * sin(hand), -120 * cos(hand)); g.stroke();
  fitText(g, `${sec} SEC`, 0, 70, 200, 70, { col: INK }); g.restore();
  vig(g, 0.3); grain(g, u); }

// ---------- 2. nerveBoard: the nerve stops sending OUCH: NUMB ----------
export function nerveBoard(g, u) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#7A2A5A'], [0.5, '#C8406A'], [1, '#5A1A3A']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 16; i++) { g.fillStyle = 'rgba(255,190,210,0.18)'; g.beginPath(); g.arc((i * 211) % 1080, (i * 347) % 1920, 60 + (i % 4) * 25, 0, 7); g.fill(); }
  const dead = ss((u - 0.45) / 0.35), z = lerp(1.0, 1.07, ss(u / 1.5)); g.save(); g.translate(540, 960); g.scale(z, z); g.translate(-540, -960);
  const P = []; for (let i = 0; i <= 40; i++) { const k = i / 40; P.push([lerp(-40, 1120, k), 1000 + 120 * sin(k * 7) - 160 * k]); }
  const col = (a) => `rgb(${lerp(250, 110, a)},${lerp(205, 105, a)},${lerp(50, 110, a)})`;
  g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 92; g.beginPath(); P.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.stroke();
  g.strokeStyle = col(dead); g.lineWidth = 76; g.stroke(); g.strokeStyle = `rgba(255,255,220,${0.5 * (1 - dead)})`; g.lineWidth = 20; g.stroke();
  for (let i = 0; i < 4; i++) { const k = fr(u * 1.1 + i / 4), q = P[Math.floor(k * 40)], a = 1 - dead; if (a > 0.05) glow(g, q[0], q[1], 110, 'rgba(255,255,150,0.95)', a); }
  if (dead > 0.05) for (let i = 0; i < 7; i++) { const q = P[5 + i * 5]; g.strokeStyle = `rgba(40,30,40,${0.7 * dead})`; g.lineWidth = 8; g.beginPath(); g.moveTo(q[0] - 20, q[1] - 30); g.lineTo(q[0] + 8, q[1] + 4); g.lineTo(q[0] - 6, q[1] + 30); g.stroke(); }
  g.restore();
  // OUCH (fading) -> NUMB (pops)
  const a1 = 1 - ss((u - 0.35) / 0.2); if (a1 > 0.02) { g.save(); g.globalAlpha = a1; g.translate(540, 560); g.rotate(-0.05); g.fillStyle = '#FFD23A'; rr(g, -230, -85, 460, 170, 40); g.fill(); g.strokeStyle = INK; g.lineWidth = 10; g.stroke(); fitText(g, 'OUCH!', 0, 4, 400, 130, { col: INK }); g.restore(); }
  const k = ss((u - 0.6) / 0.2); if (k > 0) { g.save(); g.translate(540, 1460); g.rotate(0.04); g.scale(k, k); g.fillStyle = '#3A3F4A'; rr(g, -250, -95, 500, 190, 40); g.fill(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 10; g.stroke(); fitText(g, 'NUMB', 0, 4, 440, 150, { col: '#FFFFFF' }); g.restore(); }
  vig(g, 0.35); grain(g, u); }

// ---------- 3. graftBoard: thin skin from her leg, laid over the burn ----------
export function graftBoard(g, u) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2E8F8A'], [1, '#1E5A66']]); g.fillRect(0, 0, 1080, 1920);
  glow(g, 540, 120, 520, 'rgba(255,255,235,0.95)', 0.8); g.fillStyle = '#E8ECEF'; g.beginPath(); g.ellipse(540, 60, 300, 110, 0, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 10; g.stroke();
  for (let i = 0; i < 5; i++) { g.fillStyle = '#FFFBE0'; g.beginPath(); g.arc(380 + i * 80, 70, 30, 0, 7); g.fill(); }
  g.fillStyle = 'rgba(80,190,180,0.5)'; rr(g, 40, 560, 1000, 1320, 60); g.fill();
  // her forearm (top) with the burn, her thigh in blue shorts (bottom)
  const arm = (y) => { g.fillStyle = SKIN; rr(g, -40, y - 120, 900, 240, 120); g.fill(); g.strokeStyle = SKIN_D; g.lineWidth = 8; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.15)'; rr(g, 0, y - 100, 780, 50, 25); g.fill(); };
  arm(780); g.fillStyle = 'rgba(225,50,40,0.55)'; g.beginPath(); g.ellipse(520, 780, 170, 90, 0, 0, 7); g.fill();
  g.fillStyle = '#2F5AA8'; rr(g, 640, 1300, 520, 420, 60); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
  g.fillStyle = SKIN; rr(g, -60, 1330, 760, 360, 170); g.fill(); g.strokeStyle = SKIN_D; g.lineWidth = 8; g.stroke();
  // the thin sheet: on the thigh -> lifts like a sticker -> along the dotted arrow -> laid over the burn
  const k = ss((u - 0.25) / 1.1), lay = ss((u - 1.3) / 0.3), x = lerp(340, 520, k), y = lerp(1500, 780, k) - 160 * sin(PI * k), rot = 0.5 * sin(PI * k);
  g.setLineDash([22, 18]); g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 8; g.beginPath(); g.moveTo(340, 1400); g.quadraticCurveTo(250, 1050, 470, 900); g.stroke(); g.setLineDash([]);
  if (k > 0.02) { g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 6; g.setLineDash([14, 12]); rr(g, 240, 1440, 200, 120, 30); g.stroke(); g.setLineDash([]); }
  g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = '#F2C2A6'; rr(g, -110, -70, 220, 140, 30); g.fill(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 8; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.35)'; rr(g, -90, -55, 120, 26, 13); g.fill(); g.restore();
  if (lay > 0) for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * PI + u, r = 150 + 60 * lay; g.fillStyle = `rgba(255,255,200,${1 - lay * 0.6})`; g.beginPath(); g.arc(520 + r * cos(a), 780 + 0.6 * r * sin(a), 14, 0, 7); g.fill(); }
  g.save(); g.translate(800, 1160); g.rotate(-0.05); g.fillStyle = '#FFFFFF'; rr(g, -220, -70, 440, 140, 34); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke(); fitText(g, 'THIN SKIN', 0, 4, 390, 100, { col: '#1E5A66' }); g.restore();
  vig(g, 0.3); grain(g, u); }

// ---------- W4b 12-18: diner daytime covers (the diner plates bake in a night skyline window + a HOT PEPPER banner) ----------
// a morning window over the night one: sky, a sun, two rooftops (plate px box x0,y0 -> x1,y1)
export function dayWindow(g, x0, y0, x1, y1, t) { g.save(); g.fillStyle = lin(g, 0, y0, 0, y1, [[0, '#7FC8FF'], [1, '#D8F0FF']]); g.fillRect(x0, y0, x1 - x0, y1 - y0);
  glow(g, x0 + 0.7 * (x1 - x0), y0 + 0.25 * (y1 - y0), 0.35 * (x1 - x0), 'rgba(255,240,180,0.95)', 0.8); g.fillStyle = '#FFE680'; g.beginPath(); g.arc(x0 + 0.7 * (x1 - x0), y0 + 0.25 * (y1 - y0), 0.08 * (x1 - x0), 0, 7); g.fill();
  g.fillStyle = '#E8826A'; g.fillRect(x0, y0 + 0.72 * (y1 - y0), 0.45 * (x1 - x0), 0.28 * (y1 - y0)); g.fillStyle = '#6AB0A0'; g.fillRect(x0 + 0.5 * (x1 - x0), y0 + 0.62 * (y1 - y0), 0.5 * (x1 - x0), 0.38 * (y1 - y0));
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x0 + 0.08 * (x1 - x0), y0 + 0.08 * (y1 - y0), 0.06 * (x1 - x0), 0.5 * (y1 - y0));
  g.strokeStyle = '#F4F4F0'; g.lineWidth = 0.04 * (x1 - x0); g.strokeRect(x0, y0, x1 - x0, y1 - y0); g.beginPath(); g.moveTo((x0 + x1) / 2, y0); g.lineTo((x0 + x1) / 2, y1); g.stroke(); g.restore(); }
// a coffee-shop sign over the HOT PEPPER banner (centre bn, plate px): a steaming mug icon + wavy neon, no words
export function cafeCover(g, bn, t) { g.save(); g.fillStyle = '#2A1E14'; g.beginPath(); g.roundRect(bn[0] - 520, bn[1] - 110, 1040, 220, 30); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  glow(g, bn[0], bn[1], 520, 'rgba(255,190,90,0.9)', 0.45 + 0.05 * sin(t * 7));
  g.translate(bn[0], bn[1] + 10); g.fillStyle = '#FFF4E0'; g.beginPath(); g.roundRect(-70, -50, 120, 100, 16); g.fill(); g.lineWidth = 14; g.strokeStyle = '#FFF4E0'; g.beginPath(); g.arc(60, 0, 30, -1.3, 1.3); g.stroke();
  g.fillStyle = COFFEE; g.fillRect(-60, -40, 100, 22); for (let i = 0; i < 3; i++) steam266(g, -40 + i * 30, -70, 40, t * 1.2 + i * 0.3);
  g.lineCap = 'round'; g.lineWidth = 14; for (const d of [-1, 1]) { g.strokeStyle = d < 0 ? '#FFB347' : '#FF7FA0'; g.beginPath(); for (let x = 140; x <= 440; x += 20) { const y = -20 + 14 * sin(x / 50 + t * 3); x === 140 ? g.moveTo(d * x, y) : g.lineTo(d * x, y); } g.stroke(); }
  g.restore(); }
