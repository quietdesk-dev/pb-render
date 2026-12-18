// kit/lib/boards252.js (W2x 12-18): s252 "What If You Blew Your Nose Too Hard" boards + 2D props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s252-blew-nose-eye-swelled\facts.md): a hit to the eye can crack the thin orbital floor; a hard nose blow pushes sinus air through the crack
// into the space around the eye (orbital emphysema): the lid swells shut and crackles when touched. No numbers on screen.
//   crackBoard  the cutaway under the eye: the eyeball in its socket, the THIN BONE floor, the air-filled sinus below; the bone cracks on 'cracks'
//   airBoard    the same cutaway: a blast of air from the sinus shoots up through the crack and fills the space around the eyeball (bubbles)
//   wrapBoard   bubble wrap: a fingertip presses the bubbles and they pop, one after another
// Props (plate px): tissue (white), tissueBox, crackle (sparks at a fingertip), eyePuff / bruise (head-unit drawings, called inside a FACE transform)
import { INK, cl, ss, lerp, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const SKIN = '#C98A5E', BONE = '#F4E8C8', AIR = '#5AB8F0';

// ---------- props ----------
// a crumpled white tissue at (x, y), scale s (~22 px radius at s 1)
export function tissue(g, x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.fillStyle = '#FFFFFF'; g.strokeStyle = 'rgba(40,40,70,0.55)'; g.lineWidth = 2; g.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2, r = 22 + 4 * sin(i * 2.7); g.lineTo(cos(a) * r, sin(a) * r * 0.8); } g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(150,160,190,0.5)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-10, -6); g.lineTo(2, 2); g.moveTo(6, -10); g.lineTo(10, 6); g.stroke(); g.restore(); }
// a tissue box (w wide, bottom-centre at x, y), a tissue sticking out of the top
export function tissueBox(g, x, y, w, rot = 0) { const h = 0.62 * w; g.save(); g.translate(x, y); g.rotate(rot);
  g.fillStyle = '#4AA8E8'; g.strokeStyle = INK; g.lineWidth = max(2, w / 40); rr(g, -w / 2, -h, w, h, w * 0.06); g.fill(); g.stroke();
  g.fillStyle = '#F2D23A'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(-w * 0.28 + i * w * 0.28, -h * 0.45, w * 0.08, 0, 7); g.fill(); }
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(-w * 0.18, -h); g.quadraticCurveTo(-w * 0.1, -h - w * 0.42, w * 0.05, -h - w * 0.3); g.quadraticCurveTo(w * 0.2, -h - w * 0.2, w * 0.18, -h); g.closePath(); g.fill(); g.stroke(); g.restore(); }
// crackle sparks + tiny popping bubbles around (x, y), size s px, phase t, strength k
export function crackle(g, x, y, s, t, k) { if (k <= 0) return; g.save(); g.globalAlpha = cl(k);
  for (let i = 0; i < 7; i++) { const ph = (t * 5 + i * 0.37) % 1, a = i * 2.4 + 0.6 * sin(t * 3 + i), d = s * (0.5 + 0.9 * ph), L = s * 0.35 * (1 - ph);
    g.strokeStyle = i % 2 ? '#FFF6A0' : '#FFFFFF'; g.lineWidth = max(1.5, s * 0.07); g.beginPath(); g.moveTo(x + cos(a) * d, y + sin(a) * d); g.lineTo(x + cos(a) * (d + L), y + sin(a) * (d + L)); g.stroke(); }
  for (let i = 0; i < 4; i++) { const ph = (t * 3.3 + i * 0.25) % 1, a = i * 1.7 + 0.4, d = s * (0.4 + 0.6 * ph); g.strokeStyle = `rgba(255,255,255,${0.9 * (1 - ph)})`; g.lineWidth = max(1, s * 0.05);
    g.beginPath(); g.arc(x + cos(a) * d, y + sin(a) * d, s * 0.12 * (0.5 + ph), 0, 7); g.stroke(); }
  g.restore(); }
// the swollen lid, drawn in HEAD UNITS (inside a FACE transform: the eye at (ex, ey), rx ~6.2): k 0-1; open = the eye is still open (only the upper lid droops)
export function eyePuff(g, ex, ey, k, sk, open, dir = 1) { if (k <= 0) return; const lid = shade(sk, -0.05), crease = shade(sk, -0.4);
  if (open) { const cy = ey - 5.6 + 3.2 * k, ry = 2.6 + 3.2 * k, rx = 7.2 + 2 * k;
    g.fillStyle = lid; g.beginPath(); g.ellipse(ex, cy, rx, ry, 0, 0, 7); g.fill(); g.fillStyle = `rgba(178,92,132,${0.1 + 0.16 * k})`; g.fill();
    g.strokeStyle = crease; g.lineWidth = 0.9; g.beginPath(); g.ellipse(ex, cy, rx * 0.92, ry, 0, 0.15 * PI, 0.85 * PI); g.stroke(); return; }
  const rx = 7.4 + 3.4 * k, ry = 5.2 + 4.2 * k, cy = ey + 0.4 - 0.5 * k;
  g.fillStyle = lid; g.beginPath(); g.ellipse(ex + 2.5 * dir, ey + 7, 8.5 + 1.5 * k, 3.6 + 2.6 * k, 0, 0, 7); g.fill();   // the cheek swells too (lower lobe, toward the nose: the touch lands on it)
  g.beginPath(); g.ellipse(ex, cy, rx, ry, 0, 0, 7); g.fill();
  g.fillStyle = `rgba(178,92,132,${0.14 + 0.16 * k})`; g.beginPath(); g.ellipse(ex, cy + 0.5, rx * 0.96, ry * 0.94, 0, 0, 7); g.fill();   // a light swelling tint (same skin under it)
  g.fillStyle = `rgba(255,255,255,${0.2 + 0.12 * k})`; g.beginPath(); g.ellipse(ex - (2.2 * k + 1) * dir, cy - ry * 0.45, 2.6 + 1.4 * k, 1.3 + 0.6 * k, -0.3, 0, 7); g.fill();   // shine on the tight skin
  g.strokeStyle = crease; g.lineWidth = 1.1; g.lineCap = 'round'; g.beginPath(); g.moveTo(ex - rx * 0.62, cy + ry * 0.32); g.quadraticCurveTo(ex, cy + ry * 0.48, ex + rx * 0.62, cy + ry * 0.3); g.stroke(); }   // the lid slit
// a small bruise under the eye (head units)
export function bruise(g, ex, ey, k) { if (k <= 0) return; g.fillStyle = `rgba(112,64,140,${0.32 * k})`; g.beginPath(); g.ellipse(ex, ey + 6.4, 6.6, 2.6, 0, 0, 7); g.fill();
  g.fillStyle = `rgba(90,50,120,${0.22 * k})`; g.beginPath(); g.ellipse(ex - 0.8, ey + 6.8, 4, 1.5, 0, 0, 7); g.fill(); }

// ---------- the face cutaway (shared by crackBoard + airBoard) ----------
function cutaway(g, u, crack, air, bulge) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#3A1E7A'], [0.55, '#7A3AB8'], [1, '#C8508A']]); g.fillRect(-200, -200, 1480, 2320);
  glow(g, 540, 700, 700, 'rgba(255,190,120,1)', 0.22);
  // the face (skin), its brow above, the cheek below
  g.fillStyle = SKIN; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.ellipse(540, 980, 600, 1000, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = shade(SKIN, -0.12); g.beginPath(); g.ellipse(540, 420, 360, 60, 0, PI, 0); g.fill();   // the brow ridge shadow
  // the eyelid on the skin above the window: bulges with the air
  const bl = 1 + 0.35 * bulge; g.fillStyle = shade(SKIN, 0.05); g.beginPath(); g.ellipse(540, 520, 300 * bl, 90 * bl, 0, PI, 0); g.fill(); g.lineWidth = 7; g.stroke();
  // the cutaway window
  g.save(); g.beginPath(); g.ellipse(540, 1060, 430, 560, 0, 0, 7); g.clip();
  g.fillStyle = '#4A1830'; g.fillRect(0, 400, 1080, 1300);
  // the sinus: a big air space under the floor bone
  g.fillStyle = lin(g, 0, 1100, 0, 1560, [[0, '#244A7A'], [1, '#16304F']]); g.beginPath(); g.moveTo(250, 1110); g.quadraticCurveTo(540, 1080, 830, 1110); g.lineTo(800, 1500); g.quadraticCurveTo(540, 1600, 280, 1500); g.closePath(); g.fill();
  g.strokeStyle = BONE; g.lineWidth = 22; g.stroke();
  // the socket: pink padding around the eyeball inside a bone ring
  g.fillStyle = '#F29AA8'; g.beginPath(); g.ellipse(540, 820, 270, 250, 0, 0, 7); g.fill(); g.strokeStyle = BONE; g.lineWidth = 26; g.stroke();
  // air bubbles in the padding
  if (air > 0) for (let i = 0; i < 26; i++) { const a = i * 2.39, d = 195 + 45 * sin(i * 1.7), sh = cl(air * 1.6 - i / 26 * 0.6), x = 540 + cos(a) * d * (0.6 + 0.4 * sh), y = 820 + sin(a) * d * 0.93 * (0.6 + 0.4 * sh), r = (10 + 10 * rnd(i)) * sh * (1 + 0.08 * sin(u * 9 + i));
    if (r > 1) { g.fillStyle = 'rgba(214,240,255,0.85)'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = 'rgba(60,130,190,0.9)'; g.lineWidth = 3; g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(x - r * 0.35, y - r * 0.35, r * 0.25, 0, 7); g.fill(); } }
  // the eyeball (looks around, pushed up a little by the air)
  const ey = 820 - 30 * bulge, ix = 40 * sin(u * 1.4), iy = 16 * sin(u * 1.1 + 1);
  g.fillStyle = rad(g, 500, ey - 50, 10, 180, [[0, '#FFFFFF'], [1, '#D8DCE8']], 540, ey); g.beginPath(); g.arc(540, ey, 172, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
  g.fillStyle = '#3A8A5A'; g.beginPath(); g.arc(540 + ix, ey + iy, 70, 0, 7); g.fill(); g.fillStyle = '#141018'; g.beginPath(); g.arc(540 + ix, ey + iy, 32, 0, 7); g.fill();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(518 + ix, ey + iy - 22, 13, 0, 7); g.fill();
  // the thin floor bone between the socket and the sinus
  const fy = 1085; g.strokeStyle = INK; g.lineWidth = 26; g.beginPath(); g.moveTo(300, fy); g.quadraticCurveTo(540, fy - 30, 780, fy); g.stroke();
  g.strokeStyle = BONE; g.lineWidth = 16; g.stroke();
  if (crack > 0) { const pts = [[400, fy - 14], [445, fy - 32], [480, fy - 4], [520, fy - 34], [560, fy - 8], [600, fy - 36], [640, fy - 10], [690, fy - 26]], n = 1 + (pts.length - 1) * cl(crack);
    g.strokeStyle = '#1A0A10'; g.lineWidth = 10; g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i < n; i++) g.lineTo(...pts[i]); g.stroke();
    // little chips fall into the sinus after the crack
    for (let i = 0; i < 5; i++) { const tf = cl(crack * 1.2 - 0.2) * (1 + 0.6 * rnd(i + 3)); if (tf <= 0) continue; const x = 440 + i * 55, y = fy + 20 + 260 * min(1, tf * tf) + 8 * sin(u * 7 + i);
      g.fillStyle = BONE; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 9, y); g.lineTo(x, y - 9); g.lineTo(x + 10, y + 2); g.lineTo(x, y + 8); g.closePath(); g.fill(); g.stroke(); } }
  // the air blast: streaks from the bottom of the sinus up through the crack, fanning out around the eye
  if (air > 0) for (let i = 0; i < 14; i++) { const ph = (u * 2.2 + i / 14) % 1, x0 = 400 + (i * 37) % 300, y = lerp(1480, 640, ph), x = lerp(x0, 540 + (x0 - 540) * 1.6, ss((ph - 0.45) / 0.55)), L = 70 + 30 * sin(i);
    g.strokeStyle = `rgba(160,225,255,${0.9 * min(1, air * 2) * sin(PI * ph)})`; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y + L); g.lineTo(x, y); g.stroke(); }
  g.restore();
  g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.ellipse(540, 1060, 430, 560, 0, 0, 7); g.stroke();
}
// a tag with an arrow: label box (x, y, w, h) -> the point (px, py)
function tag(g, txt, x, y, w, h, px, py, k = 1) { if (k <= 0) return; g.save(); g.globalAlpha = cl(k);
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 8; g.beginPath(); g.moveTo(x + w / 2, y + h); g.lineTo(px, py); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(px, py, 12, 0, 7); g.fill();
  g.fillStyle = '#FFE14A'; g.strokeStyle = INK; g.lineWidth = 7; rr(g, x, y, w, h, 22); g.fill(); g.stroke(); g.fillStyle = INK; fitText(g, txt, x + w / 2, y + h / 2, w - 40, h - 26); g.restore(); }

export function crackBoard(g, u, o = {}) { const CA = o.crackAt ?? 1.45, push = 1 + 0.06 * ss(u / 2.2), k = ss((u - CA) / 0.18), shk = u > CA ? 10 * Math.exp(-(u - CA) * 8) * sin((u - CA) * 60) : 0;
  g.save(); g.translate(540 + shk, 960); g.scale(push, push); g.translate(-540, -960);
  cutaway(g, u, k, 0, 0);
  tag(g, 'THIN BONE', 640, 1250, 330, 110, 640, 1080, ss((u - 0.3) / 0.25));
  if (k > 0) glow(g, 545, 1070, 260, 'rgba(255,250,220,1)', 0.8 * max(0, 1 - (u - CA) / 0.4));
  g.restore(); vig(g, 0.35, 520, 1250); grain(g, u); }

export function airBoard(g, u, o = {}) { const push = 1 + 0.07 * ss(u / 2.2), a = ss((u - 0.05) / 1.4), b = ss((u - 1.0) / 1.0);
  g.save(); g.translate(540, 960); g.scale(push, push); g.translate(-540, -960);
  cutaway(g, u, 1, a, b);
  tag(g, 'AIR', 120, 1500, 230, 110, 400, 1400, ss((u - 0.15) / 0.25));
  g.restore(); vig(g, 0.35, 520, 1250); grain(g, u); }

export function wrapBoard(g, u, o = {}) { const push = 1 + 0.06 * ss(u / 1.3), P = o.pops || [0.15, 0.45, 0.75, 1.05];
  g.save(); g.translate(540, 960); g.scale(push, push); g.translate(-540, -960);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#F2A23A'], [1, '#E8603A']]); g.fillRect(-200, -200, 1480, 2320);   // a warm table top
  g.strokeStyle = 'rgba(255,255,255,0.18)'; g.lineWidth = 6; for (let i = -2; i < 14; i++) { g.beginPath(); g.moveTo(-200, i * 170 + 40 * sin(i)); g.lineTo(1300, i * 170 + 30); g.stroke(); }
  // the bubble-wrap sheet (slightly blue, see-through)
  g.save(); g.rotate(-0.06); g.fillStyle = 'rgba(210,236,255,0.55)'; g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 6; rr(g, 60, 520, 1000, 1000, 30); g.fill(); g.stroke();
  const path = [[330, 960], [500, 960], [670, 960], [840, 960]];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) { const x = 160 + c * 170, y = 620 + r * 170, j = path.findIndex((q) => abs(q[0] - x) < 5 && abs(q[1] - y) < 90 && r === 2), popped = j >= 0 && u > P[j];
    if (popped) { g.fillStyle = 'rgba(170,200,230,0.6)'; g.beginPath(); g.ellipse(x, y + 10, 62, 22, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 4; g.stroke(); }
    else { g.fillStyle = 'rgba(235,248,255,0.85)'; g.beginPath(); g.arc(x, y, 62, 0, 7); g.fill(); g.strokeStyle = 'rgba(120,170,220,0.9)'; g.lineWidth = 5; g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(x - 20, y - 22, 18, 10, -0.5, 0, 7); g.fill(); }
    if (j >= 0 && u > P[j] && u < P[j] + 0.3) { const f = (u - P[j]) / 0.3; g.strokeStyle = `rgba(255,255,255,${1 - f})`; g.lineWidth = 9; for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * PI; g.beginPath(); g.moveTo(x + cos(a) * (60 + 60 * f), y + sin(a) * (60 + 60 * f)); g.lineTo(x + cos(a) * (100 + 90 * f), y + sin(a) * (100 + 90 * f)); g.stroke(); } } }
  // the fingertip: hops from bubble to bubble along the middle row, pressing each one as it pops
  let fx = path[0][0], fy = 820; for (let j = 0; j < P.length; j++) { const t0 = P[j] - 0.18, k = ss((u - t0) / 0.16); if (u > t0) { fx = lerp(j ? path[j - 1][0] : 200, path[j][0], k); fy = 960 - 150 * (1 - k) - 40 * sin(PI * k) + (u > P[j] ? 12 : 0); } }
  g.save(); g.translate(fx, fy); g.rotate(0.35); g.fillStyle = '#C98A5E'; g.strokeStyle = INK; g.lineWidth = 8; rr(g, -48, -40, 96, 640, 46); g.fill(); g.stroke();
  g.fillStyle = '#FFE8E0'; rr(g, -32, -30, 64, 80, 30); g.fill(); g.lineWidth = 5; g.stroke(); g.restore();
  g.restore(); g.restore(); vig(g, 0.3, 520, 1200); grain(g, u); }
// a flying soccer ball (no ground shadow) centred at (x, y), radius r, spin rot, squash sq (< 1 = flattened along x at contact)
export function flyBall(g, x, y, r, rot = 0, sq = 1) { g.save(); g.translate(x, y); g.scale(sq, 1 / sqrt1(sq)); g.rotate(rot);
  g.fillStyle = INK; g.beginPath(); g.arc(0, 0, r + max(3, r * 0.06), 0, 7); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill();
  g.fillStyle = INK; const pent = (px, py, q) => { g.beginPath(); for (let i = 0; i < 5; i++) { const a = i * PI * 2 / 5 - PI / 2; g.lineTo(px + cos(a) * q, py + sin(a) * q); } g.closePath(); g.fill(); };
  pent(0, 0, r * 0.34); for (let i = 0; i < 5; i++) { const a = i * PI * 2 / 5 - PI / 2; pent(cos(a) * r * 0.82, sin(a) * r * 0.82, r * 0.22); }
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.arc(-r * 0.35, -r * 0.4, r * 0.25, 0, 7); g.fill(); g.restore(); }
function sqrt1(v) { return Math.sqrt(max(0.3, v)); }
// speed lines behind a moving object at (x, y), moving along (dx, dy) (unit), length L, size r
export function speedLines(g, x, y, dx, dy, L, r, k = 1) { if (k <= 0) return; g.save(); g.strokeStyle = `rgba(255,255,255,${0.75 * k})`; g.lineCap = 'round';
  for (let i = -2; i <= 2; i++) { const ox = -dy * i * r * 0.38, oy = dx * i * r * 0.38, l = L * (1 - 0.18 * abs(i)); g.lineWidth = max(2, r * 0.09); g.beginPath(); g.moveTo(x + ox - dx * r * 1.1, y + oy - dy * r * 1.1); g.lineTo(x + ox - dx * (r * 1.1 + l), y + oy - dy * (r * 1.1 + l)); g.stroke(); }
  g.restore(); }
// an impact burst (white + yellow spikes) at (x, y), size s, 0-1 age f
export function burst(g, x, y, s, f) { if (f < 0 || f > 1) return; g.save(); g.globalAlpha = 1 - f;
  for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * PI + 0.3, d0 = s * (0.4 + 0.6 * f), d1 = s * (0.9 + 0.9 * f); g.strokeStyle = i % 2 ? '#FFE14A' : '#FFFFFF'; g.lineWidth = max(3, s * 0.08);
    g.beginPath(); g.moveTo(x + cos(a) * d0, y + sin(a) * d0); g.lineTo(x + cos(a) * d1, y + sin(a) * d1); g.stroke(); }
  g.restore(); }
