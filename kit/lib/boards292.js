// kit/lib/boards292.js (W6t 12-20): s292 "What If You Worked Out While Sick". Boards 1080x1920, u = s since the board started. No faces on objects, no gore.
//   virusBoard  virus balls (spiky, no faces) travel to a cartoon heart and cling to it; the heart muscle swells (the outline puffs out)
//   ecgBoard    a heart monitor: a green line scrolls; o.irr = jumpy and uneven, otherwise a fast regular race; the beats-per-minute number climbs
import { INK, cl, ss, lerp, grain, vig, rad } from './boards.js';
const { sin, cos, max, min, PI, abs, floor } = Math;
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const bg = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1300, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };
function heartPath(g, cx, cy, s) { g.beginPath(); g.moveTo(cx, cy - 0.35 * s); g.bezierCurveTo(cx, cy - 0.95 * s, cx - s, cy - 0.95 * s, cx - s, cy - 0.2 * s); g.bezierCurveTo(cx - s, cy + 0.4 * s, cx - 0.3 * s, cy + 0.72 * s, cx, cy + 1.05 * s); g.bezierCurveTo(cx + 0.3 * s, cy + 0.72 * s, cx + s, cy + 0.4 * s, cx + s, cy - 0.2 * s); g.bezierCurveTo(cx + s, cy - 0.95 * s, cx, cy - 0.95 * s, cx, cy - 0.35 * s); g.closePath(); }
function virus(g, x, y, r, u, k = 0) { g.save(); g.translate(x, y); g.rotate(u * 1.2 + k); g.lineJoin = 'round'; g.lineCap = 'round';
  for (let i = 0; i < 10; i++) { const a = i * PI / 5; g.strokeStyle = INK; g.lineWidth = r * 0.3; g.beginPath(); g.moveTo(cos(a) * r * 0.9, sin(a) * r * 0.9); g.lineTo(cos(a) * r * 1.4, sin(a) * r * 1.4); g.stroke(); g.fillStyle = '#C6F03A'; g.strokeStyle = INK; g.lineWidth = r * 0.12; ell(g, cos(a) * r * 1.42, sin(a) * r * 1.42, r * 0.22, r * 0.22); g.fill(); g.stroke(); }
  g.fillStyle = INK; ell(g, 0, 0, r * 1.06, r * 1.06); g.fill(); g.fillStyle = '#7BD83A'; ell(g, 0, 0, r, r); g.fill(); g.fillStyle = 'rgba(255,255,255,0.35)'; ell(g, -r * 0.3, -r * 0.35, r * 0.35, r * 0.2, -0.6); g.fill();
  g.fillStyle = '#4FA424'; for (const [dx, dy, s] of [[0.35, 0.25, 0.2], [-0.2, 0.4, 0.15], [0.1, -0.1, 0.13]]) { ell(g, dx * r, dy * r, s * r, s * r); g.fill(); } g.restore(); }
export function virusBoard(g, u, o = {}) { bg(g, '#5A1A3A', '#16060F', 540, 900);
  g.fillStyle = 'rgba(255,255,255,0.05)'; for (let i = 0; i < 12; i++) { ell(g, 80 + 85 * i, 260 + 150 * ((i * 5) % 9), 46, 14, 0); g.fill(); }
  const sw = ss((u - 0.85) / 0.85), beat = 1 + 0.035 * sin(u * 14) * (1 + sw), S = (330 + 130 * sw) * beat, cx = 540, cy = 960;
  // the swelling: a pale puffed ring grows around the heart
  if (sw > 0) { g.save(); g.globalAlpha = 0.55 * sw; g.fillStyle = '#FFB3C1'; heartPath(g, cx, cy, S * 1.13); g.fill(); g.restore(); }
  g.fillStyle = 'rgba(0,0,0,0.35)'; ell(g, cx + 14, cy + S * 1.2, S * 0.85, 40); g.fill();
  heartPath(g, cx, cy, S); g.fillStyle = INK; g.fill(); g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); heartPath(g, cx, cy, S * 0.97); g.fillStyle = rad(g, cx - 0.3 * S, cy - 0.4 * S, 20, S * 1.4, [[0, '#FF6A7A'], [1, '#C21F3C']]); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.35)'; ell(g, cx - 0.5 * S, cy - 0.45 * S, S * 0.18, S * 0.09, -0.7); g.fill();
  // virus balls fly in from the edges and cling to the heart's outline
  const V = [[-150, 300, -0.8, -0.35], [1230, 420, 0.95, -0.2], [-140, 1500, -1.0, 0.45], [1220, 1560, 1.0, 0.5], [540, -140, 0.1, -1.0], [540, 2060, 0.15, 0.95]];
  V.forEach(([x0, y0, ax, ay], i) => { const k = ss((u - i * 0.08) / 0.85), tx = cx + ax * S * 1.02, ty = cy + ay * S * 0.98 - (ay > 0.8 ? 0.1 * S : 0); virus(g, lerp(x0, tx, k), lerp(y0, ty, k) + 10 * sin(u * 9 + i) * (1 - k), 52 + 4 * sin(u * 7 + i), u, i); });
  vig(g, 0.32, 520, 1300); grain(g, u); }
export function ecgBoard(g, u, o = {}) { bg(g, '#0E3A3A', '#021212', 540, 900);
  const irr = !!o.irr;
  // the monitor body
  g.fillStyle = INK; g.beginPath(); g.roundRect(60, 330, 960, 1260, 60); g.fill(); g.fillStyle = '#10262A'; g.beginPath(); g.roundRect(90, 360, 900, 1200, 44); g.fill();
  g.strokeStyle = 'rgba(80,255,170,0.12)'; g.lineWidth = 3; for (let x = 120; x < 990; x += 90) { g.beginPath(); g.moveTo(x, 400); g.lineTo(x, 1130); g.stroke(); } for (let y = 400; y < 1130; y += 90) { g.beginPath(); g.moveTo(120, y); g.lineTo(960, y); g.stroke(); }
  // the line: beats scroll left; regular fast, or irregular with uneven gaps and heights
  const base = 760, per = irr ? 0 : 150, pts = [];
  const yAt = (x) => { const t = (x + u * (irr ? 520 : 760)); let ph, h = 1; if (irr) { const j = floor(t / 190); h = 0.45 + 0.9 * abs(sin(j * 12.9898) * 43758.5453 % 1); ph = ((t % 190) / 190); const gap = 0.3 + 0.7 * abs(sin(j * 78.233) * 4375.5453 % 1); ph = min(1, ph / gap); } else { ph = (t % per) / per; }
    const sp = ph < 0.1 ? -ph / 0.1 : ph < 0.2 ? -1 + (ph - 0.1) / 0.1 * 2.6 : ph < 0.3 ? 1.6 - (ph - 0.2) / 0.1 * 1.9 : ph < 0.45 ? -0.3 + (ph - 0.3) / 0.15 * 0.3 : 0; return base - sp * 230 * h; };
  g.lineJoin = 'round'; g.lineCap = 'round'; for (const [c, w] of [['rgba(0,0,0,0.5)', 22], ['#3CFF9A', 12]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); for (let x = 120; x <= 960; x += 6) { const y = yAt(x); x === 120 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
  // the number
  const bpm = irr ? 188 : Math.round(lerp(98, 176, ss(u / 1.2))), fl = irr ? (0.55 + 0.45 * (sin(u * 16) > 0 ? 1 : 0)) : 1;
  g.textAlign = 'center'; g.font = '900 250px sans-serif'; g.lineWidth = 16; g.strokeStyle = INK; g.fillStyle = irr ? '#FFD23A' : '#FF5A5A'; g.globalAlpha = fl; g.strokeText(String(bpm), 540, 1400); g.fillText(String(bpm), 540, 1400); g.globalAlpha = 1;
  // a small beating heart in the corner
  const hb = 1 + 0.16 * max(0, sin(u * (irr ? 19 : 17))); g.fillStyle = INK; heartPath(g, 840, 1270, 62 * hb + 8); g.fill(); g.fillStyle = '#FF4660'; heartPath(g, 840, 1270, 62 * hb); g.fill();
  vig(g, 0.3, 520, 1300); grain(g, u); }
// prop art: a thermometer (cm units, drawn along x from -6 to 6)
export function thermoArt(g) { g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.7; g.fillStyle = '#F2F6FA'; g.beginPath(); g.roundRect(-6, -0.7, 10.5, 1.4, 0.7); g.fill(); g.stroke(); g.fillStyle = '#E23A3A'; g.beginPath(); g.arc(4.9, 0, 1.15, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#E23A3A'; g.fillRect(-1, -0.3, 5.2, 0.6); g.fillStyle = '#7B8794'; for (let i = 0; i < 5; i++) g.fillRect(-4.6 + i * 1.3, -0.55, 0.12, 0.35); }
