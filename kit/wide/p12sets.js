// kit/wide/p12sets.js: the p12 sets (10 years in the future), real size. draw(g, tl, view, so, t).
// LOFT (your 2036 home, one long set the camera travels: bedroom with the tall windows + the wall screen | bathroom mirror + sink | hallway
// with closets + the photo wall | kitchen with the talking fridge | the private garage with the red car), GARAGE (Theo's garage: 2026 couch +
// laptop, warm; 2036 at night: open door, the FOR SALE sign), SUBURB (Mom's small blue house + porch steps across from Theo's garage door),
// RIVER (the riverside: the silver taco truck with its window, the parking lot, the red car), TOWER (lobby desk + turnstile | elevator |
// the glass meeting room: long table, the wall screen), SHELF (the memory shelf: glowing jars, a cutaway with nobody in it).
import './p09sets.js'; import './p10sets.js';
import { rr, circ, ell, poly, line, lg, rg, glow, shade, rng } from '../engine.js';
import { PX, U_IN, scaleMark } from './people.js';
import { WSETS, FLOOR, IN } from './wsets.js';
import { KEYS, keyBox, mk, txt, crowd, sky, clouds, birds } from './p11sets.js';
const { sin, cos, PI, max, min, floor, abs } = Math;
const I = (n) => n * IN;
const sm = (g, name, px, x, base) => { g.save(); g.translate(x, base); scaleMark(g, name, px, { base, s0: 1 }); g.restore(); };
const door = (g, x, col = '#E8E2D6') => { rr(g, x - 12, FLOOR - I(80) - 12, I(36) + 24, I(80) + 12, 3); g.fillStyle = '#FFFFFF'; g.fill(); rr(g, x, FLOOR - I(80), I(36), I(80), 2); g.fillStyle = col; g.fill(); circ(g, x + 30, FLOOR - I(36), 7, '#C9B06A'); sm(g, 'door', I(80), x + I(18), FLOOR); };
// ---------- LOFT ----------
export const LOFT = { bedX0: 640, bedX1: 1380, hipX: 830, screenX: 1650, sinkX: 3300, mirrorX: 3300, hallX0: 4400, hallX1: 7000, fridgeX: 8100, carX: 9800 };
function drawLoft(g, tl, v, so, t) { const night = !!so.night;
  g.fillStyle = '#EDEFF3'; g.fillRect(v.x0 - 10, -900, v.x1 - v.x0 + 20, FLOOR + 900); g.fillStyle = '#B9A58A'; g.fillRect(v.x0 - 10, FLOOR, v.x1 - v.x0 + 20, 900); rr(g, v.x0 - 10, FLOOR - I(5), v.x1 - v.x0 + 20, I(5), 0); g.fillStyle = '#FFFFFF'; g.fill();
  // bedroom: tall windows (the city), the wall screen, the big bed, a nightstand with the wedding photo
  for (let k = 0; k < 2; k++) { const wx = -500 + k * 560, wy = FLOOR - I(100); rr(g, wx, wy, 480, I(92), 6); g.fillStyle = lg(g, 0, wy, 0, wy + I(92), night ? [[0, '#0A1030'], [1, '#2A3560']] : [[0, '#6FC0F5'], [1, '#E0F3FF']]); g.fill(); g.save(); g.beginPath(); g.rect(wx, wy, 480, I(92)); g.clip();
    for (let i = 0; i < 7; i++) { const bh = 220 + (i * 97) % 260; rr(g, wx + i * 74 - 20, wy + I(92) - bh, 60, bh, 4); g.fillStyle = night ? '#1E2740' : ['#9FB8D8', '#C9D3E0', '#7F96B6'][i % 3]; g.fill(); } g.restore(); line(g, [[wx + 240, wy], [wx + 240, wy + I(92)]], '#FFFFFF', 8); }
  mk(g, 'tallWindow', I(92), -260, FLOOR - I(8), false);
  const sx = LOFT.screenX, sy = FLOOR - I(80), sw = I(60), sh = I(34); keyBox(g, sx - 8, sy - 8, sx + sw + 8, sy + sh + 8, 'the wall screen'); rr(g, sx - 8, sy - 8, sw + 16, sh + 16, 8); g.fillStyle = '#16161A'; g.fill(); rr(g, sx, sy, sw, sh, 4); g.fillStyle = '#10224A'; g.fill();
  txt(g, so.screen ? so.screen[0] : 'SAT NOV 8', sx + sw / 2, sy + sh * 0.38, 70, '#6FC8FF', { fit: sw - 40 }); txt(g, so.screen ? so.screen[1] : '2036', sx + sw / 2, sy + sh * 0.72, 90, '#FFFFFF', { fit: sw - 40 }); glow(g, sx + sw / 2, sy + sh / 2, 500, '#6FC8FF', 0.12); WSETS.loft.screenAt = [sx + sw / 2, sy + sh / 2, 160];
  const nx = LOFT.bedX0 - 230, nt = FLOOR - I(24); rr(g, nx, nt, 150, I(24), 4); g.fillStyle = '#8A6A52'; g.fill(); rr(g, nx + 40, nt - 80, 70, 80, 4); g.fillStyle = '#C9B06A'; g.fill(); rr(g, nx + 46, nt - 74, 58, 68, 2); g.fillStyle = '#F4E6D2'; g.fill(); circ(g, nx + 64, nt - 48, 9, '#1C1C1E'); circ(g, nx + 86, nt - 50, 9, '#1C1C1E'); sm(g, 'nightstand', I(24), nx + 75, FLOOR);
  const b0 = LOFT.bedX0, b1 = LOFT.bedX1, mt = FLOOR - I(24); rr(g, b0 - 30, FLOOR - I(48), 40, I(48), 6); g.fillStyle = '#5A4A40'; g.fill(); mk(g, 'headboard', I(48), b0 - 10, FLOOR); rr(g, b0, mt + 40, b1 - b0, I(24) - 40, 4); g.fillStyle = '#6E5A4A'; g.fill();
  rr(g, b0, mt, b1 - b0, 48, 12); g.fillStyle = '#FAFAF6'; g.fill(); rr(g, b0 + 10, mt - 26, 150, 34, 14); g.fillStyle = '#FFFFFF'; g.fill(); rr(g, b0 + 220, mt - 6, b1 - b0 - 230, 30, 10); g.fillStyle = '#C9D8E8'; g.fill(); mk(g, 'bed', I(24), (b0 + b1) / 2, FLOOR);
  door(g, 2200, '#E8E2D6');
  // bathroom: tiles, the sink (36 in) + the mirror (so.mirror = the face drawn by the scene as a person: the mirror shows the room)
  g.fillStyle = '#DDE8EE'; g.fillRect(2500, -900, 1700, FLOOR + 900); for (let x = 2500; x < 4200; x += 80) line(g, [[x, -900], [x, FLOOR]], 'rgba(0,0,0,0.05)', 2);
  const mx = LOFT.mirrorX; rr(g, mx - 260, FLOOR - I(78), 520, I(36), 10); g.fillStyle = '#B8CCD8'; g.fill(); rr(g, mx - 250, FLOOR - I(77), 500, I(34), 8); g.fillStyle = '#E8F2F8'; g.fill(); g.save(); g.globalAlpha = 0.35; poly(g, [[mx - 200, FLOOR - I(76)], [mx - 120, FLOOR - I(76)], [mx - 220, FLOOR - I(44)], [mx - 250, FLOOR - I(44)]], '#FFFFFF'); g.restore();
  keyBox(g, mx - 260, FLOOR - I(78), mx + 260, FLOOR - I(42), 'the mirror'); WSETS.loft.mirrorAt = [mx, FLOOR - I(60), 160];
  rr(g, mx - 200, FLOOR - I(36), 400, I(36), 6); g.fillStyle = '#FFFFFF'; g.fill(); rr(g, mx - 210, FLOOR - I(36) - 10, 420, 16, 6); g.fillStyle = '#C9CED6'; g.fill(); sm(g, 'counter', I(36), mx, FLOOR);
  if (so.phoneSink) { rr(g, mx + 60, FLOOR - I(36) - 16, 70, 12, 3); g.fillStyle = '#1B1F2A'; g.fill(); if (so.phoneSink === 'lit') glow(g, mx + 95, FLOOR - I(36) - 16, 120, '#9FE6FF', 0.5); }
  // hallway: closet doors + the photo wall (no Theo in any frame)
  for (let k = 0; k < 4; k++) door(g, LOFT.hallX0 + 200 + k * 560, ['#E8E2D6', '#D9D0C0', '#E8E2D6', '#D9D0C0'][k]);
  for (let k = 0; k < 6; k++) { const fx = LOFT.hallX0 + 150 + k * 410, fy = FLOOR - I(70); rr(g, fx, fy, 150, 110, 4); g.fillStyle = '#2E2A26'; g.fill(); rr(g, fx + 8, fy + 8, 134, 94, 2); g.fillStyle = ['#BFE3FF', '#F2D2A6', '#C9E8C0', '#F2C0C8', '#E0E0F0', '#FFE4B0'][k]; g.fill(); circ(g, fx + 55, fy + 60, 14, '#1C1C1E'); circ(g, fx + 95, fy + 58, 14, '#1C1C1E'); }
  if (so.weddingWall) { const fx = LOFT.hallX0 + 2550, fy = FLOOR - I(76); keyBox(g, fx, fy, fx + 360, fy + 220, 'the wedding photo'); rr(g, fx, fy, 360, 220, 6); g.fillStyle = '#2E2A26'; g.fill(); rr(g, fx + 10, fy + 10, 340, 200, 3); g.fillStyle = '#F4F1EA'; g.fill(); for (let i = 0; i < 9; i++) circ(g, fx + 40 + i * 35, fy + 120 + (i % 2) * 12, 13, '#1C1C1E'); }
  // kitchen: the talking fridge with its screen
  const fx0 = LOFT.fridgeX; rr(g, fx0 - 900, FLOOR - I(36), 800, I(36), 4); g.fillStyle = '#FFFFFF'; g.fill(); rr(g, fx0, FLOOR - I(70), I(36), I(70), 14); g.fillStyle = '#C9CED6'; g.fill(); sm(g, 'fridge', I(70), fx0 + I(18), FLOOR);
  rr(g, fx0 + 40, FLOOR - I(60), I(36) - 80, 150, 8); g.fillStyle = '#10224A'; g.fill(); txt(g, 'GOOD MORNING!', fx0 + I(18), FLOOR - I(60) + 50, 26, '#6FC8FF', { fit: I(36) - 100 }); txt(g, 'MILK: 0', fx0 + I(18), FLOOR - I(60) + 100, 30, '#FFFFFF', { fit: I(36) - 100 }); keyBox(g, fx0 + 40, FLOOR - I(60), fx0 + I(36) - 40, FLOOR - I(60) + 150, 'the fridge screen');
  // the private garage: concrete, the red sports car (GLOWFISH plate)
  g.fillStyle = '#9AA0A8'; g.fillRect(9000, -900, 3000, FLOOR + 900); g.fillStyle = '#7A7F88'; g.fillRect(9000, FLOOR, 3000, 900); const cx = LOFT.carX, cL = I(176), cH = I(48);
  rr(g, cx, FLOOR - cH - 10, cL, cH - 10, 40); g.fillStyle = '#D11F2D'; g.fill(); rr(g, cx + cL * 0.3, FLOOR - cH - 10 - I(14), cL * 0.42, I(16), 30); g.fillStyle = '#D11F2D'; g.fill(); rr(g, cx + cL * 0.34, FLOOR - cH - 4 - I(14), cL * 0.34, I(11), 14); g.fillStyle = '#2E3A55'; g.fill();
  for (const wx of [cx + cL * 0.18, cx + cL * 0.82]) { circ(g, wx, FLOOR - 34, 40, '#0E0E12'); circ(g, wx, FLOOR - 34, 18, '#C9CED6'); } rr(g, cx + cL - 40, FLOOR - 90, 120, 34, 4); g.fillStyle = '#FAFAFA'; g.fill(); txt(g, 'GLOWFSH', cx + cL + 20, FLOOR - 73, 22, '#1E2A4A', { fit: 110 }); sm(g, 'car', cH + I(10), cx + cL / 2, FLOOR);
  keyBox(g, cx + cL - 40, FLOOR - 90, cx + cL + 80, FLOOR - 56, 'the plate'); }
// ---------- GARAGE (Theo's: 2026 warm flashback / 2036 night) ----------
export const GAR = { couchX0: 600, couchX1: 1400 };
function drawGarage(g, tl, v, so, t) { const y36 = !!so.y2036; g.fillStyle = y36 ? '#3A3D46' : '#8A7A6A'; g.fillRect(v.x0 - 10, -900, v.x1 - v.x0 + 20, FLOOR + 900); g.fillStyle = y36 ? '#2E3038' : '#6E6258'; g.fillRect(v.x0 - 10, FLOOR, v.x1 - v.x0 + 20, 900);
  for (let x = floor(v.x0 / 300) * 300; x < v.x1 + 300; x += 300) line(g, [[x, -900], [x, FLOOR]], 'rgba(0,0,0,0.08)', 4);
  if (!y36) { for (const [px, c] of [[300, '#2BE0D0'], [1700, '#FFD21F']]) { rr(g, px, FLOOR - I(70), I(16), I(22), 3); g.fillStyle = c; g.fill(); circ(g, px + I(8), FLOOR - I(60), 22, '#16161A'); } keyBox(g, 300, FLOOR - I(70), 300 + I(16), FLOOR - I(48), 'the poster'); keyBox(g, 1700, FLOOR - I(70), 1700 + I(16), FLOOR - I(48), 'the poster');
    for (let i = 0; i < 10; i++) circ(g, 400 + i * 150, FLOOR - I(84), 8, ['#FF4B8A', '#FFD21F', '#2BE0D0'][i % 3]); line(g, [[380, FLOOR - I(84)], [1880, FLOOR - I(84)]], '#3A3D46', 2); }
  const c0 = GAR.couchX0, c1 = GAR.couchX1; rr(g, c0 - 30, FLOOR - I(34), c1 - c0 + 60, I(34) - 70, 24); g.fillStyle = y36 ? '#4A3A5A' : '#7A4A6A'; g.fill(); rr(g, c0 - 60, FLOOR - I(24), 90, I(24), 18); rr(g, c1 - 30, FLOOR - I(24), 90, I(24), 18); g.fillStyle = y36 ? '#3A2E4A' : '#6A3A5A'; g.fill(); mk(g, 'couch', I(34), (c0 + c1) / 2, FLOOR);
  if (so.door) { const dx = 2200; rr(g, dx, FLOOR - I(84), I(96), I(84), 2); g.fillStyle = '#0B1230'; g.fill(); g.save(); g.beginPath(); g.rect(dx, FLOOR - I(84), I(96), I(84)); g.clip(); for (let i = 0; i < 4; i++) { rr(g, dx + 40 + i * 190, FLOOR - 400, 130, 300, 4); g.fillStyle = '#1E2740'; g.fill(); rr(g, dx + 70 + i * 190, FLOOR - 350, 30, 30, 3); g.fillStyle = '#FFD98A'; g.fill(); } g.restore(); sm(g, 'garageDoor', I(84), dx + I(48), FLOOR); }
  if (so.sign) { const sx = 1700; g.save(); g.translate(sx, FLOOR - 6); g.rotate(so.sign === 'down' ? 0 : -0.05); rr(g, -150, -60, 300, 60, 6); g.fillStyle = so.sign === 'down' ? '#7A5A3A' : '#E8473B'; g.fill(); if (so.sign !== 'down') txt(g, 'FOR SALE', 0, -30, 40, '#FFFFFF', { fit: 280 }); g.restore(); } }
export const garageCouch = (g) => { rr(g, GAR.couchX0 - 30, FLOOR - I(18), GAR.couchX1 - GAR.couchX0 + 60, I(18), 12); g.fillStyle = '#8A5A7A'; g.fill(); };
// ---------- SUBURB (Mom's small blue house + the porch; Theo's garage across the street) ----------
export const SUB = { momDoorX: 1300, stepY: FLOOR, porchTop: FLOOR - 3 * 7 * 8.191304347826087, theoX: 3600 };
function drawSuburb(g, tl, v, so, t) { const night = !!so.night, rain = !!so.rain; sky(g, v, -1400, FLOOR - 300, night ? '#0B1230' : '#7FC0F0', night ? '#25305A' : '#DFF2FF'); if (!night) clouds(g, v, t, -500, 0.1);
  g.fillStyle = night ? '#24402A' : '#6FB45A'; g.fillRect(v.x0 - 10, FLOOR - 300, v.x1 - v.x0 + 20, 1400); g.fillStyle = night ? '#2A2D36' : '#8D939B'; g.fillRect(v.x0 - 10, FLOOR - 140, v.x1 - v.x0 + 20, 110);
  // Mom's house: blue siding, a window, the door at the top of 3 steps
  const hx = 600; rr(g, hx, FLOOR - 1100, 1600, 900, 0); g.fillStyle = night ? '#2E4A6E' : '#7FA7D6'; g.fill(); poly(g, [[hx - 80, FLOOR - 1100], [hx + 800, FLOOR - 1500], [hx + 1680, FLOOR - 1100]], night ? '#3A2E2A' : '#8A5A44');
  for (let y = FLOOR - 1080; y < FLOOR - 200; y += 40) line(g, [[hx, y], [hx + 1600, y]], 'rgba(0,0,0,0.07)', 2);
  rr(g, hx + 140, FLOOR - 820, 360, 300, 6); g.fillStyle = night ? '#FFD98A' : '#BFE3FF'; g.fill(); if (night) glow(g, hx + 320, FLOOR - 670, 400, '#FFD98A', 0.3);
  const dX = SUB.momDoorX, top = FLOOR - I(21); rr(g, dX - 160, top, 700, I(21), 2); g.fillStyle = '#C9C0B0'; g.fill(); for (let k = 1; k < 3; k++) line(g, [[dX - 160 - k * 60, FLOOR - k * I(7)], [dX + 540, FLOOR - k * I(7)]], '#B0A898', 4);
  rr(g, dX - 12, top - I(80) - 12, I(36) + 24, I(80) + 12, 3); g.fillStyle = '#FFFFFF'; g.fill(); rr(g, dX, top - I(80), I(36), I(80), 2); g.fillStyle = so.momDoorOpen ? '#3A2E2A' : '#C0504A'; g.fill(); sm(g, 'door', I(80), dX + I(18), top);
  // Theo's garage across the street (far: smaller), the FOR SALE sign on its door
  const tx = SUB.theoX, fs = 0.7; rr(g, tx, FLOOR - 300 - I(110) * fs, I(150) * fs, I(110) * fs, 0); g.fillStyle = night ? '#3A3D46' : '#D9D3C7'; g.fill(); rr(g, tx + 40, FLOOR - 300 - I(84) * fs, I(96) * fs, I(84) * fs, 2); g.fillStyle = so.garageOpen ? '#FFD98A' : '#B8B0A0'; g.fill();
  mk(g, 'garage (far)', 0, tx + 300, FLOOR - 300, true); if (!so.noSign) { rr(g, tx + 160, FLOOR - 300 - I(50) * fs, 260, 70, 6); g.fillStyle = '#E8473B'; g.fill(); txt(g, 'FOR SALE', tx + 290, FLOOR - 300 - I(50) * fs + 35, 34, '#FFFFFF', { fit: 240 }); keyBox(g, tx + 160, FLOOR - 300 - I(50) * fs, tx + 420, FLOOR - 300 - I(50) * fs + 70, 'the sign'); }
  if (so.garageOpen) glow(g, tx + 380, FLOOR - 420, 600, '#FFD98A', 0.35);
  if (rain) { g.save(); g.strokeStyle = 'rgba(200,220,255,0.5)'; g.lineWidth = 2; for (let i = 0; i < 160; i++) { const x = v.x0 + ((i * 97 + t * 900) % (v.x1 - v.x0)), y = v.y0 + ((i * 53 + t * 1500) % (v.y1 - v.y0)); g.beginPath(); g.moveTo(x, y); g.lineTo(x - 8, y + 30); g.stroke(); } g.restore(); } }
// ---------- RIVER (the taco truck by the river; the riverside lot) ----------
export const RIV = { truckX: 1200, winX: 1200 + 300 };
function drawRiver(g, tl, v, so, t) { sky(g, v, -1400, FLOOR - 300, '#6FB8F0', '#DFF2FF'); clouds(g, v, t, -500, 0.1); g.fillStyle = '#3A7FC9'; g.fillRect(v.x0 - 10, FLOOR - 420, v.x1 - v.x0 + 20, 120); for (let x = floor(v.x0 / 160) * 160; x < v.x1 + 160; x += 160) line(g, [[x + 40 * sin(t + x), FLOOR - 380], [x + 80 + 40 * sin(t + x), FLOOR - 380]], 'rgba(255,255,255,0.6)', 3);
  for (let i = -2; i < 8; i++) rr(g, i * 600, FLOOR - 420 - 300 - (i * 71 % 4) * 80, 300, 300 + (i * 71 % 4) * 80, 0), g.fillStyle = '#9FB0C8', g.fill();
  g.fillStyle = '#A7A9AE'; g.fillRect(v.x0 - 10, FLOOR - 300, v.x1 - v.x0 + 20, 1400); for (let x = floor(v.x0 / 400) * 400; x < v.x1 + 400; x += 400) line(g, [[x, FLOOR - 280], [x - 200, FLOOR + 600]], 'rgba(255,255,255,0.5)', 5); }
// the silver taco truck (side view, the serving window open with the counter); a world item or fore
export function tacoTruck(x, o = {}) { return (g, tl) => { const xx = typeof x === 'function' ? x(tl) : x, L = I(240), H = I(110), y = FLOOR, top = y - H - 30, wx = xx + 240, wy = top + 120, ww = I(70), wh = I(40), cx = xx + L - I(60), cw = I(60) - 20, ch = H * 0.45;
  const P = new Path2D(); P.roundRect(xx, top, L, H, 20); P.rect(wx, wy, ww, wh); P.rect(cx, top + 30, cw, ch); g.fillStyle = '#C9CED6'; g.fill(P, 'evenodd');   // the serving window + the cab window are holes: the people inside show
  g.lineWidth = 6; g.strokeStyle = '#8D939B'; g.strokeRect(cx, top + 30, cw, ch); rr(g, wx - 10, wy - 40, ww + 20, 30, 6); g.fillStyle = '#E8473B'; g.fill(); txt(g, 'TACOS', wx + ww / 2, wy - 25, 26, '#FFFFFF', { fit: ww - 20 });
  rr(g, wx - 20, wy + wh - 6, ww + 40, 20, 4); g.fillStyle = '#8D939B'; g.fill(); for (const c of [xx + L * 0.18, xx + L * 0.82]) { circ(g, c, y - 34, 44, '#0E0E12'); circ(g, c, y - 34, 20, '#8D939B'); } scaleMark(g, 'truck', H + 30, { base: y, s0: 1 }); }; }
// the truck's inside (drawn BEHIND the people in it): the dark back wall, shelves with tortilla packs (o.slide = they slide)
export function truckInside(x, o = {}) { return (g, tl) => { const xx = typeof x === 'function' ? x(tl) : x, L = I(240), H = I(110), top = FLOOR - H - 30; rr(g, xx + 10, top + 10, L - 20, H - 20, 14); g.fillStyle = '#3A3D46'; g.fill();
  for (let k = 0; k < 5; k++) { const px = xx + 120 + k * 150 + (o.slide ? 60 * Math.sin(tl * 1.3 + k) : 0); rr(g, px, top + H - 160, 110, 40, 6); g.fillStyle = '#F2E6C9'; g.fill(); } }; }
// ---------- TOWER (lobby | elevator | the glass meeting room) ----------
export const TOW = { deskX: 900, turnX: 1700, elevX: 2400, tableX0: 3400, tableX1: 5600, wallX: 5900 };
function drawTower(g, tl, v, so, t) { g.fillStyle = '#DCE3EA'; g.fillRect(v.x0 - 10, -900, v.x1 - v.x0 + 20, FLOOR + 900); g.fillStyle = '#8D939B'; g.fillRect(v.x0 - 10, FLOOR, v.x1 - v.x0 + 20, 900); for (let x = floor(v.x0 / 500) * 500; x < v.x1 + 500; x += 500) line(g, [[x, -900], [x, FLOOR]], 'rgba(255,255,255,0.6)', 6);
  rr(g, TOW.deskX - 300, FLOOR - I(42), 600, I(42), 8); g.fillStyle = '#2E3A55'; g.fill(); rr(g, TOW.deskX - 320, FLOOR - I(42) - 14, 640, 18, 6); g.fillStyle = '#F4F4F4'; g.fill(); sm(g, 'deskTall', I(42), TOW.deskX, FLOOR);
  for (let k = 0; k < 2; k++) { const x = TOW.turnX + k * 160; rr(g, x, FLOOR - I(38), 40, I(38), 6); g.fillStyle = '#5A6070'; g.fill(); line(g, [[x + 40, FLOOR - I(32)], [x + 130, FLOOR - I(32)]], '#C9CED6', 8); }
  const ex = TOW.elevX, op = so.elev ? so.elev(tl) : 0; rr(g, ex - 20, FLOOR - I(88), I(48) + 40, I(88), 4); g.fillStyle = '#5A6070'; g.fill(); rr(g, ex, FLOOR - I(84), I(48), I(84), 2); g.fillStyle = '#E8D7B8'; g.fill(); rr(g, ex, FLOOR - I(84), I(24) * (1 - op), I(84), 2); rr(g, ex + I(24) + I(24) * op, FLOOR - I(84), I(24) * (1 - op), I(84), 2); g.fillStyle = '#9AA3B0'; g.fill(); sm(g, 'door', I(84), ex + I(24), FLOOR);
  // the meeting room behind glass: the long table, chairs, the wall screen
  g.save(); g.globalAlpha = 0.25; g.fillStyle = '#BFE3FF'; g.fillRect(TOW.tableX0 - 400, -900, TOW.wallX - TOW.tableX0 + 900, FLOOR + 900); g.restore();
  const wx = TOW.wallX, wy = FLOOR - I(84), ww = I(70), wh = I(40); keyBox(g, wx - 8, wy - 8, wx + ww + 8, wy + wh + 8, 'the wall screen', so.storyFrom != null && tl < so.storyFrom ? 'bg' : 'story'); rr(g, wx - 8, wy - 8, ww + 16, wh + 16, 8); g.fillStyle = '#16161A'; g.fill(); rr(g, wx, wy, ww, wh, 4); g.fillStyle = '#10224A'; g.fill();
  g.save(); g.beginPath(); g.rect(wx, wy, ww, wh); g.clip(); if (so.wallDraw) so.wallDraw(g, wx, wy, ww, wh, tl); else txt(g, 'GLOWFISH', wx + ww / 2, wy + wh / 2, 80, '#2BE0D0', { fit: ww - 40 }); g.restore(); WSETS.tower.wallAt = [wx + ww / 2, wy + wh / 2, 180]; }
export const towerTable = (g) => { rr(g, TOW.tableX0, FLOOR - I(30), TOW.tableX1 - TOW.tableX0, 26, 8); g.fillStyle = '#F4F4F4'; g.fill(); for (const x of [TOW.tableX0 + 80, TOW.tableX1 - 80]) line(g, [[x, FLOOR - I(30)], [x, FLOOR]], '#8D939B', 14); scaleMark(g, 'table', I(30), { base: FLOOR, s0: 1 }); };
// ---------- SHELF (the memory shelf: jars glowing low, dark at the top) ----------
function drawShelf(g, tl, v, so, t) { g.fillStyle = '#16182A'; g.fillRect(v.x0 - 10, v.y0 - 10, v.x1 - v.x0 + 20, v.y1 - v.y0 + 20); for (let r = 0; r < 6; r++) { const y = FLOOR - r * 260; rr(g, 300, y, 1400, 24, 4); g.fillStyle = '#6E4A2E'; g.fill();
  for (let k = 0; k < 7; k++) { const x = 380 + k * 190, lit = r < 4 ? 1 : so.dark ? 0 : 0.15, fl = r === 3 && so.flicker ? 0.5 + 0.5 * sin(t * 9 + k) : 1; rr(g, x, y - 150, 110, 150, 18); g.fillStyle = `rgba(190,230,255,${0.25 + 0.2 * lit})`; g.fill(); if (lit * fl > 0.05) glow(g, x + 55, y - 75, 140, ['#FFD21F', '#2BE0D0', '#FF8A3D'][k % 3], 0.55 * lit * fl); } } }
Object.assign(WSETS, {
  loft: { floor: FLOOR, bounds: [-700, 12000, FLOOR + 500, -700], anchors: { screen: (sc, t, c) => { const A = WSETS.loft.screenAt; return A && abs(A[0] - c.x) < 960 / c.z ? A : [c.x, c.y - 200 / c.z, 120 / c.z]; } }, story: [[LOFT.screenX - 8, FLOOR - I(80) - 8, LOFT.screenX + I(60) + 8, FLOOR - I(80) + I(34) + 8]], draw: drawLoft },
  garage: { floor: FLOOR, bounds: [-400, 3400, FLOOR + 500, -600], anchors: { glow: [1000, 400, 160] }, draw: drawGarage },
  suburb: { floor: FLOOR, bounds: [-600, 5200, FLOOR + 500, -1500], anchors: { door: [1450, 500, 160] }, draw: drawSuburb },
  river: { floor: FLOOR, bounds: [-1200, 5200, FLOOR + 500, -1200], anchors: { window: [1650, 500, 140] }, draw: drawRiver },
  tower: { floor: FLOOR, bounds: [-200, 7200, FLOOR + 500, -700], anchors: { wall: () => WSETS.tower.wallAt || [6190, 300, 180] }, draw: drawTower, story: [[TOW.wallX - 8, FLOOR - I(84) - 8, TOW.wallX + I(70) + 8, FLOOR - I(84) + I(40) + 8]] },
  shelf: { floor: FLOOR, bounds: [0, 2000, FLOOR + 400, -900], anchors: { jar: [1000, 400, 140] }, draw: drawShelf },
});
export { KEYS };
