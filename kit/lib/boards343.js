// kit/lib/boards343.js (W8a 12-20): s343 "What If You Shook a Vending Machine": 3 boards + 2 held props + the drawn vending machine (a plate-px overlay, upright / rocking / lying).
// Cartoon level: no gore, NO faces on objects, NO text, no flashing. Boards 1080x1920, u = s since the board started.
//   vendBoard343   close on a vending machine: a bag hangs stuck on its spiral, the coin slot, a hand-less shrug (the coin return stays empty)
//   tipBoard343    the machine tilting forward off its feet, a steady orange arrow, a small person in its path (flat drawing, no faces)
//   labelBoard343  the warning sticker blown up: a yellow triangle, a tipping machine, a person under it, a red cross-out bar
// Props: chips343 (a yellow chip bag), label343 (a yellow warning card)
// Overlay: machine343(g, cx, fy, H, o) (cx = centre x, fy = floor y, H = height px; o.rot = rad about the BOTTOM-RIGHT corner (+ = clockwise, lying to the right), o.rockK 0..1 sways it)
import { INK, ss, lerp, rad, lin, shade } from './boards.js';
import { addProp } from './acts.js';
const { sin, cos, PI, max, min } = Math;
const stroke = (g, w = 12, c = INK) => { g.lineWidth = w; g.strokeStyle = c; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

// ---------- props ----------
addProp('chips343', 6.8, 'h', { rot: -PI / 2, use: [0, 0], band: 2, draw(g) {   // a bag of chips: crimped ends, a red band, orange chips
  g.rotate(-PI / 2); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.3;
  g.beginPath(); g.moveTo(-3.5, -1.9); for (let i = 0; i < 6; i++) g.lineTo(-3.5 + (i % 2 ? 0.45 : 0), -1.9 + i * 0.76); g.lineTo(-3.5, 1.9); g.lineTo(3.0, 2.3); for (let i = 0; i < 6; i++) g.lineTo(3.5 - (i % 2 ? 0.45 : 0), 1.9 - i * 0.76); g.lineTo(3.0, -2.3); g.closePath();
  g.fillStyle = '#F7C626'; g.fill(); g.stroke();
  g.fillStyle = '#D8322F'; g.fillRect(-0.9, -2.2, 1.9, 4.4); g.strokeRect(-0.9, -2.2, 1.9, 4.4);
  g.fillStyle = '#F2812C'; for (const [x, y] of [[-2.2, -0.7], [-2.4, 0.9], [2.0, -0.9], [2.3, 0.8]]) { g.beginPath(); g.ellipse(x, y, 0.55, 0.42, 0.5, 0, 7); g.fill(); g.stroke(); } } });
addProp('label343', 6.0, 'h', { rot: -PI / 2, use: [0, 0], band: 2, draw(g) {   // a yellow warning card: a black-edged triangle with a tipping bar and a person-dot under it
  g.rotate(-PI / 2); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.3;
  g.beginPath(); g.roundRect(-3.2, -2.4, 6.4, 4.8, 0.4); g.fillStyle = '#FFF1B8'; g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-2.7, 1.9); g.lineTo(0.2, -1.9); g.lineTo(2.7, 1.9); g.closePath(); g.fillStyle = '#F7C626'; g.fill(); g.lineWidth = 0.34; g.stroke();
  g.save(); g.translate(0.1, 0.5); g.rotate(0.45); g.fillStyle = INK; g.fillRect(-0.45, -1.0, 0.9, 1.6); g.restore();
  g.fillStyle = INK; g.beginPath(); g.arc(1.4, 1.1, 0.26, 0, 7); g.fill(); } });

// ---------- the drawn vending machine: origin = bottom-centre; H tall, W = 0.5 H ----------
export function machine343(g, cx, fy, H, o = {}) {
  const W = 0.5 * H, rot = o.rot || 0, sway = (o.sway || 0);
  g.save(); g.translate(cx + W / 2, fy);   // the pivot = the bottom-right corner
  g.rotate(rot + sway); g.translate(-W / 2, 0);
  const x0 = -W / 2, y0 = -H, lw = max(2, H * 0.012);
  rr(g, x0, y0, W, H, H * 0.015); g.fillStyle = lin(g, x0, 0, x0 + W, 0, [[0, '#B8272A'], [0.5, '#E0393B'], [1, '#A82226']]); g.fill(); stroke(g, lw * 1.6);
  // the glass window (left 70%)
  const gx = x0 + 0.06 * W, gy = y0 + 0.07 * H, gw = 0.64 * W, gh = 0.72 * H;
  rr(g, gx, gy, gw, gh, H * 0.01); g.fillStyle = lin(g, gx, gy, gx + gw, gy + gh, [[0, '#2E3D63'], [1, '#18203A']]); g.fill(); stroke(g, lw * 1.2);
  const cols = ['#F7C626', '#3FA0E8', '#E8503A', '#37B26C', '#F2812C', '#9A5CD0'];
  for (let r = 0; r < 5; r++) {
    const sy = gy + (r + 1) * gh / 5 - 0.012 * H; g.fillStyle = '#9AA3B2'; g.fillRect(gx + 0.02 * gw, sy, 0.96 * gw, 0.014 * H);
    for (let c = 0; c < 4; c++) { if (r === 1 && c === 2) continue;   // row 2, slot 3 = the stuck bag (drawn below)
      const bx = gx + (c + 0.5) * gw / 4, bh = 0.1 * H, bw = 0.14 * gw / 0.64 * 0.64; rr(g, bx - bw / 2, sy - bh, bw, bh, H * 0.006); g.fillStyle = cols[(r * 2 + c) % cols.length]; g.fill(); stroke(g, lw * 0.7); } }
  { const sy = gy + 2 * gh / 5 - 0.012 * H, bx = gx + 2.5 * gw / 4, bh = 0.1 * H, bw = 0.14 * gw / 0.64 * 0.64;   // the stuck bag: hangs by its corner off the spiral, tilted
    g.save(); g.translate(bx, sy - bh * 0.9); g.rotate(o.stuckRot ?? 0.5); rr(g, -bw / 2, 0, bw, bh, H * 0.006); g.fillStyle = '#F7C626'; g.fill(); stroke(g, lw * 0.9); g.fillStyle = '#D8322F'; g.fillRect(-bw / 2, bh * 0.35, bw, bh * 0.2); g.restore(); }
  // the side panel: a keypad of buttons + a coin slot + a card reader
  const px = x0 + 0.76 * W, pw = 0.2 * W;
  rr(g, px, y0 + 0.09 * H, pw, 0.1 * H, H * 0.008); g.fillStyle = '#1E2A44'; g.fill(); stroke(g, lw);
  for (let i = 0; i < 9; i++) { const bx = px + pw * (0.2 + 0.3 * (i % 3)), by = y0 + 0.23 * H + Math.floor(i / 3) * 0.045 * H; g.beginPath(); g.arc(bx, by, 0.012 * H, 0, 7); g.fillStyle = '#E8ECF2'; g.fill(); stroke(g, lw * 0.7); }
  rr(g, px + pw * 0.3, y0 + 0.43 * H, pw * 0.4, 0.014 * H, H * 0.005); g.fillStyle = INK; g.fill();
  rr(g, px + pw * 0.2, y0 + 0.5 * H, pw * 0.6, 0.06 * H, H * 0.008); g.fillStyle = '#7A8294'; g.fill(); stroke(g, lw);
  // the bottom flap (dark pick-up opening)
  rr(g, x0 + 0.08 * W, y0 + 0.84 * H, 0.62 * W, 0.1 * H, H * 0.01); g.fillStyle = '#10131E'; g.fill(); stroke(g, lw * 1.2);
  if (o.dropped) { g.save(); g.translate(x0 + 0.39 * W, y0 + 0.915 * H); g.rotate(-0.15); rr(g, -0.1 * W, -0.03 * H, 0.2 * W, 0.05 * H, H * 0.005); g.fillStyle = '#F7C626'; g.fill(); stroke(g, lw * 0.8); g.fillStyle = '#D8322F'; g.fillRect(-0.03 * W, -0.03 * H, 0.06 * W, 0.05 * H); g.restore(); }
  g.fillStyle = '#6A1A1E'; g.fillRect(x0 + 0.02 * W, y0 + 0.955 * H, 0.96 * W, 0.045 * H);
  g.restore(); }

// ---------- 1. the vending board ----------
export function vendBoard343(g, u) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A2F5E'], [1, '#141733']]); g.fillRect(0, 0, 1080, 1920);
  const zm = 1 + 0.04 * ss(u / 2.4);
  g.save(); g.translate(540, 980); g.scale(zm, zm); g.translate(-540, -980);
  machine343(g, 540, 1700, 1380, { stuckRot: 0.5 + 0.06 * sin(u * 3) });
  // a steady yellow ring around the stuck bag + a coin that does not drop (a coin in a slot-sized glow), no flicker
  const k = ss((u - 0.5) / 0.5); if (k > 0) { g.globalAlpha = k; g.beginPath(); g.arc(540 + 0.12 * 690, 1700 - 1380 + 0.07 * 1380 + 0.4 * 0.72 * 1380 - 20, 150, 0, 7); g.lineWidth = 16; g.strokeStyle = '#FFD84A'; g.stroke(); g.globalAlpha = 1; }
  g.restore(); }

// ---------- 2. the tip board ----------
export function tipBoard343(g, u) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#3A1A38'], [1, '#18101E']]); g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = '#4A3A56'; g.fillRect(0, 1500, 1080, 420); g.fillStyle = 'rgba(255,255,255,0.08)'; for (let i = 0; i < 6; i++) g.fillRect(0, 1500 + i * 70, 1080, 4);
  const k = ss((u - 0.1) / 1.7), rot = -0.62 * k;   // tips to the left, toward the person
  g.save(); g.translate(0, 0); machine343(g, 650 - 345 + 345, 1500, 1150, { rot: rot, stuckRot: 0.5 }); g.restore();
  // a small person (a plain pictogram: a round head, a body, no face) in its path
  g.save(); g.translate(250, 1500); g.fillStyle = '#5E3B27'; g.beginPath(); g.arc(0, -300, 42, 0, 7); g.fill(); stroke(g, 8);
  g.fillStyle = '#2F7FD8'; rr(g, -42, -250, 84, 150, 24); g.fill(); stroke(g, 8); g.fillStyle = '#2A2E3A'; rr(g, -40, -105, 34, 105, 10); g.fill(); stroke(g, 7); rr(g, 6, -105, 34, 105, 10); g.fill(); stroke(g, 7); g.restore();
  // a steady orange arrow showing the way it falls
  const a = ss((u - 0.5) / 0.5); if (a > 0) { g.globalAlpha = a; g.fillStyle = '#F2812C'; g.beginPath(); g.moveTo(560, 560); g.lineTo(380, 560); g.lineTo(380, 500); g.lineTo(250, 620); g.lineTo(380, 740); g.lineTo(380, 680); g.lineTo(560, 680); g.closePath(); g.fill(); stroke(g, 10); g.globalAlpha = 1; }
}

// ---------- 3. the label board ----------
export function labelBoard343(g, u) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#1B3A6B'], [1, '#0E1E3C']]); g.fillRect(0, 0, 1080, 1920);
  const zm = 1 + 0.05 * ss(u / 2.0), pop = 0.88 + 0.12 * ss(u / 0.4);
  g.save(); g.translate(540, 960); g.scale(zm * pop, zm * pop); g.translate(-540, -960);
  rr(g, 120, 440, 840, 1040, 60); g.fillStyle = '#FFF1B8'; g.fill(); stroke(g, 20);
  g.beginPath(); g.moveTo(200, 1320); g.lineTo(540, 560); g.lineTo(880, 1320); g.closePath(); g.fillStyle = '#F7C626'; g.fill(); stroke(g, 26);
  // a machine tipping onto a person (pictogram)
  g.save(); g.translate(540, 1260); g.rotate(-0.4); g.fillStyle = INK; rr(g, -90, -460, 220, 460, 18); g.fill(); g.restore();
  g.fillStyle = INK; g.beginPath(); g.arc(390, 1060, 36, 0, 7); g.fill(); rr(g, 354, 1100, 72, 130, 18); g.fill();
  g.beginPath(); g.moveTo(330, 1250); g.lineTo(750, 1250); g.lineWidth = 16; g.strokeStyle = INK; g.stroke();
  // a red bar crossing the picture
  const k = ss((u - 0.7) / 0.4); g.globalAlpha = k; g.strokeStyle = '#D8322F'; g.lineWidth = 46; g.lineCap = 'round'; g.beginPath(); g.moveTo(230, 1420); g.lineTo(850, 520); g.stroke(); g.globalAlpha = 1;
  g.restore(); }
