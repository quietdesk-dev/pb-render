// kit/lib/boards300.js (W6x 12-20): s300 "What If You Lifted Too Heavy" boards + props + overlays. Boards 1080x1920, u = s since the board started. NO flashing (soft pulses <= 0.3 alpha, <= 1.5 Hz).
// Cartoon level: a plain red patch in the eye, no gore. No faces on any object.
//   rackBoard     a dumbbell rack, light to heavy; the heaviest lifts out (glow)
//   pressureBoard a pressure dial whose needle shoots into the red + a vessel (red tube) that bulges
//   eyeBoard      an eyeball cut-away: a tiny vessel at the back wall bursts, a red patch spreads
//   blobBoard     POV of a room with a dark blob growing in the middle of the view
//   props         dumbbell300 (held)
//   overlays      redEye (a red tint on the white of ONE eye, head units), likesCard (the phone notification: two hearts, one from Mom)
import { INK, cl, ss, lerp, grain, vig, rad, lin, shade } from './boards.js';
import { fitText } from './short.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI, hypot, abs } = Math;
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const bgf = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1350, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };
const RED = '#E0342C', IRON = '#5A6070', IRON2 = '#2F3340';

// ---------- the dumbbell art (horizontal), centre (x, y), total width W px ----------
export function dumbbellArt(g, x, y, W, glow = 0) { g.save(); g.translate(x, y); const k = W / 14; g.scale(k, k); g.lineJoin = 'round'; g.lineWidth = 0.4; g.strokeStyle = INK;
  if (glow > 0) { g.fillStyle = `rgba(255,225,80,${0.35 * glow})`; g.beginPath(); g.ellipse(0, 0, 9.5, 6.4, 0, 0, 7); g.fill(); }
  g.fillStyle = '#B8BCC8'; g.beginPath(); g.roundRect(-5.6, -0.55, 11.2, 1.1, 0.4); g.fill(); g.stroke();
  for (const sd of [-1, 1]) { g.fillStyle = IRON2; g.beginPath(); g.roundRect(sd * 4.6 - 1.4, -3.6, 2.8, 7.2, 0.8); g.fill(); g.stroke(); g.fillStyle = IRON; g.beginPath(); g.roundRect(sd * 6.3 - 0.9, -2.6, 1.8, 5.2, 0.7); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(sd * 4.6 - 0.9, -3.0, 0.6, 5.0); }
  g.restore(); }
addProp('dumbbell300', 14, 'h', { rot: -PI / 2, use: [0, 0], band: 2, draw(g) { g.rotate(-PI / 2); g.lineJoin = 'round'; g.lineWidth = 0.4; g.strokeStyle = INK;
  g.fillStyle = '#B8BCC8'; g.beginPath(); g.roundRect(-5.6, -0.55, 11.2, 1.1, 0.4); g.fill(); g.stroke();
  for (const sd of [-1, 1]) { g.fillStyle = IRON2; g.beginPath(); g.roundRect(sd * 4.6 - 1.4, -3.6, 2.8, 7.2, 0.8); g.fill(); g.stroke(); g.fillStyle = IRON; g.beginPath(); g.roundRect(sd * 6.3 - 0.9, -2.6, 1.8, 5.2, 0.7); g.fill(); g.stroke(); } } });

// ---------- overlay: a red patch on the WHITE of one eye, drawn in head units inside a FACE transform (eye centre ex, ey), k 0..1 ----------
export function redEye(g, ex, ey, k) { if (k <= 0) return; g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(235,70,64,${0.95 * k})`; g.beginPath(); g.ellipse(ex, ey, 6.6, 4.6, 0, 0, 7); g.fill(); g.restore(); }
// ---------- overlay: the phone notification card (plate px; x, y = top-left, w = width): two hearts, "2 likes", and the one from Mom ----------
export function likesCard(g, x, y, w, u, k = 1) { if (k <= 0) return; const h = w * 0.62; g.save(); g.globalAlpha = k; g.translate(x + w / 2, y + h / 2); const pop = 0.88 + 0.12 * ss(u / 0.18); g.scale(pop, pop); g.translate(-w / 2, -h / 2);
  g.fillStyle = 'rgba(0,0,0,0.25)'; rr(g, 6, 10, w, h, w * 0.08); g.fill(); g.fillStyle = INK; rr(g, -w * 0.02, -w * 0.02, w * 1.04, h + w * 0.04, w * 0.1); g.fill(); g.fillStyle = '#FFFFFF'; rr(g, 0, 0, w, h, w * 0.08); g.fill();
  const heart = (cx, cy, s, col) => { g.fillStyle = INK; g.beginPath(); g.moveTo(cx, cy + s * 0.95); g.bezierCurveTo(cx - s * 1.6, cy - s * 0.1, cx - s * 0.7, cy - s * 1.3, cx, cy - s * 0.4); g.bezierCurveTo(cx + s * 0.7, cy - s * 1.3, cx + s * 1.6, cy - s * 0.1, cx, cy + s * 0.95); g.fill();
    g.fillStyle = col; g.beginPath(); g.moveTo(cx, cy + s * 0.78); g.bezierCurveTo(cx - s * 1.38, cy - s * 0.08, cx - s * 0.6, cy - s * 1.08, cx, cy - s * 0.34); g.bezierCurveTo(cx + s * 0.6, cy - s * 1.08, cx + s * 1.38, cy - s * 0.08, cx, cy + s * 0.78); g.fill(); };
  const k1 = ss((u - 0.1) / 0.2), k2 = ss((u - 0.35) / 0.2), k3 = ss((u - 1.25) / 0.25);
  g.fillStyle = '#EEF0F6'; rr(g, w * 0.05, h * 0.08, w * 0.9, h * 0.38, w * 0.05); g.fill(); g.fillStyle = IRON; g.beginPath(); g.arc(w * 0.16, h * 0.27, h * 0.12, 0, 7); g.fill(); fitText(g, 'gym selfie', w * 0.56, h * 0.27, w * 0.6, h * 0.2, { col: '#2A2E3A' });
  if (k1 > 0) { g.save(); g.translate(w * 0.17, h * 0.72); g.scale(k1, k1); heart(0, 0, h * 0.1, '#F2536A'); g.restore(); }
  if (k2 > 0) { g.save(); g.translate(w * 0.36, h * 0.72); g.scale(k2, k2); heart(0, 0, h * 0.1, '#F2536A'); g.restore(); }
  fitText(g, k2 > 0.5 ? '2 likes' : '1 like', w * 0.62, h * 0.72, w * 0.36, h * 0.17, { col: '#2A2E3A' });
  if (k3 > 0) { g.save(); g.translate(w * 0.7, h * 0.72); g.scale(k3, k3); g.fillStyle = INK; rr(g, -w * 0.25, -h * 0.17, w * 0.5, h * 0.34, h * 0.1); g.fill(); g.fillStyle = '#FFE14D'; rr(g, -w * 0.23, -h * 0.145, w * 0.46, h * 0.29, h * 0.09); g.fill(); fitText(g, 'Mom', 0, 0, w * 0.4, h * 0.2, { col: INK }); g.restore(); }
  g.restore(); }

// ---------- 1. rackBoard: dumbbells light to heavy, the heaviest lifts out ----------
export function rackBoard(g, u, o = {}) {
  bgf(g, '#5B6A8A', '#1E2438', 540, 760);
  g.fillStyle = 'rgba(255,255,255,0.05)'; for (let i = 0; i < 6; i++) { g.fillRect(i * 190 - 20, 0, 70, 1920); }
  // the rack: two shelves with feet
  const shelf = (y) => { g.fillStyle = INK; rr(g, 60, y, 960, 54, 14); g.fill(); g.fillStyle = '#C8CCD8'; rr(g, 70, y + 8, 940, 36, 10); g.fill(); };
  g.fillStyle = INK; rr(g, 90, 520, 40, 1280, 14); g.fill(); rr(g, 950, 520, 40, 1280, 14); g.fill(); g.fillStyle = '#9AA2B6'; rr(g, 98, 528, 24, 1264, 10); g.fill(); rr(g, 958, 528, 24, 1264, 10); g.fill();
  shelf(1000); shelf(1500);
  // five dumbbells on the lower shelf get bigger, the heaviest on the top shelf lifts out
  const sizes = [[180, 150], [230, 220], [280, 300]];
  sizes.forEach(([W], i) => { dumbbellArt(g, 250 + i * 270, 1500 - W * 0.26, W, 0); });
  sizes.forEach(([W], i) => { if (i < 2) dumbbellArt(g, 250 + i * 270, 1000 - W * 0.26 + 0, W * 0.9, 0); });
  const lift = ss((u - 0.35) / 0.7), hx = 760, hy = lerp(1000 - 95, 520, lift), HW = 420;
  dumbbellArt(g, hx, hy, HW, ss((u - 0.2) / 0.5));
  // the weight number on the big one, in a plain white label
  g.save(); g.translate(hx, hy); g.fillStyle = INK; rr(g, -92, -46, 184, 92, 20); g.fill(); g.fillStyle = '#FFE14D'; rr(g, -82, -36, 164, 72, 14); g.fill(); fitText(g, '90', 0, 0, 140, 62, { col: INK }); g.restore();
  if (lift > 0.1) { g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 12; g.lineCap = 'round'; for (const dx of [-160, 0, 160]) { g.beginPath(); g.moveTo(hx + dx, hy + 210); g.lineTo(hx + dx, hy + 290 + 20 * sin(u * 8 + dx)); g.stroke(); } }
  vig(g, 0.34, 520, 1300); grain(g, u); }

// ---------- 2. pressureBoard: the dial needle shoots into the red; a vessel (red tube) bulges ----------
export function pressureBoard(g, u, o = {}) {
  bgf(g, '#FFB070', '#8A2A1E', 540, 760);
  const gx = 540, gy = 760, R = 380; g.fillStyle = INK; g.beginPath(); g.arc(gx, gy, R + 26, PI, 0); g.closePath(); g.fill(); g.fillStyle = '#FFF8EA'; g.beginPath(); g.arc(gx, gy, R, PI, 0); g.closePath(); g.fill();
  const cols = ['#3FBF6A', '#9ADA4A', '#F7DC3A', '#F2A83A', '#E8302A']; cols.forEach((c, i) => { g.strokeStyle = c; g.lineWidth = 80; g.beginPath(); g.arc(gx, gy, R - 80, PI + i * PI / 5, PI + (i + 1) * PI / 5); g.stroke(); });
  const k = ss(u / 1.1), na = PI + PI * lerp(0.06, 0.95, k) + (k >= 1 ? 0.012 * sin(u * 20) : 0);
  g.save(); g.translate(gx, gy); g.rotate(na); g.fillStyle = INK; g.beginPath(); g.moveTo(0, -24); g.lineTo(R - 60, 0); g.lineTo(0, 24); g.closePath(); g.fill(); g.fillStyle = '#E8302A'; g.beginPath(); g.moveTo(0, -12); g.lineTo(R - 80, 0); g.lineTo(0, 12); g.closePath(); g.fill(); g.restore();
  g.fillStyle = INK; g.beginPath(); g.arc(gx, gy, 48, 0, 7); g.fill(); g.fillStyle = '#C8CCD8'; g.beginPath(); g.arc(gx, gy, 32, 0, 7); g.fill();
  // the vessel: a tube from the left, narrowing at a weak spot that bulges as the pressure rises
  const bu = ss((u - 0.5) / 0.7), ty = 1400, th = 70;
  g.strokeStyle = INK; g.lineCap = 'round'; g.lineWidth = th + 26; g.beginPath(); g.moveTo(-40, ty); g.lineTo(1120, ty); g.stroke(); g.strokeStyle = '#E86A6A'; g.lineWidth = th; g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 14; g.beginPath(); g.moveTo(-40, ty - 20); g.lineTo(1120, ty - 20); g.stroke();
  const bw = 120 + 90 * bu, bh = 40 + 130 * bu; g.fillStyle = INK; ell(g, 640, ty - 20 - bh * 0.4, bw / 2 + 14, bh / 2 + 14); g.fill(); g.fillStyle = '#F07A7A'; ell(g, 640, ty - 20 - bh * 0.4, bw / 2, bh / 2); g.fill(); g.fillStyle = 'rgba(255,255,255,0.4)'; ell(g, 612, ty - 40 - bh * 0.55, bw * 0.12, bh * 0.14, -0.4); g.fill();
  // flow arrows along the tube
  g.fillStyle = INK; for (let i = 0; i < 4; i++) { const ax = ((u * 260 + i * 300) % 1300) - 100; g.beginPath(); g.moveTo(ax, ty + 8); g.lineTo(ax - 40, ty - 22); g.lineTo(ax - 40, ty + 38); g.closePath(); g.fill(); }
  vig(g, 0.34, 520, 1300); grain(g, u); }

// ---------- 3. eyeBoard: an eyeball cut-away; the vessel at the back wall bursts; a red patch spreads ----------
export function eyeBoard(g, u, o = {}) { const sk = o.skin || '#C98A5A';
  bgf(g, '#E8C8F0', '#4A2A7A', 540, 760);
  const cx = 600, cy = 900, R = 400;
  // the eye: a white sphere, a cornea bump + iris on the left, the back wall (right) a faint orange
  g.fillStyle = INK; g.beginPath(); g.arc(cx, cy, R + 24, 0, 7); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
  g.save(); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.clip(); g.fillStyle = rad(g, cx - 120, cy - 100, 0, R * 1.2, [[0, 'rgba(255,255,255,0)'], [1, 'rgba(210,190,200,0.5)']]); g.fillRect(cx - R, cy - R, 2 * R, 2 * R); g.fillStyle = 'rgba(240,160,120,0.55)'; g.beginPath(); g.arc(cx + R * 0.15, cy, R * 0.97, -0.9, 0.9); g.arc(cx + R * 0.15, cy, R * 0.82, 0.9, -0.9, true); g.closePath(); g.fill(); g.restore();
  g.fillStyle = INK; g.beginPath(); g.ellipse(cx - R + 10, cy, 120, 210, 0, 0, 7); g.fill(); g.fillStyle = '#9ADAF8'; g.beginPath(); g.ellipse(cx - R + 10, cy, 98, 188, 0, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.ellipse(cx - R + 10, cy, 52, 90, 0, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.ellipse(cx - R - 20, cy - 90, 22, 40, 0, 0, 7); g.fill();
  // the tiny vessel on the back wall: thin red branches; at u 0.5 the main one bursts (a small red patch grows and spreads)
  const wx = cx + R - 70; g.strokeStyle = '#D84A4A'; g.lineCap = 'round'; for (const [dy, a] of [[-130, -0.6], [-40, -0.2], [60, 0.25], [150, 0.6]]) { g.lineWidth = 9; g.beginPath(); g.moveTo(wx + 30, cy + dy); g.quadraticCurveTo(wx - 10, cy + dy + 30 * a, wx - 55, cy + dy + 90 * a); g.stroke(); }
  g.lineWidth = 18; g.beginPath(); g.moveTo(wx + 40, cy - 20); g.quadraticCurveTo(wx - 20, cy - 10, wx - 80, cy - 20); g.stroke();
  const kb = ss((u - 0.45) / 1.6); if (kb > 0) { g.save(); g.beginPath(); g.arc(cx, cy, R - 6, 0, 7); g.clip(); const rr_ = 60 + 250 * kb; g.fillStyle = rad(g, wx - 80, cy - 20, 0, rr_, [[0, `rgba(215,40,48,${0.95})`], [0.75, 'rgba(215,40,48,0.85)'], [1, 'rgba(215,40,48,0)']]); g.beginPath(); g.arc(wx - 80, cy - 20, rr_, 0, 7); g.fill(); g.restore(); }
  // the pop: a soft ring at the burst
  const kr = ss((u - 0.42) / 0.35); if (kr > 0 && kr < 1) { g.strokeStyle = `rgba(255,255,255,${0.7 * (1 - kr)})`; g.lineWidth = 16; g.beginPath(); g.arc(wx - 80, cy - 20, 40 + 150 * kr, 0, 7); g.stroke(); }
  vig(g, 0.34, 520, 1300); grain(g, u); }

// ---------- 4. blobBoard: his point of view: the room with a dark blob growing in the middle ----------
export function blobBoard(g, u, o = {}) {
  bgf(g, '#FFE6B8', '#B8743A', 540, 760);
  // a plain room: a window with light, a couch, a lamp
  g.fillStyle = INK; rr(g, 120, 300, 440, 520, 22); g.fill(); g.fillStyle = '#BFE6FF'; rr(g, 138, 318, 404, 484, 14); g.fill(); g.fillStyle = INK; g.fillRect(332, 318, 16, 484); g.fillRect(138, 550, 404, 16);
  g.fillStyle = INK; rr(g, 600, 700, 420, 300, 40); g.fill(); g.fillStyle = '#E8603A'; rr(g, 612, 712, 396, 276, 32); g.fill(); g.fillStyle = INK; rr(g, 560, 900, 500, 330, 50); g.fill(); g.fillStyle = '#F2784A'; rr(g, 572, 912, 476, 306, 44); g.fill();
  g.fillStyle = INK; rr(g, 700, 1230, 40, 190, 10); g.fill(); rr(g, 880, 1230, 40, 190, 10); g.fill();
  g.fillStyle = INK; rr(g, 70, 1300, 940, 40, 14); g.fill(); g.fillStyle = '#9A6A42'; g.fillRect(0, 1340, 1080, 580);
  g.fillStyle = INK; rr(g, 150, 980, 30, 330, 12); g.fill(); ell(g, 165, 950, 90, 70); g.fill(); g.fillStyle = '#FFE070'; ell(g, 165, 950, 76, 58); g.fill();
  // the blob: dark, soft-edged, wobbling, growing from the centre
  const k = ss(u / 0.9), R = 60 + 360 * k, x = 540, y = 880; g.save(); const gr = rad(g, x, y, 0, R, [[0, 'rgba(14,8,22,0.97)'], [0.7, 'rgba(14,8,22,0.93)'], [1, 'rgba(14,8,22,0)']]); g.fillStyle = gr;
  g.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * PI * 2, rv = R * (1 + 0.08 * sin(a * 3 + u * 2) + 0.05 * sin(a * 5 - u)); g[i ? 'lineTo' : 'moveTo'](x + cos(a) * rv, y + sin(a) * rv * 0.9); } g.closePath(); g.fill(); g.restore();
  vig(g, 0.5, 480, 1300); grain(g, u); }
