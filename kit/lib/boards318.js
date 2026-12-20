// kit/lib/boards318.js (W7s 12-20): s318 "What If You Ran Down the Stairs in Socks" board + overlays. Board 1080x1920, u = seconds since the board started.
// Facts (v3\s318-ran-downstairs-in-socks\facts.md): socks on a smooth stair slip; stair falls cause head and tailbone injuries. NO faces on objects, no gore, no flashing.
//   stairsBoard  a wooden staircase in side view; a tumbling body (sock foot, shirt, head) bumps down each step, a big smack at the bottom (impact bursts, a red bump), no faces
//   bruiseFx     a bruise patch (purple with a yellow rim) for X.tops on a face/arm;  packFx  a blue ice pack (white zigzag, no face) on the blanket
import { INK, cl, ss, lerp, grain, vig, rad, rnd } from './boards.js';
const { sin, cos, max, min, PI, floor, abs } = Math;
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const burst = (g, x, y, r, k, col = '#FFD23A') => { if (k <= 0 || k >= 1) return; g.save(); g.globalAlpha = 1 - k; g.strokeStyle = col; g.lineWidth = 14; g.lineCap = 'round'; for (let i = 0; i < 8; i++) { const a = i * PI / 4 + 0.2; g.beginPath(); g.moveTo(x + cos(a) * r * (0.5 + k), y + sin(a) * r * (0.5 + k)); g.lineTo(x + cos(a) * r * (1.0 + 1.3 * k), y + sin(a) * r * (1.0 + 1.3 * k)); g.stroke(); } g.restore(); };

// ---------- the staircase + the tumbling body ----------
const N = 6, SW = 140, SH = 128, X0 = 60, Y0 = 560, FLOOR = Y0 + N * SH, XEND = X0 + N * SW;
const stepTop = (i) => Y0 + i * SH;
export function stairsBoard(g, u, o = {}) {
  // wall + floor
  g.fillStyle = rad(g, 540, 700, 80, 1350, [[0, '#F2C98A'], [0.6, '#C98F55'], [1, '#5A3318']]); g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = 'rgba(255,255,255,0.10)'; for (let x = 30; x < 1080; x += 160) g.fillRect(x, 0, 6, FLOOR);   // wall panel lines
  g.fillStyle = '#7B4A26'; g.fillRect(0, FLOOR, 1080, 1920 - FLOOR); g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 5; for (let y = FLOOR + 60; y < 1920; y += 90) { g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); }
  // the stairs (side view): each step a wooden block, a light front edge
  g.lineJoin = 'round';
  for (let i = N - 1; i >= 0; i--) {
    const x = X0 + i * SW, y = stepTop(i);
    g.beginPath(); g.rect(x, y, SW + 4, FLOOR - y); g.fillStyle = i % 2 ? '#A86A3A' : '#B87843'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
    g.fillStyle = '#E3AE74'; g.fillRect(x + 4, y + 4, SW - 4, 16);
  }
  // the tumble: s in [0,1] over u = 0.25 .. 2.2, bouncing step to step; a big smack at the floor at u ~ 2.3
  const s = ss((u - 0.25) / 1.95), fall = u >= 2.25;
  const si = min(N - 0.001, s * N), idx = floor(si), fr = si - idx;
  const bx = fall ? XEND + 90 : X0 + 40 + s * (XEND - X0 - 20), by = fall ? FLOOR - 62 : stepTop(min(N - 1, idx)) - 108 - 150 * abs(sin(fr * PI));
  const rot = fall ? 1.25 : s * 11.0 * 0.55 * PI;
  // impact bursts on each step landing + the smack
  for (let i = 1; i <= N; i++) { const ul = 0.25 + 1.95 * (0.5 * (1 - cos(PI * (i / N)))) , k = (u - ul) / 0.35; if (i < N) burst(g, X0 + i * SW - 10, stepTop(i) - 6, 60, k); }
  g.save(); g.translate(bx, by); g.rotate(rot); g.lineJoin = 'round';
  const skin = o.skin || '#B97C55', shirt = o.shirt || '#8E5BD6', hair = o.hair || '#2A1A12';
  // legs + one white sock foot (no faces), shirt blob, head with hair
  g.lineWidth = 12; g.strokeStyle = INK;
  g.beginPath(); g.roundRect(-30, 30, 62, 116, 26); g.fillStyle = '#2F3A5A'; g.fill(); g.stroke();
  g.beginPath(); g.roundRect(-50, 125, 100, 50, 22); g.fillStyle = '#FFFFFF'; g.fill(); g.stroke();                 // the sock
  g.beginPath(); g.roundRect(-70, -60, 140, 120, 40); g.fillStyle = shirt; g.fill(); g.stroke();
  ell(g, 0, -118, 62, 66); g.fillStyle = skin; g.fill(); g.stroke();
  g.beginPath(); g.arc(0, -134, 64, PI * 1.02, PI * 1.98); g.lineTo(46, -128); g.quadraticCurveTo(0, -150, -46, -128); g.closePath(); g.fillStyle = hair; g.fill(); g.stroke();
  g.restore();
  // the big smack: stars + a red bump ring near the head
  if (fall) { const k = (u - 2.25) / 0.5; burst(g, bx - 40, by - 150, 100, k, '#FF4A3D'); g.save(); g.fillStyle = '#FFD23A'; g.strokeStyle = INK; g.lineWidth = 6; const st = ss((u - 2.4) / 0.2); for (let i = 0; i < 3; i++) { const sx = bx - 40 + (i - 1) * 90 + 10 * sin(u * 5 + i), sy = by - 270 - 18 * sin(u * 4 + i * 2); g.globalAlpha = st; g.beginPath(); for (let j = 0; j < 10; j++) { const a = j * PI / 5 - PI / 2, rr = j % 2 ? 14 : 34; g.lineTo(sx + cos(a) * rr, sy + sin(a) * rr); } g.closePath(); g.fill(); g.stroke(); } g.restore(); }
  vig(g, 0.3, 520, 1300); grain(g, u);
}

// ---------- a bruise (for X.tops: plate-world px; cx, cy, r) ----------
export function bruiseFx(g, cx, cy, r, k = 1) {
  if (k <= 0) return; g.save(); g.globalAlpha = 0.85 * k; ell(g, cx, cy, r * 1.15, r * 0.8, 0.4); g.fillStyle = '#C8B04A'; g.fill();
  ell(g, cx, cy, r * 0.9, r * 0.6, 0.4); g.fillStyle = '#7A3E9C'; g.fill(); ell(g, cx - r * 0.1, cy - r * 0.05, r * 0.45, r * 0.3, 0.4); g.fillStyle = '#4B2470'; g.fill(); g.restore();
}

// ---------- a blue ice pack on the blanket (white zigzag, no face): origin = centre, w = width ----------
export function packFx(g, x, y, w, k = 1) {
  if (k <= 0) return; g.save(); g.globalAlpha = k; g.translate(x, y); g.lineJoin = 'round'; g.lineWidth = w * 0.045; g.strokeStyle = INK;
  g.beginPath(); g.roundRect(-w / 2, -w * 0.3, w, w * 0.6, w * 0.12); g.fillStyle = '#3FA0E8'; g.fill(); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = w * 0.04; g.lineCap = 'round'; g.beginPath(); g.moveTo(-w * 0.34, -w * 0.12); g.lineTo(-w * 0.17, w * 0.1); g.lineTo(0, -w * 0.12); g.lineTo(w * 0.17, w * 0.1); g.lineTo(w * 0.34, -w * 0.12); g.stroke();
  g.restore();
}
