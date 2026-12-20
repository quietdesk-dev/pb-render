// kit/lib/boards314.js (W7v 12-20): s314 "What If You Wore a Tight Ponytail Every Day". Board 1080x1920, u = seconds since the board started.
// Facts (v3\s314-wore-a-tight-ponytail\facts.md): constant pulling on the hair (traction alopecia) breaks hairs at the hairline; long-term it can scar the roots and become permanent. Cartoon-level, no gore, NO faces on objects.
//   hairBoard314   close on a scalp: hairs run to a tight band at the right; the pull stretches them, the hairline ones snap and drift off (small loop)
//   hairlineFx314  overlay (X.tops): the hero's hairline recedes (skin notches at the temples + the front), k 0..1
// Prop: tie314 (a red hair tie, a ring)
import { INK, cl, ss, lerp, rad, lin, rnd } from './boards.js';
import { addProp } from './acts.js';
const { sin, cos, PI, max, min } = Math;
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };

addProp('tie314', 5.0, 'h', { rot: -PI / 2, use: [0, 0], band: 2, draw(g) {   // a red elastic ring with a darker inner ring
  g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.3;
  g.beginPath(); g.ellipse(0, 0, 1.9, 1.5, 0, 0, 7); g.fillStyle = '#E8503A'; g.fill(); g.stroke();
  g.beginPath(); g.ellipse(0, 0, 0.95, 0.7, 0, 0, 7); g.fillStyle = '#7A1E16'; g.fill(); g.stroke(); } });

// the receding hairline (cx, cy = head centre, r = p.rh, f = facing, k 0..1). Design units: rh / 31 * 0.84 per unit; hairline at about y -20.
export function hairlineFx314(g, cx, cy, r, f, k, skin) {
  if (k <= 0) return; const s = 0.84 * r / 31, X = (x) => cx + f * x * s, Y = (y) => cy + y * s;
  g.save(); g.fillStyle = skin;
  ell(g, X(0), Y(-21), 17 * s * k, 7 * s * k);   // the front moves back
  g.fill();
  for (const sx of [-1, 1]) { ell(g, X(sx * 19), Y(-14), 5.5 * s * k, 9 * s * k, sx * 0.35); g.fill(); }   // the temples (an M shape)
  g.restore();
}

// ---------- the board: a scalp, strands pulled to a band, the hairline ones snap ----------
export function hairBoard314(g, u) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#5B2A5E'], [1, '#2A1238']]); g.fillRect(0, 0, 1080, 1920);
  const pull = ss(u / 1.0), snap = (i) => cl((u - 1.15 - 0.12 * i) / 0.5), zoom = 1 + 0.05 * ss(u / 2.4);
  g.save(); g.translate(540, 960); g.scale(zoom, zoom); g.translate(-540, -960);
  // the scalp: a big skin dome from the left, hairline strip at the top
  g.beginPath(); g.moveTo(-40, 1920); g.lineTo(-40, 520); g.quadraticCurveTo(540, 300, 1120, 560); g.lineTo(1120, 1920); g.closePath();
  g.fillStyle = lin(g, 0, 400, 0, 1700, [[0, '#F6D3BC'], [1, '#E3A98C']]); g.fill();
  g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  // the band (a red tie) at the right; the hairs run from the scalp to it
  const bx = 900 + 40 * pull, by = 960;
  for (let i = 0; i < 15; i++) {
    const y0 = 640 + i * 46, x0 = 120 + 20 * rnd(i), fall = i < 5 ? snap(i) : 0, wob = sin(u * 20 + i) * 2 * pull;
    g.beginPath(); g.moveTo(x0, y0);
    if (fall > 0) { const dx = 160 * fall, dy = 130 * fall * fall; g.quadraticCurveTo(x0 + 220, y0 - 30 * pull, x0 + 260 + dx * 0.4, y0 + dy); g.globalAlpha = 1 - 0.8 * fall; }
    else g.bezierCurveTo(x0 + 300, y0 - 10 * pull + wob, bx - 300, by + (y0 - by) * 0.3, bx, by + (y0 - by) * 0.12);
    g.lineWidth = 11; g.strokeStyle = '#8A3B1E'; g.lineCap = 'round'; g.stroke(); g.globalAlpha = 1;
    if (i < 5 && fall > 0.6) { g.fillStyle = '#F6D3BC'; ell(g, x0 + 6, y0, 12, 9); g.fill(); }   // a bare dot where it came out
  }
  ell(g, bx, by, 60, 120); g.fillStyle = '#E8503A'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  // small stress ticks at the hairline
  g.strokeStyle = '#FFD23A'; g.lineWidth = 8; g.lineCap = 'round';
  for (let i = 0; i < 4; i++) { const a = 0.3 * sin(u * 14 + i); g.beginPath(); g.moveTo(180 + 10 * a, 560 + i * 60); g.lineTo(230 + 10 * a, 540 + i * 60); g.stroke(); }
  g.restore();
}
