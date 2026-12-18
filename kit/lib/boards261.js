// kit/lib/boards261.js (W3g 12-18): s261 "What If You Ate Your Vegetables" boards + 2D props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s261-ate-his-vegetables\facts.md: CDC 2018/2019 romaine outbreaks, NIDDK HUS): germs from canal water on the lettuce; days later cramps;
// the germs make a poison (Shiga toxin) that gets into the blood; it hurts the kidneys (HUS), little or no pee; dialysis cleans the blood while they heal.
// No numbers on screen.
//   farmBoard    a lettuce field beside a muddy canal; a pump sprays the canal water over the rows, cartoon germs ride the drops onto the leaves
//   gutBoard     inside his gut: a pink gut tube over a blood vessel; the germs puff purple poison that seeps through the wall into the blood
//   kidneyBoard  his back, two kidneys; mode 'hurt': purple poison flows in, they go grey + crack; mode 'heal': clean red flow, they turn pink again
// Plate-px props: germ, saladBowl (o.bow = a get-well ribbon), machine (the blood-cleaning machine + tubes), cupDraw (a nearly empty sample cup),
// bloodBubble (an in-scene cutaway of a blood vessel), neonCover (covers the diner contest banner), sweat. Held props (addProp in the spec):
// forkSaladDraw (germs show while G.germs is on), baconDraw (a big bacon cheeseburger).
import { INK, cl, ss, lerp, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs, hypot } = Math;
const fr = (x) => ((x % 1) + 1) % 1;
export const G = { germs: 0, t: 0 };   // set per frame by the spec's regPlate callback (germs on the fork only in the 'But the lettuce' shot)

const tag = (g, txt, x, y, w, h, col, k = 1) => { if (k <= 0) return; const s = 0.7 + 0.3 * ss(k); g.save(); g.globalAlpha = cl(k * 2); g.translate(x, y); g.scale(s, s);
  g.fillStyle = INK; g.beginPath(); g.roundRect(-w / 2 - 7, -h / 2 - 7, w + 14, h + 14, 20); g.fill(); g.fillStyle = col; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 15); g.fill();
  fitText(g, txt, 0, 3, w - 28, h - 18, { col: INK, font: '900 {px}px Impact, "Arial Black", sans-serif' }); g.restore(); };

// ---------- a cartoon germ: (x,y) centre, s = radius px; a bumpy olive blob, two cross eyes, wiggles ----------
export function germ(g, x, y, s, t, ph = 0, col = '#8DBA3A') { g.save(); g.translate(x, y); g.rotate(0.25 * sin(t * 5 + ph));
  const n = 9; g.beginPath(); for (let i = 0; i <= n * 2; i++) { const a = i / (n * 2) * 2 * PI, r = s * (i % 2 ? 0.86 : 1.08 + 0.05 * sin(t * 9 + i + ph)); i ? g.lineTo(cos(a) * r, sin(a) * r) : g.moveTo(r, 0); }
  g.closePath(); g.fillStyle = rad(g, -0.3 * s, -0.35 * s, 0.1 * s, 1.1 * s, [[0, shade(col, 0.35)], [0.6, col], [1, shade(col, -0.35)]]); g.fill(); g.lineWidth = s < 6 ? 0.1 * s : max(1.5, 0.11 * s); g.strokeStyle = INK; g.stroke();
  g.fillStyle = shade(col, -0.3); for (const [a, b, r] of [[0.35, 0.4, 0.14], [-0.45, 0.35, 0.1], [0.1, -0.5, 0.09]]) { g.beginPath(); g.arc(a * s, b * s, r * s, 0, 7); g.fill(); }
  for (const d of [-1, 1]) { g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(d * 0.3 * s, -0.12 * s, 0.22 * s, 0.26 * s, 0, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(d * 0.27 * s, -0.08 * s, 0.11 * s, 0, 7); g.fill();
    g.lineWidth = s < 6 ? 0.07 * s : max(1.2, 0.08 * s); g.beginPath(); g.moveTo(d * 0.52 * s, -0.42 * s); g.lineTo(d * 0.1 * s, -0.3 * s); g.stroke(); }
  g.beginPath(); g.arc(0, 0.32 * s, 0.2 * s, 0.15 * PI, 0.85 * PI); g.stroke(); g.restore(); }

// ---------- 1. the lettuce field beside the canal ----------
const lettuce = (g, x, y, s, t, ph) => { g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = 'rgba(40,60,20,0.35)'; g.beginPath(); g.ellipse(0, 18, 58, 14, 0, 0, 7); g.fill();
  for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI + ph, sw = 0.04 * sin(t * 2 + ph + i); g.save(); g.rotate(a + sw); g.fillStyle = lin(g, 0, 0, 0, -56, [[0, '#2F8A2A'], [1, '#7ED957']]);
    g.beginPath(); g.ellipse(0, -30, 22, 34, 0, 0, 7); g.fill(); g.lineWidth = 2.5; g.strokeStyle = '#1E5A1A'; g.stroke(); g.restore(); }
  g.fillStyle = rad(g, -6, -10, 2, 34, [[0, '#E8FFB0'], [1, '#8CCB48']]); g.beginPath(); g.arc(0, -4, 30, 0, 7); g.fill(); g.lineWidth = 2.5; g.strokeStyle = '#3F7A22'; g.stroke(); g.restore(); };
export function farmBoard(g, u) {
  g.fillStyle = lin(g, 0, 0, 0, 760, [[0, '#6EC6FF'], [0.7, '#BDE8FF'], [1, '#FFE9B8']]); g.fillRect(0, 0, 1080, 760);
  glow(g, 860, 250, 220, 'rgba(255,230,120,0.95)', 0.8); g.fillStyle = '#FFE680'; g.beginPath(); g.arc(860, 250, 80, 0, 7); g.fill();
  for (const [x, w, h, c] of [[160, 420, 150, '#7FB86A'], [620, 560, 190, '#6AA65A'], [1000, 380, 130, '#8CC478']]) { g.fillStyle = c; g.beginPath(); g.ellipse(x, 760, w, h, 0, PI, 0); g.fill(); }
  g.fillStyle = lin(g, 0, 740, 0, 1920, [[0, '#8A6A3A'], [1, '#5A3E22']]); g.fillRect(0, 740, 1080, 1180);
  // the rows (perspective to a vanishing point), lettuce heads along them
  const VP = [620, 700]; for (let r = 0; r < 6; r++) { const xb = 300 + r * 190; g.fillStyle = r % 2 ? '#6B4E2A' : '#7A5A32'; g.beginPath(); g.moveTo(VP[0], VP[1]); g.lineTo(xb - 70, 1920); g.lineTo(xb + 70, 1920); g.closePath(); g.fill(); }
  for (let k = 9; k >= 0; k--) { const d = k / 9, y = lerp(1820, 790, d ** 0.7), sc = lerp(1.45, 0.22, d ** 0.7); for (let r = 1; r < 6; r++) { const xb = 300 + r * 190, x = lerp(xb, VP[0], (y - 1920) / (VP[1] - 1920)); lettuce(g, x, y, sc, u, r * 1.3 + k); } }
  // pump on the bank + sprinkler pipe
  const P0 = [120, 1690]; g.fillStyle = '#C8402A'; g.beginPath(); g.roundRect(P0[0] - 60, P0[1] - 90, 120, 110, 14); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = '#9AA4B0'; g.lineWidth = 22; g.beginPath(); g.moveTo(P0[0], P0[1] - 90); g.lineTo(P0[0], P0[1] - 260); g.lineTo(P0[0] + 120, P0[1] - 300); g.stroke(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  const sp = ss(u / 0.25), N = 7; for (let i = 0; i < N; i++) { const k = fr(i / N + u * 0.8), a = lerp(-0.2, 0.95, (i % 4) / 3), L = 520 + 160 * (i % 3), x = P0[0] + 130 + k * L * cos(a * 0.4), y = P0[1] - 300 - 260 * sin(k * PI) + k * 380 * a;
    g.globalAlpha = sp * (1 - k * 0.3); g.fillStyle = 'rgba(160,130,70,0.85)'; g.beginPath(); g.ellipse(x, y, 16, 11, 0.5, 0, 7); g.fill(); g.globalAlpha = 1; if (i % 2 === 0) germ(g, x, y - 4, 22, u, i * 2, '#8DBA3A'); }
  // the muddy canal (left), flowing ripples, a pump + spray arcs over the field
  g.fillStyle = '#3A2810'; g.beginPath(); g.moveTo(550, 740); g.lineTo(0, 1120); g.lineTo(0, 1600); g.lineTo(620, 744); g.closePath(); g.fill();
  g.fillStyle = lin(g, 0, 740, 0, 1560, [[0, '#9AA86A'], [0.5, '#7A8A46'], [1, '#56602E']]); g.beginPath(); g.moveTo(565, 744); g.lineTo(0, 1150); g.lineTo(0, 1560); g.lineTo(605, 746); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(220,200,140,0.55)'; g.lineWidth = 5; for (let i = 0; i < 9; i++) { const k = fr(i / 9 + u * 0.35), x = lerp(575, 40, k), y = lerp(752, 1380, k), w = lerp(12, 130, k); g.beginPath(); g.moveTo(x - w, y + 10); g.quadraticCurveTo(x, y - 6, x + w, y + 12); g.stroke(); }
  for (let i = 0; i < 5; i++) { const k = fr(i / 5 + u * 0.35 + 0.1); germ(g, lerp(560, 90, k), lerp(760, 1360, k) - 10, lerp(8, 34, k), u, i, '#8DBA3A'); }
  // germs landed on the front heads
  const land = ss((u - 0.6) / 0.5); for (const [x, y, ph] of [[500, 1720, 0], [490, 1560, 1], [680, 1700, 2], [870, 1600, 3], [600, 1400, 4]]) if (land > 0) { g.globalAlpha = land; germ(g, x + 8 * sin(u * 6 + ph), y - 30 * (1 - land), 30, u, ph); g.globalAlpha = 1; }
  tag(g, 'GERMS', 760, 1140, 300, 100, '#B8F05A', ss(u / 0.25));
  tag(g, 'CANAL WATER', 300, 1000, 420, 100, '#E8C27A', ss((u - 0.75) / 0.3));
  vig(g, 0.3); grain(g, u); }

// ---------- 2. inside his gut ----------
export function gutBoard(g, u) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#7A1E3A'], [0.5, '#A83A52'], [1, '#5A1028']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(255,170,180,${0.06 + 0.05 * (i % 3)})`; g.beginPath(); g.ellipse(rnd(i) * 1080, rnd(i + 5) * 1920, 90 + 60 * rnd(i + 9), 50 + 40 * rnd(i + 3), rnd(i + 7) * 3, 0, 7); g.fill(); }
  // the blood vessel (bottom band): flowing red cells
  const VY = 1420, VH = 260; g.fillStyle = lin(g, 0, VY - VH / 2, 0, VY + VH / 2, [[0, '#5A0A14'], [0.15, '#C8202E'], [0.5, '#E8404A'], [0.85, '#B01828'], [1, '#4A0810']]); g.fillRect(-20, VY - VH / 2, 1120, VH);
  g.lineWidth = 8; g.strokeStyle = INK; g.beginPath(); g.moveTo(-20, VY - VH / 2); g.lineTo(1100, VY - VH / 2); g.moveTo(-20, VY + VH / 2); g.lineTo(1100, VY + VH / 2); g.stroke();
  for (let i = 0; i < 12; i++) { const x = fr(i / 12 + u * 0.22) * 1240 - 80, y = VY - 70 + 140 * rnd(i + 2); g.save(); g.translate(x, y); g.rotate(rnd(i) * 3 + u); g.fillStyle = '#D8262E'; g.beginPath(); g.ellipse(0, 0, 40, 26, 0, 0, 7); g.fill(); g.fillStyle = '#A0141C'; g.beginPath(); g.ellipse(0, 0, 18, 10, 0, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.beginPath(); g.ellipse(0, 0, 40, 26, 0, 0, 7); g.stroke(); g.restore(); }
  // the gut tube (wavy, folds) across the middle
  const GY = 820, GH = 560, wv = (x) => 40 * sin(x / 170 + u * 1.5);
  g.beginPath(); for (let x = -20; x <= 1100; x += 20) g.lineTo(x, GY - GH / 2 + wv(x)); for (let x = 1100; x >= -20; x -= 20) g.lineTo(x, GY + GH / 2 + wv(x + 60)); g.closePath();
  g.fillStyle = lin(g, 0, GY - GH / 2, 0, GY + GH / 2, [[0, '#F7A6B4'], [0.4, '#FFC8D0'], [1, '#E07A90']]); g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(190,70,100,0.5)'; g.lineWidth = 7; for (let i = 0; i < 8; i++) { const x = i * 150 + 40; g.beginPath(); g.moveTo(x, GY - GH / 2 + 30 + wv(x)); g.quadraticCurveTo(x + 50, GY, x, GY + GH / 2 - 30 + wv(x + 60)); g.stroke(); }
  // germs puff poison (from 'make' ~0.55 s), the drops sink through the wall into the vessel ('leaks' ~1.55 s)
  const GP = [[200, 760, 0], [420, 900, 1.3], [640, 740, 2.1], [860, 880, 3.2], [330, 640, 4], [760, 620, 5]];
  for (const [x, y, ph] of GP) germ(g, x + 20 * sin(u * 3 + ph), y + 14 * cos(u * 2.4 + ph), 54, u, ph);
  const pk = ss((u - 0.5) / 0.4); for (let i = 0; i < 18; i++) { const [x0, y0] = GP[i % GP.length], k = fr(i / 18 * 1.7 + u * 0.45), on = pk * cl((u - 0.5 - 0.04 * i) * 3);
    if (on <= 0) continue; const y = lerp(y0 + 40, VY + 40, ss(min(1, k * 1.25))), x = x0 + 30 * sin(i * 2.1) + 40 * k * sin(i);
    g.globalAlpha = on; g.fillStyle = rad(g, x - 6, y - 8, 2, 26, [[0, '#F0B8FF'], [0.5, '#A43CE0'], [1, '#5A1488']]); g.beginPath(); g.moveTo(x, y - 30); g.quadraticCurveTo(x + 22, y, x, y + 20); g.quadraticCurveTo(x - 22, y, x, y - 30); g.fill();
    g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); g.globalAlpha = 1; }
  // the purple spreads in the blood after 'leaks'
  const sp = ss((u - 1.5) / 0.6); if (sp > 0) { g.save(); g.beginPath(); g.rect(-20, VY - VH / 2 + 4, 1120, VH - 8); g.clip(); for (let i = 0; i < 10; i++) { const x = fr(i / 10 + u * 0.22) * 1240 - 80; glow(g, x, VY + 50 * sin(i * 3), 90, 'rgba(170,60,230,0.9)', 0.55 * sp); } g.restore(); }
  tag(g, 'INSIDE HIS GUT', 540, 300, 560, 110, '#FFFFFF', ss(u / 0.3));
  tag(g, 'POISON', 540, 1170, 330, 100, '#C98CFF', ss((u - 0.75) / 0.3));
  tag(g, 'INTO HIS BLOOD', 540, 1660, 520, 100, '#FF8A8A', ss((u - 1.5) / 0.3));
  vig(g, 0.4); grain(g, u); }

// ---------- 3. his kidneys (seen from his back) ----------
const kidney = (g, x, y, s, f, col, crack) => { g.save(); g.translate(x, y); g.scale(f * s, s);
  g.beginPath(); g.moveTo(0, -120); g.bezierCurveTo(110, -130, 120, 120, 0, 120); g.bezierCurveTo(-60, 120, -70, 40, -30, 20); g.bezierCurveTo(-10, 8, -10, -8, -30, -20); g.bezierCurveTo(-70, -40, -60, -120, 0, -120); g.closePath();
  g.fillStyle = rad(g, 20, -40, 10, 150, [[0, shade(col, 0.35)], [0.7, col], [1, shade(col, -0.35)]]); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(35, -60, 22, 40, 0.3, 0, 7); g.fill();
  if (crack > 0) { g.strokeStyle = INK; g.lineWidth = 6; g.globalAlpha = cl(crack * 2); g.beginPath(); g.moveTo(60, -80); g.lineTo(30, -30); g.lineTo(55, 0); g.lineTo(20, 50); g.lineTo(45, 90); g.stroke(); g.globalAlpha = 1; }
  g.restore(); };
export function kidneyBoard(g, u, o = {}) {
  const heal = o.mode === 'heal';
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2C2A6A'], [1, '#14123A']]); g.fillRect(0, 0, 1080, 1920);
  glow(g, 540, 980, 700, heal ? 'rgba(120,255,170,0.7)' : 'rgba(255,90,90,0.6)', 0.35);
  // his back: a soft torso silhouette in his green tee, the spine
  g.fillStyle = lin(g, 0, 300, 0, 1800, [[0, '#7FD86E'], [1, '#3E9A3A']]); g.beginPath(); g.moveTo(180, 1800); g.bezierCurveTo(140, 1100, 150, 600, 300, 420); g.quadraticCurveTo(540, 330, 780, 420); g.bezierCurveTo(930, 600, 940, 1100, 900, 1800); g.closePath(); g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(255,240,220,0.28)'; g.beginPath(); g.ellipse(540, 1080, 300, 560, 0, 0, 7); g.fill();
  for (let i = 0; i < 12; i++) { g.fillStyle = '#F2E6D0'; g.beginPath(); g.roundRect(512, 520 + i * 100, 56, 70, 14); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }
  // the vessel bringing blood down the middle, branches to each kidney
  const flowCol = heal ? '#E8303A' : '#B03CE0'; g.lineCap = 'round';
  for (const d of [-1, 1]) { g.strokeStyle = INK; g.lineWidth = 34; g.beginPath(); g.moveTo(540, 1000); g.quadraticCurveTo(540 + d * 120, 1000, 540 + d * 170, 1060); g.stroke(); g.strokeStyle = flowCol; g.lineWidth = 22; g.stroke(); }
  for (let i = 0; i < 8; i++) { const d = i % 2 ? 1 : -1, k = fr(i / 8 + u * 0.9); g.fillStyle = heal ? '#FFB0B0' : '#F0B8FF'; g.beginPath(); g.arc(540 + d * lerp(0, 170, k), lerp(1000, 1060, k * k), 7, 0, 7); g.fill(); }
  const hurt = heal ? 1 - ss((u - 0.3) / 0.9) : ss((u - 0.2) / 0.8), base = heal ? '#D2544A' : '#C8503E', sick = '#7A7484';
  const mix = (a, b, k) => { const A = parseInt(a.slice(1), 16), Bc = parseInt(b.slice(1), 16), c = (s) => Math.round(lerp((A >> s) & 255, (Bc >> s) & 255, k)).toString(16).padStart(2, '0'); return '#' + c(16) + c(8) + c(0); };
  const kc = mix(base, sick, hurt), sh = heal ? 0 : 6 * hurt * sin(u * 40);
  kidney(g, 330 + sh, 1060, 1.25, -1, kc, heal ? 0 : ss((u - 0.7) / 0.3));
  kidney(g, 750 - sh, 1060, 1.25, 1, kc, heal ? 0 : ss((u - 0.8) / 0.3));
  if (heal) for (let i = 0; i < 10; i++) { const k = fr(i / 10 + u * 0.7), a = i * 2.4; g.globalAlpha = (1 - k) * ss((u - 0.6) / 0.3); g.fillStyle = '#FFF6A8'; g.save(); g.translate(540 + cos(a) * (260 + 120 * k), 1060 + sin(a) * (200 + 90 * k)); g.rotate(u * 2 + i); g.beginPath(); for (let j = 0; j < 8; j++) { const r = j % 2 ? 7 : 22; g.lineTo(cos(j * PI / 4) * r, sin(j * PI / 4) * r); } g.closePath(); g.fill(); g.restore(); g.globalAlpha = 1; }
  tag(g, 'HIS KIDNEYS', 540, 300, 480, 110, '#FFFFFF', ss(u / 0.3));
  if (!heal) tag(g, 'SHUTTING DOWN', 540, 1300, 520, 110, '#FF6A5A', ss((u - 0.6) / 0.3));
  else tag(g, 'HEALING', 540, 1300, 380, 110, '#6CE08A', ss((u - 0.6) / 0.3));
  vig(g, 0.35); grain(g, u); }

// ---------- plate-px props ----------
// a salad bowl (x,y) = the bottom centre of the bowl, s = scale (1 = 300 px wide); o.bow = a red get-well ribbon on top; o.germs = germs on the leaves
export function saladBowl(g, x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(0, 4, 150, 22, 0, 0, 7); g.fill();
  const leaf = (lx, ly, r, a, c) => { g.save(); g.translate(lx, ly); g.rotate(a); g.fillStyle = lin(g, 0, -r, 0, r, [[0, shade(c, 0.3)], [1, shade(c, -0.2)]]); g.beginPath(); g.ellipse(0, 0, r * 0.7, r, 0, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = '#1E5A1A'; g.stroke(); g.restore(); };
  for (let i = 0; i < 11; i++) leaf(-110 + i * 22, -112 - 26 * sin(i * 1.7) - 14 * (i % 2), 44, -0.8 + i * 0.16 + 0.05 * sin(t * 2 + i), i % 3 ? '#5CC24A' : '#9BE05A');
  for (const [a, b] of [[-60, -130], [40, -150], [85, -118]]) { g.fillStyle = rad(g, a - 6, b - 6, 2, 22, [[0, '#FF9A8A'], [1, '#D8302A']]); g.beginPath(); g.arc(a, b, 20, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); }
  for (const [a, b] of [[-20, -150], [10, -122]]) { g.fillStyle = '#F2A23A'; g.beginPath(); g.roundRect(a, b, 34, 12, 5); g.fill(); g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke(); }
  if (o.germs) for (const [a, b, ph] of [[-70, -150, 0], [20, -175, 1], [90, -140, 2], [-10, -110, 3]]) germ(g, a, b, 18 * o.germs, t, ph);
  g.beginPath(); g.moveTo(-150, -96); g.quadraticCurveTo(-140, 0, 0, 0); g.quadraticCurveTo(140, 0, 150, -96); g.closePath();
  g.fillStyle = lin(g, 0, -96, 0, 0, [[0, o.plastic ? '#E8F4FF' : '#FFFFFF'], [1, o.plastic ? '#A8C8E8' : '#D8E8F2']]); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.fillStyle = o.plastic ? '#7AB0E0' : '#2EA6A0'; g.fillRect(-146, -86, 292, 12);
  if (o.bow) { g.save(); g.translate(0, -190); const k = o.bow; g.scale(k, k); g.fillStyle = '#E8283A'; g.lineWidth = 4; g.strokeStyle = INK;
    for (const d of [-1, 1]) { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(d * 70, -60, d * 110, 10, d * 20, 14); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(d * 8, 10); g.lineTo(d * 50, 80); g.lineTo(d * 30, 84); g.lineTo(0, 16); g.closePath(); g.fill(); g.stroke(); }
    g.beginPath(); g.arc(0, 6, 16, 0, 7); g.fill(); g.stroke(); g.restore(); }
  g.restore(); }
// the blood-cleaning machine: (x,y) = the floor point under its centre, s = scale (1 = 360 px tall); o.to = plate point the tubes run to; dark blood out, clean blood back
export function machine(g, x, y, s, t, o = {}) { const W = 200 * s, H = 360 * s, X0 = x - W / 2, Y0 = y - H;   // o.part 'body' | 'tubes' (body before the bed layer, tubes after it)
  if (o.to && o.part !== 'body') { for (const [d, c] of [[-1, '#7A1020'], [1, '#E8303A']]) { const a = [X0 + (d < 0 ? 0.3 : 0.7) * W, Y0 + 0.62 * H], b = [o.to[0] + d * 10 * s, o.to[1]];
      g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 13 * s; g.beginPath(); g.moveTo(a[0], a[1]); g.bezierCurveTo(a[0], a[1] + 120 * s, b[0], b[1] + 140 * s, b[0], b[1]); g.stroke(); g.strokeStyle = c; g.lineWidth = 8 * s; g.stroke();
      g.fillStyle = 'rgba(255,220,220,0.9)'; for (let i = 0; i < 4; i++) { const k = fr(i / 4 + t * 0.8 * d), q = (1 - k) ** 3, p = 3 * k * (1 - k) ** 2, r_ = 3 * k * k * (1 - k), w_ = k ** 3; g.beginPath(); g.arc(a[0] * q + a[0] * p + b[0] * r_ + b[0] * w_, a[1] * q + (a[1] + 120 * s) * p + (b[1] + 140 * s) * r_ + b[1] * w_, 3 * s, 0, 7); g.fill(); }
      g.fillStyle = '#F4F1EA'; g.beginPath(); g.roundRect(b[0] - 9 * s, b[1] - 6 * s, 18 * s, 12 * s, 3 * s); g.fill(); g.lineWidth = 2 * s; g.strokeStyle = INK; g.stroke(); } }
  if (o.part === 'tubes') return;
  g.fillStyle = '#2A2E3A'; for (const d of [0.18, 0.82]) { g.beginPath(); g.arc(X0 + d * W, y - 8 * s, 12 * s, 0, 7); g.fill(); }
  g.fillStyle = lin(g, X0, 0, X0 + W, 0, [[0, '#F4F6FA'], [0.7, '#D8DEE8'], [1, '#AEB8C8']]); g.beginPath(); g.roundRect(X0, Y0, W, H - 16 * s, 18 * s); g.fill(); g.lineWidth = 5 * s; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#16303A'; g.beginPath(); g.roundRect(X0 + 0.12 * W, Y0 + 0.07 * H, 0.76 * W, 0.24 * H, 8 * s); g.fill(); g.strokeStyle = '#4AFF8A'; g.lineWidth = 3 * s; g.beginPath();
  for (let i = 0; i <= 30; i++) { const xx = X0 + 0.15 * W + i / 30 * 0.7 * W, yy = Y0 + 0.19 * H + 0.06 * H * sin(i * 0.9 - t * 6); i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke();
  const pc = [X0 + 0.5 * W, Y0 + 0.5 * H]; g.fillStyle = '#E8ECF2'; g.beginPath(); g.arc(pc[0], pc[1], 0.2 * W, 0, 7); g.fill(); g.lineWidth = 4 * s; g.strokeStyle = INK; g.stroke();
  g.save(); g.translate(pc[0], pc[1]); g.rotate(t * 4); g.strokeStyle = '#C8202E'; g.lineWidth = 6 * s; for (let i = 0; i < 3; i++) { g.rotate(2 * PI / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(0.17 * W, 0); g.stroke(); } g.restore();
  g.fillStyle = '#D8202E'; g.beginPath(); g.roundRect(X0 + 0.3 * W, Y0 + 0.72 * H, 0.4 * W, 0.16 * H, 8 * s); g.fill(); g.lineWidth = 3 * s; g.strokeStyle = INK; g.stroke();
  for (let i = 0; i < 3; i++) { g.fillStyle = ['#4AFF8A', '#FFD24A', '#4AC8FF'][i]; g.beginPath(); g.arc(X0 + (0.3 + 0.2 * i) * W, Y0 + 0.36 * H, 6 * s, 0, 7); g.fill(); } }
// a small sample cup, (x,y) = its centre, s = scale (1 = 80 px tall); a few drops of yellow at the bottom
export function cupDraw(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = 'rgba(230,245,255,0.85)'; g.beginPath(); g.moveTo(-28, -36); g.lineTo(28, -36); g.lineTo(23, 40); g.lineTo(-23, 40); g.closePath(); g.fill(); g.lineWidth = 3.5; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#F2D23A'; g.beginPath(); g.moveTo(-23, 33); g.lineTo(23, 33); g.lineTo(23, 40); g.lineTo(-23, 40); g.closePath(); g.fill();
  g.fillStyle = '#FFFFFF'; g.fillRect(-20, -14, 40, 22); g.strokeStyle = '#8AA0B8'; g.lineWidth = 2; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-14, -7 + i * 6); g.lineTo(12, -7 + i * 6); g.stroke(); }
  g.fillStyle = '#E8503A'; g.beginPath(); g.roundRect(-32, -46, 64, 12, 4); g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); g.restore(); }
// an in-scene cutaway: a round window into a blood vessel (red cells + purple poison specks), a thin pointer to (px,py)
export function bloodBubble(g, cx, cy, R, t, px, py, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha = a;
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 0.05 * R; g.setLineDash([0.12 * R, 0.08 * R]); g.beginPath(); g.moveTo(px, py); g.lineTo(cx + (px - cx) * R / hypot(px - cx, py - cy), cy + (py - cy) * R / hypot(px - cx, py - cy)); g.stroke(); g.setLineDash([]);
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(px, py, 0.07 * R, 0, 7); g.fill();
  g.beginPath(); g.arc(cx, cy, R, 0, 7); g.save(); g.clip(); g.fillStyle = lin(g, 0, cy - R, 0, cy + R, [[0, '#5A0A14'], [0.5, '#D8303A'], [1, '#5A0A14']]); g.fillRect(cx - R, cy - R, 2 * R, 2 * R);
  for (let i = 0; i < 9; i++) { const x = cx - R + fr(i / 9 + t * 0.3) * 2.4 * R - 0.2 * R, y = cy + (rnd(i) - 0.5) * 1.2 * R; g.fillStyle = '#E8343C'; g.beginPath(); g.ellipse(x, y, 0.2 * R, 0.13 * R, rnd(i + 3) * 3, 0, 7); g.fill(); g.fillStyle = '#A8141C'; g.beginPath(); g.ellipse(x, y, 0.09 * R, 0.05 * R, rnd(i + 3) * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 12; i++) { const x = cx - R + fr(i / 12 + t * 0.3 + 0.05) * 2.2 * R - 0.1 * R, y = cy + (rnd(i + 20) - 0.5) * 1.4 * R; glow(g, x, y, 0.12 * R, 'rgba(190,80,255,0.95)', 0.8); g.fillStyle = '#B048F0'; g.beginPath(); g.arc(x, y, 0.05 * R, 0, 7); g.fill(); }
  g.restore(); g.lineWidth = 0.07 * R; g.strokeStyle = INK; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke(); g.lineWidth = 0.035 * R; g.strokeStyle = '#FFFFFF'; g.beginPath(); g.arc(cx, cy, R * 0.97, 0, 7); g.stroke(); g.restore(); }
// covers the diner2 contest banner with a plain DINER neon
export function neonCover(g, bn, t) { g.save(); g.fillStyle = '#1E2450'; g.beginPath(); g.roundRect(bn[0] - 520, bn[1] - 110, 1040, 220, 30); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  glow(g, bn[0], bn[1], 520, 'rgba(90,230,255,0.9)', 0.5 + 0.05 * sin(t * 9)); g.lineCap = 'round'; g.lineWidth = 16;   // no words (a clipped neon word = CLIP FAIL): neon waves + stars
  for (let i = 0; i < 3; i++) { g.strokeStyle = ['#7FF6FF', '#FF7FD8', '#FFE27F'][i]; g.beginPath(); for (let x = -440; x <= 440; x += 20) { const y = bn[1] - 50 + i * 50 + 14 * sin(x / 60 + t * 3 + i); x === -440 ? g.moveTo(bn[0] + x, y) : g.lineTo(bn[0] + x, y); } g.stroke(); }
  g.restore(); }
// sweat drops beside a head (outside the face): (hx,hy) head centre, r = rig head radius px
export function sweat(g, hx, hy, r, t, side = 1) { for (let i = 0; i < 2; i++) { const k = fr(t * 0.7 + i * 0.5), x = hx + side * (0.95 + 0.12 * i) * r, y = hy - 0.5 * r + k * 0.9 * r; g.globalAlpha = 1 - k * 0.6;
  g.fillStyle = '#A8E4FF'; g.beginPath(); g.moveTo(x, y - 0.16 * r); g.quadraticCurveTo(x + 0.09 * r, y, x, y + 0.07 * r); g.quadraticCurveTo(x - 0.09 * r, y, x, y - 0.16 * r); g.fill(); g.lineWidth = 0.02 * r; g.strokeStyle = INK; g.stroke(); g.globalAlpha = 1; } }

// ---------- held props (prop units, the burgerDraw scale) ----------
export function forkSaladDraw(g) { g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-9, 0); g.lineTo(4, 0); g.stroke(); g.strokeStyle = '#D8DEE6'; g.lineWidth = 0.9; g.stroke();
  for (const d of [-0.9, 0, 0.9]) { g.strokeStyle = '#D8DEE6'; g.lineWidth = 0.4; g.beginPath(); g.moveTo(4, d * 0.6); g.lineTo(7.4, d); g.stroke(); }
  g.fillStyle = '#6CCB4A'; g.beginPath(); g.ellipse(6.6, -0.4, 3.2, 2.0, -0.4, 0, 7); g.fill(); g.lineWidth = 0.35; g.strokeStyle = '#1E5A1A'; g.stroke();
  g.fillStyle = '#A8E86A'; g.beginPath(); g.ellipse(7.2, 0.9, 2.2, 1.4, 0.5, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#D8302A'; g.beginPath(); g.arc(5.6, 1.1, 0.8, 0, 7); g.fill();
  if (G.germs) for (const [a, b, ph] of [[6.2, -2.6, 0], [8.6, 1.4, 1]]) germ(g, a, b, 1.3, G.t, ph); }
export function baconDraw(g) { g.save(); g.scale(1.25, 1.25);
  g.fillStyle = '#E0A050'; g.beginPath(); g.ellipse(0, -3.6, 7, 3.6, 0, PI, 0); g.fill(); g.lineWidth = 0.35; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#F2C040'; g.fillRect(-7.2, -3.6, 14.4, 1.2);
  g.strokeStyle = '#B8302A'; g.lineWidth = 1.1; g.beginPath(); for (let i = 0; i <= 12; i++) { const x = -7.6 + i * 1.3; g.lineTo(x, -2.2 + 0.5 * sin(i * 1.6)); } g.stroke(); g.strokeStyle = '#F2A08A'; g.lineWidth = 0.4; g.stroke();
  g.fillStyle = '#4FB040'; g.fillRect(-7.4, -1.6, 14.8, 0.9); g.fillStyle = '#5A3220'; g.beginPath(); g.roundRect(-7, -0.8, 14, 2.2, 1); g.fill(); g.fillStyle = '#F2C040'; g.fillRect(-7.2, 1.3, 14.4, 0.8);
  g.fillStyle = '#5A3220'; g.beginPath(); g.roundRect(-7, 2.0, 14, 2.0, 1); g.fill(); g.fillStyle = '#D89448'; g.beginPath(); g.roundRect(-6.8, 3.9, 13.6, 2.0, 1); g.fill();
  g.fillStyle = '#FFF2C8'; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(-4 + i * 2, -5.2 + (i % 2), 0.5, 0.3, 0, 0, 7); g.fill(); } g.restore(); }
