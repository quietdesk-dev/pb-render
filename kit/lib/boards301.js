// kit/lib/boards301.js (W7e 12-20): s301 "What If You Took Headache Pills Every Day" boards + prop + overlays. Boards 1080x1920, u = s since the board started.
// Facts (v3\s301-took-headache-pills\facts.md): taking headache pills on many days a month can cause medication-overuse headache; stopping brings a worse week, then it improves.
// NO flashing (soft pulses <= 1 Hz), NO faces on objects, NO pill counts or doses (no medical advice shown).
//   calBoard    a month calendar filling day by day with little pill marks (no numbers of pills; just day numbers)
//   brainBoard  a brain on a seesaw: a pill pushes it up (calm), the pill wears off, the brain drops with a pain bolt (no face)
//   glare       (plate px) a soft bright glow over the chalkboard (the insert)
//   quizCard    (plate px) the punchline card: POP QUIZ!
// Props: pillbottle301 (an orange pill bottle, white cap)
import { INK, cl, ss, lerp, grain, vig, rad, lin, shade, rnd } from './boards.js';
import { fitText } from './short.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI, hypot } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const bgf = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1350, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };

// ---------- the held pill bottle (art along x, base at -x, like bottle283) ----------
addProp('pillbottle301', 9, 'h', { rot: -PI / 2, use: [-1, 0], band: 2, draw(g) {
  g.rotate(-PI / 2); g.lineJoin = 'round'; g.lineWidth = 0.35; g.strokeStyle = INK;
  g.beginPath(); g.roundRect(-4.4, -2.2, 6.6, 4.4, 0.6); g.fillStyle = '#F29A2E'; g.fill(); g.stroke();             // the orange body
  g.beginPath(); g.roundRect(2.2, -2.5, 2.6, 5.0, 0.5); g.fillStyle = '#FFFFFF'; g.fill(); g.stroke();             // the white cap
  g.fillStyle = '#FFFFFF'; g.fillRect(-3.6, -1.5, 4.6, 3.0); g.strokeRect(-3.6, -1.5, 4.6, 3.0);                   // label
  g.fillStyle = '#E0342E'; g.fillRect(-3.3, -0.4, 4.0, 0.7);
  g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(-4.0, -2.0, 0.5, 4.0); } });

// ---------- 1. calBoard: a month fills up with pill marks ----------
function pillMark(g, x, y, s, k) { if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(-0.6); g.scale(s * (0.4 + 0.6 * ss(k)), s * (0.4 + 0.6 * ss(k))); g.globalAlpha = min(1, k * 3);
  g.lineWidth = 6; g.strokeStyle = INK; g.beginPath(); g.roundRect(-34, -16, 68, 32, 16); g.fillStyle = '#FFFFFF'; g.fill(); g.stroke();
  g.save(); g.beginPath(); g.roundRect(-34, -16, 68, 32, 16); g.clip(); g.fillStyle = '#E8473B'; g.fillRect(0, -18, 40, 40); g.restore();
  g.beginPath(); g.roundRect(-34, -16, 68, 32, 16); g.stroke(); g.beginPath(); g.moveTo(0, -16); g.lineTo(0, 16); g.stroke(); g.restore(); }
export function calBoard(g, u, o = {}) {
  bgf(g, '#F7E7B8', '#C98A4A', 540, 900);
  const k0 = ss(u / 0.4), W = 920, x0 = 80, y0 = 440, cw = W / 7, chh = 190;
  g.save(); g.globalAlpha = k0; g.translate(0, (1 - k0) * 60);
  g.fillStyle = INK; rr(g, x0 - 18, 170, W + 36, 220, 40); g.fill(); g.fillStyle = '#D8483E'; rr(g, x0 - 6, 182, W + 12, 196, 32); g.fill();
  fitText(g, 'THIS MONTH', 540, 280, W * 0.82, 130, { col: '#FFFFFF', stroke: [INK, 8] });
  g.fillStyle = INK; rr(g, x0 - 18, y0 - 18, W + 36, chh * 5 + 36, 36); g.fill(); g.fillStyle = '#FFFDF4'; rr(g, x0 - 6, y0 - 6, W + 12, chh * 5 + 12, 30); g.fill();
  g.strokeStyle = '#B9B2A0'; g.lineWidth = 5; for (let i = 1; i < 7; i++) { g.beginPath(); g.moveTo(x0 + i * cw, y0); g.lineTo(x0 + i * cw, y0 + chh * 5); g.stroke(); } for (let j = 1; j < 5; j++) { g.beginPath(); g.moveTo(x0, y0 + j * chh); g.lineTo(x0 + W, y0 + j * chh); g.stroke(); }
  // days 1..30; pill marks start sparse, then fill every day (a visible ramp, no counts)
  const rate = 26, t0 = 0.15;
  for (let d = 0; d < 30; d++) { const cx = x0 + (d % 7) * cw + cw / 2, cy = y0 + Math.floor(d / 7) * chh + chh / 2;
    g.fillStyle = '#6B6558'; g.font = '800 30px Arial'; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillText(String(d + 1), cx - cw / 2 + 12, cy - chh / 2 + 8);
    const sparse = d < 10 && d % 3 !== 0; if (sparse) continue;
    pillMark(g, cx + 6, cy + 26, 1.0, (u - t0 - d / rate) / 0.18); }
  g.restore(); vig(g, 0.3, 520, 1300); grain(g, u); }

// ---------- 2. brainBoard: the seesaw (a pill lifts the brain; the pill wears off; the brain drops; a pain bolt) ----------
function brain(g, x, y, s, hurt) { g.save(); g.translate(x, y); g.scale(s, s);
  const col = hurt > 0.5 ? '#E8788E' : '#F4A6B8', dark = hurt > 0.5 ? '#B8405E' : '#C8708A';
  g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = INK;
  g.beginPath(); g.moveTo(-150, 20); g.bezierCurveTo(-190, -60, -120, -130, -50, -110); g.bezierCurveTo(-10, -150, 70, -140, 100, -100); g.bezierCurveTo(170, -100, 200, -20, 160, 30); g.bezierCurveTo(170, 90, 90, 110, 40, 90); g.bezierCurveTo(0, 120, -90, 120, -110, 80); g.bezierCurveTo(-150, 80, -165, 50, -150, 20); g.closePath();
  g.fillStyle = col; g.fill(); g.stroke();
  g.lineWidth = 8; g.strokeStyle = dark; g.lineCap = 'round'; for (const [a, b, c, d2] of [[-100, -60, -40, -40], [-40, -90, 20, -50], [30, -100, 70, -50], [-120, 30, -60, 20], [-30, 10, 40, 30], [60, 0, 120, -20], [-60, 70, 10, 60], [70, 60, 120, 40]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2, (b + d2) / 2 - 20, c, d2); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,0.35)'; ell(g, -60, -70, 46, 20, -0.4); g.fill(); g.restore(); }
function bolt(g, x, y, s, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(10, -90); g.lineTo(-40, 5); g.lineTo(-2, 5); g.lineTo(-24, 90); g.lineTo(46, -18); g.lineTo(6, -18); g.lineTo(34, -90); g.closePath(); g.fillStyle = '#FFD23A'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(); g.restore(); }
export function brainBoard(g, u, o = {}) {
  bgf(g, '#6A4AB8', '#1D1440', 540, 800);
  const k = ss(u / 0.4);
  // one slow cycle (period 3.0 s): pill on (brain up, calm) -> pill wears off (brain sinks) -> pain bolt
  const ph = ((u + 0.6) % 3.0) / 3.0, up = ph < 0.4 ? ss(ph / 0.15) : 1 - ss((ph - 0.4) / 0.3), hurt = ph > 0.65 ? 1 : 0, ang = lerp(0.22, -0.22, up);   // brain end sits LOW when hurting
  const px = 540, py = 1250;
  // the stand
  g.fillStyle = INK; g.beginPath(); g.moveTo(px - 150, 1620); g.lineTo(px, py - 8); g.lineTo(px + 150, 1620); g.closePath(); g.fill(); g.fillStyle = '#F2C21A'; g.beginPath(); g.moveTo(px - 128, 1604); g.lineTo(px, py + 26); g.lineTo(px + 128, 1604); g.closePath(); g.fill();
  g.save(); g.globalAlpha = k; g.translate(px, py); g.rotate(ang);
  g.fillStyle = INK; rr(g, -440, -34, 880, 68, 34); g.fill(); g.fillStyle = '#E8E2D4'; rr(g, -430, -26, 860, 52, 26); g.fill();
  // the brain on the right end (counter-rotate so it stays upright)
  g.save(); g.translate(300, -150); g.rotate(-ang); brain(g, 0, 0, 1.2, hurt); g.restore();
  // the pill on the left end: present while the pill works, gone after
  const pillA = ph < 0.45 ? 1 : max(0, 1 - (ph - 0.45) / 0.12);
  g.save(); g.translate(-300, -50); g.rotate(-ang); g.globalAlpha = pillA * k; pillMark(g, 0, 0, 2.3, 1); g.restore();
  g.restore();
  bolt(g, 780, 700, 1.4, hurt ? 0.7 + 0.3 * sin(u * 6) : 0);
  fitText(g, hurt ? 'PILL WORE OFF' : 'PILL ON', 540, 330, 860, 130, { col: hurt ? '#FF8A8A' : '#9CF0C8', stroke: [INK, 8] });
  vig(g, 0.34, 520, 1300); grain(g, u); }

// ---------- overlays (plate px) ----------
// a soft bright glow (the "bright board" insert): centre (cx, cy), radius r, k = 0..1
export function glare(g, cx, cy, r, k, t = 0) { if (k <= 0) return; const pulse = 0.92 + 0.08 * sin(t * 4.5); g.save(); g.globalAlpha = k * 0.92;
  g.fillStyle = rad(g, cx, cy, 0, r * pulse, [[0, 'rgba(255,255,235,1)'], [0.45, 'rgba(255,248,200,0.8)'], [1, 'rgba(255,240,170,0)']]); g.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  g.strokeStyle = 'rgba(255,255,230,0.55)'; g.lineWidth = r * 0.04; g.lineCap = 'round'; for (let i = 0; i < 10; i++) { const a = i * PI / 5 + 0.2, r0 = r * 0.5, r1 = r * (0.78 + 0.08 * sin(t * 3 + i)); g.beginPath(); g.moveTo(cx + cos(a) * r0, cy + sin(a) * r0); g.lineTo(cx + cos(a) * r1, cy + sin(a) * r1); g.stroke(); }
  g.restore(); }
// the punchline card: POP QUIZ! (cx, cy = centre, w = width, k = 0..1 pop)
export function quizCard(g, cx, cy, w, k, t = 0) { if (k <= 0) return; const h = w * 0.5, s = 0.6 + 0.4 * ss(k) + 0.02 * sin(t * 5) * ss(k); g.save(); g.translate(cx, cy); g.scale(s, s); g.rotate(-0.05 * ss(k)); g.globalAlpha = min(1, k * 2.5);
  g.fillStyle = 'rgba(0,0,0,0.22)'; rr(g, -w / 2 + 10, -h / 2 + 14, w, h, h * 0.12); g.fill();
  g.fillStyle = INK; rr(g, -w / 2 - 10, -h / 2 - 10, w + 20, h + 20, h * 0.14); g.fill(); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -h / 2, w, h, h * 0.12); g.fill();
  g.fillStyle = '#E0342E'; rr(g, -w / 2, -h / 2, w, h * 0.5, h * 0.12); g.fill(); g.fillRect(-w / 2, -h / 2 + h * 0.25, w, h * 0.25);
  fitText(g, 'POP QUIZ!', 0, -h * 0.25, w * 0.86, h * 0.36, { col: '#FFFFFF', stroke: [INK, 4] });
  g.strokeStyle = '#7A8398'; g.lineWidth = w * 0.014; g.lineCap = 'round'; for (let i = 0; i < 2; i++) { const y = h * (0.12 + i * 0.2); fitText(g, '?', -w * 0.36, y, w * 0.1, h * 0.14, { col: '#3A5AD8' }); g.beginPath(); g.moveTo(-w * 0.24, y + h * 0.05); g.lineTo(w * 0.36, y + h * 0.05); g.stroke(); }
  g.restore(); }
