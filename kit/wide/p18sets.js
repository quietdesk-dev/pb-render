// kit/wide/p18sets.js: p18 (one word over every head) sets, real size. draw(g, tl, view, so, t).
// HALL18 (the contest hall: a bright stage with lights, the big screen (so.screen(g, tl, t) draws on it), the YOUNG BUILDERS banner,
//   the judges' 6 ft table with name cards, rows of audience chairs (marked seats) to the right)
// LOT18 (the school parking lot: the school behind, parking lines; Tanner's white sports car is an item: sportsCar(x))
// ART18 (the art room: easels, paint on the walls, a long table; stools are marked seats)
// Reused: school / campus / bath (p06), kitchen9 / den / home (p09), bus (p10), suburb (p12, Owen's porch at night), board (p14)
import './p09sets.js';
import './p10sets.js';
import './p14sets.js';
import './p06sets.js';
import { rr, circ, ell, poly, line, glow, shade } from '../engine.js';
import { scaleMark } from './people.js';
import { WSETS, FLOOR, IN } from './wsets.js';
import { txt, sky } from './p11sets.js';
const I = (n) => n * IN, { sin, cos, max, min, floor, abs, PI } = Math;
const sm = (g, name, px, x, base) => { g.save(); g.translate(x, base); scaleMark(g, name, px, { base, s0: 1 }); g.restore(); };
const seat = (x0, x1, y) => { if (globalThis.SEATS) globalThis.SEATS.push([x0, x1, y]); };
const ground = (g, v, y, col) => { g.fillStyle = col; g.fillRect(v.x0 - 10, y, v.x1 - v.x0 + 20, 2400); };
// ---------- HALL18 ----------
export const STG = { x0: 300, x1: 3100, top: FLOOR - I(36), scrX0: 900, scrX1: 2500, scrY0: FLOOR - I(196), scrY1: FLOOR - I(96), tableX0: 3500, tableX1: 3500 + I(72), rowsX0: 4600, rowsX1: 7600 };
function drawHall(g, tl, v, so, t) { g.fillStyle = '#1A2040'; g.fillRect(v.x0 - 10, v.y0 - 10, v.x1 - v.x0 + 20, FLOOR - v.y0 + 10);
  for (let x = floor(v.x0 / 700) * 700; x < v.x1 + 700; x += 700) { g.save(); g.globalAlpha *= 0.16; poly(g, [[x, v.y0], [x - 260, FLOOR], [x + 260, FLOOR]], '#FFF4C0'); g.restore(); circ(g, x, FLOOR - I(250), 22, '#FFF4C0'); }
  // the banner, the big screen (its content from so.screen), the stage with steps
  rr(g, STG.scrX0 - 200, FLOOR - I(236), STG.scrX1 - STG.scrX0 + 400, I(28), 6); g.fillStyle = '#E8473B'; g.fill(); txt(g, 'YOUNG BUILDERS', (STG.scrX0 + STG.scrX1) / 2, FLOOR - I(222), 130, '#FFFFFF', { fit: STG.scrX1 - STG.scrX0 + 300 });
  rr(g, STG.scrX0 - 20, STG.scrY0 - 20, STG.scrX1 - STG.scrX0 + 40, STG.scrY1 - STG.scrY0 + 40, 10); g.fillStyle = '#0E1222'; g.fill(); rr(g, STG.scrX0, STG.scrY0, STG.scrX1 - STG.scrX0, STG.scrY1 - STG.scrY0, 6); g.fillStyle = '#2A3A6A'; g.fill();
  if (so.screen) { g.save(); g.beginPath(); g.rect(STG.scrX0, STG.scrY0, STG.scrX1 - STG.scrX0, STG.scrY1 - STG.scrY0); g.clip(); so.screen(g, tl, t); g.restore(); }
  rr(g, STG.x0, STG.top, STG.x1 - STG.x0, FLOOR - STG.top, 4); g.fillStyle = '#3A2A4A'; g.fill(); rr(g, STG.x0, STG.top, STG.x1 - STG.x0, I(3), 3); g.fillStyle = '#C9A882'; g.fill();
  for (let k = 0; k < 3; k++) { rr(g, STG.x1 + k * I(12), STG.top + k * I(12), I(12), FLOOR - STG.top - k * I(12), 2); g.fillStyle = shade('#3A2A4A', 0.1 * k); g.fill(); }
  // the judges' table (6 ft) with name cards (seen from the audience: the judges sit behind it on chairs)
  rr(g, STG.tableX0 - 40, FLOOR - I(30), STG.tableX1 - STG.tableX0 + 80, I(30), 6); g.fillStyle = '#E8ECF2'; g.fill(); sm(g, 'table', I(30), (STG.tableX0 + STG.tableX1) / 2, FLOOR);
  ground(g, v, FLOOR - 2, '#5A4A6A'); }
// a name card on the judges' table
export const nameCard = (x, name) => (g) => { poly(g, [[x - I(5), FLOOR - I(30)], [x + I(5), FLOOR - I(30)], [x + I(4), FLOOR - I(34)], [x - I(4), FLOOR - I(34)]], '#FFFFFF'); txt(g, name, x, FLOOR - I(32), 18, '#16161A', { fit: I(8) }); };
// a big cardboard check (30 in x 72 in), held by two people (an item at x, its top at y)
export const bigCheck = (x, y, o = {}) => (g) => { rr(g, x - I(36), y, I(72), I(30), 10); g.fillStyle = '#FFFDF4'; g.fill(); g.lineWidth = 8; g.strokeStyle = '#2E6FD8'; g.stroke(); txt(g, o.who || 'QUIZZY', x - I(14), y + I(10), 54, '#16161A', { fit: I(36) }); txt(g, '$5,000', x + I(18), y + I(18), 90, '#2BA84A', { fit: I(30) }); txt(g, '2ND PLACE', x - I(14), y + I(22), 40, '#5A5E68', { fit: I(30) }); };
// ---------- LOT18 ----------
export const LT18 = { schoolX0: -400, schoolX1: 4200, carX: 2400 };
function drawLot18(g, tl, v, so, t) { sky(g, v, -1600, FLOOR - 200, '#7FB0E8', '#D8E8F4'); rr(g, LT18.schoolX0, FLOOR - I(200), LT18.schoolX1 - LT18.schoolX0, I(200) - I(40), 4); g.fillStyle = '#C97A5A'; g.fill();
  for (let x = LT18.schoolX0 + 120; x < LT18.schoolX1 - 200; x += 360) for (const y of [FLOOR - I(180), FLOOR - I(120)]) { rr(g, x, y, 220, I(34), 4); g.fillStyle = '#9FC8E8'; g.fill(); }
  txt(g, 'LINCOLN HIGH', (LT18.schoolX0 + LT18.schoolX1) / 2, FLOOR - I(196) + 60, 90, '#FFFFFF', { fit: 1400 });
  g.fillStyle = '#5A5E68'; g.fillRect(v.x0 - 10, FLOOR - I(40), v.x1 - v.x0 + 20, 3000); for (let x = floor(v.x0 / I(110)) * I(110); x < v.x1; x += I(110)) line(g, [[x, FLOOR - I(36)], [x - 120, FLOOR + 260]], '#F4F4F4', 8); }
// Tanner's white sports car (no badge): low, 48 in tall, 180 in long; f = facing
export const sportsCar = (xAt, o = {}) => (g, tl) => { const x = typeof xAt === 'function' ? xAt(tl) : xAt, y = o.y ?? FLOOR + 40, L = I(180), H = I(48), f = o.f || 1; g.save(); g.translate(x, y); g.scale(f, 1);
  if (o.open) { poly(g, [[-L / 2, -I(10)], [-L / 2, -I(28)], [L / 2, -I(26)], [L / 2, -I(10)]], o.col || '#F4F6F8'); line(g, [[L * 0.12, -I(28)], [L * 0.2, -I(40)]], 'rgba(40,50,70,0.85)', 8); }
  else { poly(g, [[-L / 2, -I(10)], [-L / 2, -I(28)], [-L * 0.25, -I(32)], [-L * 0.08, -H], [L * 0.18, -H], [L * 0.34, -I(30)], [L / 2, -I(24)], [L / 2, -I(10)]], o.col || '#F4F6F8'); poly(g, [[-L * 0.05, -H + 10], [L * 0.16, -H + 10], [L * 0.28, -I(31)], [-L * 0.2, -I(31)]], 'rgba(40,50,70,0.85)'); }
  line(g, [[-L / 2 + 20, -I(18)], [L / 2 - 20, -I(18)]], '#C9CED6', 6); for (const wx of [-L * 0.3, L * 0.32]) { circ(g, wx, -I(12), I(12), '#16161A'); circ(g, wx, -I(12), I(7), '#C9CED6'); } rr(g, L / 2 - 20, -I(24), 22, 14, 4); g.fillStyle = '#FFF4A0'; g.fill(); g.restore(); if (o.open && globalThis.CABIN) globalThis.CABIN.push([x - L / 2, y - I(70), x + L / 2, y, x - L * 0.3, x + L * 0.2]); };
// ---------- ART18 ----------
export const ART = { tableX0: 900, tableX1: 2500, easelX: [400, 2900, 3400] };
function drawArt(g, tl, v, so, t) { g.fillStyle = '#F2EAD8'; g.fillRect(v.x0 - 10, v.y0 - 10, v.x1 - v.x0 + 20, FLOOR - v.y0 + 10); const C = ['#E8473B', '#2E6FD8', '#F7C626', '#2BA84A', '#B35AD8'];
  for (let k = 0; k < 14; k++) { const x = 200 + ((k * 397) % 3400), y = FLOOR - I(60) - ((k * 131) % I(50)); ell(g, x, y, 60 + (k % 3) * 30, 40 + (k % 2) * 20, k, C[k % 5]); }
  for (const x of ART.easelX) { line(g, [[x, FLOOR], [x + 60, FLOOR - I(64)]], '#8A6A44', 10); line(g, [[x + 120, FLOOR], [x + 60, FLOOR - I(64)]], '#8A6A44', 10); rr(g, x - 10, FLOOR - I(62), 140, I(26), 4); g.fillStyle = '#FFFFFF'; g.fill(); ell(g, x + 60, FLOOR - I(50), 40, 30, 0, C[(x / 100) % 5 | 0]); }
  ground(g, v, FLOOR - 2, '#B8A88A');
  rr(g, ART.tableX0, FLOOR - I(30), ART.tableX1 - ART.tableX0, I(2), 4); g.fillStyle = '#C9A876'; g.fill(); for (const lx of [ART.tableX0 + 40, ART.tableX1 - 80]) { rr(g, lx, FLOOR - I(28), I(3), I(28), 3); g.fillStyle = '#8A6A44'; g.fill(); }
  for (let k = 0; k < 6; k++) circ(g, ART.tableX0 + 200 + k * 180, FLOOR - I(31), 14, C[k % 5]); }
// the yellow school bus (side view, 10.5 ft): big windows at seat height; CABIN registered (seated riders show their whole faces in the windows)
export const BUSW = { L: I(420), H: I(126), winY0: I(86), winY1: I(54) };
export const schoolBus = (xAt, o = {}) => (g, tl) => { const x = typeof xAt === 'function' ? xAt(tl) : xAt, y = o.y ?? FLOOR + 60, { L, H } = BUSW, bob = o.bob ? 2 * sin(tl * 8) : 0; g.save(); g.translate(x, y + bob);
  const P = new Path2D(); P.roundRect(0, -H, L, H - I(14), 30); const Wn = new Path2D(); for (let k = 0; k < 7; k++) Wn.rect(I(40) + k * I(50), -BUSW.winY0, I(40), BUSW.winY0 - BUSW.winY1); const B = new Path2D(); B.addPath(P); B.addPath(Wn); g.fillStyle = o.col || '#F7C626'; g.fill(B, 'evenodd');
  g.save(); g.fillStyle = 'rgba(190,215,240,0.06)'; g.fill(Wn); g.restore(); line(g, [[0, -I(44)], [L, -I(44)]], '#16161A', 8); line(g, [[0, -I(30)], [L, -I(30)]], '#16161A', 8); txt(g, o.text ?? 'SCHOOL BUS', L * 0.5, -I(37), 60, o.textCol || '#16161A', { fit: L * 0.4 });
  for (const wx of [L * 0.16, L * 0.8]) { circ(g, wx, -I(14), I(18), '#1E1E22'); circ(g, wx, -I(14), I(8), '#8D939B'); } g.restore(); if (globalThis.CABIN) globalThis.CABIN.push([x, y - H, x + L, y, x + I(40), x + I(390)]); sm(g, 'schoolBus', H, x, y); };
Object.assign(WSETS, {
  hall18: { floor: FLOOR, bounds: [-1200, 9000, FLOOR + 600, -1800], anchors: { screen: [(STG.scrX0 + STG.scrX1) / 2, (STG.scrY0 + STG.scrY1) / 2, 160] }, story: [[STG.scrX0 - 20, STG.scrY0 - 20, STG.scrX1 + 20, STG.scrY1 + 20]], storyFrom: 999, draw: drawHall },
  lot18: { floor: FLOOR, bounds: [-1600, 7600, FLOOR + 600, -1400], anchors: { school: [1900, FLOOR - I(160), 160] }, draw: drawLot18 },
  art18: { floor: FLOOR, bounds: [-600, 4200, FLOOR + 500, -800], anchors: { easel: [ART.easelX[1] + 60, FLOOR - I(50), 100] }, draw: drawArt },
});
