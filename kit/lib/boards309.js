// kit/lib/boards309.js (W7d 12-20): s309 "What If You Put On Mascara in the Car" boards + prop art + eye overlays. Boards 1080x1920, u = s since the board started.
// Cartoon level: no gore, a simple red patch on the eye, no faces on objects, no flashing (soft pulses only). Facts (v3\s309-put-on-mascara-in-the-car\facts.md): a jab from a mascara wand can scratch the cornea;
// a yellow dye + blue light makes a scratch glow; antibiotic eye drops treat it.
//   wandBoard   a big eye (wide open), the wand slides in from the side and hits, a small red mark blooms
//   glowBoard   an eye under a blue light, a scratch line glows yellow-green
//   dropsBoard  a dropper over the eye, one drop falls, a soft green check
//   props: wandArt (mascara tube + brush), dyeArt (a small yellow dropper bottle), dropsArt (a small eye-drop bottle); overlays: redEye, tears, lightGlow
import { INK, cl, ss, lerp, grain, vig, rad, rnd } from './boards.js';
const { sin, cos, max, min, PI, abs } = Math;
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const bgf = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1350, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };
// a big cartoon eye: white, iris, pupil, lashes; (cx, cy), half-width a; scr = scratch strength 0..1 (glow), red = bloodshot 0..1
function bigEye(g, cx, cy, a, o = {}) { const { red = 0, scr = 0, wide = 1, u = 0 } = o, h = a * 0.62 * wide;
  g.save(); g.translate(cx, cy); g.lineJoin = 'round'; g.lineCap = 'round';
  g.fillStyle = INK; g.beginPath(); g.moveTo(-a - 10, 0); g.quadraticCurveTo(0, -2 * h - 10, a + 10, 0); g.quadraticCurveTo(0, 2 * h + 10, -a - 10, 0); g.fill();
  g.fillStyle = '#FDF8F2'; g.beginPath(); g.moveTo(-a, 0); g.quadraticCurveTo(0, -2 * h, a, 0); g.quadraticCurveTo(0, 2 * h, -a, 0); g.fill();
  if (red > 0) { g.save(); g.clip(); g.strokeStyle = `rgba(220,60,60,${0.7 * red})`; g.lineWidth = 6; for (let i = 0; i < 9; i++) { const ay = (i - 4) * 0.18; g.beginPath(); g.moveTo(-a * 0.95 * (i % 2 ? 1 : -1), ay * h); g.quadraticCurveTo(-a * 0.5 * (i % 2 ? 1 : -1), ay * h * 0.6, -a * 0.2 * (i % 2 ? 1 : -1), ay * h * 0.2); g.stroke(); } g.restore(); }
  g.save(); g.beginPath(); g.moveTo(-a, 0); g.quadraticCurveTo(0, -2 * h, a, 0); g.quadraticCurveTo(0, 2 * h, -a, 0); g.clip();
  g.fillStyle = INK; g.beginPath(); g.arc(0, 0, h * 0.98, 0, 7); g.fill(); g.fillStyle = '#4A8A6A'; g.beginPath(); g.arc(0, 0, h * 0.9, 0, 7); g.fill(); g.fillStyle = '#2E5E48'; g.beginPath(); g.arc(0, 0, h * 0.55, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(0, 0, h * 0.34, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.arc(-h * 0.28, -h * 0.3, h * 0.16, 0, 7); g.fill();
  if (scr > 0) { g.globalAlpha = scr; g.strokeStyle = '#C8FF3A'; g.lineWidth = 16; g.shadowColor = '#C8FF3A'; g.shadowBlur = 40 * scr; g.beginPath(); g.moveTo(-h * 0.7, -h * 0.5); g.quadraticCurveTo(-h * 0.1, -h * 0.1, h * 0.5, h * 0.55); g.stroke(); g.shadowBlur = 0; }
  g.restore(); g.restore();
  g.save(); g.translate(cx, cy); g.strokeStyle = INK; g.lineWidth = 12; g.lineCap = 'round'; for (let i = 0; i < 9; i++) { const t = i / 8, x = lerp(-a * 0.9, a * 0.9, t), y = -2 * h * 0.5 * (1 - (2 * t - 1) ** 2) * 1.0 - 6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (t - 0.5) * 70, y - 70 - 24 * sin(t * PI)); g.stroke(); } g.restore(); }

// ---------- 1. wandBoard: the wand slides in from the right and jabs the eye; a small red mark blooms ----------
export function wandBoard(g, u) { bgf(g, '#F6B8D2', '#6A2A6A', 540, 800);
  const hit = ss((u - 0.45) / 0.12), red = ss((u - 0.6) / 0.5); bigEye(g, 470, 900, 400, { red: 0.5 * red, u });
  if (red > 0) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(235,70,64,${0.9 * red})`; ell(g, 500, 930, 70, 48); g.fill(); g.restore(); }
  const wx = lerp(1250, 560, ss(u / 0.5)) + 14 * hit * sin(u * 40), wy = lerp(1230, 960, ss(u / 0.5));
  g.save(); g.translate(wx, wy); g.rotate(-0.55); g.fillStyle = INK; rr(g, -4, -34, 560, 68, 24); g.fill(); g.fillStyle = '#E8508A'; rr(g, 4, -26, 544, 52, 18); g.fill(); g.fillStyle = INK; rr(g, -250, -18, 260, 36, 10); g.fill();   // the tube + the wand shaft
  g.fillStyle = INK; rr(g, -330, -42, 110, 84, 30); g.fill(); g.fillStyle = '#3A3A48'; rr(g, -324, -36, 98, 72, 26); g.fill();   // the brush head
  g.strokeStyle = INK; g.lineWidth = 7; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(-318 + i * 11, -42); g.lineTo(-318 + i * 11, -62); g.moveTo(-318 + i * 11, 42); g.lineTo(-318 + i * 11, 62); g.stroke(); }
  g.restore();
  if (hit > 0 && u < 0.9) { g.save(); g.translate(560, 940); g.globalAlpha = 1 - ss((u - 0.5) / 0.4); g.strokeStyle = '#FFE9A8'; g.lineWidth = 14; g.lineCap = 'round'; for (let i = 0; i < 8; i++) { const a = i * PI / 4 + 0.3; g.beginPath(); g.moveTo(cos(a) * 70, sin(a) * 70); g.lineTo(cos(a) * (120 + 60 * hit), sin(a) * (120 + 60 * hit)); g.stroke(); } g.restore(); }
  vig(g, 0.32, 540, 1000); grain(g, u); }

// ---------- 2. glowBoard: the eye under a blue light, a scratch glows ----------
export function glowBoard(g, u) { bgf(g, '#1A2A7A', '#0A0E2E', 540, 800);
  const k = ss((u - 0.1) / 0.5); g.save(); const gr = rad(g, 540, 300, 20, 1100, [[0, `rgba(120,190,255,${0.55 * k})`], [1, 'rgba(120,190,255,0)']]); g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920); g.restore();
  g.save(); g.fillStyle = 'rgba(150,210,255,0.35)'; g.beginPath(); g.moveTo(520, 200); g.lineTo(380, 700); g.lineTo(700, 700); g.closePath(); g.fill(); g.restore();
  g.fillStyle = INK; rr(g, 480, 60, 120, 240, 40); g.fill(); g.fillStyle = '#9AD0FF'; rr(g, 490, 70, 100, 220, 32); g.fill();   // the little light
  bigEye(g, 540, 1080, 400, { scr: ss((u - 0.35) / 0.5) * (0.85 + 0.15 * sin(u * 5)), red: 0.2, u });
  vig(g, 0.32, 540, 1000); grain(g, u); }

// ---------- 3. dropsBoard: a dropper over the healing eye, a drop falls, a soft green check ----------
export function dropsBoard(g, u) { bgf(g, '#8AD6E8', '#1E5A8A', 540, 800);
  bigEye(g, 540, 1180, 400, { u });
  const d = ss((u - 0.3) / 0.6); g.fillStyle = INK; rr(g, 470, 90, 140, 360, 56); g.fill(); g.fillStyle = '#F4F8FF'; rr(g, 480, 100, 120, 340, 48); g.fill(); g.fillStyle = '#2E8FE0'; rr(g, 480, 250, 120, 190, 48); g.fill();
  g.fillStyle = INK; g.beginPath(); g.moveTo(540, 470); g.lineTo(512, 560); g.lineTo(568, 560); g.closePath(); g.fill();
  const dy = lerp(560, 1160, d * d); g.save(); g.globalAlpha = 1 - ss((u - 1.0) / 0.2); g.fillStyle = INK; g.beginPath(); g.moveTo(540, dy - 70); g.bezierCurveTo(600, dy, 600, dy + 56, 540, dy + 56); g.bezierCurveTo(480, dy + 56, 480, dy, 540, dy - 70); g.fill(); g.fillStyle = '#7CC4F6'; g.beginPath(); g.moveTo(540, dy - 56); g.bezierCurveTo(588, dy, 588, dy + 44, 540, dy + 44); g.bezierCurveTo(492, dy + 44, 492, dy, 540, dy - 56); g.fill(); g.restore();
  const c = ss((u - 1.1) / 0.3); if (c > 0) { g.save(); g.translate(880, 1560); g.scale(c, c); g.fillStyle = INK; g.beginPath(); g.arc(0, 0, 120, 0, 7); g.fill(); g.fillStyle = '#3FB86A'; g.beginPath(); g.arc(0, 0, 108, 0, 7); g.fill(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#FFFFFF'; g.lineWidth = 30; g.beginPath(); g.moveTo(-50, 4); g.lineTo(-12, 42); g.lineTo(54, -40); g.stroke(); g.restore(); }
  vig(g, 0.3, 540, 1000); grain(g, u); }

// ---------- prop art: upright, the top at -y after draw() rotates the horizontal art (top at +x); addProp scales to the real height ----------
export function wandArt(g) { g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.4;
  g.fillStyle = '#E8508A'; g.beginPath(); g.roundRect(-5, -1.3, 7, 2.6, 0.6); g.fill(); g.stroke();   // the tube
  g.fillStyle = '#2A2A36'; g.beginPath(); g.roundRect(2, -0.35, 3.6, 0.7, 0.3); g.fill();   // the wand shaft
  g.fillStyle = '#3A3A48'; g.beginPath(); g.roundRect(5.6, -0.9, 3.4, 1.8, 0.8); g.fill(); g.stroke();   // the brush
  g.strokeStyle = INK; g.lineWidth = 0.25; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(5.9 + i * 0.5, -0.9); g.lineTo(5.9 + i * 0.5, -1.4); g.moveTo(5.9 + i * 0.5, 0.9); g.lineTo(5.9 + i * 0.5, 1.4); g.stroke(); } }
export function dyeArt(g) { g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.4;
  g.fillStyle = '#FFE23A'; g.beginPath(); g.roundRect(-4, -1.5, 6, 3, 0.9); g.fill(); g.stroke(); g.fillStyle = '#F4F8FF'; g.beginPath(); g.roundRect(2, -0.8, 2.2, 1.6, 0.4); g.fill(); g.stroke(); g.beginPath(); g.moveTo(4.2, -0.4); g.lineTo(5.6, 0); g.lineTo(4.2, 0.4); g.closePath(); g.fillStyle = '#F4F8FF'; g.fill(); g.stroke(); }
export function dropsArt(g) { g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.4;
  g.fillStyle = '#F4F8FF'; g.beginPath(); g.roundRect(-3.6, -1.5, 5.8, 3, 0.8); g.fill(); g.stroke(); g.fillStyle = '#2E8FE0'; g.fillRect(-3.2, -1.1, 4.6, 2.2); g.fillStyle = '#2E8FE0'; g.beginPath(); g.roundRect(2.2, -0.8, 2, 1.6, 0.4); g.fill(); g.stroke(); }

// ---------- overlays in HEAD units (the spec scales them onto the head, like v3l300's redOn): one red patch on an eye, tears ----------
export function redEye(g, ex, ey, k) { if (k <= 0) return; g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(235,70,64,${0.95 * k})`; g.beginPath(); g.ellipse(ex, ey, 6.6, 4.6, 0, 0, 7); g.fill(); g.restore(); }
export function tears(g, ex, ey, k, u) { if (k <= 0) return; g.save(); g.fillStyle = `rgba(120,195,250,${0.9 * k})`; g.strokeStyle = INK; g.lineWidth = 0.5;
  for (let i = 0; i < 3; i++) { const ph = (u * 0.9 + i / 3) % 1, x = ex + (i - 1) * 2.4, y = ey + 3 + ph * 16; g.beginPath(); g.moveTo(x, y - 3); g.bezierCurveTo(x + 2.4, y, x + 2.2, y + 2.6, x, y + 2.6); g.bezierCurveTo(x - 2.2, y + 2.6, x - 2.4, y, x, y - 3); g.fill(); g.stroke(); } g.restore(); }
// a soft blue glow (plate px): the penlight's light, centre x, y, radius r, k 0..1
export function lightGlow(g, x, y, r, k, u) { if (k <= 0) return; g.save(); const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(150,215,255,${0.85 * k})`); gr.addColorStop(1, 'rgba(150,215,255,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r * (1 + 0.04 * sin(u * 5)), 0, 7); g.fill(); g.restore(); }

// upright (no rotate in draw; the dyebottle293 pattern that passes the scale check): a small yellow dropper bottle, the nozzle at -y
export function dyeUp(g) { g.lineJoin = 'round'; g.beginPath(); g.moveTo(-0.4, -9); g.lineTo(0.4, -9); g.lineTo(0.5, -6.6); g.lineTo(-0.5, -6.6); g.closePath(); g.fillStyle = '#F4F6FA'; g.fill(); g.lineWidth = 0.5; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.roundRect(-2.7, -6.6, 5.4, 14.6, 1.7); g.fillStyle = '#FFE23A'; g.fill(); g.stroke(); g.fillStyle = '#FFF8EA'; g.fillRect(-2.7, -1.6, 5.4, 5.6); g.fillStyle = '#E8A21A'; g.beginPath(); g.arc(0, 1.2, 1.7, 0, 7); g.fill(); g.stroke(); }

// the yellow dye: k 0..1 = a droplet falls into the eye (head units), then a yellow-green tint on the eye
export function dyeDrop(g, ex, ey, k, u) { if (k <= 0) return; g.save(); const f = Math.min(1, k / 0.8), y = lerp(-17, ey - 1, f * f);
  if (k < 0.85) { g.fillStyle = '#FFE23A'; g.strokeStyle = INK; g.lineWidth = 0.5; g.beginPath(); g.moveTo(ex, y - 3); g.bezierCurveTo(ex + 2.2, y, ex + 2, y + 2.4, ex, y + 2.4); g.bezierCurveTo(ex - 2, y + 2.4, ex - 2.2, y, ex, y - 3); g.fill(); g.stroke(); }
  const t = ss((k - 0.8) / 0.2); if (t > 0) { g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(255,226,58,${0.9 * t})`; g.beginPath(); g.ellipse(ex, ey, 6.6, 4.6, 0, 0, 7); g.fill(); }
  g.restore(); }
