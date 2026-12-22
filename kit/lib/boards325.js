// kit/lib/boards325.js (L100 12-21): s325 "What If You Ignored a Toothache" on the 3D clip people. Boards 1080x1920, u = s since the board started.
// Cartoon level: no gore, NO faces on objects. Facts: v3\s325-ignored-a-toothache\facts.md (abscess spreads to jaw + neck; rarely the blood).
//   toothBoard   a jaw cutaway: a molar with a green infection glow at its root; glowing arrows creep down into the jaw, then the neck (o.jawAt, o.neckAt = s)
//   props (cm units around the hand point, 0,0 = palm): pillBottle, glass, icePack, penlight, dentalMirror, lollipop
import { INK, ss, lerp, grain, vig, rad } from './boards.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

export function toothBoard(g, u, o = {}) {
  const jawAt = o.jawAt ?? 1.2, neckAt = o.neckAt ?? 2.2;
  g.fillStyle = rad(g, 540, 820, 60, 1400, [[0, '#5A2A3A'], [1, '#160A14']]); g.fillRect(0, 0, 1080, 1920);
  // the jaw + neck silhouette (side cutaway): skin outline, pink gum, bone
  g.save(); g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = INK;
  g.fillStyle = '#7A4A36'; g.beginPath(); g.moveTo(80, 420); g.bezierCurveTo(500, 380, 900, 420, 1000, 600); g.lineTo(1000, 1000); g.bezierCurveTo(900, 1180, 760, 1240, 700, 1260); g.lineTo(720, 1920); g.lineTo(240, 1920); g.lineTo(260, 1200); g.bezierCurveTo(140, 1100, 80, 900, 80, 420); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#E9DCC4'; g.beginPath(); g.moveTo(160, 760); g.bezierCurveTo(500, 740, 840, 760, 920, 820); g.lineTo(900, 1000); g.bezierCurveTo(760, 1120, 400, 1120, 200, 1020); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#E07A8A'; rr(g, 180, 600, 720, 200, 60); g.fill(); g.stroke();
  // the molar: crown + two roots
  g.fillStyle = '#FBF7EE'; g.beginPath(); g.moveTo(420, 470); g.bezierCurveTo(440, 400, 640, 400, 660, 470); g.lineTo(650, 640); g.lineTo(620, 860); g.lineTo(580, 860); g.lineTo(545, 700); g.lineTo(510, 860); g.lineTo(470, 860); g.lineTo(430, 640); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#4A2A20'; g.beginPath(); g.ellipse(560, 470, 34, 20, 0, 0, 7); g.fill();   // a dark cavity
  g.restore();
  // infection glow at the root tips, pulsing
  const pul = 0.5 + 0.5 * sin(u * 5), gr = rad(g, 545, 880, 10, 190 + 30 * pul, [[0, 'rgba(140,255,90,0.85)'], [0.5, 'rgba(90,210,60,0.35)'], [1, 'rgba(60,180,40,0)']]); g.fillStyle = gr; g.fillRect(300, 640, 500, 500);
  // arrows: into the jaw (sideways), then down the neck
  const arrow = (x0, y0, x1, y1, k) => { if (k <= 0) return; const x = lerp(x0, x1, k), y = lerp(y0, y1, k), a = Math.atan2(y1 - y0, x1 - x0);
    g.save(); g.strokeStyle = '#9CFF5A'; g.shadowColor = '#7CFF3A'; g.shadowBlur = 30; g.lineWidth = 22; g.lineCap = 'round'; g.setLineDash([40, 26]); g.lineDashOffset = -u * 80; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x, y); g.stroke(); g.setLineDash([]);
    g.fillStyle = '#9CFF5A'; g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(40, 0); g.lineTo(-24, -34); g.lineTo(-24, 34); g.closePath(); g.fill(); g.restore(); };
  const kj = ss((u - jawAt) / 0.7), kn = ss((u - neckAt) / 0.9);
  arrow(470, 920, 230, 960, kj); arrow(640, 920, 860, 960, kj); arrow(545, 960, 500, 1560, kn);
  if (kj > 0.6) { g.save(); g.globalAlpha = ss((kj - 0.6) / 0.4); fitText(g, 'JAW', 820, 1060, 300, 110, { col: '#FFFFFF', stroke: [INK, 10] }); g.restore(); }
  if (kn > 0.6) { g.save(); g.globalAlpha = ss((kn - 0.6) / 0.4); fitText(g, 'NECK', 540, 1680, 360, 130, { col: '#FFFFFF', stroke: [INK, 10] }); g.restore(); }
  fitText(g, 'INFECTION', 540, 200, 900, 150, { col: '#9CFF5A', stroke: [INK, 12] });
  vig(g, 0.35, 520, 1300); grain(g, u);
}

// ---------- hand props: cm units, 0,0 = the palm; drawn in front of the hand ----------
export const pillBottle = (g) => { g.lineWidth = 0.8; g.strokeStyle = INK; g.fillStyle = '#E8892A'; rr(g, -3.2, -9, 6.4, 11, 1.2); g.fill(); g.stroke(); g.fillStyle = '#FFFFFF'; rr(g, -3.6, -11.5, 7.2, 3, 0.8); g.fill(); g.stroke(); g.fillStyle = '#F4EEDC'; g.fillRect(-2.6, -6.5, 5.2, 5); };
export const glass = (g) => { g.lineWidth = 0.7; g.strokeStyle = INK; g.fillStyle = 'rgba(200,235,255,0.75)'; g.beginPath(); g.moveTo(-3.6, -12); g.lineTo(3.6, -12); g.lineTo(3, 3); g.lineTo(-3, 3); g.closePath(); g.fill(); g.stroke(); g.fillStyle = 'rgba(90,170,240,0.6)'; g.fillRect(-3.1, -6, 6.2, 8.6); };
export const icePack = (g) => { g.translate(1, 5); g.scale(0.75, 0.75); g.lineWidth = 0.8; g.strokeStyle = INK; g.fillStyle = '#7CC8F0'; rr(g, -7, -5, 14, 10, 3); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.6)'; rr(g, -5, -3.5, 6, 2, 1); g.fill(); };
export const penlight = (g) => { g.lineWidth = 0.6; g.strokeStyle = INK; g.fillStyle = '#D8DCE4'; rr(g, -0.8, -13, 1.6, 15, 0.7); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,250,200,0.9)'; g.beginPath(); g.arc(0, -13.5, 1.2, 0, 7); g.fill(); };
export const dentalMirror = (g) => { g.lineWidth = 0.6; g.strokeStyle = INK; g.fillStyle = '#C8CCD4'; rr(g, -0.5, -16, 1, 17, 0.4); g.fill(); g.stroke(); g.fillStyle = '#E8F4FF'; g.beginPath(); g.arc(0, -17.5, 1.6, 0, 7); g.fill(); g.stroke(); };
export const lollipop = (g, t) => { g.lineWidth = 0.7; g.strokeStyle = INK; g.fillStyle = '#FFFFFF'; rr(g, -0.5, -14, 1, 16, 0.4); g.fill(); g.stroke();
  g.save(); g.translate(0, -18); g.fillStyle = '#E8384A'; g.beginPath(); g.arc(0, 0, 5, 0, 7); g.fill(); g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 1.2; g.beginPath(); for (let a = 0; a < 9; a += 0.2) { const r = a * 0.5; g.lineTo(cos(a) * r, sin(a) * r); } g.stroke(); g.restore(); };

export const baseball = (g) => { g.save(); g.translate(0, -4.5); g.lineWidth = 0.6; g.strokeStyle = INK; g.fillStyle = '#FBF8F0'; g.beginPath(); g.arc(0, 0, 5.6, 0, 7); g.fill(); g.stroke(); g.strokeStyle = '#D8283A'; g.lineWidth = 0.5; for (const d of [-1, 1]) { g.beginPath(); g.arc(d * 7.4, 0, 5.2, d > 0 ? PI * 0.72 : -PI * 0.28, d > 0 ? PI * 1.28 : PI * 0.28); g.stroke(); for (let i = -2; i <= 2; i++) { const a = i * 0.32, x = d * 7.4 - d * 5.2 * cos(a), y = 5.2 * sin(a); g.beginPath(); g.moveTo(x - 0.8, y - 0.4); g.lineTo(x + 0.8, y + 0.4); g.stroke(); } } g.restore(); };
