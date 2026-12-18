// kit/lib/boards237.js (W2h 12-18): s237 "What If You Coughed So Hard You Broke a Rib" boards + props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s237-coughed-broke-rib\facts.md): repeated hard coughing can crack a rib (stress fracture), pain with every breath, the X-ray shows the crack.
//   chestBoard  inside his chest (warm pink world): the spine, the ribcage, the lungs; the coughs shake it, one rib on his side bends ... and SNAPS (o.popAt).
//   stabBoard   a cutaway of him (blue tee, wincing face): a round window into his side, the lungs fill on each breath and press the cracked rib: red pain bolts.
//   xrayBoard   the clinic lightbox: the chest X-ray film glows, a red circle draws around the crack (o.circleAt) + a CRACK tag. xrayFilm() also goes on the
//               clinic plates' xray quads (continuity).
//   memeBoard   THE GAG: his hand holds his phone, the friends' chat floods with memes (a skeleton holding its ribs, BBQ ribs, HAHAHA, DON'T LAUGH ...).
// Props (plate px): tissueBox (rests on a table), tissues (crumpled, rest on a surface), buzz (phone vibration arcs), puff (cough air lines at a mouth).
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
export { sweatDrops } from './boards204.js';
const { sin, cos, max, min, PI, abs, hypot } = Math;

const qb = (P0, C, P1, s) => [(1 - s) * (1 - s) * P0[0] + 2 * (1 - s) * s * C[0] + s * s * P1[0], (1 - s) * (1 - s) * P0[1] + 2 * (1 - s) * s * C[1] + s * s * P1[1]];
function stroke2(g, pts, w, col) { for (const [c, lw] of [[INK, w + 14], [col, w]]) { g.strokeStyle = c; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); } }
function curve(P0, C, P1, s0, s1, n = 24) { const o = []; for (let i = 0; i <= n; i++) o.push(qb(P0, C, P1, lerp(s0, s1, i / n))); return o; }
// one rib (side s = +-1) from the spine at (cx, y0): returns its control points
const ribPts = (cx, y0, s, W, bend = 0) => [[cx + s * 46, y0], [cx + s * (W + 40 + bend), y0 - 40 + bend * 0.2], [cx + s * (W - 60 + bend * 0.6), y0 + 250]];
function burst(g, x, y, R, a, col = '#FFFFFF') { g.save(); g.globalAlpha *= a; g.fillStyle = INK; g.beginPath(); for (let i = 0; i < 16; i++) { const r = i % 2 ? R * 0.5 : R * 1.08, q = i * PI / 8; g.lineTo(x + cos(q) * r, y + sin(q) * r); } g.closePath(); g.fill();
  g.fillStyle = col; g.beginPath(); for (let i = 0; i < 16; i++) { const r = i % 2 ? R * 0.42 : R, q = i * PI / 8; g.lineTo(x + cos(q) * r, y + sin(q) * r); } g.closePath(); g.fill(); g.restore(); }
function bolt(g, x, y, a, L, w, al) { g.save(); g.globalAlpha *= al; g.translate(x, y); g.rotate(a); const P = [[0, 0], [L * 0.3, -w], [L * 0.45, w * 0.6], [L * 0.7, -w * 0.7], [L, 0]];
  for (const [c, lw] of [[INK, 22], ['#FF3A2A', 12], ['#FFE0A0', 4]]) { g.strokeStyle = c; g.lineWidth = lw; g.lineJoin = 'round'; g.beginPath(); P.forEach(([px, py], i) => (i ? g.lineTo(px, py) : g.moveTo(px, py))); g.stroke(); } g.restore(); }
function lungs(g, cx, cy, s, col = '#F28AA2') { for (const d of [-1, 1]) { g.save(); g.translate(cx + d * 190 * s, cy); g.scale(s, s); g.fillStyle = INK; g.beginPath(); g.ellipse(0, 0, 175, 330, d * 0.08, 0, 7); g.fill();
  g.fillStyle = col; g.beginPath(); g.ellipse(0, 0, 162, 316, d * 0.08, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.25)'; g.beginPath(); g.ellipse(-d * 40, -120, 60, 150, d * 0.1, 0, 7); g.fill();
  g.strokeStyle = shade(col, -0.25); g.lineWidth = 7; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(d * -90, -160 + i * 90); g.quadraticCurveTo(d * 10, -120 + i * 90, d * 90, -150 + i * 90); g.stroke(); } g.restore(); } }

// ---------- chestBoard: inside his chest; the coughs shake it; one rib on his side bends, then SNAPS at o.popAt ----------
export function chestBoard(g, u, o = {}) {
  const pa = o.popAt ?? 0.65, cough = (q) => { let k = 0; for (const c of [0.05, pa - 0.1]) { const d = q - c; if (d > 0 && d < 0.45) k = max(k, sin(d / 0.45 * PI)); } return k; };
  const ck = cough(u), sh = 18 * ck * sin(u * 40), bend = 70 * ss((u - 0.0) / max(0.1, pa)) * (u < pa ? 1 : 0), pk = ss((u - pa) / 0.12), fl = cl(1 - (u - pa) / 0.5) * (u > pa ? 1 : 0);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#C23A55'], [0.6, '#8A1E44'], [1, '#5A1238']]); g.fillRect(0, 0, 1080, 1920);
  g.strokeStyle = 'rgba(255,170,180,0.18)'; g.lineWidth = 10; for (let i = 0; i < 18; i++) { const y = 80 + i * 105; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(300, y + 40 * sin(i), 700, y - 40, 1080, y + 30 * sin(i * 2)); g.stroke(); }
  glow(g, 540, 900, 700, 'rgba(255,150,170,0.5)', 0.5);
  g.save(); g.translate(sh, sh * 0.4); const cx = 540, br = 1 + 0.04 * sin(u * 4) + 0.06 * ck;
  lungs(g, cx, 1000, br);
  // the spine (vertebra blocks)
  for (let i = 0; i < 12; i++) { const y = 380 + i * 118; g.fillStyle = INK; g.beginPath(); g.roundRect(cx - 52, y, 104, 96, 22); g.fill(); g.fillStyle = '#F4EAD2'; g.beginPath(); g.roundRect(cx - 42, y + 8, 84, 80, 16); g.fill(); g.fillStyle = 'rgba(160,120,80,0.25)'; g.fillRect(cx - 42, y + 60, 84, 14); }
  // ribs: 6 a side; the hurt one = his right side (screen right), the 4th
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const y0 = 430 + i * 175, W = 330 + 40 * sin((i + 1) * 0.55), hurt = s === 1 && i === 3, b = hurt ? bend : 0, [P0, C, P1] = ribPts(cx, y0, s, W, b);
    if (hurt && u >= pa) { const A = curve(P0, C, P1, 0, 0.5), B = curve(P0, C, P1, 0.56, 1).map(([x, y]) => [x + 16 * pk, y + 22 * pk]);
      stroke2(g, A, 44, '#F6ECD4'); stroke2(g, B, 44, '#F6ECD4'); const m = qb(P0, C, P1, 0.53); g.save(); glow(g, m[0], m[1] + 10, 220, 'rgba(255,40,30,0.95)', 0.55 + 0.35 * fl + 0.1 * sin(u * 9)); g.restore();
      g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); for (let j = 0; j < 6; j++) g.lineTo(m[0] - 30 + j * 12, m[1] - 40 + j * 16 + (j % 2 ? 14 : -14)); g.stroke(); }
    else stroke2(g, curve(P0, C, P1, 0, 1), 44, hurt ? lerp(0, 1, bend / 70) > 0.5 ? '#FFD8C8' : '#F6ECD4' : '#F6ECD4');
    if (hurt && u < pa) { const m = qb(P0, C, P1, 0.53); glow(g, m[0], m[1], 140, 'rgba(255,90,60,0.8)', 0.25 + 0.5 * bend / 70); } }
  g.restore();
  if (u > pa) { const m = [cx + 300, 430 + 3 * 175 + 70]; burst(g, m[0] - 60, m[1] - 250, 150 * (0.7 + 0.3 * pk), fl > 0 ? 1 : 0.85, '#FFE14A');
    g.save(); g.translate(m[0] - 60, m[1] - 250); g.rotate(-0.12); g.scale(0.6 + 0.4 * pk, 0.6 + 0.4 * pk); fitText(g, 'POP', 0, 4, 190, 90, { col: '#120e18' }); g.restore(); }
  // cough shock lines coming down the throat at the top
  if (ck > 0.05) { g.save(); g.globalAlpha = ck; g.strokeStyle = '#FFFFFF'; g.lineWidth = 12; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(cx, 160, 90 + i * 70 + 60 * ck, PI * 0.2, PI * 0.8); g.stroke(); } g.restore(); }
  grain(g, u); vig(g, 0.3);
}

// ---------- stabBoard: him (blue tee, wincing) with a round window into his side; each breath fills the lungs and presses the crack: red pain bolts ----------
export function stabBoard(g, u, o = {}) {
  const top = o.top || '#2F7FD8', skin = o.skin || '#8A5A3C', hair = o.hair || '#1A1418', per = 1.05, ph = fr((u + 0.35) / per), b = ph < 0.55 ? ss(ph / 0.55) : 1 - ss((ph - 0.55) / 0.45), hit = ph > 0.45 && ph < 0.8 ? sin((ph - 0.45) / 0.35 * PI) : 0;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#0E2A5A'], [1, '#081838']]); g.fillRect(0, 0, 1080, 1920); glow(g, 540, 1050, 820, 'rgba(60,140,255,0.45)', 0.55);
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(160,210,255,${0.15 + 0.2 * rnd(i)})`; g.beginPath(); g.arc(rnd(i + 9) * 1080, fr(rnd(i) - u * 0.04) * 1920, 3 + 4 * rnd(i + 2), 0, 7); g.fill(); }
  const cx = 540, sw = 1 + 0.025 * b, jo = 10 * hit * sin(u * 50);
  g.save(); g.translate(cx + jo, 170);
  // the torso (tee), shoulders, the neck + the head (wincing)
  g.save(); g.translate(0, 1150); g.scale(sw, sw); g.translate(0, -1150);
  g.fillStyle = INK; g.beginPath(); g.moveTo(-400, 1900); g.lineTo(-420, 820); g.quadraticCurveTo(-410, 600, -200, 560); g.lineTo(200, 560); g.quadraticCurveTo(410, 600, 420, 820); g.lineTo(400, 1900); g.closePath(); g.fill();
  g.fillStyle = lin(g, -400, 0, 400, 0, [[0, shade(top, 0.15)], [0.6, top], [1, shade(top, -0.25)]]); g.beginPath(); g.moveTo(-388, 1900); g.lineTo(-408, 822); g.quadraticCurveTo(-398, 612, -196, 572); g.lineTo(196, 572); g.quadraticCurveTo(398, 612, 408, 822); g.lineTo(388, 1900); g.closePath(); g.fill();
  g.restore();
  g.fillStyle = INK; g.beginPath(); g.roundRect(-78, 440, 156, 150, 30); g.fill(); g.fillStyle = shade(skin, -0.12); g.beginPath(); g.roundRect(-66, 440, 132, 140, 24); g.fill();
  const hy = 330 + 6 * hit; g.fillStyle = INK; g.beginPath(); g.ellipse(0, hy, 170, 190, 0, 0, 7); g.fill(); g.fillStyle = skin; g.beginPath(); g.ellipse(0, hy, 158, 178, 0, 0, 7); g.fill();
  g.fillStyle = hair; for (let i = 0; i < 11; i++) { const a = PI * (1.05 + i * 0.09); g.beginPath(); g.arc(cos(a) * 140, hy - 40 + sin(a) * 150, 52, 0, 7); g.fill(); } g.beginPath(); g.ellipse(0, hy - 120, 150, 70, 0, 0, 7); g.fill();
  for (const d of [-1, 1]) { g.fillStyle = skin; g.beginPath(); g.ellipse(d * 160, hy + 10, 26, 40, 0, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); }
  const sq = 0.3 + 0.7 * hit; g.strokeStyle = INK; g.lineCap = 'round'; for (const d of [-1, 1]) { g.lineWidth = 12; g.beginPath(); g.moveTo(d * 82, hy - 10); g.lineTo(d * 40, hy - 10 - 14 * sq); g.lineTo(d * 82, hy - 10 + 4 * sq); g.stroke();
    g.lineWidth = 13; g.beginPath(); g.moveTo(d * 100, hy - 66 + 10 * sq); g.lineTo(d * 30, hy - 52 - 12 * sq); g.stroke(); }
  const mh = 26 + 18 * hit; g.fillStyle = INK; g.beginPath(); g.roundRect(-66, hy + 78, 132, mh, 12); g.fill(); g.fillStyle = '#FFFFFF'; g.fillRect(-56, hy + 84, 112, mh - 12);
  g.strokeStyle = INK; g.lineWidth = 4; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(i * 22, hy + 84); g.lineTo(i * 22, hy + 72 + mh); g.stroke(); } g.beginPath(); g.moveTo(-56, hy + 78 + mh / 2); g.lineTo(56, hy + 78 + mh / 2); g.stroke();
  g.lineWidth = 9; g.lineCap = 'round'; for (const d of [-1, 1]) { g.beginPath(); g.moveTo(d * 66, hy + 84); g.lineTo(d * 84, hy + 104 + 10 * hit); g.stroke(); }
  // the round cutaway window in his side: the lungs fill, the cracked rib
  const wx = 150, wy = 1120, R = 300; g.save(); g.beginPath(); g.arc(wx, wy, R, 0, 7); g.clip(); g.fillStyle = '#0A1830'; g.fillRect(wx - R, wy - R, 2 * R, 2 * R);
  g.save(); g.globalAlpha = 0.85; lungs(g, wx - 120, wy + 40, 0.78 + 0.2 * b, '#F28AA2'); g.restore();
  for (let i = 0; i < 4; i++) { const y0 = wy - 260 + i * 150, P0 = [wx - 360, y0], C = [wx + 80, y0 - 60 - 30 * b], P1 = [wx + 330, y0 + 120 + 20 * b];
    if (i === 2) { stroke2(g, curve(P0, C, P1, 0, 0.5), 34, '#EAF4FF'); stroke2(g, curve(P0, C, P1, 0.56, 1).map(([x, y]) => [x + 8, y + 14]), 34, '#EAF4FF'); const m = qb(P0, C, P1, 0.53);
      glow(g, m[0], m[1], 160 + 120 * hit, 'rgba(255,40,30,0.95)', 0.35 + 0.6 * hit); for (let j = 0; j < 6; j++) bolt(g, m[0], m[1], j * PI / 3 + 0.3, 70 + 150 * hit, 26, hit); }
    else stroke2(g, curve(P0, C, P1, 0, 1), 34, '#EAF4FF'); }
  g.restore(); g.strokeStyle = INK; g.lineWidth = 22; g.beginPath(); g.arc(wx, wy, R, 0, 7); g.stroke(); g.strokeStyle = '#9AD8FF'; g.lineWidth = 8; g.beginPath(); g.arc(wx, wy, R - 14, 0, 7); g.stroke();
  // breath-in arrows at the mouth (the air goes IN)
  if (b > 0.05 && hit < 0.3) { g.save(); g.globalAlpha = b * (1 - hit); g.strokeStyle = '#FFFFFF'; g.lineWidth = 12; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const y = hy + 60 + i * 40, x0 = 330 - 80 * b; g.beginPath(); g.moveTo(x0 + 120, y); g.lineTo(x0, y); g.moveTo(x0 + 24, y - 20); g.lineTo(x0, y); g.lineTo(x0 + 24, y + 20); g.stroke(); } g.restore(); }
  g.restore();
  // the OW tag pops on each hit (fits its tag)
  if (hit > 0.15) { g.save(); g.translate(800, 700); g.rotate(0.1); g.scale(0.7 + 0.3 * hit, 0.7 + 0.3 * hit); g.fillStyle = INK; g.beginPath(); g.roundRect(-150, -80, 300, 160, 30); g.fill(); g.fillStyle = '#FF4A3A'; g.beginPath(); g.roundRect(-138, -68, 276, 136, 24); g.fill(); fitText(g, 'OW!', 0, 4, 230, 110, { col: '#FFFFFF' }); g.restore(); }
  grain(g, u); vig(g, 0.3);
}

// ---------- the chest X-ray film (in a W x H box at 0,0); k = how far the red circle is drawn ----------
export function xrayFilm(g, W, H, u, k = 0) {
  g.fillStyle = '#0B1426'; g.fillRect(0, 0, W, H); const cx = W / 2, s = H / 900;
  g.save(); g.globalAlpha = 0.5; for (const d of [-1, 1]) { g.fillStyle = '#1A2C4C'; g.beginPath(); g.ellipse(cx + d * 190 * s, 470 * s, 150 * s, 300 * s, 0, 0, 7); g.fill(); } g.fillStyle = '#5A6A8A'; g.beginPath(); g.ellipse(cx + 40 * s, 600 * s, 120 * s, 140 * s, 0.3, 0, 7); g.fill(); g.restore();
  g.fillStyle = 'rgba(220,235,255,0.75)'; for (let i = 0; i < 11; i++) { g.beginPath(); g.roundRect(cx - 22 * s, (60 + i * 76) * s, 44 * s, 62 * s, 10 * s); g.fill(); }
  g.strokeStyle = 'rgba(230,240,255,0.85)'; g.lineWidth = 18 * s; g.lineCap = 'round'; for (const d of [-1, 1]) { g.beginPath(); g.moveTo(cx + d * 40 * s, 120 * s); g.quadraticCurveTo(cx + d * 200 * s, 70 * s, cx + d * 380 * s, 110 * s); g.stroke(); }
  const crack = [];
  for (let i = 0; i < 7; i++) for (const d of [-1, 1]) { const y0 = (170 + i * 92) * s, P0 = [cx + d * 30 * s, y0], C = [cx + d * 400 * s, y0 - 50 * s], P1 = [cx + d * 330 * s, y0 + 190 * s], hurt = d === 1 && i === 4;
    g.strokeStyle = 'rgba(225,238,255,0.78)'; g.lineWidth = 20 * s; g.beginPath(); const A = curve(P0, C, P1, 0, hurt ? 0.52 : 1); A.forEach(([x, y], j) => (j ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke();
    if (hurt) { g.beginPath(); curve(P0, C, P1, 0.57, 1).forEach(([x, y], j) => (j ? g.lineTo(x + 3 * s, y + 6 * s) : g.moveTo(x + 3 * s, y + 6 * s))); g.stroke(); crack.push(qb(P0, C, P1, 0.545)); } }
  const m = crack[0]; if (k > 0) { glow(g, m[0], m[1], 120 * s, 'rgba(255,60,40,0.9)', 0.5 * k); g.strokeStyle = '#FF3A2A'; g.lineWidth = 14 * s; g.beginPath(); g.ellipse(m[0], m[1], 95 * s, 75 * s, -0.2, -PI / 2, -PI / 2 + 2 * PI * k); g.stroke(); }
  return m;
}
export function xrayBoard(g, u, o = {}) {
  const k = ss((u - (o.circleAt ?? 0.45)) / 0.5);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#5A4AC8'], [1, '#3A2A90']]); g.fillRect(0, 0, 1080, 1920); glow(g, 540, 900, 900, 'rgba(200,230,255,0.6)', 0.6);
  // the lightbox on the wall (whole in frame) + two clips holding the film
  const bx = 70, by = 380, bw = 940, bh = 1080; g.fillStyle = INK; g.beginPath(); g.roundRect(bx - 26, by - 26, bw + 52, bh + 52, 34); g.fill(); g.fillStyle = '#D8E4F0'; g.beginPath(); g.roundRect(bx - 14, by - 14, bw + 28, bh + 28, 24); g.fill();
  glow(g, bx + bw / 2, by + bh / 2, 700, 'rgba(220,240,255,0.95)', 0.55); g.save(); g.translate(bx + 20, by + 20); const m = xrayFilm(g, bw - 40, bh - 40, u, k); g.restore();
  for (const x of [bx + 220, bx + bw - 220]) { g.fillStyle = INK; g.beginPath(); g.roundRect(x - 50, by - 50, 100, 70, 14); g.fill(); g.fillStyle = '#B8C0CC'; g.beginPath(); g.roundRect(x - 42, by - 42, 84, 54, 10); g.fill(); }
  g.fillStyle = INK; g.beginPath(); g.roundRect(bx + 80, by + bh + 40, bw - 160, 70, 20); g.fill(); g.fillStyle = '#9AA4B4'; g.beginPath(); g.roundRect(bx + 90, by + bh + 48, bw - 180, 54, 16); g.fill();
  if (k > 0.3) { const a = cl((k - 0.3) / 0.3), tx = 760, ty = 1600; g.save(); g.globalAlpha = a; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(tx - 60, ty - 70); g.lineTo(bx + 20 + m[0] + 40, by + 20 + m[1] + 60); g.stroke();
    g.translate(tx, ty); g.rotate(-0.04); g.fillStyle = INK; g.beginPath(); g.roundRect(-210, -70, 420, 140, 28); g.fill(); g.fillStyle = '#FF4A3A'; g.beginPath(); g.roundRect(-198, -58, 396, 116, 22); g.fill(); fitText(g, 'CRACK', 0, 4, 340, 90, { col: '#FFFFFF' }); g.restore(); }
  grain(g, u); vig(g, 0.28);
}

// ---------- memeBoard (THE GAG): his hand holds his phone; the chat floods with memes ----------
function meme(g, x, y, w, h, kind, u) {
  g.fillStyle = INK; g.beginPath(); g.roundRect(x - 6, y - 6, w + 12, h + 12, 20); g.fill();
  if (kind === 0) {   // a skeleton holding its ribs, laughing
    g.fillStyle = '#2A2350'; g.beginPath(); g.roundRect(x, y, w, h, 16); g.fill(); const cx = x + w / 2, cy = y + h * 0.36, r = h * 0.2, j = 4 * sin(u * 30);
    g.fillStyle = '#F6F0E0'; g.beginPath(); g.arc(cx, cy + j, r, 0, 7); g.fill(); g.fillStyle = INK; for (const d of [-1, 1]) { g.beginPath(); g.ellipse(cx + d * r * 0.4, cy - r * 0.1 + j, r * 0.2, r * 0.24, 0, 0, 7); g.fill(); }
    g.beginPath(); g.ellipse(cx, cy + r * 0.5 + j, r * 0.4, r * 0.25, 0, 0, PI); g.fill(); g.strokeStyle = '#F6F0E0'; g.lineWidth = 9; for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(cx, cy + r * 1.5 + i * r * 0.32 + j, r * 0.8, r * 0.16, 0, PI * 0.05, PI * 0.95); g.stroke(); }
    g.lineWidth = 11; for (const d of [-1, 1]) { g.beginPath(); g.moveTo(cx + d * r * 0.9, cy + r * 1.2 + j); g.lineTo(cx + d * r * 1.25, cy + r * 1.7); g.lineTo(cx + d * r * 0.55, cy + r * 2.0 + j); g.stroke(); }
  } else if (kind === 1) {   // a rack of BBQ ribs (the pun)
    g.fillStyle = '#F2C230'; g.beginPath(); g.roundRect(x, y, w, h, 16); g.fill(); const cx = x + w / 2, cy = y + h * 0.45; g.fillStyle = INK; g.beginPath(); g.ellipse(cx, cy, w * 0.38, h * 0.26, -0.1, 0, 7); g.fill();
    g.fillStyle = '#8A3A1A'; g.beginPath(); g.ellipse(cx, cy, w * 0.36, h * 0.24, -0.1, 0, 7); g.fill(); g.strokeStyle = '#5A2210'; g.lineWidth = 8; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(cx + i * w * 0.08, cy - h * 0.2); g.lineTo(cx + i * w * 0.09, cy + h * 0.2); g.stroke(); }
    g.fillStyle = '#F6F0E0'; for (let i = -3; i <= 3; i++) { g.beginPath(); g.roundRect(cx + i * w * 0.09 - 7, cy + h * 0.17, 14, h * 0.12, 6); g.fill(); }
  } else {   // a big laughing face
    g.fillStyle = '#4AC8F0'; g.beginPath(); g.roundRect(x, y, w, h, 16); g.fill(); const cx = x + w / 2, cy = y + h * 0.42, r = h * 0.3, j = 5 * sin(u * 26);
    g.fillStyle = INK; g.beginPath(); g.arc(cx, cy + j, r + 8, 0, 7); g.fill(); g.fillStyle = '#FFD23A'; g.beginPath(); g.arc(cx, cy + j, r, 0, 7); g.fill();
    g.strokeStyle = INK; g.lineWidth = 9; g.lineCap = 'round'; for (const d of [-1, 1]) { g.beginPath(); g.arc(cx + d * r * 0.38, cy - r * 0.15 + j, r * 0.16, PI * 1.1, PI * 1.9); g.stroke(); }
    g.fillStyle = INK; g.beginPath(); g.arc(cx, cy + r * 0.15 + j, r * 0.5, 0, PI); g.closePath(); g.fill(); g.fillStyle = '#E8302A'; g.beginPath(); g.arc(cx, cy + r * 0.42 + j, r * 0.22, PI, 0); g.fill();
  }
}
export function memeBoard(g, u, o = {}) {
  const skin = o.skin || '#8A5A3C', sh = 6 * sin(u * 60) * (fr(u * 2.2) < 0.25 ? 1 : 0);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#7A3AC8'], [1, '#4A1E8A']]); g.fillRect(0, 0, 1080, 1920); glow(g, 540, 900, 760, 'rgba(255,160,230,0.5)', 0.6);
  for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(255,220,120,${0.25 + 0.2 * rnd(i)})`; g.beginPath(); g.arc(rnd(i + 3) * 1080, rnd(i + 7) * 1920, 30 + 50 * rnd(i), 0, 7); g.fill(); }
  g.save(); g.translate(540 + sh, 860); g.rotate(-0.04);
  // the phone (whole in frame)
  const W = 640, H = 1260; g.fillStyle = INK; g.beginPath(); g.roundRect(-W / 2 - 16, -H / 2 - 16, W + 32, H + 32, 80); g.fill(); g.fillStyle = '#2A2E3A'; g.beginPath(); g.roundRect(-W / 2 - 6, -H / 2 - 6, W + 12, H + 12, 72); g.fill();
  g.save(); g.beginPath(); g.roundRect(-W / 2 + 14, -H / 2 + 14, W - 28, H - 28, 60); g.clip(); g.fillStyle = '#F2F4FA'; g.fillRect(-W / 2, -H / 2, W, H);
  g.fillStyle = '#3A6AE8'; g.fillRect(-W / 2, -H / 2, W, 170); fitText(g, 'THE BOYS', 0, -H / 2 + 100, 360, 70, { col: '#FFFFFF' });
  // the chat: a new message every 0.3 s pushes the list up
  const items = ['m0', 'HAHAHA', 'm1', "DON'T LAUGH", 'm2', 'RIB-DICULOUS', 'm0', 'LOL', 'm1', 'HAHAHA'], n = min(items.length, 2 + Math.floor(u / 0.26)), cols = ['#F2703A', '#4AB84A', '#E8C030', '#C84AE8'];
  const lim = 1300 - 860, top = -H / 2 + 190, hs = items.map((it) => (it[0] === 'm' && it.length === 2 ? 300 : 110) + 30); let tot = 0; for (let i = 0; i < n; i++) tot += hs[i];
  const sl = max(0, top + tot - lim), slS = sl > 0 ? sl - (1 - ss(fr(u / 0.26) / 0.3)) * hs[n - 1] * (n < items.length ? 1 : 0) : 0;
  g.save(); g.beginPath(); g.rect(-W / 2, top - 10, W, lim - top + 10); g.clip(); let y = top - max(0, slS);
  for (let i = 0; i < n; i++) { const it = items[i], isM = it[0] === 'm' && it.length === 2, h = hs[i] - 30, side = i % 2 ? 1 : -1, pop = i === n - 1 && n < items.length ? ss(fr(u / 0.26) / 0.25) : 1;
    const bx = side < 0 ? -W / 2 + 110 : W / 2 - 60 - (isM ? 380 : 360);
    g.save(); g.translate(bx + 180, y + h / 2); g.scale(0.6 + 0.4 * pop, 0.6 + 0.4 * pop); g.translate(-(bx + 180), -(y + h / 2));
    if (side < 0) { g.fillStyle = cols[i % 4]; g.beginPath(); g.arc(-W / 2 + 62, y + h - 34, 34, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); }
    if (isM) meme(g, bx, y, 380, h, +it[1], u); else { g.fillStyle = side < 0 ? '#FFFFFF' : '#3A9AF0'; g.beginPath(); g.roundRect(bx, y, 360, h, 40); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
      fitText(g, it, bx + 180, y + h / 2 + 3, 310, 70, { col: side < 0 ? '#120e18' : '#FFFFFF' }); }
    g.restore(); y += hs[i]; }
  g.restore();
  g.restore();
  // his hand holds it: the thumb over the left edge, the fingers round the right edge, the palm below
  g.fillStyle = INK; g.beginPath(); g.ellipse(90, H / 2 + 120, 300, 150, -0.15, 0, 7); g.fill(); g.fillStyle = skin; g.beginPath(); g.ellipse(90, H / 2 + 120, 286, 136, -0.15, 0, 7); g.fill();
  for (let i = 0; i < 3; i++) { const fy = H / 2 - 260 + i * 110; g.fillStyle = INK; g.beginPath(); g.roundRect(W / 2 - 40, fy - 6, 110, 92, 44); g.fill(); g.fillStyle = skin; g.beginPath(); g.roundRect(W / 2 - 32, fy + 2, 94, 76, 38); g.fill(); }
  g.save(); g.translate(-W / 2 + 10, H / 2 - 120); g.rotate(-0.5); g.fillStyle = INK; g.beginPath(); g.roundRect(-50, -170, 108, 230, 54); g.fill(); g.fillStyle = skin; g.beginPath(); g.roundRect(-42, -162, 92, 214, 46); g.fill(); g.restore();
  g.fillStyle = '#2F7FD8'; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(-160, 1000); g.lineTo(-40, H / 2 + 150); g.lineTo(330, H / 2 + 120); g.lineTo(420, 1000); g.closePath(); g.fill(); g.stroke();
  g.restore();
  buzz(g, 540 + sh, 300, 4.4, u);
  grain(g, u); vig(g, 0.25);
}

// ---------- props (plate px) ----------
export function tissueBox(g, x, y, s, t) {   // a tissue box resting on a surface at (x, y = the surface), one tissue sticking up
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = INK; g.beginPath(); g.roundRect(-74, -86, 148, 90, 10); g.fill(); g.fillStyle = '#4AB8E8'; g.beginPath(); g.roundRect(-66, -78, 132, 74, 7); g.fill();
  g.fillStyle = '#F2C230'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(-40 + i * 40, -40, 12, 0, 7); g.fill(); } const w = 6 * sin(t * 3);
  g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(-26, -78); g.quadraticCurveTo(-20 + w, -140, 4 + w, -150); g.quadraticCurveTo(24 + w, -120, 28, -78); g.closePath(); g.fill(); g.stroke(); g.restore();
}
export function tissues(g, x, y, s, n = 4) {   // crumpled tissues resting on a surface at (x, y = the surface), spread to the right (soft white lumps, no face-like marks)
  for (let i = 0; i < n; i++) { const cx = x + i * 74 * s + 20 * s * rnd(i), r = (26 + 10 * rnd(i + 4)) * s, L = [[0, 0, 1], [-0.55, 0.15, 0.7], [0.55, 0.2, 0.68], [0.15, -0.45, 0.62]];
    g.fillStyle = INK; for (const [dx, dy, k] of L) { g.beginPath(); g.arc(cx + dx * r, y - r * 0.85 + dy * r, k * r + 4 * s, 0, 7); g.fill(); }
    for (const [dx, dy, k] of L) { g.fillStyle = dy < 0 ? '#FFFFFF' : '#EEF0F8'; g.beginPath(); g.arc(cx + dx * r, y - r * 0.85 + dy * r, k * r, 0, 7); g.fill(); } }
}
export function buzz(g, x, y, s, t) {   // phone vibration arcs either side of a point
  const a = fr(t * 2.2) < 0.4 ? 1 : 0; if (!a) return; g.save(); g.strokeStyle = '#FFFFFF'; g.lineCap = 'round'; for (const d of [-1, 1]) for (let i = 0; i < 2; i++) { g.lineWidth = 7 * s; g.beginPath(); g.arc(x, y, (60 + i * 26) * s, d < 0 ? PI * 0.85 : -PI * 0.15, d < 0 ? PI * 1.15 : PI * 0.15); g.stroke(); } g.restore();
}
export function puff(g, x, y, d, s, k) {   // cough air lines leaving a mouth at (x, y) toward side d (+1 right), k = 0..1 strength
  if (k < 0.05) return; g.save(); g.globalAlpha = k; g.strokeStyle = '#FFFFFF'; g.lineCap = 'round'; for (let i = -1; i <= 1; i++) { const L = (40 + 30 * k) * s, x0 = x + d * 14 * s, y0 = y + i * 16 * s;
    for (const [c, lw] of [[INK, 9 * s], ['#FFFFFF', 5 * s]]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + d * L, y0 + i * 10 * s); g.stroke(); } } g.restore();
}
