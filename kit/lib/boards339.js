// kit/lib/boards339.js (W8e 12-20): s339 "What If You Fell Out of Bed": 1 board + 2 props + 1 overlay. Boards 1080x1920, u = seconds since the board started.
// Facts (v3\s339-fell-out-of-bed\facts.md): falls from bed are a common home injury; a broken arm bone is an ordinary result. Cartoon level: NO blood, NO gore, NO flashing, NO faces on objects.
//   armBoard339  the arm bones (upper arm, elbow, forearm) on a deep-blue board; the forearm snaps with a steady crack, small spark lines, a red ring pulses at the break
// Props: pad339 (a game controller), xray339 (an X-ray film of an arm with a clean break)
// Overlay: zzz339 (floating Z letters beside a sleeping head, plate px)
import { INK, ss, lerp, grain, vig, rad, rnd } from './boards.js';
import { addProp } from './acts.js';
const { sin, cos, PI, max, min } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const dot = (g, x, y, r, c) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = c; g.fill(); };

// ---------- props ----------
addProp('pad339', 6, 'h', { rot: -PI / 2, use: [0, 0], band: 3, draw(g) {   // rot/use/band as the K2-proven xray285 / pizzabox285; the pad is drawn LONG ALONG y so it reads horizontal once held
  g.rotate(PI / 2); rr(g, -6, -2.4, 12, 4.8, 2.2); g.fillStyle = '#1E1E22'; g.fill(); g.lineWidth = 0.3; g.strokeStyle = INK; g.stroke(); dot(g, -3.6, 1.6, 2, '#1E1E22'); dot(g, 3.6, 1.6, 2, '#1E1E22');
  dot(g, 3.4, -0.6, 0.7, '#E8473B'); dot(g, 2.2, 0.4, 0.7, '#3AD86A'); dot(g, -3.2, -0.4, 0.9, '#5A5E68'); g.fillStyle = 'rgba(120,190,255,0.9)'; g.fillRect(-1.2, -1.9, 2.4, 0.8); } });
// an X-ray film: a dark-blue sheet, the arm bones (two long bones), the forearm bone snapped clean in the middle, a small red ring at the break
addProp('xray339', 10, 'h', { rot: -PI / 2, use: [0, 0], band: 6, draw(g) {   // rot/use/band as the K2-proven xray285
  g.lineJoin = 'round'; g.lineCap = 'round'; g.lineWidth = 0.5; g.strokeStyle = INK; rr(g, -6, -7.6, 12, 15.2, 1); g.fillStyle = '#0E2A4A'; g.fill(); g.stroke();
  g.strokeStyle = '#EAF4FF'; g.lineWidth = 2.3; g.beginPath(); g.moveTo(-1.4, -6.2); g.lineTo(-1.2, -0.6); g.stroke(); g.beginPath(); g.moveTo(-0.3, 1.2); g.lineTo(0.2, 6.4); g.stroke();   // the bone, snapped, the lower half shifted
  g.lineWidth = 1.5; g.beginPath(); g.moveTo(2.3, -6.2); g.lineTo(2.4, 6.4); g.stroke();   // the second forearm bone, whole
  dot(g, -1.5, -6.6, 1.5, '#EAF4FF'); dot(g, 2.3, -6.6, 1.1, '#EAF4FF'); dot(g, 0.3, 6.8, 1.6, '#EAF4FF');
  g.strokeStyle = '#0E2A4A'; g.lineWidth = 0.7; g.beginPath(); g.moveTo(-2.6, 0.1); g.lineTo(0.8, 0.5); g.stroke();   // the clean break line
  g.strokeStyle = '#FF4A3A'; g.lineWidth = 0.55; g.beginPath(); g.arc(-0.6, 0.3, 2.6, 0, 7); g.stroke();
} });

// ---------- board: the arm bone cracks ----------
export function armBoard339(g, u) {
  g.fillStyle = rad(g, 540, 940, 80, 1350, [[0, '#2B6A8F'], [0.6, '#16345A'], [1, '#08142B']]); g.fillRect(0, 0, 1080, 1920);
  const k = ss(u / 0.25), snap = ss((u - 0.45) / 0.18), glow = 0.5 + 0.5 * sin(u * 6);
  g.save(); g.translate(540, 980); g.scale(0.93 + 0.07 * k, 0.93 + 0.07 * k); g.translate(-540, -980);
  g.lineCap = 'round'; g.lineJoin = 'round';
  // the soft arm shape around the bones (a faint skin glow, no detail)
  g.beginPath(); g.moveTo(130, 800); g.bezierCurveTo(330, 700, 560, 760, 700, 900); g.bezierCurveTo(820, 1040, 900, 1180, 980, 1210); g.lineTo(950, 1330); g.bezierCurveTo(840, 1330, 700, 1180, 560, 1050);
  g.bezierCurveTo(400, 900, 260, 960, 110, 960); g.closePath(); g.fillStyle = 'rgba(90,150,200,0.28)'; g.fill(); g.lineWidth = 9; g.strokeStyle = '#7FB6E8'; g.stroke();
  const bone = (pts, wd) => { g.strokeStyle = '#EAF4FF'; g.lineWidth = wd; g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke(); };
  const knob = (x, y, r) => dot(g, x, y, r, '#EAF4FF');
  // the upper arm bone and the elbow
  bone([[170, 880], [560, 900]], 46); knob(150, 880, 44); knob(150, 920, 30); knob(600, 905, 58); knob(620, 960, 40);
  // the forearm: two bones; the upper one snaps in the middle, the lower half drops by `snap`
  bone([[650, 960], [800, 1040]], 38); bone([[800 + 40 * snap, 1040 + 62 * snap], [940, 1260 + 8 * snap]], 38); knob(960, 1270 + 8 * snap, 34);
  bone([[650, 1040], [940, 1330]], 30); knob(965, 1345, 30);
  // the crack: a steady zigzag at the break, a gap that opens, sparks (steady, no flicker)
  if (snap > 0) {
    g.strokeStyle = '#0B1B3A'; g.lineWidth = 14; g.beginPath(); g.moveTo(790, 1000); g.lineTo(812, 1030); g.lineTo(784, 1058); g.lineTo(826, 1090); g.stroke();
    g.strokeStyle = '#FFD23A'; g.lineWidth = 9; for (let i = 0; i < 8; i++) { const a = -0.6 + i * 0.5 + 0.2 * rnd(i), r0 = 70 + 12 * rnd(i + 3), r1 = r0 + (52 + 40 * rnd(i + 9)) * snap; g.beginPath(); g.moveTo(806 + cos(a) * r0, 1040 + sin(a) * r0); g.lineTo(806 + cos(a) * r1, 1040 + sin(a) * r1); g.stroke(); }
    g.beginPath(); g.arc(806, 1042, (120 + 8 * glow) * snap, 0, 7); g.lineWidth = 12; g.strokeStyle = 'rgba(255,74,58,0.95)'; g.stroke();
  }
  g.restore(); vig(g, 0.3, 520, 1300); grain(g, u);
}

// ---------- overlay: Z letters floating up beside a sleeping head (plate px; hx, hy = head centre, r = head radius, f = +1 right / -1 left) ----------
export function zzz339(g, hx, hy, r, f, t, k = 1) {
  if (k <= 0) return; g.save(); g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let i = 0; i < 3; i++) { const ph = ((t * 0.55 + i / 3) % 1), s = (0.55 + 0.45 * i) * r * 0.9 * (0.6 + 0.6 * ph), x = hx + f * (1.6 + 0.5 * i + 0.4 * ph) * r, y = hy - (0.9 + 1.5 * ph) * r;
    g.globalAlpha = k * Math.min(1, ph * 4) * (1 - ph * 0.7); g.font = `900 ${s * 1.7}px system-ui,sans-serif`; g.lineWidth = s * 0.16; g.strokeStyle = INK; g.strokeText('Z', x, y); g.fillStyle = '#FFFFFF'; g.fillText('Z', x, y); }
  g.restore();
}
