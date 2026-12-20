// kit/lib/boards312.js (W7e 12-20): s312 "What If You Slept With Your Door Open" boards + overlays. Boards 1080x1920 (u = s since the board started); overlays in plate px.
// Facts (v3\s312-slept-with-door-open\facts.md): a closed bedroom door slows smoke + heat; a smoke alarm wakes him; everyone gets out. Illustrative fire, no gore, NO flashing (soft flicker <= 3 Hz, small amplitude),
// no temperature numbers, no faces on objects. The cat is an animal (a simple cartoon cat).
//   houseBoard   a two-floor house cutaway: fire downstairs, smoke fills it and climbs the stairs toward the open bedroom door upstairs
//   doorsBoard   OPEN door (smoke + red thermometer) vs CLOSED door (calm + cool blue thermometer), no numbers
//   flames       (plate px) a cluster of flame tongues: flames(g, x, y, w, h, k, t)
//   sparkCord    (plate px) a lamp on a console with a frayed cord that sparks and catches
//   smokePuffs   (plate px) grey billows drifting: smokePuffs(g, x, y, w, h, k, t, dir)
//   doorShut     (plate px) the bedroom door swinging shut over the open doorway of bed_door
//   cat          (plate px) a tabby cat on its hind legs, scratching
//   hallDoor     (plate px) a closed door slab (hall side)
//   alarm        (plate px) a ceiling smoke alarm with a soft red light + sound arcs
import { INK, cl, ss, lerp, grain, vig, rad, lin, shade, rnd } from './boards.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, hypot } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const bgf = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1350, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };

// ---------- flames: a cluster of tongues; (x, y) = the base centre, w = base width, h = height, k = 0..1 grow ----------
export function flames(g, x, y, w, h, k = 1, t = 0, outline = true) { if (k <= 0) return; const n = max(3, min(7, Math.round(w / (max(h, w * 0.5) * 0.35)))); g.save(); g.translate(x, y); g.lineJoin = 'round';
  for (const [col, sc, ink] of [['#E8412A', 1, 1], ['#FF9A1F', 0.74, 0], ['#FFE24A', 0.44, 0]]) {
    for (let i = 0; i < n; i++) { const fx = (n === 1 ? 0 : (i / (n - 1) - 0.5) * w * (1 - 0.35 * (1 - sc))), fl = 0.75 + 0.25 * sin(t * (7 + i * 1.3) + i * 2.1), hh = h * k * sc * fl * (0.7 + 0.3 * (1 - abs2(i / (n - 1 || 1) - 0.5) * 1.4)), ww = (w / n) * 0.95 * sc * (0.6 + 0.4 * k), sw = 0.12 * hh * sin(t * 5 + i);
      g.beginPath(); g.moveTo(fx - ww, 0); g.bezierCurveTo(fx - ww * 1.05, -hh * 0.35, fx - ww * 0.3 + sw, -hh * 0.6, fx + sw * 1.4, -hh); g.bezierCurveTo(fx + ww * 0.3 + sw, -hh * 0.6, fx + ww * 1.05, -hh * 0.35, fx + ww, 0); g.closePath();
      g.fillStyle = col; g.fill(); if (outline && ink) { g.lineWidth = max(3, h * 0.03); g.strokeStyle = INK; g.stroke(); } } }
  g.restore(); }
const abs2 = (v) => Math.abs(v);

// ---------- smoke: grey billows drifting along dir (radians), spread over a w x h area ----------
export function smokePuffs(g, x, y, w, h, k = 1, t = 0, dir = -PI / 2, n = 12) { if (k <= 0) return; g.save();
  for (let i = 0; i < n; i++) { const ph = ((t * 0.35 + i / n) % 1), e = ph, px = x + (rnd(i * 3 + 1) - 0.5) * w + cos(dir) * e * h, py = y + (rnd(i * 5 + 2) - 0.5) * w * 0.3 + sin(dir) * e * h, r = (0.22 + 0.25 * rnd(i * 7 + 3)) * w * (0.5 + e * 0.8), a = 0.6 * sin(min(1, ph) * PI) * k;
    g.fillStyle = `rgba(70,72,84,${a})`; g.beginPath(); g.arc(px, py, r, 0, 7); g.fill(); g.fillStyle = `rgba(120,122,134,${a * 0.7})`; g.beginPath(); g.arc(px - r * 0.25, py - r * 0.25, r * 0.65, 0, 7); g.fill(); }
  g.restore(); }

// ---------- a lamp on a console with a frayed cord: sparks, then a flame at the cord (plate px; (x, y) = the console top where the lamp base sits; s = size) ----------
export function sparkCord(g, x, y, s, k, t) { g.save(); g.translate(x, y); g.lineJoin = 'round'; g.lineCap = 'round';
  // lamp: base, stem, shade
  g.fillStyle = INK; ell(g, 0, -4 * s, 62 * s, 14 * s); g.fill(); g.fillStyle = '#8A5A2A'; ell(g, 0, -6 * s, 56 * s, 11 * s); g.fill();
  g.strokeStyle = INK; g.lineWidth = 22 * s; g.beginPath(); g.moveTo(0, -10 * s); g.lineTo(0, -200 * s); g.stroke(); g.strokeStyle = '#C9A04A'; g.lineWidth = 12 * s; g.stroke();
  g.fillStyle = INK; g.beginPath(); g.moveTo(-96 * s, -196 * s); g.lineTo(96 * s, -196 * s); g.lineTo(62 * s, -330 * s); g.lineTo(-62 * s, -330 * s); g.closePath(); g.fill();
  g.fillStyle = '#FFE9A8'; g.beginPath(); g.moveTo(-86 * s, -202 * s); g.lineTo(86 * s, -202 * s); g.lineTo(56 * s, -322 * s); g.lineTo(-56 * s, -322 * s); g.closePath(); g.fill();
  // the old cord: from the base out to the right, frayed
  const ex = 330 * s, ey = -6 * s; g.strokeStyle = INK; g.lineWidth = 16 * s; g.beginPath(); g.moveTo(40 * s, -10 * s); g.quadraticCurveTo(160 * s, 24 * s, ex, ey); g.stroke(); g.strokeStyle = '#E8E0CC'; g.lineWidth = 9 * s; g.stroke();
  g.strokeStyle = '#B8742A'; g.lineWidth = 4 * s; for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex + 34 * s, ey + i * 14 * s - 6 * s); g.stroke(); }
  // sparks (small, soft; a slow twinkle, never a strobe)
  const sk = ss(k * 2); for (let i = 0; i < 7; i++) { const ph = ((t * 1.6 + i / 7) % 1), a = sin(ph * PI) * sk, an = -PI / 2 + (rnd(i + 3) - 0.5) * 2.2, d = ph * 110 * s; g.fillStyle = `rgba(255,${200 + 40 * rnd(i)},70,${a})`; g.beginPath(); g.arc(ex + cos(an) * d, ey - 10 * s + sin(an) * d, (5 + 5 * rnd(i + 8)) * s, 0, 7); g.fill(); }
  // the flame at the cord, growing
  flames(g, ex, ey + 6 * s, 90 * s, 190 * s * ss((k - 0.35) / 0.65), ss((k - 0.35) / 0.65), t);
  g.restore(); }

// ---------- 1. houseBoard: two-floor cutaway: fire downstairs, smoke fills the house and climbs to the open bedroom door ----------
export function houseBoard(g, u, o = {}) { bgf(g, '#27324E', '#0B0F1E', 540, 800); const k = ss(u / 0.35), sm = ss((u - 0.1) / 1.3);
  const X0 = 110, X1 = 970, Y0 = 380, YM = 1050, Y1 = 1720;   // house box
  g.save(); g.globalAlpha = k;
  g.fillStyle = INK; g.beginPath(); g.moveTo(X0 - 40, Y0 + 20); g.lineTo(540, Y0 - 200); g.lineTo(X1 + 40, Y0 + 20); g.closePath(); g.fill(); g.fillStyle = '#B8483A'; g.beginPath(); g.moveTo(X0 - 22, Y0 + 12); g.lineTo(540, Y0 - 176); g.lineTo(X1 + 22, Y0 + 12); g.closePath(); g.fill();
  g.fillStyle = INK; rr(g, X0 - 14, Y0, X1 - X0 + 28, Y1 - Y0 + 14, 14); g.fill();
  g.fillStyle = '#F2D9A8'; g.fillRect(X0, Y0 + 14, X1 - X0, YM - Y0 - 28); g.fillStyle = '#E8C98A'; g.fillRect(X0, YM + 14, X1 - X0, Y1 - YM - 14);
  g.fillStyle = INK; g.fillRect(X0, YM - 14, X1 - X0, 28);   // the floor between
  // the stairs (left) and the bedroom upstairs (right) with its OPEN door and a bed
  g.fillStyle = '#7A4A2A'; for (let i = 0; i < 6; i++) g.fillRect(X0 + 40 + i * 44, YM + 14 + (5 - i) * 90 * 0 + i * 8, 44, 8);
  g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(X0 + 36, Y1 - 6); g.lineTo(X0 + 330, YM + 30); g.stroke();
  g.fillStyle = '#3A6AD8'; rr(g, 640, 800, 280, 150, 22); g.fill(); g.fillStyle = '#F4F0E6'; rr(g, 650, 800, 80, 60, 20); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; rr(g, 640, 800, 280, 150, 22); g.stroke();   // the bed
  g.fillStyle = INK; rr(g, 440, 640, 112, 330, 8); g.fill(); g.fillStyle = '#F8D870'; rr(g, 452, 652, 88, 306, 6); g.fill();   // the open doorway upstairs
  // fire downstairs (right room), grows
  flames(g, 690, Y1 - 20, 300, 330 * ss(u / 0.6), ss(u / 0.6), u);
  g.fillStyle = INK; rr(g, 590, Y1 - 120, 200, 110, 10); g.fill(); g.fillStyle = '#C98A4A'; rr(g, 598, Y1 - 112, 184, 94, 8); g.fill();   // a table the fire sits behind
  g.restore();
  // smoke: fills the ground floor, then rises up the stairs and across the ceiling toward the open door
  g.save(); g.beginPath(); g.rect(X0, Y0 + 14, X1 - X0, Y1 - Y0 - 14); g.clip();
  smokePuffs(g, 640, Y1 - 220, 560, 640 * sm, sm, u, -PI / 2, 14);
  smokePuffs(g, 540, YM + 40, 760, 420 * ss((u - 0.8) / 1.0), ss((u - 0.8) / 1.0), u + 1.3, -PI / 2.4, 12);
  g.restore();
  fitText(g, 'SMOKE FILLS THE HOUSE', 540, 220, 900, 100, { col: '#FFFFFF', stroke: [INK, 8] });
  vig(g, 0.34, 520, 1300); grain(g, u); }

// ---------- 2. doorsBoard: OPEN door (smoke, hot red thermometer) vs CLOSED door (calm, cool blue thermometer) ----------
function therm(g, x, y, h, lvl, col) { g.fillStyle = INK; rr(g, x - 44, y - h / 2 - 14, 88, h + 28, 44); g.fill(); g.fillStyle = '#F4F0E6'; rr(g, x - 32, y - h / 2, 64, h, 32); g.fill(); g.fillStyle = col; rr(g, x - 32, y + h / 2 - lvl * h, 64, lvl * h, 32); g.fill();
  g.fillStyle = INK; g.beginPath(); g.arc(x, y + h / 2 + 30, 64, 0, 7); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(x, y + h / 2 + 30, 50, 0, 7); g.fill(); }
export function doorsBoard(g, u, o = {}) { bgf(g, '#445A8A', '#10172E', 540, 900); const k = ss(u / 0.35), up = ss((u - 0.2) / 1.2);
  g.save(); g.globalAlpha = k;
  const door = (cx, open, col) => { const x = cx - 150, y = 500, w = 300, h = 700; g.fillStyle = INK; rr(g, x - 26, y - 26, w + 52, h + 26, 16); g.fill(); g.fillStyle = open ? '#F8D870' : '#C98A4A'; rr(g, x, y, w, h, 8); g.fill();
    if (!open) { g.strokeStyle = 'rgba(80,40,10,0.45)'; g.lineWidth = 8; rr(g, x + 40, y + 50, w - 80, 270, 10); g.stroke(); rr(g, x + 40, y + 380, w - 80, 270, 10); g.stroke(); g.fillStyle = '#F2C21A'; g.beginPath(); g.arc(x + w - 46, y + 360, 20, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); } };
  door(300, true); door(780, false);
  // the open side: smoke pours out; the closed side: calm (a few soft blue sparkles)
  g.save(); g.beginPath(); g.rect(60, 380, 480, 900); g.clip(); smokePuffs(g, 320, 1100, 300, 700 * up, up, u, -PI / 2, 12); g.restore();
  therm(g, 300, 1430, 380, 0.9 * up + 0.1, '#E8402E'); therm(g, 780, 1430, 380, 0.22 + 0.04 * sin(u * 2), '#3AA8F0');
  fitText(g, 'OPEN', 300, 360, 380, 110, { col: '#FF9A8A', stroke: [INK, 8] }); fitText(g, 'CLOSED', 780, 360, 380, 110, { col: '#8AD8FF', stroke: [INK, 8] });
  g.restore(); vig(g, 0.34, 520, 1300); grain(g, u); }

// ---------- overlays (plate px) ----------
// the bedroom door swinging shut over bed_door's open doorway (opening ~ x 458..1176, y 722..2048). k = 0 open .. 1 shut. Hinge on the left: the slab widens from the left.
export function doorShut(g, k, x0 = 458, x1 = 1176, y0 = 722, y1 = 2048) { if (k <= 0) return; const w = (x1 - x0) * ss(k); g.save(); g.fillStyle = INK; g.fillRect(x0 - 6, y0 - 6, w + 12, y1 - y0 + 6); g.fillStyle = '#C9A27A'; g.fillRect(x0, y0, w, y1 - y0);
  if (k > 0.8) { const a = ss((k - 0.8) / 0.2); g.globalAlpha = a; g.strokeStyle = 'rgba(90,55,25,0.5)'; g.lineWidth = 10; rr(g, x0 + 70, y0 + 90, w - 140, 480, 14); g.stroke(); rr(g, x0 + 70, y0 + 680, w - 140, 520, 14); g.stroke(); g.fillStyle = '#F2C21A'; g.beginPath(); g.arc(x1 - 70, y0 + 680, 30, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); }
  g.restore(); }
// a closed door slab on the hall wall (right side), (x, y) = its bottom-left, w x h
export function hallDoor(g, x, y, w, h) { g.save(); g.fillStyle = INK; g.fillRect(x - 10, y - h - 10, w + 20, h + 10); g.fillStyle = '#B07A4A'; g.fillRect(x, y - h, w, h);
  g.strokeStyle = 'rgba(70,40,15,0.5)'; g.lineWidth = 8; rr(g, x + w * 0.14, y - h * 0.92, w * 0.72, h * 0.38, 10); g.stroke(); rr(g, x + w * 0.14, y - h * 0.46, w * 0.72, h * 0.38, 10); g.stroke();
  g.fillStyle = '#F2C21A'; g.beginPath(); g.arc(x + w * 0.84, y - h * 0.46, w * 0.06, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.restore(); }
// a tabby cat on its hind legs scratching at a door (cx, cy = feet on the floor, s = scale; k = 0..1 appear)
export function cat(g, cx, cy, s, t = 0, k = 1) { if (k <= 0) return; g.save(); g.translate(cx, cy); g.scale(s * (0.7 + 0.3 * ss(k)), s * (0.7 + 0.3 * ss(k))); g.globalAlpha = min(1, k * 3); g.lineJoin = 'round'; g.lineCap = 'round';
  const sc = sin(t * 9), O = '#E8923A', D = '#B8601E';
  // tail
  g.strokeStyle = INK; g.lineWidth = 34; g.beginPath(); g.moveTo(-60, -60); g.bezierCurveTo(-170, -80, -200, -200, -140, -260); g.stroke(); g.strokeStyle = O; g.lineWidth = 22; g.stroke();
  // body (stretched up)
  g.fillStyle = INK; g.beginPath(); g.ellipse(0, -170, 104, 176, 0, 0, 7); g.fill(); g.fillStyle = O; g.beginPath(); g.ellipse(0, -170, 92, 164, 0, 0, 7); g.fill(); g.fillStyle = '#FFF2DC'; g.beginPath(); g.ellipse(14, -140, 54, 110, 0, 0, 7); g.fill();
  g.strokeStyle = D; g.lineWidth = 12; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-90, -250 + i * 46); g.quadraticCurveTo(-60, -240 + i * 46, -36, -256 + i * 46); g.stroke(); }
  // hind feet
  g.fillStyle = INK; ell(g, -42, -4, 58, 28); g.fill(); ell(g, 52, -4, 58, 28); g.fill(); g.fillStyle = O; ell(g, -42, -6, 48, 20); g.fill(); ell(g, 52, -6, 48, 20); g.fill();
  // arms up on the door, scratching (alternate)
  for (const [sx, ph] of [[1, 0], [-1, PI]]) { const dy = 40 * sin(t * 9 + ph); g.strokeStyle = INK; g.lineWidth = 46; g.beginPath(); g.moveTo(sx * 52, -250); g.lineTo(sx * 110, -380 + dy); g.stroke(); g.strokeStyle = O; g.lineWidth = 32; g.stroke(); g.fillStyle = '#FFF2DC'; g.beginPath(); g.arc(sx * 112, -388 + dy, 30, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); }
  // head, ears, face
  g.fillStyle = INK; g.beginPath(); g.arc(0, -378, 92, 0, 7); g.fill(); g.beginPath(); g.moveTo(-82, -420); g.lineTo(-76, -520); g.lineTo(-18, -462); g.closePath(); g.fill(); g.beginPath(); g.moveTo(82, -420); g.lineTo(76, -520); g.lineTo(18, -462); g.closePath(); g.fill();
  g.fillStyle = O; g.beginPath(); g.arc(0, -378, 82, 0, 7); g.fill(); g.beginPath(); g.moveTo(-72, -424); g.lineTo(-68, -502); g.lineTo(-24, -458); g.closePath(); g.fill(); g.beginPath(); g.moveTo(72, -424); g.lineTo(68, -502); g.lineTo(24, -458); g.closePath(); g.fill();
  g.fillStyle = '#F4A6B8'; g.beginPath(); g.moveTo(-60, -440); g.lineTo(-62, -484); g.lineTo(-38, -458); g.closePath(); g.fill(); g.beginPath(); g.moveTo(60, -440); g.lineTo(62, -484); g.lineTo(38, -458); g.closePath(); g.fill();
  g.fillStyle = INK; g.beginPath(); g.ellipse(-30, -384, 12, 18, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(30, -384, 12, 18, 0, 0, 7); g.fill(); g.fillStyle = '#F4A6B8'; g.beginPath(); g.moveTo(-9, -358); g.lineTo(9, -358); g.lineTo(0, -346); g.closePath(); g.fill();
  g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(0, -346); g.lineTo(0, -334); g.moveTo(-24, -330); g.quadraticCurveTo(-10, -322, 0, -334); g.quadraticCurveTo(10, -322, 24, -330); g.stroke();
  g.restore(); }
// scratch marks on a door (cx, cy = top centre, w, h; k = 0..1)
export function scratches(g, cx, cy, w, h, k) { if (k <= 0) return; g.save(); g.strokeStyle = 'rgba(60,30,10,0.75)'; g.lineWidth = w * 0.02; g.lineCap = 'round'; for (let i = 0; i < 4; i++) { const x = cx + (i - 1.5) * w * 0.07, a = ss(k * 4 - i * 0.6); g.beginPath(); g.moveTo(x, cy); g.lineTo(x + w * 0.02, cy + h * a); g.stroke(); } g.restore(); }
// a ceiling smoke alarm: soft red light + sound arcs (cx, cy = centre, r = radius, k = 0..1)
export function alarm(g, cx, cy, r, k, t) { if (k <= 0) return; g.save(); g.globalAlpha = min(1, k * 3);
  g.fillStyle = INK; g.beginPath(); g.arc(cx, cy, r * 1.08, 0, 7); g.fill(); g.fillStyle = '#F4F0E6'; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.fillStyle = '#D8D2C4'; g.beginPath(); g.arc(cx, cy, r * 0.55, 0, 7); g.fill();
  for (let i = 0; i < 6; i++) { const a = i * PI / 3; g.fillStyle = '#9A94A4'; g.beginPath(); g.arc(cx + cos(a) * r * 0.36, cy + sin(a) * r * 0.36, r * 0.05, 0, 7); g.fill(); }
  const lit = 0.55 + 0.45 * sin(t * 6); g.fillStyle = `rgba(255,60,50,${lit})`; g.beginPath(); g.arc(cx + r * 0.62, cy - r * 0.62, r * 0.1, 0, 7); g.fill();
  g.strokeStyle = INK; g.lineWidth = r * 0.07; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const ph = ((t * 1.3 + i / 3) % 1), rr2 = r * (1.4 + ph * 1.2); g.globalAlpha = (1 - ph) * 0.8 * min(1, k * 3); g.beginPath(); g.arc(cx, cy, rr2, PI * 0.1, PI * 0.9); g.stroke(); g.beginPath(); g.arc(cx, cy, rr2, PI * 1.1, PI * 1.9); g.stroke(); }
  g.restore(); }
