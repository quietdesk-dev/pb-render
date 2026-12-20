// kit/lib/boards304.js (W7n 12-20): s304 "What If You Walked Barefoot on Hot Pavement": 3 boards + 2 held props. Boards 1080x1920, u = s since the board started.
// Cartoon level: no gore, NO faces on objects, NO text, no flashing (only soft swings). Skin = the hero's skin (girlC s3, #D9A178): a blister is a pale bubble, never a tone change.
// Facts (v3\s304-walked-barefoot-on-hot-pavement\facts.md): dark asphalt in the sun gets far hotter than the air; skin burns in seconds on it; blisters = a second-degree burn.
//   heatBoard   two thermometers: the AIR one rises a little, the BLACKTOP one shoots to the top, heat waves rise off a black slab
//   solesBoard  two bare soles seen from below: round pale blisters bubble up one by one
//   stoveBoard  a stove burner glowing red, a hand pulling back from it, a few steam curls
//   jacket304 (held prop, navy jacket) and flip304 (a pair of flip-flops held up by the straps)
import { INK, ss, lerp, rad, lin } from './boards.js';
import { addProp } from './acts.js';
const { sin, cos, PI, max, min } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const SKIN = '#D9A178', SKIN_D = '#BF8660';
const stroke = (g, w = 12, c = INK) => { g.lineWidth = w; g.strokeStyle = c; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); };

// ---------- 1. the heat board ----------
function thermo(g, x, y, h, fill, hot) {
  g.save(); g.translate(x, y);
  rr(g, -46, -h, 92, h, 46); g.fillStyle = '#F4F2EC'; g.fill(); stroke(g, 12);
  g.beginPath(); g.arc(0, 60, 96, 0, 7); g.fillStyle = hot; g.fill(); stroke(g, 12);
  g.save(); rr(g, -46, -h, 92, h, 46); g.clip();
  const top = -fill * (h - 40) - 30; g.fillStyle = hot; g.fillRect(-26, top, 52, 90 - top); g.restore();
  g.fillStyle = hot; g.beginPath(); g.arc(0, 60, 80, 0, 7); g.fill();
  g.strokeStyle = INK; g.lineWidth = 6; for (let i = 1; i < 8; i++) { const yy = -i * (h - 60) / 8; g.beginPath(); g.moveTo(30, yy); g.lineTo(i % 2 ? 56 : 66, yy); g.stroke(); }
  g.restore();
}
export function heatBoard(g, u) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#FFB347'], [0.55, '#FF7A3C'], [1, '#B8321C']]); g.fillRect(0, 0, 1080, 1920);
  // the sun, soft swing
  const sp = 1 + 0.03 * sin(u * 2.4); g.save(); g.translate(540, 250); g.scale(sp, sp);
  g.fillStyle = 'rgba(255,240,170,0.35)'; g.beginPath(); g.arc(0, 0, 210, 0, 7); g.fill();
  g.fillStyle = '#FFE066'; g.beginPath(); g.arc(0, 0, 130, 0, 7); g.fill(); stroke(g, 12); g.restore();
  const kA = ss((u - 0.25) / 1.0), kB = ss((u - 0.35) / 1.5);
  // left: AIR (a cloud icon under a short rise), right: BLACKTOP (a black slab under a tall rise)
  thermo(g, 290, 1380, 760, 0.3 * kA, '#E8503A'); thermo(g, 790, 1380, 760, 0.97 * kB, '#E8200E');
  g.save(); g.translate(290, 1640); g.fillStyle = '#F4F8FF'; g.beginPath(); g.arc(-40, 0, 46, 0, 7); g.arc(10, -20, 58, 0, 7); g.arc(58, 4, 42, 0, 7); g.fill(); rr(g, -84, 0, 168, 40, 20); g.fill(); g.restore();
  g.save(); g.translate(790, 1650); rr(g, -130, -30, 260, 80, 14); g.fillStyle = '#23232B'; g.fill(); stroke(g, 10); g.restore();
  // heat waves over the slab
  g.save(); g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 12; g.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const x0 = 690 + i * 100; g.beginPath(); for (let k = 0; k <= 10; k++) { const yy = 1600 - k * 36 - ((u * 120) % 36), xx = x0 + sin(k * 1.2 + u * 5 + i) * 16; if (k) g.lineTo(xx, yy); else g.moveTo(xx, yy); } g.stroke(); }
  g.restore();
}

// ---------- 2. the soles board ----------
function sole(g, cx, cy, s, rot, blisters, u) {
  g.save(); g.translate(cx, cy); g.rotate(rot); g.scale(s, s);
  g.beginPath(); g.moveTo(-90, -260); g.bezierCurveTo(-170, -200, -150, 80, -110, 220); g.bezierCurveTo(-80, 330, 70, 340, 100, 230); g.bezierCurveTo(140, 80, 170, -170, 90, -260); g.bezierCurveTo(40, -310, -40, -310, -90, -260); g.closePath();
  g.fillStyle = '#E27B66'; g.fill(); stroke(g, 14);   // a flushed red sole
  g.fillStyle = SKIN; for (let i = 0; i < 5; i++) { const x = -112 + i * 56, y = -318 + abs5(i) * 14, r = 34 - i * 2; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); stroke(g, 8); }
  for (const [bx, by, br, at] of blisters) { const k = ss((u - at) / 0.3); if (k <= 0) continue; const r = br * k * (1 + 0.03 * sin(u * 3 + bx)); g.beginPath(); g.ellipse(bx, by, r, r * 0.88, 0, 0, 7); g.fillStyle = '#FFE9D6'; g.fill(); stroke(g, 8);
    g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.ellipse(bx - r * 0.3, by - r * 0.35, r * 0.28, r * 0.18, -0.5, 0, 7); g.fill(); }
  g.restore();
}
const abs5 = (i) => Math.abs(i - 1.5);
export function solesBoard(g, u) {
  g.fillStyle = rad(g, 540, 900, 80, 1350, [[0, '#3C2A6A'], [1, '#150D2C']]); g.fillRect(0, 0, 1080, 1920);
  const BL = [[[-20, -60, 44, 0.15], [30, 80, 58, 0.35], [-40, 190, 40, 0.55], [50, -170, 36, 0.75]], [[10, -80, 52, 0.25], [-30, 50, 40, 0.45], [40, 170, 56, 0.65], [-50, -200, 34, 0.85]]];
  sole(g, 330, 1000, 1.28, -0.08, BL[0], u); sole(g, 760, 1000, 1.28, 0.08, BL[1], u);
}

// ---------- 3. the stove board ----------
export function stoveBoard(g, u) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#6E7C8A'], [1, '#33404C']]); g.fillRect(0, 0, 1080, 1920);
  // the stove top: a dark slab with one burner glowing
  rr(g, 90, 1000, 900, 640, 40); g.fillStyle = '#20242C'; g.fill(); stroke(g, 14);
  const gl = 0.78 + 0.2 * sin(u * 2.2);
  g.save(); g.translate(540, 1300); g.scale(1, 0.46);
  g.fillStyle = 'rgba(255,90,40,' + 0.28 * gl + ')'; g.beginPath(); g.arc(0, 0, 330, 0, 7); g.fill();
  g.beginPath(); g.arc(0, 0, 230, 0, 7); g.fillStyle = '#3A2E30'; g.fill(); stroke(g, 14);
  g.strokeStyle = 'rgb(' + Math.round(230 + 20 * gl) + ',' + Math.round(60 + 30 * gl) + ',30)'; g.lineWidth = 34; g.lineCap = 'round';
  for (const r of [60, 120, 180]) { g.beginPath(); g.arc(0, 0, r, 0.2, 0.2 + 5.6); g.stroke(); }
  g.restore();
  // a hand pulling back: rises and turns away
  const k = ss((u - 0.25) / 0.6), hy = lerp(1170, 640, k), hx = lerp(560, 640, k), rot = lerp(0, 0.45, k);
  g.save(); g.translate(hx, hy); g.rotate(rot);
  rr(g, -120, 40, 240, 120, 40); g.fillStyle = SKIN; g.fill(); stroke(g, 12);          // the palm
  for (let i = 0; i < 4; i++) { const fx = -92 + i * 61; rr(g, fx - 24, -150 + abs5(i) * 22, 48, 210 - abs5(i) * 22, 24); g.fillStyle = SKIN; g.fill(); stroke(g, 11); }
  rr(g, 96, -10, 46, 120, 23); g.fillStyle = SKIN; g.fill(); stroke(g, 11);               // the thumb
  rr(g, -130, 150, 260, 190, 30); g.fillStyle = '#F2C230'; g.fill(); stroke(g, 12);       // the sleeve cuff
  g.restore();
  // soft steam curls
  g.save(); g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 14; g.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const x0 = 400 + i * 150; g.beginPath(); for (let j = 0; j <= 9; j++) { const yy = 1130 - j * 38 - ((u * 90) % 38), xx = x0 + sin(j * 1.1 + u * 4 + i * 2) * 18; if (j) g.lineTo(xx, yy); else g.moveTo(xx, yy); } g.stroke(); }
  g.restore();
}

// ---------- held props ----------
// a navy jacket held up by the shoulders (arms hang as sleeves)
addProp('jacket304', 22, 'd', { rot: 0, use: [0, -8], band: 0, draw(g) {
  g.lineJoin = 'round';
  g.beginPath(); g.moveTo(-5, -8); g.lineTo(-9, -7); g.lineTo(-13, 6); g.lineTo(-10, 8); g.lineTo(-7.5, 1); g.lineTo(-7.5, 10); g.lineTo(7.5, 10); g.lineTo(7.5, 1); g.lineTo(10, 8); g.lineTo(13, 6); g.lineTo(9, -7); g.lineTo(5, -8); g.quadraticCurveTo(0, -4, -5, -8); g.closePath();
  g.fillStyle = '#26407E'; g.fill(); g.lineWidth = 0.9; g.strokeStyle = '#120e18'; g.stroke();
  g.strokeStyle = '#E8E4D8'; g.lineWidth = 0.7; g.beginPath(); g.moveTo(0, -5); g.lineTo(0, 10); g.stroke(); } });
// a pair of flip-flops held together by the toe straps
addProp('flip304', 9, 'd', { rot: 0, use: [0, -4], band: 0, draw(g) {
  for (const dx of [-3.2, 3.2]) { g.save(); g.translate(dx, 0); g.beginPath(); g.ellipse(0, 1, 2.6, 5.4, 0, 0, 7); g.fillStyle = '#FF5FA2'; g.fill(); g.lineWidth = 0.5; g.strokeStyle = '#120e18'; g.stroke();
    g.beginPath(); g.moveTo(0, 3); g.lineTo(-2, -1.6); g.moveTo(0, 3); g.lineTo(2, -1.6); g.moveTo(-2, -1.6); g.lineTo(2, -1.6); g.strokeStyle = '#FFFFFF'; g.lineWidth = 0.8; g.stroke(); g.restore(); } } });
