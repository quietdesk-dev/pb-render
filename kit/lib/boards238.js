// kit/lib/boards238.js (W2z 12-18): s238 "What If You Blasted Music in Your Headphones" boards + props.
//   phoneBoard  his hand + phone on the sidewalk, the thumb drags the volume bar up to MAX (o.upAt0..o.upAt1, board s), the bar turns red, notes burst
//   earBoard    inside his ear (bright coral tunnel): sound waves roll in, two rows of tiny hairs sway (o.mode 'sway'); 'snap': loud red waves bend them flat,
//               at o.snapAt the tips SNAP off (crack flashes), they lie broken
//   wallBoard   the gag insert: his bedroom wall (blue, the triangle poster), notes pour through from the brother's side, his fist POUNDS it at o.hits (contact
//               rings + dust + the poster jumps); the fist is flat on the wall on every hit (contact reads as contact)
// Props: earbud(g, x, y, r, f), notes(g, x, y, s, t, n, dir, seed), speaker(g, x, y, s, t), cans(g, x, y, r, a) (test headphones), pencil, paper, ringLine.
// Facts: v3/s238-music-too-loud/facts.md (no numbers on screen).
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
import { CAST } from '../wide/people.js';
const { sin, cos, max, min, PI, abs } = Math;
const HERO = () => CAST.hero || { skin: '#7A4A2E', top: '#8A4CF0' };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

// ---------- props ----------
// a white wireless earbud in the ear (r = the head radius on screen); f = the side it points to
export function earbud(g, x, y, r, f = 1) { const s = r / 31; g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(0, 0, 5.2, 5.6, 0, 0, 7); g.fill(); g.lineWidth = 1.2; g.strokeStyle = INK; g.stroke();
  rr(g, -1.6, 2, 3.2, 9, 1.6); g.fill(); g.stroke(); g.fillStyle = '#B8C4D8'; g.beginPath(); g.arc(-1.2 * f, -1.2, 1.8, 0, 7); g.fill(); g.restore(); }
// music notes flying out from (x, y): n notes, dir = +1 right / -1 left, s = px per unit
export function notes(g, x, y, s, t, n = 4, dir = 1, seed = 0, cols = ['#FFE14A', '#FF4FA3', '#4FE3FF', '#B6FF4A']) {
  for (let i = 0; i < n; i++) { const k = fr(t * 0.9 + i / n + seed * 0.37), a = 1 - k, px = x + dir * (20 + 150 * k) * s, py = y - (30 + 110 * k) * s + 14 * s * sin(t * 7 + i * 2), sc = s * (0.7 + 0.5 * k) * (1 + 0.15 * sin(t * 12 + i));
    g.save(); g.translate(px, py); g.rotate(0.25 * sin(t * 5 + i)); g.scale(sc, sc); g.globalAlpha *= cl(a * 1.6) * cl(k * 6);
    const c = cols[(i + seed) % cols.length]; g.fillStyle = c; g.strokeStyle = INK; g.lineWidth = 3;
    g.beginPath(); g.ellipse(0, 0, 11, 8, -0.4, 0, 7); g.fill(); g.stroke(); g.fillRect(8, -42, 5, 42); g.strokeRect(8, -42, 5, 42);
    if (i % 2) { g.fillRect(8, -42, 26, 7); g.strokeRect(8, -42, 26, 7); g.beginPath(); g.ellipse(27, 4, 11, 8, -0.4, 0, 7); g.fill(); g.stroke(); g.fillRect(34, -42, 5, 44); g.strokeRect(34, -42, 5, 44); }
    else { g.beginPath(); g.moveTo(13, -42); g.quadraticCurveTo(30, -30, 22, -14); g.lineWidth = 5; g.strokeStyle = c; g.stroke(); }
    g.restore(); } }
// a big boom speaker (s = px per unit, ~1 unit = 1 cm): cones pump to the beat
export function speaker(g, x, y, s, t) { const b = max(0, sin(t * 2 * PI * 2.1)) ** 3; g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(0, 4, 40, 7, 0, 0, 7); g.fill();
  rr(g, -34, -96, 68, 98, 10); g.fillStyle = lin(g, -34, 0, 34, 0, [[0, '#2A2A3A'], [0.5, '#45455E'], [1, '#22222E']]); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
  for (const [cy, R] of [[-64, 20], [-22, 15]]) { const rb = R * (1 + 0.08 * b); g.fillStyle = '#15151E'; g.beginPath(); g.arc(0, cy, R + 4, 0, 7); g.fill();
    g.fillStyle = rad(g, 0, cy, 1, rb, [[0, '#8A8AA8'], [0.35, '#30304A'], [1, '#101018']]); g.beginPath(); g.arc(0, cy, rb, 0, 7); g.fill(); g.fillStyle = '#FF4FA3'; g.beginPath(); g.arc(0, cy, rb * 0.25, 0, 7); g.fill(); }
  g.fillStyle = '#4FE3FF'; for (let i = 0; i < 5; i++) { g.globalAlpha = 0.4 + 0.6 * (i / 5 < b + 0.2 ? 1 : 0); g.fillRect(-24 + i * 10, -8, 7, 4); } g.globalAlpha = 1;
  g.strokeStyle = `rgba(255,255,255,${0.6 * b})`; g.lineWidth = 3; for (let i = 1; i <= 3; i++) { g.beginPath(); g.arc(0, -50, 44 + i * 16 + 10 * b, -0.9, 0.9); g.stroke(); g.beginPath(); g.arc(0, -50, 44 + i * 16 + 10 * b, PI - 0.9, PI + 0.9); g.stroke(); }
  g.restore(); }
// over-ear test headphones on a head (x, y = head centre, r = head radius on screen); a = head tilt
export function cans(g, x, y, r, a = 0) { g.save(); g.translate(x, y); g.rotate(a);
  g.lineWidth = 0.16 * r; g.strokeStyle = '#2A2E3A'; g.beginPath(); g.arc(0, -0.05 * r, 1.0 * r, PI * 1.08, PI * 1.92); g.stroke(); g.lineWidth = 0.06 * r; g.strokeStyle = '#5A6070'; g.stroke();
  for (const d of [-1, 1]) { rr(g, d * 0.98 * r - 0.17 * r, -0.12 * r, 0.34 * r, 0.52 * r, 0.14 * r); g.fillStyle = '#3FA8F0'; g.fill(); g.lineWidth = 0.05 * r; g.strokeStyle = INK; g.stroke(); }
  g.restore(); }
export function pencil(g, x, y, s, a) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); rr(g, -2, -40, 4, 34, 1); g.fillStyle = '#FFC83A'; g.fill(); g.lineWidth = 1; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#F4C9A0'; g.beginPath(); g.moveTo(-2, -6); g.lineTo(2, -6); g.lineTo(0, 0); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#FF8FB8'; g.fillRect(-2, -44, 4, 4); g.restore(); }
export function paper(g, x, y, s, t, k = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = 'rgba(0,0,0,0.18)'; g.beginPath(); g.ellipse(0, 6, 46, 6, 0, 0, 7); g.fill();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(-40, -2); g.lineTo(40, -2); g.lineTo(46, 4); g.lineTo(-46, 4); g.closePath(); g.fill(); g.lineWidth = 1.5; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = '#5A8AD8'; g.lineWidth = 1; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-36 + i * 2, 0 + i * 1.4); g.lineTo(-36 + i * 2 + 60 * cl(k * 3 - i), 0 + i * 1.4); g.stroke(); } g.restore(); }
// a high ringing: a thin glowing wavy line across the frame (plate px), a = alpha
export function ringLine(g, x0, x1, y, t, a = 1, amp = 10) { if (a <= 0) return; g.save(); g.globalAlpha *= a;
  for (const [w, c] of [[16, 'rgba(255,255,255,0.25)'], [7, 'rgba(255,250,170,0.75)'], [3, '#FFFFFF']]) { g.beginPath();
    for (let x = x0; x <= x1; x += 8) { const yy = y + amp * sin(x * 0.09 + t * 40) * (0.6 + 0.4 * sin(x * 0.013 + t * 3)); x === x0 ? g.moveTo(x, yy) : g.lineTo(x, yy); }
    g.lineWidth = w; g.strokeStyle = c; g.lineCap = 'round'; g.stroke(); }
  g.restore(); }

// the hand holding the phone from below (screen coords): the palm + sleeve under the phone's bottom edge, three fingertips curled over the right edge,
// the thumb from the palm up onto the volume knob (tip at T)
function grip(g, B, Rt, T, sk, top) { const ink = INK;
  g.fillStyle = top; g.beginPath(); g.moveTo(B[0] - 60, B[1] + 130); g.lineTo(B[0] + 150, B[1] + 130); g.lineTo(B[0] + 330, B[1] + 700); g.lineTo(B[0] - 120, B[1] + 700); g.closePath(); g.fill(); g.lineWidth = 8; g.strokeStyle = ink; g.stroke();
  g.fillStyle = sk; g.beginPath(); g.moveTo(B[0] - 150, B[1] - 20); g.quadraticCurveTo(B[0] - 170, B[1] + 120, B[0] - 50, B[1] + 150); g.lineTo(B[0] + 160, B[1] + 150); g.quadraticCurveTo(B[0] + 250, B[1] + 90, B[0] + 220, B[1] - 40); g.quadraticCurveTo(B[0] + 40, B[1] + 10, B[0] - 150, B[1] - 20); g.closePath(); g.fill(); g.stroke();
  for (let i = 0; i < 3; i++) { const y = Rt[1] + i * 84; g.fillStyle = sk; g.beginPath(); g.ellipse(Rt[0] + 6, y, 34, 40, 0, 0, 7); g.fill(); g.lineWidth = 6; g.stroke(); g.fillStyle = shade(sk, 0.3); g.beginPath(); g.ellipse(Rt[0] - 8, y - 8, 12, 14, 0, 0, 7); g.fill(); }
  const th0 = [B[0] - 110, B[1] + 40]; g.lineCap = 'round'; g.strokeStyle = ink; g.lineWidth = 92; g.beginPath(); g.moveTo(th0[0], th0[1]); g.quadraticCurveTo(T[0] - 120, (th0[1] + T[1]) / 2, T[0], T[1]); g.stroke();
  g.strokeStyle = sk; g.lineWidth = 78; g.stroke(); g.fillStyle = shade(sk, 0.35); g.beginPath(); g.ellipse(T[0] + 4, T[1] - 6, 18, 22, 0, 0, 7); g.fill(); }

// ---------- phoneBoard: the volume goes all the way up ----------
export function phoneBoard(g, u, o = {}) { const H = HERO(), k = ss((u - (o.upAt0 ?? 0.3)) / ((o.upAt1 ?? 1.2) - (o.upAt0 ?? 0.3))), v = lerp(0.55, 1, k), mx = v > 0.97 ? 1 : 0, sh = mx * 5 * sin(u * 70);
  // the sidewalk behind, out of focus: sky, trees, the picket fence, the sidewalk
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#3C8CF0'], [0.45, '#8FD0FF'], [0.46, '#3FAF4A'], [0.62, '#2E8A3E'], [0.63, '#C9CCD6'], [1, '#9EA3B4']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 6; i++) { glow(g, 120 + i * 190 + 30 * sin(u + i), 640 + 40 * rnd(i), 170, i % 2 ? 'rgba(40,140,60,0.9)' : 'rgba(30,110,50,0.9)', 0.8); }
  g.fillStyle = 'rgba(255,255,255,0.55)'; for (let i = 0; i < 16; i++) g.fillRect(i * 70 + ((u * 120) % 70) - 70, 1010, 22, 150);
  g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(0, 0, 1080, 1920);
  // the phone (tilted, held in his hand from the lower right)
  g.save(); g.translate(560 + sh, 960 + 0.6 * sh); g.rotate(-0.08 + 0.02 * sin(u * 2)); const PW = 470, PH = 900;
  g.fillStyle = 'rgba(0,0,0,0.3)'; rr(g, -PW / 2 + 24, -PH / 2 + 30, PW, PH, 60); g.fill();
  rr(g, -PW / 2, -PH / 2, PW, PH, 60); g.fillStyle = '#1A1A24'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  rr(g, -PW / 2 + 22, -PH / 2 + 22, PW - 44, PH - 44, 42); g.fillStyle = lin(g, 0, -PH / 2, 0, PH / 2, [[0, '#2A1A5A'], [0.6, '#5A1A7A'], [1, '#B02A7A']]); g.fill();
  // album art: a pulsing equalizer
  rr(g, -170, -360, 340, 300, 26); g.fillStyle = lin(g, -170, -360, 170, -60, [[0, '#FFB23A'], [1, '#FF4FA3']]); g.fill();
  for (let i = 0; i < 9; i++) { const hh = 40 + 180 * abs(sin(u * (5 + i) + i)) * (0.5 + 0.5 * v); g.fillStyle = i % 2 ? '#FFFFFF' : '#2A1A5A'; g.fillRect(-150 + i * 34, -80 - hh, 24, hh); }
  rr(g, -170, -20, 340, 12, 6); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fill(); rr(g, -170, -20, 340 * fr(u * 0.05 + 0.3), 12, 6); g.fillStyle = '#FFFFFF'; g.fill();
  // the volume bar (horizontal, big): fills to MAX, orange -> red
  const bx = -180, by = 150, bw = 360, bh = 54, col = v > 0.85 ? '#FF2A3A' : v > 0.7 ? '#FF8A2A' : '#4FE3FF';
  rr(g, bx, by, bw, bh, 27); g.fillStyle = 'rgba(255,255,255,0.22)'; g.fill(); rr(g, bx, by, bw * v, bh, 27); g.fillStyle = col; g.fill();
  if (v > 0.85) glow(g, bx + bw * v, by + bh / 2, 140, 'rgba(255,60,60,0.9)', 0.5 + 0.3 * sin(u * 20));
  const kx = bx + bw * v; g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(kx, by + bh / 2, 40, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
  // the speaker icon + sound arcs (more arcs as it rises)
  g.save(); g.translate(-120, 300); g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(-40, -20); g.lineTo(-14, -20); g.lineTo(16, -48); g.lineTo(16, 48); g.lineTo(-14, 20); g.lineTo(-40, 20); g.closePath(); g.fill();
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 10; g.lineCap = 'round'; for (let i = 0; i < 1 + floorN(v * 4); i++) { g.beginPath(); g.arc(20, 0, 34 + i * 26, -0.8, 0.8); g.stroke(); } g.restore();
  rr(g, 0, 262, 170, 76, 20); g.fillStyle = mx ? '#FF2A3A' : 'rgba(255,255,255,0.2)'; g.fill(); fitText(g, mx ? 'MAX' : 'VOL', 85, 300, 150, 60, { col: '#FFFFFF' });
  g.restore();
  // the hand: fingers wrap the left edge, the thumb rides the knob (its tip on the knob, in board coords)
  const a = -0.08 + 0.02 * sin(u * 2), kxw = 560 + sh + cos(a) * kx - sin(a) * (by + bh / 2), kyw = 960 + 0.6 * sh + sin(a) * kx + cos(a) * (by + bh / 2);
  const pB = [560 + sh + 0.08 * 450, 960 + 0.6 * sh + PH0 / 2 - 10], pR = [560 + sh + PW0 / 2 - 4, 960 + 0.6 * sh + 40];
  grip(g, pB, pR, [kxw + 14, kyw + 34], H.skin, H.top);
  if (v > 0.75) notes(g, 560, 560, 2.2, u, 6, 1, 1);
  if (v > 0.75) notes(g, 520, 600, 2.0, u + 0.4, 5, -1, 3);
  vig(g, 0.35); grain(g, u); }
const floorN = (x) => Math.floor(x), PW0 = 470, PH0 = 900;

// ---------- earBoard: inside his ear, the tiny hairs that catch sound ----------
export function earBoard(g, u, o = {}) { const snap = o.mode === 'snap', sa = o.snapAt ?? 0.6, br = snap ? ss((u - sa) / 0.12) : 0, loud = snap ? 1 : 0.35;
  // the coral tunnel (bright): a warm glow at the far end, ribbed walls
  g.fillStyle = rad(g, 540, 820, 40, 1200, [[0, '#FFE6A8'], [0.25, '#FF9A7A'], [0.6, '#F0507A'], [1, '#8A1E5A']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 7; i++) { const R = 160 + i * 150 + ((u * 90) % 150); g.strokeStyle = `rgba(255,200,190,${0.25 * (1 - R / 1250)})`; g.lineWidth = 18; g.beginPath(); g.ellipse(540, 820, R, R * 0.8, 0, 0, 7); g.stroke(); }
  // sound waves rolling in from the far end (cyan, or red + bigger when loud)
  for (let i = 0; i < 5; i++) { const k = fr(u * (snap ? 1.6 : 0.9) + i / 5), R = 60 + 900 * k; g.strokeStyle = snap ? `rgba(255,40,70,${0.85 * (1 - k)})` : `rgba(80,230,255,${0.8 * (1 - k)})`; g.lineWidth = (snap ? 26 : 14) * (1 - 0.5 * k);
    g.beginPath(); g.arc(540, 820, R, 0.15 * PI, 0.85 * PI); g.stroke(); }
  // the floor membrane (pink-lilac, depth) with two rows of hair cells
  g.fillStyle = lin(g, 0, 1300, 0, 1920, [[0, '#F7A6C8'], [1, '#C0508A']]); g.beginPath(); g.moveTo(0, 1360); g.quadraticCurveTo(540, 1250, 1080, 1360); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.closePath(); g.fill();
  g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  for (const [row, y0, sz] of [[0, 1330, 0.8], [1, 1560, 1.15]]) { for (let i = 0; i < 7; i++) { const x = 90 + i * 150 + row * 70, n = (i + row * 7),
      wave = sin(u * 9 - i * 0.7 + row) * (snap ? 0.25 : 0.32), bend = snap ? 0.45 + 0.6 * ss((u - 0.05) / max(0.1, sa - 0.05)) : 0, a = (wave + bend) * sz, Lh = 210 * sz, broke = br > 0.5 && (n % 3 !== 1);
      const tx = x + sin(a) * Lh, ty = y0 - cos(a) * Lh;
      g.strokeStyle = INK; g.lineWidth = 34 * sz; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y0); g.quadraticCurveTo(x + sin(a) * Lh * 0.3, y0 - Lh * 0.6, broke ? lerp(x, tx, 0.5) : tx, broke ? lerp(y0, ty, 0.5) : ty); g.stroke();
      g.strokeStyle = broke ? '#C8A0B0' : '#FFF4E8'; g.lineWidth = 24 * sz; g.stroke();
      if (!broke) { for (let j = -2; j <= 2; j++) { g.strokeStyle = '#7A3AD8'; g.lineWidth = 7 * sz; g.beginPath(); g.moveTo(tx, ty); g.lineTo(tx + (j * 9 + sin(a) * 40) * sz, ty - (34 - abs(j) * 4) * sz); g.stroke(); } }
      else { const fx = x + (70 + 30 * rnd(n)) * sz * (rnd(n + 3) > 0.5 ? 1 : -1), fy = y0 + 10; g.save(); g.translate(fx, fy - 10 * sz); g.rotate(1.45 * (rnd(n + 3) > 0.5 ? 1 : -1)); g.strokeStyle = INK; g.lineWidth = 30 * sz; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -Lh * 0.5); g.stroke(); g.strokeStyle = '#E0C0C8'; g.lineWidth = 20 * sz; g.stroke(); g.restore();
        const fl = 1 - cl((u - sa) / 0.35); if (fl > 0) { glow(g, lerp(x, tx, 0.5), lerp(y0, ty, 0.5), 90 * sz, 'rgba(255,255,255,0.95)', fl); g.strokeStyle = `rgba(255,255,255,${fl})`; g.lineWidth = 6; for (let q = 0; q < 6; q++) { const aa = q * 1.05; g.beginPath(); g.moveTo(lerp(x, tx, 0.5) + cos(aa) * 30, lerp(y0, ty, 0.5) + sin(aa) * 30); g.lineTo(lerp(x, tx, 0.5) + cos(aa) * 80, lerp(y0, ty, 0.5) + sin(aa) * 80); g.stroke(); } } }
      g.fillStyle = 'rgba(80,20,60,0.25)'; g.beginPath(); g.ellipse(x, y0 + 4, 26 * sz, 8 * sz, 0, 0, 7); g.fill(); } }
  // the label sign (fits its box by construction)
  rr(g, 300, 250, 480, 120, 30); g.fillStyle = 'rgba(30,10,50,0.8)'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#FFFFFF'; g.stroke();
  fitText(g, 'TINY HAIRS', 540, 310, 420, 80, { col: snap && br > 0.5 ? '#FF5A6A' : '#FFFFFF' });
  if (loud > 0.5) glow(g, 540, 820, 380, 'rgba(255,30,60,0.6)', 0.25 + 0.15 * sin(u * 18));
  vig(g, 0.35); grain(g, u); }

// ---------- wallBoard: the gag insert, his fist pounds the shared wall ----------
export function wallBoard(g, u, o = {}) { const H = HERO(), hits = o.hits || [0.15, 0.55, 0.95], hk = (t) => { let k = 0; for (const h of hits) { const q = t - h; if (q > -0.18 && q < 0.22) k = max(k, q < 0 ? 1 - (-q / 0.18) : 1 - q / 0.22); } return ss(k); };
  const kN = hk(u), last = hits.filter((h) => u >= h).pop(), q = last == null ? 9 : u - last, jolt = q < 0.25 ? (1 - q / 0.25) : 0;
  // the wall (his bedroom: periwinkle plaster, light from the window at the right), the triangle poster, notes pour through from the brother's side (left)
  g.fillStyle = lin(g, 0, 0, 1080, 0, [[0, '#4A5ACF'], [0.6, '#6A7AE8'], [1, '#8A98F4']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 80; i++) { g.fillStyle = `rgba(255,255,255,${0.04 + 0.04 * rnd(i)})`; g.beginPath(); g.arc(rnd(i + 1) * 1080, rnd(i + 7) * 1920, 8 + 20 * rnd(i + 3), 0, 7); g.fill(); }
  g.save(); g.translate(330, 640 - 26 * jolt); g.rotate(-0.04 + 0.06 * jolt * sin(u * 40));
  rr(g, -190, -250, 380, 500, 10); g.fillStyle = '#1F8A5A'; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#F4F0E4'; g.beginPath(); g.moveTo(0, -170); g.lineTo(130, 170); g.lineTo(-130, 170); g.closePath(); g.fill(); g.lineWidth = 6; g.stroke(); g.restore();
  g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(0, 1700, 1080, 220);
  notes(g, -10, 1250, 2.4, u, 6, 1, 2); notes(g, -10, 900, 2.0, u + 0.3, 4, 1, 5);
  for (let i = 0; i < 3; i++) { const k = fr(u * 2.1 + i / 3); g.strokeStyle = `rgba(255,255,255,${0.5 * (1 - k)})`; g.lineWidth = 8; g.beginPath(); g.arc(-60, 1100, 120 + 300 * k, -0.9, 0.9); g.stroke(); }
  // the contact point on the wall: rings + dust + a dent shadow on every hit
  const C = [700, 1080];
  if (jolt > 0) { for (let i = 0; i < 3; i++) { g.strokeStyle = `rgba(255,255,255,${0.9 * jolt})`; g.lineWidth = 10; g.beginPath(); g.arc(C[0], C[1], 150 + i * 70 + 120 * (1 - jolt), 0, 7); g.stroke(); }
    for (let i = 0; i < 10; i++) { const a = i * 0.63, d = 180 + 220 * (1 - jolt); g.fillStyle = `rgba(240,240,255,${0.8 * jolt})`; g.beginPath(); g.arc(C[0] + cos(a) * d, C[1] + sin(a) * d, 10, 0, 7); g.fill(); } }
  g.fillStyle = 'rgba(20,20,60,0.25)'; g.beginPath(); g.ellipse(C[0] + 20, C[1] + 30, 170 * (0.6 + 0.4 * kN), 130 * (0.6 + 0.4 * kN), 0, 0, 7); g.fill();
  // the fist + forearm from the lower right: pulled back (bigger, lower right) between hits, the knuckles flat on the wall on a hit
  const s = lerp(1.3, 1.0, kN), fx = lerp(C[0] + 170, C[0], kN), fy = lerp(C[1] + 330, C[1], kN), sk = H.skin, dk = shade(sk, -0.3);
  g.save(); g.translate(fx, fy); g.scale(s, s); g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 10;
  g.fillStyle = H.top; g.beginPath(); g.moveTo(10, 120); g.lineTo(330, 900); g.lineTo(620, 780); g.lineTo(200, 40); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = sk; g.beginPath(); g.moveTo(60, 60); g.lineTo(300, 520); g.lineTo(480, 440); g.lineTo(210, -20); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.roundRect(-150, -130, 330, 260, 70); g.fill(); g.stroke();
  for (let i = 0; i < 4; i++) { g.fillStyle = sk; g.beginPath(); g.ellipse(-110 + i * 76, -118, 44, 34, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = shade(sk, 0.3); g.beginPath(); g.ellipse(-120 + i * 76, -128, 16, 10, 0, 0, 7); g.fill(); }
  g.strokeStyle = dk; g.lineWidth = 7; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(-148 + i * 76, -90); g.lineTo(-148 + i * 76, -30); g.stroke(); }
  g.fillStyle = sk; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.roundRect(-150, -10, 250, 74, 37); g.fill(); g.stroke();
  g.fillStyle = shade(sk, 0.3); g.beginPath(); g.ellipse(70, 26, 22, 14, 0, 0, 7); g.fill();
  if (kN > 0.8) { g.fillStyle = 'rgba(255,255,255,0.8)'; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-150 + i * 76, -165); g.lineTo(-130 + i * 76, -200); g.lineTo(-110 + i * 76, -165); g.closePath(); g.fill(); } }
  g.restore();
  vig(g, 0.3); grain(g, u); }
