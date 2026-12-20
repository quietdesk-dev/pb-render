// kit/lib/boards311.js (W7g 12-20): s311 "What If You Fell Asleep in the Sun" boards + head overlays + IV drawing. Boards 1080x1920, u = s since the board started.
// Cartoon level: no gore, red flush only (same skin tone, multiply), no faces on objects, no flashing. Facts (v3\s311-napped-in-the-sun\facts.md): UV burns skin, a second-degree burn blisters and
// leaks fluid, the body can get low on water, an IV gives fluid.
//   sunBoard   a sun arcs over the yard, a towel with a sleeping girl (no face drawn) in the grass, a UV meter climbs from green to red
//   skinBoard  a cut block of skin (3 layers), a blister bubble lifts on top, water drops leave upward, a water gauge drains
//   overlays (head units, like boards309): burnFace, phones (headphones), towelHead; plate-space: sunGlare, ivStand
import { INK, cl, ss, lerp, grain, vig, rad, rnd } from './boards.js';
const { sin, cos, max, min, PI, abs } = Math;
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const bgf = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1350, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };

// ---------- 1. sunBoard ----------
export function sunBoard(g, u) { bgf(g, '#FFF3B0', '#4AA8F0', 540, 380);
  const t = cl(u / 3.0, 0, 1), sx = lerp(190, 890, t), sy = 520 - 300 * sin(PI * t) + 40;
  g.save(); g.translate(sx, sy); g.rotate(u * 0.5); g.strokeStyle = '#FFB81C'; g.lineWidth = 16; g.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const a = i * PI / 6; g.beginPath(); g.moveTo(cos(a) * 150, sin(a) * 150); g.lineTo(cos(a) * (200 + 14 * sin(u * 4 + i)), sin(a) * (200 + 14 * sin(u * 4 + i))); g.stroke(); }
  ell(g, 0, 0, 120, 120); g.fillStyle = INK; g.fill(); ell(g, 0, 0, 112, 112); g.fillStyle = '#FFD83A'; g.fill(); ell(g, -30, -34, 46, 40); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fill(); g.restore();   // the sun: a plain disc (no face)
  g.fillStyle = INK; g.fillRect(0, 1180, 1080, 740); g.fillStyle = '#58C24E'; g.fillRect(0, 1190, 1080, 730);   // the lawn
  for (let i = 0; i < 14; i++) { const x = 40 + i * 78, h = 24 + 16 * rnd(i + 3); g.strokeStyle = '#3E9E3A'; g.lineWidth = 8; g.beginPath(); g.moveTo(x, 1200); g.lineTo(x + 6, 1200 - h); g.stroke(); }
  // the towel + the sleeping girl (plain shapes, no face)
  g.save(); g.translate(540, 1480); g.rotate(-0.05);
  g.fillStyle = INK; rr(g, -440, -150, 880, 300, 26); g.fill(); g.fillStyle = '#F4F0E4'; rr(g, -430, -140, 860, 280, 20); g.fill();
  for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#F26C6C' : '#4A9BE8'; g.fillRect(-430 + i * 143.3, -140, 71, 280); }
  g.fillStyle = INK; rr(g, -330, -62, 620, 118, 56); g.fill(); g.fillStyle = '#4FC3B0'; rr(g, -322, -54, 604, 102, 50); g.fill();   // her body (a swimsuit-teal shape)
  g.fillStyle = INK; ell(g, 330, -8, 74, 70); g.fill(); g.fillStyle = '#F0B898'; ell(g, 330, -8, 66, 62); g.fill();   // her head (skin, hair, headphones; no face)
  g.fillStyle = '#7A3A22'; g.beginPath(); g.ellipse(340, -30, 66, 40, 0, PI, 2 * PI); g.fill();
  g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.arc(332, -12, 74, PI * 1.05, PI * 1.95); g.stroke(); g.fillStyle = '#2A2A3A'; ell(g, 262, 0, 18, 28); g.fill(); ell(g, 400, 0, 18, 28); g.fill();
  const red = ss((u - 0.8) / 2.0); if (red > 0) { g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(235,70,64,${0.55 * red})`; rr(g, -322, -54, 604, 102, 50); g.fill(); ell(g, 330, -8, 66, 62); g.fill(); g.globalCompositeOperation = 'source-over'; }
  g.restore();
  // the UV meter (a tall tube, green to red, climbing)
  const mx = 960, my0 = 700, mh = 440, lv = ss(u / 2.8);
  g.fillStyle = INK; rr(g, mx - 46, my0 - 10, 92, mh + 20, 46); g.fill(); g.fillStyle = '#F6F2E8'; rr(g, mx - 38, my0, 76, mh, 38); g.fill();
  g.save(); rr(g, mx - 38, my0, 76, mh, 38); g.clip(); const fy = my0 + mh * (1 - lv); const gr = g.createLinearGradient(0, my0 + mh, 0, my0); gr.addColorStop(0, '#3CC25A'); gr.addColorStop(0.5, '#FFD23A'); gr.addColorStop(1, '#E83A32'); g.fillStyle = gr; g.fillRect(mx - 38, fy, 76, my0 + mh - fy + 2); g.restore();
  vig(g, 0.28, 540, 960); grain(g, u); }

// ---------- 2. skinBoard ----------
export function skinBoard(g, u) { bgf(g, '#FFD9C8', '#B8392E', 540, 800);
  const X0 = 230, W = 620, Y0 = 900;
  // the block of skin: top layer, middle layer, fat layer
  g.fillStyle = INK; rr(g, X0 - 10, Y0 - 10, W + 20, 560, 22); g.fill();
  g.fillStyle = '#F6D56A'; rr(g, X0, Y0 + 300, W, 240, 16); g.fill(); g.fillStyle = '#E8806A'; g.fillRect(X0, Y0 + 130, W, 175); g.fillStyle = '#F2B28C'; g.fillRect(X0, Y0, W, 135);
  g.fillStyle = INK; g.fillRect(X0, Y0 + 130, W, 8); g.fillRect(X0, Y0 + 300, W, 8);
  for (let i = 0; i < 5; i++) { ell(g, X0 + 90 + i * 120, Y0 + 420, 34, 22); g.fillStyle = 'rgba(255,240,170,0.9)'; g.fill(); }
  // the blister: a clear bubble lifts the top layer
  const b = ss((u - 0.3) / 1.0); if (b > 0) { g.save(); g.translate(540, Y0 + 4); ell(g, 0, -80 * b, 150 * b, 110 * b); g.fillStyle = INK; g.fill(); ell(g, 0, -80 * b, 140 * b, 100 * b); g.fillStyle = 'rgba(255,235,225,0.95)'; g.fill(); ell(g, -40 * b, -110 * b, 44 * b, 28 * b); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fill(); g.restore(); }
  // water drops leave the body, floating up and off
  for (let i = 0; i < 7; i++) { const t0 = 0.9 + i * 0.22, k = ss((u - t0) / 1.4); if (k <= 0 || k >= 1) continue; const x = 300 + i * 80 + 20 * sin(u * 2 + i), y = lerp(Y0 + 80, 300 - 60 * (i % 3), k);
    g.save(); g.translate(x, y); g.globalAlpha = 1 - ss((k - 0.7) / 0.3); g.fillStyle = INK; g.beginPath(); g.moveTo(0, -42); g.quadraticCurveTo(34, 8, 0, 30); g.quadraticCurveTo(-34, 8, 0, -42); g.fill();
    g.fillStyle = '#5CB8F5'; g.beginPath(); g.moveTo(0, -34); g.quadraticCurveTo(27, 6, 0, 23); g.quadraticCurveTo(-27, 6, 0, -34); g.fill(); g.restore(); }
  // a water gauge on the left that drains
  const gx = 110, gy = 420, gh = 420, lv = 1 - 0.78 * ss((u - 1.0) / 1.2);
  g.fillStyle = INK; rr(g, gx - 44, gy - 10, 88, gh + 20, 44); g.fill(); g.fillStyle = '#F6F2E8'; rr(g, gx - 36, gy, 72, gh, 36); g.fill();
  g.save(); rr(g, gx - 36, gy, 72, gh, 36); g.clip(); g.fillStyle = '#3FA6EE'; g.fillRect(gx - 36, gy + gh * (1 - lv), 72, gh); g.restore();
  vig(g, 0.3, 540, 960); grain(g, u); }

// ---------- overlays in HEAD UNITS (like boards309.redEye): skull about +-28 wide, eyes at y ~ 0, chin ~ +30 ----------
export function burnFace(g, k) { if (k <= 0) return; g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(232,80,70,${0.5 * k})`;
  ell(g, 0, -16, 18, 8); g.fill(); for (const sx of [-1, 1]) { ell(g, sx * 15, 11, 9.5, 6.5); g.fill(); } ell(g, 0.5, 8, 5.5, 6); g.fill(); ell(g, 0, 36, 14, 9); g.fill(); g.restore(); }
export function phones(g) { g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 4.6; g.beginPath(); g.moveTo(-27, 1); g.bezierCurveTo(-30, -40, 30, -40, 27, 1); g.stroke();
  g.strokeStyle = '#2E86E0'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(-27, 1); g.bezierCurveTo(-30, -40, 30, -40, 27, 1); g.stroke();
  for (const sx of [-1, 1]) { ell(g, sx * 28, 4, 7.4, 10.5); g.fillStyle = INK; g.fill(); ell(g, sx * 28, 4, 5.6, 8.6); g.fillStyle = '#2E86E0'; g.fill(); } g.restore(); }
export function towelHead(g, k) { if (k <= 0) return; g.save(); g.scale(1, lerp(0.2, 1, min(1, k))); g.translate(0, lerp(-24, 0, min(1, k)));
  const path = () => { g.beginPath(); g.moveTo(-36, 28); g.lineTo(-37, -6); g.quadraticCurveTo(-36, -44, 0, -47); g.quadraticCurveTo(36, -44, 37, -6); g.lineTo(36, 28); g.lineTo(26, 26); g.lineTo(25, -3); g.quadraticCurveTo(16, -16, 0, -16); g.quadraticCurveTo(-16, -16, -25, -3); g.lineTo(-26, 26); g.closePath(); };
  path(); g.fillStyle = INK; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
  g.save(); path(); g.clip(); g.fillStyle = '#F4F0E4'; g.fillRect(-40, -50, 80, 90); for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? '#F26C6C' : '#4A9BE8'; g.fillRect(-40 + i * 17, -50, 8.5, 90); } g.restore(); g.restore(); }

// ---------- plate-space overlays ----------
export function sunGlare(g, x, y, r, k, u) { if (k <= 0) return; g.save(); g.globalCompositeOperation = 'screen'; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(255,250,200,${0.95 * k})`); gr.addColorStop(0.25, `rgba(255,226,120,${0.6 * k})`); gr.addColorStop(1, 'rgba(255,200,80,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r);
  g.strokeStyle = `rgba(255,244,190,${0.55 * k})`; g.lineWidth = r * 0.03; g.lineCap = 'round'; for (let i = 0; i < 10; i++) { const a = i * PI / 5 + u * 0.4; g.beginPath(); g.moveTo(x + cos(a) * r * 0.32, y + sin(a) * r * 0.32); g.lineTo(x + cos(a) * r * (0.55 + 0.06 * sin(u * 3 + i)), y + sin(a) * r * (0.55 + 0.06 * sin(u * 3 + i))); g.stroke(); } g.restore(); }
// an IV: a pole, a hanging bag with a drip and a tube that runs to (hx, hy). x, y = the pole top; s = scale (head radius). k = 0..1 reveal
export function ivStand(g, x, y, s, hx, hy, k, u) { if (k <= 0) return; g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  g.strokeStyle = INK; g.lineWidth = s * 0.16; g.beginPath(); g.moveTo(x, y - s * 0.3); g.lineTo(x, y + s * 5.5); g.stroke(); g.strokeStyle = '#B8C2CC'; g.lineWidth = s * 0.09; g.beginPath(); g.moveTo(x, y - s * 0.3); g.lineTo(x, y + s * 5.5); g.stroke();
  g.fillStyle = INK; rr(g, x - s * 0.62, y - s * 0.04, s * 1.24, s * 1.7, s * 0.3); g.fill(); g.fillStyle = 'rgba(205,235,255,0.95)'; rr(g, x - s * 0.5, y + s * 0.08, s * 1.0, s * 1.46, s * 0.22); g.fill();
  g.fillStyle = '#7CC4F0'; rr(g, x - s * 0.5, y + s * (0.08 + 0.7), s * 1.0, s * 0.76, s * 0.22); g.fill();
  g.strokeStyle = INK; g.lineWidth = s * 0.07; g.beginPath(); g.moveTo(x, y + s * 1.66); g.quadraticCurveTo(x + (hx - x) * 0.1, y + s * 3.2, lerp(x, hx, 0.5), lerp(y + s * 3.2, hy, 0.6)); g.quadraticCurveTo(lerp(x, hx, 0.9), hy + s * 0.2, hx, hy); g.stroke();
  const d = (u * 1.4) % 1; ell(g, x, y + s * (1.9 + 0.8 * d), s * 0.07, s * 0.1); g.fillStyle = '#5CB8F5'; g.fill(); g.restore(); }
