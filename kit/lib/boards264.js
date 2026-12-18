// kit/lib/boards264.js (W3l 12-18): s264 "What If You Bit Your Tongue Really Hard" boards + 2D props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s264-bit-tongue-stitches\facts.md): laughing while chewing -> the teeth close on the side of the tongue; a deep, gaping cut keeps bleeding;
// the doctor numbs it and stitches it; soft cold food for about a week. Cartoon-level only: a dark slit + one small drop, never gore. No numbers.
//   mouthBoard   inside his mouth: the upper teeth slam down on the side of the tongue (slam at o.slam s), an impact star, "CHOMP!"
//   cutBoard     the bathroom mirror, close: his tongue out; a cut on its side opens up (gaping) at o.open s, "DEEP CUT"
//   stitchBoard  the tongue close in the exam light: a curved needle + blue thread, three stitches close the cut one by one, "STITCHES"
// Plate-px props: neonCover (hides the diner2 contest banner), needleHolder, napkin (red spot grows with k), soupSet (soup bowl + ice-cream cup),
// painStar, erSign (an EMERGENCY sign on the clinic wall), sweat.
import { INK, cl, ss, lerp, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs } = Math;
const fr = (x) => ((x % 1) + 1) % 1;

const tag = (g, txt, x, y, w, h, col, k = 1) => { if (k <= 0) return; const s = 0.7 + 0.3 * ss(k); g.save(); g.globalAlpha = cl(k * 2); g.translate(x, y); g.scale(s, s);
  g.fillStyle = INK; g.beginPath(); g.roundRect(-w / 2 - 7, -h / 2 - 7, w + 14, h + 14, 20); g.fill(); g.fillStyle = col; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 15); g.fill();
  fitText(g, txt, 0, 3, w - 28, h - 18, { col: INK, font: '900 {px}px Impact, "Arial Black", sans-serif' }); g.restore(); };
const star = (g, x, y, R, n, col, a = 1, rot = 0) => { if (a <= 0) return; g.save(); g.globalAlpha = cl(a); g.translate(x, y); g.rotate(rot); g.beginPath();
  for (let i = 0; i < 2 * n; i++) { const rr = i % 2 ? R * 0.5 : R, q = i * PI / n; g.lineTo(cos(q) * rr, sin(q) * rr); } g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = max(3, R * 0.06); g.strokeStyle = INK; g.stroke(); g.restore(); };
// one tooth: (x, y) = the gum line centre, w x h, dir 1 = hangs down (upper), -1 = points up (lower)
const tooth = (g, x, y, w, h, dir, mol = 0) => { g.save(); g.translate(x, y); g.scale(1, dir); g.beginPath(); g.moveTo(-w / 2, 0); g.lineTo(-w / 2, h * 0.7);
  if (mol) { g.quadraticCurveTo(-w / 2, h, -w / 4, h); g.quadraticCurveTo(0, h * 0.86, w / 4, h); g.quadraticCurveTo(w / 2, h, w / 2, h * 0.7); } else g.quadraticCurveTo(-w / 2, h, 0, h), g.quadraticCurveTo(w / 2, h, w / 2, h * 0.7);
  g.lineTo(w / 2, 0); g.closePath(); g.fillStyle = lin(g, -w / 2, 0, w / 2, 0, [[0, '#E8E6DA'], [0.35, '#FFFFFF'], [1, '#D6D2C2']]); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.restore(); };
// the tongue (front view, tip toward the viewer): centre (x, y), width W; o.cut = 0..1 cut length on its LEFT side, o.gape 0..1, o.st = stitches done (0..3)
function tongue(g, x, y, W, u, o = {}) { const H = W * 0.62, wob = o.still ? 0 : 6 * sin(u * 5); g.save(); g.translate(x, y + wob);
  g.beginPath(); g.moveTo(-W / 2, -H * 0.2); g.bezierCurveTo(-W / 2, H * 0.75, -W * 0.18, H, 0, H); g.bezierCurveTo(W * 0.18, H, W / 2, H * 0.75, W / 2, -H * 0.2); g.quadraticCurveTo(0, -H * 0.45, -W / 2, -H * 0.2); g.closePath();
  g.fillStyle = rad(g, -W * 0.1, H * 0.2, 10, W * 0.7, [[0, '#FF9AA8'], [0.6, '#F06A80'], [1, '#C8405A']]); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(160,40,70,0.55)'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, -H * 0.25); g.quadraticCurveTo(W * 0.02, H * 0.35, 0, H * 0.7); g.stroke();   // the middle groove
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(W * 0.2, H * 0.12, W * 0.12, H * 0.08, -0.3, 0, 7); g.fill();
  for (let i = 0; i < 18; i++) { g.fillStyle = 'rgba(255,200,210,0.6)'; g.beginPath(); g.arc((rnd(i) - 0.5) * W * 0.8, (rnd(i + 4) * 0.8 - 0.1) * H, 5, 0, 7); g.fill(); }
  const c = cl(o.cut || 0), gp = cl(o.gape || 0);
  if (c > 0) { const x0 = -W * 0.34, y0 = -H * 0.05, L = H * 0.62 * c, wd = 6 + 14 * gp;   // a slit on the left side; it opens into a lens (cartoon: dark red, pink lips, no gore)
    g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 - wd, y0 + L / 2, x0 + 4, y0 + L); g.quadraticCurveTo(x0 + wd * 0.7, y0 + L / 2, x0, y0); g.closePath();
    g.fillStyle = '#8A1028'; g.fill(); g.lineWidth = 5; g.strokeStyle = '#5A0818'; g.stroke();
    const st = o.st || 0; for (let i = 0; i < 3; i++) { const k = cl(st - i); if (k <= 0) continue; const yy = y0 + L * (0.22 + 0.28 * i); g.strokeStyle = '#1E5AD8'; g.lineWidth = 7; g.lineCap = 'round';
      g.beginPath(); g.moveTo(x0 - 26, yy - 12); g.lineTo(lerp(x0 - 26, x0 + 26, k), lerp(yy - 12, yy + 12, k)); g.stroke(); if (k > 0.5) { g.beginPath(); g.moveTo(x0 - 26, yy + 12); g.lineTo(x0 - 26 + 52 * ss((k - 0.5) * 2), yy + 12 - 24 * ss((k - 0.5) * 2)); g.stroke(); } } }
  g.restore(); }

// ---------- 1. inside his mouth: the upper teeth slam down on the side of the tongue ----------
export function mouthBoard(g, u, o = {}) { const sl = o.slam ?? 0.7, k = ss((u - sl + 0.25) / 0.25), hit = u > sl ? 1 : 0, sh = hit * 14 * exp2(u - sl) * sin((u - sl) * 60);
  g.fillStyle = rad(g, 540, 1000, 60, 1100, [[0, '#4A0818'], [0.45, '#8A1A34'], [1, '#C8405A']]); g.fillRect(0, 0, 1080, 1920);   // the throat dark in the middle, cheeks pink
  for (let i = 0; i < 10; i++) { g.fillStyle = `rgba(255,150,170,${0.07 + 0.04 * (i % 3)})`; g.beginPath(); g.ellipse(rnd(i) * 1080, rnd(i + 3) * 1920, 140, 90, rnd(i + 6) * 3, 0, 7); g.fill(); }
  g.save(); g.translate(sh, 0);
  // the lower gum + teeth (fixed) and the tongue lying on them
  g.fillStyle = lin(g, 0, 1380, 0, 1920, [[0, '#E86A84'], [1, '#B83A58']]); g.beginPath(); g.moveTo(-20, 1420); g.quadraticCurveTo(540, 1300, 1100, 1420); g.lineTo(1100, 1940); g.lineTo(-20, 1940); g.closePath(); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  for (let i = 0; i < 7; i++) { const x = 90 + i * 150, y = 1405 - 60 * sin(PI * (i + 0.5) / 7); tooth(g, x, y + 40, 120, 150, -1, i < 2 || i > 4); }
  tongue(g, 540, 1080, 820, u, { cut: hit * cl((u - sl) / 0.15) * 0.8, gape: 0, still: hit });
  // the upper gum + teeth come down on the slam (they bite the LEFT side of the tongue)
  const dy = lerp(-120, 470, k) - (hit ? 30 * exp2(u - sl) : 0); g.save(); g.translate(0, dy);
  g.fillStyle = lin(g, 0, 0, 0, 520, [[0, '#B83A58'], [1, '#E86A84']]); g.beginPath(); g.moveTo(-20, -40); g.lineTo(1100, -40); g.lineTo(1100, 470); g.quadraticCurveTo(540, 600, -20, 470); g.closePath(); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  for (let i = 0; i < 7; i++) { const x = 90 + i * 150, y = 470 + 60 * sin(PI * (i + 0.5) / 7) - 40; tooth(g, x, y, 120, 160, 1, i < 2 || i > 4); }
  g.restore(); g.restore();
  if (hit) { const a = 1 - cl((u - sl - 0.6) / 0.4); star(g, 300, 1000, 190 + 30 * sin(u * 20), 9, '#FFE14D', a, u); star(g, 300, 1000, 100, 7, '#FF6A3A', a, -u);
    glow(g, 300, 1000, 300, 'rgba(255,240,150,0.9)', 0.5 * a); }
  tag(g, 'INSIDE HIS MOUTH', 540, 230, 600, 110, '#FFFFFF', ss(u / 0.3));
  tag(g, 'CHOMP!', 760, 1700, 380, 130, '#FFE14D', hit * ss((u - sl) / 0.2));
  vig(g, 0.45); grain(g, u); }
const exp2 = (x) => Math.exp(-max(0, x) * 5);

// ---------- 2. the bathroom mirror, close: his tongue out, the cut opens (gaping) ----------
export function cutBoard(g, u, o = {}) { const op = ss((u - (o.open ?? 0.5)) / 0.5);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#1FA8A0'], [1, '#13807A']]); g.fillRect(0, 0, 1080, 1920);   // teal bathroom wall + pink tiles at the bottom
  g.fillStyle = '#F28CB0'; g.fillRect(0, 1500, 1080, 420); g.strokeStyle = 'rgba(160,40,90,0.5)'; g.lineWidth = 5; for (let x = 0; x <= 1080; x += 120) { g.beginPath(); g.moveTo(x, 1500); g.lineTo(x, 1920); g.stroke(); } for (let y = 1500; y <= 1920; y += 120) { g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); }
  const z = 1 + 0.06 * u; g.save(); g.translate(540, 900); g.scale(z, z);
  // the gold mirror frame + glass
  g.fillStyle = lin(g, -430, -620, 430, 620, [[0, '#F2C24A'], [0.5, '#FFE48A'], [1, '#C89020']]); g.beginPath(); g.roundRect(-430, -620, 860, 1240, 60); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.fillStyle = lin(g, 0, -580, 0, 580, [[0, '#DFF4FF'], [1, '#A8D8F0']]); g.beginPath(); g.roundRect(-385, -575, 770, 1150, 40); g.fill(); g.stroke();
  g.save(); g.beginPath(); g.roundRect(-385, -575, 770, 1150, 40); g.clip();
  // his face (close, his skin): the chin + open lips, the tongue out
  g.fillStyle = o.skin || '#6B4226'; g.beginPath(); g.ellipse(0, -60, 520, 640, 0, 0, 7); g.fill();
  g.fillStyle = '#5A1A24'; g.beginPath(); g.ellipse(0, -40, 250, 150, 0, 0, 7); g.fill();   // the open mouth
  g.fillStyle = '#FFFFFF'; g.fillRect(-170, -185, 340, 46); g.lineWidth = 5; g.strokeStyle = INK; g.strokeRect(-170, -185, 340, 46); for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(-170 + i * 57, -185); g.lineTo(-170 + i * 57, -139); g.stroke(); }
  g.lineWidth = 34; g.strokeStyle = shade(o.lip || '#8A4A3A', 0); g.beginPath(); g.ellipse(0, -40, 262, 160, 0, 0, 7); g.stroke(); g.lineWidth = 6; g.strokeStyle = INK; g.beginPath(); g.ellipse(0, -40, 280, 178, 0, 0, 7); g.stroke();
  tongue(g, 0, -20, 430, u, { cut: 1, gape: op, still: 1 });
  if (op > 0.6) { const d = fr(u * 0.9), x = -150, y = 120 + d * 260; g.globalAlpha = 1 - d; g.fillStyle = '#C8102E'; g.beginPath(); g.moveTo(x, y - 26); g.quadraticCurveTo(x + 16, y, x, y + 12); g.quadraticCurveTo(x - 16, y, x, y - 26); g.fill(); g.globalAlpha = 1; }
  g.fillStyle = 'rgba(255,255,255,0.3)'; g.beginPath(); g.moveTo(-385, -300); g.lineTo(-180, -575); g.lineTo(-80, -575); g.lineTo(-385, -150); g.closePath(); g.fill();   // the mirror shine
  g.restore(); g.restore();
  tag(g, 'DEEP CUT', 540, 1640, 440, 130, '#FF8A8A', ss((u - (o.open ?? 0.5) - 0.1) / 0.25));
  vig(g, 0.4); grain(g, u); }

// ---------- 3. the stitches: the exam lamp, the tongue close, a curved needle sews three stitches ----------
export function stitchBoard(g, u, o = {}) { const st = cl(u / (o.dur ?? 1.1)) * 3.2;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A3AA8'], [1, '#1A2470']]); g.fillRect(0, 0, 1080, 1920);
  glow(g, 540, 700, 760, 'rgba(255,250,220,0.9)', 0.55);   // the exam lamp
  g.fillStyle = '#F4F1EA'; g.beginPath(); g.ellipse(540, 150, 230, 70, 0, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); glow(g, 540, 170, 200, 'rgba(255,255,230,1)', 0.8);
  // a blue paper drape + the tongue on it (close)
  g.fillStyle = '#9FD0F0'; g.beginPath(); g.moveTo(0, 1500); g.quadraticCurveTo(540, 1380, 1080, 1500); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.closePath(); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.fillStyle = o.skin || '#6B4226'; g.beginPath(); g.ellipse(560, 760, 620, 560, 0, 0, 7); g.fill();   // his face + open mouth around the tongue (context)
  g.fillStyle = '#5A1A24'; g.beginPath(); g.ellipse(560, 760, 430, 300, 0, 0, 7); g.fill(); g.fillStyle = '#FFFFFF'; g.fillRect(300, 480, 520, 70); g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(300, 480, 520, 70);
  for (let i = 1; i < 7; i++) { g.beginPath(); g.moveTo(300 + i * 74, 480); g.lineTo(300 + i * 74, 550); g.stroke(); } g.lineWidth = 50; g.strokeStyle = '#8A4A3A'; g.beginPath(); g.ellipse(560, 760, 455, 325, 0, 0, 7); g.stroke();
  tongue(g, 560, 760, 700, u, { cut: 1, gape: 1 - cl(st / 3) * 0.85, st, still: 1 });
  // the curved needle (silver) + its blue thread, moving from stitch to stitch
  const i = min(2, Math.floor(st)), f = fr(st), x0 = 560 - 0.34 * 700, yy = 760 - 0.05 * 434 + 434 * 0.62 * (0.22 + 0.28 * i), nx = x0 + 60 + 40 * sin(f * PI), ny = yy - 80 - 60 * sin(f * PI);
  g.strokeStyle = '#1E5AD8'; g.lineWidth = 6; g.beginPath(); g.moveTo(x0, yy); g.quadraticCurveTo(nx - 60, ny + 80, nx, ny); g.stroke();
  g.save(); g.translate(nx, ny); g.rotate(-0.6 + 0.8 * f); g.lineWidth = 12; g.strokeStyle = INK; g.beginPath(); g.arc(0, 0, 70, PI * 0.9, PI * 2.1); g.stroke(); g.lineWidth = 7; g.strokeStyle = '#D8DEE6'; g.stroke(); g.restore();
  // the needle holder (chrome) holding it, from the upper right
  g.save(); g.translate(nx + 50, ny - 30); g.rotate(-0.7); g.fillStyle = '#C9CED6'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(0, -14, 420, 28, 12); g.fill(); g.stroke();
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(440, s * 40, 46, 30, 0, 0, 7); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); g.lineWidth = 7; g.strokeStyle = '#C9CED6'; g.stroke(); } g.restore();
  tag(g, 'STITCHES', 540, 1660, 460, 130, '#8AD8FF', ss(u / 0.25));
  vig(g, 0.4); grain(g, u); }

// ---------- plate-px props ----------
// covers the diner2 contest banner (no words: a clipped neon word = CLIP FAIL): neon waves
export function neonCover(g, bn, t) { g.save(); g.fillStyle = '#1E2450'; g.beginPath(); g.roundRect(bn[0] - 520, bn[1] - 110, 1040, 220, 30); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  glow(g, bn[0], bn[1], 520, 'rgba(90,230,255,0.9)', 0.5 + 0.05 * sin(t * 9)); g.lineCap = 'round'; g.lineWidth = 16;
  for (let i = 0; i < 3; i++) { g.strokeStyle = ['#7FF6FF', '#FF7FD8', '#FFE27F'][i]; g.beginPath(); for (let x = -440; x <= 440; x += 20) { const y = bn[1] - 50 + i * 50 + 14 * sin(x / 60 + t * 3 + i); x === -440 ? g.moveTo(bn[0] + x, y) : g.lineTo(bn[0] + x, y); } g.stroke(); }
  g.restore(); }
// a chrome needle holder with a curved needle + blue thread, held at its rings (x, y) = the grip, s = scale (1 = ~150 px long), a = angle
export function needleHolder(g, x, y, s, a = -1.2) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 5; g.fillStyle = '#C9CED6';
  for (const d of [-1, 1]) { g.beginPath(); g.ellipse(-8, d * 14, 14, 10, 0, 0, 7); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); g.lineWidth = 5; g.strokeStyle = '#D8DEE6'; g.stroke(); }
  g.beginPath(); g.moveTo(4, -8); g.lineTo(130, -3); g.lineTo(130, 3); g.lineTo(4, 8); g.closePath(); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
  g.lineWidth = 7; g.strokeStyle = INK; g.beginPath(); g.arc(136, -14, 16, PI * 0.4, PI * 1.6, true); g.stroke(); g.lineWidth = 3.5; g.strokeStyle = '#EEF2F6'; g.stroke();
  g.strokeStyle = '#1E5AD8'; g.lineWidth = 3.5; g.beginPath(); g.moveTo(132, -30); g.quadraticCurveTo(160, -70, 120, -90); g.stroke(); g.restore(); }
// a white paper napkin held at (x, y), s = scale (1 = ~90 px), k = 0..1 the red spot
export function napkin(g, x, y, s, k = 0, t = 0) { g.save(); g.translate(x, y); g.rotate(0.15 * sin(t * 2)); g.scale(s, s);
  g.beginPath(); g.moveTo(-45, -36); g.quadraticCurveTo(0, -46, 45, -36); g.quadraticCurveTo(52, 0, 44, 38); g.quadraticCurveTo(0, 46, -44, 38); g.quadraticCurveTo(-52, 0, -45, -36); g.closePath();
  g.fillStyle = '#FFFFFF'; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); g.strokeStyle = 'rgba(120,140,170,0.5)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-30, -10); g.lineTo(30, -14); g.moveTo(-28, 12); g.lineTo(32, 8); g.stroke();
  if (k > 0) { g.fillStyle = '#D8203A'; g.beginPath(); g.ellipse(4, 0, 8 + 22 * k, 6 + 16 * k, 0.3, 0, 7); g.fill(); g.fillStyle = 'rgba(216,32,58,0.45)'; g.beginPath(); g.ellipse(4, 0, 12 + 28 * k, 9 + 21 * k, 0.3, 0, 7); g.fill(); }
  g.restore(); }
// the table: a steaming soup bowl with a spoon + an ice-cream cup (two scoops); (x, y) = the bowl's foot on the table, s = scale (1 = bowl ~220 px wide)
export function soupSet(g, x, y, s, t, bowlOnly = 0) { g.save(); g.translate(x, y); g.scale(s, s);
  for (let i = 0; i < 3; i++) { const k = fr(t * 0.6 + i / 3); g.globalAlpha = 0.6 * (1 - k); g.strokeStyle = '#FFFFFF'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(-40 + i * 40, -90 - 150 * k); g.quadraticCurveTo(-10 + i * 40 + 20 * sin(t * 3 + i), -140 - 150 * k, -40 + i * 40, -190 - 150 * k); g.stroke(); } g.globalAlpha = 1;
  g.fillStyle = '#F25A3A'; g.beginPath(); g.moveTo(-115, -80); g.quadraticCurveTo(-110, 0, -40, 0); g.lineTo(40, 0); g.quadraticCurveTo(110, 0, 115, -80); g.closePath(); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#F2B23A'; g.beginPath(); g.ellipse(0, -80, 115, 24, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#E8902A'; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(-60 + i * 30, -80 + 6 * sin(i * 2), 7, 0, 7); g.fill(); }
  g.save(); g.translate(60, -96); g.rotate(-0.9); g.fillStyle = '#D8DEE6'; g.beginPath(); g.roundRect(0, -6, 120, 12, 6); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); g.restore();
  if (bowlOnly) { g.restore(); return; }
  g.translate(250, 0); g.fillStyle = '#4AB8E8'; g.beginPath(); g.moveTo(-60, -110); g.lineTo(60, -110); g.lineTo(42, 0); g.lineTo(-42, 0); g.closePath(); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#FFF0F4'; g.fillRect(-56, -82, 112, 16); for (const [dx, col] of [[-26, '#FFB8D0'], [26, '#FFF2C8']]) { g.fillStyle = col; g.beginPath(); g.arc(dx, -128, 44, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); }
  g.fillStyle = '#FFFFFF'; g.globalAlpha = 0.7; g.beginPath(); g.ellipse(-36, -148, 12, 8, -0.5, 0, 7); g.fill(); g.globalAlpha = 1; g.restore(); }
// a diner burger (plate px): (x, y) = its centre, s = scale (1 = ~110 px wide), a = tilt
export function burger(g, x, y, s, a = 0) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.lineWidth = 4; g.strokeStyle = INK;
  g.fillStyle = '#E0A050'; g.beginPath(); g.ellipse(0, -12, 55, 30, 0, PI, 0); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#4FB040'; g.beginPath(); for (let i = 0; i <= 10; i++) g.lineTo(-58 + i * 11.6, -10 + 5 * (i % 2)); g.lineTo(58, -2); g.lineTo(-58, -2); g.closePath(); g.fill();
  g.fillStyle = '#F2C040'; g.fillRect(-56, -4, 112, 8); g.fillStyle = '#5A3220'; g.beginPath(); g.roundRect(-54, 3, 108, 16, 8); g.fill(); g.stroke();
  g.fillStyle = '#D89448'; g.beginPath(); g.roundRect(-52, 19, 104, 16, 8); g.fill(); g.stroke();
  g.fillStyle = '#FFF2C8'; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(-28 + i * 14, -28 + 4 * (i % 2), 4, 2.4, 0, 0, 7); g.fill(); } g.restore(); }
// a fist gripping a prop (plate px): (x, y) centre, r = rig head radius px, skin colour; knuckle lines
export function fist(g, x, y, r, skin) { g.save(); g.translate(x, y); g.fillStyle = skin; g.strokeStyle = INK; g.lineWidth = 0.035 * r; g.beginPath(); g.ellipse(0, 0, 0.19 * r, 0.17 * r, 0, 0, 7); g.fill(); g.stroke();
  g.lineWidth = 0.022 * r; for (const d of [-0.07, 0, 0.07]) { g.beginPath(); g.moveTo(d * r, -0.13 * r); g.lineTo(d * r, -0.02 * r); g.stroke(); } g.restore(); }
// a forearm (skin) from the elbow E up to the hand H, with an ink outline
export function forearm(g, E, H, r, skin) { g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.32 * r; g.beginPath(); g.moveTo(E[0], E[1]); g.lineTo(H[0], H[1]); g.stroke(); g.strokeStyle = skin; g.lineWidth = 0.25 * r; g.stroke(); g.restore(); }
// a cartoon pain star beside a head (outside the face): (x, y), R px, a alpha
export function painStar(g, x, y, R, a, t) { star(g, x, y, R * (1 + 0.1 * sin(t * 18)), 8, '#FFE14D', a, t * 2); star(g, x, y, R * 0.5, 6, '#FF6A3A', a, -t * 2); }
// an EMERGENCY sign on the clinic wall: a red box with white letters (fitText inside the box)
export function erSign(g, x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); glow(g, 0, 0, 260, 'rgba(255,60,60,0.9)', 0.35 + 0.05 * sin(t * 6));
  g.fillStyle = INK; g.beginPath(); g.roundRect(-210, -60, 420, 120, 18); g.fill(); g.fillStyle = '#E8203A'; g.beginPath(); g.roundRect(-200, -50, 400, 100, 14); g.fill();
  fitText(g, 'EMERGENCY', 0, 4, 360, 72, { col: '#FFFFFF', font: '900 {px}px Impact, "Arial Black", sans-serif' }); g.restore(); }
// sweat drops beside a head (outside the face)
export function sweat(g, hx, hy, r, t, side = 1) { for (let i = 0; i < 2; i++) { const k = fr(t * 0.7 + i * 0.5), x = hx + side * (0.95 + 0.12 * i) * r, y = hy - 0.5 * r + k * 0.9 * r; g.globalAlpha = 1 - k * 0.6;
  g.fillStyle = '#A8E4FF'; g.beginPath(); g.moveTo(x, y - 0.16 * r); g.quadraticCurveTo(x + 0.09 * r, y, x, y + 0.07 * r); g.quadraticCurveTo(x - 0.09 * r, y, x, y - 0.16 * r); g.fill(); g.lineWidth = 0.02 * r; g.strokeStyle = INK; g.stroke(); g.globalAlpha = 1; } }
