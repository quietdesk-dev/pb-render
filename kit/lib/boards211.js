// kit/lib/boards211.js (night builder B6, 2026-12-17): the s211 "played video games all weekend" boards + props. Boards: 1080x1920, u = s since the board started.
//   launchBoard    a midnight game-store shelf: rows of cases, one glowing NEW case bursts forward, light rays + confetti (no names, no logos)
//   legBoard       his calf on the bed edge, the jeans + skin cut open in context: muscle, the deep vein, red cells crawl and slow (u < 1.3),
//                  then pile up into a dark-red clot that plugs the vein (o.clotAt, default 1.35)
//   chestBoard     him on the soccer field (dusk), cut open at the calf and the chest: the clot tears free, rides up the vein through the heart
//                  and jams in a lung branch (o.jamAt); that part of the lung goes grey, a red warning pulse
//   dissolveBoard  inside the lung vessel: blue drug sparks stream in and eat the clot, the red flow rushes back
//   gameScreen     (plate px, on the living_v TV) a side-scroller: his little knight runs, gets hit at o.dieAt, falls, GAME OVER
// Props: pad211 (game controller, drawn by the spec's addProp), syringe211. Anatomy in context only, no gore.
import { INK, cl, ss, lerp, fr, rnd, grain, vig, rad, lin, shade, back } from './boards.js';
import { glow } from '../wide/v3cplates.js';
const { sin, cos, max, min, PI, abs, hypot, atan2 } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const circ = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, 7); };
export const SKIN211 = '#8A5A3C', HOOD211 = '#E8503A', JEANS211 = '#2F4C82';
// ---------- shared pieces ----------
function redCell(g, x, y, r, a = 0) { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = '#E0303A'; g.strokeStyle = '#7A0E18'; g.lineWidth = r * 0.16; g.beginPath(); g.ellipse(0, 0, r, r * 0.62, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#B01E2A'; g.beginPath(); g.ellipse(0, 0, r * 0.45, r * 0.25, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,200,200,0.55)'; g.beginPath(); g.ellipse(-r * 0.4, -r * 0.25, r * 0.25, r * 0.12, -0.3, 0, 7); g.fill(); g.restore(); }
export function clotBlob(g, x, y, r, u, k = 1) { if (k <= 0) return; const R = r * k; g.save(); g.translate(x, y);
  glow(g, 0, 0, R * 2.2, 'rgba(255,40,40,0.7)', 0.35 + 0.15 * sin(u * 6));
  for (let i = 0; i < 9; i++) { const a = i * 0.7 + 0.3, d = R * 0.45 * rnd(i + 3); g.fillStyle = i % 2 ? '#5A0A16' : '#7A1220'; circ(g, cos(a) * d, sin(a) * d * 0.8, R * (0.45 + 0.2 * rnd(i))); g.fill(); }
  g.strokeStyle = 'rgba(255,230,170,0.75)'; g.lineWidth = max(2, R * 0.05); for (let i = 0; i < 7; i++) { const a = rnd(i + 20) * 6.3; g.beginPath(); g.moveTo(cos(a) * R * 0.2, sin(a) * R * 0.2); g.quadraticCurveTo(cos(a + 0.8) * R * 0.7, sin(a + 0.8) * R * 0.6, cos(a + 1.5) * R * 0.95, sin(a + 1.5) * R * 0.75); g.stroke(); }
  g.fillStyle = 'rgba(255,180,180,0.35)'; g.beginPath(); g.ellipse(-R * 0.3, -R * 0.35, R * 0.35, R * 0.16, -0.4, 0, 7); g.fill(); g.restore(); }
// a point + direction along a polyline at s (0..1)
function along(P, s) { let L = 0; const seg = []; for (let i = 1; i < P.length; i++) { const d = hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); seg.push(d); L += d; }
  let q = cl(s) * L; for (let i = 0; i < seg.length; i++) { if (q <= seg[i] || i === seg.length - 1) { const k = seg[i] ? q / seg[i] : 0, A = P[i], B = P[i + 1]; return [lerp(A[0], B[0], k), lerp(A[1], B[1], k), atan2(B[1] - A[1], B[0] - A[0])]; } q -= seg[i]; } }
function tube(g, P, w, col, edge) { g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); P.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
  g.strokeStyle = edge; g.lineWidth = w + 14; g.stroke(); g.strokeStyle = col; g.lineWidth = w; g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.22)'; g.lineWidth = w * 0.22; g.stroke(); g.restore(); }
// ---------- 1. launch ----------
export function launchBoard(g, u, o = {}) { const pop = back(cl((u - 0.15) / 0.45)), CX = 540, CY = 900;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A0F5A'], [0.55, '#6A1A8A'], [1, '#1A0A3A']]); g.fillRect(0, 0, 1080, 1920);
  // the shelves: 4 rows of cases receding, wood edges
  for (let r = 0; r < 4; r++) { const y = 360 + r * 330; g.fillStyle = lin(g, 0, y + 200, 0, y + 250, [[0, '#B0703A'], [1, '#6A3A1A']]); g.fillRect(0, y + 205, 1080, 44);
    for (let i = 0; i < 9; i++) { const x = 20 + i * 120 + (r % 2) * 40, c = ['#3A8AE8', '#E8503A', '#2EB872', '#F2B233', '#B04DFF', '#18B6C8'][(i + r * 2) % 6]; g.fillStyle = shade(c, -0.25); rr(g, x, y + 40, 96, 166, 8); g.fill(); g.fillStyle = c; rr(g, x + 6, y + 46, 84, 150, 6); g.fill();
      g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x + 14, y + 58, 66, 10); g.fillStyle = shade(c, 0.35); circ(g, x + 48, y + 130, 22); g.fill(); } }
  g.fillStyle = 'rgba(20,6,40,0.45)'; g.fillRect(0, 0, 1080, 1920);
  // light rays + the hero case
  g.save(); g.translate(CX, CY); g.rotate(u * 0.25); for (let i = 0; i < 14; i++) { g.rotate(PI / 7); g.fillStyle = `rgba(255,${200 + 40 * (i % 2)},120,${0.22 * pop})`; g.beginPath(); g.moveTo(0, 0); g.lineTo(-90, -1300); g.lineTo(90, -1300); g.closePath(); g.fill(); } g.restore();
  glow(g, CX, CY, 520 * pop, 'rgba(255,220,140,0.95)', 0.8);
  const s = lerp(0.45, 1, pop); g.save(); g.translate(CX, CY + 20 * sin(u * 3)); g.rotate(-0.06 + 0.03 * sin(u * 2)); g.scale(s, s);
  g.fillStyle = INK; rr(g, -215, -300, 430, 600, 30); g.fill(); g.fillStyle = lin(g, 0, -290, 0, 290, [[0, '#18B6C8'], [0.5, '#2A5AE8'], [1, '#6A1AB0']]); rr(g, -200, -285, 400, 570, 22); g.fill();
  // cover art: a knight with a sword on a cliff under a big moon (generic)
  g.fillStyle = '#FFF2C8'; circ(g, 70, -120, 90); g.fill(); g.fillStyle = '#1A1240'; g.beginPath(); g.moveTo(-200, 150); g.lineTo(-40, 40); g.lineTo(120, 140); g.lineTo(200, 90); g.lineTo(200, 285); g.lineTo(-200, 285); g.fill();
  g.fillStyle = '#1A1240'; rr(g, -70, -40, 56, 90, 12); g.fill(); circ(g, -42, -64, 30); g.fill(); g.strokeStyle = '#FFF2C8'; g.lineWidth = 10; g.beginPath(); g.moveTo(-10, -20); g.lineTo(60, -150); g.stroke();
  g.fillStyle = '#FFFFFF'; g.fillRect(-200, -285, 400, 64); g.fillStyle = INK; g.font = '900 46px Arial Black'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('NEW', 0, -252);
  g.fillStyle = 'rgba(255,255,255,0.25)'; g.beginPath(); g.moveTo(-200, -220); g.lineTo(-60, -220); g.lineTo(-200, 140); g.fill(); g.restore();
  // confetti
  for (let i = 0; i < 40; i++) { const q = fr(u * 0.6 + rnd(i)), x = 60 + rnd(i + 5) * 960, y = -40 + q * 1900, c = ['#F2B233', '#18B6C8', '#E8503A', '#7CF07A', '#FFFFFF'][i % 5]; g.save(); g.translate(x + 30 * sin(u * 3 + i), y); g.rotate(u * 5 + i); g.fillStyle = c; g.globalAlpha = pop; g.fillRect(-11, -6, 22, 12); g.restore(); }
  vig(g, 0.5, 520, 1250, 540, 900); grain(g, u); }
// ---------- 2. the leg ----------
const LEGV = [[478, 1430], [470, 1260], [452, 1080], [430, 900], [412, 720], [404, 560]];   // the deep vein, ankle -> knee
export function legBoard(g, u, o = {}) { const skin = o.skin || SKIN211, clotAt = o.clotAt ?? 1.35, ck = ss((u - clotAt) / 0.9), clotS = 0.52;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#26306E'], [0.6, '#3A2A6A'], [1, '#1A1440']]); g.fillRect(0, 0, 1080, 1920);
  glow(g, 900, 240, 640, 'rgba(255,200,120,0.55)', 0.55);   // the lamp
  // the bed edge (coral blanket) + the rug
  g.fillStyle = lin(g, 0, 300, 0, 520, [[0, '#F07860'], [1, '#B8483A']]); rr(g, -60, 250, 1200, 300, 40); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 5; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(-40 + i * 160, 270); g.lineTo(-10 + i * 160, 540); g.stroke(); }
  g.fillStyle = lin(g, 0, 1500, 0, 1920, [[0, '#2EA89A'], [1, '#146058']]); g.fillRect(0, 1560, 1080, 400);
  // the leg: the jeans from the knee down, the sneaker
  g.save(); g.fillStyle = JEANS211; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(250, 420); g.quadraticCurveTo(320, 380, 600, 430); g.quadraticCurveTo(640, 900, 600, 1470); g.lineTo(360, 1470); g.quadraticCurveTo(250, 900, 250, 420); g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.10)'; g.fillRect(270, 440, 60, 1000); g.restore();
  g.fillStyle = '#F4F4EE'; g.strokeStyle = INK; g.lineWidth = 12; rr(g, 330, 1450, 330, 150, 60); g.fill(); g.stroke(); g.fillStyle = '#E8503A'; rr(g, 330, 1540, 420, 90, 40); g.fill(); g.stroke(); g.fillStyle = '#FFFFFF'; g.fillRect(340, 1600, 400, 22);
  // the cutaway window on the calf: jeans edge -> skin ring -> fat -> muscle
  const WX = 438, WY = 1000, RX = 175, RY = 420; g.save(); g.fillStyle = skin; g.beginPath(); g.ellipse(WX, WY, RX + 26, RY + 26, -0.04, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 10; g.stroke();
  g.fillStyle = '#F2D27A'; g.beginPath(); g.ellipse(WX, WY, RX + 8, RY + 8, -0.04, 0, 7); g.fill();
  g.beginPath(); g.ellipse(WX, WY, RX, RY, -0.04, 0, 7); g.clip(); g.fillStyle = lin(g, WX - RX, 0, WX + RX, 0, [[0, '#B8323A'], [0.5, '#E05A5A'], [1, '#A02830']]); g.fillRect(WX - RX, WY - RY, 2 * RX, 2 * RY);
  g.strokeStyle = 'rgba(255,190,190,0.45)'; g.lineWidth = 5; for (let i = 0; i < 16; i++) { const x = WX - RX + 20 + i * 22; g.beginPath(); g.moveTo(x, WY - RY); g.quadraticCurveTo(x + 30 * sin(i), WY, x - 10, WY + RY); g.stroke(); }
  // the deep vein + the cells
  tube(g, LEGV, 92, '#6A3AB8', '#2A1450'); const flow = u < 0.5 ? 0.5 * u : 0.25 + 0.12 * (u - 0.5) - 0.06 * max(0, u - clotAt);
  for (let i = 0; i < 16; i++) { let s = fr(rnd(i) + flow); if (ck > 0.02 && s < clotS && s > clotS - 0.35 * ck) s = clotS - 0.03 - (clotS - s) * 0.3; if (ck > 0.3 && s > clotS) continue;
    const [x, y, a] = along(LEGV, s); redCell(g, x + 18 * (rnd(i + 7) - 0.5), y, 30, a + 0.6 * sin(u + i)); }
  const [cx, cy] = along(LEGV, clotS); clotBlob(g, cx, cy, 70, u, ck); g.restore();
  // slow-down chevrons beside the vein (they shrink as the flow stalls)
  const sp = u < 0.5 ? 1 : max(0.2, 1 - (u - 0.5) * 0.8); g.save(); g.strokeStyle = `rgba(255,255,255,${0.8 * sp})`; g.lineWidth = 9; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const y = 1260 - fr(u * 0.5 * sp + i / 3) * 600; g.beginPath(); g.moveTo(690, y + 30); g.lineTo(720, y); g.lineTo(750, y + 30); g.stroke(); } g.restore();
  vig(g, 0.45, 520, 1250, 470, 1000); grain(g, u); }
// ---------- 3. the clot travels to the lung ----------
const BODYV = [[612, 1500], [604, 1300], [590, 1110], [566, 960], [560, 820], [580, 730], [552, 690], [470, 664], [410, 690]];   // calf -> belly -> heart -> left-lung branch (viewer's left)
export function chestBoard(g, u, o = {}) { const skin = o.skin || SKIN211, jamAt = o.jamAt ?? 1.25, ride = ss((u - 0.15) / 1.05), jam = ss((u - jamAt) / 0.4);
  g.fillStyle = lin(g, 0, 0, 0, 1300, [[0, '#4A2A9A'], [0.55, '#C45A8A'], [1, '#F2A05A']]); g.fillRect(0, 0, 1080, 1920);
  for (const x of [120, 960]) { g.fillStyle = '#2A2240'; g.fillRect(x - 8, 120, 16, 900); glow(g, x, 130, 200, 'rgba(255,246,210,0.9)', 0.8); }
  g.fillStyle = lin(g, 0, 1150, 0, 1920, [[0, '#3AA04A'], [1, '#1E6A2E']]); g.fillRect(0, 1150, 1080, 800); g.fillStyle = 'rgba(255,255,255,0.08)'; for (let i = 0; i < 6; i++) g.fillRect(0, 1180 + i * 130, 1080, 60);
  // his body (front): legs, hoodie, head
  g.save(); g.strokeStyle = INK; g.lineWidth = 12; g.fillStyle = JEANS211; rr(g, 410, 1000, 120, 560, 40); g.fill(); g.stroke(); rr(g, 550, 1000, 120, 560, 40); g.fill(); g.stroke();
  g.fillStyle = '#F4F4EE'; rr(g, 380, 1540, 160, 80, 36); g.fill(); g.stroke(); rr(g, 540, 1540, 160, 80, 36); g.fill(); g.stroke();
  g.fillStyle = HOOD211; g.beginPath(); g.moveTo(330, 560); g.quadraticCurveTo(540, 500, 750, 560); g.lineTo(790, 1040); g.lineTo(290, 1040); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(330, 570); g.quadraticCurveTo(250, 800, 300, 1000); g.lineTo(350, 990); g.stroke(); g.beginPath(); g.moveTo(750, 570); g.quadraticCurveTo(830, 800, 780, 1000); g.stroke();
  g.fillStyle = skin; circ(g, 540, 400, 112); g.fill(); g.stroke(); g.fillStyle = '#1A1210'; g.beginPath(); g.arc(540, 392, 114, PI * 1.05, PI * 1.95); g.fill();
  g.fillStyle = '#FFFFFF'; for (const dx of [-40, 40]) { g.beginPath(); g.ellipse(540 + dx, 410, 20, 24, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#2A1A10'; circ(g, 540 + dx, 414, 10); g.fill(); g.fillStyle = '#FFFFFF'; }
  g.lineWidth = 8; g.beginPath(); g.ellipse(540, 470, 26, 18 + 6 * sin(u * 8), 0, 0, 7); g.fillStyle = '#5A1A22'; g.fill(); g.stroke(); g.restore();
  // the cutaways: the right calf, the chest (ribs, lungs, heart)
  const win = (x, y, rx, ry, fn) => { g.save(); g.fillStyle = skin; g.beginPath(); g.ellipse(x, y, rx + 18, ry + 18, 0, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 9; g.stroke(); g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.clip(); fn(); g.restore(); };
  win(608, 1330, 62, 200, () => { g.fillStyle = '#C83A44'; g.fillRect(500, 1100, 220, 460); tube(g, BODYV.slice(0, 3), 40, '#6A3AB8', '#2A1450'); });
  win(540, 760, 210, 190, () => { g.fillStyle = '#7A2A3A'; g.fillRect(300, 540, 480, 440);
    const grey = jam; for (const [lx, f] of [[455, -1], [625, 1]]) { g.fillStyle = lin(g, lx - 80, 0, lx + 80, 0, [[0, '#F08AA0'], [1, '#D8607A']]); g.beginPath(); g.ellipse(lx, 770, 92, 165, f * 0.12, 0, 7); g.fill(); g.strokeStyle = '#8A2A40'; g.lineWidth = 6; g.stroke();
      g.strokeStyle = 'rgba(255,220,230,0.6)'; g.lineWidth = 4; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(lx, 690); g.lineTo(lx + f * (20 + i * 12) - 40 * f, 720 + i * 34); g.stroke(); } }
    if (grey > 0) { g.fillStyle = `rgba(120,120,135,${0.8 * grey})`; g.beginPath(); g.ellipse(430, 800, 70, 120, -0.12, 0, 7); g.fill(); }
    g.fillStyle = '#C8202E'; g.beginPath(); g.ellipse(565, 760, 62 * (1 + 0.05 * sin(u * 14)), 70, 0.4, 0, 7); g.fill(); g.strokeStyle = '#6A0A14'; g.lineWidth = 6; g.stroke();
    g.strokeStyle = 'rgba(255,246,228,0.9)'; g.lineWidth = 14; g.lineCap = 'round'; for (let i = 0; i < 4; i++) { const y = 640 + i * 70; g.beginPath(); g.moveTo(345, y + 40); g.quadraticCurveTo(540, y - 30, 735, y + 40); g.stroke(); }
    tube(g, BODYV.slice(4), 34, '#6A3AB8', '#2A1450'); });
  // the clot rides up (a glow trail over the hoodie between the two windows), then jams
  const s = lerp(0.04, 1, ride), [x, y] = along(BODYV, s); g.save(); g.lineCap = 'round'; g.setLineDash([4, 26]); g.strokeStyle = `rgba(255,90,90,${0.9 * (1 - jam)})`; g.lineWidth = 14; g.beginPath(); BODYV.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke(); g.restore();
  clotBlob(g, x, y, lerp(30, 24, jam), u, 1);
  if (jam > 0) for (let i = 0; i < 3; i++) { const q = fr(u * 1.4 + i / 3); g.strokeStyle = `rgba(255,40,40,${0.9 * (1 - q) * jam})`; g.lineWidth = 10; circ(g, 410, 690, 30 + 150 * q); g.stroke(); }
  vig(g, 0.42, 520, 1250, 540, 800); grain(g, u); }
// ---------- 4. the drug breaks it up ----------
export function dissolveBoard(g, u, o = {}) { const eat = ss((u - 0.35) / 0.9), CY = 950, CX = 560;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#5A1A4A'], [0.5, '#8A2A5A'], [1, '#3A0E30']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 26; i++) { const x = rnd(i) * 1080, y = rnd(i + 3) * 1920; if (abs(y - CY) < 300) continue; g.fillStyle = 'rgba(255,170,200,0.28)'; circ(g, x, y, 40 + 50 * rnd(i + 8)); g.fill(); g.strokeStyle = 'rgba(255,210,230,0.35)'; g.lineWidth = 4; g.stroke(); }
  // the vessel: a big tube across, walls with depth
  g.fillStyle = lin(g, 0, CY - 260, 0, CY + 260, [[0, '#F08AA0'], [0.12, '#C8506A'], [0.5, '#7A1A30'], [0.88, '#C8506A'], [1, '#F08AA0']]); g.fillRect(-20, CY - 260, 1120, 520);
  g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(-20, CY - 260); g.lineTo(1100, CY - 260); g.moveTo(-20, CY + 260); g.lineTo(1100, CY + 260); g.stroke();
  // red cells: stuck on the left, rush through once the clot is gone
  for (let i = 0; i < 18; i++) { const go = ss((eat - 0.55) / 0.45), base = 60 + rnd(i) * 380, x = base + go * fr(rnd(i + 2) + u * 0.9) * 1100, y = CY + (rnd(i + 4) - 0.5) * 340; redCell(g, x % 1120, y, 34, u * 2 + i); }
  // the clot, shrinking + breaking
  const k = 1 - eat; clotBlob(g, CX, CY, 220, u, max(0, k)); if (eat > 0.2 && eat < 1) for (let i = 0; i < 8; i++) { const a = rnd(i) * 6.3, d = 200 * eat; g.fillStyle = `rgba(122,18,32,${1 - eat})`; circ(g, CX + cos(a) * d, CY + sin(a) * d * 0.6, 22 * (1 - eat)); g.fill(); }
  // the drug: blue sparks stream in from the left and hit the clot
  for (let i = 0; i < 30; i++) { const q = fr(u * 0.9 + rnd(i)), x = -40 + q * (CX + 40), y = CY + (rnd(i + 9) - 0.5) * 380 * (1 - 0.5 * q); if (eat > 0.95 && q > 0.8) continue;
    glow(g, x, y, 34, 'rgba(90,200,255,0.9)', 0.8); g.fillStyle = '#E8FAFF'; g.save(); g.translate(x, y); g.rotate(u * 6 + i); g.beginPath(); for (let j = 0; j < 4; j++) { g.lineTo(cos(j * PI / 2) * 16, sin(j * PI / 2) * 16); g.lineTo(cos(j * PI / 2 + PI / 4) * 6, sin(j * PI / 2 + PI / 4) * 6); } g.closePath(); g.fill(); g.restore(); }
  if (eat > 0.1) glow(g, CX, CY, 340, 'rgba(120,220,255,0.8)', 0.45 * sin(PI * min(1, eat)));
  vig(g, 0.45, 520, 1250, 540, 950); grain(g, u); }
// ---------- 5. the game on the TV (plate px) ----------
export function gameScreen(g, x0, y0, w, h, u, o = {}) { const die = o.dieAt ?? 0.35, hit = u >= die, k = ss((u - die) / 0.5), go = ss((u - die - 0.15) / 0.3);
  g.save(); g.beginPath(); g.rect(x0, y0, w, h); g.clip(); g.fillStyle = lin(g, 0, y0, 0, y0 + h, [[0, '#3A6AE8'], [1, '#9AD8FF']]); g.fillRect(x0, y0, w, h);
  const sx = w / 400; g.translate(x0, y0); g.scale(sx, sx); const H = h / sx;
  g.fillStyle = '#FFF2C8'; circ(g, 320, 40, 22); g.fill(); for (let i = 0; i < 3; i++) { g.fillStyle = '#FFFFFF'; circ(g, fr(i * 0.37 - u * 0.05) * 460 - 30, 50 + i * 20, 18); g.fill(); }
  g.fillStyle = '#3AB04A'; g.fillRect(0, H - 50, 160, 50); g.fillRect(250, H - 50, 150, 50); g.fillStyle = '#8A5A2A'; g.fillRect(0, H - 34, 160, 34); g.fillRect(250, H - 34, 150, 34);
  g.fillStyle = '#E8503A'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(20 + i * 22, 20, 8, 0, 7); g.fill(); }
  // his knight: runs right, gets hit, falls into the gap
  const kx = hit ? 175 + 20 * k : 60 + 115 * cl(u / die), ky = H - 50 - (hit ? -k * 120 : 4 * abs(sin(u * 18)));
  g.save(); g.translate(kx, ky); if (hit) g.rotate(k * 2.4); g.fillStyle = hit && u - die < 0.15 ? '#FFFFFF' : '#C8CED8'; g.fillRect(-10, -34, 20, 24); g.fillRect(-8, -48, 16, 14); g.fillStyle = '#E8503A'; g.fillRect(-10, -12, 20, 12); g.fillStyle = '#2A2E3A'; g.fillRect(-4, -44, 10, 4); g.restore();
  if (hit && u - die < 0.25) { g.fillStyle = '#FFE14A'; for (let i = 0; i < 6; i++) { const a = i * 1.05; g.fillRect(kx + cos(a) * 24 * (1 + 3 * (u - die)) - 3, ky - 30 + sin(a) * 24 - 3, 6, 6); } }
  g.restore();
  if (go > 0) { g.save(); g.fillStyle = `rgba(20,4,10,${0.55 * go})`; g.fillRect(x0, y0, w, h); const sh = 4 * sin(u * 40) * (1 - go); g.font = `900 ${0.115 * w}px Arial Black`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineWidth = 0.025 * w; g.strokeStyle = INK; g.strokeText('GAME OVER', x0 + w / 2 + sh, y0 + h / 2); g.fillStyle = '#FF3A3A'; g.fillText('GAME OVER', x0 + w / 2 + sh, y0 + h / 2); g.restore(); glow(g, x0 + w / 2, y0 + h / 2, 0.6 * w, 'rgba(255,60,60,0.9)', 0.4 * go); } }
