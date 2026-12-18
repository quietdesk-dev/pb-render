// kit/lib/boards257.js (W3h 12-18): s257 "What If You Scratched a Bug Bite Too Much" boards + plate props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s257-scratched-bug-bite\facts.md): scratching breaks the skin; germs from the skin / under the nails get into the scratch (cellulitis):
// the area swells, turns warm/hot and hurts; treated with antibiotics (IV in hospital when it is bad). No numbers on screen. Cartoon germs, no gore (a tiny red dot only).
//   biteBoard   dusk lawn: his ankle above a sneaker; a mosquito flies in, lands, bites (o.biteAt), a pink bump rises, it flies off
//   germBoard   macro skin: a big fingertip scrapes the bite; smiling cartoon germs ride under the nail; on o.dropAt they slide into the scratch, which glows
//   hotBoard    the puffy shin (same skin + red flush), heat waves; a fingertip touches it (o.touchAt) and jerks back
//   summerBoard blazing sun over the backyard fence, heat shimmer, a thermometer rising, NEXT SUMMER banner
// Plate-px props: mosquito, bump, shin (the swollen lower leg), clipboard, burger, scarf, glowSpot
import { INK, cl, ss, lerp, fr } from './boards.js';
import { fitText, glow } from './short.js';
const { sin, cos, max, min, PI, abs, hypot, atan2 } = Math;
const shadeC = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = (c) => Math.round(max(0, min(255, k < 0 ? c * (1 + k) : c + (255 - c) * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
const rnd = (i) => fr(sin(i * 12.9898) * 43758.5453);
const vbg = (g, c0, c1, c2) => { const G = g.createLinearGradient(0, 0, 0, 1920); G.addColorStop(0, c0); G.addColorStop(0.55, c1); G.addColorStop(1, c2); g.fillStyle = G; g.fillRect(0, 0, 1080, 1920); };
const label = (g, tx, x, y, w0, a = 1) => { if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = INK; g.beginPath(); g.roundRect(x - w0 / 2 - 10, y - 50, w0 + 20, 100, 22); g.fill(); g.fillStyle = '#FFFFFF'; fitText(g, tx, x, y, w0, 72); g.restore(); };

// a cartoon germ: a round lime/violet blob with little bumps, two eyes, a grin (cute, not gross)
export function germ(g, x, y, r, u, i = 0) { const c = ['#8BE04A', '#B07AF0', '#5FD3C0'][i % 3]; g.save(); g.translate(x, y); g.rotate(0.15 * sin(u * 6 + i)); g.fillStyle = INK; g.beginPath();
  for (let k = 0; k <= 24; k++) { const a = (k / 24) * 2 * PI, rr = r * (1.12 + 0.1 * sin(a * 7 + u * 5)); g.lineTo(rr * cos(a), rr * sin(a)); } g.fill(); g.fillStyle = c; g.beginPath();
  for (let k = 0; k <= 24; k++) { const a = (k / 24) * 2 * PI, rr = r * (1 + 0.1 * sin(a * 7 + u * 5)); g.lineTo(rr * cos(a), rr * sin(a)); } g.fill();
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(-0.35 * r, -0.4 * r, 0.3 * r, 0.18 * r, -0.5, 0, 7); g.fill();
  for (const s of [-1, 1]) { g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(s * 0.3 * r, -0.1 * r, 0.22 * r, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(s * 0.3 * r + 0.05 * r, -0.08 * r, 0.11 * r, 0, 7); g.fill(); }
  g.strokeStyle = INK; g.lineWidth = 0.09 * r; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0.15 * r, 0.3 * r, 0.2, PI - 0.2); g.stroke(); g.restore(); }

// the mosquito (plate or board): s = body length; wings buzz; o.dip = proboscis down (0..1); facing +x
export function mosquito(g, x, y, s, t = 0, ang = 0, dip = 0) { g.save(); g.translate(x, y); g.rotate(ang); g.lineCap = 'round';
  g.strokeStyle = INK; g.lineWidth = 0.035 * s; for (let i = 0; i < 3; i++) { const lx = -0.05 * s + i * 0.12 * s; g.beginPath(); g.moveTo(lx, 0.05 * s); g.lineTo(lx - 0.12 * s + i * 0.06 * s, 0.32 * s); g.lineTo(lx - 0.2 * s + i * 0.1 * s, 0.5 * s); g.stroke(); }
  const wa = 0.5 + 0.5 * sin(t * 90); g.fillStyle = 'rgba(220,240,255,0.55)'; g.strokeStyle = 'rgba(40,40,60,0.6)'; g.lineWidth = 0.02 * s;
  for (const k of [0, 1]) { g.save(); g.rotate(-0.5 - 0.7 * wa + k * 0.35); g.beginPath(); g.ellipse(-0.05 * s, -0.28 * s, 0.11 * s, 0.32 * s, 0, 0, 7); g.fill(); g.stroke(); g.restore(); }
  g.fillStyle = '#3A3440'; g.strokeStyle = INK; g.lineWidth = 0.03 * s; g.beginPath(); g.ellipse(-0.32 * s, 0.02 * s, 0.3 * s, 0.09 * s, 0.12, 0, 7); g.fill(); g.stroke();
  g.strokeStyle = '#D8D2C8'; g.lineWidth = 0.025 * s; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-0.5 * s + i * 0.12 * s, -0.04 * s); g.lineTo(-0.48 * s + i * 0.12 * s, 0.08 * s); g.stroke(); }
  g.fillStyle = '#4A4250'; g.beginPath(); g.ellipse(0.04 * s, 0, 0.12 * s, 0.09 * s, 0, 0, 7); g.fill(); g.beginPath(); g.arc(0.17 * s, 0.01 * s, 0.07 * s, 0, 7); g.fill();
  g.fillStyle = '#E8473B'; g.beginPath(); g.arc(0.19 * s, -0.01 * s, 0.03 * s, 0, 7); g.fill();
  g.strokeStyle = INK; g.lineWidth = 0.025 * s; g.beginPath(); g.moveTo(0.22 * s, 0.03 * s); g.lineTo(0.22 * s + 0.3 * s * cos(0.3 + 0.9 * dip), 0.03 * s + 0.3 * s * sin(0.3 + 0.9 * dip)); g.stroke(); g.restore(); }

// the bite bump on the skin (plate px): r = size, k = 0..1 grown, sk = his skin, scr = scratch lines 0..1, bl = tiny blood dot 0..1
export function bump(g, x, y, r, k, sk, t = 0, scr = 0, bl = 0) { if (k <= 0) return; g.save(); const R = r * (0.6 + 0.4 * k) * (1 + 0.05 * sin(t * 9));
  glow(g, x, y, 1.8 * R, 'rgba(255,60,70,0.9)', 0.35 * k + 0.15 * scr);
  const G = g.createRadialGradient(x - 0.3 * R, y - 0.35 * R, 0.1 * R, x, y, R); G.addColorStop(0, shadeC(sk, 0.35)); G.addColorStop(1, shadeC(sk, -0.05)); g.fillStyle = G; g.beginPath(); g.ellipse(x, y, R, 0.8 * R, 0, 0, 7); g.fill();
  g.strokeStyle = 'rgba(200,40,60,0.85)'; g.lineWidth = 0.12 * R; g.beginPath(); g.ellipse(x, y, R, 0.8 * R, 0, 0, 7); g.stroke();
  if (scr > 0) { g.globalAlpha = min(1, scr); g.strokeStyle = '#E0364A'; g.lineWidth = 0.1 * R; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(x - 0.9 * R, y - 0.5 * R + i * 0.45 * R); g.lineTo(x + 0.9 * R, y - 0.75 * R + i * 0.45 * R); g.stroke(); } g.globalAlpha = 1; }
  if (bl > 0) { g.fillStyle = '#D0182E'; g.beginPath(); g.arc(x + 0.15 * R, y + 0.1 * R, 0.18 * R * min(1, bl), 0, 7); g.fill(); }
  g.restore(); }

// the swollen lower leg (plate px): K knee, A ankle, r = person head radius, k = swelling 0..1, sk skin, hot = heat waves 0..1; the pant leg is rolled up to the knee
export function shin(g, K, A, r, k, sk, t = 0, hot = 0, pant = '#2A2E5A') { const dx = A[0] - K[0], dy = A[1] - K[1], L = hypot(dx, dy), a = atan2(dy, dx); g.save(); g.translate(K[0], K[1]); g.rotate(a);
  const w0 = 0.42 * r, w1 = w0 * (1 + 0.55 * k * (1 + 0.04 * sin(t * 6)));
  g.fillStyle = INK; g.beginPath(); g.moveTo(0, -w0 - 4); g.bezierCurveTo(0.35 * L, -w1 - 6, 0.7 * L, -w1 - 6, L * 1.02, -0.8 * w0 - 4); g.lineTo(L * 1.02, 0.8 * w0 + 4); g.bezierCurveTo(0.7 * L, w1 + 6, 0.35 * L, w1 + 6, 0, w0 + 4); g.closePath(); g.fill();
  const G = g.createLinearGradient(0, -w1, 0, w1); G.addColorStop(0, shadeC(sk, 0.18)); G.addColorStop(1, shadeC(sk, -0.12)); g.fillStyle = G;
  g.beginPath(); g.moveTo(0, -w0); g.bezierCurveTo(0.35 * L, -w1, 0.7 * L, -w1, L * 1.02, -0.8 * w0); g.lineTo(L * 1.02, 0.8 * w0); g.bezierCurveTo(0.7 * L, w1, 0.35 * L, w1, 0, w0); g.closePath(); g.fill();
  g.globalAlpha = 0.55 * k; g.fillStyle = 'rgba(235,60,70,0.7)'; g.beginPath(); g.ellipse(0.55 * L, 0, 0.36 * L, 0.8 * w1, 0, 0, 7); g.fill(); g.globalAlpha = 1;
  g.fillStyle = 'rgba(255,255,255,0.25)'; g.beginPath(); g.ellipse(0.5 * L, -0.55 * w1, 0.3 * L, 0.12 * w1, 0, 0, 7); g.fill();
  if (k > 0) bump(g, 0.8 * L, -0.1 * w0, 0.28 * r, 1, sk, t, 0.6, 0);
  g.fillStyle = INK; g.beginPath(); g.roundRect(-0.12 * L, -w0 - 12, 0.16 * L, 2 * w0 + 24, 8); g.fill(); g.fillStyle = pant; g.beginPath(); g.roundRect(-0.1 * L, -w0 - 8, 0.12 * L, 2 * w0 + 16, 6); g.fill();   // the rolled pant cuff
  g.restore();
  if (hot > 0) { g.save(); g.globalAlpha = hot; g.strokeStyle = 'rgba(255,90,60,0.9)'; g.lineWidth = 0.08 * r; g.lineCap = 'round'; const M = [lerp(K[0], A[0], 0.55), lerp(K[1], A[1], 0.55)];
    for (let i = 0; i < 3; i++) { const x0 = M[0] + (i - 1) * 0.45 * r, q = fr(t * 1.4 + i / 3); g.globalAlpha = hot * sin(q * PI); g.beginPath(); for (let j = 0; j <= 10; j++) { const yy = M[1] - 0.5 * r - q * 1.4 * r - j * 0.1 * r; g.lineTo(x0 + 0.1 * r * sin(j * 1.2 + t * 8), yy); } g.stroke(); } g.restore(); } }

// a pulsing red glow (plate px)
export function glowSpot(g, x, y, R, t, k = 1) { glow(g, x, y, R * (1 + 0.12 * sin(t * 5)), 'rgba(255,40,50,0.95)', k * (0.3 + 0.15 * sin(t * 5))); }

// the doctor's clipboard (held at the fist, plate px; s = height)
export function clipboard(g, x, y, s, t = 0) { g.save(); g.translate(x, y); g.rotate(-0.12 + 0.03 * sin(t * 2)); g.fillStyle = INK; g.beginPath(); g.roundRect(-0.39 * s, -0.52 * s, 0.78 * s, 1.04 * s, 0.06 * s); g.fill();
  g.fillStyle = '#C8874A'; g.beginPath(); g.roundRect(-0.36 * s, -0.49 * s, 0.72 * s, 0.98 * s, 0.05 * s); g.fill(); g.fillStyle = '#FFFFFF'; g.fillRect(-0.3 * s, -0.4 * s, 0.6 * s, 0.84 * s);
  g.fillStyle = '#9AA4B4'; g.beginPath(); g.roundRect(-0.14 * s, -0.56 * s, 0.28 * s, 0.12 * s, 0.03 * s); g.fill(); g.fillStyle = '#8A94A6'; for (let i = 0; i < 6; i++) g.fillRect(-0.24 * s, -0.28 * s + i * 0.12 * s, (0.48 - 0.12 * (i % 2)) * s, 0.035 * s);
  g.strokeStyle = '#E8473B'; g.lineWidth = 0.035 * s; g.beginPath(); g.moveTo(-0.24 * s, 0.38 * s); g.lineTo(-0.12 * s, 0.22 * s); g.lineTo(0, 0.32 * s); g.lineTo(0.12 * s, 0.12 * s); g.lineTo(0.24 * s, 0.18 * s); g.stroke(); g.restore(); }

// a burger held in a hand (plate px; s = width), bitten = a bite out of the top right
export function burger(g, x, y, s, bitten = 0) { g.save(); g.translate(x, y); const L = [['#E09A3A', -0.3, 0.22], ['#7BC043', -0.08, 0.06], ['#F2C230', -0.02, 0.05], ['#6A3A22', 0.06, 0.13], ['#E09A3A', 0.2, 0.12]];
  g.fillStyle = INK; g.beginPath(); g.roundRect(-0.54 * s, -0.44 * s, 1.08 * s, 0.82 * s, 0.3 * s); g.fill();
  for (const [c, y0, h] of L) { g.fillStyle = c; g.beginPath(); g.roundRect(-0.5 * s, y0 * s - (y0 < -0.2 ? 0.1 * s : 0), s, h * s + (y0 < -0.2 ? 0.1 * s : 0), y0 < -0.2 ? [0.4 * s, 0.4 * s, 0.05 * s, 0.05 * s] : 0.06 * s); g.fill(); }
  g.fillStyle = '#FFF2D0'; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(-0.3 * s + i * 0.14 * s, -0.28 * s + 0.03 * s * (i % 2), 0.03 * s, 0.016 * s, 0.4, 0, 7); g.fill(); }
  if (bitten > 0) { g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(0.42 * s, -0.3 * s + i * 0.16 * s, 0.13 * s * min(1, bitten), 0, 7); g.fill(); } }
  g.restore(); }

// a striped winter scarf around the neck (plate px): N = neck point, r = head radius, f = facing
export function scarf(g, N, r, f = 1, t = 0) { g.save(); g.translate(N[0], N[1]); g.fillStyle = INK; g.beginPath(); g.roundRect(-0.62 * r, -0.2 * r, 1.24 * r, 0.46 * r, 0.2 * r); g.fill();
  g.fillStyle = '#E8473B'; g.beginPath(); g.roundRect(-0.58 * r, -0.16 * r, 1.16 * r, 0.38 * r, 0.17 * r); g.fill(); g.fillStyle = '#FFFFFF'; for (let i = 0; i < 4; i++) g.fillRect(-0.45 * r + i * 0.28 * r, -0.16 * r, 0.1 * r, 0.38 * r);
  g.rotate(-0.12 * f + 0.04 * sin(t * 2)); g.fillStyle = INK; g.beginPath(); g.roundRect(0.08 * r * f - 0.2 * r, 0.1 * r, 0.4 * r, 0.95 * r, 0.1 * r); g.fill(); g.fillStyle = '#E8473B'; g.beginPath(); g.roundRect(0.08 * r * f - 0.17 * r, 0.13 * r, 0.34 * r, 0.89 * r, 0.08 * r); g.fill();
  g.fillStyle = '#FFFFFF'; for (let i = 0; i < 3; i++) g.fillRect(0.08 * r * f - 0.17 * r, 0.3 * r + i * 0.26 * r, 0.34 * r, 0.08 * r); g.restore(); }

// a hand's fingertips (board px, local coords: fingers point down +y, the middle tip at y ~ 100): n fingers side by side, nails with white tips, knuckle creases
export function fingers(g, sk, n = 3, sp = 175, wd = 170) { const mid = (n - 1) / 2, order = [...Array(n).keys()].sort((a, b) => abs(b - mid) - abs(a - mid));
  for (const i of order) { const dx = (i - mid) * sp, dy = -60 * abs(i - mid); g.save(); g.translate(dx, dy);
    g.fillStyle = INK; g.beginPath(); g.roundRect(-wd / 2 - 10, -1000, wd + 20, 1110, wd / 2 + 10); g.fill(); const FG = g.createLinearGradient(-wd / 2, 0, wd / 2, 0); FG.addColorStop(0, shadeC(sk, 0.12)); FG.addColorStop(1, shadeC(sk, -0.18)); g.fillStyle = FG; g.beginPath(); g.roundRect(-wd / 2, -990, wd, 1090, wd / 2); g.fill();
    g.strokeStyle = shadeC(sk, -0.35); g.lineWidth = 7; g.lineCap = 'round'; for (const ky of [-330, -360, -640]) { g.beginPath(); g.moveTo(-0.3 * wd, ky); g.quadraticCurveTo(0, ky + 16, 0.3 * wd, ky); g.stroke(); }
    g.fillStyle = INK; g.beginPath(); g.roundRect(-0.36 * wd, -120, 0.72 * wd, 220, [16, 16, 0.36 * wd, 0.36 * wd]); g.fill(); g.fillStyle = '#F2C9BC'; g.beginPath(); g.roundRect(-0.31 * wd, -112, 0.62 * wd, 200, [12, 12, 0.3 * wd, 0.3 * wd]); g.fill();
    g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-0.31 * wd, 52, 0.62 * wd, 36, [4, 4, 0.3 * wd, 0.3 * wd]); g.fill(); g.fillStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); g.ellipse(-0.1 * wd, -40, 0.08 * wd, 0.3 * wd, 0, 0, 7); g.fill(); g.restore(); } }
// ---------------- boards ----------------
export function biteBoard(g, u, o = {}) { const sk = o.skin || '#7A4A2E', ba = o.biteAt ?? 0.65, la = ba - 0.25;
  vbg(g, '#5A3AA8', '#F28A5A', '#2E7A3A'); glow(g, 820, 520, 420, 'rgba(255,200,120,0.9)', 0.5);   // dusk sky + the low sun glow
  g.save(); g.fillStyle = '#1E1430'; for (let i = 0; i < 9; i++) { g.fillRect(i * 130 - 10, 760, 110, 340); g.beginPath(); g.moveTo(i * 130 - 10, 760); g.lineTo(i * 130 + 45, 712); g.lineTo(i * 130 + 100, 760); g.fill(); } g.restore();   // the fence in silhouette
  g.save(); for (let i = 0; i < 6; i++) { const x = 80 + i * 190, y = 300 + 40 * sin(i * 1.7); g.strokeStyle = '#120E18'; g.lineWidth = 4; g.beginPath(); g.moveTo(x - 95, y - 20); g.quadraticCurveTo(x, y + 30, x + 95, y - 20); g.stroke(); glow(g, x, y + 8, 44, 'rgba(255,230,150,1)', 0.75 + 0.2 * sin(u * 4 + i)); g.fillStyle = '#FFE9A8'; g.beginPath(); g.arc(x, y + 8, 14, 0, 7); g.fill(); } g.restore();   // string lights
  const G = g.createLinearGradient(0, 1100, 0, 1920); G.addColorStop(0, '#3E9A44'); G.addColorStop(1, '#1F6A2C'); g.fillStyle = G; g.fillRect(0, 1100, 1080, 820);
  g.save(); g.strokeStyle = '#5CC05A'; g.lineWidth = 6; for (let i = 0; i < 70; i++) { const x = rnd(i) * 1080, y = 1140 + rnd(i + 99) * 760; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 8 * sin(u * 2 + i), y - 40); g.stroke(); } g.restore();
  // the leg: a big shin coming down from the top-left to a sneaker at the bottom right (pant cuff at the top)
  g.save(); g.translate(300, 380); g.rotate(-0.38); const LL = 1150;
  g.fillStyle = INK; g.beginPath(); g.roundRect(-160, -40, 320, LL + 60, 150); g.fill(); const SG = g.createLinearGradient(-150, 0, 150, 0); SG.addColorStop(0, shadeC(sk, 0.15)); SG.addColorStop(1, shadeC(sk, -0.15)); g.fillStyle = SG; g.beginPath(); g.roundRect(-150, -30, 300, LL + 40, 140); g.fill();
  g.fillStyle = INK; g.beginPath(); g.roundRect(-200, -260, 400, 300, 40); g.fill(); g.fillStyle = '#2A2E5A'; g.beginPath(); g.roundRect(-190, -250, 380, 280, 34); g.fill();   // pant cuff
  g.fillStyle = INK; g.beginPath(); g.roundRect(-170, LL - 210, 340, 170, 40); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-160, LL - 200, 320, 150, 34); g.fill(); g.fillStyle = '#E8473B'; g.fillRect(-160, LL - 170, 320, 22);   // sock
  g.fillStyle = INK; g.beginPath(); g.roundRect(-190, LL - 60, 470, 260, 90); g.fill(); g.fillStyle = '#3F8FE0'; g.beginPath(); g.roundRect(-180, LL - 50, 450, 230, 80); g.fill(); g.fillStyle = '#FFFFFF'; g.fillRect(-180, LL + 120, 450, 40);   // sneaker
  g.restore();
  const B0 = [300 + sin(0.38) * 760, 380 + cos(0.38) * 760];   // the bite spot on the shin, above the sock
  bump(g, B0[0], B0[1], 70, ss((u - ba) / 0.5), sk, u);
  // the mosquito: flies in from the top right, lands on the spot, dips, then flies off
  const off = o.offAt ?? 1.55; let mx, my, ang = 0.35, dip = 0;
  if (u < la) { const q = ss(u / la); mx = lerp(1150, B0[0] + 60, q) + 40 * sin(u * 9); my = lerp(240, B0[1] - 90, q) + 30 * cos(u * 11); ang = 0.2; }
  else if (u < off) { mx = B0[0] + 60; my = B0[1] - 90; dip = ss((u - la) / 0.25); }
  else { const q = ss((u - off) / 0.5); mx = lerp(B0[0] + 60, 1250, q); my = lerp(B0[1] - 90, 200, q); ang = -0.4; }
  mosquito(g, mx, my, 260, u, ang, dip); }

export function germBoard(g, u, o = {}) { const sk = o.skin || '#7A4A2E', da = o.dropAt ?? 2.0;
  // macro skin: a warm skin field with pores + fine lines
  const G = g.createRadialGradient(540, 1100, 100, 540, 1000, 1300); G.addColorStop(0, shadeC(sk, 0.22)); G.addColorStop(1, shadeC(sk, -0.25)); g.fillStyle = G; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.fillStyle = shadeC(sk, -0.2); for (let i = 0; i < 90; i++) { g.beginPath(); g.arc(rnd(i) * 1080, rnd(i + 50) * 1920, 4 + 4 * rnd(i + 7), 0, 7); g.fill(); }
  g.strokeStyle = shadeC(sk, -0.12); g.lineWidth = 4; for (let i = 0; i < 14; i++) { const y = i * 150 + 40; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(300, y + 40, 700, y - 40, 1080, y + 20); g.stroke(); } g.restore();
  // the bite + the scratch (the cut) across the middle
  const C = [540, 1240], kc = ss((u - da + 0.1) / 0.4);
  bump(g, C[0], C[1], 190, 1, sk, u, 1, 0);
  g.save(); g.strokeStyle = INK; g.lineWidth = 30; g.lineCap = 'round'; g.beginPath(); g.moveTo(330, 1300); g.lineTo(760, 1190); g.stroke(); g.strokeStyle = '#E0364A'; g.lineWidth = 18; g.stroke(); g.restore();
  glow(g, 545, 1245, 260, 'rgba(255,40,60,0.9)', 0.15 + 0.35 * kc + 0.1 * kc * sin(u * 9));
  // the fingertip comes down from the top right and scrapes back and forth over the bite until da, then lifts away
  const lift = ss((u - da) / 0.45), sc = sin(u * 13) * (1 - lift), fx = 640 + 120 * sc + 260 * lift, fy = 1060 - 26 * abs(sc) - 520 * lift;
  g.save(); g.translate(fx, fy); g.rotate(-0.55); fingers(g, sk, 3, 175, 170); g.fillStyle = '#6A5A3A'; g.beginPath(); g.roundRect(-55, 82, 110, 18, 9); g.fill();
  g.restore();
  // the germs: ride under the nail tip, then on da drop and slide into the cut and wiggle there
  for (let i = 0; i < 6; i++) { const tip = [fx + 90 * cos(-0.55) * 0 + (i - 2.5) * 34 + 60, fy + 70 + 12 * sin(i * 2)], q = ss((u - da - 0.05 * i) / 0.5);
    const tgt = [lerp(360, 740, i / 5), lerp(1295, 1195, i / 5) + 6 * sin(u * 8 + i)], x = lerp(tip[0], tgt[0], q), y = lerp(tip[1], tgt[1], q);
    if (u < da || q > 0) germ(g, x, y, 34 - 2 * (i % 3) - 8 * q, u, i); }
  label(g, 'GERMS', 860, 900, 300, ss((u - (o.germAt ?? 0.5)) / 0.25) * (1 - ss((u - da) / 0.3))); }

export function hotBoard(g, u, o = {}) { const sk = o.skin || '#7A4A2E', ta = o.touchAt ?? 0.4;
  vbg(g, '#8FD6F0', '#F4E9DC', '#3A6EA8');   // morning bathroom light: aqua tiles fading to the navy floor
  g.save(); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 6; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(i * 140, 0); g.lineTo(i * 140, 900); g.stroke(); g.beginPath(); g.moveTo(0, i * 110); g.lineTo(1080, i * 110); g.stroke(); } g.restore();
  // the puffy shin across the board (knee at the left, ankle at the right), same skin + red flush
  shin(g, [-60, 1250], [930, 1140], 520, 0.75, sk, u, 0, '#2A2E5A');
  g.save(); g.translate(930, 1140); g.rotate(-0.11); g.fillStyle = INK; g.beginPath(); g.roundRect(-10, -190, 150, 380, 30); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(0, -180, 130, 360, 24); g.fill(); g.fillStyle = '#E8473B'; g.fillRect(40, -180, 22, 360);
  g.fillStyle = INK; g.beginPath(); g.roundRect(110, -220, 300, 470, 90); g.fill(); g.fillStyle = '#3F8FE0'; g.beginPath(); g.roundRect(120, -210, 280, 450, 80); g.fill(); g.fillStyle = '#FFFFFF'; g.fillRect(360, -210, 40, 450); g.restore();
  glow(g, 480, 1190, 380, 'rgba(255,60,40,0.9)', 0.2 + 0.06 * sin(u * 6));
  g.save(); g.strokeStyle = 'rgba(255,80,40,0.85)'; g.lineWidth = 16; g.lineCap = 'round'; for (let i = 0; i < 4; i++) { const q = fr(u * 1.2 + i / 4), x0 = 320 + i * 150; g.globalAlpha = sin(q * PI); g.beginPath(); for (let j = 0; j <= 12; j++) g.lineTo(x0 + 22 * sin(j * 1.1 + u * 9), 960 - q * 360 - j * 22); g.stroke(); } g.restore();
  // the fingertip: down from the top, touches at ta, jerks back up ~0.3 s later with motion lines
  const dn = ss(u / max(0.05, ta)), back = ss((u - ta - 0.22) / 0.18), fy = lerp(-200, 900, dn) - 700 * back, fx = 600 + 40 * back;
  g.save(); g.translate(fx, fy - 100); g.rotate(0.12); fingers(g, sk, 2, 150, 150); g.restore();
  if (back > 0 && back < 1) { g.save(); g.globalAlpha = 1 - back; g.strokeStyle = INK; g.lineWidth = 12; g.lineCap = 'round'; for (const dx of [-180, 0, 180]) { g.beginPath(); g.moveTo(fx + dx, fy + 280); g.lineTo(fx + dx * 1.2, fy + 420); g.stroke(); } g.restore(); }
  if (u > ta) { const k = 1 - ss((u - ta - 0.3) / 0.4); glow(g, 600, 1000, 200, 'rgba(255,255,255,0.95)', 0.5 * k); } }

export function summerBoard(g, u, o = {}) {
  vbg(g, '#1E7FE0', '#6FC6F5', '#FFE08A');
  const S = [700, 560]; g.save(); g.translate(S[0], S[1]); g.rotate(u * 0.6); g.fillStyle = '#FFC21A'; for (let i = 0; i < 12; i++) { g.rotate(PI / 6); g.beginPath(); g.moveTo(-40, -250); g.lineTo(0, -400 - 30 * sin(u * 6 + i)); g.lineTo(40, -250); g.fill(); } g.restore();
  glow(g, S[0], S[1], 420, 'rgba(255,220,80,1)', 0.6); g.fillStyle = INK; g.beginPath(); g.arc(S[0], S[1], 232, 0, 7); g.fill(); g.fillStyle = '#FFD233'; g.beginPath(); g.arc(S[0], S[1], 220, 0, 7); g.fill();
  g.fillStyle = '#FFF2A0'; g.beginPath(); g.arc(S[0] - 70, S[1] - 70, 70, 0, 7); g.fill();
  // the backyard fence + lawn
  g.fillStyle = '#B5653A'; for (let i = 0; i < 9; i++) { g.fillRect(i * 130 - 10, 1260, 112, 380); g.beginPath(); g.moveTo(i * 130 - 10, 1260); g.lineTo(i * 130 + 46, 1210); g.lineTo(i * 130 + 102, 1260); g.fill(); }
  g.fillStyle = 'rgba(80,30,10,0.35)'; for (let i = 0; i < 9; i++) g.fillRect(i * 130 + 90, 1230, 12, 410);
  const G = g.createLinearGradient(0, 1600, 0, 1920); G.addColorStop(0, '#5CC05A'); G.addColorStop(1, '#2E8A3A'); g.fillStyle = G; g.fillRect(0, 1600, 1080, 320);
  // heat shimmer
  g.save(); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 8; for (let i = 0; i < 5; i++) { const x0 = 140 + i * 200, q = fr(u * 0.9 + i / 5); g.globalAlpha = sin(q * PI) * 0.8; g.beginPath(); for (let j = 0; j <= 10; j++) g.lineTo(x0 + 18 * sin(j + u * 7), 1180 - q * 300 - j * 26); g.stroke(); } g.restore();
  // a thermometer at the left, rising
  const tk = ss(u / 0.9); g.save(); g.fillStyle = INK; g.beginPath(); g.roundRect(150, 420, 120, 640, 60); g.fill(); g.beginPath(); g.arc(210, 1080, 95, 0, 7); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(166, 436, 88, 620, 44); g.fill();
  g.fillStyle = '#E8282E'; g.beginPath(); g.arc(210, 1080, 80, 0, 7); g.fill(); const top = lerp(980, 500, tk); g.beginPath(); g.roundRect(184, top, 52, 1080 - top, 26); g.fill(); g.restore();
  label(g, 'NEXT SUMMER', 600, 1060, 700, ss(u / 0.2)); }
