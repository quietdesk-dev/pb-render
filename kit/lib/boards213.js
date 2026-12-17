// kit/lib/boards213.js (night builder B5, 2026-12-17): s213 "What If You Ate Raw Cookie Dough" boards + props. Boards: 1080x1920, u = s since the board started.
//   farmBoard    a wheat field at sunset (hills, barn, a windmill, rows of wheat in depth): green germ clusters drop out of the air onto the wheat heads,
//                the grain pours down a mill chute into a FLOUR bag in the foreground, germs riding along (the germs come from the field, in the flour)
//   kidneyBoard  his lower back, opened like an illustration (no X-ray box): skin + muscle edge, the spine, the lower ribs, the two kidneys with their blood
//                vessels; purple poison dots stream in along the arteries (o.hitAt), the kidneys darken, swell and crack, a red alarm pulse
// Props (plate px): doughBowl, eggShells, flourBag, cookieTray, dialysis (the blood-cleaning machine), calendarWall, sweat. Spec-local held props: spoonDough, cookieG.
import { INK, cl, ss, lerp, fr, rnd, grain, vig, rad, lin, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { germ, POISON, POISON_HI } from './boards201.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI, floor, abs, hypot } = Math;
// ---------- held props (rig units, like forkPasta) ----------
addProp('spoonDough', 7, 'w', { rot: -2.3, use: [5, 0], band: 2, draw(g) { g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 1.7; g.beginPath(); g.moveTo(-9, 0); g.lineTo(3, 0); g.stroke(); g.strokeStyle = '#D8DEE6'; g.lineWidth = 1.0; g.stroke();
  g.fillStyle = '#D8DEE6'; g.beginPath(); g.ellipse(5.4, 0, 2.6, 1.7, 0, 0, 7); g.fill(); g.lineWidth = 0.4; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#E8C38A'; g.beginPath(); g.arc(5.6, -0.6, 2.5, 0, 7); g.fill(); g.lineWidth = 0.4; g.stroke(); g.fillStyle = '#4A2A16'; for (const [x, y] of [[4.6, -1.4], [6.4, -0.4], [5.4, 0.6], [6.6, -1.9]]) { g.beginPath(); g.arc(x, y, 0.45, 0, 7); g.fill(); } } });
addProp('cookieG', 2.8, 'd', { rot: -PI / 2, use: [0, 0], band: 0, draw(g) { g.fillStyle = '#D9973E'; g.beginPath(); g.arc(0, 0, 6, 0, 7); g.fill(); g.lineWidth = 0.7; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#F2C070'; g.beginPath(); g.arc(-1.4, -1.4, 3, 0, 7); g.fill();
  g.fillStyle = '#4A2A16'; for (const [x, y] of [[-2, 1], [2, -2], [1.5, 2.4], [-3, -2.2], [3.4, 0.6]]) { g.beginPath(); g.arc(x, y, 0.9, 0, 7); g.fill(); } } });
// ---------- small pieces ----------
const chips = (g, n, x, y, w, h, r, seed) => { g.fillStyle = '#4A2A16'; for (let i = 0; i < n; i++) { g.beginPath(); g.arc(x + (rnd(i + seed) - 0.5) * w, y + (rnd(i + seed + 40) - 0.5) * h, r * (0.7 + 0.5 * rnd(i + seed + 9)), 0, 7); g.fill(); } };
export function doughBall(g, x, y, r, gold = 0, seed = 1) { const base = gold > 0.5 ? '#D9973E' : '#EAC890', hi = gold > 0.5 ? '#F4C474' : '#F6E0B4';
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(x + r * 0.15, y + r * 0.7, r * 1.05, r * 0.35, 0, 0, 7); g.fill();
  g.fillStyle = base; g.beginPath(); g.ellipse(x, y, r * (1 + 0.25 * gold), r * (0.85 - 0.3 * gold), 0, 0, 7); g.fill(); g.lineWidth = max(1.5, r * 0.1); g.strokeStyle = INK; g.stroke();
  g.fillStyle = hi; g.beginPath(); g.ellipse(x - r * 0.3, y - r * 0.28, r * 0.42, r * 0.26, -0.4, 0, 7); g.fill(); chips(g, 4, x, y, r * 1.2, r * 0.8, r * 0.16, seed * 7); }
// a big mixing bowl of raw cookie dough (o.level 1 = full, 0.5 = half), o.spoon (a spoon stuck in it), o.glow (a warning glow on the dough)
export function doughBowl(g, x, y, s, u, o = {}) { const W = 360 * s, H = 150 * s, lv = cl(o.level ?? 1); g.save(); g.translate(x, y);
  g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.ellipse(0, H * 1.0, W * 0.5, H * 0.22, 0, 0, 7); g.fill();
  g.fillStyle = '#3FB8C8'; g.beginPath(); g.moveTo(-W / 2, 0); g.quadraticCurveTo(-W * 0.46, H * 1.05, 0, H * 1.05); g.quadraticCurveTo(W * 0.46, H * 1.05, W / 2, 0); g.closePath(); g.fill(); g.lineWidth = 6 * s; g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(-W * 0.28, H * 0.45, W * 0.07, H * 0.3, 0.3, 0, 7); g.fill();
  g.fillStyle = '#2A8A98'; g.beginPath(); g.ellipse(0, 0, W / 2, H * 0.28, 0, 0, 7); g.fill();
  g.save(); g.beginPath(); g.ellipse(0, 0, W / 2 - 8 * s, H * 0.26, 0, 0, 7); g.clip(); const dy = (1 - lv) * H * 0.55;
  g.fillStyle = '#E8C38A'; g.beginPath(); g.ellipse(0, dy - H * 0.04 * lv, W * (0.36 + 0.1 * lv), H * 0.24, 0, 0, 7); g.fill(); g.lineWidth = 3 * s; g.strokeStyle = '#B88A50'; g.stroke();
  for (let i = 0; i < 5; i++) { const a = rnd(i + 3) * 6.28, rr = rnd(i + 5) * W * 0.25; g.fillStyle = '#F4DCA8'; g.beginPath(); g.ellipse(cos(a) * rr, dy + sin(a) * rr * 0.3 - 6 * s, 26 * s, 12 * s, 0, 0, 7); g.fill(); }
  chips(g, 14 * lv + 4, 0, dy - 4 * s, W * 0.7 * (0.6 + 0.4 * lv), H * 0.3, 6 * s, 11);
  if (o.glow) glow(g, 0, dy, W * 0.6, 'rgba(120,255,120,0.8)', 0.5 * o.glow * (0.7 + 0.3 * sin(u * 6)));
  g.restore(); g.lineWidth = 6 * s; g.strokeStyle = INK; g.beginPath(); g.ellipse(0, 0, W / 2, H * 0.28, 0, 0, 7); g.stroke();
  if (o.spoon) { g.save(); g.rotate(0.5); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 16 * s; g.beginPath(); g.moveTo(W * 0.05, -H * 0.1); g.lineTo(W * 0.05, -H * 1.3); g.stroke(); g.strokeStyle = '#D8DEE6'; g.lineWidth = 9 * s; g.stroke(); g.restore(); }
  g.restore(); }
// two cracked egg shells + a drop of white; o.warn (0-1): a red warning pulse ring + a "!"; o.cross (0-1): the warning crosses out (the eggs are NOT it)
export function eggShells(g, x, y, s, u, o = {}) { g.save(); g.translate(x, y); const half = (dx, rot, flip) => { g.save(); g.translate(dx * s, 0); g.rotate(rot); g.scale(flip, 1);
    g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(4 * s, 34 * s, 46 * s, 12 * s, 0, 0, 7); g.fill();
    g.fillStyle = '#F6EAD6'; g.beginPath(); g.moveTo(-42 * s, 0); for (let i = 0; i <= 8; i++) g.lineTo(-42 * s + i * 10.5 * s, (i % 2 ? -14 : 0) * s); g.quadraticCurveTo(44 * s, 40 * s, 0, 44 * s); g.quadraticCurveTo(-44 * s, 40 * s, -42 * s, 0); g.closePath(); g.fill(); g.lineWidth = 4 * s; g.strokeStyle = INK; g.stroke();
    g.fillStyle = '#FFF8EC'; g.beginPath(); g.ellipse(0, 4 * s, 30 * s, 9 * s, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(200,170,130,0.5)'; g.beginPath(); g.ellipse(-14 * s, 22 * s, 10 * s, 14 * s, 0.4, 0, 7); g.fill(); g.restore(); };
  half(-60, -0.25, 1); half(60, 0.3, -1);
  const w = cl(o.warn || 0); if (w > 0) { const p = 0.5 + 0.5 * sin(u * 9); glow(g, 0, 0, 260 * s, 'rgba(255,70,70,0.9)', 0.55 * w * (0.6 + 0.4 * p)); g.save(); g.globalAlpha = w; g.lineWidth = 12 * s; g.strokeStyle = '#FF3A3A'; g.beginPath(); g.arc(0, 10 * s, (150 + 10 * p) * s, 0, 7); g.stroke();
    g.fillStyle = '#FF3A3A'; g.beginPath(); g.arc(0, -170 * s, 52 * s, 0, 7); g.fill(); g.lineWidth = 6 * s; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#FFFFFF'; g.font = `900 ${74 * s}px Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('!', 0, -166 * s); g.restore(); }
  const c = cl(o.cross || 0); if (c > 0) { g.save(); g.globalAlpha = 1 - 0.6 * c; g.lineCap = 'round'; g.lineWidth = 22 * s; g.strokeStyle = INK; const L = 150 * s * c; g.beginPath(); g.moveTo(-L, -L * 0.8 + 10 * s); g.lineTo(L, L * 0.8 + 10 * s); g.stroke(); g.lineWidth = 12 * s; g.strokeStyle = '#FFFFFF'; g.stroke(); g.restore(); }
  g.restore(); }
// a paper flour bag (plate px), o.glow (0-1): a sick green glow + germ clusters crawling out of the open top
export function flourBag(g, x, y, s, u, o = {}) { const W = 210 * s, H = 300 * s; g.save(); g.translate(x, y);
  g.fillStyle = 'rgba(0,0,0,0.28)'; g.beginPath(); g.ellipse(0, 0, W * 0.62, 22 * s, 0, 0, 7); g.fill();
  const gl = cl(o.glow || 0); if (gl > 0) glow(g, 0, -H * 0.5, W * 1.6, 'rgba(110,255,110,0.9)', 0.6 * gl * (0.75 + 0.25 * sin(u * 7)));
  g.fillStyle = lin(g, -W / 2, 0, W / 2, 0, [[0, '#E9DCC0'], [0.6, '#F7EEDC'], [1, '#CDBB98']]); g.beginPath(); g.moveTo(-W / 2, 0); g.lineTo(-W * 0.46, -H); g.lineTo(-W * 0.3, -H - 26 * s); g.lineTo(W * 0.32, -H - 22 * s); g.lineTo(W * 0.46, -H); g.lineTo(W / 2, 0); g.closePath(); g.fill(); g.lineWidth = 5 * s; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#F4F4F2'; g.beginPath(); g.ellipse(0, -H - 14 * s, W * 0.36, 16 * s, 0, 0, 7); g.fill();
  g.fillStyle = '#2F7FD0'; g.fillRect(-W * 0.4, -H * 0.62, W * 0.8, H * 0.3); g.fillStyle = '#FFFFFF'; g.font = `900 ${46 * s}px Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('FLOUR', 0, -H * 0.47);
  g.strokeStyle = '#E0B040'; g.lineWidth = 6 * s; g.beginPath(); for (let i = 0; i < 3; i++) { g.moveTo(-W * 0.1 + i * 14 * s, -H * 0.2); g.lineTo(-W * 0.1 + i * 14 * s, -H * 0.08); } g.stroke();
  if (gl > 0) for (let i = 0; i < 5; i++) { const q = fr(u * 0.5 + i / 5), a = -1.2 + i * 0.6; g.globalAlpha = gl * sin(q * PI); germ(g, cos(a) * W * 0.25 * q, -H - 20 * s - q * 120 * s, (18 + 6 * rnd(i)) * s, u + i); } g.globalAlpha = 1;
  g.restore(); }
// a baking tray (plate px, 1 = 520 px wide): n dough balls (o.n, appear one by one), o.gold (0 raw -> 1 golden baked cookies), o.steam
export function cookieTray(g, x, y, s, u, o = {}) { const W = 520 * s, H = 150 * s, n = o.n ?? 6, gold = cl(o.gold || 0); g.save(); g.translate(x, y);
  g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.ellipse(0, H * 0.55, W * 0.55, H * 0.25, 0, 0, 7); g.fill();
  g.fillStyle = '#9AA4B2'; g.beginPath(); g.moveTo(-W / 2, -H / 2); g.lineTo(W / 2, -H / 2); g.lineTo(W / 2 + 20 * s, H / 2); g.lineTo(-W / 2 - 20 * s, H / 2); g.closePath(); g.fill(); g.lineWidth = 5 * s; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#C8D0DA'; g.fillRect(-W / 2 + 12 * s, -H / 2 + 8 * s, W - 24 * s, H - 22 * s); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(-W / 2 + 12 * s, -H / 2 + 8 * s, W - 24 * s, 10 * s);
  for (let i = 0; i < 6; i++) { if (i >= n) break; const cx = (-0.32 + 0.32 * (i % 3)) * W, cy = (i < 3 ? -0.16 : 0.18) * H, k = cl(n - i); doughBall(g, cx, cy, 38 * s * k, gold, i + 1); }
  const st = cl(o.steam || 0); if (st > 0) { g.lineCap = 'round'; for (let i = 0; i < 4; i++) { const ph = fr(u * 0.8 + i * 0.25), sx = (-0.3 + 0.2 * i) * W; g.strokeStyle = `rgba(255,255,255,${0.7 * st * sin(ph * PI)})`; g.lineWidth = 10 * s; g.beginPath();
    for (let k = 0; k < 7; k++) { const yy = -H * 0.4 - ph * 200 * s - k * 22 * s, xx = sx + 16 * s * sin(k * 0.9 + u * 3 + i); k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); } }
  if (gold > 0.5) glow(g, 0, 0, W * 0.6, 'rgba(255,200,110,0.7)', 0.35);
  g.restore(); }
// the blood-cleaning machine (plate px, 1 = 300 px wide, standing on its base at y): a screen with a wave, a turning pump wheel, a filter, red tubes looping out to `to` [x,y]
export function dialysis(g, x, y, s, u, to, o = {}) { const W = 300 * s, H = 620 * s, k = cl(o.flow ?? 1); g.save();
  // the tubes first (behind the machine front): out of the pump, a loop, to his arm
  const px = x - W * 0.05, py = y - H * 0.52, fx = x + W * 0.28, fy = y - H * 0.42;
  if (to) { g.lineCap = 'round'; for (const [col, dx, sag] of [['#B81E2E', 0, 1], ['#E0384A', 10 * s, 0.8]]) { g.strokeStyle = INK; g.lineWidth = 16 * s; g.beginPath(); g.moveTo(px + dx, py); g.bezierCurveTo(px - W * 0.9, py + 260 * s * sag, to[0] + 120 * s, to[1] + 220 * s * sag, to[0], to[1]); g.stroke(); g.strokeStyle = col; g.lineWidth = 9 * s; g.stroke(); }
    // the blood flowing: bright dashes moving along
    g.setLineDash([18 * s, 40 * s]); g.lineDashOffset = -u * 160 * s * k; g.strokeStyle = 'rgba(255,190,190,0.9)'; g.lineWidth = 4 * s; g.beginPath(); g.moveTo(px, py); g.bezierCurveTo(px - W * 0.9, py + 260 * s, to[0] + 120 * s, to[1] + 220 * s, to[0], to[1]); g.stroke(); g.setLineDash([]); }
  g.translate(x, y); g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.ellipse(0, 0, W * 0.62, 26 * s, 0, 0, 7); g.fill();
  g.fillStyle = lin(g, -W / 2, 0, W / 2, 0, [[0, '#E8EEF4'], [0.7, '#FFFFFF'], [1, '#C4CED8']]); g.beginPath(); g.roundRect(-W / 2, -H, W, H - 20 * s, 26 * s); g.fill(); g.lineWidth = 6 * s; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#2A6AD8'; g.fillRect(-W / 2 + 4 * s, -H * 0.18, W - 8 * s, 14 * s);
  // screen
  g.fillStyle = '#0E2440'; g.beginPath(); g.roundRect(-W * 0.38, -H * 0.94, W * 0.76, H * 0.26, 12 * s); g.fill(); g.stroke(); g.strokeStyle = '#4AFF8A'; g.lineWidth = 5 * s; g.beginPath();
  for (let i = 0; i <= 30; i++) { const xx = -W * 0.33 + i * W * 0.022, yy = -H * 0.81 + 18 * s * sin(i * 0.7 - u * 6); i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); glow(g, 0, -H * 0.81, W * 0.5, 'rgba(80,255,140,0.7)', 0.4);
  // the pump wheel (turning) + the filter (a tall cylinder, the blood darkening -> clean red)
  const wx = -W * 0.05, wy = -H * 0.52, R = 62 * s; g.fillStyle = '#D6DCE4'; g.beginPath(); g.arc(wx, wy, R, 0, 7); g.fill(); g.lineWidth = 5 * s; g.strokeStyle = INK; g.stroke();
  g.save(); g.translate(wx, wy); g.rotate(u * 5 * k); g.strokeStyle = '#B81E2E'; g.lineWidth = 12 * s; g.beginPath(); g.arc(0, 0, R * 0.72, 0.3, PI * 1.7); g.stroke(); g.fillStyle = '#5A6270'; for (let i = 0; i < 3; i++) { const a = i * 2.094; g.beginPath(); g.arc(cos(a) * R * 0.72, sin(a) * R * 0.72, 12 * s, 0, 7); g.fill(); } g.fillStyle = INK; g.beginPath(); g.arc(0, 0, 10 * s, 0, 7); g.fill(); g.restore();
  g.fillStyle = lin(g, 0, fy - y - 90 * s, 0, fy - y + 90 * s, [[0, '#7A1420'], [1, '#E0384A']]); g.beginPath(); g.roundRect(fx - x - 26 * s, fy - y - 100 * s, 52 * s, 200 * s, 20 * s); g.fill(); g.lineWidth = 5 * s; g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(fx - x - 16 * s, fy - y - 86 * s, 8 * s, 170 * s);
  // knobs + a light
  for (let i = 0; i < 3; i++) { g.fillStyle = ['#FFD24A', '#3CF06A', '#FF6A6A'][i]; g.beginPath(); g.arc(-W * 0.25 + i * W * 0.25, -H * 0.28, 13 * s, 0, 7); g.fill(); g.lineWidth = 3 * s; g.strokeStyle = INK; g.stroke(); }
  if (fr(u * 1.2) < 0.5) glow(g, W * 0.25, -H * 0.28, 50 * s, 'rgba(255,90,90,0.9)', 0.7);
  g.restore(); }
// a wall calendar (plate px, 1 = 260 px wide): 7 boxes crossed off one by one (k 0-1)
export function calendarWall(g, x, y, s, u, k) { const W = 260 * s, H = 230 * s; g.save(); g.translate(x, y); g.rotate(-0.03);
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(-W / 2 + 8 * s, -H / 2 + 10 * s, W, H); g.fillStyle = '#FFFFFF'; g.fillRect(-W / 2, -H / 2, W, H); g.lineWidth = 4 * s; g.strokeStyle = INK; g.strokeRect(-W / 2, -H / 2, W, H);
  g.fillStyle = '#E8403A'; g.fillRect(-W / 2, -H / 2, W, H * 0.26); g.strokeRect(-W / 2, -H / 2, W, H * 0.26); g.fillStyle = INK; g.beginPath(); g.arc(0, -H / 2 - 4 * s, 7 * s, 0, 7); g.fill();
  const n = floor(cl(k) * 7 + 0.001); for (let i = 0; i < 7; i++) { const cx = -W * 0.4 + (i % 4) * W * 0.27, cy = -H * 0.06 + floor(i / 4) * H * 0.34; g.strokeStyle = '#B8C0CC'; g.lineWidth = 2 * s; g.strokeRect(cx - W * 0.11, cy - H * 0.14, W * 0.22, H * 0.28);
    if (i < n) { g.strokeStyle = '#E8403A'; g.lineWidth = 7 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - W * 0.08, cy - H * 0.1); g.lineTo(cx + W * 0.08, cy + H * 0.1); g.moveTo(cx + W * 0.08, cy - H * 0.1); g.lineTo(cx - W * 0.08, cy + H * 0.1); g.stroke(); } }
  g.restore(); }
export function sweat(g, x, y, r, u, n = 2) { for (let i = 0; i < n; i++) { const q = fr(u * 0.9 + i * 0.5), xx = x + (i ? -1.15 : 1.1) * r, yy = y - 0.5 * r + q * 0.9 * r; g.fillStyle = `rgba(160,225,255,${0.95 * (1 - q)})`; g.strokeStyle = INK; g.lineWidth = 3;
  g.beginPath(); g.moveTo(xx, yy - 22); g.quadraticCurveTo(xx + 13, yy, xx, yy + 11); g.quadraticCurveTo(xx - 13, yy, xx, yy - 22); g.fill(); g.stroke(); } }
// ---------- the farm board ----------
export function farmBoard(g, u, o = {}) { const drop = ss((u - 0.15) / 0.7), pour = ss((u - 0.55) / 0.8);
  g.fillStyle = lin(g, 0, 0, 0, 1100, [[0, '#4A2A8A'], [0.45, '#E8607A'], [0.8, '#FFB45A'], [1, '#FFD98A']]); g.fillRect(0, 0, 1080, 1920);
  glow(g, 700, 760, 520, 'rgba(255,236,170,0.95)', 0.9); g.fillStyle = '#FFF2C0'; g.beginPath(); g.arc(700, 760, 110, 0, 7); g.fill();
  for (let i = 0; i < 5; i++) { const cx = fr(0.1 * i + u * 0.01) * 1300 - 110, cy = 220 + 90 * i; g.fillStyle = 'rgba(255,200,220,0.55)'; g.beginPath(); g.ellipse(cx, cy, 150, 30, 0, 0, 7); g.ellipse(cx + 80, cy - 18, 90, 26, 0, 0, 7); g.fill(); }
  // hills + a red barn + a windmill
  g.fillStyle = '#7A4A8A'; g.beginPath(); g.moveTo(0, 980); g.quadraticCurveTo(300, 840, 620, 950); g.quadraticCurveTo(860, 880, 1080, 930); g.lineTo(1080, 1100); g.lineTo(0, 1100); g.closePath(); g.fill();
  g.fillStyle = '#C8302A'; g.fillRect(140, 900, 150, 110); g.beginPath(); g.moveTo(125, 905); g.lineTo(215, 840); g.lineTo(305, 905); g.closePath(); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); g.strokeRect(140, 900, 150, 110); g.fillStyle = '#FFFFFF'; g.fillRect(195, 950, 40, 60);
  g.save(); g.translate(880, 860); g.fillStyle = '#5A3A6A'; g.fillRect(-10, 0, 20, 120); g.rotate(u * 1.5); g.fillStyle = '#F2E6F8'; for (let i = 0; i < 4; i++) { g.rotate(PI / 2); g.fillRect(-6, -80, 12, 80); } g.restore();
  // the field: rows of wheat in depth (far small, near big), swaying; germs fall on them
  for (let row = 0; row < 7; row++) { const yy = 1000 + row * row * 16 + row * 30, sc = 0.35 + row * 0.22, n = 18 - row * 2;
    g.fillStyle = shade('#E0A030', -0.25 + row * 0.04); g.fillRect(0, yy, 1080, 1920 - yy);
    for (let i = 0; i < n; i++) { const x = (i + 0.5 + 0.3 * rnd(row * 30 + i)) * 1080 / n, sw = 6 * sc * sin(u * 2.2 + i * 0.7 + row);
      g.strokeStyle = shade('#C8902A', -0.1); g.lineWidth = 3 * sc + 1; g.beginPath(); g.moveTo(x, yy + 40 * sc); g.quadraticCurveTo(x + sw, yy - 40 * sc, x + sw * 2, yy - 90 * sc); g.stroke();
      g.fillStyle = '#F2C25A'; for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + sw * 2 + (k % 2 ? 5 : -5) * sc, yy - 95 * sc - k * 12 * sc, 6 * sc, 10 * sc, k % 2 ? 0.4 : -0.4, 0, 7); g.fill(); }
      if (row > 3 && rnd(row * 50 + i) < 0.4 * drop) germ(g, x + sw * 2, yy - 130 * sc + 30 * sc * (1 - drop), 16 * sc, u + i); } }
  // germs falling out of the sky onto the field
  for (let i = 0; i < 10; i++) { const q = fr(u * 0.6 + rnd(i + 70)), x = 80 + rnd(i + 80) * 920, y = 300 + q * 900; g.globalAlpha = drop * sin(q * PI); germ(g, x, y, 22 + 10 * rnd(i), u + i); } g.globalAlpha = 1;
  // the chute: grain pours from a mill hopper (right) down into the FLOUR bag (foreground), germs riding along
  g.fillStyle = '#6A5A7A'; g.beginPath(); g.moveTo(780, 1180); g.lineTo(1080, 1120); g.lineTo(1080, 1260); g.lineTo(820, 1300); g.closePath(); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#8A7A9A'; g.beginPath(); g.moveTo(780, 1180); g.lineTo(820, 1300); g.lineTo(640, 1460); g.lineTo(590, 1390); g.closePath(); g.fill(); g.stroke();
  if (pour > 0) { for (let i = 0; i < 40; i++) { const q = fr(u * 1.4 + i / 40), x = lerp(615, 560, q) + (rnd(i) - 0.5) * 40, y = lerp(1430, 1560, q); g.globalAlpha = pour; g.fillStyle = i % 3 ? '#FFF8EA' : '#F2E6C8'; g.beginPath(); g.arc(x, y, 7 + 4 * rnd(i + 2), 0, 7); g.fill(); }
    for (let i = 0; i < 3; i++) { const q = fr(u * 0.9 + i / 3); germ(g, lerp(820, 560, q), lerp(1260, 1580, q) - 40 * sin(q * PI), 24, u + i); } g.globalAlpha = 1; }
  flourBag(g, 540, 1900, 2.0, u, { glow: pour });
  vig(g, 0.45, 600, 1300, 540, 1000); grain(g, u); }
// ---------- the kidney board: his lower back, drawn open like a textbook illustration ----------
export function kidneyBoard(g, u, o = {}) { const hit = o.hitAt ?? 0.6, flow = ss((u - 0.1) / 0.5), hurt = ss((u - hit) / 1.0), CX = 540, CY = 980, skin = o.skin || '#8A5A3A', shirt = o.shirt || '#F2B233';
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#1A1446'], [1, '#2E0E3A']]); g.fillRect(0, 0, 1080, 1920); glow(g, CX, CY, 900, 'rgba(255,120,160,0.35)', 0.8);
  // his back from behind: the back of his head (curly hair), the neck, the tee pulled up to the shoulder blades, the arms at his sides, the lower back opened in a soft oval
  g.fillStyle = skin; g.beginPath(); g.moveTo(130, 520); g.quadraticCurveTo(540, 440, 950, 520); g.quadraticCurveTo(1000, 1100, 930, 1900); g.lineTo(150, 1900); g.quadraticCurveTo(80, 1100, 130, 520); g.closePath(); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.fillStyle = lin(g, 130, 0, 950, 0, [[0, 'rgba(0,0,0,0.28)'], [0.45, 'rgba(255,255,255,0.08)'], [1, 'rgba(0,0,0,0.3)']]); g.fill();
  for (const sd of [-1, 1]) { g.fillStyle = shade(skin, -0.12); g.beginPath(); g.ellipse(540 + sd * 470, 1150, 80, 560, sd * 0.05, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); }
  g.fillStyle = skin; g.fillRect(470, 180, 140, 170); g.strokeRect(470, 180, 140, 170);
  g.fillStyle = shirt; g.beginPath(); g.moveTo(60, 420); g.quadraticCurveTo(540, 260, 1020, 420); g.lineTo(1000, 640); g.quadraticCurveTo(540, 700, 80, 640); g.closePath(); g.fill(); g.lineWidth = 9; g.stroke(); g.fillStyle = 'rgba(0,0,0,0.15)'; g.fillRect(80, 600, 920, 34);
  g.fillStyle = shade(skin, -0.1); g.beginPath(); g.arc(540, 150, 165, 0, 7); g.fill(); g.lineWidth = 9; g.stroke();
  g.fillStyle = '#1A1210'; for (let i = 0; i < 26; i++) { const a = PI * 1.05 + (i / 25) * PI * 0.9 + (i % 2) * 0.03, rr = 150 + (i % 3) * 12; g.beginPath(); g.arc(540 + cos(a) * rr * 0.9, 150 + sin(a) * rr * 0.75 + 40, 44, 0, 7); g.fill(); } g.beginPath(); g.ellipse(540, 120, 160, 110, 0, 0, 7); g.fill();
  g.save(); g.translate(540, 1190); g.scale(0.9, 0.9); g.translate(-540, -980);
  g.save(); g.beginPath(); g.ellipse(CX, CY + 40, 330, 520, 0, 0, 7); g.fillStyle = '#7A1A2A'; g.fill(); g.lineWidth = 26; g.strokeStyle = '#C8404A'; g.stroke(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.clip();
  g.fillStyle = rad(g, CX, CY, 40, 560, [[0, '#B83A4A'], [1, '#4A0E1E']]); g.fillRect(0, 0, 1080, 1920);
  // the lower ribs
  g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const y = 560 + i * 85; for (const sd of [-1, 1]) { g.strokeStyle = INK; g.lineWidth = 34; g.beginPath(); g.moveTo(CX + sd * 40, y); g.quadraticCurveTo(CX + sd * 260, y - 40 + i * 10, CX + sd * (330 - i * 30), y + 120); g.stroke(); g.strokeStyle = '#F4EADA'; g.lineWidth = 22; g.stroke(); } }
  // the spine
  for (let i = 0; i < 11; i++) { const y = 470 + i * 100; g.fillStyle = '#F4EADA'; g.beginPath(); g.roundRect(CX - 46, y, 92, 70, 18); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#D8C8B0'; g.beginPath(); g.ellipse(CX, y + 35, 22, 14, 0, 0, 7); g.fill(); }
  // the big blood vessels beside the spine + the branches into each kidney
  const kid = [[CX - 205, CY + 30, -0.18], [CX + 205, CY + 10, 0.18]], vx = CX + 70;
  g.strokeStyle = INK; g.lineWidth = 34; g.beginPath(); g.moveTo(vx, 380); g.lineTo(vx, 1560); g.stroke(); g.strokeStyle = '#E8384A'; g.lineWidth = 24; g.stroke();
  for (const [kx, ky] of kid) { g.strokeStyle = INK; g.lineWidth = 22; g.beginPath(); g.moveTo(vx, ky - 10); g.quadraticCurveTo((vx + kx) / 2, ky - 60, kx + (kx < CX ? 70 : -70), ky - 10); g.stroke(); g.strokeStyle = '#E8384A'; g.lineWidth = 14; g.stroke(); }
  // the kidneys: beans, dark red-brown; hurt = darker, swollen, cracks, a red pulse
  for (const [kx, ky, rot] of kid) { const sw = 1 + 0.1 * hurt + 0.07 * (0.3 + hurt) * sin(u * 9), dk = hurt; g.save(); g.translate(kx, ky); g.rotate(rot); g.scale(sw * (kx < CX ? 1 : -1), sw);
    g.fillStyle = `rgb(${lerp(196, 92, dk) | 0},${lerp(74, 34, dk) | 0},${lerp(70, 70, dk) | 0})`; g.beginPath(); g.moveTo(0, -165); g.bezierCurveTo(130, -170, 140, 170, 0, 165); g.bezierCurveTo(-60, 160, -70, 60, -30, 30); g.bezierCurveTo(-55, 0, -55, -10, -30, -30); g.bezierCurveTo(-70, -60, -60, -160, 0, -165); g.closePath(); g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
    g.fillStyle = 'rgba(255,220,200,0.35)'; g.beginPath(); g.ellipse(40, -70, 26, 60, 0.2, 0, 7); g.fill();
    if (hurt > 0.3) { g.strokeStyle = `rgba(255,220,140,${hurt})`; g.lineWidth = 5; g.beginPath(); g.moveTo(60, -80); g.lineTo(30, -30); g.lineTo(55, 10); g.lineTo(20, 70); g.moveTo(80, 40); g.lineTo(50, 90); g.stroke(); }
    g.restore(); glow(g, kx, ky, 260, hurt > 0.2 ? 'rgba(255,40,40,0.9)' : 'rgba(255,150,120,0.5)', 0.25 + 0.45 * hurt * (0.5 + 0.5 * sin(u * 8))); }
  // the poison: purple dots ride down the big vessel and into both kidneys, then cling
  for (let i = 0; i < 40; i++) { const side = i % 2, [kx, ky] = kid[side], q = fr(u * 0.8 + i / 40), a = ss(q / 0.55), b = ss((q - 0.55) / 0.45), x = q < 0.55 ? vx + (rnd(i) - 0.5) * 10 : lerp(vx, kx + (rnd(i + 4) - 0.5) * 120, b), y = q < 0.55 ? lerp(380, ky - 10, a) : lerp(ky - 10, ky + (rnd(i + 8) - 0.5) * 220, b);
    g.globalAlpha = flow * (q < 0.08 ? q / 0.08 : 1); glow(g, x, y, 44, 'rgba(176,77,255,0.9)', 0.6); g.fillStyle = POISON; g.beginPath(); g.arc(x, y, 21, 0, 7); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); g.fillStyle = POISON_HI; g.beginPath(); g.arc(x - 4, y - 4, 5, 0, 7); g.fill(); }
  g.globalAlpha = 1; g.restore(); g.restore();
  if (hurt > 0.1) { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(160,20,40,${0.18 * hurt * (0.5 + 0.5 * sin(u * 8))})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  vig(g, 0.5, 520, 1250, 540, 980); grain(g, u); }
