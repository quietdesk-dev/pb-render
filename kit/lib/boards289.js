// kit/lib/boards289.js (W6q 12-20): s289 "What If You Ate Undercooked Chicken" boards + overlays. Boards 1080x1920, u = s since the board started. Cartoon level: no gore, no vomit.
// Facts (v3\s289-ate-undercooked-chicken\facts.md): raw chicken can carry Campylobacter; days of stomach illness; rarely the immune system then attacks the nerves (Guillain-Barre) and legs weaken.
//   drumBoard   a drumstick cut open: golden crust outside, pink raw middle (a thermometer reads LOW)
//   nerveBoard  a nerve: germs flee, body-defender cells turn on the nerve's coating and bite it, the signal sparks stop
//   plateBoard  the birthday table: a platter of chicken untouched, a salad bowl + a clean plate for mom
// Overlays / prop art: drumArt, panArt, saladArt, platterDraw
import { INK, cl, ss, lerp, grain, vig, rad, lin, shade, rnd } from './boards.js';
const { sin, cos, max, min, PI, abs, hypot } = Math;
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const bg = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1300, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };
const GOLD = '#D98A2B', GOLD2 = '#B5651B', PINK = '#F6A0A8', BONE = '#F6EBD2';

// ---- a drumstick lying along +x: the bone end at +x. (x, y) = the centre of the meat, s = scale (meat half-length ~ 5.2 s) ----
export function drumArt(g, x, y, s, rot = 0, o = {}) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineJoin = 'round'; g.lineCap = 'round';
  g.strokeStyle = INK; g.lineWidth = 0.6;
  g.beginPath(); g.roundRect(1.5, -0.95, 7.2, 1.9, 0.9); g.fillStyle = BONE; g.fill(); g.stroke();
  for (const sy of [-1, 1]) { g.beginPath(); g.arc(8.6, sy * 1.15, 1.15, 0, 7); g.fillStyle = BONE; g.fill(); g.stroke(); }
  g.beginPath(); g.moveTo(-5.4, 0.2); g.bezierCurveTo(-5.4, -3.6, 0, -4.6, 2.3, -1.3); g.lineTo(2.3, 1.3); g.bezierCurveTo(0, 4.6, -5.4, 3.8, -5.4, 0.2); g.closePath();
  g.fillStyle = o.col || GOLD; g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,230,160,0.55)'; ell(g, -2.4, -2.2, 2.2, 0.7, -0.35); g.fill();
  g.strokeStyle = GOLD2; g.lineWidth = 0.3; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(-3 + i * 1.3, 1.2 - (i % 2) * 1.4, 0.55, 0.3, 2.6); g.stroke(); }
  g.restore(); }

// ---- the frying pan from above, handle toward -x (held by the handle): chicken legs inside ----
export function panArt(g) { g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.7;
  g.beginPath(); g.roundRect(-8.2, -0.85, 9, 1.7, 0.8); g.fillStyle = '#5A3A24'; g.fill(); g.stroke();
  g.beginPath(); g.arc(5.4, 0, 5.2, 0, 7); g.fillStyle = '#4A4F5C'; g.fill(); g.stroke();
  g.beginPath(); g.arc(5.4, 0, 4.3, 0, 7); g.fillStyle = '#2A2D36'; g.fill();
  drumArt(g, 4.6, -1.5, 0.42, 0.5); drumArt(g, 5.8, 1.6, 0.42, -0.4); }

// ---- the salad bowl held up: bowl bottom toward -x, greens toward +x (drawn with the art axis = up) ----
export function saladArt(g) { g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.6;
  for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(1.2 + 1.1 * (i % 3), -3.2 + i * 1.05, 1.6, 0, 7); g.fillStyle = ['#4FBF4A', '#7ED957', '#35A63A'][i % 3]; g.fill(); g.stroke(); }
  g.beginPath(); g.arc(1.4, -0.1, 0.9, 0, 7); g.fillStyle = '#E8403A'; g.fill();
  g.beginPath(); g.moveTo(-4.2, -5); g.lineTo(0.6, -5.5); g.lineTo(0.6, 5.4); g.lineTo(-4.2, 4.8); g.bezierCurveTo(-5.8, 2, -5.8, -2, -4.2, -5); g.closePath(); g.fillStyle = '#F2F2F6'; g.fill(); g.stroke();
  g.fillStyle = 'rgba(40,120,220,0.5)'; g.fillRect(-3.4, -4, 0.9, 8); }

// ---- overlay: a platter (white oval) of N golden drumsticks, centred at (cx, cy), W px wide ----
export function platterDraw(g, cx, cy, W, n = 4, a = 1) { g.save(); g.globalAlpha *= a; g.translate(cx, cy); const H = W * 0.3;
  g.fillStyle = 'rgba(0,0,0,0.25)'; ell(g, 6, H * 0.35, W * 0.52, H * 0.55); g.fill();
  g.fillStyle = INK; ell(g, 0, 0, W * 0.52, H * 0.58); g.fill(); g.fillStyle = '#F4F4F8'; ell(g, 0, 0, W * 0.49, H * 0.53); g.fill(); g.fillStyle = '#DADDE8'; ell(g, 0, 0, W * 0.38, H * 0.4); g.fill();
  for (let i = 0; i < n; i++) { const k = n === 1 ? 0 : i / (n - 1) - 0.5; drumArt(g, W * 0.6 * k * 0.55 - W * 0.05, -H * 0.2 + (i % 2) * H * 0.25, W * 0.019, -0.5 + k * 0.7 + (i % 2) * 0.25); }
  g.restore(); }

// ---- board: a drumstick cut open: golden crust, pink raw middle, a thermometer reading low ----
export function drumBoard(g, u, o = {}) { bg(g, '#FFEBB8', '#E88A38', 540, 800);
  const k = ss((u - 0.35) / 0.35), kn = ss((u - 0.05) / 0.3) * (1 - ss((u - 0.55) / 0.35)), CX = 500, CY = 900;
  g.fillStyle = '#C98A3A'; g.fillRect(0, 1480, 1080, 440); g.fillStyle = INK; g.fillRect(0, 1472, 1080, 14);
  g.save(); g.fillStyle = 'rgba(0,0,0,0.25)'; ell(g, CX + 20, 1500, 380, 40); g.fill(); g.restore();
  // the whole drumstick (outside)
  const sw = 3 * sin(u * 3);
  if (k < 1) drumArt(g, CX - 40, CY + sw, 78, -0.3, {});
  // the cross-section opens at the cut: a pink raw middle inside a golden ring
  if (k > 0) { g.save(); g.translate(CX + 10, CY + 6); g.rotate(-0.3); g.beginPath(); g.ellipse(-70, 0, 290 * k, 230 * k, 0, 0, 7); g.fillStyle = INK; g.fill();
    g.beginPath(); g.ellipse(-70, 0, 275 * k, 215 * k, 0, 0, 7); g.fillStyle = GOLD2; g.fill(); g.beginPath(); g.ellipse(-70, 0, 235 * k, 175 * k, 0, 0, 7); g.fillStyle = PINK; g.fill();
    g.fillStyle = 'rgba(255,255,255,0.4)'; ell(g, -110, -50, 90 * k, 40 * k, -0.4); g.fill(); g.strokeStyle = 'rgba(190,70,90,0.5)'; g.lineWidth = 8; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(-150 + i * 40, -40 + (i % 2) * 70, 38 * k, 0.4, 2.8); g.stroke(); }
    g.beginPath(); g.ellipse(-70, 0, 46 * k, 34 * k, 0, 0, 7); g.fillStyle = BONE; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.restore(); }
  // the knife
  if (kn > 0) { g.save(); g.translate(CX - 120, CY - 320 + (1 - kn) * -500); g.rotate(0.15); g.fillStyle = INK; g.fillRect(-26, -260, 52, 660); g.fillStyle = '#C9D2DC'; g.fillRect(-18, -250, 36, 640); g.fillStyle = '#FFFFFF'; g.fillRect(-18, -250, 10, 640);
    g.fillStyle = INK; g.beginPath(); g.roundRect(-34, -560, 68, 320, 20); g.fill(); g.fillStyle = '#5A3A24'; g.beginPath(); g.roundRect(-26, -552, 52, 304, 14); g.fill(); g.restore(); }
  // the thermometer: the mercury stays low (not safe)
  const tx = 880, ty0 = 560, ty1 = 1260, lvl = lerp(0.12, 0.28, ss((u - 0.5) / 0.6)), show = ss((u - 0.45) / 0.25);
  g.save(); g.globalAlpha = show; g.fillStyle = INK; g.beginPath(); g.roundRect(tx - 44, ty0 - 8, 88, ty1 - ty0 + 100, 44); g.fill(); g.fillStyle = '#F6F6FA'; g.beginPath(); g.roundRect(tx - 34, ty0, 68, ty1 - ty0 + 80, 34); g.fill();
  g.fillStyle = '#E8283A'; g.beginPath(); g.arc(tx, ty1 + 60, 46, 0, 7); g.fill(); g.fillRect(tx - 12, ty1 - lvl * (ty1 - ty0), 24, lvl * (ty1 - ty0) + 40);
  g.strokeStyle = INK; g.lineWidth = 5; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(tx + 38, ty0 + 40 + i * 110); g.lineTo(tx + 66, ty0 + 40 + i * 110); g.stroke(); }
  g.fillStyle = '#3FA84A'; g.fillRect(tx - 34, ty0 + 20, 68, 120); g.restore();
  vig(g, 0.3, 520, 1300); grain(g, u); }

// ---- a small germ (green blob, spikes, two eyes) ----
function germ(g, x, y, R, t = 0, a = 1) { g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(0.25 * sin(t * 6));
  g.strokeStyle = INK; g.lineWidth = R * 0.18; g.lineCap = 'round'; for (let i = 0; i < 10; i++) { const aa = i * 0.628; g.beginPath(); g.moveTo(cos(aa) * R * 0.8, sin(aa) * R * 0.8); g.lineTo(cos(aa) * R * 1.35, sin(aa) * R * 1.35); g.stroke(); }
  g.beginPath(); g.arc(0, 0, R * 1.05, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(0, 0, R, 0, 7); g.fillStyle = '#5BC24A'; g.fill();
  for (const sx of [-1, 1]) { g.beginPath(); g.arc(sx * R * 0.34, -R * 0.1, R * 0.26, 0, 7); g.fillStyle = '#FFFFFF'; g.fill(); g.beginPath(); g.arc(sx * R * 0.34 + R * 0.05, -R * 0.08, R * 0.1, 0, 7); g.fillStyle = INK; g.fill(); }
  g.restore(); }
// ---- a body-defender cell: round, white-blue, angry brows ----
function cell(g, x, y, R, t = 0, a = 1) { g.save(); g.globalAlpha *= a; g.translate(x, y);
  g.beginPath(); g.arc(0, 0, R * 1.07, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(0, 0, R, 0, 7); g.fillStyle = rad(g, -R * 0.3, -R * 0.3, R * 0.1, R, [[0, '#FFFFFF'], [1, '#9CC8F2']]); g.fill();
  for (const sx of [-1, 1]) { g.beginPath(); g.arc(sx * R * 0.34, -R * 0.05, R * 0.2, 0, 7); g.fillStyle = '#FFFFFF'; g.fill(); g.lineWidth = R * 0.05; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.arc(sx * R * 0.34, -R * 0.02, R * 0.08, 0, 7); g.fillStyle = INK; g.fill();
    g.lineWidth = R * 0.12; g.lineCap = 'round'; g.beginPath(); g.moveTo(sx * R * 0.62, -R * 0.42); g.lineTo(sx * R * 0.12, -R * 0.24); g.stroke(); }
  g.beginPath(); g.arc(0, R * 0.42, R * 0.3, 3.4, 6.0); g.lineWidth = R * 0.1; g.strokeStyle = INK; g.stroke(); g.restore(); }

// ---- board: a nerve (a cable with a pale coating and an orange core): germs run off, the defender cells turn and bite the coating, the signal sparks stop ----
export function nerveBoard(g, u, o = {}) { bg(g, '#3A4FB8', '#0B1238', 540, 860);
  const NY = 1020, T = 150, bite = ss((u - 0.9) / 1.2), spark = 1 - ss((u - 1.5) / 0.5);
  g.fillStyle = 'rgba(255,255,255,0.06)'; for (let i = 0; i < 14; i++) { ell(g, 80 + 70 * i, 300 + 130 * ((i * 5) % 9), 40, 12, 0); g.fill(); }
  // the nerve
  g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(-20, NY + T * 0.55, 1120, 40);
  g.fillStyle = INK; g.beginPath(); g.roundRect(-40, NY - T - 14, 1160, T * 2 + 28, 90); g.fill(); g.fillStyle = '#F6E7B8'; g.beginPath(); g.roundRect(-30, NY - T, 1140, T * 2, 80); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(-30, NY - T + 18, 1140, 24); g.fillStyle = 'rgba(180,130,40,0.25)'; g.fillRect(-30, NY + T - 40, 1140, 22);
  g.fillStyle = INK; g.fillRect(-30, NY - 26, 1140, 52); g.fillStyle = '#FF9A1F'; g.fillRect(-30, NY - 18, 1140, 36);
  // the signal sparks along the core
  g.save(); g.globalAlpha = spark; for (let i = 0; i < 5; i++) { const x = ((u * 520 + i * 260) % 1300) - 100; g.fillStyle = '#FFF6B0'; ell(g, x, NY, 36, 14); g.fill(); } g.restore();
  // bites out of the coating (top + bottom), growing
  g.fillStyle = '#1B2060'; for (let i = 0; i < 6; i++) { const bx = 250 + i * 130, k = cl(bite * 1.4 - i * 0.12); if (k <= 0) continue; for (const sd of [-1, 1]) { if ((i + (sd > 0 ? 1 : 0)) % 2) continue; g.beginPath(); g.arc(bx, NY + sd * T, 54 * k, 0, 7); g.fill(); } }
  // a germ runs away at the left; the cells swing over and attack the nerve
  const gx = lerp(430, -120, ss(u / 0.9)), gy = 480 + 40 * sin(u * 11);
  if (gx > -100) germ(g, gx, gy, 76, u);
  const ca = (i) => ss((u - 0.35 - i * 0.14) / 0.6);
  const C = [[250, 380, 470, NY - T - 70], [560, 420, 690, NY + T + 70], [830, 360, 880, NY - T - 70]];
  C.forEach(([x0, y0, x1, y1], i) => { const k = ca(i), x = lerp(x0, x1, k), y = lerp(y0, y1, k) + 14 * sin(u * 9 + i); cell(g, x, y, 92 + 5 * sin(u * 8 + i), u); });
  // a red X on the spark when it stops
  const X1 = ss((u - 1.7) / 0.25); if (X1 > 0) { g.save(); g.translate(540, 1480); g.scale(X1, X1); g.lineCap = 'round'; for (const c of [[INK, 56], ['#FF3B3B', 38]]) { g.strokeStyle = c[0]; g.lineWidth = c[1]; g.beginPath(); g.moveTo(-90, -90); g.lineTo(90, 90); g.moveTo(90, -90); g.lineTo(-90, 90); g.stroke(); } g.restore(); }
  vig(g, 0.35, 520, 1300); grain(g, u); }

// ---- board: the birthday table: a platter of chicken, untouched; mom's clean plate + a bowl of salad ----
export function plateBoard(g, u, o = {}) { bg(g, '#FFE3A0', '#F08A4A', 540, 800);
  g.fillStyle = '#C98A3A'; g.fillRect(0, 1000, 1080, 920); g.fillStyle = INK; g.fillRect(0, 992, 1080, 14);
  g.fillStyle = '#E8403A'; g.fillRect(0, 1010, 1080, 40); g.fillStyle = '#FFFFFF'; for (let i = 0; i < 14; i++) g.fillRect(i * 80 + 10, 1010, 40, 40);
  const pop = ss(u / 0.35), sw = 6 * sin(u * 3);
  platterDraw(g, 360, 1380 + sw * 0, 640, 5, 1);
  // a clean plate with a fork + knife: nothing on it
  g.save(); g.translate(790, 1560); g.fillStyle = 'rgba(0,0,0,0.25)'; ell(g, 6, 30, 230, 70); g.fill(); g.fillStyle = INK; ell(g, 0, 0, 236, 84); g.fill(); g.fillStyle = '#F4F4F8'; ell(g, 0, 0, 226, 76); g.fill(); g.fillStyle = '#DADDE8'; ell(g, 0, 0, 150, 48); g.fill(); g.restore();
  // the salad bowl
  g.save(); g.translate(800, 1250); g.scale(1 + 0.02 * sin(u * 4), 1); g.scale(46, 46); g.rotate(-PI / 2); saladArt(g); g.restore();
  // a happy "yum" star over the salad
  const st = ss((u - 0.6) / 0.3); if (st > 0) { g.save(); g.translate(880, 980); g.scale(st, st); g.rotate(u * 0.8); g.fillStyle = '#FFD84A'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 40 : 86, a = i * PI / 5; g.lineTo(cos(a) * r, sin(a) * r); } g.closePath(); g.fill(); g.stroke(); g.restore(); }
  vig(g, 0.28, 520, 1300); grain(g, u); }
