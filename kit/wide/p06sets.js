// kit/wide/p06sets.js: the p06 sets (24 hours left), real size. draw(g, tl, view, so, t).
// SCHOOL (one long set: the hallway with lockers | the wide stairs down to the gym doors + the blue mats | the classroom | the cafeteria),
// GYM (the shiny floor, folded bleachers, the high window, the glass doors (so.chain) | the BOILER ROOM: the rusty boiler, pipes, the yellow
// valve, the yellow tag), CAMPUS (outside the school: the steps + glass doors, the lawn, the parking lot + bike rack, a fire truck, the dust
// cloud of the boom), BATH (your bathroom mirror + sink). Reused: p12 suburb (+ so.myGarage: your garage with a ladder; so.busStop), p09
// kitchen9 (+ a table), p09 home, p09 road. Video props come from WSETS.<set>.def (nothing from other videos).
import './p12sets.js';
import { rr, circ, ell, poly, line, lg, rg, glow, shade, rng } from '../engine.js';
import { PX, U_IN, scaleMark } from './people.js';
import { WSETS, FLOOR, IN } from './wsets.js';
import { KEYS, keyBox, mk, txt, sky, clouds } from './p11sets.js';
const { sin, cos, PI, max, min, floor, abs } = Math;
const I = (n) => n * IN;
const sm = (g, name, px, x, base) => { g.save(); g.translate(x, base); scaleMark(g, name, px, { base, s0: 1 }); g.restore(); };
const door = (g, x, col = '#C9B48E', label) => { rr(g, x - 12, FLOOR - I(80) - 12, I(36) + 24, I(80) + 12, 3); g.fillStyle = '#E8ECF2'; g.fill(); rr(g, x, FLOOR - I(80), I(36), I(80), 2); g.fillStyle = col; g.fill(); circ(g, x + 30, FLOOR - I(36), 7, '#C9CED6'); sm(g, 'door', I(80), x + I(18), FLOOR);
  if (label) { rr(g, x + 20, FLOOR - I(64), I(36) - 40, 70, 4); g.fillStyle = '#F7C626'; g.fill(); txt(g, label, x + I(18), FLOOR - I(64) + 35, 22, '#16161A', { fit: I(36) - 60 }); } };
// ---------- SCHOOL ----------
export const SCH = { lockX0: -600, lockX1: 2600, stairX: 3000, matX: 4600, classX0: 5600, classX1: 8200, cafX0: 8800, cafX1: 12400, teachX: 11600 };
function drawSchool(g, tl, v, so, t) {
  g.fillStyle = '#E9E4D6'; g.fillRect(v.x0 - 10, -900, v.x1 - v.x0 + 20, FLOOR + 900); g.fillStyle = '#B9B2A2'; g.fillRect(v.x0 - 10, FLOOR, v.x1 - v.x0 + 20, 900); for (let x = floor(v.x0 / 240) * 240; x < v.x1 + 240; x += 240) line(g, [[x, FLOOR], [x - 120, FLOOR + 900]], 'rgba(0,0,0,0.06)', 3);
  for (let x = floor(v.x0 / 300) * 300; x < v.x1 + 300; x += 300) { rr(g, x, -400, 200, 18, 4); g.fillStyle = '#FFFFFF'; g.fill(); }
  // the hallway lockers (blue, 6 ft)
  for (let x = SCH.lockX0; x < SCH.lockX1; x += I(15)) { rr(g, x, FLOOR - I(72), I(15) - 6, I(72), 3); g.fillStyle = '#3A6FB0'; g.fill(); for (let k = 0; k < 3; k++) line(g, [[x + 20, FLOOR - I(64) + k * 14], [x + I(15) - 26, FLOOR - I(64) + k * 14]], '#2A558C', 3); circ(g, x + I(15) - 24, FLOOR - I(40), 5, '#C9CED6'); }
  sm(g, 'locker', I(72), SCH.lockX0 + 300, FLOOR);
  // the wide stairs down to the gym doors + the blue mats at the bottom
  const sx = SCH.stairX; for (let k = 0; k < 8; k++) { rr(g, sx + k * 150, FLOOR - I(56) + k * I(7), 160, I(7) + 4, 2); g.fillStyle = k % 2 ? '#A7A9AE' : '#B9BCC2'; g.fill(); } rr(g, sx - 300, FLOOR - I(56), 300, I(56), 0); g.fillStyle = '#B9BCC2'; g.fill(); line(g, [[sx, FLOOR - I(56) - I(36)], [sx + 1200, FLOOR - I(36)]], '#8D939B', 8);
  WSETS.school.stairTop = [sx - 80, FLOOR - I(56)]; door(g, sx + 1400, '#8D939B', 'GYM');
  for (let k = 0; k < 4; k++) { rr(g, SCH.matX + k * 40, FLOOR - I(8) * (k + 1), I(72) - k * 80, I(8), 6); g.fillStyle = k % 2 ? '#2F7FD8' : '#3A8FE8'; g.fill(); } sm(g, 'mats', I(32), SCH.matX + 300, FLOOR);
  // the classroom: the whiteboard, desks in rows
  const cx = SCH.classX0; rr(g, cx + 200, FLOOR - I(80), I(96), I(40), 4); g.fillStyle = '#FAFAFA'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#8D939B'; g.strokeRect(cx + 200, FLOOR - I(80), I(96), I(40)); txt(g, so.board || 'BIOLOGY', cx + 200 + I(48), FLOOR - I(60), 60, '#2F7FD8', { fit: I(90) });
  WSETS.school.boardAt = [cx + 200 + I(48), FLOOR - I(60), 200];
  // the cafeteria: long tables (drawn by cafTables), the serving line, the teachers' table
  rr(g, SCH.cafX0 - 100, FLOOR - I(78), 900, I(30), 6); g.fillStyle = '#C9CED6'; g.fill(); txt(g, 'LUNCH', SCH.cafX0 + 350, FLOOR - I(63), 60, '#E8473B', { fit: 800 });
  for (let k = 0; k < 6; k++) { circ(g, SCH.cafX0 + 1400 + k * 380, FLOOR - I(90), 40, '#FFFFFF'); glow(g, SCH.cafX0 + 1400 + k * 380, FLOOR - I(90), 200, '#FFF6D8', 0.15); } }
// desks (classroom) + cafeteria tables: fore items at the hip line (people sit behind them)
export const desks = (xs) => (g) => { for (const x of xs) { rr(g, x - 80, FLOOR - I(29), 160, 16, 3); g.fillStyle = '#C9A876'; g.fill(); line(g, [[x - 60, FLOOR - I(29)], [x - 60, FLOOR]], '#5A5E68', 6); line(g, [[x + 60, FLOOR - I(29)], [x + 60, FLOOR]], '#5A5E68', 6); scaleMark(g, 'desk', I(29), { base: FLOOR, s0: 1 }); } };
export const cafTables = (xs) => (g) => { for (const x of xs) { rr(g, x - 300, FLOOR - I(29), 600, 20, 4); g.fillStyle = '#E8ECF2'; g.fill(); line(g, [[x - 260, FLOOR - I(29)], [x - 260, FLOOR]], '#8D939B', 8); line(g, [[x + 260, FLOOR - I(29)], [x + 260, FLOOR]], '#8D939B', 8); scaleMark(g, 'table', I(29), { base: FLOOR, s0: 1 }); } };
// ---------- GYM + BOILER ROOM ----------
export const GYM = { doorsX: 200, winX: 1600, boilerX: 5200, bDoorX: 4300, valveX: 5000 };
function drawGym(g, tl, v, so, t) {
  g.fillStyle = '#D9CBB0'; g.fillRect(v.x0 - 10, -900, v.x1 - v.x0 + 20, FLOOR + 900); g.fillStyle = '#E8B878'; g.fillRect(v.x0 - 10, FLOOR, v.x1 - v.x0 + 20, 900); for (let x = floor(v.x0 / 90) * 90; x < v.x1 + 90; x += 90) line(g, [[x, FLOOR], [x - 40, FLOOR + 900]], 'rgba(120,70,20,0.12)', 2);
  line(g, [[v.x0, FLOOR + 140], [v.x1, FLOOR + 140]], 'rgba(255,255,255,0.6)', 6); g.save(); g.globalAlpha = 0.18; g.fillStyle = '#FFFFFF'; g.fillRect(v.x0, FLOOR + 30, v.x1 - v.x0, 40); g.restore();
  // folded bleachers + the high window over them
  for (let k = 0; k < 6; k++) { globalThis.SEATS && globalThis.SEATS.push([900 + k * 10, 3300 - k * 10, FLOOR - I(40) - k * 70]); rr(g, 900 + k * 10, FLOOR - I(40) - k * 70, 2400 - k * 20, 70, 4); g.fillStyle = k % 2 ? '#8A5A34' : '#A06A40'; g.fill(); } sm(g, 'bleachers', I(40) + 420, 2100, FLOOR);
  const wx = GYM.winX, wy = FLOOR - I(150); rr(g, wx, wy, 380, 220, 6); g.fillStyle = so.dawn ? '#F2B07A' : '#9FD0F5'; g.fill(); line(g, [[wx + 190, wy], [wx + 190, wy + 220]], '#E8ECF2', 8); WSETS.gym.winAt = [wx + 190, wy + 110, 160];
  // the glass doors (the way out) + the chain
  const dx = GYM.doorsX; for (let k = 0; k < 2; k++) { rr(g, dx + k * I(38), FLOOR - I(84), I(36), I(84), 4); g.fillStyle = 'rgba(160,210,240,0.55)'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#8D939B'; g.strokeRect(dx + k * I(38), FLOOR - I(84), I(36), I(84)); } sm(g, 'door', I(84), dx + I(37), FLOOR);
  if (so.chain && (typeof so.chain !== 'function' || so.chain(tl))) { for (let k = 0; k < 9; k++) ell(g, dx + I(30) + k * 16, FLOOR - I(40) + 6 * sin(k + t * 3), 10, 7, 0.6, '#8D939B'); rr(g, dx + I(36) - 20, FLOOR - I(36), 40, 46, 6); g.fillStyle = '#5A5E68'; g.fill(); }
  // the boiler room door (grey, STAFF ONLY) and the room behind it
  door(g, GYM.bDoorX, '#8D939B', 'BOILER ROOM'); g.fillStyle = '#4A4E58'; g.fillRect(4700, -900, 1800, FLOOR + 900); g.fillStyle = '#3A3D46'; g.fillRect(4700, FLOOR, 1800, 900);
  const bx = GYM.boilerX; rr(g, bx, FLOOR - I(84), I(60), I(84), 30); g.fillStyle = '#8A5A3A'; g.fill(); for (let k = 0; k < 5; k++) circ(g, bx + 60 + k * 90, FLOOR - I(70), 10, '#5A3A22'); line(g, [[bx + I(30), FLOOR - I(84)], [bx + I(30), -400]], '#6E7480', 40); line(g, [[GYM.valveX - 300, FLOOR - I(36)], [bx, FLOOR - I(36)]], '#F7C626', 22); sm(g, 'boiler', I(84), bx + I(30), FLOOR);
  const vx = GYM.valveX; rr(g, vx - 40, FLOOR - I(36) - 30, 80, 60, 10); g.fillStyle = so.valveOpen ? '#E8473B' : '#F7C626'; g.fill(); line(g, [[vx, FLOOR - I(36)], [vx + (so.valveOpen ? 0 : 60), FLOOR - I(36) - (so.valveOpen ? 60 : 0)]], '#16161A', 10);
  rr(g, bx + 40, FLOOR - I(56), 120, 70, 6); g.fillStyle = '#F7C626'; g.fill(); txt(g, 'FIXED', bx + 100, FLOOR - I(56) + 24, 24, '#16161A', { fit: 110 }); txt(g, 'R. GRADY', bx + 100, FLOOR - I(56) + 50, 16, '#16161A', { fit: 110 }); keyBox(g, bx + 40, FLOOR - I(56), bx + 160, FLOOR - I(56) + 70, 'the yellow tag');
  if (so.gas) { g.save(); g.globalAlpha = 0.12 * so.gas; g.fillStyle = '#C8E86A'; g.fillRect(v.x0, v.y0, v.x1 - v.x0, v.y1 - v.y0); g.restore(); }
  if (so.dark) { g.save(); g.globalAlpha = 0.45; g.fillStyle = '#0B0D12'; g.fillRect(4700, -900, 1800, FLOOR + 1800); g.restore(); } }
// ---------- CAMPUS (outside the school) ----------
export const CAM6 = { doorsX: 1800, rackX: 4200, truckX: 2600, lawnX: 600 };
function drawCampus(g, tl, v, so, t) { const dawn = !!so.dawn; sky(g, v, -1600, FLOOR - 320, dawn ? '#F08A5A' : '#6FB8F0', dawn ? '#FFD9A0' : '#DFF2FF'); if (!dawn) clouds(g, v, t, -500, 0.1);
  rr(g, 600, FLOOR - 1200, 3200, 900, 0); g.fillStyle = '#B8836A'; g.fill(); for (let x = 700; x < 3700; x += 260) { rr(g, x, FLOOR - 1100, 160, 200, 4); g.fillStyle = '#BFE3FF'; g.fill(); } txt(g, 'LINCOLN HIGH', 2200, FLOOR - 1150, 70, '#FFFFFF', { fit: 1200 });
  const dx = CAM6.doorsX; rr(g, dx - 40, FLOOR - 300 - I(84) - 30, I(80) + 80, I(84) + 30, 4); g.fillStyle = '#8D939B'; g.fill(); for (let k = 0; k < 2; k++) { rr(g, dx + k * I(40), FLOOR - 300 - I(84), I(38), I(84), 4); g.fillStyle = so.boom ? '#2A2A2A' : 'rgba(160,210,240,0.8)'; g.fill(); }
  rr(g, dx - 300, FLOOR - 300, I(80) + 600, 60, 0); g.fillStyle = '#C9CED6'; g.fill(); WSETS.campus.doorsAt = [dx + I(40), FLOOR - 300 - I(42), 200];
  g.fillStyle = '#6FB45A'; g.fillRect(v.x0 - 10, FLOOR - 240, v.x1 - v.x0 + 20, 1400); g.fillStyle = '#8D939B'; g.fillRect(3600, FLOOR - 240, 3000, 1400); for (let x = 3800; x < 6600; x += 300) line(g, [[x, FLOOR - 230], [x - 100, FLOOR + 400]], '#F4F4F4', 6);
  const rx = CAM6.rackX; for (let k = 0; k < 5; k++) { g.lineWidth = 6; g.strokeStyle = '#C9CED6'; g.beginPath(); g.arc(rx + k * 70, FLOOR - 30, 34, PI, 0); g.stroke(); } if (so.bike) { circ(g, rx + 60, FLOOR - 40, 40, 'rgba(0,0,0,0)'); g.lineWidth = 6; g.strokeStyle = '#2F7FD8'; g.beginPath(); g.arc(rx + 60, FLOOR - 40, 40, 0, 7); g.stroke(); g.beginPath(); g.arc(rx + 240, FLOOR - 40, 40, 0, 7); g.stroke(); line(g, [[rx + 60, FLOOR - 40], [rx + 150, FLOOR - 110], [rx + 240, FLOOR - 40]], '#2F7FD8', 6); }
  if (so.fireTruck) { const fx = CAM6.truckX; rr(g, fx, FLOOR - I(120) - 30, I(330), I(110), 16); g.fillStyle = '#D11F2D'; g.fill(); for (let k = 0; k < 3; k++) { rr(g, fx + 80 + k * 300, FLOOR - I(120), 220, 140, 8); g.fillStyle = '#9FC3E8'; g.fill(); } for (const c of [fx + 300, fx + I(330) - 300]) { circ(g, c, FLOOR - 34, 50, '#0E0E12'); circ(g, c, FLOOR - 34, 22, '#C9CED6'); } const fl = sin(t * 12) > 0; circ(g, fx + 120, FLOOR - I(120) - 50, 26, fl ? '#FF3B30' : '#2F7FD8'); sm(g, 'fireTruck', I(120) + 30, fx + 400, FLOOR); }
  if (so.pickup) { const px = 4600; rr(g, px, FLOOR - I(70), I(200), I(40), 14); g.fillStyle = '#2F5FA8'; g.fill(); rr(g, px + I(110), FLOOR - I(70) - I(26), I(70), I(30), 12); g.fill(); for (const c of [px + 160, px + I(200) - 160]) { circ(g, c, FLOOR - 34, 44, '#0E0E12'); circ(g, c, FLOOR - 34, 20, '#C9CED6'); } }
  if (so.dust) { const u = typeof so.dust === 'function' ? so.dust(tl) : so.dust; if (u > 0) for (let k = 0; k < 14; k++) { const a = k / 14 * PI, r = 200 + u * 1400; g.save(); g.globalAlpha = 0.5 * (1 - u * 0.6); circ(g, dx + I(40) + cos(a) * r * 0.9, FLOOR - 300 - sin(a) * r * 0.45, 160 + u * 220, '#C9C0B0'); g.restore(); } } }
// ---------- BATH (your bathroom mirror) ----------
export const BATH = { mirrorX: 1100 };
function drawBath(g, tl, v, so, t) { g.fillStyle = '#CFE3EA'; g.fillRect(v.x0 - 10, -900, v.x1 - v.x0 + 20, FLOOR + 900); for (let x = floor(v.x0 / 70) * 70; x < v.x1 + 70; x += 70) line(g, [[x, -900], [x, FLOOR]], 'rgba(0,0,0,0.06)', 2); g.fillStyle = '#E8ECF2'; g.fillRect(v.x0 - 10, FLOOR, v.x1 - v.x0 + 20, 900);
  const mx = BATH.mirrorX; rr(g, mx - 230, FLOOR - I(78), 460, I(34), 10); g.fillStyle = '#B8CCD8'; g.fill(); rr(g, mx - 220, FLOOR - I(77), 440, I(32), 8); g.fillStyle = '#E8F2F8'; g.fill(); keyBox(g, mx - 230, FLOOR - I(78), mx + 230, FLOOR - I(44), 'the mirror');
  if (so.mirrorNum) { txt(g, typeof so.mirrorNum === 'function' ? so.mirrorNum(tl) : so.mirrorNum, mx, FLOOR - I(70), 46, '#FFFFFF', { sw: 0.22, sc: '#0E1222' }); }
  rr(g, mx - 200, FLOOR - I(34), 400, I(34), 6); g.fillStyle = '#FFFFFF'; g.fill(); rr(g, mx - 210, FLOOR - I(34) - 10, 420, 16, 6); g.fillStyle = '#C9CED6'; g.fill(); sm(g, 'counter', I(34), mx, FLOOR);
  WSETS.bath.mirrorAt = [mx, FLOOR - I(60), 140]; door(g, 2000, '#E8E2D6'); }
// your garage (with the ladder) + the bus stop sign, added onto the p12 suburb (only when the scene asks: so.myGarage / so.busStop)
const sub0 = WSETS.suburb.draw;
WSETS.suburb.draw = (g, tl, v, so, t) => { sub0(g, tl, v, so, t);
  if (so.myGarage) { const gx = 2400, gw = I(110), gh = I(96); rr(g, gx, FLOOR - gh - I(10), gw, gh + I(10), 0); g.fillStyle = '#7FA7D6'; g.fill(); poly(g, [[gx - 40, FLOOR - gh - I(10)], [gx + gw / 2, FLOOR - gh - I(40)], [gx + gw + 40, FLOOR - gh - I(10)]], '#8A5A44'); WSETS.suburb.roofY = FLOOR - gh - I(10);
    rr(g, gx + 60, FLOOR - I(84), gw - 120, I(84), 2); g.fillStyle = '#D9D3C7'; g.fill(); sm(g, 'garageDoor', I(84), gx + gw / 2, FLOOR); line(g, [[gx + gw - 40, FLOOR - gh - I(16)], [gx + gw + 90, FLOOR]], '#C9CED6', 10); line(g, [[gx + gw - 90, FLOOR - gh - I(16)], [gx + gw + 40, FLOOR]], '#C9CED6', 10); for (let k = 1; k < 9; k++) { const u = k / 9; line(g, [[gx + gw - 90 + 130 * u, FLOOR - (gh + I(16)) * (1 - u)], [gx + gw - 40 + 130 * u, FLOOR - (gh + I(16)) * (1 - u)]], '#C9CED6', 6); } }
  if (so.busStop) { const bx = so.busStop; line(g, [[bx, FLOOR - 140], [bx, FLOOR - 140 - I(90)]], '#8D939B', 12); rr(g, bx - 70, FLOOR - 140 - I(90), 140, 140, 8); g.fillStyle = '#2F7FD8'; g.fill(); txt(g, 'BUS', bx, FLOOR - 140 - I(90) + 70, 46, '#FFFFFF', { fit: 120 }); keyBox(g, bx - 70, FLOOR - 140 - I(90), bx + 70, FLOOR - I(90), 'the bus stop sign'); } };
Object.assign(WSETS, {
  school: { floor: FLOOR, bounds: [-800, 12600, FLOOR + 500, -700], anchors: { board: () => WSETS.school.boardAt || [6400, 500, 200] }, draw: drawSchool },
  gym: { floor: FLOOR, bounds: [-400, 6600, FLOOR + 500, -900], anchors: { window: () => WSETS.gym.winAt || [1790, 0, 160] }, draw: drawGym },
  campus: { floor: FLOOR, bounds: [-600, 6600, FLOOR + 500, -1600], anchors: { doors: () => WSETS.campus.doorsAt || [2100, 260, 200] }, draw: drawCampus },
  bath: { floor: FLOOR, bounds: [-200, 2600, FLOOR + 400, -500], anchors: { mirror: () => WSETS.bath.mirrorAt || [1100, 400, 140] }, draw: drawBath },
});
export { KEYS };
