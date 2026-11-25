// kit/wide/p16sets.js: p16 (real life had a save and load button) sets, real size, Minneapolis in winter. draw(g, tl, view, so, t).
// CORNER (a snowy four-way corner: the near sidewalk + curb (you), the crosswalk, the concrete traffic island with a 3 ft snow pile in the
//   far lane (one step from Ben), the long snowbank down the block (where the truck stops), apartment blocks, street lights;
//   so.night (5:30 dark, the street lights on, ice shining), so.busStop (the bus-stop sign + a snowbank), so.curbLot (the school bus loop))
// items: boxTruck (11 ft x 24 ft, the cabin registers for CAR-CABIN, o.locked wheels, headlights), hoop (the gym hoop), menuCard (the floating game menu)
import './p15sets.js';
import { rr, circ, ell, poly, line, glow, rng, shade } from '../engine.js';
import { scaleMark } from './people.js';
import { WSETS, FLOOR, IN } from './wsets.js';
import { KEYS, keyBox, txt, sky, clouds } from './p11sets.js';
import { snow } from './p14sets.js';
const I = (n) => n * IN, { sin, cos, max, min, floor, abs, PI } = Math;
const sm = (g, name, px, x, base) => { g.save(); g.translate(x, base); scaleMark(g, name, px, { base, s0: 1 }); g.restore(); };
export const CRN = { curbX: 1200, islandX: 2650, benX: 2350, bankX0: 6400, bankX1: 9200, lightX: [400, 3200, 6000], cross0: 1300, cross1: 3600, near: FLOOR, street: FLOOR + 160, far: FLOOR + 40 };
function drawCorner(g, tl, v, so, t) { const night = so.night;
  sky(g, v, -2800, FLOOR - 300, night ? '#0A1030' : '#9FB4CC', night ? '#1E2850' : '#E4ECF4'); if (!night) clouds(g, v, t, -1100, 0.08);
  const r = rng(12); for (let b = -2; b < 9; b++) { const x0 = b * 1300, h = I(300 + (b * 37 % 3) * 60); rr(g, x0, FLOOR - 160 - h, 1200, h, 0); g.fillStyle = night ? shade('#4A4E66', -0.4) : ['#8A7A6E', '#9A8A7A', '#7A6E66'][(b + 3) % 3]; g.fill();
    for (let k = 0; k < 4; k++) for (let j = 0; j < Math.floor(h / 360); j++) { const lit = night ? r() > 0.45 : false; rr(g, x0 + 100 + k * 270, FLOOR - 160 - h + 120 + j * 360, 160, 200, 4); g.fillStyle = lit ? '#FFD98A' : night ? '#20263A' : '#BFD4E8'; g.fill(); } }
  // the far sidewalk + snow, the street (the crosswalk stripes), the near sidewalk + curb
  rr(g, v.x0 - 10, FLOOR - 170, v.x1 - v.x0 + 20, 120, 0); g.fillStyle = night ? '#C9D0DE' : '#F4F7FB'; g.fill(); rr(g, v.x0 - 10, FLOOR - 50, v.x1 - v.x0 + 20, 420, 0); g.fillStyle = night ? '#2E3240' : '#7A808C'; g.fill();
  if (night) for (let k = 0; k < 6; k++) { g.save(); g.globalAlpha = 0.25; ell(g, 800 + k * 1500, FLOOR + 140, 300, 30, 0, '#DCE8FF'); g.restore(); }
  for (let x = CRN.cross0; x < CRN.cross1; x += 180) { poly(g, [[x, FLOOR - 50], [x + 90, FLOOR - 50], [x + 30, FLOOR + 370], [x - 60, FLOOR + 370]], night ? 'rgba(220,226,236,0.55)' : 'rgba(255,255,255,0.85)'); }
  // the traffic island in the far lane: a 6-inch concrete curb + a 3 ft snow pile
  const ix = CRN.islandX; rr(g, ix - I(30), CRN.far - I(6), I(60), I(6), 4); g.fillStyle = '#B9BEC6'; g.fill(); { const b = CRN.far - I(6), w = I(28), h = I(17); g.save(); g.beginPath(); g.moveTo(ix - w, b); g.quadraticCurveTo(ix - w * 0.95, b - h * 0.6, ix - w * 0.5, b - h * 0.8); g.quadraticCurveTo(ix - w * 0.2, b - h * 1.12, ix + w * 0.12, b - h * 0.95); g.quadraticCurveTo(ix + w * 0.5, b - h * 1.02, ix + w * 0.72, b - h * 0.55); g.quadraticCurveTo(ix + w * 0.95, b - h * 0.3, ix + w, b); g.closePath(); g.fillStyle = night ? '#D6DCE8' : '#F4F7FB'; g.fill(); g.clip();
    g.fillStyle = night ? '#A9B3C6' : '#C9D3E2'; g.fillRect(ix - w, b - h * 0.32, 2 * w, h * 0.32); g.fillStyle = night ? '#8C95A6' : '#A7B0BE'; for (const [dx, dy, r] of [[-0.55, 0.18, 9], [-0.1, 0.12, 7], [0.35, 0.2, 10], [0.6, 0.1, 6]]) { g.beginPath(); g.arc(ix + dx * w, b - dy * h, r, 0, 2 * Math.PI); g.fill(); } g.restore(); g.lineWidth = 5; g.strokeStyle = night ? '#7E879A' : '#9AA4B4'; g.beginPath(); g.moveTo(ix - w, b); g.quadraticCurveTo(ix - w * 0.95, b - h * 0.6, ix - w * 0.5, b - h * 0.8); g.quadraticCurveTo(ix - w * 0.2, b - h * 1.12, ix + w * 0.12, b - h * 0.95); g.quadraticCurveTo(ix + w * 0.5, b - h * 1.02, ix + w * 0.72, b - h * 0.55); g.quadraticCurveTo(ix + w * 0.95, b - h * 0.3, ix + w, b); g.stroke(); } sm(g, 'island', I(6), ix, CRN.far);
  // the long snowbank down the block (where the truck stops)
  ell(g, (CRN.bankX0 + CRN.bankX1) / 2, FLOOR - 40, (CRN.bankX1 - CRN.bankX0) / 2, I(30), 0, night ? '#C6CEDC' : '#F4F7FB');
  rr(g, v.x0 - 10, FLOOR + 370, v.x1 - v.x0 + 20, 60, 0); g.fillStyle = '#B9BEC6'; g.fill(); rr(g, v.x0 - 10, FLOOR + 430, v.x1 - v.x0 + 20, 1600, 0); g.fillStyle = night ? '#BCC4D2' : '#E4EAF2'; g.fill();
  for (const lx of CRN.lightX) { line(g, [[lx, FLOOR + 400], [lx, FLOOR - I(150)]], '#2E3038', 14); line(g, [[lx, FLOOR - I(150)], [lx + 200, FLOOR - I(150)]], '#2E3038', 10); circ(g, lx + 200, FLOOR - I(146), 24, night ? '#FFF4C0' : '#C9CED6'); if (night) glow(g, lx + 200, FLOOR - I(146), 700, '#FFF4C0', 0.3); }
  if (so.busStop) { const bx = 600; line(g, [[bx, FLOOR + 400], [bx, FLOOR + 400 - I(96)]], '#5A606C', 10); rr(g, bx - 80, FLOOR + 400 - I(96), 160, 220, 8); g.fillStyle = '#2E6FD8'; g.fill(); txt(g, 'BUS', bx, FLOOR + 400 - I(96) + 110, 50, '#FFFFFF', { fit: 140 }); keyBox(g, bx - 80, FLOOR + 400 - I(96), bx + 80, FLOOR + 400 - I(96) + 220, 'the bus-stop sign', 'bg'); }
  if (so.snowing || night) snow(g, v, t, night ? 90 : 60, 0.7); }
// the box truck: 11 ft tall x 24 ft (the cab on the right, facing -1 = coming from the right); o.lock = locked wheels (no spin), o.lights
export const boxTruck = (xAt, o = {}) => (g, tl, v, t) => { const x = typeof xAt === 'function' ? xAt(tl) : xAt, y = o.y ?? CRN.street + 120, L = I(288), H = I(132), f = o.f ?? -1, cabW = I(80);
  g.save(); g.translate(x + L / 2, y); g.scale(f < 0 ? -1 : 1, 1); g.translate(-L / 2, 0); rr(g, 0, -H, L - cabW, H - 50, 6); g.fillStyle = o.col || '#E4E0D6'; g.fill();
  const P = new Path2D(); P.moveTo(L - cabW, -50); P.lineTo(L - cabW, -H * 0.78); P.lineTo(L - cabW * 0.35, -H * 0.78); P.lineTo(L, -H * 0.42); P.lineTo(L, -50); P.closePath(); const Wn = new Path2D(); Wn.moveTo(L - cabW + 30, -H * 0.74); Wn.lineTo(L - cabW * 0.4, -H * 0.74); Wn.lineTo(L - 30, -H * 0.46); Wn.lineTo(L - cabW + 30, -H * 0.46); Wn.closePath();
  const B = new Path2D(); B.addPath(P); B.addPath(Wn); g.fillStyle = '#3A5A8C'; g.fill(B, 'evenodd'); g.fillStyle = 'rgba(190,215,240,0.1)'; g.fill(Wn);
  for (const wx of [I(40), L - cabW * 0.5, L - cabW - I(40)]) { circ(g, wx, -40, 58, '#1E1E22'); circ(g, wx, -40, 24, '#8D939B'); if (!o.lock) line(g, [[wx - 22 * cos(t * 14), -40 - 22 * sin(t * 14)], [wx + 22 * cos(t * 14), -40 + 22 * sin(t * 14)]], '#5A5E68', 5); }
  rr(g, L - 26, -H * 0.36, 26, 30, 4); g.fillStyle = '#FFF4A0'; g.fill(); g.restore();
  txt(g, o.label || 'NORTH STAR MOVING', (f < 0 ? x + cabW : x) + (L - cabW) / 2, y - H * 0.55, 80, '#2E6FD8', { fit: L - cabW - 120 }); if (o.lights) glow(g, f < 0 ? x - 200 : x + L + 200, y - H * 0.34, 700, '#FFF4C0', 0.4);
  if (globalThis.CABIN) { const c0 = f < 0 ? x : x + L - cabW; globalThis.CABIN.push([c0, y - H * 0.78, c0 + cabW, y, f < 0 ? x + cabW * 0.4 : x + L - cabW + 30, f < 0 ? x + cabW - 30 : x + L - cabW * 0.4]); } scaleMark(g, 'boxTruck', H, { base: y, s0: 1 }); };
export const hoop = (x) => (g) => { line(g, [[x, FLOOR], [x, FLOOR - I(140)]], '#5A606C', 20); rr(g, x - 20, FLOOR - I(150), 260, 200, 8); g.fillStyle = '#F4F4F4'; g.fill(); line(g, [[x + 120, FLOOR - I(120)], [x + 260, FLOOR - I(120)]], '#E8762B', 8); };
// the floating game menu (a drawn card in the world, only YOU see it): lines = ['SAVE', 'LOAD', ...]
export const menuCard = (x, y, lines, a = 1) => (g) => { g.save(); g.globalAlpha = a; rr(g, x - 260, y - 70 - (lines.length - 2) * 60, 520, 140 + (lines.length - 2) * 120, 26); g.fillStyle = 'rgba(14,18,38,0.82)'; g.fill(); lines.forEach((s, i) => txt(g, s, x, y - 30 - (lines.length - 2) * 60 + i * 120 * 0.6 + i * 10, 64, i >= 2 ? '#2BE0D0' : '#FFFFFF', { fit: 440 })); g.restore(); };
Object.assign(WSETS, {
  corner: { floor: FLOOR, bounds: [-2600, 11200, FLOOR + 900, -2800], anchors: { island: [CRN.islandX, CRN.far - I(12), 160], ben: [CRN.benX, FLOOR - 100, 160] }, draw: drawCorner },
});
export { KEYS };
