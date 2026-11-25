// kit/wide/p05sets.js: p05 (fake your own death) sets + items, real size. draw(g, tl, view, so, t). Every set has idle loops (motion study R6):
// clouds / leaves / birds, flames + smoke, a flickering streetlight, the ceiling fan, a ticking wall clock, TV flicker, water ripples, mist, scrolling bus windows.
// cem05 (the cemetery: chairs = marked seats, the casket, the photo on its easel, the stand, the oak, the gravel road)
// elm05 (Elm Street at night: the brick building, fire escape, the cat window, the alley + green back door; so.fireAt / lightsAt / dawn / trucks)
// pol05 (the detective room) | liv05 (your living room; so.shatterAt) | xing05 (the crossing + red light) | cabin05 (the cabin room: cot, TV so.tv, the red phone,
// the door + hasp, the clock) | lake05 (dock, pines, the boathouse across; so.night / dawn / mist / boatLight / fisher dock) | dam05 (white water, the road above)
// yard05 (your backyard at night: Ben's window, the fence, the trampoline) | bus05 (inside the school bus) | steps05 / hall05 / room05 (the courthouse)
// Reused: kitchen9 (p09: Leo's kitchen), stop (p14: the gas station), board (p14: inserts), p17 sedanAt, p18 schoolBus.
import './p19sets.js';
import './p14sets.js';
import './p09sets.js';
import { rr as rr0, circ, ell, poly, line, glow, shade } from '../engine.js';
// a rounded rect that never throws (negative sizes flip, the radius fits)
const rr = (g, x, y, w, h, r = 0) => { if (w < 0) { x += w; w = -w; } if (h < 0) { y += h; h = -h; } rr0(g, x, y, w, h, Math.max(0, Math.min(r, w / 2, h / 2))); };
import { WSETS, FLOOR, IN } from './wsets.js';
import { txt, sky, clouds, birds } from './p11sets.js';
import { sedanAt } from './p17sets.js';
const I = (n) => n * IN, { sin, cos, max, min, floor, abs, PI } = Math;
export const seat = (x0, x1, y) => { if (globalThis.SEATS) globalThis.SEATS.push([x0, x1, y]); };
const ground = (g, v, y, col) => { g.fillStyle = col; g.fillRect(v.x0 - 10, y, v.x1 - v.x0 + 20, 3000); };
const wallFill = (g, v, col, y1 = FLOOR) => { g.fillStyle = col; g.fillRect(v.x0 - 10, v.y0 - 10, v.x1 - v.x0 + 20, y1 - v.y0 + 10); };
const H = (n) => { const s = sin(n * 127.1) * 43758.5453; return s - floor(s); };
export const SEATH = I(18);
// a tree that sways (trunk at x, base y, size k)
export function oak(g, x, y, k, t, col = '#3E7A3A') { rr(g, x - 34 * k, y - 420 * k, 68 * k, 420 * k, 20 * k); g.fillStyle = '#5A3E2A'; g.fill(); const sw = sin(t * 0.8 + x) * 8 * k;
  for (const [dx, dy, r] of [[-150, -470, 170], [120, -500, 190], [0, -620, 200], [-60, -380, 150], [170, -380, 130]]) circ(g, x + (dx + sw * (dy / -500)) * k, y + dy * k, r * k, col);
  for (const [dx, dy, r] of [[-90, -560, 70], [80, -600, 60], [140, -440, 55]]) circ(g, x + (dx + sw) * k, y + dy * k, r * k, shade(col, 0.12)); }
export function pine(g, x, y, k, t, col = '#2E5A3A') { const sw = sin(t * 0.7 + x * 0.01) * 6 * k; rr(g, x - 10 * k, y - 80 * k, 20 * k, 80 * k, 4); g.fillStyle = '#4A3424'; g.fill();
  for (let i = 0; i < 4; i++) { const w = (150 - i * 30) * k, yy = y - 60 * k - i * 95 * k; poly(g, [[x - w + sw * i * 0.3, yy], [x + sw * (i + 1) * 0.4, yy - 170 * k], [x + w + sw * i * 0.3, yy]], i % 2 ? shade(col, 0.08) : col); } }
// ---------- cem05: the cemetery ----------
export const CEM = { chairX0: 600, chairX1: 2700, row: FLOOR, back: FLOOR - 90, casketX: 3150, easelX: 3500, standX: 3850, oakX: -150, roadY: FLOOR - 260, gate: 5200 };
export const CHAIRS = Array.from({ length: 8 }, (_, i) => CEM.chairX0 + i * 300);
function drawCem(g, tl, v, so, t) { sky(g, v, -1800, FLOOR - 200, so.dusk ? '#6A6E86' : '#8C9AAE', '#C9D2DC'); clouds(g, v, t, -500, 0.05); birds(g, v, t, -300);
  for (let x = floor(v.x0 / 900) * 900; x < v.x1 + 900; x += 900) { const h = 120 + H(x) * 120; ell(g, x + 300, CEM.roadY - 40, 600, h, 0, '#7A9A6A'); }
  ground(g, v, CEM.roadY - 40, '#6E9460'); rr(g, v.x0 - 10, CEM.roadY - 20, v.x1 - v.x0 + 20, 60, 4); g.fillStyle = '#B8B2A2'; g.fill(); for (let x = floor(v.x0 / 70) * 70; x < v.x1; x += 70) circ(g, x + H(x) * 30, CEM.roadY + H(x + 1) * 40, 4, '#9A9484');
  ground(g, v, CEM.roadY + 40, '#7FA86A');
  for (let k = 0; k < 14; k++) { const x = -400 + k * 420 + (k % 2) * 80, y = CEM.back - 30 - (k % 3) * 30; if (x > CEM.casketX - 300 && x < CEM.standX + 200) continue; rr(g, x, y - 110, 80, 110, 34); g.fillStyle = '#C9CED6'; g.fill(); rr(g, x + 6, y - 104, 68, 98, 30); g.fillStyle = '#DCE0E6'; g.fill(); line(g, [[x + 22, y - 70], [x + 58, y - 70]], '#9AA0A8', 3); }
  oak(g, CEM.oakX, CEM.back + 20, 1.25, t);
  // the casket + stand + flowers, the photo on its easel, the speaker's stand
  rr(g, CEM.casketX - 260, FLOOR - I(30), 520, I(6), 3); g.fillStyle = '#6A4A32'; g.fill(); for (const dx of [-230, 210]) { rr(g, CEM.casketX + dx, FLOOR - I(26), 20, I(26), 3); g.fill(); }
  rr(g, CEM.casketX - 250, FLOOR - I(52), 500, I(23), 26); g.fillStyle = '#D8B888'; g.fill(); rr(g, CEM.casketX - 250, FLOOR - I(40), 500, 8, 3); g.fillStyle = '#B8966A'; g.fill();
  for (let k = 0; k < 9; k++) circ(g, CEM.casketX - 120 + k * 30, FLOOR - I(53) - 8 * sin(k), 16, ['#F4F4F4', '#F2C2D2', '#FFD21F'][k % 3]);
  const ex = CEM.easelX; line(g, [[ex - 60, FLOOR], [ex, FLOOR - I(64)]], '#7A5A3A', 7); line(g, [[ex + 60, FLOOR], [ex, FLOOR - I(64)]], '#7A5A3A', 7); rr(g, ex - 95, FLOOR - I(64), 190, 230, 6); g.fillStyle = '#F4F1E8'; g.fill();
  rr(g, ex - 80, FLOOR - I(64) + 14, 160, 170, 4); g.fillStyle = '#9FD8E8'; g.fill(); circ(g, ex, FLOOR - I(64) + 80, 42, '#16161A'); circ(g, ex + 8, FLOOR - I(64) + 74, 7, '#FFFFFF'); circ(g, ex + 26, FLOOR - I(64) + 74, 7, '#FFFFFF'); g.beginPath(); g.arc(ex + 16, FLOOR - I(64) + 92, 10, 0.2, PI - 0.2); g.lineWidth = 3; g.strokeStyle = '#FFFFFF'; g.stroke();
  rr(g, ex - 52, FLOOR - I(64) + 122, 104, 60, 20); g.fillStyle = '#17B3A6'; g.fill();
  rr(g, CEM.standX - 50, FLOOR - I(44), 100, I(44), 6); g.fillStyle = '#8A6A4A'; g.fill(); rr(g, CEM.standX - 70, FLOOR - I(48), 140, 30, 6); g.fillStyle = '#7A5A3A'; g.fill();
  for (const x of CHAIRS) { chair5(g, x, FLOOR); if (so.emptyChair != null && abs(x - so.emptyChair) < 5) { circ(g, x + 10, FLOOR - SEATH - 14, 14, '#FFFFFF'); circ(g, x + 10, FLOOR - SEATH - 14, 5, '#FFD21F'); } seat(x - 70, x + 70, FLOOR - SEATH); } }
export const chair5 = (g, x, y, col = '#F4F4F4') => { rr(g, x - 60, y - SEATH - 10, 120, 16, 4); g.fillStyle = col; g.fill(); rr(g, x - 56, y - SEATH - 110, 14, 110, 4); g.fill(); for (const dx of [-50, 40]) { rr(g, x + dx, y - SEATH, 10, SEATH, 3); g.fill(); } };
// the folding chairs as a FORE item for the row (drawn in front of seated legs? no: behind people) -> an item that draws every chair at a row
export const chairsAt = (xs, y, o = {}) => (g) => { for (const x of xs) { if (o.skip && o.skip.includes(x)) continue; chair5(g, x, y); } };
// ---------- elm05: Elm Street at night ----------
export const ELM = { bX0: 600, bX1: 2600, floors: 4, flH: I(120), alleyX0: 2700, alleyX1: 4300, doorX: 3500, catX: 2200, lightX: [200, 1500, 3000, 4800], escX: 2620 };
function drawElm(g, tl, v, so, t) { const dawn = so.dawn ? 1 : 0, top = FLOOR - ELM.floors * ELM.flH;
  sky(g, v, -2000, FLOOR - 100, dawn ? '#E8A878' : '#0E1630', dawn ? '#F8D8A8' : '#2A3456'); if (!dawn) { circ(g, 3800, -700, 90, '#F4F1D8'); glow(g, 3800, -700, 400, '#F4F1D8', 0.25); for (let k = 0; k < 40; k++) { const x = H(k) * 7000 - 1500, y = -1800 + H(k + 9) * 1200, tw = 0.5 + 0.5 * sin(t * 2 + k); circ(g, x, y, 2 + tw * 2, `rgba(255,255,240,${0.4 + 0.5 * tw})`); } }
  for (let x = floor(v.x0 / 800) * 800; x < v.x1 + 800; x += 800) { if (x > ELM.bX0 - 700 && x < ELM.bX1) continue; const h = 500 + H(x) * 500; rr(g, x, FLOOR - h, 640, h, 2); g.fillStyle = dawn ? '#8A6A5A' : '#1A2038'; g.fill(); for (let y = FLOOR - h + 60; y < FLOOR - 120; y += 140) for (let wx = x + 50; wx < x + 600; wx += 140) { rr(g, wx, y, 70, 80, 3); g.fillStyle = H(wx + y) > 0.6 && !dawn ? '#F2D27A' : dawn ? '#6A4A3A' : '#2A3050'; g.fill(); } }
  // the brick building
  const burnt = so.dawn; rr(g, ELM.bX0, top, ELM.bX1 - ELM.bX0, FLOOR - top, 4); g.fillStyle = burnt ? '#2A2220' : '#8A3E2E'; g.fill();
  if (!burnt) for (let y = top + 30; y < FLOOR; y += 34) for (let x = ELM.bX0 + ((y / 34) % 2) * 40; x < ELM.bX1 - 40; x += 80) { rr(g, x, y, 74, 28, 2); g.fillStyle = '#9A4A36'; g.fill(); }
  const lit = (k) => so.lightsAt != null && tl > so.lightsAt + H(k) * 2.2;
  for (let f = 0; f < ELM.floors; f++) for (let k = 0; k < 5; k++) { const wx = ELM.bX0 + 140 + k * 380, wy = top + f * ELM.flH + 120; rr(g, wx, wy, 180, 260, 6); const on = (f === 0 && k === 4) || lit(f * 5 + k);
    g.fillStyle = burnt ? '#0E0A0A' : on ? '#F2D27A' : '#1E2440'; g.fill(); line(g, [[wx + 90, wy], [wx + 90, wy + 260]], burnt ? '#1A1414' : '#5A2A22', 6); if (on && !burnt) glow(g, wx + 90, wy + 130, 260, '#F2D27A', 0.2); }
  // the cat in the top window (its tail swings)
  if (!burnt && so.cat !== false) { const cx = ELM.bX0 + 140 + 4 * 380 + 90, cy = top + 120 + 230; rr(g, cx - 90, top + 120, 180, 260, 6); g.fillStyle = '#F2D27A'; g.fill(); ell(g, cx, cy - 30, 34, 44, 0, '#F28A2E'); circ(g, cx, cy - 86, 26, '#F28A2E'); poly(g, [[cx - 22, cy - 100], [cx - 14, cy - 126], [cx - 4, cy - 104]], '#F28A2E'); poly(g, [[cx + 22, cy - 100], [cx + 14, cy - 126], [cx + 4, cy - 104]], '#F28A2E');
    const a = sin(t * 2.2) * 0.6; g.beginPath(); g.moveTo(cx + 26, cy - 10); g.quadraticCurveTo(cx + 70, cy - 10 + 30 * a, cx + 64 + 20 * a, cy - 70); g.lineWidth = 12; g.strokeStyle = '#F28A2E'; g.lineCap = 'round'; g.stroke(); circ(g, cx - 9, cy - 90, 4, '#16161A'); circ(g, cx + 9, cy - 90, 4, '#16161A'); }
  // the fire escape
  for (let f = 1; f <= ELM.floors; f++) { const y = top + f * ELM.flH - 40; rr(g, ELM.escX - 20, y, 260, 12, 2); g.fillStyle = '#2A2A30'; g.fill(); for (let x = ELM.escX; x < ELM.escX + 240; x += 30) line(g, [[x, y], [x, y - 70]], '#2A2A30', 3); line(g, [[ELM.escX - 20, y - 70], [ELM.escX + 240, y - 70]], '#2A2A30', 4);
    if (f < ELM.floors) line(g, [[ELM.escX + 30, y], [ELM.escX + 210, y + ELM.flH - 40]], '#2A2A30', 6); }
  // the alley: back wall, the green door, trash cans
  rr(g, ELM.alleyX0, FLOOR - I(150), ELM.alleyX1 - ELM.alleyX0, I(150), 2); g.fillStyle = burnt ? '#2A2220' : '#5A3A30'; g.fill();
  rr(g, ELM.doorX - 90, FLOOR - I(84), 180, I(84), 4); g.fillStyle = burnt ? '#141010' : '#2E7A4A'; g.fill(); circ(g, ELM.doorX + 60, FLOOR - I(40), 7, '#C9A84A');
  for (const x of [ELM.doorX + 300, ELM.doorX + 430]) { rr(g, x, FLOOR - I(36), 110, I(36), 8); g.fillStyle = '#4A5A5A'; g.fill(); rr(g, x - 6, FLOOR - I(38), 122, 16, 6); g.fillStyle = '#5A6A6A'; g.fill(); }
  // streetlights (a soft breathing flicker)
  for (const x of ELM.lightX) { rr(g, x - 8, FLOOR - I(170), 16, I(170), 4); g.fillStyle = '#2A2A30'; g.fill(); rr(g, x - 8, FLOOR - I(170), 90, 14, 4); g.fill(); const fl = 0.85 + 0.15 * sin(t * 1.3 + x); if (!dawn) { glow(g, x + 70, FLOOR - I(165), 520, '#FFE6A0', 0.28 * fl); circ(g, x + 70, FLOOR - I(165) + 14, 18, '#FFF2C0'); } }
  ground(g, v, FLOOR, burnt ? '#5A5450' : '#3A3E4A'); rr(g, v.x0 - 10, FLOOR, v.x1 - v.x0 + 20, 26, 2); g.fillStyle = burnt ? '#7A7470' : '#5A5E6A'; g.fill();
  // the FIRE on the back door (so.fireAt): flames + smoke rising; firelight on the wall
  if (so.fireAt != null && tl > so.fireAt && !burnt) { const k = min(1, (tl - so.fireAt) / 1.2), fx = ELM.doorX; glow(g, fx, FLOOR - I(60), 900 * k, '#FF8A30', 0.45 * k);
    for (let i = 0; i < 14; i++) { const ph = (t * 1.6 + H(i)) % 1, x = fx - 110 + H(i + 3) * 220 + sin(t * 5 + i) * 14, h = (160 + H(i + 7) * 220) * k * (1 - ph * 0.5), y = FLOOR - ph * 120;
      g.beginPath(); g.moveTo(x - 34, y); g.quadraticCurveTo(x - 30, y - h * 0.6, x + sin(t * 7 + i) * 18, y - h); g.quadraticCurveTo(x + 30, y - h * 0.6, x + 34, y); g.closePath(); g.fillStyle = i % 3 ? '#FF8A30' : '#FFD25A'; g.fill(); }
    for (let i = 0; i < 8; i++) { const ph = (t * 0.25 + i / 8) % 1; circ(g, fx + sin(i * 3 + t) * 60 + ph * 120, FLOOR - I(80) - ph * 900, (60 + ph * 140) * k, `rgba(40,40,46,${0.5 * (1 - ph)})`); } }
  // fire trucks (so.trucks): red bodies, the lights turning
  if (so.trucks) for (const x of [ELM.bX0 - 400, ELM.alleyX0 + 200]) { rr(g, x, FLOOR + 60 - I(110), 900, I(96), 14); g.fillStyle = '#D8262D'; g.fill(); rr(g, x + 620, FLOOR + 60 - I(130), 260, I(40), 8); g.fillStyle = '#B81E24'; g.fill(); for (const wx of [x + 140, x + 720]) circ(g, wx, FLOOR + 60 - I(14), I(14), '#16161A'); const on = sin(t * 9) > 0; circ(g, x + 680, FLOOR + 60 - I(134), 20, on ? '#FF3B3B' : '#3B6BFF'); glow(g, x + 680, FLOOR + 60 - I(134), 300, on ? '#FF3B3B' : '#3B6BFF', 0.3); } }
// ---------- pol05: the detective room ----------
export const POL = { deskX0: 900, deskX1: 2100, deskTop: FLOOR - I(30), winX: 2600, fanX: 1500 };
function drawPol(g, tl, v, so, t) { wallFill(g, v, '#C9D2D8'); rr(g, v.x0 - 10, FLOOR - I(40), v.x1 - v.x0 + 20, I(40), 0); g.fillStyle = '#9AA8B0'; g.fill();
  rr(g, POL.winX, FLOOR - I(96), 600, I(56), 6); g.fillStyle = '#E8F0F4'; g.fill(); for (let y = FLOOR - I(96) + 20; y < FLOOR - I(40); y += 26) { rr(g, POL.winX, y, 600, 12, 2); g.fillStyle = '#C9D2D8'; g.fill(); }
  rr(g, 200, FLOOR - I(90), 300, 220, 4); g.fillStyle = '#F4F1E8'; g.fill(); for (let k = 0; k < 6; k++) { rr(g, 220 + (k % 3) * 92, FLOOR - I(90) + 20 + floor(k / 3) * 100, 80, 80, 2); g.fillStyle = ['#F2D27A', '#9FD8E8', '#F4A8C8'][k % 3]; g.fill(); }
  // the ceiling fan
  const fy = FLOOR - I(118); line(g, [[POL.fanX, v.y0], [POL.fanX, fy]], '#5A5E68', 6); ell(g, POL.fanX, fy, 40, 14, 0, '#5A5E68'); const a = t * 3.2; for (let k = 0; k < 4; k++) { const c = cos(a + k * PI / 2); ell(g, POL.fanX + c * 150, fy + 4, abs(c) * 140 + 10, 10, 0, '#7A7E88'); }
  ground(g, v, FLOOR, '#8A8E96');
  // the desk: files, the family photo, a coffee cup, the desk phone (its light blinks)
  rr(g, POL.deskX0, POL.deskTop, POL.deskX1 - POL.deskX0, I(3), 4); g.fillStyle = '#7A5A3A'; g.fill(); rr(g, POL.deskX0 + 20, POL.deskTop, 300, FLOOR - POL.deskTop, 4); g.fillStyle = '#6A4A32'; g.fill(); rr(g, POL.deskX1 - 320, POL.deskTop, 300, FLOOR - POL.deskTop, 4); g.fill();
  for (let k = 0; k < 3; k++) { rr(g, POL.deskX0 + 80, POL.deskTop - 14 - k * 12, 220, 12, 2); g.fillStyle = ['#F2D27A', '#E8B86A', '#F4F1E8'][k]; g.fill(); }
  rr(g, POL.deskX0 + 520, POL.deskTop - 120, 110, 120, 4); g.fillStyle = '#7A5A3A'; g.fill(); rr(g, POL.deskX0 + 530, POL.deskTop - 110, 90, 100, 2); g.fillStyle = '#9FC8E8'; g.fill(); circ(g, POL.deskX0 + 555, POL.deskTop - 64, 16, '#16161A'); circ(g, POL.deskX0 + 595, POL.deskTop - 58, 11, '#16161A');
  rr(g, POL.deskX1 - 260, POL.deskTop - 60, 120, 60, 8); g.fillStyle = '#2E3038'; g.fill(); circ(g, POL.deskX1 - 160, POL.deskTop - 48, 7, sin(t * 4) > 0 ? '#FF3B3B' : '#5A1A1A'); }
// ---------- liv05: your living room (so.shatterAt: the window bursts inward) ----------
export const LIV = { winX0: 1300, winX1: 2100, couchX0: 300, couchX1: 1100, lampX: 2400, tvX: 2900 };
function drawLiv(g, tl, v, so, t) { wallFill(g, v, '#E8D8B8'); for (let x = floor(v.x0 / 90) * 90; x < v.x1; x += 90) line(g, [[x, v.y0], [x, FLOOR]], 'rgba(160,120,80,0.12)', 4);
  const sh = so.shatterAt != null ? tl - so.shatterAt : -1, wy0 = FLOOR - I(84), wy1 = FLOOR - I(36);
  rr(g, LIV.winX0 - 20, wy0 - 20, LIV.winX1 - LIV.winX0 + 40, wy1 - wy0 + 40, 6); g.fillStyle = '#F4F4F4'; g.fill(); rr(g, LIV.winX0, wy0, LIV.winX1 - LIV.winX0, wy1 - wy0, 2); g.fillStyle = '#1A2440'; g.fill();
  if (sh < 0) { line(g, [[(LIV.winX0 + LIV.winX1) / 2, wy0], [(LIV.winX0 + LIV.winX1) / 2, wy1]], '#F4F4F4', 10); g.save(); g.globalAlpha *= 0.15; poly(g, [[LIV.winX0 + 60, wy0], [LIV.winX0 + 160, wy0], [LIV.winX0 + 40, wy1], [LIV.winX0 - 20 + 0, wy1]], '#FFFFFF'); g.restore(); }
  else { for (let k = 0; k < 9; k++) { const a = H(k) * PI * 2, r = 30 + H(k + 3) * 160; line(g, [[(LIV.winX0 + LIV.winX1) / 2, (wy0 + wy1) / 2], [(LIV.winX0 + LIV.winX1) / 2 + cos(a) * r * 2.4, (wy0 + wy1) / 2 + sin(a) * r]], '#C9D6E4', 3); }
    for (let k = 0; k < 18; k++) { const u = min(1, sh / 0.6), x = LIV.winX0 + H(k) * 800 + (H(k + 5) - 0.3) * 500 * u, y = wy1 + (FLOOR + 30 - wy1) * min(1, u * u * (0.6 + H(k + 9) * 0.6)); poly(g, [[x, y], [x + 18, y + 6], [x + 6, y + 16]], 'rgba(220,235,245,0.85)'); } }
  const cw = sin(t * 0.9) * 10; poly(g, [[LIV.winX0 - 60, wy0 - 40], [LIV.winX0 + 40, wy0 - 40], [LIV.winX0 + 20 + cw, FLOOR - I(20)], [LIV.winX0 - 80 + cw, FLOOR - I(20)]], '#C9504A'); poly(g, [[LIV.winX1 - 40, wy0 - 40], [LIV.winX1 + 60, wy0 - 40], [LIV.winX1 + 80 - cw, FLOOR - I(20)], [LIV.winX1 - 20 - cw, FLOOR - I(20)]], '#C9504A');
  // couch (a marked seat), lamp (glow breathes), the TV (blue flicker)
  rr(g, LIV.couchX0, FLOOR - I(34), LIV.couchX1 - LIV.couchX0, I(34), 30); g.fillStyle = '#5A7AA8'; g.fill(); rr(g, LIV.couchX0, FLOOR - I(20), LIV.couchX1 - LIV.couchX0, I(8), 10); g.fillStyle = '#6A8AB8'; g.fill(); seat(LIV.couchX0, LIV.couchX1, FLOOR - SEATH);
  line(g, [[LIV.lampX, FLOOR], [LIV.lampX, FLOOR - I(58)]], '#3A3E48', 6); poly(g, [[LIV.lampX - 70, FLOOR - I(58)], [LIV.lampX + 70, FLOOR - I(58)], [LIV.lampX + 45, FLOOR - I(70)], [LIV.lampX - 45, FLOOR - I(70)]], '#F2E6A6'); glow(g, LIV.lampX, FLOOR - I(62), 420, '#FFE6A0', 0.22 + 0.03 * sin(t * 1.1));
  rr(g, LIV.tvX - 200, FLOOR - I(56), 400, 240, 8); g.fillStyle = '#16161A'; g.fill(); rr(g, LIV.tvX - 186, FLOOR - I(56) + 14, 372, 212, 4); g.fillStyle = `rgb(${40 + 20 * sin(t * 3)},${70 + 20 * sin(t * 2.3)},${120 + 30 * sin(t * 1.7)})`; g.fill(); rr(g, LIV.tvX - 160, FLOOR - I(20), 320, I(20), 4); g.fillStyle = '#7A5A3A'; g.fill();
  ground(g, v, FLOOR, '#B88A5A'); rr(g, LIV.couchX0 - 100, FLOOR + 10, 1800, 60, 30); g.fillStyle = '#C9A8A0'; g.fill();
  if (sh >= 0) { const u = min(1, sh / 0.5), bx = (LIV.winX0 + LIV.winX1) / 2 - 600 * u, by = (wy0 + wy1) / 2 + (FLOOR + 20 - (wy0 + wy1) / 2) * u * u; if (!so.brickTaken || tl < so.brickTaken) { g.save(); g.translate(bx, by); g.rotate(u * 5); rr(g, -45, -20, 90, 40, 4); g.fillStyle = '#B3562D'; g.fill(); rr(g, -30, -24, 60, 48, 2); g.fillStyle = '#F4F4F0'; g.fill(); g.restore(); } } }
// ---------- xing05: the crossing + the red light ----------
export const XING = { lightX: 2400, curbX: 2900, road: FLOOR + 120 };
function drawXing(g, tl, v, so, t) { sky(g, v, -1800, FLOOR - 100, '#9FC3E8', '#E8F0F4'); clouds(g, v, t, -600, 0.06);
  for (let x = floor(v.x0 / 700) * 700; x < v.x1 + 700; x += 700) { const h = 340 + H(x) * 300; rr(g, x, FLOOR - h, 560, h - 40, 4); g.fillStyle = ['#E8C8A0', '#C9D6E4', '#D8B8B0'][floor(H(x + 2) * 3)]; g.fill(); for (let y = FLOOR - h + 50; y < FLOOR - 120; y += 120) for (let wx = x + 50; wx < x + 520; wx += 130) { rr(g, wx, y, 70, 70, 4); g.fillStyle = '#7AA0C8'; g.fill(); } }
  for (const x of [600, 1500, 3600, 4600]) oak(g, x, FLOOR - 40, 0.55, t, '#4E9A4A');
  ground(g, v, FLOOR - 40, '#C9CED6'); ground(g, v, FLOOR + 20, '#4A4E58'); for (let x = floor(v.x0 / 240) * 240; x < v.x1; x += 240) rr(g, x, XING.road + 30, 120, 10, 3), g.fillStyle = '#F4F1D8', g.fill();
  for (let k = 0; k < 6; k++) { rr(g, XING.lightX - 300 + k * 110, FLOOR + 30, 70, 300, 2); g.fillStyle = 'rgba(244,244,240,0.8)'; g.fill(); }
  const x = XING.lightX; rr(g, x - 10, FLOOR - I(150), 20, I(150) - 40, 4); g.fillStyle = '#2A2A30'; g.fill(); rr(g, x - 40, FLOOR - I(150), 80, 220, 12); g.fill(); circ(g, x, FLOOR - I(150) + 40, 26, '#FF3B3B'); glow(g, x, FLOOR - I(150) + 40, 160, '#FF3B3B', 0.3 + 0.05 * sin(t * 3)); circ(g, x, FLOOR - I(150) + 110, 26, '#3A3A1A'); circ(g, x, FLOOR - I(150) + 180, 26, '#1A3A1A'); }
// ---------- cabin05: inside the lake cabin ----------
export const CAB = { cotX0: 400, cotX1: 1300, tvX: 1700, tableX: 2500, phoneX: 3200, doorX: 3700, wallX: 4100, clockX: 2200, bathX: 4300 };
function drawCabin(g, tl, v, so, t) { const dark = so.night ? 1 : 0; wallFill(g, v, dark ? '#4A3A2E' : '#A8784A'); for (let y = floor(v.y0 / 46) * 46; y < FLOOR; y += 46) line(g, [[v.x0, y], [v.x1, y]], dark ? '#3A2C22' : '#8A6038', 4);
  rr(g, 900, FLOOR - I(90), 360, I(40), 6); g.fillStyle = '#F4F1E8'; g.fill(); rr(g, 916, FLOOR - I(90) + 16, 328, I(40) - 32, 2); g.fillStyle = dark ? '#141C2E' : so.noon ? '#B8D8F0' : '#9AB0C0'; g.fill(); for (const [x, k] of [[980, 0.4], [1100, 0.5], [1200, 0.35]]) pine(g, x, FLOOR - I(52), k * 0.5, t, dark ? '#16261E' : '#2E5A3A');
  // the wall clock (the second hand ticks: motion R6)
  const cx = CAB.clockX, cy = FLOOR - I(92); circ(g, cx, cy, 70, '#F4F1E8'); g.lineWidth = 6; g.strokeStyle = '#3A2C22'; g.beginPath(); g.arc(cx, cy, 70, 0, 2 * PI); g.stroke(); const s = floor(t) / 60 * 2 * PI; line(g, [[cx, cy], [cx + sin(s) * 58, cy - cos(s) * 58]], '#D8262D', 3); line(g, [[cx, cy], [cx + sin(t / 600) * 36, cy - cos(t / 600) * 36]], '#16161A', 6); line(g, [[cx, cy], [cx + sin(t / 50) * 50, cy - cos(t / 50) * 50]], '#16161A', 4);
  // the cot (marked seat), the TV on its cart (so.tv(g, tl, x, y, w, h) draws the screen; else snow), the table + two chairs
  rr(g, CAB.cotX0, FLOOR - I(18), CAB.cotX1 - CAB.cotX0, I(6), 6); g.fillStyle = '#5A6A4A'; g.fill(); rr(g, CAB.cotX0 + 20, FLOOR - I(22), 200, I(5), 10); g.fillStyle = '#F4F4F0'; g.fill(); for (const x of [CAB.cotX0 + 20, CAB.cotX1 - 40]) { rr(g, x, FLOOR - I(12), 16, I(12), 3); g.fillStyle = '#3A3E48'; g.fill(); } seat(CAB.cotX0, CAB.cotX1, FLOOR - SEATH);
  const tx = CAB.tvX, ty = FLOOR - I(50); rr(g, tx - 150, FLOOR - I(26), 300, I(26), 4); g.fillStyle = '#5A5E68'; g.fill(); rr(g, tx - 190, ty, 380, 280, 18); g.fillStyle = '#3A3028'; g.fill(); rr(g, tx - 168, ty + 20, 300, 230, 14);
  if (so.tv && (so.tvFrom == null || tl >= so.tvFrom)) { g.save(); g.clip(); so.tv(g, tl, tx - 168, ty + 20, 300, 230, t); g.restore(); glow(g, tx, ty + 130, 700, '#9FC8FF', 0.16 + 0.04 * sin(t * 7)); } else { g.fillStyle = '#2A2E34'; g.fill(); }
  circ(g, tx + 160, ty + 70, 9, '#C9A84A'); circ(g, tx + 160, ty + 110, 9, '#C9A84A');
  rr(g, CAB.tableX - 230, FLOOR - I(30), 460, I(3), 4); g.fillStyle = '#7A5A3A'; g.fill(); for (const dx of [-210, 190]) { rr(g, CAB.tableX + dx, FLOOR - I(28), 18, I(28), 3); g.fill(); }
  // the red house phone on the wall (handset on its hook unless so.handsetOff), coiled cord
  const px = CAB.phoneX, py = FLOOR - I(64); rr(g, px - 50, py, 100, 150, 12); g.fillStyle = '#C8262D'; g.fill(); if (!(so.handsetOff && so.handsetOff(tl))) { rr(g, px - 60, py - 20, 34, 170, 14); g.fillStyle = '#A81E24'; g.fill(); } for (let k = 0; k < 6; k++) circ(g, px - 30 + sin(k) * 4, py + 160 + k * 14, 8, '#A81E24');
  // the front door (a hasp + padlock outside: so.locked), the thin wall seam, the bathroom door
  rr(g, CAB.doorX - 100, FLOOR - I(84), 200, I(84), 4); g.fillStyle = '#6A4A32'; g.fill(); circ(g, CAB.doorX + 70, FLOOR - I(42), 9, '#C9A84A'); if (so.handleShake) { const w = so.handleShake(tl); circ(g, CAB.doorX + 70 + w * 3, FLOOR - I(42), 9, '#E8C86A'); }
  rr(g, CAB.wallX - 12, v.y0 - 10, 24, FLOOR - v.y0 + 10, 2); g.fillStyle = dark ? '#2A2018' : '#6A4A2E'; g.fill();
  rr(g, CAB.bathX + 100, FLOOR - I(80), 180, I(80), 4); g.fillStyle = '#7A5A3A'; g.fill();
  ground(g, v, FLOOR, dark ? '#3A2C22' : '#7A5A3A'); for (let x = floor(v.x0 / 160) * 160; x < v.x1; x += 160) line(g, [[x, FLOOR], [x, v.y1]], dark ? '#2A2018' : '#6A4A2E', 3);
  // a lamp: at night its warm pool breathes; a moth circles it
  const lx = 1400, ly = FLOOR - I(70); line(g, [[lx, v.y0], [lx, ly]], '#2A2A30', 3); poly(g, [[lx - 50, ly], [lx + 50, ly], [lx + 30, ly - 40], [lx - 30, ly - 40]], '#2E5A3A'); glow(g, lx, ly + 20, dark ? 900 : 500, '#FFD98A', (dark ? 0.32 : 0.15) + 0.03 * sin(t * 1.7)); circ(g, lx + cos(t * 3.1) * 70, ly + 30 + sin(t * 4.3) * 26, 5, '#E8E0C8');
  if (dark) { g.fillStyle = 'rgba(10,14,30,0.25)'; g.fillRect(v.x0 - 10, v.y0 - 10, v.x1 - v.x0 + 20, v.y1 - v.y0 + 20); } }
// the door's crack + a shadow pacing behind it (insert 119)
export const crackAt = (x, y, w, shadowAt) => (g, tl) => { rr(g, x, y, w, 30, 2); g.fillStyle = '#FFD98A'; g.fill(); const sx = shadowAt(tl); rr(g, sx - 60, y, 120, 30, 2); g.fillStyle = '#2A1E14'; g.fill(); };
// ---------- lake05: the lake, the dock, the pines, the boathouse across the water ----------
export const LAKE = { water: FLOOR + 30, dockX0: 900, dockX1: 2900, cabinX: 300, boatX: 5600, fishX0: 3600, fishX1: 4600, canoeX: 2600 };
function drawLake(g, tl, v, so, t) { const nt = so.night ? 1 : 0, dn = so.dawn ? 1 : 0;
  sky(g, v, -2000, FLOOR - 120, nt ? '#0A1022' : dn ? '#5A6A86' : '#8C9AAE', nt ? '#1E2A44' : dn ? '#E8C8B0' : '#C9D2DC'); if (!nt) clouds(g, v, t, -700, 0.04); else for (let k = 0; k < 30; k++) circ(g, H(k) * 8000 - 1500, -1800 + H(k + 5) * 1200, 2 + sin(t * 2 + k), 'rgba(255,255,240,0.7)');
  for (let x = floor(v.x0 / 300) * 300; x < v.x1 + 300; x += 300) pine(g, x + H(x) * 120, FLOOR - 230, 0.5 + H(x + 1) * 0.3, t, nt ? '#10201A' : '#3A5A48');
  // the boathouse across the water (boarded windows; so.boatLight: a thin yellow line between the boards)
  const bx = LAKE.boatX, by = FLOOR - 200; rr(g, bx - 260, by - 200, 520, 200, 2); g.fillStyle = nt ? '#2A2E34' : '#6A6E76'; g.fill(); poly(g, [[bx - 290, by - 200], [bx, by - 330], [bx + 290, by - 200]], nt ? '#1E2228' : '#4A4E56');
  for (const wx of [bx - 170, bx + 70]) { rr(g, wx, by - 160, 100, 90, 2); g.fillStyle = '#16161A'; g.fill(); if (so.boatLight != null && tl > so.boatLight && wx > bx) { const k = min(1, (tl - so.boatLight) / 0.6); rr(g, wx, by - 120, 100, 6, 1); g.fillStyle = `rgba(255,214,90,${k})`; g.fill(); glow(g, wx + 50, by - 117, 160, '#FFD65A', 0.4 * k); } for (let k = 0; k < 3; k++) { rr(g, wx - 10, by - 150 + k * 30, 120, 16, 2); g.fillStyle = nt ? '#3A3228' : '#8A6A4A'; g.fill(); } }
  // the water: bands that slide (ripples), the far reflection
  g.fillStyle = nt ? '#101A2E' : dn ? '#6A7A90' : '#6A8098'; g.fillRect(v.x0 - 10, FLOOR - 200, v.x1 - v.x0 + 20, 3000);
  for (let k = 0; k < 26; k++) { const y = FLOOR - 180 + k * 40, off = (t * (20 + k * 3) + k * 97) % 300; for (let x = floor(v.x0 / 300) * 300 - 300; x < v.x1 + 300; x += 300) rr(g, x + off, y, 90 + (k % 3) * 30, 5, 2.5), g.fillStyle = nt ? 'rgba(120,150,200,0.25)' : 'rgba(255,255,255,0.3)', g.fill(); }
  // the shore + the cabin's back wall (left) with the tiny bathroom window
  if (LAKE.dockX0 > v.x0) { g.fillStyle = nt ? '#2A2A22' : '#6A6A4A'; g.fillRect(v.x0 - 10, FLOOR - 40, LAKE.dockX0 - v.x0 + 10, 3000); }
  rr(g, LAKE.cabinX - 500, FLOOR - I(120), 800, I(120) - 40, 2); g.fillStyle = nt ? '#3A2C22' : '#8A6038'; g.fill(); poly(g, [[LAKE.cabinX - 540, FLOOR - I(120)], [LAKE.cabinX - 100, FLOOR - I(160)], [LAKE.cabinX + 340, FLOOR - I(120)]], nt ? '#2A1E16' : '#5A3E28');
  rr(g, LAKE.cabinX + 60, FLOOR - I(96), 110, 80, 4); g.fillStyle = so.bathLit ? '#F2D27A' : '#16161A'; g.fill();
  // the dock (people stand on it at FLOOR) + the neighbor dock
  for (const [x0, x1] of [[LAKE.dockX0, LAKE.dockX1], [LAKE.fishX0, LAKE.fishX1]]) { rr(g, x0, FLOOR - 4, x1 - x0, 34, 3); g.fillStyle = nt ? '#4A3A2A' : '#9A7448'; g.fill(); for (let x = x0 + 40; x < x1; x += 200) { rr(g, x, FLOOR + 26, 24, 160, 3); g.fillStyle = nt ? '#3A2C1E' : '#7A5A38'; g.fill(); } for (let x = x0; x < x1; x += 60) line(g, [[x, FLOOR - 4], [x, FLOOR + 28]], 'rgba(0,0,0,0.15)', 2); }
  if (so.tackle) { rr(g, LAKE.fishX0 + 420, FLOOR - I(12), 160, I(12), 4); g.fillStyle = '#2E7A4A'; g.fill(); rr(g, LAKE.fishX0 + 430, FLOOR - I(13), 140, 14, 2); g.fillStyle = '#EDEAE0'; g.fill(); circ(g, LAKE.fishX0 + 490, FLOOR - I(13) + 6, 6, '#16161A'); }
  if (so.mist) { for (let k = 0; k < 7; k++) { const x = ((t * 30 + k * 900) % 7000) - 1500; ell(g, x, FLOOR - 60 + (k % 3) * 40, 700, 70, 0, 'rgba(230,236,244,0.35)'); } }
  if (so.beam) { const [x, y, a] = so.beam(tl); g.save(); g.globalAlpha *= 0.4; poly(g, [[x, y], [x + cos(a - 0.12) * 1600, y + sin(a - 0.12) * 1600], [x + cos(a + 0.12) * 1600, y + sin(a + 0.12) * 1600]], '#FFF2B0'); g.restore(); } }
// the canoe on the water at x(tl) (a fore item: the person inside sits with clipBelow at its rim)
export const CANOE_RIM = FLOOR + 10;
export const canoeAt = (xAt, o = {}) => (g, tl) => { const x = typeof xAt === 'function' ? xAt(tl) : xAt, y = (o.y ?? LAKE.water) + 4 * sin(tl * 1.6); if (o.seatY != null) seat(x - 340, x + 340, o.seatY - SEATH); g.save(); g.translate(x, y); g.beginPath(); g.moveTo(-360, -40); g.quadraticCurveTo(0, 60, 360, -40); g.lineTo(330, -10); g.quadraticCurveTo(0, 40, -330, -10); g.closePath(); g.fillStyle = '#2E6A4A'; g.fill(); g.beginPath(); g.moveTo(-360, -40); g.quadraticCurveTo(0, 0, 360, -40); g.lineWidth = 8; g.strokeStyle = '#1E4A32'; g.stroke(); g.restore(); };
// ---------- dam05: the old dam, white water, the road above ----------
export const DAM = { topY: FLOOR - 520, roadY: FLOOR - 540, bridgeX0: 400, bridgeX1: 3800, pool: FLOOR + 80 };
function drawDam(g, tl, v, so, t) { sky(g, v, -2200, DAM.roadY, '#8C9AAE', '#C9D2DC'); clouds(g, v, t, -1200, 0.05);
  for (let x = floor(v.x0 / 300) * 300; x < v.x1 + 300; x += 300) pine(g, x + H(x) * 100, DAM.roadY - 40, 0.45, t, '#3A5A48');
  rr(g, v.x0 - 10, DAM.roadY - 30, v.x1 - v.x0 + 20, 40, 2); g.fillStyle = '#5A5E68'; g.fill(); for (let x = floor(v.x0 / 120) * 120; x < v.x1; x += 120) { rr(g, x, DAM.roadY - 90, 12, 60, 2); g.fillStyle = '#9AA0A8'; g.fill(); } line(g, [[v.x0, DAM.roadY - 86], [v.x1, DAM.roadY - 86]], '#9AA0A8', 6);
  // the concrete face + the falling water sheets (they slide down)
  g.fillStyle = '#B8B8B0'; g.fillRect(v.x0 - 10, DAM.roadY + 10, v.x1 - v.x0 + 20, DAM.pool - DAM.roadY); for (let x = floor(v.x0 / 400) * 400; x < v.x1; x += 400) line(g, [[x, DAM.roadY + 10], [x, DAM.pool]], '#9A9A92', 4);
  for (let x = floor(v.x0 / 60) * 60; x < v.x1; x += 60) { const ph = (t * 1.4 + H(x)) % 1; rr(g, x + 10, DAM.roadY + 20 + ph * 400, 30, 160, 12); g.fillStyle = 'rgba(240,248,255,0.55)'; g.fill(); }
  g.fillStyle = '#5A7A90'; g.fillRect(v.x0 - 10, DAM.pool, v.x1 - v.x0 + 20, 3000); for (let k = 0; k < 30; k++) { const x = ((t * 90 + k * 233) % 5600) - 800, y = DAM.pool + (k % 6) * 40; circ(g, x, y, 30 + (k % 4) * 10, 'rgba(255,255,255,0.65)'); }
  for (let k = 0; k < 10; k++) { const ph = (t * 0.6 + k / 10) % 1; circ(g, 200 + k * 380, DAM.pool - ph * 240, 50 + ph * 60, `rgba(255,255,255,${0.4 * (1 - ph)})`); } }
// the bike tumbling down the dam face (tl0..tl0+dur), then the helmet bobbing on the pool
export const bikeFall = (x0, tl0, dur = 2.6) => (g, tl) => { const u = max(0, min(1, (tl - tl0) / dur)); if (tl < tl0 - 0.01) return; const x = x0 + 300 * u, y = DAM.roadY - 60 + (DAM.pool - DAM.roadY + 60) * u * u;
  g.save(); g.translate(x, y); g.rotate(u * 7); for (const dx of [-90, 90]) { g.beginPath(); g.arc(dx, 0, 60, 0, 2 * PI); g.lineWidth = 10; g.strokeStyle = '#16161A'; g.stroke(); } line(g, [[-90, 0], [-10, -70], [90, 0]], '#17B3A6', 10); line(g, [[-10, -70], [50, -70], [90, 0]], '#17B3A6', 10); g.restore();
  if (u >= 1) { const hx = x0 + 300 + (tl - tl0 - dur) * 60, hy = DAM.pool + 30 + 8 * sin(tl * 3); g.beginPath(); g.arc(hx, hy, 40, PI, 2 * PI); g.fillStyle = '#16161A'; g.fill(); } };
// ---------- yard05: your backyard at night ----------
export const YD = { winX0: 600, winX1: 1200, fenceX: 1800, tramX: 3600, carX: 5200 };
function drawYard(g, tl, v, so, t) { sky(g, v, -2000, FLOOR - 160, '#0A1022', '#2A3456'); for (let k = 0; k < 40; k++) { const tw = 0.5 + 0.5 * sin(t * 2.4 + k * 1.7); circ(g, H(k) * 8000 - 1500, -1800 + H(k + 4) * 1400, 2 + tw * 2, `rgba(255,255,240,${0.3 + 0.6 * tw})`); }
  // your house wall + Ben's lit window (the frame + glass are a fore item: benWindow)
  if (YD.fenceX - 200 > v.x0) { g.fillStyle = '#5A6A86'; g.fillRect(v.x0 - 10, FLOOR - I(140), YD.fenceX - 190 - v.x0, I(140)); } for (let y = FLOOR - I(140); y < FLOOR; y += 40) line(g, [[v.x0, y], [YD.fenceX - 200, y]], '#4A5A76', 3);
  rr(g, YD.winX0, FLOOR - I(80), YD.winX1 - YD.winX0, I(56), 4); g.fillStyle = '#F2D27A'; g.fill(); glow(g, (YD.winX0 + YD.winX1) / 2, FLOOR - I(52), 600, '#F2D27A', 0.2);
  // neighbors' yards: fences, a swing set (the swing moves), the trampoline (its frame), the street + the silver car beyond
  for (const x of [YD.fenceX, 3000, 4300]) { for (let k = 0; k < 9; k++) { rr(g, x + k * 34, FLOOR - I(60), 26, I(60), 4); g.fillStyle = '#7A6A5A'; g.fill(); } line(g, [[x, FLOOR - I(48)], [x + 300, FLOOR - I(48)]], '#6A5A4A', 8); }
  const sx = 2500, sa = sin(t * 1.4) * 0.3; line(g, [[sx - 160, FLOOR], [sx - 60, FLOOR - I(80)], [sx + 60, FLOOR - I(80)], [sx + 160, FLOOR]], '#C9504A', 10); line(g, [[sx, FLOOR - I(80)], [sx + sin(sa) * I(56), FLOOR - I(80) + cos(sa) * I(56)]], '#9AA0A8', 3); rr(g, sx + sin(sa) * I(56) - 40, FLOOR - I(80) + cos(sa) * I(56), 80, 12, 3); g.fillStyle = '#2A2A30'; g.fill();
  ground(g, v, FLOOR, '#2A3A2A'); for (let x = floor(v.x0 / 50) * 50; x < v.x1; x += 50) line(g, [[x, FLOOR], [x + 6 * sin(t + x), FLOOR - 14]], '#3A4A3A', 3);
  if (so.lightsAt != null && tl > so.lightsAt) { const k = min(1, (tl - so.lightsAt) / 0.4), lx = so.lightX ? so.lightX(tl) : YD.carX; g.save(); g.globalAlpha *= 0.35 * k; poly(g, [[lx, FLOOR - 140], [lx - 1800, FLOOR - 320], [lx - 1800, FLOOR + 200]], '#FFF2B0'); g.restore(); } }
export const benWindow = () => (g) => { rr(g, YD.winX0 - 20, FLOOR - I(80) - 20, YD.winX1 - YD.winX0 + 40, 20, 3); g.fillStyle = '#F4F4F4'; g.fill(); rr(g, YD.winX0 - 20, FLOOR - I(24), YD.winX1 - YD.winX0 + 40, 30, 3); g.fill(); rr(g, YD.winX0 - 20, FLOOR - I(80), 20, I(56), 2); g.fill(); rr(g, YD.winX1, FLOOR - I(80), 20, I(56), 2); g.fill();
  g.save(); g.globalAlpha *= 0.06; rr(g, YD.winX0, FLOOR - I(80), YD.winX1 - YD.winX0, I(56), 2); g.fillStyle = '#FFFFFF'; g.fill(); g.restore(); rr(g, YD.winX0 - 20, FLOOR - I(24), YD.winX1 - YD.winX0 + 40, I(24) + 10, 2); g.fillStyle = '#5A6A86'; g.fill(); };
export const trampoline = (x) => (g) => { ell(g, x, FLOOR - I(30), 420, 40, 0, '#16161A'); g.lineWidth = 10; g.strokeStyle = '#2E6FD8'; g.beginPath(); g.ellipse(x, FLOOR - I(30), 430, 44, 0, 0, 2 * PI); g.stroke(); for (const dx of [-380, -130, 130, 380]) { rr(g, x + dx - 6, FLOOR - I(30), 12, I(30), 3); g.fillStyle = '#5A5E68'; g.fill(); } };
// ---------- bus05: inside the school bus (the windows scroll trees: motion R6) ----------
export const BUS5 = { seatX: [700, 1200, 1700, 2200, 2700, 3200], driverX: 300, wheelX: 160 };
function drawBus(g, tl, v, so, t) { wallFill(g, v, '#E8D8A8'); const wy0 = FLOOR - I(76), wy1 = FLOOR - I(44);
  for (let x = -200; x < 3800; x += 500) { rr(g, x, wy0, 420, wy1 - wy0, 14); g.save(); g.clip(); g.fillStyle = '#9FC3E8'; g.fillRect(x, wy0, 420, wy1 - wy0); const off = (t * 900) % 600; for (let k = -1; k < 3; k++) pine(g, x + k * 300 - off + 600, wy1 + 40, 0.45, t, '#3A6A48'); g.restore(); rr(g, x, wy0, 420, wy1 - wy0, 14); g.lineWidth = 10; g.strokeStyle = '#B8B0A0'; g.stroke(); }
  rr(g, v.x0 - 10, wy1, v.x1 - v.x0 + 20, 30, 2); g.fillStyle = '#F2C21F'; g.fill(); ground(g, v, FLOOR, '#5A5E68');
  for (const x of BUS5.seatX) { rr(g, x + 40, FLOOR - I(40), 40, I(40), 10); g.fillStyle = '#2E6A4A'; g.fill(); rr(g, x - 120, FLOOR - SEATH - 10, 200, 26, 8); g.fill(); seat(x - 120, x + 80, FLOOR - SEATH); }
  rr(g, BUS5.driverX - 80, FLOOR - SEATH - 10, 180, 26, 8); g.fillStyle = '#3A3E48'; g.fill(); seat(BUS5.driverX - 80, BUS5.driverX + 100, FLOOR - SEATH); line(g, [[BUS5.wheelX, FLOOR - I(30)], [BUS5.wheelX + 40, FLOOR - I(8)]], '#2A2A30', 12);
  ell(g, BUS5.wheelX - 6, FLOOR - I(31), 18, 70, 0.3, 'rgba(0,0,0,0)'); g.save(); g.translate(BUS5.wheelX - 6, FLOOR - I(31)); g.rotate(0.3 + 0.05 * sin(t * 0.7)); g.beginPath(); g.ellipse(0, 0, 20, 74, 0, 0, 2 * PI); g.lineWidth = 12; g.strokeStyle = '#16161A'; g.stroke(); g.restore(); }
// ---------- the courthouse: steps05 (outside), hall05 (the guard's desk + the metal detector), room05 (the courtroom) ----------
export const CT = { stepX0: 1200, stepX1: 2600, top: FLOOR - I(42), doorX: 3300, colX: [2900, 3700, 4500] };
export const stepY = (x) => (x < CT.stepX0 ? FLOOR : x > CT.stepX1 ? CT.top : FLOOR - (FLOOR - CT.top) * floor((x - CT.stepX0) / (CT.stepX1 - CT.stepX0) * 6) / 6);
function drawSteps(g, tl, v, so, t) { sky(g, v, -2000, FLOOR - 100, '#7AB0E8', '#E8F0F8'); clouds(g, v, t, -800, 0.05); birds(g, v, t, -500);
  rr(g, 2700, CT.top - I(200), 2400, I(200), 2); g.fillStyle = '#D8D2C2'; g.fill(); poly(g, [[2650, CT.top - I(200)], [3900, CT.top - I(260)], [5150, CT.top - I(200)]], '#C9C2B0'); txt(g, 'COUNTY COURTHOUSE', 3900, CT.top - I(214), 70, '#6A6250', { fit: 1400 });
  for (const x of CT.colX) { rr(g, x - 50, CT.top - I(190), 100, I(190), 6); g.fillStyle = '#EDE8DA'; g.fill(); for (let k = -30; k <= 30; k += 20) line(g, [[x + k, CT.top - I(186)], [x + k, CT.top]], '#D8D2C2', 3); }
  rr(g, CT.doorX - 150, CT.top - I(100), 300, I(100), 6); g.fillStyle = '#6A4A32'; g.fill(); line(g, [[CT.doorX, CT.top - I(100)], [CT.doorX, CT.top]], '#4A3424', 6);
  const flag = sin(t * 2.4); line(g, [[2400, CT.top - I(260)], [2400, FLOOR]], '#9AA0A8', 8); poly(g, [[2400, CT.top - I(260)], [2650, CT.top - I(250) + 10 * flag], [2650, CT.top - I(200) + 10 * flag], [2400, CT.top - I(210)]], '#2E3E8A'); for (let k = 0; k < 4; k++) line(g, [[2400, CT.top - I(235) + k * 26], [2650, CT.top - I(225) + k * 26 + 10 * flag]], '#D8262D', 6);
  ground(g, v, FLOOR, '#B8B2A2'); for (let k = 0; k < 6; k++) { const x0 = CT.stepX0 + (CT.stepX1 - CT.stepX0) * k / 6, y = FLOOR - (FLOOR - CT.top) * (k + 1) / 6; rr(g, x0, y, v.x1 - x0 + 20, FLOOR - y + 4, 2); g.fillStyle = k % 2 ? '#D8D2C2' : '#CFC8B8'; g.fill(); } }
export const HALL = { deskX0: 1800, deskX1: 2800, deskTop: FLOOR - I(36), detX: 1200, paperX: 2300 };
function drawHall(g, tl, v, so, t) { wallFill(g, v, '#E8E2D2'); for (let x = floor(v.x0 / 600) * 600; x < v.x1; x += 600) { rr(g, x + 40, FLOOR - I(110), 80, I(110), 4); g.fillStyle = '#D8D0BC'; g.fill(); }
  rr(g, 3400, FLOOR - I(100), 400, I(100), 6); g.fillStyle = '#6A4A32'; g.fill(); txt(g, 'COURTROOM 2', 3600, FLOOR - I(108), 44, '#6A6250', { fit: 380 });
  ground(g, v, FLOOR, '#C9C2B0'); for (let x = floor(v.x0 / 200) * 200; x < v.x1; x += 200) for (let y = FLOOR; y < FLOOR + 600; y += 200) rr(g, x + ((y / 200) % 2) * 100, y, 100, 100, 0), g.fillStyle = '#B8B0A0', g.fill();
  // the metal detector arch (its little light blinks green)
  const dx = HALL.detX; rr(g, dx - 130, FLOOR - I(84), 40, I(84), 6); g.fillStyle = '#9AA0A8'; g.fill(); rr(g, dx + 90, FLOOR - I(84), 40, I(84), 6); g.fill(); rr(g, dx - 130, FLOOR - I(88), 260, 40, 8); g.fill(); circ(g, dx, FLOOR - I(84) + 2, 8, sin(t * 3) > 0 ? '#2BE04A' : '#1A5A2A');
  // the guard's desk: the newspaper (your face, DROWNED) lies on it
  rr(g, HALL.deskX0, HALL.deskTop, HALL.deskX1 - HALL.deskX0, I(3), 4); g.fillStyle = '#7A5A3A'; g.fill(); rr(g, HALL.deskX0, HALL.deskTop, HALL.deskX1 - HALL.deskX0, FLOOR - HALL.deskTop, 4); g.fillStyle = '#6A4A32'; g.fill();
  rr(g, HALL.paperX - 110, HALL.deskTop - 10, 220, 10, 2); g.fillStyle = '#EDEAE0'; g.fill(); }
export const ROOM = { benchX: 3300, judgeX: 700, tableX0: 1300, tableX1: 2300, rowX: [3000, 3700, 4400], doorX: 5200 };
function drawRoom(g, tl, v, so, t) { wallFill(g, v, '#8A6038'); for (let x = floor(v.x0 / 300) * 300; x < v.x1; x += 300) { rr(g, x + 20, FLOOR - I(130), 260, I(90), 6); g.fillStyle = '#9A7048'; g.fill(); }
  circ(g, 1600, FLOOR - I(140), 90, '#C9A84A'); circ(g, 1600, FLOOR - I(140), 70, '#E8C86A');
  rr(g, ROOM.judgeX - 300, FLOOR - I(54), 600, I(54), 6); g.fillStyle = '#5A3E28'; g.fill(); rr(g, ROOM.judgeX - 320, FLOOR - I(58), 640, 30, 6); g.fillStyle = '#6A4A32'; g.fill();
  rr(g, ROOM.tableX0, FLOOR - I(30), ROOM.tableX1 - ROOM.tableX0, I(3), 4); g.fillStyle = '#6A4A32'; g.fill(); rr(g, ROOM.tableX0 + 20, FLOOR - I(28), ROOM.tableX1 - ROOM.tableX0 - 40, I(28), 4); g.fillStyle = '#5A3E28'; g.fill();
  rr(g, ROOM.doorX - 220, FLOOR - I(100), 440, I(100), 6); g.fillStyle = so.doorsOpen != null && tl > so.doorsOpen ? '#F4E8C8' : '#5A3E28'; g.fill(); line(g, [[ROOM.doorX, FLOOR - I(100)], [ROOM.doorX, FLOOR]], '#3A2818', 6);
  ground(g, v, FLOOR, '#6A4A32'); for (let x = floor(v.x0 / 140) * 140; x < v.x1; x += 140) line(g, [[x, FLOOR], [x, v.y1]], '#5A3E28', 3);
  for (const x of ROOM.rowX) seat(x - 260, x + 260, FLOOR - SEATH);
  seat(ROOM.tableX0 - 300, ROOM.tableX1 + 300, FLOOR - SEATH); seat(ROOM.judgeX - 300, ROOM.judgeX + 300, FLOOR - SEATH); }
// the courtroom benches as a FORE item (their backs in front of the seated legs)
export const benches = (xs) => (g) => { for (const x of xs) { rr(g, x - 260, FLOOR - SEATH - 10, 520, 26, 6); g.fillStyle = '#7A5A3A'; g.fill(); rr(g, x - 260, FLOOR - I(36), 520, 30, 6); g.fillStyle = '#6A4A32'; g.fill(); for (const dx of [-250, 230]) { rr(g, x + dx, FLOOR - SEATH, 20, SEATH, 3); g.fill(); } } };
// ---------- items ----------
// a silver (or gray) sedan at x(tl) on a ground y; o.lights: headlights on after a time; o.f facing
export const sedan5 = (xAt, y, col, o = {}) => (g, tl, v, t) => { const x = typeof xAt === 'function' ? xAt(tl) : xAt; sedanAt(g, x, y, col, { f: o.f || 1, k: o.k || 1 }); if (o.lightsAt != null && tl > o.lightsAt) { const hx = x + (o.f || 1) * I(90) * (o.k || 1); glow(g, hx, y - I(22), 300, '#FFF2B0', 0.6); circ(g, hx, y - I(22), 14, '#FFF8D8'); } };
// the white KESSLER CONSTRUCTION truck (a box cab + bed) at x(tl), f facing
export const kTruck = (xAt, y, o = {}) => (g, tl) => { const x = typeof xAt === 'function' ? xAt(tl) : xAt, f = o.f || 1; g.save(); g.translate(x, y); g.scale(f, 1); rr(g, -I(110), -I(70), I(150), I(50), 8); g.fillStyle = '#F4F4F4'; g.fill(); rr(g, I(40), -I(84), I(70), I(64), 14); g.fill(); rr(g, I(70), -I(80), I(36), I(26), 6); g.fillStyle = '#7A9AB8'; g.fill();
  for (const wx of [-I(70), I(70)]) { circ(g, wx, -I(14), I(14), '#16161A'); circ(g, wx, -I(14), I(6), '#9AA0A8'); } rr(g, I(46), -I(50), I(56), I(22), 4); g.fillStyle = '#E8E8E8'; g.fill(); g.restore();
  g.save(); g.translate(x + f * I(74), y - I(39)); circ(g, -I(20), 0, I(7), '#9AA0A8'); txt(g, 'K', -I(20), 4, 50, '#FFFFFF', {}); txt(g, 'KESSLER', I(6), -10, 24, '#3A3E48', { fit: I(30) }); txt(g, 'CONSTRUCTION', I(6), 18, 16, '#3A3E48', { fit: I(30) }); g.restore(); };
// your bike under you (o.xAt), wheels spinning with the distance
export const bikeAt = (xAt, y, o = {}) => (g, tl) => { const x = xAt(tl), sp = x / 60; seat(x - 120, x + 120, y - SEATH); g.save(); g.translate(x, y); g.scale(o.f || 1, 1); for (const dx of [-I(20), I(20)]) { g.beginPath(); g.arc(dx, -I(13), I(13), 0, 2 * PI); g.lineWidth = 7; g.strokeStyle = '#16161A'; g.stroke(); line(g, [[dx, -I(13)], [dx + cos(sp) * I(12), -I(13) + sin(sp) * I(12)]], '#9AA0A8', 2); } line(g, [[-I(20), -I(13)], [-I(4), -I(30)], [I(20), -I(13)]], '#17B3A6', 8); line(g, [[-I(4), -I(30)], [I(14), -I(30)], [I(20), -I(13)]], '#17B3A6', 8); line(g, [[I(14), -I(30)], [I(16), -I(38)]], '#16161A', 6); g.restore(); };
Object.assign(WSETS, {
  cem05: { floor: FLOOR, bounds: [-1400, 6200, FLOOR + 600, -1800], anchors: { photo: [CEM.easelX, FLOOR - 280, 120], oak: [CEM.oakX, FLOOR - 600, 160] }, draw: drawCem },
  elm05: { floor: FLOOR, bounds: [-1400, 6200, FLOOR + 600, -2000], anchors: { win: [ELM.bX0 + 140 + 4 * 380 + 90, FLOOR - 4 * I(120) + 250, 120], door: [ELM.doorX, FLOOR - I(42), 120] }, draw: drawElm },
  pol05: { floor: FLOOR, bounds: [-400, 3600, FLOOR + 500, -1000], anchors: { photo: [POL.deskX0 + 575, POL.deskTop - 60, 80], win: [POL.winX + 300, FLOOR - I(70), 140] }, draw: drawPol },
  liv05: { floor: FLOOR, bounds: [-400, 3600, FLOOR + 500, -1000], anchors: { win: [1700, FLOOR - I(60), 140], tv: [LIV.tvX, FLOOR - I(38), 120] }, draw: drawLiv },
  xing05: { floor: FLOOR, bounds: [-1400, 6200, FLOOR + 600, -1600], anchors: { light: [XING.lightX, FLOOR - I(150) + 40, 80] }, draw: drawXing },
  cabin05: { floor: FLOOR, bounds: [-200, 4900, FLOOR + 500, -1000], anchors: { tv: [CAB.tvX - 18, FLOOR - I(50) + 135, 120], clock: [CAB.clockX, FLOOR - I(92), 70], phone: [CAB.phoneX, FLOOR - I(55), 80], win: [1080, FLOOR - I(70), 120] }, draw: drawCabin },
  lake05: { floor: FLOOR, bounds: [-1400, 7200, FLOOR + 700, -2000], anchors: { boat: [LAKE.boatX, FLOOR - 320, 120], dock: [LAKE.dockX0 + 600, FLOOR - 200, 160] }, draw: drawLake },
  dam05: { floor: FLOOR, bounds: [-1400, 5600, FLOOR + 800, -2200], anchors: { water: [1800, DAM.pool + 40, 160] }, draw: drawDam },
  yard05: { floor: FLOOR, bounds: [-800, 6400, FLOOR + 600, -2000], anchors: { win: [(YD.winX0 + YD.winX1) / 2, FLOOR - I(52), 140] }, draw: drawYard },
  bus05: { floor: FLOOR, bounds: [-400, 3800, FLOOR + 500, -900], anchors: { win: [1000, FLOOR - I(60), 120] }, draw: drawBus },
  steps05: { floor: FLOOR, bounds: [-1400, 6000, FLOOR + 600, -2000], anchors: { door: [CT.doorX, CT.top - I(50), 140] }, draw: drawSteps },
  hall05: { floor: FLOOR, bounds: [-400, 4400, FLOOR + 500, -1000], anchors: { paper: [HALL.paperX, HALL.deskTop - 6, 80], door: [3600, FLOOR - I(50), 140] }, draw: drawHall },
  room05: { floor: FLOOR, bounds: [-400, 5800, FLOOR + 500, -1000], anchors: { seal: [1600, FLOOR - I(140), 90], door: [ROOM.doorX, FLOOR - I(50), 160] }, draw: drawRoom },
});
