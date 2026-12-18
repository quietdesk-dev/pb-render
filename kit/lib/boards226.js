// kit/lib/boards226.js (W2l 12-18): s226 "What If You Kissed Someone Who Just Ate Peanuts". Boards + drawn props (PG: no lips/anatomy close-ups).
//   labelBoard   she checks every label: her hands (girlA skin) turn a snack box, a magnifier slides over the ingredients, PEANUTS lights up red
//   spitBoard    a big glistening spit droplet on a pink glow, tiny peanut crumbs tumbling inside, a PEANUT tag
//   throatBoard  her throat gets tight: a side cutaway of a neck (girlA skin) where the airway tube squeezes thin, air arrows slow down
//   penBoard     the allergy shot: her fist pushes an orange auto-injector into the outer thigh of her jeans, CLICK rings, the window turns
//   driveIn(g, x, y, w, h, t)   a drive-in movie screen (a cartoon rocket over a sunset) for the car POV
//   nutDraw / bagDraw / pretzelDraw / snackBagDraw  held props
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const SKIN = '#8D5A3B', SKIN_D = '#6A4029', SKIN_L = '#A8714E';

// ---------- props ----------
export function nutDraw(g) { g.fillStyle = '#D8A866'; g.strokeStyle = '#8A6A3A'; g.lineWidth = 0.25; g.beginPath(); g.ellipse(-0.9, 0, 1.1, 0.75, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(0.9, 0, 1.1, 0.8, 0, 0, 7); g.fill(); g.stroke(); }
export function bagDraw(g) { g.fillStyle = '#C83A2A'; g.beginPath(); g.moveTo(-3, -4.5); g.lineTo(3, -4.5); g.lineTo(3.6, 4.5); g.lineTo(-3.6, 4.5); g.closePath(); g.fill();
  g.fillStyle = '#F2C230'; g.beginPath(); g.ellipse(0, 0.6, 2.1, 1.5, 0, 0, 7); g.fill(); g.fillStyle = '#D8A866'; g.beginPath(); g.ellipse(-0.5, 0.6, 0.8, 0.55, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(0.5, 0.6, 0.8, 0.6, 0, 0, 7); g.fill();
  g.fillStyle = '#F4E6C8'; g.fillRect(-3, -4.7, 6, 0.9); }
export function snackBagDraw(g) { g.fillStyle = '#3FB86A'; g.beginPath(); g.moveTo(-3.2, -4.6); g.lineTo(3.2, -4.6); g.lineTo(3.7, 4.6); g.lineTo(-3.7, 4.6); g.closePath(); g.fill();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(0, 0.4, 2.0, 0, 7); g.fill(); g.strokeStyle = '#E8473B'; g.lineWidth = 0.45; g.beginPath(); g.arc(0, 0.4, 1.6, 0, 7); g.stroke();
  g.fillStyle = '#C98A4A'; g.beginPath(); g.ellipse(0, 0.4, 0.9, 0.6, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(-1.2, 1.5); g.lineTo(1.2, -0.7); g.stroke(); g.fillStyle = '#F7F1E0'; g.fillRect(-3.2, -4.8, 6.4, 0.9); }
export function pretzelDraw(g) { g.strokeStyle = '#B8742E'; g.lineWidth = 0.8; g.lineCap = 'round'; g.beginPath(); g.arc(-0.8, 0, 1.2, 0, 7); g.stroke(); g.beginPath(); g.arc(0.8, 0, 1.2, 0, 7); g.stroke();
  g.fillStyle = '#FFFFFF'; for (let i = 0; i < 5; i++) g.fillRect(-1.6 + 0.8 * i, -0.4 + 0.3 * sin(i * 2), 0.18, 0.18); }

// ---------- a drive-in screen (the car POV) ----------
export function driveIn(g, x, y, w, h, t) { glow(g, x, y + 0.6 * h, 1.4 * w, 'rgba(160,200,255,0.9)', 0.35 + 0.05 * sin(t * 7));
  g.fillStyle = '#2A2436'; g.fillRect(x - 0.06 * w, y + 0.5 * h, 0.04 * w, 0.7 * h); g.fillRect(x + 0.02 * w, y + 0.5 * h, 0.04 * w, 0.7 * h);
  g.fillStyle = '#EDE6F2'; g.fillRect(x - 0.53 * w, y - 0.53 * h, 1.06 * w, 1.06 * h);
  g.save(); g.beginPath(); g.rect(x - 0.5 * w, y - 0.5 * h, w, h); g.clip();
  g.fillStyle = lin(g, 0, y - 0.5 * h, 0, y + 0.5 * h, [[0, '#3A2A8A'], [0.55, '#F2708A'], [1, '#FFC860']]); g.fillRect(x - 0.5 * w, y - 0.5 * h, w, h);
  g.fillStyle = '#FFE08A'; g.beginPath(); g.arc(x - 0.2 * w, y + 0.32 * h, 0.16 * h, 0, 7); g.fill();
  g.fillStyle = '#4A2A6A'; g.beginPath(); g.moveTo(x - 0.5 * w, y + 0.5 * h); for (let i = 0; i <= 6; i++) g.lineTo(x - 0.5 * w + i * w / 6, y + (i % 2 ? 0.22 : 0.36) * h); g.lineTo(x + 0.5 * w, y + 0.5 * h); g.fill();
  const rx = x + lerp(-0.4, 0.45, fr(t * 0.28)) * w, ry = y - 0.05 * h - 0.25 * h * fr(t * 0.28) + 0.03 * h * sin(t * 9);   // the rocket crosses the screen
  g.save(); g.translate(rx, ry); g.rotate(-0.35); g.fillStyle = '#F4F4F8'; rr(g, -0.09 * w, -0.03 * w, 0.18 * w, 0.06 * w, 0.03 * w); g.fill(); g.fillStyle = '#E8473B'; g.beginPath(); g.moveTo(0.09 * w, -0.03 * w); g.lineTo(0.14 * w, 0); g.lineTo(0.09 * w, 0.03 * w); g.fill();
  glow(g, -0.12 * w, 0, 0.08 * w, 'rgba(255,180,60,1)', 0.9 + 0.1 * sin(t * 30)); g.restore();
  for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(255,255,255,0.8)'; g.fillRect(x - 0.5 * w + rnd(i) * w, y - 0.5 * h + rnd(i + 9) * 0.4 * h, 3, 3); }
  g.restore(); }

// ---------- 1. she checks every label ----------
export function labelBoard(g, u, o = {}) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#FFB36A'], [1, '#F2708A']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 7; i++) { g.fillStyle = `rgba(255,255,255,${0.10 + 0.05 * (i % 2)})`; rr(g, -60 + i * 170, 120 + 40 * (i % 3), 120, 520, 30); g.fill(); }   // blurred kitchen shelves
  glow(g, 820, 260, 520, 'rgba(255,250,220,0.9)', 0.5);
  const turn = ss(u / 0.5), k = 1 + 0.025 * u, bx = 540, by = 1060;
  g.save(); g.translate(bx, by); g.scale(k, k); g.rotate(-0.05 + 0.04 * sin(u * 2.2));
  const W = lerp(140, 620, turn);   // the box turns from its edge to its back
  g.fillStyle = '#2F7FD8'; rr(g, -W / 2, -470, W, 900, 26); g.fill(); g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(W / 2 - 24, -470, 24, 900);
  if (turn > 0.6) { g.globalAlpha = ss((turn - 0.6) / 0.4);
    g.fillStyle = '#FFFFFF'; rr(g, -W / 2 + 40, -400, W - 80, 760, 18); g.fill();
    g.fillStyle = INK; fitText(g, 'INGREDIENTS', 0, -330, W - 140, 64, { col: INK });
    for (let i = 0; i < 6; i++) { g.fillStyle = '#B8BCC8'; rr(g, -W / 2 + 80, -250 + i * 62, (W - 160) * (0.6 + 0.4 * rnd(i + 3)), 22, 11); g.fill(); }
    const hot = ss((u - 0.75) / 0.25), pulse = 0.85 + 0.15 * sin(u * 10);
    g.fillStyle = `rgba(232,71,59,${0.18 + 0.7 * hot})`; rr(g, -W / 2 + 60, 150, W - 120, 120, 20); g.fill();
    fitText(g, 'CONTAINS PEANUTS', 0, 210, W - 170, 70 * pulse, { col: hot > 0.5 ? '#FFFFFF' : '#E8473B' });
    g.globalAlpha = 1; }
  g.restore();
  // her hands at the sides of the box (girlA skin), from the bottom corners = arms from below, never over a face
  for (const s of [-1, 1]) { const hx = bx + s * (W / 2 + 10) * k, hy = by + 120 + 10 * sin(u * 2.2 + s);
    g.fillStyle = SKIN; g.beginPath(); g.moveTo(hx + s * 160, 1920); g.lineTo(hx + s * 30, hy + 60); g.lineTo(hx - s * 10, hy + 160); g.lineTo(hx + s * 60, 1920); g.fill();
    g.fillStyle = '#F28CA8'; g.beginPath(); g.moveTo(hx + s * 260, 1920); g.lineTo(hx + s * 110, 1560); g.lineTo(hx + s * 10, 1640); g.lineTo(hx + s * 60, 1920); g.fill();   // pink sweater cuffs
    g.fillStyle = SKIN_L; g.beginPath(); g.ellipse(hx, hy + 60, 52, 96, s * 0.2, 0, 7); g.fill(); g.strokeStyle = SKIN_D; g.lineWidth = 5; g.stroke();
    for (let f = 0; f < 3; f++) { g.fillStyle = SKIN_L; g.beginPath(); g.ellipse(hx - s * 34, hy + 10 + f * 42, 30, 16, 0, 0, 7); g.fill(); g.stroke(); } }
  // the magnifier slides over the label
  const mx = lerp(300, 600, ss((u - 0.2) / 0.7)) + 30 * sin(u * 3), my = lerp(760, 940, ss((u - 0.2) / 0.7));
  g.strokeStyle = '#3A2A1E'; g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); g.moveTo(mx + 120, my + 120); g.lineTo(mx + 260, my + 260); g.stroke();
  g.fillStyle = 'rgba(200,235,255,0.28)'; g.beginPath(); g.arc(mx, my, 150, 0, 7); g.fill(); g.strokeStyle = '#D8D2C2'; g.lineWidth = 20; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.ellipse(mx - 60, my - 60, 40, 18, -0.7, 0, 7); g.fill();
  vig(g, 0.35); grain(g, u); }

// ---------- 2. there's still peanut in his spit ----------
export function spitBoard(g, u, o = {}) {
  g.fillStyle = rad(g, 540, 900, 60, 1200, [[0, '#FFB8D0'], [0.6, '#E8588A'], [1, '#8A2A6A']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 18; i++) { const a = rnd(i) * 7 + u * 0.3, R = 300 + 500 * rnd(i + 4); g.fillStyle = 'rgba(255,255,255,0.14)'; g.beginPath(); g.arc(540 + R * cos(a), 900 + 1.4 * R * sin(a), 20 + 40 * rnd(i + 7), 0, 7); g.fill(); }
  const k = 1 + 0.04 * u, wob = 1 + 0.03 * sin(u * 5);
  g.save(); g.translate(540, 940); g.scale(k * wob, k / wob);
  g.fillStyle = rad(g, -120, -160, 40, 420, [[0, 'rgba(255,255,255,0.95)'], [0.35, 'rgba(210,240,255,0.75)'], [1, 'rgba(150,200,240,0.55)']]); g.beginPath(); g.arc(0, 0, 380, 0, 7); g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 10; g.stroke();
  for (let i = 0; i < 9; i++) { const a = i * 0.7 + u * (0.6 + 0.3 * rnd(i)), R = 90 + 170 * rnd(i + 2), x = R * cos(a), y = R * sin(a) * 0.9, s = 22 + 18 * rnd(i + 5);   // peanut crumbs tumbling
    g.save(); g.translate(x, y); g.rotate(u * 2 + i); g.fillStyle = '#C98A4A'; g.beginPath(); g.moveTo(-s, -s * 0.5); g.lineTo(s * 0.8, -s * 0.8); g.lineTo(s, s * 0.6); g.lineTo(-s * 0.6, s * 0.8); g.closePath(); g.fill();
    g.fillStyle = '#E8B878'; g.beginPath(); g.arc(-s * 0.2, -s * 0.2, s * 0.35, 0, 7); g.fill(); g.restore(); }
  g.fillStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); g.ellipse(-170, -200, 90, 40, -0.7, 0, 7); g.fill();
  g.restore();
  const tg = ss((u - 0.35) / 0.3), ty = 1460 + 8 * sin(u * 4); g.globalAlpha = tg;
  g.fillStyle = '#FFFFFF'; rr(g, 300, ty - 70, 480, 140, 70); g.fill(); g.fillStyle = '#C83A2A'; fitText(g, 'PEANUT', 540, ty, 400, 96, { col: '#C83A2A' }); g.globalAlpha = 1;
  vig(g, 0.4); grain(g, u); }

// ---------- 3. her throat gets tight ----------
export function throatBoard(g, u, o = {}) {
  const k = ss(u / 1.1), pul = 0.5 + 0.5 * sin(u * 9);
  g.fillStyle = lin(g, 0, 0, 1080, 1920, [[0, '#8A5AF0'], [1, '#F24A8A']]); g.fillRect(0, 0, 1080, 1920);
  glow(g, 540, 700, 700, 'rgba(255,220,255,0.9)', 0.35);
  // her head + neck in profile, a soft silhouette (girlA skin, long black hair, pink sweater collar)
  g.fillStyle = '#1A1412'; g.beginPath(); g.ellipse(470, 520, 330, 360, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(180, 520); g.quadraticCurveTo(140, 1000, 300, 1250); g.lineTo(420, 1250); g.lineTo(380, 520); g.fill();
  g.fillStyle = SKIN; g.beginPath(); g.ellipse(560, 560, 270, 320, 0, 0, 7); g.fill();
  g.beginPath(); g.moveTo(420, 780); g.lineTo(720, 780); g.lineTo(760, 1500); g.lineTo(380, 1500); g.closePath(); g.fill();
  g.fillStyle = SKIN_L; g.beginPath(); g.moveTo(820, 520); g.quadraticCurveTo(900, 560, 840, 640); g.fill();   // the nose
  g.fillStyle = INK; g.beginPath(); g.ellipse(700, 470, 16, 24, 0, 0, 7); g.fill();   // eye
  g.fillStyle = '#F28CA8'; g.beginPath(); g.moveTo(200, 1920); g.quadraticCurveTo(300, 1460, 560, 1430); g.quadraticCurveTo(820, 1460, 940, 1920); g.fill();
  // the airway: a lit tube down the neck that squeezes thin
  const cx = 590, half = lerp(70, 18, k) * (1 - 0.15 * pul * k);
  g.fillStyle = '#5A1028'; rr(g, cx - 110, 700, 220, 900, 60); g.fill();
  g.fillStyle = lin(g, cx - 110, 0, cx + 110, 0, [[0, '#D8304A'], [0.5, '#FF7A8A'], [1, '#D8304A']]);
  g.beginPath(); g.moveTo(cx - 110, 700); for (let y = 700; y <= 1600; y += 30) g.lineTo(cx - half - 10 * sin(y / 60 + u * 6) * k, y); g.lineTo(cx - 110, 1600); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(cx + 110, 700); for (let y = 700; y <= 1600; y += 30) g.lineTo(cx + half + 10 * sin(y / 70 + u * 6 + 1) * k, y); g.lineTo(cx + 110, 1600); g.closePath(); g.fill();
  for (let i = 0; i < 4; i++) { const sp = lerp(700, 160, k), y = 700 + ((u * sp + i * 240) % 900), w = lerp(46, 12, k); g.fillStyle = 'rgba(210,245,255,0.95)'; g.beginPath(); g.moveTo(cx - w, y); g.lineTo(cx + w, y); g.lineTo(cx, y + 2.2 * w); g.closePath(); g.fill(); }
  glow(g, cx, 1100, 300, 'rgba(255,40,60,0.9)', 0.5 * k * (0.7 + 0.3 * pul));
  for (const s of [-1, 1]) { g.strokeStyle = `rgba(255,255,255,${0.8 * k})`; g.lineWidth = 12; g.lineCap = 'round'; const x0 = cx + s * (260 + 30 * pul);   // squeeze arrows
    g.beginPath(); g.moveTo(x0, 1100); g.lineTo(x0 - s * 90, 1100); g.moveTo(x0 - s * 60, 1060); g.lineTo(x0 - s * 100, 1100); g.lineTo(x0 - s * 60, 1140); g.stroke(); }
  vig(g, 0.35); grain(g, u); }

// ---------- 4. the allergy shot into her thigh ----------
export function penBoard(g, u, o = {}) {
  const at = o.at ?? 0.2, push = ss((u - at + 0.15) / 0.15), click = cl((u - at) / 0.5), hold = u > at;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#4AC0F0'], [1, '#2A6AD8']]); g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = 'rgba(255,255,255,0.15)'; for (let i = 0; i < 5; i++) { rr(g, -100 + i * 260, 160, 160, 1600, 80); g.fill(); }   // the porch posts, soft
  // her leg, seated on the porch step, seen from the side: the thigh from the left edge (hip) to the knee, the shin down to a white sneaker
  const shake = hold ? 4 * sin(u * 40) * (1 - click) : 0, J = '#5A4A7A', JD = '#463862';
  g.fillStyle = '#E8DCC8'; g.fillRect(0, 1500, 1080, 420); g.fillStyle = '#CFC0A8'; g.fillRect(0, 1500, 1080, 26);   // the step
  g.fillStyle = J; g.beginPath(); g.moveTo(-40, 1000 + shake); g.lineTo(760, 990 + shake); g.quadraticCurveTo(900, 1000, 900, 1120); g.lineTo(880, 1640); g.lineTo(700, 1640); g.lineTo(690, 1230); g.lineTo(-40, 1250); g.closePath(); g.fill();
  g.fillStyle = JD; g.beginPath(); g.ellipse(820, 1090, 95, 110, 0, 0, 7); g.fill(); g.fillStyle = J; g.beginPath(); g.ellipse(810, 1090, 85, 100, 0, 0, 7); g.fill();   // the knee
  g.strokeStyle = JD; g.lineWidth = 8; g.beginPath(); g.moveTo(-40, 1125); g.lineTo(700, 1115); g.stroke(); g.beginPath(); g.moveTo(790, 1250); g.lineTo(790, 1630); g.stroke();
  g.fillStyle = '#FFFFFF'; rr(g, 660, 1600, 330, 110, 50); g.fill(); g.fillStyle = '#E8473B'; g.fillRect(670, 1680, 310, 24); g.fillStyle = '#D8D8E0'; g.fillRect(690, 1615, 120, 18);   // the sneaker
  g.fillStyle = 'rgba(255,255,255,0.14)'; g.beginPath(); g.ellipse(380, 1030, 360, 28, 0, 0, 7); g.fill();
  // the auto-injector in her fist, coming down onto the outer thigh
  const px = 420, py = lerp(580, 1000, push) + shake;
  g.save(); g.translate(px, py); g.fillStyle = '#F2A23A'; rr(g, -48, -420, 96, 380, 30); g.fill(); g.fillStyle = '#2F7FD8'; rr(g, -48, -470, 96, 70, 24); g.fill();
  g.fillStyle = '#FFFFFF'; rr(g, -30, -330, 60, 180, 14); g.fill(); g.fillStyle = hold ? '#E8473B' : '#9AA0AA'; rr(g, -20, -240, 40, 60 + 40 * click, 10); g.fill();
  g.fillStyle = '#E86A2A'; rr(g, -40, -50, 80, 60, 14); g.fill();
  // the fist around it (skin, from the top edge = her arm from the shoulder above)
  g.fillStyle = '#F28CA8'; g.beginPath(); g.moveTo(-120, -1100); g.lineTo(120, -1100); g.lineTo(90, -560); g.lineTo(-90, -560); g.closePath(); g.fill();
  g.fillStyle = SKIN; rr(g, -92, -600, 184, 230, 70); g.fill(); g.strokeStyle = SKIN_D; g.lineWidth = 6; g.stroke();
  for (let f = 0; f < 4; f++) { g.fillStyle = SKIN_L; rr(g, 40, -590 + f * 52, 74, 50, 24); g.fill(); g.stroke(); }
  g.restore();
  if (hold) for (let i = 0; i < 3; i++) { const r = 60 + 380 * fr(click + i / 3); g.strokeStyle = `rgba(255,255,255,${0.8 * (1 - fr(click + i / 3))})`; g.lineWidth = 14; g.beginPath(); g.ellipse(px, 1010, r, 0.35 * r, 0, 0, 7); g.stroke(); }
  if (hold) { const a = ss((u - at) / 0.2); g.globalAlpha = a; g.fillStyle = '#FFFFFF'; rr(g, 250, 1790 - 40, 580, 110, 55); g.fill(); g.fillStyle = '#E8473B'; fitText(g, 'CLICK', 540, 1795, 420, 80, { col: '#E8473B' }); g.globalAlpha = 1; }
  vig(g, 0.3); grain(g, u); }
