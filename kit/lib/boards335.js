// kit/lib/boards335.js (W8f 12-20): s335 "What If You Breathed Helium From a Balloon". Boards 1080x1920, u = seconds since the board started.
// Facts (v3\s335-breathed-helium\facts.md): helium pushes the oxygen out of the lungs; dizziness or fainting is usual, worse is rare. NO faces on objects, no numbers, no flashing.
//   lungsBoard  two lungs in a chest cutaway fill with pale-gold gas, a little oxygen bar beside them shrinks to a sliver
//   props: bal335 (a red party balloon, held at the knot), bal335b (a bigger yellow one)      fx: partyBalloons (a bunch floating at the ceiling, plate px)
import { INK, cl, ss, lerp, grain, vig, rad } from './boards.js';
import { fitText } from './short.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI, abs } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
function balloonShape(g, col, hi, s = 1) {   // knot at (0,0), body up (-y), unit ~ inches
  g.save(); g.scale(s, s); g.lineJoin = 'round';
  g.fillStyle = INK; g.beginPath(); g.moveTo(0, 0.4); g.lineTo(-1.4, 2.2); g.lineTo(1.4, 2.2); g.closePath(); g.fill();
  g.beginPath(); g.ellipse(0, -5.2, 4.9, 5.9, 0, 0, 7); g.fill();
  g.fillStyle = col; g.beginPath(); g.ellipse(0, -5.2, 4.2, 5.2, 0, 0, 7); g.fill();
  g.fillStyle = hi; g.beginPath(); g.ellipse(-1.5, -7.2, 1.1, 1.9, -0.4, 0, 7); g.fill(); g.restore();
}
// hand-held (the 'bottle' layout): grip at the body centre, the knotted neck at the top = the mouth point
function heldBalloon(g, col, hi) {
  g.lineJoin = 'round'; g.fillStyle = INK; g.beginPath(); g.ellipse(0, 3, 4.6, 5.4, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(-1.5, -2); g.lineTo(1.5, -2); g.lineTo(1, -4.4); g.lineTo(-1, -4.4); g.closePath(); g.fill();
  g.fillStyle = col; g.beginPath(); g.ellipse(0, 3, 3.9, 4.7, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(-1, -1.8); g.lineTo(1, -1.8); g.lineTo(0.6, -3.9); g.lineTo(-0.6, -3.9); g.closePath(); g.fill();
  g.fillStyle = hi; g.beginPath(); g.ellipse(-1.4, 1, 0.9, 1.8, -0.35, 0, 7); g.fill();
}
addProp('bal335', 11, 'h', { rot: -PI / 2, use: [0, -4], band: 6, draw(g) { heldBalloon(g, '#E8283A', 'rgba(255,255,255,0.6)'); } });
addProp('bal335b', 15, 'h', { rot: -PI / 2, use: [0, -4], band: 6, draw(g) { heldBalloon(g, '#F2C230', 'rgba(255,255,255,0.65)'); } });

// a bunch of party balloons on strings floating near a ceiling (plate px; x, y = the bunch centre, s = px per unit)
export function partyBalloons(g, x, y, s, t) {
  const cols = ['#E8283A', '#2F7FD8', '#F2C230', '#2FB36A', '#E86AB0', '#7A5AC8'];
  for (let i = 0; i < 6; i++) { const bx = x + (i - 2.5) * 3.8 * s + 0.5 * s * sin(t * 1.3 + i), by = y + (i % 2 ? 4 : -4) * s + 0.8 * s * sin(t * 1.7 + i * 2);
    g.save(); g.translate(bx, by + 5 * s); g.strokeStyle = 'rgba(40,40,60,0.7)'; g.lineWidth = max(2, 0.18 * s); g.beginPath(); g.moveTo(0, 2 * s); g.quadraticCurveTo(2 * s * sin(t + i), 8 * s, 0.5 * s * (i - 2.5), 16 * s); g.stroke();
    balloonShape(g, cols[i], 'rgba(255,255,255,0.55)', s * 0.9); g.restore(); }
}

function lung(g, cx, cy, sx, fill, u) {   // one lung: a rounded lobe, bronchus at the top inner side, sx = -1 left / 1 right
  g.save(); g.translate(cx, cy); g.scale(sx, 1); g.lineJoin = 'round'; g.lineCap = 'round';
  const path = () => { g.beginPath(); g.moveTo(-30, -250); g.bezierCurveTo(-230, -230, -300, 40, -250, 250); g.bezierCurveTo(-210, 330, -60, 320, -20, 240); g.bezierCurveTo(10, 120, 10, -100, -30, -250); g.closePath(); };
  path(); g.fillStyle = '#C8586A'; g.fill();
  g.save(); path(); g.clip(); const lv = 300 - 560 * fill; g.fillStyle = `rgba(255,224,120,0.86)`; g.fillRect(-400, lv, 500, 700);
  for (let i = 0; i < 14; i++) { const px = -240 + (i * 53) % 230, py = lv + 30 + ((i * 97 + u * 40) % 260); if (py < 330) { g.fillStyle = 'rgba(255,248,200,0.7)'; g.beginPath(); g.arc(px, py, 7 + (i % 3) * 3, 0, 7); g.fill(); } }
  g.restore(); path(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.28)'; g.lineWidth = 10; g.beginPath(); g.moveTo(-170, -150); g.bezierCurveTo(-210, -40, -200, 90, -170, 170); g.stroke(); g.restore();
}
export function lungsBoard(g, u) {
  g.fillStyle = rad(g, 540, 900, 80, 1350, [[0, '#4A6AB8'], [1, '#141C46']]); g.fillRect(0, 0, 1080, 1920);
  const f = ss((u - 0.25) / 1.6), br = 1 + 0.015 * sin(u * 5);
  g.save(); g.translate(540, 900); g.scale(br, br); g.translate(-540, -900);
  g.strokeStyle = INK; g.lineWidth = 22; g.lineCap = 'round'; g.beginPath(); g.moveTo(540, 520); g.lineTo(540, 790); g.stroke(); g.strokeStyle = '#E8A0A8'; g.lineWidth = 10; g.stroke();
  g.strokeStyle = INK; g.lineWidth = 18; g.beginPath(); g.moveTo(540, 790); g.lineTo(440, 850); g.moveTo(540, 790); g.lineTo(640, 850); g.stroke();
  lung(g, 418, 1000, 1, f, u); lung(g, 662, 1000, -1, f, u); g.restore();
  // the oxygen bar: shrinks to a sliver as the gas comes in
  const ox = 1 - 0.93 * f; rr(g, 905, 560, 70, 760, 22); g.fillStyle = INK; g.fill(); rr(g, 913, 568, 54, 744, 16); g.fillStyle = '#10182E'; g.fill();
  const hh = 744 * ox; rr(g, 913, 568 + 744 - hh, 54, max(14, hh), 16); g.fillStyle = '#3AB8FF'; g.fill();
  fitText(g, 'OXYGEN', 940, 1400, 220, 70, { col: '#7ADCFF', stroke: [INK, 8] });
  fitText(g, 'HELIUM', 300, 440, 420, 120, { col: '#FFE078', stroke: [INK, 10] });
  vig(g, 0.3, 520, 1300); grain(g, u);
}
