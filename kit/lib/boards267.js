// kit/lib/boards267.js (W4e 12-18): s267 "What If You Closed a Car Door on Your Finger". Boards 1080x1920, u = s since the board started. Every label through fitText.
// Facts (v3\s267-crushed-finger-car-door\facts.md): a slammed door crushes the fingertip; it throbs, blood under the nail turns it dark purple; the bone tip can crack
// and the nail bed (the skin under the nail) can split; the doctor numbs the finger, takes the nail off and stitches the nail bed. Cartoon only: no blood, no gore.
//   crushBoard   close: the car door edge slams shut on four fingertips (a star, the fingertips flush red on the SAME skin), OUCH!
//   nailBoard    a fingertip cut in half (side view): the purple nail on top, the bone tip inside cracks on o.crack, CRACKED
//   stitchBoard  the fingertip from above under the exam lamp, no nail (pink nail bed), a curved needle puts 3 blue stitches across the split, STITCHES
// Props (plate px or prop units): tub (an ice-cream tub, 12 units tall, centre = the grip), jar (nail | teeth, with a fitText label), bandTip, penlight, syringe,
// tweezers, doorSlab, iceSign (covers the diner2 contest banner: a cone + neon, no words), sunWindow, erSign, painStar, sweat, throb, shelfJars, trayHand.
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs } = Math;
const SKIN = '#F6D3BC', PURPLE = '#4A2466', BED = '#F2A0A8';
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const tag = (g, txt, x, y, w, h, col, k = 1) => { if (k <= 0) return; const s = 0.7 + 0.3 * ss(k); g.save(); g.globalAlpha = cl(k * 2); g.translate(x, y); g.scale(s, s);
  g.fillStyle = INK; rr(g, -w / 2 - 7, -h / 2 - 7, w + 14, h + 14, 20); g.fill(); g.fillStyle = col; rr(g, -w / 2, -h / 2, w, h, 15); g.fill();
  fitText(g, txt, 0, 3, w - 28, h - 18, { col: INK, font: '900 {px}px Impact, "Arial Black", sans-serif' }); g.restore(); };
const star = (g, x, y, R, n, col, a = 1, rot = 0) => { if (a <= 0) return; g.save(); g.globalAlpha = cl(a); g.translate(x, y); g.rotate(rot); g.beginPath();
  for (let i = 0; i < 2 * n; i++) { const q = i % 2 ? R * 0.5 : R, th = i * PI / n; g.lineTo(cos(th) * q, sin(th) * q); } g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = max(3, R * 0.06); g.strokeStyle = INK; g.stroke(); g.restore(); };
export function painStar(g, x, y, R, a, t) { star(g, x, y, R * (1 + 0.1 * sin(t * 18)), 8, '#FFE14D', a, t * 2); star(g, x, y, R * 0.5, 6, '#FF6A3A', a, -t * 2); }
export function sweat(g, hx, hy, r, t, side = 1) { for (let i = 0; i < 2; i++) { const k = fr(t * 0.7 + i * 0.5), x = hx + side * (0.95 + 0.12 * i) * r, y = hy - 0.5 * r + k * 0.9 * r; g.globalAlpha = 1 - k * 0.6;
  g.fillStyle = '#A8E4FF'; g.beginPath(); g.moveTo(x, y - 0.16 * r); g.quadraticCurveTo(x + 0.09 * r, y, x, y + 0.07 * r); g.quadraticCurveTo(x - 0.09 * r, y, x, y - 0.16 * r); g.fill(); g.lineWidth = 0.02 * r; g.strokeStyle = INK; g.stroke(); g.globalAlpha = 1; } }
// throb rings around a fingertip (x, y), size R, red pulses
export function throb(g, x, y, R, t, a = 1) { for (let i = 0; i < 2; i++) { const q = fr(t * 1.6 + i * 0.5); g.save(); g.globalAlpha = a * (1 - q) * 0.9; g.strokeStyle = '#FF3A3A'; g.lineWidth = R * 0.12;
  g.beginPath(); g.arc(x, y, R * (0.5 + 0.9 * q), 0, 7); g.stroke(); g.restore(); } glow(g, x, y, R, 'rgba(255,60,50,0.9)', a * (0.35 + 0.15 * sin(t * 10))); }

// ---------- props (prop units, drawn centred on the grip) ----------
// the ice-cream tub: 12 units tall, pink + cream stripes, a lid, a cone icon (no words), cold drops
export function tub(g, t = 0) { g.lineJoin = 'round'; g.fillStyle = '#FFF4EA'; g.beginPath(); g.moveTo(-6, -5.5); g.lineTo(6, -5.5); g.lineTo(5, 6); g.lineTo(-5, 6); g.closePath(); g.fill();
  g.save(); g.clip(); g.fillStyle = '#FF8FB8'; for (let i = -6; i < 6; i += 3) g.fillRect(i, -6, 1.5, 13); g.restore();
  g.lineWidth = 0.45; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#E8487A'; rr(g, -6.6, -7.2, 13.2, 2.2, 1); g.fill(); g.stroke();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(0, -0.6, 2.6, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#E8B070'; g.beginPath(); g.moveTo(-1.4, 0.2); g.lineTo(1.4, 0.2); g.lineTo(0, 3.6); g.closePath(); g.fill(); g.lineWidth = 0.3; g.stroke();
  g.fillStyle = '#FF8FB8'; g.beginPath(); g.arc(0, -0.5, 1.4, PI, 0); g.fill(); g.stroke();
  g.fillStyle = 'rgba(200,240,255,0.9)'; for (let i = 0; i < 3; i++) { const q = fr(t * 0.6 + i / 3); g.beginPath(); g.ellipse(-4 + 4 * i, -3 + 8 * q, 0.45, 0.7, 0, 0, 7); g.fill(); } }
// a small glass jar (10 units tall), kind 'nail' (a purple fingernail) | 'teeth' (baby teeth), a paper label (fitText) on the front
export function jar(g, kind, lab) { g.lineJoin = 'round'; g.fillStyle = 'rgba(200,235,255,0.55)'; rr(g, -4, -4, 8, 9.5, 1.6); g.fill(); g.lineWidth = 0.4; g.strokeStyle = INK; g.stroke();
  if (kind === 'teeth') { for (let i = 0; i < 6; i++) { const x = -2.6 + (i % 3) * 2.6, y = 4.1 - Math.floor(i / 3) * 1.5; g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(x - 0.8, y - 0.6); g.quadraticCurveTo(x, y - 1.3, x + 0.8, y - 0.6); g.lineTo(x + 0.6, y + 0.6); g.lineTo(x, y + 0.2); g.lineTo(x - 0.6, y + 0.6); g.closePath(); g.fill(); g.lineWidth = 0.22; g.stroke(); } }
  else { g.fillStyle = PURPLE; g.beginPath(); g.moveTo(-2, 3.6); g.quadraticCurveTo(0, 1.4, 2, 3.6); g.quadraticCurveTo(0, 2.6, -2, 3.6); g.fill(); g.fillStyle = '#7A4A9A'; g.beginPath(); g.ellipse(0, 2.9, 1.6, 0.55, 0, PI, 0); g.fill(); g.lineWidth = 0.22; g.stroke();
    g.fillStyle = '#FF5A8A'; g.beginPath(); g.arc(-0.5, -4.6, 0.7, 0, 7); g.arc(0.5, -4.6, 0.7, 0, 7); g.fill(); }   // a little pink bow on the lid
  g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(-3.2, -3, 0.8, 6.5);
  g.fillStyle = kind === 'teeth' ? '#7AB8F0' : '#F2C94C'; rr(g, -4.6, -5.6, 9.2, 2, 0.6); g.fill(); g.lineWidth = 0.35; g.stroke();
  if (lab) { g.fillStyle = '#FFF8E6'; rr(g, -3.4, -2.4, 6.8, 2.6, 0.4); g.fill(); g.lineWidth = 0.2; g.stroke(); fitText(g, lab, 0, -1.05, 6.2, 2.0, { col: INK, font: '900 {px}px Impact, "Arial Black", sans-serif' }); } }
// a white bandage wrapped round a fingertip at (x, y), finger direction ang (rad), r = head radius px
export function bandTip(g, x, y, r, ang) { g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = '#FAFAF6'; g.strokeStyle = INK; g.lineWidth = 0.025 * r; rr(g, -0.11 * r, -0.08 * r, 0.24 * r, 0.16 * r, 0.07 * r); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(150,160,175,0.9)'; g.lineWidth = 0.015 * r; for (const d of [-0.03, 0.04]) { g.beginPath(); g.moveTo(d * r, -0.075 * r); g.lineTo(d * r + 0.02 * r, 0.075 * r); g.stroke(); } g.restore(); }
// a big cartoon fingertip with its nail (for mediums): at (x, y), pointing ang, size r; nail colour col
export function fingerTip(g, x, y, r, ang, col, skin = SKIN) { g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = skin; g.strokeStyle = INK; g.lineWidth = 0.025 * r; rr(g, -0.2 * r, -0.075 * r, 0.3 * r, 0.15 * r, 0.075 * r); g.fill(); g.stroke();
  g.fillStyle = col; rr(g, -0.02 * r, -0.075 * r, 0.11 * r, 0.09 * r, 0.04 * r); g.fill(); g.lineWidth = 0.015 * r; g.stroke(); g.restore(); }
export function penlight(g, x, y, r, ang, on = 1) { g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = '#C9CED6'; g.strokeStyle = INK; g.lineWidth = 0.02 * r; rr(g, -0.05 * r, -0.03 * r, 0.32 * r, 0.06 * r, 0.02 * r); g.fill(); g.stroke();
  if (on) { g.fillStyle = 'rgba(255,250,200,0.45)'; g.beginPath(); g.moveTo(0.27 * r, -0.02 * r); g.lineTo(0.75 * r, -0.14 * r); g.lineTo(0.75 * r, 0.14 * r); g.lineTo(0.27 * r, 0.02 * r); g.closePath(); g.fill(); } g.restore(); }
export function syringe(g, x, y, r, ang) { g.save(); g.translate(x, y); g.rotate(ang); g.strokeStyle = INK; g.lineWidth = 0.02 * r; g.fillStyle = 'rgba(220,240,255,0.9)'; rr(g, -0.04 * r, -0.04 * r, 0.3 * r, 0.08 * r, 0.02 * r); g.fill(); g.stroke();
  g.fillStyle = '#7AC8F0'; g.fillRect(0.06 * r, -0.03 * r, 0.16 * r, 0.06 * r); g.beginPath(); g.moveTo(-0.04 * r, 0); g.lineTo(-0.12 * r, 0); g.stroke(); g.fillStyle = '#E8E8E8'; g.fillRect(-0.15 * r, -0.05 * r, 0.03 * r, 0.1 * r);
  g.lineWidth = 0.012 * r; g.beginPath(); g.moveTo(0.26 * r, 0); g.lineTo(0.4 * r, 0); g.stroke(); g.restore(); }
export function tweezers(g, x, y, r, ang, nail = 1) { g.save(); g.translate(x, y); g.rotate(ang); g.strokeStyle = INK; g.lineWidth = 0.035 * r; g.lineCap = 'round';
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(-0.04 * r, s * 0.03 * r); g.lineTo(0.34 * r, s * 0.008 * r); g.stroke(); } g.strokeStyle = '#D8DEE6'; g.lineWidth = 0.018 * r; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(-0.04 * r, s * 0.03 * r); g.lineTo(0.34 * r, s * 0.008 * r); g.stroke(); }
  if (nail) { g.translate(0.4 * r, 0); g.fillStyle = PURPLE; g.strokeStyle = INK; g.lineWidth = 0.015 * r; g.beginPath(); g.ellipse(0, 0, 0.09 * r, 0.065 * r, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(-0.02 * r, -0.02 * r, 0.04 * r, 0.015 * r, 0, 0, 7); g.fill(); }
  g.restore(); }
// the car door closing: its edge at x = ex (plate px), from y0 (window top) to y1, the door body to the side `side` (1 = right of the edge); belt line at yb
export function doorSlab(g, ex, y0, y1, yb, side, r) { const W = 9 * r * side, x1 = ex + W; g.save(); g.lineJoin = 'round';
  g.fillStyle = 'rgba(170,215,255,0.35)'; g.fillRect(min(ex, x1), y0, abs(W), yb - y0);                                  // the window glass
  g.fillStyle = '#1A2A9A'; g.fillRect(min(ex, x1), y0 - 0.12 * r, abs(W), 0.14 * r); g.fillRect(ex - (side < 0 ? 0.14 * r : 0), y0, 0.14 * r, yb - y0);   // the window frame
  g.fillStyle = lin(g, ex, 0, ex + 2 * r * side, 0, [[0, '#2448D8'], [1, '#1A36B0']]); g.fillRect(min(ex, x1), yb, abs(W), y1 - yb);                         // the door body
  g.fillStyle = '#0E1440'; g.fillRect(ex - (side < 0 ? 0.08 * r : 0), y0, 0.08 * r, y1 - y0);                              // the rubber seal on the edge
  g.fillStyle = '#C9CED6'; rr(g, ex + side * 0.5 * r - (side < 0 ? 0.6 * r : 0), yb + 0.5 * r, 0.6 * r, 0.12 * r, 0.06 * r); g.fill();   // the handle
  g.strokeStyle = INK; g.lineWidth = 0.03 * r; g.strokeRect(min(ex, x1), y0 - 0.12 * r, abs(W), y1 - y0 + 0.12 * r); g.beginPath(); g.moveTo(min(ex, x1), yb); g.lineTo(max(ex, x1), yb); g.stroke(); g.restore(); }
// covers the diner2 contest banner (centre bn): an ice-cream shop sign: a big cone + wavy pastel neon, no words
export function iceSign(g, bn, t) { g.save(); g.fillStyle = '#3A1E4A'; rr(g, bn[0] - 520, bn[1] - 110, 1040, 220, 30); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  glow(g, bn[0], bn[1], 520, 'rgba(255,150,200,0.9)', 0.45 + 0.05 * sin(t * 7)); g.translate(bn[0], bn[1] + 5);
  g.fillStyle = '#E8B070'; g.beginPath(); g.moveTo(-50, -10); g.lineTo(50, -10); g.lineTo(0, 95); g.closePath(); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  for (const [x, y, c] of [[-30, -40, '#FF8FB8'], [30, -40, '#FFF4C8'], [0, -80, '#8FD8B8']]) { g.fillStyle = c; g.beginPath(); g.arc(x, y, 42, 0, 7); g.fill(); g.stroke(); }
  g.lineCap = 'round'; g.lineWidth = 14; for (const d of [-1, 1]) { g.strokeStyle = d < 0 ? '#FF8FB8' : '#8FD8F8'; g.beginPath(); for (let x = 140; x <= 440; x += 20) { const y = -10 + 14 * sin(x / 50 + t * 3); x === 140 ? g.moveTo(d * x, y) : g.lineTo(d * x, y); } g.stroke(); }
  g.restore(); }
// a hot sunny window (plate px rect)
export function sunWindow(g, x0, y0, x1, y1, t) { const W = x1 - x0, H = y1 - y0; g.save(); g.fillStyle = lin(g, 0, y0, 0, y1, [[0, '#FFC66A'], [1, '#FFE8B8']]); g.fillRect(x0, y0, W, H);
  glow(g, x0 + 0.65 * W, y0 + 0.3 * H, 0.5 * W, 'rgba(255,230,120,1)', 0.9); g.fillStyle = '#FFF2A0'; g.beginPath(); g.arc(x0 + 0.65 * W, y0 + 0.3 * H, 0.1 * W * (1 + 0.04 * sin(t * 5)), 0, 7); g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 0.012 * W; for (let i = 0; i < 3; i++) { const y = y0 + (0.6 + 0.12 * i) * H; g.beginPath(); for (let x = x0; x <= x1; x += W / 12) { const yy = y + 0.015 * H * sin(x / W * 12 + t * 6 + i); x === x0 ? g.moveTo(x, yy) : g.lineTo(x, yy); } g.stroke(); }
  g.strokeStyle = '#F4F4F0'; g.lineWidth = 0.04 * W; g.strokeRect(x0, y0, W, H); g.beginPath(); g.moveTo((x0 + x1) / 2, y0); g.lineTo((x0 + x1) / 2, y1); g.stroke(); g.restore(); }
export function erSign(g, x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); glow(g, 0, 0, 260, 'rgba(255,60,60,0.9)', 0.35 + 0.05 * sin(t * 6));
  g.fillStyle = INK; rr(g, -210, -60, 420, 120, 18); g.fill(); g.fillStyle = '#E8203A'; rr(g, -200, -50, 400, 100, 14); g.fill();
  fitText(g, 'EMERGENCY', 0, 4, 360, 72, { col: '#FFFFFF', font: '900 {px}px Impact, "Arial Black", sans-serif' }); g.restore(); }
// a wall shelf (plate px, centre x, top y, width w) on two brackets, with the teeth jar (left) and the nail jar (right, pops in at k); s = jar scale
export function shelfJars(g, x, y, w, s, k, t) { g.save(); g.fillStyle = '#B8834A'; rr(g, x - w / 2, y, w, 0.06 * w, 0.01 * w); g.fill(); g.lineWidth = 0.008 * w; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#8A5A2A'; for (const d of [-0.32, 0.32]) { g.beginPath(); g.moveTo(x + d * w - 0.02 * w, y + 0.06 * w); g.lineTo(x + d * w + 0.02 * w, y + 0.06 * w); g.lineTo(x + d * w + 0.02 * w, y + 0.2 * w); g.closePath(); g.fill(); g.stroke(); }
  for (const [dx, kind, lab] of [[-0.2, 'teeth', 'BABY TEETH'], [0.2, 'nail', 'NAIL']]) { const jx = x + dx * w, jy = y - 5.5 * s, rk = dx > 0 ? 0.07 * Math.exp(-t * 0.0) * sin(t * 9) * (0.5 + 0.5 * sin(t * 1.3)) : 0; g.save(); g.translate(jx, y); g.rotate(rk); g.translate(0, jy - y); g.scale(s, s); jar(g, kind); g.restore();
    if (dx > 0) for (let i = 0; i < 3; i++) star(g, jx + (4.5 - 2 * i) * s, jy - (5 + 2.5 * (i % 2)) * s, (0.9 + 0.5 * sin(t * 7 + i * 2)) * s, 4, '#FFF2A0', 0.9, t * 2 + i);
    g.save(); g.translate(jx, y); g.rotate(rk); g.translate(-jx, -y); g.fillStyle = '#FFF8E6'; g.beginPath(); g.roundRect(jx - 3.8 * s, jy - 2.9 * s, 7.6 * s, 3.2 * s, 0.4 * s); g.fill(); g.lineWidth = 0.25 * s; g.strokeStyle = INK; g.stroke();
    fitText(g, lab, jx, jy - 1.25 * s, 7.0 * s, 2.6 * s, { col: INK, font: '900 {px}px Impact, "Arial Black", sans-serif' }); g.restore(); }
  g.restore();
  if (k > 0.6) { g.save(); glow(g, x + 0.2 * w, y - 6 * s, 9 * s, 'rgba(255,240,150,0.9)', 0.3 * ss((k - 0.6) / 0.4)); g.restore(); } }
// the close insert: his forearm comes in from the bottom-left edge and lies on a blue paper tray, index finger out; purple nail; a split opens under its tip at o.split
export function trayHand(g, cx, cy, S, u, o = {}) { const sk = o.skin || SKIN, sp = ss((u - (o.split ?? 99)) / 0.35); g.save(); g.translate(cx, cy); g.scale(S, S); g.lineJoin = 'round'; g.lineCap = 'round';
  g.fillStyle = '#8FC8EE'; g.beginPath(); g.moveTo(-900, 120); g.lineTo(700, 60); g.lineTo(760, 420); g.lineTo(-900, 520); g.closePath(); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();   // the paper tray
  g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 4; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-880, 170 + i * 70); g.lineTo(720, 110 + i * 64); g.stroke(); }
  g.strokeStyle = INK; g.lineWidth = 150; g.beginPath(); g.moveTo(-1000, 520); g.lineTo(-330, 230); g.stroke(); g.strokeStyle = sk; g.lineWidth = 134; g.stroke();   // the forearm (from the frame edge)
  g.fillStyle = '#5ABFD8'; g.beginPath(); g.ellipse(-860, 560, 120, 150, -0.4, 0, 7); g.fill();   // the tee sleeve edge is off frame; a cuff hint
  g.fillStyle = sk; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.ellipse(-230, 220, 170, 120, -0.15, 0, 7); g.fill(); g.stroke();   // the back of the hand
  for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(-150 + i * 22, 300 + i * 10, 70, 44, 0.2, 0, 7); g.fill(); g.stroke(); }                 // curled fingers
  rr(g, -110, 120, 470, 104, 52); g.fill(); g.stroke();                                                                                  // the index finger, pointing right
  g.strokeStyle = 'rgba(120,70,50,0.35)'; g.lineWidth = 5; for (const x of [70, 200]) { g.beginPath(); g.moveTo(x, 130); g.quadraticCurveTo(x + 8, 172, x, 214); g.stroke(); }
  glow(g, 300, 172, 150, 'rgba(255,60,50,0.9)', 0.25 + 0.08 * sin(u * 9)); throb(g, 290, 165, 170, u, 0.7);
  g.fillStyle = o.nail || PURPLE; rr(g, 228, 128, 118, 66, 26); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.3)'; rr(g, 246, 138, 60, 14, 7); g.fill();
  if (sp > 0) { g.fillStyle = '#B0203A'; g.beginPath(); g.moveTo(232, 206); g.quadraticCurveTo(290, 206 + 16 * sp, 352, 204); g.quadraticCurveTo(290, 210 - 4 * sp, 232, 206); g.closePath(); g.fill(); g.lineWidth = 4; g.strokeStyle = '#6A1020'; g.stroke(); }
  g.restore(); }

// ---------- boards ----------
// 1. CRUSH: the door edge slams shut on four fingertips (slam at o.slam s)
export function crushBoard(g, u, o = {}) { const sl = o.slam ?? 0.12, k = ss((u - sl + 0.18) / 0.18), hit = u > sl ? 1 : 0, e = hit * Math.exp(-(u - sl) * 5), sh = 16 * e * sin((u - sl) * 60), sk = o.skin || SKIN;
  g.save(); g.translate(sh, 0.6 * sh);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#7FC8FF'], [0.55, '#D8F0FF'], [0.56, '#3A3F52'], [1, '#2A2E40']]); g.fillRect(-40, -40, 1160, 2000);
  glow(g, 820, 300, 520, 'rgba(255,240,170,1)', 0.8); g.fillStyle = '#FFF2A0'; g.beginPath(); g.arc(820, 300, 70, 0, 7); g.fill();                       // the hot sun outside
  g.fillStyle = '#E8603A'; g.fillRect(-40, 760, 560, 300); g.fillStyle = '#6AC8A0'; g.fillRect(560, 820, 600, 240);                                        // the lot outside
  g.fillStyle = lin(g, 0, 0, 380, 0, [[0, '#0E1A6A'], [1, '#1A2A9A']]); g.fillRect(-40, 1040, 470, 940); g.fillStyle = '#E8503A'; g.fillRect(-40, 1180, 330, 800);   // the door frame + the tomato seat edge
  g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(-40, 1040, 470, 960);
  // his hand: the forearm from the bottom-left edge, four fingers curled over the frame edge (tips at x ~ 520)
  g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 230; g.beginPath(); g.moveTo(-120, 2050); g.lineTo(240, 1560); g.stroke(); g.strokeStyle = sk; g.lineWidth = 206; g.stroke();
  g.fillStyle = sk; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.ellipse(300, 1430, 200, 170, -0.5, 0, 7); g.fill(); g.stroke();
  const fl = [1170, 1270, 1370, 1462];
  for (let i = 0; i < 4; i++) { const y = fl[i]; rr(g, 300, y - 44, 300 - 18 * i, 88, 44); g.fill(); g.stroke(); const fx = 560 - 18 * i; glow(g, fx, y, 110, 'rgba(255,40,40,0.95)', 0.55 * hit * (0.8 + 0.2 * sin(u * 12 + i))); }
  // the door: its edge slides from the right to x = 500 (over the fingertips)
  const ex = lerp(1300, 500, k) + 14 * e; g.fillStyle = lin(g, ex, 0, ex + 500, 0, [[0, '#2A50E8'], [1, '#1A36B0']]); g.fillRect(ex, 1000, 900, 1000);
  g.fillStyle = 'rgba(170,215,255,0.35)'; g.fillRect(ex, -40, 900, 1040); g.fillStyle = '#1A2A9A'; g.fillRect(ex, -40, 60, 1060); g.fillStyle = '#0E1440'; g.fillRect(ex - 12, -40, 34, 2080);
  g.fillStyle = '#C9CED6'; rr(g, ex + 160, 1200, 220, 50, 25); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(ex - 12, -60, 960, 2100);
  g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(ex + 70, 1040, 26, 900);
  if (hit) { painStar(g, 470, 1300, 230 * (0.9 + 0.3 * e), cl((u - sl) / 0.08), u); for (let i = 0; i < 6; i++) { const a = -PI / 2 + (i - 2.5) * 0.45, d = 280 + 120 * ss((u - sl) / 0.3);
      g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(470 + cos(a) * 250, 1300 + sin(a) * 250); g.lineTo(470 + cos(a) * d, 1300 + sin(a) * d); g.stroke(); } }
  g.restore();
  tag(g, 'OUCH!', 540, 560, 520, 170, '#FFE14D', hit * ss((u - sl) / 0.15)); vig(g, 0.45); grain(g, u); }

// 2. NAIL CUTAWAY: a fingertip cut in half, side view: purple nail on top, the bone tip cracks on o.crack
export function nailBoard(g, u, o = {}) { const cr = ss((u - (o.crack ?? 1.2)) / 0.12), sk = o.skin || SKIN, cam = 1 + 0.05 * ss(u / 2), pul = 0.5 + 0.5 * sin(u * 9);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#3A2A8A'], [1, '#1A1450']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 9; i++) glow(g, rnd(i) * 1080, rnd(i + 3) * 1920, 90 + 60 * rnd(i + 7), 'rgba(140,180,255,0.6)', 0.18);
  g.save(); g.translate(540, 1000); g.scale(cam, cam); g.translate(-540, -1000); g.lineJoin = 'round';
  // the finger (cut plane), from the left edge, tip at x ~ 900
  g.fillStyle = sk; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(-40, 700); g.lineTo(700, 700); g.bezierCurveTo(940, 700, 1000, 900, 980, 1060); g.bezierCurveTo(960, 1260, 820, 1320, 660, 1320); g.lineTo(-40, 1320); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = shade(sk, -0.08); g.beginPath(); g.moveTo(-40, 760); g.lineTo(690, 760); g.bezierCurveTo(880, 760, 930, 920, 915, 1060); g.bezierCurveTo(900, 1210, 800, 1260, 660, 1260); g.lineTo(-40, 1260); g.closePath(); g.fill();   // the cut flesh
  glow(g, 760, 980, 300, 'rgba(255,50,50,0.9)', 0.25 + 0.2 * pul); throb(g, 900, 760, 260, u, 0.8);
  // the nail on top (purple: blood under it), the nail bed under it (pink)
  g.fillStyle = BED; g.beginPath(); g.moveTo(360, 690); g.lineTo(820, 690); g.quadraticCurveTo(900, 700, 930, 760); g.lineTo(900, 772); g.quadraticCurveTo(860, 730, 800, 728); g.lineTo(360, 728); g.closePath(); g.fill();
  g.fillStyle = PURPLE; g.beginPath(); g.moveTo(350, 640); g.lineTo(820, 640); g.quadraticCurveTo(930, 650, 960, 740); g.lineTo(915, 752); g.quadraticCurveTo(880, 690, 810, 688); g.lineTo(350, 690); g.closePath(); g.fill(); g.lineWidth = 9; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(420, 652, 300, 12);
  // the bone: a long bone from the left, its tip (a rounded tuft) under the nail
  g.fillStyle = lin(g, 0, 860, 0, 1120, [[0, '#FFF6E0'], [1, '#E8D8B0']]); g.beginPath(); g.moveTo(-40, 880); g.lineTo(560, 880); g.quadraticCurveTo(640, 870, 680, 900); g.bezierCurveTo(800, 860, 840, 960, 800, 1010); g.bezierCurveTo(840, 1080, 760, 1140, 680, 1090); g.quadraticCurveTo(640, 1120, 560, 1110); g.lineTo(-40, 1110); g.closePath(); g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(200,170,120,0.6)'; g.lineWidth = 5; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(40 + i * 120, 920); g.lineTo(90 + i * 120, 1070); g.stroke(); }
  // the crack: a jagged dark line across the bone tip, opening
  if (cr > 0) { const pts = [[700, 870], [722, 930], [690, 975], [735, 1030], [705, 1100]]; g.strokeStyle = INK; g.lineWidth = 14 + 6 * cr; g.lineCap = 'round'; g.beginPath(); pts.slice(0, 1 + Math.round(4 * cr)).forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke();
    star(g, 760, 860, 120 * cr, 7, '#FFE14D', cr * (1 - 0.6 * ss((u - (o.crack ?? 1.2) - 0.4) / 0.4)), u * 3); }
  g.restore();
  // a tag pointer on the bone tip
  if (cr > 0.3) { g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(780, 520); g.lineTo(730, 860); g.stroke(); } tag(g, 'CRACKED', 770, 450, 440, 140, '#FF8A5A', cr); g.strokeStyle = INK; g.lineWidth = 12;
  tag(g, 'NAIL', 300, 470, 260, 110, '#C8A8F0', ss(u / 0.3)); if (u > 0.2) { g.beginPath(); g.moveTo(330, 530); g.lineTo(480, 640); g.stroke(); }
  vig(g, 0.4); grain(g, u); }

// 3. STITCHES: the fingertip from above under the exam lamp, the nail is off (pink bed), 3 blue stitches close the split
export function stitchBoard(g, u, o = {}) { const st = cl(u / (o.dur ?? 1.9)) * 3.1, sk = o.skin || SKIN;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#1E7A8A'], [1, '#0E3A50']]); g.fillRect(0, 0, 1080, 1920);
  glow(g, 540, 760, 760, 'rgba(255,250,220,0.95)', 0.55); g.fillStyle = '#F4F1EA'; g.beginPath(); g.ellipse(540, 150, 230, 70, 0, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); glow(g, 540, 170, 200, 'rgba(255,255,230,1)', 0.8);
  g.fillStyle = '#9FD0F0'; g.beginPath(); g.moveTo(0, 1250); g.quadraticCurveTo(540, 1160, 1080, 1250); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.closePath(); g.fill(); g.stroke();   // the blue drape
  // the finger from the bottom edge (pointing up), tip at y ~ 520
  g.fillStyle = sk; g.lineWidth = 12; g.strokeStyle = INK; rr(g, 330, 470, 420, 1600, 210); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(120,70,50,0.35)'; g.lineWidth = 7; for (const y of [1180, 1500]) { g.beginPath(); g.moveTo(370, y); g.quadraticCurveTo(540, y + 24, 710, y); g.stroke(); }
  g.fillStyle = BED; rr(g, 400, 560, 280, 360, 120); g.fill(); g.lineWidth = 8; g.strokeStyle = '#C86A7A'; g.stroke();   // the nail bed (no nail)
  // the split: a dark line across the bed near the tip, closing as the stitches go in
  const gape = 1 - 0.85 * cl(st / 3); g.fillStyle = '#8A1028'; g.beginPath(); g.moveTo(420, 700); g.quadraticCurveTo(540, 700 + 26 * gape, 660, 700); g.quadraticCurveTo(540, 700 - 22 * gape, 420, 700); g.closePath(); g.fill();
  for (let i = 0; i < 3; i++) { const kk = cl(st - i); if (kk <= 0) continue; const x = 470 + 70 * i; g.strokeStyle = '#1E5AD8'; g.lineWidth = 9; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x - 14, 660); g.lineTo(lerp(x - 14, x + 14, kk), lerp(660, 740, kk)); g.stroke(); if (kk > 0.5) { const q = ss((kk - 0.5) * 2); g.beginPath(); g.moveTo(x + 14, 660); g.lineTo(x + 14 - 28 * q, 660 + 80 * q); g.stroke(); } }
  const i = min(2, Math.floor(st)), f = fr(st), nx = 470 + 70 * i + 40 + 30 * sin(f * PI), ny = 620 - 70 * sin(f * PI);
  g.strokeStyle = '#1E5AD8'; g.lineWidth = 7; g.beginPath(); g.moveTo(470 + 70 * i, 700); g.quadraticCurveTo(nx - 50, ny + 60, nx, ny); g.stroke();
  g.save(); g.translate(nx, ny); g.rotate(-0.6 + 0.8 * f); g.lineWidth = 13; g.strokeStyle = INK; g.beginPath(); g.arc(0, 0, 60, PI * 0.9, PI * 2.1); g.stroke(); g.lineWidth = 7; g.strokeStyle = '#D8DEE6'; g.stroke(); g.restore();
  g.save(); g.translate(nx + 40, ny - 25); g.rotate(-0.7); g.fillStyle = '#C9CED6'; g.strokeStyle = INK; g.lineWidth = 6; rr(g, 0, -14, 520, 28, 12); g.fill(); g.stroke(); g.restore();   // the needle holder (from the upper right edge)
  tag(g, 'STITCHES', 540, 1720, 480, 140, '#8AD8FF', ss(u / 0.25)); vig(g, 0.4); grain(g, u); }
