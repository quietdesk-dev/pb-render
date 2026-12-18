// kit/lib/boards218.js (W1b 12-17): s218 "What If You Didn't Poop for Two Months". Cartoon, never gross: no poop is ever shown (a lidded bucket, grey X-ray clumps).
//   stallBoard    the school bathroom stall: the door creaks open, green stink clouds + cartoon flies, a broken lock, plain water in the bowl (W1f: no puddle)
//   gutBoard      {weekAt: [u...]}  the colon as a long balloon tube that inflates week by week (WEEK 1..4 tag), the URGE light dims and goes out at urgeOff
//   lungsBoard    a chest cutaway: two lungs squeezed up by a swollen belly balloon, the breath bubbles get small
//   xrayBoard     an X-ray film on a lightbox: ribs, spine, the colon outline packed with solid grey clumps (scan line sweeps)
//   balanceBoard  {tipAt}  a big balance scale: a lidded bucket "11 LB" sinks, a baby in a pink blanket on a baby pan "7 LB" rises
//   chatBoard     {gAt}  the family group chat on a phone: Mom's message pops, then Grandma's big thumbs-up bubble
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs } = Math;
const tag = (g, txt, x, y, w, h, bg = '#FFE14A', col = INK, k = 1) => { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(0.7 + 0.3 * ss(k), 0.7 + 0.3 * ss(k)); g.globalAlpha = cl(k * 3);
  g.fillStyle = INK; g.beginPath(); g.roundRect(-w / 2 - 8, -h / 2 - 8, w + 16, h + 16, 22); g.fill(); g.fillStyle = bg; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 16); g.fill(); fitText(g, txt, 0, 3, w - 30, h - 20, { col }); g.restore(); };
export { tag };

export function stallBoard(g, u, o = {}) { const open = ss(u / 0.5);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#8AA89A'], [1, '#5A786A']]); g.fillRect(0, 0, 1080, 1920);
  g.strokeStyle = 'rgba(40,60,50,0.25)'; g.lineWidth = 4; for (let y = 0; y < 1920; y += 80) { g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); } for (let x = 0; x < 1080; x += 80) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1920); g.stroke(); }
  g.fillStyle = '#3A5A4A'; g.fillRect(0, 1500, 1080, 420); 
  // the stall: side walls + the toilet (simple white shape, lid up, no detail) + the door swinging open toward us
  g.fillStyle = INK; g.fillRect(150, 300, 780, 1260); g.fillStyle = '#6A8A7A'; g.fillRect(162, 312, 756, 1236);
  g.fillStyle = INK; g.beginPath(); g.roundRect(420, 900, 240, 280, 40); g.fill(); g.fillStyle = '#E8ECE4'; g.beginPath(); g.roundRect(432, 912, 216, 256, 34); g.fill();
  g.fillStyle = INK; g.beginPath(); g.ellipse(540, 1200, 170, 70, 0, 0, 7); g.fill(); g.fillStyle = '#D8DDD2'; g.beginPath(); g.ellipse(540, 1200, 156, 58, 0, 0, 7); g.fill(); g.fillStyle = '#9ACDE8'; g.beginPath(); g.ellipse(540, 1196, 100, 30, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(510, 1190, 40, 9, 0, 0, 7); g.fill();
  g.fillStyle = INK; g.fillRect(500, 1250, 80, 300); g.fillStyle = '#D8DDD2'; g.fillRect(510, 1250, 60, 300);
  const dw = 760 * (1 - 0.82 * open); g.fillStyle = INK; g.beginPath(); g.moveTo(160, 300); g.lineTo(160 + dw, 300 - 60 * open); g.lineTo(160 + dw, 1560 + 60 * open); g.lineTo(160, 1560); g.closePath(); g.fill();
  g.fillStyle = shade('#C84A3A', 0.1 * open); g.beginPath(); g.moveTo(172, 312); g.lineTo(150 + dw, 312 - 60 * open); g.lineTo(150 + dw, 1548 + 60 * open); g.lineTo(172, 1548); g.closePath(); g.fill();
  if (open > 0.3) { const k = cl((open - 0.3) / 0.7); for (let i = 0; i < 6; i++) { const q = fr(u * 0.5 + i / 6), x = 540 + 260 * sin(i * 2.1 + u), y = 1150 - 700 * q; g.globalAlpha = k * (1 - q) * 0.85; g.fillStyle = '#8AD84A'; g.beginPath(); g.arc(x, y, 60 + 50 * q, 0, 7); g.arc(x + 50, y + 20, 45 + 40 * q, 0, 7); g.fill(); } g.globalAlpha = 1;
    for (let i = 0; i < 5; i++) { const a = u * (5 + i) + i * 1.3, x = 540 + 280 * cos(a), y = 900 + 200 * sin(a * 1.3); g.fillStyle = INK; g.beginPath(); g.arc(x, y, 12, 0, 7); g.fill(); g.fillStyle = 'rgba(220,240,255,0.8)'; g.beginPath(); g.ellipse(x - 10, y - 12, 12, 7, -0.5 + 0.5 * sin(u * 40 + i), 0, 7); g.ellipse(x + 10, y - 12, 12, 7, 0.5 - 0.5 * sin(u * 40 + i), 0, 7); g.fill(); } }
  grain(g, u); vig(g, 0.35); }

function tube(g, pts, w, col, ink = true) { const P = () => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (const p of pts) g.lineTo(p[0], p[1]); }; g.lineCap = 'round'; g.lineJoin = 'round'; if (ink) { P(); g.strokeStyle = INK; g.lineWidth = w + 14; g.stroke(); } P(); g.strokeStyle = col; g.lineWidth = w; g.stroke(); }
const colon = () => { const p = []; for (let i = 0; i <= 60; i++) { const k = i / 60; let x, y; if (k < 0.3) { x = 280; y = 1500 - k / 0.3 * 800; } else if (k < 0.7) { x = 280 + (k - 0.3) / 0.4 * 520; y = 700; } else { x = 800; y = 700 + (k - 0.7) / 0.3 * 800; } p.push([x, y]); } return p; };
export function gutBoard(g, u, o = {}) { const W = o.weekAt || [0.1, 0.5, 0.9, 1.3], n = W.filter((q) => u >= q).length, sw = lerp(90, 260, ss(min(1, u / (W[W.length - 1] + 0.3))));
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#F2A07A'], [1, '#C8604A']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(255,220,200,${0.08 + 0.06 * rnd(i)})`; g.beginPath(); g.arc(rnd(i + 1) * 1080, rnd(i + 4) * 1920, 30 + 60 * rnd(i + 2), 0, 7); g.fill(); }
  const C = colon(); tube(g, C, sw, '#E8A0B0'); tube(g, C, sw * 0.65, '#F4BAC6', false); tube(g, C, sw * 0.25, 'rgba(255,255,255,0.35)', false);
  for (let i = 3; i < 60; i += 5) { const p = C[i], q = C[i + 1], L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = -(q[1] - p[1]) / L, ny = (q[0] - p[0]) / L; g.strokeStyle = 'rgba(150,60,80,0.4)'; g.lineWidth = 6; g.beginPath(); g.moveTo(p[0] + nx * sw * 0.48, p[1] + ny * sw * 0.48); g.lineTo(p[0] + nx * sw * 0.3, p[1] + ny * sw * 0.3); g.stroke(); g.beginPath(); g.moveTo(p[0] - nx * sw * 0.48, p[1] - ny * sw * 0.48); g.lineTo(p[0] - nx * sw * 0.3, p[1] - ny * sw * 0.3); g.stroke(); }
  tag(g, 'WEEK ' + max(1, n), 540, 300, 420, 150, '#FFE14A', INK, 1);
  const off = cl((u - (o.urgeOff ?? 99)) / 0.4), lx = 540, ly = 1700; g.fillStyle = INK; g.beginPath(); g.roundRect(lx - 220, ly - 80, 440, 160, 30); g.fill(); g.fillStyle = '#2A2A36'; g.beginPath(); g.roundRect(lx - 208, ly - 68, 416, 136, 24); g.fill();
  const on = (1 - off) * (0.7 + 0.3 * sin(u * 12)); glow(g, lx - 120, ly, 120, 'rgba(255,60,50,0.95)', 0.6 * on); g.fillStyle = `rgb(${Math.round(lerp(70, 255, on))},${Math.round(lerp(60, 60, on))},${Math.round(lerp(70, 50, on))})`; g.beginPath(); g.arc(lx - 120, ly, 48, 0, 7); g.fill();
  fitText(g, 'URGE', lx + 70, ly + 2, 220, 90, { col: on > 0.3 ? '#FFFFFF' : '#6A6A78' });
  grain(g, u); vig(g, 0.3); }

export function lungsBoard(g, u, o = {}) { const k = ss(u / 1.4), br = 0.5 + 0.5 * sin(u * 7);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#3A6AC8'], [1, '#1A2A6A']]); g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = INK; g.beginPath(); g.roundRect(150, 250, 780, 1500, 300); g.fill(); g.fillStyle = '#F4C8A8'; g.beginPath(); g.roundRect(166, 266, 748, 1468, 290); g.fill();
  g.strokeStyle = 'rgba(200,140,110,0.6)'; g.lineWidth = 22; for (let i = 0; i < 6; i++) { const y = 420 + i * 95; g.beginPath(); g.moveTo(220, y + 40); g.quadraticCurveTo(540, y - 50, 860, y + 40); g.stroke(); }
  const top = lerp(980, 720, k); for (const d of [-1, 1]) { const cx = 540 + d * 165, h = (top - 420) * (0.9 + 0.06 * br * (1 - k)); g.fillStyle = INK; g.beginPath(); g.ellipse(cx, 420 + h / 2, 150, h / 2 + 12, 0, 0, 7); g.fill(); g.fillStyle = '#F2788A'; g.beginPath(); g.ellipse(cx, 420 + h / 2, 138, h / 2, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.3)'; g.beginPath(); g.ellipse(cx - 40 * d, 420 + h * 0.3, 40, h * 0.2, 0, 0, 7); g.fill(); }
  g.fillStyle = INK; g.fillRect(522, 300, 36, 160);
  const R = lerp(260, 420, k); g.fillStyle = INK; g.beginPath(); g.ellipse(540, top + R * 0.95, R + 14, R * 0.95 + 14, 0, 0, 7); g.fill(); g.fillStyle = lin(g, 0, top, 0, top + 2 * R, [[0, '#E8B07A'], [1, '#C88A5A']]); g.beginPath(); g.ellipse(540, top + R * 0.95, R, R * 0.95, 0, 0, 7); g.fill();
  g.strokeStyle = 'rgba(140,80,50,0.5)'; g.lineWidth = 10; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(540 + (i - 1.5) * 90, top + R, 60, 0.2, PI - 0.2); g.stroke(); }
  for (const d of [-1, 1]) { g.strokeStyle = '#FFE14A'; g.lineWidth = 14; g.lineCap = 'round'; const y = top - 30 - 20 * sin(u * 10); g.beginPath(); g.moveTo(540 + d * 60, y + 40); g.lineTo(540 + d * 60, y - 50); g.moveTo(540 + d * 40, y - 20); g.lineTo(540 + d * 60, y - 50); g.lineTo(540 + d * 80, y - 20); g.stroke(); }
  for (let i = 0; i < 3; i++) { const q = fr(u * 0.9 + i / 3), s = lerp(40, 14, k); g.globalAlpha = 1 - q; g.strokeStyle = '#FFFFFF'; g.lineWidth = 6; g.beginPath(); g.arc(540 + 30 * sin(i * 2), 230 - q * 180, s, 0, 7); g.stroke(); g.globalAlpha = 1; }
  grain(g, u); vig(g, 0.3); }

export function xrayBoard(g, u, o = {}) { const scan = fr(u * 1.15);   // W2b: faster, wider scan band + pulsing clumps (the board must move every 0.1 s)
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A8AE8'], [1, '#1450B0']]); g.fillRect(0, 0, 1080, 1920); g.fillStyle = INK; g.beginPath(); g.roundRect(90, 220, 900, 1480, 30); g.fill();
  g.fillStyle = lin(g, 0, 240, 0, 1680, [[0, '#3A78D8'], [1, '#1C3C9A']]); g.beginPath(); g.roundRect(110, 240, 860, 1440, 20); g.fill(); glow(g, 540, 900, 700, 'rgba(180,220,255,0.6)', 0.35);
  g.strokeStyle = 'rgba(235,245,255,0.85)'; g.lineWidth = 24; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { const y = 340 + i * 85; for (const d of [-1, 1]) { g.beginPath(); g.moveTo(540 + d * 30, y); g.quadraticCurveTo(540 + d * 330, y - 30, 540 + d * 340, y + 120); g.stroke(); } }
  for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(235,245,255,0.85)'; g.beginPath(); g.roundRect(515, 320 + i * 92, 50, 70, 12); g.fill(); }
  g.beginPath(); g.ellipse(360, 1520, 170, 110, -0.3, 0, 7); g.ellipse(720, 1520, 170, 110, 0.3, 0, 7); g.fill();
  const C = [[300, 1450], [300, 1000], [300, 900], [540, 860], [780, 900], [780, 1000], [780, 1450]]; g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 230; g.lineJoin = 'round'; g.beginPath(); g.moveTo(C[0][0], C[0][1]); for (const p of C) g.lineTo(p[0], p[1]); g.stroke();
  g.strokeStyle = '#3A4A72'; g.lineWidth = 200; g.stroke();
  for (let i = 0; i < 26; i++) { const k = i / 25, seg = min(5, Math.floor(k * 6)), a = C[seg], b = C[seg + 1], q = k * 6 - seg, x = lerp(a[0], b[0], q) + 50 * (rnd(i) - 0.5), y = lerp(a[1], b[1], q) + 50 * (rnd(i + 9) - 0.5); g.fillStyle = `rgba(${200 + 30 * rnd(i + 2)},${205 + 30 * rnd(i + 2)},${215 + 30 * rnd(i + 2)},0.9)`; const pz = 1 + 0.12 * sin(u * 9 + i * 1.7); g.beginPath(); g.ellipse(x, y, (70 + 20 * rnd(i + 3)) * pz, (55 + 15 * rnd(i + 5)) * pz, rnd(i) * 3 + 0.2 * sin(u * 5 + i), 0, 7); g.fill(); }
  const sy = 240 + scan * 1440; g.save(); g.beginPath(); g.roundRect(110, 240, 860, 1440, 20); g.clip(); g.fillStyle = 'rgba(120,255,200,0.42)'; g.fillRect(110, sy - 110, 860, 220); g.restore(); g.fillStyle = 'rgba(160,255,220,0.9)'; g.fillRect(110, sy - 3, 860, 6);
  const k = cl((u - 0.5) / 0.3); if (k > 0) { g.save(); g.globalAlpha = k; g.strokeStyle = '#FF3A3A'; g.lineWidth = 14; g.setLineDash([30, 18]); g.beginPath(); g.ellipse(540, 1100, 380, 400, 0, 0, 7); g.stroke(); g.restore(); }
  grain(g, u); vig(g, 0.25); }

function baby(g, x, y, s, u) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = INK; g.beginPath(); g.ellipse(0, 20, 110, 70, 0, 0, 7); g.fill(); g.fillStyle = '#F8A8C8'; g.beginPath(); g.ellipse(0, 20, 100, 60, 0, 0, 7); g.fill();
  g.fillStyle = INK; g.beginPath(); g.arc(-60, -10, 62, 0, 7); g.fill(); g.fillStyle = '#EDBA94'; g.beginPath(); g.arc(-60, -10, 54, 0, 7); g.fill();
  g.strokeStyle = INK; g.lineWidth = 6; for (const d of [-1, 1]) { g.beginPath(); g.arc(-60 + d * 20, -12, 9, 0.2 * PI, 0.8 * PI); g.stroke(); } g.beginPath(); g.arc(-60, 10, 10 + 2 * sin(u * 4), 0, PI); g.stroke();
  g.fillStyle = 'rgba(240,110,110,0.45)'; g.beginPath(); g.arc(-92, 6, 12, 0, 7); g.arc(-28, 6, 12, 0, 7); g.fill(); g.restore(); }
export function balanceBoard(g, u, o = {}) { const ta = o.tipAt ?? 0.4, tip = ss((u - ta) / 0.45) * 0.32 + 0.09 * sin((u - ta - 0.45) * 11) * Math.exp(-1.6 * max(0, u - ta - 0.45)) * cl((u - ta - 0.45) * 8) + 0.025 * sin(u * 6);   // W2b: it slams down + bounces
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#7AD0F0'], [1, '#3A8AD0']]); g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = 'rgba(255,255,255,0.12)'; for (let i = 0; i < 8; i++) { g.beginPath(); g.arc(rnd(i) * 1080, rnd(i + 3) * 1920, 90 + 60 * rnd(i + 5), 0, 7); g.fill(); }
  const cx = 540, cy = 820, L = 380; g.fillStyle = INK; g.beginPath(); g.moveTo(cx - 150, 1560); g.lineTo(cx + 150, 1560); g.lineTo(cx + 40, cy); g.lineTo(cx - 40, cy); g.closePath(); g.fill(); g.fillStyle = '#F2C230'; g.beginPath(); g.moveTo(cx - 132, 1548); g.lineTo(cx + 132, 1548); g.lineTo(cx + 28, cy + 10); g.lineTo(cx - 28, cy + 10); g.closePath(); g.fill();
  const A = [cx - L * cos(tip), cy + L * sin(tip)], Bp = [cx + L * cos(tip), cy - L * sin(tip)];
  g.strokeStyle = INK; g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(Bp[0], Bp[1]); g.stroke(); g.strokeStyle = '#F2C230'; g.lineWidth = 20; g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(cx, cy, 34, 0, 7); g.fill(); g.fillStyle = '#E8302A'; g.beginPath(); g.arc(cx, cy, 22, 0, 7); g.fill();
  const pan = (P, fn) => { g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(P[0], P[1]); g.lineTo(P[0] - 120, P[1] + 260); g.moveTo(P[0], P[1]); g.lineTo(P[0] + 120, P[1] + 260); g.stroke();
    g.fillStyle = INK; g.beginPath(); g.ellipse(P[0], P[1] + 270, 170, 40, 0, 0, 7); g.fill(); g.fillStyle = '#C9CED6'; g.beginPath(); g.ellipse(P[0], P[1] + 266, 158, 30, 0, 0, 7); g.fill(); fn(P[0], P[1] + 250); };
  pan(A, (x, y) => { g.fillStyle = INK; g.beginPath(); g.moveTo(x - 110, y - 200); g.lineTo(x + 110, y - 200); g.lineTo(x + 90, y); g.lineTo(x - 90, y); g.closePath(); g.fill(); g.fillStyle = '#8A6A4A'; g.beginPath(); g.moveTo(x - 98, y - 190); g.lineTo(x + 98, y - 190); g.lineTo(x + 80, y - 8); g.lineTo(x - 80, y - 8); g.closePath(); g.fill();
    g.fillStyle = INK; g.beginPath(); g.roundRect(x - 125, y - 232, 250, 44, 14); g.fill(); g.fillStyle = '#5A4A3A'; g.beginPath(); g.roundRect(x - 117, y - 226, 234, 32, 10); g.fill(); tag(g, '11 LB', x, y - 330, 250, 110, '#FFE14A', INK, cl(u / 0.3)); });
  pan(Bp, (x, y) => { baby(g, x + 40, y - 70, 1.0, u); tag(g, '7 LB', x, y - 260, 220, 100, '#F8A8C8', INK, cl((u - 0.3) / 0.3)); });
  grain(g, u); vig(g, 0.25); }

export function chatBoard(g, u, o = {}) { const gA = o.gAt ?? 0.8, m = cl(u / 0.25), k = cl((u - gA) / 0.25);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#F2C230'], [1, '#F27A3A']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(255,255,255,0.15)'; g.beginPath(); g.arc(rnd(i) * 1080, fr(rnd(i + 2) + u * 0.05) * 1920, 30 + 50 * rnd(i + 4), 0, 7); g.fill(); }
  g.save(); g.translate(540, 960); g.rotate(-0.04 + 0.01 * sin(u * 2));
  g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.roundRect(-360, -780, 740, 1580, 90); g.fill(); g.fillStyle = INK; g.beginPath(); g.roundRect(-380, -800, 740, 1580, 90); g.fill(); g.fillStyle = '#F4F6FA'; g.beginPath(); g.roundRect(-350, -740, 680, 1460, 60); g.fill();
  g.fillStyle = '#3A6AC8'; g.beginPath(); g.roundRect(-350, -740, 680, 170, [60, 60, 0, 0]); g.fill(); fitText(g, 'FAMILY', -10, -655, 420, 80, { col: '#FFFFFF' });
  const av = (x, y, skin, hair, gray) => { g.fillStyle = INK; g.beginPath(); g.arc(x, y, 56, 0, 7); g.fill(); g.fillStyle = skin; g.beginPath(); g.arc(x, y, 48, 0, 7); g.fill(); g.fillStyle = hair; g.beginPath(); g.arc(x, y - 18, 46, PI * 1.05, PI * 1.95); g.fill(); if (gray) { g.beginPath(); g.arc(x, y - 58, 20, 0, 7); g.fill(); g.strokeStyle = '#7A3A5A'; g.lineWidth = 5; g.beginPath(); g.arc(x - 18, y - 2, 13, 0, 7); g.arc(x + 18, y - 2, 13, 0, 7); g.stroke(); } for (const d of [-1, 1]) { g.fillStyle = INK; g.beginPath(); g.arc(x + d * 16, y, 5, 0, 7); g.fill(); } };
  if (m > 0) { g.save(); g.globalAlpha = m; g.translate(0, 30 * (1 - m)); av(-260, -420, '#5E3B27', '#1A1412'); g.fillStyle = INK; g.beginPath(); g.roundRect(-190, -500, 480, 170, 34); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-182, -492, 464, 154, 28); g.fill(); fitText(g, 'HE FINALLY WENT!!', 50, -415, 420, 90, { col: INK }); g.restore(); }
  if (k > 0) { g.save(); g.translate(0, 40 * (1 - ss(k))); av(-260, -60, '#D9A178', '#A9A49D', true); const s = 0.6 + 0.4 * ss(k) + 0.06 * sin(u * 8) * cl(u - gA - 0.3); g.translate(60, 80); g.scale(s, s);
    g.fillStyle = INK; g.beginPath(); g.roundRect(-220, -250, 440, 470, 60); g.fill(); g.fillStyle = '#5AB0FF'; g.beginPath(); g.roundRect(-210, -240, 420, 450, 52); g.fill();
    // W2b: a classic sideways thumbs-up (the old centred single digit read as a rude finger): cuff on the left, the fist, four curled fingers stacked on the right, the thumb up from the top-LEFT
    const rr = (x, y, w2, h2, r2, c) => { g.fillStyle = INK; g.beginPath(); g.roundRect(x - 9, y - 9, w2 + 18, h2 + 18, r2 + 9); g.fill(); g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w2, h2, r2); g.fill(); };
    rr(-175, -5, 55, 175, 14, '#3A6AC8'); rr(-120, -25, 140, 195, 30, '#F2C230');
    g.save(); g.translate(-75, -20); g.rotate(-0.12); rr(-38, -165, 76, 190, 36, '#F2C230'); g.restore();
    for (let i = 0; i < 4; i++) rr(-5, -22 + i * 47, 115, 44, 22, '#F7CE45'); g.fillStyle = '#F2C230'; g.fillRect(-112, -12, 60, 40); g.restore(); }
  g.restore(); grain(g, u); vig(g, 0.2); }

// W2b: the lidded bucket a surgeon carries (x, y = the handle grip; w = body width). Brown body, dark lid, a handle; never shows what is inside.
export function bucket(g, x, y, w, lbl = 0) { const h = 0.95 * w, top = y + 0.32 * w;
  g.strokeStyle = INK; g.lineWidth = 0.09 * w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 0.5 * w, top + 0.04 * w); g.quadraticCurveTo(x, y - 0.12 * w, x + 0.5 * w, top + 0.04 * w); g.stroke(); g.strokeStyle = '#9AA4B0'; g.lineWidth = 0.045 * w; g.stroke();
  g.fillStyle = INK; g.beginPath(); g.moveTo(x - 0.55 * w, top); g.lineTo(x + 0.55 * w, top); g.lineTo(x + 0.45 * w, top + h); g.lineTo(x - 0.45 * w, top + h); g.closePath(); g.fill();
  g.fillStyle = '#8A6A4A'; g.beginPath(); g.moveTo(x - 0.5 * w, top + 0.04 * w); g.lineTo(x + 0.5 * w, top + 0.04 * w); g.lineTo(x + 0.41 * w, top + h - 0.05 * w); g.lineTo(x - 0.41 * w, top + h - 0.05 * w); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(x - 0.36 * w, top + 0.1 * w, 0.1 * w, h - 0.25 * w);
  g.fillStyle = INK; g.beginPath(); g.roundRect(x - 0.6 * w, top - 0.1 * w, 1.2 * w, 0.2 * w, 0.06 * w); g.fill(); g.fillStyle = '#5A4A3A'; g.beginPath(); g.roundRect(x - 0.56 * w, top - 0.07 * w, 1.12 * w, 0.14 * w, 0.05 * w); g.fill();
  if (lbl > 0) tag(g, '11 LB', x, top + 0.52 * h, 0.8 * w, 0.36 * w, '#FFE14A', INK, lbl); }
