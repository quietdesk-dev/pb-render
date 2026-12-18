// kit/lib/boards249.js (W2u 12-18): s249 "What If You Did Way Too Many Push-Ups" boards + 2D props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s249-too-many-push-ups\facts.md): push-ups to failure -> arms + chest swell; muscle breaks down into the blood (rhabdomyolysis);
// dark brown (cola-coloured) pee; the muscle junk can damage / clog the kidneys; IV fluids for days. No numbers on screen.
//   tallyBoard   his desk at night: a pencil adds tally marks to a notepad, fast; the wall clock behind whirls, the window goes night -> dawn
//   muscleBoard  inside his arm: red muscle fibers snap one by one, brown specks spill out into a blood vessel running across
//   kidneyBoard  the kidney's little filters (a big bean, cut open): brown specks pile up in the tubes, the flow slows, a warning glow
// Props (plate px): colaGlass(g, x, yBase, W, u)  a glass of cola standing ON yBase; selfiePic(g, x, y, W, u)  the posted photo (his face + huge arm)
import { INK, ss, lerp, rnd, grain, vig, lin, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const SKIN = '#7A4A30', HAIR = '#141010', TEAL = '#1FA89A';

// ---------- tallyBoard: the notepad tally, the pencil scratching, the clock whirling, night -> dawn ----------
export function tallyBoard(g, u, o = {}) {
  const day = ss((u - 0.3) / 1.2);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, day > 0.5 ? '#6A7AE0' : '#3A3A8A'], [1, '#22204A']]); g.fillRect(0, 0, 1080, 1920);
  // the wall: the window (night -> dawn) + the clock
  g.fillStyle = INK; rr(g, 600, 120, 400, 520, 18); g.fill();
  g.fillStyle = lin(g, 0, 140, 0, 620, [[0, `rgb(${lerp(20, 255, day)},${lerp(24, 170, day)},${lerp(70, 120, day)})`], [1, `rgb(${lerp(40, 255, day)},${lerp(40, 220, day)},${lerp(110, 160, day)})`]]); rr(g, 616, 136, 368, 488, 10); g.fill();
  glow(g, 800, 600, 260, 'rgba(255,190,90,0.9)', 0.7 * day);
  g.fillStyle = INK; g.fillRect(794, 136, 12, 488); g.fillRect(616, 374, 368, 12);
  const cx = 300, cy = 380, R = 210, sp = u * 9;
  g.fillStyle = INK; g.beginPath(); g.arc(cx, cy, R + 16, 0, 7); g.fill(); g.fillStyle = '#FFF6E2'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
  g.fillStyle = INK; for (let i = 0; i < 12; i++) { const a = i * PI / 6; g.beginPath(); g.arc(cx + sin(a) * R * 0.84, cy - cos(a) * R * 0.84, i % 3 ? 7 : 12, 0, 7); g.fill(); }
  g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + sin(sp / 12) * R * 0.5, cy - cos(sp / 12) * R * 0.5); g.stroke();
  g.lineWidth = 9; g.strokeStyle = '#E8473B'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + sin(sp) * R * 0.78, cy - cos(sp) * R * 0.78); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(cx, cy, 14, 0, 7); g.fill();
  // the desk + the notepad (yellow) with rows of tally marks appearing in rhythm
  g.fillStyle = lin(g, 0, 980, 0, 1920, [[0, '#B8743A'], [1, '#6A3A1A']]); g.fillRect(0, 980, 1080, 940); g.fillStyle = INK; g.fillRect(0, 972, 1080, 12);
  g.save(); g.translate(540, 1420); g.rotate(-0.05);
  g.fillStyle = 'rgba(0,0,0,0.3)'; rr(g, -330, -320, 680, 720, 18); g.fill();
  g.fillStyle = INK; rr(g, -346, -356, 692, 720, 18); g.fill(); g.fillStyle = '#FFE680'; rr(g, -334, -344, 668, 696, 12); g.fill();
  g.strokeStyle = 'rgba(80,120,200,0.45)'; g.lineWidth = 3; for (let y = -260; y < 340; y += 92) { g.beginPath(); g.moveTo(-320, y + 40); g.lineTo(320, y + 40); g.stroke(); }
  const n = min(60, Math.floor(6 + u * 30)); g.strokeStyle = '#1E2A5A'; g.lineWidth = 9;
  let px = -270, py = -270;
  for (let i = 0; i < n; i++) { const row = Math.floor(i / 20), k = i % 20, grp = Math.floor(k / 5), j = k % 5, x = -280 + grp * 150 + j * 24, y = -280 + row * 92;
    g.beginPath(); if (j < 4) { g.moveTo(x, y); g.lineTo(x + 3, y + 64); } else { g.moveTo(x - 104, y + 52); g.lineTo(x + 6, y + 8); } g.stroke(); px = x; py = y; }
  // the pencil, its tip at the last mark, wiggling
  const wig = 6 * sin(u * 40); g.save(); g.translate(px + 14 + wig, py + 40); g.rotate(-0.7);
  g.fillStyle = INK; rr(g, -14, -300, 28, 300, 6); g.fill(); g.fillStyle = '#F2C230'; rr(g, -9, -292, 18, 250, 4); g.fill(); g.fillStyle = '#F29A9A'; rr(g, -9, -300, 18, 26, 4); g.fill();
  g.fillStyle = '#E8C9A0'; g.beginPath(); g.moveTo(-9, -42); g.lineTo(9, -42); g.lineTo(0, 0); g.closePath(); g.fill(); g.fillStyle = INK; g.beginPath(); g.moveTo(-3, -12); g.lineTo(3, -12); g.lineTo(0, 0); g.fill(); g.restore();
  g.restore();
  // sweat drops falling on the pad
  for (let i = 0; i < 4; i++) { const q = (u * 1.3 + i / 4) % 1, x = 300 + 160 * i; g.fillStyle = `rgba(140,210,255,${0.85 * sin(q * PI)})`; g.beginPath(); g.ellipse(x, 900 + 560 * q, 12, 18, 0, 0, 7); g.fill(); }
  grain(g, u); vig(g, 0.35);
}

// ---------- muscleBoard: inside his arm, the fibers snap and brown specks spill into a blood vessel ----------
export function muscleBoard(g, u, o = {}) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#5A1420'], [1, '#2A0810']]); g.fillRect(0, 0, 1080, 1920);
  // the blood vessel across the bottom (a tube with red cells flowing), brown specks joining it
  const vy = 1450; g.fillStyle = INK; rr(g, -40, vy - 190, 1160, 380, 190); g.fill(); g.fillStyle = lin(g, 0, vy - 175, 0, vy + 175, [[0, '#E0504A'], [0.5, '#B8202A'], [1, '#7A1018']]); rr(g, -40, vy - 175, 1160, 350, 175); g.fill();
  for (let i = 0; i < 12; i++) { const x = ((i * 120 + u * 260) % 1300) - 110, y = vy + 90 * sin(i * 2.1); g.fillStyle = '#FF7A70'; g.beginPath(); g.ellipse(x, y, 46, 30, 0.3 * sin(i), 0, 7); g.fill(); g.fillStyle = '#C83038'; g.beginPath(); g.ellipse(x, y, 22, 12, 0.3 * sin(i), 0, 7); g.fill(); }
  // the muscle fibers: thick striped red bundles; each snaps at its own time and the halves pull apart
  for (let i = 0; i < 6; i++) { const y = 230 + i * 150, at = 0.25 + i * 0.22, br = ss((u - at) / 0.25), gap = 70 * br, cx = 540 + 120 * sin(i * 1.7);
    for (const s of [-1, 1]) { const x0 = s < 0 ? -60 : cx + gap / 2, x1 = s < 0 ? cx - gap / 2 : 1140, tilt = 0.08 * br * s;
      g.save(); g.translate((x0 + x1) / 2, y); g.rotate(tilt); const L = x1 - x0;
      g.fillStyle = INK; rr(g, -L / 2, -62, L, 124, 58); g.fill(); g.fillStyle = lin(g, 0, -56, 0, 56, [[0, '#F0606A'], [0.5, '#C02838'], [1, '#801424']]); rr(g, -L / 2 + 6, -56, L - 12, 112, 52); g.fill();
      g.strokeStyle = 'rgba(255,210,210,0.35)'; g.lineWidth = 5; for (let k = -L / 2 + 30; k < L / 2 - 20; k += 36) { g.beginPath(); g.moveTo(k, -48); g.lineTo(k + 8, 48); g.stroke(); }
      g.restore(); }
    // the brown specks pour out of the break, drifting down into the vessel
    if (br > 0) for (let k = 0; k < 9; k++) { const q = ((u - at) * 0.9 + k / 9) % 1, x = cx + 50 * sin(k * 3.1 + u * 2), yy = y + q * (vy - y); g.fillStyle = `rgba(110,60,20,${0.95 * br})`; g.beginPath(); g.arc(x, yy, 14 + 6 * rnd(k + i * 9), 0, 7); g.fill(); } }
  glow(g, 540, 700, 600, 'rgba(255,80,60,0.7)', 0.25 + 0.1 * sin(u * 8));
  grain(g, u); vig(g, 0.4);
}

// ---------- kidneyBoard: the kidney cut open, its little tubes clog with brown specks, the flow slows, a warning glow ----------
export function kidneyBoard(g, u, o = {}) {
  const clog = ss((u - 0.2) / 1.6);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#F2A0B0'], [1, '#B04A6A']]); g.fillRect(0, 0, 1080, 1920);
  // the bean
  g.save(); g.translate(540, 960);
  const bean = (s) => { g.beginPath(); g.moveTo(-40 * s, -620 * s); g.bezierCurveTo(420 * s, -700 * s, 520 * s, 700 * s, -40 * s, 640 * s); g.bezierCurveTo(-420 * s, 600 * s, -380 * s, 220 * s, -200 * s, 120 * s); g.bezierCurveTo(-110 * s, 40 * s, -110 * s, -40 * s, -200 * s, -120 * s); g.bezierCurveTo(-380 * s, -240 * s, -420 * s, -580 * s, -40 * s, -620 * s); g.closePath(); };
  g.fillStyle = INK; bean(1.04); g.fill(); g.fillStyle = lin(g, -400, 0, 400, 0, [[0, '#A0303A'], [0.6, '#C84848'], [1, '#7A1E28']]); bean(1); g.fill();
  g.fillStyle = lin(g, -300, 0, 300, 0, [[0, '#E87A70'], [1, '#B8404A']]); bean(0.78); g.fill();
  // the filter tubes (fans of little pipes toward the middle) with brown specks piling up in them
  for (let i = 0; i < 7; i++) { const a = -1.1 + i * 0.37, x0 = 330 * cos(a), y0 = 470 * sin(a), x1 = -150, y1 = 0.15 * y0;
    g.strokeStyle = INK; g.lineWidth = 44; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
    g.strokeStyle = '#FFD8C8'; g.lineWidth = 30; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
    const nIn = 3 + Math.floor(9 * clog); for (let k = 0; k < nIn; k++) { const q = (k / 12 + (1 - clog) * ((u * 0.8 + k * 0.13) % 0.08)), x = lerp(x0, x1, q), y = lerp(y0, y1, q); g.fillStyle = '#6A3A14'; g.beginPath(); g.arc(x, y, 13, 0, 7); g.fill(); } }
  g.restore();
  // more specks streaming in from the top (the blood), the jam glowing a warning red
  for (let k = 0; k < 14; k++) { const q = (u * 0.7 + k / 14) % 1; g.fillStyle = '#6A3A14'; g.beginPath(); g.arc(200 + 680 * rnd(k), -40 + 900 * q * (1 - 0.6 * clog), 15, 0, 7); g.fill(); }
  glow(g, 420, 960, 380, 'rgba(255,40,30,0.95)', clog * (0.35 + 0.25 * sin(u * 10)));
  grain(g, u); vig(g, 0.35);
}

// ---------- colaGlass: a tall glass of cola standing ON yBase (W wide), bubbles rising ----------
export function colaGlass(g, x, yBase, W, u) {
  const H = W * 1.7; g.save(); g.translate(x, yBase);
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(0, 0, W * 0.62, W * 0.12, 0, 0, 7); g.fill();
  g.fillStyle = INK; g.beginPath(); g.moveTo(-W / 2 - 4, -H - 4); g.lineTo(W / 2 + 4, -H - 4); g.lineTo(W * 0.42 + 4, 2); g.lineTo(-W * 0.42 - 4, 2); g.closePath(); g.fill();
  g.fillStyle = lin(g, 0, -H, 0, 0, [[0, '#6A3414'], [1, '#2A1206']]); g.beginPath(); g.moveTo(-W * 0.48, -H * 0.82); g.lineTo(W * 0.48, -H * 0.82); g.lineTo(W * 0.42, -1); g.lineTo(-W * 0.42, -1); g.closePath(); g.fill();
  g.fillStyle = '#E8D2B0'; g.fillRect(-W * 0.48, -H * 0.86, W * 0.96, H * 0.05);
  g.fillStyle = 'rgba(220,240,255,0.35)'; g.beginPath(); g.moveTo(-W * 0.5, -H); g.lineTo(-W * 0.32, -H); g.lineTo(-W * 0.28, -3); g.lineTo(-W * 0.4, -3); g.closePath(); g.fill();
  for (let i = 0; i < 6; i++) { const q = (u * 0.8 + i / 6) % 1; g.fillStyle = 'rgba(255,220,180,0.7)'; g.beginPath(); g.arc(W * 0.3 * sin(i * 2.3), -H * 0.08 - q * H * 0.7, W * 0.03, 0, 7); g.fill(); }
  g.restore();
}

// ---------- selfiePic: the posted photo, centred at (x, y), W wide: his grin + a HUGE flexed arm in the teal sleeve, a pillow behind ----------
export function selfiePic(g, x, y, W, u) {
  const k = W / 300; g.save(); g.translate(x, y); g.scale(k, k);
  g.save(); rr(g, -150, -200, 300, 400, 18); g.clip();
  g.fillStyle = lin(g, 0, -200, 0, 200, [[0, '#BFE8F0'], [1, '#7CC8D8']]); g.fillRect(-150, -200, 300, 400);
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(-10, -40, 150, 70, -0.1, 0, 7); g.fill();
  // the shoulders + chest (puffed)
  g.fillStyle = INK; g.beginPath(); g.ellipse(-20, 170, 150, 110, 0, 0, 7); g.fill(); g.fillStyle = TEAL; g.beginPath(); g.ellipse(-20, 170, 142, 102, 0, 0, 7); g.fill();
  // the HUGE flexed arm (upper arm out, forearm up), bulging biceps
  const fl = 0.04 * sin(u * 6);
  g.save(); g.translate(60, 110); g.rotate(-0.25 + fl);
  g.fillStyle = INK; g.beginPath(); g.ellipse(52, 0, 66, 50, 0, 0, 7); g.fill(); g.fillStyle = TEAL; g.beginPath(); g.ellipse(52, 0, 60, 44, 0, 0, 7); g.fill();
  g.fillStyle = INK; g.beginPath(); g.ellipse(48, -12, 40, 36, 0, 0, 7); g.fill(); g.fillStyle = shade(TEAL, 0.15); g.beginPath(); g.ellipse(48, -14, 34, 30, 0, 0, 7); g.fill();
  g.translate(100, -10); g.rotate(-1.35);
  g.fillStyle = INK; rr(g, -6, -34, 112, 68, 34); g.fill(); g.fillStyle = TEAL; rr(g, 0, -28, 100, 56, 28); g.fill();
  g.fillStyle = INK; g.beginPath(); g.arc(112, 0, 30, 0, 7); g.fill(); g.fillStyle = SKIN; g.beginPath(); g.arc(112, 0, 25, 0, 7); g.fill();
  g.restore();
  // the face: dark curly hair, grin
  g.fillStyle = INK; g.beginPath(); g.arc(-40, -10, 70, 0, 7); g.fill(); g.fillStyle = SKIN; g.beginPath(); g.arc(-40, -10, 64, 0, 7); g.fill();
  g.fillStyle = HAIR; for (let i = 0; i < 9; i++) { const a = -2.6 + i * 0.32; g.beginPath(); g.arc(-40 + 60 * cos(a), -10 + 60 * sin(a), 20, 0, 7); g.fill(); }
  g.fillStyle = '#FFFFFF'; for (const ex of [-62, -18]) { g.beginPath(); g.ellipse(ex, -8, 11, 13, 0, 0, 7); g.fill(); }
  g.fillStyle = INK; for (const ex of [-60, -16]) { g.beginPath(); g.arc(ex, -6, 6, 0, 7); g.fill(); }
  g.fillStyle = '#5A1A1A'; g.beginPath(); g.moveTo(-72, 18); g.quadraticCurveTo(-40, 52, -8, 18); g.closePath(); g.fill(); g.fillStyle = '#FFFFFF'; g.fillRect(-66, 18, 52, 8);
  g.restore();
  g.lineWidth = 8; g.strokeStyle = INK; rr(g, -150, -200, 300, 400, 18); g.stroke();
  g.restore();
}
// the phone held facing the viewer (W wide, centred), the selfie on its screen + a row of hearts
export function phoneShow(g, x, y, W, u) {
  const k = W / 340; g.save(); g.translate(x, y); g.scale(k, k);
  g.fillStyle = INK; rr(g, -170, -320, 340, 640, 44); g.fill(); g.fillStyle = '#20232E'; rr(g, -160, -310, 320, 620, 38); g.fill();
  g.fillStyle = '#FFFFFF'; rr(g, -146, -290, 292, 580, 24); g.fill();
  selfiePic(g, 0, -40, 262, u);
  for (let i = 0; i < 4; i++) { const p = ss((u - 0.2 - i * 0.15) / 0.25); g.fillStyle = '#E8473B'; g.save(); g.translate(-96 + i * 64, 220); g.scale(p, p); g.beginPath(); g.moveTo(0, 14); g.bezierCurveTo(-26, -6, -14, -26, 0, -12); g.bezierCurveTo(14, -26, 26, -6, 0, 14); g.fill(); g.restore(); }
  g.restore();
}
