// kit/lib/boards273.js (W4j 12-18): s273 "What If You Put On Your Shoes Without Looking" boards + 2D props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s273-put-on-shoes-spider\facts.md): black widows hide in shoes left out undisturbed; a bite = a sharp pinch; cramps start near the bite and
// spread; the belly can go rigid; hospital pain + spasm medicine. The spider is shown on boards only, never crawling on him. No text, no numbers.
//   stepBoard   the back step at dusk: the red sneakers drop onto the step (o.land), night falls, the porch light glows, a tiny dark dot slips into one (o.dot)
//   pinchBoard  the sidewalk at shoe height: his red sneaker walks; on o.pinch a stab burst at the toe, the foot jerks up and shakes
//   crampBoard  under his desk: his leg (thigh, knee, calf, sneaker); a red cramp glow starts at the foot (o.start) and climbs up to the thigh (o.climb)
//   widowBoard  inside the sneaker (cut-away, moonlit): the black widow tucked in the toe, legs twitching, the red hourglass glints (o.glint)
//   tenantBoard the foot of his bed at night: his red sneakers poke out of the blanket; a little black widow with a tiny suitcase walks up, the shoe
//               wiggles (o.bump), she backs off and walks away
// Props (plate px): sneaker (side view), sneakerPair (dangling by the laces from a fist), footInsert (his bare foot on the ER blanket + the bite), widow
import { INK, cl, ss, lerp, fr, grain, vig, rad, lin, shade, rnd } from './boards.js';
import { glow } from '../wide/v3cplates.js';
const { sin, cos, max, min, PI, abs, hypot } = Math;
export const RED = '#E8283A';            // his sneakers (the same red everywhere: frame 0, the step, the street, the shoe board, the bed)
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const bg = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1300, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };
const star = (g, x, y, R, n, k) => { g.beginPath(); for (let i = 0; i < 2 * n; i++) { const a = i * PI / n - PI / 2, r = i % 2 ? R * k : R; g.lineTo(x + r * cos(a), y + r * sin(a)); } g.closePath(); };
const mix = (a, b, k) => { const p = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)], A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; };

// a sneaker from the side, sole bottom centre at (x, y), toe to the right (o.flip = toe left), length ~320 s. o.cut: the side cut open (dark inside), returns nothing
export function sneaker(g, x, y, s, a = 0, col = RED, o = {}) {
  g.save(); g.translate(x, y); g.rotate(a); g.scale(s * (o.flip ? -1 : 1), s); g.lineJoin = 'round'; g.lineCap = 'round';
  const up = () => { g.beginPath(); g.moveTo(-150, -14); g.lineTo(-152, -112); g.quadraticCurveTo(-146, -136, -116, -132); g.lineTo(-62, -116); g.quadraticCurveTo(10, -108, 58, -78); g.quadraticCurveTo(142, -62, 158, -24); g.lineTo(158, -14); g.closePath(); };
  up(); g.fillStyle = col; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  up(); g.fillStyle = lin(g, 0, -130, 0, -14, [[0, 'rgba(255,255,255,0.22)'], [0.5, 'rgba(255,255,255,0)'], [1, 'rgba(0,0,0,0.25)']]); g.fill();
  if (o.cut) { g.save(); up(); g.clip(); g.fillStyle = lin(g, -150, 0, 160, 0, [[0, '#8A7AA8'], [1, '#4A3E66']]); g.beginPath(); g.moveTo(-132, -16); g.lineTo(-134, -106); g.lineTo(-62, -98); g.quadraticCurveTo(10, -90, 54, -62); g.quadraticCurveTo(124, -50, 140, -16); g.closePath(); g.fill();
    g.fillStyle = '#D8C4A6'; rr(g, -140, -34, 286, 20, 8); g.fill(); g.restore(); }
  else { g.fillStyle = '#2A1218'; ell(g, -104, -126, 44, 11, 0.16); g.fill();
    g.strokeStyle = '#FFFFFF'; g.lineWidth = 14; g.beginPath(); g.moveTo(-126, -44); g.quadraticCurveTo(-30, -66, 64, -46); g.stroke();
    g.lineWidth = 7; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-48 + i * 26, -112 + i * 7); g.lineTo(-26 + i * 26, -94 + i * 7); g.stroke(); } }
  g.fillStyle = '#F6F4EE'; rr(g, -160, -24, 326, 32, 15); g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-150, -6); g.lineTo(156, -6); g.stroke();
  g.restore(); }
// two sneakers hanging by their laces from a fist at F (plate px), r = the head radius; drop = 0..1 falling after the release (they fall down + tumble)
export function sneakerPair(g, F, r, t, drop = 0, col = RED) { const s = r / 330, fall = drop * drop * 9 * r, sw = 0.12 * sin(t * 4);
  if (drop <= 0) { g.save(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 0.05 * r; g.lineCap = 'round'; [[-0.42, 1.15], [0.36, 1.05]].forEach(([dx, dy]) => { g.beginPath(); g.moveTo(F[0], F[1]); g.lineTo(F[0] + dx * r + sw * r, F[1] + dy * r); g.stroke(); }); g.restore(); }
  sneaker(g, F[0] - 0.42 * r + sw * r, F[1] + 1.15 * r + 0.75 * r + fall, s, 1.45 + sw + 2.2 * drop, col);
  sneaker(g, F[0] + 0.36 * r + sw * r, F[1] + 1.05 * r + 0.7 * r + 1.1 * fall, s, 1.6 - sw - 1.7 * drop, col, { flip: 1 }); }
// the black widow, side view, standing on y; dir 1 = facing right; o.walk 0..1 (leg cycle), o.bag (a tiny suitcase in front), o.eyes (cute white eye dots), o.glint 0..1 (red pulse)
export function widow(g, x, y, s, u, o = {}) { const d = o.dir || 1, wk = o.walk || 0;
  g.save(); g.translate(x, y); g.scale(s * d, s); g.lineCap = 'round'; g.lineJoin = 'round';
  for (const far of [1, 0]) for (let i = 0; i < 4; i++) { const ph = u * 13 + i * 1.6 + far * PI, st = wk * 16 * sin(ph), lf = wk * 12 * max(0, cos(ph)) + (1 - wk) * 4 * max(0, sin(u * 7 + i * 2 + far));
    const hx = 22 + (i - 1.5) * 5, hy = -44, fx = 24 + (i - 1.5) * 64 + st + far * 12, fy = -lf, kx = (hx + fx) / 2 + (i - 1.5) * 14, ky = -112 - lf + 6 * far;
    g.strokeStyle = far ? '#3A3440' : INK; g.lineWidth = far ? 7 : 9; g.beginPath(); g.moveTo(hx, hy); g.lineTo(kx, ky); g.lineTo(fx, fy); g.stroke(); }
  if (o.bag) { g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(40, -44); g.lineTo(78, -40); g.stroke(); g.fillStyle = '#B8743A'; rr(g, 66, -40, 62, 44, 8); g.fill(); g.lineWidth = 6; g.stroke();
    g.strokeStyle = '#7A4A1E'; g.lineWidth = 5; g.beginPath(); g.moveTo(66, -20); g.lineTo(128, -20); g.stroke(); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(86, -40); g.quadraticCurveTo(97, -54, 108, -40); g.stroke(); }
  g.fillStyle = INK; ell(g, -44, -58, 60, 48, -0.12); g.fill(); g.fillStyle = '#1C1620'; ell(g, -44, -58, 54, 42, -0.12); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.55)'; ell(g, -58, -80, 18, 9, -0.4); g.fill();
  const gl = o.glint || 0; g.fillStyle = mix('#D81E2A', '#FF6A5A', gl); g.beginPath(); g.moveTo(-56, -36); g.lineTo(-30, -36); g.lineTo(-43, -24); g.closePath(); g.fill(); g.beginPath(); g.moveTo(-43, -24); g.lineTo(-58, -12); g.lineTo(-28, -12); g.closePath(); g.fill();
  if (gl > 0) glow(g, -43, -24, 46, 'rgba(255,40,40,1)', 0.6 * gl);
  g.fillStyle = INK; ell(g, 24, -44, 28, 22, 0.1); g.fill(); g.fillStyle = '#221A26'; ell(g, 24, -44, 23, 17, 0.1); g.fill();
  if (o.eyes) { g.fillStyle = '#FFFFFF'; ell(g, 38, -52, 6, 7); g.fill(); ell(g, 28, -54, 5, 6); g.fill(); g.fillStyle = INK; ell(g, 40, -51, 2.6, 3.4); g.fill(); ell(g, 30, -53, 2.2, 3); g.fill(); }
  g.restore(); }
// his bare foot on the ER blanket (top view, toes up), the big toe centred near (x, y); light = the penlight spot 0..1 sweeping to the toe; bite = 0..1 (two red dots + a ring)
export function footInsert(g, x, y, s, u, skin, light = 0, bite = 0) { const lw = 12 * s, SD = shade(skin, -0.25), SL = shade(skin, 0.18);
  g.save(); g.lineJoin = 'round';
  const sole = () => { g.beginPath(); g.moveTo(x - 190 * s, y + 1400 * s); g.bezierCurveTo(x - 230 * s, y + 600 * s, x - 210 * s, y + 160 * s, x - 90 * s, y + 90 * s); g.lineTo(x + 420 * s, y + 210 * s); g.bezierCurveTo(x + 500 * s, y + 560 * s, x + 470 * s, y + 900 * s, x + 410 * s, y + 1400 * s); g.closePath(); };
  sole(); g.fillStyle = INK; g.lineWidth = 2 * lw; g.strokeStyle = INK; g.stroke(); g.fillStyle = skin; g.fill();
  sole(); g.fillStyle = lin(g, x - 220 * s, 0, x + 480 * s, 0, [[0, 'rgba(255,230,200,0.2)'], [1, 'rgba(30,10,0,0.25)']]); g.fill();
  [[150, 60, 64], [256, 100, 56], [344, 148, 48], [414, 204, 40]].forEach(([dx, dy, r]) => { ell(g, x + dx * s, y + dy * s, r * s + lw, 1.2 * r * s + lw); g.fillStyle = INK; g.fill(); ell(g, x + dx * s, y + dy * s, r * s, 1.2 * r * s); g.fillStyle = skin; g.fill();
    ell(g, x + dx * s, y + (dy - 0.5 * r) * s, 0.5 * r * s, 0.45 * r * s); g.fillStyle = SL; g.fill(); });
  ell(g, x - 10 * s, y + 40 * s, 110 * s + lw, 150 * s + lw); g.fillStyle = INK; g.fill(); ell(g, x - 10 * s, y + 40 * s, 110 * s, 150 * s); g.fillStyle = skin; g.fill();
  ell(g, x - 14 * s, y - 40 * s, 62 * s, 58 * s); g.fillStyle = SL; g.fill(); g.lineWidth = 0.5 * lw; g.strokeStyle = SD; g.stroke();
  if (light > 0) { const lx = lerp(x + 300 * s, x - 10 * s, light), ly = lerp(y + 700 * s, y + 70 * s, light); g.fillStyle = rad(g, lx, ly, 0, 260 * s, [[0, 'rgba(255,250,210,0.7)'], [1, 'rgba(255,250,210,0)']]); ell(g, lx, ly, 260 * s, 260 * s); g.fill(); }
  if (bite > 0) { const bx = x - 10 * s, by = y + 110 * s; g.fillStyle = '#C81E28'; [[-22, 0], [22, 6]].forEach(([dx, dy]) => { ell(g, bx + dx * s, by + dy * s, 11 * s * bite, 11 * s * bite); g.fill(); });
    const q = fr(u * 1.4); g.strokeStyle = `rgba(255,40,40,${0.9 * bite * (1 - q)})`; g.lineWidth = 9 * s; ell(g, bx, by, (60 + 90 * q) * s, (60 + 90 * q) * s); g.stroke(); }
  g.restore(); }

// ---------- boards ----------
export function stepBoard(g, u, o = {}) { const nk = ss((u - 0.35) / 1.1), land = o.land ?? 0.25, dot = o.dot ?? 1.15;
  g.fillStyle = lin(g, 0, 0, 0, 700, [[0, mix('#6A4AC8', '#0E1440', nk)], [1, mix('#FF9A6A', '#2A2A70', nk)]]); g.fillRect(0, 0, 1080, 720);
  if (nk > 0.2) { g.fillStyle = `rgba(255,255,230,${0.9 * nk})`; for (let i = 0; i < 14; i++) { ell(g, rnd(i) * 1080, rnd(i + 40) * 520, 3, 3); g.fill(); } glow(g, 190, 230 - 60 * nk, 120, 'rgba(255,250,220,1)', 0.5 * nk); ell(g, 190, 230 - 60 * nk, 56, 56); g.fillStyle = '#FFF6D8'; g.fill(); }
  g.fillStyle = mix('#5A78E0', '#22306A', nk); g.fillRect(0, 160, 1080, 1180); for (let j = 0; j < 14; j++) { g.fillStyle = `rgba(0,0,20,${0.16 + 0.1 * nk})`; g.fillRect(0, 200 + j * 82, 1080, 10); }   // clapboard wall
  g.fillStyle = INK; rr(g, 590, 330, 380, 1000, 10); g.fill(); g.fillStyle = mix('#D8283A', '#6A1424', nk); rr(g, 606, 346, 348, 984, 6); g.fill();   // the red back door
  g.fillStyle = 'rgba(0,0,0,0.18)'; rr(g, 640, 390, 280, 360, 8); g.fill(); rr(g, 640, 800, 280, 460, 8); g.fill(); g.fillStyle = '#F2C230'; ell(g, 920, 860, 18, 18); g.fill();
  const pl = 0.55 + 0.45 * nk; glow(g, 470, 470, 260, 'rgba(255,220,130,1)', 0.55 * pl); g.fillStyle = INK; rr(g, 440, 420, 60, 96, 14); g.fill(); g.fillStyle = '#FFE9A8'; rr(g, 450, 432, 40, 72, 10); g.fill();   // porch light
  g.fillStyle = mix('#C8C4BC', '#5A5A78', nk); g.fillRect(120, 1330, 860, 60); g.fillStyle = mix('#9A968E', '#3A3A58', nk); g.fillRect(120, 1390, 860, 130);   // top step
  g.fillStyle = mix('#B8B4AC', '#4A4A68', nk); g.fillRect(40, 1520, 1000, 54); g.fillStyle = mix('#8A867E', '#30304C', nk); g.fillRect(40, 1574, 1000, 130);   // lower step
  g.strokeStyle = INK; g.lineWidth = 8; [[120, 1330, 860, 190], [40, 1520, 1000, 184]].forEach(([a, b, c, d]) => g.strokeRect(a, b, c, d));
  g.fillStyle = mix('#3FB83A', '#14402A', nk); g.fillRect(0, 1704, 1080, 216); for (let i = 0; i < 40; i++) { g.strokeStyle = mix('#2E9A2E', '#0E3020', nk); g.lineWidth = 6; g.beginPath(); g.moveTo(i * 28, 1920); g.lineTo(i * 28 + 8, 1700 + 30 * rnd(i)); g.stroke(); }
  g.fillStyle = `rgba(255,220,130,${0.2 * pl})`; ell(g, 470, 1360, 420, 60); g.fill();   // the porch light on the step
  const k = cl(u / land), bnc = u > land ? 18 * Math.exp(-(u - land) * 9) * abs(sin((u - land) * 22)) : 0;
  const y1 = lerp(-260, 1340, k * k) - bnc, y2 = lerp(-420, 1346, k * k) - 0.7 * bnc;
  if (dot < 99 && u > dot) { const q = cl((u - dot) / 0.55), dx = lerp(130, 256, ss(q)), dy = (q < 0.6 ? 1330 : lerp(1330, 1216, (q - 0.6) / 0.4)) - 6 * abs(sin(q * 30)); if (q < 1) { g.fillStyle = INK; ell(g, dx, dy - 8, 11, 8); g.fill(); g.strokeStyle = INK; g.lineWidth = 2.5; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(dx - 9 + 6 * i, dy - 6); g.lineTo(dx - 14 + 9 * i, dy + 2 * sin(u * 40 + i)); g.stroke(); } } }
  sneaker(g, 360, y1, 1.0, k < 1 ? -0.5 * (1 - k) : 0, mix(RED, '#7A1424', 0.6 * nk));
  sneaker(g, 690, y2, 1.0, k < 1 ? 0.4 * (1 - k) : 0.05, mix(RED, '#7A1424', 0.6 * nk), { flip: 1 });
  g.fillStyle = `rgba(10,14,50,${0.22 * nk})`; g.fillRect(0, 0, 1080, 1920); vig(g, 0.35, 520, 1300); grain(g, u); }

export function pinchBoard(g, u, o = {}) { const pi = o.pinch ?? 0.1, pk = u >= pi ? 1 : 0, q = u - pi, hit = pk && q < 0.6 ? (q < 0.08 ? q / 0.08 : 1 - (q - 0.08) / 0.52) : 0;
  g.fillStyle = lin(g, 0, 0, 0, 700, [[0, '#8FD8FF'], [1, '#D8F2FF']]); g.fillRect(0, 0, 1080, 760);
  g.fillStyle = '#2E9A3A'; for (let i = 0; i < 9; i++) { ell(g, i * 140 + 40, 620, 120, 150); g.fill(); } g.fillStyle = '#3FB84A'; for (let i = 0; i < 9; i++) { ell(g, i * 140 + 60, 600, 90, 110); g.fill(); }   // the hedge
  g.fillStyle = '#F4F0E6'; for (let i = 0; i < 12; i++) g.fillRect(i * 96, 480, 26, 320); g.fillRect(0, 540, 1080, 22); g.fillRect(0, 700, 1080, 22);   // the picket fence
  g.fillStyle = '#4FC24A'; g.fillRect(0, 760, 1080, 90);
  g.fillStyle = '#D8D2C6'; g.fillRect(0, 850, 1080, 1070); g.strokeStyle = 'rgba(80,70,60,0.5)'; g.lineWidth = 8; for (let i = -1; i < 4; i++) { const x0 = ((i * 420 - u * 160) % 1680 + 1680) % 1680 - 300; g.beginPath(); g.moveTo(x0, 850); g.lineTo(x0 - 260, 1920); g.stroke(); }
  g.fillStyle = 'rgba(0,0,0,0.06)'; for (let i = 0; i < 30; i++) { ell(g, rnd(i) * 1080, 900 + rnd(i + 9) * 1000, 10, 6); g.fill(); }
  const lift = pk ? (q < 0.12 ? ss(q / 0.12) : 1 - ss((q - 0.25) / 0.5)) : 0.35 * max(0, sin(u * 5)), jit = hit > 0.2 ? 14 * sin(q * 90) : 0;
  const fx = 420 + 30 * sin(u * 1.5) + jit, fy = 1500 - 220 * lift;
  g.fillStyle = 'rgba(0,0,0,0.22)'; ell(g, fx + 30, 1515, 300 - 80 * lift, 34); g.fill();
  g.save(); g.translate(fx, fy); g.fillStyle = INK; g.fillRect(-250, -1500, 220, 1290); g.fillStyle = '#2A3E7A'; g.fillRect(-240, -1500, 200, 1276); g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(-240, -1500, 50, 1276); g.restore();   // the jeans leg
  sneaker(g, fx, fy, 1.75, -0.12 * lift, RED);
  if (hit > 0) { const cx = fx + 230, cy = fy - 120, s = 0.7 + 0.3 * hit; g.save(); g.globalAlpha = hit; g.fillStyle = INK; star(g, cx, cy, 250 * s, 9, 0.45); g.fill(); g.fillStyle = '#FFE14A'; star(g, cx, cy, 220 * s, 9, 0.45); g.fill(); g.fillStyle = '#FF3A2A'; star(g, cx, cy, 120 * s, 9, 0.45); g.fill(); g.restore(); }
  vig(g, 0.3, 520, 1300); grain(g, u); }

export function crampBoard(g, u, o = {}) { const st = o.start ?? 0.1, cb = o.climb ?? 0.5, sk = o.pants || '#2A3E7A';
  bg(g, '#FFD27A', '#C8742A', 540, 600); g.fillStyle = '#F2B84A'; g.fillRect(0, 0, 1080, 900); g.fillStyle = '#2E8A7A'; g.fillRect(0, 900, 1080, 260); g.fillStyle = '#1E5E54'; g.fillRect(0, 1150, 1080, 30);   // wall, wainscot, baseboard
  g.save(); g.beginPath(); g.rect(0, 1180, 1080, 740); g.clip(); for (let i = -2; i < 12; i++) for (let j = 0; j < 7; j++) { g.fillStyle = (i + j) % 2 ? '#F4E2C0' : '#E0C28A'; const y = 1180 + j * 120, sh = (y - 1180) * 0.4; g.beginPath(); g.moveTo(i * 120 - sh, y); g.lineTo(i * 120 + 120 - sh, y); g.lineTo(i * 120 + 72 - sh, y + 120); g.lineTo(i * 120 - sh - 48, y + 120); g.closePath(); g.fill(); } g.restore();
  g.fillStyle = INK; g.fillRect(0, 120, 1080, 150); g.fillStyle = '#C88A4A'; g.fillRect(0, 130, 1080, 110); g.fillStyle = '#9A6430'; g.fillRect(0, 240, 1080, 22);   // the desk top
  g.fillStyle = INK; g.fillRect(940, 250, 26, 1150); g.fillStyle = '#C8CCD4'; g.fillRect(946, 250, 14, 1150);   // a desk leg
  g.fillStyle = INK; rr(g, -60, 640, 520, 70, 16); g.fill(); g.fillStyle = '#2F6FD8'; rr(g, -50, 650, 500, 50, 12); g.fill();   // the chair seat
  const cr = 0.5 + 0.5 * sin(u * 14), tw = ss((u - st) / 0.3), sw = 6 * sin(u * 31) * tw;   // the leg tenses + shakes
  const H = [-40, 520], K = [610 + sw, 560], A = [560 + sw, 1380], th = 210;
  g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = th + 22; g.beginPath(); g.moveTo(H[0], H[1]); g.lineTo(K[0], K[1]); g.lineTo(A[0], A[1]); g.stroke();
  g.strokeStyle = sk; g.lineWidth = th; g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.1)'; g.lineWidth = 50; g.beginPath(); g.moveTo(H[0], H[1] - 60); g.lineTo(K[0] - 40, K[1] - 70); g.stroke();
  g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 8; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(K[0] - 80 + 20 * i, K[1] + 20 + 30 * i); g.quadraticCurveTo(K[0] - 20, K[1] + 60 + 30 * i, K[0] + 60, K[1] + 40 + 30 * i); g.stroke(); }
  g.fillStyle = '#F4F4F4'; g.fillRect(A[0] - 90, A[1] + 40, 180, 60); sneaker(g, A[0] + 70, 1500, 1.5, 0, RED);
  // the cramp: a red glow travels foot -> ankle -> calf -> knee -> thigh (path param p), with jagged pain sparks where it is
  const P = [[A[0] + 80, 1440], [A[0], A[1]], [(A[0] + K[0]) / 2, (A[1] + K[1]) / 2], K, [(K[0] + H[0]) / 2 + 120, (K[1] + H[1]) / 2], [H[0] + 200, H[1] + 10]];
  const p = u < st ? -1 : lerp(0, 0.35, ss((u - st) / max(0.1, cb - st))) + 0.65 * ss((u - cb) / 0.9), at = (k) => { const f = k * (P.length - 1), i = min(P.length - 2, Math.floor(f)), r = f - i; return [lerp(P[i][0], P[i + 1][0], r), lerp(P[i][1], P[i + 1][1], r)]; };
  if (p >= 0) { for (let k = 0; k <= p; k += 0.04) { const Q = at(k); g.fillStyle = `rgba(255,40,40,${0.18 + 0.1 * cr})`; ell(g, Q[0], Q[1], 95, 95); g.fill(); }
    const Q = at(p); glow(g, Q[0], Q[1], 230, 'rgba(255,50,40,1)', 0.55 + 0.25 * cr); g.save(); g.fillStyle = INK; star(g, Q[0], Q[1], 150 + 20 * cr, 8, 0.45); g.fill(); g.fillStyle = '#FFE14A'; star(g, Q[0], Q[1], 128 + 20 * cr, 8, 0.45); g.fill(); g.fillStyle = '#FF3A2A'; star(g, Q[0], Q[1], 70 + 10 * cr, 8, 0.45); g.fill(); g.restore();
    g.strokeStyle = '#FF3A2A'; g.lineWidth = 10; for (let i = 0; i < 3; i++) { const a = u * 3 + i * 2.1, R0 = 170, R1 = 240; g.beginPath(); g.moveTo(Q[0] + R0 * cos(a), Q[1] + R0 * sin(a)); g.lineTo(Q[0] + R1 * cos(a + 0.12), Q[1] + R1 * sin(a + 0.12)); g.stroke(); } }
  vig(g, 0.3, 520, 1300); grain(g, u); }

export function widowBoard(g, u, o = {}) { const gl = ss((u - (o.glint ?? 0.25)) / 0.2) * (0.6 + 0.4 * sin(u * 9));
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#1A1E5A'], [0.55, '#3A2E8A'], [1, '#1E1A40']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 18; i++) { g.fillStyle = `rgba(255,255,230,${0.5 + 0.5 * sin(u * 3 + i)})`; ell(g, rnd(i + 3) * 1080, rnd(i + 70) * 560, 3, 3); g.fill(); }
  glow(g, 840, 300, 220, 'rgba(255,250,220,1)', 0.55); ell(g, 840, 300, 90, 90); g.fillStyle = '#FFF4D0'; g.fill(); g.fillStyle = 'rgba(220,210,170,0.6)'; ell(g, 810, 280, 18, 14); g.fill(); ell(g, 870, 330, 12, 10); g.fill();
  g.fillStyle = '#3A3A5E'; g.fillRect(0, 1460, 1080, 460); g.fillStyle = '#4A4A72'; g.fillRect(0, 1460, 1080, 40); g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(0, 1460); g.lineTo(1080, 1460); g.stroke();   // the step at night
  const S = 3.0, x0 = 560, y0 = 1470; g.save(); g.translate(x0, y0); g.scale(S, S);
  sneaker(g, 0, 0, 1, 0, RED, { cut: 1 }); g.restore();
  g.save(); g.beginPath(); g.rect(x0 - 150 * S, y0 - 140 * S, 310 * S, 140 * S); g.clip(); g.fillStyle = rad(g, x0 + 90 * S, y0 - 50 * S, 0, 200, [[0, 'rgba(160,170,255,0.35)'], [1, 'rgba(160,170,255,0)']]); g.fillRect(x0 - 150 * S, y0 - 140 * S, 310 * S, 140 * S); g.restore();
  const bx = x0 + 40 * S + 8 * sin(u * 1.3), by = y0 - 34 * S; g.save(); g.beginPath(); g.moveTo(x0 - 132 * S, y0 - 16 * S); g.lineTo(x0 - 134 * S, y0 - 106 * S); g.lineTo(x0 - 62 * S, y0 - 98 * S); g.quadraticCurveTo(x0 + 10 * S, y0 - 90 * S, x0 + 54 * S, y0 - 62 * S); g.quadraticCurveTo(x0 + 124 * S, y0 - 50 * S, x0 + 140 * S, y0 - 16 * S); g.closePath(); g.clip(); widow(g, bx, by, 1.35 + 0.02 * sin(u * 2), u, { dir: -1, glint: gl, eyes: 1 }); g.restore();
  g.fillStyle = 'rgba(120,140,255,0.12)'; g.fillRect(0, 0, 1080, 1920); vig(g, 0.45, 480, 1250); grain(g, u); }

export function tenantBoard(g, u, o = {}) { const bp = o.bump ?? 0.8, tu = o.turn ?? bp + 0.3, wig = u > bp ? Math.exp(-(u - bp) * 4) * sin((u - bp) * 30) : 0;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A3A9A'], [1, '#1A2260']]); g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = '#3A4AB8'; g.fillRect(0, 0, 1080, 980); g.fillStyle = 'rgba(255,255,255,0.05)'; for (let i = 0; i < 8; i++) g.fillRect(i * 140, 0, 60, 980);   // the bedroom wall (moonlit stripes)
  glow(g, 160, 320, 300, 'rgba(200,220,255,1)', 0.35); g.fillStyle = INK; rr(g, 40, 160, 260, 340, 10); g.fill(); g.fillStyle = '#9AB8FF'; rr(g, 56, 176, 228, 308, 6); g.fill(); g.fillStyle = '#FFF4D0'; ell(g, 200, 260, 38, 38); g.fill(); g.fillStyle = INK; g.fillRect(166, 176, 10, 308); g.fillRect(56, 326, 228, 10);   // window + moon
  g.fillStyle = '#5A3A2A'; g.fillRect(0, 1240, 1080, 680); g.fillStyle = 'rgba(0,0,0,0.15)'; for (let i = 0; i < 10; i++) g.fillRect(0, 1260 + i * 70, 1080, 6);   // floor boards
  g.fillStyle = INK; rr(g, -40, 1080, 900, 190, 20); g.fill(); g.fillStyle = '#F4F0FF'; rr(g, -30, 1090, 880, 170, 16); g.fill();   // the mattress edge
  g.fillStyle = INK; rr(g, 1000, 900, 60, 460, 14); g.fill(); g.fillStyle = '#8A5A3A'; rr(g, 1010, 910, 40, 440, 10); g.fill();   // the bed's foot post
  // his feet in the red sneakers, toes up, poking out of the blanket (the wiggle on the bump)
  const s1 = 1.35; [[560, 0], [690, 0.15]].forEach(([fx, ph], i) => { g.save(); g.translate(fx, 874 + 16 * i); g.rotate(-PI / 2 + 0.06 * sin(u * 2 + ph) + 0.12 * wig * (i ? -1 : 1)); sneaker(g, 0, 0, s1, 0, RED); g.restore(); });
  g.fillStyle = INK; g.beginPath(); g.moveTo(-40, 1100); g.bezierCurveTo(150, 820, 380, 820, 500, 980); g.quadraticCurveTo(520, 1040, 520, 1100); g.closePath(); g.fill();
  g.fillStyle = '#5A3AC8'; g.beginPath(); g.moveTo(-40, 1092); g.bezierCurveTo(150, 834, 370, 834, 490, 986); g.quadraticCurveTo(506, 1040, 506, 1092); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.1)'; g.beginPath(); g.moveTo(40, 1000); g.bezierCurveTo(160, 880, 320, 880, 420, 940); g.lineTo(400, 960); g.bezierCurveTo(300, 910, 170, 910, 60, 1020); g.fill();   // the blanket over his legs
  // the little black widow with her suitcase: walks in along the mattress from the right, bumps the sole at bp, then turns and walks away
  const xin = lerp(1180, 860, ss(u / bp)), xout = lerp(860, 1300, ss((u - tu) / 1.0)), sx = u < tu ? xin - (u > bp ? 30 * ss((u - bp) / 0.2) : 0) : xout, dir = u < tu ? -1 : 1;
  widow(g, sx, 1092, 0.85, u, { dir, walk: u < bp || u > tu ? 1 : 0.2, bag: 1, eyes: 1 });
  if (u > bp && u < tu + 0.4) { const k = ss((u - bp) / 0.15) * (1 - ss((u - tu - 0.2) / 0.2)); g.save(); g.globalAlpha = k; g.strokeStyle = '#FFE14A'; g.lineWidth = 8; for (let i = 0; i < 3; i++) { const a = -2.4 + i * 0.5; g.beginPath(); g.moveTo(780 + 40 * cos(a), 1000 + 40 * sin(a)); g.lineTo(780 + 80 * cos(a), 1000 + 80 * sin(a)); g.stroke(); } g.restore(); }
  vig(g, 0.35, 520, 1300); grain(g, u); }
