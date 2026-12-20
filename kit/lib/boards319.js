// kit/lib/boards319.js (W7u 12-20): s319 "What If You Got So Stressed Your Hair Fell Out". 1 board + 2 held props + 1 overlay. Boards 1080x1920, u = seconds since the board started.
// Cartoon level, NO faces on objects, no text, no flashing (steady alpha, soft motion).
// Facts (v3\s319-got-stressed-hair-fell-out\facts.md): stress can push many hairs into rest mode at once; they shed 2-3 months later (telogen effluvium), usually temporary, the hair grows back.
//   hairBoard319  a scalp with a row of strands: all of them let go together and fall (1st half), then short new strands sprout and grow (2nd half)
// Props (art along x, base at -x, tip at +x; rot -PI/2 points the tip up): hair319 (a dark clump of hair), brush319 (a hairbrush with dark hair stuck in the bristles)
// Overlay (plate px, via X.tops): clumpFx319 (a dark clump of hair on the shower floor at the drain)
import { INK, ss, lerp, grain, vig, rad, lin, rnd } from './boards.js';
import { addProp } from './acts.js';
const { sin, cos, PI, max, min } = Math;
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const HAIR = '#2A1A12';

// ---------- props ----------
addProp('hair319', 4.0, 'h', { rot: -PI / 2, use: [0, 0], band: 2, draw(g) {   // a dark clump of curly hair (upright art)
  g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.34; g.fillStyle = HAIR;
  g.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2, r = 2.6 + 0.7 * sin(i * 2.3 + 1); g.lineTo(cos(a) * r, sin(a) * r * 0.8); } g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = HAIR; g.lineWidth = 0.28; for (let i = 0; i < 7; i++) { const a = -1 + i * 0.5; g.beginPath(); g.moveTo(cos(a) * 2.2, sin(a) * 1.8); g.quadraticCurveTo(cos(a) * 3.8 + 0.4, sin(a) * 3.2 - 0.6, cos(a) * 4.4 - 0.5, sin(a) * 3.4 + 0.8); g.stroke(); } } });
addProp('brush319', 7.5, 'h', { rot: -PI / 2, use: [0, 0], band: 2, draw(g) {   // a hairbrush: a long orange handle, a round pad with dark bristles, a thick dark wad of hair caught in them (upright art)
  g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.34;
  g.beginPath(); g.roundRect(-0.9, -0.2, 1.8, 5.6, 0.8); g.fillStyle = '#F2812C'; g.fill(); g.stroke();
  g.beginPath(); g.ellipse(0, -2.2, 2.6, 2.9, 0, 0, 7); g.fillStyle = '#E8503A'; g.fill(); g.stroke();
  g.strokeStyle = '#1A1210'; g.lineWidth = 0.22; for (let i = -4; i <= 4; i++) { g.beginPath(); g.moveTo(i * 0.5, -4.8); g.lineTo(i * 0.5 + 0.1, -5.9); g.stroke(); }
  g.fillStyle = HAIR; g.strokeStyle = INK; g.lineWidth = 0.3; g.beginPath(); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, r = 2.1 + 0.5 * sin(i * 2.9); g.lineTo(cos(a) * r, -5.4 + sin(a) * r * 0.55); } g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = HAIR; g.lineWidth = 0.24; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-2 + i * 0.8, -5.4); g.quadraticCurveTo(-2.6 + i * 1.0, -7.2 - (i % 2) * 0.6, -1.6 + i * 0.7, -8.0); g.stroke(); } } });

// ---------- overlay: a hair clump at the shower drain (x, y = the spot on the floor, s = clump width in px) ----------
export function clumpFx319(g, x, y, s, k = 1, t = 0) {
  if (k <= 0) return; g.save(); g.globalAlpha = min(1, k);
  ell(g, x, y + 0.04 * s, 0.62 * s, 0.2 * s); g.fillStyle = '#9AA6B4'; g.fill(); g.lineWidth = 0.035 * s; g.strokeStyle = INK; g.stroke();   // the drain plate
  g.strokeStyle = '#5A6674'; g.lineWidth = 0.025 * s; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(x + i * 0.17 * s, y - 0.09 * s); g.lineTo(x + i * 0.17 * s, y + 0.17 * s); g.stroke(); }
  g.fillStyle = HAIR; g.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2, r = (0.5 + 0.1 * sin(i * 2.1 + 0.7)) * s; g.lineTo(x + cos(a) * r, y - 0.06 * s + sin(a) * r * 0.36); } g.closePath(); g.fill(); g.lineWidth = 0.03 * s; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = HAIR; g.lineWidth = 0.03 * s; g.lineCap = 'round'; for (let i = 0; i < 9; i++) { const a = -2.9 + i * 0.7; g.beginPath(); g.moveTo(x + cos(a) * 0.35 * s, y - 0.05 * s + sin(a) * 0.12 * s); g.quadraticCurveTo(x + cos(a) * 0.65 * s, y + sin(a) * 0.3 * s, x + cos(a) * 0.8 * s, y + 0.1 * s + sin(a) * 0.1 * s + 0.04 * s * sin(i)); g.stroke(); }
  g.restore();
}

// ---------- the board: the hair cycle ----------
export function hairBoard319(g, u) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2F7F86'], [1, '#12305A']]); g.fillRect(0, 0, 1080, 1920);
  const zoom = 1 + 0.04 * ss(u / 2.4); g.save(); g.translate(540, 960); g.scale(zoom, zoom); g.translate(-540, -960);
  // the scalp: a wide skin band across the top (the hero's skin, lit)
  g.beginPath(); g.moveTo(-40, 380); g.quadraticCurveTo(540, 300, 1120, 380); g.lineTo(1120, 640); g.quadraticCurveTo(540, 700, -40, 640); g.closePath();
  g.fillStyle = lin(g, 0, 380, 0, 680, [[0, '#9A6648'], [1, '#6E4430']]); g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke();
  // 11 strands: rest-mode (they hang, sway a little), then ALL let go together and fall; then short new ones sprout and grow
  const N = 11, drop = ss((u - 0.9) / 0.9), grow = ss((u - 1.7) / 0.7);
  for (let i = 0; i < N; i++) {
    const x = 90 + i * 90, base = 640 + 30 * sin(i * 0.9) * 0 + (i % 2) * 6, len = 760 + 120 * rnd(i + 2), sw = 14 * sin(u * 2.2 + i) * (1 - drop);
    // the old strand falls (everything together), fading near the bottom
    g.save(); g.lineCap = 'round'; g.strokeStyle = HAIR; g.lineWidth = 15;
    const dy = 1500 * drop * drop, a = 1 - 0.8 * ss((u - 1.4) / 0.5);
    if (a > 0.02) { g.globalAlpha = a; g.beginPath(); g.moveTo(x, base + dy); g.bezierCurveTo(x + sw, base + dy + len * 0.35, x - sw, base + dy + len * 0.7, x + 8 * sin(i + u * 3 * drop), base + dy + len); g.stroke(); }
    // a new, short strand sprouts at the root and grows
    if (grow > 0) { g.globalAlpha = 1; g.strokeStyle = '#3B2417'; g.lineWidth = 15; const nl = 330 * grow; g.beginPath(); g.moveTo(x, base); g.bezierCurveTo(x + 8, base + nl * 0.35, x - 8, base + nl * 0.7, x + 3, base + nl); g.stroke(); }
    g.restore();
  }
  // soft "rest" tint over the scalp while the strands are resting, easing to a fresh green dot per root at the end
  for (let i = 0; i < N; i++) { const x = 90 + i * 90; g.fillStyle = `rgba(120,230,150,${0.9 * ss((u - 1.9) / 0.4)})`; g.beginPath(); g.arc(x, 612, 9, 0, 7); g.fill(); }
  g.restore();
  vig(g, 0.35, 520, 1300); grain(g, u);
}
