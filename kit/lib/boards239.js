// kit/lib/boards239.js (W2m 12-18): s239 "What If You Ignored a Stomachache" boards + props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s239-ignored-stomachache\facts.md, NIDDK): the pain starts near the belly button, moves lower right; the appendix swells; it can burst and the
// infection (peritonitis) spreads through the belly. No numbers on screen (facts.md has none).
//   buttonBoard    close on his belly (green tee), his hand presses beside the belly button, a red ache pulses there (a living-room glow behind)
//   appendixBoard  inside his belly (a warm pink world): the colon loop, the appendix hangs off its lower end (his right = screen left) and SWELLS, throbbing
//   spreadBoard    the same world after the burst: the torn appendix, a red-green infection haze spreading through the whole belly
// Props (plate px): balloonOnTank (a red balloon on the helium-tank nozzle, stretching to the brink), wrapperDraw / thermDraw (held props, prop units),
//   painGlow (a red ache on his body), saveBubble (his speech bubble: a little game screen + SAVED?)
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
export { sweatDrops } from './boards204.js';
const { sin, cos, max, min, PI, abs } = Math;
const blob = (g, pts) => { g.beginPath(); const n = pts.length; for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (i === 0) g.moveTo(m[0], m[1]); else g.quadraticCurveTo(a[0], a[1], m[0], m[1]); } const a = pts[0], b = pts[1]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); g.closePath(); };
const tube = (g, P, w, col, edge = INK) => { g.lineCap = 'round'; g.lineJoin = 'round'; for (const [ww, c] of [[w + 16, edge], [w, col], [w * 0.38, shade(col, 0.28)]]) { g.strokeStyle = c; g.lineWidth = ww; g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); } };
const loopPts = (cx, cy, u) => { const P = []; for (let i = 0; i <= 40; i++) { const a = PI * 0.72 + i / 40 * PI * 1.56; P.push([cx + 330 * cos(a) + 6 * sin(u * 3 + i), cy + 300 * sin(a) * 0.95]); } return P; };

// the belly world: warm pink walls, soft folds, floating cells
function bellyWorld(g, u, hot = 0) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#F07A8A'], [0.55, '#C84A6A'], [1, '#7A1E48']]); g.fillRect(0, 0, 1080, 1920);
  g.strokeStyle = 'rgba(255,200,210,0.22)'; g.lineWidth = 14; for (let i = 0; i < 16; i++) { const y = 60 + i * 122; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(320, y + 50 * sin(i + u), 760, y - 40, 1080, y + 30 * sin(i * 2)); g.stroke(); }
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(255,${200 - 120 * hot},${210 - 120 * hot},${0.18 + 0.18 * rnd(i)})`; g.beginPath(); g.arc(rnd(i + 3) * 1080, fr(rnd(i) - u * 0.05) * 1920, 8 + 10 * rnd(i + 1), 0, 7); g.fill(); }
  glow(g, 540, 900, 760, 'rgba(255,170,180,0.45)', 0.5);
}
// the colon loop with the appendix at its lower-left end; sw = swell 0..1, torn = after the burst
function gut(g, u, sw, torn = 0) {
  const cx = 560, cy = 900, P = loopPts(cx, cy, u), end = P[P.length - 1], st = P[0];
  tube(g, P, 150, '#F3B07A');
  for (let i = 3; i < P.length - 2; i += 4) { const [x, y] = P[i]; g.strokeStyle = 'rgba(120,50,30,0.35)'; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 60, 0, PI * 2 * 0.25); g.stroke(); }
  // the small intestine coils inside the loop (soft, behind the appendix)
  for (let i = 0; i < 5; i++) { const y = 760 + i * 70; tube(g, [[380, y], [470, y + 30 * sin(u * 2 + i)], [580, y - 20], [700, y + 25]], 54, '#F7C79A', 'rgba(18,14,24,0.6)'); }
  // the appendix: hangs from the bottom of the first (screen-left) end of the loop = his lower right
  const base = [st[0] + 10, st[1] + 40], th = 0.5 + 0.5 * sin(u * 9), len = 150 + 50 * sw, wid = 34 + 120 * sw + 10 * sw * th;
  g.save(); g.translate(base[0], base[1]); g.rotate(0.25);
  if (!torn) { g.fillStyle = INK; g.beginPath(); g.ellipse(0, len * 0.55, wid * 0.62 + 8, len * 0.58 + 8, 0, 0, 7); g.fill();
    g.fillStyle = lin(g, 0, 0, 0, len, [[0, '#F0A070'], [1, sw > 0.4 ? '#E0303A' : '#E86A50']]); g.beginPath(); g.ellipse(0, len * 0.55, wid * 0.62, len * 0.58, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.45)'; g.beginPath(); g.ellipse(-wid * 0.22, len * 0.35, wid * 0.12, len * 0.16, -0.2, 0, 7); g.fill();
    if (sw > 0.3) glow(g, 0, len * 0.55, 160 + 120 * sw, 'rgba(255,40,30,0.9)', 0.35 + 0.35 * th * sw); }
  else { g.fillStyle = INK; g.beginPath(); g.ellipse(0, len * 0.3, 70, 90, 0, 0, 7); g.fill(); g.fillStyle = '#B8263A'; g.beginPath(); g.ellipse(0, len * 0.3, 60, 80, 0, 0, 7); g.fill();
    g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); for (let j = 0; j < 7; j++) g.lineTo(-50 + j * 17, len * 0.55 + (j % 2 ? 18 : -10)); g.stroke(); }
  g.restore(); return { base, len, wid };
}
// ---------- buttonBoard: close on his belly in the green tee, his hand presses beside the belly button, a red ache pulses ----------
export function buttonBoard(g, u, o = {}) {
  const top = o.top || '#3FA34D', skin = o.skin || '#C98A5E', pr = 0.5 + 0.5 * sin(u * 8), push = ss(u / 0.3);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A1E5A'], [1, '#120C30']]); g.fillRect(0, 0, 1080, 1920); glow(g, 900, 300, 700, 'rgba(90,160,255,0.55)', 0.6);   // the TV glow
  // the torso (tee) fills the frame: shoulders at the top, the waistband at the bottom
  g.fillStyle = INK; g.beginPath(); g.roundRect(90, 180, 900, 1700, 240); g.fill(); g.fillStyle = lin(g, 0, 0, 1080, 0, [[0, shade(top, -0.18)], [0.5, top], [1, shade(top, -0.25)]]); g.beginPath(); g.roundRect(104, 194, 872, 1672, 230); g.fill();
  g.strokeStyle = 'rgba(0,0,0,0.18)'; g.lineWidth = 10; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(200 + i * 160, 300); g.quadraticCurveTo(240 + i * 160, 900, 210 + i * 150, 1700); g.stroke(); }
  g.fillStyle = '#2A2E5A'; g.fillRect(104, 1640, 872, 226);   // the jeans waistband
  const B = [540, 1150]; glow(g, B[0], B[1], 260 + 60 * pr, 'rgba(255,30,30,0.95)', 0.55 + 0.35 * pr);
  g.strokeStyle = `rgba(255,60,50,${0.5 + 0.4 * pr})`; g.lineWidth = 12; for (let i = 0; i < 3; i++) { const r = 90 + fr(u * 1.4 + i / 3) * 260; g.globalAlpha = 1 - fr(u * 1.4 + i / 3); g.beginPath(); g.arc(B[0], B[1], r, 0, 7); g.stroke(); } g.globalAlpha = 1;
  g.fillStyle = shade(top, -0.4); g.beginPath(); g.ellipse(B[0], B[1], 22, 14, 0, 0, 7); g.fill();   // the dimple in the tee
  // his hand (from the screen-right side, his left arm) presses beside it
  const hx = lerp(860, 720, push) + 6 * sin(u * 6), hy = 1180;
  g.fillStyle = INK; g.beginPath(); g.roundRect(hx, hy - 140, 420, 200, 90); g.fill(); g.fillStyle = shade(top, -0.1); g.beginPath(); g.roundRect(hx + 160, hy - 128, 260, 176, 80); g.fill();
  g.fillStyle = INK; g.beginPath(); g.ellipse(hx + 70, hy - 40, 120, 98, -0.1, 0, 7); g.fill(); g.fillStyle = skin; g.beginPath(); g.ellipse(hx + 70, hy - 40, 108, 86, -0.1, 0, 7); g.fill();
  for (let i = 0; i < 4; i++) { g.fillStyle = INK; g.beginPath(); g.ellipse(hx - 30, hy - 110 + i * 48, 50, 26, 0, 0, 7); g.fill(); g.fillStyle = skin; g.beginPath(); g.ellipse(hx - 30, hy - 110 + i * 48, 42, 19, 0, 0, 7); g.fill(); }
  grain(g, u); vig(g, 0.35);
}
// ---------- appendixBoard: inside his belly, the appendix swells like a balloon, throbbing ----------
export function appendixBoard(g, u, o = {}) {
  const sw = ss((u - 0.15) / 1.5); bellyWorld(g, u, 0.3 * sw); const A = gut(g, u, sw);
  const lab = ss((u - 0.25) / 0.3); if (lab > 0) { g.save(); g.globalAlpha = lab; const x = 300, y = 1500; g.fillStyle = INK; g.beginPath(); g.roundRect(x - 230, y - 62, 460, 124, 30); g.fill(); g.fillStyle = '#FFE14A'; g.beginPath(); g.roundRect(x - 220, y - 52, 440, 104, 24); g.fill();
    fitText(g, 'APPENDIX', x, y, 400, 80, { col: INK }); g.strokeStyle = '#FFE14A'; g.lineWidth = 10; g.beginPath(); g.moveTo(x + 40, y - 62); g.lineTo(A.base[0] + 20, A.base[1] + A.len * 0.75); g.stroke(); g.restore(); }
  grain(g, u); vig(g, 0.3);
}
// ---------- spreadBoard: after the burst, the infection haze spreads through the whole belly ----------
export function spreadBoard(g, u, o = {}) {
  const sp = ss((u - 0.1) / 1.8); bellyWorld(g, u, 0.6 + 0.4 * sp); const A = gut(g, u, 1, 1);
  const o0 = [A.base[0] + 40, A.base[1] + 80];
  for (let i = 0; i < 26; i++) { const a = rnd(i) * 7, d = sp * (200 + 650 * rnd(i + 5)), x = o0[0] + d * cos(a) * 1.2, y = o0[1] + d * sin(a) * 0.9 - 150 * sp * rnd(i + 2);
    glow(g, x, y, 120 + 160 * sp * rnd(i + 7), i % 3 ? 'rgba(230,30,40,0.9)' : 'rgba(150,200,60,0.85)', 0.25 + 0.35 * sp); }
  for (let i = 0; i < 40; i++) { const a = rnd(i + 11) * 7, d = sp * 700 * fr(rnd(i) + u * 0.4), x = o0[0] + d * cos(a), y = o0[1] + d * sin(a) * 0.8; g.fillStyle = i % 2 ? '#7FBF3A' : '#E0303A'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 12 + 6 * rnd(i), 0, 7); g.fill(); g.stroke(); }
  const lab = ss((u - 0.5) / 0.3); if (lab > 0) { g.save(); g.globalAlpha = lab; const x = 540, y = 330; g.fillStyle = INK; g.beginPath(); g.roundRect(x - 290, y - 66, 580, 132, 32); g.fill(); g.fillStyle = '#E0303A'; g.beginPath(); g.roundRect(x - 280, y - 56, 560, 112, 26); g.fill();
    fitText(g, 'INFECTION', x, y, 510, 84, { col: '#FFFFFF' }); g.restore(); }
  grain(g, u); vig(g, 0.35);
}
// ---------- balloonOnTank: a red balloon on the tank nozzle stretches to the brink (x, y = the tank top centre, s = px per prop unit) ----------
export function balloonOnTank(g, x, y, s, u) {
  const k = ss(u / 1.5), wob = sin(u * 22) * (0.02 + 0.05 * k), R = s * (16 + 30 * k);
  g.fillStyle = INK; g.fillRect(x - 3.2 * s, y - 9 * s, 6.4 * s, 10 * s); g.fillStyle = '#B8BEC8'; g.fillRect(x - 2.2 * s, y - 8 * s, 4.4 * s, 9 * s);   // the brass-grey valve stem on the tank
  const ny = y - 9 * s; g.fillStyle = INK; g.beginPath(); g.moveTo(x - 3 * s, ny); g.lineTo(x + 3 * s, ny); g.lineTo(x + 1.6 * s, ny - 5 * s); g.lineTo(x - 1.6 * s, ny - 5 * s); g.closePath(); g.fill();
  const cy = ny - 4 * s - R * 1.08; g.save(); g.translate(x, cy); g.scale(1 + wob, 1 - wob);
  g.fillStyle = INK; g.beginPath(); g.ellipse(0, 0, R * 0.92 + 6, R * 1.08 + 6, 0, 0, 7); g.fill();
  g.fillStyle = lin(g, -R, -R, R, R, [[0, '#FF6A6A'], [0.5, '#E8202E'], [1, '#9A0E1E']]); g.beginPath(); g.ellipse(0, 0, R * 0.92, R * 1.08, 0, 0, 7); g.fill();
  g.fillStyle = `rgba(255,255,255,${0.55 - 0.2 * k})`; g.beginPath(); g.ellipse(-R * 0.35, -R * 0.45, R * 0.18, R * 0.3, -0.5, 0, 7); g.fill();
  if (k > 0.7) { g.strokeStyle = `rgba(255,255,255,${(k - 0.7) * 2})`; g.lineWidth = 3; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(R * 0.2 * i - 20, -R * 0.9); g.lineTo(R * 0.2 * i - 10, -R * 0.6); g.stroke(); } }
  g.restore(); g.fillStyle = INK; g.beginPath(); g.moveTo(x - 2 * s, ny - 4 * s); g.lineTo(x + 2 * s, ny - 4 * s); g.lineTo(x, ny - 4 * s - R * 0.1); g.closePath(); g.fill();
  return [x - R, cy - R * 1.15, x + R, ny + 10 * s];
}
// ---------- held props (prop units, drawn around the grip) ----------
export function wrapperDraw(g) {   // a crumpled foil burrito wrapper with a red-orange paper band
  g.fillStyle = INK; g.beginPath(); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, r = 6.4 + 1.6 * rnd(i); g.lineTo(r * cos(a), r * sin(a) * 0.8); } g.closePath(); g.fill();
  g.fillStyle = '#D8DCE4'; g.beginPath(); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, r = 5.4 + 1.4 * rnd(i); g.lineTo(r * cos(a), r * sin(a) * 0.8); } g.closePath(); g.fill();
  g.strokeStyle = '#9AA0AC'; g.lineWidth = 0.5; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-4 + 2 * i, -3); g.lineTo(-3 + 2 * i, 3); g.stroke(); }
  g.fillStyle = '#E8602A'; g.fillRect(-5, -1.2, 10, 2.4);
}
export function thermDraw(g) {   // a glass thermometer: the red line climbs into the red zone (no numbers)
  g.fillStyle = INK; g.beginPath(); g.roundRect(-1.6, -9, 3.2, 16, 1.6); g.fill(); g.beginPath(); g.arc(0, 8, 2.4, 0, 7); g.fill();
  g.fillStyle = '#EAF4FF'; g.beginPath(); g.roundRect(-1, -8.4, 2, 15, 1); g.fill(); g.fillStyle = '#E8202E'; g.beginPath(); g.arc(0, 8, 1.8, 0, 7); g.fill(); g.fillRect(-0.5, -6.5, 1, 14);
  g.fillStyle = 'rgba(232,32,46,0.35)'; g.fillRect(-1, -8.4, 2, 4);
}
// ---------- painGlow: a red ache on his body (plate px) ----------
export function painGlow(g, x, y, r, u, a = 1) { const pr = 0.5 + 0.5 * sin(u * 8); glow(g, x, y, r * (1.6 + 0.3 * pr), 'rgba(255,20,20,0.95)', a * (0.5 + 0.35 * pr)); }
// ---------- saveBubble: his speech bubble (plate px): a little game screen + SAVED? (k = pop-in 0..1) ----------
export function saveBubble(g, x, y, W, k, u) {
  if (k <= 0) return; const s = 0.6 + 0.4 * k, H = W * 0.62; g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha = cl(k * 2);
  g.fillStyle = INK; g.beginPath(); g.roundRect(-W / 2 - 8, -H / 2 - 8, W + 16, H + 16, 40); g.fill(); g.beginPath(); g.moveTo(-W * 0.25, H / 2); g.lineTo(-W * 0.42, H / 2 + 70); g.lineTo(-W * 0.08, H / 2); g.fill();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-W / 2, -H / 2, W, H, 34); g.fill();
  const sx = -W * 0.4, sy = -H * 0.36, sw = W * 0.8, sh = H * 0.44; g.fillStyle = INK; g.fillRect(sx - 5, sy - 5, sw + 10, sh + 10);
  g.fillStyle = lin(g, 0, sy, 0, sy + sh, [[0, '#4FA8FF'], [1, '#2A50C8']]); g.fillRect(sx, sy, sw, sh); g.fillStyle = '#3FD86A'; g.fillRect(sx, sy + sh * 0.72, sw, sh * 0.28);
  g.fillStyle = '#FFE14A'; g.beginPath(); g.arc(sx + sw * (0.3 + 0.1 * sin(u * 4)), sy + sh * 0.55, sh * 0.15, 0, 7); g.fill();
  fitText(g, 'SAVED?', 0, H * 0.26, W * 0.8, H * 0.3, { col: INK });
  g.restore();
}
