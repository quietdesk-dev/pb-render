// kit/lib/boards360.js (L100 12-21): s360 "What If You Wrapped Your Dog Leash Around Your Fingers" on the 3D clip people. Boards 1080x1920, u = s since the board started.
// No gore. Facts: v3\s360-walked-his-dog\facts.md (leash wrapped around fingers + a sudden pull = finger fractures; amputations in rare cases).
//   catBoard    low street view: a cat darts across the road from left to right, speed lines, dust puffs (o.dashAt = s the dash starts)
//   leashBoard  close on two fingers with the red leash wrapped around them; the leash yanks tight (o.yankAt), the fingers squeeze, a yellow POP burst (o.popAt)
//   props: phone (cm, 0,0 = palm), splint (cm)
import { INK, ss, lerp, grain, vig, rad, lin, rnd } from './boards.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

export function catBoard(g, u, o = {}) {
  const at = o.dashAt ?? 0.15;
  g.fillStyle = lin(g, 0, 0, 0, 900, [[0, '#4AA8FF'], [1, '#CDEBFF']]); g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = '#2E9A4A'; g.fillRect(0, 700, 1080, 160);   // hedge line
  for (let i = 0; i < 6; i++) { g.fillStyle = ['#3FB85A', '#2E9A4A', '#48C060'][i % 3]; g.beginPath(); g.arc(80 + i * 190, 720, 110, PI, 0); g.fill(); }
  g.fillStyle = '#C8C8D2'; g.fillRect(0, 860, 1080, 140); g.fillStyle = '#9A9AA8'; g.fillRect(0, 990, 1080, 22);   // far sidewalk + curb
  g.fillStyle = lin(g, 0, 1010, 0, 1920, [[0, '#4A4E60'], [1, '#2A2C3A']]); g.fillRect(0, 1010, 1080, 910);   // the road, close
  g.fillStyle = '#F2D23A'; for (let i = 0; i < 5; i++) rr(g, -60 + i * 260 - (u * 40) % 260, 1430, 160, 26, 8), g.fill();
  const k = ss((u - at) / 1.1), x = lerp(-260, 1340, k), y = 1300 - 40 * sin(k * PI);
  g.save(); g.globalAlpha = 0.5; g.strokeStyle = '#FFFFFF'; g.lineWidth = 10; g.lineCap = 'round'; for (let i = 0; i < 5; i++) { const yy = y - 150 + i * 40, L = 180 + 60 * rnd(i); g.beginPath(); g.moveTo(x - 140 - L, yy); g.lineTo(x - 140, yy); g.stroke(); } g.restore();
  for (let i = 0; i < 4; i++) { const p = ss((u - at - i * 0.18) / 0.6), px = lerp(-260, 1340, ss((at + i * 0.18 - at) / 1.1)) + 40 * i; if (p > 0 && p < 1) { g.fillStyle = `rgba(230,230,240,${0.5 * (1 - p)})`; g.beginPath(); g.arc(px, 1330, 40 + 70 * p, 0, 7); g.fill(); } }
  runCat(g, x, y + 20, 1.5, u);
  vig(g, 0.3, 560, 1300); grain(g, u);
}

export function leashBoard(g, u, o = {}) {
  const ya = o.yankAt ?? 0.4, pa = o.popAt ?? 1.8, k = ss((u - ya) / 0.35), shake = k > 0 && k < 1 ? 10 * sin(u * 60) : 0;
  g.fillStyle = rad(g, 540, 900, 60, 1300, [[0, '#F2C86A'], [1, '#B8742A']]); g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540 + shake, 1000);
  // the hand from below: two fingers up (brown skin), the rest curled
  g.lineJoin = 'round'; g.lineWidth = 16; g.strokeStyle = INK; const sk = '#7A4A30', sq = 1 - 0.12 * k;
  g.fillStyle = sk; rr(g, -260, 200, 520, 700, 140); g.fill(); g.stroke();
  for (const [fx, h] of [[-120, 640], [110, 700]]) { g.save(); g.translate(fx, 260); g.scale(sq, 1); g.fillStyle = sk; rr(g, -95, -h, 190, h + 40, 95); g.fill(); g.stroke(); g.fillStyle = '#E8C8B4'; rr(g, -55, -h + 18, 110, 80, 40); g.fill(); g.restore(); }
  // the leash wraps (red bands across both fingers), pulled down-right when it yanks
  for (let i = 0; i < 3; i++) { const yy = -120 - i * 150; g.save(); g.translate(0, yy); g.rotate(-0.08); g.fillStyle = '#D8283A'; rr(g, -250 * sq, -34 * (1 - 0.25 * k), 500 * sq, 68 * (1 - 0.25 * k), 30); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(-230 * sq, -22, 460 * sq, 10); g.restore(); }
  g.fillStyle = '#D8283A'; g.beginPath(); g.moveTo(220, -100); g.lineTo(560 + 200 * k, 300 + 500 * k); g.lineTo(500 + 200 * k, 360 + 500 * k); g.lineTo(200, -40); g.closePath(); g.fill(); g.stroke();
  g.restore();
  if (k > 0) { g.save(); g.globalAlpha = 0.5 * k; g.strokeStyle = '#FFFFFF'; g.lineWidth = 12; g.lineCap = 'round'; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(780 + i * 40, 1150 + i * 60); g.lineTo(900 + i * 40, 1420 + i * 60); g.stroke(); } g.restore(); }
  const p = ss((u - pa) / 0.2); if (p > 0) { g.save(); g.translate(560, 820); const s = 0.6 + 0.5 * p; g.scale(s, s); g.fillStyle = '#FFE23A'; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath();
    for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * PI, r = i % 2 ? 150 : 260; g.lineTo(cos(a) * r, sin(a) * r); } g.closePath(); g.fill(); g.stroke(); fitText(g, 'POP!', 0, 0, 300, 140, { col: '#E8283A', stroke: [INK, 10] }); g.restore(); }
  vig(g, 0.35, 520, 1300); grain(g, u);
}

export const phone = (g) => { g.lineWidth = 0.7; g.strokeStyle = INK; g.fillStyle = '#1A1E2A'; rr(g, -3.8, -15, 7.6, 15.5, 1.2); g.fill(); g.stroke(); g.fillStyle = '#4AA8F0'; rr(g, -3.1, -14.2, 6.2, 13.8, 0.8); g.fill(); g.fillStyle = 'rgba(255,255,255,0.7)'; for (let i = 0; i < 4; i++) g.fillRect(-2.5, -13 + i * 3.2, 5, 1.6); };
export const splint = (g) => { g.scale(1.5, 1.5); g.lineWidth = 0.6; g.strokeStyle = INK; g.fillStyle = '#E8ECF2'; rr(g, -1.4, -10, 2.8, 9, 1.2); g.fill(); g.stroke(); g.fillStyle = '#A8B8D0'; g.fillRect(-1.4, -7, 2.8, 1); g.fillRect(-1.4, -4, 2.8, 1); };

// a cat at full gallop, side view, facing right; (x, y) = under the belly on the road
export function runCat(g, x, y, s, u) { const p = u * 15, ex = 0.5 + 0.5 * sin(p), bob = -14 * Math.abs(cos(p)); g.save(); g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.ellipse(x, y, 170 * s, 16 * s, 0, 0, 7); g.fill(); g.translate(x, y + bob * s); g.scale(s, s); g.lineJoin = 'round'; g.lineCap = 'round';
  const limb = (hx, hy, kx, ky, fx, fy, far) => { for (const [c, w] of [[INK, 38], [far ? '#C86E1E' : '#F08A2A', 24]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(hx, hy); g.quadraticCurveTo(kx, ky, fx, fy); g.stroke(); } g.fillStyle = '#FFF4E4'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(fx + 6, fy, 19, 12, 0, 0, 7); g.fill(); g.stroke(); };
  const fr = lerp(20, 205, ex), bk = lerp(-20, -205, ex);   // gathered under the body <-> stretched out
  limb(75, -90, 90 + fr * 0.2, -55, fr + 25, -22 + 10 * ex, 1); limb(-80, -90, -95 + bk * 0.2, -50, bk + 25, -20 + 10 * ex, 1);
  for (const [c, w] of [[INK, 34], ['#F08A2A', 20]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(-115, -120); g.bezierCurveTo(-190, -130, -210, -190 + 24 * sin(p), -275, -175 + 34 * sin(p + 1)); g.stroke(); }
  g.save(); g.translate(0, -112); g.rotate(-0.06 + 0.1 * cos(p)); g.fillStyle = '#F08A2A'; g.strokeStyle = INK; g.lineWidth = 9; const L = lerp(118, 142, ex); g.beginPath(); g.ellipse(0, 0, L, 50, 0, 0, 7); g.fill(); g.stroke(); g.save(); g.clip(); g.fillStyle = '#C8641A'; for (let i = -2; i < 3; i++) { g.beginPath(); g.ellipse(i * 44, -44, 9, 32, 0.15, 0, 7); g.fill(); } g.fillStyle = '#FFE8CC'; g.beginPath(); g.ellipse(10, 46, 110, 22, 0, 0, 7); g.fill(); g.restore(); g.restore();
  limb(88, -88, 105 + fr * 0.25, -52, fr + 48, -8, 0); limb(-70, -88, -80 + bk * 0.25, -46, bk, -8, 0);
  g.save(); g.translate(158, -168); g.fillStyle = '#F08A2A'; g.strokeStyle = INK; g.lineWidth = 9; for (const e of [-26, 20]) { g.beginPath(); g.moveTo(e - 18, -32); g.lineTo(e - 12, -84); g.lineTo(e + 24, -40); g.closePath(); g.fill(); g.stroke(); } g.beginPath(); g.ellipse(0, 0, 56, 48, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#FFE8CC'; g.beginPath(); g.ellipse(34, 16, 26, 20, 0, 0, 7); g.fill();
  g.fillStyle = '#5ADA5A'; g.lineWidth = 5; g.beginPath(); g.ellipse(18, -10, 14, 17, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.ellipse(22, -10, 5, 13, 0, 0, 7); g.fill(); g.fillStyle = '#E8788A'; g.beginPath(); g.arc(55, 6, 7, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = INK; for (const d of [-6, 4, 14]) { g.beginPath(); g.moveTo(34, 14 + d * 0.4); g.lineTo(-22, 14 + d * 1.6); g.stroke(); } g.restore(); g.restore(); }
