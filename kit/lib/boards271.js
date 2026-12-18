// kit/lib/boards271.js (W4d 12-18): s271 "What If You Chugged an Ice-Cold Drink" boards + 2D props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s271-chugged-ice-cold-drink\facts.md): very cold drinks can set off a squeezing cramp of the food pipe (esophageal spasm) behind the breastbone,
// and that chest pain can feel just like a heart attack; doctors check the heart first. Cartoon, no gore.
//   chugBoard {end, skin, top}   the hot field: his fist grips the GIANT slushie, the straw roars up out of frame, the blue slush drains to empty; a stopwatch spins
//   chestBoard {skin, top}       his chest from the front (his red tee): a red band squeezes tight in the MIDDLE, pulsing (no face)
//   pipeBoard {cramp}            inside the chest: the heart in front, the food pipe right behind it; a frozen blue lump slides down, on o.cramp the pipe clamps
// Props (plate px): slushCup, lightboxChest, monitorOK, steam; re-exported: sweat, painPulse (boards262), erSign, fist (boards264)
import { INK, cl, ss, lerp, rnd, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
export { sweat, painPulse } from './boards262.js';
export { erSign, fist } from './boards264.js';
const { sin, cos, max, min, PI, abs } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const ell = (g, x, y, a, b, r, col) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); if (col) { g.fillStyle = col; g.fill(); } };
const BLUE = '#2F9BFF', BLUE2 = '#8FD3FF', BLUE3 = '#1A5FD0';

// the GIANT slushie cup: local units, base centre at (0,0), 300 tall, rim 220 wide; lvl 0..1 slush level; striped paper cup (no brand). Straw end E (plate px) optional.
export function slushCup(g, x, y, s, lvl = 1, t = 0, o = {}) {
  g.save(); g.translate(x, y); g.rotate(o.a || 0); g.scale(s, s);
  const H = 300, wt = 110, wb = 78, side = (yy) => lerp(wb, wt, -yy / H);
  const body = () => { g.beginPath(); g.moveTo(-wb, 0); g.lineTo(-wt, -H); g.lineTo(wt, -H); g.lineTo(wb, 0); g.closePath(); };
  g.fillStyle = 'rgba(0,0,0,0.18)'; ell(g, 6, 4, wb + 14, 16, 0); g.fill();
  body(); g.fillStyle = '#FFFFFF'; g.fill(); g.save(); body(); g.clip();
  for (let i = -6; i < 7; i++) { g.fillStyle = '#E8283A'; g.beginPath(); g.moveTo(i * 44, 0); g.lineTo(i * 44 + 22, 0); g.lineTo(i * 44 + 22 + 30, -H); g.lineTo(i * 44 + 30, -H); g.closePath(); g.fill(); }
  g.fillStyle = 'rgba(255,255,255,0.0)';
  const ly = -H * (0.08 + 0.86 * cl(lvl));   // the see-through window shows the level
  g.fillStyle = 'rgba(220,240,255,0.9)'; rr(g, -40, -H + 26, 80, H - 50, 30); g.fill();
  g.save(); rr(g, -40, -H + 26, 80, H - 50, 30); g.clip(); if (lvl > 0.01) { g.fillStyle = BLUE; g.fillRect(-60, ly + 4 * sin(t * 9), 120, H); g.fillStyle = BLUE2; for (let k = 0; k < 6; k++) ell(g, -20 + 40 * rnd(k * 7), ly + 20 + k * 34, 9, 6, 0), g.fill(); } g.restore();
  g.lineWidth = 6; g.strokeStyle = INK; rr(g, -40, -H + 26, 80, H - 50, 30); g.stroke();
  g.fillStyle = 'rgba(0,0,0,0.12)'; g.beginPath(); g.moveTo(wb * 0.55, 0); g.lineTo(wt * 0.55, -H); g.lineTo(wt, -H); g.lineTo(wb, 0); g.closePath(); g.fill();
  g.restore(); body(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  // frost specks on the outside
  g.fillStyle = 'rgba(255,255,255,0.85)'; for (let k = 0; k < 10; k++) { const yy = -H * rnd(k * 3 + 1), xx = side(yy) * (rnd(k * 5 + 2) * 1.6 - 0.8); ell(g, xx, yy, 4, 4, 0); g.fill(); }
  // the dome of slush on top (full only) + the rim
  if (lvl > 0.75) { const d = (lvl - 0.75) / 0.25; g.fillStyle = BLUE; g.beginPath(); g.ellipse(0, -H, wt - 4, 70 * d, 0, PI, 0); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.fillStyle = BLUE2; ell(g, -30, -H - 34 * d, 26, 12, -0.3); g.fill(); }
  g.fillStyle = '#F4F4F4'; rr(g, -wt - 10, -H - 14, 2 * wt + 20, 24, 10); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.restore();
  if (o.straw) straw(g, [x + s * 30 * cos(o.a || 0), y - s * (H - 40)], o.straw, s, t, o.flow ?? 0);
}
// a striped straw from A (inside the cup) to E (the mouth), slush blobs riding up it when flow > 0
export function straw(g, A, E, s, t = 0, flow = 0) {
  const C = [lerp(A[0], E[0], 0.15), lerp(A[1], E[1], 0.75)];
  g.save(); g.lineCap = 'round';
  for (const [c, lw] of [[INK, 24], ['#FFFFFF', 15]]) { g.strokeStyle = c; g.lineWidth = lw * s; g.beginPath(); g.moveTo(A[0], A[1]); g.quadraticCurveTo(C[0], C[1], E[0], E[1]); g.stroke(); }
  g.setLineDash([18 * s, 18 * s]); g.strokeStyle = '#2FA6E8'; g.lineWidth = 15 * s; g.beginPath(); g.moveTo(A[0], A[1]); g.quadraticCurveTo(C[0], C[1], E[0], E[1]); g.stroke(); g.setLineDash([]);
  if (flow > 0) for (let i = 0; i < 4; i++) { const q = (t * 2.6 + i / 4) % 1, a = (1 - q) * (1 - q), b = 2 * (1 - q) * q, c = q * q; g.fillStyle = `rgba(26,95,208,${0.9 * flow})`; ell(g, a * A[0] + b * C[0] + c * E[0], a * A[1] + b * C[1] + c * E[1], 7 * s, 7 * s, 0); g.fill(); }
  g.restore();
}
function sun(g, x, y, R, u) { glow(g, x, y, 3.2 * R, 'rgba(255,230,120,1)', 0.7); g.save(); g.translate(x, y); g.rotate(u * 0.4);
  g.fillStyle = 'rgba(255,214,80,0.85)'; for (let i = 0; i < 12; i++) { g.rotate(PI / 6); g.beginPath(); g.moveTo(R * 1.15, -14); g.lineTo(R * 1.75 + 14 * sin(u * 6 + i), 0); g.lineTo(R * 1.15, 14); g.closePath(); g.fill(); }
  g.fillStyle = '#FFE14D'; ell(g, 0, 0, R, R, 0); g.fill(); g.lineWidth = 8; g.strokeStyle = '#F2A21A'; g.stroke(); g.restore(); }
function stopwatch(g, x, y, R, u, k) { g.save(); g.translate(x, y); g.rotate(-0.12);
  g.fillStyle = INK; rr(g, -26, -R - 46, 52, 40, 8); g.fill(); g.fillStyle = '#F2C230'; rr(g, -18, -R - 40, 36, 26, 6); g.fill();
  g.fillStyle = '#FFFFFF'; ell(g, 0, 0, R, R, 0); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); g.lineWidth = 6; g.strokeStyle = '#E8283A'; g.beginPath(); g.arc(0, 0, R - 16, 0, 7); g.stroke();
  g.strokeStyle = INK; g.lineWidth = 5; for (let i = 0; i < 12; i++) { const a = i * PI / 6; g.beginPath(); g.moveTo(0.72 * R * cos(a), 0.72 * R * sin(a)); g.lineTo(0.84 * R * cos(a), 0.84 * R * sin(a)); g.stroke(); }
  const a = -PI / 2 + k * 2 * PI * 1.2; g.fillStyle = 'rgba(232,40,58,0.25)'; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 0.7 * R, -PI / 2, a); g.closePath(); g.fill();
  g.strokeStyle = '#E8283A'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(0.7 * R * cos(a), 0.7 * R * sin(a)); g.stroke(); g.fillStyle = INK; ell(g, 0, 0, 12, 12, 0); g.fill(); g.restore(); }

export function chugBoard(g, u, o = {}) {
  const end = o.end ?? 2.2, k = ss((u - 0.25) / max(0.5, end - 0.45)), push = 1 + 0.07 * ss(u / 2.4), sh = 3 * sin(u * 40) * (k > 0 && k < 1 ? 1 : 0);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#FF8A3A'], [0.45, '#FFC24A'], [0.62, '#FFE08A'], [0.63, '#4CB84A'], [1, '#2E8A3A']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'; g.beginPath(); g.moveTo(540 + (i - 3.5) * 60, 1210); g.lineTo(540 + (i - 3) * 60, 1210); g.lineTo(540 + (i - 3) * 420, 1920); g.lineTo(540 + (i - 3.5) * 420, 1920); g.closePath(); g.fill(); }
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 10; g.strokeRect(150, 1150, 260, 70); g.beginPath(); g.moveTo(150, 1150); g.lineTo(150, 1060); g.lineTo(410, 1060); g.lineTo(410, 1150); g.stroke();   // the far goal
  sun(g, 830, 300, 120, u);
  for (let i = 0; i < 4; i++) { g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 6; g.beginPath(); const yy = 520 + i * 90; for (let x = 0; x <= 1080; x += 30) g.lineTo(x, yy + 10 * sin(x / 60 + u * 5 + i)); g.stroke(); }   // heat shimmer
  g.save(); g.translate(540 + sh, 1060); g.scale(push, push);
  const s = 2.5, lvl = 1 - k; slushCup(g, -60, 560, s, lvl, u, { straw: [-60 + 30 * s - 120, -1200], flow: k > 0 && k < 1 ? 1 : 0 });
  // his forearm + fist grips the cup from the right edge
  const skin = o.skin || '#8A5A3A'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 150; g.beginPath(); g.moveTo(560, 640); g.lineTo(200, 280); g.stroke(); g.strokeStyle = skin; g.lineWidth = 126; g.stroke();
  g.strokeStyle = o.top || '#E8283A'; g.lineWidth = 190; g.beginPath(); g.moveTo(640, 720); g.lineTo(540, 620); g.stroke();
  g.fillStyle = skin; g.strokeStyle = INK; g.lineWidth = 8; ell(g, 175, 250, 95, 110, 0.2); g.fill(); g.stroke(); g.lineWidth = 6; for (const d of [-50, 0, 50]) { g.beginPath(); g.moveTo(110, 250 + d); g.lineTo(80, 250 + d); g.stroke(); }
  g.restore();
  // slurp lines at the top (the straw goes up to his mouth, out of frame)
  if (k > 0 && k < 1) for (let i = 0; i < 3; i++) { const q = (u * 3 + i / 3) % 1; g.strokeStyle = `rgba(255,255,255,${0.9 * (1 - q)})`; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(300 + i * 70, 200 - 120 * q); g.lineTo(330 + i * 70, 140 - 120 * q); g.stroke(); }
  stopwatch(g, 210, 560, 120, u, k);
  if (k >= 1) glow(g, 480, 1300, 300, 'rgba(140,210,255,1)', 0.3 + 0.1 * sin(u * 8));
}

export function chestBoard(g, u, o = {}) {
  const skin = o.skin || '#8A5A3A', top = o.top || '#E8283A', k = ss((u - 0.1) / 0.5), pulse = 0.5 + 0.5 * sin(u * 9), push = 1 + 0.06 * ss(u / 2);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#1E2A6A'], [1, '#0B1236']]); g.fillRect(0, 0, 1080, 1920);   // the car at night-blue, a seat behind him
  g.fillStyle = '#C8402E'; rr(g, 90, 200, 900, 1700, 120); g.fill(); g.fillStyle = 'rgba(0,0,0,0.25)'; rr(g, 140, 260, 800, 1600, 100); g.fill();
  g.save(); g.translate(540, 1000); g.scale(push, push);
  g.fillStyle = skin; g.strokeStyle = INK; g.lineWidth = 9; rr(g, -140, -930, 280, 300, 40); g.fill(); g.stroke();   // the neck
  g.beginPath(); g.ellipse(0, -1010, 250, 170, 0, 0.05 * PI, 0.95 * PI); g.fill(); g.stroke();   // his chin + jaw at the top edge (the face is above the frame)
  g.fillStyle = shade(skin, -0.25); g.beginPath(); g.ellipse(0, -870, 120, 26, 0, 0, PI); g.fill();   // the chin's shadow on the neck
  g.fillStyle = top; g.beginPath(); g.moveTo(-620, 950); g.lineTo(-620, -380); g.quadraticCurveTo(-600, -640, -170, -680); g.lineTo(170, -680); g.quadraticCurveTo(600, -640, 620, -380); g.lineTo(620, 950); g.closePath(); g.fill(); g.lineWidth = 10; g.stroke();
  g.strokeStyle = shade(top, -0.3); g.lineWidth = 8; for (const x of [-430, 430]) { g.beginPath(); g.moveTo(x, -560); g.quadraticCurveTo(x * 1.05, 0, x * 0.98, 950); g.stroke(); }   // the arms' edges
  g.fillStyle = skin; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(-150, -680); g.quadraticCurveTo(0, -520, 150, -680); g.closePath(); g.fill(); g.stroke();   // the collar V
  g.strokeStyle = shade(top, -0.25); g.lineWidth = 8; for (const x of [-250, 250]) { g.beginPath(); g.moveTo(x, -300); g.quadraticCurveTo(x * 0.6, -100, x * 0.3, 80); g.stroke(); }
  // the squeeze: a red band tightening around the MIDDLE of the chest + inward arrows
  const R = lerp(300, 170, k) * (1 - 0.06 * pulse);
  glow(g, 0, -160, 420, 'rgba(255,40,40,1)', 0.35 + 0.4 * pulse * k);
  g.strokeStyle = `rgba(255,60,50,${0.5 + 0.5 * k})`; g.lineWidth = 34; g.beginPath(); g.ellipse(0, -160, R, 0.7 * R, 0, 0, 7); g.stroke(); g.strokeStyle = '#FFE14D'; g.lineWidth = 10; g.stroke();
  for (const sd of [-1, 1]) { g.save(); g.translate(sd * (R + 150 - 40 * pulse), -160); g.scale(sd, 1); g.fillStyle = '#FFE14D'; g.strokeStyle = INK; g.lineWidth = 9;
    g.beginPath(); g.moveTo(-90, -40); g.lineTo(0, -40); g.lineTo(0, -90); g.lineTo(90, 0); g.lineTo(0, 90); g.lineTo(0, 40); g.lineTo(-90, 40); g.closePath(); g.scale(-1, 1); g.fill(); g.stroke(); g.restore(); }
  g.restore();
}

export function pipeBoard(g, u, o = {}) {
  const cr = o.cramp ?? 1.8, k = ss((u - cr + 0.1) / 0.25), slide = ss((u - 0.1) / max(0.4, cr - 0.2)), push = 1 + 0.07 * ss(u / 2.4), beat = max(0, sin(u * 2 * PI * 1.3)) ** 4;
  g.fillStyle = rad(g, 540, 900, 100, 1300, [[0, '#FF9A8A'], [1, '#8A1A34']]); g.fillRect(0, 0, 1080, 1920);
  g.strokeStyle = 'rgba(255,235,220,0.35)'; g.lineWidth = 40; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(540, 300 + i * 230, 620, 120, 0, 0.1 * PI, 0.9 * PI); g.stroke(); }   // ribs, soft
  g.save(); g.translate(540, 960); g.scale(push, push);
  // the food pipe (behind): a pink tube from the top edge down to the stomach
  const X0 = 90, sq = (y) => 1 - 0.55 * k * Math.exp(-(((y - 40) / 120) ** 2));
  g.fillStyle = '#F7A0B4'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath();
  for (let y = -1000; y <= 620; y += 20) g.lineTo(X0 - 70 * sq(y), y); for (let y = 620; y >= -1000; y -= 20) g.lineTo(X0 + 70 * sq(y), y); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#E87A94'; ell(g, X0 + 40, 760, 260, 170, -0.2); g.fill(); g.stroke();   // the stomach
  g.strokeStyle = 'rgba(160,40,70,0.5)'; g.lineWidth = 6; for (let y = -900; y < 600; y += 70) { g.beginPath(); g.moveTo(X0 - 60 * sq(y), y); g.quadraticCurveTo(X0, y + 14, X0 + 60 * sq(y), y); g.stroke(); }
  // the frozen lump slides down, then the pipe clamps on it
  const ly = lerp(-900, 40, slide); g.fillStyle = BLUE; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(X0, ly, 50 * (1 - 0.25 * k), 70, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = BLUE2; ell(g, X0 - 16, ly - 20, 16, 12, -0.4); g.fill();
  g.fillStyle = '#FFFFFF'; for (let i = 0; i < 6; i++) { const a = u * 3 + i; ell(g, X0 + 80 * cos(a), ly + 60 * sin(a * 1.3), 6, 6, 0); g.fill(); }
  if (k > 0) { for (const sd of [-1, 1]) { g.strokeStyle = `rgba(255,225,77,${k})`; g.lineWidth = 12; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(X0 + sd * (150 + 40 * i), 40 - 50 + 50 * i); g.lineTo(X0 + sd * (110 + 40 * i), 40 - 50 + 50 * i); g.stroke(); } }
    glow(g, X0, 40, 260, 'rgba(255,40,40,1)', 0.5 * k * (0.6 + 0.4 * sin(u * 14))); }
  // the heart (in front, a little to his left = screen right), beating
  const hs = 1 + 0.07 * beat; g.save(); g.translate(-150, -120); g.scale(hs, hs); g.fillStyle = '#D81E3A'; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath();
  g.moveTo(0, 210); g.bezierCurveTo(-260, 40, -250, -190, -110, -190); g.bezierCurveTo(-40, -190, 0, -140, 0, -100); g.bezierCurveTo(0, -140, 40, -190, 110, -190); g.bezierCurveTo(250, -190, 260, 40, 0, 210); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.35)'; ell(g, -110, -110, 50, 30, -0.5); g.fill(); g.restore();
  g.restore();
  // labels (fitText in their boxes)
  const lab = (txt, x, y, w, col, a) => { g.globalAlpha = a; g.fillStyle = INK; rr(g, x - w / 2 - 8, y - 48, w + 16, 96, 22); g.fill(); g.fillStyle = col; rr(g, x - w / 2, y - 40, w, 80, 18); g.fill(); fitText(g, txt, x, y, w - 30, 60, { col: '#FFFFFF' }); g.globalAlpha = 1; };
  lab('HEART', 280, 520, 300, '#D81E3A', ss((u - 0.2) / 0.3)); lab('FOOD PIPE', 760, 300, 380, '#B8456A', ss((u - 0.5) / 0.3));
}

// the lightbox film in clinic_b: a chest outline, the food pipe glowing right BEHIND the heart (Q = the plate quad in screen px)
export function lightboxChest(g, Q, t, k = 1) { const xs = Q.map((q) => q[0]), ys = Q.map((q) => q[1]), x0 = min(...xs), x1 = max(...xs), y0 = min(...ys), y1 = max(...ys), w = x1 - x0, h = y1 - y0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, s = min(w, h) / 300;
  g.save(); g.beginPath(); Q.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip(); g.fillStyle = '#101C2E'; g.fillRect(x0, y0, w, h); glow(g, cx, cy, 0.8 * w, 'rgba(160,220,255,1)', 0.35);
  g.translate(cx, cy); g.scale(s, s); g.strokeStyle = 'rgba(220,240,255,0.8)'; g.lineWidth = 5; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(0, -100 + i * 45, 120, 26, 0, 0.1 * PI, 0.9 * PI); g.stroke(); }
  const p = 0.5 + 0.5 * sin(t * 8); g.fillStyle = `rgba(255,140,170,${0.6 + 0.3 * k * p})`; rr(g, 4, -140, 22, 260, 10); g.fill(); g.lineWidth = 3; g.strokeStyle = '#FFFFFF'; g.stroke();
  glow(g, 15, 0, 60, 'rgba(255,90,90,1)', 0.5 * k * p);
  g.fillStyle = 'rgba(255,80,90,0.85)'; g.beginPath(); g.moveTo(-20, 60); g.bezierCurveTo(-90, 10, -80, -50, -40, -50); g.bezierCurveTo(-25, -50, -20, -40, -20, -30); g.bezierCurveTo(-20, -40, -10, -50, 5, -50); g.bezierCurveTo(45, -50, 50, 10, -20, 60); g.fill(); g.restore(); }
// the er2_b monitor: a steady green trace sweeping + a big green check (it's perfect)
export function monitorOK(g, Q, t, k = 1) { const xs = Q.map((q) => q[0]), ys = Q.map((q) => q[1]), x0 = min(...xs), x1 = max(...xs), y0 = min(...ys), y1 = max(...ys), w = x1 - x0, h = y1 - y0;
  g.save(); g.beginPath(); Q.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip(); g.fillStyle = '#04140C'; g.fillRect(x0, y0, w, h);
  g.strokeStyle = 'rgba(60,255,140,0.15)'; g.lineWidth = 2; for (let x = x0; x < x1; x += w / 8) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke(); }
  const yb = y0 + 0.62 * h, head = (t * 0.55 % 1) * w; g.strokeStyle = '#3CFF8C'; g.lineWidth = max(3, 0.018 * h); g.beginPath();
  for (let x = 0; x < w; x += 3) { const ph = (x / w * 3.2) % 1, sp = ph > 0.42 && ph < 0.5 ? -0.32 * h * sin((ph - 0.42) / 0.08 * PI) : (ph > 0.5 && ph < 0.55 ? 0.08 * h * sin((ph - 0.5) / 0.05 * PI) : 0); if (abs(x - head) < 0.08 * w) { g.stroke(); g.beginPath(); continue; } g.lineTo(x0 + x, yb + sp); } g.stroke();
  glow(g, x0 + head, yb, 0.1 * w, 'rgba(60,255,140,1)', 0.5);
  if (k > 0) { const cx = x0 + 0.5 * w, cy = y0 + 0.3 * h, R = 0.16 * h * (0.8 + 0.2 * k); g.fillStyle = `rgba(30,200,90,${k})`; ell(g, cx, cy, R, R, 0); g.fill(); g.strokeStyle = `rgba(255,255,255,${k})`; g.lineWidth = 0.05 * h; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - 0.45 * R, cy); g.lineTo(cx - 0.1 * R, cy + 0.38 * R); g.lineTo(cx + 0.5 * R, cy - 0.35 * R); g.stroke(); }
  g.restore(); glow(g, (x0 + x1) / 2, (y0 + y1) / 2, 0.7 * w, 'rgba(60,255,140,1)', 0.25); }
// steam curls rising from (x, y), s = px per unit
export function steam(g, x, y, s, t, a = 1) { g.save(); g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const q = (t * 0.8 + i / 3) % 1; g.strokeStyle = `rgba(255,255,255,${a * 0.85 * sin(q * PI)})`; g.lineWidth = 9 * s; g.beginPath();
  for (let j = 0; j <= 10; j++) { const yy = y - (40 + 160 * q) * s - j * 14 * s; g.lineTo(x + (i - 1) * 40 * s + 18 * s * sin(j * 0.8 + t * 5 + i), yy); } g.stroke(); } g.restore(); }
