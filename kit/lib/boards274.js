// kit/lib/boards274.js (W4i 12-18): s274 "What If You Took a Super Hot Shower" boards + props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s274-hot-shower-passed-out\facts.md): heat widens the small skin blood vessels, blood pressure falls, less blood reaches the brain, he faints (heat syncope).
// Boards (each its own world, always moving, no numbers):
//   knobBoard   close on the blue-mosaic shower wall: his hand cranks the chrome lever from the blue end all the way to the red end (o.crank), steam bursts
//   veinBoard   a warm cut-away of his skin under the hot water: the little blood vessels swell wide (o.open), the blood rushes up into them, a gauge needle sinks
//   blackBoard  his eyes as he goes down in the living room: the print, the lamp and the curtain tip up and over, dark blots close in from the edges (never full black)
// Props (plate px): thermostat() (LOW / MAX, no numbers), billPaper(), breath(), pale()
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, rad } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs, hypot, atan2 } = Math;
const rr = (g, x, y, w, h, r, fill, lw = 0, st = INK) => { g.beginPath(); g.roundRect(x, y, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = st; g.stroke(); } };
const ell = (g, x, y, a, b, rot, fill, lw = 0) => { g.beginPath(); g.ellipse(x, y, a, b, rot, 0, 7); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); } };
const ln = (g, a, b, w, c) => { g.lineCap = 'round'; g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); };
const puff = (g, x, y, r, a, col = '#FFFFFF') => { g.save(); g.globalAlpha = a; g.fillStyle = col; for (const [dx, dy, k] of [[0, 0, 1], [-0.7, 0.25, 0.72], [0.7, 0.2, 0.78], [-0.3, -0.45, 0.7], [0.35, -0.4, 0.66]]) { g.beginPath(); g.arc(x + dx * r, y + dy * r, k * r, 0, 7); g.fill(); } g.restore(); };

// ---------- props ----------
// thermostat(g, x, y, s, k, t): a cream wall thermostat centred at (x, y), s = its width px; k 0 = LOW (blue), 1 = MAX (red). The ring marker turns with k; at MAX it glows + heat waves
export function thermostat(g, x, y, s, k = 0, t = 0) {
  const h = 1.25 * s, hot = ss((k - 0.55) / 0.35); g.save(); g.translate(x, y);
  if (hot > 0) { glow(g, 0, 0, 1.4 * s, 'rgba(255,90,40,0.9)', 0.55 * hot * (0.85 + 0.15 * sin(t * 12))); }
  rr(g, -s / 2 + 0.03 * s, -h / 2 + 0.05 * s, s, h, 0.14 * s, 'rgba(0,0,0,0.25)');
  rr(g, -s / 2, -h / 2, s, h, 0.14 * s, lin(g, 0, -h / 2, 0, h / 2, [[0, '#FBF6EA'], [1, '#E2D8C2']]), 0.035 * s);
  const sc = [0, -0.2 * h], sw = 0.72 * s, sh = 0.3 * s, st = k > 0.75 ? 2 : k > 0.25 ? 1 : 0, col = ['#2F7FE8', '#F29A2A', '#E8302A'][st];
  rr(g, sc[0] - sw / 2, sc[1] - sh / 2, sw, sh, 0.05 * s, '#1A2630', 0.02 * s); g.save(); g.globalAlpha = 0.25; rr(g, sc[0] - sw / 2, sc[1] - sh / 2, sw, sh, 0.05 * s, col); g.restore();
  fitText(g, ['LOW', 'WARM', 'MAX'][st], sc[0], sc[1], 0.66 * s, 0.26 * s, { col: ['#7FC4FF', '#FFC060', '#FF6A4A'][st] });
  const dc = [0, 0.27 * h], R = 0.3 * s; g.lineWidth = 0.07 * s; g.lineCap = 'round';
  g.strokeStyle = '#4A9AF0'; g.beginPath(); g.arc(dc[0], dc[1], R * 1.18, PI * 0.8, PI * 1.5); g.stroke(); g.strokeStyle = '#F2503A'; g.beginPath(); g.arc(dc[0], dc[1], R * 1.18, PI * 1.5, PI * 2.2); g.stroke();
  ell(g, dc[0], dc[1], R, R, 0, rad(g, dc[0] - 0.3 * R, dc[1] - 0.3 * R, 0, R, [[0, '#FFFFFF'], [1, '#B9BEC8']]), 0.03 * s);
  const a = lerp(PI * 0.85, PI * 2.15, cl(k)); ln(g, [dc[0], dc[1]], [dc[0] + 0.8 * R * cos(a), dc[1] + 0.8 * R * sin(a)], 0.07 * s, k > 0.5 ? '#E8302A' : '#2F7FE8');
  if (hot > 0) { g.save(); g.globalAlpha = 0.7 * hot; g.strokeStyle = '#FF7A3A'; g.lineWidth = 0.05 * s; for (let i = -1; i <= 1; i++) { const ox = i * 0.32 * s, ph = fr(t * 1.4 + i * 0.3); g.beginPath(); for (let j = 0; j <= 10; j++) { const yy = -h / 2 - 0.1 * s - j * 0.06 * s - ph * 0.3 * s, xx = ox + 0.07 * s * sin(j * 1.2 + t * 8); j ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); } g.restore(); }
  g.restore();
}
// billPaper(g, x, y, w, ang, t, k): the clinic bill held up by its top corners at (x, y) = the top middle; w px wide, a long receipt (k 0-1 = how far it has unrolled)
export function billPaper(g, x, y, w, ang = 0, t = 0, k = 1) {
  const h = lerp(0.6, 1.3, cl(k)) * w; g.save(); g.translate(x, y); g.rotate(ang + 0.02 * sin(t * 3));
  g.beginPath(); g.moveTo(-w / 2, 0); g.lineTo(w / 2, 0); g.lineTo(w / 2, h); for (let i = 0; i <= 8; i++) g.lineTo(w / 2 - (i * w) / 8, h + (i % 2 ? -0.04 * w : 0)); g.closePath();
  g.fillStyle = '#FFFEF6'; g.fill(); g.lineWidth = 0.025 * w; g.strokeStyle = INK; g.stroke();
  rr(g, -0.42 * w, 0.06 * w, 0.84 * w, 0.2 * w, 0.03 * w, '#2E9E8A'); fitText(g, 'CLINIC', 0, 0.16 * w, 0.76 * w, 0.17 * w, { col: '#FFFFFF' });
  g.strokeStyle = '#B8BCC8'; g.lineWidth = 0.03 * w; const rows = Math.floor((h - 0.62 * w) / (0.11 * w));
  for (let i = 0; i < rows; i++) { const yy = 0.36 * w + i * 0.11 * w; g.beginPath(); g.moveTo(-0.38 * w, yy); g.lineTo(lerp(-0.05, 0.12, rnd(i)) * w, yy); g.stroke(); g.beginPath(); g.moveTo(0.2 * w, yy); g.lineTo(0.38 * w, yy); g.stroke(); }
  ln(g, [-0.4 * w, h - 0.24 * w], [0.4 * w, h - 0.24 * w], 0.02 * w, INK);
  fitText(g, 'TOTAL', -0.18 * w, h - 0.13 * w, 0.42 * w, 0.13 * w, { col: INK }); fitText(g, '$$$', 0.22 * w, h - 0.13 * w, 0.36 * w, 0.15 * w, { col: '#D8282A' });
  g.restore();
}
// breath(g, x, y, r, t, a): little white breath clouds puffing out of his mouth (a cold room), r = his head radius px
export function breath(g, x, y, r, t, a = 1, dir = 1) { for (let i = 0; i < 3; i++) { const ph = fr(t * 1.1 + i / 3); puff(g, x + dir * (0.25 + 1.1 * ph) * r, y - 0.25 * ph * r, (0.1 + 0.22 * ph) * r, a * 0.75 * sin(ph * PI), '#F4FAFF'); } }
// pale(g, hx, hy, rh, k): a pale-skin tint over the drawn face (same skin, just washed out), rh = drawn head radius
export function pale(g, hx, hy, rh, k) { if (k <= 0) return; g.save(); g.fillStyle = rad(g, hx, hy + 0.1 * rh, 0, 0.95 * rh, [[0, `rgba(232,240,236,${0.42 * k})`], [0.7, `rgba(232,240,236,${0.3 * k})`], [1, 'rgba(232,240,236,0)']]); g.beginPath(); g.arc(hx, hy + 0.05 * rh, 0.95 * rh, 0, 7); g.fill(); g.restore(); }
// redFlush(g, hx, hy, rh, k): hot-water flush on the cheeks (same skin)
export function redFlush(g, hx, hy, rh, k) { if (k <= 0) return; g.save(); for (const sx of [-0.42, 0.42]) { g.fillStyle = rad(g, hx + sx * rh, hy + 0.3 * rh, 0, 0.35 * rh, [[0, `rgba(255,80,70,${0.45 * k})`], [1, 'rgba(255,80,70,0)']]); g.beginPath(); g.arc(hx + sx * rh, hy + 0.3 * rh, 0.35 * rh, 0, 7); g.fill(); } g.restore(); }
// spray(g, sx, sy, x1, y1, w, t): shower water streaks from the head at (sx, sy) down to y1, fanning w px
export function spray(g, sx, sy, y1, w, t, a = 0.6) { g.save(); g.lineCap = 'round'; for (let i = 0; i < 11; i++) { const ph = fr(t * 2.4 + rnd(i)), x0 = sx + (i - 5) * 0.03 * w, x1 = sx + (i - 5) * 0.1 * w;
  g.globalAlpha = a; g.strokeStyle = '#E4F7FF'; g.lineWidth = 0.012 * w + 2; g.setLineDash([0.07 * w, 0.06 * w]); g.lineDashOffset = -ph * 0.26 * w; g.beginPath(); g.moveTo(x0, sy); g.lineTo(x1, y1); g.stroke(); } g.restore(); }
// steamWall(g, x0, x1, y, h, t, a): thick rolling steam clouds along a band (over a stall top)
export function steamWall(g, x0, x1, y, h, t, a = 1) { for (let i = 0; i < 14; i++) { const ph = fr(t * 0.3 + rnd(i + 7)), x = lerp(x0, x1, rnd(i + 2)) + 0.05 * (x1 - x0) * sin(t * 0.8 + i), yy = y - ph * h, r = (0.12 + 0.16 * ph) * h; puff(g, x, yy, r, a * 0.32 * sin(ph * PI)); } }

// ---------- knobBoard: the shower wall, his hand cranks the lever from blue (cold) all the way to red (hot) at o.crank, steam bursts ----------
export function knobBoard(g, u, o = {}) {
  const at = o.crank ?? 0.3, k = ss((u - at) / 0.45), jig = k > 0.98 ? 0.03 * sin(u * 30) * max(0, 1 - (u - at - 0.45) / 0.4) : 0, push = 1 + 0.05 * ss(u / 2), skin = o.skin || '#B97C55';
  g.fillStyle = '#1E4FC0'; g.fillRect(0, 0, 1080, 1920); g.save(); g.translate(540, 900); g.scale(push, push); g.translate(-540, -900);
  const T = 96; for (let yy = -T; yy < 2000; yy += T) for (let xx = -T; xx < 1200; xx += T) { const v = rnd(xx * 0.37 + yy * 0.11); rr(g, xx + 5, yy + 5, T - 10, T - 10, 12, v < 0.15 ? '#3A78F0' : v < 0.3 ? '#2559D0' : '#2C66E2'); g.save(); g.globalAlpha = 0.18; rr(g, xx + 12, yy + 10, T - 40, 14, 6, '#FFFFFF'); g.restore(); }
  // the water from the shower head (top right): streaks + drops running down the tiles
  spray(g, 900, -60, 1950, 1000, u, 0.35 + 0.25 * k);
  for (let i = 0; i < 9; i++) { const ph = fr(u * 0.5 + rnd(i)), x = 80 + rnd(i + 4) * 920; ell(g, x, 200 + ph * 1600, 9, 14, 0, 'rgba(220,245,255,0.55)'); }
  const C = [540, 860], R = 250;
  g.save(); g.shadowColor = 'rgba(0,0,0,0.35)'; g.shadowBlur = 40; ell(g, C[0], C[1], R, R, 0, rad(g, C[0] - 80, C[1] - 90, 10, R * 1.1, [[0, '#FFFFFF'], [0.5, '#C9D0DA'], [1, '#8A93A3']])); g.restore(); ell(g, C[0], C[1], R, R, 0, null, 10);
  g.lineCap = 'round'; g.lineWidth = 34; g.strokeStyle = '#3F8FF0'; g.beginPath(); g.arc(C[0], C[1], R * 0.78, PI * 0.95, PI * 1.5); g.stroke(); g.strokeStyle = '#F23A2A'; g.beginPath(); g.arc(C[0], C[1], R * 0.78, PI * 1.5, PI * 2.05); g.stroke();
  if (k > 0.5) glow(g, C[0] + 0.55 * R, C[1] - 0.55 * R, 220, 'rgba(255,70,40,0.95)', 0.7 * ss((k - 0.5) / 0.4) * (0.8 + 0.2 * sin(u * 14)));
  // snowflake (cold, left) + flame (hot, right) on the plate
  { const sx = C[0] - 0.62 * R, sy = C[1] + 0.12 * R; g.strokeStyle = '#2F7FE8'; g.lineWidth = 9; for (let i = 0; i < 3; i++) { const a = i * PI / 3; ln(g, [sx - 36 * cos(a), sy - 36 * sin(a)], [sx + 36 * cos(a), sy + 36 * sin(a)], 9, '#2F7FE8'); } }
  { const fx = C[0] + 0.62 * R, fy = C[1] + 0.14 * R; g.beginPath(); g.moveTo(fx, fy - 50); g.quadraticCurveTo(fx + 40, fy - 5, fx + 24, fy + 30); g.quadraticCurveTo(fx, fy + 44, fx - 24, fy + 30); g.quadraticCurveTo(fx - 40, fy - 5, fx, fy - 50); g.fillStyle = '#F2502A'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
  // steam bursts once it is hot (behind the lever + his hand)
  const st = ss((u - at - 0.25) / 0.6); if (st > 0) for (let i = 0; i < 9; i++) { const ph = fr(u * 0.45 + rnd(i + 11)); puff(g, 100 + rnd(i) * 880, 1500 - ph * 1500, 70 + 120 * ph, st * 0.5 * sin(ph * PI)); }
  // the lever: from the hub, pointing up-left (cold) -> right (hot, all the way)
  const a = lerp(-PI * 0.78, -PI * 0.04, k) + jig, L = 1.05 * R, tip = [C[0] + L * cos(a), C[1] + L * sin(a)];
  ln(g, C, tip, 70, INK); ln(g, C, tip, 56, '#DDE2EA'); ln(g, [C[0] + 0.3 * L * cos(a), C[1] + 0.3 * L * sin(a) - 12], [C[0] + 0.85 * L * cos(a), C[1] + 0.85 * L * sin(a) - 12], 12, 'rgba(255,255,255,0.8)');
  ell(g, C[0], C[1], 78, 78, 0, rad(g, C[0] - 20, C[1] - 20, 0, 80, [[0, '#FFFFFF'], [1, '#9AA2B0']]), 8);
  // his forearm comes up from the bottom-left edge, the hand wraps the lever tip (gripped: fingers over the bar)
  const E = [lerp(-60, 60, k), 2000], W = [tip[0] - 60 * cos(a) - 10, tip[1] - 60 * sin(a) + 30];
  { const n = [-(W[1] - E[1]), W[0] - E[0]], l = Math.hypot(n[0], n[1]), nx = n[0] / l, ny = n[1] / l, a0 = 104, a1 = 56; g.beginPath(); g.moveTo(E[0] + nx * a0, E[1] + ny * a0); g.lineTo(W[0] + nx * a1, W[1] + ny * a1); g.lineTo(W[0] - nx * a1, W[1] - ny * a1); g.lineTo(E[0] - nx * a0, E[1] - ny * a0); g.closePath(); g.fillStyle = skin; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); g.save(); g.globalAlpha = 0.16; ln(g, [E[0] + nx * 40, E[1] + ny * 40], [W[0] + nx * 26, W[1] + ny * 26], 26, '#FFFFFF'); g.restore(); }
  g.save(); g.translate(tip[0] - 20 * cos(a), tip[1] - 20 * sin(a)); g.rotate(a + PI / 2);
  rr(g, -86, -70, 172, 150, 60, skin, 10); for (let i = 0; i < 4; i++) { rr(g, -82 + i * 42, -98, 40, 62, 18, skin, 8); } rr(g, 70, -30, 44, 90, 20, skin, 8); g.restore();
  g.restore(); grain(g, u); vig(g, 0.3);
}

// ---------- veinBoard: a cut-away of his skin under the hot water: the little vessels swell wide (o.open), blood rushes up into them, the gauge needle sinks (o.drop) ----------
export function veinBoard(g, u, o = {}) {
  const op = ss((u - (o.open ?? 0.4)) / 0.9), dr = ss((u - (o.drop ?? 1.3)) / 0.6), skin = o.skin || '#B97C55', push = 1 + 0.05 * ss(u / 2);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#FF8A5A'], [0.3, '#FFB070'], [1, '#FF7A5A']]); g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 900); g.scale(push, push); g.translate(-540, -900);
  // hot water falling + steam above the skin
  spray(g, 540, -100, 560, 1400, u, 0.55);
  for (let i = 0; i < 7; i++) { const ph = fr(u * 0.4 + rnd(i + 3)); puff(g, 60 + rnd(i) * 960, 560 - ph * 420, 50 + 60 * ph, 0.5 * sin(ph * PI)); }
  // heat waves sinking into the skin
  g.save(); g.strokeStyle = 'rgba(255,60,30,0.75)'; g.lineWidth = 10; g.lineCap = 'round'; for (let i = 0; i < 5; i++) { const x0 = 170 + i * 185, ph = fr(u * 1.2 + i * 0.2); g.beginPath(); for (let j = 0; j <= 8; j++) { const yy = 470 + j * 22 + ph * 90, xx = x0 + 14 * sin(j * 1.3 + u * 6); j ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); } g.restore();
  // the skin block: the surface (his skin tone), a pale layer under it, then deeper tissue
  const top = 620; g.beginPath(); g.moveTo(-40, top + 20); for (let x = -40; x <= 1120; x += 40) g.lineTo(x, top + 14 * sin(x * 0.02 + 1)); g.lineTo(1120, 1960); g.lineTo(-40, 1960); g.closePath(); g.fillStyle = '#F6C9A8'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.fillStyle = skin; g.beginPath(); g.moveTo(-40, top + 20); for (let x = -40; x <= 1120; x += 40) g.lineTo(x, top + 14 * sin(x * 0.02 + 1)); for (let x = 1120; x >= -40; x -= 40) g.lineTo(x, top + 90 + 10 * sin(x * 0.02 + 2)); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,214,150,0.6)'; for (let i = 0; i < 26; i++) ell(g, rnd(i) * 1080, 1350 + rnd(i + 9) * 520, 50 + 30 * rnd(i + 2), 34, 0, 'rgba(255,220,140,0.55)');
  // three little vessels: they swell wide as the heat opens them; blood dots rush along
  const V = [[800, 22], [1010, 26], [1220, 30]];
  for (const [vy, w0] of V) { const ww = w0 * (1 + 1.3 * op) * (1 + 0.04 * sin(u * 9 + vy)), y = (x) => vy + 40 * sin(x * 0.006 + vy * 0.01);
    g.lineCap = 'round'; g.beginPath(); for (let x = -40; x <= 1120; x += 30) x === -40 ? g.moveTo(x, y(x)) : g.lineTo(x, y(x)); g.strokeStyle = INK; g.lineWidth = 2 * ww + 12; g.stroke(); g.strokeStyle = '#C81E2A'; g.lineWidth = 2 * ww; g.stroke(); g.strokeStyle = 'rgba(255,140,140,0.6)'; g.lineWidth = 0.5 * ww; g.stroke();
    for (let i = 0; i < 10; i++) { const x = fr(u * (0.25 + 0.35 * op) + i / 10) * 1160 - 40; ell(g, x, y(x), 0.55 * ww, 0.38 * ww, 0, '#FF5A5A', 4); }
    if (op > 0.2) { g.save(); g.globalAlpha = 0.8 * op; for (const s of [-1, 1]) for (let x = 140; x < 1080; x += 300) { ln(g, [x - 30, y(x) + s * (ww + 30)], [x + 30, y(x) + s * (ww + 30)], 10, '#FFF2C0'); ln(g, [x + 30, y(x) + s * (ww + 30)], [x + 10, y(x) + s * (ww + 14)], 10, '#FFF2C0'); ln(g, [x + 30, y(x) + s * (ww + 30)], [x + 10, y(x) + s * (ww + 46)], 10, '#FFF2C0'); } g.restore(); } }
  // the pressure gauge (no numbers): green high, red low; the needle sinks
  const G = [540, 1640], GR = 150; ell(g, G[0], G[1], GR + 24, GR + 24, 0, '#2A2E3A', 8);
  g.lineWidth = 34; g.lineCap = 'butt'; g.strokeStyle = '#E8302A'; g.beginPath(); g.arc(G[0], G[1], GR * 0.8, PI, PI * 1.35); g.stroke(); g.strokeStyle = '#F2C230'; g.beginPath(); g.arc(G[0], G[1], GR * 0.8, PI * 1.35, PI * 1.65); g.stroke(); g.strokeStyle = '#3AC86A'; g.beginPath(); g.arc(G[0], G[1], GR * 0.8, PI * 1.65, PI * 2); g.stroke();
  const na = lerp(PI * 1.8, PI * 1.08, dr) + 0.03 * sin(u * 11); ln(g, G, [G[0] + 0.85 * GR * cos(na), G[1] + 0.85 * GR * sin(na)], 14, '#FFFFFF'); ell(g, G[0], G[1], 22, 22, 0, '#FFFFFF', 6);
  if (dr > 0.5) glow(g, G[0] - 0.6 * GR, G[1] - 0.2 * GR, 120, 'rgba(255,50,40,0.9)', 0.6 * (dr - 0.5) * (0.7 + 0.3 * sin(u * 16)));
  g.restore(); grain(g, u); vig(g, 0.25);
}

// ---------- blackBoard: his eyes as he goes down: the living room (print, lamp, curtain, ceiling) tips up and over, double vision, dark blots close in (never full black) ----------
export function blackBoard(g, u, o = {}) {
  const at = o.black ?? 1.0, k = ss(u / (at + 0.3)), d = ss((u - 0.2) / (at + 0.2)), tilt = -0.55 * k, lift = 520 * k;
  g.fillStyle = '#5A2AC8'; g.fillRect(0, 0, 1080, 1920);
  const scene = (dx, a) => { g.save(); g.globalAlpha = a; g.translate(540 + dx, 960 + lift); g.rotate(tilt); g.translate(-540, -960);
    g.fillStyle = '#E6DDF6'; g.fillRect(-600, -900, 2300, 900); g.fillStyle = '#6A34D8'; g.fillRect(-600, 0, 2300, 2400);
    rr(g, -600, -24, 2300, 40, 0, '#FFFFFF'); g.fillStyle = 'rgba(255,255,255,0.08)'; for (let i = 0; i < 40; i++) g.fillRect(rnd(i) * 1700 - 300, rnd(i + 3) * 2000, 60, 6);
    ell(g, 540, -360, 160, 60, 0, '#FFF6D8', 8); glow(g, 540, -360, 420, 'rgba(255,240,190,0.9)', 0.6);
    rr(g, 220, 240, 640, 470, 10, '#1E1A24'); rr(g, 248, 268, 584, 414, 6, '#F6EBD8'); g.beginPath(); g.moveTo(270, 660); g.lineTo(470, 380); g.lineTo(640, 660); g.closePath(); g.fillStyle = '#3A78E0'; g.fill(); g.beginPath(); g.moveTo(480, 660); g.lineTo(650, 440); g.lineTo(810, 660); g.closePath(); g.fillStyle = '#2EB89A'; g.fill(); ell(g, 690, 380, 56, 56, 0, '#F2A23A');
    rr(g, 900, 60, 170, 1500, 20, '#F2B230', 6); for (let i = 0; i < 4; i++) ln(g, [930 + i * 36, 90], [930 + i * 36, 1540], 8, 'rgba(160,100,10,0.45)');
    ell(g, 60, 820, 110, 70, 0, '#FFF4D0', 6); glow(g, 60, 820, 260, 'rgba(255,230,160,0.9)', 0.5); ln(g, [60, 880], [60, 1900], 16, '#C8A040');
    g.restore(); };
  scene(-40 * d, 1); scene(70 * d, 0.35 * d);
  // the dark blots: soft violet-black shapes grow in from the edges toward the middle (a hole of light stays)
  const B = [[0, 0], [1080, 0], [0, 1920], [1080, 1920], [540, -100], [540, 2020], [-100, 960], [1180, 960], [200, 500], [880, 1400], [820, 420], [260, 1450]];
  B.forEach(([x, y], i) => { const r = lerp(80, 0.95 * hypot(x - 540, y - 900), ss((u - 0.1 * (i % 4)) / (at + 0.25))) * (0.8 + 0.2 * rnd(i)), wob = 0.06 * sin(u * 3 + i); g.fillStyle = rad(g, x, y, 0, r * (1 + wob), [[0, 'rgba(14,6,28,0.97)'], [0.7, 'rgba(14,6,28,0.9)'], [1, 'rgba(14,6,28,0)']]); g.beginPath(); g.arc(x, y, r * (1 + wob), 0, 7); g.fill(); });
  glow(g, 540, 900, 300, 'rgba(255,240,200,0.7)', 0.25 * (1 - 0.5 * d));
  grain(g, u); vig(g, 0.45);
}
