// kit/lib/boards299.js (W7x 12-20): s299 "What If You Played Video Games All Night". Boards 1080x1920, u = seconds since the board started.
// SAFETY: NO flashing, strobing or fast colour changes anywhere: every shape is steady; the only motion is a slow (<0.5 Hz) drift. No faces on objects.
//   levelBoard  a calm still of the last game level: platforms, a hero icon, steady lightning-bolt icons, "LEVEL 99"
//   warnScreen  the TV warning screen drawn into a TV rectangle (x,y,w,h): yellow triangle, text, a SKIP hint (mode 'skip' = SKIP button lit, 'text' = big warning text)
//   warnCard    a steady warning card (overlay beside the hero's head in world px)
import { INK, cl, ss, grain, vig, rad } from './boards.js';
import { fitText } from './short.js';
import '../lib/boards281.js';   // the game pad prop pad281
const { sin, cos, max, min, PI } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const bolt = (g, x, y, s, col) => { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(14, -50); g.lineTo(-22, 6); g.lineTo(-2, 6); g.lineTo(-14, 50); g.lineTo(24, -8); g.lineTo(2, -8); g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = 6; g.lineJoin = 'round'; g.strokeStyle = INK; g.stroke(); g.restore(); };
const tri = (g, x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = 'round'; g.beginPath(); g.moveTo(0, -50); g.lineTo(46, 34); g.lineTo(-46, 34); g.closePath(); g.fillStyle = '#FFD23A'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); g.fillStyle = INK; g.fillRect(-4.5, -20, 9, 30); g.beginPath(); g.arc(0, 22, 5.5, 0, 7); g.fill(); g.restore(); };

export function levelBoard(g, u) {
  g.fillStyle = rad(g, 540, 900, 80, 1300, [[0, '#4B2A8F'], [0.6, '#24104F'], [1, '#0E0728']]); g.fillRect(0, 0, 1080, 1920);
  const d = 8 * sin(u * 1.2);
  for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); g.arc((i * 211) % 1080, (i * 389) % 900 + 60, 3 + (i % 3), 0, 7); g.fill(); }
  g.save(); g.lineJoin = 'round';
  for (const [x, y, w] of [[90, 1480, 420], [560, 1280, 400], [150, 1040, 360], [620, 800, 380]]) { rr(g, x, y + d * 0.4, w, 64, 20); g.fillStyle = '#35D07F'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); }
  g.restore();
  bolt(g, 770, 700, 2.1, '#FFE45A'); bolt(g, 300, 940, 1.6, '#FFE45A'); bolt(g, 780, 1180, 1.4, '#FFE45A'); bolt(g, 270, 1380, 1.2, '#FFE45A');
  g.save(); g.translate(280, 990 + d); rr(g, -34, -64, 68, 80, 16); g.fillStyle = '#4AB0E8'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#fff'; g.fillRect(-18, -44, 14, 14); g.fillRect(6, -44, 14, 14); g.restore();
  rr(g, 640, 160, 400, 110, 26); g.fillStyle = 'rgba(0,0,0,0.55)'; g.fill();
  fitText(g, 'LEVEL 99 · LAST ONE', 540, 330, 940, 120, { col: '#FFFFFF', stroke: [INK, 10] });
  fitText(g, 'FLASHING LEVEL', 540, 1740, 900, 120, { col: '#FFE45A', stroke: [INK, 10] });
  vig(g, 0.3, 520, 1300); grain(g, 0);
}
export function warnScreen(g, x, y, w, h, u, mode = 'skip') {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = '#14203A'; g.fillRect(x, y, w, h);
  const s = h / 300; tri(g, x + w / 2, y + h * 0.26, 1.4 * s);
  if (mode === 'text') { fitText(g, 'SEIZURE WARNING', x + w / 2, y + h * 0.58, w * 0.9, h * 0.2, { col: '#FFD23A', stroke: [INK, 6] }); fitText(g, 'flashing lights can trigger seizures', x + w / 2, y + h * 0.8, w * 0.9, h * 0.13, { col: '#FFFFFF', stroke: [INK, 4] }); }
  else { fitText(g, 'WARNING: flashing lights', x + w / 2, y + h * 0.58, w * 0.9, h * 0.14, { col: '#FFFFFF', stroke: [INK, 4] });
    rr(g, x + w * 0.3, y + h * 0.72, w * 0.4, h * 0.2, 10 * s); g.fillStyle = '#35D07F'; g.fill(); g.lineWidth = 3 * s; g.strokeStyle = INK; g.stroke(); fitText(g, 'SKIP  ▶', x + w / 2, y + h * 0.84, w * 0.34, h * 0.13, { col: '#0B2A18' }); }
  g.restore();
}
export function warnCard(g, cx, cy, r, k = 1) {
  if (k <= 0) return; g.save(); g.translate(cx, cy); g.scale(k * r / 100, k * r / 100); g.lineJoin = 'round';
  rr(g, -260, -150, 520, 300, 26); g.fillStyle = '#14203A'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  tri(g, 0, -70, 1.1); fitText(g, 'SEIZURE', 0, 50, 460, 70, { col: '#FFD23A', stroke: [INK, 5] }); fitText(g, 'WARNING', 0, 115, 460, 70, { col: '#FFD23A', stroke: [INK, 5] }); g.restore();
}
