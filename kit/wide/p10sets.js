// kit/wide/p10sets.js: the p10 sets (IShowSpeed body swap, 24 hours in Chicago), real size. draw(g, tl, view, so, t).
// STREET (so.mode: 'avenue' downtown with the crowd + barriers + the van | 'plaza' hotel plaza with the chalk line, a planter, a parked car |
// 'gate' the stadium players' gate at night | 'lot' the stadium parking lot at night with the tour bus), VAN (inside: seats, windows with the
// crowd slapping the glass, the rear-view mirror), BUS (the tour bus: bunks + curtains, the aisle, the bathroom door, the lounge table +
// laptop, the Chicago skyline in the window), ELEVATOR (mirrored walls, doors, buttons), TUNNEL (the stadium tunnel: concrete, strip lights,
// a door, the floodlit mouth). Reused: p09 'home' (your bedroom), p09 'field' (night), p11 'train'.
import './p09sets.js';   // reuse: home (bedroom), field (stadium at night)
import { rr, circ, ell, poly, line, lg, rg, glow, shade, rng } from '../engine.js';
import { PX, U_IN, scaleMark } from './people.js';
import { WSETS, FLOOR, IN } from './wsets.js';
import { KEYS, keyBox, mk, txt, crowd, sky, clouds, birds } from './p11sets.js';
const { sin, cos, PI, max, min, floor, abs } = Math;
const I = (n) => n * IN;
const sm = (g, name, px, x, base) => { g.save(); g.translate(x, base); scaleMark(g, name, px, { base, s0: 1 }); g.restore(); };
// ---------- STREET ----------
export const ST = { vanX: 2600, carX: 1500, planterX: 600, chalkX: -400, gateX: 1200, busX: 1600 };
function building(g, x, w, h, col, night, r) { rr(g, x, FLOOR - 240 - h, w, h, 0); g.fillStyle = col; g.fill(); for (let yy = FLOOR - 240 - h + 40; yy < FLOOR - 300; yy += 90) for (let xx = x + 30; xx < x + w - 50; xx += 80) { rr(g, xx, yy, 44, 56, 3); g.fillStyle = night ? (r() > 0.5 ? '#FFD98A' : '#1E2740') : '#9FC3E8'; g.fill(); } }
function drawStreet(g, tl, v, so, t) {
  const night = !!so.night, mode = so.mode || 'avenue', r = rng(7);
  sky(g, v, -1800, FLOOR - 200, night ? '#0B1230' : '#4FA8F0', night ? '#25305A' : '#CDEBFF'); if (!night) clouds(g, v, t, -900, 0.1);
  if (mode === 'gate' || mode === 'lot') { // the stadium bowl + floodlights behind
    g.fillStyle = '#1E2740'; g.beginPath(); g.moveTo(v.x0 - 400, FLOOR - 260); g.quadraticCurveTo((v.x0 + v.x1) / 2, -900, v.x1 + 400, FLOOR - 260); g.closePath(); g.fill(); mk(g, 'stadium (far)', 0, (v.x0 + v.x1) / 2, FLOOR - 260, true);
    for (const lx of [-200, 1400, 3000]) { line(g, [[lx, FLOOR - 260], [lx, -1100]], '#8D939B', 24); rr(g, lx - 150, -1300, 300, 200, 10); g.fillStyle = '#F4F4F4'; g.fill(); glow(g, lx, -1200, 700, '#FFFFFF', 0.45); } }
  else for (let i = -3; i < 10; i++) building(g, i * 520, 480, 700 + (i * 137 % 5) * 160, ['#C9B9A0', '#8FA3B8', '#B8836A', '#D9D3C7', '#6E7F96'][(i + 5) % 5], night, r);
  // sidewalk + road (avenue) / plaza tiles / tarmac
  g.fillStyle = mode === 'plaza' ? '#D9D0C0' : '#A7A9AE'; g.fillRect(v.x0 - 10, FLOOR - 240, v.x1 - v.x0 + 20, 1400);
  if (mode === 'plaza') for (let x = floor(v.x0 / 160) * 160; x < v.x1 + 160; x += 160) line(g, [[x, FLOOR - 240], [x - 120, FLOOR + 900]], 'rgba(0,0,0,0.07)', 3);
  if (mode === 'avenue' || mode === 'lot') { g.fillStyle = night ? '#2A2D36' : '#55585F'; g.fillRect(v.x0 - 10, FLOOR - 180, v.x1 - v.x0 + 20, 150); for (let x = floor(v.x0 / 360) * 360; x < v.x1 + 360; x += 360) rr(g, x, FLOOR - 110, 180, 10, 3), g.fillStyle = '#F2F2F2', g.fill(); }
  // the crowd behind the barriers (so.crowd 0..1 how full; so.excite)
  if (so.crowd) { crowd(g, v.x0 - 200, v.x1 + 200, FLOOR - 420, Math.round(2 + 4 * so.crowd), 34, t, v, { excite: so.excite ?? 0.6, night, seed: 4, s: 1.6, sp: 44 }); mk(g, 'crowd (far)', 0, (v.x0 + v.x1) / 2, FLOOR - 300, true); }
  if (so.barrier) for (let x = floor(v.x0 / 260) * 260; x < v.x1 + 260; x += 260) { rr(g, x, FLOOR - 240 - I(42), 240, 10, 3); g.fillStyle = '#C9CED6'; g.fill(); for (let k = 0; k < 6; k++) line(g, [[x + 10 + k * 40, FLOOR - 240 - I(42)], [x + 10 + k * 40, FLOOR - 240]], '#C9CED6', 5); }
  if (mode === 'plaza') { // the planter (grass on top) + the parked car + the chalk line
    const px = ST.planterX; rr(g, px - 260, FLOOR - I(24), 520, I(24), 8); g.fillStyle = '#8D7A64'; g.fill(); rr(g, px - 250, FLOOR - I(24) - 22, 500, 30, 12); g.fillStyle = '#5FB84E'; g.fill(); sm(g, 'planter', I(24), px, FLOOR);
    line(g, [[ST.chalkX, FLOOR - 230], [ST.chalkX - 120, FLOOR + 600]], 'rgba(255,255,255,0.9)', 12); }
  if (mode === 'gate') { const gx = ST.gateX; rr(g, gx - 40, FLOOR - I(110), I(160) + 80, I(110), 6); g.fillStyle = '#3A4560'; g.fill(); rr(g, gx, FLOOR - I(96), I(160), I(96), 4); g.fillStyle = so.gateOpen ? '#0B0D12' : '#5A6478'; g.fill(); if (!so.gateOpen) for (let k = 1; k < 8; k++) line(g, [[gx + k * I(20), FLOOR - I(96)], [gx + k * I(20), FLOOR]], '#8D939B', 6);
    txt(g, so.gateLabel || "PLAYERS' GATE", gx + I(80), FLOOR - I(103), 40, '#FFFFFF', { fit: I(150) }); sm(g, 'gate', I(96), gx + I(80), FLOOR); keyBox(g, gx - 40, FLOOR - I(110), gx + I(160) + 40, FLOOR - I(96), 'the gate sign'); }
  if (night) glow(g, (v.x0 + v.x1) / 2, FLOOR - 600, 1600, '#FFE9B0', 0.06);
}
// a side-view vehicle (the van / a parked car / the tour bus) at world x (rear) on the ground; o.door 0..1 = the sliding door open
export function vehicle(kind, x, o = {}) { return (g, tl) => { const L = kind === 'bus' ? I(480) : kind === 'van' ? I(210) : I(180), H = kind === 'bus' ? I(132) : kind === 'van' ? I(80) : I(58), y = o.y ?? FLOOR, col = o.col || (kind === 'bus' ? '#1E1E22' : kind === 'van' ? '#16161A' : '#C0504A');
  const xx = typeof x === 'function' ? x(tl) : x; rr(g, xx, y - H - 20, L, H, kind === 'car' ? 40 : 24); g.fillStyle = col; g.fill();
  if (kind === 'car') { rr(g, xx + L * 0.25, y - H - 20 - H * 0.35, L * 0.5, H * 0.45, 20); g.fillStyle = col; g.fill(); rr(g, xx + L * 0.3, y - H - 20 - H * 0.28, L * 0.4, H * 0.32, 10); g.fillStyle = '#9FC3E8'; g.fill(); }
  else { for (let k = 0; k < (kind === 'bus' ? 7 : 3); k++) { rr(g, xx + 60 + k * (L - 120) / (kind === 'bus' ? 7 : 3), y - H - 20 + 30, (L - 160) / (kind === 'bus' ? 7 : 3) - 20, H * 0.32, 8); g.fillStyle = '#2E3A55'; g.fill(); }
    if (kind === 'bus') txt(g, 'SPEED TOUR', xx + L / 2, y - H * 0.35, 90, '#FFD21F', { fit: L * 0.6 }); if (kind === 'van') { const dw = I(42), dx = xx + L * 0.35 + (o.door || 0) * dw * 0.9; rr(g, dx, y - H - 10, dw, H - 20, 6); g.fillStyle = shade(col, 0.15); g.fill(); } }
  for (const wx of [xx + L * 0.16, xx + L * 0.84]) { circ(g, wx, y - 34, 44, '#0E0E12'); circ(g, wx, y - 34, 20, '#8D939B'); }
  if (globalThis.CABIN) globalThis.CABIN.push(kind === 'car' ? [xx, y - H - 20 - H * 0.35, xx + L, y, xx + L * 0.28, xx + L * 0.72] : [xx, y - H - 20, xx + L, y, xx + 40, xx + L - 40]);   // CAR-CABIN (boss, p12)
  sm(g, kind, H, xx + L / 2, y); }; }
// ---------- VAN (inside) ----------
function drawVan(g, tl, v, so, t) { g.fillStyle = '#2E3038'; g.fillRect(v.x0 - 10, v.y0 - 10, v.x1 - v.x0 + 20, v.y1 - v.y0 + 20);
  for (const [wx, ww] of [[200, 520], [900, 520]]) { rr(g, wx, FLOOR - 640, ww, 300, 18); g.fillStyle = '#7FA7C9'; g.fill(); g.save(); g.beginPath(); g.rect(wx, FLOOR - 640, ww, 300); g.clip(); if (so.crowd) crowd(g, wx - 100, wx + ww + 100, FLOOR - 560, 2, 40, t, v, { excite: 1, seed: 6, s: 2.2, sp: 60 });
    for (let k = 0; k < 3; k++) { const hx = wx + 60 + k * 170 + 10 * sin(t * 7 + k), sl = max(0, sin(t * 5 + k * 2)); g.save(); g.globalAlpha = 0.85; ell(g, hx, FLOOR - 420 - 20 * sl, 30, 36, 0, '#6E4631'); g.restore(); } g.restore(); line(g, [[wx, FLOOR - 640], [wx + ww, FLOOR - 640]], '#1E1E22', 10); }
  rr(g, -200, FLOOR - I(36), 2400, I(36), 12); g.fillStyle = '#1E1E22'; g.fill(); rr(g, -200, FLOOR - I(20), 2400, 40, 12); g.fillStyle = '#3A3D46'; g.fill(); sm(g, 'chairSeat', I(20), 600, FLOOR);
  // the rear-view mirror (so.mirror: draws your face in it = Speed's face)
  const mx = 1700, my = FLOOR - 700; rr(g, mx, my, 240, 80, 14); g.fillStyle = '#16161A'; g.fill(); rr(g, mx + 8, my + 8, 224, 64, 10); g.fillStyle = '#C9D8E8'; g.fill(); keyBox(g, mx, my, mx + 240, my + 80, 'the mirror');
  if (so.mirror) { g.save(); g.beginPath(); g.rect(mx + 8, my + 8, 224, 64); g.clip(); ell(g, mx + 120, my + 50, 46, 50, 0, '#6E4631'); circ(g, mx + 102, my + 42, 9, '#FFFFFF'); circ(g, mx + 138, my + 42, 9, '#FFFFFF'); circ(g, mx + 104, my + 43, 4, '#16161A'); circ(g, mx + 140, my + 43, 4, '#16161A'); g.restore(); }
  WSETS.van.mirrorAt = [mx + 120, my + 40, 90]; }
// ---------- BUS (the tour bus inside) ----------
export const BUS = { bunkX: 200, aisleX0: -300, aisleX1: 2600, bathX: 2300, lounge: 1500, winX: 900 };
function drawBus(g, tl, v, so, t) { const night = !!so.night; g.fillStyle = '#3A3340'; g.fillRect(v.x0 - 10, -900, v.x1 - v.x0 + 20, FLOOR + 900); g.fillStyle = '#2A2430'; g.fillRect(v.x0 - 10, FLOOR, v.x1 - v.x0 + 20, 900);
  rr(g, v.x0 - 10, FLOOR - I(84), v.x1 - v.x0 + 20, 30, 0); g.fillStyle = '#4A4250'; g.fill(); for (let x = floor(v.x0 / 300) * 300; x < v.x1 + 300; x += 300) { circ(g, x + 150, FLOOR - I(84) + 15, 8, '#FFE9B0'); glow(g, x + 150, FLOOR - I(84) + 30, 160, '#FFE9B0', 0.12); }
  if (so.part !== 'lounge') { // bunks (two high) with curtains; so.curtain = the open bunk
    for (let k = 0; k < 3; k++) { const bx = BUS.bunkX + k * 700 - 700; for (const by of [FLOOR - I(24), FLOOR - I(58)]) { rr(g, bx, by - I(26), 640, I(26), 6); g.fillStyle = '#1E1A22'; g.fill(); rr(g, bx + 10, by - 16, 620, 16, 4); g.fillStyle = '#E8ECF2'; g.fill();
      const open = so.curtain && k === 1 && by === FLOOR - I(24) ? so.curtain(tl) : 0; rr(g, bx + 10 + open * 560, by - I(26) + 6, 620 - open * 560, I(26) - 20, 4); g.fillStyle = '#6A3E7A'; g.fill(); } } sm(g, 'bunk', I(24), BUS.bunkX, FLOOR); }
  else { rr(g, BUS.lounge - 300, FLOOR - I(30), 600, 30, 6); g.fillStyle = '#C9B48E'; g.fill(); line(g, [[BUS.lounge, FLOOR - I(30)], [BUS.lounge, FLOOR]], '#8D939B', 14); sm(g, 'table', I(30), BUS.lounge, FLOOR);
    rr(g, BUS.lounge - 900, FLOOR - I(36), 500, I(36), 18); rr(g, BUS.lounge + 400, FLOOR - I(36), 500, I(36), 18); g.fillStyle = '#5A3E6A'; g.fill();
    if (so.laptop) { const lx = BUS.lounge - 110; rr(g, lx, FLOOR - I(30) - 14, 220, 14, 3); g.fillStyle = '#8D939B'; g.fill(); g.save(); g.translate(lx + 10, FLOOR - I(30) - 14); g.rotate(-0.25); rr(g, 0, -150, 200, 150, 6); g.fillStyle = '#1B1F2A'; g.fill(); rr(g, 8, -142, 184, 134, 4); g.fillStyle = so.laptop === 'login' ? '#2F7FD8' : so.laptop === 'locked' ? '#2BE0D0' : '#E8473B'; g.fill(); g.restore(); keyBox(g, lx, FLOOR - I(30) - 180, lx + 230, FLOOR - I(30), 'the laptop'); } }
  // the window (Chicago skyline by day; night lights)
  const wx = BUS.winX, wy = FLOOR - I(80), ww = 520, wh = 220; rr(g, wx, wy, ww, wh, 20); g.fillStyle = night ? '#0E1A3A' : '#8FC6F0'; g.fill(); g.save(); g.beginPath(); g.rect(wx, wy, ww, wh); g.clip(); const sx = (t * 120) % 200;
  for (let k = 0; k < 9; k++) { const bh = 60 + (k * 53) % 140; rr(g, wx + k * 70 - sx, wy + wh - bh, 56, bh, 2); g.fillStyle = night ? '#1E2740' : '#6E7F96'; g.fill(); } rr(g, wx + 200 - sx * 0.3, wy + 10, 30, wh, 2); g.fillStyle = night ? '#2A3560' : '#4A5A74'; g.fill(); g.restore(); WSETS.bus.winAt = [wx + ww / 2, wy + wh / 2, 120];
  if (so.part !== 'lounge') { const dx = BUS.bathX; rr(g, dx, FLOOR - I(76), I(26), I(76), 4); g.fillStyle = '#8D939B'; g.fill(); circ(g, dx + 20, FLOOR - I(38), 7, '#E8ECF2'); sm(g, 'door', I(76), dx + I(13), FLOOR); } }
// ---------- ELEVATOR ----------
function drawElevator(g, tl, v, so, t) { g.fillStyle = '#B8BEC8'; g.fillRect(v.x0 - 10, -900, v.x1 - v.x0 + 20, FLOOR + 900); for (let x = 200; x < 1800; x += 400) { rr(g, x, FLOOR - 900, 380, 880, 6); g.fillStyle = '#C9D0DA'; g.fill(); g.save(); g.globalAlpha = 0.25; poly(g, [[x + 40, FLOOR - 880], [x + 120, FLOOR - 880], [x + 40, FLOOR - 600]], '#FFFFFF'); g.restore(); }
  g.fillStyle = '#6E6A62'; g.fillRect(v.x0 - 10, FLOOR, v.x1 - v.x0 + 20, 900); const op = so.doors ? so.doors(tl) : 0, dx = 1900; rr(g, dx - 20, FLOOR - I(84), I(48) + 40, I(84), 4); g.fillStyle = '#5A6070'; g.fill();
  rr(g, dx, FLOOR - I(80), I(24) * (1 - op), I(80), 2); rr(g, dx + I(24) + I(24) * op, FLOOR - I(80), I(24) * (1 - op), I(80), 2); g.fillStyle = '#9AA3B0'; g.fill(); sm(g, 'door', I(80), dx + I(24), FLOOR);
  if (op > 0.05) { g.save(); g.beginPath(); g.rect(dx + I(24) * (1 - op), FLOOR - I(80), I(48) * op, I(80)); g.clip(); g.fillStyle = '#E8D7B8'; g.fillRect(dx, FLOOR - I(80), I(48), I(80)); g.restore(); }
  rr(g, 1700, FLOOR - I(50), 80, 180, 6); g.fillStyle = '#3A3D46'; g.fill(); for (let k = 0; k < 5; k++) circ(g, 1740, FLOOR - I(50) + 24 + k * 32, 9, k === so.floor ? '#FFD21F' : '#C9CED6'); }
// ---------- TUNNEL ----------
function drawTunnel(g, tl, v, so, t) { g.fillStyle = '#5A5E68'; g.fillRect(v.x0 - 10, -900, v.x1 - v.x0 + 20, FLOOR + 900); g.fillStyle = '#4A4E58'; g.fillRect(v.x0 - 10, FLOOR, v.x1 - v.x0 + 20, 900);
  for (let x = floor(v.x0 / 400) * 400; x < v.x1 + 400; x += 400) { rr(g, x, FLOOR - I(110), 200, 16, 4); g.fillStyle = '#F4F4F4'; g.fill(); glow(g, x + 100, FLOOR - I(110) + 20, 260, '#FFFFFF', 0.14); line(g, [[x, FLOOR - I(110) + 40], [x, FLOOR]], 'rgba(0,0,0,0.12)', 6); }
  const mx = so.mouthX ?? 3400; g.save(); g.fillStyle = lg(g, mx - 600, 0, mx, 0, [[0, 'rgba(255,255,255,0)'], [1, 'rgba(255,255,240,0.95)']]); g.fillRect(mx - 600, -900, 1200, FLOOR + 900); g.restore();
  const dx = so.doorX ?? 600; rr(g, dx, FLOOR - I(80), I(36), I(80), 2); g.fillStyle = '#B8836A'; g.fill(); rr(g, dx - 10, FLOOR - I(80) - 40, I(36) + 20, 36, 4); g.fillStyle = '#2BB673'; g.fill(); txt(g, 'EXIT', dx + I(18), FLOOR - I(80) - 22, 26, '#FFFFFF', { fit: I(30) }); sm(g, 'door', I(80), dx + I(18), FLOOR);
  if (so.forklift) { const fx = 2400; rr(g, fx, FLOOR - 160, 200, 120, 10); g.fillStyle = '#F2C230'; g.fill(); circ(g, fx + 40, FLOOR - 30, 30, '#1E1E22'); circ(g, fx + 160, FLOOR - 30, 30, '#1E1E22'); line(g, [[fx + 220, FLOOR - 280], [fx + 220, FLOOR - 10]], '#3A3D46', 10); } }
Object.assign(WSETS, {
  street: { floor: FLOOR, bounds: [-2200, 6000, FLOOR + 600, -1500], anchors: { sky: (sc, t, c) => [c.x, c.y - 360 / c.z, 140 / c.z] }, draw: drawStreet },
  van: { floor: FLOOR, bounds: [-200, 2300, FLOOR + 400, -200], anchors: { mirror: () => WSETS.van.mirrorAt || [1820, 240, 90] }, draw: drawVan },
  bus: { floor: FLOOR, bounds: [-900, 3000, FLOOR + 400, -400], anchors: { window: () => WSETS.bus.winAt || [1160, 340, 120] }, draw: drawBus },
  elevator: { floor: FLOOR, bounds: [0, 2400, FLOOR + 400, -300], anchors: { doors: [2100, 500, 140] }, draw: drawElevator },
  tunnel: { floor: FLOOR, bounds: [-600, 4200, FLOOR + 400, -400], anchors: { mouth: (sc, t, c) => [Math.min(c.x + 600, 3400), 500, 160] }, draw: drawTunnel },
});
export { KEYS };
