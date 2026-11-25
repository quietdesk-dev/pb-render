// kit/wide/p19sets.js: p19 (everyone believes every word) sets + items, real size. draw(g, tl, view, so, t).
// ROOF19 (Jada's roof at sunset: the shingle edge they sit on is a marked seat; the street below) | MALL19 (the escalator + shop fronts)
// Items: ring (the belief ripple from a mouth; o.rev = the reverse ring), boxesAt (stacked moving boxes), stepSeat (marks a porch step as a seat),
// darkWindow (a dark window with your faint reflection), regScreen (the diner register "UNPAID")
// Reused: school (p06), suburb (p12), diner / kitchen9 / home / den (p09), lot18 + sportsCar + schoolBus (p18), gym (p06), stop (p14), ditch + hwy + cabFront + plowAt + sedanAt (p17), boxTruck (p16), board (p14)
import './p18sets.js';
import './p17sets.js';
import './p16sets.js';
import { rr, circ, ell, poly, line, glow, shade } from '../engine.js';
import { WSETS, FLOOR, IN } from './wsets.js';
import { txt, sky } from './p11sets.js';
const I = (n) => n * IN, { sin, cos, max, min, floor, abs, PI } = Math;
const seat = (x0, x1, y) => { if (globalThis.SEATS) globalThis.SEATS.push([x0, x1, y]); };
const ground = (g, v, y, col) => { g.fillStyle = col; g.fillRect(v.x0 - 10, y, v.x1 - v.x0 + 20, 2400); };
// ---------- ROOF19 ----------
export const ROOF = { edge: FLOOR - I(18), x0: -600, x1: 4200 };
function drawRoof(g, tl, v, so, t) { sky(g, v, -1800, FLOOR - 100, '#5A3A7A', '#F2A65A'); circ(g, 2600, FLOOR - 520, 160, '#FFD98A'); glow(g, 2600, FLOOR - 520, 900, '#FFB060', 0.35);
  for (let x = floor(v.x0 / 700) * 700; x < v.x1 + 700; x += 700) { const h = 260 + ((x * 31) % 200 + 200) % 200; rr(g, x, FLOOR - 200 - h, 520, h, 2); g.fillStyle = '#3A2A4A'; g.fill(); poly(g, [[x - 40, FLOOR - 200 - h], [x + 260, FLOOR - 340 - h], [x + 560, FLOOR - 200 - h]], '#2A1E36'); }
  g.fillStyle = '#7A4A3A'; g.fillRect(v.x0 - 10, ROOF.edge, v.x1 - v.x0 + 20, 3000); for (let y = ROOF.edge + 40; y < v.y1; y += 60) for (let x = floor(v.x0 / 120) * 120 + ((y / 60) % 2) * 60; x < v.x1; x += 120) rr(g, x, y, 112, 52, 6), g.fillStyle = '#8A5A44', g.fill();
  rr(g, v.x0 - 10, ROOF.edge - 10, v.x1 - v.x0 + 20, 22, 6); g.fillStyle = '#5A3A2E'; g.fill(); seat(ROOF.x0, ROOF.x1, ROOF.edge); }
// ---------- MALL19 ----------
export const MALL = { escX0: 900, escX1: 2300, escTop: FLOOR - I(170) };
function drawMall(g, tl, v, so, t) { g.fillStyle = '#E8ECF2'; g.fillRect(v.x0 - 10, v.y0 - 10, v.x1 - v.x0 + 20, FLOOR - v.y0 + 10); const C = ['#E8473B', '#2E6FD8', '#2BA84A', '#B35AD8'];
  for (let k = -1; k < 6; k++) { const x = k * 900; rr(g, x, FLOOR - I(120), 700, I(100), 6); g.fillStyle = '#F4F6F8'; g.fill(); rr(g, x, FLOOR - I(140), 700, I(18), 6); g.fillStyle = C[(k + 4) % 4]; g.fill(); txt(g, ['SHOES', 'TECH', 'BOOKS', 'GAMES'][(k + 4) % 4], x + 350, FLOOR - I(131), 60, '#FFFFFF', { fit: 600 }); }
  rr(g, v.x0 - 10, MALL.escTop - I(6), v.x1 - v.x0 + 20, I(6), 2); g.fillStyle = '#C9CED6'; g.fill();
  poly(g, [[MALL.escX0, FLOOR], [MALL.escX0 + 200, FLOOR], [MALL.escX1 + 200, MALL.escTop], [MALL.escX1, MALL.escTop]], '#8D939B'); for (let k = 0; k < 14; k++) { const u = ((k / 14) + t * 0.05) % 1; line(g, [[MALL.escX0 + (MALL.escX1 - MALL.escX0) * u, FLOOR - (FLOOR - MALL.escTop) * u], [MALL.escX0 + 200 + (MALL.escX1 - MALL.escX0) * u, FLOOR - (FLOOR - MALL.escTop) * u]], '#5A5E68', 6); }
  line(g, [[MALL.escX0, FLOOR - I(36)], [MALL.escX1, MALL.escTop - I(36)]], '#2E3038', 14); ground(g, v, FLOOR - 2, '#C9CED6'); }
// ---------- items ----------
// the belief RING: 3 rings expand from (x, y) over 1.4 s from tl0 (o.rev: they shrink back in, magenta)
export const ring = (x, y, tl0, o = {}) => (g, tl) => { const d = tl - tl0; if (d < 0 || d > 1.6) return; for (let k = 0; k < 3; k++) { let u = (d - k * 0.18) / 1.2; if (u < 0 || u > 1) continue; if (o.rev) u = 1 - u; const r = 40 + u * (o.r || 700);
  g.save(); g.globalAlpha *= 0.55 * (o.rev ? u : 1 - u) + 0.05; g.lineWidth = 10; g.strokeStyle = o.rev ? '#E85AD8' : '#2BE0D0'; g.beginPath(); g.arc(typeof x === 'function' ? x(tl) : x, y, r, 0, 2 * PI); g.stroke(); g.restore(); } };
export const boxesAt = (x, n = 6) => (g) => { for (let k = 0; k < n; k++) { const bx = x + (k % 3) * I(20), by = FLOOR - floor(k / 3) * I(18); rr(g, bx, by - I(18), I(19), I(18), 4); g.fillStyle = k % 2 ? '#C9A876' : '#B8966A'; g.fill(); rr(g, bx, by - I(10), I(19), I(1.5), 1); g.fillStyle = '#E8D8B0'; g.fill(); } };
export const stepSeat = (x0, x1, y) => () => seat(x0, x1, y);
export const darkWindow = (x, y, w, h, faceAt) => (g, tl, v, t) => { rr(g, x - 14, y - 14, w + 28, h + 28, 6); g.fillStyle = '#C9CED6'; g.fill(); rr(g, x, y, w, h, 4); g.fillStyle = '#141A2C'; g.fill(); if (faceAt) { const [fx, fy, r] = faceAt(tl); g.save(); g.globalAlpha *= 0.35; circ(g, fx, fy, r, '#5A6A84'); circ(g, fx - r * 0.3, fy - r * 0.1, r * 0.18, '#C9D6E4'); circ(g, fx + r * 0.3, fy - r * 0.1, r * 0.18, '#C9D6E4'); g.restore(); } };
Object.assign(WSETS, {
  roof19: { floor: FLOOR, bounds: [-1400, 5200, FLOOR + 500, -1400], anchors: { sun: [2600, FLOOR - 520, 120] }, draw: drawRoof },
  mall19: { floor: FLOOR, bounds: [-1400, 5200, FLOOR + 500, -1000], anchors: { esc: [1600, FLOOR - I(90), 140] }, draw: drawMall },
});
