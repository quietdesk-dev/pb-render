// kit/lib/boards209.js (night builder B10, 2026-12-17): the s209 "swam with a fresh tattoo" boards + props. Boards: 1080x1920, u = s since the board started.
//   skin209   underwater: his calf in the sea (sun rays, sand, bubbles), the fresh tattoo's tiny needle wounds glisten; comma-shaped germs swim in and slip INTO them
//   leg209    the calf close: o.mode 'swell' (night: it swells, goes red, heat waves) | 'blister' (morning: dark blisters creep up from the tattoo)
//   germ209   skin layers cut open (skin + ink, dermis, fat, the fascia): the germs chomp along, the tissue behind them goes dark (dying)
//   surg209   under the OR lamp, a green drape window on the calf: a gloved hand traces the scalpel round the dark patch, forceps lift it away (clean, no blood)
//   gag209    the twist: his calf with a stitched patch right next to the scroll tattoo that reads NO REGRETS
// Props (plate px): tatMachine209 (coil tattoo machine), calfFx209 (tattoo / wrap / swelling / red / blisters drawn ON the rig's shin, knee->ankle),
//   germDots209 (glowing germ specks in water), splash209, gurney209 (a 2D hospital gurney). The tattoo text is unreadable everywhere before gag209.
import { INK, cl, ss, lerp, fr, rnd, grain, vig, rad, lin, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
const { sin, cos, max, min, PI, floor, abs, atan2, hypot } = Math;
const SK = '#F6D3BC';   // the hero's skin (guyB look: SKIN.s1)
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
// ---------------- the tattoo: a red rose + leaves over a scroll banner (text only when o.text) ----------------
export function tat209(g, x, y, s, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = 'round'; g.lineCap = 'round';
  if (o.fresh) { g.fillStyle = 'rgba(230,70,70,0.28)'; g.beginPath(); g.ellipse(0, 10, 150, 120, 0, 0, 7); g.fill(); }
  // the scroll banner
  g.fillStyle = '#F2E6CC'; g.strokeStyle = '#141018'; g.lineWidth = 7; g.beginPath(); g.moveTo(-140, 40); g.quadraticCurveTo(0, 20, 140, 40); g.lineTo(140, 92); g.quadraticCurveTo(0, 72, -140, 92); g.closePath(); g.fill(); g.stroke();
  for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * 140, 40); g.lineTo(sd * 175, 52); g.lineTo(sd * 160, 70); g.lineTo(sd * 175, 104); g.lineTo(sd * 140, 92); g.closePath(); g.fillStyle = '#D8C8A0'; g.fill(); g.stroke(); }
  if (o.text) { g.fillStyle = '#141018'; g.font = '900 38px "Arial Black", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('NO REGRETS', 0, 64); }
  else { g.strokeStyle = 'rgba(20,16,24,0.35)'; g.lineWidth = 5; g.beginPath(); g.moveTo(-95, 64); g.lineTo(95, 64); g.stroke(); }
  // leaves + the rose
  g.fillStyle = '#2E9A4A'; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 62, -8, 40, 17, sd * 0.5, 0, 7); g.fill(); g.stroke(); }
  g.fillStyle = '#D8203A'; g.beginPath(); g.arc(0, -30, 50, 0, 7); g.fill(); g.stroke();
  g.strokeStyle = '#8A1022'; g.lineWidth = 6; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(0, -30, 14 + i * 12, 0.4 + i, 4.6 + i); g.stroke(); }
  if (o.fresh) { g.fillStyle = 'rgba(255,255,255,0.85)'; for (let i = 0; i < 14; i++) { const a = rnd(i) * 7, r = 20 + rnd(i + 5) * 100; g.beginPath(); g.arc(cos(a) * r, sin(a) * r * 0.7 + 10, 4, 0, 7); g.fill(); } }
  g.restore(); }
// ---------------- a big calf for the boards: a capsule from the knee (x0,y0) to the ankle (x1,y1), width w ----------------
function bigCalf(g, x0, y0, x1, y1, w, o = {}) { const a = atan2(y1 - y0, x1 - x0), L = hypot(x1 - x0, y1 - y0), sw = 1 + 0.32 * (o.swell || 0), red = o.red || 0;
  g.save(); g.translate(x0, y0); g.rotate(a);
  const col = red > 0 ? `rgb(${lerp(246, 228, red)},${lerp(211, 110, red)},${lerp(188, 100, red)})` : SK;
  g.fillStyle = lin(g, 0, -w * sw, 0, w * sw, [[0, shade(col, 0.25)], [0.45, col], [1, shade(col, -0.35)]]); g.strokeStyle = INK; g.lineWidth = 10;
  g.beginPath(); g.moveTo(-60, -w * 0.9); g.bezierCurveTo(L * 0.3, -w * 1.25 * sw, L * 0.7, -w * 0.95 * sw, L + 60, -w * 0.62); g.lineTo(L + 60, w * 0.62); g.bezierCurveTo(L * 0.7, w * 0.9 * sw, L * 0.3, w * 1.1 * sw, -60, w * 0.9); g.closePath(); g.fill(); g.stroke();
  g.globalAlpha = 0.35; g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(L * 0.45, -w * 0.55 * sw, L * 0.3, w * 0.12, 0, 0, 7); g.fill(); g.globalAlpha = 1;
  if (red > 0) { g.globalAlpha = 0.55 * red; g.fillStyle = rad(g, L * 0.45, 0, 10, w * 1.6 * sw, [[0, '#FF2A2A'], [1, 'rgba(255,40,40,0)']]); g.fillRect(-60, -w * 1.4 * sw, L + 120, w * 2.8 * sw); g.globalAlpha = 1; }
  g.restore(); return { a, L }; }
const onCalf = (x0, y0, a, d, off = 0) => [x0 + cos(a) * d - sin(a) * off, y0 + sin(a) * d + cos(a) * off];
// a comma-shaped germ (curved rod + whip flagellum), angry little eyes; dir = heading angle
export function germ209(g, x, y, s, dir, u, o = {}) { g.save(); g.translate(x, y); g.rotate(dir); g.scale(s, s); g.lineCap = 'round';
  g.strokeStyle = o.col2 || '#2E8A2A'; g.lineWidth = 5; g.beginPath(); for (let i = 0; i <= 12; i++) { const xx = -40 - i * 6, yy = 8 * sin(u * 18 + i * 0.7); i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke();
  g.fillStyle = o.col || '#9AE83A'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(-38, 6); g.quadraticCurveTo(0, -34, 38, -4); g.quadraticCurveTo(44, 14, 30, 16); g.quadraticCurveTo(0, -8, -34, 20); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(22, -4, 7, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(24, -3, 3.5, 0, 7); g.fill();
  g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(14, -14); g.lineTo(30, -9); g.stroke();
  if (o.chomp != null) { const m = 0.5 + 0.5 * sin(o.chomp); g.fillStyle = '#5A0A1A'; g.beginPath(); g.moveTo(40, 4); g.lineTo(26, 4 - 10 * m); g.lineTo(26, 4 + 10 * m); g.closePath(); g.fill(); }
  g.restore(); }
// ---------------- props drawn in the scene (plate px) ----------------
// a coil tattoo machine: the grip tube points at (x, y) (the needle tip), s = scale (~ head r / 60), ang = the tube's angle, buzz jitter
export function tatMachine209(g, x, y, s, ang, u) { const j = 1.2 * s * sin(u * 120); g.save(); g.translate(x + j, y); g.rotate(ang); g.scale(s, s); g.lineJoin = 'round';
  g.strokeStyle = INK; g.lineWidth = 4; g.fillStyle = '#C8CED8'; rr(g, -4, -5, 14, 10, 3); g.fill(); g.stroke();             // the needle tip at 0,0
  g.fillStyle = '#2A2A36'; rr(g, 8, -9, 70, 18, 7); g.fill(); g.stroke();                                                         // the grip
  g.fillStyle = '#E8303A'; rr(g, 70, -26, 44, 30, 6); g.fill(); g.stroke(); g.fillStyle = '#F2C230'; for (const yy of [-22, -6]) { rr(g, 78, yy - 2, 28, 10, 4); g.fill(); g.stroke(); }   // frame + coils
  g.strokeStyle = '#1A1A22'; g.lineWidth = 5; g.beginPath(); g.moveTo(112, -10); g.quadraticCurveTo(150, -40, 170, -10); g.stroke(); g.restore();
  g.save(); g.fillStyle = 'rgba(20,16,30,0.7)'; for (let i = 0; i < 4; i++) { const q = fr(u * 5 + i / 4); g.beginPath(); g.arc(x - (12 + 30 * q) * s * cos(ang + 0.6 * (rnd(i) - 0.5)), y - (12 + 30 * q) * s * sin(ang + 0.6 * (rnd(i) - 0.5)), 2.2 * s * (1 - q), 0, 7); g.fill(); } g.restore(); }
// on the rig's shin: K, A = knee + ankle (plate px), w = drawn shin width; o: tat (0..1 how much is inked), fresh, wrap, swell (0..1), red (0..1), blisters (0..1), skin
export function calfFx209(g, K, A, w, u, o = {}) { const a = atan2(A[1] - K[1], A[0] - K[0]), L = hypot(A[0] - K[0], A[1] - K[1]), sw = 1 + 0.55 * (o.swell || 0), red = o.red || 0, sk = o.skin || SK;
  g.save(); g.translate(K[0], K[1]); g.rotate(a); g.lineCap = 'round';
  const col = red > 0 ? `rgb(${lerp(246, 226, red)},${lerp(211, 96, red)},${lerp(188, 92, red)})` : sk;
  if ((o.swell || 0) > 0 || red > 0) { g.strokeStyle = INK; g.lineWidth = w * sw + 5; g.beginPath(); g.moveTo(L * 0.08, 0); g.lineTo(L * 0.86, 0); g.stroke(); g.strokeStyle = col; g.lineWidth = w * sw; g.stroke();
    if (red > 0) { g.globalAlpha = 0.5 * red; g.strokeStyle = '#FF3030'; g.lineWidth = w * sw * 0.55; g.beginPath(); g.moveTo(L * 0.25, 0); g.lineTo(L * 0.7, 0); g.stroke(); g.globalAlpha = 1; } }
  if (o.tat) { g.save(); g.beginPath(); g.rect(L * 0.3, -w, L * 0.45 * o.tat, 2 * w); g.clip(); g.translate(L * 0.52, 0); g.rotate(-a + (a > 0 ? 0 : 0)); tat209(g, 0, 0, w * 0.0032 * 1.0, { fresh: o.fresh }); g.restore(); }
  if (o.blisters) { const n = floor(o.blisters * 9); for (let i = 0; i < n; i++) { const d = L * (0.62 - i * 0.055), off = (rnd(i) - 0.5) * w * 0.7 * sw, r = w * (0.09 + 0.05 * rnd(i + 3));
    g.fillStyle = '#4A1A4A'; g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.arc(d, off, r, 0, 7); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.arc(d - r * 0.3, off - r * 0.3, r * 0.3, 0, 7); g.fill(); } }
  if (o.wrap) { g.globalAlpha = 0.45 * o.wrap; g.fillStyle = '#E8F6FF'; rr(g, L * 0.25, -w * 0.75, L * 0.55, w * 1.5, w * 0.3); g.fill(); g.globalAlpha = 0.8 * o.wrap; g.strokeStyle = '#FFFFFF'; g.lineWidth = 3; g.beginPath(); g.moveTo(L * 0.3, -w * 0.45); g.lineTo(L * 0.7, -w * 0.45); g.stroke(); g.globalAlpha = 1; }
  g.restore();
  if (red > 0.2) { const c = [lerp(K[0], A[0], 0.5), lerp(K[1], A[1], 0.5)]; glow(g, c[0], c[1], w * 3, 'rgba(255,60,40,0.8)', 0.45 * red); } }
// glowing germ specks drifting in the water around (x, y), r = spread, k = amount
export function germDots209(g, x, y, r, u, k) { if (k <= 0) return; g.save(); for (let i = 0; i < 26; i++) { const px = x + (rnd(i) - 0.5) * 2 * r + 0.15 * r * sin(u * 1.3 + i), py = y + (rnd(i + 9) - 0.5) * 0.8 * r + 0.08 * r * sin(u * 1.7 + i * 2), s = r * (0.012 + 0.012 * rnd(i + 4));
  g.globalAlpha = k * (0.6 + 0.4 * sin(u * 4 + i)); glow(g, px, py, s * 5, 'rgba(150,255,80,0.9)', 0.8); g.fillStyle = '#B8FF4A'; g.strokeStyle = '#1E5A1A'; g.lineWidth = 2; g.beginPath(); g.ellipse(px, py, s * 1.6, s, rnd(i) * 3, 0, 7); g.fill(); g.stroke(); } g.restore(); }
// a splash at (x, y): k = 0..1 burst progress, s = scale
export function splash209(g, x, y, s, k) { if (k <= 0 || k >= 1) return; g.save(); for (let i = 0; i < 22; i++) { const a = -PI / 2 + (rnd(i) - 0.5) * 2.4, v = (0.6 + 0.6 * rnd(i + 2)) * 300 * s, px = x + cos(a) * v * k, py = y + sin(a) * v * k + 420 * s * k * k, r = (6 + 12 * rnd(i + 5)) * s * (1 - 0.5 * k);
  g.globalAlpha = 1 - k * 0.8; g.fillStyle = i % 3 ? '#FFFFFF' : '#8AE8F0'; g.strokeStyle = '#1A6AA8'; g.lineWidth = 2; g.beginPath(); g.arc(px, py, r, 0, 7); g.fill(); g.stroke(); }
  g.globalAlpha = (1 - k) * 0.8; g.strokeStyle = '#FFFFFF'; g.lineWidth = 8 * s; g.beginPath(); g.ellipse(x, y, 160 * s * (0.4 + k), 30 * s * (0.4 + k), 0, 0, 7); g.stroke(); g.restore(); }
// a hospital gurney seen from the side, (x, y) = the mattress top at its head end, s = px per 100 rig units-ish, len = mattress length (px); f 1 = head end at the left
export function gurney209(g, x, y, len, s, u, o = {}) { const h = 26 * s; g.save(); g.lineJoin = 'round';
  g.strokeStyle = INK; g.lineWidth = 5; const leg = 150 * s;
  g.fillStyle = '#C8D2DE'; for (const xx of [x + 0.1 * len, x + 0.9 * len]) { rr(g, xx - 5 * s, y + h, 10 * s, leg, 3); g.fill(); g.stroke(); g.fillStyle = '#20222C'; g.beginPath(); g.arc(xx, y + h + leg + 12 * s, 14 * s, 0, 7); g.fill(); g.fillStyle = '#C8D2DE';
    g.strokeStyle = '#E0E6EC'; g.lineWidth = 3; g.beginPath(); const sp = u * 14; g.moveTo(xx + cos(sp) * 12 * s, y + h + leg + 12 * s + sin(sp) * 12 * s); g.lineTo(xx - cos(sp) * 12 * s, y + h + leg + 12 * s - sin(sp) * 12 * s); g.stroke(); g.strokeStyle = INK; g.lineWidth = 5; }
  g.fillStyle = '#9AA6B4'; rr(g, x, y + h * 0.8, len, 16 * s, 4); g.fill(); g.stroke();
  g.fillStyle = '#F4F6FA'; rr(g, x - 6 * s, y, len + 12 * s, h, 10 * s); g.fill(); g.stroke();
  g.fillStyle = o.sheet || '#5FB8E8'; g.beginPath(); g.moveTo(x + 0.22 * len, y - 6 * s); g.quadraticCurveTo(x + 0.5 * len, y - 50 * s, x + 0.75 * len, y - 30 * s); g.quadraticCurveTo(x + 0.92 * len, y - 26 * s, x + len + 8 * s, y + 4 * s); g.lineTo(x + len + 8 * s, y + h + 6 * s); g.lineTo(x + 0.22 * len, y + h + 6 * s); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = '#D8DEE6'; g.lineWidth = 6 * s; g.beginPath(); g.moveTo(x + 0.25 * len, y - 14 * s); g.lineTo(x + 0.95 * len, y - 14 * s); g.stroke(); g.restore(); }
// ---------------- the boards ----------------
const bubbles = (g, u, n = 14) => { g.save(); for (let i = 0; i < n; i++) { const q = fr(u * (0.15 + 0.1 * rnd(i)) + rnd(i + 2)), x = 80 + rnd(i) * 920 + 30 * sin(u * 2 + i), y = 1900 - q * 2000, r = 8 + 16 * rnd(i + 4);
  g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.arc(x - r * 0.35, y - r * 0.35, r * 0.25, 0, 7); g.fill(); } g.restore(); };
export function skin209(g, u, o = {}) { const slip = ss((u - 0.25) / 0.7), glowK = ss((u - 0.9) / 0.6);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#3AD8E0'], [0.5, '#1A8AD0'], [1, '#0E3E8A']]); g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) { const x = 100 + i * 190 + 40 * sin(u * 0.8 + i); g.fillStyle = 'rgba(200,255,255,0.10)'; g.beginPath(); g.moveTo(x - 30, 0); g.lineTo(x + 40, 0); g.lineTo(x + 200, 1920); g.lineTo(x + 60, 1920); g.closePath(); g.fill(); } g.restore();
  g.fillStyle = lin(g, 0, 1620, 0, 1920, [[0, '#E8C27A'], [1, '#B8904A']]); g.beginPath(); g.moveTo(0, 1680); for (let x = 0; x <= 1080; x += 40) g.lineTo(x, 1660 + 18 * sin(x / 70)); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.closePath(); g.fill();
  bubbles(g, u);
  const x0 = 140, y0 = 380, x1 = 980, y1 = 1500, w = 230, { a } = bigCalf(g, x0, y0, x1, y1, w);
  const T = onCalf(x0, y0, a, 640); g.save(); g.translate(T[0], T[1]); g.rotate(a - PI / 2 + 0.05); tat209(g, 0, 0, 1.25, { fresh: 1 }); g.restore();
  // the open needle dots the germs aim for
  const dots = [[-60, -40], [50, -70], [0, 30], [90, 20], [-100, 40], [30, 100]].map(([dx, dy]) => { const c = cos(a - PI / 2 + 0.05), s = sin(a - PI / 2 + 0.05); return [T[0] + dx * c - dy * s, T[1] + dx * s + dy * c]; });
  dots.forEach(([x, y], i) => { glow(g, x, y, 70, 'rgba(140,255,80,0.9)', 0.8 * glowK); });
  for (let i = 0; i < 9; i++) { const d = dots[i % dots.length], sx = i % 2 ? -120 : 1200, sy = 300 + rnd(i) * 1300, k = min(1, ss((u - 0.05 * i) / 0.9) * 0.6 + 0.4 * slip * (i < 6 ? 1 : 0)), x = lerp(sx, d[0], k), y = lerp(sy, d[1], k) + 20 * sin(u * 3 + i), dir = atan2(d[1] - sy, d[0] - sx), sc = 1.6 * (1 - 0.75 * ss((k - 0.85) / 0.15));
    if (sc > 0.05) germ209(g, x, y, sc, dir, u + i); }
  vig(g, 0.45); grain(g, u); }
export function leg209(g, u, o = {}) { const bl = o.mode === 'blister', sw = bl ? 1 : ss((u - 0.05) / 0.9), red = bl ? 1 : ss((u - 0.75) / 0.6), hot = bl ? 0 : ss((u - 1.2) / 0.4);
  g.fillStyle = bl ? lin(g, 0, 0, 0, 1920, [[0, '#3ACAC0'], [1, '#147A8A']]) : lin(g, 0, 0, 0, 1920, [[0, '#4A2A8A'], [1, '#1A1240']]); g.fillRect(0, 0, 1080, 1920);
  if (bl) { g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 4; for (let x = 0; x <= 1080; x += 135) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1920); g.stroke(); } for (let y = 0; y <= 1920; y += 135) { g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); } glow(g, 900, 200, 600, 'rgba(255,240,190,0.9)', 0.6); }
  else glow(g, 860, 300, 700, 'rgba(255,190,110,0.8)', 0.5);
  const x0 = 220, y0 = 220, x1 = 860, y1 = 1640, w = 250, { a } = bigCalf(g, x0, y0, x1, y1, w, { swell: sw, red });
  const T = onCalf(x0, y0, a, 980); g.save(); g.translate(T[0], T[1]); g.rotate(a - PI / 2); tat209(g, 0, 0, 1.2, {}); g.restore();
  if (bl) { const n = floor(ss((u - 0.25) / 1.1) * 14); for (let i = 0; i < n; i++) { const d = 860 - i * 52, off = (rnd(i) - 0.5) * 260, [x, y] = onCalf(x0, y0, a, d, off), r = 26 + 22 * rnd(i + 3);
      g.fillStyle = rad(g, x - r * 0.3, y - r * 0.3, 2, r * 1.2, [[0, '#9A5AA8'], [0.6, '#4A1A4A'], [1, '#2A0A2A']]); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke();
      g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.arc(x - r * 0.35, y - r * 0.35, r * 0.25, 0, 7); g.fill(); }
    g.strokeStyle = 'rgba(80,20,90,0.55)'; g.lineWidth = 10; g.lineCap = 'round'; const vk = ss((u - 0.3) / 1.2); for (let i = 0; i < 3; i++) { g.beginPath(); for (let j = 0; j <= 10; j++) { const [x, y] = onCalf(x0, y0, a, 900 - j * 60 * vk, (i - 1) * 90 + 25 * sin(j * 1.3 + i)); j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } }
  if (hot > 0) { g.save(); g.lineCap = 'round'; for (let i = 0; i < 7; i++) { const q = fr(u * 0.9 + i / 7), bx = 140 + i * 130; g.strokeStyle = `rgba(255,${140 + 60 * rnd(i)},60,${hot * (1 - q)})`; g.lineWidth = 12; g.beginPath(); for (let j = 0; j <= 12; j++) { const y = 1500 - q * 900 - j * 30; g.lineTo(bx + 18 * sin(j * 0.9 + u * 6), y); } g.stroke(); } g.restore(); glow(g, 540, 960, 700, 'rgba(255,80,40,0.8)', 0.4 * hot); }
  vig(g, 0.5); grain(g, u); }
export function germ209b(g, u, o = {}) { const eat = ss(u / 1.2);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A1A4A'], [1, '#120A24']]); g.fillRect(0, 0, 1080, 1920);
  // the slab of skin layers (top skin + ink, pink dermis, yellow fat lobules, red-violet fascia band, muscle below)
  const L = [[420, 520, SK], [520, 820, '#F2A0A8'], [820, 1240, '#F7D46A'], [1240, 1330, '#B03A6A'], [1330, 1700, '#D8505A']];
  L.forEach(([y0, y1, c]) => { g.fillStyle = lin(g, 0, y0, 0, y1, [[0, shade(c, 0.15)], [1, shade(c, -0.15)]]); g.fillRect(60, y0, 960, y1 - y0); });
  g.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = 0; i < 18; i++) { const x = 100 + (i % 6) * 160 + (floor(i / 6) % 2) * 80, y = 880 + floor(i / 6) * 120; g.beginPath(); g.ellipse(x, y, 66, 46, 0, 0, 7); g.fill(); }
  g.fillStyle = '#141018'; for (let i = 0; i < 7; i++) { g.beginPath(); g.ellipse(300 + i * 70, 470, 22, 10, 0, 0, 7); g.fill(); }
  g.strokeStyle = INK; g.lineWidth = 10; rr(g, 60, 420, 960, 1280, 30); g.stroke();
  // the dying tissue: a dark wedge spreading behind the germs along the fascia (no gore: grey-violet)
  const xe = 120 + 860 * eat; g.save(); g.beginPath(); rr(g, 60, 420, 960, 1280, 30); g.clip(); g.fillStyle = 'rgba(40,24,50,0.78)'; g.beginPath(); g.moveTo(60, 1180); g.quadraticCurveTo(xe * 0.6, 1120, xe, 1250); g.quadraticCurveTo(xe * 0.6, 1420, 60, 1400); g.closePath(); g.fill(); g.restore();
  for (let i = 0; i < 7; i++) { const x = xe - 40 - i * 110, y = 1280 + 60 * sin(i * 1.9) + 10 * sin(u * 9 + i); if (x > 80) germ209(g, x, y, 1.5, 0.05 * sin(u * 5 + i), u + i, { chomp: u * 22 + i }); }
  vig(g, 0.5); grain(g, u); }
export function surg209(g, u, o = {}) { const trace = ss((u - 0.05) / 0.85), lift = ss((u - 1.0) / 0.4);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#0E5A5A'], [1, '#072A30']]); g.fillRect(0, 0, 1080, 1920);
  glow(g, 540, 120, 900, 'rgba(255,250,230,0.95)', 0.75); g.fillStyle = '#E8ECF2'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.ellipse(540, 90, 330, 90, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#FFFBEA'; g.beginPath(); g.ellipse(540, 110, 270, 60, 0, 0, 7); g.fill();
  // the green drape with a window on the calf
  g.fillStyle = lin(g, 0, 400, 0, 1800, [[0, '#2EA87A'], [1, '#1A7A5A']]); rr(g, 40, 420, 1000, 1400, 30); g.fill(); g.stroke();
  g.fillStyle = SK; rr(g, 200, 700, 680, 820, 60); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.3)'; g.beginPath(); g.ellipse(420, 820, 160, 40, -0.2, 0, 7); g.fill();
  g.save(); g.translate(540, 1300); g.scale(0.85, 0.85); tat209(g, 0, 0, 1, {}); g.restore();
  // the dark dying patch above the tattoo, the dashed cut line tracing round it, then it lifts away (clean pink underneath, no blood)
  const P = (k) => [540 + 230 * cos(k * 2 * PI - PI / 2) * (1 + 0.12 * sin(k * 12)), 1000 + 170 * sin(k * 2 * PI - PI / 2)];
  g.fillStyle = '#F4A0A8'; g.beginPath(); for (let i = 0; i <= 40; i++) { const [x, y] = P(i / 40); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); g.fill();
  g.save(); g.translate(0, -260 * lift); g.rotate(-0.08 * lift); g.fillStyle = '#4A2A4A'; g.beginPath(); for (let i = 0; i <= 40; i++) { const [x, y] = P(i / 40); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); g.restore();
  g.save(); g.setLineDash([26, 18]); g.strokeStyle = '#FFFFFF'; g.lineWidth = 9; g.beginPath(); for (let i = 0; i <= 60 * trace; i++) { const [x, y] = P(i / 60); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore();
  // the gloved hand + scalpel at the trace point (blue glove, steel blade)
  const [hx, hy] = P(min(trace, 0.999)), hk = 1 - lift; if (hk > 0.05) { g.save(); g.globalAlpha = hk; g.translate(hx, hy); g.rotate(-0.6);
    g.fillStyle = '#D8DEE8'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 0); g.lineTo(60, -14); g.lineTo(60, 8); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#5A6070'; rr(g, 58, -8, 150, 16, 6); g.fill(); g.stroke();
    g.fillStyle = '#4A8AE8'; g.beginPath(); g.ellipse(230, 10, 90, 64, 0.2, 0, 7); g.fill(); g.stroke(); for (let i = 0; i < 3; i++) { rr(g, 160 + i * 26, -44, 22, 54, 10); g.fill(); g.stroke(); } g.restore(); }
  vig(g, 0.45); grain(g, u); }
export function gag209(g, u, o = {}) { const un = ss(u / 0.25);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#5FC8E0'], [1, '#2A6AB8']]); g.fillRect(0, 0, 1080, 1920); glow(g, 540, 900, 800, 'rgba(255,250,220,0.9)', 0.5);
  const x0 = 300, y0 = 120, x1 = 780, y1 = 1800, w = 300, { a } = bigCalf(g, x0, y0, x1, y1, w);
  // a stitched gauze patch on the upper calf (where the dead skin was cut out)
  const P = onCalf(x0, y0, a, 560); g.save(); g.translate(P[0], P[1]); g.rotate(a - PI / 2); g.fillStyle = '#FAF8F2'; g.strokeStyle = INK; g.lineWidth = 7; rr(g, -210, -150, 420, 300, 40); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(160,150,140,0.5)'; g.lineWidth = 3; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(-200, i * 40); g.lineTo(200, i * 40); g.stroke(); g.beginPath(); g.moveTo(i * 55, -140); g.lineTo(i * 55, 140); g.stroke(); }
  g.fillStyle = '#E8B0A0'; g.globalAlpha = 0.5; g.beginPath(); g.ellipse(0, 0, 120, 80, 0, 0, 7); g.fill(); g.globalAlpha = 1; g.strokeStyle = '#3A3A5A'; g.lineWidth = 6; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(i * 40, -30); g.lineTo(i * 40 + 12, 30); g.stroke(); } g.restore();
  // the scroll tattoo reading NO REGRETS, big + straight for reading
  const T = onCalf(x0, y0, a, 1180); g.save(); g.translate(T[0], T[1]); g.rotate(a - PI / 2); tat209(g, 0, 0, 1.55, { text: 1 }); g.restore();
  // the last turn of the bandage sliding off the bottom
  if (un < 1) { g.save(); g.globalAlpha = 1 - un; g.fillStyle = '#FAF8F2'; g.strokeStyle = INK; g.lineWidth = 6; g.translate(T[0], T[1] + 400 * un); g.rotate(a - PI / 2); rr(g, -330, -150, 660, 300, 30); g.fill(); g.stroke(); g.restore(); }
  vig(g, 0.4); grain(g, u); }
