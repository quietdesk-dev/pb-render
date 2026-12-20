// kit/lib/boards322.js (W7t 12-20): s322 "What If You Ignored a Blister". Boards 1080x1920, u = seconds since the board started. NO faces on objects (germs are plain blobs), no gore, same-skin redness only, no flashing.
// Facts (v3\s322-ignored-a-blister\facts.md): a broken blister lets germs into the skin; the skin infection (cellulitis) turns red, hot, swollen, spreads up the leg, can bring fever; treated with IV antibiotics.
//   skinBoard  a cross-section of skin layers, a small opening at the top, germs get in and a red zone spreads outward
// Props: shoes322 (a pair of orange sneakers), pin322 (a pin with a red head). Rings (art drawn inside a zoom circle): blisterRing, redRing, legRing. Overlay: ivFx (pole + bag + tube).
import { INK, cl, ss, lerp, grain, vig, rad, lin, rnd } from './boards.js';
import { fitText } from './short.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
export const SKIN1 = '#F6D3BC', SHOE = '#FF7A1A';

// ---------- one sneaker (side view, toe right), origin = centre ----------
function sneaker(g, ox = 0, oy = 0) {
  g.save(); g.translate(ox, oy); g.lineJoin = 'round'; g.lineCap = 'round'; g.lineWidth = 0.55; g.strokeStyle = INK;
  g.beginPath(); g.moveTo(-5.6, 2.4); g.lineTo(-5.6, -2.8); g.quadraticCurveTo(-3.2, -3.4, -1.6, -1.6); g.quadraticCurveTo(1.4, 0.2, 4.6, 0.8); g.quadraticCurveTo(6.2, 1.2, 6.2, 2.4); g.closePath();
  g.fillStyle = SHOE; g.fill(); g.stroke();
  g.beginPath(); g.roundRect(-5.8, 2.0, 12.2, 1.6, 0.7); g.fillStyle = '#F4F2EC'; g.fill(); g.stroke();
  g.strokeStyle = '#fff'; g.lineWidth = 0.4; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-1.4 + i * 1.5, -0.8 + i * 0.5); g.lineTo(-0.2 + i * 1.5, -0.3 + i * 0.5); g.stroke(); }
  g.restore();
}
addProp('shoes322', 13, 'w', { rot: -PI / 2, use: [0, 0], band: 2, draw(g) { sneaker(g, 0, -1.6); sneaker(g, 0.8, 2.6); } });
addProp('shoesK322', 8.2, 'w', { rot: -PI / 2, use: [0, 0], band: 2, draw(g) { sneaker(g, 0, -1.6); sneaker(g, 0.8, 2.6); } });   // the same pair for the little brother (the SCALE check measures in the holder's inches)
// ---------- the pin: a long silver pin with a big red head ----------
addProp('pin322', 6, 'h', { rot: -PI / 2, use: [0, 0.6], band: 1, draw(g) {
  g.lineCap = 'round'; g.lineWidth = 0.7; g.strokeStyle = INK; g.beginPath(); g.moveTo(0, -2); g.lineTo(0, 3.4); g.stroke();
  g.lineWidth = 0.38; g.strokeStyle = '#DCE2EA'; g.beginPath(); g.moveTo(0, -1.9); g.lineTo(0, 3.3); g.stroke();
  g.beginPath(); g.arc(0, -2.5, 1.0, 0, 7); g.fillStyle = '#E0202E'; g.fill(); g.lineWidth = 0.4; g.strokeStyle = INK; g.stroke(); } });

// ---------- ring art 1: a heel with a small blister that grows (and the sneaker edge rubbing it) ----------
export function blisterRing(g, r, t) {
  g.fillStyle = '#FFF4D6'; g.fillRect(-r, -r, 2 * r, 2 * r); const k = r / 100, grow = ss((t - 0.15) / 0.8);
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round'; g.translate(0, 6 * k);
  // the leg + heel (skin), the sneaker collar around it
  g.beginPath(); g.moveTo(-40 * k, -110 * k); g.lineTo(-48 * k, 20 * k); g.quadraticCurveTo(-60 * k, 70 * k, -10 * k, 78 * k); g.quadraticCurveTo(40 * k, 78 * k, 46 * k, 20 * k); g.lineTo(40 * k, -110 * k); g.closePath();
  g.fillStyle = SKIN1; g.fill(); g.lineWidth = 6 * k; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(-70 * k, 24 * k); g.quadraticCurveTo(0, 6 * k, 70 * k, 24 * k); g.lineTo(78 * k, 110 * k); g.lineTo(-78 * k, 110 * k); g.closePath(); g.fillStyle = SHOE; g.fill(); g.stroke();
  g.beginPath(); g.roundRect(-82 * k, 96 * k, 164 * k, 20 * k, 8 * k); g.fillStyle = '#F4F2EC'; g.fill(); g.stroke();
  // the blister: a clear raised bubble with a shine
  const br = (10 + 24 * grow) * k; g.beginPath(); g.ellipse(2 * k, -2 * k, br, br * 1.15, 0, 0, 7); g.fillStyle = 'rgba(255,238,225,0.95)'; g.fill(); g.lineWidth = 4 * k; g.strokeStyle = '#C97A68'; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.ellipse(-6 * k, -10 * k, br * 0.28, br * 0.4, -0.5, 0, 7); g.fill();
  g.restore();
}
// ---------- ring art 1b: the pin pops the blister (a pin comes in, the bubble flattens, a clear drop flies off) ----------
export function popRing(g, r, t) {
  g.fillStyle = '#FFF4D6'; g.fillRect(-r, -r, 2 * r, 2 * r); const k = r / 100, come = ss(t / 0.6), pop = ss((t - 0.55) / 0.2);
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round'; g.translate(0, 10 * k);
  g.beginPath(); g.ellipse(0, 20 * k, 110 * k, 80 * k, 0, 0, 7); g.fillStyle = SKIN1; g.fill(); g.lineWidth = 6 * k; g.strokeStyle = INK; g.stroke();
  const br = (34 - 16 * pop) * k; g.beginPath(); g.ellipse(0, 12 * k, br, br * (1.15 - 0.5 * pop), 0, 0, 7); g.fillStyle = 'rgba(255,238,225,0.95)'; g.fill(); g.lineWidth = 4 * k; g.strokeStyle = '#C97A68'; g.stroke();
  if (pop < 0.2) { g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.ellipse(-8 * k, 2 * k, br * 0.28, br * 0.4, -0.5, 0, 7); g.fill(); }
  if (pop > 0) for (let i = 0; i < 3; i++) { const a = -0.6 - i * 0.55, d = (20 + 46 * pop) * k; g.beginPath(); g.ellipse(cos(a) * d, 12 * k + sin(a) * d, 6 * k, 8 * k, a, 0, 7); g.fillStyle = 'rgba(190,230,255,0.9)'; g.fill(); g.lineWidth = 3 * k; g.strokeStyle = INK; g.stroke(); }
  const px = lerp(150, 14, come) * k, py = lerp(-130, -12, come) * k; g.save(); g.translate(px, py); g.rotate(-0.78); g.lineWidth = 12 * k; g.strokeStyle = INK; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -96 * k); g.stroke();
  g.lineWidth = 6 * k; g.strokeStyle = '#DCE2EA'; g.beginPath(); g.moveTo(0, -2 * k); g.lineTo(0, -94 * k); g.stroke(); g.beginPath(); g.arc(0, -108 * k, 17 * k, 0, 7); g.fillStyle = '#E0202E'; g.fill(); g.lineWidth = 5 * k; g.strokeStyle = INK; g.stroke(); g.restore();
  g.restore();
}
// ---------- ring art 2: the same heel, now red, hot and puffy (a same-skin flush, heat waves) ----------
export function redRing(g, r, t) {
  g.fillStyle = '#FFF4D6'; g.fillRect(-r, -r, 2 * r, 2 * r); const k = r / 100, puff = 1 + 0.05 * sin(t * 4), fl = ss((t - 0.05) / 0.5);
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round'; g.translate(0, 6 * k);
  g.beginPath(); g.moveTo(-40 * k, -110 * k); g.lineTo(-50 * k, 20 * k); g.quadraticCurveTo(-70 * k * puff, 72 * k, -10 * k, 80 * k * puff); g.quadraticCurveTo(48 * k * puff, 80 * k * puff, 52 * k, 20 * k); g.lineTo(40 * k, -110 * k); g.closePath();
  g.fillStyle = SKIN1; g.fill(); g.save(); g.clip(); const gr = g.createRadialGradient(0, 24 * k, 4 * k, 0, 24 * k, 95 * k); gr.addColorStop(0, `rgba(226,50,44,${0.95 * fl})`); gr.addColorStop(0.55, `rgba(236,90,70,${0.6 * fl})`); gr.addColorStop(1, 'rgba(240,120,100,0)'); g.fillStyle = gr; g.fillRect(-120 * k, -120 * k, 240 * k, 240 * k); g.restore();
  g.lineWidth = 6 * k; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(-76 * k, 30 * k); g.quadraticCurveTo(0, 12 * k, 76 * k, 30 * k); g.lineTo(80 * k, 112 * k); g.lineTo(-80 * k, 112 * k); g.closePath(); g.fillStyle = SHOE; g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(-16 * k, 22 * k, 11 * k, 6 * k, -0.4, 0, 7); g.fill();   // the shiny tight skin
  // heat waves rising off it
  g.strokeStyle = '#E8503A'; g.lineWidth = 6 * k; for (let i = 0; i < 3; i++) { const x0 = (-46 + i * 46) * k, a = sin(t * 7 + i * 1.7) * 6 * k; g.beginPath(); g.moveTo(x0 + a, -4 * k); g.quadraticCurveTo(x0 + 14 * k + a, -30 * k, x0 + a, -52 * k); g.quadraticCurveTo(x0 - 12 * k + a, -70 * k, x0 + a, -86 * k); g.stroke(); }
  g.restore();
}
// ---------- ring art 3: a bare leg, a red flush that creeps up from the ankle ----------
export function legRing(g, r, t) {
  g.fillStyle = '#FFF4D6'; g.fillRect(-r, -r, 2 * r, 2 * r); const k = r / 100, up = 0.8 * ss((t - 0.3) / 1.8);
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-34 * k, -125 * k); g.quadraticCurveTo(-46 * k, -30 * k, -30 * k, 55 * k); g.lineTo(-36 * k, 100 * k); g.lineTo(30 * k, 100 * k); g.lineTo(28 * k, 55 * k); g.quadraticCurveTo(46 * k, -30 * k, 38 * k, -125 * k); g.closePath();
  g.fillStyle = SKIN1; g.fill(); g.save(); g.clip();
  const top = 80 * k - up * 190 * k, gr = g.createLinearGradient(0, 90 * k, 0, top); gr.addColorStop(0, 'rgba(226,50,44,0.95)'); gr.addColorStop(0.8, 'rgba(236,90,70,0.6)'); gr.addColorStop(1, 'rgba(240,120,100,0)');
  g.fillStyle = gr; g.fillRect(-60 * k, top, 120 * k, 200 * k); g.restore();
  g.lineWidth = 6 * k; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.roundRect(-46 * k, 94 * k, 92 * k, 22 * k, 8 * k); g.fillStyle = SHOE; g.fill(); g.stroke();
  g.strokeStyle = INK; g.fillStyle = INK; g.lineWidth = 7 * k; const ay = top - 8 * k;   // an arrow tip marking how far it has crept
  g.beginPath(); g.moveTo(66 * k, ay + 26 * k); g.lineTo(66 * k, ay); g.stroke(); g.beginPath(); g.moveTo(52 * k, ay + 10 * k); g.lineTo(66 * k, ay - 8 * k); g.lineTo(80 * k, ay + 10 * k); g.closePath(); g.fill();
  g.restore();
}

// ---------- the IV set beside the bed: a pole, a bag on its hook, a tube that runs down to (tx, ty) ----------
export function ivFx(g, bx, by, r, tx, ty, t, k = 1) {
  if (k <= 0) return; g.save(); g.globalAlpha = k; const s = 1.15 * r / 180;
  g.strokeStyle = '#9AA4B4'; g.lineWidth = 0.07 * r; g.lineCap = 'round'; g.beginPath(); g.moveTo(bx + 0.5 * r, by - 1.5 * r); g.lineTo(bx + 0.5 * r, by + 5.5 * r); g.moveTo(bx + 0.5 * r, by - 0.1 * r); g.lineTo(bx, by - 0.1 * r); g.stroke();
  g.strokeStyle = 'rgba(210,240,255,0.95)'; g.lineWidth = 0.05 * r; g.beginPath(); g.moveTo(bx, by + 1.0 * r); g.quadraticCurveTo(bx - 0.3 * r, (by + ty) / 2, tx, ty); g.stroke();
  g.save(); g.translate(bx, by); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 5; g.fillStyle = 'rgba(210,240,255,0.88)'; rr(g, -60, 10, 120, 170, 22); g.fill(); g.stroke(); g.fillStyle = 'rgba(120,200,255,0.65)'; rr(g, -54, 70 + 8 * sin(t * 1.5), 108, 105 - 8 * sin(t * 1.5), 16); g.fill();
  g.fillStyle = '#FFFFFF'; rr(g, -36, 26, 72, 26, 6); g.fill(); g.fillStyle = '#2A4AC8'; g.fillRect(-26, 34, 52, 8); g.restore(); g.restore();
}

// ---------- board: skin cross-section, a small opening at the top, germs get in, a red zone spreads ----------
export function skinBoard(g, u) {
  g.fillStyle = rad(g, 540, 960, 80, 1350, [[0, '#2B6A8F'], [0.6, '#16345A'], [1, '#08142B']]); g.fillRect(0, 0, 1080, 1920);
  const top = 640, spread = ss((u - 0.7) / 1.4), drop = ss((u - 0.1) / 0.8);
  // the layers: outer skin, inner skin, fat (flat bands, same-skin family)
  const bands = [[top, 130, '#F6D3BC'], [top + 130, 330, '#E9A98F'], [top + 460, 330, '#F2D77A']];
  for (const [y, h, c] of bands) { g.fillStyle = c; g.fillRect(40, y, 1000, h); g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(40, y, 1000, h); }
  // a small opening in the top layer (where the blister was)
  g.fillStyle = '#16345A'; g.beginPath(); g.moveTo(480, top - 4); g.lineTo(540, top + 78); g.lineTo(600, top - 4); g.closePath(); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  // the red zone spreading outward and down
  g.save(); g.beginPath(); g.rect(40, top, 1000, 790); g.clip(); const R = 60 + 430 * spread, gr = g.createRadialGradient(540, top + 80, 10, 540, top + 80, R); gr.addColorStop(0, 'rgba(226,40,40,0.92)'); gr.addColorStop(0.7, 'rgba(236,80,70,0.62)'); gr.addColorStop(1, 'rgba(240,120,110,0)');
  g.fillStyle = gr; g.fillRect(40, top, 1000, 790); g.restore();
  // germs: plain green blobs (no faces) dropping in through the opening, then multiplying
  const gm = [[540, 0], [500, 1], [585, 2], [540, 3], [520, 4], [565, 5]];
  gm.forEach(([x, i]) => { const d = ss((u - 0.1 - i * 0.08) / 0.7); const y = lerp(top - 300, top + 60 + i * 20, d), sp = ss((u - 0.8) / 1.2); const xx = x + (rnd(i) - 0.5) * 380 * sp, yy = y + sp * (60 + 170 * rnd(i + 9));
    g.beginPath(); g.ellipse(xx, yy, 24 - 4 * sp, 20 - 3 * sp, 0.5 * i, 0, 7); g.fillStyle = '#4CCB5A'; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); });
  if (spread > 0.3) for (let i = 0; i < 8; i++) { const a = rnd(i + 40) * 6.28, d = (80 + 330 * spread * rnd(i + 70)); const xx = 540 + cos(a) * d * 1.2, yy = top + 140 + abs0(sin(a)) * d * 0.9; g.beginPath(); g.ellipse(xx, yy, 18, 15, a, 0, 7); g.fillStyle = '#4CCB5A'; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }
  fitText(g, 'GERMS GET IN', 540, 330, 900, 120, { col: '#FFFFFF', stroke: [INK, 10] });
  const t = ss((u - 1.2) / 0.35); if (t > 0) { g.save(); g.translate(540, 500); g.scale(0.85 + 0.15 * t, 0.85 + 0.15 * t); g.globalAlpha = t; rr(g, -380, -90, 760, 180, 40); g.fillStyle = '#FFD23A'; g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke(); fitText(g, 'THEN IT SPREADS', 0, 4, 700, 130, { col: INK }); g.restore(); }
  vig(g, 0.3, 520, 1300); grain(g, u);
}
const abs0 = (x) => (x < 0 ? -x : x);

// ---------- ring art 4: the new orange sneakers, big (the punchline object) ----------
export function shoeRing(g, r, t) {
  g.fillStyle = '#FFF4D6'; g.fillRect(-r, -r, 2 * r, 2 * r); const k = r / 9, b = 1 + 0.04 * sin(t * 5);
  g.save(); g.scale(k * b, k * b); sneaker(g, 0, -3.2); sneaker(g, 0.9, 3.4); g.restore();
}
