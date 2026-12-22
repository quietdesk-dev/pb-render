// kit/lib/boards262.js (W3k 12-18): s262 "What If You Barely Drank Any Water" boards + 2D props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s262-skipped-water-er\facts.md): dark yellow pee = a dehydration sign (Mayo); stuff in pee clumps into a stone (KidsHealth, NIDDK); a stone can get
// stuck in the ureter, the tube to the bladder, and a CT scan shows it (Harvard, NIDDK). Cartoon, no gore.
//   chartBoard {at}            the bathroom wall: a PEE CHECK chart (pale -> dark), the marker slides down to DARK on o.at, the swatch pulses
//   kidneyBoard {clumpAt, stoneAt}  inside the kidney: yellow pee flows through, glittering crystals drift, CLUMP together at clumpAt, a jagged stone at stoneAt
//   scanBoard262 {stuckAt}     the ER scan screen: kidney -> tube -> bladder, the white stone slides down the tube and STICKS at stuckAt (red ring pulses)
// Props (plate px, drawn by the spec at a live hand joint or on a surface): waterGlass, sodaCan, ivBag, scanFilm, stoneCup, jug, tallySign, sweat, painPulse
import { INK, cl, ss, lerp, rnd, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const ell = (g, x, y, a, b, r, col) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); if (col) { g.fillStyle = col; g.fill(); } };
const SW = ['#FFFBD6', '#FFF3A0', '#FFE45A', '#F7C82A', '#E8A214', '#C97A10'];   // pale -> dark yellow (the chart everyone knows)

function tiles(g, base) {   // a bathroom wall: tiles, a cobalt band, warm light
  g.fillStyle = base; g.fillRect(0, 0, 1080, 1920);
  for (let y = 0; y < 1920; y += 135) for (let x = (y / 135) % 2 ? -67 : 0; x < 1080; x += 135) { g.fillStyle = shade(base, 0.08 * (rnd(x * 3 + y) - 0.5) * 2); rr(g, x + 5, y + 5, 125, 125, 10); g.fill(); g.fillStyle = 'rgba(255,255,255,0.22)'; rr(g, x + 14, y + 14, 44, 16, 8); g.fill(); }
  g.fillStyle = '#2A4AC8'; g.fillRect(0, 1640, 1080, 80); g.fillStyle = '#16205A'; g.fillRect(0, 1720, 1080, 200);
  g.fillStyle = rad(g, 300, -80, 60, 1400, [[0, 'rgba(255,240,190,0.6)'], [1, 'rgba(255,240,190,0)']]); g.fillRect(0, 0, 1080, 1920); }

export function chartBoard(g, u, o = {}) { const at = o.at ?? 0.9, k = ss((u - 0.15) / max(0.3, at - 0.15)), push = 1 + 0.06 * ss(u / 2);
  tiles(g, '#2EC4B6');
  g.save(); g.translate(540, 800); g.scale(push, push); g.rotate(-0.03 + 0.01 * sin(u * 2));
  g.fillStyle = 'rgba(0,0,0,0.25)'; rr(g, -330, -640, 690, 1300, 30); g.fill();                       // shadow
  g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 8; rr(g, -350, -660, 700, 1300, 30); g.fill(); g.stroke();
  for (const [tx, ty] of [[-300, -660], [300, -660]]) { g.save(); g.translate(tx, ty); g.rotate(tx < 0 ? -0.5 : 0.5); g.fillStyle = 'rgba(255,240,170,0.85)'; g.fillRect(-60, -20, 120, 40); g.restore(); }   // tape
  g.fillStyle = '#2A4AC8'; rr(g, -320, -630, 640, 170, 20); g.fill(); fitText(g, 'PEE CHECK', 0, -545, 580, 130, { col: '#FFFFFF' });
  const top = -420, hS = 160;
  for (let i = 0; i < 6; i++) { const y = top + i * hS; g.fillStyle = SW[i]; g.strokeStyle = INK; g.lineWidth = 6; rr(g, -220, y, 440, hS - 22, 18); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.4)'; rr(g, -200, y + 12, 160, 22, 11); g.fill(); }
  fitText(g, 'GOOD', 0, top + hS / 2 - 11, 300, 80, { col: '#2E8A3A' });
  const pulse = ss((u - at) / 0.15) * (0.5 + 0.5 * sin(u * 14)), yD = top + 5 * hS + (hS - 22) / 2;
  if (u > at) { g.strokeStyle = `rgba(232,40,40,${0.6 + 0.4 * pulse})`; g.lineWidth = 12 + 6 * pulse; rr(g, -236, top + 5 * hS - 16, 472, hS + 10, 24); g.stroke(); fitText(g, 'DARK', 0, yD, 300, 90, { col: '#5A2A00' }); }
  const my = lerp(top + 60, yD, k) + 6 * sin(u * 9) * (1 - k);                                         // the marker arrow slides down the chart
  g.save(); g.translate(250, my); g.fillStyle = '#E8282E'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(0, 0); g.lineTo(90, -55); g.lineTo(90, -22); g.lineTo(170, -22); g.lineTo(170, 22); g.lineTo(90, 22); g.lineTo(90, 55); g.closePath(); g.fill(); g.stroke(); g.restore();
  g.restore();
  glow(g, 540, 1500, 260, 'rgba(255,200,60,1)', 0.25 + 0.15 * sin(u * 3)); }

// inside the kidney: a big bean cross-section in a warm body world, a yellow stream, drifting crystals that clump into a stone
export function kidneyBoard(g, u, o = {}) { const cA = o.clumpAt ?? 0.4, sA = o.stoneAt ?? 1.4, kc = ss((u - cA) / 0.7), ks = ss((u - sA) / 0.25), push = 1 + 0.08 * ss(u / 2.4);
  g.fillStyle = rad(g, 540, 900, 80, 1400, [[0, '#B8364A'], [0.6, '#7A1A3A'], [1, '#3A0A24']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 18; i++) { const x = 1080 * rnd(i + 5), y = (1920 * rnd(i + 30) + 40 * u * (0.5 + rnd(i))) % 1920; g.fillStyle = `rgba(255,150,170,${0.08 + 0.08 * rnd(i + 2)})`; ell(g, x, y, 60 + 90 * rnd(i + 8), 40 + 60 * rnd(i + 9), rnd(i) * 3); }
  g.save(); g.translate(540, 930); g.scale(push, push);
  g.save(); g.beginPath(); g.moveTo(-60, -620); g.bezierCurveTo(-520, -640, -560, 620, -60, 620); g.bezierCurveTo(200, 620, 330, 420, 200, 150); g.bezierCurveTo(140, 40, 140, -40, 200, -150); g.bezierCurveTo(330, -420, 200, -620, -60, -620); g.closePath();
  g.fillStyle = lin(g, -500, -600, 300, 600, [[0, '#E0566A'], [1, '#A8283E']]); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); g.clip();
  for (let i = 0; i < 7; i++) { const a = -1.2 + i * 0.4; g.fillStyle = 'rgba(255,190,190,0.35)'; ell(g, -170 + 260 * cos(a), 330 * sin(a) * 1.4, 70, 30, a, null); g.fill(); }   // pyramids
  g.fillStyle = lin(g, -200, 0, 400, 0, [[0, '#FFE45A'], [1, '#F7C82A']]); g.beginPath(); g.moveTo(-230, -380); g.bezierCurveTo(-60, -260, -60, 260, -230, 380); g.lineTo(-150, 380); g.bezierCurveTo(60, 200, 60, -40, 240, 0); g.bezierCurveTo(60, 40, 60, -200, -150, -380); g.closePath(); g.fill(); g.strokeStyle = 'rgba(120,60,0,0.6)'; g.lineWidth = 5; g.stroke();
  g.restore();
  g.fillStyle = '#F7C82A'; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(200, -40); g.bezierCurveTo(330, -20, 380, 300, 330, 900); g.lineTo(240, 900); g.bezierCurveTo(280, 300, 250, 60, 200, 40); g.closePath(); g.fill(); g.stroke();   // the tube out
  const C = [-60, 40];
  for (let i = 0; i < 22; i++) { const a = rnd(i) * 7, d = 150 + 190 * rnd(i + 3), x0 = C[0] + d * cos(a) + 30 * sin(u * 2 + i), y0 = C[1] + 1.4 * d * sin(a) + 30 * cos(u * 1.7 + i), k = kc * (0.7 + 0.3 * rnd(i + 1)), x = lerp(x0, C[0] + 40 * cos(a), k), y = lerp(y0, C[1] + 40 * sin(a), k);
    if (ks > 0.9) continue; const s = 18 + 16 * rnd(i + 4); g.save(); g.translate(x, y); g.rotate(u * 2 * (rnd(i) - 0.5) + i); g.fillStyle = i % 3 ? '#FFF6D0' : '#F2E6A8'; g.strokeStyle = INK; g.lineWidth = 4;
    g.beginPath(); g.moveTo(0, -s); g.lineTo(s * 0.8, 0); g.lineTo(0, s); g.lineTo(-s * 0.8, 0); g.closePath(); g.fill(); g.stroke(); g.restore(); glow(g, x, y, 26, 'rgba(255,255,220,1)', 0.25 * (0.5 + 0.5 * sin(u * 8 + i))); }
  if (ks > 0) { const R = 105 * ks; g.save(); g.translate(C[0], C[1] + 4 * sin(u * 6)); g.rotate(0.3); g.fillStyle = '#E8D6A0'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath();
    for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2, rr2 = R * (i % 2 ? 0.72 : 1.08) * (0.9 + 0.2 * rnd(i)); g.lineTo(rr2 * cos(a), rr2 * sin(a)); } g.closePath(); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.55)'; ell(g, -R * 0.3, -R * 0.35, R * 0.25, R * 0.14, -0.5, null); g.fill(); g.restore(); glow(g, C[0], C[1], 160, 'rgba(255,240,170,1)', 0.5 * ks * (0.6 + 0.4 * sin(u * 10))); }
  g.restore();
  fitText(g, 'KIDNEY', 540, 290, 560, 120, { col: '#FFFFFF', stroke: [INK, 14] }); }

// the ER scan screen: a CT look; the stone slides down the tube and sticks
export function scanBoard262(g, u, o = {}) { const at = o.stuckAt ?? 0.5, k = ss(u / max(0.3, at)), push = 1 + 0.06 * ss(u / 2);
  g.fillStyle = '#1C2A4A'; g.fillRect(0, 0, 1080, 1920); g.fillStyle = '#0E1426'; rr(g, 60, 150, 960, 1620, 50); g.fill(); g.strokeStyle = '#5A6A8E'; g.lineWidth = 16; g.stroke();
  g.save(); rr(g, 90, 180, 900, 1560, 36); g.clip(); g.fillStyle = rad(g, 540, 960, 60, 1000, [[0, '#33456E'], [1, '#05080F']]); g.fillRect(0, 0, 1080, 1920);
  g.translate(540, 960); g.scale(push, push); g.translate(-540, -1160);
  g.strokeStyle = 'rgba(200,220,255,0.18)'; g.lineWidth = 26; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(540, 600 + i * 120, 420, 60, 0, PI * 1.05, PI * 1.95); g.stroke(); }   // ribs
  g.fillStyle = 'rgba(220,230,255,0.25)'; for (let i = 0; i < 9; i++) { rr(g, 840, 380 + i * 130, 70, 100, 16); g.fill(); }   // spine
  g.fillStyle = 'rgba(225,235,255,0.75)'; g.beginPath(); g.ellipse(420, 640, 150, 230, 0.15, 0, 7); g.fill();                 // kidney
  g.fillStyle = '#05080F'; g.beginPath(); g.ellipse(500, 650, 50, 90, 0.15, 0, 7); g.fill();
  g.strokeStyle = 'rgba(225,235,255,0.7)'; g.lineWidth = 30; g.lineCap = 'round'; g.beginPath(); g.moveTo(520, 700); g.bezierCurveTo(600, 900, 520, 1150, 540, 1340); g.stroke();   // the tube
  g.fillStyle = 'rgba(225,235,255,0.6)'; g.beginPath(); g.ellipse(540, 1440, 190, 130, 0, 0, 7); g.fill();                      // bladder
  const sx = lerp(540, 562, k), sy = lerp(760, 1000, k) + (u > at ? 0 : 0); const ring = u > at ? 0.5 + 0.5 * sin((u - at) * 12) : 0;
  glow(g, sx, sy, 90, 'rgba(255,255,255,1)', 0.7); g.fillStyle = '#FFFFFF'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2, r = (i % 2 ? 16 : 26); g.lineTo(sx + r * cos(a), sy + r * sin(a)); } g.closePath(); g.fill();
  if (u > at) { g.strokeStyle = `rgba(255,60,60,${0.7 + 0.3 * ring})`; g.lineWidth = 12; g.beginPath(); g.arc(sx, sy, 70 + 20 * ring, 0, 7); g.stroke(); }
  for (let y = 0; y < 1920; y += 8) { g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(0, y, 1080, 3); }
  const sl = ((u * 0.9) % 1) * 1920; g.fillStyle = 'rgba(120,200,255,0.18)'; g.fillRect(0, sl - 30, 1080, 60);
  g.restore();
  if (o.lab) { fitText(g, 'KIDNEY', 730, 400, 230, 80, { col: '#9FD0FF', stroke: ['#0E1426', 12] }); fitText(g, 'BLADDER', 540, 1240, 280, 80, { col: '#FFFFFF', stroke: ['#0E1426', 14] }); }   // K14: labels beside / on the organ, not half over it
  else { fitText(g, 'KIDNEY', 300, 260, 300, 80, { col: '#9FD0FF' }); fitText(g, 'BLADDER', 790, 1240, 300, 80, { col: '#9FD0FF' }); }
  if (u > at) fitText(g, 'STONE', 790, 800, 300, 90, { col: '#FF6A6A' });
  g.fillStyle = '#3CF08A'; g.beginPath(); g.arc(150, 1700, 14 + 4 * sin(u * 6), 0, 7); g.fill(); }

// ---------- props (plate px) ----------
export function waterGlass(g, x, y, s, t = 0) {   // a tall full glass of water standing at (x, y = its base)
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = 'rgba(120,200,255,0.75)'; g.beginPath(); g.moveTo(-40, -150); g.lineTo(-32, 0); g.lineTo(32, 0); g.lineTo(40, -150); g.closePath(); g.fill();
  g.fillStyle = 'rgba(200,240,255,0.9)'; ell(g, 0, -150 + 3 * sin(t * 6), 40, 8, 0, null); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(-46, -175); g.lineTo(-34, 0); g.lineTo(34, 0); g.lineTo(46, -175); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.7)'; g.fillRect(-30, -160, 10, 140); g.restore(); }
export function sodaCan(g, x, y, s, a = 0) {   // a red can, its centre at (x, y)
  g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.fillStyle = lin(g, -30, 0, 30, 0, [[0, '#B0141E'], [0.45, '#F2343E'], [1, '#8A0E16']]); g.strokeStyle = INK; g.lineWidth = 5; rr(g, -30, -55, 60, 110, 10); g.fill(); g.stroke();
  g.fillStyle = '#C8CCD4'; rr(g, -28, -62, 56, 12, 5); g.fill(); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(-26, 10); g.bezierCurveTo(-5, -10, 5, 25, 26, 0); g.lineTo(26, 10); g.bezierCurveTo(5, 35, -5, 0, -26, 20); g.fill(); g.restore(); }
export function ivBag(g, x, y, s, t = 0) {   // a clear fluid bag hanging from its top hook at (x, y), drip chamber + falling drops
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(0, -20); g.lineTo(0, 10); g.stroke();
  g.fillStyle = 'rgba(210,240,255,0.85)'; rr(g, -60, 10, 120, 170, 22); g.fill(); g.stroke(); g.fillStyle = 'rgba(120,200,255,0.6)'; rr(g, -54, 60, 108, 115, 16); g.fill();
  g.fillStyle = '#FFFFFF'; rr(g, -36, 26, 72, 26, 6); g.fill(); g.fillStyle = '#2A4AC8'; g.fillRect(-26, 34, 52, 8);
  g.fillStyle = 'rgba(220,240,255,0.9)'; rr(g, -14, 186, 28, 60, 8); g.fill(); g.stroke(); const d = (t * 1.6) % 1; g.fillStyle = '#5AB8FF'; ell(g, 0, 196 + 40 * d, 6, 9, 0, null); g.fill();
  g.strokeStyle = 'rgba(230,240,255,0.9)'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 246); g.lineTo(0, 420); g.stroke(); g.restore(); }
export function scanFilm(g, x, y, s, a = 0, t = 0) {   // a dark scan sheet held at its bottom corner (x, y)
  g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.fillStyle = '#121A30'; g.strokeStyle = INK; g.lineWidth = 6; rr(g, -20, -230, 170, 230, 10); g.fill(); g.stroke();
  g.fillStyle = 'rgba(220,235,255,0.75)'; ell(g, 45, -165, 30, 45, 0.15, null); g.fill(); g.strokeStyle = 'rgba(220,235,255,0.7)'; g.lineWidth = 8; g.beginPath(); g.moveTo(60, -130); g.quadraticCurveTo(80, -80, 70, -40); g.stroke();
  g.fillStyle = 'rgba(220,235,255,0.6)'; ell(g, 70, -30, 40, 22, 0, null); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(73, -95, 7, 0, 7); g.fill();
  g.strokeStyle = `rgba(255,60,60,${0.6 + 0.4 * sin(t * 10)})`; g.lineWidth = 4; g.beginPath(); g.arc(73, -95, 18, 0, 7); g.stroke(); g.restore(); }
export function stoneCup(g, x, y, s, t = 0) {   // a clear little cup held at its middle (x, y), a tiny stone inside, sparkles
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = 'rgba(220,240,255,0.55)'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(-44, -60); g.lineTo(-34, 50); g.lineTo(34, 50); g.lineTo(44, -60); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#C8A878'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2, r = i % 2 ? 7 : 11; g.lineTo(r * cos(a), 36 + r * sin(a)); } g.closePath(); g.fill(); g.stroke(); g.restore();
  for (let i = 0; i < 3; i++) { const ph = (t * 1.5 + i / 3) % 1, a = -1.2 + i * 1.1; glow(g, x + 70 * s * cos(a), y - 40 * s + 60 * s * sin(a), 22 * s * sin(PI * ph), 'rgba(255,255,200,1)', 0.9); } }
export function jug(g, x, y, s, t = 0) {   // a giant water jug standing at (x, y = its base), sloshing water line
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = 'rgba(150,215,255,0.7)'; g.strokeStyle = INK; g.lineWidth = 6; rr(g, -90, -330, 180, 330, 40); g.fill(); g.stroke();
  g.fillStyle = 'rgba(90,180,255,0.75)'; g.beginPath(); g.moveTo(-86, -250 + 6 * sin(t * 4)); g.quadraticCurveTo(0, -262 - 8 * sin(t * 4), 86, -250 - 6 * sin(t * 4)); g.lineTo(86, -30); g.quadraticCurveTo(86, -4, 50, -4); g.lineTo(-50, -4); g.quadraticCurveTo(-86, -4, -86, -30); g.closePath(); g.fill();
  g.fillStyle = '#2A4AC8'; rr(g, -40, -380, 80, 56, 12); g.fill(); g.stroke(); g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.arc(100, -200, 50, -1.2, 1.2); g.stroke(); g.strokeStyle = '#3A8AE8'; g.lineWidth = 9; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.6)'; rr(g, -70, -300, 22, 230, 11); g.fill(); g.restore(); }
export function tallySign(g, x, y, w, h, n = 17, t = 0) {   // a paper poster taped over the chalkboard: BATHROOM TRIPS + a long tally
  g.save(); g.translate(x, y); g.rotate(-0.04); g.fillStyle = 'rgba(0,0,0,0.25)'; rr(g, -w / 2 + 10, -h / 2 + 12, w, h, 14); g.fill(); g.fillStyle = '#FFF8E0'; g.strokeStyle = INK; g.lineWidth = max(3, w * 0.012); rr(g, -w / 2, -h / 2, w, h, 14); g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,240,170,0.85)'; g.fillRect(-w / 2 - 10, -h / 2 - 12, w * 0.2, 28); g.fillRect(w / 2 - w * 0.2 + 10, -h / 2 - 12, w * 0.2, 28);
  fitText(g, 'BATHROOM TRIPS', 0, -h / 2 + h * 0.18, w * 0.9, h * 0.26, { col: '#C8282E' });
  const per = w * 0.8 / 4.5, lw = max(4, w * 0.018); g.strokeStyle = '#1A2A6A'; g.lineWidth = lw; g.lineCap = 'round';
  for (let i = 0; i < n; i++) { const grp = Math.floor(i / 5), j = i % 5, row = Math.floor(grp / 4), col = grp % 4, gx = -w * 0.4 + col * per * 1.1, gy = -h * 0.02 + row * h * 0.36;
    if (j < 4) { g.beginPath(); g.moveTo(gx + j * per * 0.2, gy); g.lineTo(gx + j * per * 0.2 + 3 * sin(i), gy + h * 0.26); g.stroke(); } else { g.beginPath(); g.moveTo(gx - per * 0.08, gy + h * 0.2); g.lineTo(gx + per * 0.75, gy + h * 0.05); g.stroke(); } }
  g.restore(); }
export function sweat(g, x, y, r, t, k = 1) {   // drops flicking off a head (x, y = head centre)
  if (k <= 0) return; for (let i = 0; i < 5; i++) { const ph = (t * 1.8 + i * 0.21) % 1, a = -2.4 + i * 0.55, d = r * (1.0 + 0.7 * ph); g.save(); g.globalAlpha = cl(k * (1 - ph)); g.translate(x + d * cos(a), y + d * sin(a) + 0.4 * r * ph * ph); g.rotate(a + PI / 2);
    g.fillStyle = '#8FD8FF'; g.strokeStyle = INK; g.lineWidth = max(2, 0.025 * r); g.beginPath(); g.moveTo(0, -0.13 * r); g.quadraticCurveTo(0.09 * r, 0.02 * r, 0, 0.07 * r); g.quadraticCurveTo(-0.09 * r, 0.02 * r, 0, -0.13 * r); g.fill(); g.stroke(); g.restore(); } }
export function painPulse(g, x, y, r, t, k = 1, per = 0.9) {   // red waves of pain at a body point (comes in waves)
  if (k <= 0) return; const ph = (t % per) / per; glow(g, x, y, 0.7 * r, 'rgba(255,40,40,1)', k * (0.35 + 0.45 * sin(PI * ph)));
  for (let i = 0; i < 2; i++) { const q = (ph + i * 0.5) % 1; g.strokeStyle = `rgba(255,70,60,${k * (1 - q) * 0.9})`; g.lineWidth = 0.06 * r; g.beginPath(); g.arc(x, y, (0.25 + 0.7 * q) * r, 0, 7); g.stroke(); } }
