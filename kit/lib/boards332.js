// kit/lib/boards332.js (W8d 12-20): s332 "What If You Scared Your Sister". Boards 1080x1920, u = seconds since the board started. NO faces on objects, no gore, no flashing.
// Facts (v3\s332-scared-his-sister\facts.md): a startle fall onto an outstretched arm is a common way to break it; X-ray, cast, treated.
// Boards: crackBoard (a bone with a crack + spark lines), xrayBoard (an arm x-ray, the crack lit).  Props: glass332 (juice), backpack332 (a pink backpack held up by its top handle).
// Overlays (plate coords, fore): doorFx332 (an open door leaf the hero hides behind), castFx332 (a bright cast on a forearm), splashFx332 (juice flying from a glass).
import { INK, cl, ss, lerp, grain, vig, rad, lin, rnd } from './boards.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI, abs, hypot } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

// a full glass of orange juice (held like the cup)
addProp('glass332', 6, 'h', { rot: -PI / 2, use: [-4.4, -6.5], band: 7, draw(g) { g.lineJoin = 'round';
  g.beginPath(); g.moveTo(-4.4, -7); g.lineTo(4.4, -7); g.lineTo(3.6, 7); g.lineTo(-3.6, 7); g.closePath(); g.fillStyle = 'rgba(235,245,250,0.95)'; g.fill(); g.lineWidth = 0.5; g.strokeStyle = '#120e18'; g.stroke();
  g.beginPath(); g.moveTo(-4.2, -5.6); g.lineTo(4.2, -5.6); g.lineTo(3.6, 6.6); g.lineTo(-3.6, 6.6); g.closePath(); g.fillStyle = '#F7931E'; g.fill();
  g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(-3.2, -4.8, 1.1, 10); g.beginPath(); g.ellipse(0, -5.6, 4.2, 0.7, 0, 0, 7); g.fillStyle = '#FFC15A'; g.fill(); } });
// a pink backpack hanging from its top handle (the hand holds the origin)
addProp('backpack332', 13, 'h', { rot: 0, use: [0, 9], draw(g) { g.lineJoin = 'round'; g.lineWidth = 0.7; g.strokeStyle = '#120e18';
  g.beginPath(); g.moveTo(-2.6, 0); g.quadraticCurveTo(-2.6, -3.2, 0, -3.2); g.quadraticCurveTo(2.6, -3.2, 2.6, 0); g.stroke();
  rr(g, -6.2, 0, 12.4, 15, 3.6); g.fillStyle = '#F25C9A'; g.fill(); g.stroke();
  rr(g, -4.6, 8, 9.2, 5.6, 1.6); g.fillStyle = '#C93A78'; g.fill(); g.stroke();
  g.fillStyle = '#FFE066'; g.beginPath(); g.arc(0, 4, 1.7, 0, 7); g.fill(); g.stroke();   // a sticker
  g.strokeStyle = '#7A1E4A'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(-4, 9.6); g.lineTo(4, 9.6); g.stroke(); } });

// ---------- overlays on the plate (fore) ----------
// an open door leaf standing on the floor: its hinge edge at x0, swinging toward the lens (a slab leaning in), top at y0
export function doorFx332(g, x0, yFloor, h, wd, side = 1, k = 1) {
  g.save(); g.translate(x0, yFloor); g.scale(side, 1); const w = wd * k, top = -h;
  g.beginPath(); g.moveTo(0, 0); g.lineTo(w, -0.03 * h); g.lineTo(w, top - 0.02 * h); g.lineTo(0, top); g.closePath(); g.fillStyle = '#B97A3E'; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke();
  g.beginPath(); g.moveTo(w * 0.14, -0.05 * h); g.lineTo(w * 0.86, -0.075 * h); g.lineTo(w * 0.86, top * 0.55 - 0.03 * h); g.lineTo(w * 0.14, top * 0.55); g.closePath(); g.fillStyle = 'rgba(0,0,0,0.12)'; g.fill();   // a lower panel
  g.beginPath(); g.moveTo(w * 0.14, top * 0.62); g.lineTo(w * 0.86, top * 0.62 - 0.03 * h); g.lineTo(w * 0.86, top * 0.94); g.lineTo(w * 0.14, top * 0.94); g.closePath(); g.fillStyle = 'rgba(0,0,0,0.12)'; g.fill();
  g.beginPath(); g.arc(w * 0.82, top * 0.5, h * 0.018, 0, 7); g.fillStyle = '#F4D26A'; g.fill(); g.lineWidth = 2.5; g.stroke();   // the knob
  g.restore();
}
// a bright cast on the forearm between two plate points (the capsule + a band + a few doodle stripes)
export function castFx332(g, E, W, r, col = '#FF5CA8') {
  const dx = W[0] - E[0], dy = W[1] - E[1], L = hypot(dx, dy) || 1, a = Math.atan2(dy, dx), T = 0.4 * r;
  g.save(); g.translate(E[0], E[1]); g.rotate(a); g.lineJoin = 'round';
  rr(g, -0.04 * L, -T, 1.14 * L, 2 * T, T); g.fillStyle = col; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.45)'; rr(g, 0.04 * L, -T * 0.7, 0.9 * L, T * 0.3, T * 0.15); g.fill();
  g.fillStyle = '#2FB3E8'; g.fillRect(0.3 * L, -T * 0.9, 0.09 * L, T * 1.8); g.fillStyle = '#FFE066'; g.fillRect(0.55 * L, -T * 0.9, 0.09 * L, T * 1.8);
  g.restore();
}
// juice flying out of a glass: orange drops fanned up and out from (x, y), k 0..1 grows
export function splashFx332(g, x, y, r, k, fade = 1, side = -1) {
  if (k <= 0) return; g.save(); g.globalAlpha = fade; g.fillStyle = '#F7931E'; g.strokeStyle = INK; g.lineWidth = 2;
  for (let i = 0; i < 9; i++) { const a0 = -PI * (0.08 + 0.4 * i / 8), a = side < 0 ? -PI - a0 : a0, d = (0.8 + 0.35 * (i % 3)) * r * 1.8 * k, px = x + cos(a) * d, py = y + sin(a) * d + 0.7 * r * k * k * (0.6 + 0.3 * (i % 2)), s = (0.16 + 0.05 * (i % 3)) * r;
    g.beginPath(); g.ellipse(px, py, s, s * 1.3, a + PI / 2, 0, 7); g.fill(); g.stroke(); }
  g.restore();
}

// ---------- boards ----------
function bone(g, x0, y0, x1, y1, th, col) {   // a long bone with knobbed ends
  g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = th + 12; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
  g.strokeStyle = col; g.lineWidth = th; g.stroke();
  for (const [x, y] of [[x0, y0], [x1, y1]]) for (const s of [-1, 1]) { const a = Math.atan2(y1 - y0, x1 - x0) + PI / 2, kx = x + cos(a) * s * th * 0.42, ky = y + sin(a) * s * th * 0.42;
    g.beginPath(); g.arc(kx, ky, th * 0.46, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(kx, ky, th * 0.46 - 6, 0, 7); g.fillStyle = col; g.fill(); }
  g.restore();
}
function zig(g, cx, cy, L, k, col, lw) { g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; const n = 6; g.beginPath();
  for (let i = 0; i <= n * k; i++) { const f = i / n; g.lineTo(cx + (i % 2 ? 26 : -26), cy - L / 2 + f * L); } g.stroke(); g.restore(); }
// line 5 "Crack! A sharp pain shoots up her arm.": a bone on a plum ground, a crack snaps in at 0.1 s, spark lines burst, a red pain streak runs up the arm
export function crackBoard332(g, u) {
  const W = 1080, H = 1920; const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#4A1F5E'); gr.addColorStop(1, '#8A2F5E'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.save(); g.translate(W / 2, H / 2 + 20); g.rotate(-0.42 + 0.01 * sin(u * 9));
  bone(g, -420, 0, 420, 0, 120, '#F4EEDB');
  const k = ss((u - 0.08) / 0.25); if (k > 0) { g.save(); g.strokeStyle = INK; g.lineWidth = 15; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-20, -90 * k); g.lineTo(26, -36 * k); g.lineTo(-24, 8 * k); g.lineTo(22, 50 * k); g.lineTo(-10, 92 * k); g.stroke(); g.restore(); }
  const p = ss((u - 0.35) / 0.9); if (p > 0) { g.save(); g.globalAlpha = 0.9; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { g.strokeStyle = i % 2 ? '#FFE066' : '#FF4A3A'; g.lineWidth = 16; g.beginPath(); const x0 = -40 + 40 * i; g.moveTo(x0 - 300 * p, 140 + 8 * i); g.lineTo(x0, 60 + 8 * i); g.stroke(); } g.restore(); }
  g.restore();
  g.save(); g.translate(W / 2 - 10, H / 2 + 5); const s = ss((u - 0.05) / 0.2) * (1 + 0.05 * sin(u * 14));   // spark lines
  g.strokeStyle = '#FFE066'; g.lineWidth = 12; g.lineCap = 'round'; for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI + 0.2, r0 = 150 * s + 40, r1 = r0 + (i % 2 ? 110 : 160) * s; g.beginPath(); g.moveTo(cos(a) * r0, sin(a) * r0); g.lineTo(cos(a) * r1, sin(a) * r1); g.stroke(); }
  g.restore(); vig(g, 0.5);
}
// line 7 "the X-ray shows a broken arm": a dark-blue x-ray film, an arm outline (forearm + hand), the two bones, one with a lit crack
export function xrayBoard332(g, u) {
  const W = 1080, H = 1920; const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#0A1E3C'); gr.addColorStop(1, '#10335E'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.save(); g.translate(W / 2, H / 2 + 20); g.rotate(-0.12); const z = 1 + 0.04 * ss(u / 3.5);
  g.scale(z, z); g.fillStyle = 'rgba(70,140,200,0.25)'; g.strokeStyle = '#7FB6E8'; g.lineWidth = 8; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(-460, -150); g.lineTo(120, -190); g.quadraticCurveTo(250, -200, 300, -250); g.lineTo(520, -230); g.lineTo(540, 200); g.lineTo(300, 230); g.quadraticCurveTo(200, 190, 100, 190); g.lineTo(-460, 150); g.closePath(); g.fill(); g.stroke();
  bone(g, -420, -45, 110, -45, 70, '#EAF4FF'); bone(g, -420, 52, 110, 52, 56, '#EAF4FF');
  for (let i = 0; i < 4; i++) { g.save(); g.lineCap = 'round'; g.strokeStyle = '#EAF4FF'; g.lineWidth = 34; g.beginPath(); g.moveTo(190, -150 + i * 84); g.lineTo(480, -160 + i * 90); g.stroke(); g.restore(); }
  const k = ss((u - 0.25) / 0.3); zig(g, -190, -45, 160 * k + 4, 1, '#FF4A3A', 11);
  const pr = 1 + 0.12 * sin(u * 5); g.beginPath(); g.arc(-190, -45, 118 * pr, 0, 7); g.lineWidth = 8; g.strokeStyle = 'rgba(255,74,58,' + (0.85 * k) + ')'; g.stroke();
  g.restore(); vig(g, 0.55);
}
