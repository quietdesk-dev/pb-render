// kit/lib/boards317.js (W7k 12-20): s317 "What If You Slipped in the Shower" boards, props, overlays. Boards 1080x1920, u = s since the board started.
// Facts (v3\s317-slipped-in-the-shower\facts.md): wet soapy tub floors are slippery; a fall on an outstretched hand often breaks the wrist (distal radius); a cast must stay dry (a bag is used to shower).
// NO faces on objects, no flashing, tiny loops. slipBoard | wristBoard | xray317 prop | castFx (cast on the forearm) | bagFx (plastic bag over hand + cast) | towelFx | sudsFloor
import { INK, cl, ss, lerp, grain, vig, rad, rnd } from './boards.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI, hypot } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const bgf = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1350, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };
function tiles(g, col, line) { g.fillStyle = col; g.fillRect(0, 0, 1080, 1920); g.strokeStyle = line; g.lineWidth = 6; for (let x = 0; x <= 1080; x += 120) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1500); g.stroke(); } for (let y = 0; y <= 1500; y += 120) { g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); } }
function suds(g, x, y, r, a = 1) { g.save(); g.globalAlpha = a; for (let i = 0; i < 7; i++) { const a2 = i * 0.9, rx = x + cos(a2) * r * 0.7 * (0.4 + rnd(i) * 0.6), ry = y + sin(a2) * r * 0.35 * (0.4 + rnd(i + 3) * 0.6), rs = r * (0.28 + 0.22 * rnd(i + 5));
  ell(g, rx, ry, rs, rs * 0.85); g.fillStyle = '#FFFFFF'; g.fill(); g.lineWidth = 4; g.strokeStyle = '#9FD3EC'; g.stroke(); } g.restore(); }

// ---------- slipBoard: side view of the tub floor: a soap puddle, his bare foot skids out along an arc ----------
export function slipBoard(g, u, o = {}) {
  tiles(g, '#BFE6F2', '#8FC4D6'); g.fillStyle = '#EAF6FA'; g.fillRect(0, 1260, 1080, 660); g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(0, 1260, 1080, 14);
  const k0 = ss(u / 0.35);
  g.save(); g.globalAlpha = k0;
  // the soap puddle
  ell(g, 560, 1330, 430, 62); g.fillStyle = '#FFFFFF'; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  suds(g, 360, 1300, 120); suds(g, 520, 1290, 110); suds(g, 700, 1305, 125); suds(g, 850, 1295, 100);
  g.restore();
  // the foot: slides right along the puddle, the leg tips back; a motion arc + speed lines
  const s = ss((u - 0.3) / 1.2), fx = lerp(330, 800, s), fy = 1300 - 40 * sin(s * PI), tilt = lerp(0, -0.5, s);
  g.save(); g.translate(fx, fy); g.rotate(tilt); g.lineJoin = 'round';
  const skin = o.skin || '#B97C55';
  g.beginPath(); g.moveTo(-60, -520); g.lineTo(-10, -520); g.lineTo(0, -40); g.quadraticCurveTo(150, -30, 170, 5); g.lineTo(170, 30); g.lineTo(-90, 30); g.quadraticCurveTo(-95, -10, -60, -520); g.closePath();
  g.fillStyle = skin; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(-45, -480, 12, 400); g.restore();
  g.save(); g.setLineDash([46, 34]); g.lineWidth = 14; g.lineCap = 'round'; g.strokeStyle = '#2E86C1'; g.globalAlpha = 0.9 * ss((u - 0.3) / 0.3);
  g.beginPath(); g.moveTo(300, 1160); g.quadraticCurveTo(560, 960, 820, 1150); g.stroke(); g.restore();
  vig(g, 0.28, 520, 1300); grain(g, u); }

// ---------- wristBoard: forearm bones, the tub edge hits the wrist, a crack line appears ----------
export function wristBoard(g, u, o = {}) {
  bgf(g, '#7A4AA8', '#241346', 540, 800);
  const k = ss(u / 0.4), hit = ss((u - 0.9) / 0.25), shake = hit > 0 && hit < 1 ? 8 * sin(u * 60) : 0;
  g.save(); g.translate(shake, 0); g.globalAlpha = k;
  // forearm bone pair (long), wrist at right
  g.lineJoin = 'round'; g.lineCap = 'round';
  for (const [y, w2] of [[760, 62], [880, 54]]) { g.lineWidth = w2 + 18; g.strokeStyle = INK; g.beginPath(); g.moveTo(110, y); g.lineTo(840, y); g.stroke(); g.lineWidth = w2; g.strokeStyle = '#F6EEDC'; g.beginPath(); g.moveTo(110, y); g.lineTo(840, y); g.stroke(); }
  // the wrist knuckle blocks
  for (let i = 0; i < 4; i++) { rr(g, 870 + (i % 2) * 70, 700 + i * 60, 90, 62, 22); g.fillStyle = '#F6EEDC'; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); }
  // the crack
  if (hit > 0) { g.save(); g.globalAlpha = hit; g.strokeStyle = '#E8302A'; g.lineWidth = 16; g.beginPath(); g.moveTo(810, 700); g.lineTo(840, 745); g.lineTo(800, 785); g.lineTo(845, 830); g.lineTo(805, 900); g.stroke(); g.restore(); }
  g.restore();
  // the tub edge coming down on it
  const d = ss((u - 0.35) / 0.55), ey = lerp(120, 1010, d);
  g.save(); rr(g, 640, ey - 260, 440, 260, 40); g.fillStyle = '#EDEDF2'; g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke(); g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(650, ey - 40, 420, 30); g.restore();
  if (hit > 0 && hit < 1) { g.save(); g.strokeStyle = '#FFD23A'; g.lineWidth = 12; g.lineCap = 'round'; for (let i = 0; i < 8; i++) { const a = -PI + i * PI / 7; g.beginPath(); g.moveTo(830 + cos(a) * 150, 800 + sin(a) * 150 * 0.8); g.lineTo(830 + cos(a) * 230, 800 + sin(a) * 230 * 0.8); g.stroke(); } g.restore(); }
  vig(g, 0.3, 520, 1300); grain(g, u); }

// ---------- the held x-ray film (a dark film with a white wrist and a red crack) ----------
addProp('xray317', 10, 'h', { rot: -PI / 2, use: [-1, 0], band: 2, draw(g) {
  g.rotate(-PI / 2); g.lineJoin = 'round'; g.lineWidth = 0.35; g.strokeStyle = INK;
  g.beginPath(); g.roundRect(-5, -3.6, 8, 7.2, 0.5); g.fillStyle = '#0E1A33'; g.fill(); g.stroke();
  g.strokeStyle = '#EAF2FF'; g.lineCap = 'round'; g.lineWidth = 0.7; g.beginPath(); g.moveTo(-4.3, -0.9); g.lineTo(1.4, -0.9); g.stroke(); g.beginPath(); g.moveTo(-4.3, 0.9); g.lineTo(1.4, 0.9); g.stroke();
  g.lineWidth = 0.55; for (const [x, y] of [[1.8, -1.9], [2.3, -0.6], [2.3, 0.7], [1.8, 1.9]]) { g.beginPath(); g.moveTo(x - 0.4, y); g.lineTo(x + 0.3, y); g.stroke(); }
  g.strokeStyle = '#FF4A3D'; g.lineWidth = 0.32; g.beginPath(); g.moveTo(0.6, -1.9); g.lineTo(0.9, -0.5); g.lineTo(0.4, 0.6); g.lineTo(0.9, 1.9); g.stroke(); } });

// ---------- overlays at the forearm (origin elbow E, axis toward the hand Hh): cast + plastic bag ----------
function frame(g, E, Hh, fn) { const th = Math.atan2(Hh[0] - E[0], -(Hh[1] - E[1])) || 0; g.save(); g.translate(E[0], E[1]); g.rotate(th); fn(hypot(Hh[0] - E[0], Hh[1] - E[1])); g.restore(); }
export function castFx(g, E, Hh, r, k = 1) {
  if (k <= 0) return; frame(g, E, Hh, (L) => { g.globalAlpha = k; g.lineJoin = 'round'; const W = 0.36 * r; g.beginPath(); g.roundRect(-W, -(L + 0.1 * r), 2 * W, L * 0.86, W * 0.6); g.fillStyle = '#FBFBFF'; g.fill(); g.lineWidth = 0.07 * r; g.strokeStyle = INK; g.stroke();
    g.strokeStyle = 'rgba(120,130,150,0.55)'; g.lineWidth = 0.04 * r; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(-W, -(L * (0.2 * i))); g.lineTo(W, -(L * (0.2 * i) + 0.1 * r)); g.stroke(); } });
}
export function bagFx(g, E, Hh, r, k = 1, t = 0) {
  if (k <= 0) return; frame(g, E, Hh, (L) => { g.globalAlpha = k; g.lineJoin = 'round'; const W = 0.72 * r, top = -(L + 0.75 * r), bot = -L * 0.1;
    g.beginPath(); g.moveTo(-W * 0.55, bot); g.quadraticCurveTo(-W * 1.15, top * 0.55, -W * 0.8, top); g.quadraticCurveTo(0, top - 0.25 * r + 0.03 * r * sin(t * 3), W * 0.8, top); g.quadraticCurveTo(W * 1.15, top * 0.55, W * 0.55, bot); g.closePath();
    g.fillStyle = 'rgba(205,235,255,0.42)'; g.fill(); g.lineWidth = 0.07 * r; g.strokeStyle = INK; g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 0.08 * r; g.lineCap = 'round'; g.beginPath(); g.moveTo(-W * 0.62, bot + 0.25 * r); g.quadraticCurveTo(-W * 0.9, top * 0.5, -W * 0.55, top + 0.2 * r); g.stroke();
    // the tied band at the elbow end
    g.fillStyle = '#E8473B'; g.beginPath(); g.roundRect(-W * 0.62, bot - 0.1 * r, W * 1.24, 0.2 * r, 0.08 * r); g.fill(); g.lineWidth = 0.05 * r; g.strokeStyle = INK; g.stroke(); });
}
// a towel wrapped over the shoulders, centred at (x, y), width w
export function towelFx(g, x, y, w, k = 1) {
  if (k <= 0) return; g.save(); g.globalAlpha = k; g.translate(x, y); g.lineJoin = 'round'; g.beginPath(); g.moveTo(-w * 0.5, 0); g.quadraticCurveTo(-w * 0.55, -w * 0.28, -w * 0.18, -w * 0.3); g.lineTo(w * 0.18, -w * 0.3); g.quadraticCurveTo(w * 0.55, -w * 0.28, w * 0.5, 0); g.lineTo(w * 0.46, w * 0.38); g.lineTo(-w * 0.46, w * 0.38); g.closePath();
  g.fillStyle = '#3AA6B8'; g.fill(); g.lineWidth = w * 0.025; g.strokeStyle = INK; g.stroke(); g.strokeStyle = '#EAF6FA'; g.lineWidth = w * 0.03; for (let i = 0; i < 2; i++) { g.beginPath(); g.moveTo(-w * 0.46, w * (0.1 + i * 0.12)); g.lineTo(w * 0.46, w * (0.1 + i * 0.12)); g.stroke(); } g.restore(); }
// soap suds on the floor (plate px), growing in
export function sudsFloor(g, cx, cy, r, k, t = 0) { if (k <= 0) return; for (let i = 0; i < 9; i++) suds(g, cx + (i - 4) * r * 0.45, cy + (i % 3 - 1) * r * 0.16, r * 0.5 * (0.5 + 0.5 * ss(k * 1.5 - i * 0.05)) , min(1, k * 2)); }
