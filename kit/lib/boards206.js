// kit/lib/boards206.js (B8, 2026-12-17): the s206 "held in his pee" boards + props. Boards: 1080x1920, u = s since the board started. Facts: v3/s206-held-in-pee/facts.md.
//   balloonBoard {mode: 'fill'|'pop', popAt, leakAt}  a BLADDER-tagged water balloon on a garden tap in a warm belly-colored world: fill = it swells and stretches;
//                pop = it trembles, bursts at popAt (rubber shreds, a splash), then amber water spreads across the floor of the belly (leakAt). Cartoon, clean, nothing gross.
//   clockBoard   2 a.m.: a violet wall at night, a big wall clock spins to 2:00, a party balloon sags down past it, a streamer hangs, the moon in the window.
//   towerBoard   the gag: a town water tower on a hill at sunset, the tank painted lime with HIS face (bald, beard, glasses) and HIS BLADDER on it.
// Props for the spec (plate px): redCup, sweat (re-exported from boards204), thermo, jug, chips, surgeryDoors, bathSign.
import { INK, cl, ss, lerp, fr, rnd, grain, vig, rad, lin, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
export { sweatDrops } from './boards204.js';
const { sin, cos, max, min, PI, abs } = Math;
const T = (g, s, x, y, px, col = '#FFFFFF', o = {}) => { g.save(); g.font = `900 ${px}px "Arial Black", Arial`; g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; if (o.stroke) { g.lineWidth = o.stroke; g.strokeStyle = INK; g.lineJoin = 'round'; g.strokeText(s, x, y); } g.fillStyle = col; g.fillText(s, x, y); g.restore(); };

// the warm belly world: soft salmon depth, rounded organ-like pastel hills (no anatomy detail), light from the top
function bellyWorld(g, u) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#FF9E8A'], [0.5, '#F2706A'], [1, '#B8404E']]); g.fillRect(0, 0, 1080, 1920);
  glow(g, 540, 200, 900, 'rgba(255,236,200,0.9)', 0.55);
  for (const [x, y, rx, ry, c] of [[120, 1500, 300, 220, '#E85A6A'], [960, 1460, 320, 240, '#D84C62'], [540, 1760, 520, 220, '#C8445A'], [60, 420, 220, 360, '#F28A86'], [1040, 520, 220, 380, '#F07E80']]) {
    g.fillStyle = rad(g, x - rx * 0.3, y - ry * 0.4, 10, max(rx, ry) * 1.2, [[0, shade(c, 0.25)], [1, shade(c, -0.25)]]); g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.18)'; g.lineWidth = 10; g.beginPath(); g.ellipse(x - rx * 0.2, y - ry * 0.35, rx * 0.5, ry * 0.25, -0.3, PI * 1.1, PI * 1.7); g.stroke(); }
  for (let i = 0; i < 14; i++) { const q = fr(u * 0.08 + rnd(i)), x = 80 + rnd(i + 3) * 920, y = 1700 - q * 1500; g.fillStyle = `rgba(255,230,220,${0.25 * sin(q * PI)})`; g.beginPath(); g.arc(x + 20 * sin(u + i), y, 6 + 8 * rnd(i + 5), 0, 7); g.fill(); }
}
// the garden tap + hose the balloon is tied on
function tap(g, x, y, u, on) { g.fillStyle = INK; g.beginPath(); g.roundRect(x - 70, y - 40, 140, 70, 18); g.fill(); g.fillStyle = lin(g, x - 60, 0, x + 60, 0, [[0, '#9AA4B4'], [0.5, '#F0F4FA'], [1, '#7A8496']]); g.beginPath(); g.roundRect(x - 60, y - 32, 120, 54, 14); g.fill();
  g.fillStyle = '#E8302A'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(x, y - 70, 38, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.fillRect(x - 8, y - 50, 16, 24);
  g.fillStyle = INK; g.fillRect(x - 30, y + 18, 60, 60); g.fillStyle = '#B8C0CC'; g.fillRect(x - 22, y + 20, 44, 56);
  if (on) for (let i = 0; i < 5; i++) { const q = fr(u * 3 + i / 5); g.fillStyle = `rgba(180,230,255,${0.8 * (1 - q)})`; g.beginPath(); g.ellipse(x + 6 * sin(i * 3), y + 80 + q * 70, 10, 16, 0, 0, 7); g.fill(); } }
// the bladder balloon: a rounded pear, amber-tinted water inside, rubber shine, stretch lines; s = size 0-1+
function balloon(g, x, y, R, u, wob, label = 1) { g.save(); g.translate(x, y); const sx = 1 + 0.04 * sin(u * 9) * wob, sy = 1 - 0.04 * sin(u * 9) * wob; g.scale(sx, sy);
  const path = () => { g.beginPath(); g.moveTo(0, -R * 1.05); g.bezierCurveTo(R * 1.15, -R * 1.0, R * 1.12, R * 0.85, 0, R * 0.95); g.bezierCurveTo(-R * 1.12, R * 0.85, -R * 1.15, -R * 1.0, 0, -R * 1.05); g.closePath(); };
  g.fillStyle = INK; g.save(); g.scale(1.035, 1.035); path(); g.fill(); g.restore();
  path(); g.fillStyle = rad(g, -R * 0.35, -R * 0.4, R * 0.1, R * 1.3, [[0, '#FFF2B0'], [0.45, '#F7D04A'], [1, '#D89A1A']]); g.fill();
  g.save(); path(); g.clip(); g.fillStyle = 'rgba(255,255,255,0.18)'; for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(0, R * (0.2 + 0.18 * i) + 8 * sin(u * 4 + i), R * 1.2, R * 0.05, 0, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(160,90,10,0.35)'; g.lineWidth = 5; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(i * R * 0.3, -R * 0.9); g.quadraticCurveTo(i * R * 0.45, 0, i * R * 0.3, R * 0.85); g.stroke(); } g.restore();
  g.fillStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); g.ellipse(-R * 0.45, -R * 0.45, R * 0.16, R * 0.3, 0.5, 0, 7); g.fill(); g.beginPath(); g.arc(-R * 0.2, -R * 0.75, R * 0.06, 0, 7); g.fill();
  if (label) T(g, 'BLADDER', 0, R * 0.1, max(40, R * 0.24), '#FFFFFF', { stroke: max(8, R * 0.05) });
  g.restore(); }

export function balloonBoard(g, u, o = {}) {
  bellyWorld(g, u);
  const mode = o.mode || 'fill', X0 = 540, tapY = 330;
  if (mode === 'fill') { const k = ss(u / 1.9), R = lerp(150, 380, k), cy = tapY + 120 + R * 1.05;
    tap(g, X0, tapY, u, true); g.fillStyle = INK; g.fillRect(X0 - 26, tapY + 70, 52, 60 + 0 * k);
    glow(g, X0, cy, R * 1.6, 'rgba(255,220,120,0.6)', 0.35); balloon(g, X0, cy, R, u, 0.3 + 0.7 * k);
    // stretch arrows at the sides
    const a = ss((u - 0.6) / 0.5); if (a > 0) { g.globalAlpha = a; for (const d of [-1, 1]) { const x = X0 + d * (R * 1.2 + 40 + 14 * sin(u * 8)); g.strokeStyle = '#FFFFFF'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - d * 40, cy); g.lineTo(x + d * 50, cy); g.stroke(); g.beginPath(); g.moveTo(x + d * 50, cy); g.lineTo(x + d * 20, cy - 30); g.moveTo(x + d * 50, cy); g.lineTo(x + d * 20, cy + 30); g.stroke(); } g.globalAlpha = 1; }
  } else { const pop = o.popAt ?? 0.6, leak = o.leakAt ?? 1.2, R = 380, cy = tapY + 120 + R * 1.05, b = u - pop;
    tap(g, X0, tapY, u, false);
    if (b < 0) { const tr = ss((u + 0.4) / 0.8); balloon(g, X0 + 6 * sin(u * 40) * tr, cy, R * (1 + 0.03 * tr), u, 1); g.fillStyle = INK; g.fillRect(X0 - 26, tapY + 70, 52, 60); }
    else { // the burst: rubber shreds + a ring flash + a splash, then the amber flood across the floor
      const f = ss(b / 0.25); glow(g, X0, cy, 900, 'rgba(255,250,220,0.95)', 0.9 * (1 - ss(b / 0.35)));
      for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2 + 0.3, d = 120 + 650 * ss(b / 0.5), x = X0 + cos(a) * d, y = cy + sin(a) * d * 0.8 + 300 * b * b; g.save(); g.translate(x, y); g.rotate(a + b * 6); g.fillStyle = '#E8A81A'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(-40, -10); g.quadraticCurveTo(0, -30, 40, -6); g.lineTo(30, 12); g.quadraticCurveTo(0, 0, -34, 14); g.closePath(); g.fill(); g.stroke(); g.restore(); }
      for (let i = 0; i < 26; i++) { const a = rnd(i) * PI * 2, d = 80 + 520 * ss(b / 0.6) * (0.5 + 0.5 * rnd(i + 2)), x = X0 + cos(a) * d, y = cy + sin(a) * d * 0.7 + 500 * b * b; g.fillStyle = `rgba(250,206,70,${0.9 * (1 - ss((b - 0.6) / 0.5))})`; g.beginPath(); g.ellipse(x, y, 14 + 10 * rnd(i), 20 + 10 * rnd(i), a, 0, 7); g.fill(); }
      const l = ss((u - leak) / 0.9), top = lerp(1920, 1180, l); if (l > 0) { g.fillStyle = lin(g, 0, top, 0, 1920, [[0, 'rgba(250,210,80,0.92)'], [1, 'rgba(220,150,30,0.95)']]); g.beginPath(); g.moveTo(0, 1920); g.lineTo(0, top); for (let x = 0; x <= 1080; x += 40) g.lineTo(x, top + 18 * sin(x / 70 + u * 5)); g.lineTo(1080, 1920); g.fill();
        g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 8; g.beginPath(); for (let x = 0; x <= 1080; x += 40) { const y = top + 18 * sin(x / 70 + u * 5); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
      if (f > 0) { g.globalAlpha = 1 - ss((b - 0.7) / 0.3); T(g, 'POP!', X0, cy - 40, 220 * (0.7 + 0.3 * f), '#FFE24A', { stroke: 26 }); g.globalAlpha = 1; } } }
  grain(g, u); vig(g, 0.3); }

export function clockBoard(g, u) { const k = ss(u / 1.0);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#3A2A7A'], [1, '#22184A']]); g.fillRect(0, 0, 1080, 1920);
  for (let y = 0; y < 1920; y += 90) { g.fillStyle = 'rgba(255,255,255,0.03)'; g.fillRect(0, y, 1080, 40); }
  // the window with the moon (left), moonlight on the wall
  g.fillStyle = INK; g.fillRect(40, 1160, 360, 520); g.fillStyle = lin(g, 0, 1170, 0, 1670, [[0, '#0E1440'], [1, '#2A3A7A']]); g.fillRect(56, 1176, 328, 488); g.fillStyle = '#FFF4C8'; g.beginPath(); g.arc(250, 1300, 56, 0, 7); g.fill(); glow(g, 250, 1300, 260, 'rgba(255,240,190,0.7)', 0.6);
  g.fillStyle = '#F4F0FF'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(80 + rnd(i) * 300, 1200 + rnd(i + 4) * 440, 3, 0, 7); g.fill(); } g.fillStyle = INK; g.fillRect(212, 1176, 16, 488); g.fillRect(56, 1410, 328, 16);
  // a streamer + the clock
  g.strokeStyle = '#F2B233'; g.lineWidth = 18; g.beginPath(); g.moveTo(0, 140); g.quadraticCurveTo(300, 330, 620, 150); g.quadraticCurveTo(860, 30, 1080, 210); g.stroke(); g.strokeStyle = '#E8508A'; g.lineWidth = 10; g.beginPath(); g.moveTo(620, 150); g.lineTo(600, 420 + 10 * sin(u * 2)); g.stroke();
  const cx = 600, cy = 760, R = 330; glow(g, cx, cy, R * 1.5, 'rgba(255,240,200,0.5)', 0.4);
  g.fillStyle = INK; g.beginPath(); g.arc(cx, cy, R + 26, 0, 7); g.fill(); g.fillStyle = lin(g, cx - R, cy - R, cx + R, cy + R, [[0, '#E8B04A'], [1, '#8A5A1A']]); g.beginPath(); g.arc(cx, cy, R + 14, 0, 7); g.fill();
  g.fillStyle = rad(g, cx - 80, cy - 100, 20, R, [[0, '#FFFFFF'], [1, '#E6E0D2']]); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
  for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; g.fillStyle = INK; g.save(); g.translate(cx + sin(a) * R * 0.86, cy - cos(a) * R * 0.86); g.rotate(a); g.fillRect(-7, -22, 14, 44); g.restore(); }
  const mins = lerp(-30, 120, k) + (k > 0.99 ? 0 : 0), hA = (mins / 60) / 12 * PI * 2, mA = (mins / 60) * PI * 2, hand = (a, L, w, c) => { g.save(); g.translate(cx, cy); g.rotate(a); g.fillStyle = c; g.beginPath(); g.roundRect(-w / 2, -L, w, L + 30, w / 2); g.fill(); g.restore(); };
  hand(hA, R * 0.5, 30, INK); hand(mA, R * 0.78, 18, INK); g.fillStyle = '#E8302A'; g.beginPath(); g.arc(cx, cy, 22, 0, 7); g.fill();
  T(g, '2:00 AM', cx, cy + R + 120, 120, '#FFE24A', { stroke: 20 });
  // the sagging balloon drifting down at the right
  const by = lerp(1040, 1380, ss(u / 1.5)), bx = 900 + 20 * sin(u * 1.5); g.strokeStyle = '#F4F0FF'; g.lineWidth = 4; g.beginPath(); g.moveTo(bx, by + 120); g.quadraticCurveTo(bx + 30, by + 260, bx - 10, by + 420); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.ellipse(bx, by, 98, 122, 0.2, 0, 7); g.fill(); g.fillStyle = rad(g, bx - 30, by - 40, 10, 130, [[0, '#7AE0FF'], [1, '#1A8AC8']]); g.beginPath(); g.ellipse(bx, by, 88, 112 - 10 * ss(u / 1.5), 0.2, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(bx - 34, by - 44, 16, 30, 0.4, 0, 7); g.fill();
  grain(g, u); vig(g, 0.4); }

export function towerBoard(g, u, o = {}) { const k = ss(u / 0.5);
  g.fillStyle = lin(g, 0, 0, 0, 1400, [[0, '#4A6AE8'], [0.5, '#F08A5A'], [1, '#FFD27A']]); g.fillRect(0, 0, 1080, 1920);
  glow(g, 860, 1150, 600, 'rgba(255,230,160,0.9)', 0.8); g.fillStyle = '#FFF0C0'; g.beginPath(); g.arc(860, 1150, 90, 0, 7); g.fill();
  for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(255,255,255,0.55)'; const x = fr(u * 0.02 + rnd(i)) * 1300 - 100, y = 180 + i * 140; g.beginPath(); g.ellipse(x, y, 140, 34, 0, 0, 7); g.ellipse(x + 80, y - 20, 90, 34, 0, 0, 7); g.fill(); }
  // the town: rooftops + windows lighting up, the green hill
  g.fillStyle = '#2A8A4A'; g.beginPath(); g.moveTo(0, 1500); g.quadraticCurveTo(540, 1300, 1080, 1480); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.fill();
  for (let i = 0; i < 9; i++) { const x = i * 125 - 20, h = 120 + 90 * rnd(i), y = 1640 - 40 * sin(i), c = ['#E8503A', '#3A6AC8', '#F2B233', '#7A5AC8'][i % 4]; g.fillStyle = INK; g.fillRect(x - 6, y - h - 6, 122, h + 400); g.fillStyle = c; g.fillRect(x, y - h, 110, h + 400); g.fillStyle = shade(c, -0.35); g.beginPath(); g.moveTo(x - 14, y - h); g.lineTo(x + 55, y - h - 70); g.lineTo(x + 124, y - h); g.fill();
    g.fillStyle = '#FFE8A0'; for (let r = 0; r < 2; r++) g.fillRect(x + 20 + r * 44, y - h + 40, 28, 36); }
  // the tower: legs, cross braces, a ladder, the tank
  const cx = 540, ty = 640, R = 330; g.strokeStyle = INK; g.lineWidth = 34; g.lineCap = 'round'; for (const d of [-1, -0.35, 0.35, 1]) { g.beginPath(); g.moveTo(cx + d * R * 0.8, ty + 220); g.lineTo(cx + d * R * 1.05, 1450); g.stroke(); }
  g.strokeStyle = '#8A93A6'; g.lineWidth = 20; for (const d of [-1, -0.35, 0.35, 1]) { g.beginPath(); g.moveTo(cx + d * R * 0.8, ty + 220); g.lineTo(cx + d * R * 1.05, 1450); g.stroke(); }
  g.strokeStyle = '#6A7286'; g.lineWidth = 10; for (let y = 900; y < 1450; y += 200) { g.beginPath(); g.moveTo(cx - R * 0.9, y); g.lineTo(cx + R * 0.9, y + 140); g.moveTo(cx + R * 0.9, y); g.lineTo(cx - R * 0.9, y + 140); g.stroke(); }
  g.fillStyle = INK; g.beginPath(); g.ellipse(cx, ty + 210, R * 1.02, 70, 0, 0, 7); g.fill(); g.beginPath(); g.roundRect(cx - R - 14, ty - 250, 2 * R + 28, 470, 60); g.fill();
  g.fillStyle = lin(g, cx - R, 0, cx + R, 0, [[0, '#4E9A2E'], [0.35, '#8AE05A'], [1, '#3E7A22']]); g.beginPath(); g.roundRect(cx - R, ty - 236, 2 * R, 446, 50); g.fill();
  g.fillStyle = INK; g.beginPath(); g.moveTo(cx - R - 30, ty - 236); g.quadraticCurveTo(cx, ty - 420, cx + R + 30, ty - 236); g.fill(); g.fillStyle = lin(g, cx - R, 0, cx + R, 0, [[0, '#5A6476'], [0.4, '#C8D0DC'], [1, '#4A5466']]); g.beginPath(); g.moveTo(cx - R - 14, ty - 240); g.quadraticCurveTo(cx, ty - 400, cx + R + 14, ty - 240); g.fill();
  // HIS painted face on the tank: bald head, beard, glasses, a nervous grin + a sweat drop
  const fx = cx, fy = ty - 50, fr2 = 140; g.fillStyle = '#EDBA94'; g.beginPath(); g.ellipse(fx, fy, fr2 * 0.9, fr2, 0, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 9; g.stroke();
  g.fillStyle = '#6A4327'; g.beginPath(); g.moveTo(fx - fr2 * 0.85, fy + 10); g.quadraticCurveTo(fx - fr2 * 0.6, fy + fr2 * 1.15, fx, fy + fr2 * 1.12); g.quadraticCurveTo(fx + fr2 * 0.6, fy + fr2 * 1.15, fx + fr2 * 0.85, fy + 10); g.quadraticCurveTo(fx + fr2 * 0.5, fy + 60, fx, fy + 60); g.quadraticCurveTo(fx - fr2 * 0.5, fy + 60, fx - fr2 * 0.85, fy + 10); g.fill();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(fx, fy + 70, 56, 22, 0, 0, PI); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  for (const d of [-1, 1]) { g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(fx + d * 50, fy - 20, 30, 0, 7); g.fill(); g.strokeStyle = '#2A2A30'; g.lineWidth = 9; g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(fx + d * 50 + 6, fy - 16, 12, 0, 7); g.fill(); }
  g.strokeStyle = '#2A2A30'; g.lineWidth = 8; g.beginPath(); g.moveTo(fx - 20, fy - 22); g.lineTo(fx + 20, fy - 22); g.stroke();
  g.fillStyle = '#7AD0FF'; g.strokeStyle = INK; g.lineWidth = 5; const sy = fy - 70 + 40 * fr(u * 0.8); g.beginPath(); g.moveTo(fx + fr2 * 0.85, sy - 30); g.quadraticCurveTo(fx + fr2 * 0.85 + 26, sy + 10, fx + fr2 * 0.85, sy + 22); g.quadraticCurveTo(fx + fr2 * 0.85 - 26, sy + 10, fx + fr2 * 0.85, sy - 30); g.fill(); g.stroke();
  g.globalAlpha = k; T(g, 'HIS BLADDER', cx, ty + 150, 92, '#FFFFFF', { stroke: 18 }); g.globalAlpha = 1;
  g.save(); g.globalAlpha = 0.35; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(cx - R * 0.8, ty - 220, 40, 400, 20); g.fill(); g.restore();
  // a few birds
  g.strokeStyle = INK; g.lineWidth = 5; for (let i = 0; i < 3; i++) { const x = 160 + i * 90 + 40 * u, y = 300 + 30 * i; g.beginPath(); g.moveTo(x - 20, y); g.quadraticCurveTo(x - 10, y - 12 * (1 + sin(u * 9 + i)), x, y); g.quadraticCurveTo(x + 10, y - 12 * (1 + sin(u * 9 + i)), x + 20, y); g.stroke(); }
  grain(g, u); vig(g, 0.3); }

// ---------- props (plate px) ----------
// a red party cup, s = px per unit (cup ~ 60 x 80 units)
export function redCup(g, x, y, s, rot = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(rot); g.fillStyle = INK; g.beginPath(); g.moveTo(-34, -44); g.lineTo(34, -44); g.lineTo(25, 44); g.lineTo(-25, 44); g.closePath(); g.fill();
  g.fillStyle = lin(g, -30, 0, 30, 0, [[0, '#B81A1A'], [0.4, '#FF4A3A'], [1, '#A01414']]); g.beginPath(); g.moveTo(-29, -39); g.lineTo(29, -39); g.lineTo(21, 39); g.lineTo(-21, 39); g.closePath(); g.fill(); g.fillStyle = '#F4F0F0'; g.fillRect(-30, -39, 60, 9); g.restore(); }
// an oral thermometer from the mouth with the mercury climbing (k 0-1) + a little readout
export function thermo(g, x, y, s, k, u) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.35); g.fillStyle = INK; g.beginPath(); g.roundRect(-6, -14, 190, 28, 14); g.fill(); g.fillStyle = '#F4F8FF'; g.beginPath(); g.roundRect(-2, -10, 182, 20, 10); g.fill();
  g.fillStyle = '#E8302A'; g.fillRect(4, -4, 20 + 150 * k, 8); g.beginPath(); g.arc(4, 0, 9, 0, 7); g.fill(); g.restore();
  g.save(); g.translate(x + 150 * s, y - 140 * s); g.scale(s, s); g.fillStyle = INK; g.beginPath(); g.roundRect(-110, -50, 220, 100, 22); g.fill(); g.fillStyle = k > 0.6 ? '#E8302A' : '#F28A2A'; g.beginPath(); g.roundRect(-100, -40, 200, 80, 16); g.fill(); T(g, `${(98.6 + 5.4 * k).toFixed(1)}°F`, 0, 2, 50, '#FFFFFF'); g.restore(); }
// a glass 2-cup measuring jug (water), s = px per unit (~ 120 x 150 units)
export function jug(g, x, y, s, u) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = INK; g.beginPath(); g.roundRect(-64, -84, 128, 168, 14); g.fill(); g.beginPath(); g.roundRect(54, -58, 46, 92, 22); g.fill();
  g.fillStyle = 'rgba(220,240,255,0.96)'; g.beginPath(); g.roundRect(-58, -78, 116, 156, 10); g.fill(); g.fillStyle = '#5AB8F0'; const lv = -38 + 3 * sin(u * 4); g.beginPath(); g.moveTo(-58, lv); for (let i = -58; i <= 58; i += 8) g.lineTo(i, lv + 3 * sin(i / 9 + u * 6)); g.lineTo(58, 72); g.quadraticCurveTo(58, 78, 50, 78); g.lineTo(-50, 78); g.quadraticCurveTo(-58, 78, -58, 72); g.closePath(); g.fill();
  g.fillStyle = 'rgba(220,240,255,0.96)'; g.beginPath(); g.roundRect(62, -48, 28, 72, 14); g.fill(); g.strokeStyle = '#E8302A'; g.lineWidth = 4; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-50, 52 - i * 30); g.lineTo(-28, 52 - i * 30); g.stroke(); }
  T(g, '2 CUPS', -6, lv - 1 + 0 * 0, 22, '#E8302A'); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(30, -70, 8, 130); g.restore(); }
// party litter on a table top: cups + a chip bowl; jolt (0-1) throws the chips up and tips a cup
export function tableMess(g, x, y, s, u, jolt = 0) { g.save(); g.translate(x, y); g.scale(s, s);
  for (const [cx, rot, tip] of [[-260, -0.1, 0], [230, 0.15, 1], [330, 0, 0]]) redCup(g, cx + tip * 30 * jolt, -40 - tip * 20 * jolt, 0.9, rot + tip * 1.4 * jolt);
  g.fillStyle = INK; g.beginPath(); g.ellipse(-20, -10, 120, 44, 0, 0, PI); g.fill(); g.fillStyle = '#F2B233'; g.beginPath(); g.ellipse(-20, -10, 110, 36, 0, 0, PI); g.fill();
  for (let i = 0; i < 12; i++) { const a = rnd(i) * PI, up = jolt > 0 ? (260 + 200 * rnd(i + 1)) * jolt * (1.2 - jolt) * 2.4 : 0, px = -20 + (rnd(i + 2) - 0.5) * 180 + (rnd(i + 5) - 0.5) * 600 * jolt, py = -24 - 10 * rnd(i + 3) - up;
    g.save(); g.translate(px, py); g.rotate(a + jolt * 8 * rnd(i)); g.fillStyle = INK; g.beginPath(); g.ellipse(0, 0, 26, 18, 0, 0, 7); g.fill(); g.fillStyle = '#F7D06A'; g.beginPath(); g.ellipse(0, 0, 22, 14, 0, 0, 7); g.fill(); g.restore(); }
  g.restore(); }
// SURGERY double doors at a hallway end (plate px): w = door pair width; swing (0-1) = how far open; lit (0-1) = the red sign
export function surgeryDoors(g, x, y, w, swing, lit, u) { const h = w * 1.25; g.save(); g.translate(x, y);
  g.fillStyle = INK; g.fillRect(-w / 2 - 14, -h - 14, w + 28, h + 14); g.fillStyle = '#2A3A5A'; g.fillRect(-w / 2, -h, w, h);
  for (const d of [-1, 1]) { const ww = (w / 2) * (1 - 0.55 * swing); g.save(); g.translate(d * w / 2, 0); g.fillStyle = INK; g.fillRect(d < 0 ? 0 : -ww, -h, ww, h); g.fillStyle = lin(g, 0, -h, 0, 0, [[0, '#C8D6E8'], [1, '#8A9AB4']]); g.fillRect(d < 0 ? 4 : -ww + 4, -h + 4, ww - 8, h - 8);
    g.fillStyle = INK; g.beginPath(); g.arc(d < 0 ? ww / 2 : -ww / 2, -h * 0.66, ww * 0.22, 0, 7); g.fill(); g.fillStyle = '#9AD8FF'; g.beginPath(); g.arc(d < 0 ? ww / 2 : -ww / 2, -h * 0.66, ww * 0.17, 0, 7); g.fill(); g.fillStyle = '#5A6A86'; g.fillRect(d < 0 ? 8 : -ww + 8, -h * 0.4, ww - 16, 10); g.restore(); }
  const sw = w * 0.9, sh = w * 0.2, sy = -h - 30 - sh; g.fillStyle = INK; g.beginPath(); g.roundRect(-sw / 2 - 8, sy - 8, sw + 16, sh + 16, 12); g.fill(); g.fillStyle = lit > 0.5 ? '#E8302A' : '#5A2A2A'; g.beginPath(); g.roundRect(-sw / 2, sy, sw, sh, 8); g.fill();
  if (lit > 0) glow(g, 0, sy + sh / 2, sw * 1.2, 'rgba(255,60,40,0.85)', 0.7 * lit); T(g, 'SURGERY', 0, sy + sh / 2 + 2, sh * 0.62, lit > 0.5 ? '#FFFFFF' : '#C8A0A0');
  g.restore(); }
// a paper BATHROOM sign taped on a door (plate px), s = px per unit (~ 200 x 130 units)
export function bathSign(g, x, y, s, u) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.05 + 0.01 * sin(u * 2)); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(-96, -58, 200, 130); g.fillStyle = '#FFFDF2'; g.fillRect(-100, -65, 200, 130);
  g.fillStyle = 'rgba(240,230,160,0.8)'; g.fillRect(-30, -78, 60, 22); T(g, 'BATHROOM', 0, -18, 34, '#2A4AD8'); T(g, 'LINE HERE', 0, 30, 26, '#E8302A'); g.restore(); }
