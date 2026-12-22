// kit/lib/boards380.js (L100 12-21): s380 "What If You Microwaved a Hard-Boiled Egg" on the 3D clip people. Boards 1080x1920, u = s since the board started.
// No gore. Facts: v3\s380-microwaved-an-egg\facts.md (ASA 2017: water pockets in the yolk superheat above boiling and burst when disturbed).
//   yolkBoard  a cutaway of the egg: white, yolk; tiny water pockets inside the yolk shimmer, turn from blue to glowing red; a thermometer climbs
//              past a "BOILING" line (o.hotAt = s the pockets start heating)
//   props (cm, 0,0 = palm): egg, burnCream, faceEgg (the sister's marker-face egg: a doodle on the shell, the joke of the ending)
//   burnMark (plate px: pink-red patches on the lips/cheek), yolkSplat (plate px: yolk bits flying, k 0-1)
import { INK, ss, lerp, grain, vig, rad, lin, rnd } from './boards.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

export function yolkBoard(g, u, o = {}) {
  const ha = o.hotAt ?? 0.6, k = ss((u - ha) / 2.2);
  g.fillStyle = rad(g, 540, 860, 60, 1300, [[0, '#3A2A1A'], [1, '#0E0A08']]); g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(430, 900); g.scale(0.8, 0.8); const shk = k > 0.85 ? 6 * sin(u * 70) : 0; g.translate(shk, 0); g.lineJoin = 'round';
  g.fillStyle = 'rgba(0,0,0,0.4)'; g.beginPath(); g.ellipse(20, 560, 330, 50, 0, 0, 7); g.fill();
  g.lineWidth = 16; g.strokeStyle = INK; g.fillStyle = '#F8F4EC'; g.beginPath(); g.ellipse(0, 0, 360, 500, 0, 0, 7); g.fill(); g.stroke();   // the white (cut)
  g.fillStyle = rad(g, -60, -60, 20, 300, [[0, '#FFD84A'], [1, '#F0A820']]); g.beginPath(); g.arc(0, 40, 250, 0, 7); g.fill(); g.stroke();   // the yolk
  for (let i = 0; i < 16; i++) { const a = rnd(i) * 7, r = 60 + 170 * rnd(i + 30), x = cos(a) * r, y = 40 + sin(a) * r, s = 14 + 14 * rnd(i + 60), w = 1 + 0.25 * k * sin(u * 14 + i);
    const c = k < 0.5 ? `rgb(${lerp(90, 255, k * 2) | 0},${lerp(170, 120, k * 2) | 0},${lerp(255, 90, k * 2) | 0})` : `rgb(255,${lerp(120, 60, (k - 0.5) * 2) | 0},${lerp(90, 40, (k - 0.5) * 2) | 0})`;
    if (k > 0.4) { g.fillStyle = `rgba(255,90,40,${0.5 * (k - 0.4)})`; g.beginPath(); g.arc(x, y, s * 2.4 * w, 0, 7); g.fill(); }
    g.fillStyle = c; g.beginPath(); g.arc(x, y, s * w, 0, 7); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }
  g.restore();
  // the thermometer on the right
  const tx = 940, t0 = 1500, t1 = 420, lv = lerp(t0, lerp(t0, t1, 0.25), 1) - (t0 - t1) * 0.72 * k, by = lerp(t0, t1, 0.62);
  g.lineWidth = 12; g.strokeStyle = INK; g.fillStyle = '#F4F4F8'; rr(g, tx - 44, t1 - 40, 88, t0 - t1 + 80, 44); g.fill(); g.stroke(); g.beginPath(); g.arc(tx, t0 + 60, 74, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#E8283A'; g.beginPath(); g.arc(tx, t0 + 60, 58, 0, 7); g.fill(); rr(g, tx - 24, lv, 48, t0 + 60 - lv, 20); g.fill();
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 8; g.setLineDash([22, 14]); g.beginPath(); g.moveTo(tx - 215, by); g.lineTo(tx + 60, by); g.stroke(); g.setLineDash([]);
  fitText(g, 'BOILING', tx - 135, by - 46, 165, 60, { col: '#FFFFFF', stroke: [INK, 8] });
  fitText(g, 'HOTTER THAN BOILING', 540, 180, 980, 130, { col: k > 0.6 ? '#FF6A3A' : '#FFD84A', stroke: [INK, 12] });
  vig(g, 0.35, 520, 1300); grain(g, u);
}

export const egg = (g) => { g.lineWidth = 0.6; g.strokeStyle = INK; g.fillStyle = '#F8F2E6'; g.beginPath(); g.ellipse(0, -3.4, 2.4, 3.2, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(-0.8, -4.6, 0.6, 1, 0, 0, 7); g.fill(); };
export const burnCream = (g) => { g.lineWidth = 0.6; g.strokeStyle = INK; g.fillStyle = '#F4F6FA'; rr(g, -1.6, -13, 3.2, 12, 0.8); g.fill(); g.stroke(); g.fillStyle = '#E8504A'; g.fillRect(-1.6, -9, 3.2, 3); g.fillStyle = '#5A6A8A'; rr(g, -1, -15, 2, 2.4, 0.5); g.fill(); };
// the ending prop: an egg with a marker doodle (two dots + a worried line), 2x hand size so it reads on a phone
export const faceEgg = (g) => { g.save(); g.scale(1.6, 1.6); g.lineWidth = 0.5; g.strokeStyle = INK; g.fillStyle = '#F8F2E6'; g.beginPath(); g.ellipse(0, -3.6, 2.5, 3.3, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(-0.85, -4.3, 0.32, 0, 7); g.fill(); g.beginPath(); g.arc(0.85, -4.3, 0.32, 0, 7); g.fill(); g.lineWidth = 0.32; g.beginPath(); g.arc(0, -2.2, 0.8, 1.15 * PI, 1.85 * PI); g.stroke(); g.restore(); };
export function burnMark(g, x, y, r, k) { if (k <= 0) return; g.save(); g.globalCompositeOperation = 'multiply'; for (const [dx, dy, s] of [[0.12, 0.42, 0.34], [0.45, 0.18, 0.3]]) { g.fillStyle = rad(g, x + dx * r, y + dy * r, 0, s * r, [[0, `rgba(255,80,80,${0.6 * k})`], [1, 'rgba(255,80,80,0)']]); g.beginPath(); g.arc(x + dx * r, y + dy * r, s * r, 0, 7); g.fill(); } g.restore(); }
export function yolkSplat(g, x, y, r, k) { if (k <= 0 || k >= 1) return; g.save(); for (let i = 0; i < 18; i++) { const a = rnd(i) * 7, d = r * (0.3 + 1.6 * k * (0.5 + rnd(i + 9))), s = r * (0.09 + 0.12 * rnd(i + 3)) * (1 - 0.6 * k);
    g.fillStyle = i % 3 ? '#FFD23A' : '#F8F2E6'; g.strokeStyle = INK; g.lineWidth = max(2, r * 0.02); g.beginPath(); g.arc(x + cos(a) * d, y + sin(a) * d, s, 0, 7); g.fill(); g.stroke(); }
  g.restore(); }

// big inserts, plate px: the open fridge with one egg left; the microwave (hot 0-1 = the egg glows + shakes; left = seconds on the timer)
export function emptyFridge(g, u) { g.save(); g.lineJoin = 'round'; g.fillStyle = '#8FCDB6'; g.fillRect(0, 0, 1620, 2880); g.lineWidth = 16; g.strokeStyle = INK; g.fillStyle = '#EAF4FF'; rr(g, 260, 380, 1100, 2140, 50); g.fill(); g.stroke(); g.fillStyle = lin(g, 0, 440, 0, 2460, [[0, '#FFFFFF'], [1, '#BFDDF5']]); rr(g, 330, 450, 960, 2000, 24); g.fill(); g.stroke();
  for (const y of [980, 1580, 2060]) { g.fillStyle = 'rgba(80,120,170,0.25)'; g.fillRect(338, y + 40, 944, 36); g.fillStyle = '#CFE4F8'; g.lineWidth = 9; g.fillRect(338, y, 944, 40); g.strokeRect(338, y, 944, 40); }
  g.fillStyle = rad(g, 810, 1300, 40, 620, [[0, 'rgba(255,250,200,0.75)'], [1, 'rgba(255,250,200,0)']]); g.fillRect(338, 1030, 944, 550); g.fillStyle = 'rgba(40,60,100,0.28)'; g.beginPath(); g.ellipse(810, 1574, 120, 18, 0, 0, 7); g.fill();
  g.save(); g.translate(810, 1572); g.rotate(0.13 * sin(u * 7) * max(0, 1 - u / 1.6)); g.scale(34, 34); egg(g); g.restore();
  g.lineWidth = 14; g.fillStyle = '#D8ECE4'; g.beginPath(); g.moveTo(1360, 380); g.lineTo(1600, 300); g.lineTo(1600, 2600); g.lineTo(1360, 2520); g.closePath(); g.fill(); g.stroke(); g.restore(); }
export function microwave(g, u, hot, left) { g.save(); g.lineJoin = 'round'; g.fillStyle = '#2A7A72'; g.fillRect(0, 0, 1620, 2880); g.fillStyle = '#E8B84A'; g.fillRect(0, 2050, 1620, 830); g.strokeStyle = INK; g.lineWidth = 14; g.strokeRect(-20, 2050, 1660, 850);
  const j = hot > 0.4 ? 7 * hot * sin(u * 60) : 0; g.translate(j, 0); g.fillStyle = '#ECEEF4'; rr(g, 230, 960, 1160, 1090, 50); g.fill(); g.stroke(); g.fillStyle = '#1A1E2A'; rr(g, 300, 1040, 800, 930, 34); g.fill(); g.stroke();
  g.fillStyle = rad(g, 700, 1560, 60, 620, [[0, hot > 0 ? `rgba(255,${lerp(210, 110, hot) | 0},${lerp(110, 40, hot) | 0},0.95)` : 'rgba(255,220,130,0.9)'], [1, 'rgba(60,40,20,0.5)']]); rr(g, 330, 1070, 740, 870, 24); g.fill();
  g.fillStyle = '#D8E4EE'; g.beginPath(); g.ellipse(700, 1830, 290, 48, 0, 0, 7); g.fill(); g.lineWidth = 9; g.stroke(); const x = 700 + 130 * sin(u * 2.4) * (1 - hot), sh = hot * 10 * sin(u * 75); g.save(); g.translate(x + sh, 1832); g.scale(46, 46); egg(g); g.restore();
  if (hot > 0) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(255,70,30,${0.75 * hot})`; g.beginPath(); g.ellipse(x + sh, 1832 - 3.4 * 46, 2.4 * 46, 3.2 * 46, 0, 0, 7); g.fill(); g.restore(); g.strokeStyle = `rgba(255,255,255,${0.75 * hot})`; g.lineWidth = 12; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const sx = x - 110 + i * 110, sy = 1470 - 40 * ((u * 1.6 + i * 0.3) % 1); g.beginPath(); g.moveTo(sx, sy); g.bezierCurveTo(sx - 40, sy - 60, sx + 40, sy - 120, sx, sy - 180); g.stroke(); } }
  g.fillStyle = 'rgba(255,255,255,0.13)'; g.beginPath(); g.moveTo(420, 1070); g.lineTo(560, 1070); g.lineTo(400, 1940); g.lineTo(330, 1940); g.lineTo(330, 1500); g.closePath(); g.fill();
  g.fillStyle = '#0A140A'; rr(g, 1130, 1060, 226, 120, 16); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); const s = max(0, left); g.fillStyle = '#5AFF6A'; g.font = '900 76px "Arial Black", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(`${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`, 1243, 1124);
  g.fillStyle = '#B8C0D0'; for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { rr(g, 1140 + c * 72, 1240 + r * 90, 56, 60, 12); g.fill(); } g.fillStyle = '#E8504A'; rr(g, 1140, 1660, 200, 90, 20); g.fill(); g.stroke(); g.restore(); }
