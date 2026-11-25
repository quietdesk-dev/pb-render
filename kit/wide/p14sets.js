// kit/wide/p14sets.js: p14 (the last two people) sets, real size, snow everywhere. draw(g, tl, view, so, t).
// TOWN (Main Street in snow: brick shops, the school steps, the bench, the far ridge with the mine tower; so.night / so.lights 0-1 / so.lit = one window x)
// HILL (the town from the hill: lights block by block, so.off(tl) 0-1 = share dark; so.valley = the far valley; so.stars)
// SHELTER (two floors down: the steel door, shelves, barrels, the fallout sign, the bulb; so.flick = tl of the flicker) | COACH office at SHE.officeX
// STORE (grocery aisle + the freezer ledge | the furniture store: the giant bed at STO.bedX)
// LOT (the car lot: the sales office with the key board, pickups are items)
// MINE (the headframe tower + wheel, the shaft house: gate, landing, dent, white line, bell rope; the hoist room: levers, depth dial, bell,
//   the "3 = UP · 1 = STOP" sign; the fan shed: the orange generator, the wall phone; the green diesel generator + fuel gauge)
// STOP (the truck stop: canopy, four pumps, the open panel) | MROAD (the mountain road: pines, two tire tracks, the ditch, the climb)
// BOARD (a drawn cutaway: so.draw(g, tl, t), nobody on screen on purpose)
import './p12sets.js';
import { rr, circ, ell, poly, line, glow, rng, shade } from '../engine.js';
import { scaleMark } from './people.js';
import { WSETS, FLOOR, IN } from './wsets.js';
import { KEYS, keyBox, txt, sky, clouds } from './p11sets.js';
const I = (n) => n * IN, { sin, cos, max, min, floor, abs, PI } = Math;
const sm = (g, name, px, x, base) => { g.save(); g.translate(x, base); scaleMark(g, name, px, { base, s0: 1 }); g.restore(); };
// ---------- shared bits ----------
export function snow(g, v, t, n = 140, a = 0.85, seed = 7) { const r = rng(seed), W = v.x1 - v.x0, H = v.y1 - v.y0; g.save(); g.globalAlpha = a; g.fillStyle = '#FFFFFF';
  for (let i = 0; i < n; i++) { const sp = 60 + r() * 90, x = v.x0 + ((r() * W + 40 * sin(t * 0.9 + i) + t * 30) % W + W) % W, y = v.y0 + ((r() * H + t * sp) % H); g.beginPath(); g.arc(x, y, 3 + r() * 5, 0, 2 * PI); g.fill(); } g.restore(); }
export const snowFore = (n = 90, a = 0.9) => (g, tl, v, t) => snow(g, v, t, n, a, 11);
const ground = (g, v, y, col = '#F4F7FB') => { g.fillStyle = col; g.fillRect(v.x0 - 10, y, v.x1 - v.x0 + 20, 2400); };
const pine = (g, x, base, h, col = '#24402F', snowy = true) => { poly(g, [[x, base - h], [x - h * 0.28, base - h * 0.1], [x + h * 0.28, base - h * 0.1]], col); rr(g, x - h * 0.03, base - h * 0.1, h * 0.06, h * 0.1, 2); g.fillStyle = '#4A3424'; g.fill();
  if (snowy) poly(g, [[x, base - h], [x - h * 0.1, base - h * 0.7], [x + h * 0.1, base - h * 0.7]], '#F4F7FB'); };
const stars = (g, v, t, n = 120) => { const r = rng(5); for (let i = 0; i < n; i++) circ(g, v.x0 + r() * (v.x1 - v.x0), v.y0 + r() * (FLOOR - 400 - v.y0), r() * 2 + 1, `rgba(255,255,255,${0.35 + 0.5 * abs(sin(t * 1.7 + i))})`); };
const steam = (g, x, y, t, k = 1) => { g.save(); for (let i = 0; i < 3; i++) { const u = ((t * 0.6 + i / 3) % 1); g.globalAlpha = 0.45 * (1 - u); circ(g, x + 10 * sin(t * 2 + i) * k, y - u * 90 * k, (8 + u * 18) * k, '#FFFFFF'); } g.restore(); };
// ---------- TOWN: Main Street ----------
export const TWN = { schoolX: 3200, stepsX: 4300, benchX: 1100, shop: [-3000, -1500, 0, 1500, 5600, 7100, 8600], tower: [9000, FLOOR - 900], street: FLOOR + 200 };
function towerFar(g, x, y, k = 1) { line(g, [[x - 60 * k, y], [x, y - 260 * k], [x + 60 * k, y]], '#2E3038', 6 * k); line(g, [[x - 40 * k, y - 90 * k], [x + 40 * k, y - 90 * k]], '#2E3038', 4 * k); circ(g, x, y - 260 * k, 22 * k, '#2E3038'); }
function shopRow(g, so, t) { const night = so.night, r = rng(9); for (const [k, x0] of TWN.shop.entries()) { const w = 1400, h = I(264), col = ['#9A4A3A', '#7A5A44', '#A0643C', '#8A3E36', '#6E5A4A'][k % 5]; rr(g, x0, FLOOR - h, w, h, 0); g.fillStyle = night ? shade(col, -0.55) : col; g.fill();
    rr(g, x0 - 20, FLOOR - h - 30, w + 40, 40, 4); g.fillStyle = night ? '#2A2A30' : '#F4F7FB'; g.fill();
    for (let j = 0; j < 4; j++) { const wx = x0 + 120 + j * 320, lit = so.lit != null ? abs(wx - so.lit) < 200 : !night && (so.lights ?? 1) > r(); rr(g, wx, FLOOR - h + 200, 200, 300, 4); g.fillStyle = lit ? (night ? '#FFD98A' : '#BFE3FF') : '#1E2230'; g.fill(); if (lit && night) glow(g, wx + 100, FLOOR - h + 350, 260, '#FFD98A', 0.35); }
    rr(g, x0 + 100, FLOOR - I(96), w - 200, I(84), 6); g.fillStyle = night ? '#1E2230' : '#CFE6F5'; g.fill(); rr(g, x0 + 80, FLOOR - I(110), w - 160, I(14), 4); g.fillStyle = ['#E8473B', '#2BA84A', '#2E6FD8', '#F7C626', '#8A5AC8'][k % 5]; g.fill(); } }
function drawTown(g, tl, v, so, t) { const night = so.night; sky(g, v, -2600, FLOOR - 300, night ? '#060B24' : '#7FB8EA', night ? '#1A2450' : '#E4F1FB'); if (night) stars(g, v, t); else clouds(g, v, t, -900, 0.1);
  poly(g, [[v.x0 - 10, FLOOR - 500], [-2000, FLOOR - 1100], [2500, FLOOR - 700], [6500, FLOOR - 1250], [11000, FLOOR - 800], [v.x1 + 10, FLOOR - 700], [v.x1 + 10, FLOOR], [v.x0 - 10, FLOOR]], night ? '#1A2238' : '#C9D9E8');
  for (let x = floor(v.x0 / 500) * 500; x < v.x1 + 500; x += 500) pine(g, x + 120 * sin(x), FLOOR - 640 - 140 * sin(x * 0.01), 380, night ? '#16241C' : '#2E4A38');
  towerFar(g, TWN.tower[0], TWN.tower[1], 1.2); shopRow(g, so, t);
  const sx = TWN.schoolX, sh = I(300); rr(g, sx, FLOOR - sh, 2200, sh, 0); g.fillStyle = night ? '#3A3040' : '#C9A882'; g.fill(); for (let j = 0; j < 5; j++) { rr(g, sx + 140 + j * 400, FLOOR - sh + 260, 220, 340, 4); g.fillStyle = night ? '#1E2230' : '#BFE3FF'; g.fill(); }
  rr(g, sx + 820, FLOOR - I(96) - I(21), 560, I(96), 6); g.fillStyle = '#5A3A2A'; g.fill(); for (let s = 0; s < 3; s++) { rr(g, TWN.stepsX - 300 + s * 0, FLOOR - I(7) * (s + 1), 1000 - s * 120, I(7), 2); g.fillStyle = '#B9BEC6'; g.fill(); }
  txt(g, 'HIGH SCHOOL', sx + 1100, FLOOR - sh + 120, 70, night ? '#8A8A9A' : '#F4F4F4', { fit: 1000 });
  ground(g, v, FLOOR - 4, night ? '#C9D0DE' : '#F4F7FB'); rr(g, v.x0 - 10, FLOOR + 60, v.x1 - v.x0 + 20, 260, 0); g.fillStyle = night ? '#3A3E4A' : '#9AA0AA'; g.fill();
  for (let x = floor(v.x0 / 600) * 600; x < v.x1 + 600; x += 600) { rr(g, x, FLOOR + 180, 200, 16, 4); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fill(); }
  const bx = TWN.benchX; globalThis.SEATS && globalThis.SEATS.push([bx, bx + I(60), FLOOR - I(18)]); rr(g, bx, FLOOR - I(18), I(60), 18, 4); g.fillStyle = '#5A3A2A'; g.fill(); rr(g, bx, FLOOR - I(34), I(60), 14, 4); g.fill(); for (const lx of [bx + 30, bx + I(60) - 30]) { rr(g, lx - 6, FLOOR - I(18), 12, I(18), 2); g.fillStyle = '#2E3038'; g.fill(); } sm(g, 'bench', I(18), bx, FLOOR);
  if (!so.noCup) { rr(g, bx + 200, FLOOR - I(18) - I(6), I(3), I(6), 4); g.fillStyle = '#F4F4F4'; g.fill(); steam(g, bx + 212, FLOOR - I(18) - I(6) - 10, t, 0.6); }
  if (so.snowing) snow(g, v, t, 120, 0.8); }
// ---------- HILL: the town from the hill ----------
function drawHill(g, tl, v, so, t) { const off = so.off ? so.off(tl) : 0, dark = off > 0.5; sky(g, v, -1600, FLOOR, '#060B24', dark ? '#0E1430' : '#3A3A6A'); stars(g, v, t, so.stars ? 200 : 60);
  if (so.valley) { for (let i = 0; i < 40; i++) { const x = -1600 + i * 120, on = (i % 7) / 7 > (so.valleyOff ? so.valleyOff(tl) : 0); if (on) circ(g, x, FLOOR - 470 + (i % 3) * 8, 5, '#FFD98A'); } }
  poly(g, [[v.x0 - 10, FLOOR - 420], [-800, FLOOR - 520], [600, FLOOR - 430], [2400, FLOOR - 560], [v.x1 + 10, FLOOR - 450], [v.x1 + 10, FLOOR + 900], [v.x0 - 10, FLOOR + 900]], '#141A2C');
  const r = rng(4); for (let b = 0; b < 8; b++) { const bx0 = -1200 + b * 420, lit = (b / 8) >= off; for (let k = 0; k < 14; k++) { const x = bx0 + r() * 380, y = FLOOR - 300 + r() * 260; rr(g, x, y, 18, 14, 2); g.fillStyle = lit ? '#FFD98A' : '#20263A'; g.fill(); if (lit && k % 4 === 0) glow(g, x + 9, y + 7, 60, '#FFD98A', 0.25); } }
  if (so.one) { rr(g, so.one[0], so.one[1], 22, 18, 2); g.fillStyle = '#FFD98A'; g.fill(); glow(g, so.one[0] + 11, so.one[1] + 9, 160, '#FFD98A', 0.5); }
  ground(g, v, FLOOR + 60, '#E4EAF2'); for (let x = -1800; x < 3600; x += 700) pine(g, x, FLOOR + 80, 520, '#16241C'); }
// ---------- SHELTER + the coach's office ----------
export const SHE = { doorX: 300, shelfX0: 900, signX: 2300, bulbX: 1700, crateX: 2700, officeX: 5200 };
function drawShelter(g, tl, v, so, t) { const fk = so.flick != null && tl > so.flick && tl < so.flick + 0.6 ? sin(PI * (tl - so.flick) / 0.6) : 0, flick = fk > 0.5;   // boss (p14 v1): one smooth dip, not a 1-frame strobe (4 HARD CUTS at 113 s)
  g.fillStyle = '#7A7E86'; g.fillRect(v.x0 - 10, -2000, v.x1 - v.x0 + 20, FLOOR + 2000); for (let y = FLOOR - 200; y > -1600; y -= 200) line(g, [[v.x0, y], [Math.min(v.x1, 4200), y]], 'rgba(0,0,0,0.12)', 3);
  rr(g, SHE.doorX, FLOOR - I(84), I(40), I(84), 4); g.fillStyle = '#4A5058'; g.fill(); for (const y of [FLOOR - I(70), FLOOR - I(20)]) { rr(g, SHE.doorX + 20, y, I(40) - 40, 24, 4); g.fillStyle = '#2E3238'; g.fill(); } circ(g, SHE.doorX + I(34), FLOOR - I(42), 14, '#C9CED6'); sm(g, 'door', I(84), SHE.doorX + I(20), FLOOR);
  for (let s = 0; s < 3; s++) { const sx = SHE.shelfX0 + s * 420; rr(g, sx, FLOOR - I(72), 18, I(72), 2); g.fillStyle = '#5A5E66'; g.fill(); rr(g, sx + 340, FLOOR - I(72), 18, I(72), 2); g.fill();
    for (let k = 0; k < 4; k++) { const y = FLOOR - I(16) - k * I(18); rr(g, sx, y, 358, 12, 2); g.fillStyle = '#5A5E66'; g.fill(); for (let j = 0; j < 3; j++) { rr(g, sx + 20 + j * 110, y - 100, 90, 100, 6); g.fillStyle = k % 2 ? '#3A6A8A' : '#B9A27A'; g.fill(); txt(g, k % 2 ? 'WATER' : 'CRACKERS', sx + 65 + j * 110, y - 50, 16, '#F4F4F4', { fit: 80 }); } } }
  const fx = SHE.signX, fy = FLOOR - I(76); rr(g, fx, fy, I(20), I(14), 4); g.fillStyle = '#F7C626'; g.fill(); circ(g, fx + I(10), fy + I(5), 34, '#16161A'); for (let k = 0; k < 3; k++) { g.save(); g.translate(fx + I(10), fy + I(5)); g.rotate(k * 2 * PI / 3 - PI / 2); poly(g, [[0, 0], [-22, -30], [22, -30]], '#F7C626'); g.restore(); } circ(g, fx + I(10), fy + I(5), 10, '#F7C626');
  txt(g, 'FALLOUT SHELTER', fx + I(10), fy + I(11), 22, '#16161A', { fit: I(20) - 16 }); keyBox(g, fx, fy, fx + I(20), fy + I(14), 'the fallout sign', 'story');
  for (let k = 0; k < 2; k++) { globalThis.SEATS && globalThis.SEATS.push([SHE.crateX + k * 500, SHE.crateX + k * 500 + I(36), FLOOR - I(30)]); rr(g, SHE.crateX + k * 500, FLOOR - I(30), I(36), I(30), 4); g.fillStyle = '#8A6A44'; g.fill(); }
  line(g, [[SHE.bulbX, -600], [SHE.bulbX, FLOOR - I(90)]], '#16161A', 4); circ(g, SHE.bulbX, FLOOR - I(90) + 20, 22, flick ? '#3A3A30' : '#FFF4C0'); if (!flick) glow(g, SHE.bulbX, FLOOR - I(90) + 20, 700, '#FFF4C0', 0.25);
  if (fk > 0) { g.save(); g.globalAlpha = 0.45 * fk; g.fillStyle = '#000'; g.fillRect(v.x0 - 10, v.y0 - 10, v.x1 - v.x0 + 20, v.y1 - v.y0 + 20); g.restore(); }
  for (let s = 0; s < 6; s++) { rr(g, 3800 + s * 60, FLOOR - I(7) * (s + 1), 600 - s * 60, I(7), 0); g.fillStyle = '#9A9EA6'; g.fill(); }
  // the coach's office (a separate room further right)
  const ox = SHE.officeX; g.fillStyle = '#D8CFB8'; g.fillRect(ox - 600, -2000, 3000, FLOOR + 2000); rr(g, ox - 500, FLOOR - I(80), I(36), I(80), 2); g.fillStyle = '#8A6A44'; g.fill();
  rr(g, ox + 300, FLOOR - I(30), I(60), I(30), 6); g.fillStyle = '#6E4A2E'; g.fill(); rr(g, ox + 280, FLOOR - I(30) - 14, I(60) + 40, 18, 4); g.fillStyle = '#8A5E3A'; g.fill(); sm(g, 'desk', I(30), ox + 300 + I(30), FLOOR);
  rr(g, ox + 500, FLOOR - I(30) - 14 - I(4), I(3), I(4), 4); g.fillStyle = '#F4F4F4'; g.fill(); txt(g, 'COACH', ox + 512, FLOOR - I(30) - 14 - I(2), 10, '#E8473B', { fit: I(3) - 4 }); steam(g, ox + 512, FLOOR - I(30) - 14 - I(4), t, 0.5);
  for (let k = 0; k < 3; k++) circ(g, ox + 700 + k * 22, FLOOR - I(30) - 18, 9, '#C9B06A');
  rr(g, ox + 1100, FLOOR - I(36), I(18), I(18), 6); g.fillStyle = '#2E3038'; g.fill(); rr(g, ox + 1100 + I(16), FLOOR - I(36) - I(18), 18, I(18) + 20, 4); g.fill();
  line(g, [[ox + 1700, FLOOR - I(66)], [ox + 1700, FLOOR - I(56)]], '#5A5E66', 4); circ(g, ox + 1700, FLOOR - I(54), 18, '#C9CED6'); }
// ---------- STORE: grocery (the freezer ledge) | furniture (the giant bed) ----------
export const STO = { freezerX0: 1200, freezerX1: 2800, bedX: 5200 };
function drawStore(g, tl, v, so, t) { g.fillStyle = '#F2F0EA'; g.fillRect(v.x0 - 10, -2000, v.x1 - v.x0 + 20, FLOOR + 2000); for (let x = -800; x < 3600; x += 160) { rr(g, x, -400, 80, 30, 6); g.fillStyle = '#FFFFFF'; g.fill(); }
  for (let s = 0; s < 2; s++) { const x0 = -900 + s * 1000; rr(g, x0, FLOOR - I(72), 800, I(72), 4); g.fillStyle = '#D0D4DA'; g.fill(); for (let k = 0; k < 5; k++) for (let j = 0; j < 7; j++) { rr(g, x0 + 20 + j * 110, FLOOR - I(70) + k * I(14), 90, I(12), 4); g.fillStyle = ['#E8473B', '#F7C626', '#2E6FD8', '#2BA84A', '#E88A3B'][(j + k) % 5]; g.fill(); } }
  globalThis.SEATS && globalThis.SEATS.push([STO.freezerX0, STO.freezerX1, FLOOR - I(34)]); globalThis.SEATS && globalThis.SEATS.push([STO.bedX - I(40), STO.bedX + I(44), FLOOR - I(25)]); rr(g, STO.freezerX0, FLOOR - I(34), STO.freezerX1 - STO.freezerX0, I(34), 8); g.fillStyle = '#E4EEF6'; g.fill(); rr(g, STO.freezerX0, FLOOR - I(34), STO.freezerX1 - STO.freezerX0, 22, 6); g.fillStyle = '#9AA6B4'; g.fill();
  for (let j = 0; j < 4; j++) { rr(g, STO.freezerX0 + 40 + j * 380, FLOOR - I(30), 340, I(22), 8); g.fillStyle = '#BFE3FF'; g.fill(); } sm(g, 'freezer', I(34), (STO.freezerX0 + STO.freezerX1) / 2, FLOOR);
  g.fillStyle = '#E8DCC8'; g.fillRect(3600, -2000, 4000, FLOOR + 2000); txt(g, 'FURNITURE', 5200, -100, 120, '#8A6A44', { fit: 1400 }); const b = STO.bedX; rr(g, b - I(40), FLOOR - I(25), I(84), I(25), 10); g.fillStyle = '#F4F4F4'; g.fill(); rr(g, b - I(40), FLOOR - I(25) - 10, I(84), 50, 14); g.fillStyle = '#8AA8D8'; g.fill();
  rr(g, b - I(44), FLOOR - I(50), 80, I(50), 8); g.fillStyle = '#6E4A2E'; g.fill(); sm(g, 'bigBed', I(25), b, FLOOR);
  g.fillStyle = '#D9D6CF'; g.fillRect(v.x0 - 10, FLOOR, v.x1 - v.x0 + 20, 1600); }
// ---------- LOT: the car lot + the sales office (key board) ----------
export const LOT = { officeX: 400, boardX: 900, rowX0: 2400 };
function drawLot(g, tl, v, so, t) { sky(g, v, -1800, FLOOR - 200, '#7FB8EA', '#E4F1FB'); clouds(g, v, t, -700, 0.1); for (let x = floor(v.x0 / 600) * 600; x < v.x1 + 600; x += 600) pine(g, x + 200, FLOOR - 300, 600);
  const ox = LOT.officeX; rr(g, ox - 300, FLOOR - I(120), 1700, I(120), 0); g.fillStyle = '#E4E0D6'; g.fill(); rr(g, ox - 320, FLOOR - I(120) - 30, 1740, 40, 4); g.fillStyle = '#F4F7FB'; g.fill(); txt(g, 'TRUCKS', ox + 550, FLOOR - I(120) + 120, 90, '#2E6FD8', { fit: 900 });
  rr(g, LOT.boardX, FLOOR - I(66), I(30), I(20), 4); g.fillStyle = '#8A6A44'; g.fill(); for (let k = 0; k < 12; k++) { const kx = LOT.boardX + 30 + (k % 6) * 38, ky = FLOOR - I(64) + floor(k / 6) * 70; circ(g, kx, ky, 5, '#C9CED6'); if (!(so.keyTaken && k === 3 && tl > so.keyTaken)) { rr(g, kx - 8, ky + 8, 16, 26, 3); g.fillStyle = k === 3 ? '#E8473B' : '#F4F4F4'; g.fill(); } }
  rr(g, ox + 600, FLOOR - I(30), I(48), I(30), 6); g.fillStyle = '#6E4A2E'; g.fill(); sm(g, 'desk', I(30), ox + 600 + I(24), FLOOR);
  ground(g, v, FLOOR - 4); rr(g, v.x0 - 10, FLOOR + 40, v.x1 - v.x0 + 20, 1400, 0); g.fillStyle = '#B9BEC6'; g.fill(); for (let x = LOT.rowX0 - 200; x < v.x1 + 900; x += 900) line(g, [[x, FLOOR + 60], [x - 200, FLOOR + 600]], 'rgba(255,255,255,0.8)', 8); }
// a pickup truck (side view, facing right unless o.f = -1); the cabin registers for CAR-CABIN; o.door = 0-1 open
export const pickup = (xAt, o = {}) => (g, tl) => { const x = typeof xAt === 'function' ? xAt(tl) : xAt, y = o.y ?? FLOOR + 40, L = I(230), H = I(74), col = o.col || '#D11F2D', f = o.f || 1, bob = o.bob ? 2 * sin(tl * 9) : 0;
  g.save(); g.translate(x + L / 2, y + bob); g.scale(f, 1); g.translate(-L / 2, 0); const P = new Path2D(); P.moveTo(0, -40); P.lineTo(0, -H * 0.62); P.lineTo(L * 0.5, -H * 0.62); P.lineTo(L * 0.55, -H); P.lineTo(L * 0.8, -H); P.lineTo(L * 0.86, -H * 0.62); P.lineTo(L, -H * 0.58); P.lineTo(L, -40); P.closePath();
  const Wn = new Path2D(); Wn.moveTo(L * 0.57, -H * 0.95); Wn.lineTo(L * 0.78, -H * 0.95); Wn.lineTo(L * 0.83, -H * 0.66); Wn.lineTo(L * 0.56, -H * 0.66); Wn.closePath(); const B = new Path2D(); B.addPath(P); B.addPath(Wn); g.fillStyle = col; g.fill(B, 'evenodd'); g.fillStyle = 'rgba(190,215,240,0.08)'; g.fill(Wn);
  line(g, [[L * 0.5, -H * 0.62], [L * 0.5, -40]], shade(col, -0.3), 5); if (o.cans) for (let k = 0; k < Math.min(o.cans, 8); k++) { rr(g, 40 + k * 70, -H * 0.62 - 70, 56, 70, 6); g.fillStyle = '#D11F2D'; g.fill(); }
  for (const wx of [L * 0.18, L * 0.82]) { circ(g, wx, -34, 50, '#1E1E22'); circ(g, wx, -34, 22, '#8D939B'); } rr(g, L - 20, -H * 0.5, 24, 16, 4); g.fillStyle = o.lights ? '#FFF4A0' : '#FFE46B'; g.fill(); if (o.lights) glow(g, L + 200, -H * 0.45, 400, '#FFF4C0', 0.35);
  g.restore(); const cx0 = f > 0 ? x + L * 0.5 : x + L * 0.14, cx1 = f > 0 ? x + L * 0.86 : x + L * 0.5; if (globalThis.CABIN) globalThis.CABIN.push([x, y - H, x + L, y, f > 0 ? x + L * 0.56 : x + L * 0.17, f > 0 ? x + L * 0.83 : x + L * 0.44]); scaleMark(g, 'pickup', H, { base: y, s0: 1 }); };
// ---------- MINE TOP ----------
export const MIN = { towerX: 1400, shaftX: 1400, gateX: 1250, ropeX: 1050, hoistX: 3000, dialX: 3500, leverX: 3200, signX: 3800, shedX: 5600, phoneX: 6400, genX: 5900, greenX: 7400, wallX0: 2700, wallX1: 4300 };
function drawMine(g, tl, v, so, t) { const night = so.night, wheel = so.wheel ? so.wheel(tl) : 0, bulb = so.bulb ? so.bulb(tl) : 1;
  sky(g, v, -4000, FLOOR - 200, night ? '#060B24' : '#8E9AAE', night ? '#1A2238' : '#D6DEE8'); if (night) stars(g, v, t, 80); for (let x = floor(v.x0 / 700) * 700; x < v.x1 + 700; x += 700) pine(g, x + 300, FLOOR - 200, 700, night ? '#16241C' : '#2E4A38');
  // the headframe: a black steel frame, the big wheel on top, the cable down into the shaft house
  const tx = MIN.towerX, top = FLOOR - I(960); line(g, [[tx - 500, FLOOR - I(300)], [tx - 120, top]], '#2A2C32', 26); line(g, [[tx + 500, FLOOR - I(300)], [tx + 120, top]], '#2A2C32', 26); for (let k = 1; k < 8; k++) { const y = FLOOR - I(300) - k * (I(660) / 8), w = 500 - k * 47; line(g, [[tx - w, y], [tx + w, y]], '#2A2C32', 10); line(g, [[tx - w, y], [tx + w - 47, y - I(660) / 8]], '#3A3C42', 6); }
  g.save(); g.translate(tx, top); g.rotate(wheel); circ(g, 0, 0, 230, '#2A2C32'); circ(g, 0, 0, 190, night ? '#1A2238' : '#C6D0DC'); for (let k = 0; k < 6; k++) { g.rotate(PI / 3); line(g, [[0, 0], [0, 190]], '#2A2C32', 14); } g.restore(); circ(g, tx, top, 40, '#4A4E58'); line(g, [[tx + 200, top], [tx + 200, FLOOR - I(300)]], '#16161A', 6); sm(g, 'headframe', I(960), tx, FLOOR);
  // the shaft house (cut open so we see in): the landing, the yellow gate, the dent + the white line, the bell rope; the cage rides so.cage(tl) (0 = landed)
  const hx0 = 300, hx1 = 2600, hh = I(300); g.fillStyle = night ? '#2A2E3A' : '#5A606C'; g.fillRect(hx0, FLOOR - hh, hx1 - hx0, hh); g.fillStyle = night ? '#141820' : '#30343C'; g.fillRect(hx0 + 60, FLOOR - hh + 60, hx1 - hx0 - 120, hh - 60);
  rr(g, MIN.shaftX - I(36), FLOOR - I(140), I(72), I(140) + 600, 0); g.fillStyle = '#0B0D12'; g.fill(); const cy = so.cage ? so.cage(tl) : 0; if (cy < 2400) { g.save(); g.beginPath(); g.rect(MIN.shaftX - I(36), FLOOR - I(140), I(72), I(140) + 600); g.clip(); rr(g, MIN.shaftX - I(32), FLOOR - I(96) + cy, I(64), I(96), 4); g.fillStyle = '#7A808C'; g.fill(); for (let k = 1; k < 5; k++) line(g, [[MIN.shaftX - I(32) + k * I(64) / 5, FLOOR - I(96) + cy], [MIN.shaftX - I(32) + k * I(64) / 5, FLOOR + cy]], '#4A4E58', 5); if (so.cageLight) glow(g, MIN.shaftX, FLOOR - I(48) + cy, 260, '#FFF4C0', 0.5); g.restore(); }
  line(g, [[MIN.shaftX - I(36), FLOOR - I(98)], [MIN.shaftX + I(36), FLOOR - I(98)]], '#F4F4F4', 10); rr(g, MIN.shaftX - I(40), FLOOR - I(110), I(80), I(6), 2); g.fillStyle = '#5A606C'; g.fill(); poly(g, [[MIN.shaftX - 50, FLOOR - I(104)], [MIN.shaftX + 50, FLOOR - I(104)], [MIN.shaftX + 10, FLOOR - I(101)]], '#9AA0AA');   // the white line at the cage roof's landing height, the beam above it with the fresh dent
  const gop = so.gate ? so.gate(tl) : 0; for (let k = 0; k < 6; k++) { const gx = MIN.gateX + k * 50 + gop * 300; line(g, [[gx, FLOOR - I(84)], [gx, FLOOR]], '#F7C626', 10); } line(g, [[MIN.gateX + gop * 300, FLOOR - I(84)], [MIN.gateX + 250 + gop * 300, FLOOR - I(84)]], '#F7C626', 12);
  const pull = so.pull ? so.pull(tl) : 0; line(g, [[MIN.ropeX, FLOOR - I(150)], [MIN.ropeX, FLOOR - I(40) + pull * 60]], '#C9A876', 9); circ(g, MIN.ropeX, FLOOR - I(40) + pull * 60, 14, '#8A6A44');
  // the hoist room: the levers, the depth dial (so.dial(tl) feet), the bell, the sign
  g.fillStyle = night ? '#3A3E4A' : '#C9C2B0'; g.fillRect(MIN.wallX0, FLOOR - I(110), MIN.wallX1 - MIN.wallX0, I(110)); rr(g, MIN.wallX0 - 20, FLOOR - I(110) - 30, MIN.wallX1 - MIN.wallX0 + 40, 40, 4); g.fillStyle = '#F4F7FB'; g.fill();
  const lv = so.lever ? so.lever(tl) : 0; for (let k = 0; k < 2; k++) { const lx = MIN.leverX + k * 160; rr(g, lx - 30, FLOOR - I(12), 60, I(12), 6); g.fillStyle = '#4A4E58'; g.fill(); line(g, [[lx, FLOOR - I(12)], [lx + 80 * sin(lv * (k ? -1 : 1)), FLOOR - I(12) - I(30)]], '#2A2C32', 14); circ(g, lx + 80 * sin(lv * (k ? -1 : 1)), FLOOR - I(12) - I(30), 20, '#E8473B'); }
  const dx = MIN.dialX, dy = FLOOR - I(64), dr = I(12), ft = so.dial ? so.dial(tl) : 0; circ(g, dx, dy, dr + 14, '#2A2C32'); circ(g, dx, dy, dr, '#F4F1E0'); for (let k = 0; k <= 10; k++) { const a = -PI * 1.25 + k * PI * 1.5 / 10; line(g, [[dx + cos(a) * dr * 0.8, dy + sin(a) * dr * 0.8], [dx + cos(a) * dr * 0.95, dy + sin(a) * dr * 0.95]], '#16161A', 4); }
  { const a = -PI * 1.25 + clamp01(ft / 5000) * PI * 1.5; line(g, [[dx, dy], [dx + cos(a) * dr * 0.8, dy + sin(a) * dr * 0.8]], '#E8473B', 8); circ(g, dx, dy, 12, '#16161A'); txt(g, `${Math.round(ft).toLocaleString('en-US')} FT`, dx, dy + dr * 0.45, 30, '#16161A', { fit: dr * 1.2 }); } keyBox(g, dx - dr - 14, dy - dr - 14, dx + dr + 14, dy + dr + 14, 'the depth dial');
  circ(g, MIN.dialX + 260, FLOOR - I(80), 50, '#C9A040'); circ(g, MIN.dialX + 260, FLOOR - I(80), 18, '#8A6A20');
  const sgx = MIN.signX, sgy = FLOOR - I(84); rr(g, sgx, sgy, I(30), I(14), 6); g.fillStyle = '#F4F4F4'; g.fill(); txt(g, '3 = UP · 1 = STOP', sgx + I(15), sgy + I(7), 40, '#E8473B', { fit: I(30) - 30 }); keyBox(g, sgx, sgy, sgx + I(30), sgy + I(14), 'the bell code sign', 'story');
  // the fan shed: the orange generator, the red cans, the wall phone; the green diesel generator + its fuel gauge
  g.fillStyle = night ? '#2E2A28' : '#8A7A6A'; g.fillRect(MIN.shedX - 200, FLOOR - I(120), 2400, I(120)); line(g, [[MIN.shedX + 100, FLOOR - I(120)], [MIN.shedX + 100, -2000]], 'rgba(0,0,0,0)', 1);
  if (bulb > 0.5) { circ(g, MIN.shedX + 800, FLOOR - I(100), 20, '#FFF4C0'); glow(g, MIN.shedX + 800, FLOOR - I(100), 900, '#FFF4C0', 0.28); } else circ(g, MIN.shedX + 800, FLOOR - I(100), 20, '#3A3A30');
  const gx = MIN.genX, run = so.genOn ? so.genOn(tl) : 1; rr(g, gx, FLOOR - I(60), I(96), I(60), 10); g.fillStyle = '#E8762B'; g.fill(); rr(g, gx + 40, FLOOR - I(60) + 40, I(96) - 80, 60, 8); g.fillStyle = '#2E3038'; g.fill(); if (run) for (let k = 0; k < 3; k++) circ(g, gx + I(96) - 60, FLOOR - I(60) - 30 - ((t * 2 + k / 3) % 1) * 160, 18 + k * 8, 'rgba(90,90,100,0.25)'); sm(g, 'genBig', I(60), gx + I(48), FLOOR);
  const nc = so.cans ? so.cans(tl) : 0; for (let k = 0; k < nc; k++) gasCanAt(g, MIN.shedX + 1500 + (k % 10) * I(15), FLOOR - floor(k / 10) * I(14), 1);
  const px = MIN.phoneX, py = FLOOR - I(60); rr(g, px, py - I(10), I(8), I(14), 6); g.fillStyle = '#16161A'; g.fill(); if (!so.phoneOff) { rr(g, px + 6, py - I(10) + 10, 26, I(8), 8); g.fillStyle = '#2A2C32'; g.fill(); }
  const ggx = MIN.greenX, fuel = so.fuel ? so.fuel(tl) : 0.1; rr(g, ggx, FLOOR - I(72), I(110), I(72), 10); g.fillStyle = '#2E7A4A'; g.fill(); rr(g, ggx + 40, FLOOR - I(72) + 40, I(40), 80, 8); g.fillStyle = '#16161A'; g.fill(); sm(g, 'genDiesel', I(72), ggx + I(55), FLOOR);
  const fgx = ggx + I(70), fgy = FLOOR - I(52); circ(g, fgx, fgy, 90, '#F4F1E0'); txt(g, 'E', fgx - 55, fgy + 20, 28, '#E8473B'); txt(g, 'F', fgx + 55, fgy + 20, 28, '#16161A'); { const a = PI + fuel * PI; line(g, [[fgx, fgy + 10], [fgx + cos(a) * 70, fgy + 10 + sin(a) * 70]], '#E8473B', 7); } keyBox(g, fgx - 90, fgy - 90, fgx + 90, fgy + 90, 'the fuel gauge');
  ground(g, v, FLOOR - 4, night ? '#BCC4D2' : '#F4F7FB'); if (so.snowing || night) snow(g, v, t, 110, 0.75); }
const clamp01 = (u) => max(0, min(1, u));
export function gasCanAt(g, x, base, full = 1) { rr(g, x, base - I(14), I(11), I(14), 8); g.fillStyle = '#D11F2D'; g.fill(); rr(g, x + 20, base - I(14) - 18, I(11) - 40, 24, 8); g.strokeStyle = '#16161A'; g.lineWidth = 6; g.stroke(); line(g, [[x + I(11) - 10, base - I(14) + 10], [x + I(11) + 30, base - I(14) - 30]], '#F7C626', 10); scaleMark(g, 'gasCan', I(14), { base, s0: 1 }); }
// ---------- STOP: the truck stop ----------
export const STP = { pumpX: [600, 1500, 2400, 3300], panelX: 1500 };
function drawStop(g, tl, v, so, t) { const dusk = so.dusk ? so.dusk(tl) : 0.5; sky(g, v, -2000, FLOOR - 200, dusk > 0.7 ? '#060B24' : '#3A3A6A', dusk > 0.7 ? '#1A2238' : '#E88A5A'); if (dusk > 0.7) stars(g, v, t, 60);
  for (let x = floor(v.x0 / 600) * 600; x < v.x1 + 600; x += 600) pine(g, x + 200, FLOOR - 260, 620, '#16241C');
  rr(g, 200, FLOOR - I(200), 3600, 90, 6); g.fillStyle = '#E8473B'; g.fill(); txt(g, 'DIESEL · GAS', 2000, FLOOR - I(200) + 45, 60, '#FFFFFF', { fit: 1600 }); for (const px of [300, 3700]) { rr(g, px - 20, FLOOR - I(200), 40, I(200), 2); g.fillStyle = '#C9CED6'; g.fill(); }
  for (const [k, px] of STP.pumpX.entries()) { rr(g, px - I(14), FLOOR - I(72), I(28), I(72), 8); g.fillStyle = '#F4F4F4'; g.fill(); rr(g, px - I(14) + 20, FLOOR - I(64), I(28) - 40, 120, 6); g.fillStyle = '#16161A'; g.fill(); sm(g, 'pump', I(72), px, FLOOR);
    if (k === 1 && so.panel) { rr(g, px - I(12), FLOOR - I(32), I(24), I(18), 4); g.fillStyle = '#2E3038'; g.fill(); for (let j = 0; j < 4; j++) line(g, [[px - I(10) + j * 40, FLOOR - I(30)], [px - I(10) + j * 40 + 30, FLOOR - I(16)]], ['#E8473B', '#2E6FD8', '#F7C626', '#2BA84A'][j], 6); } }
  if (so.cable) line(g, [[STP.panelX, FLOOR - I(22)], [STP.panelX - 400, FLOOR - 10], [STP.panelX - 800, FLOOR - 10]], '#16161A', 12);
  ground(g, v, FLOOR - 4, '#D6DCE4'); if (so.snowing) snow(g, v, t, 110, 0.75); }
// ---------- MROAD: the mountain road ----------
function drawMroad(g, tl, v, so, t) { const night = so.night; sky(g, v, -2400, FLOOR - 200, night ? '#060B24' : '#B6C2D2', night ? '#141A2C' : '#E6ECF2');
  poly(g, [[v.x0 - 10, FLOOR - 300], [v.x0 + 2000, FLOOR - 1200], [v.x0 + 5000, FLOOR - 700], [v.x1 + 10, FLOOR - 1400], [v.x1 + 10, FLOOR], [v.x0 - 10, FLOOR]], night ? '#141A2C' : '#C6D0DC');
  for (let x = floor(v.x0 / 450) * 450; x < v.x1 + 450; x += 450) pine(g, x + 90 * sin(x), FLOOR - 120, 520 + 120 * sin(x * 0.7), night ? '#0E1A14' : '#2E4A38');
  if (so.tower != null) towerFar(g, so.tower, FLOOR - 700, 2.2);
  ground(g, v, FLOOR - 4, night ? '#AEB6C6' : '#F4F7FB'); for (const dy of [70, 150]) line(g, [[v.x0, FLOOR + dy], [v.x1, FLOOR + dy]], night ? 'rgba(30,30,40,0.5)' : 'rgba(110,120,140,0.55)', 16);
  if (so.ditchX != null) { ell(g, so.ditchX, FLOOR + 300, 700, 160, 0, night ? '#8E96A6' : '#DCE2EA'); } if (so.snowing || night) snow(g, v, t, 150, 0.85); }
// ---------- BOARD: a drawn cutaway ----------
function drawBoard(g, tl, v, so, t) { g.fillStyle = so.bg || '#14243A'; g.fillRect(v.x0 - 10, v.y0 - 10, v.x1 - v.x0 + 20, v.y1 - v.y0 + 20); for (let x = floor(v.x0 / 120) * 120; x < v.x1; x += 120) line(g, [[x, v.y0], [x, v.y1]], 'rgba(255,255,255,0.05)', 2); for (let y = floor(v.y0 / 120) * 120; y < v.y1; y += 120) line(g, [[v.x0, y], [v.x1, y]], 'rgba(255,255,255,0.05)', 2);
  if (so.draw) so.draw(g, tl, t); }
// ---------- items ----------
export const dog = (xAt, o = {}) => (g, tl) => { const x = typeof xAt === 'function' ? xAt(tl) : xAt, y = o.y ?? FLOOR, f = o.f || 1, run = o.run ? o.run(tl) : 0, hop = o.hop ? o.hop(tl) : 0, s = 1;
  g.save(); g.translate(x, y - hop); g.scale(f, 1); const lg = (k) => 14 * sin(tl * 14 * (run ? 1 : 0.15) + k * PI); for (const [k, lx] of [[0, -60], [1, -40], [1, 50], [0, 70]]) line(g, [[lx, -I(14)], [lx + lg(k), 0]], '#6E4A2E', 14);
  ell(g, 0, -I(16), I(13), I(5), 0, '#8A5E3A'); circ(g, I(13), -I(21), I(4), '#8A5E3A'); ell(g, I(13) + 26, -I(19), 18, 12, 0, '#6E4A2E'); circ(g, I(13) + 10, -I(23), 5, '#16161A'); ell(g, I(10), -I(24), 10, 18, 0.5, '#5A3A22');
  line(g, [[-I(13), -I(17)], [-I(13) - 30, -I(17) - 30 - 10 * sin(tl * 12)]], '#8A5E3A', 10); g.restore(); scaleMark(g, 'dogM', I(22), { base: y, s0: 1 }); };
export const cart = (xAt, o = {}) => (g, tl) => { const x = typeof xAt === 'function' ? xAt(tl) : xAt, y = o.y ?? FLOOR; poly(g, [[x, y - I(40)], [x + I(34), y - I(40)], [x + I(30), y - I(14)], [x + 6, y - I(14)]], 'rgba(160,170,184,0.85)');
  for (let k = 1; k < 6; k++) line(g, [[x + k * I(34) / 6, y - I(40)], [x + 6 + k * I(26) / 6, y - I(14)]], '#7A808C', 3); line(g, [[x + I(34), y - I(40)], [x + I(40), y - I(44)]], '#E8473B', 8); for (const wx of [x + 20, x + I(28)]) circ(g, wx, y - 12, 12, '#2E3038'); scaleMark(g, 'cart', I(40), { base: y, s0: 1 }); };
export const smallGen = (xAt, o = {}) => (g, tl, v, t) => { const x = typeof xAt === 'function' ? xAt(tl) : xAt, y = o.y ?? FLOOR; rr(g, x, y - I(22), I(24), I(19), 8); g.fillStyle = '#D11F2D'; g.fill(); rr(g, x - 10, y - I(22) - 10, I(24) + 20, 22, 6); g.fillStyle = '#2E3038'; g.fill();
  for (const wx of [x + 30, x + I(24) - 30]) circ(g, wx, y - 22, 22, '#16161A'); if (o.on && o.on(tl)) for (let k = 0; k < 3; k++) circ(g, x + I(24) + 20, y - I(18) - ((t * 2 + k / 3) % 1) * 120, 12 + k * 6, 'rgba(90,90,100,0.3)'); scaleMark(g, 'genSmall', I(22), { base: y, s0: 1 }); };
export const cansItem = (x0, nAt, o = {}) => (g, tl) => { const n = typeof nAt === 'function' ? nAt(tl) : nAt; for (let k = 0; k < n; k++) gasCanAt(g, x0 + (k % (o.row || 6)) * I(14), (o.y ?? FLOOR) - floor(k / (o.row || 6)) * I(14)); };
export const lampItem = (x, onAt) => (g, tl, v, t) => { const on = onAt ? onAt(tl) : 1; line(g, [[x, FLOOR], [x, FLOOR - I(56)]], '#2E3038', 8); rr(g, x - 26, FLOOR - 8, 52, 8, 3); g.fillStyle = '#2E3038'; g.fill(); poly(g, [[x - 80, FLOOR - I(56)], [x + 80, FLOOR - I(56)], [x + 50, FLOOR - I(66)], [x - 50, FLOOR - I(66)]], on ? '#FFE9A8' : '#C9C2B0'); if (on) glow(g, x, FLOOR - I(56), 900, '#FFD98A', 0.3); scaleMark(g, 'lamp', I(66), { base: FLOOR, s0: 1 }); };
// a wooden crate somebody sits on (registers its seat for the SIT check)
export const crateAt = (x, h = 18, dy = 0) => (g) => { const F = FLOOR + dy; globalThis.SEATS && globalThis.SEATS.push([x - I(12), x + I(12), F - I(h)]); rr(g, x - I(12), F - I(h), I(24), I(h), 4); g.fillStyle = '#8A6A44'; g.fill(); line(g, [[x - I(12), F - I(h / 2)], [x + I(12), F - I(h / 2)]], '#6E4A2E', 5); };
export const heaterItem = (x, onAt) => (g, tl) => { const on = onAt ? onAt(tl) : 1; rr(g, x, FLOOR - I(24), I(16), I(24), 8); g.fillStyle = '#E8762B'; g.fill(); for (let k = 0; k < 4; k++) line(g, [[x + 20, FLOOR - I(20) + k * 36], [x + I(16) - 20, FLOOR - I(20) + k * 36]], on ? '#FF5A2A' : '#5A3A2A', 8); if (on) glow(g, x + I(8), FLOOR - I(12), 300, '#FF7A3A', 0.25); scaleMark(g, 'heater', I(24), { base: FLOOR, s0: 1 }); };
Object.assign(WSETS, {
  town: { floor: FLOOR, bounds: [-2200, 9800, FLOOR + 500, -2600], anchors: { steps: [TWN.stepsX + 200, FLOOR - 200, 160], tower: [TWN.tower[0], TWN.tower[1] - 260, 120] }, draw: drawTown },
  hill: { floor: FLOOR + 60, bounds: [-1800, 3600, FLOOR + 600, -1600], anchors: { town: [800, FLOOR - 200, 140] }, draw: drawHill },
  shelter: { floor: FLOOR, bounds: [-400, 7600, FLOOR + 500, -1600], anchors: { bulb: [SHE.bulbX, FLOOR - I(90) + 20, 80], sign: [SHE.signX + I(10), FLOOR - I(70), 120] }, story: [[SHE.signX, FLOOR - I(76), SHE.signX + I(20), FLOOR - I(62)]], draw: drawShelter },
  store: { floor: FLOOR, bounds: [-1000, 7600, FLOOR + 500, -1600], anchors: { freezer: [2000, FLOOR - I(30), 140] }, draw: drawStore },
  lot: { floor: FLOOR, bounds: [-600, 7000, FLOOR + 500, -1800], anchors: { board: [LOT.boardX + 120, FLOOR - I(56), 120] }, draw: drawLot },
  mine: { floor: FLOOR, bounds: [-800, 9400, FLOOR + 500, -4000], anchors: { wheel: [MIN.towerX, FLOOR - I(960), 220], dial: [MIN.dialX, FLOOR - I(64), 120], phone: [MIN.phoneX + 30, FLOOR - I(64), 100] },
    story: [[MIN.dialX - I(12) - 14, FLOOR - I(76) - 14, MIN.dialX + I(12) + 14, FLOOR - I(52) + 14], [MIN.signX, FLOOR - I(84), MIN.signX + I(30), FLOOR - I(70)], [MIN.greenX + I(70) - 90, FLOOR - I(52) - 90, MIN.greenX + I(70) + 90, FLOOR - I(52) + 90]], draw: drawMine },
  stop: { floor: FLOOR, bounds: [-600, 4600, FLOOR + 500, -1800], anchors: { panel: [STP.panelX, FLOOR - I(24), 120] }, draw: drawStop },
  mroad: { floor: FLOOR, bounds: [-3000, 12000, FLOOR + 500, -2400], anchors: {}, draw: drawMroad },
  board: { floor: FLOOR, bounds: [-2000, 4000, FLOOR + 1200, -1400], anchors: { mid: [960, 400, 200] }, draw: drawBoard },
});
export { KEYS };
