// kit/lib/boards306.js (W7f 12-20): s306 "What If You Touched Your Cold Sore" board + zoom-ring art + the oven mitts + the eye-drop bottle. Boards 1080x1920, u = s since the board started.
// Cartoon level: a red eye and a red bump only, no gore, NO faces on objects (the virus dots are plain spiky balls). Soft motion only (no flashing).
// Facts (v3\s306-touched-his-cold-sore\facts.md): the cold-sore virus (HSV-1) can spread from a sore to the eye on a finger; in rare severe cases it scars the clear front of the eye (cornea); drops + pills stop it.
//   eyeBoard: a fingertip drops purple virus dots onto an eye, the eye turns red | ringLip: ring art (a lip with the sore, a fingertip pokes it) | mitt(): the oven mitt | held prop drops306
import { INK, cl, ss, lerp, grain, vig, rad } from './boards.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI, hypot } = Math;
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

// ---------- held prop: a small eye-drop bottle (white, blue cap, tip toward +x after the rotation like bottle283) ----------
addProp('drops306', 5, 'h', { rot: -PI / 2, use: [-1, 0], band: 1, draw(g) {
  g.rotate(-PI / 2); g.lineJoin = 'round'; g.lineWidth = 0.3; g.strokeStyle = INK;
  g.beginPath(); g.roundRect(-3.2, -1.3, 5.6, 2.6, 0.6); g.fillStyle = '#F4F7FA'; g.fill(); g.stroke();
  g.beginPath(); g.moveTo(2.4, -0.7); g.lineTo(3.6, -0.35); g.lineTo(3.6, 0.35); g.lineTo(2.4, 0.7); g.closePath(); g.fillStyle = '#F4F7FA'; g.fill(); g.stroke();
  g.fillStyle = '#2F7FD8'; g.beginPath(); g.roundRect(3.6, -0.45, 1.3, 0.9, 0.2); g.fill(); g.stroke();
  g.fillStyle = '#5BBDF5'; g.fillRect(-2.6, -0.8, 4.4, 1.6); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fillRect(-2.4, -1.0, 4, 0.3); } });

// ---------- the virus dot: a plain spiky purple ball (NO face) ----------
function virus(g, x, y, R) { g.save(); g.translate(x, y); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = R * 0.28;
  for (let i = 0; i < 9; i++) { const a = i * 2 * PI / 9; g.beginPath(); g.moveTo(cos(a) * R * 0.9, sin(a) * R * 0.9); g.lineTo(cos(a) * R * 1.4, sin(a) * R * 1.4); g.stroke(); }
  g.fillStyle = '#8A3FD0'; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill(); g.lineWidth = R * 0.24; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.45)'; ell(g, -R * 0.3, -R * 0.35, R * 0.28, R * 0.18, -0.5); g.fill(); g.restore(); }

// ---------- the eye board ----------
function almond(g, cx, cy, W, H) { g.beginPath(); g.moveTo(cx - W, cy); g.quadraticCurveTo(cx, cy - H * 1.55, cx + W, cy); g.quadraticCurveTo(cx, cy + H * 1.55, cx - W, cy); g.closePath(); }
export function eyeBoard(g, u, o = {}) { const sk = o.skin || '#C68642';
  g.fillStyle = rad(g, 540, 900, 80, 1350, [[0, '#4A2F7A'], [1, '#140A28']]); g.fillRect(0, 0, 1080, 1920);
  const cx = 560, cy = 1130, W = 440, H = 230, red = ss((u - 1.5) / 1.1), tw = 0.5 + 0.5 * sin(u * 5);
  // the eye
  g.save(); almond(g, cx, cy, W, H); g.fillStyle = '#F8F3EE'; g.fill(); g.save(); g.clip();
  g.fillStyle = rad(g, cx, cy, 90, 520, [[0, 'rgba(226,60,60,0)'], [1, `rgba(226,60,60,${0.75 * red})`]]); g.fillRect(cx - W, cy - 400, 2 * W, 800);
  g.strokeStyle = `rgba(214,40,44,${0.85 * red})`; g.lineWidth = 8; g.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const a = (i - 5.5) * 0.17 + (i % 2 ? PI : 0), s0 = 200 + 8 * (i % 3), s1 = s0 + 150 + 18 * (i % 4); g.beginPath(); g.moveTo(cx + cos(a) * s0, cy + sin(a) * s0 * 0.6); g.quadraticCurveTo(cx + cos(a + 0.12) * (s0 + s1) / 2, cy + sin(a) * (s0 + s1) * 0.3 + 22, cx + cos(a) * s1, cy + sin(a) * s1 * 0.6); g.stroke(); }
  g.fillStyle = '#6A4327'; g.beginPath(); g.arc(cx, cy, 170, 0, 7); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(cx, cy, 74 - 8 * red, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.85)'; ell(g, cx - 58, cy - 62, 34, 24, -0.6); g.fill(); g.restore();
  almond(g, cx, cy, W, H); g.lineWidth = 18; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(); g.restore();
  // the hand (sleeve + finger) comes down from the top-left to the eye
  const fx = 300, tipY = lerp(320, 700, ss(u / 0.7)); g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  g.fillStyle = INK; rr(g, fx - 100, -40, 200, 330, 44); g.fill(); g.fillStyle = o.sleeve || '#2F7FD8'; rr(g, fx - 88, -52, 176, 330, 38); g.fill();
  g.fillStyle = INK; ell(g, fx, 300, 108, 118); g.fill(); g.fillStyle = sk; ell(g, fx, 300, 94, 104); g.fill();
  g.strokeStyle = INK; g.lineWidth = 88; g.beginPath(); g.moveTo(fx, 340); g.lineTo(fx + 20, tipY); g.stroke(); g.strokeStyle = sk; g.lineWidth = 72; g.beginPath(); g.moveTo(fx, 340); g.lineTo(fx + 20, tipY); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.4)'; ell(g, fx + 20, tipY - 8, 22, 15); g.fill(); g.restore();
  // virus dots slide from the fingertip onto the eye
  for (let i = 0; i < 7; i++) { const k = ss((u - 0.55 - 0.13 * i) / 0.8); if (k <= 0) continue; const ex = cx - 120 + 80 * (i % 4) - 30 * (i >> 2), ey = cy - 70 + 62 * ((i * 3) % 4) - 20; const x = lerp(fx + 20, ex, k) + 40 * sin(k * PI) * (i % 2 ? 1 : -1), y = lerp(tipY + 40, ey, k) - 70 * sin(k * PI); virus(g, x, y, 30); }
  // a soft red "burn" glow around the eye at the end
  if (red > 0) { g.save(); g.globalAlpha = 0.5 * red * (0.6 + 0.4 * tw); g.strokeStyle = '#FF5A3A'; g.lineWidth = 12; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { const a = -PI / 2 + (i - 2.5) * 0.4, r0 = 360, r1 = 440; g.beginPath(); g.moveTo(cx + cos(a) * r0 * 1.1, cy + sin(a) * r0 * 0.78 - 90); g.lineTo(cx + cos(a) * r1 * 1.1, cy + sin(a) * r1 * 0.78 - 110); g.stroke(); } g.restore(); }
  vig(g, 0.34, 540, 1000); grain(g, u); }

// ---------- zoom-ring art (r = ring radius): a lip with the cold sore, a fingertip pokes it ----------
export function ringLip(g, r, t, sk = '#C68642') { g.fillStyle = '#E9C9A0'; g.fillRect(-r, -r, 2 * r, 2 * r); g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  const w = 0.95 * r, up = 0.30 * r, lo = 0.38 * r;
  g.beginPath(); g.moveTo(-w, 0); g.quadraticCurveTo(-w * 0.45, -up * 1.25, 0, -up * 0.8); g.quadraticCurveTo(w * 0.45, -up * 1.25, w, 0); g.quadraticCurveTo(w * 0.4, lo * 1.5, 0, lo * 1.45); g.quadraticCurveTo(-w * 0.4, lo * 1.5, -w, 0); g.closePath();
  g.fillStyle = '#C9756F'; g.fill(); g.lineWidth = 0.05 * r; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.moveTo(-w, 0); g.quadraticCurveTo(0, 0.12 * r, w, 0); g.stroke();
  const sx = -0.38 * r, sy = -0.2 * r; g.fillStyle = '#E8473B'; ell(g, sx, sy, 0.17 * r, 0.12 * r); g.fill(); g.lineWidth = 0.035 * r; g.stroke(); g.fillStyle = '#FFE6A8'; ell(g, sx - 0.02 * r, sy - 0.02 * r, 0.07 * r, 0.045 * r); g.fill();
  const b = max(0, sin(t * 8)), fy = lerp(0.62 * r, 0.02 * r, 0.5 + 0.5 * sin(t * 8)) - 0.05 * r * b; g.strokeStyle = INK; g.lineWidth = 0.34 * r; g.beginPath(); g.moveTo(sx + 0.32 * r, 1.5 * r); g.lineTo(sx + 0.02 * r, sy + fy * 0.55 + 0.25 * r); g.stroke();
  g.strokeStyle = sk; g.lineWidth = 0.27 * r; g.beginPath(); g.moveTo(sx + 0.32 * r, 1.5 * r); g.lineTo(sx + 0.02 * r, sy + fy * 0.55 + 0.25 * r); g.stroke(); g.restore(); }

// ---------- the oven mitt (drawn over a hand at (x, y); r = head radius; the mitt points up, thumb to the side d = +1 / -1) ----------
export function mitt(g, x, y, r, d = 1, k = 1) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.lineJoin = 'round'; g.lineWidth = 0.07 * r; g.strokeStyle = INK;
  const W = 0.42 * r, H = 0.95 * r;   // a tall glove-shaped mitt: a mitten body with ONE thumb out to the side d, a cuff band at the wrist, a hanging loop
  g.beginPath(); g.moveTo(-W, 0.3 * r); g.lineTo(-W, -H * 0.62); g.quadraticCurveTo(-W, -H, 0, -H); g.quadraticCurveTo(W, -H, W, -H * 0.62); g.lineTo(W, 0.3 * r); g.closePath(); g.fillStyle = '#D6402F'; g.fill(); g.stroke();
  g.beginPath(); g.moveTo(d * W * 0.85, -H * 0.05); g.quadraticCurveTo(d * W * 2.0, -H * 0.1, d * W * 1.9, -H * 0.38); g.quadraticCurveTo(d * W * 1.7, -H * 0.5, d * W * 1.0, -H * 0.3); g.closePath(); g.fillStyle = '#D6402F'; g.fill(); g.stroke();
  g.fillStyle = '#F4EBDD'; rr(g, -W - 0.04 * r, 0.1 * r, 2 * W + 0.08 * r, 0.3 * r, 0.06 * r); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 0.05 * r; for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(i * 0.24 * r, -H * 0.85); g.lineTo(i * 0.24 * r, -0.05 * r); g.stroke(); } for (let j = 0; j < 3; j++) { g.beginPath(); g.moveTo(-W * 0.9, -H * 0.7 + j * 0.3 * r); g.lineTo(W * 0.9, -H * 0.7 + j * 0.3 * r); g.stroke(); }
  g.restore(); }
