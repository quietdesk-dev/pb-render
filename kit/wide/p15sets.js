// kit/wide/p15sets.js: p15 ($1 every time someone says your name) sets, real size. draw(g, tl, view, so, t).
// TURNER (Turner's Diner: the front window onto Main Street, the door + its bell, EIGHT stools, the red counter (a fore item: staff stand
//   behind it, customers sit in front with front: true), the grill, the pie case, the cash register with its drawer, Grandpa's 1985 photo,
//   so.night (after closing: one lamp), so.closed (the door sign), so.sayName (the "SAY HIS NAME" sign), so.notice (Pratt's notice on the door))
// OFFICE (the principal's office: the desk (fore), the security monitor (so.monitor), the lunch-fund box, the window)
// STADIUM15 (a small-town football stadium at night: the light towers, the home stands rising to the press box with its back stairs,
//   the front rail, the field, the scoreboard "HOME 14 · VISITORS 17", the big screen at the end zone (so.screen(g, tl, w, h)),
//   so.stand 0-1 = the stands on their feet, so.lightsOff (the lights click off), so.empty)
import './p14sets.js';
import { rr, circ, ell, poly, line, glow, rng, shade } from '../engine.js';
import { scaleMark } from './people.js';
import { WSETS, FLOOR, IN } from './wsets.js';
import { KEYS, keyBox, txt, sky, crowd } from './p11sets.js';
const I = (n) => n * IN, { sin, cos, max, min, floor, abs, PI } = Math;
const sm = (g, name, px, x, base) => { g.save(); g.translate(x, base); scaleMark(g, name, px, { base, s0: 1 }); g.restore(); };
// ---------- TURNER'S DINER ----------
export const TUR = { winX0: -1500, winX1: -500, doorX: -380, stools: [560, 860, 1160, 1460, 1760, 2060, 2360, 2660], counterX0: 380, counterX1: 2900, grillX: 1200, pieX: 2120, regX: 2560, photoX: 2850, signX: 2380, lampX: 2500 };
function drawTurner(g, tl, v, so, t) { const night = so.night, fn = (q) => (typeof q === 'function' ? q(tl) : q), closed = fn(so.closed), sayName = fn(so.sayName);
  g.fillStyle = night ? '#4A3A30' : '#F2E2C6'; g.fillRect(v.x0 - 10, -1800, v.x1 - v.x0 + 20, FLOOR + 1800); rr(g, v.x0 - 10, FLOOR - I(40), v.x1 - v.x0 + 20, I(40), 0); g.fillStyle = night ? '#5A2A2A' : '#C0503A'; g.fill();
  for (let x = floor(v.x0 / 120) * 120; x < v.x1 + 120; x += 120) { rr(g, x, FLOOR, 60, 60, 0); g.fillStyle = (floor(x / 120) % 2) ? '#F4F4F4' : '#16161A'; g.fill(); } g.fillStyle = night ? '#2A2A2E' : '#16161A'; g.fillRect(v.x0 - 10, FLOOR + 60, v.x1 - v.x0 + 20, 1600);
  // the front window onto Main Street + the door with its bell + sign
  rr(g, TUR.winX0, FLOOR - I(84), TUR.winX1 - TUR.winX0, I(60), 6); g.fillStyle = night ? '#0E1430' : '#BFE3FF'; g.fill(); if (!night) { rr(g, TUR.winX0 + 60, FLOOR - I(44), 300, 120, 6); g.fillStyle = '#9A4A3A'; g.fill(); } txt(g, "TURNER'S", (TUR.winX0 + TUR.winX1) / 2, FLOOR - I(76), 70, '#E8473B', { fit: 700 });
  if (so.faces) for (let k = 0; k < 3; k++) { circ(g, TUR.winX0 + 220 + k * 260, FLOOR - I(52), I(5), '#16161A'); circ(g, TUR.winX0 + 210 + k * 260, FLOOR - I(53), 10, '#FFFFFF'); circ(g, TUR.winX0 + 236 + k * 260, FLOOR - I(53), 10, '#FFFFFF'); }
  rr(g, TUR.doorX, FLOOR - I(84), I(36), I(84), 3); g.fillStyle = '#8A5E3A'; g.fill(); rr(g, TUR.doorX + 30, FLOOR - I(76), I(36) - 60, I(30), 4); g.fillStyle = night ? '#0E1430' : '#BFE3FF'; g.fill(); sm(g, 'door', I(84), TUR.doorX + I(18), FLOOR);
  rr(g, TUR.doorX + 60, FLOOR - I(60), I(36) - 120, 70, 6); g.fillStyle = closed ? '#E8473B' : '#2BA84A'; g.fill(); txt(g, closed ? 'CLOSED' : 'OPEN', TUR.doorX + I(18), FLOOR - I(60) + 35, 34, '#FFFFFF', { fit: I(36) - 140 });
  if (so.notice) { rr(g, TUR.doorX + 50, FLOOR - I(74), I(8.5) * 1.6, I(11) * 1.6, 2); g.fillStyle = '#FAFAF6'; g.fill(); txt(g, 'NOTICE', TUR.doorX + 50 + I(8.5) * 0.8, FLOOR - I(74) + 40, 26, '#E8473B', { fit: I(8.5) * 1.4 }); txt(g, 'CLOSING', TUR.doorX + 50 + I(8.5) * 0.8, FLOOR - I(74) + 90, 22, '#16161A', { fit: I(8.5) * 1.4 }); keyBox(g, TUR.doorX + 50, FLOOR - I(74), TUR.doorX + 50 + I(8.5) * 1.6, FLOOR - I(74) + I(11) * 1.6, 'the notice'); }
  const bell = so.bell != null && tl > so.bell && tl < so.bell + 0.8 ? sin((tl - so.bell) * 30) * 0.4 : 0; g.save(); g.translate(TUR.doorX + I(18), FLOOR - I(86)); g.rotate(bell); poly(g, [[-26, 0], [26, 0], [16, -36], [-16, -36]], '#C9A040'); g.restore();
  // the back wall: the grill (Mom), shelves, the pie case shelf, Grandpa's photo, the clock; the stools (customers sit on them, front: true)
  rr(g, TUR.grillX - 260, FLOOR - I(36), 520, I(36), 6); g.fillStyle = '#5A606C'; g.fill(); rr(g, TUR.grillX - 280, FLOOR - I(36) - 18, 560, 22, 4); g.fillStyle = '#2E3038'; g.fill(); rr(g, TUR.grillX - 300, FLOOR - I(96), 600, 220, 10); g.fillStyle = '#9AA0AA'; g.fill();
  for (let k = 0; k < 3; k++) { rr(g, 400 + k * 900, FLOOR - I(72), 600, 18, 3); g.fillStyle = '#8A5E3A'; g.fill(); for (let j = 0; j < 4; j++) { rr(g, 430 + k * 900 + j * 140, FLOOR - I(72) - 90, 90, 90, 8); g.fillStyle = ['#F4F4F4', '#E8D24A', '#C0503A', '#6FB8F0'][j]; g.fill(); } }
  const px = TUR.photoX, py = FLOOR - I(70); rr(g, px, py, I(16), I(12), 4); g.fillStyle = '#6E4A2E'; g.fill(); rr(g, px + 14, py + 14, I(16) - 28, I(12) - 28, 2); g.fillStyle = '#E8D8B8'; g.fill(); circ(g, px + I(8), py + I(5), 26, '#16161A'); txt(g, '1985', px + I(8), py + I(10), 26, '#6E4A2E', { fit: I(16) - 40 }); keyBox(g, px, py, px + I(16), py + I(12), 'the photo');
  if (sayName) { const sx = TUR.signX, sy = FLOOR - I(64); rr(g, sx, sy, I(24), I(9), 6); g.fillStyle = '#FFD21F'; g.fill(); txt(g, 'SAY HIS NAME', sx + I(12), sy + I(4.5), 44, '#16161A', { fit: I(24) - 30 }); keyBox(g, sx, sy, sx + I(24), sy + I(9), 'the say-his-name sign', 'story'); }
  circ(g, 1700, FLOOR - I(92), 56, '#F4F4F4'); line(g, [[1700, FLOOR - I(92)], [1700 + 30 * cos(t * 0.2), FLOOR - I(92) - 30 * sin(t * 0.2)]], '#16161A', 5);
  if (night) { line(g, [[TUR.lampX, -400], [TUR.lampX, FLOOR - I(80)]], '#16161A', 4); poly(g, [[TUR.lampX - 70, FLOOR - I(80)], [TUR.lampX + 70, FLOOR - I(80)], [TUR.lampX + 40, FLOOR - I(86)], [TUR.lampX - 40, FLOOR - I(86)]], '#2E3038'); glow(g, TUR.lampX, FLOOR - I(70), 900, '#FFD98A', 0.35); }
  for (const sx of TUR.stools) { globalThis.SEATS && globalThis.SEATS.push([sx - 70, sx + 70, FLOOR - I(30)]); rr(g, sx - 10, FLOOR - I(30), 20, I(30), 3); g.fillStyle = '#9AA0AA'; g.fill(); ell(g, sx, FLOOR - I(30), 70, 20, 0, '#C0272D'); ell(g, sx, FLOOR - 6, 60, 10, 0, '#5A606C'); } sm(g, 'barStool', I(30), TUR.stools[0], FLOOR); }
// the counter (a fore item so the staff stand behind it), the pie case, the register (o.drawer(tl) 0-1 open, o.bills(tl) piles on the counter)
export const counter15 = (o = {}) => (g, tl, v, t) => { rr(g, TUR.counterX0, FLOOR - I(42), TUR.counterX1 - TUR.counterX0, I(42) - I(10), 4); g.fillStyle = '#C0272D'; g.fill(); rr(g, TUR.counterX0 - 20, FLOOR - I(42) - 20, TUR.counterX1 - TUR.counterX0 + 40, 26, 6); g.fillStyle = '#E8E4DA'; g.fill();
  for (let x = TUR.counterX0 + 60; x < TUR.counterX1; x += 200) line(g, [[x, FLOOR - I(36)], [x, FLOOR - I(14)]], 'rgba(0,0,0,0.12)', 4); sm(g, 'counterH', I(42), (TUR.counterX0 + TUR.counterX1) / 2, FLOOR);
  const p = TUR.pieX; rr(g, p - 120, FLOOR - I(42) - 200, 240, 200, 10); g.fillStyle = 'rgba(220,240,255,0.45)'; g.fill(); for (let k = 0; k < 2; k++) { ell(g, p, FLOOR - I(42) - 40 - k * 90, 80, 22, 0, '#E8B86A'); }
  const r = TUR.regX, dr = o.drawer ? o.drawer(tl) : 0; rr(g, r - 110, FLOOR - I(42) - 230, 220, 210, 12); g.fillStyle = '#8A8E96'; g.fill(); rr(g, r - 90, FLOOR - I(42) - 210, 180, 70, 6); g.fillStyle = '#2BE0D0'; g.fill(); rr(g, r - 120 + dr * 140, FLOOR - I(42) - 30, 240, 40, 6); g.fillStyle = '#5A606C'; g.fill();
  if (dr > 0.5) for (let k = 0; k < 4; k++) { rr(g, r - 100 + dr * 140 + k * 50, FLOOR - I(42) - 36, 40, 14, 2); g.fillStyle = '#7FB069'; g.fill(); }
  const nb = o.bills ? o.bills(tl) : 0; for (let k = 0; k < nb; k++) { rr(g, r - 420 + (k % 4) * 70, FLOOR - I(42) - 24 - floor(k / 4) * 8, I(6) * 0.9, 20, 2); g.fillStyle = '#7FB069'; g.fill(); }
  if (o.envelopes) for (let k = 0; k < 4; k++) { rr(g, r - 260 + k * 16, FLOOR - I(42) - 34 - k * 6, 150, 70, 3); g.fillStyle = '#FAFAF6'; g.fill(); txt(g, 'PAST DUE', r - 185 + k * 16, FLOOR - I(42) - k * 6, 18, '#E8473B', { fit: 130 }); } };
// ---------- OFFICE: the principal's office ----------
export const OFC = { deskX: 1000, monX: 1250, boxX: 1650, winX: 300 };
function drawOffice(g, tl, v, so, t) { g.fillStyle = '#DCD6C8'; g.fillRect(v.x0 - 10, -1800, v.x1 - v.x0 + 20, FLOOR + 1800); rr(g, OFC.winX, FLOOR - I(80), I(40), I(44), 4); g.fillStyle = '#BFE3FF'; g.fill(); line(g, [[OFC.winX + I(20), FLOOR - I(80)], [OFC.winX + I(20), FLOOR - I(36)]], '#F4F4F4', 10);
  for (let k = 0; k < 3; k++) { rr(g, 1800 + k * 160, FLOOR - I(84), 120, 150, 4); g.fillStyle = ['#2E6FD8', '#E8473B', '#2BA84A'][k]; g.fill(); }
  g.fillStyle = '#8A7A68'; g.fillRect(v.x0 - 10, FLOOR, v.x1 - v.x0 + 20, 1600); }
export const desk15 = (o = {}) => (g, tl, v, t) => { const x = OFC.deskX; rr(g, x - I(30), FLOOR - I(30), I(60), I(30), 6); g.fillStyle = '#6E4A2E'; g.fill(); rr(g, x - I(30) - 20, FLOOR - I(30) - 16, I(60) + 40, 20, 4); g.fillStyle = '#8A5E3A'; g.fill(); sm(g, 'desk', I(29), x, FLOOR);
  const mx = OFC.monX, my = FLOOR - I(30) - 16; rr(g, mx - I(10), my - I(14), I(20), I(13), 6); g.fillStyle = '#16161A'; g.fill(); rr(g, mx - I(10) + 12, my - I(14) + 12, I(20) - 24, I(13) - 24, 3); g.fillStyle = '#2A3A4A'; g.fill();
  if (o.monitor) { g.save(); g.beginPath(); g.rect(mx - I(10) + 12, my - I(14) + 12, I(20) - 24, I(13) - 24); g.clip(); o.monitor(g, mx, my - I(7.5), tl); g.restore(); } keyBox(g, mx - I(10), my - I(14), mx + I(10), my - I(1), 'the security monitor', 'story');
  if (o.envelope) { rr(g, x - 300, my - 30, 170, 80, 3); g.fillStyle = '#FAFAF6'; g.fill(); }
  const nb = o.bills ? o.bills(tl) : 0; for (let k = 0; k < nb; k++) { g.save(); g.translate(x - 80 + k * 26, my - 10); g.rotate(-0.4 + k * 0.1); rr(g, 0, -10, I(6) * 0.8, 20, 2); g.fillStyle = '#7FB069'; g.fill(); g.restore(); }
  const bx = OFC.boxX; rr(g, bx, FLOOR - I(30) - 16 - 140, 180, 140, 8); g.fillStyle = '#F7C626'; g.fill(); txt(g, 'LUNCH FUND', bx + 90, FLOOR - I(30) - 16 - 70, 22, '#16161A', { fit: 160 }); };
// ---------- STADIUM15 ----------
export const STA = { pressX0: -900, pressX1: 600, railX0: -1400, railX1: 2800, fieldX0: 3000, screenX: 6200, boardX: 4400, stairsX: 700, tierH: 150 };
const tierY = (k) => FLOOR - 130 - k * STA.tierH;   // the k-th row of the stands (k = 0 at the rail)
export const SEAT = (k) => tierY(k) + 40;   // a person sitting/standing on row k (their floor)
function drawStadium15(g, tl, v, so, t) { const off = so.lightsOff ? so.lightsOff(tl) : 0; sky(g, v, -3200, FLOOR - 300, '#050818', '#141C38');
  for (const lx of [-1600, 3600, 7600]) { line(g, [[lx, FLOOR], [lx, -2600]], '#2A2C32', 26); rr(g, lx - 220, -2800, 440, 220, 10); g.fillStyle = '#3A3C42'; g.fill(); for (let k = 0; k < 8; k++) { circ(g, lx - 170 + (k % 4) * 110, -2740 + floor(k / 4) * 100, 34, off > 0.5 ? '#3A3A40' : '#FFF8D8'); } if (off < 0.5) glow(g, lx, -2700, 1400, '#FFF8D8', 0.18); }
  // the field + the end-zone screen + the scoreboard
  g.fillStyle = '#2E7A3A'; g.fillRect(STA.fieldX0, FLOOR - 40, v.x1 + 4000, 1600); for (let x = STA.fieldX0 + 300; x < v.x1 + 600; x += 600) line(g, [[x, FLOOR - 30], [x - 300, FLOOR + 900]], 'rgba(255,255,255,0.7)', 8);
  const bx = STA.boardX, by = -1500; rr(g, bx - 500, by, 1000, 360, 14); g.fillStyle = '#16161A'; g.fill(); txt(g, 'HOME 14', bx - 220, by + 180, 90, '#FF4B4B', { fit: 420 }); txt(g, 'VISITORS 17', bx + 230, by + 180, 70, '#FFFFFF', { fit: 440 }); keyBox(g, bx - 500, by, bx + 500, by + 360, 'the scoreboard', 'story'); line(g, [[bx, by + 360], [bx, FLOOR - 40]], '#2A2C32', 30);
  const sx = STA.screenX, sy = -1700, sw = 1500, sh = 860; rr(g, sx - 20, sy - 20, sw + 40, sh + 40, 16); g.fillStyle = '#16161A'; g.fill(); rr(g, sx, sy, sw, sh, 8); g.fillStyle = '#10224A'; g.fill(); if (so.screen) { g.save(); g.beginPath(); g.rect(sx, sy, sw, sh); g.clip(); so.screen(g, tl, sx, sy, sw, sh, t); g.restore(); } keyBox(g, sx, sy, sx + sw, sy + sh, 'the big screen', 'story'); line(g, [[sx + sw / 2, sy + sh + 20], [sx + sw / 2, FLOOR - 40]], '#2A2C32', 40);
  // the home stands: tiers rising to the left, the crowd (on its feet with so.stand), the press box on top with its back stairs, the front rail
  const nT = 10; for (let k = 0; k < nT; k++) { const y = tierY(k), x1 = STA.railX1 - k * 60; globalThis.SEATS && globalThis.SEATS.push([STA.railX0 - 600, x1, y]); rr(g, STA.railX0 - 600, y, x1 - STA.railX0 + 600, STA.tierH, 0); g.fillStyle = k % 2 ? '#4A5266' : '#566078'; g.fill(); }
  if (!so.empty) { const st = so.stand ? so.stand(tl) : 0; for (let k = 1; k < nT; k++) crowd(g, STA.railX0 - 500, STA.railX1 - k * 60 - 200, tierY(k) - 30 - st * 40, 1, 0, t, v, { seed: 3 + k, s: 3.2, sp: 64, excite: so.cheer ? 1 : st > 0.5 ? 0.6 : 0, bench: 'rgba(0,0,0,0)' }); }
  const pY = tierY(nT) - I(96); rr(g, STA.pressX0, pY, STA.pressX1 - STA.pressX0, I(96), 6); g.fillStyle = '#C9CED6'; g.fill(); rr(g, STA.pressX0 + 60, pY + 80, STA.pressX1 - STA.pressX0 - 120, I(40), 6); g.fillStyle = '#16203A'; g.fill(); txt(g, 'PRESS', (STA.pressX0 + STA.pressX1) / 2, pY + 40, 56, '#E8473B', { fit: 400 });
  for (let s = 0; s < 8; s++) { rr(g, STA.stairsX + s * 60, pY + I(96) - s * 0 + s * 100, 220, 20, 3); g.fillStyle = '#7A808C'; g.fill(); }
  line(g, [[STA.railX0, FLOOR - 130], [STA.railX1, FLOOR - 130]], '#C9CED6', 10); for (let x = STA.railX0; x < STA.railX1; x += 300) line(g, [[x, FLOOR - 130], [x, FLOOR]], '#C9CED6', 8);
  g.fillStyle = '#3A3E48'; g.fillRect(v.x0 - 10, FLOOR, STA.fieldX0 - v.x0 + 10, 1600);
  if (off > 0) { g.save(); g.globalAlpha = min(0.75, off * 0.75); g.fillStyle = '#000'; g.fillRect(v.x0 - 10, v.y0 - 10, v.x1 - v.x0 + 20, v.y1 - v.y0 + 20); g.restore(); } }
export const PRESS_FLOOR = tierY(10);   // the press-box floor (people inside stand at this y)
// ---------- items ----------
// a dollar bill (o.fade(tl) 0-1 = gone), drawn at a hand's world point by the scene
export const billAt = (g, x, y, a = 1, rot = 0) => { g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(rot); rr(g, -I(3), -I(1.3), I(6), I(2.6), 2); g.fillStyle = '#9CCB86'; g.fill(); circ(g, 0, 0, I(0.8), '#5E8A4E'); g.restore(); };
export const nameTag = (g, x, y) => { rr(g, x - I(3), y - I(2), I(6), I(4), 4); g.fillStyle = '#FFD21F'; g.fill(); txt(g, "HI, I'M CALEB", x, y, 18, '#16161A', { fit: I(6) - 10 }); };
Object.assign(WSETS, {
  turner: { floor: FLOOR, bounds: [-1700, 3300, FLOOR + 500, -1800], anchors: { photo: [TUR.photoX + I(8), FLOOR - I(64), 120], register: [TUR.regX, FLOOR - I(42) - 120, 140], door: [TUR.doorX + I(18), FLOOR - I(50), 140] }, draw: drawTurner },
  office: { floor: FLOOR, bounds: [-200, 2600, FLOOR + 500, -1600], anchors: { monitor: [OFC.monX, FLOOR - I(44), 120] }, draw: drawOffice },
  stadium15: { floor: FLOOR, bounds: [-2400, 8400, FLOOR + 600, -3200], anchors: { screen: [STA.screenX + 750, -1270, 300], board: [STA.boardX, -1320, 200] }, story: [[STA.screenX, -1700, STA.screenX + 1500, -840]], draw: drawStadium15 },
});
export { KEYS };
