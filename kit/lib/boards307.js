// kit/lib/boards307.js (W7o 12-20): s307 "What If You Ate a Sharp Chip". Boards 1080x1920, u = seconds since the board started. NO faces on objects, no gore, no flashing (steady alpha, soft motion).
// Facts (v3\s307-ate-a-sharp-chip\facts.md): a swallowed sharp chip can scratch (rarely tear) the food tube; ER-level injuries are rare.
//   chipBoard    a big sharp chip tumbles sideways down the throat tube and scrapes the wall (red scratch lines appear behind it)
//   scratchBoard a zoom ring on the tube wall: one thin scratch line + a "RARE" tag
// Props: chip307 (a big sharp golden chip, held), chipBag307 (a red chip bag with a zig-zag stripe). Overlay: bagFx (the bag drawn at a plate point, e.g. dad's hand).
import { INK, cl, ss, lerp, grain, vig, rad, lin, rnd } from './boards.js';
import { fitText } from './short.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

// ---------- the chip (origin = centre, ~10 units wide): a jagged triangle with a darker toasted edge ----------
function chipShape(g, k = 1) {   // a tortilla triangle: slightly wavy edges, one sharp tip up
  g.beginPath(); g.moveTo(0, -5.6 * k); g.quadraticCurveTo(2.0 * k, -2.0 * k, 5.6 * k, 3.4 * k); g.quadraticCurveTo(2.6 * k, 4.6 * k, 0.4 * k, 3.6 * k); g.quadraticCurveTo(-2.4 * k, 4.8 * k, -5.6 * k, 3.4 * k); g.quadraticCurveTo(-2.0 * k, -2.0 * k, 0, -5.6 * k); g.closePath();
}
function drawChip(g, k = 1) {
  g.save(); g.lineJoin = 'round'; chipShape(g, k); g.fillStyle = '#F2B83A'; g.fill(); g.lineWidth = 0.55 * k; g.strokeStyle = INK; g.stroke();
  g.save(); chipShape(g, k * 0.72); g.fillStyle = '#FFD86B'; g.fill(); g.restore();
  g.fillStyle = '#C98A1E'; for (const [x, y] of [[-1.6, 1.4], [0.4, -1.2], [1.8, 2.0], [-0.2, 2.2], [0.2, 0.6]]) { g.beginPath(); g.arc(x * k, y * k, 0.28 * k, 0, 7); g.fill(); }
  g.restore();
}
addProp('chip307', 4.4, 'd', { rot: -PI / 2, use: [0, 0], band: 0, draw(g) { drawChip(g, 1); } });

// ---------- the bag (origin = centre, 9 wide x 12 tall): red foil bag, crimped top and bottom, a yellow zig-zag stripe and a chip picture ----------
function drawBag(g, k = 1) {
  g.save(); g.lineJoin = 'round'; g.lineWidth = 0.5 * k; g.strokeStyle = INK;
  g.beginPath(); g.moveTo(-4.5 * k, -5.2 * k); for (let i = 0; i <= 9; i++) g.lineTo((-4.5 + i) * k, (-6 + (i % 2) * 0.8) * k); g.lineTo(4.5 * k, 5.2 * k); for (let i = 9; i >= 0; i--) g.lineTo((-4.5 + i) * k, (6 - (i % 2) * 0.8) * k); g.closePath();
  g.fillStyle = '#E2382E'; g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.22)'; g.fillRect(-4.0 * k, -4.6 * k, 1.3 * k, 9.2 * k);
  g.strokeStyle = '#FFD23A'; g.lineWidth = 0.9 * k; g.beginPath(); g.moveTo(-4.4 * k, -1.7 * k); for (let i = 1; i <= 6; i++) g.lineTo((-4.4 + i * 1.47) * k, (-1.7 + (i % 2 ? -0.8 : 0.8)) * k); g.stroke();
  g.save(); g.translate(0, 2.2 * k); drawChip(g, 0.62 * k); g.restore();
  g.restore();
}
addProp('chipBag307', 6.5, 'h', { rot: 0, use: [0, 0], band: 2, draw(g) { drawBag(g, 1); } });

// the bag drawn at a point (plate px), s = size in px of the bag HEIGHT, hanging from the hand
export function bagFx(g, x, y, s, k = 1, rot = 0) {
  if (k <= 0) return; g.save(); g.globalAlpha = k; g.translate(x, y + s * 0.5); g.rotate(rot); drawBag(g, s / 12); g.restore();
}

// ---------- board 1: the chip tumbles down the tube ----------
function tube(g, x0, x1, y0, y1) {
  g.save(); g.lineJoin = 'round'; rr(g, x0 - 34, y0, x1 - x0 + 68, y1 - y0, 120); g.fillStyle = INK; g.fill();
  rr(g, x0 - 20, y0 + 14, x1 - x0 + 40, y1 - y0 - 28, 110); g.fillStyle = '#E58A98'; g.fill();
  rr(g, x0 + 30, y0 + 40, x1 - x0 - 60, y1 - y0 - 80, 90); g.fillStyle = '#7A1F34'; g.fill();
  g.strokeStyle = 'rgba(255,200,205,0.35)'; g.lineWidth = 7; for (let y = y0 + 130; y < y1 - 90; y += 120) { g.beginPath(); g.moveTo(x0 - 2, y); g.quadraticCurveTo((x0 + x1) / 2 - 20, y + 22, x0 + 30, y + 4); g.stroke(); g.beginPath(); g.moveTo(x1 + 2, y + 50); g.quadraticCurveTo((x0 + x1) / 2 + 20, y + 72, x1 - 30, y + 54); g.stroke(); }
  g.restore();
}
export function chipBoard(g, u) {
  g.fillStyle = rad(g, 540, 900, 80, 1300, [[0, '#2A5B8C'], [0.6, '#14305A'], [1, '#08142B']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(150,200,255,${0.12 + 0.1 * sin(u * 1.6 + i)})`; g.beginPath(); g.arc(rnd(i + 3) * 1080, rnd(i + 9) * 1900, 3 + rnd(i) * 3, 0, 7); g.fill(); }
  const X0 = 400, X1 = 680, Y0 = 250, Y1 = 1700;
  tube(g, X0, X1, Y0, Y1);
  // the chip: enters at the top sideways (turned across the tube), tumbles and slides down, a bit slower in the middle
  const d = ss((u - 0.15) / 2.3), cy = lerp(Y0 + 120, Y1 - 220, d), cx = 540 + 38 * sin(d * 9), rot = 1.45 + 1.1 * sin(d * 7) * (1 - d * 0.3);
  // scratch lines left on the wall behind it
  g.save(); g.lineCap = 'round'; for (const [dx, a] of [[-1, 0.0], [1, 0.3]]) { for (let i = 0; i < 9; i++) { const y = lerp(Y0 + 170, cy, i / 8) + a * 30; if (y > cy - 10) continue; const x = 540 + dx * 118; g.strokeStyle = INK; g.lineWidth = 17; g.beginPath(); g.moveTo(x, y); g.lineTo(x + dx * 14 * (1 + rnd(i)), y + 50); g.stroke(); g.strokeStyle = '#FF4A3D'; g.lineWidth = 9; g.beginPath(); g.moveTo(x, y); g.lineTo(x + dx * 14 * (1 + rnd(i)), y + 50); g.stroke(); } } g.restore();
  g.save(); g.translate(cx, cy); g.rotate(rot); drawChip(g, 44); g.restore();
  // small crumb dust where it scrapes
  g.fillStyle = 'rgba(255,220,120,0.8)'; for (let i = 0; i < 6; i++) { const p = (u * 1.2 + i / 6) % 1; g.beginPath(); g.arc(540 + (i % 2 ? 100 : -100) * (0.8 + p * 0.6), cy - 40 - p * 70, 7 * (1 - p), 0, 7); g.fill(); }
  vig(g, 0.35, 520, 1300); grain(g, u);
}

// ---------- board 2: a zoom ring on the tube wall: one thin scratch and a RARE tag ----------
export function scratchBoard(g, u) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#4B2A74'], [1, '#1B0F3A']]); g.fillRect(0, 0, 1080, 1920);
  const k = ss(u / 0.5), R = 410 * (0.85 + 0.15 * k), CX = 540, CY = 960;
  g.save(); g.globalAlpha = k; g.beginPath(); g.arc(CX, CY, R + 24, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(CX, CY, R, 0, 7); g.clip();
  g.fillStyle = rad(g, CX, CY - 80, 40, R * 1.3, [[0, '#F0A0AC'], [1, '#B8566A']]); g.fillRect(CX - R, CY - R, 2 * R, 2 * R);
  g.strokeStyle = 'rgba(255,225,230,0.4)'; g.lineWidth = 12; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(CX - R, CY + i * 120); g.quadraticCurveTo(CX, CY + i * 120 + 50 * (i % 2 ? 1 : -1), CX + R, CY + i * 120 + 12); g.stroke(); }
  // the scratch draws on, then stays still
  const dr = ss((u - 0.5) / 0.9), N = 7; g.lineCap = 'round'; g.lineJoin = 'round';
  const pts = []; for (let i = 0; i <= N; i++) pts.push([CX - 250 + i * 83, CY + 20 + (i % 2 ? -34 : 30) + 18 * sin(i * 1.7)]);
  for (const [w, c] of [[30, INK], [15, '#E8302A']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); const n = Math.floor(dr * N); pts.slice(0, n + 1).forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); if (n < N) { const a = pts[n], b = pts[n + 1], f = dr * N - n; g.lineTo(lerp(a[0], b[0], f), lerp(a[1], b[1], f)); } g.stroke(); }
  g.restore();
  const t = ss((u - 1.1) / 0.35); if (t > 0) { g.save(); g.translate(CX, 360); g.scale(0.85 + 0.15 * t, 0.85 + 0.15 * t); g.globalAlpha = t; rr(g, -270, -85, 540, 170, 40); g.fillStyle = '#FFD23A'; g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke(); fitText(g, 'RARE', 0, 4, 480, 130, { col: INK }); g.restore(); }
  vig(g, 0.3, 520, 1300); grain(g, u);
}
