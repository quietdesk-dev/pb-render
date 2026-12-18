// kit/lib/boards215.js (W1b 12-17): s215 "What If You Got a Tapeworm From Sushi". Cartoon only: nothing gross, nothing below the waist.
//   meatBoard   {mode: 'meat'}  a raw salmon slab under a magnifier: tiny curled worms wriggle in the meat (line 3 "tiny worms hiding in the meat survive")
//               {mode: 'kill', pillAt}  the gut tube with the long worm; a pill drops in, fizzes, the worm goes limp and fades (line 8)
//   tapeBoard   {fiveAt}  a tape measure unrolls to 5 FT with the cartoon ribbon worm laid along it (line 7)
//   gagBoard    the lake dock at sunset: two friends hold up fish, HE (guyB look: blonde quiff, fair skin, orange tee) holds a big jar with the coiled worm
//   props for the sets: sushiPlate, knifeFish, rodLine, leapFish, noFreeze, pillCup, ribbon, bellyInset, jarWorm
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs } = Math;
const SKIN = '#F6D3BC', HAIR = '#D6AE62', TEE = '#E8582A', WORM = '#F3E7C8', WORM2 = '#D9C79E';

// the cartoon worm: a cream ribbon with segment lines (pts = a polyline)
export function ribbon(g, pts, w, o = {}) { if (pts.length < 2) return; const col = o.col || WORM, a = o.alpha ?? 1; g.save(); g.globalAlpha *= a; g.lineCap = 'round'; g.lineJoin = 'round';
  const path = () => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); };
  path(); g.strokeStyle = INK; g.lineWidth = w + 6; g.stroke(); path(); g.strokeStyle = col; g.lineWidth = w; g.stroke();
  g.strokeStyle = o.seg || WORM2; g.lineWidth = max(1.5, w * 0.12); let acc = 0;
  for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / (L || 1), ny = (x1 - x0) / (L || 1); acc += L;
    if (acc > w * 0.9) { acc = 0; g.beginPath(); g.moveTo(x1 + nx * w * 0.42, y1 + ny * w * 0.42); g.lineTo(x1 - nx * w * 0.42, y1 - ny * w * 0.42); g.stroke(); } }
  g.restore(); }
// a wavy line from A to B (n points), amplitude amp, phase ph
export const wave = (A, B, n, amp, ph) => Array.from({ length: n + 1 }, (_, i) => { const k = i / n, x = lerp(A[0], B[0], k), y = lerp(A[1], B[1], k), L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, nx = -(B[1] - A[1]) / L, ny = (B[0] - A[0]) / L, d = amp * sin(k * PI * 6 + ph); return [x + nx * d, y + ny * d]; });

// ---- set props ----
export function nigiri(g, x, y, s, rot = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(rot);
  g.fillStyle = INK; g.beginPath(); g.ellipse(0, 6, 40, 22, 0, 0, 7); g.fill(); g.fillStyle = '#FBFAF4'; g.beginPath(); g.ellipse(0, 6, 35, 17, 0, 0, 7); g.fill();
  g.fillStyle = INK; g.beginPath(); g.ellipse(0, -6, 44, 18, 0, 0, 7); g.fill(); g.fillStyle = '#FF8A4C'; g.beginPath(); g.ellipse(0, -7, 39, 13, 0, 0, 7); g.fill();
  g.strokeStyle = '#FFD6B8'; g.lineWidth = 3; for (const d of [-20, -6, 8, 22]) { g.beginPath(); g.moveTo(d - 6, -16); g.quadraticCurveTo(d + 2, -7, d - 4, 3); g.stroke(); } g.restore(); }
export function sushiPlate(g, x, y, s, n = 5) { g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = 'rgba(0,0,0,0.22)'; g.beginPath(); g.ellipse(0, 14, 190, 40, 0, 0, 7); g.fill();
  g.fillStyle = INK; g.beginPath(); g.roundRect(-185, -30, 370, 50, 14); g.fill(); g.fillStyle = '#2E2A3A'; g.beginPath(); g.roundRect(-178, -24, 356, 38, 10); g.fill();
  for (let i = 0; i < n; i++) nigiri(g, -140 + i * 70, -30, 0.78); g.restore(); }
export function knifeFish(g, x, y, s, u, cut) { g.save(); g.translate(x, y); g.scale(s, s);   // a cutting board with a salmon fillet, slices falling off as he cuts
  g.fillStyle = INK; g.beginPath(); g.roundRect(-200, -26, 400, 52, 12); g.fill(); g.fillStyle = '#D8A866'; g.beginPath(); g.roundRect(-192, -20, 384, 40, 9); g.fill();
  g.fillStyle = INK; g.beginPath(); g.ellipse(-40, -40, 130, 34, 0, 0, 7); g.fill(); g.fillStyle = '#FF8A4C'; g.beginPath(); g.ellipse(-40, -41, 123, 28, 0, 0, 7); g.fill();
  g.strokeStyle = '#FFD6B8'; g.lineWidth = 4; for (let i = 0; i < 7; i++) { const d = -140 + i * 34; g.beginPath(); g.moveTo(d, -62); g.quadraticCurveTo(d + 10, -42, d, -20); g.stroke(); }
  const n = Math.floor(cut); for (let i = 0; i < min(4, n); i++) { g.fillStyle = INK; g.beginPath(); g.roundRect(100 + i * 24, -58, 20, 40, 6); g.fill(); g.fillStyle = '#FF8A4C'; g.beginPath(); g.roundRect(103 + i * 24, -55, 14, 34, 4); g.fill(); }
  g.restore(); }
export function rodLine(g, hand, tip, end, bend, u) {   // a fishing rod from his hand, bent, the line to the water
  g.save(); g.lineCap = 'round'; const mid = [lerp(hand[0], tip[0], 0.55) + bend * 0.25, lerp(hand[1], tip[1], 0.55) - bend * 0.1];
  g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(hand[0], hand[1]); g.quadraticCurveTo(mid[0], mid[1], tip[0], tip[1]); g.stroke();
  g.strokeStyle = '#3A3A44'; g.lineWidth = 9; g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(hand[0] + 8, hand[1] + 14, 18, 0, 7); g.fill(); g.fillStyle = '#C9CED6'; g.beginPath(); g.arc(hand[0] + 8, hand[1] + 14, 12, 0, 7); g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 3; g.beginPath(); g.moveTo(tip[0], tip[1]); g.quadraticCurveTo((tip[0] + end[0]) / 2 + 10 * sin(u * 7), (tip[1] + end[1]) / 2, end[0], end[1]); g.stroke(); g.restore(); }
export function leapFish(g, x, y, s, rot, u) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(rot); const wag = 0.25 * sin(u * 16);
  g.fillStyle = INK; g.beginPath(); g.ellipse(0, 0, 150, 52, 0, 0, 7); g.fill(); g.beginPath(); g.save(); g.translate(-140, 0); g.rotate(wag); g.moveTo(10, 0); g.lineTo(-70, -55); g.lineTo(-58, 0); g.lineTo(-70, 55); g.closePath(); g.fill(); g.fillStyle = '#9AA8B8'; g.beginPath(); g.moveTo(2, 0); g.lineTo(-60, -44); g.lineTo(-50, 0); g.lineTo(-60, 44); g.closePath(); g.fill(); g.restore();
  g.fillStyle = lin(g, 0, -46, 0, 46, [[0, '#5A6A80'], [0.5, '#C8D4E2'], [1, '#F2C8C0']]); g.beginPath(); g.ellipse(0, 0, 143, 45, 0, 0, 7); g.fill();
  g.fillStyle = '#3A4458'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(-80 + i * 18, -22 + 6 * rnd(i), 4, 0, 7); g.fill(); }
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(98, -10, 13, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(101, -10, 6, 0, 7); g.fill();
  g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(140, 12); g.lineTo(118, 14); g.stroke(); g.restore(); }
export function splash(g, x, y, s, k) { if (k <= 0 || k >= 1) return; g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha = 1 - k;
  g.fillStyle = '#E8F8FF'; for (let i = 0; i < 9; i++) { const a = -PI + (i + 0.5) / 9 * PI, d = 40 + 160 * k; g.beginPath(); g.arc(cos(a) * d, sin(a) * d * 1.2, 16 * (1 - k * 0.5), 0, 7); g.fill(); } g.restore(); }
export function noFreeze(g, x, y, R, k) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(0.6 + 0.4 * ss(k), 0.6 + 0.4 * ss(k)); g.globalAlpha = cl(k * 2);   // a snowflake with a red NO slash
  g.fillStyle = INK; g.beginPath(); g.arc(0, 0, R + 10, 0, 7); g.fill(); g.fillStyle = '#EAF6FF'; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill();
  g.strokeStyle = '#3A9AE8'; g.lineWidth = R * 0.11; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { const a = i * PI / 3, e = [cos(a) * R * 0.66, sin(a) * R * 0.66]; g.beginPath(); g.moveTo(0, 0); g.lineTo(e[0], e[1]); g.stroke();
    for (const d of [-1, 1]) { g.beginPath(); g.moveTo(e[0] * 0.6, e[1] * 0.6); g.lineTo(e[0] * 0.6 + cos(a + d * 0.8) * R * 0.2, e[1] * 0.6 + sin(a + d * 0.8) * R * 0.2); g.stroke(); } }
  g.strokeStyle = '#E8302A'; g.lineWidth = R * 0.16; g.beginPath(); g.arc(0, 0, R * 0.92, 0, 7); g.stroke(); g.beginPath(); g.moveTo(-R * 0.65, -R * 0.65); g.lineTo(R * 0.65, R * 0.65); g.stroke(); g.restore(); }
export function pillCup(g, x, y, s, u) { g.save(); g.translate(x, y); g.scale(s, s);   // a white pill on an open palm-sized paper cup
  g.fillStyle = INK; g.beginPath(); g.moveTo(-34, -26); g.lineTo(34, -26); g.lineTo(26, 26); g.lineTo(-26, 26); g.closePath(); g.fill(); g.fillStyle = '#F4F1EA'; g.beginPath(); g.moveTo(-29, -21); g.lineTo(29, -21); g.lineTo(22, 21); g.lineTo(-22, 21); g.closePath(); g.fill();
  glow(g, 0, -40, 60, 'rgba(255,255,220,0.9)', 0.4 + 0.2 * sin(u * 6)); g.fillStyle = INK; g.beginPath(); g.roundRect(-26, -54, 52, 26, 13); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-21, -50, 42, 18, 9); g.fill();
  g.fillStyle = '#9AD0FF'; g.beginPath(); g.roundRect(0, -50, 21, 18, [0, 9, 9, 0]); g.fill(); g.restore(); }
export function jarWorm(g, x, y, s, u) { g.save(); g.translate(x, y); g.scale(s, s);   // a big glass jar, the coiled cartoon worm inside, a red lid
  g.fillStyle = INK; g.beginPath(); g.roundRect(-92, -120, 184, 240, 30); g.fill(); g.fillStyle = 'rgba(210,240,255,0.92)'; g.beginPath(); g.roundRect(-84, -112, 168, 224, 24); g.fill();
  const pts = []; for (let i = 0; i <= 90; i++) { const a = i * 0.36 + u * 0.6, rr = 62 - i * 0.55; pts.push([cos(a) * rr, 10 + sin(a) * rr * 0.75 + i * 0.4 - 18]); } ribbon(g, pts, 14);
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.roundRect(-70, -96, 18, 170, 9); g.fill();
  g.fillStyle = INK; g.beginPath(); g.roundRect(-100, -150, 200, 44, 12); g.fill(); g.fillStyle = '#E8302A'; g.beginPath(); g.roundRect(-94, -144, 188, 32, 9); g.fill(); g.restore(); }

// the gut scene (a pink tube looping down a warm belly world); len = how much of the worm (0-1), dead = 0-1 (limp + grey + fading)
function gutScene(g, cx, cy, S, len, dead, u) { g.save(); g.translate(cx, cy); g.scale(S, S);
  const path = []; for (let i = 0; i <= 120; i++) { const k = i / 120, x = -300 + 600 * k, y = -260 + k * 520 + 150 * sin(k * PI * 3); path.push([x * (0.85 + 0.15 * cos(k * PI * 3)), y]); }
  const tube = (w, col) => { g.beginPath(); g.moveTo(path[0][0], path[0][1]); for (const p of path) g.lineTo(p[0], p[1]); g.lineWidth = w; g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); };
  tube(190, INK); tube(176, '#E86A7A'); tube(120, '#F48A98'); tube(60, '#FFB0BA');
  for (let i = 4; i < 120; i += 9) { const p = path[i], q = path[i + 1], L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = -(q[1] - p[1]) / L, ny = (q[0] - p[0]) / L; g.strokeStyle = 'rgba(160,40,70,0.35)'; g.lineWidth = 6; g.beginPath(); g.moveTo(p[0] + nx * 80, p[1] + ny * 80); g.quadraticCurveTo(p[0] + nx * 20 + 10, p[1] + ny * 20, p[0] + nx * 4, p[1] + ny * 4); g.stroke(); }
  const n = max(2, Math.round(120 * len)), wob = 10 * (1 - dead), W = []; for (let i = 0; i < n; i++) { const p = path[i], q = path[i + 1], L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = -(q[1] - p[1]) / L, ny = (q[0] - p[0]) / L, d = wob * sin(i * 0.6 - u * 8) + 30 * dead * sin(i * 0.2); W.push([p[0] + nx * d, p[1] + ny * d + 40 * dead]); }
  ribbon(g, W, 34, { col: dead > 0.3 ? '#C8C2B4' : WORM, alpha: 1 - 0.75 * cl((dead - 0.5) / 0.5) });
  if (n > 3 && dead < 0.6) { const h = W[n - 1]; g.fillStyle = INK; g.beginPath(); g.arc(h[0], h[1], 24, 0, 7); g.fill(); g.fillStyle = WORM; g.beginPath(); g.arc(h[0], h[1], 19, 0, 7); g.fill(); for (const d of [-1, 1]) { g.fillStyle = INK; g.beginPath(); g.arc(h[0] + d * 7, h[1] - 4, 4, 0, 7); g.fill(); } }
  g.restore(); }
// a round X-ray inset on his belly (the worm growing), drawn in a set
export function bellyInset(g, x, y, R, len, u) { g.save(); g.fillStyle = INK; g.beginPath(); g.arc(x, y, R + 8, 0, 7); g.fill(); g.beginPath(); g.arc(x, y, R, 0, 7); g.clip();
  g.fillStyle = lin(g, x, y - R, x, y + R, [[0, '#7A2A4A'], [1, '#4A1A3A']]); g.fillRect(x - R, y - R, 2 * R, 2 * R); gutScene(g, x, y, R / 380, len, 0, u); g.restore();
  g.strokeStyle = '#FFE14A'; g.lineWidth = 6; g.beginPath(); g.arc(x, y, R + 2, 0, 7); g.stroke(); }

export function meatBoard(g, u, o = {}) {
  if (o.mode === 'kill') { const pa = o.pillAt ?? 0.3, k = cl((u - pa) / 0.35), dead = ss((u - pa - 0.35) / 0.9);
    g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#8A2A4A'], [1, '#3A1030']]); g.fillRect(0, 0, 1080, 1920);
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,150,170,${0.06 + 0.06 * rnd(i)})`; g.beginPath(); g.arc(rnd(i + 2) * 1080, fr(rnd(i + 5) - u * 0.04) * 1920, 20 + 40 * rnd(i + 9), 0, 7); g.fill(); }
    gutScene(g, 540, 980, 1.35, 0.92, dead, u);
    const py = lerp(-120, 760, ss(k)); if (k < 1 || dead < 1) { glow(g, 540, py, 160, 'rgba(160,220,255,0.95)', 0.5 * (1 - dead)); g.save(); g.translate(540, py); g.rotate(0.4 + u); g.fillStyle = INK; g.beginPath(); g.roundRect(-62, -30, 124, 60, 30); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-55, -23, 110, 46, 23); g.fill(); g.fillStyle = '#5AB0FF'; g.beginPath(); g.roundRect(0, -23, 55, 46, [0, 23, 23, 0]); g.fill(); g.restore(); }
    if (dead > 0) for (let i = 0; i < 18; i++) { const q = fr(u * 0.9 + rnd(i)), x = 540 + (rnd(i + 3) - 0.5) * 700, y = 1100 - q * 700; g.globalAlpha = (1 - q) * cl(dead * 2); g.strokeStyle = '#BFE8FF'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 8 + 10 * rnd(i + 7), 0, 7); g.stroke(); g.globalAlpha = 1; }
    grain(g, u); vig(g, 0.3); return; }
  // mode 'meat': a raw salmon slab, a magnifier shows the tiny curled worms (they wriggle; at surviveAt they wriggle harder)
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A6AA8'], [1, '#183A6A']]); g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = 'rgba(255,255,255,0.06)'; for (let i = 0; i < 12; i++) g.fillRect(0, i * 170 + 40, 1080, 4);
  g.save(); g.translate(540, 1000); g.rotate(-0.08 + 0.02 * sin(u * 0.8)); g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.roundRect(-430, -300, 880, 640, 140); g.fill();
  g.fillStyle = INK; g.beginPath(); g.roundRect(-450, -330, 880, 640, 140); g.fill(); g.fillStyle = lin(g, 0, -320, 0, 300, [[0, '#FF9A5A'], [1, '#F2683A']]); g.beginPath(); g.roundRect(-438, -318, 856, 616, 130); g.fill();
  g.strokeStyle = '#FFE0C8'; g.lineWidth = 16; for (let i = 0; i < 8; i++) { const x = -360 + i * 100; g.beginPath(); g.moveTo(x, -300); g.bezierCurveTo(x + 70, -150, x - 40, 60, x + 40, 290); g.stroke(); } g.restore();
  const hard = cl((u - (o.surviveAt ?? 99)) / 0.3), mx = 540 + 60 * sin(u * 0.9), my = 960 + 40 * cos(u * 0.7), R = 300;
  g.save(); g.beginPath(); g.arc(mx, my, R, 0, 7); g.clip(); g.fillStyle = '#FF8A4C'; g.fillRect(mx - R, my - R, 2 * R, 2 * R); g.strokeStyle = '#FFE0C8'; g.lineWidth = 40; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(mx - R + i * 180, my - R); g.bezierCurveTo(mx - R + i * 180 + 120, my, mx - R + i * 180 - 60, my + 100, mx - R + i * 180 + 60, my + R); g.stroke(); }
  for (let i = 0; i < 4; i++) { const cx = mx + [-120, 90, -40, 140][i], cy = my + [-110, -60, 110, 90][i], ph = u * (5 + 6 * hard) + i * 1.7, pts = []; for (let j = 0; j <= 16; j++) { const a = j / 16 * 4.2 + 0.4 * sin(ph + j * 0.3); pts.push([cx + cos(a + ph * 0.2) * (34 - j * 0.8), cy + sin(a + ph * 0.2) * (34 - j * 0.8)]); } ribbon(g, pts, 13); }
  g.restore(); g.strokeStyle = INK; g.lineWidth = 30; g.beginPath(); g.arc(mx, my, R + 8, 0, 7); g.stroke(); g.strokeStyle = '#E8E8F0'; g.lineWidth = 18; g.stroke();
  g.strokeStyle = INK; g.lineWidth = 60; g.lineCap = 'round'; g.beginPath(); g.moveTo(mx + R * 0.75, my + R * 0.75); g.lineTo(mx + R * 1.2, my + R * 1.2); g.stroke(); g.strokeStyle = '#6A3A2A'; g.lineWidth = 44; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.25)'; g.beginPath(); g.ellipse(mx - R * 0.4, my - R * 0.45, R * 0.35, R * 0.15, -0.6, 0, 7); g.fill();
  grain(g, u); vig(g, 0.25); }

export function tapeBoard(g, u, o = {}) { const fa = o.fiveAt ?? 0.8, k = ss(u / max(0.3, fa)), tag = cl((u - fa) / 0.25);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#1E9A8A'], [1, '#0E5A5A']]); g.fillRect(0, 0, 1080, 1920);
  g.strokeStyle = 'rgba(255,255,255,0.08)'; g.lineWidth = 3; for (let x = 0; x < 1080; x += 90) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1920); g.stroke(); } for (let y = 0; y < 1920; y += 90) { g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); }
  const x0 = 120, x1 = 960, xe = lerp(x0, x1, k), ty = 1120;
  g.fillStyle = INK; g.fillRect(x0 - 6, ty - 46, xe - x0 + 12, 92); g.fillStyle = '#FFD23A'; g.fillRect(x0, ty - 40, xe - x0, 80);
  for (let i = 0; i <= 60; i++) { const x = x0 + (x1 - x0) * i / 60; if (x > xe) break; g.fillStyle = INK; g.fillRect(x - 2, ty - 40, 4, i % 12 === 0 ? 46 : i % 6 === 0 ? 30 : 16); }
  for (let f = 1; f <= 5; f++) { const x = x0 + (x1 - x0) * f / 5; if (x > xe + 1) break; fitText(g, String(f), x, ty + 24, 40, 30, { col: INK }); }
  g.fillStyle = INK; g.beginPath(); g.roundRect(x0 - 110, ty - 90, 150, 180, 30); g.fill(); g.fillStyle = '#E8302A'; g.beginPath(); g.roundRect(x0 - 102, ty - 82, 134, 164, 24); g.fill(); g.fillStyle = '#F4F4F4'; g.beginPath(); g.arc(x0 - 35, ty, 34, 0, 7); g.fill();
  const n = 40, pts = []; for (let i = 0; i <= n; i++) { const xx = lerp(x0, xe, i / n); pts.push([xx, ty - 150 + 22 * sin(i * 0.9 - u * 4) * (0.6 + 0.4 * (1 - k))]); } ribbon(g, pts, 40);
  const h = pts[n]; g.fillStyle = INK; g.beginPath(); g.arc(h[0], h[1], 26, 0, 7); g.fill(); g.fillStyle = WORM; g.beginPath(); g.arc(h[0], h[1], 21, 0, 7); g.fill(); for (const d of [-1, 1]) { g.fillStyle = INK; g.beginPath(); g.arc(h[0] + 6, h[1] + d * 8, 4, 0, 7); g.fill(); }
  if (tag > 0) { g.save(); g.translate(640, ty - 420); g.scale(0.7 + 0.3 * ss(tag), 0.7 + 0.3 * ss(tag)); g.rotate(-0.05); g.fillStyle = INK; g.beginPath(); g.roundRect(-190, -90, 380, 180, 28); g.fill(); g.fillStyle = '#FFE14A'; g.beginPath(); g.roundRect(-180, -80, 360, 160, 22); g.fill(); fitText(g, '5 FT', 0, 4, 320, 120, { col: INK }); g.restore(); }
  grain(g, u); vig(g, 0.25); }

function friend(g, x, y, s, skin, hair, tee, u, ph) { g.save(); g.translate(x, y); g.scale(s, s); const lift = 10 * sin(u * 3 + ph);
  g.fillStyle = INK; g.beginPath(); g.roundRect(-80, -20, 160, 230, 50); g.fill(); g.fillStyle = tee; g.beginPath(); g.roundRect(-72, -12, 144, 214, 44); g.fill();
  g.strokeStyle = INK; g.lineWidth = 30; g.lineCap = 'round'; g.beginPath(); g.moveTo(-60, 10); g.lineTo(-120, -110 - lift); g.moveTo(60, 10); g.lineTo(120, -110 - lift); g.stroke(); g.strokeStyle = skin; g.lineWidth = 20; g.stroke();
  leapFish(g, 0, -150 - lift, 0.7, 0.05 * sin(u * 2 + ph), u + ph);
  g.fillStyle = INK; g.beginPath(); g.arc(0, -70, 66, 0, 7); g.fill(); g.fillStyle = skin; g.beginPath(); g.arc(0, -70, 59, 0, 7); g.fill();
  g.fillStyle = hair; g.beginPath(); g.arc(0, -84, 60, PI * 1.02, PI * 1.98); g.fill();
  for (const d of [-1, 1]) { g.fillStyle = INK; g.beginPath(); g.arc(d * 20, -68, 7, 0, 7); g.fill(); }
  g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(0, -52, 20, 0.2, PI - 0.2); g.stroke(); g.restore(); }
function heroFace(g, x, y, r, u) { g.fillStyle = INK; g.beginPath(); g.ellipse(x, y, r * 0.95, r * 1.05, 0, 0, 7); g.fill(); g.fillStyle = SKIN; g.beginPath(); g.ellipse(x, y, r * 0.88, r * 0.98, 0, 0, 7); g.fill();
  g.fillStyle = HAIR; g.beginPath(); g.moveTo(x - r * 0.9, y - r * 0.2); g.quadraticCurveTo(x - r * 0.95, y - r * 1.2, x + r * 0.1, y - r * 1.25); g.quadraticCurveTo(x + r * 0.9, y - r * 1.3, x + r * 0.9, y - r * 0.3); g.quadraticCurveTo(x + r * 0.5, y - r * 0.75, x - r * 0.1, y - r * 0.7); g.quadraticCurveTo(x - r * 0.6, y - r * 0.65, x - r * 0.9, y - r * 0.2); g.fill();
  for (const d of [-1, 1]) { g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(x + d * r * 0.34, y - r * 0.05, r * 0.17, r * 0.2, 0, 0, 7); g.fill(); g.fillStyle = '#3A7AD0'; g.beginPath(); g.arc(x + d * r * 0.34 + r * 0.03 * sin(u * 2), y - r * 0.02, r * 0.1, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(x + d * r * 0.34 + r * 0.03 * sin(u * 2), y - r * 0.02, r * 0.05, 0, 7); g.fill();
    g.strokeStyle = '#A9844A'; g.lineWidth = r * 0.07; g.beginPath(); g.moveTo(x + d * r * 0.5, y - r * 0.32); g.lineTo(x + d * r * 0.18, y - r * 0.38); g.stroke(); }
  g.fillStyle = INK; g.beginPath(); g.moveTo(x - r * 0.35, y + r * 0.42); g.quadraticCurveTo(x, y + r * 0.62, x + r * 0.35, y + r * 0.38); g.quadraticCurveTo(x, y + r * 0.5, x - r * 0.35, y + r * 0.42); g.fill();
  g.fillStyle = 'rgba(240,110,110,0.35)'; for (const d of [-1, 1]) { g.beginPath(); g.ellipse(x + d * r * 0.55, y + r * 0.22, r * 0.15, r * 0.09, 0, 0, 7); g.fill(); } }
export function gagBoard(g, u, o = {}) { const k = ss(u / 0.4);
  g.fillStyle = lin(g, 0, 0, 0, 900, [[0, '#F2607A'], [0.6, '#FFA24A'], [1, '#FFD27A']]); g.fillRect(0, 0, 1080, 1920); glow(g, 540, 640, 420, 'rgba(255,230,160,0.95)', 0.9); g.fillStyle = '#FFE8A0'; g.beginPath(); g.arc(540, 660, 110, 0, 7); g.fill();
  g.fillStyle = '#2A3A5A'; for (let i = 0; i < 14; i++) { const x = i * 85 - 20, h = 150 + 80 * rnd(i); g.beginPath(); g.moveTo(x - 50, 760); g.lineTo(x, 760 - h); g.lineTo(x + 50, 760); g.fill(); }
  g.fillStyle = lin(g, 0, 760, 0, 1200, [[0, '#3A6AC8'], [1, '#1A3A8A']]); g.fillRect(0, 760, 1080, 600);
  g.strokeStyle = 'rgba(255,220,160,0.6)'; g.lineWidth = 5; for (let i = 0; i < 10; i++) { const y = 800 + i * 38, w = 60 + 30 * rnd(i), x = 540 + 200 * sin(i * 1.7 + u * 0.8); g.beginPath(); g.moveTo(x - w, y); g.lineTo(x + w, y); g.stroke(); }
  g.fillStyle = INK; g.beginPath(); g.moveTo(80, 1920); g.lineTo(330, 1080); g.lineTo(750, 1080); g.lineTo(1000, 1920); g.closePath(); g.fill(); g.fillStyle = '#B4743A'; g.beginPath(); g.moveTo(96, 1920); g.lineTo(338, 1092); g.lineTo(742, 1092); g.lineTo(984, 1920); g.closePath(); g.fill();
  g.strokeStyle = '#7A4A22'; g.lineWidth = 5; for (let i = 1; i < 12; i++) { const y = 1092 + (1920 - 1092) * (i / 12) ** 1.4, a = (y - 1092) / (1920 - 1092); g.beginPath(); g.moveTo(lerp(338, 96, a), y); g.lineTo(lerp(742, 984, a), y); g.stroke(); }
  friend(g, 230, 1260, 1.05, '#B97C55', '#1A1412', '#2E9E6A', u, 0); friend(g, 850, 1260, 1.05, '#D9A178', '#1A1412', '#F2C230', u, 1.3);
  const hx = 540, hy = 1380 + 8 * sin(u * 2);
  g.fillStyle = INK; g.beginPath(); g.roundRect(hx - 130, hy - 40, 260, 330, 70); g.fill(); g.fillStyle = TEE; g.beginPath(); g.roundRect(hx - 120, hy - 30, 240, 310, 62); g.fill();
  heroFace(g, hx, hy - 150, 120, u);
  jarWorm(g, hx, hy + 120 - 40 * k, 1.15, u);
  for (const d of [-1, 1]) { g.fillStyle = INK; g.beginPath(); g.arc(hx + d * 118, hy + 140 - 40 * k, 34, 0, 7); g.fill(); g.fillStyle = SKIN; g.beginPath(); g.arc(hx + d * 118, hy + 140 - 40 * k, 27, 0, 7); g.fill(); }
  const b = cl((u - 0.35) / 0.3); if (b > 0) { g.save(); g.translate(hx + 210, hy - 260); g.rotate(0.12); g.scale(0.6 + 0.4 * ss(b), 0.6 + 0.4 * ss(b)); g.fillStyle = INK; g.beginPath(); g.arc(0, 0, 92, 0, 7); g.fill(); g.fillStyle = '#F2C230'; g.beginPath(); g.arc(0, 0, 82, 0, 7); g.fill(); g.fillStyle = '#E8302A'; g.beginPath(); g.moveTo(-40, 60); g.lineTo(-60, 170); g.lineTo(-20, 140); g.lineTo(0, 170); g.lineTo(0, 70); g.fill(); fitText(g, '#1', 0, 4, 120, 90, { col: INK }); g.restore(); }
  grain(g, u); vig(g, 0.25); }
