// kit/lib/boards323.js (W7u 12-20): s323 "What If You Opened a Bag With Your Teeth". 2 boards + 5 held props. Boards 1080x1920, u = seconds since the board started.
// Cartoon level: NO gore, NO faces on objects (a tooth is just a tooth), no text, no flashing (steady alpha, soft motion).
// Facts (v3\s323-tore-a-bag-with-his-teeth\facts.md): biting a hard/foil package can crack a tooth; a deep crack can need a root canal + a crown.
//   crackBoard323  a big front tooth (+ two neighbours): the crack draws on top-down, a small chip drops off, soft spark lines
//   toothBoard323  a tooth cutaway: the crack runs from the top down to the root; then the root canal (pulp filled tan) and a gold crown slides on
// Props (art along x, base at -x, tip at +x; rot -PI/2 points the tip up): bag323 (a snack bag, torn jagged top), tooth323 (a white tooth chip), tissue323 (a tissue with a red spot),
//   crown323 (a gold crown), scissors323 (orange-handle scissors)
import { INK, ss, lerp, grain, vig, rad, lin, rnd } from './boards.js';
import { addProp } from './acts.js';
const { sin, cos, PI, max, min } = Math;
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const stroke = (g, w = 12, c = INK) => { g.lineWidth = w; g.strokeStyle = c; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); };

// ---------- props ----------
addProp('bag323', 7.5, 'h', { rot: -PI / 2, use: [0, -2.4], band: 2, draw(g) {   // a snack bag: orange foil, crimped base (-x), a jagged torn top (+x), a yellow stripe
  g.rotate(-PI / 2); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.34;
  g.beginPath(); g.moveTo(-5.2, -2.6); for (let i = 0; i <= 5; i++) g.lineTo(-5.2 + i * 0.34, (i % 2 ? -2.2 : -2.9)); g.lineTo(-3.4, -2.2);
  g.lineTo(3.6, -2.5); g.lineTo(4.4, -1.4); g.lineTo(3.7, -0.7); g.lineTo(4.6, 0.2); g.lineTo(3.8, 0.9); g.lineTo(4.5, 1.7); g.lineTo(3.6, 2.5); g.lineTo(-3.4, 2.2);
  for (let i = 5; i >= 0; i--) g.lineTo(-5.2 + i * 0.34, (i % 2 ? 2.2 : 2.9)); g.closePath();
  g.fillStyle = '#F2812C'; g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(-3.2, -2.0, 6.2, 0.8);
  g.strokeStyle = '#FFD23A'; g.lineWidth = 0.7; g.beginPath(); g.moveTo(-3.0, 0.5); for (let i = 1; i <= 5; i++) g.lineTo(-3.0 + i * 1.3, 0.5 + (i % 2 ? -0.7 : 0.7)); g.stroke(); } });
addProp('tooth323', 8.0, 'h', { rot: -PI / 2, use: [0, 0], band: 2, draw(g) {   // a white, chipped piece of tooth (a small rounded wedge with a jagged break edge)
  g.lineJoin = 'round'; g.lineWidth = 0.4; g.strokeStyle = INK;
  g.beginPath(); g.moveTo(-3.2, -2.2); g.quadraticCurveTo(0, -3.8, 3.2, -2.0); g.lineTo(2.4, 0.2); g.lineTo(3.0, 1.2); g.lineTo(1.0, 2.8); g.lineTo(0.2, 1.4); g.lineTo(-1.4, 3.0); g.lineTo(-2.6, 0.4); g.closePath();
  g.fillStyle = '#FFFDF4'; g.fill(); g.stroke(); g.strokeStyle = 'rgba(160,170,190,0.7)'; g.lineWidth = 0.22; g.beginPath(); g.moveTo(-2.0, -1.6); g.quadraticCurveTo(0, -2.6, 2.0, -1.5); g.stroke(); } });
addProp('tissue323', 6.0, 'h', { rot: -PI / 2, use: [0, -1.2], band: 2, draw(g) {   // a white tissue wad with a small red spot
  g.rotate(-PI / 2); g.lineJoin = 'round'; g.lineWidth = 0.3; g.strokeStyle = INK;
  g.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2, r = 2.2 + 0.35 * sin(i * 2.7); g.lineTo(cos(a) * r - 0.4, sin(a) * r * 0.82); } g.closePath(); g.fillStyle = '#FFFFFF'; g.fill(); g.stroke();
  g.fillStyle = '#D93A3A'; ell(g, 1.1, -0.2, 0.75, 0.55, 0.4); g.fill(); g.fillStyle = '#B72B35'; ell(g, 1.3, -0.1, 0.38, 0.28, 0.4); g.fill();
  g.strokeStyle = 'rgba(140,150,180,0.6)'; g.lineWidth = 0.18; g.beginPath(); g.moveTo(-1.2, -0.8); g.lineTo(0.2, 0.3); g.stroke(); } });
addProp('crown323', 8.0, 'h', { rot: -PI / 2, use: [0, 0], band: 2, draw(g) {   // a gold tooth crown: a cap with a wavy chewing edge and a shine
  g.lineJoin = 'round'; g.lineWidth = 0.4; g.strokeStyle = INK;
  g.beginPath(); g.moveTo(-3.4, 2.4); g.quadraticCurveTo(-3.9, -1.6, -2.6, -2.6); g.quadraticCurveTo(0, -3.6, 2.6, -2.6); g.quadraticCurveTo(3.9, -1.6, 3.4, 2.4);
  g.quadraticCurveTo(2.3, 1.2, 1.2, 2.4); g.quadraticCurveTo(0, 1.2, -1.2, 2.4); g.quadraticCurveTo(-2.3, 1.2, -3.4, 2.4); g.closePath();
  g.fillStyle = '#F2B83A'; g.fill(); g.stroke(); g.fillStyle = 'rgba(255,246,200,0.8)'; ell(g, -1.6, -1.2, 0.6, 1.3, 0.5); g.fill(); } });
addProp('scissors323', 14.0, 'h', { rot: -PI / 2, use: [-0.6, 0], band: 2, draw(g) {   // two orange handle rings (base, -x) + two silver blades (tip, +x)
  g.rotate(-PI / 2); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.32;
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(-0.2, 0); g.lineTo(3.7, s * 0.7); g.lineTo(3.9, s * 0.25); g.lineTo(0.2, -s * 0.1); g.closePath(); g.fillStyle = '#E3E9EF'; g.fill(); g.stroke(); }
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(-2.5, s * 1.15, 1.35, 0.95, s * 0.35, 0, 7); g.fillStyle = '#F2812C'; g.fill(); g.stroke(); g.beginPath(); g.ellipse(-2.5, s * 1.15, 0.72, 0.45, s * 0.35, 0, 7); g.fillStyle = '#FFF4E4'; g.fill(); g.stroke(); }
  g.beginPath(); g.arc(0, 0, 0.32, 0, 7); g.fillStyle = '#7A8896'; g.fill(); g.stroke(); } });

// ---------- a front tooth outline (x, y = centre, w x h), pointing down (the chewing edge at the bottom) ----------
function toothPath(g, x, y, w, h) {
  g.beginPath(); g.moveTo(x - w / 2, y - h * 0.38); g.quadraticCurveTo(x - w * 0.52, y - h * 0.5, x - w * 0.2, y - h * 0.5); g.lineTo(x + w * 0.2, y - h * 0.5); g.quadraticCurveTo(x + w * 0.52, y - h * 0.5, x + w / 2, y - h * 0.38);
  g.quadraticCurveTo(x + w * 0.56, y + h * 0.1, x + w * 0.42, y + h * 0.5); g.quadraticCurveTo(x, y + h * 0.56, x - w * 0.42, y + h * 0.5); g.quadraticCurveTo(x - w * 0.56, y + h * 0.1, x - w / 2, y - h * 0.38); g.closePath();
}
function drawTooth(g, x, y, w, h, shadeA = 0) {
  toothPath(g, x, y, w, h); g.fillStyle = rad(g, x - w * 0.15, y - h * 0.2, w * 0.1, w * 0.9, [[0, '#FFFFFF'], [0.7, '#F1EEE2'], [1, '#D7D2C2']]); g.fill(); stroke(g, 14);
  g.fillStyle = 'rgba(255,255,255,0.7)'; ell(g, x - w * 0.22, y - h * 0.18, w * 0.07, h * 0.2, 0.1); g.fill();
}

// ---------- board 1: the crack. A big front tooth between two neighbours; the crack draws on, a chip drops off, soft sparks ----------
export function crackBoard323(g, u) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#7A2E3A'], [1, '#2A1330']]); g.fillRect(0, 0, 1080, 1920);
  const zoom = 1 + 0.05 * ss(u / 1.8); g.save(); g.translate(540, 960); g.scale(zoom, zoom); g.translate(-540, -960);
  // gum band behind the teeth
  g.beginPath(); g.moveTo(-40, 520); g.quadraticCurveTo(540, 300, 1120, 520); g.lineTo(1120, 760); g.quadraticCurveTo(540, 600, -40, 760); g.closePath(); g.fillStyle = '#D6606E'; g.fill(); stroke(g, 14);
  drawTooth(g, 190, 1010, 330, 640); drawTooth(g, 890, 1010, 330, 640);
  // the big front tooth
  const sh = sin(u * 38) * 6 * (1 - ss((u - 0.3) / 0.15)) * ss(u / 0.05);   // one short, small shake as it cracks
  g.save(); g.translate(sh, 0); drawTooth(g, 540, 1030, 420, 800);
  // the crack draws on (top -> down), a zig-zag
  const K = [[560, 650], [510, 760], [585, 850], [500, 960], [575, 1070], [505, 1180], [560, 1290]], dr = ss((u - 0.1) / 0.7), n = K.length - 1;
  for (const [w, c] of [[30, INK], [14, '#3A2A2A']]) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); const m = Math.floor(dr * n); K.slice(0, m + 1).forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); if (m < n) { const a = K[m], b = K[m + 1], f = dr * n - m; g.lineTo(lerp(a[0], b[0], f), lerp(a[1], b[1], f)); } g.stroke(); }
  g.restore();
  // a chip drops off the bottom-left of the big tooth
  const d = ss((u - 0.75) / 1.0); g.save(); g.translate(-30 - 50 * d, 1380 + 300 * d * d); g.rotate(-0.5 - 1.6 * d); g.globalAlpha = 1 - 0.7 * ss((u - 1.6) / 0.6); g.beginPath(); g.moveTo(-60, -50); g.lineTo(60, -70); g.lineTo(90, 20); g.lineTo(20, 80); g.lineTo(-30, 40); g.closePath(); g.fillStyle = '#FFFDF4'; g.fill(); stroke(g, 10); g.restore();
  // soft spark lines around the crack (steady, they grow and stay)
  const sp = ss((u - 0.35) / 0.4); g.lineCap = 'round'; g.strokeStyle = '#FFE066'; g.lineWidth = 16;
  for (let i = 0; i < 9; i++) { const a = -PI * 0.5 + (i - 4) * 0.42, r0 = 330 + 20 * (i % 2), r1 = r0 + 90 * sp; const cx = 540, cy = 940; g.globalAlpha = 0.9 * sp; g.beginPath(); g.moveTo(cx + cos(a) * r0 * 1.15, cy + sin(a) * r0 * 1.5); g.lineTo(cx + cos(a) * r1 * 1.15, cy + sin(a) * r1 * 1.5); g.stroke(); }
  g.globalAlpha = 1; g.restore();
  vig(g, 0.35, 520, 1300); grain(g, u);
}

// ---------- board 2: a tooth cutaway: the crack runs to the root, the root canal fills the pulp, a gold crown slides on ----------
export function toothBoard323(g, u) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A5B8C'], [1, '#10284E']]); g.fillRect(0, 0, 1080, 1920);
  const zoom = 1 + 0.04 * ss(u / 2.2); g.save(); g.translate(540, 960); g.scale(zoom, zoom); g.translate(-540, -960);
  // gum with the root inside
  g.beginPath(); g.moveTo(-40, 1000); g.lineTo(1120, 1000); g.lineTo(1120, 1900); g.lineTo(-40, 1900); g.closePath(); g.fillStyle = '#D6606E'; g.fill();
  g.beginPath(); g.moveTo(-40, 1000); g.lineTo(1120, 1000); g.lineTo(1120, 1900); g.lineTo(-40, 1900); g.closePath(); stroke(g, 14);
  // the root (two prongs) + crown body
  g.beginPath(); g.moveTo(330, 1000); g.lineTo(330, 1000); g.quadraticCurveTo(360, 1500, 440, 1800); g.quadraticCurveTo(500, 1860, 520, 1760); g.quadraticCurveTo(540, 1560, 540, 1480);
  g.quadraticCurveTo(540, 1560, 560, 1760); g.quadraticCurveTo(580, 1860, 640, 1800); g.quadraticCurveTo(720, 1500, 750, 1000); g.closePath(); g.fillStyle = '#E6D2A0'; g.fill(); stroke(g, 14);
  // enamel crown
  const cy = 1000, crownPath = () => { g.beginPath(); g.moveTo(280, cy); g.quadraticCurveTo(250, 560, 360, 470); g.lineTo(720, 470); g.quadraticCurveTo(830, 560, 800, cy); g.closePath(); };
  crownPath(); g.fillStyle = rad(g, 480, 700, 40, 520, [[0, '#FFFFFF'], [0.8, '#F1EEE2'], [1, '#D7D2C2']]); g.fill(); stroke(g, 14);
  // dentin (inner) + the red pulp / nerve canal (until the root canal replaces it)
  g.save(); crownPath(); g.clip(); g.fillStyle = '#EBD9A8'; ell(g, 540, 820, 190, 300); g.fill(); g.restore();
  const fill = ss((u - 1.2) / 0.5);
  g.beginPath(); g.moveTo(480, 700); g.quadraticCurveTo(540, 640, 600, 700); g.lineTo(580, 1000); g.quadraticCurveTo(560, 1480, 540, 1700); g.quadraticCurveTo(520, 1480, 500, 1000); g.closePath();
  g.fillStyle = fill > 0.5 ? '#C9A064' : '#D6404C'; g.fill(); stroke(g, 8);
  if (fill > 0 && fill <= 0.5) { g.globalAlpha = fill * 2; g.fillStyle = '#C9A064'; g.fill(); g.globalAlpha = 1; }
  // the crack runs from the top of the tooth down to the root, then stays
  const P = [[560, 470], [505, 580], [580, 690], [510, 800], [570, 920], [520, 1040], [560, 1200], [530, 1380], [545, 1560]], dr = ss((u - 0.1) / 1.0), n = P.length - 1;
  if (fill < 0.5) for (const [w, c] of [[24, INK], [10, '#3A2A2A']]) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); const m = Math.floor(dr * n); P.slice(0, m + 1).forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); if (m < n) { const a = P[m], b = P[m + 1], f = dr * n - m; g.lineTo(lerp(a[0], b[0], f), lerp(a[1], b[1], f)); } g.stroke(); }
  // the gold crown slides down onto the top
  const cr = ss((u - 1.6) / 0.5); if (cr > 0) { const dy = -420 * (1 - cr); g.save(); g.translate(540, 560 + dy); g.scale(1.0, 1.0); g.lineJoin = 'round';
    g.beginPath(); g.moveTo(-290, 440); g.quadraticCurveTo(-330, 60, -220, -80); g.quadraticCurveTo(0, -150, 220, -80); g.quadraticCurveTo(330, 60, 290, 440);
    g.quadraticCurveTo(190, 340, 100, 440); g.quadraticCurveTo(0, 340, -100, 440); g.quadraticCurveTo(-190, 340, -290, 440); g.closePath();
    g.fillStyle = lin(g, -300, 0, 300, 0, [[0, '#E8A92A'], [0.4, '#FFE27A'], [1, '#D9961E']]); g.fill(); stroke(g, 14); g.fillStyle = 'rgba(255,250,215,0.75)'; ell(g, -150, 120, 36, 120, 0.2); g.fill(); g.restore(); }
  g.restore();
  vig(g, 0.35, 520, 1300); grain(g, u);
}
