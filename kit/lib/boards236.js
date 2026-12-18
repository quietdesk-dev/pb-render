// kit/lib/boards236.js (W2e 12-18): s236 "What If You Snored Really Loud". Boards: 1080x1920, u = s since the board started. Every label through fitText.
//   phoneBoard   the phone on his nightstand (lamp light): a sleep app; the snore bars spike, then everything goes FLAT + a red NOT BREATHING alert
//   dormBoard    the dorm building at night: one window rattles, snore waves pour out of it over the quad
//   throatBoard  a cutaway of his head on the pillow (profile, his own skin): the tongue + soft throat sag back and shut the airway; the air stops (red X)
//   clockBoard   the bedroom wall clock races through the night (1 to 6), red stop marks pile up on a tally card under it, the window turns to dawn
//   reportBoard  the sleep-lab screen on its desk: a whole night of breathing, packed with red STOP bars ("HUNDREDS", no invented number)
// Facts: v3/s236-snored-stopped-breathing/facts.md (no numbers on screen).
import { INK, cl, ss, lerp, grain, lin } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
import { CAST } from '../wide/people.js';
const { sin, cos, max, min, PI, abs, floor } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const HERO = () => CAST.s236 || CAST.guyA;
const tag = (g, txt, x, y, w, h, bg, col, k = 1) => { if (k <= 0) return; g.save(); g.globalAlpha = cl(k); g.translate(x, y); const s = 0.85 + 0.15 * ss(k); g.scale(s, s);
  rr(g, -w / 2, -h / 2, w, h, h * 0.28); g.fillStyle = bg; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); fitText(g, txt, 0, 0, w - 30, h - 16, { col }); g.restore(); };

// snore waves: arcs fanning out from (x, y) toward angle a, strength k (0 = none)
export function waves(g, x, y, a, k, u, s = 1, col = 'rgba(255,255,255,0.9)') { if (k <= 0.01) return; g.save(); g.translate(x, y); g.rotate(a); g.lineCap = 'round';
  for (let i = 0; i < 4; i++) { const ph = (u * 1.6 + i / 4) % 1, r = (30 + 260 * ph) * s; g.globalAlpha = k * (1 - ph) * 0.95; g.lineWidth = (14 - 8 * ph) * s; g.strokeStyle = col; g.beginPath(); g.arc(0, 0, r, -0.55, 0.55); g.stroke(); }
  g.restore(); }

// ---------- 1. the sleep app on the nightstand ----------
export function phoneBoard(g, u, o = {}) { const stop = ss((u - (o.stopAt ?? 0.3)) / 0.25), al = stop * (0.75 + 0.25 * sin(u * 14));
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A1A6A'], [0.55, '#3C2490'], [0.56, '#6A3A1E'], [1, '#3E2010']]); g.fillRect(0, 0, 1080, 1920);
  glow(g, 900, 420, 520, 'rgba(255,200,120,0.9)', 0.6); glow(g, 160, 760, 300, 'rgba(255,90,200,0.5)', 0.35);
  // the lamp (back right) + a string of lights on the wall
  g.fillStyle = '#F6C25A'; g.beginPath(); g.moveTo(780, 360); g.lineTo(1020, 360); g.lineTo(1060, 560); g.lineTo(740, 560); g.closePath(); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#7A4A2A'; g.fillRect(890, 560, 22, 180); rr(g, 820, 720, 160, 34, 12); g.fill();
  for (let i = 0; i < 9; i++) { const x = 40 + i * 110, y = 170 + 34 * sin(i * 0.9); g.fillStyle = ['#FF5A8A', '#FFD23A', '#5AE0FF', '#8AFF6A'][i % 4]; g.beginPath(); g.arc(x, y, 13, 0, 7); g.fill(); glow(g, x, y, 50, 'rgba(255,240,200,0.6)', 0.4); }
  // the nightstand top (wood, a lip)
  g.fillStyle = '#9A5A30'; g.beginPath(); g.moveTo(0, 760); g.lineTo(1080, 720); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,220,160,0.18)'; for (let i = 0; i < 9; i++) g.fillRect(0, 820 + i * 120, 1080, 6);
  // the phone, lying on the wood (a shadow under it)
  g.save(); g.translate(540, 860); g.rotate(-0.06); g.scale(0.8, 0.8);
  g.fillStyle = 'rgba(0,0,0,0.35)'; rr(g, -300, -540, 620, 1110, 70); g.fill();
  g.fillStyle = '#15161C'; rr(g, -310, -560, 620, 1100, 70); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.save(); rr(g, -280, -530, 560, 1040, 50); g.clip(); g.fillStyle = lin(g, 0, -530, 0, 510, [[0, '#18225A'], [1, '#0E1438']]); g.fillRect(-280, -530, 560, 1040);
  fitText(g, 'SLEEP SOUNDS', 0, -455, 440, 70, { col: '#9FD8FF' });
  // the volume bars: loud snores, then flat
  for (let i = 0; i < 9; i++) { const lv = (0.45 + 0.55 * abs(sin(u * 7 + i * 1.3))) * (1 - stop) + 0.04 * stop, h = 320 * lv, x = -230 + i * 54;
    g.fillStyle = lv > 0.7 ? '#FF7A3A' : '#5AE0FF'; rr(g, x, -110 - h, 36, h, 10); g.fill(); }
  // the breath line: waves, then a flat line
  g.lineWidth = 9; g.strokeStyle = stop > 0.5 ? '#FF4A4A' : '#7CFFA0'; g.beginPath();
  for (let x = -250; x <= 250; x += 8) { const amp = 60 * (1 - ss((x + 250) / 500 * 0.4 + stop * 1.2 - 0.2)), y = 80 + amp * sin(x * 0.05 + u * 8); if (x === -250) g.moveTo(x, y); else g.lineTo(x, y); } g.stroke();
  // the red alert
  if (stop > 0) { g.globalAlpha = cl(stop); g.fillStyle = `rgba(255,50,60,${0.75 + 0.25 * al})`; rr(g, -250, 210, 500, 190, 30); g.fill(); g.globalAlpha = 1;
    fitText(g, 'NOT BREATHING', 0, 305, 440, 120, { col: '#FFFFFF' }); glow(g, 0, 300, 300, 'rgba(255,60,60,0.8)', 0.4 * al); }
  g.restore(); g.fillStyle = 'rgba(255,255,255,0.08)'; g.beginPath(); g.moveTo(-280, -530); g.lineTo(-60, -530); g.lineTo(-280, -200); g.closePath(); g.fill(); g.restore();
  grain(g, u); }

// ---------- 2. the dorm at night ----------
export function dormBoard(g, u, o = {}) { const sh = 4 * sin(u * 40);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#1A2A8A'], [0.5, '#4A3AB8'], [0.75, '#8A4AC8'], [0.76, '#2E8A4A'], [1, '#1E5A30']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 40; i++) { const x = (i * 263) % 1080, y = (i * 137) % 700; g.fillStyle = `rgba(255,255,230,${0.5 + 0.5 * sin(u * 3 + i)})`; g.fillRect(x, y, 5, 5); }
  g.fillStyle = '#FFF4C8'; g.beginPath(); g.arc(860, 260, 90, 0, 7); g.fill(); glow(g, 860, 260, 300, 'rgba(255,250,210,0.8)', 0.5);
  // the building: warm brick, rows of windows
  const BX = 120, BY = 520, BW = 840, BH = 1000; g.fillStyle = '#C8583A'; g.fillRect(BX, BY, BW, BH); g.fillStyle = '#A8442C'; for (let y = BY + 20; y < BY + BH; y += 40) g.fillRect(BX, y, BW, 5);
  g.fillStyle = '#E8E0D0'; g.fillRect(BX - 20, BY - 40, BW + 40, 50); g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(BX, BY, BW, BH);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const x = BX + 60 + c * 200, y = BY + 70 + r * 220, me = r === 1 && c === 2, lit = me || (r * 7 + c * 3) % 5 < 2;
    g.save(); if (me) g.translate(sh, 0); g.fillStyle = lit ? (me ? '#FFE07A' : '#F6B04A') : '#24245A'; g.fillRect(x, y, 120, 150); g.lineWidth = 7; g.strokeStyle = '#F4EEE0'; g.strokeRect(x, y, 120, 150); g.beginPath(); g.moveTo(x + 60, y); g.lineTo(x + 60, y + 150); g.stroke(); g.restore();
    if (me) { glow(g, x + 60, y + 75, 220, 'rgba(255,230,140,0.8)', 0.5); waves(g, x + 125, y + 70, -0.3, 1, u, 1.1); waves(g, x - 5, y + 70, PI + 0.3, 1, u + 0.3, 1.1); } }
  // the door + the sign
  g.fillStyle = '#2E3A8A'; g.fillRect(470, 1340, 140, 180); g.strokeStyle = INK; g.strokeRect(470, 1340, 140, 180);
  rr(g, 380, 1250, 320, 70, 14); g.fillStyle = '#F4EEE0'; g.fill(); g.lineWidth = 6; g.stroke(); fitText(g, 'DORM HALL', 540, 1285, 290, 56, { col: '#2E3A8A' });
  // trees + a lamppost on the lawn
  for (const [x, s] of [[70, 1.1], [1010, 1.0]]) { g.fillStyle = '#5A3A22'; g.fillRect(x - 14 * s, 1380, 28 * s, 220); g.fillStyle = '#2E7A3A'; g.beginPath(); g.arc(x, 1340, 120 * s, 0, 7); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); }
  g.fillStyle = '#2A2A36'; g.fillRect(820, 1420, 14, 300); g.fillStyle = '#FFF0B0'; g.beginPath(); g.arc(827, 1410, 26, 0, 7); g.fill(); glow(g, 827, 1410, 160, 'rgba(255,240,170,0.7)', 0.5);
  g.fillStyle = '#C8B89A'; g.beginPath(); g.moveTo(470, 1520); g.lineTo(610, 1520); g.lineTo(760, 1920); g.lineTo(320, 1920); g.closePath(); g.fill();
  grain(g, u); }

// ---------- 3. the throat: his head on the pillow (profile, face up) + a big magnifier on his throat: the soft walls sag together, the air stops ----------
export function throatBoard(g, u, o = {}) { const C = HERO(), sk = C.skin || '#6A4028', sag = ss((u - 0.3) / 0.9), shut = ss((u - 0.85) / 0.45), air = u * 1.2;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#F2708A'], [1, '#B8407A']]); g.fillRect(0, 0, 1080, 1920); glow(g, 540, 1100, 700, 'rgba(255,230,210,0.55)', 0.45);
  // the small scene at the top: his head on the pillow, the blanket over him
  g.save(); g.translate(0, 140); g.fillStyle = '#F4F0FF'; rr(g, 60, 330, 420, 150, 70); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.fillStyle = sk; g.beginPath(); g.ellipse(260, 300, 150, 120, 0, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(250, 185); g.quadraticCurveTo(275, 120, 300, 180); g.fill(); g.stroke();   // the nose, pointing up
  g.fillStyle = sk; g.fillRect(360, 270, 220, 110); g.fillStyle = C.hairCol || '#15100C'; g.beginPath(); g.ellipse(160, 330, 105, 80, 0, 0, 7); g.fill();
  g.lineWidth = 6; g.strokeStyle = INK; g.beginPath(); g.arc(215, 235, 18, 0.2, PI - 0.2); g.stroke();   // the shut eye
  g.fillStyle = '#6A7AE0'; rr(g, 480, 250, 620, 240, 40); g.fill(); g.stroke(); g.fillStyle = '#8A9AF0'; g.fillRect(480, 250, 620, 30);
  g.restore();
  // the magnifier cone from his throat (430, 470) to the big circle
  const cx = 540, cy = 1180, R = 400; g.fillStyle = 'rgba(255,255,255,0.22)'; g.beginPath(); g.moveTo(400, 460); g.lineTo(470, 460); g.lineTo(cx + R * 0.9, cy - R * 0.45); g.lineTo(cx - R * 0.9, cy - R * 0.45); g.closePath(); g.fill();
  g.save(); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.clip(); g.fillStyle = '#8A1E3A'; g.fillRect(cx - R, cy - R, 2 * R, 2 * R);
  const gap = lerp(170, 0, shut), top = cy - gap / 2 - 40 * sag, bot = cy + gap / 2 + 40 * sag;
  g.fillStyle = '#FFD0DA'; g.fillRect(cx - R, cy - gap / 2, 2 * R, gap);   // the open airway (light)
  // the upper wall (soft palate) sags down, the tongue rises: ribbed, glossy
  const wall = (y0, dir, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(cx - R, y0 - dir * 400); g.lineTo(cx - R, y0 - dir * 30); for (let x = -R; x <= R; x += 20) { const bulge = (1 - (x / R) ** 2) * (dir * (40 + 60 * sag)); g.lineTo(cx + x, y0 + bulge + 6 * sin(x * 0.08 + u * 3)); } g.lineTo(cx + R, y0 - dir * 400); g.closePath(); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
    g.strokeStyle = 'rgba(120,20,50,0.45)'; g.lineWidth = 6; for (let x = -R + 60; x < R; x += 90) { g.beginPath(); g.moveTo(cx + x, y0 - dir * 300); g.lineTo(cx + x, y0 - dir * 40); g.stroke(); } };
  wall(top, 1, '#E8607A'); wall(bot, -1, '#D8506E');
  // the air: pale blue puffs flowing in from the left, piling up at the shut part
  for (let i = 0; i < 8; i++) { const ph = (air + i / 8) % 1, x = cx - R + 40 + ph * (shut > 0.5 ? R * 0.7 : 2 * R), y = cy + 18 * sin(i * 2.1); g.globalAlpha = shut > 0.5 ? 0.95 : 0.9 * (1 - ph * 0.3);
    g.fillStyle = '#C8F6FF'; g.beginPath(); g.arc(x, y, 26, 0, 7); g.fill(); g.lineWidth = 4; g.strokeStyle = '#5AB8E0'; g.stroke(); } g.globalAlpha = 1;
  g.restore(); g.lineWidth = 18; g.strokeStyle = '#FFFFFF'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke(); g.lineWidth = 8; g.strokeStyle = INK; g.beginPath(); g.arc(cx, cy, R + 12, 0, 7); g.stroke();
  if (shut > 0.5) { const k = ss((u - 1.25) / 0.3); g.save(); g.translate(cx + 120, cy); g.globalAlpha = cl(k); g.lineWidth = 30; g.lineCap = 'round'; g.strokeStyle = '#FF2A3A'; g.beginPath(); g.moveTo(-80, -80); g.lineTo(80, 80); g.moveTo(80, -80); g.lineTo(-80, 80); g.stroke(); g.restore(); }
  tag(g, shut > 0.5 ? 'NO AIR' : 'THROAT GOES LOOSE', 540, 230, 800, 150, shut > 0.5 ? '#FF3A4A' : '#FFE24A', shut > 0.5 ? '#FFFFFF' : INK, ss(u / 0.25));
  grain(g, u); }

// ---------- 4. the clock races through the night ----------
export function clockBoard(g, u, o = {}) { const k = ss(u / 1.2), hr = 1 + 5 * k, dawn = ss((u - 0.6) / 0.6), marks = floor(3 + 28 * k);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#4A2AA8'], [1, '#2A1A6A']]); g.fillRect(0, 0, 1080, 1920); glow(g, 540, 640, 640, 'rgba(255,170,90,0.6)', 0.4);
  // the window, night to dawn
  g.fillStyle = lin(g, 0, 140, 0, 520, [[0, dawn > 0.5 ? '#FF9A5A' : '#1A2060'], [1, dawn > 0.5 ? '#FFD89A' : '#3A3A9A']]); g.globalAlpha = 1; g.fillRect(760, 140, 260, 380);
  g.fillStyle = `rgba(255,190,110,${dawn})`; g.fillRect(760, 140, 260, 380); g.lineWidth = 12; g.strokeStyle = '#F4EEE0'; g.strokeRect(760, 140, 260, 380); g.beginPath(); g.moveTo(890, 140); g.lineTo(890, 520); g.stroke();
  // the clock
  const cx = 470, cy = 760, R = 330; glow(g, cx, cy, 520, 'rgba(255,240,200,0.5)', 0.4);
  g.fillStyle = '#F6F0E2'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill(); g.lineWidth = 26; g.strokeStyle = '#E8473B'; g.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; g.lineWidth = i % 3 ? 8 : 16; g.strokeStyle = INK; g.beginPath(); g.moveTo(cx + sin(a) * (R - 60), cy - cos(a) * (R - 60)); g.lineTo(cx + sin(a) * (R - 25), cy - cos(a) * (R - 25)); g.stroke(); }
  const ha = hr / 12 * 2 * PI, ma = (hr % 1) * 2 * PI; g.lineCap = 'round'; g.lineWidth = 26; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + sin(ha) * 180, cy - cos(ha) * 180); g.stroke();
  g.lineWidth = 14; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + sin(ma) * 270, cy - cos(ma) * 270); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(cx, cy, 26, 0, 7); g.fill();
  // the tally card on the wall: red stop marks piling up
  g.save(); g.translate(540, 1700); g.rotate(-0.03); g.scale(0.85, 0.72); g.fillStyle = '#FFF8E8'; rr(g, -440, -260, 880, 520, 26); g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#E8473B'; g.beginPath(); g.arc(0, -255, 18, 0, 7); g.fill();   // the pin
  fitText(g, 'STOPPED BREATHING', 0, -185, 760, 80, { col: '#C8202A' });
  g.lineCap = 'round'; g.strokeStyle = '#E8202A'; g.lineWidth = 12;
  for (let i = 0; i < marks; i++) { const grp = floor(i / 5), j = i % 5, gx = -380 + (grp % 4) * 200, gy = -70 + floor(grp / 4) * 150;
    if (j < 4) { g.beginPath(); g.moveTo(gx + j * 30, gy); g.lineTo(gx + j * 30, gy + 100); g.stroke(); } else { g.beginPath(); g.moveTo(gx - 15, gy + 85); g.lineTo(gx + 115, gy + 15); g.stroke(); } }
  g.restore(); grain(g, u); }

// ---------- 5. the sleep-lab screen: a night packed with red stops ----------
export function reportBoard(g, u, o = {}) { const sw = ss(u / 1.5), X0 = 120, X1 = 960, cur = lerp(X0, X1, sw);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#1E6AC8'], [0.62, '#164C9A'], [0.63, '#5A6A8A'], [1, '#3A465E']]); g.fillRect(0, 0, 1080, 1920); glow(g, 540, 900, 700, 'rgba(120,230,255,0.55)', 0.45);
  // the desk + the monitor on its stand
  g.fillStyle = '#7A8AA8'; g.fillRect(0, 1460, 1080, 460); g.fillStyle = '#9AA8C4'; g.fillRect(0, 1460, 1080, 30);
  g.fillStyle = '#2A2E3A'; g.fillRect(500, 1320, 80, 150); rr(g, 380, 1440, 320, 40, 14); g.fill();
  g.fillStyle = '#20242E'; rr(g, 60, 420, 960, 920, 36); g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.save(); rr(g, 95, 455, 890, 850, 20); g.clip(); g.fillStyle = '#0E1A3A'; g.fillRect(95, 455, 890, 850);
  fitText(g, 'SLEEP TEST', 540, 530, 700, 90, { col: '#9FE8FF' });
  // moon -> sun under the axis
  g.fillStyle = '#FFF4C8'; g.beginPath(); g.arc(X0 + 20, 1220, 34, 0, 7); g.fill(); g.fillStyle = '#0E1A3A'; g.beginPath(); g.arc(X0 + 36, 1210, 30, 0, 7); g.fill();
  g.fillStyle = '#FFC83A'; g.beginPath(); g.arc(X1 - 20, 1220, 32, 0, 7); g.fill();
  // the breath trace + red stop bars up to the cursor
  g.lineWidth = 6; g.strokeStyle = '#7CFFA0'; g.beginPath(); for (let x = X0; x <= cur; x += 6) { const y = 820 + 70 * sin(x * 0.11) * (0.4 + 0.6 * abs(sin(x * 0.013))); if (x === X0) g.moveTo(x, y); else g.lineTo(x, y); } g.stroke();
  for (let x = X0 + 6; x < cur; x += 14) { const h = 120 + 140 * abs(sin(x * 0.37)); g.fillStyle = 'rgba(255,60,70,0.92)'; g.fillRect(x, 1150 - h, 8, h); }
  g.fillStyle = '#FFFFFF'; g.fillRect(cur, 640, 6, 540); glow(g, cur, 900, 120, 'rgba(255,255,255,0.7)', 0.4);
  g.restore();
  tag(g, 'HUNDREDS OF STOPS', 540, 300, 860, 150, '#FF3A4A', '#FFFFFF', ss((u - 0.5) / 0.3));
  grain(g, u); }

// ---------- props for the spec ----------
export function pillowDraw(g) { rr(g, -9, -4, 18, 8, 3.6); g.fillStyle = '#F4F0FF'; g.fill(); g.lineWidth = 0.5; g.strokeStyle = INK; g.stroke(); g.fillStyle = 'rgba(140,150,230,0.35)'; rr(g, -8, 1, 16, 2.4, 1.2); g.fill(); }
