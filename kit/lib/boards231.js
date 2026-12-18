// kit/lib/boards231.js (W2s 12-18): s231 "What If You Became Allergic to Burgers". Boards + drawn props. Skin = guyC (#B97C55), never changed.
//   tickBoard    the forest-trail macro: his ankle over a white sock, a tiny lone star tick crawls up and bites (a red ring pulses)
//   hivesBoard   his forearm on the sheet in warm lamp light: raised red welts pop up one by one, itch zig-zags flicker (no hand)
//   throatBoard  looking down his throat: the pink ring of the airway squeezes shut, the air streaks get thin and slow
//   meatBoard    the kitchen counter: the tick (left) -> a dotted path -> a steak + a burger on a cutting board, a big red NO stamp slams on them
//   bottleDraw / spatDraw / sheetDraw / cake231 / dinerPlate   the props (drawn centred)
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
export { burgerDraw, plateDraw } from './boards225.js';
import { burgerDraw } from './boards225.js';
const { sin, cos, max, min, PI, abs } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const SKIN = '#B97C55', SKIN_D = '#9A6342', SKIN_L = '#CF9670';

// ---------- the lone star tick: body centre (x,y), s = body length / 60, head toward +x ----------
export function tick(g, x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.rotate(o.ang || 0); g.scale(s, s);
  g.strokeStyle = '#3A2414'; g.lineWidth = 3; g.lineCap = 'round';
  for (const d of [-1, 1]) for (let i = 0; i < 4; i++) { const wv = o.still ? 0 : 4 * sin(t * 18 + i * 1.7 + d); g.beginPath(); g.moveTo(-6 + i * 7, d * 8); g.quadraticCurveTo(-8 + i * 9, d * 20, -14 + i * 12 + wv, d * 27); g.stroke(); }
  g.fillStyle = '#7A3E1C'; g.beginPath(); g.ellipse(-4, 0, 26, 18, 0, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 1.6; g.stroke();
  g.fillStyle = 'rgba(255,200,150,0.35)'; g.beginPath(); g.ellipse(-10, -7, 12, 5, -0.2, 0, 7); g.fill();
  g.fillStyle = '#F6F0E0'; g.beginPath(); g.arc(4, 0, 5, 0, 7); g.fill();   // the white "lone star" spot
  g.fillStyle = '#4A2A16'; g.beginPath(); g.ellipse(24, 0, 7, 6, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#2A1A10'; g.beginPath(); g.moveTo(30, -3); g.lineTo(37, 0); g.lineTo(30, 3); g.fill();
  g.restore(); }

// ---------- props (drawn centred) ----------
export function bottleDraw(g) { rr(g, -3.4, -6, 6.8, 13.6, 1.6); g.fillStyle = 'rgba(120,200,255,0.92)'; g.fill(); g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(-2.4, -5, 1.1, 11);
  g.fillStyle = '#2F7FE0'; rr(g, -3.4, -1.4, 6.8, 3.6, 0.5); g.fill(); g.fillStyle = '#F2F6FA'; rr(g, -1.6, -8.2, 3.2, 2.4, 0.6); g.fill(); g.lineWidth = 0.4; g.strokeStyle = INK; rr(g, -3.4, -6, 6.8, 13.6, 1.6); g.stroke(); }
export function spatDraw(g) { g.fillStyle = '#2A2A30'; rr(g, -9, -0.8, 6, 1.6, 0.8); g.fill(); g.fillStyle = '#B8BEC8'; g.fillRect(-3.2, -0.35, 4.5, 0.7);
  g.fillStyle = '#D8DEE6'; rr(g, 1, -2.4, 5.2, 4.8, 0.7); g.fill(); g.strokeStyle = INK; g.lineWidth = 0.3; g.stroke(); g.strokeStyle = 'rgba(90,100,110,0.6)'; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(2.5 + i * 1.2, -1.6); g.lineTo(2.5 + i * 1.2, 1.6); g.stroke(); } }
export function sheetDraw(g) { g.fillStyle = '#FFFFFF'; g.fillRect(-4.25, -5.5, 8.5, 11); g.strokeStyle = '#9AA4B0'; g.lineWidth = 0.15; g.strokeRect(-4.25, -5.5, 8.5, 11);
  g.fillStyle = '#2F7FE0'; g.fillRect(-3.6, -4.9, 7.2, 1.2); g.fillStyle = '#B8C0CA'; for (let i = 0; i < 6; i++) g.fillRect(-3.4, -2.8 + i * 1.3, i === 3 ? 4.2 : 6.4, 0.35);
  g.strokeStyle = '#E8302A'; g.lineWidth = 0.4; g.beginPath(); g.ellipse(-1.2, 1.15, 3.2, 0.9, 0, 0, 7); g.stroke(); }
// the plate with a burger (diner), drawn at plate-scale: width ~22 units
export function dinerPlate(g) { g.fillStyle = '#F4F1EA'; g.beginPath(); g.ellipse(0, 3.4, 11, 2.4, 0, 0, 7); g.fill(); g.lineWidth = 0.4; g.strokeStyle = '#B8B0A0'; g.stroke();
  g.fillStyle = '#F2C040'; for (let i = 0; i < 5; i++) { rr(g, 4 + i * 1.1, -0.5 - (i % 2) * 0.6, 0.7, 4, 0.3); g.fill(); }   // fries
  g.save(); g.translate(-2.5, 0.6); g.scale(0.8, 0.8); burgerDraw(g); g.restore(); }
// the chicken-nugget birthday cake: 3 tiers of nuggets on a white cake plate, 3 lit candles. Base centre at (0,0), ~ s px per unit, width 30 units, height ~34
export function cake231(g, x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = '#F6F6F2'; g.beginPath(); g.ellipse(0, 0, 17, 3, 0, 0, 7); g.fill(); g.strokeStyle = '#B8B8B0'; g.lineWidth = 0.4; g.stroke();
  const tiers = [[14, 0], [10.5, -8.5], [7, -16.5]];
  tiers.forEach(([R, y0], k) => { const n = 6 - k; for (let row = 0; row < 2; row++) for (let i = 0; i < n; i++) { const xx = -R + (2 * R) * (i + 0.5 + 0.5 * (row % 2)) / (n + 0.5), yy = y0 - 2.2 - row * 3.6, j = rnd(i * 7 + row * 3 + k * 11);
    g.fillStyle = shade('#E0A040', -0.08 + 0.16 * j); g.beginPath(); g.ellipse(xx, yy, 2.5, 1.9, 0.4 * (j - 0.5), 0, 7); g.fill(); g.strokeStyle = '#8A5A20'; g.lineWidth = 0.25; g.stroke();
    g.fillStyle = 'rgba(255,240,190,0.55)'; g.beginPath(); g.ellipse(xx - 0.7, yy - 0.6, 1, 0.5, 0, 0, 7); g.fill(); } });
  for (let i = -1; i <= 1; i++) { const cx = i * 3.4, cy = -24.5; g.fillStyle = ['#F25A8A', '#4AB0F0', '#F2C230'][i + 1]; g.fillRect(cx - 0.55, cy - 5, 1.1, 5);
    const fl = 1 + 0.12 * sin(t * 13 + i * 2); glow(g, cx, cy - 6.4, 3.2, 'rgba(255,200,80,0.9)', 0.55); g.fillStyle = '#FFB020'; g.beginPath(); g.ellipse(cx, cy - 6.4, 0.75, 1.3 * fl, 0, 0, 7); g.fill(); g.fillStyle = '#FFF4C0'; g.beginPath(); g.ellipse(cx, cy - 6.1, 0.35, 0.6 * fl, 0, 0, 7); g.fill(); }
  g.restore(); }

// ---------- tickBoard: the trail macro ----------
export function tickBoard(g, u, o = {}) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#8FD86A'], [0.55, '#4FA848'], [1, '#2E7A34']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 26; i++) { const x = rnd(i) * 1080, y = rnd(i + 40) * 1920, r = 60 + 120 * rnd(i + 80); g.fillStyle = `rgba(${170 + 60 * rnd(i + 3) | 0},${220 + 30 * rnd(i + 5) | 0},${120 + 60 * rnd(i + 9) | 0},0.22)`; g.beginPath(); g.ellipse(x + 10 * sin(u * 1.5 + i), y, r, 0.6 * r, rnd(i + 2) * 3, 0, 7); g.fill(); }
  glow(g, 860, 260, 520, 'rgba(255,250,200,0.9)', 0.55 + 0.08 * sin(u * 3));
  const k = 1 + 0.05 * u; g.save(); g.translate(540, 1000); g.scale(k, k); g.translate(-540, -1000);
  // the leg comes down from the top, the sock, the shoe at the bottom
  g.fillStyle = lin(g, 380, 0, 720, 0, [[0, SKIN_D], [0.45, SKIN_L], [1, SKIN_D]]); rr(g, 380, -40, 330, 900, 120); g.fill();
  g.fillStyle = 'rgba(80,50,30,0.25)'; for (let i = 0; i < 18; i++) { g.fillRect(400 + rnd(i) * 290, 60 + rnd(i + 5) * 700, 3, 14); }
  g.fillStyle = '#C9A66A'; rr(g, 300, -60, 490, 230, 40); g.fill(); g.fillStyle = '#B08E56'; g.fillRect(300, 140, 490, 30);   // the khaki shorts hem
  g.fillStyle = SKIN_D; g.beginPath(); g.ellipse(410, 790, 40, 30, 0, 0, 7); g.fill();   // the ankle bone
  g.fillStyle = lin(g, 360, 0, 740, 0, [[0, '#D8DCE2'], [0.5, '#FFFFFF'], [1, '#CDD2D8']]); rr(g, 360, 820, 380, 520, 50); g.fill();
  g.strokeStyle = 'rgba(160,170,180,0.6)'; g.lineWidth = 6; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(370, 850 + i * 22); g.lineTo(730, 850 + i * 22); g.stroke(); }
  g.fillStyle = '#E8503A'; rr(g, 300, 1300, 560, 420, 140); g.fill(); g.fillStyle = '#F4F4EE'; rr(g, 280, 1640, 620, 120, 50); g.fill(); g.fillStyle = '#C23A2A'; rr(g, 420, 1300, 260, 90, 30); g.fill();
  // the tick climbs the sock, crosses the cuff and bites the skin at ~0.75 of the board
  const c = ss(u / 0.75), tx = lerp(640, 560, c), ty = lerp(1220, 770, c), bit = ss((u - 0.75) / 0.2);
  if (bit > 0) { for (let i = 0; i < 2; i++) { const ph = fr(u * 1.4 + i / 2); g.strokeStyle = `rgba(232,48,42,${0.85 * (1 - ph) * bit})`; g.lineWidth = 12; g.beginPath(); g.arc(tx + 40, ty, 50 + 160 * ph, 0, 7); g.stroke(); } glow(g, tx + 40, ty, 120, 'rgba(255,60,50,0.9)', 0.45 * bit); }
  tick(g, tx, ty, 2.6 + 0.2 * bit, u, { ang: -PI / 2 - 0.2 + 0.1 * sin(u * 5) * (1 - bit), still: bit > 0.5 });
  g.restore(); vig(g, 0.3); grain(g, u); }

// ---------- hivesBoard: his forearm on the sheet, welts pop up ----------
export function hivesBoard(g, u, o = {}) {
  g.fillStyle = lin(g, 0, 0, 1080, 1920, [[0, '#FFD9A0'], [1, '#F29A6A']]); g.fillRect(0, 0, 1080, 1920);
  g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 14; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(-100, 200 + i * 220); g.bezierCurveTo(300, 120 + i * 220 + 40 * sin(u + i), 700, 300 + i * 220, 1200, 180 + i * 220); g.stroke(); }
  glow(g, 900, 200, 600, 'rgba(255,240,200,0.95)', 0.6);
  const k = 1 + 0.04 * u; g.save(); g.translate(540, 960); g.scale(k, k); g.rotate(-0.42 + 0.015 * sin(u * 2)); g.translate(-540, -960);
  // the arm: from the green sleeve (left edge) to the wrist (off the right edge); a twitch while it itches
  const tw = 6 * sin(u * 23) * ss(u / 0.4);
  g.fillStyle = lin(g, 0, 780, 0, 1140, [[0, SKIN_L], [0.6, SKIN], [1, SKIN_D]]); rr(g, -80, 790 + tw, 1320, 340, 170); g.fill();
  g.fillStyle = '#2E9E6A'; rr(g, -140, 740 + tw, 320, 440, 60); g.fill(); g.fillStyle = shade('#2E9E6A', -0.25); g.fillRect(150, 740 + tw, 30, 440);
  // welts pop in one after another (raised, pinkish red with a pale middle)
  for (let i = 0; i < 14; i++) { const a = ss((u - 0.06 - i * 0.06) / 0.16); if (a <= 0) continue; const x = 300 + rnd(i + 3) * 820, y = 860 + rnd(i + 17) * 200 + tw, R = (40 + 40 * rnd(i + 5)) * (0.7 + 0.3 * a) * (1 + 0.04 * sin(u * 6 + i));
    g.save(); g.translate(x, y); g.scale(1.4, 1); g.globalAlpha = a; g.fillStyle = rad(g, 0, 0, 0, R, [[0, 'rgba(236,92,96,0.95)'], [0.65, 'rgba(222,80,86,0.75)'], [1, 'rgba(222,80,86,0)']]); g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,215,205,0.45)'; g.beginPath(); g.ellipse(-0.2 * R, -0.25 * R, 0.35 * R, 0.18 * R, -0.3, 0, 7); g.fill(); g.restore(); }
  g.restore();
  // itch zig-zags around the arm
  for (let i = 0; i < 6; i++) { const ph = fr(u * 2.2 + i / 6), x = 160 + rnd(i + 30) * 760, y = 520 + rnd(i + 31) * 900, a = sin(ph * PI); if (abs(y - 960) < 230) continue;
    g.strokeStyle = `rgba(200,30,40,${0.85 * a})`; g.lineWidth = 9; g.lineJoin = 'round'; g.beginPath(); for (let j = 0; j < 5; j++) g.lineTo(x + j * 24, y + (j % 2 ? -22 : 22) - 20 * ph); g.stroke(); }
  vig(g, 0.25); grain(g, u); }

// ---------- throatBoard: looking down his throat, the airway squeezes shut ----------
export function throatBoard(g, u, o = {}) {
  const k = ss(u / 1.4), cx = 540, cy = 960;
  g.fillStyle = rad(g, cx, cy, 80, 1100, [[0, '#FF9AAE'], [0.5, '#F0607A'], [1, '#9A2440']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 7; i++) { const R = 420 + i * 120 + 30 * sin(u * 3 + i); g.strokeStyle = `rgba(255,210,220,${0.35 - 0.04 * i})`; g.lineWidth = 26; g.beginPath(); g.ellipse(cx, cy, R, R * 1.1, 0, 0, 7); g.stroke(); }
  // the swollen walls close in: a lumpy dark hole that shrinks
  const R0 = lerp(330, 70, k);
  g.fillStyle = '#E8466A'; g.beginPath(); for (let a = 0; a <= 64; a++) { const th = a / 64 * 2 * PI, r = R0 * 1.45 + 26 * sin(th * 5 + u * 3) * k; g.lineTo(cx + r * cos(th), cy + 1.15 * r * sin(th)); } g.fill();
  g.fillStyle = rad(g, cx, cy, 0, R0 * 1.2, [[0, '#120812'], [0.7, '#3A0A1E'], [1, '#7A1A34']]); g.beginPath(); for (let a = 0; a <= 64; a++) { const th = a / 64 * 2 * PI, r = R0 * (1 + 0.12 * sin(th * 3 + u * 5) * k); g.lineTo(cx + r * cos(th), cy + 1.15 * r * sin(th)); } g.fill();
  glow(g, cx, cy, 760, 'rgba(255,40,60,0.7)', 0.35 * k * (0.7 + 0.3 * sin(u * 9)));
  // air streaks rush into the hole: fast and wide at first, thin and slow at the end
  for (let i = 0; i < 10; i++) { const th = i / 10 * 2 * PI + 0.3, sp = lerp(1.6, 0.45, k), ph = fr(u * sp + rnd(i)), r = lerp(900, R0 * 1.1, ph), wd = lerp(22, 6, k);
    g.strokeStyle = `rgba(220,245,255,${0.9 * sin(ph * PI)})`; g.lineWidth = wd; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx + r * cos(th), cy + 1.15 * r * sin(th)); g.lineTo(cx + (r + 140) * cos(th), cy + 1.15 * (r + 140) * sin(th)); g.stroke(); }
  vig(g, 0.3); grain(g, u); }

// ---------- meatBoard: the tick -> a steak + a burger, the red NO stamp ----------
export function meatBoard(g, u, o = {}) {
  g.fillStyle = lin(g, 0, 0, 0, 1100, [[0, '#7FD0F0'], [1, '#CDEFFF']]); g.fillRect(0, 0, 1080, 1100);
  g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 6; for (let x = 0; x < 1080; x += 135) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1100); g.stroke(); } for (let y = 0; y < 1100; y += 135) { g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); }
  glow(g, 260, 240, 460, 'rgba(255,250,220,0.95)', 0.6);
  g.fillStyle = lin(g, 0, 1100, 0, 1920, [[0, '#E8C080'], [1, '#B8864A']]); g.fillRect(0, 1060, 1080, 860); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(0, 1060, 1080, 18);
  // the cutting board with a steak + a burger
  const s = 1 + 0.03 * u; g.save(); g.translate(600, 1380); g.scale(s, s);
  g.fillStyle = '#9A6438'; rr(g, -380, -150, 760, 330, 50); g.fill(); g.fillStyle = '#B87A48'; rr(g, -370, -160, 740, 300, 46); g.fill(); g.fillStyle = 'rgba(90,50,20,0.3)'; for (let i = 0; i < 6; i++) g.fillRect(-340, -120 + i * 44, 680, 4);
  g.fillStyle = '#B8343A'; g.beginPath(); g.ellipse(-150, -20, 190, 110, -0.15, 0, 7); g.fill(); g.fillStyle = '#F4E0D0'; g.beginPath(); g.ellipse(-210, -40, 60, 26, -0.4, 0, 7); g.fill();
  g.strokeStyle = '#6A1A1E'; g.lineWidth = 10; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-290 + i * 70, -90); g.lineTo(-230 + i * 70, 50); g.stroke(); }
  g.save(); g.translate(180, -20); g.scale(16, 16); burgerDraw(g); g.restore();
  g.restore();
  // the tick at the top left, a dotted path from it down to the meat
  const tk = ss(u / 0.5); tick(g, 210, 420, 2.4, u, { ang: 0.6 });
  g.strokeStyle = '#E8302A'; g.lineWidth = 16; g.setLineDash([26, 26]); g.lineDashOffset = -u * 120; g.beginPath(); const N = 40; for (let i = 0; i <= N * tk; i++) { const q = i / N; g.lineTo(lerp(300, 560, q) + 160 * sin(q * PI), lerp(500, 1150, q)); } g.stroke(); g.setLineDash([]);
  // the NO stamp slams on (scale in + a shake)
  const a = ss((u - 0.6) / 0.25); if (a > 0) { const sc = lerp(1.6, 1, a), sh = (1 - ss((u - 0.85) / 0.3)) * 10 * sin(u * 60); g.save(); g.translate(600 + sh, 1360); g.scale(sc, sc); g.globalAlpha = a;
    g.strokeStyle = '#E8202A'; g.lineWidth = 60; g.beginPath(); g.arc(0, 0, 400, 0, 7); g.stroke(); g.beginPath(); g.moveTo(-283, -283); g.lineTo(283, 283); g.stroke(); g.restore(); }
  vig(g, 0.25); grain(g, u); }
