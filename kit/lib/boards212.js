// kit/lib/boards212.js (B4, 2026-12-17): the s212 "wasabi broken heart" boards + props. Boards: 1080x1920, u = s since the board started (negative = opening in a portal).
// Numbers: none on screen (facts.md has no number shown). The bride's white dress is NEVER drawn here: her coral jacket / plum top only.
//   avocadoBoard  what she thinks it is: a sunlit cutting board, a halved avocado + a terracotta bowl of guacamole (an AVOCADO pick flag), a spoon dips in + lifts a heap.
//   chestBoard    inside her chest (her coral jacket lapels at the edges): ribs + spine + the heart in context; an iron weight drops onto the heart and crushes it.
//   echoBoard     a bright ultrasound cart in a mint room: the colorized echo fan, the heart's bottom chamber balloons out; a red party balloon ghosts over it.
// Props (plate px / unit quads): wasabiBowl, sushiPlate, vase, monitorHeart (unit quad), miniEcho (unit quad), filmHeart (unit quad), calendar, steam, tears, veil, banner, probe.
import { INK, cl, ss, lerp, fr, rnd, grain, vig, rad, lin, anatomicalHeart } from './boards.js';
import { glow } from '../wide/v3cplates.js';
const { sin, cos, max, min, PI, abs } = Math;
const T = (g, s, x, y, px, col = '#FFFFFF', o = {}) => { g.save(); g.font = `900 ${px}px "Arial Black", Arial`; g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; if (o.stroke) { g.lineWidth = o.stroke; g.strokeStyle = INK; g.lineJoin = 'round'; g.strokeText(s, x, y); } g.fillStyle = col; g.fillText(s, x, y); g.restore(); };
const ink = (g, lw) => { g.lineWidth = lw; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(); };
const star = (g, x, y, r, a) => { g.save(); g.globalAlpha *= a; g.fillStyle = '#FFFBE0'; g.beginPath(); for (let i = 0; i < 8; i++) { const rr = i % 2 ? r * 0.25 : r, q = i * PI / 4; g.lineTo(x + cos(q) * rr, y + sin(q) * rr); } g.closePath(); g.fill(); g.restore(); };

// ---------- props ----------
// the green heap (wasabi / guac) as a lumpy mound, centred on (0,0), width w
function mound(g, w, h, col = '#7CC63A', dk = '#4E9A22', lt = '#B8EE6A') { g.fillStyle = col; g.beginPath(); g.moveTo(-w / 2, 0); for (let i = 0; i <= 8; i++) { const x = -w / 2 + (i / 8) * w, y = -h * sin((i / 8) * PI) - h * 0.12 * sin(i * 2.3); g.lineTo(x, y); } g.closePath(); g.fill(); ink(g, max(1.5, w * 0.025));
  g.fillStyle = dk; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(-w * 0.3 + i * w * 0.15, -h * (0.25 + 0.3 * rnd(i)), w * 0.05, h * 0.06, 0, 0, 7); g.fill(); } g.fillStyle = lt; g.beginPath(); g.ellipse(-w * 0.12, -h * 0.72, w * 0.16, h * 0.12, -0.2, 0, 7); g.fill(); }
export function wasabiBowl(g, x, y, s, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); glow(g, 0, -30, 160, 'rgba(160,255,110,0.6)', 0.35 + 0.05 * sin(t * 3));
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(0, 52, 120, 18, 0, 0, 7); g.fill();
  g.fillStyle = lin(g, -110, 0, 110, 0, [[0, '#2A2A3A'], [0.5, '#4A4A62'], [1, '#22222E']]); g.beginPath(); g.moveTo(-112, -6); g.quadraticCurveTo(-100, 52, 0, 54); g.quadraticCurveTo(100, 52, 112, -6); g.closePath(); g.fill(); ink(g, 5);
  g.fillStyle = '#D8302A'; g.fillRect(-100, 10, 200, 8); g.save(); g.translate(0, -2); mound(g, 200, 70); g.restore(); g.restore(); }
export function sushiPlate(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = 'rgba(0,0,0,0.22)'; g.beginPath(); g.ellipse(0, 26, 190, 22, 0, 0, 7); g.fill();
  g.fillStyle = '#2E6AD8'; g.beginPath(); g.ellipse(0, 10, 190, 34, 0, 0, 7); g.fill(); ink(g, 5); g.fillStyle = '#5A92F0'; g.beginPath(); g.ellipse(0, 4, 160, 22, 0, 0, 7); g.fill();
  for (let i = 0; i < 5; i++) { const xx = -120 + i * 60; g.fillStyle = '#F4F0E6'; g.beginPath(); g.roundRect(xx - 24, -34, 48, 38, 10); g.fill(); ink(g, 3.5); g.fillStyle = i % 2 ? '#FF7A4A' : '#F25A5A'; g.beginPath(); g.roundRect(xx - 27, -46, 54, 20, 9); g.fill(); ink(g, 3.5);
    g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 3; g.beginPath(); g.moveTo(xx - 16, -42); g.lineTo(xx + 14, -32); g.stroke(); } g.restore(); }
export function vase(g, x, y, s, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = '#3A8A3A'; g.lineWidth = 6; for (const a of [-0.5, -0.15, 0.2, 0.5]) { g.beginPath(); g.moveTo(0, -60); g.quadraticCurveTo(a * 60, -120, a * 130, -170 + 6 * sin(t * 1.5 + a)); g.stroke(); }
  for (const [a, c] of [[-0.5, '#FF5A8A'], [-0.15, '#FFD23A'], [0.2, '#FF8A3A'], [0.5, '#C85AF0']]) { const px = a * 130, py = -170 + 6 * sin(t * 1.5 + a); g.fillStyle = c; for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(px + cos(k * 1.05) * 18, py + sin(k * 1.05) * 18, 14, 0, 7); g.fill(); } g.fillStyle = '#FFF0A0'; g.beginPath(); g.arc(px, py, 10, 0, 7); g.fill(); }
  g.fillStyle = lin(g, -40, 0, 40, 0, [[0, '#2AA8C8'], [1, '#1A6A9A']]); g.beginPath(); g.moveTo(-34, -66); g.quadraticCurveTo(-56, 0, -30, 30); g.lineTo(30, 30); g.quadraticCurveTo(56, 0, 34, -66); g.closePath(); g.fill(); ink(g, 5); g.restore(); }
// steam puffs rising from beside a head (never over the face): hx, hy, r = rig head radius
export function steam(g, hx, hy, r, t, a = 1) { g.save(); for (let i = 0; i < 6; i++) { const q = fr(t * 0.9 + i / 6), side = i % 2 ? -1 : 1, x = hx + side * (1.15 + 0.35 * q) * r + 0.12 * r * sin(t * 4 + i), y = hy - (0.55 + 1.6 * q) * r, rr = r * (0.18 + 0.32 * q);
  g.globalAlpha = a * 0.85 * (1 - q) * cl(q / 0.15); g.fillStyle = '#F4F8FF'; g.beginPath(); g.arc(x, y, rr, 0, 7); g.arc(x + rr * 0.6, y + rr * 0.2, rr * 0.7, 0, 7); g.fill(); } g.restore(); }
// tear streams down both cheeks + falling drops (TOPS: drawn on a real-look face with rh = the drawn head radius)
export function tears(g, hx, hy, rh, t, k = 1, f = 1) { if (k <= 0) return; g.save(); g.globalAlpha = k; g.lineCap = 'round'; for (const sd of [-1, 1]) { const x0 = hx + sd * 0.36 * rh + f * 0.05 * rh, y0 = hy + 0.08 * rh, y1 = hy + 0.62 * rh;
  g.strokeStyle = 'rgba(120,200,255,0.95)'; g.lineWidth = 0.13 * rh; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + sd * 0.06 * rh, (y0 + y1) / 2, x0 + sd * 0.03 * rh, y1); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 0.04 * rh; g.stroke();
  for (let i = 0; i < 2; i++) { const q = fr(t * 1.3 + i * 0.5 + (sd > 0 ? 0.25 : 0)), x = x0 + sd * 0.04 * rh, y = y1 + q * 0.9 * rh; g.globalAlpha = k * (1 - q); g.fillStyle = '#8AD2FF'; g.strokeStyle = INK; g.lineWidth = 0.025 * rh; g.beginPath(); g.moveTo(x, y - 0.12 * rh); g.quadraticCurveTo(x + 0.07 * rh, y, x, y + 0.06 * rh); g.quadraticCurveTo(x - 0.07 * rh, y, x, y - 0.12 * rh); g.fill(); g.stroke(); g.globalAlpha = k; } } g.restore(); }
// the ultrasound probe resting on the blanket over her chest (cable off to the left)
export function probe(g, x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.5 + 0.06 * sin(t * 3)); g.strokeStyle = '#2A2E3A'; g.lineWidth = 9; g.beginPath(); g.moveTo(-10, -60); g.bezierCurveTo(-60, -160, -200, -120, -260, -220); g.stroke();
  g.fillStyle = lin(g, -40, 0, 40, 0, [[0, '#DDE6EE'], [1, '#9AA8B8']]); g.beginPath(); g.roundRect(-34, -70, 68, 110, 22); g.fill(); ink(g, 5); g.fillStyle = '#3FA8F0'; g.beginPath(); g.roundRect(-38, 30, 76, 22, 8); g.fill(); ink(g, 4); g.restore();
  glow(g, x, y + 40 * s, 120 * s, 'rgba(120,220,255,0.7)', 0.4 + 0.2 * sin(t * 6)); }
// unit-quad screens (onQuad): the ER monitor with a heart icon that cracks (k 0..1)
export function monitorHeart(g, t, k = 0) { g.fillStyle = '#062A1A'; g.fillRect(0, 0, 1, 1); g.save(); g.lineWidth = 0.025; g.strokeStyle = '#3CF08A'; g.beginPath(); for (let i = 0; i <= 60; i++) { const x = i / 60, ph = fr(x * 2 - t * 0.9), y = 0.82 - (ph > 0.45 && ph < 0.5 ? 0.18 : ph > 0.5 && ph < 0.54 ? -0.08 : 0); g.lineTo(x, y); } g.stroke();
  const cx = 0.5, cy = 0.4, s = 0.2 * (1 + 0.06 * max(0, sin(t * 7))), off = 0.07 * k; const half = (sd) => { g.save(); g.translate(sd * off, sd * off * 0.3); g.rotate(sd * 0.12 * k); g.beginPath(); g.moveTo(cx, cy + s);
    g.bezierCurveTo(cx - 1.4 * s, cy - 0.1 * s, cx - 0.8 * s, cy - 1.1 * s, cx, cy - 0.45 * s); g.bezierCurveTo(cx + 0.8 * s, cy - 1.1 * s, cx + 1.4 * s, cy - 0.1 * s, cx, cy + s); g.closePath(); g.save(); g.clip(); g.fillStyle = '#FF3A4A'; g.beginPath();
    if (sd < 0) { g.moveTo(0, 0); g.lineTo(cx, 0); for (let i = 0; i <= 5; i++) g.lineTo(cx + (i % 2 ? 0.05 : -0.04), cy - 0.45 * s + i * 0.29 * s); g.lineTo(0, 1); } else { g.moveTo(1, 0); g.lineTo(cx, 0); for (let i = 0; i <= 5; i++) g.lineTo(cx + (i % 2 ? 0.05 : -0.04), cy - 0.45 * s + i * 0.29 * s); g.lineTo(1, 1); }
    g.closePath(); g.fill(); g.restore(); g.restore(); }; half(-1); half(1); g.restore(); }
// the echo fan, colorized (shared by the board + the small monitor): apex (ax, ay), radius R, balloon b 0..1, beat 0..1
function echoFan(g, ax, ay, R, b, beat, u) { g.save(); g.beginPath(); g.moveTo(ax, ay); g.arc(ax, ay, R, PI / 2 - 0.68, PI / 2 + 0.68); g.closePath(); g.fillStyle = rad(g, ax, ay, 0, R, [[0, '#FFD27A'], [0.5, '#F28A3A'], [1, '#B8402A']]); g.fill(); g.save(); g.clip();
  for (let i = 0; i < 140; i++) { const q = rnd(i + 3), a = PI / 2 - 0.66 + 1.32 * rnd(i), d = R * (0.08 + 0.92 * q); g.fillStyle = `rgba(255,${200 + 50 * rnd(i + 9)},150,${0.25 + 0.3 * rnd(i + 1 + Math.floor(u * 12))})`; g.fillRect(ax + cos(a) * d, ay + sin(a) * d, R * 0.012, R * 0.006); }
  // the left ventricle: a cavity with a narrow top (the valves) and a bottom that balloons out
  const cx = ax, top = ay + R * 0.3, sq = 1 - 0.1 * beat * (1 - 0.7 * b), wTop = R * 0.13 * sq, wMid = R * lerp(0.17, 0.2, b) * sq, wBot = R * lerp(0.12, 0.3, b), bot = ay + R * lerp(0.86, 0.92, b);
  const cav = () => { g.beginPath(); g.moveTo(cx - wTop, top); g.bezierCurveTo(cx - wMid, top + R * 0.15, cx - wBot * 1.15, bot - R * 0.25, cx - wBot * 0.3, bot); g.quadraticCurveTo(cx, bot + R * 0.04, cx + wBot * 0.3, bot); g.bezierCurveTo(cx + wBot * 1.15, bot - R * 0.25, cx + wMid, top + R * 0.15, cx + wTop, top); g.closePath(); };
  g.save(); g.lineWidth = R * 0.07; g.strokeStyle = '#FFE8A8'; cav(); g.stroke(); g.fillStyle = '#3A0E2A'; g.fill(); g.restore(); g.restore();
  g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = R * 0.006; g.beginPath(); g.moveTo(ax, ay); g.lineTo(ax + cos(PI / 2 - 0.68) * R, ay + sin(PI / 2 - 0.68) * R); g.moveTo(ax, ay); g.lineTo(ax + cos(PI / 2 + 0.68) * R, ay + sin(PI / 2 + 0.68) * R); g.stroke(); g.restore();
  return { cx, bot, wBot }; }
export function miniEcho(g, t) { g.fillStyle = '#1E3A7A'; g.fillRect(0, 0, 1, 1); g.save(); g.scale(1, 1); echoFan(g, 0.5, 0.06, 0.9, ss((t % 4) / 1.5) * 0.6, max(0, sin(t * 7)), t); g.restore(); }
// the lightbox film in the clinic (unit quad): the ballooned heart outline + a red crack, lights up at k
export function filmHeart(g, t, k = 1) { g.fillStyle = `rgb(${lerp(40, 225, k)},${lerp(48, 240, k)},${lerp(60, 255, k)})`; g.fillRect(0, 0, 1, 1); g.globalAlpha = k; g.fillStyle = '#1E2A4A'; g.fillRect(0.06, 0.06, 0.88, 0.88);
  g.strokeStyle = '#EAF2FF'; g.lineWidth = 0.045; g.beginPath(); g.moveTo(0.42, 0.22); g.bezierCurveTo(0.3, 0.4, 0.2, 0.72, 0.5, 0.86); g.bezierCurveTo(0.8, 0.72, 0.7, 0.4, 0.58, 0.22); g.stroke();
  const c = ss((k - 0.4) / 0.6); if (c > 0) { g.strokeStyle = '#FF3A3A'; g.lineWidth = 0.035; g.beginPath(); g.moveTo(0.5, 0.2); const pts = [[0.46, 0.34], [0.55, 0.46], [0.45, 0.6], [0.54, 0.72], [0.5, 0.86]]; for (let i = 0; i < pts.length * c; i++) g.lineTo(pts[i][0], pts[i][1]); g.stroke(); } g.globalAlpha = 1; }
// a wall calendar (plate px): page `a` flips up to page `b` at k
export function calendar(g, x, y, s, a, b, k, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(-92, -102, 196, 236);
  const page = (lab, red) => { g.fillStyle = '#FDF6E8'; g.fillRect(-96, -110, 192, 230); ink(g, 5); g.fillStyle = red; g.fillRect(-96, -110, 192, 62); ink(g, 5); T(g, lab, 0, -79, 40, '#FFFFFF');
    g.fillStyle = '#8A8090'; for (let r = 0; r < 4; r++) for (let c2 = 0; c2 < 5; c2++) g.fillRect(-80 + c2 * 34, -30 + r * 34, 22, 20); };
  page(b, '#2E9E5A'); if (k < 1) { g.save(); g.translate(0, -110); g.scale(1, 1 - k); g.translate(0, 110); page(a, '#E8402A'); g.restore(); }
  g.fillStyle = '#5A5A66'; for (const dx of [-50, 50]) { g.beginPath(); g.arc(dx, -110, 9, 0, 7); g.fill(); } g.restore(); }
// the twist dressing (plate px, drawn BEHIND the people): a sheer bridal veil from the top of her head to past the shoulders
export function veil(g, hx, hy, r, t) { g.save(); const sw = 0.06 * r * sin(t * 2); g.fillStyle = 'rgba(255,255,255,0.78)'; g.beginPath(); g.moveTo(hx - 0.55 * r, hy - 0.95 * r); g.quadraticCurveTo(hx, hy - 1.35 * r, hx + 0.55 * r, hy - 0.95 * r);
  g.bezierCurveTo(hx + 1.5 * r, hy - 0.2 * r, hx + 1.7 * r + sw, hy + 1.8 * r, hx + 1.9 * r + sw, hy + 3.2 * r); g.lineTo(hx - 1.9 * r + sw, hy + 3.2 * r); g.bezierCurveTo(hx - 1.7 * r + sw, hy + 1.8 * r, hx - 1.5 * r, hy - 0.2 * r, hx - 0.55 * r, hy - 0.95 * r); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(200,210,230,0.9)'; g.lineWidth = 0.05 * r; g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = 0.03 * r; for (let i = 0; i < 9; i++) { const x = hx - 1.85 * r + i * 0.46 * r + sw; g.beginPath(); g.arc(x, hy + 3.2 * r, 0.12 * r, 0, PI); g.stroke(); } g.restore(); }
// a JUST MARRIED pennant garland (plate px) between two points
export function banner(g, a, b, s, t) { g.save(); g.strokeStyle = '#2A2A30'; g.lineWidth = 3 * s; const sag = 60 * s, P = (q) => [lerp(a[0], b[0], q), lerp(a[1], b[1], q) + sag * 4 * q * (1 - q)]; g.beginPath(); for (let i = 0; i <= 20; i++) g.lineTo(...P(i / 20)); g.stroke();
  const L = 'JUST MARRIED', cols = ['#FF5A8A', '#FFD23A', '#3FC8F0', '#8A5AF0']; for (let i = 0; i < L.length; i++) { if (L[i] === ' ') continue; const q = (i + 0.5) / L.length, [x, y] = P(q), sw = 0.05 * sin(t * 2.4 + i); g.save(); g.translate(x, y); g.rotate(sw);
    g.fillStyle = cols[i % 4]; g.beginPath(); g.moveTo(-26 * s, 0); g.lineTo(26 * s, 0); g.lineTo(0, 64 * s); g.closePath(); g.fill(); ink(g, 2.5 * s); T(g, L[i], 0, 20 * s, 30 * s, '#FFFFFF', { stroke: 5 * s }); g.restore(); } g.restore(); }

// ---------- boards ----------
export function avocadoBoard(g, u, o = {}) { const CX = 540, dip = ss((u - 0.15) / 0.55), lift = ss((u - 0.85) / 0.6);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#FFE9A0'], [0.45, '#FFC46A'], [1, '#F08A48']]); g.fillRect(0, 0, 1080, 1920);
  // a sunny kitchen window + light beams
  g.fillStyle = '#8FD8FF'; g.beginPath(); g.roundRect(120, 180, 520, 420, 20); g.fill(); g.fillStyle = '#C8F0FF'; g.fillRect(120, 180, 520, 120); g.fillStyle = '#7AC85A'; g.beginPath(); g.ellipse(260, 560, 200, 80, 0, 0, 7); g.ellipse(520, 580, 180, 70, 0, 0, 7); g.fill();
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 22; g.strokeRect(120, 180, 520, 420); g.beginPath(); g.moveTo(380, 180); g.lineTo(380, 600); g.moveTo(120, 390); g.lineTo(640, 390); g.stroke(); glow(g, 380, 330, 520, 'rgba(255,250,210,0.9)', 0.7);
  g.save(); g.globalAlpha = 0.18 + 0.04 * sin(u * 2); g.fillStyle = '#FFFBE0'; for (const x of [200, 420, 600]) { g.beginPath(); g.moveTo(x, 600); g.lineTo(x + 120, 600); g.lineTo(x + 520, 1500); g.lineTo(x + 280, 1500); g.closePath(); g.fill(); } g.restore();
  // the counter + the wooden cutting board in perspective
  g.fillStyle = lin(g, 0, 860, 0, 1920, [[0, '#3AB0A0'], [1, '#1E7A78']]); g.fillRect(0, 860, 1080, 1060); g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(0, 860, 1080, 16);
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.moveTo(150, 1010); g.lineTo(950, 1010); g.lineTo(1060, 1640); g.lineTo(40, 1640); g.closePath(); g.fill();
  g.fillStyle = lin(g, 0, 980, 0, 1600, [[0, '#E0A060'], [1, '#B8743A']]); g.beginPath(); g.moveTo(170, 980); g.lineTo(930, 980); g.lineTo(1040, 1600); g.lineTo(60, 1600); g.closePath(); g.fill(); ink(g, 8);
  g.strokeStyle = 'rgba(120,70,30,0.35)'; g.lineWidth = 4; for (let i = 0; i < 9; i++) { const y = 1010 + i * 64; g.beginPath(); g.moveTo(150 - i * 10, y); g.bezierCurveTo(400, y + 12 * sin(i), 700, y - 12 * sin(i), 950 + i * 10, y); g.stroke(); }
  g.fillStyle = '#9A5A28'; g.fillRect(60, 1600, 980, 40); ink(g, 6);
  // the halved avocado (left): skin, flesh, pit; the other half lies cut-side up
  const avo = (x, y, s, rot, pit) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = '#2E5A1E'; g.beginPath(); g.ellipse(0, 0, 150, 200, 0, 0, 7); g.fill(); ink(g, 8);
    g.fillStyle = rad(g, 0, 20, 10, 150, [[0, '#F4F7A0'], [0.65, '#C8E46A'], [1, '#7AB83A']]); g.beginPath(); g.ellipse(0, 6, 128, 176, 0, 0, 7); g.fill();
    if (pit) { g.fillStyle = rad(g, -20, 20, 5, 80, [[0, '#B87A48'], [1, '#6A3A1A']]); g.beginPath(); g.arc(0, 40, 70, 0, 7); g.fill(); ink(g, 6); g.fillStyle = 'rgba(255,255,255,0.45)'; g.beginPath(); g.ellipse(-22, 18, 18, 10, -0.5, 0, 7); g.fill(); }
    else { g.fillStyle = 'rgba(150,170,60,0.55)'; g.beginPath(); g.arc(0, 40, 66, 0, 7); g.fill(); } g.restore(); };
  avo(250, 1240, 0.95, -0.25, true); avo(420, 1400, 0.75, 0.35, false);
  // the bowl of guacamole (right) + the AVOCADO pick flag + tomato + cilantro
  const bx = 720, by = 1250; g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(bx, by + 150, 250, 40, 0, 0, 7); g.fill();
  g.save(); g.translate(bx, by - 30); mound(g, 420, 150, '#86C840', '#5A9A26', '#C2EE7A'); for (let i = 0; i < 9; i++) { g.fillStyle = i % 3 ? '#E8402A' : '#3A8A2A'; g.beginPath(); g.arc(-150 + i * 37, -40 - 60 * rnd(i + 2), i % 3 ? 11 : 8, 0, 7); g.fill(); } g.restore();
  g.fillStyle = lin(g, bx - 240, 0, bx + 240, 0, [[0, '#B8482A'], [0.5, '#F07A48'], [1, '#A03A22']]); g.beginPath(); g.moveTo(bx - 245, by - 40); g.quadraticCurveTo(bx - 230, by + 150, bx, by + 156); g.quadraticCurveTo(bx + 230, by + 150, bx + 245, by - 40); g.closePath(); g.fill(); ink(g, 8);
  g.fillStyle = '#FFD23A'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(bx - 180 + i * 72, by + 40, 12, 0, 7); g.fill(); }
  g.save(); g.translate(bx + 120, by - 120); g.rotate(0.12 + 0.04 * sin(u * 3)); g.strokeStyle = '#E8D2A0'; g.lineWidth = 8; g.beginPath(); g.moveTo(0, 60); g.lineTo(0, -230); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(4, -240, 260, 90, 12); g.fill(); ink(g, 6);
  T(g, 'AVOCADO', 134, -195, 46, '#2E8A2A'); g.restore();
  // the spoon dips into the bowl, then lifts a heaping spoonful
  const sx = lerp(lerp(900, 700, dip), 820, lift), sy = lerp(lerp(860, by - 60, dip), 980, lift); g.save(); g.translate(sx, sy); g.rotate(-0.55);
  g.strokeStyle = '#9AA6B8'; g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); g.moveTo(40, -20); g.lineTo(560, -20); g.stroke(); g.strokeStyle = '#E2EAF4'; g.lineWidth = 16; g.stroke();
  g.fillStyle = lin(g, -90, 0, 90, 0, [[0, '#C8D2E0'], [0.5, '#F4F8FF'], [1, '#9AA6B8']]); g.beginPath(); g.ellipse(-40, -20, 100, 64, 0, 0, 7); g.fill(); ink(g, 7);
  if (lift > 0.05) { g.save(); g.translate(-40, -30); g.rotate(0.55); mound(g, 170 * lift, 90 * lift, '#86C840', '#5A9A26', '#C2EE7A'); g.restore(); } g.restore();
  // dreamy sparkles + a soft halo (what she THINKS it is)
  for (let i = 0; i < 9; i++) { const q = fr(u * 0.8 + rnd(i)), x = 120 + rnd(i + 5) * 840, y = 700 + rnd(i + 8) * 800; star(g, x, y, 22 + 18 * rnd(i), sin(q * PI)); }
  glow(g, bx, by - 60, 380, 'rgba(255,255,200,0.8)', 0.35 + 0.1 * sin(u * 4));
  grain(g, u); vig(g, 0.28); }

export function chestBoard(g, u, o = {}) { const drop = ss((u - 0.05) / 0.35), press = ss((u - 0.4) / 1.4), beat = max(0, sin(u * 2 * PI * 1.6)), CX = 540, HY = 1080;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#5A1A3A'], [1, '#2A0A22']]); g.fillRect(0, 0, 1080, 1920);
  // inside: warm red tissue, the spine behind, the ribs in front (in context)
  g.fillStyle = rad(g, CX, HY, 60, 820, [[0, '#E8504A'], [0.6, '#A82838'], [1, '#5A1026']]); g.beginPath(); g.ellipse(CX, HY, 470, 700, 0, 0, 7); g.fill();
  g.fillStyle = '#E8D8C0'; for (let i = 0; i < 11; i++) { const y = 440 + i * 116; g.beginPath(); g.roundRect(CX - 44, y, 88, 84, 18); g.fill(); ink(g, 5); }
  const sh = 6 * (1 - drop) * 0 + (u > 0.38 && u < 0.6 ? 10 * sin(u * 90) * (1 - (u - 0.38) / 0.22) : 0);
  g.save(); g.translate(sh, 0); const hs = 1 - 0.2 * press; g.translate(CX, HY + 120); g.scale(1 + 0.08 * press, hs); g.translate(-CX, -(HY + 120));
  anatomicalHeart(g, CX, HY, 600, beat * (1 - 0.5 * press)); g.restore();
  glow(g, CX, HY + 40, 520, 'rgba(255,60,60,0.9)', 0.25 + 0.35 * press * (0.6 + 0.4 * sin(u * 10)));
  g.save(); g.lineCap = 'round'; for (let i = 0; i < 6; i++) { const y = 620 + i * 190; g.strokeStyle = 'rgba(255,240,220,0.96)'; g.lineWidth = 46; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(CX + sd * 60, y); g.bezierCurveTo(CX + sd * 300, y - 70, CX + sd * 470, y + 20, CX + sd * 480, y + 160); g.stroke(); } }
  g.strokeStyle = 'rgba(120,60,60,0.35)'; g.lineWidth = 8; for (let i = 0; i < 6; i++) { const y = 640 + i * 190; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(CX + sd * 70, y + 12); g.bezierCurveTo(CX + sd * 300, y - 50, CX + sd * 460, y + 36, CX + sd * 470, y + 170); g.stroke(); } } g.restore();
  // pain rings around the heart while it is crushed
  if (press > 0.05) { g.save(); for (let i = 0; i < 3; i++) { const q = fr(u * 1.4 + i / 3); g.strokeStyle = `rgba(255,220,90,${0.8 * (1 - q) * press})`; g.lineWidth = 14; g.beginPath(); g.ellipse(CX, HY + 60, 260 + 260 * q, 200 + 200 * q, 0, 0, 7); g.stroke(); } g.restore(); }
  // the iron weight drops onto the heart, then keeps pressing down
  // the iron weight (a big kettlebell) drops onto the heart, then keeps pressing down
  const wy = lerp(-520, HY - 380, drop) + 70 * press; g.save(); g.translate(CX + sh, wy); g.fillStyle = 'rgba(0,0,0,0.35)'; g.beginPath(); g.ellipse(0, 250, 280, 40, 0, 0, 7); g.fill();
  g.beginPath(); g.arc(0, -150, 120, PI * 1.05, PI * 1.95); g.lineWidth = 80; g.strokeStyle = INK; g.stroke(); g.lineWidth = 60; g.strokeStyle = '#3A3A46'; g.stroke();
  for (const sd of [-1, 1]) { g.fillStyle = '#2A2A34'; g.fillRect(sd * 120 - 32, -160, 64, 90); }
  g.fillStyle = rad(g, -80, -20, 20, 300, [[0, '#8A8AA0'], [0.45, '#4A4A5A'], [1, '#1E1E26']]); g.beginPath(); g.arc(0, 40, 250, 0, 7); g.fill(); ink(g, 12);
  g.fillStyle = 'rgba(255,255,255,0.28)'; g.beginPath(); g.ellipse(-110, -70, 70, 40, -0.6, 0, 7); g.fill(); g.fillStyle = '#1A1A22'; g.beginPath(); g.ellipse(0, 270, 170, 26, 0, 0, 7); g.fill(); g.restore();
  if (u < 0.45) { g.save(); g.globalAlpha = 0.6 * (1 - drop * 0.6); g.strokeStyle = '#FFFFFF'; g.lineWidth = 8; for (const dx of [-200, 0, 200]) { g.beginPath(); g.moveTo(CX + dx, wy - 320); g.lineTo(CX + dx, wy - 540); g.stroke(); } g.restore(); }
  // her coral jacket lapels framing the cutaway (no white anywhere)
  for (const sd of [-1, 1]) { g.fillStyle = lin(g, CX + sd * 540, 0, CX + sd * 380, 0, [[0, '#C8402A'], [1, '#F0603A']]); g.beginPath(); g.moveTo(CX + sd * 560, 0); g.lineTo(CX + sd * 420, 0); g.bezierCurveTo(CX + sd * 520, 600, CX + sd * 440, 1300, CX + sd * 470, 1920); g.lineTo(CX + sd * 560, 1920); g.closePath(); g.fill(); ink(g, 10);
    g.fillStyle = '#7A2A6A'; g.beginPath(); g.moveTo(CX + sd * 420, 0); g.bezierCurveTo(CX + sd * 470, 300, CX + sd * 470, 500, CX + sd * 500, 700); g.lineTo(CX + sd * 520, 700); g.bezierCurveTo(CX + sd * 500, 400, CX + sd * 480, 200, CX + sd * 440, 0); g.closePath(); g.fill(); }
  grain(g, u); vig(g, 0.45, 420, 1150); }

export function echoBoard(g, u, o = {}) { const b = ss((u - (o.at ?? 0.35)) / 0.6), beat = max(0, sin(u * 2 * PI * 1.5)), CX = 540;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#7AF0D8'], [0.6, '#3FC8C0'], [1, '#1E9AA8']]); g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = 'rgba(255,255,255,0.25)'; for (let i = 0; i < 6; i++) g.fillRect(0, 1500 + i * 70, 1080, 6); glow(g, 860, 200, 500, 'rgba(255,255,230,0.8)', 0.5);
  // the cart + stand
  g.fillStyle = '#3A4A8A'; g.fillRect(CX - 40, 1480, 80, 300); ink(g, 6); g.fillStyle = '#E8402A'; g.beginPath(); g.roundRect(CX - 300, 1740, 600, 80, 30); g.fill(); ink(g, 7);
  for (const dx of [-240, 240]) { g.fillStyle = INK; g.beginPath(); g.arc(CX + dx, 1840, 34, 0, 7); g.fill(); }
  // the monitor body
  g.fillStyle = lin(g, 0, 300, 0, 1500, [[0, '#4A5ACA'], [1, '#2A3A8A']]); g.beginPath(); g.roundRect(50, 300, 980, 1200, 46); g.fill(); ink(g, 10); g.strokeStyle = '#7AE8FF'; g.lineWidth = 8; g.beginPath(); g.roundRect(70, 320, 940, 1160, 38); g.stroke();
  const bc = ['#FF5A5A', '#FFD23A', '#5AE85A', '#3FC8F0', '#C85AF0']; for (let i = 0; i < 5; i++) { g.fillStyle = bc[i]; g.beginPath(); g.arc(200 + i * 170, 1415, 30, 0, 7); g.fill(); ink(g, 5); }
  // the screen: an indigo ground, the colorized echo fan, the heart's bottom ballooning
  g.save(); g.beginPath(); g.roundRect(110, 380, 860, 960, 20); g.clip(); g.fillStyle = '#1E3A8A'; g.fillRect(110, 380, 860, 960);
  const F = echoFan(g, CX, 420, 860, b, beat, u);
  // the balloon ghost over the bottom of the heart
  if (b > 0.4) { const k = ss((b - 0.4) / 0.6), bx = F.cx, byy = F.bot - 0.26 * 860 * 0.5, R = 0.3 * 860 * 0.75; g.save(); g.globalAlpha = 0.7 * k; g.fillStyle = 'rgba(255,60,90,0.55)'; g.beginPath(); g.ellipse(bx, byy, R * 0.92, R, 0, 0, 7); g.fill();
    g.lineWidth = 10; g.strokeStyle = '#FF3A6A'; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(bx - R * 0.4, byy - R * 0.45, R * 0.16, R * 0.26, -0.5, 0, 7); g.fill();
    g.strokeStyle = '#FFE8F0'; g.lineWidth = 6; g.beginPath(); g.moveTo(bx, byy + R); for (let i = 1; i <= 6; i++) g.lineTo(bx + 18 * sin(i * 1.3 + u * 4), byy + R + i * 22); g.stroke(); g.restore(); }
  // ECG strip at the bottom of the screen + a pulsing heart label
  g.strokeStyle = '#5AFF9A'; g.lineWidth = 7; g.beginPath(); for (let i = 0; i <= 80; i++) { const x = 120 + i * 10.6, ph = fr(i / 80 * 2.5 - u * 1.2), y = 1285 - (ph > 0.45 && ph < 0.5 ? 90 : ph > 0.5 && ph < 0.55 ? -40 : 0); g.lineTo(x, y); } g.stroke();
  T(g, 'ECHO', 220, 430, 40, '#7AE8FF'); g.restore();
  // a HEART tag pointing at the chamber (the words say: part of her heart)
  { const ax = F.cx + 0.3 * 860 * 0.9 + 40, ay = F.bot - 300; g.save(); g.globalAlpha = ss(u / 0.25); g.strokeStyle = '#FFFFFF'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(ax + 60, ay - 120); g.lineTo(ax - 40, ay - 10); g.stroke(); g.beginPath(); g.moveTo(ax - 40, ay - 10); g.lineTo(ax - 10, ay - 60); g.moveTo(ax - 40, ay - 10); g.lineTo(ax + 18, ay - 22); g.stroke(); T(g, 'HEART', ax + 110, ay - 160, 64, '#FFFFFF', { stroke: 14 }); g.restore(); }
  g.fillStyle = 'rgba(255,255,255,0.12)'; g.beginPath(); g.moveTo(110, 380); g.lineTo(520, 380); g.lineTo(110, 900); g.closePath(); g.fill();
  grain(g, u); vig(g, 0.25); }
