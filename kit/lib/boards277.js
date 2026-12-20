// kit/lib/boards277.js (W6b 12-20, K2 rebuild): s277 "What If You Dropped Your Phone on Your Face" boards + plate-px props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s277-dropped-phone-on-face\facts.md): the nasal bones are the thinnest facial bones; a hard hit on the bridge breaks them; the nose bleeds and swells;
// a doctor numbs it and pushes the bone back into place (closed reduction); a splint is taped over the nose for about a week. No text, no numbers, no gore.
//   slamBoard  a face from the front in a dark room: a tired hand trembles a phone above the nose (o.tremble), the fingers open (o.slip), the phone drops (accelerating),
//              its corner hits the nose bridge (o.hit): a hit star, the cutaway ring shows the thin nose bones cracking
//   boneBoard  a nose cutaway: the crooked bone, two thumbs press in (o.push), it snaps straight with a pop and a green glow
// Plate-px props: noseHurt (the swelling + the drips on a real-look head: blood on o.bleed, swell 0..1, o.golf dimples), splint (the tape + the metal splint), clipBubble (the phone-clip joke)
import { INK, cl, ss, lerp, fr, grain, vig, rad, lin, shade, rnd } from './boards.js';
import { glow } from '../wide/v3cplates.js';
const { sin, cos, max, min, PI, abs } = Math;
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const bg = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1300, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };
const star = (g, x, y, R, n, k) => { g.beginPath(); for (let i = 0; i < 2 * n; i++) { const a = i * PI / n - PI / 2, r = i % 2 ? R * k : R; g.lineTo(x + r * cos(a), y + r * sin(a)); } g.closePath(); };
// a phone from the back/front at (x, y), rotated a, scale s (length 520 s), lit screen
function phone(g, x, y, s, a, o = {}) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.lineJoin = 'round';
  rr(g, -150, -260, 300, 520, 40); g.fillStyle = INK; g.fill(); rr(g, -138, -248, 276, 496, 30); g.fillStyle = o.back ? '#2E3A58' : '#101624'; g.fill();
  if (!o.back) { rr(g, -128, -236, 256, 472, 22); g.fillStyle = lin(g, 0, -236, 0, 236, [[0, '#5AA8FF'], [1, '#9A6AFF']]); g.fill(); g.fillStyle = 'rgba(255,255,255,0.2)'; for (let i = 0; i < 4; i++) { rr(g, -100, -190 + i * 100, 200, 60, 12); g.fill(); } }
  else { g.fillStyle = '#1B2236'; ell(g, -70, -190, 44, 44); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke(); }
  g.restore(); }
// the hand holding the phone from above (the fingers open at slip)
function hand(g, x, y, open, tr, skin) { g.save(); g.translate(x + tr, y); g.lineCap = 'round'; g.lineJoin = 'round';
  g.fillStyle = INK; rr(g, -78, -1100, 156, 900, 70); g.fill(); g.fillStyle = skin; rr(g, -66, -1088, 132, 876, 60); g.fill();   // the forearm coming down from the top
  g.fillStyle = INK; ell(g, 0, -170, 120, 96); g.fill(); g.fillStyle = skin; ell(g, 0, -170, 108, 84); g.fill();   // the palm
  for (const sd of [-1, 1]) { const ang = sd * (0.5 + 0.7 * open); g.save(); g.translate(sd * 100, -160); g.rotate(ang); g.fillStyle = INK; rr(g, -26, -10, 52, 180, 26); g.fill(); g.fillStyle = skin; rr(g, -19, -3, 38, 166, 20); g.fill(); g.restore(); }
  g.restore(); }
export function slamBoard(g, u, o = {}) { const sk = o.skin || '#E0A47A', tr = o.tremble ?? 0.2, sl = o.slip ?? 1.2, hit = o.hit ?? 2.0, fall = cl((u - sl) / (hit - sl)), f2 = fall * fall;
  bg(g, '#2A3A6A', '#070B1C'); for (let i = 0; i < 24; i++) { g.fillStyle = `rgba(160,190,255,${0.12 + 0.12 * sin(u * 2 + i)})`; ell(g, rnd(i + 3) * 1080, rnd(i + 51) * 1900, 3, 3); g.fill(); }
  // the face, front view, in the dark (a pillow glow behind)
  glow(g, 540, 1180, 520, 'rgba(150,200,255,1)', 0.18); g.fillStyle = '#EDE6F8'; rr(g, 40, 1500, 1000, 420, 120); g.fill(); g.fillStyle = INK; g.beginPath(); g.ellipse(540, 1160, 330, 430, 0, 0, 7); g.fill(); g.fillStyle = sk; g.beginPath(); g.ellipse(540, 1160, 316, 416, 0, 0, 7); g.fill();
  g.fillStyle = lin(g, 220, 0, 860, 0, [[0, 'rgba(255,255,255,0.12)'], [0.5, 'rgba(255,255,255,0)'], [1, 'rgba(0,0,0,0.25)']]); g.beginPath(); g.ellipse(540, 1160, 316, 416, 0, 0, 7); g.fill();
  const lit = 0.25 + 0.3 * (1 - fall); glow(g, 540, 1000, 430, 'rgba(120,170,255,1)', lit);   // the screen glow on his face
  for (const sd of [-1, 1]) { g.fillStyle = '#FFFFFF'; ell(g, 540 + sd * 120, 1040, 52, 40); g.fill(); g.strokeStyle = INK; g.lineWidth = 9; g.stroke(); g.fillStyle = '#3A2A1E'; ell(g, 540 + sd * 120, 1036 - 6 * fall, 24, 24); g.fill(); g.fillStyle = INK; ell(g, 540 + sd * 120, 1036 - 6 * fall, 12, 12); g.fill(); }
  g.strokeStyle = INK; g.lineWidth = 12; g.lineCap = 'round'; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(540 + sd * 70, 970); g.quadraticCurveTo(540 + sd * 120, 940 - 10 * fall, 540 + sd * 190, 962); g.stroke(); }   // brows
  g.strokeStyle = shade(sk, -0.3); g.lineWidth = 14; g.beginPath(); g.moveTo(520, 1050); g.quadraticCurveTo(500, 1170, 480, 1230); g.quadraticCurveTo(540, 1260, 600, 1230); g.stroke();   // the nose
  g.fillStyle = '#7A2A2A'; g.beginPath(); g.ellipse(540, 1360, 80, 18 + 10 * fall, 0, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();   // the mouth (opens at the hit)
  // the phone: trembles above the face, then drops; the corner ends up on the nose bridge
  const hy0 = 500, y = lerp(hy0, 1125, f2), a = lerp(-0.1, 0.55, ss(fall * 1.2)), tw = u < sl ? 14 * sin(u * 38) * ss((u - tr) / 0.5) : 0, px = 540 + tw * 0.5 + lerp(0, 4, fall);
  if (u < sl + 0.05) hand(g, px, hy0 - 40 + 6 * sin(u * 30) * ss((u - tr) / 0.5), ss((u - sl) / 0.12), tw, sk);
  phone(g, px, y, 0.78, a, { back: 0 });
  const hh = ss((u - hit) / 0.1) * (1 - ss((u - hit - 0.9) / 0.5));
  if (hh > 0) { glow(g, 560, 1150, 360, 'rgba(255,230,120,1)', 0.7 * hh); g.save(); g.globalAlpha = hh; g.fillStyle = INK; star(g, 560, 1150, 250 * (0.7 + 0.3 * hh), 10, 0.45); g.fill(); g.fillStyle = '#FFE14A'; star(g, 560, 1150, 214 * (0.7 + 0.3 * hh), 10, 0.45); g.fill(); g.fillStyle = '#FF7A2A'; star(g, 560, 1150, 130 * hh, 10, 0.5); g.fill(); g.restore(); }
  // the cutaway ring: the two thin nose bones crack
  const cu = ss((u - hit - 0.25) / 0.3); if (cu > 0) { g.save(); g.globalAlpha = cu; const cx = 790, cy = 520, R = 250; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fillStyle = '#16203A'; g.fill(); g.clip();
    g.fillStyle = shade(sk, -0.1); g.fillRect(cx - R, cy + 40, 2 * R, R); g.fillStyle = shade(sk, 0.1); g.beginPath(); g.moveTo(cx - 150, cy + 220); g.quadraticCurveTo(cx - 30, cy - 110, cx, cy - 130); g.quadraticCurveTo(cx + 30, cy - 110, cx + 150, cy + 220); g.fill();
    const cr = ss((u - hit - 0.4) / 0.15); g.strokeStyle = '#FFFFFF'; g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - 20, cy - 90); g.lineTo(cx - 90, cy + 130); g.moveTo(cx + 20, cy - 90); g.lineTo(cx + 90 + 18 * cr, cy + 130); g.stroke();
    if (cr > 0) { g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(cx - 74, cy + 10); g.lineTo(cx - 40, cy + 36); g.lineTo(cx - 80, cy + 62); g.stroke(); g.strokeStyle = '#FF3A2A'; g.lineWidth = 6; g.beginPath(); g.moveTo(cx - 74, cy + 10); g.lineTo(cx - 40, cy + 36); g.lineTo(cx - 80, cy + 62); g.stroke(); }
    g.restore(); g.lineWidth = 14; g.strokeStyle = INK; g.beginPath(); g.arc(790, 520, 250, 0, 7); g.stroke(); g.lineWidth = 6; g.strokeStyle = '#E8EEF4'; g.beginPath(); g.arc(790, 520, 260, 0, 7); g.stroke(); }
  vig(g, 0.5, 480, 1250); grain(g, u); }
export function boneBoard(g, u, o = {}) { const sk = o.skin || '#E0A47A', ps = o.push ?? 1.0, k = ss((u - ps) / 0.18), th = ss((u - (ps - 0.7)) / 0.6), pop = ss((u - ps - 0.15) / 0.12) * (1 - ss((u - ps - 0.9) / 0.5));
  bg(g, '#BFE8F0', '#3E8FB0'); g.fillStyle = INK; g.beginPath(); g.ellipse(540, 980, 380, 620, 0, 0, 7); g.fill(); g.fillStyle = sk; g.beginPath(); g.ellipse(540, 980, 366, 606, 0, 0, 7); g.fill();
  g.fillStyle = lin(g, 180, 0, 900, 0, [[0, 'rgba(255,255,255,0.14)'], [1, 'rgba(0,0,0,0.25)']]); g.beginPath(); g.ellipse(540, 980, 366, 606, 0, 0, 7); g.fill();
  // the cutaway window on the nose bridge: crooked bones (shifted right), then straight
  const off = lerp(70, 0, k); g.save(); g.beginPath(); rr(g, 300, 560, 480, 640, 60); g.clip(); g.fillStyle = '#7A1E30'; g.fillRect(300, 560, 480, 640); g.fillStyle = rad(g, 540, 800, 20, 420, [[0, '#F2A0A0'], [1, '#A0404E']]); g.fillRect(300, 560, 480, 640);
  g.strokeStyle = INK; g.lineWidth = 62; g.lineCap = 'round'; g.beginPath(); g.moveTo(540 + off * 0.6, 620); g.lineTo(540 + off, 1000); g.stroke(); g.strokeStyle = '#F4F0E6'; g.lineWidth = 46; g.stroke();   // the nose bone
  g.strokeStyle = '#D8D0BE'; g.lineWidth = 10; g.beginPath(); g.moveTo(540 + off * 0.6 - 10, 640); g.lineTo(540 + off - 12, 980); g.stroke();
  g.strokeStyle = INK; g.lineWidth = 56; g.beginPath(); g.moveTo(540 + off, 1000); g.lineTo(540 + off * 0.4, 1180); g.stroke(); g.strokeStyle = '#E6DEC8'; g.lineWidth = 40; g.stroke(); g.restore();
  g.lineWidth = 14; g.strokeStyle = INK; rr(g, 300, 560, 480, 640, 60); g.stroke();
  // two big thumbs press in from both sides
  for (const sd of [-1, 1]) { const x = 540 + sd * lerp(520, 190 - (sd > 0 ? 0 : 0) + 30 * k * sd * -1 * 0, th), y = 940; g.save(); g.translate(x, y); g.scale(sd, 1); g.fillStyle = INK; rr(g, -40, -80, 460, 160, 80); g.fill(); g.fillStyle = shade(sk, 0.05); rr(g, -30, -70, 440, 140, 70); g.fill(); g.fillStyle = 'rgba(255,255,255,0.35)'; ell(g, 150, -24, 70, 12); g.fill(); g.restore(); }
  if (pop > 0) { glow(g, 540, 900, 380, 'rgba(160,255,190,1)', 0.7 * pop); g.save(); g.globalAlpha = pop; g.fillStyle = INK; star(g, 540, 900, 250, 9, 0.45); g.fill(); g.fillStyle = '#9AF2B0'; star(g, 540, 900, 214, 9, 0.45); g.fill(); g.restore(); }
  vig(g, 0.35, 520, 1300); grain(g, u); }
// the swollen nose + blood drips on a real-look head (plate px): (x, y) = the head centre, r = head radius, f = facing; sw 0..1 the swelling, bl 0..1 the drips, golf 0..1 dimples, t = time
export function noseHurt(g, x, y, r, f, t, sw = 0, bl = 0, golf = 0, skin = '#E0A47A') { const nx = x + 0.1 * r * f, ny = y + 0.3 * r;
  if (bl > 0) { g.save(); g.fillStyle = '#C81E2A'; for (let i = 0; i < 2; i++) { const p = fr(t * 0.9 + i / 2), dx = (i ? 0.09 : -0.07) * r; g.globalAlpha = bl * (1 - 0.6 * p); ell(g, nx + dx, ny + 0.32 * r + 0.65 * r * p, 0.05 * r, 0.09 * r); g.fill(); } g.globalAlpha = bl; g.fillStyle = '#C81E2A'; ell(g, nx, ny + 0.2 * r, 0.1 * r, 0.04 * r); g.fill(); g.restore(); }
  if (sw > 0) { const R = r * (0.12 + 0.34 * sw); g.save(); g.fillStyle = INK; ell(g, nx, ny, R + 0.03 * r, R * 0.92 + 0.03 * r); g.fill(); g.fillStyle = golf > 0 ? '#F6E6EA' : '#E8606A'; ell(g, nx, ny, R, R * 0.92); g.fill(); g.fillStyle = 'rgba(255,255,255,0.45)'; ell(g, nx - 0.3 * R, ny - 0.35 * R, 0.28 * R, 0.16 * R, -0.5); g.fill();
    if (golf > 0) { g.globalAlpha = golf; g.fillStyle = 'rgba(140,120,130,0.55)'; for (let i = 0; i < 9; i++) { const a = i * 2.4, d = 0.6 * R * ((i * 0.37) % 1); ell(g, nx + d * cos(a), ny + d * sin(a), 0.09 * R, 0.09 * R); g.fill(); } g.fillStyle = '#E8606A'; ell(g, nx, ny, R, R * 0.92); g.globalAlpha = 0.18 * golf; g.fill(); }
    g.restore(); } }
// a nose splint: tape across the bridge + a thin metal plate (plate px), facing f, around the head centre
export function splint(g, x, y, r, f, k = 1) { if (k <= 0) return; g.save(); g.globalAlpha = k; const nx = x + 0.1 * r * f, ny = y + 0.45 * r; g.translate(nx, ny); g.rotate(0.05 * f);
  g.fillStyle = INK; g.beginPath(); g.roundRect(-0.2 * r, -0.36 * r, 0.4 * r, 0.62 * r, 0.08 * r); g.fill(); g.fillStyle = '#C9CED6'; g.beginPath(); g.roundRect(-0.16 * r, -0.32 * r, 0.32 * r, 0.54 * r, 0.06 * r); g.fill();
  g.fillStyle = INK; g.beginPath(); g.roundRect(-0.5 * r, -0.12 * r, 1.0 * r, 0.26 * r, 0.04 * r); g.fill(); g.fillStyle = '#F4E8D0'; g.beginPath(); g.roundRect(-0.47 * r, -0.09 * r, 0.94 * r, 0.2 * r, 0.03 * r); g.fill();   // the tape
  g.strokeStyle = 'rgba(160,130,90,0.5)'; g.lineWidth = 0.02 * r; g.beginPath(); g.moveTo(-0.45 * r, 0); g.lineTo(0.45 * r, 0); g.stroke(); g.restore(); }
// the phone clip joke bubble (plate px) centred (x, y), radius R: three heads on a row; a phone drops on each face in turn, a star, loop
export function clipBubble(g, x, y, R, t, k = 1) { if (k <= 0) return; g.save(); g.globalAlpha = k; g.translate(x, y); g.beginPath(); g.arc(0, 0, R, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(0, 0, R * 0.95, 0, 7); g.fillStyle = lin(g, 0, -R, 0, R, [[0, '#8AD0FF'], [1, '#F4E2FF']]); g.fill(); g.clip();
  g.fillStyle = '#6A4AE0'; g.fillRect(-R, R * 0.45, 2 * R, R);   // the ground
  [['#E0A47A', -0.58], ['#8A5A3A', 0], ['#F2C8A0', 0.58]].forEach(([sk, dx], i) => { const cx = dx * R, cy = R * 0.1, ph = ((t * 0.8 + i * 0.33) % 1), drop = ss(ph / 0.45), hit = ph > 0.45 ? 1 - ss((ph - 0.45) / 0.4) : 0;
    g.fillStyle = INK; ell(g, cx, cy + 0.42 * R, 0.17 * R, 0.2 * R); g.fill(); g.fillStyle = ['#E8503A', '#3A8AE8', '#3AAF6A'][i]; ell(g, cx, cy + 0.42 * R, 0.14 * R, 0.17 * R); g.fill();
    g.fillStyle = INK; ell(g, cx, cy, 0.2 * R, 0.23 * R); g.fill(); g.fillStyle = sk; ell(g, cx, cy, 0.17 * R, 0.2 * R); g.fill();
    g.fillStyle = INK; ell(g, cx - 0.06 * R, cy - 0.03 * R, 0.028 * R, hit > 0.3 ? 0.012 * R : 0.04 * R); g.fill(); ell(g, cx + 0.06 * R, cy - 0.03 * R, 0.028 * R, hit > 0.3 ? 0.012 * R : 0.04 * R); g.fill(); ell(g, cx, cy + 0.1 * R, 0.04 * R, hit > 0.3 ? 0.05 * R : 0.015 * R); g.fill();
    const py = lerp(-0.95 * R, cy - 0.12 * R, drop * drop); if (ph < 0.62) { g.save(); g.translate(cx, py); g.rotate(0.4 * (1 - drop)); g.fillStyle = INK; g.beginPath(); g.roundRect(-0.075 * R, -0.13 * R, 0.15 * R, 0.26 * R, 0.025 * R); g.fill(); g.fillStyle = '#5AA8FF'; g.beginPath(); g.roundRect(-0.06 * R, -0.11 * R, 0.12 * R, 0.22 * R, 0.02 * R); g.fill(); g.restore(); }
    if (hit > 0) { g.save(); g.globalAlpha = hit; g.fillStyle = INK; star(g, cx, cy - 0.05 * R, 0.2 * R, 7, 0.45); g.fill(); g.fillStyle = '#FFE14A'; star(g, cx, cy - 0.05 * R, 0.16 * R, 7, 0.45); g.fill(); g.restore(); } });
  g.restore(); }
