// kit/lib/boards321.js (W7o 12-20): s321 "What If You Threw Up Way Too Hard". Boards 1080x1920, u = seconds since the board started. NO faces on objects, NO gore, vomit is never drawn, no flashing.
// Facts (v3\s321-threw-up-so-hard\facts.md): very hard vomiting can tear the food tube (esophagus); very rare; treated in hospital.
//   tubeBoard  mouth -> food tube -> stomach, a small red tear grows in the tube, a "VERY RARE" tag
// Props: scan321 (a dark scan film with ribs and a tube with a red tear), tray321 (a flat tray with one small ice chip). Overlays: bucketFx (a plain blue bucket), iceRing (a zoom ring: the tray and ONE ice chip).
import { INK, cl, ss, lerp, grain, vig, rad, lin, rnd } from './boards.js';
import { fitText } from './short.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

// ---------- the scan film (origin = centre, 8 wide x 10 tall) ----------
addProp('scan321', 10, 'h', { rot: -PI / 2, use: [-1, 0], band: 2, draw(g) {
  g.rotate(-PI / 2); g.lineJoin = 'round'; g.lineCap = 'round'; g.lineWidth = 0.35; g.strokeStyle = INK;
  g.beginPath(); g.roundRect(-5, -4, 10, 8, 0.5); g.fillStyle = '#0E1A33'; g.fill(); g.stroke();
  g.strokeStyle = '#DCE8FF'; g.lineWidth = 0.4; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-1.2, -2.8 + i * 1.8); g.quadraticCurveTo(-3.4, -3.0 + i * 1.8, -4.2, -2.0 + i * 1.8); g.stroke(); g.beginPath(); g.moveTo(1.2, -2.8 + i * 1.8); g.quadraticCurveTo(3.4, -3.0 + i * 1.8, 4.2, -2.0 + i * 1.8); g.stroke(); }
  g.strokeStyle = '#9FB8E8'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(0, -3.4); g.lineTo(0, 3.2); g.stroke();   // the food tube
  g.strokeStyle = '#FF4A3D'; g.lineWidth = 0.55; g.beginPath(); g.moveTo(-0.9, 0.6); g.lineTo(0.2, 1.1); g.lineTo(-0.6, 1.8); g.stroke(); } });

// ---------- the tray with ONE ice chip (origin = centre, 10 wide x 7 tall) ----------
function drawTray(g, k = 1) {
  g.save(); g.lineJoin = 'round'; g.lineWidth = 0.4 * k; g.strokeStyle = INK;
  g.beginPath(); g.roundRect(-5 * k, -2 * k, 10 * k, 4.6 * k, 0.6 * k); g.fillStyle = '#C9CED6'; g.fill(); g.stroke();
  g.beginPath(); g.roundRect(-4.2 * k, -1.4 * k, 8.4 * k, 3.2 * k, 0.4 * k); g.fillStyle = '#EEF1F6'; g.fill();
  g.save(); g.translate(0, -0.1 * k); g.beginPath(); g.roundRect(-1.1 * k, -1.0 * k, 2.2 * k, 2.0 * k, 0.4 * k); g.fillStyle = 'rgba(170,225,255,0.92)'; g.fill(); g.lineWidth = 0.3 * k; g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = 0.28 * k; g.beginPath(); g.moveTo(-0.7 * k, -0.6 * k); g.lineTo(-0.2 * k, -0.6 * k); g.moveTo(-0.7 * k, -0.6 * k); g.lineTo(-0.7 * k, 0); g.stroke(); g.restore();
  g.restore();
}
addProp('tray321', 6, 'w', { rot: 0, use: [0, 0], band: 2, draw(g) { drawTray(g, 1); } });

// ---------- the bucket (plain, no vomit): origin = the base centre on the floor, s = height in px ----------
export function bucketFx(g, x, y, s, k = 1) {
  if (k <= 0) return; g.save(); g.globalAlpha = k; g.translate(x, y); const w = s * 0.62; g.lineJoin = 'round'; g.lineWidth = s * 0.05; g.strokeStyle = INK;
  g.beginPath(); g.moveTo(-w * 0.8, -s); g.lineTo(-w * 0.62, 0); g.lineTo(w * 0.62, 0); g.lineTo(w * 0.8, -s); g.closePath(); g.fillStyle = '#2F7FD8'; g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.28)'; g.fillRect(-w * 0.62, -s * 0.9, w * 0.2, s * 0.8);
  g.beginPath(); g.ellipse(0, -s, w * 0.8, s * 0.1, 0, 0, 7); g.fillStyle = '#143F7A'; g.fill(); g.stroke();
  g.lineWidth = s * 0.05; g.beginPath(); g.arc(0, -s, w * 0.8, PI, 0); g.stroke(); g.restore();
}

// ---------- the ring art: a zoom circle with the tray and ONE small ice chip, a little sparkle ----------
export function iceRing(g, r, t) {
  g.fillStyle = '#DDF1FF'; g.fillRect(-r, -r, 2 * r, 2 * r);
  g.save(); g.lineJoin = 'round';
  g.beginPath(); g.ellipse(0, r * 0.45, r * 0.95, r * 0.34, 0, 0, 7); g.fillStyle = '#C9CED6'; g.fill(); g.lineWidth = r * 0.04; g.strokeStyle = INK; g.stroke();   // the tray
  g.beginPath(); g.ellipse(0, r * 0.42, r * 0.8, r * 0.26, 0, 0, 7); g.fillStyle = '#EEF1F6'; g.fill();
  g.beginPath(); g.roundRect(-r * 0.3, -r * 0.32, r * 0.6, r * 0.6, r * 0.1); g.fillStyle = 'rgba(150,215,255,0.95)'; g.fill(); g.lineWidth = r * 0.045; g.strokeStyle = INK; g.stroke();   // ONE ice chip
  g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.roundRect(-r * 0.22, -r * 0.24, r * 0.16, r * 0.34, r * 0.05); g.fill();
  const a = 0.5 + 0.5 * sin(t * 2.5); g.strokeStyle = `rgba(255,255,255,${0.7 + 0.3 * a})`; g.lineWidth = r * 0.035; g.lineCap = 'round';
  for (const [x, y] of [[-0.55, -0.45], [0.55, -0.5]]) { const d = r * 0.1; g.beginPath(); g.moveTo(x * r - d, y * r); g.lineTo(x * r + d, y * r); g.moveTo(x * r, y * r - d); g.lineTo(x * r, y * r + d); g.stroke(); }
  g.restore();
}

// ---------- board: mouth -> tube -> stomach, a tear in the tube, VERY RARE ----------
export function tubeBoard(g, u) {
  g.fillStyle = rad(g, 540, 900, 80, 1350, [[0, '#2B6A8F'], [0.6, '#16345A'], [1, '#08142B']]); g.fillRect(0, 0, 1080, 1920);
  const cx = 540, top = 400, bot = 1380, tear = ss((u - 0.8) / 0.9);
  // the tube (a long soft pipe) with ribbed lines
  g.save(); g.lineCap = 'round'; for (const [w, c] of [[210, INK], [180, '#E58A98'], [140, '#7A1F34']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(cx, top); g.lineTo(cx, bot); g.stroke(); }
  g.strokeStyle = 'rgba(255,200,205,0.35)'; g.lineWidth = 7; for (let y = top + 60; y < bot - 40; y += 95) { g.beginPath(); g.moveTo(cx - 85, y); g.quadraticCurveTo(cx, y + 20, cx + 85, y); g.stroke(); } g.restore();
  // the tear: a small jagged red notch in the right wall, steady
  if (tear > 0) { g.save(); g.globalAlpha = tear; g.lineJoin = 'round'; g.lineCap = 'round'; const ty = 1000; for (const [w, c] of [[30, INK], [15, '#FF4A3D']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(cx + 74, ty - 70); g.lineTo(cx + 116, ty - 30); g.lineTo(cx + 76, ty + 5); g.lineTo(cx + 118, ty + 45); g.lineTo(cx + 78, ty + 80); g.stroke(); } g.restore(); }
  // the mouth (top): an open oval, and the stomach (bottom): a soft bean
  g.save(); g.beginPath(); g.ellipse(cx, top - 20, 150, 60, 0, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.ellipse(cx, top - 20, 128, 44, 0, 0, 7); g.fillStyle = '#C24A5A'; g.fill(); g.restore();
  g.save(); g.beginPath(); g.moveTo(cx - 60, bot - 10); g.bezierCurveTo(cx - 330, bot + 40, cx - 300, bot + 420, cx + 60, bot + 400); g.bezierCurveTo(cx + 330, bot + 380, cx + 360, bot + 60, cx + 70, bot - 10); g.closePath();
  g.fillStyle = '#F2A07A'; g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke(); g.restore();
  fitText(g, 'MOUTH', cx, top - 100, 380, 60, { col: '#FFFFFF', stroke: [INK, 8] });
  fitText(g, 'STOMACH', cx, bot + 330, 520, 80, { col: '#FFFFFF', stroke: [INK, 8] });
  const t = ss((u - 1.4) / 0.35); if (t > 0) { g.save(); g.translate(cx, 130); g.scale(0.85 + 0.15 * t, 0.85 + 0.15 * t); g.globalAlpha = t; rr(g, -330, -80, 660, 160, 38); g.fillStyle = '#FFD23A'; g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke(); fitText(g, 'VERY RARE', 0, 4, 600, 120, { col: INK }); g.restore(); }
  vig(g, 0.3, 520, 1300); grain(g, u);
}
