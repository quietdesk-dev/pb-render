// kit/wide/p17sets.js: p17 (only 1,000 left) sets, real size. draw(g, tl, view, so, t).
// HAM (Grandpa's garage: the workbench, the ham radio + its needle, the call-sign card, the lantern, the stool, the big paper wall map with pins)
// OVERPASS (you at the bridge rail; the frozen highway far below: rows of stopped cars, headlights; so.tod 'dawn' | 'dusk', so.snow 0-1)
// HWY (I-70 at road level: two lanes of stopped cars, the shoulder the pickup drives on, so.semiX, so.signX + so.sign, so.snowing)
// DITCH (the storm: whiteout, the road edge, the ditch; the mile marker at so.mileX; so.dark 0-1; so.morning = the blue morning road)
// CENTER (the snowy field at the center of the lower 48: the stone marker + flag; so.night = stars, the fire ring, the log/cooler seats)
// RADIO (the voices' rooms for the split screens: so.room 'tokyo' | 'santiago' | 'kenya' | 'norway' | 'scot' | 'ranch' | 'plow'; so.dim(tl) 0-1)
import './p09sets.js';
import './p14sets.js';
import { rr, circ, ell, poly, line, glow, rng, shade } from '../engine.js';
import { scaleMark } from './people.js';
import { WSETS, FLOOR, IN } from './wsets.js';
import { txt, sky } from './p11sets.js';
import { snow } from './p14sets.js';
const I = (n) => n * IN, { sin, cos, max, min, floor, abs, PI } = Math;
const sm = (g, name, px, x, base) => { g.save(); g.translate(x, base); scaleMark(g, name, px, { base, s0: 1 }); g.restore(); };
const seat = (x0, x1, y) => { if (globalThis.SEATS) globalThis.SEATS.push([x0, x1, y]); };
const ground = (g, v, y, col = '#F4F7FB') => { g.fillStyle = col; g.fillRect(v.x0 - 10, y, v.x1 - v.x0 + 20, 2400); };
const stars = (g, v, t, n = 140) => { const r = rng(5); for (let i = 0; i < n; i++) circ(g, v.x0 + r() * (v.x1 - v.x0), v.y0 + r() * (FLOOR - 300 - v.y0), r() * 2 + 1, `rgba(255,255,255,${0.35 + 0.5 * abs(sin(t * 1.7 + i))})`); };
const mtns = (g, v, base, col, cap = '#F4F7FB') => { const r = rng(9); for (let x = floor(v.x0 / 900) * 900 - 900; x < v.x1 + 900; x += 900) { const h = 520 + ((x * 7919) % 400 + 400) % 400; poly(g, [[x - 700, base], [x, base - h], [x + 700, base]], col); poly(g, [[x, base - h], [x - 150, base - h + 150 * 0.9], [x + 150, base - h + 150 * 0.9]], cap); } };
// a parked sedan (side view, real size 57 in tall): f = facing; o.lights = headlights on; o.snow = snow on the roof
export function sedanAt(g, x, base, col, o = {}) { const L = I(186), H = I(57), f = o.f || 1; g.save(); g.translate(x, base); g.scale(f * (o.k || 1), o.k || 1);
  poly(g, [[-L / 2, -I(14)], [-L / 2, -I(34)], [-L * 0.28, -I(36)], [-L * 0.16, -H], [L * 0.2, -H], [L * 0.32, -I(36)], [L / 2, -I(32)], [L / 2, -I(14)]], col);
  poly(g, [[-L * 0.13, -H + 12], [L * 0.18, -H + 12], [L * 0.28, -I(37)], [-L * 0.24, -I(37)]], 'rgba(170,196,224,0.75)'); line(g, [[L * 0.03, -H + 12], [L * 0.03, -I(37)]], shade(col, -0.3), 6);
  for (const wx of [-L * 0.3, L * 0.3]) { circ(g, wx, -I(13), I(13), '#1E1E22'); circ(g, wx, -I(13), I(6), '#8D939B'); }
  if (o.snow) { rr(g, -L * 0.17, -H - 18, L * 0.38, 22, 10); g.fillStyle = '#F4F7FB'; g.fill(); rr(g, -L / 2, -I(36) - 14, L * 0.22, 16, 8); g.fill(); rr(g, L * 0.3, -I(34) - 14, L * 0.2, 16, 8); g.fill(); }
  rr(g, L / 2 - 14, -I(30), 18, 26, 5); g.fillStyle = o.lights ? '#FFF4A0' : '#E8E2C4'; g.fill(); g.restore(); if (o.lights) glow(g, x + f * L * 0.55 * (o.k || 1), base - I(26) * (o.k || 1), 260 * (o.k || 1), '#FFF4C0', 0.4); if (!o.k) sm(g, 'sedan', H, x, base); }
// ---------- HAM: Grandpa's garage ----------
export const HAM = { doorX0: -300, doorX1: 500, benchX0: 760, benchX1: 2060, benchTop: FLOOR - I(36), radioX: 1420, lanternX: 1880, stoolX: 1230, mapX0: 2300, mapW: I(64), mapY0: FLOOR - I(86), mapH: I(38), shelfX: 3200 };
HAM.mapX1 = HAM.mapX0 + HAM.mapW; HAM.mapY1 = HAM.mapY0 + HAM.mapH;
// the paper map's pins (map space 0-1): Denver, Tokyo ... (the wall map is a world map: x = (lon + 170) / 340, y = (75 - lat) / 135)
export const MP = (lon, lat) => [(lon + 170) / 340, (75 - lat) / 135];
export const PINS = { denver: MP(-105, 39.7), tokyo: MP(139.7, 35.7), santiago: MP(-70.6, -33.4), norway: MP(10, 63), kenya: MP(36.8, -1.3), scotland: MP(-5, 57.5), wyoming: MP(-106, 42.8), center: MP(-98.6, 39.8),
  ...Object.fromEntries([[-74, 40.7], [-0.1, 51.5], [151, -33.9], [31, 30], [77, 28.6], [-46.6, -23.5], [18.4, -33.9], [100.5, 13.7], [37.6, 55.8], [-79.4, 43.7], [174.8, -36.8], [121, 14.6], [3.4, 6.5], [-99, 19.4], [12.5, 41.9], [126.9, 37.5], [-58.4, -34.6]].map(([a, b], i) => ['p' + i, MP(a, b)])) };
const LAND = [[-160, 70, -55, 15], [-118, 32, -78, 8], [-82, 12, -35, -55], [-10, 70, 40, 36], [-18, 35, 50, -35], [40, 72, 180, 10], [68, 35, 122, 5], [95, 22, 150, -10], [113, -12, 154, -38], [-52, 82, -20, 60]];
function paperMap(g, x0, y0, w, h, so, tl) { g.save(); rr(g, x0 - 10, y0 - 10, w + 20, h + 20, 6); g.fillStyle = '#C9B88A'; g.fill(); rr(g, x0, y0, w, h, 4); g.fillStyle = '#EAF2F6'; g.fill(); g.beginPath(); g.rect(x0, y0, w, h); g.clip();
  for (const [a, b, c, d] of LAND) { const P = (lon, lat) => [x0 + w * (lon + 170) / 340, y0 + h * (75 - lat) / 135], [ax, ay] = P(a, b), [cx, cy] = P(c, d); ell(g, (ax + cx) / 2, (ay + cy) / 2, abs(cx - ax) / 2, abs(cy - ay) / 2, 0, '#E7D6A8'); }
  const pins = so.pins ? so.pins(tl) : []; for (const [k, lab] of pins) { const p = PINS[k]; if (!p) continue; const px = x0 + p[0] * w, py = y0 + p[1] * h; line(g, [[px, py], [px + 6, py - 26]], '#5A5E68', 4); circ(g, px + 6, py - 28, 10, k === 'denver' ? '#2E6FD8' : k === 'center' ? '#2BA84A' : '#E8473B');
    if (lab) txt(g, lab, px + 6, py - 52, 22, '#16161A', { fit: 200 }); }
  if (so.ring) { const u = so.ring(tl); if (u > 0) { g.lineWidth = 8; g.strokeStyle = '#E8473B'; g.beginPath(); g.ellipse(x0 + w / 2, y0 + h * 0.5, w * 0.47, h * 0.44, 0, -PI / 2, -PI / 2 + 2 * PI * u); g.stroke(); } }
  if (so.route) { const u = so.route(tl), A = PINS.denver, B = PINS.center; if (u > 0) { g.setLineDash([12, 10]); line(g, [[x0 + A[0] * w, y0 + A[1] * h], [x0 + (A[0] + (B[0] - A[0]) * u) * w, y0 + (A[1] + (B[1] - A[1]) * u) * h]], '#16161A', 6); g.setLineDash([]); } }
  g.restore(); }
// the ham radio on the bench (front 14 in wide, 6 in tall): the dial glows when on, the needle jumps with o.needle(tl) 0-1
export function hamRadio(g, x, top, on, needle, tl) { const w = I(14), h = I(6); rr(g, x - w / 2, top - h, w, h, 8); g.fillStyle = '#2E3038'; g.fill(); rr(g, x - w / 2 + 14, top - h + 14, w * 0.5, h - 28, 6); g.fillStyle = on ? '#FFE9A8' : '#6A665A'; g.fill();
  if (on) glow(g, x - w / 4 + 14, top - h / 2, 160, '#FFD98A', 0.35); const a = -0.9 + 1.8 * (needle || 0); line(g, [[x - w / 4 + 14, top - 16], [x - w / 4 + 14 + sin(a) * 34, top - 16 - cos(a) * 34]], '#E8473B', 4);
  for (const k of [0, 1]) { circ(g, x + w * 0.18 + k * 50, top - h / 2, 16, '#16161A'); line(g, [[x + w * 0.18 + k * 50, top - h / 2], [x + w * 0.18 + k * 50 + 10 * cos(tl * (k ? 0.3 : 0.5)), top - h / 2 - 10 * sin(tl * (k ? 0.3 : 0.5))]], '#C9CED6', 3); }
  rr(g, x - w / 2 + 4, top - h - 30, 150, 32, 4); g.fillStyle = '#FFF6D8'; g.fill(); txt(g, 'KØRDN', x - w / 2 + 79, top - h - 14, 20, '#16161A', { fit: 140 }); sm(g, 'hamRadio', h, x, top); }
function drawHam(g, tl, v, so, t) { const lit = so.lantern ?? 1, day = so.day;
  g.fillStyle = day ? '#8C8A86' : '#3A3A40'; g.fillRect(v.x0 - 10, v.y0 - 10, v.x1 - v.x0 + 20, FLOOR - v.y0 + 10);
  for (let x = floor(v.x0 / I(16)) * I(16); x < v.x1; x += I(16)) line(g, [[x, v.y0], [x, FLOOR]], day ? 'rgba(0,0,0,0.06)' : 'rgba(0,0,0,0.12)', 3);
  // the roll-up door (left), a small window
  rr(g, HAM.doorX0, FLOOR - I(96), HAM.doorX1 - HAM.doorX0, I(96), 4); g.fillStyle = day ? '#C9CED6' : '#5A5E68'; g.fill(); for (let k = 1; k < 8; k++) line(g, [[HAM.doorX0, FLOOR - I(96) + k * I(12)], [HAM.doorX1, FLOOR - I(96) + k * I(12)]], day ? '#A8AEB8' : '#464A54', 4);
  rr(g, 3400, FLOOR - I(70), I(30), I(24), 4); g.fillStyle = day ? '#DCE8F4' : '#141A2C'; g.fill(); if (!day) stars(g, { x0: 3400, x1: 3400 + I(30), y0: FLOOR - I(70) }, t, 8);
  // the pegboard + tools over the bench
  rr(g, HAM.benchX0, FLOOR - I(84), HAM.benchX1 - HAM.benchX0, I(34), 4); g.fillStyle = '#B08A5A'; g.fill(); for (let x = HAM.benchX0 + 30; x < HAM.benchX1; x += 40) for (let y = FLOOR - I(80); y < FLOOR - I(52); y += 40) circ(g, x, y, 4, '#8A6A44');
  line(g, [[HAM.benchX0 + 120, FLOOR - I(76)], [HAM.benchX0 + 120, FLOOR - I(60)]], '#5A5E68', 14); rr(g, HAM.benchX0 + 240, FLOOR - I(64), I(14), I(4), 4); g.fillStyle = '#D11F2D'; g.fill(); line(g, [[HAM.benchX1 - 200, FLOOR - I(80)], [HAM.benchX1 - 260, FLOOR - I(58)]], '#8D939B', 10);
  // the bench + its shelf
  rr(g, HAM.benchX0, HAM.benchTop, HAM.benchX1 - HAM.benchX0, I(2.5), 4); g.fillStyle = '#7A5232'; g.fill(); for (const lx of [HAM.benchX0 + 40, HAM.benchX1 - 80]) { rr(g, lx, HAM.benchTop + I(2.5), I(4), FLOOR - HAM.benchTop - I(2.5), 3); g.fillStyle = '#5A3A22'; g.fill(); }
  rr(g, HAM.benchX0 + 40, FLOOR - I(10), HAM.benchX1 - HAM.benchX0 - 80, I(2), 3); g.fillStyle = '#5A3A22'; g.fill();
  // the radio (or the sheet over it), the mic stand, the lantern
  if (so.sheet == null || so.sheet(tl) >= 1) { hamRadio(g, HAM.radioX, HAM.benchTop, so.on ? so.on(tl) : 0, so.needle ? so.needle(tl, t) : 0, tl); line(g, [[HAM.radioX + I(10), HAM.benchTop], [HAM.radioX + I(12), HAM.benchTop - I(7)]], '#2E3038', 6); rr(g, HAM.radioX + I(8), HAM.benchTop - 8, I(6), 8, 3); g.fillStyle = '#2E3038'; g.fill(); }
  if (so.sheet) { const u = so.sheet(tl); if (u < 1) { const w = I(20), h = I(10) * (1 - 0.5 * u), x = HAM.radioX - w / 2 - u * 260, y = HAM.benchTop - h - u * 60; g.save(); g.globalAlpha *= 1 - max(0, (u - 0.6) / 0.4); poly(g, [[x, HAM.benchTop], [x + 40, y], [x + w - 30, y + 10], [x + w + 30, HAM.benchTop]], '#D8D2C2'); g.restore(); if (u > 0.1 && u < 0.95) for (let k = 0; k < 14; k++) circ(g, HAM.radioX - 200 + k * 40 + 30 * sin(k * 7 + t), HAM.benchTop - 100 - (u * 260 + k * 13) % 260, 5, 'rgba(220,210,190,0.7)'); } }
  rr(g, HAM.lanternX - I(3), HAM.benchTop - I(10), I(6), I(10), 6); g.fillStyle = '#2E3038'; g.fill(); rr(g, HAM.lanternX - I(2.2), HAM.benchTop - I(8.5), I(4.4), I(6.5), 4); g.fillStyle = lit ? '#FFE9A8' : '#6A665A'; g.fill();
  if (lit) { glow(g, HAM.lanternX, HAM.benchTop - I(6), 1100, '#FFD98A', 0.3 * lit); }
  // the wall map (paper, pinned), the shelf of boxes, the stool (a marked seat)
  paperMap(g, HAM.mapX0, HAM.mapY0, HAM.mapW, HAM.mapH, so, tl);
  for (let k = 0; k < 3; k++) { rr(g, HAM.shelfX, FLOOR - I(24) * (k + 1), I(36), I(2), 3); g.fillStyle = '#6E5A44'; g.fill(); for (let j = 0; j < 3; j++) { rr(g, HAM.shelfX + 20 + j * 100, FLOOR - I(24) * (k + 1) - I(10), 80, I(10), 4); g.fillStyle = ['#B08A5A', '#8A6A44', '#C9A882'][(j + k) % 3]; g.fill(); } }
  ground(g, v, FLOOR - 2, day ? '#9A9892' : '#4A4A50');
  if (so.stool !== false) { const sx = so.stoolX ?? HAM.stoolX, st = FLOOR - I(18); rr(g, sx - I(7), st, I(14), I(2), 6); g.fillStyle = '#B3262D'; g.fill(); for (const k of [-1, 1]) line(g, [[sx + k * I(5), st + I(2)], [sx + k * I(7), FLOOR]], '#5A5E68', 8); seat(sx - I(7), sx + I(7), st); } }
// ---------- OVERPASS: the bridge rail over the frozen highway ----------
function drawOverpass(g, tl, v, so, t) { const dusk = so.tod === 'dusk', sn = so.snow ?? 0.2;
  sky(g, v, -2200, FLOOR - 200, dusk ? '#2A2E50' : '#9AA8BC', dusk ? '#C9786A' : '#E8E2DA'); mtns(g, v, FLOOR - 340, dusk ? '#3A3E5C' : '#8D9AB0');
  const r = rng(3); for (let x = floor(v.x0 / 260) * 260; x < v.x1 + 260; x += 260) { const h = 220 + ((x * 31) % 260 + 260) % 260; rr(g, x, FLOOR - 340 - h, 200, h, 2); g.fillStyle = dusk ? '#2E3248' : '#A6AEBC'; g.fill(); }
  if (so.city) { ground(g, v, FLOOR - 4, '#B08A5A'); return; }
  // the highway far below (cars at 0.32 scale): 3 lanes each way, stopped
  g.fillStyle = dusk ? '#5A6070' : '#C9CFD8'; g.fillRect(v.x0 - 10, FLOOR - 340, v.x1 - v.x0 + 20, 400); for (const y of [FLOOR - 290, FLOOR - 200, FLOOR - 110]) line(g, [[v.x0, y], [v.x1, y]], dusk ? 'rgba(255,255,255,0.25)' : '#F4F7FB', 4);
  const cols = ['#2E6FD8', '#B3262D', '#5C6C8A', '#E8D24A', '#2E3038', '#F4F4F4', '#2BA84A'];
  for (const [k, y] of [[0, FLOOR - 300], [1, FLOOR - 230], [2, FLOOR - 160], [3, FLOOR - 70]].entries()) for (let x = floor(v.x0 / 330) * 330 - 330 + (k % 2) * 140; x < v.x1 + 330; x += 330) sedanAt(g, x, y[1], cols[abs(floor(x / 330) + k) % cols.length], { k: 0.32, f: k < 2 ? 1 : -1, lights: so.lights ?? !dusk, snow: sn > 0.3 });
  if (sn > 0) { g.save(); g.globalAlpha *= min(1, sn); g.fillStyle = 'rgba(244,247,251,0.55)'; g.fillRect(v.x0 - 10, FLOOR - 340, v.x1 - v.x0 + 20, 400); g.restore(); }
  // the bridge deck + the rail (you stand on the deck at FLOOR)
  ground(g, v, FLOOR - 4, '#B8BEC8'); rr(g, v.x0 - 10, FLOOR - I(42), v.x1 - v.x0 + 20, 22, 4); g.fillStyle = '#7A808C'; g.fill(); for (let x = floor(v.x0 / I(10)) * I(10); x < v.x1; x += I(10)) line(g, [[x, FLOOR - I(42)], [x, FLOOR - 10]], '#7A808C', 8);
  if (so.snowing) snow(g, v, t, 120, 0.8); }
// your bedroom wall with the big window (an ITEM: behind you, in front of the city): the window [x0, x1], sill at FLOOR - I(30)
export const roomWindow = (x0, x1) => (g, tl, v) => { const y0 = FLOOR - I(86), y1 = FLOOR - I(30), P = new Path2D(); P.rect(v.x0 - 10, v.y0 - 10, v.x1 - v.x0 + 20, FLOOR - v.y0 + 10); P.rect(x0, y0, x1 - x0, y1 - y0); g.fillStyle = '#C9C2D6'; g.fill(P, 'evenodd');
  g.lineWidth = 26; g.strokeStyle = '#F4F1EA'; g.strokeRect(x0, y0, x1 - x0, y1 - y0); line(g, [[(x0 + x1) / 2, y0], [(x0 + x1) / 2, y1]], '#F4F1EA', 14); rr(g, x0 - 40, y1, x1 - x0 + 80, 30, 4); g.fillStyle = '#F4F1EA'; g.fill();
  rr(g, x1 + 300, FLOOR - I(30), I(40), I(30), 6); g.fillStyle = '#5C6C8A'; g.fill(); rr(g, x1 + 330, FLOOR - I(26), I(14), I(8), 4); g.fillStyle = '#F4F4F4'; g.fill(); };
// ---------- HWY: I-70 at road level ----------
export const HW = { far: FLOOR - 120, mid: FLOOR + 10, shoulder: FLOOR + 200 };
function drawHwy(g, tl, v, so, t) { const night = so.night, dusk = so.dusk; sky(g, v, -2400, FLOOR - 300, night ? '#0A1024' : dusk ? '#4A4A6A' : '#A8B4C6', night ? '#1A2238' : '#DCE2EA'); poly(g, [[v.x0 - 10, FLOOR - 300], [v.x1 + 10, FLOOR - 340], [v.x1 + 10, FLOOR - 200], [v.x0 - 10, FLOOR - 200]], night ? '#1A2238' : '#E8ECF0');
  g.fillStyle = night ? '#3A4050' : '#9AA2AE'; g.fillRect(v.x0 - 10, FLOOR - 200, v.x1 - v.x0 + 20, HW.shoulder + 90 - (FLOOR - 200)); line(g, [[v.x0, HW.mid + 60], [v.x1, HW.mid + 60]], '#F7C626', 6); line(g, [[v.x0, HW.shoulder - 60], [v.x1, HW.shoulder - 60]], '#F4F7FB', 6);
  ground(g, v, HW.shoulder + 90, night ? '#AEB6C6' : '#F4F7FB');
  const cols = ['#2E6FD8', '#B3262D', '#5C6C8A', '#E8D24A', '#2E3038', '#F4F4F4', '#2BA84A', '#8A5A34'];
  for (const [k, y] of [[0, HW.far], [1, HW.mid]]) for (let x = floor(v.x0 / I(260)) * I(260) - I(260) + k * I(120); x < v.x1 + I(260); x += I(260)) { if (so.gapX != null && k === 1 && abs(x - so.gapX) < I(160)) continue; sedanAt(g, x, y, cols[abs(floor(x / I(260)) * 3 + k) % cols.length], { f: 1, snow: !!so.snowCars }); }
  if (so.signX != null) { const sx = so.signX; line(g, [[sx, HW.far - 20], [sx, HW.far - I(120)]], '#8D939B', 10); rr(g, sx - I(36), HW.far - I(150), I(72), I(36), 8); g.fillStyle = so.signCol || '#1E6E3A'; g.fill(); txt(g, so.sign || 'KANSAS', sx, HW.far - I(132), 70, '#FFFFFF', { fit: I(64) }); }
  if (so.snowing || night) snow(g, v, t, so.heavy ? 260 : 140, 0.85); }
// a semi stopped across the shoulder (cab + trailer, 13.5 ft): drawn at the shoulder depth
export const semiAt = (x, y = HW.shoulder) => (g) => { const L = I(640), H = I(162); rr(g, x - L / 2, y - H, L * 0.78, H - I(30), 6); g.fillStyle = '#E4E8EE'; g.fill(); txt(g, 'FREIGHT', x - L / 2 + L * 0.39, y - H / 2 - 20, 120, '#8D939B', { fit: L * 0.6 });
  rr(g, x - L / 2 + L * 0.8, y - I(120), L * 0.2, I(90), 10); g.fillStyle = '#2E6FD8'; g.fill(); rr(g, x - L / 2 + L * 0.84, y - I(110), L * 0.12, I(30), 6); g.fillStyle = 'rgba(170,196,224,0.8)'; g.fill();
  for (const wx of [0.08, 0.2, 0.62, 0.86, 0.95]) { circ(g, x - L / 2 + L * wx, y - I(20), I(20), '#1E1E22'); circ(g, x - L / 2 + L * wx, y - I(20), I(8), '#8D939B'); } sm(g, 'semi', H, x, y); };
// ---------- DITCH: the storm ----------
export const DIT = { road: FLOOR - 40, ditch: FLOOR + 120, mileX: 2600 };
function drawDitch(g, tl, v, so, t) { const dk = so.dark ? so.dark(tl) : 0.5, morn = so.morning;
  if (morn) { sky(g, v, -2400, FLOOR - 200, '#3A7AD8', '#BFE0FF'); mtns(g, v, FLOOR - 160, '#DCE8F4'); }
  else { g.fillStyle = shade('#8E9AAE', -0.5 * dk); g.fillRect(v.x0 - 10, v.y0 - 10, v.x1 - v.x0 + 20, FLOOR - v.y0 + 20); }
  g.fillStyle = morn ? '#E4ECF4' : shade('#C6CCD6', -0.4 * dk); g.fillRect(v.x0 - 10, DIT.road - 60, v.x1 - v.x0 + 20, 80); line(g, [[v.x0, DIT.road - 20], [v.x1, DIT.road - 20]], morn ? 'rgba(90,100,120,0.5)' : 'rgba(80,90,110,0.35)', 10);
  poly(g, [[v.x0 - 10, DIT.road + 20], [v.x1 + 10, DIT.road + 20], [v.x1 + 10, v.y1 + 10], [v.x0 - 10, v.y1 + 10]], morn ? '#F4F7FB' : shade('#DCE2EA', -0.4 * dk));
  if (so.mileX != null) { const mx = so.mileX; line(g, [[mx, DIT.road + 10], [mx, DIT.road - I(48)]], '#5A5E68', 8); rr(g, mx - I(9), DIT.road - I(66), I(18), I(24), 4); g.fillStyle = '#1E6E3A'; g.fill(); txt(g, 'MILE', mx, DIT.road - I(60), 26, '#FFFFFF', { fit: I(16) }); txt(g, '206', mx, DIT.road - I(50), 50, '#FFFFFF', { fit: I(16) }); rr(g, mx - I(14), DIT.road - I(10), I(28), I(14), 10); g.fillStyle = '#F4F7FB'; g.fill(); }
  if (!morn && !so.noSnow) { snow(g, v, t, so.heavy ? 320 : 200, 0.9); g.save(); g.globalAlpha *= 0.25 + 0.2 * sin(t * 0.7); g.fillStyle = '#F4F7FB'; g.fillRect(v.x0 - 10, v.y0 - 10, v.x1 - v.x0 + 20, v.y1 - v.y0 + 20); g.restore(); } }
// the snowplow (11 ft tall, an 11 ft blade, every light on): o.f facing, o.lights 0-1
export const plowAt = (xAt, o = {}) => (g, tl, v, t) => { const x = typeof xAt === 'function' ? xAt(tl) : xAt, y = o.y ?? DIT.road, f = o.f || 1, L = I(360), H = I(132), li = o.lights ?? 1; g.save(); g.translate(x, y); g.scale(f, 1);
  rr(g, -L / 2, -I(36), L * 0.92, I(9), 3); g.fillStyle = '#2E3038'; g.fill(); rr(g, -L / 2, -I(76), L * 0.58, I(40), 6); g.fillStyle = '#C9CED6'; g.fill(); line(g, [[-L / 2 + 10, -I(56)], [-L / 2 + L * 0.58 - 10, -I(56)]], '#A8AEB8', 6); rr(g, -L / 2 + L * 0.58, -H, L * 0.3, H - I(30), 10); g.fillStyle = '#E8762B'; g.fill(); rr(g, -L / 2 + L * 0.62, -H + I(12), L * 0.22, I(36), 6); g.fillStyle = 'rgba(170,196,224,0.85)'; g.fill();
  rr(g, -L / 2 + L * 0.58, -H - I(8), L * 0.3, I(8), 3); g.fillStyle = '#2E3038'; g.fill(); for (let k = 0; k < 4; k++) { const on = li > 0 && (floor(t * 4) + k) % 2 === 0; rr(g, -L / 2 + L * 0.6 + k * L * 0.07, -H - I(14), L * 0.05, I(6), 3); g.fillStyle = on ? '#FFB020' : '#7A5A20'; g.fill(); }
  poly(g, [[L / 2 - L * 0.1, -I(56)], [L / 2 + I(30), -I(70)], [L / 2 + I(40), -2], [L / 2 - L * 0.1, -2]], '#F7C626'); line(g, [[L / 2 + I(30), -I(70)], [L / 2 + I(40), -2]], '#C9A020', 10);
  for (const wx of [-0.36, -0.18, 0.2, 0.36]) { circ(g, wx * L, -I(22), I(22), '#1E1E22'); circ(g, wx * L, -I(22), I(9), '#8D939B'); } rr(g, L / 2 - L * 0.13, -I(52), 26, 30, 6); g.fillStyle = '#FFF4A0'; g.fill(); g.restore();
  if (li > 0) { glow(g, x + f * (L / 2 + 300), y - I(46), 900 * li, '#FFF4C0', 0.45 * li); glow(g, x + f * L * 0.2, y - H - I(10), 600 * li, '#FFB020', 0.25 * li); } sm(g, 'plow', H, x, y); };
// ---------- CENTER: the field + the marker ----------
export const CEN = { markerX: 1600, fireX: 2700, trucks: [-400, 3800, 5200] };
function drawCenter(g, tl, v, so, t) { const night = so.night; sky(g, v, -2600, FLOOR - 200, night ? '#060B24' : '#2E6FD8', night ? '#141A3C' : '#BFE0FF'); if (night) stars(g, v, t, 220);
  poly(g, [[v.x0 - 10, FLOOR - 220], [v.x1 + 10, FLOOR - 240], [v.x1 + 10, FLOOR], [v.x0 - 10, FLOOR]], night ? '#2A3048' : '#E4ECF6'); for (let x = floor(v.x0 / 900) * 900; x < v.x1 + 900; x += 900) { rr(g, x + 200, FLOOR - 300, 14, 90, 2); g.fillStyle = night ? '#1A1E2C' : '#8D939B'; g.fill(); }
  ground(g, v, FLOOR - 4, night ? '#8E96AE' : '#F4F7FB');
  // the stone marker (4 ft) + the 15 ft flag pole
  const mx = CEN.markerX; rr(g, mx - I(14), FLOOR - I(48), I(28), I(48), 10); g.fillStyle = night ? '#6A6E78' : '#A8A296'; g.fill(); rr(g, mx - I(10), FLOOR - I(40), I(20), I(12), 4); g.fillStyle = night ? '#5A5E68' : '#8A8478'; g.fill(); sm(g, 'marker4', I(48), mx, FLOOR);
  const px = mx + I(40); line(g, [[px, FLOOR], [px, FLOOR - I(180)]], '#C9CED6', 8); sm(g, 'flagPole', I(180), px, FLOOR); const fw = I(60), fh = I(36); g.save(); g.translate(px, FLOOR - I(180)); for (let k = 0; k < 13; k++) { const y0 = k * fh / 13, wv = (s) => 14 * sin(t * 4 - s * 0.012); g.beginPath(); g.moveTo(0, y0); for (let s = 0; s <= fw; s += 20) g.lineTo(s, y0 + wv(s)); for (let s = fw; s >= 0; s -= 20) g.lineTo(s, y0 + fh / 13 + wv(s)); g.closePath(); g.fillStyle = k % 2 ? '#F4F4F4' : '#B3262D'; g.fill(); }
  rr(g, 0, 0, fw * 0.4, fh * 7 / 13 + 10, 2); g.fillStyle = '#2E3A7A'; g.fill(); g.restore();
  if (night && so.fire !== false) { const fx = CEN.fireX; for (let k = 0; k < 9; k++) circ(g, fx - I(26) + k * I(6.5), FLOOR - 8, I(3.4), '#5A5E68'); for (let k = 0; k < 3; k++) poly(g, [[fx - I(14) + k * I(10), FLOOR - 10], [fx - I(10) + k * I(10) + 8 * sin(t * 9 + k), FLOOR - I(26) - 20 * abs(sin(t * 7 + k))], [fx - I(4) + k * I(10), FLOOR - 10]], ['#FF7A2A', '#FFD21F', '#FF5A2A'][k]);
    glow(g, fx, FLOOR - I(14), 1300, '#FF9A4A', 0.42 + 0.05 * sin(t * 11)); } }
// log / cooler seats around the fire (18 in), each a marked seat: [[x, kind], ...] at depth dy
export const seatsAt = (list, dy = 0) => (g) => { for (const [x, k] of list) { const y = FLOOR + dy, h = I(18); seat(x - I(14), x + I(14), y - h); if (k === 'log') { rr(g, x - I(16), y - h, I(32), h, h / 2); g.fillStyle = '#7A5232'; g.fill(); ell(g, x + I(15), y - h / 2, h / 4, h / 2, 0, '#C9A882'); } else { rr(g, x - I(14), y - h, I(28), h, 6); g.fillStyle = k === 'red' ? '#D11F2D' : '#2E6FD8'; g.fill(); rr(g, x - I(14), y - h, I(28), I(4), 4); g.fillStyle = '#F4F4F4'; g.fill(); } } };
// ---------- RADIO: the voices' rooms ----------
export const RAD = { deskX0: 900, deskX1: 2000, deskTop: FLOOR - I(30), radioX: 1300, chairX: 1720 };
function drawRadio(g, tl, v, so, t) { const R = so.room || 'tokyo', dim = so.dim ? so.dim(tl) : 0; const WALL = { tokyo: '#2A2E48', santiago: '#E4E2D6', kenya: '#5A5248', norway: '#C9D6E0', scot: '#D6CCB8', ranch: '#C9A882', plow: '#2E3038' }[R] || '#3A3A40';
  g.fillStyle = WALL; g.fillRect(v.x0 - 10, v.y0 - 10, v.x1 - v.x0 + 20, FLOOR - v.y0 + 10);
  if (R === 'plow') { rr(g, 300, FLOOR - I(100), 1500, I(56), 20); g.fillStyle = '#C9D6E4'; g.fill(); snow(g, { x0: 300, x1: 1800, y0: FLOOR - I(100), y1: FLOOR - I(44) }, t, 60, 0.9); rr(g, v.x0 - 10, FLOOR - I(44), v.x1 - v.x0 + 20, I(44), 4); g.fillStyle = '#1E2026'; g.fill(); for (let k = 0; k < 4; k++) circ(g, 600 + k * 260, FLOOR - I(30), 30, k % 2 ? '#FFB020' : '#2BE0D0'); }
  else if (R !== 'santiago' && R !== 'kenya') { const wx = 1060, wy = FLOOR - I(80), ww = I(40), wh = I(40); rr(g, wx - 12, wy - 12, ww + 24, wh + 24, 6); g.fillStyle = shade(WALL, -0.25); g.fill(); rr(g, wx, wy, ww, wh, 4);
    g.fillStyle = { tokyo: '#0A1024', santiago: '#9AC4E8', kenya: '#3A3A48', norway: '#5A86B8', scot: '#1A2440', ranch: '#E8B87A' }[R] || '#0A1024'; g.fill(); g.save(); g.beginPath(); g.rect(wx, wy, ww, wh); g.clip();
    if (R === 'tokyo') for (let k = 0; k < 9; k++) { rr(g, wx + k * 40, wy + wh - 80 - (k * 37) % 120, 34, 200, 2); g.fillStyle = '#16182A'; g.fill(); }
    if (R === 'norway') { g.fillStyle = '#2A4A6E'; g.fillRect(wx, wy + wh * 0.6, ww, wh); for (let k = 0; k < 3; k++) { rr(g, wx + 30 + k * 100, wy + wh * 0.45, 70, 50, 4); g.fillStyle = ['#B3262D', '#F7C626', '#F4F4F4'][k]; g.fill(); } }
    if (R === 'scot') { for (let k = 0; k < 3; k++) { g.save(); g.globalAlpha *= 0.25; poly(g, [[wx + ww / 2, wy + wh / 2], [wx + ww / 2 + 400 * cos(t * 0.6 + k * 2.1), wy + wh / 2 - 60], [wx + ww / 2 + 400 * cos(t * 0.6 + k * 2.1), wy + wh / 2 + 60]], '#FFF4C0'); g.restore(); } }
    if (R === 'ranch') { poly(g, [[wx, wy + wh * 0.7], [wx + ww, wy + wh * 0.55], [wx + ww, wy + wh], [wx, wy + wh]], '#F4F7FB'); }
    g.restore(); }
  if (R !== 'plow') {
    if (R === 'santiago') for (let s = 0; s < 3; s++) { rr(g, 1840, FLOOR - I(30) * (s + 1), 560, I(2), 2); g.fillStyle = '#8D939B'; g.fill(); for (let k = 0; k < 9; k++) { rr(g, 1850 + k * 60, FLOOR - I(30) * (s + 1) - I(7), 46, I(7), 4); g.fillStyle = ['#D11F2D', '#F7C626', '#2E6FD8', '#2BA84A'][(k + s) % 4]; g.fill(); } }
    if (R === 'kenya') { for (let k = 0; k < 4; k++) { line(g, [[1060 + k * 140, FLOOR - I(80)], [1060 + k * 140, FLOOR - I(64)]], '#8D939B', 10); } rr(g, 2000, FLOOR - I(20), I(30), I(20), 6); g.fillStyle = '#4A4E58'; g.fill(); }
    if (R === 'ranch') { rr(g, 2150, FLOOR - I(36), I(40), I(2), 3); g.fillStyle = '#7A5232'; g.fill(); ell(g, 2350, FLOOR - I(39), I(9), I(2), 0, '#7A5232'); rr(g, 2290, FLOOR - I(44), I(14), I(5), 8); g.fillStyle = '#7A5232'; g.fill(); }
    if (R === 'scot') { g.lineWidth = 10; g.strokeStyle = '#B8AC94'; g.beginPath(); g.arc(1000, FLOOR + 600, 1500, PI * 1.15, PI * 1.85); g.stroke(); } }
  // the desk + the radio + the desk mic
  rr(g, RAD.deskX0, RAD.deskTop, RAD.deskX1 - RAD.deskX0, I(2), 4); g.fillStyle = R === 'plow' ? '#2E3038' : '#6E5A44'; g.fill(); if (R !== 'plow') for (const lx of [RAD.deskX0 + 30, RAD.deskX1 - 60]) { rr(g, lx, RAD.deskTop + I(2), I(3), FLOOR - RAD.deskTop - I(2), 3); g.fillStyle = '#4A3A2E'; g.fill(); }
  hamRadio(g, RAD.radioX, RAD.deskTop, 1, 0.5 + 0.3 * sin(t * 5), tl); ground(g, v, FLOOR - 2, R === 'plow' ? '#16161A' : shade(WALL, -0.35));
  if (R !== 'tokyo' && R !== 'scot' && R !== 'plow') glow(g, 1000, FLOOR - I(70), 1000, '#FFF4E0', 0.15); else glow(g, RAD.radioX, RAD.deskTop - 40, 700, '#FFD98A', 0.3);
  if (dim > 0) { g.save(); g.globalAlpha *= 0.8 * dim; g.fillStyle = '#05060A'; g.fillRect(v.x0 - 10, v.y0 - 10, v.x1 - v.x0 + 20, v.y1 - v.y0 + 20); g.restore(); } }
// ---------- items ----------
// MOOSE (a big shaggy brown dog, 28 in at the shoulder, red collar): o.lie = lying down, o.run(tl), o.hop(tl), o.f
export const moose = (xAt, o = {}) => (g, tl, v, t) => { const x = typeof xAt === 'function' ? xAt(tl) : xAt, y = o.y ?? FLOOR, f = typeof o.f === 'function' ? o.f(tl) : o.f || 1, run = o.run ? o.run(tl) : 0, hop = o.hop ? o.hop(tl) : 0, lie = o.lie ? (typeof o.lie === 'function' ? o.lie(tl) : 1) : 0;
  const S = 28 / 22; g.save(); g.translate(x, y - hop); g.scale(f * S, S); const lg = (k) => 16 * sin(t * 14 * (run ? 1 : 0.1) + k * PI) * (run ? 1 : 0.2), ly = lie * I(10);
  if (!lie) for (const [k, lx] of [[0, -62], [1, -42], [1, 52], [0, 72]]) line(g, [[lx, -I(14)], [lx + lg(k), 0]], '#5A3A22', 16); else for (const lx of [40, 70]) line(g, [[lx, -12], [lx + 70, -8]], '#5A3A22', 14);
  g.translate(0, ly); ell(g, 0, -I(16), I(14), I(6), 0, '#8A5E3A'); for (let k = 0; k < 7; k++) ell(g, -I(12) + k * I(4), -I(10) + 4 * sin(k * 2.3), 18, 12, 0.4, '#7A5232');
  const hy = -I(22) + (lie ? I(5) : 0); circ(g, I(14), hy, I(4.6), '#8A5E3A'); ell(g, I(14) + 30, hy + 12, 22, 14, 0, '#6E4A2E'); circ(g, I(14) + 48, hy + 6, 7, '#16161A'); circ(g, I(14) + 12, hy - 8, 6, '#16161A'); ell(g, I(10), hy - 6, 12, 22, 0.5, '#5A3A22');
  line(g, [[I(10), hy + I(4)], [I(17), hy + I(4.6)]], '#D11F2D', 9); line(g, [[-I(14), -I(17)], [-I(14) - 36, -I(17) - 30 - 14 * sin(t * (run || hop ? 14 : 5))]], '#8A5E3A', 12); g.restore(); if (!lie) sm(g, 'dogL', I(28), x, y); };
// a sleeping bag on the floor + the camping stove with the pot of soup (steam)
export const bagAt = (x, col, dy = 0) => (g) => { rr(g, x - I(36), FLOOR + dy - I(6), I(72), I(6), I(3)); g.fillStyle = col; g.fill(); rr(g, x - I(36), FLOOR + dy - I(6), I(16), I(6), I(3)); g.fillStyle = shade(col, 0.25); g.fill(); };
export const stoveAt = (x) => (g, tl, v, t) => { rr(g, x - I(6), FLOOR - I(4), I(12), I(4), 4); g.fillStyle = '#5A5E68'; g.fill(); circ(g, x, FLOOR - I(4.5), I(3), '#2E6FD8'); rr(g, x - I(4), FLOOR - I(10), I(8), I(5.5), 6); g.fillStyle = '#8D939B'; g.fill(); glow(g, x, FLOOR - I(5), 260, '#6FA8FF', 0.25);
  for (let i = 0; i < 3; i++) { const u = (t * 0.6 + i / 3) % 1; g.save(); g.globalAlpha *= 0.45 * (1 - u); circ(g, x + 10 * sin(t * 2 + i), FLOOR - I(11) - u * 90, 8 + u * 16, '#FFFFFF'); g.restore(); } };
// the pickup tipped into the ditch (Rae's red truck, side view, nose down): ang radians
export const tiltTruck = (x, y, ang, draw) => (g, tl, v, t) => { g.save(); g.translate(x, y); g.rotate(ang); g.translate(-x, -y); draw(g, tl, v, t); g.restore(); };
// the pickup cab from the hood (front view): windshield, the three of them seated behind it (people are drawn behind; this is a FORE item with the
// windshield cut out). x = the cab's center; base = the hood line (people seated behind with clipBelow at the dash)
export const cabFront = (x, base, o = {}) => (g, tl, v, t) => { const w = I(70), col = o.col || '#B3262D'; const P = new Path2D(); P.rect(x - w / 2 - I(14), base - I(44), w + I(28), I(60)); const Wn = new Path2D(); Wn.moveTo(x - w / 2 + I(2), base - I(40)); Wn.lineTo(x + w / 2 - I(2), base - I(40)); Wn.lineTo(x + w / 2 + I(4), base - 6); Wn.lineTo(x - w / 2 - I(4), base - 6); Wn.closePath();
  if (globalThis.CABIN) globalThis.CABIN.push([x - w / 2 - I(14), base - I(44), x + w / 2 + I(14), base + I(16), x - w / 2, x + w / 2]);
  const B = new Path2D(); B.addPath(P); B.addPath(Wn); g.fillStyle = col; g.fill(B, 'evenodd'); g.save(); g.fillStyle = 'rgba(190,215,240,0.10)'; g.fill(Wn); g.restore(); rr(g, x - w / 2 - I(20), base - 4, w + I(40), I(24), 10); g.fillStyle = shade(col, -0.2); g.fill();
  rr(g, x - I(16), base + I(6), I(32), I(8), 4); g.fillStyle = '#C9CED6'; g.fill(); for (const k of [-1, 1]) { circ(g, x + k * (w / 2 + I(8)), base + I(8), I(5), '#FFF4A0'); } if (o.wipers) { const a = 0.6 * sin(t * 3); for (const k of [-0.25, 0.25]) line(g, [[x + k * w, base - 8], [x + k * w + sin(a) * I(22), base - 8 - cos(a) * I(22)]], '#16161A', 6); }
  if (o.snow) { snow(g, { x0: x - w / 2, x1: x + w / 2, y0: base - I(40), y1: base }, t, 40, 0.9); } };
// ---------- YARD17: snowy backyards (the neighbors' houses, bare trees) ----------
function drawYard17(g, tl, v, so, t) { sky(g, v, -1600, FLOOR - 200, '#8E9CB4', '#DCE2EA'); g.fillStyle = '#DCE2EA'; g.fillRect(v.x0 - 10, FLOOR - 200, v.x1 - v.x0 + 20, 220);
  const C = ['#B8C4D4', '#D8C8A8', '#C9A8A0', '#A8BCA8']; for (let x = floor(v.x0 / 1500) * 1500 - 1500; x < v.x1 + 1500; x += 1500) { const k = abs(floor(x / 1500)) % 4, b = FLOOR - I(40); rr(g, x + 100, b - I(110), I(150), I(110), 2); g.fillStyle = C[k]; g.fill(); poly(g, [[x + 60, b - I(110)], [x + 100 + I(75), b - I(150)], [x + 140 + I(150), b - I(110)]], '#5A5E68'); poly(g, [[x + 60, b - I(110)], [x + 100 + I(75), b - I(150)], [x + 140 + I(150), b - I(110)], [x + 100 + I(75), b - I(140)]], '#F4F7FB');
    for (const wx of [0.2, 0.62]) { rr(g, x + 100 + I(150) * wx, b - I(90), I(24), I(26), 3); g.fillStyle = '#5A6A84'; g.fill(); } }
  for (let x = floor(v.x0 / 1100) * 1100 + 500; x < v.x1 + 1100; x += 1100) { line(g, [[x, FLOOR - 10], [x, FLOOR - I(140)]], '#4A3A2E', 18); for (const [dx, dy] of [[-120, -I(100)], [110, -I(120)], [-60, -I(130)]]) line(g, [[x, FLOOR + dy + 60], [x + dx, FLOOR + dy - 40]], '#4A3A2E', 9); }
  ground(g, v, FLOOR - I(40), '#F4F7FB'); for (let x = floor(v.x0 / 300) * 300; x < v.x1; x += 300) ell(g, x + 80, FLOOR - I(40) + 30, 140, 16, 0, 'rgba(200,210,224,0.5)'); }
Object.assign(WSETS, {
  yard17: { floor: FLOOR, bounds: [-1400, 7800, FLOOR + 500, -1400], anchors: { sky: (sc, t, c) => [c.x, c.y - 300 / c.z, 140 / c.z] }, draw: drawYard17 },
  ham: { floor: FLOOR, bounds: [-600, 4200, FLOOR + 500, -900], anchors: { radio: [HAM.radioX, HAM.benchTop - I(4), 110], map: [HAM.mapX0 + HAM.mapW / 2, HAM.mapY0 + HAM.mapH / 2, 140], lantern: [HAM.lanternX, HAM.benchTop - I(6), 90] },
    story: [[HAM.mapX0 - 10, HAM.mapY0 - 10, HAM.mapX1 + 10, HAM.mapY1 + 10]], storyFrom: 999, draw: drawHam },
  overpass: { floor: FLOOR, bounds: [-2000, 5200, FLOOR + 500, -1600], anchors: { cars: (sc, t, c) => [c.x, FLOOR - 200, 120 / c.z] }, draw: drawOverpass },
  hwy: { floor: FLOOR, bounds: [-3000, 14000, FLOOR + 700, -2000], anchors: { cars: (sc, t, c) => [c.x, HW.mid - I(30), 120 / c.z] }, draw: drawHwy },
  ditch: { floor: FLOOR, bounds: [-2000, 7000, FLOOR + 700, -1800], anchors: { mile: [DIT.mileX, DIT.road - I(54), 100] }, draw: drawDitch },
  center: { floor: FLOOR, bounds: [-2600, 7600, FLOOR + 700, -2400], anchors: { marker: [CEN.markerX, FLOOR - I(30), 120], flag: [CEN.markerX + I(60), FLOOR - I(170), 120], fire: [CEN.fireX, FLOOR - I(16), 100] }, draw: drawCenter },
  radio: { floor: FLOOR, bounds: [-200, 2600, FLOOR + 300, -400], anchors: { radio: [RAD.radioX, RAD.deskTop - I(3), 100] }, draw: drawRadio },
});
