// kit/lib/boards207.js (B9, 2026-12-17): the s207 "napped in a hot car" boards + props. Boards: 1080x1920, u = s since the board started. Numbers only from v3/s207-baked-in-car/facts.md
// (95 F outside, +19 F in 10 min = 114, +43 F in an hour = 138, core 104 F = heatstroke).
//   eggBoard     the cobalt sedan parked in the sunny grocery lot, a white-hot sun, heat haze off the roof, an egg frying on the hood (sizzle bubbles).
//   signBoard    a bank time/temp sign on a pole over the lot flips 12:04 PM -> 95 F; the sedan parked below, the sun beating down.
//   hot130Board  through the windshield: a big dash thermometer, the mercury shoots from 114 past the 130 line to 138, the dash shimmers, a sun flare.
//   thermalBoard a thermal-camera picture of him slumped in the driver's seat (red/yellow/white heat), a body gauge climbing to 104 F, HEATSTROKE badge.
//   phoneBoard   her hand holds a phone over the car window: the keypad taps 9, 1, 1 (o.tapAt) and the screen goes CALLING 911.
//   ovenBoard    a giant kitchen oven, BAKE on the dial, the window glowing orange: the cobalt sedan inside, heat waves; DING at o.dingAt.
// Props for the spec (plate px): haze, dashThermo, glassRise, shards, helmet, halligan, iceBag, glove, bucket, dog207, sunGlare, flush.
import { INK, cl, ss, lerp, fr, rnd, grain, vig, rad, lin } from './boards.js';
import { glow } from '../wide/v3cplates.js';
const { sin, cos, max, min, PI, abs } = Math;
const T = (g, s, x, y, px, col = '#FFFFFF', o = {}) => { g.save(); g.font = `900 ${px}px "Arial Black", Arial`; g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; if (o.stroke) { g.lineWidth = o.stroke; g.strokeStyle = INK; g.lineJoin = 'round'; g.strokeText(s, x, y); } g.fillStyle = col; g.fillText(s, x, y); g.restore(); };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

// ---------- props ----------
export function haze(g, x, y, w, h, u, a = 1) { g.save(); g.lineWidth = 5; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { const q = fr(u * 0.6 + i / 6), yy = y - q * h, xx = x + (rnd(i) - 0.5) * w;
  g.strokeStyle = `rgba(255,240,200,${0.5 * a * sin(q * PI)})`; g.beginPath(); for (let k = 0; k <= 10; k++) { const yk = yy - k * h * 0.035; g.lineTo(xx + 14 * sin(k * 1.3 + u * 6 + i), yk); } g.stroke(); } g.restore(); }
export function sunGlare(g, x, y, R, u, a = 1) { glow(g, x, y, R * 3.2, 'rgba(255,250,210,0.95)', 0.85 * a); g.save(); g.globalAlpha = a; g.fillStyle = '#FFFBE0'; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill();
  g.strokeStyle = 'rgba(255,236,150,0.8)'; g.lineWidth = R * 0.14; g.lineCap = 'round'; for (let i = 0; i < 12; i++) { const a2 = i / 12 * 2 * PI + u * 0.4, l = R * (1.35 + 0.25 * sin(u * 5 + i)); g.beginPath(); g.moveTo(x + cos(a2) * R * 1.18, y + sin(a2) * R * 1.18); g.lineTo(x + cos(a2) * l * 1.3, y + sin(a2) * l * 1.3); g.stroke(); } g.restore(); }
// a suction-cup digital thermometer (plate px): val in F, red when >= 100
export function dashThermo(g, x, y, s, val, u) { g.save(); g.translate(x, y); g.scale(s, s); const hot = val >= 100;
  g.fillStyle = INK; rr(g, -150, -95, 300, 190, 30); g.fill(); g.fillStyle = hot ? '#E8302A' : '#2E9E6A'; rr(g, -140, -85, 280, 170, 24); g.fill();
  g.fillStyle = '#0E1A12'; rr(g, -118, -62, 236, 112, 14); g.fill(); T(g, `${Math.round(val)}°F`, 0, -4, 74, hot ? '#FF6A4A' : '#9CFFB0'); T(g, 'INSIDE', 0, 70, 26, '#FFFFFF');
  if (hot) glow(g, 0, 0, 260, 'rgba(255,80,40,0.7)', 0.35 + 0.15 * sin(u * 9)); g.restore(); }
// the side window glass rising inside a quad (k 0 = down, 1 = shut)
export function glassRise(g, Q, k) { if (k <= 0) return; const ys = Q.map((q) => q[1]), y0 = min(...ys), y1 = max(...ys), top = lerp(y1, y0, k); g.save(); g.beginPath(); Q.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.closePath(); g.clip();
  g.fillStyle = 'rgba(150,210,255,0.30)'; g.fillRect(-4000, top, 8000, 4000); g.fillStyle = 'rgba(255,255,255,0.45)'; g.beginPath(); const xs = Q.map((q) => q[0]), x0 = min(...xs), x1 = max(...xs);
  g.moveTo(lerp(x0, x1, 0.2), top + 30); g.lineTo(lerp(x0, x1, 0.32), top + 30); g.lineTo(lerp(x0, x1, 0.2), top + 600); g.lineTo(lerp(x0, x1, 0.08), top + 600); g.fill(); g.strokeStyle = '#2A2E3A'; g.lineWidth = 14; g.beginPath(); g.moveTo(x0, top); g.lineTo(x1, top); g.stroke(); g.restore(); }
export function shards(g, x, y, k, s = 1) { if (k <= 0) return; g.save(); for (let i = 0; i < 26; i++) { const a = -PI * (0.05 + 0.3 * rnd(i)), d = (80 + 420 * rnd(i + 5)) * k * s, xx = x + cos(a) * d * (rnd(i + 2) > 0.25 ? 1 : -0.4), yy = y + sin(a) * d + 1100 * k * k * s * (0.3 + 0.5 * rnd(i + 8)), r = (14 + 26 * rnd(i + 1)) * s;
  g.save(); g.translate(xx, yy); g.rotate(k * 9 * (rnd(i + 3) - 0.5)); g.globalAlpha = 1 - 0.6 * k; g.fillStyle = 'rgba(200,236,255,0.9)'; g.strokeStyle = '#FFFFFF'; g.lineWidth = 3 * s; g.beginPath(); g.moveTo(-r, -r * 0.3); g.lineTo(r * 0.2, -r); g.lineTo(r, r * 0.5); g.lineTo(-r * 0.3, r * 0.7); g.closePath(); g.fill(); g.stroke(); g.restore(); }
  glow(g, x, y, 320 * s, 'rgba(255,255,255,0.9)', 0.8 * (1 - k)); g.restore(); }
// a red firefighter helmet on a real-look head (p.rh), f = facing
export function helmet(g, hx, hy, rh, f = 1) { g.save(); g.translate(hx, hy); g.scale(f, 1); g.fillStyle = INK; g.beginPath(); g.ellipse(0.1 * rh, -0.42 * rh, 1.62 * rh, 0.3 * rh, 0, 0, 7); g.fill();
  g.fillStyle = '#D8281E'; g.beginPath(); g.ellipse(0.1 * rh, -0.44 * rh, 1.52 * rh, 0.22 * rh, 0, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(0, -0.5 * rh, 1.08 * rh, PI, 0); g.fill();
  g.fillStyle = lin(g, 0, -1.5 * rh, 0, -0.5 * rh, [[0, '#FF5A40'], [1, '#B81E16']]); g.beginPath(); g.arc(0, -0.5 * rh, 1.0 * rh, PI, 0); g.fill(); g.fillStyle = '#FFD23A'; rr(g, -0.32 * rh, -1.28 * rh, 0.64 * rh, 0.52 * rh, 0.1 * rh); g.fill(); g.strokeStyle = INK; g.lineWidth = 0.06 * rh; g.stroke(); g.restore(); }
// the halligan bar from hand point H along angle a (plate px), length L
export function halligan(g, H, a, L) { g.save(); g.translate(H[0], H[1]); g.rotate(a); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = L * 0.085; g.beginPath(); g.moveTo(-L * 0.25, 0); g.lineTo(L, 0); g.stroke(); g.strokeStyle = '#B8C0CC'; g.lineWidth = L * 0.05; g.stroke();
  g.fillStyle = INK; g.beginPath(); g.moveTo(L * 0.95, -L * 0.13); g.lineTo(L * 1.12, -L * 0.02); g.lineTo(L * 0.95, L * 0.1); g.fill(); g.fillStyle = '#E8302A'; rr(g, -L * 0.25, -L * 0.05, L * 0.3, L * 0.1, L * 0.03); g.fill(); g.restore(); }
export function iceBag(g, x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = INK; rr(g, -78, -52, 156, 104, 30); g.fill(); g.fillStyle = '#7FD0FF'; rr(g, -70, -44, 140, 88, 24); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.75)'; for (let i = 0; i < 6; i++) { rr(g, -50 + (i % 3) * 36, -26 + Math.floor(i / 3) * 30, 26, 22, 5); g.fill(); } g.fillStyle = '#2A6AD8'; g.fillRect(-70, -8, 140, 10); g.restore(); }
export function glove(g, x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.fillStyle = INK; g.beginPath(); g.moveTo(-58, -330); g.lineTo(58, -330); g.lineTo(48, -70); g.lineTo(-48, -70); g.closePath(); g.fill(); g.fillStyle = '#5FB8A8'; g.beginPath(); g.moveTo(-50, -330); g.lineTo(50, -330); g.lineTo(41, -78); g.lineTo(-41, -78); g.closePath(); g.fill();
  g.fillStyle = INK; rr(g, -56, -90, 112, 96, 36); g.fill(); for (let i = 0; i < 4; i++) { rr(g, -54 + i * 28, -10, 26, 64, 12); g.fill(); } g.fillStyle = '#8AB8F0'; rr(g, -48, -84, 96, 84, 30); g.fill();
  for (let i = 0; i < 4; i++) { rr(g, -50 + i * 28, -6, 20, 56, 9); g.fill(); } g.fillStyle = INK; g.beginPath(); g.ellipse(62, -40, 22, 40, -0.5, 0, 7); g.fill(); g.fillStyle = '#8AB8F0'; g.beginPath(); g.ellipse(62, -40, 15, 33, -0.5, 0, 7); g.fill();
  g.fillStyle = '#B8D6FF'; g.beginPath(); g.ellipse(-20, -60, 16, 10, 0, 0, 7); g.fill(); g.restore(); }
// the EXTRA CRISPY bucket (fried chicken poking out, steam)
export function bucket(g, x, y, s, u) { g.save(); g.translate(x, y); g.scale(s, s);
  for (let i = 0; i < 4; i++) { const bx = -75 + i * 50, by = -180 - 18 * (i % 2); g.fillStyle = INK; g.beginPath(); g.ellipse(bx, by, 48, 40, 0.3 * (i - 1.5), 0, 7); g.fill(); g.fillStyle = '#C8782A'; g.beginPath(); g.ellipse(bx, by, 42, 34, 0.3 * (i - 1.5), 0, 7); g.fill();
    g.fillStyle = '#E8A040'; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(bx - 20 + 10 * k, by - 10 + 8 * sin(k * 2 + i), 7, 0, 7); g.fill(); } }
  g.fillStyle = INK; g.beginPath(); g.moveTo(-150, -170); g.lineTo(150, -170); g.lineTo(115, 150); g.lineTo(-115, 150); g.closePath(); g.fill();
  g.save(); g.beginPath(); g.moveTo(-140, -160); g.lineTo(140, -160); g.lineTo(107, 140); g.lineTo(-107, 140); g.closePath(); g.clip(); g.fillStyle = '#FFFFFF'; g.fillRect(-160, -170, 320, 330);
  for (let i = -4; i <= 4; i += 2) { g.fillStyle = '#E8302A'; g.fillRect(i * 32 - 16, -170, 32, 330); } g.fillStyle = '#FFFFFF'; rr(g, -120, -70, 240, 130, 18); g.fill(); g.restore();
  T(g, 'EXTRA', 0, -32, 46, '#E8302A'); T(g, 'CRISPY', 0, 28, 46, '#E8302A'); g.restore();
  for (let i = 0; i < 3; i++) { const q = fr(u * 0.8 + i / 3); g.fillStyle = `rgba(255,250,240,${0.45 * sin(q * PI)})`; g.beginPath(); g.arc(x + (i - 1) * 50 * s + 20 * sin(u * 3 + i) * s, y - (230 + 160 * q) * s, (30 + 30 * q) * s, 0, 7); g.fill(); } }
// a small 2D dog walking (x, y = paws on the ground), f facing, s scale (1 = ~150 px long)
export function dog207(g, x, y, s, u, f = 1, bark = 0) { g.save(); g.translate(x, y); g.scale(s * f, s); const st = sin(u * 12);
  g.strokeStyle = INK; g.lineCap = 'round'; for (const [lx, ph] of [[-45, 0], [-30, PI], [35, PI], [50, 0]]) { g.lineWidth = 16; g.beginPath(); g.moveTo(lx, -40); g.lineTo(lx + 10 * sin(u * 12 + ph), -2); g.stroke(); g.strokeStyle = '#C8823A'; g.lineWidth = 9; g.stroke(); g.strokeStyle = INK; }
  g.fillStyle = INK; g.beginPath(); g.ellipse(0, -55, 74, 34, 0, 0, 7); g.fill(); g.fillStyle = '#D8923E'; g.beginPath(); g.ellipse(0, -55, 67, 27, 0, 0, 7); g.fill(); g.fillStyle = '#F2D2A0'; g.beginPath(); g.ellipse(10, -42, 40, 12, 0, 0, 7); g.fill();
  g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(-66, -66); g.quadraticCurveTo(-96, -100 - 8 * st, -84, -116); g.stroke(); g.strokeStyle = '#D8923E'; g.lineWidth = 6; g.stroke();
  g.save(); g.translate(70, -88); g.rotate(-0.15 - 0.2 * bark * abs(sin(u * 14))); g.fillStyle = INK; g.beginPath(); g.ellipse(0, 0, 36, 30, 0, 0, 7); g.fill(); g.fillStyle = '#D8923E'; g.beginPath(); g.ellipse(0, 0, 30, 24, 0, 0, 7); g.fill();
  g.fillStyle = '#F2D2A0'; g.beginPath(); g.ellipse(30, 8, 22, 14, 0, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(50, 2, 7, 0, 7); g.fill(); g.beginPath(); g.arc(10, -8, 5, 0, 7); g.fill();
  g.fillStyle = '#8A4A1E'; g.beginPath(); g.ellipse(-16, -6, 12, 26, 0.4, 0, 7); g.fill(); if (bark > 0) { g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(38, 18); g.lineTo(52, 18 + 10 * abs(sin(u * 14))); g.stroke(); } g.restore();
  g.fillStyle = '#2E9E6A'; g.fillRect(48, -100, 12, 26); g.restore(); }
// a red heat flush over a face (plate px), k 0-1
export function flush(g, hx, hy, rh, k) { if (k <= 0) return; g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = rad(g, hx, hy + 0.2 * rh, 0, rh * 0.95, [[0, `rgba(255,90,70,${0.55 * k})`], [1, 'rgba(255,90,70,0)']]); g.beginPath(); g.arc(hx, hy, rh, 0, 7); g.fill(); g.restore(); }

// ---------- shared scenery ----------
function sky(g, top = '#3AA0FF', bot = '#BEE8FF') { g.fillStyle = lin(g, 0, 0, 0, 1100, [[0, top], [1, bot]]); g.fillRect(0, 0, 1080, 1920); }
function lot(g, y0, u) { g.fillStyle = lin(g, 0, y0, 0, 1920, [[0, '#5A5E72'], [1, '#3A3C4C']]); g.fillRect(0, y0, 1080, 1920 - y0);
  g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 10; for (let i = -3; i < 8; i++) { g.beginPath(); g.moveTo(140 + i * 210, y0 + 30); g.lineTo(i * 330 - 120, 1920); g.stroke(); } haze(g, 540, y0 + 300, 1000, 260, u, 0.8); }
function grocery(g, y0) { g.fillStyle = '#E86A2A'; g.fillRect(-20, y0 - 330, 1120, 330); g.fillStyle = '#C8501E'; g.fillRect(-20, y0 - 60, 1120, 60); g.fillStyle = '#2A8A4A'; rr(g, 300, y0 - 300, 480, 100, 12); g.fill(); T(g, 'GROCERY', 540, y0 - 250, 66, '#FFFFFF');
  g.fillStyle = '#1E2A5A'; g.fillRect(470, y0 - 180, 140, 180); g.fillStyle = '#8AD0FF'; for (const x of [80, 260, 700, 880]) g.fillRect(x, y0 - 170, 130, 100); }
// the cobalt sedan, side view, wheels on y (x = centre), s scale (1 = 800 px long)
function sedan(g, x, y, s, u, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); const hot = o.hot || 0;
  g.fillStyle = 'rgba(0,0,0,0.35)'; g.beginPath(); g.ellipse(0, 6, 430, 34, 0, 0, 7); g.fill();
  g.fillStyle = INK; g.beginPath(); g.moveTo(-410, -40); g.lineTo(-400, -150); g.lineTo(-250, -175); g.lineTo(-160, -290); g.lineTo(170, -290); g.lineTo(270, -180); g.lineTo(400, -160); g.lineTo(415, -40); g.closePath(); g.fill();
  g.fillStyle = lin(g, 0, -290, 0, -40, [[0, '#3A64FF'], [0.6, '#1E3ED8'], [1, '#14299A']]); g.beginPath(); g.moveTo(-398, -48); g.lineTo(-390, -144); g.lineTo(-244, -166); g.lineTo(-154, -280); g.lineTo(164, -280); g.lineTo(262, -172); g.lineTo(392, -152); g.lineTo(404, -48); g.closePath(); g.fill();
  g.fillStyle = '#9AD8FF'; g.beginPath(); g.moveTo(-140, -266); g.lineTo(0, -266); g.lineTo(0, -180); g.lineTo(-222, -180); g.closePath(); g.fill(); g.beginPath(); g.moveTo(20, -266); g.lineTo(156, -266); g.lineTo(240, -180); g.lineTo(20, -180); g.closePath(); g.fill();
  if (hot) { g.fillStyle = `rgba(255,120,40,${0.45 * hot})`; g.fillRect(-230, -268, 470, 90); }
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(-380, -140, 770, 10); g.fillStyle = '#FFE070'; rr(g, 375, -140, 30, 30, 6); g.fill(); g.fillStyle = '#FF3A2A'; rr(g, -410, -140, 26, 34, 6); g.fill();
  for (const wx of [-250, 250]) { g.fillStyle = INK; g.beginPath(); g.arc(wx, -40, 78, 0, 7); g.fill(); g.fillStyle = '#C8CCD8'; g.beginPath(); g.arc(wx, -40, 38, 0, 7); g.fill(); }
  if (hot) haze(g, 0, -290, 520, 360, u, hot); g.restore(); }
function bigThermo(g, x, y, H, val, lo, hi, u, marks) { const k = cl((val - lo) / (hi - lo)), W = H * 0.16; g.save();
  g.fillStyle = INK; rr(g, x - W * 0.75, y - H - W * 0.4, W * 1.5, H + W * 0.6, W * 0.75); g.fill(); g.beginPath(); g.arc(x, y + W * 0.4, W * 1.05, 0, 7); g.fill();
  g.fillStyle = '#F4F8FF'; rr(g, x - W * 0.55, y - H - W * 0.25, W * 1.1, H + W * 0.4, W * 0.55); g.fill(); g.fillStyle = '#E8302A'; g.beginPath(); g.arc(x, y + W * 0.4, W * 0.85, 0, 7); g.fill();
  const top = y - k * H; g.fillRect(x - W * 0.25, top, W * 0.5, y - top + W * 0.3); glow(g, x, top, W * 2, 'rgba(255,80,40,0.8)', 0.5);
  for (const [v, lab] of marks) { const yy = y - cl((v - lo) / (hi - lo)) * H; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(x + W * 0.6, yy); g.lineTo(x + W * 1.1, yy); g.stroke(); T(g, lab, x + W * 1.25, yy, W * 0.62, INK, { align: 'left' }); }
  g.restore(); }

// ---------- boards ----------
export function eggBoard(g, u, o = {}) { sky(g, '#FF9A3A', '#FFE6A0'); sunGlare(g, 760, 330, 130, u); grocery(g, 1080); lot(g, 1080, u);
  sedan(g, 540, 1560, 1.15, u, { hot: 1 }); haze(g, 540, 1200, 900, 500, u * 1.2, 1);
  // the egg on the hood (the sizzle: white spreads, bubbles pop)
  const k = ss(u / 0.4), ex = 900, ey = 1360; g.save(); g.translate(ex, ey); g.scale(1, 0.45); g.fillStyle = INK; g.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * 2 * PI, r = (70 + 22 * k) * (1 + 0.12 * sin(a * 5 + 1)); g.lineTo(cos(a) * r, sin(a) * r); } g.fill();
  g.fillStyle = '#FFFFFF'; g.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * 2 * PI, r = (62 + 22 * k) * (1 + 0.12 * sin(a * 5 + 1)); g.lineTo(cos(a) * r, sin(a) * r); } g.fill(); g.restore();
  g.fillStyle = INK; g.beginPath(); g.arc(ex - 6, ey - 8, 30, 0, 7); g.fill(); g.fillStyle = '#FFB81E'; g.beginPath(); g.arc(ex - 6, ey - 8, 24, 0, 7); g.fill(); g.fillStyle = '#FFF0A0'; g.beginPath(); g.arc(ex - 14, ey - 16, 8, 0, 7); g.fill();
  for (let i = 0; i < 6; i++) { const q = fr(u * 2 + i / 6); g.fillStyle = `rgba(255,255,255,${0.8 * (1 - q)})`; g.beginPath(); g.arc(ex - 60 + rnd(i) * 120, ey - 20 - q * 70, 6 + 6 * q, 0, 7); g.fill(); }
  vig(g, 0.35); grain(g, u); }
export function signBoard(g, u, o = {}) { sky(g, '#2E8AF0', '#AEE0FF'); sunGlare(g, 220, 300, 110, u); grocery(g, 1240); lot(g, 1240, u); sedan(g, 600, 1720, 0.9, u, { hot: 0.6 });
  const flip = ss((u - (o.flipAt ?? 0.5)) / 0.25), cx = 560, cy = 560; g.fillStyle = INK; g.fillRect(cx - 26, cy + 180, 52, 700); g.fillStyle = '#6A6E80'; g.fillRect(cx - 16, cy + 180, 32, 700);
  g.fillStyle = INK; rr(g, cx - 380, cy - 220, 760, 420, 30); g.fill(); g.fillStyle = '#1E3ED8'; rr(g, cx - 366, cy - 206, 732, 392, 24); g.fill(); T(g, 'FIRST BANK', cx, cy - 150, 52, '#FFFFFF');
  g.fillStyle = '#120808'; rr(g, cx - 320, cy - 100, 640, 250, 16); g.fill(); g.save(); g.beginPath(); g.rect(cx - 320, cy - 100, 640, 250); g.clip();
  T(g, '12:04 PM', cx, cy + 25 - 250 * flip, 112, '#FFB020'); T(g, '95°F', cx, cy + 25 + 250 * (1 - flip), 150, '#FF4A2A'); g.restore(); if (flip > 0.5) glow(g, cx, cy + 25, 380, 'rgba(255,90,40,0.6)', 0.35);
  vig(g, 0.3); grain(g, u); }
export function hot130Board(g, u, o = {}) { const v = lerp(o.from ?? 114, o.to ?? 138, ss((u - 0.15) / (o.riseFor ?? 1.1)));
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#FFE6A0'], [0.5, '#FF9A3A'], [1, '#E8602A']]); g.fillRect(0, 0, 1080, 1920); sunGlare(g, 820, 260, 150, u);
  // the windshield frame + the dash at the bottom
  g.fillStyle = '#1E2450'; g.beginPath(); g.moveTo(0, 0); g.lineTo(140, 0); g.lineTo(0, 1500); g.fill(); g.beginPath(); g.moveTo(1080, 0); g.lineTo(940, 0); g.lineTo(1080, 1500); g.fill();
  g.fillStyle = lin(g, 0, 1440, 0, 1920, [[0, '#3A2A6A'], [1, '#1A1440']]); g.beginPath(); g.moveTo(0, 1500); g.quadraticCurveTo(540, 1400, 1080, 1500); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.fill(); haze(g, 540, 1480, 1000, 400, u * 1.4, 1);
  bigThermo(g, 470, 1380, 1000, v, 80, 150, u, [[100, '100°'], [130, '130°']]); T(g, `${Math.round(v)}°F`, 760, 1640, 130, '#FFFFFF', { stroke: 18 });
  if (v > 130) glow(g, 470, 1380 - (v - 80) / 70 * 1000, 300, 'rgba(255,60,30,0.9)', 0.5 + 0.2 * sin(u * 12)); vig(g, 0.4); grain(g, u); }
export function thermalBoard(g, u, o = {}) { const v = lerp(98.6, 104, ss((u - 0.2) / (o.riseFor ?? 1.2)));
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A0E5A'], [1, '#120630']]); g.fillRect(0, 0, 1080, 1920);
  // the seat + the wheel (cool blues) and him slumped (hot: white core, yellow, red edges)
  g.fillStyle = '#3A2AA0'; rr(g, 160, 520, 620, 1100, 120); g.fill(); g.strokeStyle = '#4A6AE0'; g.lineWidth = 40; g.beginPath(); g.ellipse(760, 1180, 230, 90, -0.2, 0, 7); g.stroke();
  // his silhouette: the head tipped onto the shoulder, wide shoulders, the arm hanging to the wheel, the lap (one path, drawn hot-to-core in shrinking copies)
  const sil = (g2) => { g2.beginPath(); g2.ellipse(420, 600, 120, 140, 0.35, 0, 7); g2.moveTo(250, 840); g2.quadraticCurveTo(450, 740, 660, 820); g2.quadraticCurveTo(720, 900, 700, 1000); g2.lineTo(820, 1150); g2.quadraticCurveTo(840, 1215, 770, 1230); g2.lineTo(640, 1080);
    g2.lineTo(640, 1380); g2.quadraticCurveTo(820, 1400, 860, 1500); g2.lineTo(860, 1590); g2.lineTo(230, 1590); g2.lineTo(240, 1380); g2.quadraticCurveTo(200, 1100, 250, 840); g2.closePath(); };
  const body = (s, col) => { g.save(); g.translate(470, 1060); g.scale(s, s); g.translate(-470, -1060); g.fillStyle = col; sil(g); g.fill(); g.restore(); };
  const pulse = 1 + 0.015 * sin(u * 8); body(1.06 * pulse, '#E8202A'); body(0.94 * pulse, '#FF7A1A'); body(0.78 * pulse, '#FFD23A'); body(0.55 * pulse, '#FFFBE0');
  g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 8; for (const [x, y, dx, dy] of [[70, 300, 1, 1], [1010, 300, -1, 1], [70, 1540, 1, -1], [1010, 1540, -1, -1]]) { g.beginPath(); g.moveTo(x, y + dy * 90); g.lineTo(x, y); g.lineTo(x + dx * 90, y); g.stroke(); }
  if (fr(u * 1.5) < 0.6) { g.fillStyle = '#FF3A3A'; g.beginPath(); g.arc(860, 120, 18, 0, 7); g.fill(); T(g, 'REC', 900, 122, 34, '#FFFFFF', { align: 'left' }); }
  g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 2; for (let y = 0; y < 1920; y += 8) { g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); }
  // the scale bar + body gauge
  g.fillStyle = lin(g, 0, 300, 0, 1500, [[0, '#FFFBE0'], [0.3, '#FFD23A'], [0.6, '#E8202A'], [1, '#3A2AA0']]); rr(g, 960, 300, 50, 1200, 20); g.fill();
  g.fillStyle = INK; rr(g, 140, 1580, 800, 230, 40); g.fill(); g.fillStyle = v >= 104 ? '#E8302A' : '#F28A2A'; rr(g, 152, 1592, 776, 206, 32); g.fill(); T(g, `BODY ${v.toFixed(1)}°F`, 540, 1690, 96, '#FFFFFF', { stroke: 12 });
  if (v >= 103.9) { const b = ss((u - 1.4) / 0.2); g.save(); g.translate(540, 220); g.scale(b, b); g.fillStyle = INK; rr(g, -360, -80, 720, 160, 30); g.fill(); g.fillStyle = '#FFD23A'; rr(g, -348, -68, 696, 136, 24); g.fill(); T(g, 'HEATSTROKE', 0, 4, 84, '#E8302A'); g.restore(); }
  T(g, 'THERMAL', 150, 120, 40, 'rgba(255,255,255,0.8)', { align: 'left' }); vig(g, 0.4); grain(g, u); }
export function phoneBoard(g, u, o = {}) { const taps = o.tapAt || [0.2, 0.45, 0.7], call = ss((u - (o.callAt ?? 0.95)) / 0.2), typed = taps.filter((t) => u >= t).length;
  // behind: the car's side window, blurred, sun glints
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A5AE8'], [1, '#14299A']]); g.fillRect(0, 0, 1080, 1920); g.fillStyle = 'rgba(160,220,255,0.6)'; rr(g, 60, 240, 960, 760, 60); g.fill(); g.fillStyle = 'rgba(232,96,40,0.55)'; rr(g, 120, 420, 520, 580, 80); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); g.moveTo(700, 240); g.lineTo(800, 240); g.lineTo(560, 1000); g.lineTo(460, 1000); g.fill(); sunGlare(g, 930, 200, 60, u, 0.8);
  // the hand + the phone
  const py = 1180 + 20 * sin(u * 2); g.save(); g.translate(540, py); g.rotate(-0.05);
  g.fillStyle = INK; rr(g, -240, -420, 480, 900, 60); g.fill(); g.fillStyle = '#121620'; rr(g, -226, -406, 452, 872, 50); g.fill(); g.fillStyle = call > 0 ? '#1E8A4A' : '#F4F6FA'; rr(g, -206, -380, 412, 820, 36); g.fill();
  if (call < 1) { g.globalAlpha = 1 - call; T(g, '911'.slice(0, typed), 0, -280, 120, INK); const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
    keys.forEach((k, i) => { const x = -130 + (i % 3) * 130, y = -120 + Math.floor(i / 3) * 120, hit = taps.some((t, j) => u >= t && u < t + 0.15 && k === '911'[j]); g.fillStyle = hit ? '#2E9E6A' : '#DDE2EA'; g.beginPath(); g.arc(x, y, 50, 0, 7); g.fill(); T(g, k, x, y + 2, 50, hit ? '#FFFFFF' : INK); });
    g.globalAlpha = 1; }
  if (call > 0) { g.globalAlpha = call; T(g, 'CALLING', 0, -230, 70, '#FFFFFF'); T(g, '911', 0, -110, 170, '#FFFFFF'); for (let i = 0; i < 3; i++) { const q = fr(u * 1.2 + i / 3); g.strokeStyle = `rgba(255,255,255,${1 - q})`; g.lineWidth = 8; g.beginPath(); g.arc(0, 180, 70 + 120 * q, 0, 7); g.stroke(); }
    g.fillStyle = '#E8302A'; g.beginPath(); g.arc(0, 180, 62, 0, 7); g.fill(); g.globalAlpha = 1; }
  // her thumb (taps the keys) + the fingers around the phone
  const tk = taps.findIndex((t) => u < t + 0.15), cur = tk < 0 ? null : '911'[tk], ki = cur ? ['1', '2', '3', '4', '5', '6', '7', '8', '9'].indexOf(cur) : 4, tx = -130 + (ki % 3) * 130, ty = -120 + Math.floor(ki / 3) * 120, pr = taps.some((t) => abs(u - t) < 0.08) ? 1 : 0;
  g.fillStyle = INK; g.beginPath(); g.ellipse(call > 0 ? 160 : tx + 30, call > 0 ? 300 : ty + 60 - 10 * pr, 58, 90, -0.5, 0, 7); g.fill(); g.fillStyle = o.skin || '#8D5A3B'; g.beginPath(); g.ellipse(call > 0 ? 160 : tx + 30, call > 0 ? 300 : ty + 60 - 10 * pr, 50, 82, -0.5, 0, 7); g.fill();
  for (let i = 0; i < 3; i++) { g.fillStyle = INK; rr(g, -290, -120 + i * 140, 90, 100, 40); g.fill(); g.fillStyle = o.skin || '#8D5A3B'; rr(g, -284, -114 + i * 140, 78, 88, 36); g.fill(); } g.restore();
  vig(g, 0.35); grain(g, u); }
export function ovenBoard(g, u, o = {}) { const ding = u - (o.dingAt ?? 99);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#F2C230'], [1, '#E8902A']]); g.fillRect(0, 0, 1080, 1920); g.fillStyle = '#2E7FD8'; for (let x = 0; x < 1080; x += 120) for (let y = 0; y < 300; y += 120) { rr(g, x + 6, y + 6, 108, 108, 10); g.fill(); }
  // the oven: steel body, the control panel, the big glowing window
  g.fillStyle = INK; rr(g, 50, 260, 980, 1500, 50); g.fill(); g.fillStyle = lin(g, 0, 280, 0, 1740, [[0, '#E4E8F0'], [1, '#9AA2B4']]); rr(g, 66, 276, 948, 1468, 40); g.fill();
  g.fillStyle = '#2A2E3A'; rr(g, 90, 300, 900, 220, 24); g.fill(); for (const [x, lab] of [[250, 'BAKE'], [830, 'TIMER']]) { g.fillStyle = INK; g.beginPath(); g.arc(x, 410, 80, 0, 7); g.fill(); g.fillStyle = '#E4E8F0'; g.beginPath(); g.arc(x, 410, 70, 0, 7); g.fill();
    const a = lab === 'BAKE' ? -0.6 + 0.04 * sin(u * 3) : -PI / 2 + u * 2; g.strokeStyle = '#E8302A'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, 410); g.lineTo(x + cos(a) * 60, 410 + sin(a) * 60); g.stroke(); T(g, lab, x, 340 - 0, 30, '#FFFFFF'); }
  g.fillStyle = '#120808'; rr(g, 400, 350, 280, 120, 14); g.fill(); T(g, '138°', 540, 412, 84, '#FF5A2A');
  g.fillStyle = INK; rr(g, 140, 600, 800, 940, 40); g.fill(); g.fillStyle = rad(g, 540, 1070, 60, 620, [[0, '#FFE070'], [0.5, '#FF8A2A'], [1, '#B8301A']]); rr(g, 160, 620, 760, 900, 30); g.fill();
  g.save(); g.beginPath(); g.roundRect(160, 620, 760, 900, 30); g.clip(); for (const y of [700, 1440]) { g.strokeStyle = `rgba(255,60,20,${0.8 + 0.2 * sin(u * 10)})`; g.lineWidth = 18; g.beginPath(); for (let x = 170; x <= 910; x += 40) g.lineTo(x, y + 12 * ((x / 40) % 2)); g.stroke(); }
  g.strokeStyle = 'rgba(80,40,20,0.7)'; g.lineWidth = 8; for (let x = 200; x < 900; x += 60) { g.beginPath(); g.moveTo(x, 1300); g.lineTo(x, 1320); g.stroke(); } g.fillStyle = 'rgba(80,40,20,0.7)'; g.fillRect(170, 1305, 740, 8);
  sedan(g, 540, 1300, 0.85, u, { hot: 1 }); g.fillStyle = 'rgba(255,255,255,0.22)'; g.beginPath(); g.moveTo(220, 620); g.lineTo(380, 620); g.lineTo(220, 1100); g.lineTo(160, 1100); g.fill(); g.restore();
  g.fillStyle = INK; rr(g, 260, 1580, 560, 70, 35); g.fill(); g.fillStyle = '#C8CCD8'; rr(g, 270, 1590, 540, 50, 25); g.fill();
  if (ding > 0 && ding < 0.8) { const b = ss(ding / 0.15); g.save(); g.translate(880, 200); g.rotate(0.15); g.scale(b, b); g.fillStyle = INK; rr(g, -170, -70, 340, 140, 30); g.fill(); g.fillStyle = '#FFFFFF'; rr(g, -158, -58, 316, 116, 24); g.fill(); T(g, 'DING!', 0, 4, 76, '#E8302A'); g.restore(); }
  vig(g, 0.3); grain(g, u); }
