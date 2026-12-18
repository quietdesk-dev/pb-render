// kit/lib/boards268.js (W3n 12-18): s268 "What If You Cut Your Toenails Too Short" boards + plate FX. Boards 1080x1920, u = s since the board started.
// Facts (v3\s268-cut-toenails-short\facts.md): cutting toenails too short / rounding the corners + tight shoes push the nail edge into the skin (ingrown
// toenail); it can get infected (swollen, red, throbbing, painful to walk); a doctor numbs the toe and removes the side of the nail. No text, no numbers.
//   clipBoard   top view of his big toe on the bath tiles: a chrome clipper snips the nail super short, then curves round both corners (corners fly off)
//   digBoard    a cut-away of the toe inside the black cleat: the nail's side edge digs into the pink skin (o.digAt), green germs crawl into the gap (o.germAt)
//   swellBoard  morning bed sheet: the big toe puffs up red beside the nail, throb rings pulse
//   stepBoard   class floor at shoe height: his sneaker steps down; on each step (o.steps) a jagged stab burst flashes at the toe, the foot jerks up
//   snipBoard   exam paper: a blue-gloved hand with nippers lifts the side strip of the nail away (o.at), then a white bandage wraps the toe (o.wrapAt)
// Plate FX: nailTip (a toenail on the rig foot), clipper, sockHalf, germs, bandage, syringe, cleatInsert, povFeet, tvSoccer, sockPile.
import { INK, cl, ss, lerp, fr, grain, vig, rad, lin, shade, rnd } from './boards.js';
const { sin, cos, max, min, PI, abs, hypot, atan2 } = Math;
export const SK = '#8D5A3B', SKL = '#A8714D', SKD = '#6E432B';   // the hero's s5 skin (never changes for a gag: red = a flush on top)
const bg = (g, c0, c1, cx = 540, cy = 900) => { const G = g.createRadialGradient(cx, cy, 80, cx, cy + 60, 1300); G.addColorStop(0, c0); G.addColorStop(1, c1); g.fillStyle = G; g.fillRect(0, 0, 1080, 1920); };
const blob = (g, x, y, rx, ry, col, lw, a = 0) => { g.fillStyle = INK; g.beginPath(); g.ellipse(x, y, rx + lw, ry + lw, a, 0, 7); g.fill(); g.fillStyle = col; g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 7); g.fill(); };
// a big top-view foot pointing up, the big toe centred at (x, y). o: nail (free-edge length 0-1), round (0 square .. 1 rounded corners), red, puff, cut (side strip gone 0-1)
export function footTop(g, x, y, s, o = {}) { const lw = 12 * s, pf = o.puff || 0, red = o.red || 0;
  g.fillStyle = INK; g.beginPath(); g.moveTo(x - 140 * s - lw, y + 2000); g.bezierCurveTo(x - 170 * s - lw, y + 500 * s, x - 150 * s - lw, y + 150 * s, x - 60 * s, y + 120 * s); g.lineTo(x + 470 * s + lw, y + 230 * s); g.bezierCurveTo(x + 520 * s + lw, y + 600 * s, x + 470 * s + lw, y + 900 * s, x + 420 * s + lw, y + 2000); g.closePath(); g.fill();
  g.fillStyle = SK; g.beginPath(); g.moveTo(x - 140 * s, y + 2000); g.bezierCurveTo(x - 170 * s, y + 500 * s, x - 150 * s, y + 150 * s, x - 60 * s, y + 130 * s); g.lineTo(x + 470 * s, y + 240 * s); g.bezierCurveTo(x + 520 * s, y + 600 * s, x + 470 * s, y + 900 * s, x + 420 * s, y + 2000); g.closePath(); g.fill();
  g.fillStyle = lin(g, x - 150 * s, 0, x + 500 * s, 0, [[0, 'rgba(255,220,190,0.18)'], [1, 'rgba(40,10,0,0.22)']]); g.fill();
  [[150, 50, 66], [262, 92, 58], [352, 140, 50], [425, 196, 42]].forEach(([dx, dy, r]) => { blob(g, x + dx * s, y + dy * s, r * s, 1.2 * r * s, SK, lw); blob(g, x + dx * s, y + (dy - 0.45 * r) * s, 0.55 * r * s, 0.5 * r * s, '#E9C2B4', 0.5 * lw); });
  const rx = 108 * s * (1 + 0.22 * pf), ry = 158 * s * (1 + 0.1 * pf); blob(g, x, y + 40 * s, rx, ry, SK, lw);
  g.fillStyle = 'rgba(255,225,200,0.25)'; g.beginPath(); g.ellipse(x - 40 * s, y - 10 * s, 30 * s, 80 * s, -0.1, 0, 7); g.fill();
  if (red > 0) { g.fillStyle = rad(g, x - 80 * s, y + 10 * s, 0, 150 * s * (1 + 0.4 * pf), [[0, `rgba(235,50,50,${0.85 * red})`], [1, 'rgba(235,50,50,0)']]); g.beginPath(); g.ellipse(x, y + 40 * s, rx, ry, 0, 0, 7); g.fill(); }
  if (pf > 0) { blob(g, x - rx + 14 * s, y + 10 * s, 46 * s * pf, 70 * s * pf, `rgb(${lerp(141, 214, red) | 0},${lerp(90, 72, red) | 0},${lerp(59, 60, red) | 0})`, 0.7 * lw);
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(x - rx + 4 * s, y - 10 * s, 12 * s * pf, 22 * s * pf, 0, 0, 7); g.fill(); }
  nailTop(g, x, y - 20 * s, s, o); }
// the big toenail seen from above, centred (x, y). Free edge length o.nail (0-1), corners o.round (0-1), side strip removed o.cut (0-1)
export function nailTop(g, x, y, s, o = {}) { const hw = 66 * s, k = o.nail ?? 1, rr = (o.round || 0) * 44 * s, top = y - 74 * s - k * 40 * s, cut = o.cut || 0, xl = x - hw + cut * 34 * s;
  const path = () => { g.beginPath(); g.moveTo(xl, y + 60 * s); g.lineTo(xl, top + rr); g.quadraticCurveTo(xl, top, xl + rr, top); g.lineTo(x + hw - rr, top); g.quadraticCurveTo(x + hw, top, x + hw, top + rr); g.lineTo(x + hw, y + 60 * s); g.quadraticCurveTo(x, y + 96 * s, xl, y + 60 * s); g.closePath(); };
  g.lineWidth = 9 * s; g.strokeStyle = INK; path(); g.stroke(); g.fillStyle = lin(g, x, top, x, y + 80 * s, [[0, '#FFFFFF'], [0.18 + 0.2 * (1 - k), '#FBEFEA'], [0.3 + 0.2 * (1 - k), '#F2BFB2'], [1, '#E9A99A']]); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.ellipse(x - 22 * s, y - 10 * s, 12 * s, 40 * s, 0, 0, 7); g.fill();
  if (cut > 0) { g.strokeStyle = '#D8524A'; g.lineWidth = 6 * s; g.beginPath(); g.moveTo(xl - 6 * s, y + 50 * s); g.lineTo(xl - 6 * s, top + 20 * s); g.stroke(); } }
// a chrome lever nail clipper, jaws at (x, y), pointing along angle a; open 0..1
export function clipper(g, x, y, s, a, open = 0) { g.save(); g.translate(x, y); g.rotate(a); g.lineJoin = 'round';
  const jaw = (dy) => { g.fillStyle = INK; g.beginPath(); g.roundRect(-14 * s, dy - 22 * s, 250 * s, 44 * s, 18 * s); g.fill(); g.fillStyle = lin(g, 0, dy - 16 * s, 0, dy + 16 * s, [[0, '#F4F7FA'], [0.5, '#A9B3BE'], [1, '#E2E8EE']]); g.beginPath(); g.roundRect(-6 * s, dy - 15 * s, 236 * s, 30 * s, 14 * s); g.fill(); };
  jaw(-10 * s - 10 * s * open); jaw(14 * s);
  g.fillStyle = INK; g.beginPath(); g.roundRect(40 * s, -62 * s - 20 * s * open, 220 * s, 34 * s, 16 * s); g.fill(); g.fillStyle = lin(g, 0, -60 * s, 0, -30 * s, [[0, '#FFFFFF'], [1, '#B8C2CC']]); g.beginPath(); g.roundRect(48 * s, -55 * s - 20 * s * open, 204 * s, 20 * s, 10 * s); g.fill();
  g.fillStyle = INK; g.beginPath(); g.arc(210 * s, -8 * s, 16 * s, 0, 7); g.fill(); g.restore(); }
// a stylised arm + hand from an off-frame point (ox, oy) to (x, y): sleeve colour, glove/skin colour
function armTo(g, ox, oy, x, y, w, sleeve, hand) { g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = w + 22; g.beginPath(); g.moveTo(ox, oy); g.lineTo(x, y); g.stroke(); g.strokeStyle = sleeve; g.lineWidth = w; g.stroke();
  const a = atan2(y - oy, x - ox); blob(g, x + 0.2 * w * cos(a), y + 0.2 * w * sin(a), 0.62 * w, 0.52 * w, hand, 11, a); g.restore(); }
const crescent = (g, x, y, r, a) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = INK; g.beginPath(); g.arc(0, 0, r + 6, PI * 1.1, PI * 1.9); g.arc(0, r * 0.5, r * 0.9, PI * 1.85, PI * 1.15, true); g.fill();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(0, 0, r, PI * 1.12, PI * 1.88); g.arc(0, r * 0.5, r * 0.95, PI * 1.85, PI * 1.15, true); g.fill(); g.restore(); };
const tiles = (g, c0, c1, y0, n = 6) => { const w = 1080 / n; for (let i = 0; i < n; i++) for (let j = 0; j < 14; j++) { g.fillStyle = (i + j) % 2 ? c0 : c1; g.fillRect(i * w, y0 + j * w, w + 1, w + 1); } };

// ---------- boards ----------
export function clipBoard(g, u, o = {}) { tiles(g, '#1C2E8A', '#3FD6C8', -40, 5); g.fillStyle = 'rgba(10,10,40,0.25)'; g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = rad(g, 300, 200, 10, 900, [[0, 'rgba(255,250,220,0.55)'], [1, 'rgba(255,250,220,0)']]); g.fillRect(0, 0, 1080, 1920);
  const s = 1.55, X = 430, Y = 760, sn = o.snaps || [0.15, 0.55], cA = o.cornerAt ?? 0.85, k1 = ss((u - sn[0]) / 0.12), k2 = ss((u - sn[1]) / 0.12), rd = ss((u - cA) / 0.5);
  footTop(g, X, Y, s, { nail: 1 - 0.55 * k1 - 0.45 * k2, round: rd, red: 0.35 * rd });
  [sn[0], sn[1]].forEach((t0, i) => { const q = u - t0; if (q > 0 && q < 0.8) crescent(g, X + (i ? 40 : -30) * s + 260 * q * (i ? 1 : -1), Y - 150 * s - 300 * q + 500 * q * q, 70, 0.5 * q * (i ? 1 : -1)); });
  const side = u < cA ? 0 : (u < cA + 0.25 ? -1 : 1), ph = cl((u - cA) / 0.5), ang = u < cA ? -0.15 : (side < 0 ? lerp(-0.15, 0.6, ss(ph * 2)) : lerp(-0.6, 0.15, ss(ph * 2 - 1)));
  const jx = X + (u < cA ? 0 : side * 70 * s), jy = Y - 118 * s - (1 - 0.55 * k1 - 0.45 * k2) * 30 * s, op = 0.5 + 0.5 * sin(u * 18);
  if (u > cA) for (const sd of [-1, 1]) { const q = u - (sd < 0 ? cA + 0.12 : cA + 0.38); if (q > 0 && q < 0.7) crescent(g, X + sd * (80 * s + 200 * q), jy - 140 * q + 400 * q * q, 40, sd * 0.8 + q); }
  clipper(g, jx, jy, 1.4, -PI / 2 + PI + ang, op); armTo(g, 1240, -120, jx + 300 * 1.4 * sin(ang + 0.0) + 40, jy - 290, 150, '#FF5A36', SK);
  vig(g, 0.35, 520, 1300); grain(g, u); }
export function digBoard(g, u, o = {}) { bg(g, '#FF9A6A', '#7A1E2E', 540, 900); const dk = ss((u - (o.digAt ?? 1.0)) / 0.35), gk = cl((u - (o.germAt ?? 1.9)) / 0.6), pulse = 0.5 + 0.5 * sin(u * 10);
  // the black cleat around the toe (the context): sole + studs at the bottom, the upper pressing in from the left
  g.save(); g.fillStyle = INK; g.beginPath(); g.roundRect(-60, 1420, 1200, 170, 60); g.fill(); g.fillStyle = '#26262E'; g.beginPath(); g.roundRect(-50, 1430, 1180, 140, 54); g.fill();
  for (let i = 0; i < 5; i++) { g.fillStyle = INK; g.beginPath(); g.roundRect(80 + i * 220, 1560, 90, 110, 20); g.fill(); g.fillStyle = '#E8E8EE'; g.beginPath(); g.roundRect(92 + i * 220, 1566, 66, 90, 14); g.fill(); }
  const pushX = lerp(0, 40, dk) + 6 * sin(u * 8); g.fillStyle = INK; g.beginPath(); g.moveTo(-40, 200); g.lineTo(230 + pushX, 260); g.bezierCurveTo(300 + pushX, 700, 290 + pushX, 1200, 250, 1430); g.lineTo(-40, 1430); g.closePath(); g.fill();
  g.fillStyle = '#2E2E38'; g.beginPath(); g.moveTo(-40, 220); g.lineTo(206 + pushX, 276); g.bezierCurveTo(272 + pushX, 700, 262 + pushX, 1200, 226, 1414); g.lineTo(-40, 1414); g.closePath(); g.fill();
  g.strokeStyle = '#FFD21E'; g.lineWidth = 22; g.beginPath(); g.moveTo(120 + pushX * 0.6, 300); g.bezierCurveTo(170 + pushX, 700, 170 + pushX, 1100, 140, 1400); g.stroke(); g.restore();
  // the toe in cross-section: skin, the pink side fold, the nail plate as a white curved blade from the top
  blob(g, 640, 860, 360, 520, SK, 14); g.fillStyle = 'rgba(255,220,200,0.25)'; g.beginPath(); g.ellipse(700, 760, 220, 360, 0, 0, 7); g.fill();
  const F = [330 + pushX * 0.7, 700]; blob(g, F[0] + 60, F[1] + 40, 120, 170, '#F08A8A', 10);   // the side skin fold
  g.fillStyle = rad(g, F[0] + 70, F[1] + 40, 10, 260, [[0, `rgba(230,30,40,${0.25 + 0.6 * dk * (0.6 + 0.4 * pulse)})`], [1, 'rgba(230,30,40,0)']]); g.beginPath(); g.arc(F[0] + 70, F[1] + 40, 260, 0, 7); g.fill();
  const tipX = lerp(F[0] + 110, F[0] + 30, dk), tipY = lerp(F[1] - 60, F[1] + 60, dk);
  g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 70; g.beginPath(); g.moveTo(1020, 330); g.quadraticCurveTo(620, 360, tipX, tipY); g.stroke(); g.strokeStyle = '#FBEFEA'; g.lineWidth = 50; g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 12; g.beginPath(); g.moveTo(980, 318); g.quadraticCurveTo(640, 340, tipX + 20, tipY - 26); g.stroke();
  if (dk > 0.2) { g.strokeStyle = `rgba(255,240,120,${0.9 * pulse})`; g.lineWidth = 10; for (let i = 0; i < 6; i++) { const a = i * PI / 3 + u; g.beginPath(); g.moveTo(tipX + 70 * cos(a), tipY + 70 * sin(a)); g.lineTo(tipX + 120 * cos(a), tipY + 120 * sin(a)); g.stroke(); } }
  // germs: little green blobs with eyes crawl from the sweaty cleat into the gap
  for (let i = 0; i < 5; i++) { const q = cl(gk * 1.4 - i * 0.12); if (q <= 0) continue; const x = lerp(120 + 50 * i, tipX + 10, ss(q)), y = lerp(1300 - 60 * i, tipY + 40 + 22 * i, ss(q)) + 8 * sin(u * 12 + i), r = 34 - 3 * i;
    g.save(); g.globalAlpha = min(1, q * 4); blob(g, x, y, r, r * 0.85, i % 2 ? '#6BE04A' : '#3CC86A', 7); for (let j = 0; j < 6; j++) { const a = j * PI / 3 + u * 3; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(x + r * cos(a), y + r * sin(a)); g.lineTo(x + (r + 12) * cos(a), y + (r + 12) * sin(a)); g.stroke(); }
    g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(x - 9, y - 6, 8, 0, 7); g.arc(x + 9, y - 6, 8, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(x - 7, y - 5, 4, 0, 7); g.arc(x + 11, y - 5, 4, 0, 7); g.fill(); g.restore(); }
  vig(g, 0.4, 520, 1300); grain(g, u); }
export function swellBoard(g, u, o = {}) { bg(g, '#BFE6FF', '#3A6AC8', 700, 500);
  g.fillStyle = '#F4F7FF'; g.beginPath(); g.moveTo(0, 1100); g.bezierCurveTo(300, 1040, 700, 1160, 1080, 1080); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.fill();   // the sheet
  g.strokeStyle = 'rgba(80,110,200,0.25)'; g.lineWidth = 14; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(0, 1250 + 130 * i); g.bezierCurveTo(360, 1210 + 130 * i, 720, 1300 + 130 * i, 1080, 1240 + 130 * i); g.stroke(); }
  g.fillStyle = rad(g, 900, 200, 10, 800, [[0, 'rgba(255,240,190,0.7)'], [1, 'rgba(255,240,190,0)']]); g.fillRect(0, 0, 1080, 1100);
  const pf = 0.6 + 0.4 * ss(u / 0.6) + 0.12 * sin(u * 9), X = 440, Y = 800; footTop(g, X, Y, 1.5, { nail: 0.1, round: 1, red: 0.9, puff: pf });
  for (let i = 0; i < 3; i++) { const q = fr(u * 1.6 + i / 3); g.strokeStyle = `rgba(240,40,40,${0.8 * (1 - q)})`; g.lineWidth = 16 * (1 - q) + 4; g.beginPath(); g.ellipse(X - 120, Y + 20, 120 + 260 * q, 150 + 300 * q, 0, 0, 7); g.stroke(); }
  vig(g, 0.35, 520, 1300); grain(g, u); }
export function stepBoard(g, u, o = {}) { bg(g, '#FFD27A', '#C8742A', 540, 600);
  g.fillStyle = '#2E8A7A'; g.fillRect(0, 0, 1080, 1060); g.fillStyle = '#F2B84A'; g.fillRect(0, 0, 1080, 760); g.fillStyle = '#1E5E54'; g.fillRect(0, 1040, 1080, 30);   // wall + wainscot + baseboard
  for (let i = 0; i < 4; i++) { g.fillStyle = INK; g.fillRect(150 + i * 260, 300, 22, 770); g.fillStyle = '#C8CCD4'; g.fillRect(155 + i * 260, 300, 12, 770); }   // desk legs
  g.save(); g.beginPath(); g.rect(0, 1070, 1080, 850); g.clip(); for (let i = -2; i < 12; i++) for (let j = 0; j < 8; j++) { g.fillStyle = (i + j) % 2 ? '#F4E2C0' : '#E0C28A'; const y = 1070 + j * 120, sh = (y - 1070) * 0.4; g.beginPath(); g.moveTo(i * 120 - sh, y); g.lineTo(i * 120 + 120 - sh, y); g.lineTo(i * 120 + 120 - sh - 48, y + 120); g.lineTo(i * 120 - sh - 48, y + 120); g.closePath(); g.fill(); } g.restore();
  blob(g, 860, 980, 130, 110, '#3A6AE8', 12); blob(g, 860, 900, 70, 40, '#2A4AB8', 8);   // a backpack
  const st = o.steps || [0.3, 1.3]; let lift = 1, hit = -1; for (const t0 of st) { const q = u - t0; if (q > -0.35 && q < 0) lift = min(lift, -q / 0.35); if (q >= 0 && q < 0.6) { lift = min(lift, ss(q / 0.2) * 0.6); hit = q; } }
  const fx = 420 + 40 * sin(u * 2), fy = 1400 - 260 * lift, jit = hit >= 0 && hit < 0.25 ? 10 * sin(hit * 80) : 0;
  g.save(); g.translate(fx + jit, fy); g.fillStyle = INK; g.fillRect(-150, -700, 190, 620); g.fillStyle = '#2A2E5A'; g.fillRect(-138, -700, 166, 612);   // the jeans leg
  g.fillStyle = INK; g.beginPath(); g.roundRect(-200, -120, 470, 150, 70); g.fill(); g.fillStyle = '#F4F4F4'; g.beginPath(); g.roundRect(-188, -108, 446, 126, 62); g.fill();
  g.fillStyle = '#FF5A36'; g.beginPath(); g.roundRect(-188, -10, 446, 28, 14); g.fill(); g.strokeStyle = '#C8C8D0'; g.lineWidth = 8; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-40 + i * 34, -100); g.lineTo(-10 + i * 34, -60); g.stroke(); } g.restore();
  if (hit >= 0 && hit < 0.6) { const k = hit < 0.08 ? hit / 0.08 : 1 - (hit - 0.08) / 0.52, cx = fx + 230, cy = fy - 60; g.save(); g.globalAlpha = k; g.fillStyle = INK; star(g, cx, cy, 240 * (0.7 + 0.3 * k), 9, 0.45); g.fill(); g.fillStyle = '#FFE14A'; star(g, cx, cy, 210 * (0.7 + 0.3 * k), 9, 0.45); g.fill(); g.fillStyle = '#FF3A2A'; star(g, cx, cy, 120 * (0.7 + 0.3 * k), 9, 0.45); g.fill(); g.restore(); }
  vig(g, 0.35, 520, 1300); grain(g, u); }
function star(g, x, y, R, n, k) { g.beginPath(); for (let i = 0; i < 2 * n; i++) { const a = i * PI / n - PI / 2, r = i % 2 ? R * k : R; g.lineTo(x + r * cos(a), y + r * sin(a)); } g.closePath(); }
export function snipBoard(g, u, o = {}) { bg(g, '#9FF0D8', '#1E8A7A', 540, 900);
  g.fillStyle = '#EAF6FF'; g.beginPath(); g.roundRect(80, 200, 920, 1640, 40); g.fill(); g.strokeStyle = 'rgba(120,160,200,0.35)'; g.lineWidth = 4; for (let i = 0; i < 10; i++) { g.beginPath(); g.moveTo(80, 300 + 160 * i); g.lineTo(1000, 300 + 160 * i); g.stroke(); }
  const at = o.at ?? 0.2, wA = o.wrapAt ?? 1.0, k = ss((u - at) / 0.35), wk = ss((u - wA) / 0.4), X = 480, Y = 900, s = 1.45;
  footTop(g, X, Y, s, { nail: 0.1, round: 1, red: 0.6 * (1 - 0.6 * k), puff: 0.5 * (1 - 0.5 * k), cut: k });
  g.fillStyle = 'rgba(80,170,255,0.25)'; g.beginPath(); g.arc(X - 60, Y, 190, 0, 7); g.fill();   // numbed ring
  if (k > 0) { const sx = X - 84 * s - 120 * k, sy = Y - 40 * s - 160 * k; g.save(); g.translate(sx, sy); g.rotate(-0.4 * k); g.fillStyle = INK; g.beginPath(); g.roundRect(-20, -100, 40, 200, 16); g.fill(); g.fillStyle = '#FBEFEA'; g.beginPath(); g.roundRect(-12, -92, 24, 184, 12); g.fill(); g.restore(); }   // the side strip lifts away
  if (wk > 0) { g.save(); g.globalAlpha = wk; g.fillStyle = INK; g.beginPath(); g.roundRect(X - 130 * s, Y - 40 * s, 260 * s, 170 * s * wk + 20, 40); g.fill(); g.fillStyle = '#FBFAF4'; g.beginPath(); g.roundRect(X - 122 * s, Y - 32 * s, 244 * s, 170 * s * wk + 4, 34); g.fill();
    g.strokeStyle = 'rgba(160,150,130,0.5)'; g.lineWidth = 6; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(X - 120 * s, Y - 20 * s + i * 40); g.lineTo(X + 120 * s, Y - 4 * s + i * 40); g.stroke(); } g.restore(); }
  // the nippers + a blue-gloved hand, the arm from the top-right corner (off-frame)
  const nx = X - 70 * s - 90 * k + 140 * wk, ny = Y - 150 * s - 120 * k - 200 * wk, op = u < at ? 0.6 + 0.4 * sin(u * 14) : 0.1;
  clipper(g, nx, ny, 1.2, -PI / 2 - 0.5, op); armTo(g, 1250, -150, nx + 260, ny - 260, 150, '#F4F4F4', '#4A9BFF');
  vig(g, 0.35, 520, 1300); grain(g, u); }

// ---------- plate FX (plate px; r = the person's head radius) ----------
// a toenail drawn on the rig's bare foot tip (T = the toe end, a = the foot direction angle), red = an angry red corner, k = short (0) .. long (1)
export function nailTip(g, T, r, a, red = 0, k = 0.3) { g.save(); g.translate(T[0], T[1]); g.rotate(a); const w = 0.13 * r;
  if (red > 0) { g.fillStyle = rad(g, -0.05 * r, 0, 0, 0.3 * r, [[0, `rgba(235,40,40,${0.8 * red})`], [1, 'rgba(235,40,40,0)']]); g.beginPath(); g.arc(-0.05 * r, 0, 0.3 * r, 0, 7); g.fill(); }
  g.fillStyle = INK; g.beginPath(); g.ellipse(-0.06 * r + 0.02 * k * r, -0.07 * r, w + 0.02 * r, 0.06 * r, 0, 0, 7); g.fill(); g.fillStyle = '#F6E6DF'; g.beginPath(); g.ellipse(-0.06 * r + 0.02 * k * r, -0.07 * r, w, 0.04 * r, 0, 0, 7); g.fill(); g.restore(); }
export function germs(g, x, y, r, u, k = 1) { if (k <= 0) return; for (let i = 0; i < 5; i++) { const q = cl(k * 1.3 - 0.12 * i), a = i * 1.3 + u * 2, d = lerp(0.9, 0.05, ss(q)) * r; if (q <= 0) continue;
  const gx = x + d * cos(a), gy = y + 0.5 * d * sin(a); g.fillStyle = INK; g.beginPath(); g.arc(gx, gy, 0.075 * r, 0, 7); g.fill(); g.fillStyle = i % 2 ? '#6BE04A' : '#3CC86A'; g.beginPath(); g.arc(gx, gy, 0.055 * r, 0, 7); g.fill(); } }
export function throbRings(g, x, y, r, u, a = 1) { if (a <= 0) return; for (let i = 0; i < 2; i++) { const q = fr(u * 1.7 + i / 2); g.strokeStyle = `rgba(240,40,40,${0.85 * a * (1 - q)})`; g.lineWidth = 0.06 * r * (1 - q) + 2; g.beginPath(); g.arc(x, y, 0.2 * r + 0.4 * r * q, 0, 7); g.stroke(); } }
export function bandage(g, T, r, a = 0) { g.save(); g.translate(T[0], T[1]); g.rotate(a); g.fillStyle = INK; g.beginPath(); g.roundRect(-0.36 * r, -0.2 * r, 0.46 * r, 0.36 * r, 0.1 * r); g.fill(); g.fillStyle = '#FBFAF4'; g.beginPath(); g.roundRect(-0.32 * r, -0.16 * r, 0.38 * r, 0.28 * r, 0.08 * r); g.fill();
  g.strokeStyle = 'rgba(150,140,120,0.6)'; g.lineWidth = 0.03 * r; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-0.26 * r + i * 0.1 * r, -0.15 * r); g.lineTo(-0.2 * r + i * 0.1 * r, 0.11 * r); g.stroke(); } g.restore(); }
export function syringe(g, x, y, r, a) { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = INK; g.fillRect(-0.05 * r, -0.08 * r, 0.62 * r, 0.16 * r); g.fillStyle = '#EAF6FF'; g.fillRect(-0.02 * r, -0.05 * r, 0.56 * r, 0.1 * r); g.fillStyle = '#7FD0FF'; g.fillRect(0.2 * r, -0.04 * r, 0.32 * r, 0.08 * r);
  g.strokeStyle = INK; g.lineWidth = 0.03 * r; g.beginPath(); g.moveTo(0.57 * r, 0); g.lineTo(0.8 * r, 0); g.stroke(); g.fillStyle = INK; g.fillRect(-0.14 * r, -0.13 * r, 0.1 * r, 0.26 * r); g.restore(); }
// a sock in the hand (pulled half off): from the toe end T back along the foot, hanging
export function sockHalf(g, H, T, r, u) { const dx = T[0] - H[0], dy = T[1] - H[1]; g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.32 * r; g.beginPath(); g.moveTo(H[0], H[1]); g.quadraticCurveTo(H[0] + 0.3 * dx, H[1] + 0.35 * r + 0.05 * r * sin(u * 6), H[0] + 0.2 * dx, H[1] + 0.6 * r); g.stroke();
  g.strokeStyle = '#F4F4F4'; g.lineWidth = 0.24 * r; g.stroke(); g.strokeStyle = '#FFD21E'; g.lineWidth = 0.06 * r; g.beginPath(); g.moveTo(H[0] + 0.05 * r, H[1] + 0.04 * r); g.lineTo(H[0] - 0.05 * r, H[1] - 0.04 * r); g.stroke(); g.restore(); }
// field insert: a black cleat in profile on the grass, kicking at the ball; squeeze = how hard the toe box presses (red glow inside)
export function cleatInsert(g, x, y, L, sq, u) { g.save(); g.translate(x, y); g.lineJoin = 'round';
  g.fillStyle = INK; g.fillRect(-0.95 * L, -9 * L, 0.5 * L, 8.65 * L); g.fillStyle = SK; g.fillRect(-0.9 * L, -9 * L, 0.4 * L, 6.2 * L); g.fillStyle = '#F4F4F4'; g.fillRect(-0.9 * L, -2.8 * L, 0.4 * L, 1.9 * L); g.fillStyle = '#FFD21E'; g.fillRect(-0.9 * L, -1.0 * L, 0.4 * L, 0.6 * L);   // sock + yellow sock top
  const sh = () => { g.beginPath(); g.moveTo(-1.0 * L, -0.5 * L); g.bezierCurveTo(-0.6 * L, -0.62 * L, -0.1 * L, -0.42 * L - 0.04 * L * sq, 0.42 * L - 0.03 * L * sq, -0.24 * L); g.quadraticCurveTo(0.6 * L, -0.12 * L, 0.5 * L, 0); g.lineTo(-1.04 * L, 0); g.closePath(); };
  g.fillStyle = INK; sh(); g.lineWidth = 0.08 * L; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#1E1E26'; sh(); g.fill();
  g.strokeStyle = '#FFD21E'; g.lineWidth = 0.06 * L; g.beginPath(); g.moveTo(-0.8 * L, -0.28 * L); g.quadraticCurveTo(-0.2 * L, -0.4 * L, 0.3 * L, -0.12 * L); g.stroke();
  for (let i = 0; i < 4; i++) { g.fillStyle = INK; g.fillRect(-0.9 * L + i * 0.4 * L, 0, 0.14 * L, 0.12 * L); }
  if (sq > 0) { g.fillStyle = rad(g, 0.3 * L, -0.2 * L, 0, 0.35 * L, [[0, `rgba(255,40,40,${0.85 * sq})`], [1, 'rgba(255,40,40,0)']]); g.beginPath(); g.arc(0.3 * L, -0.2 * L, 0.35 * L, 0, 7); g.fill();
    g.strokeStyle = `rgba(255,255,255,${0.9 * sq})`; g.lineWidth = 0.04 * L; for (let i = 0; i < 3; i++) { const a = -2.2 + i * 0.5; g.beginPath(); g.moveTo(0.3 * L + 0.4 * L * cos(a), -0.2 * L + 0.4 * L * sin(a)); g.lineTo(0.3 * L + 0.55 * L * cos(a), -0.2 * L + 0.55 * L * sin(a)); g.stroke(); } }
  g.restore(); }
export function ball(g, x, y, R, a) { g.save(); g.translate(x, y); g.rotate(a); blob(g, 0, 0, R, R, '#FBFBFB', 0.08 * R); g.fillStyle = INK; for (let i = 0; i < 5; i++) { const b = i * 2 * PI / 5; g.beginPath(); g.arc(0.62 * R * cos(b), 0.62 * R * sin(b), 0.2 * R, 0, 7); g.fill(); } g.beginPath(); g.arc(0, 0, 0.24 * R, 0, 7); g.fill(); g.restore(); }
// the punchline POV: two shins from the bottom edge, his feet crossed up on the coffee table top (tableY), white socks, both big toes poking out of holes, wiggling
export function povFeet(g, cx, tableY, S, u, k = 1) { const wig = (i) => 0.08 * S * sin(u * 9 + i * 1.7) * k;
  for (const [i, dx] of [[0, -0.55], [1, 0.5]]) { const fx = cx + dx * S, fy = tableY - 0.2 * S; g.save(); g.lineJoin = 'round';
    g.fillStyle = INK; g.beginPath(); g.moveTo(fx - 0.42 * S + dx * 0.9 * S, 2900); g.lineTo(fx - 0.34 * S, fy + 0.1 * S); g.lineTo(fx + 0.34 * S, fy + 0.1 * S); g.lineTo(fx + 0.42 * S + dx * 0.9 * S, 2900); g.closePath(); g.fill();
    g.fillStyle = '#2A2E5A'; g.beginPath(); g.moveTo(fx - 0.36 * S + dx * 0.9 * S, 2900); g.lineTo(fx - 0.28 * S, fy + 0.3 * S); g.lineTo(fx + 0.28 * S, fy + 0.3 * S); g.lineTo(fx + 0.36 * S + dx * 0.9 * S, 2900); g.closePath(); g.fill();   // jeans
    blob(g, fx, fy - 0.15 * S, 0.34 * S, 0.5 * S, '#F4F4F4', 0.04 * S); g.fillStyle = 'rgba(120,130,170,0.25)'; g.beginPath(); g.ellipse(fx + 0.08 * S, fy, 0.24 * S, 0.4 * S, 0, 0, 7); g.fill();   // the sock (sole toward us)
    g.fillStyle = '#FF5A36'; g.fillRect(fx - 0.3 * S, fy + 0.18 * S, 0.6 * S, 0.08 * S);
    const tx = fx + (i ? -0.12 : 0.12) * S, ty = fy - 0.58 * S + wig(i);   // the big toe pokes out of a frayed hole
    g.fillStyle = INK; g.beginPath(); g.ellipse(tx, ty + 0.12 * S, 0.17 * S, 0.1 * S, 0, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 0.02 * S; for (let j = 0; j < 6; j++) { const a = PI + j * PI / 5; g.beginPath(); g.moveTo(tx + 0.17 * S * cos(a), ty + 0.12 * S + 0.1 * S * sin(a)); g.lineTo(tx + 0.22 * S * cos(a), ty + 0.12 * S + 0.14 * S * sin(a)); g.stroke(); }
    blob(g, tx, ty, 0.12 * S, 0.16 * S, SK, 0.03 * S); g.fillStyle = '#F6E6DF'; g.beginPath(); g.ellipse(tx, ty - 0.06 * S, 0.07 * S, 0.06 * S, 0, 0, 7); g.fill();
    const t2x = tx + (i ? -0.2 : 0.2) * S, t2y = fy - 0.52 * S + wig(i + 3); g.fillStyle = INK; g.beginPath(); g.ellipse(t2x, t2y + 0.08 * S, 0.11 * S, 0.07 * S, 0, 0, 7); g.fill(); blob(g, t2x, t2y, 0.075 * S, 0.1 * S, SK, 0.025 * S); g.restore(); } }
// a pile of holey socks on the table, each with a big hole (x, y = the pile's base centre)
export function sockPile(g, x, y, S, u) { const cols = ['#F4F4F4', '#FFD21E', '#3A6AE8', '#FF5A36', '#2EC48A'];
  for (let i = 0; i < 5; i++) { const sx = x + (i - 2) * 0.32 * S, sy = y - (i % 2) * 0.12 * S - 0.04 * S * sin(u * 3 + i); g.save(); g.translate(sx, sy); g.rotate((i - 2) * 0.35);
    blob(g, 0, 0, 0.3 * S, 0.12 * S, cols[i], 0.03 * S); g.fillStyle = INK; g.beginPath(); g.ellipse(0.16 * S, -0.01 * S, 0.06 * S, 0.045 * S, 0, 0, 7); g.fill(); g.restore(); } }
// a soccer game on the TV quad Q (4 corners, plate px)
export function tvSoccer(g, Q, u) { const xs = Q.map((q) => q[0]), ys = Q.map((q) => q[1]), x0 = min(...xs), y0 = min(...ys), w = max(...xs) - x0, h = max(...ys) - y0; g.save(); g.beginPath(); g.moveTo(...Q[0]); Q.slice(1).forEach((q) => g.lineTo(...q)); g.closePath(); g.clip();
  g.fillStyle = '#2EA04A'; g.fillRect(x0, y0, w, h); for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)'; g.fillRect(x0 + i * w / 6, y0, w / 6, h); }
  g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 0.012 * w; g.beginPath(); g.moveTo(x0 + w / 2, y0); g.lineTo(x0 + w / 2, y0 + h); g.stroke(); g.beginPath(); g.arc(x0 + w / 2, y0 + h / 2, 0.14 * h, 0, 7); g.stroke();
  const bx = x0 + w * (0.5 + 0.3 * sin(u * 1.3)), by = y0 + h * (0.5 + 0.25 * sin(u * 2.1)); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(bx, by, 0.03 * w, 0, 7); g.fill();
  for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#FFD21E' : '#E8453C'; g.beginPath(); g.arc(x0 + w * (0.2 + 0.12 * i) + 0.03 * w * sin(u * 3 + i), y0 + h * (0.3 + 0.08 * (i % 3)) + 0.03 * h * cos(u * 2 + i), 0.022 * w, 0, 7); g.fill(); } g.restore(); }
