// kit/lib/boards206p.js (U1 pilot, 2026-12-17): s206's boards + the NEW gag ending (creator 12-17 #7: compare to things everyone knows, not a water tower).
//   poolBoard  the gag "This guy tried to turn his into a swimming pool": a sunny backyard swimming pool SHAPED like a bladder (the balloon outline from the
//              board earlier), turquoise water, tiles, a diving board, a lifeguard chair, an inflatable flamingo, two swimmers, and HIM (bald, beard, glasses,
//              lime tee) on a ring float in the middle, nervous grin. The pool sign says HIS BLADDER (fitText: it fits its sign by construction).
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
export * from './boards206.js';
const { sin, cos, max, min, PI } = Math;

function face(g, x, y, r, u) {   // his look (guyD): bald, beard, glasses, a nervous grin
  g.fillStyle = INK; g.beginPath(); g.ellipse(x, y, r * 0.95, r * 1.05, 0, 0, 7); g.fill();
  g.fillStyle = '#EDBA94'; g.beginPath(); g.ellipse(x, y, r * 0.88, r * 0.98, 0, 0, 7); g.fill();
  g.fillStyle = '#6A4327'; g.beginPath(); g.moveTo(x - r * 0.84, y + 6); g.quadraticCurveTo(x - r * 0.6, y + r * 1.1, x, y + r * 1.08); g.quadraticCurveTo(x + r * 0.6, y + r * 1.1, x + r * 0.84, y + 6); g.quadraticCurveTo(x + r * 0.45, y + r * 0.42, x, y + r * 0.42); g.quadraticCurveTo(x - r * 0.45, y + r * 0.42, x - r * 0.84, y + 6); g.fill();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(x, y + r * 0.5, r * 0.38, r * 0.15, 0, 0, PI); g.fill(); g.strokeStyle = INK; g.lineWidth = r * 0.045; g.stroke();
  for (const d of [-1, 1]) { g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(x + d * r * 0.36, y - r * 0.14, r * 0.22, 0, 7); g.fill(); g.strokeStyle = '#2A2A30'; g.lineWidth = r * 0.065; g.stroke();
    g.fillStyle = INK; g.beginPath(); g.arc(x + d * r * 0.36 + r * 0.05 * sin(u * 3), y - r * 0.11, r * 0.085, 0, 7); g.fill(); }
  g.strokeStyle = '#2A2A30'; g.lineWidth = r * 0.06; g.beginPath(); g.moveTo(x - r * 0.14, y - r * 0.16); g.lineTo(x + r * 0.14, y - r * 0.16); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(x - r * 0.35, y - r * 0.6, r * 0.22, r * 0.12, -0.5, 0, 7); g.fill();
}
const bladderPath = (g, cx, cy, R) => { g.beginPath(); g.moveTo(cx, cy - R * 1.02); g.bezierCurveTo(cx + R * 1.15, cy - R * 1.0, cx + R * 1.12, cy + R * 0.62, cx + R * 0.2, cy + R * 0.92);
  g.quadraticCurveTo(cx, cy + R * 1.18, cx - R * 0.2, cy + R * 0.92); g.bezierCurveTo(cx - R * 1.12, cy + R * 0.62, cx - R * 1.15, cy - R * 1.0, cx, cy - R * 1.02); g.closePath(); };

export function poolBoard(g, u, o = {}) { const k = ss(u / 0.45);
  // a sunny backyard: sky, a fence, hedges, the lawn
  g.fillStyle = lin(g, 0, 0, 0, 700, [[0, '#3A8AF0'], [1, '#9AD8FF']]); g.fillRect(0, 0, 1080, 1920); glow(g, 880, 160, 380, 'rgba(255,240,180,0.95)', 0.9);
  g.fillStyle = '#FFF4C0'; g.beginPath(); g.arc(880, 160, 70, 0, 7); g.fill();
  for (let i = 0; i < 3; i++) { g.fillStyle = 'rgba(255,255,255,0.8)'; const x = fr(u * 0.03 + rnd(i + 3)) * 1300 - 120, y = 120 + i * 120; g.beginPath(); g.ellipse(x, y, 120, 30, 0, 0, 7); g.ellipse(x + 70, y - 18, 80, 30, 0, 0, 7); g.fill(); }
  g.fillStyle = '#C88A52'; g.fillRect(0, 430, 1080, 170); g.fillStyle = INK; for (let x = 0; x < 1080; x += 54) g.fillRect(x, 430, 6, 170); g.fillStyle = shade('#C88A52', 0.15); g.fillRect(0, 430, 1080, 14);
  g.fillStyle = '#2E9A48'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(i * 130 + 30, 600, 90 + 20 * rnd(i), PI, 0); g.fill(); }
  g.fillStyle = lin(g, 0, 600, 0, 1920, [[0, '#4ABA4A'], [1, '#2E8A36']]); g.fillRect(0, 600, 1080, 1320);
  // the pool: a bladder-shaped basin with a tile rim, turquoise water, caustic ripples
  const cx = 540, cy = 1130, R = 430 * (0.92 + 0.08 * k);
  g.save(); g.translate(0, 18); bladderPath(g, cx, cy, R * 1.1); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fill(); g.restore();
  bladderPath(g, cx, cy, R * 1.1); g.fillStyle = '#F4F0E6'; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  for (let a = 0; a < 48; a++) { const t = a / 48 * PI * 2; g.strokeStyle = 'rgba(90,120,140,0.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx + cos(t) * R * 0.98, cy + sin(t) * R * 0.98); g.lineTo(cx + cos(t) * R * 1.12, cy + sin(t) * R * 1.12); g.stroke(); }
  g.save(); bladderPath(g, cx, cy, R * 0.96); g.clip(); g.fillStyle = lin(g, 0, cy - R, 0, cy + R, [[0, '#4FE0F0'], [1, '#1AA0D8']]); g.fillRect(0, 0, 1080, 1920);
  g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 5; for (let i = 0; i < 14; i++) { const y = cy - R + i * 70, ph = u * 2.2 + i; g.beginPath(); for (let x = cx - R * 1.2; x < cx + R * 1.2; x += 30) g.lineTo(x, y + 10 * sin(x * 0.02 + ph)); g.stroke(); }
  g.restore(); bladderPath(g, cx, cy, R * 0.96); g.lineWidth = 8; g.strokeStyle = '#0E6A9A'; g.stroke();
  // a diving board (left top), a lifeguard chair (right), an inflatable flamingo, two little swimmers
  g.fillStyle = INK; g.beginPath(); g.roundRect(cx - R * 0.95, cy - R * 0.95, 70, 280, 12); g.fill(); g.fillStyle = '#F2F2F2'; g.beginPath(); g.roundRect(cx - R * 0.95 + 8, cy - R * 0.95 + 8, 54, 264, 8); g.fill();
  g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(cx + R * 0.95, cy - R * 0.3); g.lineTo(cx + R * 1.05, cy - R * 0.75); g.moveTo(cx + R * 0.75, cy - R * 0.3); g.lineTo(cx + R * 0.85, cy - R * 0.75); g.stroke();
  g.fillStyle = '#E8302A'; g.beginPath(); g.roundRect(cx + R * 0.78, cy - R * 0.92, 130, 60, 12); g.fill(); g.lineWidth = 6; g.stroke();
  const fl = [cx + R * 0.45, cy + R * 0.35 + 8 * sin(u * 2.4)]; g.fillStyle = '#FF7AB0'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(fl[0], fl[1], 70, 34, 0, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(fl[0] + 50, fl[1] - 10); g.quadraticCurveTo(fl[0] + 90, fl[1] - 110, fl[0] + 50, fl[1] - 130); g.lineWidth = 20; g.strokeStyle = INK; g.stroke(); g.lineWidth = 12; g.strokeStyle = '#FF7AB0'; g.stroke();
  for (const [x, y, c] of [[cx - R * 0.45, cy + R * 0.45, '#F2C230'], [cx - R * 0.15, cy - R * 0.55, '#8A4AD0']]) { const yy = y + 6 * sin(u * 3 + x); g.fillStyle = INK; g.beginPath(); g.arc(x, yy, 30, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(x, yy, 24, 0, 7); g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 4; g.beginPath(); g.ellipse(x, yy + 22, 52, 12, 0, 0, 7); g.stroke(); }
  // HIM on a ring float in the middle (bobbing), lime tee
  const hx = cx + 20 * sin(u * 1.3), hy = cy + 40 + 10 * sin(u * 2.2);
  g.fillStyle = INK; g.beginPath(); g.ellipse(hx, hy + 60, 175, 70, 0, 0, 7); g.fill(); g.fillStyle = '#FF6A3A'; g.beginPath(); g.ellipse(hx, hy + 60, 165, 62, 0, 0, 7); g.fill();
  g.fillStyle = '#FFFFFF'; for (const a of [0.4, 1.9, 3.4, 4.9]) { g.save(); g.beginPath(); g.ellipse(hx, hy + 60, 165, 62, 0, 0, 7); g.clip(); g.beginPath(); g.moveTo(hx, hy + 60); g.arc(hx, hy + 60, 200, a, a + 0.45); g.fill(); g.restore(); }
  g.fillStyle = INK; g.beginPath(); g.ellipse(hx, hy + 60, 100, 34, 0, 0, 7); g.fill(); g.fillStyle = '#2A9AD0'; g.beginPath(); g.ellipse(hx, hy + 62, 92, 28, 0, 0, 7); g.fill();
  g.fillStyle = INK; g.beginPath(); g.roundRect(hx - 92, hy - 40, 184, 120, 40); g.fill(); g.fillStyle = '#6CC24A'; g.beginPath(); g.roundRect(hx - 84, hy - 32, 168, 104, 34); g.fill();
  for (const d of [-1, 1]) { g.strokeStyle = INK; g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); g.moveTo(hx + d * 80, hy - 10); g.lineTo(hx + d * 150, hy - 70 - 20 * sin(u * 4 + d)); g.stroke(); g.strokeStyle = '#EDBA94'; g.lineWidth = 24; g.stroke(); }
  face(g, hx, hy - 120, 92, u);
  // the pool sign: HIS BLADDER (fits its sign), pops in
  g.save(); g.globalAlpha = k; g.translate(540, 1720); g.scale(0.85 + 0.15 * k, 0.85 + 0.15 * k); g.rotate(-0.03);
  g.fillStyle = INK; g.beginPath(); g.roundRect(-330, -95, 660, 190, 30); g.fill(); g.fillStyle = '#FFE14A'; g.beginPath(); g.roundRect(-318, -83, 636, 166, 24); g.fill();
  fitText(g, 'HIS BLADDER', 0, 4, 580, 130, { col: '#120e18' }); g.restore();
  grain(g, u); vig(g, 0.25); }
