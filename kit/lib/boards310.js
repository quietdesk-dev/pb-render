// kit/lib/boards310.js (W7w 12-20): s310 "What If You Walked Way Too Much". Boards 1080x1920, u = seconds since the board started. NO faces on objects, no gore, no flashing.
// Facts (v3\s310-walked-all-day-foot-broke\facts.md): too much walking too soon can wear a small crack (a stress fracture) in a foot bone; boot + rest for weeks.
// Rings (art drawn inside a zoom circle, hero's skin colour): crackRing, acheRing, stabRing, boneRing, bootRing.  Board: xrayBoard.  Prop: xray310 (a film held up).  Overlay: cartFx (a shopping cart in front of the seated hero).
import { INK, cl, ss, lerp, grain, vig, rad, lin, rnd } from './boards.js';
import { fitText } from './short.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
export const SKIN = '#7A4E34';   // the hero's skin tone, lightened a touch for the line art (hero = guyA)

// ---------- side-view foot outline (toe right), origin = ankle centre, k = unit scale ----------
function footPath(g, k) {
  g.beginPath(); g.moveTo(-34 * k, -120 * k); g.lineTo(-38 * k, 10 * k); g.quadraticCurveTo(-52 * k, 58 * k, -34 * k, 72 * k); g.lineTo(96 * k, 72 * k);
  g.quadraticCurveTo(130 * k, 70 * k, 134 * k, 56 * k); g.quadraticCurveTo(130 * k, 36 * k, 98 * k, 30 * k); g.quadraticCurveTo(52 * k, 22 * k, 30 * k, 4 * k); g.lineTo(34 * k, -120 * k); g.closePath();
}
// bones inside the foot: shin + heel + a row of foot bones (x-ray style), returns the position of the crack spot
function bones(g, k, col, crack = 0) {
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = col; g.lineWidth = 11 * k; g.fillStyle = col;
  g.beginPath(); g.moveTo(-10 * k, -118 * k); g.lineTo(-6 * k, -6 * k); g.stroke();                     // shin bone
  g.beginPath(); g.ellipse(-12 * k, 34 * k, 22 * k, 20 * k, 0, 0, 7); g.stroke();                       // heel
  g.beginPath(); g.moveTo(8 * k, 30 * k); g.lineTo(60 * k, 40 * k); g.stroke();                          // the long bone along the foot
  for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo((60 + i * 0) * k, (40 - 6 + i * 6) * k); g.lineTo((100 + i * 4) * k, (36 + i * 6) * k); g.lineWidth = 7 * k; g.stroke(); }
  g.restore();
  return [60 * k, 40 * k];
}
function crackMark(g, cx, cy, k, grow, col = '#0A1830') {
  g.save(); g.strokeStyle = col; g.lineWidth = 7 * k; g.lineCap = 'round'; g.lineJoin = 'round'; const L = 34 * k * grow;
  g.beginPath(); g.moveTo(cx - 6 * k, cy - L); g.lineTo(cx + 6 * k, cy - L * 0.4); g.lineTo(cx - 5 * k, cy + L * 0.2); g.lineTo(cx + 4 * k, cy + L); g.stroke(); g.restore();
}

// ---------- ring 1: the foot's bones, a crack snaps in (line 1 "and his foot broke") ----------
export function crackRing(g, r, t) {
  g.fillStyle = '#0E2A4A'; g.fillRect(-r, -r, 2 * r, 2 * r); const k = r / 150, grow = ss((t - 0.2) / 0.45);
  g.save(); g.translate(-20 * k, -2 * k); footPath(g, k); g.fillStyle = 'rgba(70,130,190,0.35)'; g.fill(); g.lineWidth = 5 * k; g.strokeStyle = '#7FB6E8'; g.stroke();
  const c = bones(g, k, '#EAF4FF'); crackMark(g, c[0] + 18 * k, c[1] + 3 * k, k, grow); g.restore();
  g.fillStyle = '#FF4A3A'; g.beginPath(); g.arc(r * 0.62, -r * 0.62, 5 * k * (1 + 0.1 * sin(t * 5)), 0, 7); g.fill();
}
export function filmRing(g, r, t) {
  g.fillStyle = '#0E2A4A'; g.fillRect(-r, -r, 2 * r, 2 * r); const k = r / 150;
  g.save(); g.translate(-20 * k, -2 * k); footPath(g, k); g.fillStyle = 'rgba(70,130,190,0.35)'; g.fill(); g.lineWidth = 5 * k; g.strokeStyle = '#7FB6E8'; g.stroke(); bones(g, k, '#EAF4FF'); g.restore();
}
// ---------- ring 2: the front of the foot aches (skin foot, throb waves at the front) ----------
export function acheRing(g, r, t) {
  g.fillStyle = '#FFF4D6'; g.fillRect(-r, -r, 2 * r, 2 * r); const k = r / 150, pul = 0.5 + 0.5 * sin(t * 6);
  g.save(); g.translate(-30 * k, 0); g.lineJoin = 'round'; footPath(g, k); g.fillStyle = SKIN; g.fill(); g.lineWidth = 7 * k; g.strokeStyle = INK; g.stroke();
  g.save(); footPath(g, k); g.clip(); const gr = g.createRadialGradient(80 * k, 50 * k, 4 * k, 80 * k, 50 * k, 70 * k); gr.addColorStop(0, `rgba(235,70,50,${0.55 + 0.3 * pul})`); gr.addColorStop(1, 'rgba(235,70,50,0)'); g.fillStyle = gr; g.fillRect(-100 * k, -150 * k, 300 * k, 300 * k); g.restore();
  g.strokeStyle = '#E8503A'; g.lineWidth = 7 * k; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const a = 0.6 + i * 0.5, d = (96 + 18 * pul + i * 14) * k; g.beginPath(); g.arc(80 * k, 50 * k, d, -PI + 0.5 + i * 0.1, -PI + 1.1 + i * 0.1); g.stroke(); }
  g.restore();
}
// ---------- ring 3: every step is a stab (a foot comes down, a black spike jabs up into it) ----------
export function stabRing(g, r, t) {
  g.fillStyle = '#FFF4D6'; g.fillRect(-r, -r, 2 * r, 2 * r); const k = r / 150, d = ss((t - 0.15) / 0.2), pu = (t * 2.2) % 1;
  g.save(); g.translate(-30 * k, -10 * k + 10 * k * (pu < 0.5 ? pu : 1 - pu)); g.lineJoin = 'round'; footPath(g, k); g.fillStyle = SKIN; g.fill(); g.lineWidth = 7 * k; g.strokeStyle = INK; g.stroke(); g.restore();
  g.save(); g.translate(46 * k, 150 * k); g.fillStyle = INK; g.beginPath(); const h = (120 - 40 * (pu < 0.5 ? pu : 1 - pu)) * d * k; g.moveTo(-26 * k, 0); g.lineTo(0, -h); g.lineTo(26 * k, 0); g.closePath(); g.fill();
  g.strokeStyle = '#E8503A'; g.lineWidth = 8 * k; g.lineCap = 'round'; for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(i * 44 * k, -h - 20 * k); g.lineTo(i * 70 * k, -h - 56 * k); g.stroke(); } g.restore();
}
// ---------- ring 4: a foot bone that wears thin (a bone with a step counter that eats into it) ----------
export function boneRing(g, r, t) {
  g.fillStyle = '#0E2A4A'; g.fillRect(-r, -r, 2 * r, 2 * r); const k = r / 150, w = ss((t - 0.1) / 1.3);
  g.save(); g.lineCap = 'round'; g.strokeStyle = '#EAF4FF'; g.lineWidth = (46 - 22 * w) * k; g.beginPath(); g.moveTo(-100 * k, 30 * k); g.lineTo(100 * k, -20 * k); g.stroke();
  g.fillStyle = '#EAF4FF'; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * 108 * k, (s > 0 ? -22 : 32) * k, 30 * k, 0, 7); g.fill(); }
  crackMark(g, 0, 5 * k, k, w); g.restore();
  g.fillStyle = '#FFD23A'; g.font = `900 ${34 * k}px system-ui,sans-serif`; g.textAlign = 'center'; g.fillText('wears out', 0, 118 * k);
}
// ---------- ring 5: the big grey walking boot ----------
export function bootRing(g, r, t) {
  g.fillStyle = '#FFF4D6'; g.fillRect(-r, -r, 2 * r, 2 * r); const k = r / 150, b = 1 + 0.02 * sin(t * 4);
  g.save(); g.scale(b, b); g.lineJoin = 'round'; g.lineWidth = 7 * k; g.strokeStyle = INK;
  g.beginPath(); g.moveTo(-60 * k, -120 * k); g.lineTo(-64 * k, 30 * k); g.quadraticCurveTo(-80 * k, 90 * k, -50 * k, 100 * k); g.lineTo(110 * k, 100 * k); g.quadraticCurveTo(146 * k, 98 * k, 146 * k, 78 * k); g.quadraticCurveTo(140 * k, 50 * k, 100 * k, 44 * k); g.quadraticCurveTo(40 * k, 30 * k, 36 * k, -10 * k); g.lineTo(40 * k, -120 * k); g.closePath(); g.fillStyle = '#6E7686'; g.fill(); g.stroke();
  g.fillStyle = '#2A2F3A'; rr(g, -76 * k, 92 * k, 232 * k, 24 * k, 10 * k); g.fill(); g.stroke();
  g.strokeStyle = '#E6EAF0'; g.lineWidth = 12 * k; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-60 * k, (-70 + i * 52) * k); g.lineTo(38 * k, (-70 + i * 52) * k); g.stroke(); }
  g.restore();
}

// ---------- the x-ray film held up by the doctor (prop, 1 unit = 1 inch) ----------
addProp('xray310', 11, 'h', { rot: 0, use: [0, 0], band: 2, draw(g) {
  g.lineJoin = 'round'; g.fillStyle = '#0E2A4A'; g.strokeStyle = INK; g.lineWidth = 0.6; g.beginPath(); g.roundRect(-4.4, -6, 8.8, 12, 0.6); g.fill(); g.stroke();
  g.save(); g.translate(-0.5, 0.5); g.scale(0.052, 0.052); g.strokeStyle = '#7FB6E8'; footPath(g, 1); g.lineWidth = 7; g.stroke(); const c = bones(g, 1, '#EAF4FF'); g.restore();
  g.strokeStyle = '#FF4A3A'; g.lineWidth = 0.45; g.beginPath(); g.arc(1.9, 1.5, 1.7, 0, 7); g.stroke();
} });

// ---------- board: the x-ray film, a tiny crack gets circled ----------
export function xrayBoard(g, u) {
  g.fillStyle = rad(g, 540, 960, 80, 1350, [[0, '#2B6A8F'], [0.6, '#16345A'], [1, '#08142B']]); g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 1000); g.lineJoin = 'round'; rr(g, -460, -640, 920, 1280, 40); g.fillStyle = '#0A1A33'; g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
  const k = 3.1; g.save(); g.translate(-60, 20); footPath(g, k); g.fillStyle = 'rgba(70,130,190,0.28)'; g.fill(); g.lineWidth = 9; g.strokeStyle = '#7FB6E8'; g.stroke(); const c = bones(g, k, '#EAF4FF');
  const cr = ss((u - 0.35) / 0.4); crackMark(g, c[0] + 56, c[1] + 9, k, cr, '#0A1A33');
  const ci = ss((u - 0.7) / 0.35); if (ci > 0) { g.beginPath(); g.arc(c[0] + 56, c[1] + 9, 80 * ci, 0, 7); g.lineWidth = 14; g.strokeStyle = '#FF4A3A'; g.stroke(); }
  g.restore(); g.restore();
  fitText(g, 'A TINY CRACK', 540, 250, 900, 150, { col: '#FFFFFF', stroke: [INK, 10] });
  vig(g, 0.3, 520, 1300); grain(g, u);
}

// ---------- overlay: a shopping cart drawn in front of the seated hero (world px; hx,hy = head centre, r = head radius, f = facing 1 right / -1 left) ----------
export function cartFx(g, hx, hy, r, f, t, k = 1) {
  if (k <= 0) return; g.save(); g.globalAlpha = k; g.lineCap = 'round'; g.lineJoin = 'round';
  const top = hy + 2.55 * r, bot = hy + 5.6 * r, xb = hx - f * 1.9 * r, xf = hx + f * 3.0 * r, wy = hy + 7.2 * r;        // basket top/bottom, back x, front x, wheel y
  const L = (x1, y1, x2, y2, w, c) => { g.strokeStyle = INK; g.lineWidth = w + 0.14 * r; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
  // basket wall (front side, to the camera): a chrome mesh
  g.fillStyle = 'rgba(210,220,235,0.18)'; g.beginPath(); g.moveTo(xb, top); g.lineTo(xf, top); g.lineTo(xf - f * 0.5 * r, bot); g.lineTo(xb + f * 0.3 * r, bot); g.closePath(); g.fill();
  for (let i = 1; i < 6; i++) { const x1 = lerp(xb, xf, i / 6), x2 = lerp(xb + f * 0.3 * r, xf - f * 0.5 * r, i / 6); L(x1, top, x2, bot, 0.07 * r, '#C9D2E0'); }
  for (let j = 1; j < 3; j++) { const y = lerp(top, bot, j / 3); L(lerp(xb, xb + f * 0.3 * r, j / 3), y, lerp(xf, xf - f * 0.5 * r, j / 3), y, 0.07 * r, '#C9D2E0'); }
  L(xb, top, xf, top, 0.2 * r, '#E04A3A'); L(xb + f * 0.3 * r, bot, xf - f * 0.5 * r, bot, 0.14 * r, '#C9D2E0'); L(xb, top, xb + f * 0.3 * r, bot, 0.14 * r, '#C9D2E0'); L(xf, top, xf - f * 0.5 * r, bot, 0.14 * r, '#C9D2E0');
  // handle (back, where the friends push) + legs + wheels
  L(xb, top, xb - f * 1.1 * r, top - 0.9 * r, 0.16 * r, '#E04A3A'); L(xb - f * 1.1 * r, top - 0.9 * r, xb - f * 2.0 * r, top - 0.9 * r, 0.22 * r, '#E04A3A');
  L(xb + f * 0.3 * r, bot, xb + f * 0.3 * r, wy, 0.12 * r, '#9AA4B4'); L(xf - f * 0.5 * r, bot, xf - f * 0.5 * r, wy, 0.12 * r, '#9AA4B4');
  for (const x of [xb + f * 0.3 * r, xf - f * 0.5 * r]) { g.beginPath(); g.arc(x, wy + 0.35 * r, 0.45 * r, 0, 7); g.fillStyle = '#2A2F3A'; g.fill(); g.lineWidth = 0.12 * r; g.strokeStyle = INK; g.stroke(); const a = t * 6; g.strokeStyle = '#C9D2E0'; g.lineWidth = 0.08 * r; g.beginPath(); g.moveTo(x + cos(a) * 0.3 * r, wy + 0.35 * r + sin(a) * 0.3 * r); g.lineTo(x - cos(a) * 0.3 * r, wy + 0.35 * r - sin(a) * 0.3 * r); g.stroke(); }
  g.restore();
}
