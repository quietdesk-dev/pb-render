// kit/lib/boards245.js (W2o, 2026-12-18): s245 "What If You Took a Pill Without Water" boards + props. Every label through fitText. No gore: the sore = a soft red patch.
//   pipeBoard {mode: 'stick'|'melt', stuckAt}  a side cutaway of his head, neck + chest: the food pipe behind the windpipe. 'stick' = the pill slides down and
//                                              jams halfway; 'melt' = night: the pill fizzes + shrinks, a red sore spreads on the pipe wall, a clock spins the night away
//   glassBoard {}                              every swallow = broken glass: the throat tube lined with glass shards, a swallow squeezes past, white pain sparks
//   scopeBoard {circleAt}                      the doctor's camera view down the pipe: pink rings, a raw red sore; a yellow ring draws around it
//   scopeImg / pill / bottle / bowl / chart    props drawn on plates (plate px)
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI, abs, hypot } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
export const SKIN245 = '#8D5A3B';

// a full glass of water (held like the cup: same rot + use point, so the drink act's angles fit)
addProp('glass245', 6, 'h', { rot: -PI / 2, use: [-4.4, -6.5], band: 7, draw(g) { g.lineJoin = 'round';
  g.beginPath(); g.moveTo(-4.4, -7); g.lineTo(4.4, -7); g.lineTo(3.6, 7); g.lineTo(-3.6, 7); g.closePath(); g.fillStyle = 'rgba(220,242,255,0.95)'; g.fill(); g.lineWidth = 0.5; g.strokeStyle = '#120e18'; g.stroke();
  g.beginPath(); g.moveTo(-4.2, -5.2); g.lineTo(4.2, -5.2); g.lineTo(3.6, 6.6); g.lineTo(-3.6, 6.6); g.closePath(); g.fillStyle = '#4FB4F2'; g.fill();
  g.fillStyle = 'rgba(255,255,255,0.7)'; g.fillRect(-3.2, -4.6, 1.1, 10); g.beginPath(); g.ellipse(0, -5.2, 4.2, 0.7, 0, 0, 7); g.fillStyle = '#8ED4FF'; g.fill(); } });
// a spoon of cereal rings
addProp('spoon245', 7, 'w', { rot: -2.3, use: [6, 0], band: 2, draw(g) { g.lineCap = 'round'; g.strokeStyle = '#120e18'; g.lineWidth = 1.7; g.beginPath(); g.moveTo(-9, 0); g.lineTo(3.6, 0); g.stroke(); g.strokeStyle = '#D8DEE6'; g.lineWidth = 1.0; g.stroke();
  g.fillStyle = '#D8DEE6'; g.beginPath(); g.ellipse(6.2, 0, 2.9, 2.0, 0, 0, 7); g.fill(); g.lineWidth = 0.4; g.strokeStyle = '#120e18'; g.stroke();
  for (const [x, y, c] of [[5.2, -1.2, '#F2A03A'], [7.2, -1.4, '#E8503A'], [6.3, -2.4, '#F2D03A']]) { g.strokeStyle = c; g.lineWidth = 0.8; g.beginPath(); g.arc(x, y, 0.8, 0, 7); g.stroke(); } } });

// ---------- props on plates ----------
// a capsule pill (half white, half orange) at (x, y), scale s (px per unit; ~ 20 x 9 units), angle a
export function pill(g, x, y, s, a = 0) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.lineWidth = 1.2; g.strokeStyle = INK;
  rr(g, -10, -4.5, 20, 9, 4.5); g.fillStyle = '#FFFFFF'; g.fill(); g.save(); g.clip(); g.fillStyle = '#F28A2A'; g.fillRect(0, -6, 12, 12); g.restore(); rr(g, -10, -4.5, 20, 9, 4.5); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.8)'; g.fillRect(-7, -3, 10, 1.4); g.restore(); }
// an orange pill bottle with a white cap (stands on y = bottom), scale s (~ 30 x 50 units)
export function bottle(g, x, y, s, a = 0) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.lineWidth = 1.6; g.strokeStyle = INK;
  rr(g, -15, -44, 30, 44, 4); g.fillStyle = 'rgba(242,140,40,0.92)'; g.fill(); g.stroke(); rr(g, -17, -54, 34, 11, 3); g.fillStyle = '#FFFFFF'; g.fill(); g.stroke();
  rr(g, -12, -34, 24, 20, 2); g.fillStyle = '#FFF6E8'; g.fill(); g.strokeStyle = '#B0A090'; g.lineWidth = 1; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-9, -29 + 5 * i); g.lineTo(9, -29 + 5 * i); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(-12, -42, 3, 38); g.restore(); }
// a cereal bowl standing on a surface at (x, y = the surface), scale s (~ 70 units wide); full = 0..1
export function bowl(g, x, y, s, full = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.lineWidth = 2; g.strokeStyle = INK;
  g.beginPath(); g.ellipse(0, -26, 35, 8, 0, 0, 7); g.fillStyle = '#FFF4DE'; g.fill(); g.stroke();
  for (let i = 0; i < 12 * full; i++) { const a = rnd(i) * 7, d = rnd(i + 5) * 28; g.strokeStyle = ['#F2A03A', '#E8503A', '#F2D03A', '#7AC84A'][i % 4]; g.lineWidth = 2.2; g.beginPath(); g.arc(cos(a) * d, -27 + sin(a) * d * 0.2, 2.6, 0, 7); g.stroke(); }
  g.beginPath(); g.moveTo(-35, -26); g.quadraticCurveTo(-32, 0, 0, 0); g.quadraticCurveTo(32, 0, 35, -26); g.quadraticCurveTo(0, -16, -35, -26); g.fillStyle = '#3F8FE0'; g.fill(); g.lineWidth = 2; g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(-18, -14, 6, 3, -0.4, 0, 7); g.fill(); g.restore(); }
// the scope picture (W x H box at 0,0): a pink tunnel with rings, the raw sore at the lower right
export function scopeImg(g, W, H, u, ring = 0) { g.save(); g.fillStyle = '#1A0E14'; g.fillRect(0, 0, W, H); const cx = W / 2, cy = H / 2, R = min(W, H) * 0.47;
  g.beginPath(); g.arc(cx, cy, R, 0, 7); g.clip(); g.fillStyle = rad(g, cx, cy, 0, R, [[0, '#4A0E1E'], [0.35, '#C84A62'], [1, '#FFB4BE']]); g.fillRect(0, 0, W, H);
  for (let i = 1; i < 6; i++) { const r = R * fr(i / 6 + u * 0.05); g.strokeStyle = `rgba(255,220,226,${0.5 * r / R})`; g.lineWidth = 2 + 6 * r / R; g.beginPath(); g.ellipse(cx, cy, r, r * 0.9, 0, 0, 7); g.stroke(); }
  const sx = cx + 0.45 * R, sy = cy + 0.3 * R, sr = 0.2 * R; g.fillStyle = rad(g, sx, sy, 0, sr, [[0, '#B0102A'], [0.6, '#E0304A'], [1, 'rgba(240,80,100,0)']]); g.beginPath(); g.ellipse(sx, sy, sr, sr * 0.8, 0.4, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,240,200,0.55)'; g.beginPath(); g.ellipse(sx - 0.03 * R, sy + 0.02 * R, sr * 0.35, sr * 0.2, 0.4, 0, 7); g.fill();
  glow(g, cx - 0.3 * R, cy - 0.35 * R, 0.4 * R, 'rgba(255,255,255,0.9)', 0.35);
  if (ring > 0) { g.strokeStyle = '#FFE14A'; g.lineWidth = max(4, 0.03 * R); g.beginPath(); g.ellipse(sx, sy, sr * 1.5, sr * 1.25, 0.4, -PI / 2, -PI / 2 + 2 * PI * cl(ring)); g.stroke(); }
  g.restore(); }

// ---------- boards ----------
// the side cutaway: head (facing right), neck, chest; the food pipe (pink) runs down behind the windpipe (blue rings). Returns the pipe's path point at k (0 = mouth, 1 = stomach)
function body(g, u, night) { g.fillStyle = night ? lin(g, 0, 0, 0, 1920, [[0, '#24306A'], [1, '#3A2A6A']]) : lin(g, 0, 0, 0, 1920, [[0, '#8FD8F2'], [1, '#5AB0E0']]); g.fillRect(-100, -100, 1300, 2200);
  if (night) for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(255,255,230,${0.3 + 0.4 * rnd(i)})`; g.beginPath(); g.arc(rnd(i) * 1080, rnd(i + 9) * 600, 2 + 3 * rnd(i + 3), 0, 7); g.fill(); }
  g.fillStyle = SKIN245; g.strokeStyle = INK; g.lineWidth = 9;
  g.beginPath(); g.moveTo(300, 120); g.bezierCurveTo(300, -80, 760, -60, 780, 200); g.lineTo(800, 300); g.lineTo(860, 380); g.lineTo(790, 420); g.lineTo(800, 470); g.quadraticCurveTo(760, 560, 650, 560);
  g.lineTo(640, 700); g.quadraticCurveTo(900, 760, 1000, 900); g.lineTo(1100, 2100); g.lineTo(-100, 2100); g.lineTo(-100, 860); g.quadraticCurveTo(200, 740, 400, 700); g.lineTo(380, 520); g.quadraticCurveTo(280, 400, 300, 120); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = 'rgba(0,0,0,0.12)'; g.beginPath(); g.ellipse(470, 240, 150, 170, 0, 0, 7); g.fill();   // the head's inside shade
  g.fillStyle = '#1A1412'; g.beginPath(); g.moveTo(290, 130); g.bezierCurveTo(300, -90, 760, -70, 780, 190); g.quadraticCurveTo(560, 60, 290, 130); g.fill();   // short black hair
  // the windpipe (front, blue rings) + the food pipe (behind it, pink)
  const P = (k) => [lerp(560, 500, k) + 30 * sin(k * 3), lerp(430, 1750, k)];
  g.lineCap = 'round'; g.strokeStyle = '#E07A8A'; g.lineWidth = 92; g.beginPath(); for (let k = 0; k <= 1.001; k += 0.05) { const q = P(k); k ? g.lineTo(...q) : g.moveTo(...q); } g.stroke();
  g.strokeStyle = '#FFB4C0'; g.lineWidth = 58; g.stroke();
  g.strokeStyle = '#7FB4E8'; g.lineWidth = 46; g.beginPath(); g.moveTo(660, 470); g.lineTo(650, 1000); g.stroke(); g.strokeStyle = '#3F6AA8'; g.lineWidth = 5; for (let y = 500; y < 990; y += 34) { g.beginPath(); g.moveTo(632, y); g.lineTo(682, y); g.stroke(); }
  g.fillStyle = '#F28AA8'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(560, 1800, 210, 130, -0.2, 0, 7); g.fill(); g.stroke();   // the stomach
  g.lineWidth = 9; g.strokeStyle = 'rgba(255,255,255,0.75)'; g.setLineDash([22, 16]); g.beginPath(); g.ellipse(540, 1000, 260, 620, 0, 0, 7); g.stroke(); g.setLineDash([]);
  return P; }
export function pipeBoard(g, u, o = {}) { const melt = o.mode === 'melt', SA = o.stuckAt ?? 0.6, push = 1 + 0.06 * ss(u / 2.3);
  g.save(); g.translate(540, 960); g.scale(push, push); g.translate(-540, -960);
  const P = body(g, u, melt), KS = 0.47;
  if (!melt) { const k = u < SA ? lerp(0.02, KS, ss(u / SA)) : KS, q = P(k), jam = u > SA ? max(0, 1 - (u - SA) / 0.4) : 0;
    pill(g, q[0] + 6 * jam * sin(u * 60), q[1], 5.4, PI / 2 + 0.15);
    if (u > SA) { g.strokeStyle = '#FF3B3B'; g.lineWidth = 12; g.lineCap = 'round'; for (const d of [-1, 1]) { g.beginPath(); g.moveTo(q[0] + d * 120, q[1] - 40); g.lineTo(q[0] + d * 80, q[1]); g.lineTo(q[0] + d * 120, q[1] + 40); g.stroke(); }
      g.fillStyle = '#FFE14A'; rr(g, 700, q[1] - 70, 300, 120, 30); g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke(); g.fillStyle = '#C2204A'; fitText(g, 'STUCK', 850, q[1] - 10, 270, 100, { col: '#C2204A' }); }
  } else { const q = P(KS), m = ss(u / 1.8), sore = ss((u - 0.3) / 1.4);
    g.fillStyle = `rgba(214,40,60,${0.75 * sore})`; g.beginPath(); g.ellipse(q[0] + 4, q[1], 40 + 30 * sore, 60 + 50 * sore, 0, 0, 7); g.fill(); glow(g, q[0], q[1], 220, 'rgba(255,60,60,0.9)', 0.45 * sore * (0.75 + 0.25 * sin(u * 8)));
    pill(g, q[0], q[1], 5.4 * (1 - 0.45 * m), PI / 2 + 0.15);
    for (let i = 0; i < 9; i++) { const f = fr(u * 1.3 + i / 9); g.fillStyle = `rgba(255,255,255,${0.8 * (1 - f)})`; g.beginPath(); g.arc(q[0] - 30 + 60 * rnd(i), q[1] - 20 - 120 * f, 6 + 8 * rnd(i + 4), 0, 7); g.fill(); }
    const CX = 880, CY = 300, R = 110; g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(CX, CY, R, 0, 7); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();   // the night spins by
    const hr = lerp(23, 30, ss(u / 2.2)), a1 = (hr % 12) / 12 * 2 * PI - PI / 2, a2 = fr(hr) * 2 * PI - PI / 2; g.lineCap = 'round';
    g.lineWidth = 12; g.beginPath(); g.moveTo(CX, CY); g.lineTo(CX + cos(a1) * 55, CY + sin(a1) * 55); g.stroke(); g.lineWidth = 8; g.beginPath(); g.moveTo(CX, CY); g.lineTo(CX + cos(a2) * 85, CY + sin(a2) * 85); g.stroke();
  }
  g.restore(); vig(g, 0.35, 520, 1250); grain(g, u); }
export function glassBoard(g, u, o = {}) { const push = 1 + 0.06 * ss(u / 1.6);
  g.save(); g.translate(540, 960); g.scale(push, push); g.translate(-540, -960);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#FFD08A'], [1, '#F2905A']]); g.fillRect(-100, -100, 1300, 2200);
  // the throat tube, top to bottom, its walls lined with broken glass
  g.fillStyle = '#F7A7B0'; g.strokeStyle = INK; g.lineWidth = 10; rr(g, 330, -100, 420, 2200, 0); g.fill(); g.stroke();
  g.fillStyle = 'rgba(200,60,80,0.25)'; g.fillRect(330, -100, 60, 2200); g.fillRect(690, -100, 60, 2200);
  for (let i = 0; i < 14; i++) { const side = i % 2 ? 1 : -1, y = 60 + i * 135 + 30 * rnd(i), x = side > 0 ? 750 : 330, L = 90 + 60 * rnd(i + 3);
    g.fillStyle = 'rgba(200,240,255,0.92)'; g.strokeStyle = '#2A6A9A'; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y - 40); g.lineTo(x - side * L, y + 10 * rnd(i + 7)); g.lineTo(x, y + 40); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 4; g.beginPath(); g.moveTo(x - side * 10, y - 20); g.lineTo(x - side * L * 0.6, y); g.stroke(); }
  // the swallow: a ball squeezes down past the shards; white sparks where it rubs
  const k = fr(u / 1.4), y = lerp(-150, 2050, k), squeeze = 1 + 0.08 * sin(u * 30); g.fillStyle = '#E8C89A'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.ellipse(540, y, 150 * squeeze, 170 / squeeze, 0, 0, 7); g.fill(); g.stroke();
  for (let i = 0; i < 6; i++) { const sy = y - 120 + 50 * i, sx = i % 2 ? 360 : 720; g.strokeStyle = '#FFFFFF'; g.lineWidth = 7; for (let j = 0; j < 3; j++) { const a = j * 2.1 + u * 9; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + cos(a) * 50, sy + sin(a) * 50); g.stroke(); } }
  glow(g, 540, y, 380, 'rgba(255,60,60,0.8)', 0.35 + 0.15 * sin(u * 14));
  g.restore(); vig(g, 0.35, 520, 1250); grain(g, u); }
export function scopeBoard(g, u, o = {}) { const CA = o.circleAt ?? 0.8, push = 1 + 0.08 * ss(u / 1.6);
  g.fillStyle = '#121626'; g.fillRect(-100, -100, 1300, 2200);
  g.save(); g.translate(540, 900); g.scale(push, push); g.translate(-540, -900);
  g.fillStyle = '#2A3048'; rr(g, 40, 330, 1000, 1140, 60); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();   // the monitor
  g.save(); g.translate(90, 380); scopeImg(g, 900, 1040, u, ss((u - CA) / 0.5)); g.restore();
  g.fillStyle = '#5AF07A'; g.beginPath(); g.arc(980, 420, 14, 0, 7); g.fill();
  g.restore(); vig(g, 0.3, 520, 1250); grain(g, u); }
// a kid's PILL CHART taped to the fridge, centred (x, y), width W: a grid of days with gold stars; the last box gets its star at k (slap: overshoot)
export function chart(g, x, y, W, t, k) { const H = W * 1.35; g.save(); g.translate(x, y); g.rotate(-0.03);
  g.fillStyle = 'rgba(0,0,0,0.18)'; rr(g, -W / 2 + 8, -H / 2 + 10, W, H, 12); g.fill(); g.fillStyle = '#FFFDF2'; rr(g, -W / 2, -H / 2, W, H, 12); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(120,200,255,0.75)'; g.fillRect(-W * 0.12, -H / 2 - 14, W * 0.24, 28);   // tape
  g.fillStyle = '#E8503A'; fitText(g, 'PILL CHART', 0, -H / 2 + 0.11 * H, W * 0.86, 0.13 * H, { col: '#E8503A' });
  const cw = W * 0.26, ch = H * 0.19, x0 = -1.5 * cw, y0 = -H / 2 + 0.22 * H;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const i = r * 3 + c, bx = x0 + c * (cw + W * 0.04) + cw / 2 - W * 0.02, by = y0 + r * (ch + H * 0.03) + ch / 2;
    g.strokeStyle = '#7A5AC8'; g.lineWidth = 3; rr(g, bx - cw / 2, by - ch / 2, cw, ch, 8); g.stroke();
    const kk = i < 8 ? 1 : k; if (kk > 0) { const sc = i < 8 ? 1 : 1 + 0.6 * Math.sin(Math.PI * cl(kk)) * (1 - cl(kk - 0.6)); star(g, bx, by, 0.36 * min(cw, ch) * sc, '#FFD23A'); } }
  if (k > 0) glow(g, x0 + 2 * (cw + W * 0.04) + cw / 2 - W * 0.02, y0 + 2 * (ch + H * 0.03) + ch / 2, W * 0.5, 'rgba(255,230,90,1)', 0.5 * (1 - cl((k - 0.5) * 2)));
  g.fillStyle = '#2F7FD8'; fitText(g, 'GOOD JOB!', 0, H / 2 - 0.08 * H, W * 0.8, 0.1 * H, { col: '#2F7FD8' });
  g.restore(); }
function star(g, x, y, r, col) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * 0.45 : r; g.lineTo(x + cos(a) * rr2, y + sin(a) * rr2); } g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); }
