// kit/lib/boards326L.js (L100 12-21): s326 "What If You Took Cold Medicine Wrong" on the 3D clip people. The line-4 board is boards326.js boxesBoard (unchanged, shared).
// NO brands, NO dose numbers, NO faces on objects.
//   props (cm units, 0,0 = the palm): medBox(col, tag), cup, scanLiver (a screen panel drawn on the plate, plate px), giantBowl (the ending set piece, plate px), ivBag (plate px)
import { INK, ss, lerp } from './boards.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

export const medBox = (col, tag) => (g) => { g.translate(-1, 5); g.scale(0.8, 0.8); g.lineWidth = 0.8; g.strokeStyle = INK; g.fillStyle = col; rr(g, -6, -17, 12, 18, 1.2); g.fill(); g.stroke();
  g.fillStyle = '#FFFFFF'; rr(g, -4.8, -15.6, 9.6, 5.4, 0.8); g.fill(); g.fillStyle = '#10182E'; g.font = `900 ${tag.length > 6 ? 1.5 : 2.2}px Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(tag, 0, -12.9, 8.6);
  g.fillStyle = 'rgba(255,255,255,0.92)'; g.beginPath(); g.arc(0, -5.5, 2.6, 0, 7); g.fill(); g.fillStyle = col; g.fillRect(-0.7, -7.5, 1.4, 4); g.fillRect(-2, -6.2, 4, 1.4); };
export const cup = (g) => { g.lineWidth = 0.7; g.strokeStyle = INK; g.fillStyle = '#F2F6FA'; g.beginPath(); g.moveTo(-3.4, -10); g.lineTo(3.4, -10); g.lineTo(2.8, 2); g.lineTo(-2.8, 2); g.closePath(); g.fill(); g.stroke(); g.fillStyle = 'rgba(90,170,240,0.55)'; g.fillRect(-3, -6, 6, 7.6); };

// a wall screen with a liver scan (plate px; x, y = centre, s = width); k = fade-in, u = seconds
export function scanLiver(g, x, y, s, k, u) { if (k <= 0) return; g.save(); g.globalAlpha = k; g.translate(x, y); const w = s, h = s * 0.72;
  g.fillStyle = INK; rr(g, -w / 2 - 10, -h / 2 - 10, w + 20, h + 20, 18); g.fill(); g.fillStyle = '#0C1A24'; rr(g, -w / 2, -h / 2, w, h, 10); g.fill();
  const q = w / 300, pul = 0.5 + 0.5 * sin(u * 5); g.scale(q, q); g.lineJoin = 'round';
  g.beginPath(); g.moveTo(-110, -10); g.bezierCurveTo(-90, -80, 60, -90, 115, -25); g.bezierCurveTo(125, 10, 85, 65, 20, 72); g.bezierCurveTo(-55, 82, -120, 45, -110, -10); g.closePath();
  g.fillStyle = '#B06A5A'; g.fill(); g.lineWidth = 5; g.strokeStyle = '#E8E0D0'; g.stroke();
  const gr = g.createRadialGradient(40, 10, 4, 40, 10, 80); gr.addColorStop(0, `rgba(255,70,50,${0.55 + 0.35 * pul})`); gr.addColorStop(1, 'rgba(255,70,50,0)'); g.fillStyle = gr; g.fillRect(-150, -110, 300, 220);
  g.strokeStyle = 'rgba(120,220,255,0.35)'; g.lineWidth = 2; const sy = -100 + ((u * 120) % 200); g.beginPath(); g.moveTo(-140, sy); g.lineTo(140, sy); g.stroke();
  fitText(g, 'LIVER', 0, 92, 160, 34, { col: '#9CE0FF' }); g.restore(); }

// the bathtub-size soup bowl on the table (plate px: x, y = the bowl's rim centre, w = rim width), steam curls, a giant spoon handle
export function giantBowl(g, x, y, w, u) { g.save(); g.translate(x, y); const h = w * 0.42; g.lineJoin = 'round'; g.lineWidth = max(6, w * 0.012); g.strokeStyle = INK;
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(0, h * 1.05, w * 0.42, h * 0.16, 0, 0, 7); g.fill();
  g.fillStyle = '#F4F0E8'; g.beginPath(); g.moveTo(-w / 2, 0); g.bezierCurveTo(-w / 2, h * 0.9, -w * 0.2, h * 1.05, 0, h * 1.05); g.bezierCurveTo(w * 0.2, h * 1.05, w / 2, h * 0.9, w / 2, 0); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#2E7AD0'; g.fillRect(-w * 0.47, h * 0.25, w * 0.94, h * 0.08);
  g.fillStyle = '#E8B84A'; g.beginPath(); g.ellipse(0, 0, w / 2, h * 0.18, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#F2D27A'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(-w * 0.35 + i * w * 0.085, (i % 3 - 1) * h * 0.05, w * 0.03, h * 0.03, 0, 0, 7); g.fill(); }   // noodles
  g.fillStyle = '#E8823A'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(-w * 0.28 + i * w * 0.11, ((i * 7) % 3 - 1) * h * 0.06, w * 0.014, 0, 7); g.fill(); }   // carrots
  g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = w * 0.012; g.lineCap = 'round'; for (let i = 0; i < 4; i++) { const sx = -w * 0.3 + i * w * 0.2, ph = u * 1.6 + i; g.beginPath(); for (let k = 0; k <= 12; k++) { const yy = -h * 0.1 - k * h * 0.07; g.lineTo(sx + sin(ph + k * 0.6) * w * 0.025, yy - ((u * 40) % 20)); } g.stroke(); }
  g.strokeStyle = INK; g.lineWidth = max(6, w * 0.012); g.fillStyle = '#C8CCD4'; g.save(); g.translate(w * 0.3, -h * 0.05); g.rotate(0.6); rr(g, -w * 0.025, -h * 1.3, w * 0.05, h * 1.3, w * 0.02); g.fill(); g.stroke(); g.restore();
  g.restore(); }

export function ivBag(g, x, y, s) { g.save(); g.translate(x, y); g.lineWidth = 6; g.strokeStyle = INK; g.fillStyle = 'rgba(220,240,255,0.85)'; rr(g, -s * 0.3, 0, s * 0.6, s * 0.8, s * 0.1); g.fill(); g.stroke(); g.fillStyle = 'rgba(120,190,240,0.5)'; rr(g, -s * 0.26, s * 0.3, s * 0.52, s * 0.46, s * 0.08); g.fill(); g.restore(); }

// the back of a medicine box, a magnifying glass slides over the tiny letters (plate px, centre x, y)
export function tinyLetters(g, x, y, u) { const k = Math.max(0, Math.min(1, u / 0.55)), e = k * k * (3 - 2 * k), W = 620, H = 900; g.save(); g.translate(x, y); g.rotate(-0.04); g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = INK; g.fillStyle = '#F4F6FA'; g.beginPath(); g.roundRect(-W / 2, -H / 2, W, H, 26); g.fill(); g.stroke(); g.fillStyle = '#2FA860'; g.fillRect(-W / 2 + 8, -H / 2 + 8, W - 16, 110);
  g.fillStyle = '#A8B0C0'; for (let i = 0; i < 13; i++) if (i !== 6) g.fillRect(-W / 2 + 60, -260 + i * 50, (W - 120) * (0.62 + 0.38 * ((i * 37) % 10) / 10), 14); g.fillStyle = '#C8283A'; g.font = '700 22px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ACETAMINOPHEN', 0, 46);
  const mx = 420 * (1 - e), my = 46 + 380 * (1 - e) + 6 * Math.sin(u * 5), R = 250; g.save(); g.translate(mx, my); g.rotate(0.75); g.fillStyle = '#7A4A2A'; g.beginPath(); g.roundRect(R - 6, -32, 330, 64, 26); g.fill(); g.stroke(); g.restore();
  g.save(); g.beginPath(); g.arc(mx, my, R, 0, 7); g.fillStyle = '#FFFFFF'; g.fill(); g.clip(); g.fillStyle = '#C8283A'; g.font = '900 50px "Arial Black", Arial'; g.fillText('ACETAMINOPHEN', mx * 0.2, 46 + (my - 46) * 0.2); g.fillStyle = '#A8B0C0'; g.fillRect(-300, -60, 600, 26); g.fillRect(-300, 130, 600, 26); g.restore(); g.lineWidth = 30; g.strokeStyle = INK; g.beginPath(); g.arc(mx, my, R, 0, 7); g.stroke(); g.lineWidth = 14; g.strokeStyle = '#C8CCD4'; g.stroke(); g.restore(); }
