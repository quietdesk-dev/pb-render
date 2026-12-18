// kit/lib/boards269.js (W4c 12-18): s269 "What If You Tripped Over Your Charger Cord" boards + props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s269-tripped-charger-cord\facts.md): a fall onto an outstretched hand is the most common cause of a broken wrist (distal radius); swelling + pain;
// diagnosed by X-ray; treated with a cast. Boards (each its own world, always moving, no numbers):
//   lateBoard   the alarm clock on the nightstand rings and hops (hands near 8), morning sun, a red LATE! tag
//   snagBoard   floor level on the rug: his sock foot steps, the toe hooks the white cord (o.snag), it snaps taut, the phone jerks off the bed
//   xrayBoard   the clinic lightbox: a forearm + hand X-ray; a crack zips across the radius above the wrist (o.crack), a red ring + CRACK tag
//   peasBoard   close on his swollen red wrist on his lap: a frozen-peas bag lands on it (o.land), frost + cold puffs, the redness cools
//   castBoard   on the exam-table paper: a gloved hand wraps lime cast tape round and round his forearm (o.dur)
// Props (plate px): phone(), cord(), outlet(), cerealSet(), peasBag(), cast(), puff(), page(), crayon(), thinkCloud()
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, rad } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs, hypot, atan2 } = Math;
export const CAST_COL = '#8EDB3A', CAST_DK = '#5FA82A';
const rr = (g, x, y, w, h, r, fill, lw = 0, st = INK) => { g.beginPath(); g.roundRect(x, y, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = st; g.stroke(); } };
const ell = (g, x, y, a, b, rot, fill, lw = 0) => { g.beginPath(); g.ellipse(x, y, a, b, rot, 0, 7); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); } };

// ---------- props ----------
// phone(g, x, y, s, rot, lit): a phone (portrait) centred at x,y, s = px per design unit (the phone is 40 x 80 units), screen glows, a charging bolt
export function phone(g, x, y, s, rot = 0, lit = 1, t = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); rr(g, -22 * s, -42 * s, 44 * s, 84 * s, 9 * s, '#1C1E2A', 3.5 * s);
  g.fillStyle = lit ? lin(g, 0, -36 * s, 0, 36 * s, [[0, '#4FC3F7'], [1, '#7C4DFF']]) : '#20243A'; g.beginPath(); g.roundRect(-18 * s, -36 * s, 36 * s, 70 * s, 5 * s); g.fill();
  if (lit) { g.fillStyle = '#FFFFFF'; g.globalAlpha = 0.55 + 0.25 * sin(t * 5); g.beginPath(); g.moveTo(3 * s, -14 * s); g.lineTo(-7 * s, 3 * s); g.lineTo(0, 3 * s); g.lineTo(-3 * s, 16 * s); g.lineTo(8 * s, -2 * s); g.lineTo(1 * s, -2 * s); g.closePath(); g.fill(); g.globalAlpha = 1; }
  g.restore();
}
// the white cord along a list of points (a smooth line), with an ink edge
export function cord(g, P, w) {
  g.lineCap = 'round'; g.lineJoin = 'round'; for (const [c, lw] of [[INK, w * 1.9], ['#F4F4F0', w]]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(P[0][0], P[0][1]);
    for (let i = 1; i < P.length - 1; i++) { const m = [(P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2]; g.quadraticCurveTo(P[i][0], P[i][1], m[0], m[1]); } g.lineTo(P[P.length - 1][0], P[P.length - 1][1]); g.stroke(); }
}
// a wall outlet with the charger brick plugged in (x,y = brick centre)
export function outlet(g, x, y, s) { rr(g, x - 26 * s, y - 36 * s, 52 * s, 72 * s, 7 * s, '#F2EEE4', 3 * s); g.fillStyle = INK; for (const d of [-1, 1]) g.fillRect(x - 3 * s + d * 0, y - 22 * s + (d + 1) * 15 * s, 6 * s, 10 * s); rr(g, x - 17 * s, y - 14 * s, 34 * s, 30 * s, 6 * s, '#FFFFFF', 3 * s); }
// a red throb ring at a swollen wrist (k = how swollen)
export function puff(g, x, y, r, k, t) {
  if (k <= 0) return; g.save(); g.globalAlpha = 0.55 * k; ell(g, x, y, r * (1 + 0.06 * sin(t * 9)), r * 0.8 * (1 + 0.06 * sin(t * 9)), 0, '#FF5A4A'); g.restore();
  g.save(); g.strokeStyle = '#E8302A'; g.lineWidth = 0.12 * r; g.lineCap = 'round'; g.globalAlpha = k * (0.6 + 0.4 * sin(t * 9));
  for (let i = 0; i < 3; i++) { const a = -2.2 + i * 0.6, R0 = 1.3 * r, R1 = 1.75 * r; g.beginPath(); g.moveTo(x + cos(a) * R0, y + sin(a) * R0); g.lineTo(x + cos(a) * R1, y + sin(a) * R1); g.stroke(); } g.restore();
}
// the lime cast over a forearm from elbow E to hand H (k 0..1 = how far it is wrapped from the hand end); r = rig head radius
export function cast(g, E, H, r, k = 1) {
  if (k <= 0) return; const A = [lerp(H[0], E[0], 0.1), lerp(H[1], E[1], 0.1)], B = [lerp(A[0], E[0], 0.82 * k), lerp(A[1], E[1], 0.82 * k)];
  g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.42 * r; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); g.stroke(); g.strokeStyle = CAST_COL; g.lineWidth = 0.34 * r; g.stroke();
  const n = 5, d = hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / (d || 1), uy = (B[1] - A[1]) / (d || 1); g.strokeStyle = CAST_DK; g.lineWidth = 0.035 * r;
  for (let i = 1; i < n; i++) { const c = [lerp(A[0], B[0], i / n), lerp(A[1], B[1], i / n)]; g.beginPath(); g.moveTo(c[0] - uy * 0.15 * r + ux * 0.04 * r, c[1] + ux * 0.15 * r + uy * 0.04 * r); g.lineTo(c[0] + uy * 0.15 * r - ux * 0.04 * r, c[1] - ux * 0.15 * r - uy * 0.04 * r); g.stroke(); }
  g.restore();
}
// the frozen-peas bag (centre x,y, s px per unit: the bag is 120 x 90 units), frost sparkles
export function peasBag(g, x, y, s, rot = 0, t = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = INK; g.beginPath(); g.moveTo(-64 * s, -40 * s); g.quadraticCurveTo(0, -54 * s, 64 * s, -40 * s); g.quadraticCurveTo(72 * s, 0, 62 * s, 44 * s); g.quadraticCurveTo(0, 56 * s, -62 * s, 44 * s); g.quadraticCurveTo(-72 * s, 0, -64 * s, -40 * s); g.fill();
  g.fillStyle = lin(g, 0, -45 * s, 0, 45 * s, [[0, '#4FA8FF'], [1, '#1E5FD0']]); g.beginPath(); g.moveTo(-58 * s, -35 * s); g.quadraticCurveTo(0, -48 * s, 58 * s, -35 * s); g.quadraticCurveTo(65 * s, 0, 56 * s, 39 * s); g.quadraticCurveTo(0, 50 * s, -56 * s, 39 * s); g.quadraticCurveTo(-65 * s, 0, -58 * s, -35 * s); g.fill();
  rr(g, -34 * s, -16 * s, 68 * s, 40 * s, 10 * s, '#DDF4FF', 2.5 * s); for (let i = 0; i < 9; i++) ell(g, (-24 + (i % 3) * 24 + 4 * rnd(i)) * s, (-6 + floor3(i) * 13) * s, 8 * s, 7 * s, 0, i % 2 ? '#5CC24A' : '#79D65A', 2 * s);
  g.fillStyle = '#FFFFFF'; for (let i = 0; i < 6; i++) { const a = 0.5 + 0.5 * sin(t * 6 + i * 1.7); g.globalAlpha = a; const px = (-55 + 110 * rnd(i + 3)) * s, py = (-38 + 76 * rnd(i + 11)) * s; g.beginPath(); g.moveTo(px, py - 6 * s); g.lineTo(px + 2 * s, py); g.lineTo(px, py + 6 * s); g.lineTo(px - 2 * s, py); g.closePath(); g.fill(); } g.globalAlpha = 1;
  g.restore();
}
const floor3 = (i) => Math.floor(i / 3);
// cold air curls rising from a point
export function coldPuffs(g, x, y, s, t) { g.save(); g.strokeStyle = 'rgba(230,248,255,0.85)'; g.lineWidth = 6 * s; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const k = fr(t * 0.8 + i / 3), xx = x + (i - 1) * 30 * s, yy = y - 90 * s * k; g.globalAlpha = 0.8 * (1 - k); g.beginPath(); g.moveTo(xx, yy); g.bezierCurveTo(xx + 14 * s, yy - 14 * s, xx - 14 * s, yy - 28 * s, xx, yy - 42 * s); g.stroke(); } g.restore(); }
// the island cereal set: a bowl at (x,y = bowl rim centre) + a cereal box that tips over at tip (0..1), cereal spraying out across the counter
export function cerealSet(g, x, y, s, tip, t) {
  const a = 1.42 * ss(tip) - 0.08 * sin(t * 11) * max(0, 1 - abs(tip - 0.85) * 3) * (tip > 0.75 ? 1 : 0), pv = [x + 270 * s, y];
  // the bowl (base on the counter at y), a few flakes in it
  g.fillStyle = INK; g.beginPath(); g.moveTo(x - 92 * s, y - 84 * s); g.quadraticCurveTo(x, y + 30 * s, x + 92 * s, y - 84 * s); g.closePath(); g.fill();
  g.fillStyle = lin(g, 0, y - 84 * s, 0, y, [[0, '#FF6A8A'], [1, '#D23A5A']]); g.beginPath(); g.moveTo(x - 86 * s, y - 80 * s); g.quadraticCurveTo(x, y + 20 * s, x + 86 * s, y - 80 * s); g.closePath(); g.fill();
  ell(g, x, y - 82 * s, 88 * s, 18 * s, 0, '#FFF6E0', 3 * s); for (let i = 0; i < 3; i++) ell(g, x + (-30 + 30 * i) * s, y - 84 * s, 9 * s, 6 * s, 0, '#F2B233', 2 * s);
  // the box: bottom-right corner on the counter, tips over clockwise onto its side (to the right)
  g.save(); g.translate(pv[0], pv[1]); g.rotate(a); g.translate(-140 * s, -230 * s);
  rr(g, 0, 0, 140 * s, 230 * s, 8 * s, '#2F7FD8', 4 * s); rr(g, 10 * s, 14 * s, 120 * s, 70 * s, 10 * s, '#F7C626', 3 * s); fitText(g, 'CRUNCH', 70 * s, 50 * s, 104 * s, 44 * s, { col: '#E8302A' });
  ell(g, 70 * s, 150 * s, 40 * s, 26 * s, 0, '#FFF6E0', 3 * s); for (let i = 0; i < 4; i++) ell(g, (52 + 12 * i) * s, (146 + 4 * (i % 2)) * s, 7 * s, 5 * s, 0, '#F2B233', 1.5 * s);
  rr(g, 18 * s, -10 * s, 104 * s, 14 * s, 4 * s, '#1E5FB0', 3 * s); g.restore();
  // cereal pours out of the open top (now pointing right) and scatters across the counter
  const top = [pv[0] + 230 * s * sin(a) - 70 * s * (1 - cos(a)), pv[1] - 230 * s * cos(a) - 70 * s * sin(a) * 0];
  for (let i = 0; i < 28; i++) { const k = cl((tip - 0.45) * 2.2 - rnd(i) * 0.5); if (k <= 0) continue; const ex = top[0] + (20 + 190 * rnd(i + 5)) * s * k, ey = y - (6 + 14 * rnd(i + 9)) * s, py = lerp(top[1] + 20 * s, ey, k) - 90 * s * sin(k * PI) * (1 - k);
    ell(g, ex + (tip >= 1 ? 6 * s * sin(t * 4 + i) : 0), py - (tip >= 1 ? 4 * s * abs(sin(t * 6 + i * 1.3)) : 0), 10 * s, 7 * s, rnd(i) * 3 + t * (tip >= 1 ? 2 : 0), ['#F2B233', '#E8853A', '#F6D25A'][i % 3], 2.2 * s); }
}
// the homework page held up (x,y = centre, w px wide): giant wobbly kid letters, a crooked smiley, crayon scribbles
export function page(g, x, y, w, rot, t) {
  const h = w * 1.3; g.save(); g.translate(x, y); g.rotate(rot); rr(g, -w / 2, -h / 2, w, h, w * 0.03, '#FFFDF4', w * 0.018);
  g.strokeStyle = '#9CC8F0'; g.lineWidth = w * 0.008; for (let i = 1; i < 9; i++) { g.beginPath(); g.moveTo(-w * 0.44, -h / 2 + i * h / 9); g.lineTo(w * 0.44, -h / 2 + i * h / 9); g.stroke(); }
  g.save(); g.translate(0, -h * 0.3); g.rotate(-0.08); fitText(g, 'HOMWERK', 0, 0, w * 0.8, h * 0.14, { col: '#2A3AA8' }); g.restore();
  g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#2A3AA8'; g.lineWidth = w * 0.025;
  for (let r = 0; r < 3; r++) { g.beginPath(); const y0 = -h * 0.08 + r * h * 0.13; g.moveTo(-w * 0.38, y0); for (let i = 1; i <= 14; i++) g.lineTo(-w * 0.38 + i * w * 0.054, y0 + (i % 2 ? -1 : 1) * w * (0.03 + 0.02 * rnd(i + r * 7))); g.stroke(); }
  g.strokeStyle = '#E8302A'; g.lineWidth = w * 0.03; g.beginPath(); g.arc(w * 0.18, h * 0.33, w * 0.11, 0.3, PI - 0.1); g.stroke(); g.beginPath(); g.arc(w * 0.18, h * 0.3, w * 0.16, 0, 2 * PI); g.stroke();
  ell(g, w * 0.12, h * 0.27, w * 0.018, w * 0.018, 0, '#E8302A'); ell(g, w * 0.24, h * 0.27, w * 0.018, w * 0.018, 0, '#E8302A');
  g.strokeStyle = '#2E9E6A'; g.lineWidth = w * 0.02; g.beginPath(); g.moveTo(-w * 0.4, h * 0.36); for (let i = 1; i < 8; i++) g.lineTo(-w * 0.4 + i * w * 0.05, h * 0.36 + (i % 2 ? -1 : 1) * w * 0.07); g.stroke();
  g.restore();
}
// a fat crayon (x,y = grip point, s px per unit, rot)
export function crayon(g, x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot); rr(g, -8 * s, -46 * s, 16 * s, 70 * s, 4 * s, '#E8302A', 2.5 * s); g.fillStyle = INK; g.beginPath(); g.moveTo(-8 * s, 24 * s); g.lineTo(0, 40 * s); g.lineTo(8 * s, 24 * s); g.closePath(); g.fill(); g.fillStyle = '#E8302A'; g.beginPath(); g.moveTo(-5 * s, 25 * s); g.lineTo(0, 35 * s); g.lineTo(5 * s, 25 * s); g.closePath(); g.fill(); g.restore(); }
// the teacher's thought: a puffy cloud frame round the whole screen (camera space) + three small bubbles at the bottom-left
export function thinkCloud(g, k, t) {
  if (k <= 0) return; g.save(); g.globalAlpha = k; g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 7;
  const bumps = []; for (let i = 0; i < 9; i++) bumps.push([i * 135, -10], [i * 135 + 60, 1930]); for (let i = 0; i < 16; i++) bumps.push([-14, i * 128], [1094, i * 128 + 60]);
  for (const [x, y] of bumps) { g.beginPath(); g.arc(x, y + 4 * sin(t * 2 + x * 0.01), 92, 0, 7); g.fill(); g.stroke(); }
  g.fillStyle = '#FFFFFF'; for (const [x, y] of bumps) { g.beginPath(); g.arc(x, y + 4 * sin(t * 2 + x * 0.01), 86, 0, 7); g.fill(); }
  g.fillStyle = 'rgba(190,150,255,0.18)'; g.fillRect(0, 0, 1080, 1920); g.restore();
}

// ---------- lateBoard: the alarm clock rings on the nightstand ----------
export function lateBoard(g, u, o = {}) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#6A7AE8'], [0.62, '#4A58C8'], [0.63, '#8A4A2A'], [1, '#5A2E18']]); g.fillRect(0, 0, 1080, 1920);
  glow(g, 880, 360, 700, 'rgba(255,220,140,0.9)', 0.75);   // morning sun through the window
  rr(g, 640, 120, 380, 470, 10, '#BFE4FF', 12); g.fillStyle = '#FFFFFF'; g.fillRect(820, 120, 12, 470); g.fillRect(640, 350, 380, 12);
  g.fillStyle = '#B8743E'; g.fillRect(0, 1210, 1080, 40);   // the nightstand top edge
  const sh = 10 * sin(u * 70), hop = 18 * abs(sin(u * 24)), cx = 540 + sh, cy = 860 - hop, R = 300;
  for (const d of [-1, 1]) { g.save(); g.translate(cx + d * 170, cy - 250); g.rotate(d * 0.5 + 0.12 * sin(u * 70)); ell(g, 0, 0, 110, 80, 0, '#FFD23A', 12); ell(g, -20, -20, 40, 22, -0.4, '#FFF2A8'); g.restore(); }
  g.save(); g.translate(cx, cy - 300); g.rotate(0.4 * sin(u * 70)); rr(g, -14, -80, 28, 90, 10, INK); ell(g, 0, -86, 26, 26, 0, '#FFD23A', 8); g.restore();
  for (const d of [-1, 1]) { g.lineWidth = 26; g.strokeStyle = INK; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx + d * 150, cy + 230); g.lineTo(cx + d * 210, cy + 330); g.stroke(); }
  ell(g, cx, cy, R + 24, R + 24, 0, '#E8302A', 14); ell(g, cx, cy, R - 20, R - 20, 0, '#FFF8EC', 10);
  g.fillStyle = INK; for (let i = 0; i < 12; i++) { const a = i * PI / 6; g.save(); g.translate(cx + sin(a) * (R - 64), cy - cos(a) * (R - 64)); g.rotate(a); g.fillRect(-7, -(i % 3 ? 14 : 30), 14, i % 3 ? 28 : 60); g.restore(); }
  const hand = (a, L, w) => { g.save(); g.translate(cx, cy); g.rotate(a); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = w; g.beginPath(); g.moveTo(0, 24); g.lineTo(0, -L); g.stroke(); g.restore(); };
  hand(PI * 2 * (7.95 / 12), 140, 30); hand(PI * 2 * (57 / 60) + u * 0.6, 210, 20); ell(g, cx, cy, 22, 22, 0, INK);
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 12; g.lineCap = 'round'; for (const d of [-1, 1]) for (let i = 0; i < 3; i++) { const a = (d < 0 ? PI : 0) + (i - 1) * 0.45, k = fr(u * 3 + i * 0.3); g.globalAlpha = 1 - k; g.beginPath(); g.moveTo(cx + cos(a) * (R + 70 + 40 * k), cy - 200 + sin(a) * (R + 70 + 40 * k) * 0.6); g.lineTo(cx + cos(a) * (R + 130 + 40 * k), cy - 200 + sin(a) * (R + 130 + 40 * k) * 0.6); g.stroke(); } g.globalAlpha = 1;
  const k = ss(u / 0.18); g.save(); g.translate(540, 1290); g.rotate(-0.05); g.scale(0.85 * k, 0.85 * k); rr(g, -260, -90, 520, 180, 34, INK); rr(g, -246, -76, 492, 152, 26, '#FF3A2A'); fitText(g, 'LATE!', 0, 6, 420, 120, { col: '#FFFFFF' }); g.restore();
  grain(g, u); vig(g, 0.3);
}

// ---------- snagBoard: floor level on the rug, the toe hooks the cord ----------
export function snagBoard(g, u, o = {}) {
  const sn = o.snag ?? 0.3, k = ss((u - sn) / 0.22), fly = cl((u - sn - 0.12) / 0.55);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#5A64C8'], [0.42, '#4A50B0'], [0.43, '#7A4A2A'], [0.55, '#9A5E34'], [1, '#6A3A1E']]); g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = '#C8305A'; g.beginPath(); g.ellipse(540, 1420, 980, 420, 0, 0, 7); g.fill(); g.strokeStyle = '#E25A7E'; g.lineWidth = 16; g.beginPath(); g.ellipse(540, 1420, 900, 370, 0, 0, 7); g.stroke();
  // the bed side at the right, the phone on its edge (flies off after the snag)
  rr(g, 760, 520, 420, 300, 20, '#3A3488', 10); rr(g, 760, 470, 420, 90, 30, '#8A90E8', 10);
  const P0 = [880, 500], ph = [lerp(P0[0], 560, fly), P0[1] - 380 * sin(fly * PI * 0.8) + 300 * fly * fly], prot = -0.3 - 5 * fly;
  // the cord: from the outlet (left wall) along the rug, up to the phone; the toe lifts it into a taut V
  const toeX = lerp(420, 470, k), toeY = lerp(1380, 1250, k), mid = [toeX, lerp(1440, toeY + 18, k)];
  cord(g, [[-40, 1300], [160, 1420], [mid[0] - 120, lerp(1450, 1330, k)], mid, [mid[0] + 140, lerp(1430, 1150, k)], [780, lerp(1200, 800, k)], [ph[0] - 10, ph[1] + 40]], 20);
  phone(g, ph[0], ph[1], 3.2, prot, 1, u);
  if (fly > 0 && fly < 0.9) { g.strokeStyle = '#FFFFFF'; g.lineWidth = 10; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { g.globalAlpha = 0.8 * (1 - fly); g.beginPath(); g.moveTo(ph[0] + 90 + 30 * i, ph[1] - 40 + 40 * i); g.lineTo(ph[0] + 180 + 30 * i, ph[1] - 70 + 40 * i); g.stroke(); } g.globalAlpha = 1; }
  // the leg (pajama pants from the top edge) + white sock; it steps forward, then the toe catches and the foot pulls back
  const fx = lerp(lerp(150, 420, ss(u / sn)), 360, k), fy = lerp(lerp(1300, 1380, ss(u / sn)), 1280, k), ang = lerp(0.1, -0.25, k);
  g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 190; g.beginPath(); g.moveTo(fx - 260, -100); g.quadraticCurveTo(fx - 220, fy - 500, fx - 60, fy - 150); g.stroke(); g.strokeStyle = '#2F4C82'; g.lineWidth = 170; g.stroke();
  g.strokeStyle = '#3E62A6'; g.lineWidth = 40; g.beginPath(); g.moveTo(fx - 250, -60); g.quadraticCurveTo(fx - 205, fy - 480, fx - 70, fy - 190); g.stroke(); g.restore();
  g.save(); g.translate(fx, fy); g.rotate(ang); g.fillStyle = INK; g.beginPath(); g.ellipse(0, 0, 175, 92, 0, 0, 7); g.fill(); g.fillStyle = '#F4F4F0'; g.beginPath(); g.ellipse(0, 0, 165, 82, 0, 0, 7); g.fill();
  rr(g, -175, -150, 120, 170, 40, '#F4F4F0', 10); g.fillStyle = '#D8DCE6'; g.beginPath(); g.ellipse(110, 10, 50, 50, 0, 0, 7); g.fill(); g.restore();
  if (k > 0 && k < 1) { glow(g, toeX, toeY, 200, 'rgba(255,230,120,0.9)', 0.6 * (1 - k)); }
  grain(g, u); vig(g, 0.3);
}

// ---------- xrayBoard: the wrist X-ray on the lightbox, the crack zips across ----------
export function xrayBoard(g, u, o = {}) {
  const ck = cl((u - (o.crack ?? 1.0)) / 0.25), ring = ss((u - (o.crack ?? 1.0) - 0.15) / 0.45);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A3AA8'], [1, '#141E6A']]); g.fillRect(0, 0, 1080, 1920); glow(g, 540, 900, 950, 'rgba(160,210,255,0.6)', 0.6);
  const bx = 80, by = 250, bw = 920, bh = 1300; rr(g, bx - 26, by - 26, bw + 52, bh + 52, 34, INK); rr(g, bx - 12, by - 12, bw + 24, bh + 24, 24, '#D8E4F0'); rr(g, bx + 10, by + 10, bw - 20, bh - 20, 14, '#0B1426');
  glow(g, 540, by + bh / 2, 620, 'rgba(120,170,255,0.6)', 0.35 + 0.05 * sin(u * 4));
  const bone = 'rgba(225,238,255,0.86)', soft = 'rgba(70,100,150,0.55)', sx = 540, s = 1;
  // soft tissue (forearm + hand)
  g.fillStyle = soft; g.beginPath(); g.moveTo(sx - 170, by + bh - 10); g.lineTo(sx - 150, by + 720); g.quadraticCurveTo(sx - 210, by + 520, sx - 170, by + 330); g.lineTo(sx - 150, by + 60); g.lineTo(sx + 160, by + 60); g.lineTo(sx + 190, by + 330); g.quadraticCurveTo(sx + 210, by + 520, sx + 150, by + 720); g.lineTo(sx + 170, by + bh - 10); g.closePath(); g.fill();
  // radius + ulna (from the bottom edge up to the wrist)
  g.lineCap = 'round'; g.strokeStyle = bone; g.lineWidth = 78; g.beginPath(); g.moveTo(sx - 70, by + bh - 20); g.lineTo(sx - 78, by + 720); g.stroke(); g.lineWidth = 58; g.beginPath(); g.moveTo(sx + 80, by + bh - 20); g.lineTo(sx + 82, by + 730); g.stroke();
  ell(g, sx - 84, by + 700, 70, 44, 0, bone); ell(g, sx + 84, by + 712, 46, 36, 0, bone);
  // wrist bones + hand bones + fingers
  for (let i = 0; i < 8; i++) ell(g, sx - 105 + (i % 4) * 70, by + 630 - floor2(i) * 62, 30, 26, 0, bone);
  for (let f = 0; f < 4; f++) { const x = sx - 120 + f * 80; g.strokeStyle = bone; g.lineWidth = 34; g.beginPath(); g.moveTo(x, by + 540); g.lineTo(x - 8 + f * 4, by + 380); g.stroke(); for (let j = 0; j < 3; j++) { g.lineWidth = 26 - 4 * j; g.beginPath(); g.moveTo(x - 8 + f * 4, by + 360 - j * 95); g.lineTo(x - 10 + f * 5, by + 290 - j * 95); g.stroke(); } }
  g.lineWidth = 32; g.beginPath(); g.moveTo(sx - 160, by + 600); g.lineTo(sx - 230, by + 470); g.stroke(); g.lineWidth = 24; g.beginPath(); g.moveTo(sx - 238, by + 450); g.lineTo(sx - 270, by + 370); g.stroke();
  // the crack: a jagged dark line across the radius just above the wrist, zipping across with ck
  const cy0 = by + 800, pts = [[sx - 125, cy0], [sx - 100, cy0 - 14], [sx - 82, cy0 + 10], [sx - 60, cy0 - 12], [sx - 40, cy0 + 8], [sx - 28, cy0 - 4]];
  if (ck > 0) { const n = 1 + (pts.length - 1) * ck; g.strokeStyle = '#0B1426'; g.lineWidth = 10; g.lineJoin = 'miter'; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < n; i++) g.lineTo(pts[i][0], pts[i][1]); g.stroke();
    glow(g, sx - 76, cy0, 160, 'rgba(255,80,60,0.9)', 0.7 * (1 - 0.5 * ring) * (0.7 + 0.3 * sin(u * 20))); }
  if (ring > 0) { g.strokeStyle = '#FF3A2A'; g.lineWidth = 14; g.beginPath(); g.ellipse(sx - 76, cy0, 120, 80, -0.1, -PI / 2, -PI / 2 + 2 * PI * ring); g.stroke();
    const a = cl((ring - 0.3) / 0.3); g.save(); g.globalAlpha = a; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(sx + 130, cy0 + 300); g.lineTo(sx - 10, cy0 + 70); g.stroke();
    g.translate(sx + 210, cy0 + 360); g.rotate(-0.04); rr(g, -200, -70, 400, 140, 28, INK); rr(g, -188, -58, 376, 116, 22, '#FF4A3A'); fitText(g, 'CRACK', 0, 4, 320, 90, { col: '#FFFFFF' }); g.restore(); }
  for (const x of [bx + 220, bx + bw - 220]) { rr(g, x - 50, by - 50, 100, 70, 14, INK); rr(g, x - 42, by - 42, 84, 54, 10, '#B8C0CC'); }
  grain(g, u); vig(g, 0.28);
}
const floor2 = (i) => (i < 4 ? 0 : 1);

// ---------- peasBoard: the frozen peas land on his swollen wrist (on his lap, in the car) ----------
export function peasBoard(g, u, o = {}) {
  const skin = o.skin || '#F2C9A8', land = ss((u - (o.land ?? 0.15)) / 0.3), cool = ss((u - 0.5) / 0.9);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#E8553A'], [1, '#B8361E']]); g.fillRect(0, 0, 1080, 1920);   // the tomato car seat
  g.fillStyle = '#2F4C82'; g.beginPath(); g.ellipse(540, 1500, 760, 560, 0, 0, 7); g.fill(); g.fillStyle = '#3E62A6'; g.beginPath(); g.ellipse(560, 1380, 600, 300, 0, PI, 2 * PI); g.fill();   // his lap (jeans)
  glow(g, 900, 200, 600, 'rgba(255,240,200,0.8)', 0.5);
  // the forearm from the left edge, the hand at the right; the wrist swollen + red
  const W = [600, 1050]; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 210; g.beginPath(); g.moveTo(-80, 1180); g.lineTo(W[0], W[1]); g.stroke(); g.strokeStyle = skin; g.lineWidth = 190; g.stroke();
  g.fillStyle = INK; g.beginPath(); g.ellipse(W[0], W[1], 150, 125, -0.2, 0, 7); g.fill(); g.fillStyle = skin; g.beginPath(); g.ellipse(W[0], W[1], 138, 113, -0.2, 0, 7); g.fill();
  g.save(); g.globalAlpha = 0.55 * (1 - 0.6 * cool); g.fillStyle = '#FF4A3A'; g.beginPath(); g.ellipse(W[0], W[1], 130, 105, -0.2, 0, 7); g.fill(); g.restore();
  // the hand (relaxed, fingers curled) to the right of the wrist
  ell(g, W[0] + 190, W[1] - 30, 120, 95, -0.2, skin, 10); for (let i = 0; i < 4; i++) ell(g, W[0] + 290, W[1] - 100 + i * 46, 46, 26, -0.2, skin, 8);
  // the bag drops onto the wrist + bounces flat
  const by = lerp(-200, W[1] - 40, land) + (land >= 1 ? 6 * sin((u - 0.45) * 14) * max(0, 1 - (u - 0.45) * 2) : 0);
  peasBag(g, W[0] - 10, by, 3.0, -0.18, u); if (land >= 1) coldPuffs(g, W[0] - 10, by - 140, 2.2, u);
  if (land > 0.95 && u < 0.7) { g.strokeStyle = '#FFFFFF'; g.lineWidth = 12; g.lineCap = 'round'; for (const d of [-1, 1]) for (let i = 0; i < 2; i++) { g.beginPath(); g.moveTo(W[0] + d * (230 + 40 * i), by + 40 - 50 * i); g.lineTo(W[0] + d * (300 + 50 * i), by + 10 - 60 * i); g.stroke(); } }
  grain(g, u); vig(g, 0.3);
}

// ---------- castBoard: a gloved hand wraps lime cast tape round his forearm ----------
export function castBoard(g, u, o = {}) {
  const skin = o.skin || '#F2C9A8', D = o.dur ?? 1.5, k = ss(u / D);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#5A4AC8'], [1, '#3A2A90']]); g.fillRect(0, 0, 1080, 1920); glow(g, 540, 700, 800, 'rgba(255,220,255,0.6)', 0.4);
  rr(g, -60, 760, 1200, 760, 40, '#F06A50', 12); rr(g, -60, 800, 1200, 560, 20, '#DDEEFF', 0);   // the exam table + its paper
  // the forearm across, hand at the right (fingers out), the cast grows from the hand towards the elbow
  const E = [60, 1120], H = [820, 1060]; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 200; g.beginPath(); g.moveTo(-100, 1140); g.lineTo(H[0], H[1]); g.stroke(); g.strokeStyle = skin; g.lineWidth = 180; g.stroke();
  ell(g, H[0] + 70, H[1] - 10, 110, 100, 0, skin, 10); for (let i = 0; i < 4; i++) ell(g, H[0] + 190, H[1] - 80 + i * 50, 60, 24, 0, skin, 8); ell(g, H[0] + 60, H[1] - 120, 34, 70, 0.6, skin, 8);
  const A = [H[0] - 40, H[1] + 2], B = [lerp(A[0], E[0] + 120, k), lerp(A[1], E[1] - 10, k)];
  g.strokeStyle = INK; g.lineWidth = 236; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B[0] + 1, B[1]); g.stroke(); g.strokeStyle = CAST_COL; g.lineWidth = 216; g.stroke();
  g.strokeStyle = CAST_DK; g.lineWidth = 9; for (let x = A[0] - 60; x > B[0]; x -= 70) { const y = lerp(A[1], B[1], (A[0] - x) / max(1, A[0] - B[0])); g.beginPath(); g.moveTo(x + 24, y - 104); g.quadraticCurveTo(x - 10, y, x + 24, y + 104); g.stroke(); }
  // the roll + the doctor's gloved hand + sleeve from the top edge; it circles the arm at the wrapping front B
  const a = u * 13, rx = B[0] - 10, ry = B[1] + 150 * sin(a), front = cos(a) > 0;
  const drawHand = () => { const sx0 = rx + 360, sy0 = -120, ex = rx + 80, ey = ry - 110;
    g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 150; g.beginPath(); g.moveTo(sx0, sy0); g.quadraticCurveTo(rx + 300, ry - 380, ex, ey); g.stroke(); g.strokeStyle = '#F4F4F4'; g.lineWidth = 134; g.stroke();
    g.strokeStyle = '#D8DCE6'; g.lineWidth = 30; g.beginPath(); g.moveTo(sx0 + 40, sy0); g.quadraticCurveTo(rx + 340, ry - 380, ex + 40, ey - 20); g.stroke();
    ell(g, ex, ey, 74, 60, 0.6, '#F4F4F4', 10); ell(g, rx + 40, ry - 60, 70, 56, 0.5, '#6AA8F0', 10);
    ell(g, rx, ry, 72, 56, 0.3, CAST_COL, 10); ell(g, rx, ry, 24, 18, 0.3, '#FFFFFF', 6);
    for (let i = 0; i < 4; i++) ell(g, rx - 50 + i * 30, ry - 30 + i * 12, 22, 34, 0.4, '#6AA8F0', 8); ell(g, rx + 80, ry - 10, 20, 34, -0.5, '#6AA8F0', 8); };
  if (!front) drawHand(); g.strokeStyle = CAST_COL; g.lineWidth = 46; g.beginPath(); g.moveTo(B[0] + 6, B[1] - 100); g.lineTo(rx, ry); g.stroke(); if (front) drawHand();
  grain(g, u); vig(g, 0.3);
}
