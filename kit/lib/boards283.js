// kit/lib/boards283.js (W7c 12-20): s283 "What If You Ran in the Heat". Boards 1080x1920, u = s since the board started. No faces on objects (the body is a faceless silhouette).
//   heatBoard   a faceless body silhouette fills red from the feet up as a thermometer climbs 98.6 -> 105 F; heat arrows rise, sweat drops can't keep up
//   props       bottle283 (water bottle, held), bucket283 (white bucket of ice water, held)
//   scene       iceTub (tub of ice with a name tape, drawn in plate px), iceSplash (water + cubes thrown over a point)
import { INK, cl, ss, lerp, grain, vig, rad } from './boards.js';
import { addProp } from './acts.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs } = Math;
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };

// ---------- held props (art along x, handle/base at -x, like bat303) ----------
addProp('bottle283', 9, 'h', { rot: -PI / 2, use: [-1, 0], band: 2, draw(g) {
  g.rotate(-PI / 2); g.lineJoin = 'round'; g.lineWidth = 0.35; g.strokeStyle = INK;
  g.beginPath(); g.moveTo(-4.5, -1.5); g.lineTo(1.5, -1.5); g.quadraticCurveTo(3, -1.5, 3.4, -0.5); g.lineTo(4.2, -0.5); g.lineTo(4.2, 0.5); g.lineTo(3.4, 0.5); g.quadraticCurveTo(3, 1.5, 1.5, 1.5); g.lineTo(-4.5, 1.5); g.closePath();
  g.fillStyle = '#5BBDF5'; g.fill(); g.stroke(); g.fillStyle = '#2F7FD8'; g.fillRect(4.2, -0.6, 1.2, 1.2); g.strokeRect(4.2, -0.6, 1.2, 1.2);
  g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(-3.6, -1.1, 6, 0.45); } });
addProp('bucket283', 12, 'h', { rot: -PI / 2, use: [-0.5, -3.2], band: 3, draw(g) {
  g.rotate(-PI / 2); g.lineJoin = 'round'; g.lineWidth = 0.4; g.strokeStyle = INK;
  g.beginPath(); g.moveTo(-4.5, -3); g.lineTo(4.5, -3.8); g.lineTo(4.5, 3.8); g.lineTo(-4.5, 3); g.closePath(); g.fillStyle = '#E8EEF4'; g.fill(); g.stroke();
  g.fillStyle = '#4FB4F2'; g.fillRect(-4.2, -2.8, 1.8, 5.6);   // blue band
  g.fillStyle = '#BFE6FF'; ell(g, 4.5, 0, 0.5, 3.8); g.fill(); g.stroke();   // water in the open top
  g.strokeStyle = INK; g.lineWidth = 0.35; g.beginPath(); g.moveTo(4.2, -3.8); g.quadraticCurveTo(8, 0, 4.2, 3.8); g.stroke(); } });

// ---------- the ice tub (plate px): tub with ice, a name tape on the front ----------
export function iceTub(g, x, y, s, name = 'JAKE', u = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = 'round';
  g.fillStyle = 'rgba(0,0,0,0.28)'; ell(g, 6, 8, 330, 34); g.fill();
  g.beginPath(); g.moveTo(-290, -170); g.lineTo(290, -170); g.lineTo(250, 0); g.lineTo(-250, 0); g.closePath(); g.fillStyle = '#2F7FD8'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  ell(g, 0, -172, 300, 46); g.fillStyle = '#D9F1FF'; g.fill(); g.stroke();
  for (const [cx, cy, r] of [[-190, -182, 40], [-100, -196, 44], [0, -188, 46], [110, -198, 42], [200, -184, 38], [-40, -170, 36], [60, -166, 34]]) { g.save(); g.translate(cx, cy + 2 * sin(u * 2 + cx)); g.rotate(cx * 0.01); g.beginPath(); g.roundRect(-r * 0.6, -r * 0.5, r * 1.2, r, 8); g.fillStyle = 'rgba(235,248,255,0.96)'; g.fill(); g.lineWidth = 4; g.stroke(); g.fillStyle = 'rgba(150,205,240,0.6)'; g.fillRect(-r * 0.4, -r * 0.3, r * 0.5, r * 0.25); g.restore(); }
  g.fillStyle = '#F4F0E4'; g.beginPath(); g.roundRect(-150, -118, 300, 74, 6); g.fill(); g.lineWidth = 5; g.stroke();
  fitText(g, name, 0, -81, 270, 58, { col: '#C42A2A' });
  g.restore(); }

// ---------- ice water thrown over a point (plate px): a sheet of water + cubes arcing down, k = 0..1 ----------
export function iceSplash(g, x, y, r, k) { if (k <= 0) return; g.save(); g.translate(x, y); g.lineJoin = 'round';
  const a = cl(k * 1.4); g.globalAlpha = 1 - 0.5 * ss((k - 0.75) / 0.25);
  g.fillStyle = 'rgba(120,200,250,0.85)'; g.strokeStyle = INK; g.lineWidth = r * 0.03;
  g.beginPath(); g.moveTo(-r * 1.1, -r * 2.6 + r * 2.6 * a * 0.2); g.bezierCurveTo(-r * 1.4, -r * 1.2, -r * 1.2, r * 0.2, -r * 0.7, r * 1.0 * a); g.lineTo(r * 0.7, r * 1.0 * a); g.bezierCurveTo(r * 1.2, r * 0.2, r * 1.4, -r * 1.2, r * 1.1, -r * 2.6 + r * 2.6 * a * 0.2); g.closePath(); g.fill(); g.stroke();
  for (let i = 0; i < 9; i++) { const p = cl(k * 1.2 - i * 0.04), px = (i - 4) * r * 0.32 + 14 * sin(i * 3), py = -r * 2.4 + p * r * 3.3 + 20 * sin(i); g.fillStyle = i % 3 === 0 ? 'rgba(235,248,255,0.97)' : 'rgba(150,210,252,0.9)'; g.beginPath(); if (i % 3 === 0) g.roundRect(px - r * 0.1, py - r * 0.1, r * 0.2, r * 0.18, 4); else g.arc(px, py, r * 0.07, 0, 7); g.fill(); g.stroke(); }
  g.restore(); }

// ---------- the body-heat board ----------
function body(g, cx, cy, S) { g.beginPath(); g.arc(cx, cy - 1.05 * S, 0.34 * S, 0, 7); g.moveTo(cx - 0.9 * S, cy + 1.7 * S); g.bezierCurveTo(cx - 0.95 * S, cy - 0.2 * S, cx - 0.55 * S, cy - 0.55 * S, cx - 0.2 * S, cy - 0.62 * S); g.lineTo(cx + 0.2 * S, cy - 0.62 * S); g.bezierCurveTo(cx + 0.55 * S, cy - 0.55 * S, cx + 0.95 * S, cy - 0.2 * S, cx + 0.9 * S, cy + 1.7 * S); g.closePath(); }
export function heatBoard(g, u, o = {}) {
  g.fillStyle = rad(g, 540, 900, 80, 1350, [[0, '#8A2A10'], [1, '#1A0804']]); g.fillRect(0, 0, 1080, 1920);
  const k = ss(u / 1.6), cx = 380, cy = 940, S = 340, temp = lerp(98.6, 105, k);
  g.save(); g.fillStyle = 'rgba(0,0,0,0.3)'; ell(g, cx + 14, cy + 1.72 * S, S, 36); g.fill(); g.restore();
  g.save(); body(g, cx, cy, S); g.fillStyle = '#6A7A98'; g.fill(); g.clip();
  const topY = lerp(cy + 1.8 * S, cy - 1.5 * S, k); const wv = 14 * sin(u * 6);   // the red heat fills up
  g.fillStyle = rad(g, cx, topY, 20, S * 2.2, [[0, '#FFD23A'], [0.5, '#FF6A2A'], [1, '#D6281C']]); g.beginPath(); g.moveTo(cx - 1.2 * S, topY); for (let x = -1.2; x <= 1.2; x += 0.1) g.lineTo(cx + x * S, topY + wv * sin(x * 7 + u * 5)); g.lineTo(cx + 1.2 * S, cy + 2 * S); g.lineTo(cx - 1.2 * S, cy + 2 * S); g.closePath(); g.fill(); g.restore();
  body(g, cx, cy, S); g.lineWidth = 16; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke();
  // heat arrows rising off him (strong) and a few sweat drops that fade before they cool anything (weak)
  for (let i = 0; i < 5; i++) { const px = cx + (i - 2) * 0.36 * S, ph = (u * 0.9 + i * 0.21) % 1, py = cy - 1.55 * S - ph * 230 + 0 * i, al = k * (1 - ph) * 0.9; g.save(); g.globalAlpha = al; g.strokeStyle = '#FFB347'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(px, py + 70); g.bezierCurveTo(px - 24, py + 30, px + 24, py + 10, px, py - 30); g.stroke(); g.restore(); }
  for (let i = 0; i < 4; i++) { const ph = (u * 0.7 + i * 0.27) % 1, px = cx + (i - 1.5) * 0.4 * S, py = cy - 0.2 * S + ph * 160; g.save(); g.globalAlpha = (1 - ph) * 0.9; g.fillStyle = '#BFE6FF'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(px, py - 26); g.quadraticCurveTo(px + 20, py + 6, px, py + 16); g.quadraticCurveTo(px - 20, py + 6, px, py - 26); g.fill(); g.stroke(); g.restore(); }
  // the thermometer on the right
  const tx = 840, ty0 = 520, ty1 = 1470; g.fillStyle = INK; g.beginPath(); g.roundRect(tx - 52, ty0 - 12, 104, ty1 - ty0 + 24, 52); g.fill(); g.fillStyle = '#F2F6FA'; g.beginPath(); g.roundRect(tx - 40, ty0, 80, ty1 - ty0, 40); g.fill();
  const my = lerp(ty1 - 40, ty0 + 40, k); g.fillStyle = '#E02A2A'; g.beginPath(); g.roundRect(tx - 22, my, 44, ty1 - my - 10, 22); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(tx, ty1 + 70, 92, 0, 7); g.fill(); g.fillStyle = '#E02A2A'; g.beginPath(); g.arc(tx, ty1 + 70, 80, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(tx - 30, ty0 + 30, 10, ty1 - ty0 - 80);
  const hot = temp > 104, lab = temp.toFixed(1) + '°F';
  fitText(g, lab, 540, 1790, 900, 200, { col: hot ? '#FF5A4A' : '#FFD23A', stroke: [INK, 18] }); fitText(g, 'BODY TEMPERATURE', 540, 330, 900, 90, { col: '#FFFFFF', stroke: [INK, 12] });
  vig(g, 0.32, 520, 1300); grain(g, u); }
