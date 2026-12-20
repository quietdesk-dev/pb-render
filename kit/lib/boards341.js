// kit/lib/boards341.js (W8f 12-20): s341 "What If You Ignored a Cough for Weeks". Boards 1080x1920, u = seconds since the board started. No numbers, no faces on objects, no flashing.
//   sacsBoard   a branching airway ends in clusters of tiny air sacs (like grapes) that fill with cloudy fluid one cluster after another
//   xrayBoard   a chest X-ray: ribs, a dark lung, and a white cloud blooming in one lung; the word PNEUMONIA stamps on
import { INK, cl, ss, lerp, grain, vig, rad, rnd } from './boards.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs } = Math;
export function sacsBoard(g, u) {
  g.fillStyle = rad(g, 540, 900, 80, 1350, [[0, '#E8788A'], [1, '#5A1A3A']]); g.fillRect(0, 0, 1080, 1920);
  g.lineCap = 'round'; g.lineJoin = 'round';
  const tubes = [[540, 200, 540, 640, 60], [540, 640, 330, 900, 44], [540, 640, 750, 900, 44], [330, 900, 210, 1130, 30], [330, 900, 440, 1150, 30], [750, 900, 650, 1150, 30], [750, 900, 870, 1130, 30]];
  for (const [x0, y0, x1, y1, w] of tubes) { for (const [ww, c] of [[w + 14, INK], [w, '#F4B6BE'], [w * 0.4, '#FFE0E4']]) { g.strokeStyle = c; g.lineWidth = ww; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); } }
  const clusters = [[210, 1130], [440, 1150], [650, 1150], [870, 1130]];
  clusters.forEach(([cx, cy], k) => { const f = ss((u - 0.3 - k * 0.45) / 0.7); for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2, r = i ? 78 : 0, sx = cx + r * cos(a) * 1.05, sy = cy + 100 + r * sin(a) * 0.9 + 6 * sin(u * 3 + i + k), R = 52 + 6 * rnd(i + k * 9);
    g.fillStyle = INK; g.beginPath(); g.arc(sx, sy, R + 7, 0, 7); g.fill(); g.fillStyle = '#FFC6CE'; g.beginPath(); g.arc(sx, sy, R, 0, 7); g.fill();
    g.save(); g.beginPath(); g.arc(sx, sy, R, 0, 7); g.clip(); g.fillStyle = `rgba(150,196,70,0.9)`; g.fillRect(sx - R, sy + R - 2 * R * f, 2 * R, 2 * R * f); g.restore();
    g.fillStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); g.ellipse(sx - R * 0.35, sy - R * 0.4, R * 0.2, R * 0.12, -0.5, 0, 7); g.fill(); } });
  fitText(g, 'TINY AIR SACS', 540, 1560, 940, 130, { col: '#FFFFFF', stroke: [INK, 10] });
  vig(g, 0.3, 520, 1300); grain(g, u);
}
export function xrayBoard(g, u) {
  g.fillStyle = rad(g, 540, 900, 80, 1350, [[0, '#1E3A5A'], [1, '#050A18']]); g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 930); g.lineCap = 'round';
  g.strokeStyle = 'rgba(210,225,240,0.85)'; g.lineWidth = 34; g.beginPath(); g.moveTo(0, -520); g.lineTo(0, 520); g.stroke();
  for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { g.strokeStyle = 'rgba(190,210,230,0.55)'; g.lineWidth = 22; g.beginPath(); g.moveTo(s * 20, -420 + i * 120); g.quadraticCurveTo(s * 300, -470 + i * 120, s * 430, -330 + i * 120); g.stroke(); }
  for (const s of [-1, 1]) { g.fillStyle = 'rgba(8,16,30,0.62)'; g.beginPath(); g.ellipse(s * 235, 40, 170, 360, 0, 0, 7); g.fill(); }
  const k = ss((u - 0.3) / 1.0); const gr = g.createRadialGradient(-215, 140, 10, -215, 140, 230); gr.addColorStop(0, `rgba(255,255,255,${0.95 * k})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(-215, 140, 210 * k + 20, 190 * k + 20, 0, 0, 7); g.fill();
  g.restore();
  const st = ss((u - 1.1) / 0.2); if (st > 0) { g.save(); g.translate(540, 1560); g.rotate(-0.06); g.scale(1.3 - 0.3 * st, 1.3 - 0.3 * st); g.globalAlpha = st; fitText(g, 'PNEUMONIA', 0, 0, 900, 150, { col: '#FF5A4A', stroke: [INK, 12] }); g.restore(); }
  vig(g, 0.35, 520, 1300); grain(g, u);
}
