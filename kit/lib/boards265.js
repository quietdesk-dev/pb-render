// kit/lib/boards265.js (W4g 12-18): s265 "What If You Ate Only Instant Noodles" boards + 2D props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s265-ate-only-noodles\facts.md): instant noodles ~0 mg vitamin C; no fruit/veg -> scurvy: tired, easy bruising, red dots round the hair follicles,
// bleeding gums; vitamin C keeps the collagen 'glue' of the blood vessels; scurvy = the old sailors'/pirates' disease; vitamin C fixes it in a couple of weeks.
//   towerBoard {pops}    a kitchen counter: empty noodle cups stack into a tower (one pops on at each time in o.pops), a wall calendar flips the months
//   dotsBoard  {t0}      a macro of his shin (his skin): hairs; tiny red dots pop around each hair, one by one, under a magnifier ring
//   glueBoard  {snap}    a blood-vessel wall of pink cells held by yellow glue strands; the strands thin out and SNAP at o.snap, red leaks between the cells
//   tabletBoard          the doctor's tablet screen: an old pirate ship with a skull flag rocking on the waves, a SCURVY title
// Props (plate px, drawn by the spec at a live hand joint or on a surface): noodleCup, strands, apple, broccoli, tissueRed, bruises, orangeSlice, orangeBowl,
// skullFlag, tablet, steam
import { INK, cl, ss, lerp, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs, hypot, atan2 } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const E = (g, x, y, rx, ry, col, a = 0) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 7); g.fill(); };
const tag = (g, txt, x, y, w, h, col, k = 1) => { if (k <= 0) return; const s = 0.7 + 0.3 * ss(k); g.save(); g.globalAlpha = cl(k * 2); g.translate(x, y); g.scale(s, s);
  g.fillStyle = INK; rr(g, -w / 2 - 7, -h / 2 - 7, w + 14, h + 14, 20); g.fill(); g.fillStyle = col; rr(g, -w / 2, -h / 2, w, h, 15); g.fill();
  fitText(g, txt, 0, 3, w - 28, h - 18, { col: INK, font: '900 {px}px Impact, "Arial Black", sans-serif' }); g.restore(); };

// ---------- props ----------
// a styrofoam instant-noodle cup, its BASE centre at (x, y), s = px per unit (the cup is 100 u tall, 84 u wide at the rim); full = noodles in it; label = text on the band
export function noodleCup(g, x, y, s, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.a || 0); g.lineJoin = 'round';
  g.fillStyle = INK; g.beginPath(); g.moveTo(-47, -104); g.lineTo(47, -104); g.lineTo(36, 4); g.lineTo(-36, 4); g.closePath(); g.fill();
  g.fillStyle = lin(g, -42, 0, 42, 0, [[0, '#E8E2D4'], [0.4, '#FFFFFF'], [1, '#D2CABA']]); g.beginPath(); g.moveTo(-42, -100); g.lineTo(42, -100); g.lineTo(32, 0); g.lineTo(-32, 0); g.closePath(); g.fill();
  g.fillStyle = '#E8322A'; g.beginPath(); g.moveTo(-40, -80); g.lineTo(40, -80); g.lineTo(37, -46); g.lineTo(-37, -46); g.closePath(); g.fill();
  g.fillStyle = '#FFD23A'; g.beginPath(); g.moveTo(-38, -46); g.lineTo(38, -46); g.lineTo(37, -38); g.lineTo(-37, -38); g.closePath(); g.fill();
  if (o.label) { fitText(g, o.label, 0, -62, 70, 28, { col: '#FFFFFF', font: '900 {px}px Impact, "Arial Black", sans-serif' }); }
  else { g.fillStyle = '#FFFFFF'; for (let i = -2; i <= 2; i++) { g.beginPath(); g.arc(i * 14, -63, 4, 0, 7); g.fill(); } }
  if (o.full) { E(g, 0, -101, 43, 9, INK); E(g, 0, -101, 39, 7, '#F2C766'); g.strokeStyle = '#D8A640'; g.lineWidth = 2.4; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-32 + i * 11, -101); g.quadraticCurveTo(-26 + i * 11, -108, -20 + i * 11, -100); g.stroke(); } }
  else { E(g, 0, -101, 43, 9, INK); E(g, 0, -101, 39, 7, '#C9C0AE'); }
  g.restore(); }
// wavy noodle strands from (a) the cup top to (b) the mouth; s = px per unit, t = time (they wiggle and get sucked up)
export function strands(g, a, b, s, t) { g.save(); g.lineCap = 'round'; const d = hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d;
  for (const [col, lw] of [[INK, 5.2], ['#F2C766', 3]]) { g.strokeStyle = col; g.lineWidth = lw * s;
    for (let i = -1; i <= 1; i++) { g.beginPath(); for (let k = 0; k <= 12; k++) { const u = k / 12, w = (5 + 3 * i) * s * sin(u * 9 + t * 14 + i * 2) * (1 - u * 0.7), off = i * 4 * s * (1 - u);
      g.lineTo(lerp(a[0], b[0], u) + nx * (w + off), lerp(a[1], b[1], u) + ny * (w + off)); } g.stroke(); } }
  g.restore(); }
export function steam(g, x, y, s, t) { g.save(); g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const k = (t * 0.8 + i / 3) % 1; g.strokeStyle = `rgba(255,255,255,${0.55 * (1 - k)})`; g.lineWidth = 6 * s;
  g.beginPath(); for (let j = 0; j <= 8; j++) { const v = j / 8; g.lineTo(x + (i - 1) * 22 * s + 10 * s * sin(v * 6 + t * 5 + i), y - (k * 60 + v * 70) * s); } g.stroke(); } g.restore(); }
// a red apple, centre (x, y), radius ~ 50 u * s
export function apple(g, x, y, s, a = 0) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); E(g, 0, 0, 54, 50, INK); E(g, 0, 2, 49, 45, '#E02A2A'); E(g, -18, -14, 14, 10, 'rgba(255,255,255,0.45)', -0.5);
  g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(0, -42); g.lineTo(4, -66); g.stroke(); g.fillStyle = '#3FB54A'; g.beginPath(); g.ellipse(18, -58, 16, 8, -0.4, 0, 7); g.fill(); g.lineWidth = 3; g.stroke(); g.restore(); }
// a broccoli floret standing on its stem base (x, y)
export function broccoli(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = INK; rr(g, -15, -60, 30, 62, 8); g.fill(); g.fillStyle = '#9ED36A'; rr(g, -10, -58, 20, 56, 6); g.fill();
  for (const [cx, cy, r] of [[-30, -78, 30], [30, -78, 30], [0, -98, 34], [-12, -70, 24], [14, -66, 24]]) { E(g, cx, cy, r + 4, r + 4, INK); }
  for (const [cx, cy, r] of [[-30, -78, 30], [30, -78, 30], [0, -98, 34], [-12, -70, 24], [14, -66, 24]]) { E(g, cx, cy, r, r, '#2E9A3A'); E(g, cx - r * 0.3, cy - r * 0.3, r * 0.35, r * 0.3, '#5CC24A'); }
  g.restore(); }
// a crumpled white tissue with one small red spot, centre (x, y)
export function tissueRed(g, x, y, s, a = 0) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.fillStyle = INK; g.beginPath(); g.moveTo(-46, -30); g.lineTo(-12, -44); g.lineTo(30, -38); g.lineTo(48, -6); g.lineTo(34, 34); g.lineTo(-20, 40); g.lineTo(-48, 10); g.closePath(); g.fill();
  g.fillStyle = '#FAFAF6'; g.beginPath(); g.moveTo(-40, -25); g.lineTo(-11, -38); g.lineTo(26, -33); g.lineTo(42, -5); g.lineTo(30, 28); g.lineTo(-18, 34); g.lineTo(-42, 8); g.closePath(); g.fill();
  g.strokeStyle = '#D8D8D0'; g.lineWidth = 3; g.beginPath(); g.moveTo(-20, -20); g.lineTo(5, 0); g.lineTo(-6, 20); g.stroke(); E(g, 14, -8, 10, 7, '#D8283A'); E(g, 10, -10, 4, 3, '#FF6A7A'); g.restore(); }
// purple bruises along the segment a -> b (an arm or a shin), k 0..1 = how dark
export function bruises(g, a, b, r, k = 1) { if (k <= 0) return; g.save(); for (const [u, w, h, rot] of [[0.3, 0.2, 0.13, 0.3], [0.62, 0.15, 0.1, -0.4], [0.82, 0.1, 0.08, 0.8]]) {
    const x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u); E(g, x, y, w * r, h * r, `rgba(96,52,140,${0.55 * k})`, rot); E(g, x + 0.02 * r, y + 0.01 * r, w * 0.55 * r, h * 0.55 * r, `rgba(70,30,110,${0.5 * k})`, rot);
    E(g, x - 0.03 * r, y, w * 1.2 * r, h * 1.2 * r, `rgba(150,170,60,${0.12 * k})`, rot); } g.restore(); }
// tiny red dots along a shin segment (a -> b), n of them popped by k (0..1)
export function legDots(g, a, b, r, k = 1) { if (k <= 0) return; g.save(); const n = 9; for (let i = 0; i < n; i++) { if (k * n < i + 0.5) break; const u = 0.12 + 0.78 * (i / (n - 1)), sx = 0.09 * r * sin(i * 2.3);
    E(g, lerp(a[0], b[0], u) + sx, lerp(a[1], b[1], u), 0.035 * r, 0.035 * r, '#D41E2E'); } g.restore(); }
// an orange slice (wedge) held at (x, y), pointing at angle a
export function orangeSlice(g, x, y, s, a = 0) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.fillStyle = INK; g.beginPath(); g.arc(0, 0, 44, PI, 2 * PI); g.closePath(); g.fill();
  g.fillStyle = '#FF8A1E'; g.beginPath(); g.arc(0, -2, 39, PI, 2 * PI); g.closePath(); g.fill(); g.fillStyle = '#FFC24A'; g.beginPath(); g.arc(0, -4, 31, PI, 2 * PI); g.closePath(); g.fill();
  g.strokeStyle = '#FF9A2A'; g.lineWidth = 3; for (let i = 1; i < 5; i++) { const an = PI + i * PI / 5; g.beginPath(); g.moveTo(0, -4); g.lineTo(31 * cos(an), -4 + 31 * sin(an)); g.stroke(); } g.restore(); }
// a bowl of whole oranges standing on a surface at (x, y = the bowl's base)
export function orangeBowl(g, x, y, s, t = 0) { g.save(); g.translate(x, y); g.scale(s, s);
  for (const [cx, cy] of [[-48, -78], [0, -96], [48, -78], [-22, -118], [26, -120]]) { E(g, cx, cy, 34, 34, INK); E(g, cx, cy, 30, 30, '#FF8A1E'); E(g, cx - 9, cy - 9, 9, 7, 'rgba(255,255,255,0.45)'); E(g, cx + 4, cy - 27, 5, 3, '#3FB54A'); }
  g.fillStyle = INK; g.beginPath(); g.moveTo(-96, -74); g.quadraticCurveTo(0, 40, 96, -74); g.closePath(); g.fill(); g.fillStyle = lin(g, 0, -74, 0, 0, [[0, '#4FB8E8'], [1, '#2A7AC8']]); g.beginPath(); g.moveTo(-88, -70); g.quadraticCurveTo(0, 30, 88, -70); g.closePath(); g.fill();
  g.restore(); }
// a paper skull flag on a stick: the stick's grip point (x, y) in the fist, the flag at the top; wave t
export function skullFlag(g, x, y, s, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = INK; rr(g, -6, -230, 12, 250, 5); g.fill(); g.fillStyle = '#B07A3A'; rr(g, -3, -226, 6, 242, 3); g.fill();
  const wv = (u) => 8 * sin(u * 0.05 + t * 9); g.fillStyle = INK; g.beginPath(); g.moveTo(4, -228); for (let u = 0; u <= 150; u += 15) g.lineTo(4 + u, -232 + wv(u)); for (let u = 150; u >= 0; u -= 15) g.lineTo(4 + u, -128 + wv(u)); g.closePath(); g.fill();
  g.fillStyle = '#1C1C22'; g.beginPath(); g.moveTo(9, -223); for (let u = 0; u <= 140; u += 14) g.lineTo(9 + u, -226 + wv(u)); for (let u = 140; u >= 0; u -= 14) g.lineTo(9 + u, -134 + wv(u)); g.closePath(); g.fill();
  const cx = 80, cy = -186 + wv(76); E(g, cx, cy, 24, 22, '#F4F0E6'); g.fillStyle = '#F4F0E6'; g.fillRect(cx - 12, cy + 14, 24, 12); E(g, cx - 9, cy - 2, 6, 7, '#1C1C22'); E(g, cx + 9, cy - 2, 6, 7, '#1C1C22');
  g.strokeStyle = '#F4F0E6'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - 34, cy + 22); g.lineTo(cx + 34, cy + 44); g.moveTo(cx - 34, cy + 44); g.lineTo(cx + 34, cy + 22); g.stroke(); g.restore(); }
// a tablet held at its lower-middle edge (x, y): the screen shows the pirate ship (mini)
export function tablet(g, x, y, s, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = INK; rr(g, -120, -170, 240, 176, 22); g.fill(); g.fillStyle = '#2A2E3A'; rr(g, -113, -163, 226, 162, 17); g.fill();
  g.save(); rr(g, -103, -153, 206, 142, 8); g.clip(); g.translate(-103, -153); g.scale(206 / 1080, 142 / 745); shipScene(g, t, 1); g.restore(); g.restore(); }

// a pop-up tag above a held cup (centre x, y; w x h px) with a pointer down to (px, py)
export function cupTag(g, txt, x, y, w, h, px, py, k = 1) { if (k <= 0) return; g.save(); g.globalAlpha = cl(k * 2); g.fillStyle = INK; g.beginPath(); g.moveTo(px - 0.12 * h, y + h / 2); g.lineTo(px, py - 4); g.lineTo(px + 0.12 * h, y + h / 2); g.fill();
  const s = 0.7 + 0.3 * ss(k); g.translate(x, y); g.scale(s, s); g.fillStyle = INK; rr(g, -w / 2 - 6, -h / 2 - 6, w + 12, h + 12, 16); g.fill(); g.fillStyle = '#FFD23A'; rr(g, -w / 2, -h / 2, w, h, 12); g.fill();
  fitText(g, txt, 0, 2, w - 20, h - 14, { col: INK, font: '900 {px}px Impact, "Arial Black", sans-serif' }); g.restore(); }
// ---------- the pirate ship scene (1080 x 745 units), used full size by tabletBoard and tiny on the tablet ----------
function shipScene(g, u, mini) { g.fillStyle = lin(g, 0, 0, 0, 745, [[0, '#FF9A4A'], [0.6, '#FFD27A'], [1, '#FFE6A6']]); g.fillRect(0, 0, 1080, 745); E(g, 820, 250, 90, 90, '#FFF4C0');
  const bob = 30 * sin(u * 3.4), tilt = 0.09 * sin(u * 3.4 + 0.6); g.save(); g.translate(mini ? 0 : -120 + 160 * u, 0);
  g.save(); g.translate(520, 500 + bob); g.rotate(tilt);
  g.fillStyle = INK; g.beginPath(); g.moveTo(-330, -40); g.lineTo(330, -60); g.lineTo(250, 90); g.lineTo(-250, 90); g.closePath(); g.fill(); g.fillStyle = '#7A4A26'; g.beginPath(); g.moveTo(-318, -32); g.lineTo(318, -52); g.lineTo(244, 82); g.lineTo(-244, 82); g.closePath(); g.fill();
  g.fillStyle = '#5A341A'; for (let i = 0; i < 3; i++) g.fillRect(-280 + i * 0, -10 + i * 28, 560, 6); g.fillStyle = '#F2C230'; for (let i = -2; i <= 2; i++) { g.beginPath(); g.arc(i * 100, 10, 12, 0, 7); g.fill(); }
  for (const [mx, h] of [[-120, 400], [120, 340]]) { g.fillStyle = INK; g.fillRect(mx - 10, -40 - h, 20, h); g.fillStyle = '#F4ECD8'; g.beginPath(); g.moveTo(mx + 10, -30 - h + 40); g.quadraticCurveTo(mx + 150, -h * 0.55, mx + 10, -60); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); }
  g.save(); g.translate(-110, -440); g.rotate(0.05 * sin(u * 6)); g.fillStyle = '#1C1C22'; g.fillRect(0, 0, 130, 86); const cx = 62, cy = 34; E(g, cx, cy, 20, 18, '#F4F0E6'); E(g, cx - 7, cy - 2, 5, 6, '#1C1C22'); E(g, cx + 7, cy - 2, 5, 6, '#1C1C22');
  g.strokeStyle = '#F4F0E6'; g.lineWidth = 6; g.beginPath(); g.moveTo(cx - 28, cy + 18); g.lineTo(cx + 28, cy + 36); g.moveTo(cx - 28, cy + 36); g.lineTo(cx + 28, cy + 18); g.stroke(); g.restore();
  g.restore(); g.restore();
  g.fillStyle = lin(g, 0, 560, 0, 745, [[0, '#2A8AE0'], [1, '#0E4AA8']]); g.beginPath(); g.moveTo(0, 745); for (let x = 0; x <= 1080; x += 30) g.lineTo(x, 575 + 14 * sin(x * 0.02 + u * 3)); g.lineTo(1080, 745); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 6; for (let i = 0; i < 3; i++) { g.beginPath(); for (let x = 0; x <= 1080; x += 30) g.lineTo(x, 615 + i * 42 + 8 * sin(x * 0.03 + u * 4 + i)); g.stroke(); } }

// ---------- towerBoard: months of noodles (empty cups stack into a tower; the calendar flips) ----------
export function towerBoard(g, u, o = {}) { const pops = o.pops || [0.1, 0.5, 0.9, 1.3];
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2E8A7A'], [0.68, '#3FA898'], [0.681, '#F2A23A'], [1, '#D8822A']]); g.fillRect(0, 0, 1080, 1920);
  g.strokeStyle = 'rgba(255,255,255,0.14)'; g.lineWidth = 4; for (let y = 120; y < 1300; y += 110) { g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); }
  glow(g, 540, 700, 760, 'rgba(255,240,200,1)', 0.25);
  // the counter edge
  g.fillStyle = INK; g.fillRect(0, 1300, 1080, 24); g.fillStyle = '#FFFFFF'; g.fillRect(0, 1306, 1080, 10);
  // the calendar (right, high): months flip at each pop
  const mi = pops.filter((p) => u > p).length, months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY'], cx = 820, cy = 330;
  g.save(); g.translate(cx, cy); g.rotate(0.04); g.fillStyle = INK; rr(g, -150, -170, 300, 330, 22); g.fill(); g.fillStyle = '#FFFFFF'; rr(g, -142, -162, 284, 314, 16); g.fill(); g.fillStyle = '#E8322A'; rr(g, -142, -162, 284, 96, 16); g.fill();
  const fl = ss(((u - (pops[mi - 1] ?? -9)) / 0.25)); fitText(g, months[min(mi, 4)], 0, -112, 240, 76, { col: '#FFFFFF', font: '900 {px}px Impact, "Arial Black", sans-serif' });
  g.strokeStyle = '#D8D8D8'; g.lineWidth = 3; for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { g.strokeRect(-120 + c * 48, -50 + r * 48, 40, 40); }
  g.strokeStyle = '#E8322A'; g.lineWidth = 7; for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { if ((r * 5 + c) / 20 < fl) { g.beginPath(); g.moveTo(-114 + c * 48, -44 + r * 48); g.lineTo(-86 + c * 48, -16 + r * 48); g.moveTo(-86 + c * 48, -44 + r * 48); g.lineTo(-114 + c * 48, -16 + r * 48); g.stroke(); } }
  g.restore();
  // the tower: 3 cups at the start, +2 per pop, bottom row widest
  const n = 3 + 2 * mi + (u > (pops[mi - 1] ?? -9) + 0.12 ? 0 : -1), sC = 1.6, rows = [[-1, 0], [1, 0], [0, 1], [-2, 0], [2, 0], [-1, 1], [1, 1], [0, 2], [-1.5, 2], [0.5, 3], [-0.5, 3]];
  const order = [0, 1, 2, 3, 4, 5, 6, 7, 9, 8, 10];
  for (let i = 0; i < min(n, rows.length); i++) { const [cxu, row] = rows[order[i]], last = i === n - 1, dropK = last ? ss((u - (pops[mi - 1] ?? 0)) / 0.18) : 1;
    noodleCup(g, 430 + cxu * 136 * sC / 1.6, 1300 - row * 104 * sC - (1 - dropK) * 120, sC, { a: 0.03 * sin(i * 3.1) }); }
  // one steaming full cup in front
  noodleCup(g, 820, 1520, 2.2, { full: 1 }); steam(g, 820, 1520 - 230, 2.0, u);
  tag(g, 'EVERY MEAL', 540, 1760, 520, 110, '#FFD23A', ss(u / 0.3));
  grain(g, u); vig(g, 0.2); }

// ---------- dotsBoard: red dots pop around each hair on his shin (his own skin) ----------
export function dotsBoard(g, u, o = {}) { const sk = o.skin || '#B07A52', t0 = o.t0 ?? 0.15, drift = 90 * u;
  g.fillStyle = lin(g, 0, 0, 1080, 1920, [[0, shade(sk, 0.08)], [1, shade(sk, -0.12)]]); g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(0, -drift);
  // skin texture: soft pores
  let sd = 265; const R = () => rnd(sd++); for (let i = 0; i < 160; i++) { E(g, R() * 1080, R() * 2100, 3 + R() * 4, 2 + R() * 3, shade(sk, -0.06 - 0.06 * R())); }
  // hairs + follicles; the dots pop in one by one
  let s2 = 77; const R2 = () => rnd(s2++), H = []; for (let i = 0; i < 22; i++) H.push([90 + R2() * 900, 150 + R2() * 1800, -0.5 + 0.3 * R2(), R2()]);
  H.forEach(([x, y, a, q], i) => { const k = ss((u - t0 - 0.045 * i) / 0.15);
    if (k > 0) { glow(g, x, y, 48, 'rgba(230,30,50,1)', 0.35 * k); E(g, x, y, 30 * k, 30 * k, '#C81E2E'); E(g, x - 6, y - 6, 7 * k, 6 * k, 'rgba(255,140,150,0.8)'); }
    E(g, x, y, 7, 7, shade(sk, -0.45)); g.strokeStyle = '#2A1A14'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 40 * cos(a) + 10 * sin(u * 2 + q * 5), y + 60 * sin(a) - 20, x + 90 * cos(a), y - 70 + 80 * sin(a)); g.stroke(); });
  g.restore();
  // the magnifier ring (moves slowly), darker outside it
  const mx = 540 + 150 * sin(u * 2.2), my = 880 + 110 * cos(u * 1.9), mr = 450;
  g.save(); g.beginPath(); g.rect(0, 0, 1080, 1920); g.arc(mx, my, mr, 0, 7, true); g.fillStyle = 'rgba(20,10,30,0.42)'; g.fill('evenodd'); g.restore();
  g.strokeStyle = INK; g.lineWidth = 40; g.beginPath(); g.arc(mx, my, mr + 18, 0, 7); g.stroke(); g.strokeStyle = '#3A3A44'; g.lineWidth = 28; g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 10; g.beginPath(); g.arc(mx, my, mr - 30, 3.6, 4.4); g.stroke();
  g.fillStyle = INK; g.save(); g.translate(mx + (mr + 10) * 0.7, my + (mr + 10) * 0.7); g.rotate(-PI / 4); rr(g, -40, 0, 80, 380, 26); g.fill(); g.fillStyle = '#E8322A'; rr(g, -30, 10, 60, 360, 20); g.fill(); g.restore();
  tag(g, 'HIS LEG', 300, 1680, 380, 100, '#FFFFFF', ss((u - 0.05) / 0.3));
  grain(g, u); vig(g, 0.2); }

// ---------- glueBoard: the glue holding his blood-vessel wall breaks down ----------
export function glueBoard(g, u, o = {}) { const snap = o.snap ?? 1.2, k = ss((u - snap) / 0.35), thin = ss((u - 0.1) / (snap - 0.1));
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#5A0E2A'], [0.5, '#8A1A3A'], [1, '#4A0A22']]); g.fillRect(0, 0, 1080, 1920);
  glow(g, 540, 900, 800, 'rgba(255,120,140,1)', 0.22);
  // blood flowing in the vessel (top) with red cells sliding
  g.fillStyle = '#B01A2A'; g.fillRect(0, 180, 1080, 560); for (let i = 0; i < 9; i++) { const x = ((i * 160 + u * 260) % 1240) - 80, y = 300 + (i % 3) * 150; E(g, x, y, 62, 30, INK); E(g, x, y, 56, 25, '#E8323E'); E(g, x, y, 26, 10, '#B81A28'); }
  // the wall: rows of pink cells (bricks); glue strands between them
  const W = 200, Hh = 120, y0 = 760;
  for (let r = 0; r < 5; r++) for (let c = -1; c < 7; c++) { const x = c * W + (r % 2 ? W / 2 : 0) + 30, y = y0 + r * (Hh + 26);
      const gap = k * (10 + 26 * ((r * 7 + c * 3) % 5) / 5), dx = gap * ((c % 2) ? 1 : -1) * 0.6, dy = gap * 0.5;
      // glue strands to the right + below (yellow), thin and snap
      if (k < 1) { g.globalAlpha = 1 - k; g.strokeStyle = '#FFD23A'; g.lineWidth = lerp(16, 5, thin); for (const s of [0.25, 0.75]) { g.beginPath(); g.moveTo(x + W - 22, y + Hh * s); g.lineTo(x + W + 4, y + Hh * s); g.stroke(); g.beginPath(); g.moveTo(x + W * s, y + Hh - 10); g.lineTo(x + W * s, y + Hh + 22); g.stroke(); } g.globalAlpha = 1; }
      g.fillStyle = INK; rr(g, x + dx, y + dy, W - 18, Hh, 30); g.fill(); g.fillStyle = lin(g, x, y, x, y + Hh, [[0, '#FFB2C2'], [1, '#E87A92']]); rr(g, x + dx + 6, y + dy + 6, W - 30, Hh - 12, 24); g.fill(); E(g, x + dx + W / 2 - 9, y + dy + Hh / 2, 20, 16, '#C8506A'); }
  // red leaks out through the gaps after the snap
  if (k > 0) { for (let i = 0; i < 7; i++) { const x = 130 + i * 140, len = 120 + 520 * ss((u - snap - 0.05 * i) / 0.8); g.fillStyle = '#D81E2E'; g.beginPath(); g.moveTo(x - 14, y0 - 10); g.quadraticCurveTo(x - 20, y0 + len * 0.6, x, y0 + len); g.quadraticCurveTo(x + 20, y0 + len * 0.6, x + 14, y0 - 10); g.fill(); E(g, x, y0 + len, 22, 26, '#D81E2E'); } }
  tag(g, 'GLUE', 300, 1660, 300, 110, '#FFD23A', ss((u - 0.15) / 0.3) * (1 - k));
  tag(g, 'NO VITAMIN C', 640, 1800, 520, 100, '#FFFFFF', ss((u - 0.35) / 0.3));
  if (k > 0) tag(g, 'LEAKS', 760, 1660, 300, 110, '#FF5A6A', k);
  grain(g, u); vig(g, 0.22); }

// ---------- tabletBoard: the old pirate disease ----------
export function tabletBoard(g, u, o = {}) { g.fillStyle = '#1A2238'; g.fillRect(0, 0, 1080, 1920); glow(g, 540, 900, 760, 'rgba(120,170,255,1)', 0.25);
  const s = 1 + 0.08 * u; g.save(); g.translate(540, 960); g.scale(s, s); g.translate(-540, -960);
  g.fillStyle = INK; rr(g, 40, 380, 1000, 1160, 70); g.fill(); g.fillStyle = '#30343F'; rr(g, 56, 396, 968, 1128, 58); g.fill();
  g.save(); rr(g, 90, 430, 900, 1060, 22); g.clip(); g.translate(90, 600); g.scale(900 / 1080, 900 / 1080); shipScene(g, u, 0); g.restore();
  g.fillStyle = '#1C1C22'; rr(g, 90, 430, 900, 170, 22); g.fill(); fitText(g, 'SCURVY', 540, 515, 760, 130, { col: '#FFD23A', font: '900 {px}px Impact, "Arial Black", sans-serif' });
  g.restore();
  tag(g, 'THE PIRATE DISEASE', 540, 1700, 820, 120, '#FFFFFF', ss((u - 0.2) / 0.3));
  grain(g, u); vig(g, 0.2); }
