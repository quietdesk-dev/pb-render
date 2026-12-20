// kit/lib/boards294.js (W6v 12-20): s294 "What If You Hung on a Soccer Goal" boards + zoom-ring art. Boards 1080x1920, u = s since the board started. Cartoon level: no blood, no gore, NO faces on objects.
// Facts (v3\s294-hung-on-the-goal\facts.md): unanchored soccer goals tip over and cause crush injuries; hanging on the crossbar is the usual trigger; chest crush = rib fractures.
//   hangBoard   BACK view (no face): hands on the crossbar, legs swing, the net sways
//   netBoard    the ball hits the back of the net, the net bulges + ripples
//   stakeBoard  the goal's foot on the grass: no stake, no sandbag (ghost icons, red X)
//   tipBoard    side silhouette: he hangs, the unanchored frame tips forward and the bar lands on his chest (soft rings, no gore)
//   xrayBoard   a ribcage, three ribs crack (yellow), soft pulse
//   zoom art: noGoalArt (ball in the net + red X), offsideFlag (linesman flag raised)
import { INK, cl, ss, lerp, grain, vig, rad, lin, shade, rnd } from './boards.js';
const { sin, cos, max, min, PI, abs, hypot } = Math;
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const bg = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1350, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };
const WHITE = '#F4F6FA', JERSEY = '#E8704A', SHORTS = '#2F3A5A';
const stroke = (g, x0, y0, x1, y1, w, col, o = 8) => { g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = w + o; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
const ball = (g, x, y, R, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = INK; g.beginPath(); g.arc(0, 0, R + 7, 0, 7); g.fill(); g.fillStyle = WHITE; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill();
  g.fillStyle = INK; g.beginPath(); for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5 - PI / 2; g.lineTo(cos(a) * R * 0.38, sin(a) * R * 0.38); } g.closePath(); g.fill();
  for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5 - PI / 2; g.beginPath(); g.arc(cos(a) * R * 0.86, sin(a) * R * 0.86, R * 0.2, 0, 7); g.fill(); } g.restore(); };
const grass = (g, y0) => { g.fillStyle = '#2E8B4A'; g.fillRect(0, y0, 1080, 1920 - y0); g.fillStyle = '#3FA45A'; for (let i = 0; i < 8; i++) g.fillRect(0, y0 + i * 130, 1080, 65); g.fillStyle = INK; g.fillRect(0, y0 - 6, 1080, 8); };
const netGrid = (g, x0, y0, x1, y1, n, dx = (x, y) => 0, dy = (x, y) => 0, col = 'rgba(255,255,255,0.55)', lw = 5) => { g.strokeStyle = col; g.lineWidth = lw; const m = Math.round((y1 - y0) / ((x1 - x0) / n));
  for (let i = 0; i <= n; i++) { g.beginPath(); for (let j = 0; j <= m; j++) { const x = lerp(x0, x1, i / n), y = lerp(y0, y1, j / m); (j ? g.lineTo : g.moveTo).call(g, x + dx(x, y), y + dy(x, y)); } g.stroke(); }
  for (let j = 0; j <= m; j++) { g.beginPath(); for (let i = 0; i <= n; i++) { const x = lerp(x0, x1, i / n), y = lerp(y0, y1, j / m); (i ? g.lineTo : g.moveTo).call(g, x + dx(x, y), y + dy(x, y)); } g.stroke(); } };

// ---------- 1. hangBoard: BACK view, hands on the crossbar, legs swinging, the net sways behind (no face) ----------
export function hangBoard(g, u, o = {}) { const sk = o.skin || '#8A5A3A';
  bg(g, '#F2A15A', '#2B1B5E', 540, 500); const barY = 520;
  netGrid(g, 90, barY, 990, 1300, 10, (x, y) => 14 * sin(u * 3 + y * 0.01), () => 0, 'rgba(255,255,255,0.3)', 4); grass(g, 1320);
  // posts + crossbar (thick white tubes with ink outline)
  stroke(g, 90, barY, 90, 1320, 40, WHITE); stroke(g, 990, barY, 990, 1320, 40, WHITE); stroke(g, 90, barY, 990, barY, 44, WHITE);
  // the body swings about the hands (x 470 / 610, y = barY)
  const sw = 0.13 * sin(u * 4.2), px = 540, py = barY + 20; g.save(); g.translate(px, py); g.rotate(sw); g.translate(-px, -py);
  const hx0 = 475, hx1 = 605;
  // legs (dangling, swinging a little differently)
  const l0 = 0.1 * sin(u * 4.2 + 0.8), l1 = -0.1 * sin(u * 4.2 + 0.3);
  for (const [lx, a] of [[500, l0], [580, l1]]) { g.save(); g.translate(lx, 1010); g.rotate(a); stroke(g, 0, 0, 0, 230, 62, sk, 9); stroke(g, 0, 232, 6, 262, 70, '#FFFFFF', 9); g.restore(); }
  // shorts + jersey (the back, with a big number)
  g.fillStyle = INK; rr(g, 440, 930, 200, 150, 36); g.fill(); g.fillStyle = SHORTS; rr(g, 448, 938, 184, 134, 30); g.fill();
  g.fillStyle = INK; rr(g, 428, 640, 224, 340, 56); g.fill(); g.fillStyle = JERSEY; rr(g, 436, 648, 208, 324, 50); g.fill();
  g.fillStyle = INK; g.font = 'bold 150px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('9', 540, 810);
  // arms up to the bar
  stroke(g, 462, 690, hx0, barY + 8, 50, sk, 9); stroke(g, 618, 690, hx1, barY + 8, 50, sk, 9);
  g.fillStyle = INK; ell(g, hx0, barY + 6, 38, 32); g.fill(); ell(g, hx1, barY + 6, 38, 32); g.fill(); g.fillStyle = sk; ell(g, hx0, barY + 6, 30, 25); g.fill(); ell(g, hx1, barY + 6, 30, 25); g.fill();
  // the back of the head (hair only, NO face)
  g.fillStyle = INK; ell(g, 540, 600, 96, 104); g.fill(); g.fillStyle = '#241812'; ell(g, 540, 600, 88, 96); g.fill(); g.fillStyle = '#3A2A20'; for (let i = 0; i < 5; i++) { ell(g, 480 + i * 30, 540 + 6 * (i % 2), 22, 14); g.fill(); }
  g.fillStyle = sk; rr(g, 512, 690, 56, 34, 14); g.fill();
  g.restore();
  // swing motion arcs
  g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 9; g.lineCap = 'round'; for (const s of [-1, 1]) { g.beginPath(); g.arc(540, barY + 20, 640, PI / 2 + s * 0.25, PI / 2 + s * 0.42); g.stroke(); }
  vig(g, 0.34, 540, 1000); grain(g, u); }

// ---------- 2. netBoard: the ball hits the back of the net, the net bulges and ripples ----------
export function netBoard(g, u, o = {}) { bg(g, '#7CC8FF', '#1E3A7A', 540, 700); grass(g, 1500);
  const hit = 0.55, k = ss((u - hit) / 0.18), rip = max(0, u - hit), bx = lerp(780, 540, ss(u / hit)), by = lerp(1620, 960, ss(u / hit)), R = lerp(150, 105, ss(u / hit));
  // posts + bar (front view of the goal mouth)
  const bulge = (x, y) => { const d = hypot(x - 540, y - 960); return k * 150 * Math.exp(-(d * d) / (2 * 260 * 260)) * (1 + 0.15 * sin(rip * 22 - d * 0.03)); };
  netGrid(g, 150, 360, 930, 1500, 12, (x, y) => (x - 540) * -0.0 + 0 * y, (x, y) => -bulge(x, y) * 0.0, 'rgba(255,255,255,0.65)', 6);
  // the bulge (a lit dome where the ball pushes the net)
  if (k > 0) { g.fillStyle = `rgba(255,255,255,${0.16 * k})`; ell(g, 540, 960, 250 + 40 * sin(rip * 22), 250 + 40 * sin(rip * 22)); g.fill(); for (let i = 0; i < 3; i++) { const rr_ = 130 + (rip * 700 + i * 150) % 420; g.strokeStyle = `rgba(255,255,255,${0.5 * (1 - rr_ / 560)})`; g.lineWidth = 8; g.beginPath(); g.arc(540, 960, rr_, 0, 7); g.stroke(); } }
  stroke(g, 150, 360, 150, 1500, 40, WHITE); stroke(g, 930, 360, 930, 1500, 40, WHITE); stroke(g, 150, 360, 930, 360, 44, WHITE);
  ball(g, bx, by, R, u * 14);
  // the first-goal burst
  if (k > 0) { g.strokeStyle = '#FFD84A'; g.lineWidth = 16; g.lineCap = 'round'; for (let i = 0; i < 10; i++) { const a = i * PI / 5 + 0.2, r0 = 190 + 20 * k, r1 = r0 + 140 * k; g.beginPath(); g.moveTo(540 + cos(a) * r0, 960 + sin(a) * r0); g.lineTo(540 + cos(a) * r1, 960 + sin(a) * r1); g.stroke(); } }
  vig(g, 0.34, 540, 1000); grain(g, u); }

// ---------- 3. stakeBoard: the goal's foot on the grass: nothing holds it (ghost stake + sandbag, red X) ----------
export function stakeBoard(g, u, o = {}) { bg(g, '#FFD08A', '#3A2A6A', 540, 600); grass(g, 1150);
  // the goal's foot: a post going up, a base bar lying on the grass
  stroke(g, 300, 150, 300, 1130, 70, WHITE, 10); g.fillStyle = INK; rr(g, 190, 1088, 560, 58, 22); g.fill(); g.fillStyle = WHITE; rr(g, 198, 1096, 544, 42, 18); g.fill();
  const wob = 0.012 * sin(u * 7); g.save(); g.translate(300, 1100); g.rotate(wob); g.translate(-300, -1100); g.restore();
  // ghost icons (dashed): a ground stake and a sandbag, each with a red X that pops in
  const ghost = (cx, cy, draw, t0) => { g.save(); g.globalAlpha = 0.9; g.setLineDash([22, 16]); g.strokeStyle = '#FFFFFF'; g.lineWidth = 10; g.lineCap = 'round'; draw(cx, cy); g.setLineDash([]); g.restore();
    const k = ss((u - t0) / 0.2); if (k > 0) { g.save(); g.translate(cx, cy - 20); g.scale(k, k); stroke(g, -120, -120, 120, 120, 40, '#E8473B', 10); stroke(g, 120, -120, -120, 120, 40, '#E8473B', 10); g.restore(); } };
  ghost(560, 1030, (x, y) => { g.beginPath(); g.moveTo(x, y - 140); g.lineTo(x - 36, y + 50); g.lineTo(x + 36, y + 50); g.closePath(); g.stroke(); g.beginPath(); g.moveTo(x - 70, y - 140); g.lineTo(x + 70, y - 140); g.stroke(); }, 0.35);
  ghost(850, 1070, (x, y) => { g.beginPath(); g.roundRect(x - 120, y - 70, 240, 130, 50); g.stroke(); g.beginPath(); g.moveTo(x - 60, y - 70); g.lineTo(x - 30, y - 100); g.lineTo(x + 30, y - 100); g.lineTo(x + 60, y - 70); g.stroke(); }, 0.75);
  // the grass under the foot: nothing but a thin shadow
  g.fillStyle = 'rgba(0,0,0,0.22)'; ell(g, 470, 1166, 280, 18); g.fill();
  vig(g, 0.34, 540, 1000); grain(g, u); }

// ---------- 4. tipBoard: side silhouette: he hangs on the bar (seen end-on), the unanchored frame tips forward, the bar lands on his chest ----------
export function tipBoard(g, u, o = {}) { const sk = o.skin || '#8A5A3A';
  bg(g, '#F0A060', '#3A1E5E', 540, 600); const gy = 1250; grass(g, gy);
  const bx = 110, L = 620, T = ss((u - 0.2) / 0.62), ang = T * 1.45, wob = u < 0.2 ? 0.012 * sin(u * 40) : 0, hang = 1 - ss((u - 0.42) / 0.14), lie = ss((u - 0.46) / 0.14);
  const kid = (alpha) => { g.save(); g.globalAlpha *= alpha; const hx = 34, hy = -L;   // hanging, hands on the bar circle, in the frame's coordinates
    stroke(g, hx, hy + 8, hx + 6, hy + 150, 40, sk, 8); stroke(g, hx + 6, hy + 150, hx + 14, hy + 330, 96, JERSEY, 9); stroke(g, hx + 14, hy + 325, hx + 6, hy + 480, 58, SHORTS, 8); stroke(g, hx + 6, hy + 475, hx + 12, hy + 530, 54, '#FFFFFF', 8);
    g.fillStyle = INK; ell(g, hx + 30, hy + 120, 66, 70); g.fill(); g.fillStyle = '#241812'; ell(g, hx + 30, hy + 120, 58, 62); g.fill(); g.fillStyle = sk; ell(g, hx + 52, hy + 134, 40, 44); g.fill(); g.restore(); };
  g.save(); g.translate(bx, gy); g.rotate(ang + wob);
  stroke(g, 0, 0, 0, -L, 54, WHITE); g.fillStyle = INK; g.beginPath(); g.arc(0, -L, 42, 0, 7); g.fill(); g.fillStyle = WHITE; g.beginPath(); g.arc(0, -L, 34, 0, 7); g.fill();   // the post + the crossbar end-on
  if (hang > 0) kid(hang); g.restore();
  // lying on his back on the grass, the bar end across his chest
  if (lie > 0) { g.save(); g.globalAlpha = lie; const cx = bx + L * 0.99, y0 = gy - 58;
    stroke(g, cx + 20, y0, cx + 250, y0, 96, JERSEY, 9); stroke(g, cx + 240, y0, cx + 420, y0 + 4, 58, SHORTS, 8); stroke(g, cx + 410, y0 + 4, cx + 470, y0 + 4, 54, '#FFFFFF', 8);
    g.fillStyle = INK; ell(g, cx - 110, y0 - 4, 70, 66); g.fill(); g.fillStyle = '#241812'; ell(g, cx - 110, y0 - 8, 62, 58); g.fill(); g.fillStyle = sk; ell(g, cx - 104, y0 + 4, 44, 40); g.fill(); g.restore(); }
  const im = max(0, u - 0.82); if (im > 0) { for (let i = 0; i < 3; i++) { const r = 50 + im * 800 + i * 55; g.strokeStyle = `rgba(255,240,200,${max(0, 0.7 - im * 2.4 - i * 0.12)})`; g.lineWidth = 12; g.beginPath(); g.arc(bx + L * 0.99 + 40, gy - 70, r, PI * 1.1, PI * 1.9); g.stroke(); }
    g.fillStyle = `rgba(255,255,255,${max(0, 0.55 - im * 2)})`; for (let i = 0; i < 5; i++) { ell(g, bx + 520 + i * 90, gy - 24 - 30 * im * (1 + i % 2), 36 + 90 * im, 22); g.fill(); } }
  vig(g, 0.34, 540, 1000); grain(g, u); }

// ---------- 5. xrayBoard: a ribcage, three ribs crack (yellow), a soft pulse ----------
export function xrayBoard(g, u, o = {}) { bg(g, '#1E4A8A', '#050B1E', 540, 760);
  g.fillStyle = 'rgba(120,200,255,0.1)'; ell(g, 540, 760, 400, 560); g.fill();
  // spine + sternum
  stroke(g, 540, 340, 540, 1180, 44, '#CFE8FF', 8); stroke(g, 540, 470, 540, 920, 34, '#A8D0F2', 7);
  const broken = [2, 3, 4], t0 = [0.15, 0.4, 0.65];
  for (let i = 0; i < 6; i++) { const y = 440 + i * 118, w = 250 - i * 6, sag = 60 + i * 8;
    for (const s of [-1, 1]) { g.lineCap = 'round'; const bi = broken.indexOf(i), cr = bi >= 0 && s === 1 ? ss((u - t0[bi]) / 0.15) : 0, col = cr > 0 ? '#FFE066' : '#CFE8FF';
      g.strokeStyle = INK; g.lineWidth = 36; g.beginPath(); g.moveTo(540, y); g.quadraticCurveTo(540 + s * w, y - 40, 540 + s * (w + 100), y + sag); g.stroke();
      g.strokeStyle = col; g.lineWidth = 24; g.beginPath(); g.moveTo(540, y); g.quadraticCurveTo(540 + s * w, y - 40, 540 + s * (w + 100), y + sag); g.stroke();
      if (cr > 0) { const cx = 540 + s * (w * 0.9), cy = y - 6; g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.moveTo(cx - 18, cy - 36); g.lineTo(cx + 8, cy - 8); g.lineTo(cx - 10, cy + 10); g.lineTo(cx + 16, cy + 38); g.stroke(); g.strokeStyle = `rgba(255,220,80,${0.35 + 0.15 * sin(u * 8)})`; g.lineWidth = 8; g.beginPath(); g.arc(cx, cy, 58 + 8 * sin(u * 8), 0, 7); g.stroke(); } } }
  vig(g, 0.34, 540, 1000); grain(g, u); }

// ---------- zoom-ring art (origin = ring centre, R = ring radius) ----------
// the ball in the net with a big red X: the goal does not count
export function noGoalArt(g, R, k = 1) { g.save(); g.globalAlpha *= k; g.fillStyle = '#2E8B4A'; g.fillRect(-R, R * 0.35, 2 * R, R); g.strokeStyle = 'rgba(60,60,70,0.7)'; g.lineWidth = R * 0.03; for (let i = -4; i <= 4; i++) { g.beginPath(); g.moveTo(i * R * 0.22, -R * 0.7); g.lineTo(i * R * 0.22, R * 0.4); g.stroke(); } for (let j = 0; j < 5; j++) { g.beginPath(); g.moveTo(-R, -R * 0.7 + j * R * 0.28); g.lineTo(R, -R * 0.7 + j * R * 0.28); g.stroke(); }
  ball(g, 0, R * 0.12, R * 0.3); stroke(g, -R * 0.62, -R * 0.62, R * 0.62, R * 0.62, R * 0.2, '#E8473B', R * 0.05); stroke(g, R * 0.62, -R * 0.62, -R * 0.62, R * 0.62, R * 0.2, '#E8473B', R * 0.05); g.restore(); }
// the linesman's flag raised (a yellow-and-red flag on a pole)
export function offsideFlag(g, R, t = 0, k = 1) { g.save(); g.globalAlpha *= k; g.fillStyle = '#9ED8FF'; g.fillRect(-R, -R, 2 * R, 2 * R); g.fillStyle = '#2E8B4A'; g.fillRect(-R, R * 0.55, 2 * R, R); const w = 0.08 * sin(t * 9);
  stroke(g, -R * 0.35, R * 0.95, -R * 0.15, -R * 0.55, R * 0.1, '#6A4A2A', R * 0.04);
  g.save(); g.translate(-R * 0.15, -R * 0.55); g.rotate(w); g.fillStyle = INK; g.beginPath(); g.moveTo(-R * 0.04, -R * 0.34); g.lineTo(R * 0.82, -R * 0.26 + R * 0.04 * sin(t * 9)); g.lineTo(R * 0.82, R * 0.3); g.lineTo(-R * 0.04, R * 0.28); g.closePath(); g.fill();
  g.fillStyle = '#FFD84A'; g.beginPath(); g.moveTo(R * 0.02, -R * 0.28); g.lineTo(R * 0.76, -R * 0.2 + R * 0.04 * sin(t * 9)); g.lineTo(R * 0.76, R * 0.04); g.lineTo(R * 0.02, R * 0.0); g.closePath(); g.fill(); g.fillStyle = '#E8473B'; g.beginPath(); g.moveTo(R * 0.02, 0); g.lineTo(R * 0.76, R * 0.04); g.lineTo(R * 0.76, R * 0.24); g.lineTo(R * 0.02, R * 0.22); g.closePath(); g.fill(); g.restore(); g.restore(); }
