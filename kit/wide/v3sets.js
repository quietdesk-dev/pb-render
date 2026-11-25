// kit/wide/v3sets.js: shorts v3 (2026-11-24) sets, real size (IN = 1 inch), drawn x -600..2500, y -900..FLOOR+520 (9:16 cameras see tall).
// meet3: an office meeting room (window + city, whiteboard with a chart, a wall clock that ticks, ceiling lights); the TABLE is a fore item (meetTable).
// ward3: a hospital room (mint walls, a window, a heart monitor with a live EKG, an IV pole with a feeding bag, a wall calendar so.day, the BED).
// Living details: clouds drift, the clock ticks, the monitor line runs, the IV drips.
import { rr, circ, line } from '../engine.js';
import { WSETS, FLOOR, IN } from './wsets.js';
const I = (n) => n * IN;
const box = (g, x, y, w, h, c, r = 0) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };
const txt = (g, s, x, y, px, c = '#16161A', al = 'center') => { g.save(); g.font = `900 ${px}px "Arial Black", Arial`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(s, x, y); g.restore(); };
function room(g, wall, floorC, trim) { box(g, -700, -1000, 3300, FLOOR + 1000, wall); box(g, -700, FLOOR, 3300, 620, floorC); box(g, -700, FLOOR - I(5), 3300, I(5), trim);
  for (let x = -700; x < 2600; x += I(30)) box(g, x, FLOOR + 2, 3, 620, 'rgba(0,0,0,0.05)'); }
function windowCity(g, x, y, w, h, tl, night) { box(g, x - 14, y - 14, w + 28, h + 28, '#F4F6F8', 8); box(g, x, y, w, h, night ? '#1D2A48' : '#8FD0F5');
  g.save(); rr(g, x, y, w, h, 0); g.clip(); for (let i = 0; i < 3; i++) { const cx = x + ((tl * 9 + i * 170) % (w + 200)) - 100; circ(g, cx, y + 60 + i * 30, 26, 'rgba(255,255,255,0.85)'); circ(g, cx + 28, y + 52 + i * 30, 20, 'rgba(255,255,255,0.85)'); }
  const bs = [[0, 0.55], [0.12, 0.35], [0.22, 0.7], [0.36, 0.45], [0.5, 0.8], [0.66, 0.4], [0.78, 0.6], [0.9, 0.5]];
  for (const [u, hh] of bs) { box(g, x + u * w, y + h * (1 - hh), w * 0.11, h * hh, night ? '#2E3C60' : '#5B7FA6'); for (let wy = y + h * (1 - hh) + 14; wy < y + h - 10; wy += 26) box(g, x + u * w + 8, wy, 8, 10, night ? '#FFD86B' : 'rgba(255,255,255,0.5)'); }
  g.restore(); box(g, x + w / 2 - 5, y, 10, h, '#F4F6F8'); }
function clock(g, x, y, r, tl) { circ(g, x, y, r + 6, '#2B2F38'); circ(g, x, y, r, '#FFFFFF'); const a = Math.floor(tl) * Math.PI / 30;
  line(g, [[x, y], [x + Math.sin(a) * r * 0.85, y - Math.cos(a) * r * 0.85]], '#E8434A', 3); line(g, [[x, y], [x + r * 0.45, y - r * 0.2]], '#16161A', 6); line(g, [[x, y], [x - r * 0.1, y - r * 0.7]], '#16161A', 5); }
function drawMeet(g, tl, view, so) { room(g, '#E4EAF0', '#9AA5B1', '#C8D0D8'); windowCity(g, 120, 180, 560, 460, tl, so.night);
  box(g, 1180, 230, 620, 380, '#FFFFFF', 10); box(g, 1180, 610, 620, 18, '#B8C0CA', 4);
  for (const [i, hh, c] of [[0, 120, '#2F7FD8'], [1, 190, '#2F7FD8'], [2, 150, '#2F7FD8'], [3, 270, '#E8434A']]) box(g, 1260 + i * 120, 560 - hh, 70, hh, c, 4);
  line(g, [[1240, 560], [1760, 560]], '#16161A', 4); txt(g, 'Q3 GOALS', 1490, 280, 40, '#16161A'); clock(g, 900, 120, 52, tl);
  for (const x of [200, 900, 1600]) { box(g, x - 120, -980, 240, 26, '#F8F8F4', 6); g.fillStyle = 'rgba(255,255,240,0.18)'; g.beginPath(); g.moveTo(x - 110, -954); g.lineTo(x + 110, -954); g.lineTo(x + 300, 160); g.lineTo(x - 300, 160); g.fill(); }
  box(g, 1950, FLOOR - I(84), I(38), I(84), '#7A5638', 4); circ(g, 1950 + I(32), FLOOR - I(42), 7, '#E0C080'); }
// the meeting table: a fore item (in front of seated people) spanning x0..x1, top at 30 in
export const meetTable = (x0, x1) => (g) => { const top = FLOOR - I(30); box(g, x0, top, x1 - x0, I(3), '#6B4A33', 6); box(g, x0 + 10, top + I(3), x1 - x0 - 20, I(27) + 4, '#7E583C', 4);
  box(g, x0 + 10, top + I(3), x1 - x0 - 20, 10, 'rgba(0,0,0,0.18)'); for (const [x, c] of [[x0 + 120, '#FFFFFF'], [x1 - 260, '#FFFFFF']]) { box(g, x, top - 8, 110, 8, c, 2); } };
export const WARD = { bedX0: 600, bedX1: 1400, monX: 1560, ivX: 430 };
function drawWard(g, tl, view, so) { room(g, so.er ? '#CFE0F2' : '#D7EEE6', '#B9C6C8', so.er ? '#9DB4CF' : '#9FC2B6');
  if (so.er) { for (let x = 1720; x < 2500; x += 60) box(g, x, -600, 50, FLOOR + 560, x % 120 ? '#8FB7E8' : '#7FA8DD', 14); } windowCity(g, 820, 140, 460, 400, tl, so.night);
  const cal = 300, cy = 160; box(g, cal - 90, cy, 180, 200, '#FFFFFF', 8); box(g, cal - 90, cy, 180, 56, '#E8434A', 8); txt(g, 'DAY', cal, cy + 30, 34, '#FFFFFF'); txt(g, String(so.day ? so.day(tl) : 1), cal, cy + 130, 96, '#16161A');
  // heart monitor on a stand: a live EKG
  const mx = WARD.monX, my = FLOOR - I(64); box(g, mx - 8, my + 120, 16, FLOOR - my - 120, '#8D939B'); box(g, mx - 70, FLOOR - 14, 140, 14, '#6E7886', 6);
  box(g, mx - 130, my - 10, 260, 170, '#2B2F38', 14); box(g, mx - 114, my + 6, 228, 120, '#0E1A14', 6); const bpm = so.bpm ?? 72;
  g.save(); rr(g, mx - 114, my + 6, 228, 120, 6); g.clip(); const pts = []; for (let i = 0; i <= 114; i++) { const ph = ((i / 114) * 2.2 + tl * bpm / 60) % 1; const wob = so.wild ? 18 * Math.sin(i * 0.9 + tl * 7) * (Math.sin(tl * 1.3) > 0 ? 1 : 0.2) : 0; const y = wob + (ph > 0.42 && ph < 0.46 ? -40 : ph > 0.46 && ph < 0.5 ? 22 : ph > 0.6 && ph < 0.7 ? -8 : 0); pts.push([mx - 114 + i * 2, my + 72 + y]); }
  line(g, pts, '#3CF08A', 4); g.restore(); txt(g, String(Math.round(bpm + 2 * Math.sin(tl))), mx + 88, my + 140, 26, '#3CF08A');
  // IV pole with the feeding bag + a drip
  const ix = WARD.ivX; box(g, ix - 5, FLOOR - I(80), 10, I(80), '#B8C0CA'); box(g, ix - 50, FLOOR - 12, 100, 12, '#8D939B', 5); box(g, ix - 34, FLOOR - I(80), 68, 8, '#B8C0CA', 3);
  box(g, ix - 30, FLOOR - I(77), 60, 100, 'rgba(255,248,225,0.95)', 12); txt(g, 'FOOD', ix, FLOOR - I(77) + 50, 20, '#B07A2A'); const dy = (tl * 60) % 40; circ(g, ix, FLOOR - I(77) + 112 + dy, 4, 'rgba(255,240,200,0.9)');
  if (so.tube !== false) { g.strokeStyle = 'rgba(255,240,210,0.95)'; g.lineWidth = 5; g.beginPath(); g.moveTo(ix, FLOOR - I(77) + 108); g.bezierCurveTo(ix + 40, FLOOR - I(30), WARD.bedX0 + 40, FLOOR - I(50), so.tubeTo ? so.tubeTo[0] : WARD.bedX0 + 80, so.tubeTo ? so.tubeTo[1] : FLOOR - I(30)); g.stroke(); } }
// the hospital bed: mattress top at 24 in (lieBed / sitBed fit it), rails + wheels; a fore piece = the near rail + the blanket edge
export const wardBed = (g) => { const b0 = WARD.bedX0, b1 = WARD.bedX1, top = FLOOR - I(24); box(g, b0 - 20, FLOOR - I(40), 26, I(40), '#9AA3AE', 6); box(g, b1 - 6, FLOOR - I(32), 26, I(32), '#9AA3AE', 6);
  box(g, b0, top + I(4), b1 - b0, I(6), '#B8C0CA', 4); box(g, b0, top - 2, b1 - b0, I(5), '#FFFFFF', 8); box(g, b0 + 10, top - I(5), 150, I(5), '#F4F4F0', 18);
  for (const x of [b0 + 30, b1 - 30]) { box(g, x - 4, top + I(10), 8, FLOOR - top - I(10) - 18, '#8D939B'); circ(g, x, FLOOR - 12, 12, '#3A3D46'); } };
Object.assign(WSETS, {
  meet3: { floor: FLOOR, bounds: [-600, 2500, FLOOR + 520, -900], anchors: { board: [1490, 420, 200] }, draw: drawMeet },
  ward3: { floor: FLOOR, bounds: [-600, 2500, FLOOR + 520, -900], anchors: { monitor: [WARD.monX, FLOOR - I(60), 120] }, draw: drawWard },
});
// dorm3 (s195): a dorm room at NIGHT: navy walls, a window with the moon + city lights, a bed with a messy blanket (back), a poster, a desk lamp glow;
// the DESK is a fore item (dormDesk) with the empty cans so.cans(tl) = how many stand on it.
function drawDorm(g, tl, view, so) { room(g, '#22305A', '#3A3550', '#2A2848'); windowCity(g, 160, 120, 520, 460, tl, true); circ(g, 560, 210, 46, '#F4F1DC');
  box(g, 1240, 160, 300, 400, '#E8434A', 8); box(g, 1270, 190, 240, 340, '#16161A', 6); txt(g, 'FINALS', 1390, 300, 52, '#FFD21F'); txt(g, 'WEEK', 1390, 380, 52, '#FFFFFF');
  box(g, 1700, FLOOR - I(22), 760, I(22), '#4B5A8A', 10); box(g, 1720, FLOOR - I(30), 200, I(10), '#E6E6F0', 20); box(g, 1880, FLOOR - I(26), 560, I(9), '#5F7AC0', 20);
  g.save(); const gl = g.createRadialGradient(1060, FLOOR - I(40), 20, 1060, FLOOR - I(40), 700); gl.addColorStop(0, 'rgba(255,214,120,0.35)'); gl.addColorStop(1, 'rgba(255,214,120,0)'); g.fillStyle = gl; g.fillRect(300, -300, 1500, 1500); g.restore(); }
export const dormDesk = (x0, x1, cansAt) => (g, tl) => { const top = FLOOR - I(30); box(g, x0, top, x1 - x0, I(2.5), '#8A6A4A', 6); box(g, x0 + 20, top + I(2.5), 30, I(27.5), '#6E5238'); box(g, x1 - 50, top + I(2.5), 30, I(27.5), '#6E5238');
  box(g, x1 - 150, top - I(16), 18, I(16), '#3A3D46'); box(g, x1 - 210, top - I(18), 120, 26, '#FFD86B', 10);   // the lamp
  const n = cansAt ? cansAt(tl) : 0; for (let i = 0; i < n; i++) { const x = x0 + 70 + i * 62, y = top - I(5); box(g, x, y, I(2.6), I(5), i % 2 ? '#2BD46A' : '#1E9BF0', 6); box(g, x, y + I(1.5), I(2.6), 14, '#16161A'); } };
WSETS.dorm3 = { floor: FLOOR, bounds: [-600, 2500, FLOOR + 520, -900], anchors: { window: [420, 350, 200] }, draw: drawDorm };
// ward3 options for an ER bay: so.er = a curtain + a blue wall; so.bpm = the monitor's rate (so.wild = an irregular trace)
// hall3 (s194): a bright high-school hallway: a row of lockers (doors swing open with so.open = [[x, t0, t1]]), a RESTROOM door, a trophy case,
// posters, a trash can (TRASH3.x); daylight from a window at the end. clinic3: a peach exam room: an exam table (CLIN.bedX), a big wall screen
// that shows the endoscope view (so.scope(g, tl, x, y, w, h) draws into it), a cabinet, a sink.
export const TRASH3 = { x: 1640 };
function drawHall(g, tl, view, so) { room(g, '#F3EBD8', '#C9B79A', '#B9A27E');
  for (let i = 0; i < 16; i++) { const x = -560 + i * 130, op = (so.open || []).some(([lx, a, b]) => Math.abs(lx - x) < 65 && tl >= a && tl < b);
    box(g, x, FLOOR - I(72), 120, I(72), i % 2 ? '#2F7FD8' : '#2A72C4', 4); for (let k = 0; k < 4; k++) box(g, x + 30, FLOOR - I(68) + k * 12, 60, 5, '#1E4F8E', 2); circ(g, x + 100, FLOOR - I(38), 7, '#C9CED6');
    if (op) { box(g, x + 4, FLOOR - I(70), 112, I(68), '#20242E', 2); box(g, x - 46, FLOOR - I(72), 50, I(72), '#3A8AE8', 4); box(g, x + 20, FLOOR - I(60), 80, 40, '#E8434A', 6); } }
  box(g, 1560, FLOOR - I(84), 160, I(84), '#8D6A4A', 6); box(g, 1574, FLOOR - I(80), 132, I(80), '#A27D58', 4); box(g, 1580, FLOOR - I(96), 120, 44, '#16161A', 6); txt(g, 'RESTROOM', 1640, FLOOR - I(96) + 22, 22, '#FFFFFF');
  box(g, 1820, FLOOR - I(70), 380, I(48), '#6E5238', 8); box(g, 1836, FLOOR - I(66), 348, I(40), '#CFE6F5', 4); for (let k = 0; k < 3; k++) { box(g, 1880 + k * 110, FLOOR - I(40), 40, 60, '#F2C230', 6); circ(g, 1900 + k * 110, FLOOR - I(46), 30, '#F2C230'); }
  box(g, 260, FLOOR - I(120), 240, 300, '#E8434A', 8); txt(g, 'GO', 380, FLOOR - I(120) + 110, 90, '#FFFFFF'); txt(g, 'TIGERS', 380, FLOOR - I(120) + 220, 50, '#FFD21F');
  box(g, 980, FLOOR - I(118), 360, 220, '#FFFFFF', 8); txt(g, 'NO GUM', 1160, FLOOR - I(118) + 80, 54, '#E8434A'); txt(g, 'IN CLASS', 1160, FLOOR - I(118) + 150, 40, '#16161A');
  for (let x = -500; x < 2500; x += 400) { box(g, x, -980, 220, 24, '#FFFFF4', 4); } }
export const trash3 = (g) => { const x = TRASH3.x + 220; box(g, x - 50, FLOOR - I(26), 100, I(26), '#5C6470', 10); box(g, x - 56, FLOOR - I(27), 112, 16, '#3A3D46', 6); };
export const CLIN = { bedX: 900, scrX: 1240 };
function drawClinic(g, tl, view, so) { room(g, '#F6DCC8', '#C9B4A6', '#D9A98C');
  const sx = CLIN.scrX, sy = 120, sw = 560, sh = 380; box(g, sx - 16, sy - 16, sw + 32, sh + 32, '#2B2F38', 16); box(g, sx, sy, sw, sh, '#0E0A0C', 6);
  g.save(); rr(g, sx, sy, sw, sh, 6); g.clip(); if (so.scope) so.scope(g, tl, sx, sy, sw, sh); else { const gr = g.createRadialGradient(sx + sw / 2, sy + sh / 2, 20, sx + sw / 2, sy + sh / 2, sw / 2); gr.addColorStop(0, '#F08A8A'); gr.addColorStop(1, '#5A1A22'); g.fillStyle = gr; g.fillRect(sx, sy, sw, sh); } g.restore();
  box(g, 120, FLOOR - I(70), 300, I(70), '#FFFFFF', 8); box(g, 140, FLOOR - I(66), 260, I(30), '#E6EEF2', 6); box(g, 140, FLOOR - I(32), 260, I(30), '#E6EEF2', 6);
  box(g, 2000, FLOOR - I(36), 300, I(36), '#D7DEE4', 6); box(g, 2060, FLOOR - I(40), 180, 30, '#B8C0CA', 10);
  box(g, CLIN.bedX - 330, FLOOR - I(30), 660, I(5), '#CFE7F2', 10); box(g, CLIN.bedX - 300, FLOOR - I(25), 600, I(25), '#8D939B', 8); box(g, CLIN.bedX - 330, FLOOR - I(31), 160, I(4), '#FFFFFF', 12); }
Object.assign(WSETS, { hall3: { floor: FLOOR, bounds: [-600, 2500, FLOOR + 520, -900], anchors: {}, draw: drawHall },
  clinic3: { floor: FLOOR, bounds: [-600, 2500, FLOOR + 520, -900], anchors: { screen: [CLIN.scrX + 280, 310, 200] }, draw: drawClinic } });
