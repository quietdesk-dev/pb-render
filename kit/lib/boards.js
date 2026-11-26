// kit/lib/boards.js (Shorts library, 2026-11-25): REUSABLE one-of-a-kind diagram boards for the HYBRID D look. Screen space 1080x1920,
// board(g, u, o): u = seconds since the board starts (negative = still opening inside a portal), o = parameters. Every board is its OWN world
// (own palette, light, texture, depth, particles, secondary motion); they share only low-level helpers (grain, vignette, gradients), never a layout.
// Truth: no number appears that the script doesn't say; no label repeats the caption. Medical = clean cutaways, no gore.
//   stomachBoard {mode: 'ball' | 'stick' | 'blocked' | 'one', shirt}   a belly cutaway (torn hoodie edge -> warm cavity -> the stomach in acid)
//   scanBoard    {quarter: 1}                                             a CT slice on a radiology screen: sweep, the bright gum ball, a quarter-fill pie
//   throatBoard  {mode: 'scope' | 'pull' | 'air' | 'burn', ...}          a profile cutaway of the head + neck: the gullet down to the stomach
//   snowBoard    {}                                                       the gum-snowman gag: a snowy hill, three pink balls roll in + stack, a bubble pops
// More boards (eye, vessels, day counter, comparison) are added as the next Shorts need them; the D boards are re-exported below for reuse.
import { glow } from '../wide/v3cplates.js';
export { cafeBoard, chestBoard, wiresBoard, stormBoard, clipDBoard, savannaBoard, monitorScreenD, anatomicalHeart, SAV_LAND } from '../wide/v3d195gfx.js';
const { sin, cos, max, min, PI, abs, floor, exp, hypot, atan2, sqrt } = Math;
export const INK = '#120e18';
export const cl = (x) => max(0, min(1, x)), ss = (x) => { const u = cl(x); return u * u * u * (u * (u * 6 - 15) + 10); }, lerp = (a, b, k) => a + (b - a) * k;
export const back = (x, s = 1.70158) => { const u = cl(x) - 1; return 1 + (s + 1) * u * u * u + s * u * u; };
export const fr = (x) => ((x % 1) + 1) % 1;
export const rnd = (i) => { const x = sin(i * 127.1 + 311.7) * 43758.5453; return x - floor(x); };
const grainC = (a = 16) => { const c = new OffscreenCanvas(256, 256), g = c.getContext('2d'), d = g.createImageData(256, 256); let s = 7; for (let i = 0; i < d.data.length; i += 4) { s = (s * 16807) % 2147483647; const v = s % 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = a; } g.putImageData(d, 0, 0); return c; };
const GR = grainC(15); let GP = null;
export const grain = (g, u) => { if (!GP) GP = g.createPattern(GR, 'repeat'); g.save(); g.translate(floor(rnd(floor(u * 24)) * 256), floor(rnd(floor(u * 24) + 9) * 256)); g.fillStyle = GP; g.fillRect(-512, -512, 2200, 3000); g.restore(); };
export const vig = (g, a = 0.55, r0 = 480, r1 = 1250, cx = 540, cy = 900) => { const r = g.createRadialGradient(cx, cy, r0, cx, cy, r1); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = r; g.fillRect(-200, -200, 1480, 2320); };
export const lin = (g, x0, y0, x1, y1, stops) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; };
export const rad = (g, x, y, r0, r1, stops, x1 = x, y1 = y) => { const gr = g.createRadialGradient(x, y, r0, x1, y1, r1); stops.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; };
const path = (g, P, close = true) => { g.beginPath(); P.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); if (close) g.closePath(); };
// a smooth closed blob through control points (midpoint quadratic)
const smooth = (g, K) => { g.beginPath(); const n = K.length; for (let i = 0; i < n; i++) { const a = K[i], b = K[(i + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (!i) { const z = K[n - 1]; g.moveTo((z[0] + a[0]) / 2, (z[1] + a[1]) / 2); } g.quadraticCurveTo(a[0], a[1], m[0], m[1]); } g.closePath(); };
const along = (pts, k) => { const n = pts.length - 1, f = cl(k) * n, i = min(n - 1, floor(f)), t = f - i; return [lerp(pts[i][0], pts[i + 1][0], t), lerp(pts[i][1], pts[i + 1][1], t)]; };
// a smooth polyline sampled (for tubes)
const spline = (K, n = 60) => { const P = []; for (let i = 0; i < n; i++) { const f = i / (n - 1) * (K.length - 1), j = min(K.length - 2, floor(f)), t = f - j, a = K[max(0, j - 1)], b = K[j], c = K[j + 1], d = K[min(K.length - 1, j + 2)];
  const cr = (p0, p1, p2, p3) => 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t); P.push([cr(a[0], b[0], c[0], d[0]), cr(a[1], b[1], c[1], d[1])]); } return P; };
const strokeP = (g, P, w, col) => { g.beginPath(); P.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.lineWidth = w; g.strokeStyle = col; g.lineCap = g.lineJoin = 'round'; g.stroke(); };
// a gum piece (stick) or a clump; col pink / mint
export function gumPiece(g, x, y, s, rot, col = '#FF8FB8', o = {}) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.beginPath(); g.roundRect(-34, -13, 68, 26, 11); g.fillStyle = lin(g, 0, -13, 0, 13, [[0, '#FFFFFF'], [0.25, col], [1, shade(col, -0.25)]]); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-24, -6); g.lineTo(14, -6); g.stroke();
  if (o.sizzle) { for (let i = 0; i < 4; i++) { const a = o.sizzle * 6 + i * 1.7; g.fillStyle = `rgba(220,255,140,${0.7 * (1 - fr(o.sizzle * 3 + i * 0.25))})`; g.beginPath(); g.arc(cos(a) * 40, sin(a) * 22 - 10 - 30 * fr(o.sizzle * 3 + i * 0.25), 5, 0, 7); g.fill(); } }
  g.restore(); }
export function shade(c, k) { const n = parseInt(c.slice(1), 16), r = n >> 16, gg = (n >> 8) & 255, b = n & 255, f = (v) => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k); return `rgb(${f(r)},${f(gg)},${f(b)})`; }
// the gum BALL: a lumpy pink sphere made of squashed pieces (wrinkle lines, a wet highlight); wob = squash wobble
export function gumBall(g, x, y, r, u = 0, o = {}) { g.save(); g.translate(x, y); const wob = o.wob || 0; g.scale(1 + 0.05 * wob * sin(u * 9), 1 - 0.05 * wob * sin(u * 9)); g.rotate(o.rot || 0);
  const K = []; for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2, rr2 = r * (1 + 0.07 * sin(i * 2.7) + 0.04 * sin(i * 5.1)); K.push([cos(a) * rr2, sin(a) * rr2]); }
  smooth(g, K); g.fillStyle = rad(g, -r * 0.35, -r * 0.4, r * 0.1, r * 1.15, [[0, '#FFD3E6'], [0.45, '#FF85B4'], [1, '#C2366E']]); g.fill(); g.lineWidth = max(5, r * 0.05); g.strokeStyle = INK; g.stroke();
  g.save(); g.clip(); g.lineCap = 'round';
  for (let i = 0; i < 11; i++) { const a = rnd(i * 3.3) * PI * 2, d = r * 0.65 * sqrt(rnd(i * 7.1)), px = cos(a) * d, py = sin(a) * d; g.strokeStyle = 'rgba(150,30,80,0.45)'; g.lineWidth = r * 0.05; g.beginPath(); g.arc(px, py, r * (0.18 + 0.12 * rnd(i)), a, a + 2.2); g.stroke();
    g.strokeStyle = i % 3 ? 'rgba(120,230,190,0.4)' : 'rgba(255,255,255,0.35)'; g.lineWidth = r * 0.03; g.beginPath(); g.arc(px + 4, py - 3, r * (0.12 + 0.1 * rnd(i + 2)), a + 0.4, a + 1.6); g.stroke(); }
  g.restore(); g.fillStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); g.ellipse(-r * 0.38, -r * 0.45, r * 0.22, r * 0.11, -0.6, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.4)'; g.beginPath(); g.arc(-r * 0.12, -r * 0.62, r * 0.05, 0, 7); g.fill();
  g.restore(); }

// =============================================================== STOMACH (belly cutaway) ===============================================================
// the stomach (J-shape, opening right-down to the exit) in local coords around (0,0), ~ 700 x 620
const STOM = [[-170, -330], [10, -360], [110, -270], [100, -130], [160, -30], [290, 30], [370, 140], [320, 260], [140, 310], [-80, 290], [-250, 190], [-340, 10], [-320, -190]];
const GULLET = [[-60, -1000], [-50, -720], [-10, -480], [40, -330]];                      // the esophagus from above into the top-left
const EXIT = [[330, 160], [410, 120], [470, 210], [430, 380], [280, 520], [80, 600], [-120, 660]];   // the exit -> the small intestine
export function stomachBoard(g, u, o = {}) { const mode = o.mode || 'ball', cam = ss((u + 0.6) / 1.5), shirt = o.shirt || '#3F8FE0', CX = 540, CY = 900;
  // the deep warm cavity + a soft back wall of folds
  g.fillStyle = rad(g, CX, CY - 80, 60, 1200, [[0, '#7A2A1E'], [0.55, '#3A0E12'], [1, '#12040A']]); g.fillRect(-200, -200, 1480, 2320);
  g.save(); g.translate(CX, CY); g.scale(1 + 0.06 * cam, 1 + 0.06 * cam); g.strokeStyle = 'rgba(255,140,110,0.12)'; g.lineWidth = 26; g.lineCap = 'round';
  for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(-700, -900 + i * 230); g.bezierCurveTo(-200, -1000 + i * 230 + 60 * sin(u * 0.8 + i), 200, -780 + i * 230, 700, -900 + i * 230); g.stroke(); } g.restore();
  // the coiled intestine below (depth 0.4)
  g.save(); g.translate(CX, CY + 640 + 30 * (1 - cam)); g.scale(1 + 0.3 * cam, 1 + 0.3 * cam);
  for (let r2 = 0; r2 < 2; r2++) for (let i = 0; i < 7; i++) { const x = -330 + i * 110, y = r2 * 150 + 40 * sin(i * 1.3 + u * 1.2); g.beginPath(); g.ellipse(x, y, 90, 62, 0.4 * sin(i), 0, 7); g.fillStyle = rad(g, x - 20, y - 20, 8, 110, [[0, '#F7B0A6'], [1, '#B0505A']]); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 5; g.beginPath(); g.ellipse(x - 14, y - 16, 44, 22, 0.4 * sin(i), PI * 1.1, PI * 1.7); g.stroke(); }
  g.restore();
  // THE STOMACH (depth 0.7): churning wall, acid inside, contents by mode
  const churn = sin(u * 2 * PI * 0.55), sz = 1.22 + 0.2 * cam, squeeze = mode === 'blocked' ? 0.04 * sin(u * 2 * PI * 1.1) : 0.025 * churn;
  g.save(); g.translate(CX - 40, CY - 40); g.scale(sz * (1 - squeeze), sz * (1 + squeeze));
  // the gullet in, the exit out (tubes behind the stomach wall)
  const tube = (K, w, col) => { const P = spline(K, 40); strokeP(g, P, w + 16, INK); strokeP(g, P, w, col); strokeP(g, P.map((p) => [p[0] - w * 0.2, p[1] - w * 0.15]), w * 0.18, 'rgba(255,255,255,0.3)'); };
  tube(GULLET, 92, '#E88A8A'); tube(EXIT, 84, '#E89A90');
  smooth(g, STOM); g.fillStyle = rad(g, -60, -120, 30, 520, [[0, '#FFB4A4'], [0.6, '#E06A6A'], [1, '#8A2A3A']]); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  // the window into the stomach (the inner lining cut away): a darker cavity with the acid pool
  g.save(); smooth(g, STOM.map((p) => [p[0] * 0.86 + 6, p[1] * 0.84 + 8])); g.clip();
  g.fillStyle = rad(g, 0, -40, 20, 420, [[0, '#7A2A2A'], [1, '#3A0C14']]); g.fillRect(-500, -500, 1000, 1000);
  g.strokeStyle = 'rgba(255,150,140,0.35)'; g.lineWidth = 10; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(-320, -220 + i * 64); g.bezierCurveTo(-100, -240 + i * 64 + 20 * sin(u * 2 + i), 100, -200 + i * 64, 330, -230 + i * 64); g.stroke(); }   // rugae folds
  // the acid: a green-yellow pool with a sloshing surface + rising bubbles
  const lev = mode === 'one' ? 40 : 60, wv = (x) => lev + 14 * sin(x * 0.02 + u * 3.1) + 9 * sin(x * 0.045 - u * 2.3) + 18 * churn * (x / 300);
  g.beginPath(); g.moveTo(-400, 400); for (let x = -400; x <= 400; x += 10) g.lineTo(x, wv(x)); g.lineTo(400, 400); g.closePath();
  g.fillStyle = lin(g, 0, lev - 20, 0, 320, [[0, 'rgba(200,240,90,0.85)'], [1, 'rgba(110,170,40,0.95)']]); g.fill(); g.strokeStyle = 'rgba(240,255,180,0.9)'; g.lineWidth = 6; g.beginPath(); for (let x = -400; x <= 400; x += 10) (x === -400 ? g.moveTo(x, wv(x)) : g.lineTo(x, wv(x))); g.stroke();
  for (let i = 0; i < 16; i++) { const ph = fr(u * (0.4 + 0.3 * rnd(i)) + rnd(i + 3)), x = -260 + 520 * rnd(i + 7) + 12 * sin(u * 3 + i), y = 280 - (280 - lev) * ph; g.strokeStyle = `rgba(240,255,190,${0.8 * (1 - ph)})`; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 5 + 7 * rnd(i), 0, 7); g.stroke(); }
  // contents
  if (mode === 'ball') { const r = 175 + 6 * sin(u * 2.1), bx = -60 + 22 * churn, by = 70 + 10 * sin(u * 1.7); gumBall(g, bx, by, r, u, { wob: 1, rot: 0.15 * churn });
    for (let i = 0; i < 6; i++) { const a = u * 1.6 + i, rr2 = r + 40 + 20 * sin(u * 3 + i); g.fillStyle = `rgba(230,255,150,${0.5 + 0.3 * sin(u * 5 + i)})`; g.beginPath(); g.arc(bx + cos(a) * rr2, by + sin(a) * rr2 * 0.7, 6, 0, 7); g.fill(); } }   // acid drops sliding off it
  if (mode === 'stick') {   // pieces drop in from the gullet, acid splashes them (they stay whole: sizzle, no shrink), then they drift together and glue
    const N = 9, gather = ss((u - (o.glueAt ?? 2.2)) / 1.4), C = [0, 60];
    for (let i = 0; i < N; i++) { const t0 = 0.15 + i * 0.16, k = cl((u - t0) / 0.5); if (k <= 0) continue; const tx = -230 + 460 * rnd(i * 2.3), ty = 60 + 160 * rnd(i * 4.1), fall = back(k, 1.2);
      const x0 = lerp(-70, tx, fall), y0 = lerp(-300, ty, fall), ang = i * 1.3 + u * 0.3 * (1 - gather), gx = C[0] + cos(i * 2.4) * 70 * (1 - gather * 0.6), gy = C[1] + sin(i * 2.4) * 50 * (1 - gather * 0.6);
      const x = lerp(x0, gx, gather), y = lerp(y0, gy, gather); gumPiece(g, x, y, 1.6, lerp(ang, i * 0.7, gather), i % 3 === 2 ? '#7EE0B8' : '#FF8FB8', { sizzle: k >= 1 && gather < 0.5 ? u + i : 0 }); }
    if (gather > 0.05) { g.strokeStyle = `rgba(255,150,190,${0.8 * gather})`; g.lineWidth = 6; for (let i = 0; i < N; i++) { const a = i * 2.4, b2 = (i + 3) * 2.4; g.beginPath(); g.moveTo(C[0] + cos(a) * 70 * (1 - gather * 0.6), C[1] + sin(a) * 50 * (1 - gather * 0.6)); g.quadraticCurveTo(C[0], C[1] + 40 * sin(u * 4 + i), C[0] + cos(b2) * 70 * (1 - gather * 0.6), C[1] + sin(b2) * 50 * (1 - gather * 0.6)); g.stroke(); } }   // stretchy gum strings
    if (gather > 0.6) gumBall(g, C[0], C[1], 40 + 120 * ss((gather - 0.6) / 0.4), u, { wob: 1 });
    for (let i = 0; i < 7; i++) { const t0 = 0.5 + i * 0.35, ph = cl((u - t0) / 0.6); if (ph <= 0 || ph >= 1) continue; const x = -200 + 400 * rnd(i + 20), y = -260 + 300 * ph; g.fillStyle = `rgba(220,255,120,${1 - ph})`; g.beginPath(); g.ellipse(x, y, 9, 14, 0, 0, 7); g.fill(); } }   // acid drips
  if (mode === 'blocked') { const bx = 230, by = 150; // the ball wedged in the exit; food bits pile against it, bounce back
    for (let i = 0; i < 14; i++) { const t0 = i * 0.13, k = cl((u - t0) / 0.7); if (k <= 0) continue; const tx = 70 - 50 * (i % 5) - 24 * floor(i / 5), ty = 90 + 46 * floor(i / 5) - 20 * (i % 2), x = lerp(-120, tx, back(k, 2)), y = lerp(-280, ty, back(k, 2));
      g.save(); g.translate(x, y); g.rotate(i + u * 0.5); g.fillStyle = ['#F2C46A', '#8ED46A', '#E8803A', '#F2E2B0', '#C8A0E8'][i % 5]; g.beginPath(); g.roundRect(-22, -16, 44, 32, 10); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); g.restore(); }
    gumBall(g, bx + 4 * sin(u * 20) * cl(u), by, 130, u, { wob: 0.5, rot: 0.3 });
    const p = 0.5 + 0.5 * sin(u * 2 * PI * 1.1); g.strokeStyle = `rgba(255,60,60,${0.5 + 0.4 * p})`; g.lineWidth = 12; g.beginPath(); g.arc(bx + 120, by - 10, 56 + 14 * p, 0, 7); g.stroke(); }   // the blocked exit pulses red
  g.restore();
  if (mode === 'one') {   // a single small piece slides down the gullet, through the stomach, out the exit and along the gut, easy, a calm green trail
    const route = [...GULLET, [20, -150], [180, 60], ...EXIT].map((p) => [p[0], p[1]]), k = ss(u / 2.0), P = spline(route, 80), n = floor(k * 79), pos = P[n], nx = P[min(79, n + 1)];
    g.strokeStyle = 'rgba(120,255,170,0.55)'; g.lineWidth = 16; g.setLineDash([2, 26]); g.beginPath(); P.slice(0, n + 1).forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.stroke(); g.setLineDash([]);
    glow(g, pos[0], pos[1], 120, 'rgba(120,255,170,0.8)', 0.6); gumPiece(g, pos[0], pos[1], 1.0, atan2(nx[1] - pos[1], nx[0] - pos[0]), '#FF8FB8'); }
  g.restore();
  // the hoodie cutaway edge (depth 3, the near frame: torn + stitched)
  { const ez = 1 + 3.2 * cam; g.save(); g.translate(CX, CY); g.scale(ez, ez); g.beginPath(); g.rect(-3000, -3000, 6000, 6000); g.moveTo(600, 0); for (let i = 0; i <= 48; i++) { const a = i / 48 * PI * 2, r = 600 + 24 * sin(i * 7.3) + 12 * sin(i * 3.1); g.lineTo(cos(a) * r, sin(a) * r * 1.35); }
    g.fillStyle = shirt; g.fill('evenodd'); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); g.setLineDash([18, 16]); g.lineWidth = 5; g.strokeStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); for (let i = 0; i <= 48; i++) { const a = i / 48 * PI * 2, r = 640 + 24 * sin(i * 7.3); (i ? g.lineTo : g.moveTo).call(g, cos(a) * r, sin(a) * r * 1.35); } g.stroke(); g.setLineDash([]); g.restore(); }
  if (mode === 'blocked') { g.save(); g.globalAlpha = 0.18 + 0.12 * sin(u * 2 * PI * 1.1); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#FF3A3A'; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  grain(g, u); vig(g, 0.6, 420, 1150, CX, CY); }

// =============================================================== SCAN (a CT slice on a radiology screen) ===============================================================
export function scanBoard(g, u, o = {}) { const FA = o.fillAt ?? 1.5, sweep = cl(u / (o.sweep ?? 1.1)), q = ss((u - FA + 0.25) / 0.6), CX = 540, CY = 860;
  g.fillStyle = '#05070C'; g.fillRect(0, 0, 1080, 1920);
  // the screen bezel (the frame-in-frame lines up with the ER monitor) + reading-room glow
  g.fillStyle = lin(g, 0, 160, 0, 1700, [[0, '#1A2030'], [1, '#0B0E16']]); g.beginPath(); g.roundRect(40, 170, 1000, 1360, 36); g.fill(); g.lineWidth = 8; g.strokeStyle = '#2A3448'; g.stroke();
  g.fillStyle = '#000'; g.beginPath(); g.roundRect(70, 200, 940, 1300, 18); g.fill();
  g.save(); g.beginPath(); g.roundRect(70, 200, 940, 1300, 18); g.clip();
  // the slice (grayscale): body oval, fat ring, spine, ribs, liver (left), the stomach (right) with the bright gum ball
  const reveal = (y) => y < 200 + 1300 * sweep;
  g.save(); g.beginPath(); g.rect(0, 0, 1080, 200 + 1300 * sweep); g.clip();
  g.fillStyle = rad(g, CX, CY, 100, 470, [[0, '#7A7A7A'], [0.85, '#5A5A5A'], [1, '#2A2A2A']]); g.beginPath(); g.ellipse(CX, CY, 420, 330, 0, 0, 7); g.fill(); g.lineWidth = 16; g.strokeStyle = '#9A9A9A'; g.stroke();
  g.fillStyle = '#3A3A3A'; g.beginPath(); g.ellipse(CX, CY, 380, 292, 0, 0, 7); g.fill();
  g.fillStyle = '#E8E8E8'; g.beginPath(); g.arc(CX, CY + 220, 58, 0, 7); g.fill(); g.fillStyle = '#5A5A5A'; g.beginPath(); g.arc(CX, CY + 220, 22, 0, 7); g.fill(); g.fillStyle = '#D8D8D8'; g.fillRect(CX - 14, CY + 270, 28, 50);   // the spine
  g.strokeStyle = '#D0D0D0'; g.lineWidth = 16; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(CX, CY + 30, 300 - i * 6, s < 0 ? PI * (0.62 + i * 0.1) : PI * (0.02 + i * 0.1), s < 0 ? PI * (0.7 + i * 0.1) : PI * (0.1 + i * 0.1)); g.stroke(); }   // rib slivers
  g.fillStyle = '#8A8A8A'; smooth(g, [[CX - 330, CY - 60], [CX - 160, CY - 220], [CX - 40, CY - 180], [CX - 70, CY + 60], [CX - 220, CY + 150], [CX - 340, CY + 80]]); g.fill();   // liver
  const sx = CX + 150, sy = CY - 30, SOUT = [[-170, -120], [10, -190], [180, -110], [200, 60], [90, 170], [-100, 150], [-190, 40]].map((p) => [sx + p[0], sy + p[1]]);
  g.fillStyle = '#4E4E4E'; smooth(g, SOUT); g.fill(); g.lineWidth = 10; g.strokeStyle = '#B0B0B0'; g.stroke();
  g.save(); smooth(g, SOUT); g.clip(); const bx = sx + 70, by = sy + 30; g.fillStyle = rad(g, bx - 30, by - 30, 10, 140, [[0, '#FFFFFF'], [0.7, '#E6E6E6'], [1, '#9A9A9A']]); g.beginPath(); g.ellipse(bx, by, 125, 112, 0.3, 0, 7); g.fill(); g.restore();   // the gum ball: bright
  g.restore();
  // the sweep line
  if (sweep < 1) { const y = 200 + 1300 * sweep; g.fillStyle = lin(g, 0, y - 70, 0, y, [[0, 'rgba(80,200,255,0)'], [1, 'rgba(80,200,255,0.45)']]); g.fillRect(70, y - 70, 940, 70); g.fillStyle = '#9FE6FF'; g.fillRect(70, y - 3, 940, 6); }
  // the highlight: the stomach outline turns cyan, the ball pink; a pie beside it fills ONE quarter
  if (q > 0) { g.save(); g.globalAlpha = q; g.lineWidth = 12; g.strokeStyle = '#38D8FF'; g.setLineDash([26, 14]); g.lineDashOffset = -u * 60; smooth(g, SOUT); g.stroke(); g.setLineDash([]);
    g.save(); smooth(g, SOUT); g.clip(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(255,90,160,0.55)'; g.beginPath(); g.ellipse(sx + 70, sy + 30, 125, 112, 0.3, 0, 7); g.fill(); g.restore();
    const px = 300, py = 1280, pr = 120 * back(q, 1.4); g.fillStyle = 'rgba(56,216,255,0.15)'; g.beginPath(); g.arc(px, py, pr, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = '#38D8FF'; g.stroke();
    for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(px, py); g.lineTo(px + cos(-PI / 2 + i * PI / 2) * pr, py + sin(-PI / 2 + i * PI / 2) * pr); g.stroke(); }
    const fill = ss((u - FA) / 0.5); if (fill > 0) { g.fillStyle = '#FF5AA0'; g.beginPath(); g.moveTo(px, py); g.arc(px, py, pr - 6, -PI / 2, -PI / 2 + PI / 2 * fill); g.closePath(); g.fill(); }
    g.strokeStyle = 'rgba(255,90,160,0.8)'; g.lineWidth = 6; g.setLineDash([10, 10]); g.beginPath(); g.moveTo(px + pr * 0.6, py - pr * 0.6); g.quadraticCurveTo(sx - 60, py - 140, sx + 40, sy + 150); g.stroke(); g.setLineDash([]); g.restore(); }
  // scanner UI: corner ticks, a slice index bar (no numbers), scan lines
  g.strokeStyle = 'rgba(160,220,255,0.6)'; g.lineWidth = 5; for (const [x, y, dx, dy] of [[100, 230, 1, 1], [980, 230, -1, 1], [100, 1470, 1, -1], [980, 1470, -1, -1]]) { g.beginPath(); g.moveTo(x, y + dy * 50); g.lineTo(x, y); g.lineTo(x + dx * 50, y); g.stroke(); }
  for (let i = 0; i < 24; i++) { g.fillStyle = i === floor(fr(u * 0.5) * 24) ? '#9FE6FF' : 'rgba(160,220,255,0.25)'; g.fillRect(960, 380 + i * 34, 22, 20); }
  g.globalAlpha = 0.08; g.fillStyle = '#9FE6FF'; for (let y = 200; y < 1500; y += 6) g.fillRect(70, y, 940, 1); g.globalAlpha = 1;
  g.restore();
  grain(g, u); vig(g, 0.5, 520, 1250, CX, CY); }

// =============================================================== THROAT (profile cutaway: mouth -> gullet -> stomach) ===============================================================
// the gullet path in screen coords (mouth at the top right, down the neck to the stomach)
export const THROAT_PATH = spline([[700, 690], [610, 760], [560, 900], [548, 1100], [545, 1300], [560, 1480], [610, 1620]], 60);
export function throatBoard(g, u, o = {}) { const mode = o.mode || 'scope', open = ss((u + 0.4) / 0.6), shirt = o.shirt || '#3F8FE0';
  g.fillStyle = rad(g, 520, 900, 80, 1300, [[0, '#2A3A5A'], [0.6, '#141C30'], [1, '#070A12']]); g.fillRect(-200, -200, 1480, 2320);
  for (let i = 0; i < 30; i++) { const x = rnd(i + 11) * 1080, y = rnd(i + 31) * 1900; g.fillStyle = `rgba(140,180,255,${0.15 + 0.15 * sin(u * 2 + i)})`; g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); }
  // the body in profile: shoulders (the hoodie), the neck, the black head facing right
  g.fillStyle = shirt; g.beginPath(); g.moveTo(140, 1920); g.lineTo(170, 1300); g.quadraticCurveTo(260, 1080, 440, 1040); g.lineTo(700, 1040); g.quadraticCurveTo(880, 1080, 930, 1300); g.lineTo(960, 1920); g.closePath(); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#0E0E10'; g.beginPath(); g.moveTo(440, 1060); g.lineTo(450, 820); g.lineTo(660, 820); g.lineTo(680, 1060); g.closePath(); g.fill();
  g.beginPath(); g.ellipse(540, 560, 300, 330, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(790, 660, 80, 90, 0, 0, 7); g.fill();   // head + snout/jaw
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(690, 470, 40, 54, 0, 0, 7); g.fill(); g.fillStyle = '#111'; const eyeK = mode === 'air' || mode === 'burn' ? 1 : 0.6; g.beginPath(); g.arc(705, 482, 20 * eyeK + 4, 0, 7); g.fill();
  // the cutaway window: the mouth, the throat and the gullet down the neck + chest (pink inner tissue)
  g.save(); g.beginPath(); g.ellipse(600, 700 + 300 * (1 - open), 170 * open + 1, 230 * open + 1, 0.1, 0, 7); g.rect(470, 760, 160 * open, 1200); g.clip();
  g.fillStyle = rad(g, 590, 820, 20, 600, [[0, '#F2A0A0'], [1, '#A0404E']]); g.fillRect(300, 400, 600, 1600);
  g.fillStyle = '#C24A5A'; g.beginPath(); g.ellipse(650, 740, 120, 38, 0.15, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();   // the tongue
  strokeP(g, THROAT_PATH, 96, INK); strokeP(g, THROAT_PATH, 80, '#7A1E30'); strokeP(g, THROAT_PATH.map((p) => [p[0] - 14, p[1]]), 14, 'rgba(255,190,190,0.35)');   // the gullet (dark inside)
  for (let i = 0; i < 10; i++) { const p = THROAT_PATH[6 + i * 5]; if (!p) break; g.strokeStyle = 'rgba(255,170,170,0.3)'; g.lineWidth = 5; g.beginPath(); g.ellipse(p[0], p[1], 34, 9, 0, 0, PI); g.stroke(); }   // rings
  if (mode === 'air') { const k = cl(u / 0.6), hit = ss((u - 0.5) / 0.2); for (let i = 0; i < 10; i++) { const ph = fr(u * 1.6 + i / 10), y = lerp(1700, 860, ph * k); g.fillStyle = `rgba(225,248,255,${0.9 * (1 - ph * 0.6)})`; g.beginPath(); g.ellipse(555 + 14 * sin(i * 2 + u * 6), y, 34, 22, 0, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
      g.strokeStyle = `rgba(255,255,255,${0.8 * (1 - ph)})`; g.lineWidth = 8; g.beginPath(); g.moveTo(555, y + 30); g.lineTo(555, y + 90); g.stroke(); }   // the air shoves up
    if (hit > 0) { const rp = fr(u * 1.3); g.strokeStyle = `rgba(255,240,180,${0.9 * (1 - rp)})`; g.lineWidth = 18 * (1 - rp) + 4; g.beginPath(); g.arc(560, 820, 40 + 220 * rp, 0, 7); g.stroke(); g.fillStyle = `rgba(255,240,200,${0.6 * (1 - hit)})`; g.beginPath(); g.arc(565, 820, 40 + 160 * hit, 0, 7); g.fill(); }
    if (o.tear) { const tk = ss((u - (o.tearAt ?? 0.8)) / 0.4); if (tk > 0) { glow(g, 515, 850, 160, 'rgba(255,230,80,0.9)', 0.8 * tk); for (const [lw, c] of [[22, INK], [12, '#FFE14A']]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(525, 780); g.lineTo(495, 830); g.lineTo(535, 860); g.lineTo(500, 910); g.lineTo(530, 940); g.stroke(); }
      for (let i = 0; i < 12; i++) { const ph = fr(u * 0.8 + i / 12) * tk, a = PI * (0.6 + 0.8 * rnd(i)); g.fillStyle = `rgba(220,245,255,${0.5 * (1 - ph)})`; g.strokeStyle = `rgba(255,255,255,${0.95 * (1 - ph)})`; g.lineWidth = 5; g.beginPath(); g.arc(510 + cos(a) * 200 * ph, 850 + sin(a) * 260 * ph, 16 + 14 * rnd(i), 0, 7); g.fill(); g.stroke(); } } } }   // air leaks into the neck: bubbles
  g.restore();
  // the scope: a black tube with a light at its tip, fed in from the mouth (mode scope); the claw pulls the ball up + out (mode pull)
  const ballR = 62, mouth = [760, 700], ext = [920, 610];
  if (mode === 'scope' || mode === 'pull') { const depth = mode === 'scope' ? ss(u / 1.6) : 1 - ss((u - 0.35) / 1.1), n = floor(depth * (THROAT_PATH.length - 1)), tip = THROAT_PATH[n];
    const P = [[1180, 520], ext, mouth, ...THROAT_PATH.slice(0, n + 1)]; strokeP(g, P, 30, INK); strokeP(g, P, 20, '#2B2F38'); strokeP(g, P.map((p) => [p[0] - 4, p[1] - 4]), 5, 'rgba(255,255,255,0.35)');
    glow(g, tip[0], tip[1], 120, 'rgba(255,250,210,0.95)', 0.9); g.fillStyle = '#FFFBE6'; g.beginPath(); g.arc(tip[0], tip[1], 12, 0, 7); g.fill();
    if (mode === 'pull') { const clamp2 = ss(u / 0.3), out = ss((u - 1.45) / 0.35), bp = out > 0 ? [lerp(mouth[0], 1000, out), lerp(mouth[1], 560, out)] : [tip[0], tip[1] + ballR * 0.7];
      if (out <= 0 && n > 2) { const bulge = THROAT_PATH[max(0, n - 1)]; g.save(); g.strokeStyle = 'rgba(255,120,150,0.5)'; g.lineWidth = 8; g.beginPath(); g.ellipse(bulge[0], bulge[1] + 20, 64, 40, 0, 0, 7); g.stroke(); g.restore(); }   // the throat stretches as it passes
      gumBall(g, bp[0], bp[1], ballR * (out > 0 ? 1 + 0.6 * out : 1), u, { wob: 1 });
      g.strokeStyle = '#C9CED6'; g.lineWidth = 7; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(tip[0], tip[1]); g.quadraticCurveTo(tip[0] + s * 40 * (1 - 0.5 * clamp2), tip[1] + 30, bp[0] + s * ballR * 0.6, bp[1]); g.stroke(); }
      if (out > 0.6) { const pk = ss((out - 0.6) / 0.4); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; g.strokeStyle = `rgba(255,230,120,${1 - pk})`; g.lineWidth = 8; g.beginPath(); g.moveTo(1000 + cos(a) * 120 * pk, 560 + sin(a) * 120 * pk); g.lineTo(1000 + cos(a) * 170 * pk, 560 + sin(a) * 170 * pk); g.stroke(); } } }
    else if (n >= THROAT_PATH.length - 3) gumBall(g, THROAT_PATH.at(-1)[0] + 30, THROAT_PATH.at(-1)[1] + 70, 120, u, { wob: 0.4 });
    // the camera view (fisheye inset, top-left): a pink tunnel rushing by, then the pink wall of gum
    if (mode === 'scope') { const cx = 250, cy = 380, R = 170; g.save(); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.clip(); g.fillStyle = '#3A0A14'; g.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      for (let i = 0; i < 9; i++) { const ph = fr(i / 9 + u * 1.3 * (1 - depth * 0.6)), r = R * 1.6 * ph * ph; g.strokeStyle = `rgba(255,${150 + 60 * ph},${160 + 40 * ph},${0.9 * ph})`; g.lineWidth = 6 + 18 * ph; g.beginPath(); g.ellipse(cx + 14 * sin(u * 2), cy + 10 * cos(u * 1.6), r, r * 0.92, 0, 0, 7); g.stroke(); }
      glow(g, cx, cy, R, 'rgba(255,240,200,0.6)', 0.6); if (depth > 0.85) { g.globalAlpha = ss((depth - 0.85) / 0.15); gumBall(g, cx, cy + 20, R * 0.9, u); g.globalAlpha = 1; } g.restore();
      g.lineWidth = 12; g.strokeStyle = INK; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke(); g.lineWidth = 5; g.strokeStyle = '#E8EEF4'; g.beginPath(); g.arc(cx, cy, R + 10, 0, 7); g.stroke();
      g.fillStyle = '#FF3A3A'; g.beginPath(); g.arc(cx + R * 0.62, cy - R * 0.62, 12 * (0.6 + 0.4 * (sin(u * 8) > 0)), 0, 7); g.fill(); }   // REC dot
  }
  if (mode === 'burn') { const k = cl(u / 0.5); for (let i = 0; i < 16; i++) { const ph = fr(u * 1.2 + i / 16), p = THROAT_PATH[floor(ph * 25)]; g.fillStyle = `rgba(255,${120 + 100 * rnd(i)},40,${0.85 * k * (1 - ph)})`; g.beginPath(); g.ellipse(p[0] + 30 * sin(i + u * 5), p[1], 18, 30, 0, 0, 7); g.fill(); } glow(g, 640, 760, 300, 'rgba(255,90,30,0.8)', 0.7 * k); }
  grain(g, u); vig(g, 0.55, 460, 1200, 560, 900); }

// =============================================================== SNOW (the gum-snowman gag) ===============================================================
export function snowBoard(g, u, o = {}) { const L = [0.15, 0.55, 0.9], land = (i) => cl((u - L[i]) / 0.35);
  g.fillStyle = lin(g, 0, 0, 0, 1300, [[0, '#7FB6E8'], [0.6, '#BFDDF5'], [1, '#EAF4FB']]); g.fillRect(0, 0, 1080, 1920);
  // far mountains, near hill, pines
  g.fillStyle = '#D8E6F2'; path(g, [[-50, 1150], [180, 760], [330, 950], [520, 700], [760, 980], [920, 820], [1130, 1150]]); g.fill(); g.fillStyle = '#FFFFFF'; path(g, [[150, 800], [180, 760], [215, 805], [195, 820]]); g.fill(); path(g, [[490, 740], [520, 700], [555, 748]]); g.fill();
  for (let i = 0; i < 9; i++) { const x = 40 + i * 125 + 30 * rnd(i), y = 1150 - 20 * rnd(i + 3), s = 0.7 + 0.5 * rnd(i + 5); g.fillStyle = '#2E6A5A'; path(g, [[x, y - 220 * s], [x - 70 * s, y], [x + 70 * s, y]]); g.fill(); g.fillStyle = '#FFFFFF'; path(g, [[x, y - 220 * s], [x - 28 * s, y - 140 * s], [x + 28 * s, y - 140 * s]]); g.fill(); }
  g.fillStyle = lin(g, 0, 1100, 0, 1920, [[0, '#FFFFFF'], [1, '#D6E6F4']]); g.beginPath(); g.moveTo(0, 1180); g.quadraticCurveTo(540, 1060, 1080, 1180); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.closePath(); g.fill();
  // the snowman of GUM: three pink balls roll in from the right and stack (squash on landing), the snow trail behind the first
  const BX = 540, R = [230, 170, 120], Y = [1460, 1460 - 230 - 150, 1460 - 230 - 300 - 115];
  { const k = land(0), x = lerp(1400, BX, ss(k)); if (k < 1) { g.strokeStyle = 'rgba(190,210,230,0.8)'; g.lineWidth = 60; g.beginPath(); g.moveTo(1200, 1690); g.lineTo(x, 1690); g.stroke(); }
    g.fillStyle = 'rgba(120,150,190,0.35)'; g.beginPath(); g.ellipse(x, 1690, 230, 40, 0, 0, 7); g.fill(); gumBall(g, x, Y[0], R[0], u, { rot: (1 - ss(k)) * 6 }); }
  for (const i of [1, 2]) { const k = land(i); if (k <= 0) continue; const drop = back(k, 1.6), y = lerp(Y[i] - 900, Y[i], min(1, drop)), sq = k >= 1 ? 0.12 * exp(-(u - L[i] - 0.35) * 7) * sin((u - L[i]) * 30) : 0;
    g.save(); g.translate(BX, y); g.scale(1 + sq, 1 - sq); gumBall(g, 0, 0, R[i], u); g.restore(); }
  if (land(2) >= 1) { const h = ss((u - 1.3) / 0.3), hy = Y[2] - R[2] - 20;
    // a silver wrapper hat, button eyes, a smile, stick arms, a scarf
    g.save(); g.translate(BX, hy - 40 * (1 - h)); g.globalAlpha = h; g.fillStyle = lin(g, -90, 0, 90, 0, [[0, '#9AA4B0'], [0.5, '#F4F8FB'], [1, '#8A94A0']]); g.beginPath(); g.moveTo(-110, 0); g.lineTo(110, 0); g.lineTo(80, -24); g.lineTo(70, -150); g.lineTo(-70, -150); g.lineTo(-80, -24); g.closePath(); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.restore();
    g.fillStyle = INK; for (const s of [-1, 1]) { g.beginPath(); g.arc(BX + s * 42, Y[2] - 20, 16, 0, 7); g.fill(); } g.lineWidth = 8; g.strokeStyle = INK; g.beginPath(); g.arc(BX, Y[2] + 20, 46, 0.2 * PI, 0.8 * PI); g.stroke();
    g.strokeStyle = '#6A4A2E'; g.lineWidth = 16; g.lineCap = 'round'; for (const s of [-1, 1]) { const wv = 0.2 * sin(u * 4 + s); g.beginPath(); g.moveTo(BX + s * 150, Y[1]); g.lineTo(BX + s * 330, Y[1] - 120 + 40 * wv); g.lineTo(BX + s * 380, Y[1] - 170 + 40 * wv); g.stroke(); }
    // the bubble: it grows from his smile and POPS
    const b = cl((u - 1.6) / 0.9); if (b > 0 && b < 1) { const r = 30 + 150 * ss(b); g.fillStyle = 'rgba(255,140,190,0.65)'; g.beginPath(); g.arc(BX, Y[2] + 40 + r * 0.3, r, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(BX - r * 0.4, Y[2] + 40 - r * 0.15, r * 0.2, r * 0.1, -0.6, 0, 7); g.fill(); }
    if (b >= 1) { const pk = cl((u - 2.5) / 0.35); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; g.fillStyle = `rgba(255,120,180,${1 - pk})`; g.beginPath(); g.ellipse(BX + cos(a) * 200 * pk, Y[2] + 90 + sin(a) * 200 * pk, 26, 12, a, 0, 7); g.fill(); } } }
  // snow falling (two depths)
  for (let i = 0; i < 70; i++) { const d = i % 2 ? 1 : 0.6, x = fr(rnd(i) + 0.05 * sin(u + i)) * 1080, y = fr(rnd(i + 50) + u * 0.12 * d) * 1920; g.fillStyle = `rgba(255,255,255,${0.6 + 0.3 * d})`; g.beginPath(); g.arc(x, y, 4 + 5 * d, 0, 7); g.fill(); }
  // a landing puff of snow
  for (const i of [1, 2]) { const k = cl((u - L[i] - 0.35) / 0.5); if (k <= 0 || k >= 1) continue; for (let j = 0; j < 8; j++) { const a = PI + j / 7 * PI; g.fillStyle = `rgba(255,255,255,${0.9 * (1 - k)})`; g.beginPath(); g.arc(BX + cos(a) * (R[i] + 80 * k), Y[i] + R[i] * 0.9 + sin(a) * 40 * k, 26 * (1 - k * 0.5), 0, 7); g.fill(); } }
  grain(g, u); vig(g, 0.3, 600, 1300); }

// =============================================================== LUNGS (a pressure chamber: the lungs squeeze, the air jams against a shut nose + mouth) ===============================================================
// o.mode 'push' (blocked sneeze: air packs up the windpipe, the dial climbs) | 'breathe' (calm in/out) | 'collapse' (o.side lung deflates)
export function lungsBoard(g, u, o = {}) { const mode = o.mode || 'push', k = ss((u + 0.4) / 0.7), CX = 540, push = mode === 'push' ? ss(u / 1.6) : 0;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#0B2A3A'], [0.5, '#12475A'], [1, '#08202C']]); g.fillRect(0, 0, 1080, 1920);
  g.strokeStyle = 'rgba(120,220,240,0.08)'; g.lineWidth = 2; for (let x = 0; x <= 1080; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1920); g.stroke(); } for (let y = 0; y <= 1920; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); }
  // the head in profile at the top: a shut mouth, a fist pinching the nose (the cap on the system)
  g.save(); g.translate(CX - 40, 330); g.fillStyle = '#0E0E10'; g.beginPath(); g.ellipse(0, 0, 230, 250, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(190, 60, 70, 80, 0, 0, 7); g.fill();
  g.fillStyle = '#FFF'; g.beginPath(); g.ellipse(120, -40, 34, 44, 0, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(128 + 4 * push, -34, 16 + 6 * push, 0, 7); g.fill();
  const puff = 1 + 0.25 * push + 0.05 * sin(u * 30) * push; g.fillStyle = '#1C1C20'; g.beginPath(); g.ellipse(150, 110, 70 * puff, 55 * puff, 0, 0, 7); g.fill();   // the cheek puffs
  g.fillStyle = shade(o.shirt || '#E8503A', -0.1); g.beginPath(); g.roundRect(230, -10 + 2 * sin(u * 40) * push, 120, 90, 30); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();   // the fist on the nose
  g.strokeStyle = '#FF5A4E'; g.lineWidth = 8; g.beginPath(); g.moveTo(205, 140); g.lineTo(255, 140); g.stroke(); g.restore();
  // the windpipe from the throat down to the split + the bronchial tree
  const TP = [[CX + 40, 560], [CX + 20, 760], [CX, 960], [CX, 1080]], bulge = 1 + 0.35 * push * (0.8 + 0.2 * sin(u * 20));
  const P = spline(TP, 30); strokeP(g, P, 92 * bulge + 16, INK); strokeP(g, P, 92 * bulge, '#E8C6C0'); for (let i = 2; i < 30; i += 3) { const p = P[i]; g.strokeStyle = 'rgba(160,110,110,0.6)'; g.lineWidth = 7; g.beginPath(); g.ellipse(p[0], p[1], 44 * bulge, 8, 0, 0, PI); g.stroke(); }
  // the two lungs (squeezing in on the push)
  const sq = mode === 'push' ? 1 - 0.12 * push * (0.6 + 0.4 * sin(u * 6)) : mode === 'breathe' ? 1 + 0.06 * sin(u * 2 * PI * 0.4) : 1;
  for (const sd of [-1, 1]) { const col = mode === 'collapse' && sd === (o.side || 1) ? 1 - 0.55 * ss(u / 1.4) : 1; g.save(); g.translate(CX + sd * 250, 1350); g.scale(sd * sq * col * k, sq * (0.6 + 0.4 * col) * k);
    g.beginPath(); g.moveTo(-40, -380); g.bezierCurveTo(110, -420, 230, -170, 240, 80); g.bezierCurveTo(245, 330, 140, 430, -20, 410); g.bezierCurveTo(-120, 390, -150, 210, -130, 0); g.bezierCurveTo(-120, -220, -140, -350, -40, -380); g.closePath();
    g.fillStyle = rad(g, 40, -140, 20, 460, [[0, '#FFC4CC'], [0.6, '#E87A90'], [1, '#8A2E4A']]); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
    g.save(); g.clip(); g.lineCap = 'round'; const tree = (x, y, a, len, w, d) => { if (d > 4) return; const x2 = x + cos(a) * len, y2 = y + sin(a) * len; g.strokeStyle = `rgba(150,40,70,${0.75 - d * 0.1})`; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke(); tree(x2, y2, a - 0.45, len * 0.72, w * 0.68, d + 1); tree(x2, y2, a + 0.4, len * 0.72, w * 0.68, d + 1); };
    tree(-110, -260, 1.2, 150, 22, 0); g.fillStyle = 'rgba(255,255,255,0.25)'; g.beginPath(); g.ellipse(60, -200, 50, 110, 0.3, 0, 7); g.fill(); g.restore(); g.restore(); }
  // the air: particles race up the windpipe and PACK under the shut mouth (denser + faster with the push), arrows bounce back
  if (mode === 'push') { for (let i = 0; i < 46; i++) { const ph = fr(rnd(i) + u * (0.5 + 0.9 * push)), lane = (rnd(i + 9) - 0.5) * 50 * bulge, pk = min(1, ph * (1 + push)); const p = along(TP.slice().reverse(), pk), y = max(560 + (i % 9) * 10 * (1 - push), p[1]);
      g.fillStyle = 'rgba(220,250,255,0.85)'; g.beginPath(); g.arc(p[0] + lane, y, 9, 0, 7); g.fill(); }
    for (const sd of [-1, 1]) { const a = 0.4 + 0.6 * push * (0.5 + 0.5 * sin(u * 9 + sd)); g.strokeStyle = `rgba(255,240,120,${a})`; g.lineWidth = 14; g.beginPath(); g.moveTo(CX + 40 + sd * 70, 600); g.lineTo(CX + 40 + sd * 130, 520); g.lineTo(CX + 40 + sd * 110, 560); g.stroke(); } }
  if (mode === 'breathe') for (let i = 0; i < 20; i++) { const ph = fr(rnd(i) + u * 0.4), p = along(TP, sin(u * 2 * PI * 0.4) > 0 ? ph : 1 - ph); g.fillStyle = 'rgba(220,250,255,0.7)'; g.beginPath(); g.arc(p[0] + (rnd(i + 3) - 0.5) * 40, p[1], 7, 0, 7); g.fill(); }
  // the pressure dial (no numbers): the needle climbs into the red
  { const x = 860, y = 1700, r = 120, a = PI * (1.15 + 0.7 * (mode === 'push' ? push : 0.2) + 0.03 * sin(u * 40) * push); g.fillStyle = '#E8EEF2'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
    for (const [a0, a1, c] of [[1.1, 1.45, '#3CF08A'], [1.45, 1.7, '#FFD21F'], [1.7, 1.9, '#FF4A4A']]) { g.strokeStyle = c; g.lineWidth = 22; g.beginPath(); g.arc(x, y, r - 26, PI * a0, PI * a1); g.stroke(); }
    g.strokeStyle = INK; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + cos(a) * (r - 30), y + sin(a) * (r - 30)); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill(); }
  grain(g, u); vig(g, 0.5, 520, 1250); }

// =============================================================== HURRICANE (gag: a hurricane trapped in a jar he's holding shut, on a stormy beach) ===============================================================
export function hurricaneBoard(g, u, o = {}) { const shirt = o.shirt || '#E8503A', strain = 0.5 + 0.5 * sin(u * 23), pop = o.popAt != null ? ss((u - o.popAt) / 0.25) : 0;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#1A2238'], [0.45, '#3A4A6A'], [0.62, '#5A6A80'], [1, '#C8B488']]); g.fillRect(0, 0, 1080, 1920);
  if (fr(u * 0.7) < 0.06) { g.fillStyle = 'rgba(230,240,255,0.35)'; g.fillRect(0, 0, 1080, 1920); }   // a far lightning flash (slow: under 3 per second)
  for (let i = 0; i < 6; i++) { const x = fr(rnd(i) - u * 0.08) * 1400 - 160, y = 160 + i * 90; g.fillStyle = 'rgba(20,26,44,0.55)'; g.beginPath(); g.ellipse(x, y, 260, 60, 0, 0, 7); g.fill(); }
  for (let r2 = 0; r2 < 5; r2++) { const y = 1150 + r2 * 60; g.fillStyle = ['#2A4A62', '#2E5670', '#33627E', '#3A6E8A', '#C8B488'][r2]; g.beginPath(); g.moveTo(0, 1920); for (let x = 0; x <= 1080; x += 20) g.lineTo(x, y + 18 * sin(x * 0.012 + u * (2 + r2 * 0.4) + r2)); g.lineTo(1080, 1920); g.closePath(); g.fill(); }
  for (const [x, s] of [[110, 1], [980, 0.8]]) { const b = 0.35 + 0.1 * sin(u * 3 + x); g.save(); g.translate(x, 1330); g.scale(s, s); g.strokeStyle = '#5A3E26'; g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(60 * b, -260, 220 * b, -460); g.stroke();
    for (let i = 0; i < 6; i++) { const a = -0.2 + i * 0.55 + b * 1.2; g.strokeStyle = '#2E6A3A'; g.lineWidth = 26; g.beginPath(); g.moveTo(220 * b, -460); g.quadraticCurveTo(220 * b + cos(a) * 120, -460 + sin(a) * 40 - 60, 220 * b + cos(a) * 230, -460 + sin(a) * 120 + 40); g.stroke(); } g.restore(); }
  g.strokeStyle = 'rgba(200,220,255,0.45)'; g.lineWidth = 3; for (let i = 0; i < 80; i++) { const x = fr(rnd(i) + u * 0.9) * 1300 - 100, y = fr(rnd(i + 40) + u * 1.6) * 1920; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 40, y + 70); g.stroke(); }
  // HIM behind the jar: the black head (strained eyes, puffed cheeks), the hoodie shoulders, both fists clamping the lid
  const JX = 540, JY = 1250, jr = 250 * (1 + 0.03 * strain);
  g.fillStyle = shirt; g.beginPath(); g.moveTo(170, 1920); g.lineTo(220, 1080); g.quadraticCurveTo(540, 980, 860, 1080); g.lineTo(910, 1920); g.closePath(); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#0E0E10'; g.beginPath(); g.arc(JX, 640, 230, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = 'rgba(255,255,255,0.7)'; g.stroke();
  for (const sd of [-1, 1]) { g.fillStyle = '#FFF'; g.beginPath(); g.ellipse(JX + sd * 80, 600, 44, 54 + 6 * strain, 0, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(JX + sd * 80, 610, 16, 0, 7); g.fill(); g.strokeStyle = '#FFF'; g.lineWidth = 9; g.beginPath(); g.moveTo(JX + sd * 130, 520); g.lineTo(JX + sd * 40, 545); g.stroke(); }
  g.fillStyle = '#1C1C20'; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(JX + sd * 150, 720, 70 + 10 * strain, 56, 0, 0, 7); g.fill(); }
  g.save(); g.translate(JX + 4 * sin(u * 37), JY); g.fillStyle = 'rgba(40,54,80,0.96)'; g.beginPath(); g.roundRect(-jr, -jr * 1.05, 2 * jr, 2.1 * jr, 60); g.fill(); g.lineWidth = 12; g.strokeStyle = 'rgba(230,245,255,0.9)'; g.stroke();
  g.save(); g.beginPath(); g.roundRect(-jr + 10, -jr * 1.05 + 10, 2 * jr - 20, 2.1 * jr - 20, 52); g.clip();
  for (let b2 = 0; b2 < 5; b2++) { g.strokeStyle = `rgba(235,240,250,${0.75 - b2 * 0.1})`; g.lineWidth = 34 - b2 * 4; g.beginPath(); for (let i = 0; i < 80; i++) { const a = i * 0.13 + u * 6 + b2 * 1.26, r = 30 + i * 3.2, x = cos(a) * r, y = sin(a) * r * 0.8; if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke(); }
  g.fillStyle = '#0E1420'; g.beginPath(); g.arc(0, 0, 26, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.roundRect(-jr + 30, -jr * 0.9, 40, jr * 1.6, 20); g.fill();
  if (fr(u * 2.3) < 0.12) { g.strokeStyle = '#FFF27A'; g.lineWidth = 6; g.beginPath(); g.moveTo(-120, -160); g.lineTo(-60, -60); g.lineTo(-100, -40); g.lineTo(-20, 80); g.stroke(); }
  g.restore();
  const crack = ss((u - 0.6) / 1.4); if (crack > 0) { g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 5; for (let c = 0; c < 4; c++) { g.beginPath(); let x = -jr + 30 + c * 140, y = -jr * 0.9; g.moveTo(x, y); for (let s2 = 0; s2 < 6 * crack; s2++) { x += 30 * (rnd(c * 9 + s2) - 0.5); y += 40; g.lineTo(x, y); } g.stroke(); } }
  const lift = 14 * strain + 300 * pop; g.save(); g.translate(0, -jr * 1.05 - 30 - lift); g.rotate(pop * 0.8);
  g.fillStyle = lin(g, -jr, 0, jr, 0, [[0, '#8A94A0'], [0.5, '#E8EEF4'], [1, '#7A8490']]); g.beginPath(); g.moveTo(-jr - 20, 30); g.quadraticCurveTo(0, -40 - 30 * strain, jr + 20, 30); g.lineTo(jr + 20, 60); g.lineTo(-jr - 20, 60); g.closePath(); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); g.restore();
  for (const sd of [-1, 1]) { g.fillStyle = '#0E0E10'; g.beginPath(); g.roundRect(sd * 150 - 70, -jr * 1.05 - 90 - lift * (1 - pop), 140, 100, 40); g.fill(); g.fillStyle = shirt; g.beginPath(); g.roundRect(sd * 150 - 60, -jr * 1.05 + 4 - lift * (1 - pop), 120, 120, 30); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); }
  for (let i = 0; i < 6; i++) { const ph = fr(u * 2 + i / 6), sd = i % 2 ? 1 : -1; g.strokeStyle = `rgba(230,240,255,${0.8 * (1 - ph) * (0.3 + strain * 0.7)})`; g.lineWidth = 8; g.beginPath(); g.moveTo(sd * (jr + 10), -jr * 1.05); g.quadraticCurveTo(sd * (jr + 120 * ph), -jr * 1.05 - 120 * ph, sd * (jr + 260 * ph), -jr * 1.05 - 40); g.stroke(); }
  g.restore(); grain(g, u); vig(g, 0.45, 560, 1300); }

// =============================================================== DAYS (a tear-off wall calendar: pages rip off on a cork wall; a side vignette per day) ===============================================================
// o.pages = ['DAY 2', 'DAY 3'] (or weekday names: only what the script says), o.flipAt = [u1, u2, ...] (when each page tears), o.vig = 'pain' | 'blur' | 'twist' | 'memory' | 'blank' | null,
// o.light = 'day' | 'night' (the wall's mood). Words on the pages are the script's own words.
export function daysBoard(g, u, o = {}) { const pages = o.pages || ['DAY 1'], flips = o.flipAt || [], night = o.light === 'night', n = flips.filter((f) => u >= f).length, cur = min(pages.length - 1, n);
  g.fillStyle = night ? lin(g, 0, 0, 0, 1920, [[0, '#1A1830'], [1, '#0C0A18']]) : lin(g, 0, 0, 0, 1920, [[0, '#F2E2C4'], [1, '#D8BE94']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 260; i++) { g.fillStyle = night ? `rgba(120,110,180,${0.08 * rnd(i)})` : `rgba(120,80,40,${0.12 * rnd(i)})`; g.beginPath(); g.arc(rnd(i + 3) * 1080, rnd(i + 7) * 1920, 3 + 5 * rnd(i + 1), 0, 7); g.fill(); }   // cork / plaster speckle
  // the light: a window patch sweeping across the wall (day) or a moon-blue patch + a lamp pool (night); it moves with every page = time passing
  { const sweep = fr(u * 0.15 + n * 0.37); g.save(); g.globalCompositeOperation = night ? 'lighter' : 'source-over'; g.fillStyle = night ? 'rgba(80,110,220,0.18)' : 'rgba(255,240,200,0.35)'; g.beginPath(); g.moveTo(-200 + 900 * sweep, 200); g.lineTo(200 + 900 * sweep, 200); g.lineTo(520 + 900 * sweep, 1500); g.lineTo(120 + 900 * sweep, 1500); g.closePath(); g.fill(); g.restore(); }
  const CX = o.vig ? 380 : 540, CY = 760, W = 520, H = 620;
  // the calendar: a backing card, a red header band, a spiral, the stack of pages (current on top), the torn page flying off
  g.save(); g.translate(CX, CY); g.rotate(-0.03); g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.roundRect(-W / 2 + 14, -H / 2 + 18, W, H, 16); g.fill();
  g.fillStyle = '#2B2F38'; g.beginPath(); g.roundRect(-W / 2, -H / 2, W, H, 16); g.fill();
  for (let i = 0; i < 4; i++) { g.fillStyle = '#F7F4EC'; g.beginPath(); g.roundRect(-W / 2 + 14 + i * 3, -H / 2 + 90 + i * 4, W - 28, H - 104, 8); g.fill(); g.lineWidth = 2; g.strokeStyle = 'rgba(0,0,0,0.2)'; g.stroke(); }
  g.fillStyle = '#D8323C'; g.beginPath(); g.roundRect(-W / 2, -H / 2, W, 96, [16, 16, 0, 0]); g.fill(); for (let i = 0; i < 9; i++) { g.fillStyle = '#C9CED6'; g.beginPath(); g.ellipse(-W / 2 + 50 + i * 53, -H / 2 + 6, 9, 20, 0, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); }
  const page = (txt, a = 1) => { g.save(); g.globalAlpha *= a; g.font = '900 120px "Arial Black", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; const words = String(txt).split(' ');
    if (words.length > 1) { g.fillStyle = '#2B2F38'; g.font = '900 70px "Arial Black", Arial'; g.fillText(words[0], 0, -10); g.fillStyle = '#D8323C'; g.font = '900 200px "Arial Black", Arial'; g.fillText(words.slice(1).join(' '), 0, 150); } else { g.fillStyle = '#2B2F38'; g.fillText(txt, 0, 80); } g.restore(); };
  page(pages[cur]);
  const lf = flips[n - 1]; if (n > 0 && u - lf < 0.6) { const k = ss((u - lf) / 0.6); g.save(); g.translate(260 * k, -H / 2 + 100 + 500 * k * k); g.rotate(1.2 * k); g.globalAlpha = 1 - k * 0.6; g.fillStyle = '#F7F4EC'; g.beginPath(); g.roundRect(-W / 2 + 14, 0, W - 28, H - 104, 8); g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); g.translate(0, H / 2 - 100); page(pages[n - 1]); g.restore(); }
  g.lineWidth = 8; g.strokeStyle = INK; g.beginPath(); g.roundRect(-W / 2, -H / 2, W, H, 16); g.stroke(); g.restore();
  // the vignette beside it (the day's symptom, drawn not written): his black head in a round frame
  if (o.vig) { const vx = 800, vy = 1320, R = 210, s2 = sin(u * 2); g.save(); g.fillStyle = night ? '#25233F' : '#FFF7E8'; g.beginPath(); g.arc(vx, vy, R + 18, 0, 7); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.arc(vx, vy, R, 0, 7); g.clip();
    g.fillStyle = o.shirt || '#4A6AC8'; g.beginPath(); g.ellipse(vx, vy + 260, 240, 140, 0, 0, 7); g.fill(); g.fillStyle = '#0E0E10'; g.beginPath(); g.arc(vx, vy - 10, 130, 0, 7); g.fill();
    const eye = (dx, sx = 1, sy = 1) => { g.fillStyle = '#FFF'; g.beginPath(); g.ellipse(vx + dx, vy - 30, 26 * sx, 32 * sy, 0, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(vx + dx + 4, vy - 26, 11 * min(sx, sy), 0, 7); g.fill(); };
    if (o.vig === 'pain') { eye(-40, 1, 0.35); eye(40, 1, 0.35); const p = 0.5 + 0.5 * sin(u * 8); g.fillStyle = `rgba(255,70,60,${0.5 + 0.3 * p})`; g.beginPath(); g.ellipse(vx + 10, vy + 120, 70 + 20 * p * min(1, n + 0.3), 40, 0, 0, 7); g.fill();
      for (let i = 0; i < 5; i++) { const a = -PI / 2 + (i - 2) * 0.5; g.strokeStyle = '#FF4A3A'; g.lineWidth = 8; g.beginPath(); g.moveTo(vx + 10 + cos(a) * 90, vy + 110 + sin(a) * 60); g.lineTo(vx + 10 + cos(a) * (120 + 20 * p), vy + 110 + sin(a) * (80 + 20 * p)); g.stroke(); } }
    if (o.vig === 'blur') { g.globalAlpha = 0.5; eye(-40 + 8 * s2, 1.1, 1.1); eye(40 + 8 * s2, 1.1, 1.1); g.globalAlpha = 0.5; eye(-40 - 8 * s2, 1.1, 1.1); eye(40 - 8 * s2, 1.1, 1.1); g.globalAlpha = 1; }
    if (o.vig === 'twist') { eye(-40, 1, 0.5); eye(40, 1, 0.5); g.strokeStyle = '#FFF'; g.lineWidth = 8; g.beginPath(); g.moveTo(vx - 80, vy - 80); g.lineTo(vx - 15, vy - 60); g.moveTo(vx + 80, vy - 80); g.lineTo(vx + 15, vy - 60); g.stroke();   // grumpy brows
      g.strokeStyle = '#FFE14A'; g.lineWidth = 9; g.beginPath(); for (let i = 0; i <= 60; i++) { const a = i * 0.35 + u * 4, r = 8 + i * 0.9; const x = vx + 30 + cos(a) * r * (i % 7 === 0 ? 1.4 : 1), y = vy + 90 + sin(a) * r * 0.5; if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke(); }   // a knotted squiggle out of his mouth
    if (o.vig === 'memory') { eye(-40, 0.9, 0.8); eye(40, 0.9, 0.8); for (let i = 0; i < 3; i++) { const k = fr(u * 0.35 + i / 3), x = vx - 60 + i * 60, y = vy - 120 - 200 * k; g.save(); g.globalAlpha = 1 - k; g.translate(x, y); g.rotate((i - 1) * 0.3 + k); g.fillStyle = '#FFF'; g.fillRect(-36, -28, 72, 56); g.fillStyle = ['#7FB8E8', '#F2B860', '#9AD96A'][i]; g.fillRect(-28, -20, 56, 34); g.lineWidth = 4; g.strokeStyle = INK; g.strokeRect(-36, -28, 72, 56); g.restore(); } }   // memories (little photos) drifting out + fading
    if (o.vig === 'blank') { eye(-40, 0.8, 0.8); eye(40, 0.8, 0.8); g.strokeStyle = '#FFF'; g.lineWidth = 8; g.beginPath(); g.moveTo(vx - 40, vy + 70); g.lineTo(vx + 40, vy + 70); g.stroke(); }
    g.restore(); g.lineWidth = 10; g.strokeStyle = INK; g.beginPath(); g.arc(vx, vy, R, 0, 7); g.stroke();
    g.strokeStyle = night ? 'rgba(200,200,255,0.4)' : 'rgba(90,60,30,0.5)'; g.lineWidth = 6; g.setLineDash([14, 12]); g.beginPath(); g.moveTo(CX + 150, CY + 330); g.quadraticCurveTo(CX + 300, CY + 420, vx - R * 0.8, vy - R * 0.6); g.stroke(); g.setLineDash([]); }
  // a push pin + string at the calendar top
  g.fillStyle = '#E8303A'; g.beginPath(); g.arc(CX, CY - 340, 22, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
  grain(g, u); vig(g, night ? 0.6 : 0.35, 520, 1300); }

// =============================================================== EYE (a cross-section of the eye: cornea, lens, retina; light rays; modes) ===============================================================
// o.mode 'focus' (rays miss the retina: a blurred picture on it), 'germs' (germs eat an open sore into the cornea), 'hole' (the sore goes through: a pop), 'lens' (a contact lens sealed on the cornea)
export function eyeBoard(g, u, o = {}) { const mode = o.mode || 'focus', CX = 600, CY = 900, R = 360, k = ss((u + 0.3) / 0.6), VV = !!o.vivid;   // o.vivid (s196 color fix 11-26): a deep saturated ground + an inflamed red eye + neon germs (GOLD: dark ground, ONE vivid subject)
  g.fillStyle = rad(g, CX, CY, 60, 1300, VV ? [[0, '#6A1240'], [0.55, '#3A0828'], [1, '#160410']] : [[0, '#3A1E2A'], [0.6, '#1E0E18'], [1, '#08040A']]); g.fillRect(0, 0, 1080, 1920);
  // the eyeball (white sclera ring, choroid, the jelly), the optic nerve to the right
  g.save(); g.translate(CX, CY); g.scale(k, k);
  g.strokeStyle = INK; g.lineWidth = 70; g.beginPath(); g.moveTo(R * 0.9, 0); g.bezierCurveTo(R * 1.3, 20, R * 1.5, 160, R * 1.8, 260); g.stroke(); g.strokeStyle = '#F2C8B0'; g.lineWidth = 54; g.stroke();
  g.fillStyle = '#F4F0EA'; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#C24A5A'; g.beginPath(); g.arc(0, 0, R - 26, 0, 7); g.fill(); g.fillStyle = VV ? rad(g, -60, -40, 30, R, [[0, 'rgba(255,170,90,0.97)'], [0.55, 'rgba(240,80,70,0.97)'], [1, 'rgba(170,20,60,0.97)']]) : rad(g, -40, -60, 30, R, [[0, 'rgba(230,240,255,0.95)'], [1, 'rgba(180,200,220,0.9)']]); g.beginPath(); g.arc(0, 0, R - 44, 0, 7); g.fill();
  g.strokeStyle = 'rgba(200,60,80,0.6)'; g.lineWidth = 5; for (let i = 0; i < 9; i++) { const a = PI * (0.55 + i * 0.1); g.beginPath(); g.moveTo(cos(a) * (R - 30), sin(a) * (R - 30)); g.quadraticCurveTo(cos(a + 0.1) * (R - 80), sin(a + 0.1) * (R - 80), cos(a + 0.2) * (R - 110), sin(a + 0.2) * (R - 110)); g.stroke(); }   // retina vessels
  // the front: iris, the lens, the clear cornea bulge (on the LEFT, light comes in from the left)
  const cx = -R + 10; g.fillStyle = '#4C8FD9'; g.fillRect(cx + 40, -150, 26, 110); g.fillRect(cx + 40, 40, 26, 110); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(cx + 40, -150, 26, 110); g.strokeRect(cx + 40, 40, 26, 110);
  g.fillStyle = 'rgba(255,240,200,0.85)'; g.beginPath(); g.ellipse(cx + 110, 0, 46, 120, 0, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();   // lens
  const red = mode === 'germs' || mode === 'hole' ? 0.6 : 0; g.fillStyle = VV ? 'rgba(255,60,70,0.7)' : red ? 'rgba(255,170,170,0.5)' : 'rgba(210,235,255,0.55)'; g.beginPath(); g.arc(cx + 60, 0, 190, PI * 0.62, PI * 1.38); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();   // the cornea
  if (mode === 'lens' || mode === 'germs' || mode === 'hole') { g.strokeStyle = VV ? '#22D0FF' : 'rgba(120,200,255,0.9)'; g.lineWidth = VV ? 18 : 14; g.beginPath(); g.arc(cx + 50, 0, 204, PI * 0.66, PI * 1.34); g.stroke(); }   // the contact lens on top
  if (mode === 'focus') { const blur = 0.5 + 0.5 * sin(u * 3); for (const yy of [-110, 0, 110]) { g.strokeStyle = 'rgba(255,240,150,0.85)'; g.lineWidth = 7; g.beginPath(); g.moveTo(-R - 400, yy); g.lineTo(cx + 110, yy * 0.9); g.lineTo(R - 44, -yy * (0.35 + 0.4 * blur)); g.stroke(); }   // rays cross BEFORE the retina
    for (let i = 0; i < 3; i++) { g.fillStyle = `rgba(255,240,150,${0.3})`; g.beginPath(); g.arc(R - 60, (i - 1) * 40 * blur, 60 + 30 * blur, 0, 7); g.fill(); } }
  if (mode === 'germs' || mode === 'hole') { const dig = mode === 'hole' ? 1 : ss(u / 2.2), ex = cx + 60 - 190 * cos(0), ey = 0;   // the sore on the cornea front (left edge)
    if (VV) { const pu = 0.8 + 0.2 * sin(u * 5); g.fillStyle = rad(g, cx - 128, ey, 10, 230 * pu, [[0, 'rgba(255,220,40,0.9)'], [0.45, 'rgba(255,90,20,0.6)'], [1, 'rgba(255,30,60,0)']]); g.beginPath(); g.arc(cx - 128, ey, 230 * pu, 0, 7); g.fill(); }   // the inflamed glow round the sore
    g.fillStyle = VV ? '#FFC21A' : '#E8A040'; g.beginPath(); g.ellipse(cx - 128, ey, 20 + 30 * dig, 60 + 30 * dig, 0, 0, 7); g.fill();
    for (let i = 0; i < 16; i++) { const a = i * 2.4 + u * (i % 2 ? 1.2 : -1), r = 50 + 40 * rnd(i) + 20 * sin(u * 3 + i), x = cx - 150 + cos(a) * r * 0.6, y = ey + sin(a) * r; g.save(); g.translate(x, y); g.rotate(a + u * 2); g.fillStyle = VV ? (i % 3 ? '#7CFF2A' : '#2CE86A') : i % 3 ? '#8AD84A' : '#5AB83A'; g.beginPath(); g.ellipse(0, 0, VV ? 22 : 16, VV ? 12 : 9, 0, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#FFF'; g.beginPath(); g.arc(6, -2, 3, 0, 7); g.fill(); g.restore(); }   // the germs (wiggling rods)
    if (mode === 'hole') { const p = ss((u - (o.popAt ?? 0.5)) / 0.2); g.fillStyle = '#1A0610'; g.beginPath(); g.ellipse(cx - 128, ey, 26 * p, 50 * p, 0, 0, 7); g.fill(); if (p > 0 && p < 1) for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; g.strokeStyle = `rgba(255,230,120,${1 - p})`; g.lineWidth = 7; g.beginPath(); g.moveTo(cx - 128 + cos(a) * 40 * p, sin(a) * 60 * p); g.lineTo(cx - 128 + cos(a) * 110 * p, sin(a) * 150 * p); g.stroke(); } } }
  g.restore();
  // the inset (top-left): what he SEES (focus: a doubled, blurred picture; germs/hole: a red, watery, hazy world)
  { const ix = 230, iy = 300, IR = 170; g.save(); g.beginPath(); g.arc(ix, iy, IR, 0, 7); g.clip(); g.fillStyle = mode === 'focus' ? '#8FC0E8' : '#E8A0A0'; g.fillRect(ix - IR, iy - IR, 2 * IR, 2 * IR);
    const off = mode === 'focus' ? 14 + 10 * sin(u * 3) : 6; for (const [dx, a] of [[-off, 0.5], [off, 0.5]]) { g.globalAlpha = a; g.fillStyle = '#2E6A3A'; g.beginPath(); g.moveTo(ix - 120 + dx, iy + 100); g.lineTo(ix - 40 + dx, iy - 60); g.lineTo(ix + 40 + dx, iy + 100); g.fill(); g.fillStyle = '#FFE14A'; g.beginPath(); g.arc(ix + 70 + dx, iy - 70, 36, 0, 7); g.fill(); }
    g.globalAlpha = 1; if (mode !== 'focus') { g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(ix - IR, iy - IR, 2 * IR, 2 * IR); } g.restore(); g.lineWidth = 12; g.strokeStyle = INK; g.beginPath(); g.arc(ix, iy, IR, 0, 7); g.stroke(); g.lineWidth = 5; g.strokeStyle = '#EAF2FA'; g.beginPath(); g.arc(ix, iy, IR + 10, 0, 7); g.stroke(); }
  grain(g, u); vig(g, 0.55, 520, 1250, CX, CY); }

// =============================================================== VESSELS (an angiogram: the brain's artery tree glowing on a dark scan; o.squeeze narrows segments like beads) ===============================================================
const ART = (() => { const B = []; const grow = (x, y, a, len, w, d, seed) => { if (d > 5 || len < 18) return; const x2 = x + cos(a) * len, y2 = y + sin(a) * len; B.push([x, y, x2, y2, w, d, seed]);
  grow(x2, y2, a - 0.35 - 0.3 * rnd(seed), len * (0.72 + 0.1 * rnd(seed + 1)), w * 0.72, d + 1, seed * 2 + 1); grow(x2, y2, a + 0.3 + 0.3 * rnd(seed + 2), len * (0.7 + 0.1 * rnd(seed + 3)), w * 0.7, d + 1, seed * 2 + 2); };
  grow(540, 1480, -PI / 2, 230, 34, 0, 1); grow(500, 1480, -PI / 2 - 0.5, 200, 28, 1, 7); grow(580, 1480, -PI / 2 + 0.5, 200, 28, 1, 9); return B; })();
export function vesselsBoard(g, u, o = {}) { const sq = o.squeeze ? ss((u - (o.squeezeAt ?? 0.8)) / 0.9) : 0, flow = 1 - 0.6 * sq, rev = ss(u / 0.9);
  g.fillStyle = '#04060A'; g.fillRect(0, 0, 1080, 1920);
  // the skull outline (side view, faint) + a scan frame
  g.strokeStyle = 'rgba(200,210,230,0.25)'; g.lineWidth = 26; g.beginPath(); g.ellipse(540, 880, 430, 520, 0, PI * 0.9, PI * 2.1); g.stroke(); g.lineWidth = 10; g.strokeStyle = 'rgba(200,210,230,0.15)'; g.beginPath(); g.ellipse(540, 880, 395, 485, 0, PI * 0.9, PI * 2.1); g.stroke();
  g.strokeStyle = 'rgba(120,200,255,0.5)'; g.lineWidth = 5; for (const [x, y, dx, dy] of [[70, 240, 1, 1], [1010, 240, -1, 1], [70, 1560, 1, -1], [1010, 1560, -1, -1]]) { g.beginPath(); g.moveTo(x, y + dy * 60); g.lineTo(x, y); g.lineTo(x + dx * 60, y); g.stroke(); }
  // the arteries: white glow (contrast dye), drawn on as the dye arrives; squeezed segments pinch into beads (the "string of beads" look)
  g.lineCap = 'round';
  for (const [x, y, x2, y2, w, d, sd] of ART) { const k = cl(rev * 6 - d); if (k <= 0) continue; const ex = lerp(x, x2, k), ey = lerp(y, y2, k), pinch = sq * (d >= 1 && d <= 4 && rnd(sd) < 0.6 ? 1 : 0);
    const N = 6; for (let i = 0; i < N; i++) { const t0 = i / N, t1 = (i + 1) / N, bead = pinch ? 0.35 + 0.65 * abs(sin((i + 0.5) * PI / 2)) : 1, ww = w * (1 - 0.65 * pinch * (1 - bead)) * (0.9 + 0.1 * sin(u * 6 + sd));
      g.strokeStyle = `rgba(230,240,255,${0.25})`; g.lineWidth = ww * 2.2; g.beginPath(); g.moveTo(lerp(x, ex, t0), lerp(y, ey, t0)); g.lineTo(lerp(x, ex, t1), lerp(y, ey, t1)); g.stroke();
      g.strokeStyle = pinch && bead < 0.6 ? '#FF6A5A' : '#F2F6FF'; g.lineWidth = ww; g.stroke(); } }
  // the blood flow: bright dots racing along the tree (slower where it's squeezed)
  for (let i = 0; i < 70; i++) { const b = ART[floor(rnd(i) * ART.length)], ph = fr(rnd(i + 5) + u * (1.2 * flow)); if (cl(rev * 6 - b[5]) < 1) continue; g.fillStyle = 'rgba(120,210,255,0.9)'; g.beginPath(); g.arc(lerp(b[0], b[2], ph), lerp(b[1], b[3], ph), 5, 0, 7); g.fill(); }
  // the squeeze marker: red rings pulse on the narrowed spots (no labels)
  if (sq > 0) for (let i = 0; i < ART.length; i += 5) { const b = ART[i]; if (!(b[5] >= 1 && b[5] <= 4 && rnd(b[6]) < 0.6)) continue; const p = fr(u * 1.2 + i * 0.1); g.strokeStyle = `rgba(255,90,80,${0.8 * sq * (1 - p)})`; g.lineWidth = 5; g.beginPath(); g.arc((b[0] + b[2]) / 2, (b[1] + b[3]) / 2, 20 + 40 * p, 0, 7); g.stroke(); }
  g.globalAlpha = 0.07; g.fillStyle = '#9FE6FF'; for (let y = 0; y < 1920; y += 6) g.fillRect(0, y, 1080, 1); g.globalAlpha = 1;
  grain(g, u); vig(g, 0.5, 520, 1250, 540, 880); }

// =============================================================== COMPARE (a heat duel on a kitchen scale: two peppers, two honest bars from zero) ===============================================================
// o.ratio (the script's number, e.g. 300): the small bar is 1/ratio of the big one (honest: it starts at zero, a sliver); o.labels [left, right] are the script's words
export function compareBoard(g, u, o = {}) { const ratio = o.ratio || 300, L = o.labels || ['', ''], grow = ss((u - 0.4) / 1.3), CX = 540;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A0E0A'], [0.6, '#5A1A10'], [1, '#1A0806']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 30; i++) { const ph = fr(rnd(i) + u * 0.3), x = rnd(i + 4) * 1080, y = 1900 - 1900 * ph; g.fillStyle = `rgba(255,${120 + 80 * rnd(i)},40,${0.5 * (1 - ph)})`; g.beginPath(); g.arc(x + 20 * sin(u * 2 + i), y, 4 + 6 * rnd(i + 2), 0, 7); g.fill(); }   // rising embers
  // the counter top + two peppers on little plates
  g.fillStyle = lin(g, 0, 1480, 0, 1920, [[0, '#6A4A3A'], [1, '#2A1A12']]); g.fillRect(0, 1480, 1080, 440); g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(0, 1480, 1080, 10);
  const pep = (x, y, s, col, tip) => { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(-60, 0); g.bezierCurveTo(-60, -50, 40, -60, 80, -12); g.bezierCurveTo(95, 8, 60, 46, -10, 40); g.bezierCurveTo(-45, 38, -60, 20, -60, 0); g.closePath();
    g.fillStyle = lin(g, 0, -50, 0, 40, [[0, shade(col, 0.3)], [1, shade(col, -0.3)]]); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); if (tip) { g.fillStyle = shade(col, -0.2); g.beginPath(); g.moveTo(80, -12); g.quadraticCurveTo(110, -10, 104, 18); g.quadraticCurveTo(90, 6, 70, 10); g.fill(); g.stroke(); }
    g.fillStyle = '#2E8B3E'; g.beginPath(); g.moveTo(-60, -10); g.lineTo(-92, -30); g.lineTo(-88, 14); g.closePath(); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.45)'; g.beginPath(); g.ellipse(0, -26, 34, 8, -0.1, 0, 7); g.fill(); g.restore(); };
  for (const [x, w] of [[300, 220], [780, 260]]) { g.fillStyle = '#F2F2EE'; g.beginPath(); g.ellipse(x, 1540, w, 40, 0, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
  pep(300, 1500, 1.3, '#3E9A3A', false); pep(780, 1490, 1.5 + 0.03 * sin(u * 20) * grow, '#E0202E', true);
  glow(g, 780, 1480, 300, 'rgba(255,90,40,0.9)', 0.5 + 0.4 * grow);
  // the two heat bars, from the SAME zero line (honest): the jalapeño's is a sliver, the record pepper's towers off the top
  const base = 1380, top = 260, H = (base - top) * grow, h1 = max(3, H / ratio);
  const bar = (x, h, c1, c2) => { g.fillStyle = lin(g, 0, base - h, 0, base, [[0, c1], [1, c2]]); g.beginPath(); g.roundRect(x - 70, base - h, 140, h, [16, 16, 0, 0]); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); };
  g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 6; g.beginPath(); g.moveTo(140, base); g.lineTo(940, base); g.stroke();
  bar(300, h1, '#8AD84A', '#3E9A3A'); bar(780, H, '#FFE14A', '#E0202E');
  if (grow > 0.9) for (let i = 0; i < 8; i++) { const ph = fr(u * 1.5 + i / 8); g.fillStyle = `rgba(255,${150 + 80 * rnd(i)},60,${1 - ph})`; g.beginPath(); g.ellipse(780 + 50 * sin(i * 2 + u * 5), base - H - 40 * ph - 10, 20 * (1 - ph) + 6, 34 * (1 - ph) + 8, 0, 0, 7); g.fill(); }   // flames off the top
  // the script's words under each pepper
  g.font = '900 56px "Arial Black", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; for (const [x, s] of [[300, L[0]], [780, L[1]]]) { if (!s) continue; g.lineWidth = 12; g.strokeStyle = '#000'; g.strokeText(s, x, 1650); g.fillStyle = '#FFF'; g.fillText(s, x, 1650); }
  grain(g, u); vig(g, 0.5, 520, 1300); }

// =============================================================== MINT (gag: he pops the record pepper from a breath-mint tin, cool as ice, in a frosty white world) ===============================================================
export function mintBoard(g, u, o = {}) { const shirt = o.shirt || '#3FAF6A', open = ss((u - 0.2) / 0.35), flick = ss((u - 0.75) / 0.3), inMouth = u > 1.2, wink = u > 1.5 && u < 1.85;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#BFEFF2'], [0.6, '#E8FAFA'], [1, '#9AD8E0']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 40; i++) { const x = rnd(i) * 1080, y = fr(rnd(i + 3) + u * 0.08) * 1920, s = 6 + 8 * rnd(i + 1), a = u * 2 + i; g.save(); g.translate(x, y); g.rotate(a); g.strokeStyle = `rgba(255,255,255,${0.6 + 0.3 * sin(u * 3 + i)})`; g.lineWidth = 3; for (let k = 0; k < 3; k++) { g.rotate(PI / 3); g.beginPath(); g.moveTo(-s, 0); g.lineTo(s, 0); g.stroke(); } g.restore(); }   // frost flakes
  // HIM: shoulders (a crisp suit over the hoodie color), the black head, sunglasses pushed up, chewing, calm
  g.fillStyle = '#22262E'; g.beginPath(); g.moveTo(140, 1920); g.lineTo(190, 1300); g.quadraticCurveTo(540, 1180, 890, 1300); g.lineTo(940, 1920); g.closePath(); g.fill(); g.fillStyle = shirt; g.beginPath(); g.moveTo(470, 1240); g.lineTo(540, 1420); g.lineTo(610, 1240); g.closePath(); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  const hy = 860 + (inMouth ? 6 * sin(u * 14) : 0); g.fillStyle = '#0E0E10'; g.beginPath(); g.arc(540, hy, 270, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = 'rgba(255,255,255,0.7)'; g.stroke();
  g.fillStyle = '#1A1A20'; g.beginPath(); g.roundRect(370, hy - 230, 340, 70, 30); g.fill(); g.fillStyle = 'rgba(120,200,255,0.35)'; g.fillRect(390, hy - 222, 130, 50); g.fillRect(560, hy - 222, 130, 50);   // sunglasses up on his head
  for (const sd of [-1, 1]) { g.fillStyle = '#FFF'; g.beginPath(); g.ellipse(540 + sd * 90, hy - 40, 44, sd > 0 && wink ? 6 : 50, 0, 0, 7); g.fill(); if (!(sd > 0 && wink)) { g.fillStyle = '#111'; g.beginPath(); g.arc(540 + sd * 90 + 6, hy - 30, 18, 0, 7); g.fill(); } }
  g.strokeStyle = '#FFF'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); if (inMouth) g.arc(540, hy + 70, 70, 0.15 * PI, 0.85 * PI); else g.ellipse(540, hy + 100, 40, 14, 0, 0, 7); g.stroke();
  // the mint tin in his hand (lid opens), the red pepper inside instead of mints, flicked up in an arc into his mouth
  const tx = 760, ty = 1360; g.fillStyle = '#0E0E10'; g.beginPath(); g.roundRect(tx - 40, ty - 10, 120, 150, 50); g.fill();
  g.save(); g.translate(tx, ty); g.fillStyle = lin(g, -90, 0, 90, 0, [[0, '#9AA4B0'], [0.5, '#F4F8FB'], [1, '#8A94A0']]); g.beginPath(); g.roundRect(-95, -40, 190, 60, 14); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.save(); g.translate(-95, -40); g.rotate(-1.9 * open); g.beginPath(); g.roundRect(0, -16, 190, 22, 10); g.fillStyle = '#E8EEF4'; g.fill(); g.stroke(); g.fillStyle = '#3FC8C0'; g.fillRect(20, -12, 150, 12); g.restore(); g.restore();
  { const k = flick, px = lerp(tx, 560, k), py = lerp(ty - 40, hy + 90, k) - 380 * sin(PI * k), rot = k * 7; if (!inMouth) { g.save(); g.translate(px, py); g.rotate(rot); g.scale(0.9, 0.9); g.beginPath(); g.moveTo(-40, 0); g.bezierCurveTo(-40, -32, 26, -40, 52, -8); g.bezierCurveTo(62, 6, 40, 30, -6, 26); g.closePath(); g.fillStyle = '#E0202E'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#2E8B3E'; g.beginPath(); g.moveTo(-40, -6); g.lineTo(-62, -20); g.lineTo(-58, 10); g.closePath(); g.fill(); g.stroke(); g.restore(); } }
  if (inMouth) { const k = cl((u - 1.2) / 0.6); for (let i = 0; i < 8; i++) { const a = -PI / 2 + (i - 3.5) * 0.3; g.strokeStyle = `rgba(255,255,255,${1 - k})`; g.lineWidth = 6; g.beginPath(); g.moveTo(540 + cos(a) * (120 + 140 * k), hy + 90 + sin(a) * (120 + 140 * k)); g.lineTo(540 + cos(a) * (150 + 170 * k), hy + 90 + sin(a) * (150 + 170 * k)); g.stroke(); } }   // a cool "ting" burst
  if (wink) { g.fillStyle = '#FFF'; g.save(); g.translate(700, hy - 120); g.rotate(u * 4); for (let k = 0; k < 4; k++) { g.rotate(PI / 2); g.beginPath(); g.moveTo(0, 0); g.lineTo(10, 40); g.lineTo(-10, 40); g.fill(); } g.restore(); }   // the wink sparkle
  grain(g, u); vig(g, 0.25, 600, 1300); }

// =============================================================== STREET SIGN -> PERSON (a hallucination: a night street, the sign post bends into a waving person) ===============================================================
export function signBoard(g, u, o = {}) { const m = ss((u - (o.morphAt ?? 0.9)) / 0.8), wob = 0.5 + 0.5 * sin(u * 3);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#0A0E24'], [0.55, '#1E1A40'], [1, '#2A2238']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 7; i++) { const x = i * 170 - 40, h = 500 + 260 * rnd(i); g.fillStyle = i % 2 ? '#151A36' : '#1B2044'; g.fillRect(x, 1250 - h, 160, h); for (let r = 0; r < 12; r++) for (let c = 0; c < 4; c++) if (rnd(i * 50 + r * 4 + c) < 0.35) { g.fillStyle = rnd(i + r + c) < 0.7 ? '#FFCF7A' : '#9FD8FF'; g.fillRect(x + 18 + c * 36, 1270 - h + r * 40, 18, 22); } }
  g.fillStyle = '#2A2A36'; g.fillRect(0, 1250, 1080, 670); g.fillStyle = '#3A3A48'; g.fillRect(0, 1250, 1080, 60); g.strokeStyle = '#E8C23A'; g.lineWidth = 12; g.setLineDash([60, 50]); g.beginPath(); g.moveTo(0, 1700); g.lineTo(1080, 1700); g.stroke(); g.setLineDash([]);
  // the street light (cone of light) + its glow on the ground
  g.fillStyle = 'rgba(255,220,150,0.12)'; g.beginPath(); g.moveTo(860, 520); g.lineTo(620, 1300); g.lineTo(1100, 1300); g.closePath(); g.fill(); g.strokeStyle = '#2B2F38'; g.lineWidth = 18; g.beginPath(); g.moveTo(940, 1300); g.lineTo(940, 500); g.lineTo(860, 500); g.stroke(); glow(g, 860, 520, 120, 'rgba(255,220,150,0.95)', 0.9);
  // the sign post: a pole + a green street sign (no words); it morphs: the pole bends into a body + legs, the sign becomes arms, a head pops out on top, it waves
  const X0 = 470, Y0 = 1300; g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  const bend = 60 * m * sin(u * 4); g.strokeStyle = INK; g.lineWidth = 34; g.beginPath(); g.moveTo(X0 - 50 * m, Y0); g.quadraticCurveTo(X0 + bend, Y0 - 300, X0, Y0 - 620); g.stroke(); g.strokeStyle = '#8A94A0'; g.lineWidth = 22; g.stroke();
  if (m > 0.2) { g.strokeStyle = INK; g.lineWidth = 34; g.beginPath(); g.moveTo(X0 + 50 * m, Y0); g.quadraticCurveTo(X0 + 20 + bend * 0.5, Y0 - 200, X0, Y0 - 330); g.stroke(); g.strokeStyle = '#8A94A0'; g.lineWidth = 22; g.stroke(); }   // the second leg
  const sa = m * (0.6 + 0.4 * sin(u * 6)); for (const sd of [-1, 1]) { g.save(); g.translate(X0, Y0 - 560); g.rotate(sd * (1 - m) * 0 + (sd < 0 ? -sa * 0.6 : sa)); g.fillStyle = '#2E8B4E'; g.beginPath(); g.roundRect(sd < 0 ? -230 : 0, -40, 230, 80, 12); g.fill(); g.lineWidth = 9; g.strokeStyle = '#F2F2F2'; g.beginPath(); g.roundRect(sd < 0 ? -222 : 8, -32, 214, 64, 8); g.stroke(); g.lineWidth = 8; g.strokeStyle = INK; g.beginPath(); g.roundRect(sd < 0 ? -230 : 0, -40, 230, 80, 12); g.stroke(); g.restore(); }
  if (m > 0) { g.save(); g.translate(X0, Y0 - 700 - 30 * m); g.scale(m, m); g.fillStyle = '#0E0E10'; g.beginPath(); g.arc(0, 0, 90, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = 'rgba(255,255,255,0.7)'; g.stroke(); for (const sd of [-1, 1]) { g.fillStyle = '#FFF'; g.beginPath(); g.ellipse(sd * 30, -10, 18, 24, 0, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(sd * 30 + 4, -6, 8, 0, 7); g.fill(); } g.strokeStyle = '#FFF'; g.lineWidth = 6; g.beginPath(); g.arc(0, 30, 30, 0.15 * PI, 0.85 * PI); g.stroke(); g.restore(); }
  g.restore();
  // a dreamy shimmer at the edges (he's seeing things)
  for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2 + u * 0.5, r = 760 + 30 * sin(u * 2 + i); g.fillStyle = `rgba(180,120,255,${0.12 + 0.08 * wob})`; g.beginPath(); g.arc(540 + cos(a) * r, 960 + sin(a) * r * 1.3, 220, 0, 7); g.fill(); }
  grain(g, u); vig(g, 0.6, 480, 1250); }

// =============================================================== FOOTBALL (he thinks he's a famous football player: stadium lights, a helmet, camera flashes; no real team) ===============================================================
export function footballBoard(g, u, o = {}) { const shirt = o.shirt || '#3A4A8A', pose = ss((u - 0.2) / 0.4), spike = u > 1.0 ? ss((u - 1.0) / 0.3) : 0;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#0A1030'], [0.5, '#1A2A5A'], [1, '#0A1424']]); g.fillRect(0, 0, 1080, 1920);
  for (const x of [120, 960]) { g.fillStyle = '#2B2F38'; g.fillRect(x - 8, 120, 16, 500); for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { glow(g, x - 75 + c * 50, 120 + r * 46, 60, 'rgba(240,250,255,0.9)', 0.6); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(x - 75 + c * 50, 120 + r * 46, 14, 0, 7); g.fill(); } }   // stadium light towers
  for (let i = 0; i < 160; i++) { const x = rnd(i) * 1080, y = 640 + rnd(i + 9) * 380, f = fr(rnd(i + 3) + u * 1.7) < 0.05; g.fillStyle = f ? '#FFFFFF' : ['#C84A4A', '#E8C23A', '#4A6AC8', '#E8E8E8'][i % 4]; g.globalAlpha = f ? 1 : 0.55; g.beginPath(); g.arc(x, y, f ? 8 : 6, 0, 7); g.fill(); if (f) glow(g, x, y, 50, 'rgba(255,255,255,0.9)', 0.8); } g.globalAlpha = 1;   // the crowd + camera flashes
  g.fillStyle = lin(g, 0, 1020, 0, 1920, [[0, '#2E8B3E'], [1, '#1E5A2A']]); g.fillRect(0, 1020, 1080, 900); g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 8; for (let i = 0; i < 6; i++) { const y = 1080 + i * 150; g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); }
  // HIM: helmet on, a jersey in his hoodie color (no number, no logo), the ball held high, then a spike
  const bx = 540, by = 1180 - 30 * pose; g.fillStyle = shirt; g.beginPath(); g.moveTo(330, 1920); g.lineTo(350, by + 80); g.quadraticCurveTo(540, by - 20, 730, by + 80); g.lineTo(750, 1920); g.closePath(); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#F2F2F2'; g.fillRect(350, by + 260, 400, 26);   // jersey stripe
  g.fillStyle = '#0E0E10'; g.beginPath(); g.arc(bx, by - 170, 180, 0, 7); g.fill(); g.fillStyle = '#C8323C'; g.beginPath(); g.arc(bx, by - 190, 195, PI * 0.95, PI * 2.05); g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#FFFFFF'; g.fillRect(bx - 20, by - 380, 40, 190);   // the helmet + stripe
  g.strokeStyle = '#C9CED6'; g.lineWidth = 12; for (const yy of [-120, -80]) { g.beginPath(); g.moveTo(bx - 120, by + yy); g.lineTo(bx + 120, by + yy); g.stroke(); }   // the face mask bars
  for (const sd of [-1, 1]) { g.fillStyle = '#FFF'; g.beginPath(); g.ellipse(bx + sd * 60, by - 190, 30, 36, 0, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(bx + sd * 60 + 4, by - 184, 13, 0, 7); g.fill(); }
  const ax = bx + 230, ay = lerp(by + 40, by - 360, pose) + 420 * spike; g.strokeStyle = INK; g.lineWidth = 44; g.lineCap = 'round'; g.beginPath(); g.moveTo(bx + 170, by + 80); g.lineTo(ax, ay); g.stroke(); g.strokeStyle = shirt; g.lineWidth = 30; g.stroke();
  g.save(); g.translate(ax + 10, ay - 30 + (spike > 0.9 ? 300 : 0)); g.rotate(-0.6 + spike * 3); g.fillStyle = '#8A4A26'; g.beginPath(); g.ellipse(0, 0, 70, 42, 0, 0, 7); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); g.strokeStyle = '#FFF'; g.lineWidth = 5; g.beginPath(); g.moveTo(-30, 0); g.lineTo(30, 0); for (let i = -2; i <= 2; i++) { g.moveTo(i * 12, -8); g.lineTo(i * 12, 8); } g.stroke(); g.restore();
  grain(g, u); vig(g, 0.5, 520, 1300); }

// =============================================================== COUNT (counting back by sevens on a notepad: the numbers ARE the script's: 100 then minus 7 each until o.stop) ===============================================================
export function countBoard(g, u, o = {}) { const from = o.from ?? 100, step = o.step ?? 7, stop = o.stop ?? 65, N = Math.round((from - stop) / step) + 1, every = o.every ?? 0.32, lost = ss((u - (N * every + 0.3)) / 0.5);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#3A2A1E'], [1, '#22180F']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(90,60,30,${0.2 * rnd(i)})`; g.lineWidth = 2 + 3 * rnd(i + 1); g.beginPath(); g.moveTo(0, rnd(i + 5) * 1920); g.bezierCurveTo(400, rnd(i + 6) * 1920, 700, rnd(i + 7) * 1920, 1080, rnd(i + 8) * 1920); g.stroke(); }   // desk wood
  g.save(); g.translate(540, 900); g.rotate(-0.04); g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(-370, -620, 760, 1260); g.fillStyle = '#FFF6C8'; g.fillRect(-380, -640, 760, 1260); g.strokeStyle = 'rgba(80,140,220,0.4)'; g.lineWidth = 3; for (let y = -540; y < 600; y += 90) { g.beginPath(); g.moveTo(-380, y); g.lineTo(380, y); g.stroke(); } g.strokeStyle = 'rgba(220,80,80,0.5)'; g.beginPath(); g.moveTo(-300, -640); g.lineTo(-300, 620); g.stroke();
  g.font = '900 96px "Comic Sans MS", "Arial Black", Arial'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillStyle = '#1E2A6A';
  let pen = [-240, -480]; for (let i = 0; i < N; i++) { const k = cl((u - i * every) / 0.22); if (k <= 0) break; const s = String(from - i * step), y = -480 + i * 180, x = -240 + (i % 2) * 40 * lost; g.save(); g.beginPath(); g.rect(x - 10, y - 100, 400 * k, 130); g.clip(); g.save(); g.translate(x, y); g.rotate(lost * (i % 2 ? 0.05 : -0.04) * i); g.fillText(s, 0, 0); g.restore(); g.restore(); pen = [x + 250 * k, y - 20]; }
  if (lost > 0) { g.strokeStyle = '#1E2A6A'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); const y0 = -480 + N * 180 - 40; g.moveTo(-240, y0); for (let i = 0; i < 30 * lost; i++) g.lineTo(-240 + i * 12, y0 + 20 * sin(i * 1.3) + i * 3); g.stroke(); pen = [-240 + 30 * lost * 12, y0 + 90 * lost];   // the line trails off
    for (let q = 1; q < 4; q++) { const t0 = N * every + 0.4 + q * 0.5, k = cl((u - t0) / 0.25); if (k <= 0) continue; g.save(); g.translate([0, -150, 160, 20][q], [0, 250, 120, -60][q]); g.rotate((q % 2 ? -0.3 : 0.25) + 0.1 * sin(u * 6 + q)); const sc = back(k, 2.2) * 0.9; g.scale(sc, sc); g.font = '900 170px "Arial Black", Arial'; g.textAlign = 'center'; g.fillStyle = ['', '#D8323C', '#E8803A', '#2F6FB8'][q]; g.fillText('?', 0, 0); g.restore(); }   // more question marks pop in, one by one (he's lost)
    g.save(); g.translate(230, 450); g.rotate(0.25 * sin(u * 7) * lost); g.scale(0.8 + 0.3 * lost + 0.06 * sin(u * 11), 0.8 + 0.3 * lost + 0.06 * sin(u * 11)); g.font = '900 220px "Arial Black", Arial'; g.textAlign = 'center'; g.fillStyle = `rgba(216,50,60,${lost})`; g.fillText('?', 0, 0); g.restore();
    pen = [pen[0] + 260 * ss((u - (N * every + 0.9)) / 1.2), pen[1] + 520 * ss((u - (N * every + 0.9)) / 1.2) ** 2]; }
  // the pen
  g.save(); g.translate(pen[0], pen[1]); g.rotate(-0.6 + 1.2 * lost); g.fillStyle = '#2B2F38'; g.fillRect(0, -14, 260, 28); g.fillStyle = '#D8323C'; g.fillRect(200, -16, 60, 32); g.fillStyle = '#C9CED6'; g.beginPath(); g.moveTo(0, -14); g.lineTo(-40, 0); g.lineTo(0, 14); g.closePath(); g.fill(); g.restore();
  g.restore(); grain(g, u); vig(g, 0.5, 520, 1250); }

// =============================================================== SLEEP (the night sky: a moon, a sleeper under a blanket, seven hour-stars light up one by one along an arc) ===============================================================
export function sleepBoard(g, u, o = {}) { const n = o.hours ?? 7, k = ss((u - 0.2) / 1.4);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#0A0E2A'], [0.6, '#1A2050'], [1, '#2A2A5A']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(255,255,240,${0.3 + 0.5 * rnd(i) * (0.6 + 0.4 * sin(u * 3 + i))})`; g.fillRect(rnd(i + 1) * 1080, rnd(i + 2) * 1300, 3, 3); }
  g.fillStyle = '#FFF3C8'; g.beginPath(); g.arc(780, 360, 110, 0, 7); g.fill(); g.fillStyle = '#0E1230'; g.beginPath(); g.arc(830, 330, 100, 0, 7); g.fill(); glow(g, 760, 370, 300, 'rgba(255,243,200,0.4)', 0.6);
  // the arc of hours: n stars light one by one
  { const sw = PI * (1.1 + 0.8 * min(1, k * 1.05)); g.strokeStyle = 'rgba(255,225,74,0.7)'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(540, 1000); g.lineTo(540 + cos(sw) * 360, 1000 + sin(sw) * 360); g.stroke(); g.beginPath(); g.arc(540, 1000, 300, PI * 1.1, sw); g.lineWidth = 8; g.strokeStyle = 'rgba(255,225,74,0.35)'; g.stroke(); }   // the hand sweeping the hours
  for (let i = 0; i < n; i++) { const a = PI * (1.1 + 0.8 * i / (n - 1)), fl = cl((k * n - i) / 0.6), x = lerp(780, 540 + cos(a) * 380, ss(fl)), y = lerp(360, 1000 + sin(a) * 380, ss(fl)) - 120 * sin(PI * fl), on = fl >= 1; if (fl <= 0) continue; g.save(); g.translate(x, y); g.scale(0.6 + 0.4 * fl + 0.15 * sin(u * 6 + i), 0.6 + 0.4 * fl + 0.15 * sin(u * 6 + i)); g.rotate(u * 0.5 + i); g.fillStyle = on ? '#FFE14A' : 'rgba(255,255,255,0.18)'; g.beginPath(); for (let j = 0; j < 10; j++) { const r = j % 2 ? 22 : 50, aa = j * PI / 5; g.lineTo(cos(aa) * r, sin(aa) * r); } g.closePath(); g.fill(); if (on) glow(g, 0, 0, 90, 'rgba(255,225,74,0.8)', 0.6); g.restore(); }
  // the bed + a sleeper (a black head on the pillow, eyes shut, the blanket rising and falling)
  const br = 3 * sin(u * 2 * PI * 0.6); g.fillStyle = '#4A3D66'; g.beginPath(); g.roundRect(170, 1350, 740, 200, 30); g.fill(); g.fillStyle = '#F2EEF8'; g.beginPath(); g.ellipse(300, 1330, 120, 50, 0, 0, 7); g.fill();
  g.fillStyle = '#0E0E10'; g.beginPath(); g.arc(320, 1270, 95, 0, 7); g.fill(); g.strokeStyle = '#FFF'; g.lineWidth = 7; for (const sd of [-1, 1]) { g.beginPath(); g.arc(320 + sd * 34, 1265, 18, 0.1 * PI, 0.9 * PI); g.stroke(); }
  g.fillStyle = '#5E6AC8'; g.beginPath(); g.moveTo(380, 1360); g.quadraticCurveTo(620, 1250 - 12 * br, 900, 1330); g.lineTo(900, 1460); g.lineTo(380, 1460); g.closePath(); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  for (let i = 0; i < 4; i++) { const ph = fr(u * 0.8 + i / 4); g.font = `900 ${60 + 60 * ph}px "Arial Black", Arial`; g.fillStyle = `rgba(255,255,255,${1 - ph})`; g.fillText('z', 420 + 80 * ph + i * 10, 1180 - 200 * ph); }
  grain(g, u); vig(g, 0.45, 560, 1300); }

// =============================================================== SEVEN-ELEVEN (the twist: his wide-awake black head, the eyes are buzzing neon 7 and 11 signs; numbers only, no store) ===============================================================
export function sevenElevenBoard(g, u, o = {}) { const shirt = o.shirt || '#3A4A8A', on = (d) => (fr(u * 1.6 + d) < 0.06 ? 0.4 : 1), pop = ss(u / 0.3);
  g.fillStyle = '#07060E'; g.fillRect(0, 0, 1080, 1920); for (let i = 0; i < 18; i++) { g.strokeStyle = `rgba(${i % 2 ? '255,80,140' : '80,220,255'},0.08)`; g.lineWidth = 30; g.beginPath(); g.arc(540, 820, 200 + i * 60, 0, 7); g.stroke(); }
  g.fillStyle = shirt; g.beginPath(); g.moveTo(150, 1920); g.lineTo(200, 1360); g.quadraticCurveTo(540, 1250, 880, 1360); g.lineTo(930, 1920); g.closePath(); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.save(); g.translate(540, 860); g.scale(pop, pop); g.fillStyle = '#0E0E10'; g.beginPath(); g.arc(0, 0, 360, 0, 7); g.fill(); g.lineWidth = 9; g.strokeStyle = 'rgba(255,255,255,0.6)'; g.stroke();
  const neon = (s, x, col, a) => { g.save(); g.font = '900 230px "Arial Black", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.globalAlpha = a; g.lineWidth = 16; g.strokeStyle = col; g.strokeText(s, x, -40); g.fillStyle = '#FFFFFF'; g.fillText(s, x, -40); g.restore(); glow(g, x, -40, 200, col.replace(')', ',0.7)').replace('rgb', 'rgba'), 0.6 * a); };
  neon('7', -140, 'rgb(255,70,140)', on(0)); neon('11', 150, 'rgb(70,220,255)', on(0.5));
  g.strokeStyle = '#FFF'; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(-90, 190 + 6 * sin(u * 20)); g.lineTo(90, 190 - 6 * sin(u * 20)); g.stroke();   // a twitchy mouth line
  g.restore(); for (let i = 0; i < 6; i++) { const ph = fr(u * 1.2 + i / 6); g.strokeStyle = `rgba(255,255,255,${0.6 * (1 - ph)})`; g.lineWidth = 6; const a = -PI / 2 + (i - 2.5) * 0.4; g.beginPath(); g.moveTo(540 + cos(a) * (400 + 100 * ph), 860 + sin(a) * (400 + 100 * ph)); g.lineTo(540 + cos(a) * (450 + 130 * ph), 860 + sin(a) * (450 + 130 * ph)); g.stroke(); }   // buzz lines
  grain(g, u); vig(g, 0.55, 520, 1250); }

// =============================================================== RISK (two sleepers side by side: lenses out vs lenses in; an honest bar from zero over each, 1 vs o.ratio; germs swarm the risky one) ===============================================================
export function riskBoard(g, u, o = {}) { const ratio = o.ratio || 8, grow = ss((u - 0.3) / 1.2), CX = [300, 780];
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#0E1636'], [1, '#1A1030']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,255,240,${0.3 * rnd(i)})`; g.fillRect(rnd(i + 1) * 1080, rnd(i + 2) * 700, 3, 3); }
  // the bars (same zero line, honest): 1 unit vs ratio units
  const base = 1120, H = 760 * grow, unit = H / ratio;
  g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 6; g.beginPath(); g.moveTo(120, base); g.lineTo(960, base); g.stroke();
  for (const [i, h, c1, c2] of [[0, unit, '#8AE8C0', '#3AA87A'], [1, H, '#FF8A6A', '#D8323C']]) { g.fillStyle = lin(g, 0, base - h, 0, base, [[0, c1], [1, c2]]); g.beginPath(); g.roundRect(CX[i] - 80, base - h, 160, h, [18, 18, 0, 0]); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); }
  for (let k = 1; k < ratio && grow > 0.95; k++) { g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(CX[1] - 80, base - k * unit); g.lineTo(CX[1] + 80, base - k * unit); g.stroke(); }   // the bar split into 8 equal steps
  // the two sleepers on pillows (black heads, eyes shut), a lens glint on the right one, germs swarming it
  for (let i = 0; i < 2; i++) { const x = CX[i], y = 1400 + 6 * sin(u * 2 + i); g.fillStyle = '#F2EEF8'; g.beginPath(); g.ellipse(x, y + 70, 170, 60, 0, 0, 7); g.fill(); g.fillStyle = '#0E0E10'; g.beginPath(); g.arc(x, y, 110, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = 'rgba(255,255,255,0.6)'; g.stroke();
    g.strokeStyle = '#FFF'; g.lineWidth = 7; for (const sd of [-1, 1]) { g.beginPath(); g.arc(x + sd * 40, y - 6, 20, 0.15 * PI, 0.85 * PI); g.stroke(); }
    g.fillStyle = i ? '#C24E3A' : '#3F7FC4'; g.beginPath(); g.moveTo(x - 200, y + 70); g.quadraticCurveTo(x, y + 20, x + 200, y + 70); g.lineTo(x + 200, y + 260); g.lineTo(x - 200, y + 260); g.closePath(); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); }
  { const x = CX[1] + 40, y = 1394; g.strokeStyle = `rgba(120,220,255,${0.6 + 0.4 * sin(u * 6)})`; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 30, 0, 7); g.stroke(); glow(g, x, y, 60, 'rgba(120,220,255,0.8)', 0.5); }
  const n = floor(2 + 14 * grow); for (let i = 0; i < n; i++) { const a = i * 2.4 + u * (i % 2 ? 1.4 : -1.1), r = 150 + 40 * sin(u * 3 + i), x = CX[1] + cos(a) * r, y = 1400 + sin(a) * r * 0.8; g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = '#8AD84A'; g.beginPath(); g.ellipse(0, 0, 18, 10, 0, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); g.restore(); }
  { const a = u * 1.2, x = CX[0] + cos(a) * 150, y = 1400 + sin(a) * 120; g.fillStyle = '#8AD84A'; g.beginPath(); g.ellipse(x, y, 18, 10, a, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); }   // just one near the lens-free sleeper
  grain(g, u); vig(g, 0.45, 560, 1300); }

// =============================================================== DREAM (gag: asleep on a cloud, contacts glinting; his dream plays on a giant crisp HD screen above, ultra sharp) ===============================================================
export function dreamBoard(g, u, o = {}) { const shirt = o.shirt || '#F28C28', on = ss((u - 0.2) / 0.4), sharp = ss((u - 0.6) / 0.6);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#6A5AC8'], [0.6, '#B89AE8'], [1, '#F2C8E8']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 9; i++) { const x = fr(rnd(i) + u * 0.02 * (i % 3 + 1)) * 1300 - 110, y = 200 + i * 170, s = 0.6 + rnd(i + 2); g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.ellipse(x, y, 160 * s, 50 * s, 0, 0, 7); g.ellipse(x + 80 * s, y - 30 * s, 90 * s, 50 * s, 0, 0, 7); g.fill(); }
  // the giant screen: a frame, then a crisp scene snaps from blur to razor sharp (a sunny meadow + a deer), HD badge
  g.save(); g.translate(540, 640); g.scale(0.7 + 0.3 * back(on, 1.4), 0.7 + 0.3 * back(on, 1.4)); g.fillStyle = '#16161A'; g.beginPath(); g.roundRect(-420, -280, 840, 520, 30); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.save(); g.beginPath(); g.roundRect(-395, -255, 790, 470, 14); g.clip(); g.fillStyle = lin(g, 0, -255, 0, 215, [[0, '#6FC0F8'], [0.6, '#BFE8FF'], [0.61, '#6AC85A'], [1, '#3E9A3A']]); g.fillRect(-400, -260, 800, 480);
  g.fillStyle = '#FFE14A'; g.beginPath(); g.arc(250, -160, 50, 0, 7); g.fill(); g.filter = `blur(${(1 - sharp) * 14}px)`;
  for (let i = 0; i < 40; i++) { g.strokeStyle = '#2E7A2E'; g.lineWidth = 4; const x = -390 + i * 20; g.beginPath(); g.moveTo(x, 215); g.lineTo(x + 6 * sin(u * 3 + i), 160 + 20 * rnd(i)); g.stroke(); }
  g.fillStyle = '#B8743A'; g.beginPath(); g.ellipse(-60, 60, 110, 60, 0, 0, 7); g.fill(); g.fillRect(-140, 90, 18, 110); g.fillRect(10, 90, 18, 110); g.beginPath(); g.ellipse(70, -10, 44, 36, 0, 0, 7); g.fill(); g.strokeStyle = '#6A4A2E'; g.lineWidth = 6; g.beginPath(); g.moveTo(70, -40); g.lineTo(50, -100); g.moveTo(80, -40); g.lineTo(110, -100); g.stroke();
  g.filter = 'none'; g.restore();
  if (sharp > 0.5) { g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(250, 140, 120, 64, 12); g.fill(); g.font = '900 46px "Arial Black", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#D8323C'; g.fillText('HD', 310, 174); }
  g.restore();
  // a dream trail of bubbles from him up to the screen
  for (let i = 0; i < 4; i++) { const k = fr(u * 0.8 + i / 4), x = lerp(560, 540, k), y = lerp(1300, 960, k); g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.arc(x + 20 * sin(u * 3 + i), y, 14 + 22 * (i / 4), 0, 7); g.fill(); }
  // HIM asleep on a cloud, contacts glinting
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(540, 1600, 420, 120, 0, 0, 7); g.ellipse(360, 1540, 200, 100, 0, 0, 7); g.ellipse(720, 1550, 220, 100, 0, 0, 7); g.fill();
  g.fillStyle = shirt; g.beginPath(); g.ellipse(600, 1500, 240, 80, 0, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#0E0E10'; g.beginPath(); g.arc(380, 1440, 110, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = 'rgba(255,255,255,0.6)'; g.stroke();
  g.strokeStyle = '#FFF'; g.lineWidth = 7; for (const sd of [-1, 1]) { g.beginPath(); g.arc(380 + sd * 40, 1430, 20, 0.15 * PI, 0.85 * PI); g.stroke(); const gl = 0.5 + 0.5 * sin(u * 5 + sd); g.strokeStyle = `rgba(120,220,255,${0.6 + 0.4 * gl})`; g.beginPath(); g.arc(380 + sd * 40, 1424, 26, 0, 7); g.stroke(); g.strokeStyle = '#FFF'; }
  g.strokeStyle = '#FFF'; g.lineWidth = 7; g.beginPath(); g.arc(380, 1490, 30, 0.2 * PI, 0.8 * PI); g.stroke();   // a happy sleeping smile
  grain(g, u); vig(g, 0.25, 600, 1300); }
