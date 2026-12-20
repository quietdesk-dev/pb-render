// kit/lib/boards320.js (W7i 12-20): s320 "What If You Ignored a Pinch in Your Chest" lung board + the shoe ring art. Boards 1080x1920, u = s since the board started.
// Cartoon level: a rib cage and two lungs, no gore, NO faces on objects. Soft motion only (no flashing).
// Facts (v3\s320-ignored-a-chest-pinch\facts.md): a collapsed lung (pneumothorax): air leaks into the space around a lung and it shrinks; tall thin young guys are the classic case.
import { INK, ss, lerp, rad } from './boards.js';
const { sin, cos, PI } = Math;

// one lung outline (viewer side d = -1 left / +1 right), s = size, drawn from the top-inner point (x0, y0)
function lungPath(g, x0, y0, s, d) {
  g.beginPath();
  g.moveTo(x0, y0);
  g.bezierCurveTo(x0 + d * 90 * s, y0 - 40 * s, x0 + d * 250 * s, y0 + 60 * s, x0 + d * 300 * s, y0 + 330 * s);
  g.bezierCurveTo(x0 + d * 330 * s, y0 + 560 * s, x0 + d * 220 * s, y0 + 700 * s, x0 + d * 40 * s, y0 + 690 * s);
  g.bezierCurveTo(x0 - d * 10 * s, y0 + 520 * s, x0 - d * 10 * s, y0 + 300 * s, x0, y0);
  g.closePath();
}
function lung(g, x0, y0, s, d, col, hi) {
  g.save(); g.lineJoin = 'round'; lungPath(g, x0, y0, s, d); g.fillStyle = col; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  g.save(); lungPath(g, x0, y0, s, d); g.clip(); g.strokeStyle = hi; g.lineWidth = 10 * s; g.lineCap = 'round';
  for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(x0 + d * 30 * s, y0 + (130 + i * 130) * s); g.quadraticCurveTo(x0 + d * 130 * s, y0 + (100 + i * 130) * s, x0 + d * 230 * s, y0 + (170 + i * 130) * s); g.stroke(); }
  g.restore(); g.restore();
}
export function lungBoard(g, u) {
  g.fillStyle = rad(g, 540, 900, 80, 1350, [[0, '#17407A'], [1, '#070F24']]); g.fillRect(0, 0, 1080, 1920);
  const cx = 540, top = 560, c = ss((u - 0.9) / 1.5), br = sin(u * 3) * 0.015;
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  // the cage: a spine and curved ribs
  g.fillStyle = INK; g.beginPath(); g.roundRect(cx - 40, top - 40, 80, 1000, 36); g.fill(); g.fillStyle = '#E4EAF2'; g.beginPath(); g.roundRect(cx - 30, top - 30, 60, 980, 30); g.fill();
  for (const d of [-1, 1]) for (let i = 0; i < 7; i++) {
    const y = top + 40 + i * 118, ex = cx + d * (400 - Math.abs(i - 3) * 14), ey = y + 130;
    for (const [w, col] of [[44, INK], [30, '#E4EAF2']]) { g.lineWidth = w; g.strokeStyle = col; g.beginPath(); g.moveTo(cx + d * 30, y); g.bezierCurveTo(cx + d * 200, y - 60, ex, y + 10, ex, ey); g.stroke(); }
  }
  // the healthy lung (viewer's left, breathing a little) and the collapsing one (viewer's right): it sags small toward the middle, a dark air gap around it
  lung(g, cx - 40, top + 70, 1 + br, -1, '#F58CA0', '#FFC9D4');
  const s = lerp(1, 0.38, c);
  g.save(); lungPath(g, cx + 40, top + 70, 1, 1); g.fillStyle = 'rgba(6,12,30,' + (0.85 * c) + ')'; g.fill(); g.restore();   // the air that leaked in
  lung(g, cx + 40, top + 70, s, 1, '#E86F8A', '#FFC9D4');
  g.restore();
}
// ---------- the ring art: one big orange sneaker with little wiggle lines (it "feels funny") ----------
export function ringShoe(g, r, t) {
  g.fillStyle = '#FFF4D6'; g.fillRect(-r, -r, 2 * r, 2 * r);
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round'; g.translate(-r * 0.05, r * 0.1); const k = r / 100;
  g.beginPath(); g.moveTo(-80 * k, 30 * k); g.lineTo(-80 * k, -40 * k); g.quadraticCurveTo(-30 * k, -50 * k, 0, -10 * k); g.quadraticCurveTo(50 * k, 10 * k, 85 * k, 25 * k); g.quadraticCurveTo(95 * k, 50 * k, 70 * k, 52 * k); g.lineTo(-75 * k, 52 * k); g.closePath();
  g.fillStyle = '#FF7A1A'; g.fill(); g.lineWidth = 7 * k; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#F4F2EC'; g.beginPath(); g.roundRect(-82 * k, 44 * k, 160 * k, 20 * k, 8 * k); g.fill(); g.stroke();
  g.strokeStyle = '#fff'; g.lineWidth = 6 * k; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo((-30 + i * 22) * k, (-28 + i * 12) * k); g.lineTo((-10 + i * 22) * k, (-20 + i * 12) * k); g.stroke(); }
  // wiggle lines: "funny feeling"
  g.strokeStyle = INK; g.lineWidth = 5 * k; for (const dx of [-1, 1]) { const x0 = dx * 105 * k, a = sin(t * 14 + dx) * 6 * k; g.beginPath(); g.moveTo(x0 + a, -30 * k); g.quadraticCurveTo(x0 + dx * 22 * k + a, -10 * k, x0 + a, 10 * k); g.quadraticCurveTo(x0 - dx * 18 * k + a, 30 * k, x0 + a, 48 * k); g.stroke(); }
  g.restore();
}
