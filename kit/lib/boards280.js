// kit/lib/boards280.js (W6e 12-20): s280 "What If You Bent Over to Tie Your Shoes". Boards 1080x1920, u = s since the board started.
// laceBoard   close-up: his two hands pull the laces of a red sneaker into a tight bow (o.skin, o.sleeve), then a red jolt star on the cuff (o.jolt)
// spineBoard  a back cut-away: the long muscle bands beside the spine squeeze in like a fist (o.clamp = seconds when it clamps)
// itemsUnder(g, x, y, s, t, k0): fore overlay in plate px: remote, sock, controller, charger, pizza slice pop out from under the couch one by one
import { INK, ss, lerp, fr, rnd, cl } from './boards.js';
const { sin, cos, PI, hypot, atan2, max, min } = Math;
const rr = (g, x, y, w, h, r, fill, lw = 0, st = INK) => { g.beginPath(); g.roundRect(x, y, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = st; g.stroke(); } };
const ell = (g, x, y, a, b, rot, fill, lw = 0) => { g.beginPath(); g.ellipse(x, y, a, b, rot, 0, 7); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); } };
const cap = (g, a, b, w, fill) => { g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = w + 12; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); g.strokeStyle = fill; g.lineWidth = w; g.stroke(); };
const hand = (g, x, y, r, skin) => { ell(g, x, y, r, r * 0.88, 0, skin, 7); g.fillStyle = 'rgba(0,0,0,0.12)'; g.beginPath(); g.ellipse(x + r * 0.2, y + r * 0.3, r * 0.7, r * 0.4, 0, 0, 7); g.fill(); };
export function laceBoard(g, u, o = {}) {
  const skin = o.skin || '#B97C55', sleeve = o.sleeve || '#8A4AE0', k = ss(u / 0.9), jolt = o.jolt ?? 99, kj = ss((u - jolt) / 0.12) * (1 - ss((u - jolt - 0.5) / 0.3));
  g.fillStyle = '#F2B84A'; g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = '#E5A12E'; for (let i = 0; i < 12; i++) g.fillRect(0, 1250 + i * 60, 1080, 5);
  // floor + the sneaker from above-side (toe left), big
  ell(g, 560, 1320, 500, 60, 0, 'rgba(0,0,0,0.18)');
  g.beginPath(); g.moveTo(120, 1180); g.quadraticCurveTo(130, 980, 420, 930); g.lineTo(820, 900); g.quadraticCurveTo(980, 930, 990, 1180); g.closePath(); g.fillStyle = '#D8252E'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  rr(g, 100, 1170, 910, 90, 40, '#F6F4EE', 9); rr(g, 120, 1230, 870, 24, 10, '#D9D5CB');
  ell(g, 810, 960, 150, 60, 0.1, '#2A0A10'); g.fillStyle = '#FFFFFF';
  for (let i = 0; i < 4; i++) { const y = 990 + i * 50; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 24; g.beginPath(); g.moveTo(300 + i * 24, y - 10); g.lineTo(560 + i * 24, y + 30); g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 15; g.stroke(); }
  // the bow forms on the top lace (centre 440, 1010): two loops grow, the ends hang
  const bx = 430, by = 1010, L = 80 + 90 * k;
  g.save(); g.translate(bx, by); for (const s of [-1, 1]) { g.save(); g.rotate(s * 0.5); ell(g, s * L * 0.55, -10, L * 0.55, 36 * (0.3 + 0.7 * k), 0, null, 0); g.lineWidth = 26; g.strokeStyle = INK; g.beginPath(); g.ellipse(s * L * 0.55, -10, L * 0.55, 36 * (0.3 + 0.7 * k), 0, 0, 7); g.stroke(); g.lineWidth = 15; g.strokeStyle = '#FFFFFF'; g.stroke(); g.restore(); }
  for (const s of [-1, 1]) { g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 24; g.beginPath(); g.moveTo(0, 0); g.lineTo(s * 70, 120 + 40 * k); g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 14; g.stroke(); }
  ell(g, 0, 0, 22, 22, 0, '#FFFFFF', 7); g.restore();
  // hands: the near one pinches the loop and pulls, the far one pulls the end (sleeves come in from the top)
  const h1 = [bx - 120 - 70 * (1 - k) + 60 * sin(u * 3), by - 150 + 40 * (1 - k)], h2 = [bx + 170 + 60 * (1 - k), by - 130 + 30 * (1 - k)];
  cap(g, [h1[0] - 140, h1[1] - 520], h1, 90, sleeve); cap(g, [h2[0] + 140, h2[1] - 520], h2, 90, sleeve); hand(g, h1[0], h1[1], 62, skin); hand(g, h2[0], h2[1], 62, skin);
  if (kj > 0) { g.save(); g.translate(700, 560); g.rotate(0.2); g.globalAlpha = kj; g.beginPath(); for (let i = 0; i < 16; i++) { const a = i * PI / 8, r = i % 2 ? 90 : 210; g.lineTo(r * cos(a), r * sin(a)); } g.closePath(); g.fillStyle = '#FF2A2A'; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); g.restore(); }
  g.save(); g.globalAlpha = 0.12; g.fillStyle = '#000'; g.fillRect(0, 0, 1080, 40); g.restore();
}
export function spineBoard(g, u, o = {}) {
  const at = o.clamp ?? 1.0, k = ss((u - at) / 0.45), pulse = k > 0.9 ? 0.012 * sin(u * 26) : 0, P = 1 - 0.34 * k + pulse;
  g.fillStyle = '#C0392B'; g.fillRect(0, 0, 1080, 1920); g.fillStyle = 'rgba(255,255,255,0.08)'; for (let i = 0; i < 10; i++) g.fillRect(0, 140 + i * 190, 1080, 70);
  // the back of a teal tee, cut open
  g.beginPath(); g.moveTo(190, 330); g.quadraticCurveTo(540, 250, 890, 330); g.lineTo(930, 1300); g.quadraticCurveTo(540, 1390, 150, 1300); g.closePath(); g.fillStyle = '#F0C9A0'; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  // spine: a column of vertebrae down the middle
  for (let i = 0; i < 11; i++) { const y = 400 + i * 78; rr(g, 490, y, 100, 58, 22, '#F6F1E4', 7); }
  // the two long muscle bands squeeze toward the spine; red stripes show the strain
  for (const s of [-1, 1]) { const cx = 540 + s * lerp(250, 150, k) * (1 + pulse * 2), wd = 140 * P;
    g.beginPath(); g.moveTo(cx - wd, 380); g.quadraticCurveTo(cx - wd * 1.3, 840, cx - wd * 0.9, 1260); g.lineTo(cx + wd * 0.9, 1260); g.quadraticCurveTo(cx + wd * 1.3, 840, cx + wd, 380); g.closePath(); g.fillStyle = k > 0.5 ? '#E8302A' : '#D8506A'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
    g.strokeStyle = 'rgba(255,200,200,0.55)'; g.lineWidth = 8; for (let j = -2; j <= 2; j++) { g.beginPath(); g.moveTo(cx + j * wd * 0.35, 420); g.quadraticCurveTo(cx + j * wd * 0.45, 840, cx + j * wd * 0.3, 1230); g.stroke(); } }
  // squeeze arrows
  g.save(); g.globalAlpha = ss((u - at + 0.1) / 0.2) * 0.95; for (const s of [-1, 1]) for (const y of [700, 1000]) { const x = 540 + s * 440 - s * 80 * k; g.beginPath(); g.moveTo(x, y); g.lineTo(x - s * 120, y - 50); g.lineTo(x - s * 120, y + 50); g.closePath(); g.fillStyle = '#FFE14A'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); } g.restore();
  // the fist (clamp) shape at the bottom, closing with k
  const fx = 540, fy = 1580, fs = 1 + 0.1 * sin(u * 8) * k; g.save(); g.translate(fx, fy); g.scale(fs, fs); rr(g, -150, -90, 300, 180, 50, '#FFD24A', 10); for (let i = 0; i < 4; i++) rr(g, -140 + i * 72, -110 + (i % 2) * 6, 66, 80 * (0.75 + 0.25 * k), 24, '#FFE27A', 7); rr(g, -60, 40, 150, 70, 30, '#FFC02A', 8); g.restore();
}
// itemsUnder(g, x, y, s, t, t0, gap): the things that roll out from under the couch: (x, y) = the spot on the floor under the couch edge, s = scale (px per unit), t = clock, t0 = the first pop, gap = seconds between pops
export function itemsUnder(g, x, y, s, t, t0, gap = 0.34) {
  const items = [
    (g) => { rr(g, -26, -9, 52, 18, 5, '#2A2E3A', 2.2); for (let i = 0; i < 4; i++) { g.fillStyle = ['#E8302A', '#3FC06A', '#FFD24A', '#4A9AF0'][i]; g.beginPath(); g.arc(-14 + i * 9, 0, 2.6, 0, 7); g.fill(); } },        // remote
    (g) => { g.beginPath(); g.moveTo(-14, -14); g.lineTo(8, -14); g.lineTo(10, 6); g.quadraticCurveTo(24, 8, 22, 18); g.lineTo(-18, 18); g.closePath(); g.fillStyle = '#F6F4EE'; g.fill(); g.lineWidth = 2.2; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#E8302A'; g.fillRect(-14, -14, 22, 6); },   // sock
    (g) => { rr(g, -30, -13, 60, 26, 12, '#2A6AE0', 2.4); rr(g, -22, -6, 8, 12, 3, '#F6F4EE'); g.fillStyle = '#F6F4EE'; g.beginPath(); g.arc(14, -3, 4, 0, 7); g.fill(); g.beginPath(); g.arc(22, 4, 4, 0, 7); g.fill(); },   // game controller
    (g) => { rr(g, -12, -9, 24, 18, 4, '#F6F4EE', 2.2); g.strokeStyle = '#F6F4EE'; g.lineWidth = 3; g.beginPath(); g.moveTo(12, 0); g.quadraticCurveTo(34, -14, 40, 6); g.stroke(); rr(g, 36, 0, 12, 12, 3, '#2A2E3A', 2); },       // phone charger
    (g) => { g.beginPath(); g.moveTo(-22, -12); g.lineTo(24, -4); g.lineTo(-4, 20); g.closePath(); g.fillStyle = '#FFC24A'; g.fill(); g.lineWidth = 2.4; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#D8302A'; for (const [a, b] of [[-4, -2], [8, 2], [-6, 8]]) { g.beginPath(); g.arc(a, b, 3, 0, 7); g.fill(); } },   // pizza slice
  ];
  const pos = [[-150, 8], [-70, 24], [20, 4], [110, 26], [190, 6]];
  items.forEach((f, i) => { const k = ss((t - t0 - i * gap) / 0.22); if (k <= 0) return; const pop = 1 + 0.35 * sin(k * PI) * (1 - k); g.save(); g.translate(x + pos[i][0] * s, y + pos[i][1] * s - 14 * s * (1 - k)); g.scale(s * pop * k, s * pop * k); g.rotate((i % 2 ? 0.2 : -0.18) * (1 - k * 0.5)); ell(g, 0, 20, 34, 6, 0, 'rgba(0,0,0,0.22)'); f(g); g.restore(); });
}
