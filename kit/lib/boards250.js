// kit/lib/boards250.js (W2w 12-18): s250 "What If You Cleaned Your Ears Too Deep" boards + plate FX. Boards 1080x1920, u = s since the board started.
// Facts (v3\s250-cleaned-ears-too-deep\facts.md): swabs push wax deeper (impaction against the eardrum); a swab pushed too far can perforate the eardrum
// (pain, muffled hearing, ringing); a doctor sees the hole with an otoscope; most small tears heal on their own in weeks. No numbers on screen.
//   waxBoard    a cut-away of his ear canal (warm skin, pink canal): the cotton swab slides in and shoves the amber wax down; it packs HARD on the eardrum, which bulges
//   popBoard    the eardrum face-on (a pearly drum in its pink ring): the swab tip presses, the drum stretches ... a white flash, a crack splits it, shock rings
//   scopeBoard  the doctor's otoscope view (a bright circle in black): the pearly eardrum with a small dark tear, a red ring pulses round it
// Plate-px FX: swab (a cotton swab from the hand into the ear), rings (ringing arcs by the ear), bubbles (rising underwater bubbles), waves (wobbly sound lines),
// shout (mom's DINNER! bubble, fitText), steamy (shower steam)
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, rad } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs, hypot, atan2 } = Math;
const SKIN = '#E8A07A', SKIN_D = '#C9785A', CANAL = '#F27A8A', CANAL_D = '#B8404E', WAX = '#D9902A', WAX_D = '#9A5A12', DRUM = '#E6DCE8', DRUM_D = '#A898B8';

// ---------- plate FX ----------
// a cotton swab: the outer bud at the hand H, the stick runs toward the ear point E (inner bud hidden IN the ear: only the part outside shows)
export function swab(g, H, E, r, k = 1) { const dx = E[0] - H[0], dy = E[1] - H[1], L = hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, out = 0.55 * r;
  const a = [H[0] - ux * out, H[1] - uy * out], b = [E[0] - ux * 0.08 * r * k, E[1] - uy * 0.08 * r * k];
  g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.11 * r; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 0.065 * r; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.ellipse(a[0], a[1], 0.13 * r, 0.09 * r, atan2(uy, ux), 0, 7); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(a[0], a[1], 0.105 * r, 0.068 * r, atan2(uy, ux), 0, 7); g.fill(); g.restore(); }
// ringing arcs by the ear (E), side s = +1 right / -1 left; u = time
export function rings(g, E, r, u, s = 1, a = 1) { g.save(); g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const ph = fr(u * 1.6 + i / 3), R = (0.35 + 0.9 * ph) * r; g.globalAlpha = a * (1 - ph); g.strokeStyle = i % 2 ? '#FFE14A' : '#FFFFFF'; g.lineWidth = 0.08 * r;
  g.beginPath(); g.arc(E[0], E[1], R, s > 0 ? -0.7 : PI - 0.7, s > 0 ? 0.7 : PI + 0.7); g.stroke(); }
  g.globalAlpha = a; g.strokeStyle = '#FFE14A'; g.lineWidth = 0.06 * r; for (let i = 0; i < 2; i++) { const y = E[1] - 0.5 * r + i * 0.9 * r, x = E[0] + s * (1.2 * r + 0.1 * r * sin(u * 30 + i)); g.beginPath(); for (let j = 0; j <= 8; j++) { const xx = x + s * j * 0.06 * r, yy = y + (j % 2 ? -1 : 1) * 0.07 * r; j ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); } g.restore(); }
// rising bubbles around a point (underwater), u = time
export function bubbles(g, x, y, r, u, n = 12, a = 1) { g.save(); for (let i = 0; i < n; i++) { const ph = fr(u * (0.45 + 0.25 * rnd(i)) + rnd(i + 5)), bx = x + (rnd(i + 9) - 0.5) * 3.2 * r + 0.15 * r * sin(u * 3 + i), by = y + 1.4 * r - ph * 3.4 * r, br = (0.07 + 0.12 * rnd(i + 2)) * r;
  g.globalAlpha = a * sin(ph * PI); g.strokeStyle = '#E8FBFF'; g.lineWidth = 0.025 * r + 1; g.fillStyle = 'rgba(150,225,255,0.35)'; g.beginPath(); g.arc(bx, by, br, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(bx - 0.35 * br, by - 0.35 * br, 0.25 * br, 0, 7); g.fill(); } g.restore(); }
// wobbly sound lines travelling from A to B (the talk reaching his ear), muffled = they go wavy + fade near B
export function waves(g, A, B, r, u, a = 1, col = '#FFFFFF') { const dx = B[0] - A[0], dy = B[1] - A[1], L = hypot(dx, dy) || 1, ux = dx / L, uy = dy / L; g.save(); g.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const ph = fr(u * 0.9 + i / 3), cx = A[0] + dx * ph, cy = A[1] + dy * ph, R = 0.45 * r * (1 + 0.6 * ph), wob = 0.12 * r * ph;
    g.globalAlpha = a * sin(ph * PI); g.strokeStyle = col; g.lineWidth = 0.07 * r; g.beginPath();
    for (let j = 0; j <= 14; j++) { const t = -0.8 + 1.6 * j / 14, rr = R + wob * sin(j * 1.9 + u * 14), x = cx + rr * cos(atan2(uy, ux) + t) - R * ux, y = cy + rr * sin(atan2(uy, ux) + t) - R * uy; j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } g.restore(); }
// mom's shout bubble (fitText), tail toward T; k = pop-in 0..1, wob = muffled wobble 0..1
export function shout(g, x, y, wd, ht, txt, T, k, u, wob = 0) { if (k <= 0) return; const s = 0.6 + 0.4 * ss(k), dx = wob * 8 * sin(u * 9), dy = wob * 6 * cos(u * 7); g.save(); g.translate(x + dx, y + dy); g.scale(s, s);
  g.fillStyle = INK; g.beginPath(); g.ellipse(0, 0, wd / 2 + 8, ht / 2 + 8, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(-0.12 * wd, 0.3 * ht); g.lineTo((T[0] - x) / s, (T[1] - y) / s); g.lineTo(0.12 * wd, 0.3 * ht); g.closePath(); g.fill();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(0, 0, wd / 2, ht / 2, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(-0.09 * wd, 0.3 * ht); g.lineTo((T[0] - x) / s * 0.97, (T[1] - y) / s * 0.97); g.lineTo(0.09 * wd, 0.3 * ht); g.closePath(); g.fill();
  fitText(g, txt, 0, 4, 0.78 * wd, 0.62 * ht, { col: '#E0302A', font: '900 {px}px Impact, "Arial Black", sans-serif' }); g.restore(); }
// shower steam puffs drifting up over an area
export function steamy(g, x, y, wd, u, a = 1) { g.save(); for (let i = 0; i < 10; i++) { const ph = fr(u * 0.35 + rnd(i)), px = x + (rnd(i + 3) - 0.5) * wd + 30 * sin(u + i), py = y - ph * 0.9 * wd, pr = (0.08 + 0.1 * ph) * wd;
  g.globalAlpha = a * 0.4 * sin(ph * PI); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(px, py, pr, 0, 7); g.fill(); } g.restore(); }

// ---------- the canal cut-away (shared by waxBoard) ----------
const canalPath = (g, x0, x1, cy, h) => { g.beginPath(); g.moveTo(x0, cy - h * 1.25); g.bezierCurveTo(x0 + 0.35 * (x1 - x0), cy - h * 1.1, x0 + 0.6 * (x1 - x0), cy - h * 0.7, x1, cy - h * 0.62);
  g.lineTo(x1, cy + h * 0.62); g.bezierCurveTo(x0 + 0.6 * (x1 - x0), cy + h * 0.75, x0 + 0.35 * (x1 - x0), cy + h * 1.15, x0, cy + h * 1.3); g.closePath(); };
export function waxBoard(g, u, o = {}) { const CY = 980, X0 = 120, X1 = 860, H = 150;
  const push = ss((u - 0.2) / 1.3), pack = ss((u - 1.2) / 0.6), bulge = ss((u - 1.4) / 0.5) * (1 + 0.08 * sin(u * 22));
  // the head in warm skin, a soft hair edge at the top, the outer ear rim at the left
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#FFD3B0'], [0.5, SKIN], [1, '#B86A4A']]); g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = '#3A2418'; g.beginPath(); g.moveTo(0, 0); g.lineTo(1080, 0); g.lineTo(1080, 260); g.bezierCurveTo(800, 330, 300, 300, 0, 380); g.closePath(); g.fill();
  g.fillStyle = SKIN_D; g.beginPath(); g.ellipse(X0 - 10, CY, 110, 330, 0, 0, 7); g.fill(); g.fillStyle = '#F2B08A'; g.beginPath(); g.ellipse(X0 - 30, CY, 80, 290, 0, 0, 7); g.fill();
  // the canal: deep pink tunnel with a darker far end, little hairs near the opening
  g.save(); canalPath(g, X0, X1, CY, H); g.fillStyle = lin(g, X0, 0, X1, 0, [[0, CANAL], [0.7, '#E25A6E'], [1, CANAL_D]]); g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke(); g.clip();
  g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.ellipse(X0 + 300, CY - 0.8 * H, 260, 26, -0.08, 0, 7); g.fill();
  for (let i = 0; i < 9; i++) { const x = X0 + 30 + i * 28, y = CY + (i % 2 ? -1 : 1) * (1.15 * H - 8); g.strokeStyle = '#7A3A30'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 14, y + (i % 2 ? 26 : -26)); g.stroke(); }
  // the wax: amber blobs that slide right with the swab and squash into a hard plug at the drum
  const wx = lerp(X0 + 300, X1 - 70, push), wr = lerp(95, 120, pack), sq = lerp(1, 0.55, pack);
  g.fillStyle = WAX_D; g.beginPath(); g.ellipse(wx + 6, CY + 8, wr * sq + 6, wr * 1.05, 0, 0, 7); g.fill();
  g.fillStyle = lin(g, wx - wr, CY - wr, wx + wr, CY + wr, [[0, '#F2B450'], [1, WAX]]); g.beginPath(); for (let i = 0; i <= 20; i++) { const a = i / 20 * 2 * PI, rr = wr * (0.9 + 0.12 * rnd(i)); const x = wx + cos(a) * rr * sq, y = CY + sin(a) * rr; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,240,200,0.6)'; g.beginPath(); g.ellipse(wx - 0.3 * wr * sq, CY - 0.45 * wr, 0.25 * wr * sq, 0.14 * wr, -0.4, 0, 7); g.fill();
  for (let i = 0; i < 5; i++) { const bx = lerp(X0 + 220 + i * 40, wx - wr * sq - 20 - i * 18, push); g.fillStyle = WAX; g.beginPath(); g.arc(bx, CY + (i % 2 ? -0.55 : 0.6) * H, 14 + 4 * (i % 3), 0, 7); g.fill(); }
  g.restore();
  // the eardrum at the far end: a pearly membrane that bulges inward under the plug, a red pressure glow
  const dx = X1 + 26 * bulge; g.save(); g.lineWidth = 26; g.strokeStyle = DRUM_D; g.beginPath(); g.moveTo(X1, CY - 0.7 * H); g.quadraticCurveTo(dx + 30, CY, X1, CY + 0.7 * H); g.stroke(); g.lineWidth = 14; g.strokeStyle = DRUM; g.stroke(); g.restore();
  if (pack > 0) glow(g, X1, CY, 260, `rgba(255,60,60,${0.55 * pack})`, 0.6);
  // the cotton swab: a white stick + bud from the left, pushing the wax
  const sx = lerp(-200, wx - wr * sq - 70, ss((u - 0.0) / 0.4) * (0.35 + 0.65 * push)); g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 42; g.beginPath(); g.moveTo(-60, CY + 30); g.lineTo(sx, CY); g.stroke(); g.strokeStyle = '#F4F6FA'; g.lineWidth = 26; g.stroke();
  g.fillStyle = INK; g.beginPath(); g.ellipse(sx + 20, CY, 74, 58, 0, 0, 7); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(sx + 20, CY, 62, 46, 0, 0, 7); g.fill(); g.fillStyle = '#E2E8F2'; g.beginPath(); g.ellipse(sx + 34, CY + 14, 30, 20, 0, 0, 7); g.fill(); g.restore();
  // tags (fitText, well inside the frame)
  const tag = (txt, x, y, w, h, col) => { g.fillStyle = INK; g.beginPath(); g.roundRect(x - w / 2 - 6, y - h / 2 - 6, w + 12, h + 12, 18); g.fill(); g.fillStyle = col; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 14); g.fill(); fitText(g, txt, x, y + 3, w - 24, h - 16, { col: INK, font: '900 {px}px Impact, "Arial Black", sans-serif' }); };
  tag('WAX', min(wx, 640), CY + 250, 220, 96, '#FFD24A'); if (u > 0.9) tag('EARDRUM', 760, CY - 360, 380, 96, '#FFFFFF');
  vig(g, 0.35); grain(g, u); }

// ---------- popBoard: the eardrum face-on, pushed until it pops ----------
export function popBoard(g, u, o = {}) { const at = o.popAt ?? 0.5, pr = ss((u - 0.05) / (at - 0.05)), pp = cl((u - at) / 0.6), CX = 540, CY = 900;
  g.fillStyle = rad(g, CX, CY, 60, 1100, [[0, '#FF9AA8'], [0.5, '#E2506A'], [1, '#5A1030']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * PI + 0.1 * sin(u * 2); g.strokeStyle = 'rgba(160,30,60,0.45)'; g.lineWidth = 10; g.beginPath(); g.moveTo(CX + cos(a) * 470, CY + sin(a) * 520); g.quadraticCurveTo(CX + cos(a + 0.2) * 700, CY + sin(a + 0.2) * 760, CX + cos(a) * 980, CY + sin(a) * 1100); g.stroke(); }
  // the drum: a pearly oval in a pink ring, stretching under the press (a dimple + tension lines), then the tear
  const s = 1 + 0.05 * pr - 0.03 * pp; g.save(); g.translate(CX, CY); g.scale(s, s);
  g.fillStyle = '#C24A62'; g.beginPath(); g.ellipse(0, 0, 430, 480, 0, 0, 7); g.fill();
  g.fillStyle = rad(g, -80, -100, 20, 460, [[0, '#FFFFFF'], [0.5, DRUM], [1, DRUM_D]]); g.beginPath(); g.ellipse(0, 0, 380, 430, 0, 0, 7); g.fill();
  g.strokeStyle = '#B49AC0'; g.lineWidth = 22; g.lineCap = 'round'; g.beginPath(); g.moveTo(-20, -360); g.lineTo(30, 10); g.stroke();   // the little bone line
  for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * PI; g.strokeStyle = `rgba(120,90,140,${0.5 * pr})`; g.lineWidth = 6; g.beginPath(); g.moveTo(cos(a) * 60, 80 + sin(a) * 60); g.lineTo(cos(a) * 330, 80 + sin(a) * 380); g.stroke(); }
  if (pp <= 0) { g.fillStyle = `rgba(90,60,110,${0.5 * pr})`; g.beginPath(); g.ellipse(0, 80, 90 * pr + 10, 70 * pr + 8, 0, 0, 7); g.fill(); }
  else { g.fillStyle = '#2A0A1A'; g.beginPath(); const T = [[-150, 60], [-60, 20], [-20, 90], [60, 40], [140, 110], [70, 130], [0, 170], [-80, 120]]; T.forEach(([x, y], i) => { const k = 0.4 + 0.6 * ss(pp / 0.25); i ? g.lineTo(x * k, 80 + (y - 80) * k) : g.moveTo(x * k, 80 + (y - 80) * k); }); g.closePath(); g.fill();
    g.strokeStyle = '#2A0A1A'; g.lineWidth = 8; for (const [a, L] of [[-2.6, 180], [-0.4, 200], [0.7, 150], [2.2, 170]]) { g.beginPath(); g.moveTo(0, 90); g.lineTo(cos(a) * L * ss(pp / 0.3), 90 + sin(a) * L * ss(pp / 0.3)); g.stroke(); } }
  g.restore();
  // the swab bud pressing in from the lower left (before the pop), snapping back after
  const bk = pp > 0 ? 1 - 0.6 * ss(pp / 0.3) : pr, bx = lerp(-120, CX - 120, bk), by = lerp(1900, CY + 260, bk);
  g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 70; g.beginPath(); g.moveTo(bx - 260, by + 600); g.lineTo(bx, by); g.stroke(); g.strokeStyle = '#F4F6FA'; g.lineWidth = 46; g.stroke();
  g.fillStyle = INK; g.beginPath(); g.ellipse(bx, by, 120, 104, -0.7, 0, 7); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(bx, by, 104, 88, -0.7, 0, 7); g.fill(); g.restore();
  // the POP: a white flash, then shock rings out from the tear
  const fl = max(0, 1 - abs(u - at) / 0.1); if (fl > 0) { g.fillStyle = `rgba(255,255,255,${0.75 * fl})`; g.fillRect(0, 0, 1080, 1920); }
  if (pp > 0) for (let i = 0; i < 3; i++) { const ph = cl(pp * 1.4 - i * 0.18); if (ph <= 0 || ph >= 1) continue; g.globalAlpha = 1 - ph; g.strokeStyle = i % 2 ? '#FFE14A' : '#FFFFFF'; g.lineWidth = 22; g.beginPath(); g.arc(CX, CY + 80, 120 + 700 * ph, 0, 7); g.stroke(); g.globalAlpha = 1; }
  vig(g, 0.4); grain(g, u); }

// ---------- scopeBoard: through the otoscope ----------
export function scopeBoard(g, u, o = {}) { const CX = 540, CY = 900, R = 470, hk = ss((u - (o.tearAt ?? 0.8)) / 0.3), z = 1 + 0.06 * u;
  g.fillStyle = '#05060A'; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.beginPath(); g.arc(CX, CY, R, 0, 7); g.clip(); g.translate(CX, CY); g.scale(z, z); g.translate(-CX, -CY);
  g.fillStyle = rad(g, CX, CY, 40, R, [[0, '#FFC2B0'], [0.6, '#F07E86'], [1, '#9A2A40']]); g.fillRect(CX - R, CY - R, 2 * R, 2 * R);
  g.fillStyle = rad(g, CX - 40, CY - 60, 10, 310, [[0, '#FFFFFF'], [0.55, DRUM], [1, '#B8A2C4']]); g.beginPath(); g.ellipse(CX, CY, 290, 320, 0.1, 0, 7); g.fill();
  g.strokeStyle = '#B49AC0'; g.lineWidth = 18; g.lineCap = 'round'; g.beginPath(); g.moveTo(CX - 10, CY - 260); g.lineTo(CX + 20, CY + 10); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.moveTo(CX + 25, CY + 20); g.lineTo(CX + 170, CY + 210); g.lineTo(CX + 90, CY + 240); g.closePath(); g.fill();   // the cone of light
  const tx = CX - 130, ty = CY + 90; g.fillStyle = '#2A0A1A'; g.beginPath(); [[-36, -10], [-8, -26], [14, -6], [40, -18], [30, 14], [4, 22], [-24, 18]].forEach(([x, y], i) => (i ? g.lineTo(tx + x, ty + y) : g.moveTo(tx + x, ty + y))); g.closePath(); g.fill();
  g.restore();
  // the scope rim: a chrome ring + a soft light sweep
  g.lineWidth = 40; g.strokeStyle = '#8A93A6'; g.beginPath(); g.arc(CX, CY, R + 18, 0, 7); g.stroke(); g.lineWidth = 12; g.strokeStyle = '#E8EEF8'; g.beginPath(); g.arc(CX, CY, R + 12, -2.4 + 0.3 * sin(u * 2), -1.2 + 0.3 * sin(u * 2)); g.stroke();
  glow(g, CX - 140, CY - 180, 240, 'rgba(255,255,255,0.7)', 0.25 + 0.1 * sin(u * 3));
  // the red ring that finds the tear (pulses)
  if (hk > 0) { const tx2 = CX + (tx - CX) * z, ty2 = CY + (ty - CY) * z, rr = (90 + 14 * sin(u * 9)) * (0.6 + 0.4 * hk); g.globalAlpha = hk; g.strokeStyle = INK; g.lineWidth = 26; g.beginPath(); g.arc(tx2, ty2, rr, 0, 7); g.stroke(); g.strokeStyle = '#FF2A3A'; g.lineWidth = 14; g.stroke(); g.globalAlpha = 1; }
  // a label under the scope view
  g.fillStyle = INK; g.beginPath(); g.roundRect(330, 250, 420, 116, 22); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(338, 258, 404, 100, 18); g.fill(); fitText(g, 'EARDRUM', 540, 311, 360, 78, { col: INK, font: '900 {px}px Impact, "Arial Black", sans-serif' });
  grain(g, u); }
