// kit/wide/v3s200gfx.js (s200 "How You Invented the Hot Tub", 2026-11-25): the four invention BOARDS (one tub cross-section, four different worlds,
// so each board can morph into the next on the same shape) + the 2D life on the plates (flames, steam, frost, splash, bubbles, ripples, a towel).
// Boards are fn(g, u, o): 1080x1920, u = s since the board started. NO numbers anywhere (no facts.md figures in this Short), no labels.
//   blueprintBoard {moveAt, boxAt, sideAt}   line 4: the fire slides out from under the tub into a box on the side; the chimney pops up; heat flows in
//   thermalBoard   {bp, endAt}               line 5: a scan line turns the blueprint into a thermal camera view: white-hot at the box end, frozen blue at the other
//   pumpBoard      {pumpAt, flowAt}          line 6: engineering paper: a pump draws on, pipes loop through the box, the water mixes to one warm colour
//   jetsBoard      {jetsAt}                  line 8: an x-ray look: a blower pushes air through a pipe to tiny nozzles; bubble streams burst out
const { sin, cos, max, min, PI, abs, hypot, floor, sqrt } = Math;
export const INK = '#120e18';
const cl = (x) => max(0, min(1, x)), ss = (x) => { const u = cl(x); return u * u * u * (u * (u * 6 - 15) + 10); }, lerp = (a, b, k) => a + (b - a) * k;
const R = (seed) => { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };
const back = (x) => { const u = cl(x), c = 1.70158; return 1 + (c + 1) * (u - 1) ** 3 + c * (u - 1) ** 2; };   // overshoot ease
// ---------- the shared cross-section geometry (side view, screen px) ----------
export const TG = { L: 250, Rx: 830, top: 560, bot: 1050, base: 1150, wl: 645, box: [880, 830, 160, 250], chim: [985, 330, 34] };   // kept clear of the caption band (y 1340-1460)
const tubPath = (g, dx = 0) => { const { L, Rx, top, bot } = TG; g.beginPath(); g.moveTo(L - 14 + dx, top); g.lineTo(L + dx, bot); g.lineTo(Rx + dx, bot); g.lineTo(Rx + 14 + dx, top); };
// a polyline drawn up to fraction k (draw-on)
function drawOn(g, P, k) { if (k <= 0) return; let tot = 0; const seg = []; for (let i = 1; i < P.length; i++) { const d = hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); seg.push(d); tot += d; }
  let left = tot * cl(k); g.beginPath(); g.moveTo(...P[0]); for (let i = 1; i < P.length && left > 0; i++) { const d = seg[i - 1], f = min(1, left / d); g.lineTo(lerp(P[i - 1][0], P[i][0], f), lerp(P[i - 1][1], P[i][1], f)); left -= d; } g.stroke(); }
const rectPts = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
function wave(g, x0, x1, y, amp, t, ph = 0) { g.beginPath(); g.moveTo(x0, y); for (let x = x0; x <= x1; x += 12) g.lineTo(x, y + amp * sin(x * 0.035 + t * 3 + ph) + amp * 0.5 * sin(x * 0.08 - t * 4.2)); }
// a toon flame (ink outline, 3 layers), base at (x, y), height h, flicker t
export function flame(g, x, y, h, t, o = {}) { if (h <= 2) return; const L = o.cols || [['#E8401A', 1], ['#FF8A1A', 0.72], ['#FFD24A', 0.42]];
  for (const [c, k] of L) { const hh = h * k * (1 + 0.12 * sin(t * 17 + k * 9)), w = h * 0.36 * k * (o.wide || 1), sw = 0.18 * h * sin(t * 11 + k * 5);
    g.beginPath(); g.moveTo(x - w, y); g.bezierCurveTo(x - w * 1.1, y - hh * 0.45, x - w * 0.2 + sw * 0.4, y - hh * 0.7, x + sw, y - hh); g.bezierCurveTo(x + w * 0.3 + sw * 0.4, y - hh * 0.62, x + w * 1.1, y - hh * 0.4, x + w, y); g.closePath();
    g.fillStyle = c; g.fill(); if (k === 1 && o.ink !== false) { g.lineWidth = max(2, h * 0.035); g.strokeStyle = o.inkCol || INK; g.stroke(); } } }
export function fire(g, x, y, s, t, k = 1, o = {}) { if (k <= 0) return; const h = 150 * s * k; glow(g, x, y - h * 0.4, h * 1.6, o.glow || 'rgba(255,150,60,0.55)', min(1, k));
  for (let i = -2; i <= 2; i++) flame(g, x + i * 34 * s * (o.spread || 1), y, h * (1 - abs(i) * 0.22) * (0.85 + 0.15 * sin(t * 7 + i)), t + i * 0.37, o);
  for (let i = 0; i < 8; i++) { const ph = (t * 0.9 + i * 0.125) % 1, sx = x + 60 * s * sin(i * 2.4 + t), sy = y - h * (0.6 + 1.3 * ph); g.fillStyle = `rgba(255,${180 + 60 * (1 - ph) | 0},80,${(1 - ph) * k})`; g.beginPath(); g.arc(sx, sy, 3 + 3 * s * (1 - ph), 0, 7); g.fill(); } }
export function glow(g, x, y, r, col, a = 1) { if (a <= 0 || r <= 0) return; g.save(); g.globalAlpha *= a; g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); }
// steam: soft toon puffs rising from a band (x, y, width w), amount k, seed; rise = px over the puff life
export function steam(g, x, y, w, t, k = 1, o = {}) { if (k <= 0) return; const n = o.n || 10, rise = o.rise || 420, life = o.life || 1.6, r0 = o.r || 40;
  for (let i = 0; i < n; i++) { const ph = ((t / life) + i / n + (o.seed || 0) * 0.13) % 1, px = x + w * (((i * 0.618) % 1) - 0.5) + 30 * sin(t * 1.3 + i * 2), py = y - rise * ph, r = r0 * (0.6 + 1.4 * ph);
    const a = k * 0.75 * sin(PI * ph) * (o.alpha || 1); if (a <= 0.01) continue; g.fillStyle = `rgba(255,255,255,${a.toFixed(3)})`; g.beginPath(); g.arc(px, py, r, 0, 7); g.arc(px + r * 0.6, py + r * 0.2, r * 0.7, 0, 7); g.arc(px - r * 0.55, py + r * 0.25, r * 0.6, 0, 7); g.fill(); } }
// a big steam BURST (slapstick cover): puffs flying out from (x, y), u = s since the burst
export function steamBurst(g, x, y, u, s = 1) { if (u < 0 || u > 1.4) return; const r = R(7);
  for (let i = 0; i < 16; i++) { const a = -PI * (0.1 + 0.8 * r()), sp = (260 + 420 * r()) * s, d = sp * (1 - (1 - min(1, u / 0.9)) ** 2), px = x + cos(a) * d, py = y + sin(a) * d * 0.8 - 120 * u, rr = (50 + 50 * r()) * s * (0.6 + u), al = 0.9 * (1 - u / 1.4);
    g.fillStyle = `rgba(255,255,255,${al.toFixed(3)})`; g.beginPath(); g.arc(px, py, rr, 0, 7); g.arc(px + rr * 0.5, py + rr * 0.2, rr * 0.7, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = `rgba(200,220,235,${(al * 0.6).toFixed(3)})`; g.stroke(); } }
// boiling bubbles inside a water ellipse (cx, cy, rx, ry), amount k
export function boil(g, cx, cy, rx, ry, t, k) { if (k <= 0) return; for (let i = 0; i < 26; i++) { const ph = (t * 1.8 + i * 0.37) % 1, a = i * 2.4, rr = sqrt((i * 0.618) % 1), x = cx + cos(a) * rx * rr * 0.92, y = cy + sin(a) * ry * rr * 0.92, s = (6 + 16 * k) * sin(PI * ph);
    if (s < 1) continue; g.beginPath(); g.arc(x, y - s * 0.4, s, 0, 7); g.fillStyle = 'rgba(220,250,255,0.55)'; g.fill(); g.lineWidth = 2.5; g.strokeStyle = 'rgba(255,255,255,0.9)'; g.stroke(); } }
// water splash drops (frame 0 lake): arcs of drops thrown up from (x, y)
export function splash(g, x, y, t, k = 1, o = {}) { if (k <= 0) return; const per = o.per || 0.52;
  for (let j = 0; j < 2; j++) { const u = ((t + j * per * 0.5 + (o.ph || 0)) % per) / per; for (let i = 0; i < 9; i++) { const a = -PI / 2 + (i - 4) * 0.22 + (j ? 0.1 : -0.1), sp = (o.sp || 520) * (0.7 + 0.06 * i), px = x + (j ? 60 : -60) + cos(a) * sp * u, py = y + sin(a) * sp * u + 900 * u * u, r = (o.r || 11) * (1 - 0.5 * u);
      g.fillStyle = `rgba(200,240,255,${(0.95 * k * (1 - u)).toFixed(3)})`; g.beginPath(); g.ellipse(px, py, r, r * 1.3, a + PI / 2, 0, 7); g.fill(); g.lineWidth = 2.5; g.strokeStyle = `rgba(18,14,24,${(0.7 * k * (1 - u)).toFixed(3)})`; g.stroke(); } } }
// ripple rings on water around (cx, cy)
export function ripples(g, cx, cy, rx, ry, t, k = 1, col = '255,255,255') { if (k <= 0) return; for (let i = 0; i < 3; i++) { const u = (t * 0.7 + i / 3) % 1; g.lineWidth = 4 * (1 - u) + 1; g.strokeStyle = `rgba(${col},${(0.8 * k * (1 - u)).toFixed(3)})`; g.beginPath(); g.ellipse(cx, cy, rx * (0.55 + 0.9 * u), ry * (0.55 + 0.9 * u), 0, 0, 7); g.stroke(); } }
// frost spreading on the water: ice plates + crystal lines from (cx, cy), radius grows with k; clip to y >= yTop
export function frost(g, cx, cy, rx, ry, k, t, yTop = -1e9) { if (k <= 0) return; g.save(); g.beginPath(); g.rect(0, yTop, 4000, 6000); g.clip(); const r = R(19), kr = ss(k);
  g.fillStyle = `rgba(225,245,255,${(0.38 * kr).toFixed(3)})`; g.beginPath(); g.ellipse(cx, cy, rx * kr, ry * kr, 0, 0, 7); g.fill();
  g.strokeStyle = `rgba(255,255,255,${(0.95 * kr).toFixed(3)})`; g.lineCap = 'round';
  for (let i = 0; i < 26; i++) { const a = r() * 2 * PI, L = (0.35 + 0.65 * r()) * kr, x1 = cx + cos(a) * rx * L, y1 = cy + sin(a) * ry * L; g.lineWidth = 3 + 3 * r(); g.beginPath(); g.moveTo(cx + cos(a) * rx * 0.12 * kr, cy + sin(a) * ry * 0.12 * kr); g.lineTo(x1, y1); g.stroke();
    for (const s of [-1, 1]) { const b = a + s * 0.6, l2 = rx * 0.12 * L; g.lineWidth = 2; g.beginPath(); g.moveTo(lerp(cx, x1, 0.6), lerp(cy, y1, 0.6)); g.lineTo(lerp(cx, x1, 0.6) + cos(b) * l2, lerp(cy, y1, 0.6) + sin(b) * l2 * (ry / rx)); g.stroke(); } }
  for (let i = 0; i < 14; i++) { const a = r() * 2 * PI, d = r() * kr, x = cx + cos(a) * rx * d, y = cy + sin(a) * ry * d, s = 6 + 10 * r(), tw = 0.5 + 0.5 * sin(t * 6 + i); g.fillStyle = `rgba(255,255,255,${(kr * tw).toFixed(3)})`; star4(g, x, y, s); }
  g.restore(); }
function star4(g, x, y, s) { g.beginPath(); g.moveTo(x, y - s); g.quadraticCurveTo(x, y, x + s, y); g.quadraticCurveTo(x, y, x, y + s); g.quadraticCurveTo(x, y, x - s, y); g.quadraticCurveTo(x, y, x, y - s); g.fill(); }
export function snowflake(g, x, y, s, col = '#FFFFFF', w = 6) { g.save(); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { const a = i * PI / 3, ex = x + cos(a) * s, ey = y + sin(a) * s; g.beginPath(); g.moveTo(x, y); g.lineTo(ex, ey); g.stroke();
    for (const q of [-1, 1]) { const b = a + q * 0.7; g.beginPath(); g.moveTo(lerp(x, ex, 0.6), lerp(y, ey, 0.6)); g.lineTo(lerp(x, ex, 0.6) + cos(b) * s * 0.3, lerp(y, ey, 0.6) + sin(b) * s * 0.3); g.stroke(); } } g.restore(); }
// a frost vignette on the screen edges (screen space), k 0..1
export function frostEdge(g, k, t) { if (k <= 0) return; g.save(); const gr = g.createRadialGradient(540, 960, 520, 540, 960, 1150); gr.addColorStop(0, 'rgba(180,225,255,0)'); gr.addColorStop(1, `rgba(200,235,255,${(0.75 * k).toFixed(3)})`); g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920);
  const r = R(5); g.fillStyle = `rgba(255,255,255,${(0.9 * k).toFixed(3)})`; for (let i = 0; i < 40; i++) { const side = i % 4, p = r(), d = 30 + 90 * r() * k; const x = side === 0 ? d : side === 1 ? 1080 - d : p * 1080, y = side < 2 ? p * 1920 : side === 2 ? d : 1920 - d; star4(g, x, y, 8 + 10 * r()); } g.restore(); }
// bubbles rising in a column (x, y = bottom, w, h), amount k
export function bubbles(g, x, y, w, h, t, k = 1, o = {}) { if (k <= 0) return; const n = o.n || 24;
  for (let i = 0; i < n; i++) { const ph = (t * (o.speed || 1.4) + i / n * 3.1) % 1, bx = x + w * (((i * 0.618) % 1) - 0.5) + 10 * sin(t * 6 + i), by = y - h * ph, r = (o.r || 9) * (0.5 + 0.8 * ((i * 0.37) % 1)) * (0.7 + 0.5 * ph);
    g.globalAlpha = k * (ph < 0.85 ? 1 : (1 - ph) / 0.15); g.beginPath(); g.arc(bx, by, r, 0, 7); g.fillStyle = o.fill || 'rgba(220,250,255,0.45)'; g.fill(); g.lineWidth = max(1.5, r * 0.22); g.strokeStyle = o.line || 'rgba(255,255,255,0.95)'; g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.arc(bx - r * 0.35, by - r * 0.35, r * 0.25, 0, 7); g.fill(); } g.globalAlpha = 1; }
// a towel draped over a shoulder at s (screen/plate px), size r (head radius), colour, side +1/-1
export function towel(g, s, r, col, t) { const w = r * 1.05, h = r * 2.5, x = s[0], y = s[1], sw = 0.03 * sin(t * 2);
  g.save(); g.translate(x, y); g.rotate(sw); g.beginPath(); g.moveTo(-w * 0.55, -r * 0.12); g.quadraticCurveTo(0, -r * 0.42, w * 0.55, -r * 0.1); g.lineTo(w * 0.62, h * 0.55); g.quadraticCurveTo(w * 0.1, h * 0.62, -w * 0.18, h * 0.5); g.lineTo(-w * 0.5, r * 0.4); g.closePath();
  g.fillStyle = col; g.fill(); g.lineWidth = max(3, r * 0.07); g.strokeStyle = INK; g.stroke(); g.save(); g.clip(); g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = r * 0.12;
  for (const yy of [h * 0.32, h * 0.42]) { g.beginPath(); g.moveTo(-w, yy); g.lineTo(w, yy + r * 0.05); g.stroke(); } g.restore(); g.restore(); }
// a moon with craters (phase 0 = full, 0.5 = half) + a halo
export function moon(g, x, y, r, phase = 0) { glow(g, x, y, r * 3.2, 'rgba(200,220,255,0.35)'); g.save(); g.fillStyle = '#FFF3D0'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = 'rgba(200,190,160,0.5)';
  for (const [dx, dy, s] of [[-0.3, -0.2, 0.22], [0.25, 0.25, 0.16], [0.1, -0.4, 0.1]]) { g.beginPath(); g.arc(x + dx * r, y + dy * r, s * r, 0, 7); g.fill(); }
  if (phase > 0.02) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(10,16,40,0.88)'; g.beginPath(); g.ellipse(x - r * (1 - 2 * phase) * 1.0 - r * phase * 1.1, y, r * 1.05, r * 1.1, 0, 0, 7); g.fill(); }
  g.restore(); g.lineWidth = 4; g.strokeStyle = INK; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); }

// ================= BOARD 1: the BLUEPRINT (line 4) =================
const BP = { bg: '#1D4E8F', line: '#EAF4FF', faint: 'rgba(200,228,255,0.22)', fire: '#FF9A3A' };
function blueprintBg(g, u) { g.fillStyle = BP.bg; g.fillRect(0, 0, 1080, 1920); g.strokeStyle = BP.faint; for (let x = 0; x <= 1080; x += 40) { g.lineWidth = x % 200 ? 1 : 2.5; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1920); g.stroke(); }
  for (let y = 0; y <= 1920; y += 40) { g.lineWidth = y % 200 ? 1 : 2.5; g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); }
  const vg = g.createRadialGradient(540, 980, 500, 540, 980, 1250); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(5,15,40,0.55)'); g.fillStyle = vg; g.fillRect(0, 0, 1080, 1920);
  g.strokeStyle = BP.line; g.lineWidth = 4; g.strokeRect(40, 40, 1000, 1840); g.lineWidth = 2; g.strokeRect(56, 56, 968, 1808);
  g.lineWidth = 3; g.strokeRect(640, 1690, 360, 150); for (const y of [1740, 1790]) { g.beginPath(); g.moveTo(640, y); g.lineTo(1000, y); g.stroke(); } g.beginPath(); g.moveTo(780, 1690); g.lineTo(780, 1840); g.stroke();
  for (let i = 0; i < 3; i++) { g.lineWidth = 2; g.beginPath(); g.moveTo(670, 1712 + i * 50); g.lineTo(750, 1712 + i * 50); g.moveTo(805, 1712 + i * 50); g.lineTo(960 - i * 30, 1712 + i * 50); g.stroke(); } }
function tubBlue(g, u, k) { const { L, Rx, top, bot, base, wl } = TG; g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  g.strokeStyle = 'rgba(200,228,255,0.55)'; g.lineWidth = 2; g.setLineDash([14, 10]); drawOn(g, [[L - 80, top], [Rx + 80, top]], k); drawOn(g, [[L - 80, bot], [Rx + 80, bot]], k); drawOn(g, [[540, top - 90], [540, base + 60]], k); g.setLineDash([]);
  g.strokeStyle = BP.line; g.lineWidth = 7; drawOn(g, [[L - 14, top], [L, bot], [Rx, bot], [Rx + 14, top]], k);
  g.lineWidth = 4; drawOn(g, [[L - 34, top], [L - 20, bot + 4]], k); drawOn(g, [[Rx + 34, top], [Rx + 20, bot + 4]], k);
  for (const y of [top + 90, bot - 90]) { drawOn(g, [[L - 40, y], [L - 6, y]], k); drawOn(g, [[Rx + 6, y], [Rx + 40, y]], k); }
  g.lineWidth = 5; drawOn(g, [[L - 30, bot + 4], [L - 30, base], [Rx + 30, base], [Rx + 30, bot + 4]], k);
  if (k > 0.6) { const a = ss((k - 0.6) / 0.4); g.globalAlpha = a; g.fillStyle = 'rgba(150,205,255,0.18)'; wave(g, L + 4, Rx - 4, wl, 7, u); g.lineTo(Rx - 2, bot - 4); g.lineTo(L + 2, bot - 4); g.closePath(); g.fill();
    g.lineWidth = 5; g.strokeStyle = BP.line; wave(g, L + 4, Rx - 4, wl, 7, u); g.stroke(); g.lineWidth = 2; g.strokeStyle = 'rgba(200,228,255,0.35)';
    for (let x = L + 30; x < Rx; x += 46) { g.beginPath(); g.moveTo(x, wl + 40); g.lineTo(x - 40, bot - 20); g.stroke(); } g.globalAlpha = 1; }
  // dimension arrows (no numbers): height on the left, width under the base
  if (k > 0.8) { const a = ss((k - 0.8) / 0.2); g.globalAlpha = a; g.strokeStyle = BP.line; g.lineWidth = 3; arrow2(g, L - 110, top, L - 110, base); arrow2(g, L - 30, base + 70, Rx + 30, base + 70); g.globalAlpha = 1; }
  g.restore(); }
function arrow2(g, x0, y0, x1, y1) { const a = Math.atan2(y1 - y0, x1 - x0), h = 18; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); for (const [x, y, b] of [[x0, y0, a], [x1, y1, a + PI]]) { g.beginPath(); g.moveTo(x + cos(b - 0.4) * h, y + sin(b - 0.4) * h); g.lineTo(x, y); g.lineTo(x + cos(b + 0.4) * h, y + sin(b + 0.4) * h); g.stroke(); } }
// the fire path: from under the tub (540, 1320) along an arc to the box (960, 1200)
const firePos = (m) => { const k = ss(m); return [lerp(540, TG.box[0] + TG.box[2] / 2, k), lerp(TG.base - 25, TG.box[1] + TG.box[3] - 40, k) - 170 * sin(PI * k)]; };
function bpFire(g, x, y, s, u, col) { g.save(); g.lineJoin = 'round'; for (let i = -1; i <= 1; i++) { const h = 110 * s * (1 - abs(i) * 0.25) * (1 + 0.1 * sin(u * 15 + i * 2)), w = 30 * s, sw = 10 * s * sin(u * 11 + i);
    g.beginPath(); g.moveTo(x + i * 40 * s - w, y); g.quadraticCurveTo(x + i * 40 * s - w, y - h * 0.6, x + i * 40 * s + sw, y - h); g.quadraticCurveTo(x + i * 40 * s + w, y - h * 0.6, x + i * 40 * s + w, y); g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = 4; g.strokeStyle = BP.line; g.stroke(); } g.restore(); }
export function blueprintBoard(g, u, o = {}) { const mA = o.moveAt ?? 0.8, bA = o.boxAt ?? 1.6, sA = o.sideAt ?? 2.2; blueprintBg(g, u); const k = ss((u + 0.15) / 0.55); tubBlue(g, u, k);
  // the dashed move path, then the fire travels it with a trail
  const pk = cl((u - (mA - 0.35)) / 0.3); if (pk > 0) { g.save(); g.setLineDash([16, 12]); g.lineDashOffset = -u * 60; g.strokeStyle = BP.fire; g.lineWidth = 5; const P = []; for (let i = 0; i <= 24; i++) P.push(firePos(i / 24)); drawOn(g, P, pk); g.restore();
    const e = P[floor(pk * 24)]; if (pk < 1 && e) { g.fillStyle = BP.fire; g.beginPath(); g.arc(e[0], e[1], 9, 0, 7); g.fill(); } }
  const m = cl((u - mA) / 0.6), fp = firePos(m); for (let i = 1; i <= 3 && m > 0 && m < 1; i++) { const q = firePos(max(0, m - i * 0.08)); g.globalAlpha = 0.25 / i; bpFire(g, q[0], q[1], 0.8, u, BP.fire); g.globalAlpha = 1; }
  if (k > 0.3) { glow(g, fp[0], fp[1] - 40, 220, 'rgba(255,150,60,0.45)', k); bpFire(g, fp[0], fp[1], m < 1 ? 1 : 0.85, u, BP.fire); }
  // the box draws on around the fire, its door + window, two pipes into the tub
  const bk = cl((u - bA) / 0.35); if (bk > 0) { const [bx, by, bw, bh] = TG.box; g.save(); g.strokeStyle = BP.line; g.lineWidth = 7; g.lineJoin = 'round'; drawOn(g, rectPts(bx, by, bw, bh), bk);
    if (bk > 0.5) { const a = ss((bk - 0.5) / 0.5); g.globalAlpha = a; g.lineWidth = 4; g.strokeRect(bx + 26, by + 110, bw - 52, 90); g.fillStyle = 'rgba(255,154,58,0.25)'; g.fillRect(bx + 26, by + 110, bw - 52, 90);
      g.lineWidth = 6; for (const y of [by + 50, by + 200]) { g.beginPath(); g.moveTo(TG.Rx + 16, y); g.lineTo(bx, y); g.stroke(); } g.globalAlpha = 1; } g.restore(); }
  // the chimney pops up (squash + stretch) + smoke puffs
  const ck = u - sA; if (ck > 0) { const [cx, ctop, cw] = TG.chim, by = TG.box[1], s = back(ck / 0.35), hgt = (by - ctop) * s; g.save(); g.strokeStyle = BP.line; g.lineWidth = 6; g.strokeRect(cx - cw / 2, by - hgt, cw, hgt); g.strokeRect(cx - cw * 0.9, by - hgt - 18, cw * 1.8, 18); g.restore();
    for (let i = 0; i < 6; i++) { const ph = (ck * 0.8 + i / 6) % 1; if (ck < i * 0.12) continue; g.strokeStyle = `rgba(234,244,255,${(0.8 * (1 - ph)).toFixed(3)})`; g.lineWidth = 4; g.beginPath(); g.arc(cx + 30 * sin(ph * 5 + i), by - hgt - 40 - 260 * ph, 18 + 40 * ph, 0, 7); g.stroke(); }
    // heat flows into the water at the near end (orange chevrons moving left), the water warms from the right
    const hk = cl((ck - 0.2) / 0.5); if (hk > 0) { g.save(); const gr = g.createLinearGradient(TG.Rx, 0, TG.L + 200, 0); gr.addColorStop(0, `rgba(255,140,60,${(0.45 * hk).toFixed(3)})`); gr.addColorStop(1, 'rgba(255,140,60,0)'); g.fillStyle = gr; g.fillRect(TG.L + 8, TG.wl + 10, TG.Rx - TG.L - 16, TG.bot - TG.wl - 14);
      g.strokeStyle = BP.fire; g.lineWidth = 7; g.lineCap = 'round'; for (const y of [TG.box[1] + 50, TG.box[1] + 200]) for (let i = 0; i < 4; i++) { const x = TG.Rx - 20 - ((ck * 220 + i * 70) % 280); g.globalAlpha = hk * (1 - (TG.Rx - 20 - x) / 280); g.beginPath(); g.moveTo(x + 18, y - 18); g.lineTo(x, y); g.lineTo(x + 18, y + 18); g.stroke(); } g.restore(); } }
  else if (bk > 0) bpFire(g, fp[0], fp[1], 0.85, u, BP.fire); }

// ================= BOARD 2: the THERMAL camera (line 5) =================
const TH = (v) => { const S = [[0, [20, 10, 60]], [0.18, [40, 40, 170]], [0.35, [120, 40, 190]], [0.52, [220, 40, 120]], [0.68, [255, 90, 30]], [0.84, [255, 200, 40]], [1, [255, 255, 235]]]; v = cl(v);
  let i = 0; while (i < S.length - 2 && v > S[i + 1][0]) i++; const [a, A] = S[i], [b, B] = S[i + 1], k = (v - a) / (b - a); return `rgb(${A.map((c, j) => Math.round(lerp(c, B[j], k))).join(',')})`; };
export function thermalBoard(g, u, o = {}) { const sweep = cl(u / 0.5), sx = lerp(1080, 0, ss(sweep)), eA = o.endAt ?? 0.9;
  // the part not yet scanned: the blueprint's final state
  if (sweep < 1) { g.save(); g.beginPath(); g.rect(0, 0, sx, 1920); g.clip(); blueprintBoard(g, (o.bpU ?? 3.4) + u, o.bp || {}); g.restore(); }
  g.save(); g.beginPath(); g.rect(sx, 0, 1080 - sx, 1920); g.clip();
  g.fillStyle = '#05030C'; g.fillRect(0, 0, 1080, 1920); const r = R(3); for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(80,60,140,${(0.08 * r()).toFixed(3)})`; g.fillRect(r() * 1080, r() * 1920, 3, 3); }
  const { L, Rx, top, bot, base, wl } = TG, temp = (x, y) => { const f = (x - L) / (Rx - L); return 0.06 + 0.92 * f ** 1.6 + 0.03 * sin(y * 0.02 + u * 3) + (y < wl + 30 ? 0.04 : 0); };
  // ground + air: cold; the tub body + water by temperature (columns of colour, a wobbling hot front)
  for (let x = L - 40; x < Rx + 40; x += 6) for (let y = top; y < base; y += 6) { const inT = x > L - 30 && x < Rx + 30 && y > wl - 4; if (!inT) continue; g.fillStyle = TH(temp(x + 14 * sin(y * 0.03 + u * 5), y) * (y > bot ? 0.7 : 1)); g.fillRect(x, y, 6.5, 6.5); }
  const [bx, by, bw, bh] = TG.box; for (let x = bx; x < bx + bw; x += 6) for (let y = by; y < by + bh; y += 6) { g.fillStyle = TH(0.92 + 0.08 * sin(x * 0.05 + y * 0.04 + u * 8)); g.fillRect(x, y, 6.5, 6.5); }
  const [cx, ctop, cw] = TG.chim; g.fillStyle = TH(0.8); g.fillRect(cx - cw / 2, ctop, cw, by - ctop);
  for (let i = 0; i < 6; i++) { const ph = (u * 0.7 + i / 6) % 1; g.strokeStyle = `rgba(255,170,60,${(0.5 * (1 - ph)).toFixed(3)})`; g.lineWidth = 6; wave(g, Rx - 160 + i * 20, Rx + 30, wl - 40 - 300 * ph, 10, u * 2, i); g.stroke(); }   // heat shimmer over the hot end
  g.lineWidth = 6; g.strokeStyle = 'rgba(255,255,255,0.35)'; tubPath(g); g.stroke();
  // at "one end": the cold end frosts (ice crystals + a snowflake), the hot end flares (a flame icon)
  const ek = ss((u - eA) / 0.4); if (ek > 0) { frost(g, L + 120, wl + 10, 150, 26, ek, u); for (let i = 0; i < 3; i++) snowflake(g, L + 60 + i * 80, wl + 110 + 70 * (i % 2), 26 * ek, 'rgba(200,235,255,0.9)', 5);
    const fs = back((u - eA) / 0.4); g.save(); g.translate(Rx - 90, top - 130); g.scale(fs, fs); flame(g, 0, 60, 140, u, {}); g.restore();
    g.save(); g.translate(L + 110, top - 120); g.scale(fs, fs); snowflake(g, 0, 0, 62, '#BFE6FF', 10); g.restore(); }
  // thermometers dipping in at both ends (no numbers): the right one rises + glows, the left one drops
  for (const [x, hot] of [[L + 70, 0], [Rx - 70, 1]]) { const lv = hot ? lerp(0.45, 0.97, ss(u / 0.9)) : lerp(0.45, 0.08, ss(u / 0.9)), y0 = top - 40, y1 = bot - 120, col = hot ? '#FF4A2A' : '#4AA8FF';
    g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 40; g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke(); g.strokeStyle = '#E8EEF4'; g.lineWidth = 30; g.stroke(); g.strokeStyle = col; g.lineWidth = 16; g.beginPath(); g.moveTo(x, y1); g.lineTo(x, lerp(y1, y0, lv)); g.stroke();
    g.fillStyle = INK; g.beginPath(); g.arc(x, y1 + 18, 34, 0, 7); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(x, y1 + 18, 24, 0, 7); g.fill(); if (hot) glow(g, x, lerp(y1, y0, lv), 120, 'rgba(255,120,40,0.7)', ss(u / 0.9)); g.restore(); }
  // HUD: corner brackets, REC dot, the colour scale bar (no numbers), a scan crosshair
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 6; for (const [x, y, sxx, syy] of [[70, 160, 1, 1], [1010, 160, -1, 1], [70, 1760, 1, -1], [1010, 1760, -1, -1]]) { g.beginPath(); g.moveTo(x, y + syy * 80); g.lineTo(x, y); g.lineTo(x + sxx * 80, y); g.stroke(); }
  if (floor(u * 2.5) % 2 === 0) { g.fillStyle = '#FF2A2A'; g.beginPath(); g.arc(118, 210, 16, 0, 7); g.fill(); }
  for (let i = 0; i < 60; i++) { g.fillStyle = TH(1 - i / 60); g.fillRect(70, 1500 - i * 0, 0, 0); g.fillRect(140 + i * 13.3, 1600, 13.8, 30); } g.strokeStyle = '#FFFFFF'; g.lineWidth = 3; g.strokeRect(140, 1600, 800, 30);
  const chx = lerp(Rx - 60, L + 80, ss((u - 0.4) / 0.9)), chy = wl + 120; g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 4; g.beginPath(); g.arc(chx, chy, 46, 0, 7); g.moveTo(chx - 80, chy); g.lineTo(chx - 52, chy); g.moveTo(chx + 52, chy); g.lineTo(chx + 80, chy); g.moveTo(chx, chy - 80); g.lineTo(chx, chy - 52); g.moveTo(chx, chy + 52); g.lineTo(chx, chy + 80); g.stroke();
  g.restore();
  if (sweep < 1) { g.save(); g.fillStyle = 'rgba(255,255,255,0.85)'; g.fillRect(sx - 4, 0, 8, 1920); glow(g, sx, 960, 260, 'rgba(255,120,200,0.6)'); g.restore(); } }

// ================= BOARD 3: the PUMP on engineering paper (line 6) =================
const PP = { paper: '#F4EBD6', grid: 'rgba(60,110,170,0.16)', ink: '#2A2420', hot: '#E2462C', cold: '#2F78D8' };
const PUMPC = [255, 1620];
export function pumpBoard(g, u, o = {}) { const pA = o.pumpAt ?? 0.15, fA = o.flowAt ?? 0.55, { L, Rx, top, bot, base, wl } = TG;
  g.fillStyle = PP.paper; g.fillRect(0, 0, 1080, 1920); g.strokeStyle = PP.grid; for (let x = 0; x <= 1080; x += 30) { g.lineWidth = x % 150 ? 1 : 2; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1920); g.stroke(); } for (let y = 0; y <= 1920; y += 30) { g.lineWidth = y % 150 ? 1 : 2; g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); }
  g.strokeStyle = 'rgba(210,60,60,0.5)'; g.lineWidth = 3; g.beginPath(); g.moveTo(110, 0); g.lineTo(110, 1920); g.stroke(); g.fillStyle = 'rgba(120,90,40,0.06)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(200 + i * 110, 300 + (i * 397) % 1300, 90, 40, i, 0, 7); g.fill(); }
  const k = ss((u + 0.1) / 0.3); g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  // water: two-tone (cold left, hot right) that MIXES to one warm colour once the flow runs
  const mix = ss((u - fA - 0.15) / 0.8); if (k > 0.5) { g.save(); tubPath(g); g.closePath(); g.clip(); const front = lerp(L + 330, L - 200, mix); const gr = g.createLinearGradient(front - 140, 0, front + 140, 0); gr.addColorStop(0, mix > 0.98 ? '#F59A5A' : '#8EC4F2'); gr.addColorStop(1, '#F59A5A'); g.fillStyle = gr; wave(g, L - 10, Rx + 10, wl, 6, u); g.lineTo(Rx + 10, bot); g.lineTo(L - 10, bot); g.closePath(); g.fill();
    const sw = ss((u - fA) / 0.3); if (sw > 0) { g.strokeStyle = `rgba(42,36,32,${(0.55 * sw).toFixed(3)})`; g.lineWidth = 7; g.lineCap = 'round'; g.lineJoin = 'round';   // flow: chevrons drifting from the hot end to the cold end (no round shapes)
      for (const y of [wl + 90, wl + 220, wl + 330]) for (let i = 0; i < 4; i++) { const x = Rx - 60 - ((u * 260 + i * 140 + y) % 520); g.beginPath(); g.moveTo(x + 22, y - 22); g.lineTo(x, y); g.lineTo(x + 22, y + 22); g.stroke(); } } g.restore(); }
  g.strokeStyle = PP.ink; g.lineWidth = 8; drawOn(g, [[L - 14, top], [L, bot], [Rx, bot], [Rx + 14, top]], k); g.lineWidth = 5; drawOn(g, [[L - 30, bot + 4], [L - 30, base], [Rx + 30, base], [Rx + 30, bot + 4]], k);
  for (let x = L + 30; x < Rx; x += 58) { g.lineWidth = 2; g.strokeStyle = 'rgba(42,36,32,0.35)'; drawOn(g, [[x, bot - 6], [x + 3, top + 10]], k * 0.9); }
  const [bx, by, bw, bh] = TG.box; g.lineWidth = 7; g.strokeStyle = PP.ink; drawOn(g, rectPts(bx, by, bw, bh), k); if (k > 0.8) { fire(g, bx + bw / 2, by + bh - 30, 0.45, u, 1, { glow: 'rgba(255,140,60,0.35)' }); g.lineWidth = 6; g.strokeStyle = PP.ink; g.strokeRect(TG.chim[0] - TG.chim[2] / 2, TG.chim[1], TG.chim[2], by - TG.chim[1]); }
  // pipes: cold out of the tub's low left -> the pump -> under the base -> up into the box (red) -> back into the tub high on the right
  const P1 = [[L - 10, bot - 60], [PUMPC[0], bot - 60], [PUMPC[0], PUMPC[1] - 70]], P2 = [[PUMPC[0] + 70, PUMPC[1]], [bx + bw / 2, PUMPC[1]], [bx + bw / 2, by + bh]], P3 = [[bx + bw / 2 + 40, by], [bx + bw / 2 + 40, top + 120], [Rx + 12, top + 120]];
  const pk = cl((u - pA - 0.2) / 0.35); for (const [P, col] of [[P1, PP.cold], [P2, PP.hot], [P3, PP.hot]]) { g.lineWidth = 30; g.strokeStyle = PP.ink; drawOn(g, P, pk); g.lineWidth = 20; g.strokeStyle = col; drawOn(g, P, pk);
    const fk = cl((u - fA) / 0.2); if (fk > 0) { g.save(); g.setLineDash([22, 26]); g.lineDashOffset = -u * 420; g.lineWidth = 8; g.strokeStyle = `rgba(255,255,255,${(0.9 * fk).toFixed(3)})`; drawOn(g, P, 1); g.restore(); } }
  // the pump: a housing circle + a spinning impeller + the motor block
  const pq = back((u - pA) / 0.35); if (u > pA) { const s = max(0, pq), spin = u * lerp(2, 26, cl((u - fA) / 0.4)); g.save(); g.translate(...PUMPC); g.scale(s, s);
    g.fillStyle = '#7FC48A'; g.strokeStyle = PP.ink; g.lineWidth = 8; g.beginPath(); g.roundRect(70, -55, 150, 110, 16); g.fill(); g.stroke(); for (let i = 0; i < 4; i++) { g.lineWidth = 4; g.beginPath(); g.moveTo(100 + i * 28, -40); g.lineTo(100 + i * 28, 40); g.stroke(); }
    g.fillStyle = '#E8E2D2'; g.lineWidth = 9; g.beginPath(); g.arc(0, 0, 80, 0, 7); g.fill(); g.stroke(); g.save(); g.rotate(spin); g.lineWidth = 7; for (let i = 0; i < 6; i++) { g.rotate(PI / 3); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(30, -10, 58, 18); g.stroke(); } g.restore();
    g.fillStyle = PP.ink; g.beginPath(); g.arc(0, 0, 12, 0, 7); g.fill(); g.restore(); if (u > fA) { g.strokeStyle = 'rgba(42,36,32,0.6)'; g.lineWidth = 4; for (let i = 0; i < 3; i++) { const a = -PI / 2 + (i - 1) * 0.5, w = 6 * sin(u * 30 + i); g.beginPath(); g.moveTo(PUMPC[0] + cos(a) * 105, PUMPC[1] + sin(a) * 105 + w); g.lineTo(PUMPC[0] + cos(a) * 135, PUMPC[1] + sin(a) * 135 + w); g.stroke(); } } }
  g.restore(); }
export const PUMP_BOARD_C = PUMPC;

// ================= BOARD 4: the AIR JETS in x-ray (line 8) =================
const XR = { bg: '#04212A', line: '#6FF4FF', water: 'rgba(60,200,230,0.18)', air: '#FFFFFF' };
const NOZ = [[TG.L + 6, TG.bot - 100], [TG.L + 6, TG.bot - 210], [420, TG.bot - 8], [660, TG.bot - 8], [TG.Rx - 6, TG.bot - 100], [TG.Rx - 6, TG.bot - 210]];
export function jetsBoard(g, u, o = {}) { const jA = o.jetsAt ?? 1.4, { L, Rx, top, bot, base, wl } = TG;
  g.fillStyle = XR.bg; g.fillRect(0, 0, 1080, 1920); for (let y = 0; y < 1920; y += 6) { g.fillStyle = `rgba(0,0,0,${y % 12 ? 0.12 : 0.04})`; g.fillRect(0, y, 1080, 3); }
  const vg = g.createRadialGradient(540, 1050, 200, 540, 1050, 1100); vg.addColorStop(0, 'rgba(40,160,190,0.25)'); vg.addColorStop(1, 'rgba(0,0,0,0.5)'); g.fillStyle = vg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round'; g.shadowColor = XR.line; g.shadowBlur = 24; const k = ss((u + 0.1) / 0.35);
  const churn = ss((u - jA) / 0.3); g.fillStyle = XR.water; wave(g, L + 6, Rx - 6, wl, 8 + 22 * churn, u * (1 + 2 * churn)); g.lineTo(Rx - 4, bot - 4); g.lineTo(L + 4, bot - 4); g.closePath(); g.fill();
  g.strokeStyle = XR.line; g.lineWidth = 7; drawOn(g, [[L - 14, top], [L, bot], [Rx, bot], [Rx + 14, top]], k); g.lineWidth = 4; wave(g, L + 6, Rx - 6, wl, 8 + 22 * churn, u * (1 + 2 * churn)); g.stroke();
  g.lineWidth = 4; drawOn(g, [[L - 30, bot + 4], [L - 30, base], [Rx + 30, base], [Rx + 30, bot + 4]], k);
  // the blower: a housing with a spinning fan, intake lines being pulled in
  const BL = [190, 1660], fan = u * lerp(3, 30, cl(u / 0.6)); g.lineWidth = 6; g.beginPath(); g.roundRect(BL[0] - 110, BL[1] - 110, 220, 220, 26); g.stroke(); g.beginPath(); g.arc(BL[0], BL[1], 84, 0, 7); g.stroke();
  g.save(); g.translate(...BL); g.rotate(fan); for (let i = 0; i < 5; i++) { g.rotate(2 * PI / 5); g.beginPath(); g.ellipse(40, 0, 40, 15, 0.3, 0, 7); g.stroke(); } g.restore();
  for (let i = 0; i < 5; i++) { const ph = (u * 1.6 + i / 5) % 1, x = BL[0] - 260 + 140 * ph; g.strokeStyle = `rgba(255,255,255,${(0.7 * ph).toFixed(3)})`; g.lineWidth = 3; g.beginPath(); g.moveTo(x, BL[1] - 60 + i * 30); g.lineTo(x + 50, BL[1] - 60 + i * 30); g.stroke(); }
  // the air pipe: blower -> under the base -> up into a ring along the walls + bottom (the manifold) -> nozzles
  const PIPE = [[BL[0] + 110, BL[1]], [540, BL[1]], [540, base + 30], [540, bot + 30], [L + 40, bot + 30], [L - 6, bot + 30], [L - 6, bot - 210]], PIPE2 = [[540, bot + 30], [Rx - 40, bot + 30], [Rx + 6, bot + 30], [Rx + 6, bot - 210]];
  g.strokeStyle = XR.line; g.lineWidth = 18; g.globalAlpha = 0.5; drawOn(g, PIPE, k); drawOn(g, PIPE2, k); g.globalAlpha = 1; g.lineWidth = 5; drawOn(g, PIPE, k); drawOn(g, PIPE2, k);
  g.shadowBlur = 0; for (const P of [PIPE, PIPE2]) { g.save(); g.setLineDash([4, 26]); g.lineDashOffset = -u * 380; g.lineWidth = 10; g.strokeStyle = XR.air; drawOn(g, P, k * cl(u / 0.4)); g.restore(); }
  // the nozzles (tiny, glowing) and the bubble streams they shoot
  for (const [i, [nx, ny]] of NOZ.entries()) { const pop = back((u - jA + 0.25 - i * 0.04) / 0.3); if (pop > 0) { g.fillStyle = XR.line; g.beginPath(); g.arc(nx, ny, 12 * pop, 0, 7); g.fill(); glow(g, nx, ny, 70, 'rgba(110,244,255,0.8)', min(1, pop)); }
    const jk = ss((u - jA - i * 0.05) / 0.25); if (jk > 0) { const dirx = nx < 540 - 200 ? 1 : nx > 540 + 200 ? -1 : 0; g.save(); g.beginPath(); g.rect(L + 6, wl - 30, Rx - L - 12, bot - wl + 20); g.clip();
      for (let b = 0; b < 16; b++) { const ph = (u * 1.5 + b / 16) % 1, d = ph * 520 * jk, bx = nx + dirx * d * 0.55 + 12 * sin(u * 9 + b), by = ny - d * (dirx ? 0.75 : 1), r = (5 + 9 * ph) * jk; if (by < wl - 10) continue;
        g.beginPath(); g.arc(bx, by, r, 0, 7); g.fillStyle = 'rgba(200,255,255,0.35)'; g.fill(); g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,0.95)'; g.stroke(); } g.restore(); } }
  if (churn > 0) for (let i = 0; i < 10; i++) { const x = L + 40 + ((i * 61 + u * 140) % (Rx - L - 80)), y = wl - 10 - 30 * abs(sin(u * 8 + i)) * churn; g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.arc(x, y, 6 + 4 * sin(i), 0, 7); g.fill(); }
  g.restore(); }
export const JET_NOZ = NOZ;
