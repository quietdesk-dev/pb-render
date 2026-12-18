// kit/lib/boards270.js (W4f 12-18): s270 "What If You Punched a Table Too Hard" boards + props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s270-punched-table-broke-hand\facts.md): hitting a hard object can break the bone behind the pinky knuckle (5th metacarpal, a "boxer's fracture");
// swelling + a sunk-in knuckle; X-ray; a bent break can need surgery with metal pins. Boards (each its own world, always moving, no numbers):
//   gradeBoard  close on the laptop at the kitchen table: the grade page loads, a giant red F stamps in (o.stamp)
//   xrayBoard   the lightbox: a hand X-ray; mode 'crack': the bone behind the pinky knuckle cracks (o.crack); mode 'pins': bent + red ring, pins slide in (o.pins), it straightens
//   knuckBoard  close on the back of his swollen fist on a couch pillow: the pinky knuckle sinks in, a dotted ghost bump where it should be
//   bookBoard   the teacher's gradebook screen: his row's F gets circled, then struck through (o.fix), a TYPO tag
// Props (plate px): laptopBack(), plateSet(), gradePaper(), splint = boards269 cast()
import { INK, cl, ss, lerp, fr, grain, vig, lin } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs, hypot } = Math;
const rr = (g, x, y, w, h, r, fill, lw = 0, st = INK) => { g.beginPath(); g.roundRect(x, y, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = st; g.stroke(); } };
const ell = (g, x, y, a, b, rot, fill, lw = 0) => { g.beginPath(); g.ellipse(x, y, a, b, rot, 0, 7); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); } };
const ln = (g, a, b, w, c) => { g.lineCap = 'round'; g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); };
const rot = (P, C, a) => [C[0] + (P[0] - C[0]) * cos(a) - (P[1] - C[1]) * sin(a), C[1] + (P[0] - C[0]) * sin(a) + (P[1] - C[1]) * cos(a)];

// ---------- props ----------
// laptopBack(g, x, y, w, t, jump): an open laptop seen from behind (the lid back), its base on the table at (x, y), w = lid width px; jump = px lift
export function laptopBack(g, x, y, w, t = 0, jump = 0) {
  const h = 0.68 * w; g.save(); g.translate(x, y - jump); rr(g, -0.56 * w, -0.06 * w, 1.12 * w, 0.08 * w, 0.03 * w, '#9AA3B2', 0.018 * w);
  g.beginPath(); g.moveTo(-0.5 * w, -0.04 * w); g.lineTo(-0.46 * w, -0.04 * w - h); g.lineTo(0.46 * w, -0.04 * w - h); g.lineTo(0.5 * w, -0.04 * w); g.closePath(); g.fillStyle = lin(g, 0, -h, 0, 0, [[0, '#D6DCE6'], [1, '#A8B0BE']]); g.fill(); g.lineWidth = 0.02 * w; g.strokeStyle = INK; g.stroke();
  glow(g, 0, -0.04 * w - h, 0.5 * w, 'rgba(150,200,255,0.8)', 0.25 + 0.05 * sin(t * 3)); ell(g, 0, -0.04 * w - 0.5 * h, 0.07 * w, 0.07 * w, 0, '#EEF2F8', 0.012 * w); g.restore();
}
// plateSet(g, x, y, s, jump): a plate with a sandwich + a glass of milk on the table at (x, y), s = px per unit (plate 200 units wide); jump lifts + tilts them
export function plateSet(g, x, y, s, jump = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.save(); g.translate(0, -60 * jump); g.rotate(0.12 * jump); ell(g, 0, 0, 100, 26, 0, '#F4F4EE', 5); ell(g, 0, -2, 70, 16, 0, '#E4E4DC');
  rr(g, -55, -38, 110, 24, 8, '#F2C46A', 4); rr(g, -60, -24, 120, 10, 4, '#6CC24A'); rr(g, -55, -16, 110, 14, 6, '#E8B05A', 4); g.restore();
  g.save(); g.translate(150, -10 - 90 * jump); g.rotate(-0.18 * jump); rr(g, -30, -110, 60, 110, 10, 'rgba(235,245,255,0.85)', 5); rr(g, -24, -80, 48, 74, 6, '#FFFFFF'); g.restore();
  g.restore();
}
// gradePaper(g, x, y, w, rot, t, k): his test paper (w px wide): a crossed-out F and a big red circled B (k = how far the B circle is drawn)
export function gradePaper(g, x, y, w, ang = 0, t = 0, k = 1) {
  const h = 1.3 * w; g.save(); g.translate(x, y); g.rotate(ang); rr(g, -w / 2, -h / 2, w, h, 0.03 * w, '#FBFAF3', 0.025 * w);
  g.strokeStyle = '#9CC0E8'; g.lineWidth = 0.012 * w; for (let i = 0; i < 7; i++) { const yy = -0.05 * h + i * 0.08 * h; g.beginPath(); g.moveTo(-0.4 * w, yy); g.lineTo(0.4 * w, yy); g.stroke(); }
  g.save(); g.globalAlpha = 0.55; fitText(g, 'F', -0.28 * w, -0.33 * h, 0.26 * w, 0.24 * h, { col: '#C0303A' }); g.restore(); ln(g, [-0.42 * w, -0.24 * h], [-0.14 * w, -0.42 * h], 0.035 * w, '#C0303A');
  fitText(g, 'B', 0.14 * w, -0.3 * h, 0.4 * w, 0.32 * h, { col: '#E8302A' });
  if (k > 0) { g.strokeStyle = '#E8302A'; g.lineWidth = 0.035 * w; g.beginPath(); g.ellipse(0.14 * w, -0.3 * h, 0.27 * w, 0.2 * h, -0.1, -PI / 2, -PI / 2 + 2 * PI * cl(k)); g.stroke(); }
  g.restore();
}

// ---------- the X-ray hand (back view, fingers up, pinky on the right); s = px per unit (hand ~ 800 x 1150 units, centre = palm) ----------
// o: crack 0..1 (the crack zips across the 5th metacarpal neck), bend 0..1 (the knuckle end tips), pins 0..1 (two pins slide in), ring 0..1
export function xHand(g, cx, cy, s, o = {}, u = 0) {
  const bone = 'rgba(225,238,255,0.88)', soft = 'rgba(70,100,150,0.55)', bend = (o.bend || 0) * 0.42; g.save(); g.translate(cx, cy); g.scale(s, s);
  g.fillStyle = soft; g.beginPath(); g.moveTo(-190, 640); g.lineTo(-170, 300); g.quadraticCurveTo(-300, 160, -400, -60); g.quadraticCurveTo(-430, -170, -340, -150); g.quadraticCurveTo(-260, -60, -230, 40);
  g.lineTo(-240, -470); g.quadraticCurveTo(-200, -540, -150, -470); g.lineTo(-130, -170); g.lineTo(-90, -560); g.quadraticCurveTo(-50, -610, -10, -560); g.lineTo(10, -170); g.lineTo(50, -530);
  g.quadraticCurveTo(90, -580, 130, -520); g.lineTo(130, -160); g.lineTo(190, -420); g.quadraticCurveTo(240, -460, 270, -400); g.lineTo(250, 0); g.quadraticCurveTo(240, 220, 180, 300); g.lineTo(200, 640); g.closePath(); g.fill();
  ln(g, [-80, 640], [-90, 330], 70, bone); ln(g, [80, 640], [84, 340], 52, bone);
  for (let i = 0; i < 8; i++) ell(g, -110 + (i % 4) * 72, 270 - (i < 4 ? 0 : 1) * 60, 32, 27, 0, bone);
  const ray = (bx, by, kx, ky, len, wd) => { ln(g, [bx, by], [kx, ky], wd, bone); ell(g, kx, ky, wd * 0.62, wd * 0.5, 0, bone); let p = [kx, ky - 22]; for (let j = 0; j < 3; j++) { const q = [p[0] + (kx - bx) * 0.08, p[1] - len * (1 - 0.18 * j)]; ln(g, p, q, wd * (0.78 - 0.12 * j), bone); p = [q[0], q[1] - 22]; } };
  ray(-110, 170, -150, -140, 110, 40); ray(-36, 170, -50, -160, 125, 40); ray(40, 170, 60, -150, 118, 38);
  ln(g, [-160, 230], [-300, 60], 38, bone); ln(g, [-310, 40], [-360, -80], 30, bone); ln(g, [-368, -100], [-392, -170], 24, bone);
  // the 5th metacarpal (pinky): base B5 -> neck N5 (the break) -> knuckle K5 + finger, the distal part rotated by bend round N5
  const B5 = [112, 175], N5 = [158, -70], K5 = [168, -130]; ln(g, B5, N5, 36, bone);
  g.save(); g.translate(N5[0], N5[1]); g.rotate(bend); g.translate(-N5[0], -N5[1]); ln(g, N5, K5, 34, bone); ell(g, K5[0], K5[1], 22, 18, 0, bone);
  let p = [K5[0] + 6, K5[1] - 22]; for (let j = 0; j < 3; j++) { const q = [p[0] + 8, p[1] - 92 * (1 - 0.18 * j)]; ln(g, p, q, 28 - 4 * j, bone); p = [q[0], q[1] - 20]; } g.restore();
  const ck = cl(o.crack ?? 0); if (ck > 0) { const P = [[130, -62], [146, -76], [158, -60], [172, -78], [188, -66]], n = 1 + (P.length - 1) * ck; g.strokeStyle = '#0B1426'; g.lineWidth = 9; g.lineJoin = 'miter'; g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (let i = 1; i < n; i++) g.lineTo(P[min(i, 4)][0], P[min(i, 4)][1]); g.stroke(); }
  const pk = cl(o.pins ?? 0); if (pk > 0) for (const [a, b] of [[[40, -20], [250, -110]], [[60, 40], [260, -30]]]) { const e = [lerp(b[0], a[0], pk), lerp(b[1], a[1], pk)]; ln(g, b, e, 16, INK); ln(g, b, e, 9, '#F4F8FF'); ell(g, b[0], b[1], 13, 13, 0, '#C8D0DC', 4); }
  const rg = cl(o.ring ?? 0); if (rg > 0) { g.strokeStyle = '#FF3A2A'; g.lineWidth = 13; g.beginPath(); g.ellipse(160, -80, 115, 105, 0, -PI / 2, -PI / 2 + 2 * PI * rg); g.stroke(); }
  g.restore(); return [cx + 160 * s, cy - 80 * s];
}
const lightbox = (g, u) => {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A3AA8'], [1, '#141E6A']]); g.fillRect(0, 0, 1080, 1920); glow(g, 540, 900, 950, 'rgba(160,210,255,0.6)', 0.6);
  const bx = 80, by = 250, bw = 920, bh = 1300; rr(g, bx - 26, by - 26, bw + 52, bh + 52, 34, INK); rr(g, bx - 12, by - 12, bw + 24, bh + 24, 24, '#D8E4F0'); rr(g, bx + 10, by + 10, bw - 20, bh - 20, 14, '#0B1426');
  glow(g, 540, by + bh / 2, 620, 'rgba(120,170,255,0.6)', 0.35 + 0.05 * sin(u * 4)); for (const x of [bx + 220, bx + bw - 220]) { rr(g, x - 50, by - 50, 100, 70, 14, INK); rr(g, x - 42, by - 42, 84, 54, 10, '#B8C0CC'); }
};
export function xrayBoard(g, u, o = {}) {
  lightbox(g, u); const push = 1 + 0.06 * ss(u / 2.4); g.save(); g.translate(540, 900); g.scale(push, push); g.translate(-540, -900);
  if ((o.mode || 'crack') === 'crack') { const at = o.crack ?? 1.3, ck = cl((u - at) / 0.22), C = xHand(g, 520, 960, 0.92, { crack: ck, bend: 0.25 * ss((u - at) / 0.3), ring: ss((u - at - 0.15) / 0.45) }, u);
    if (ck > 0) glow(g, C[0], C[1], 200, 'rgba(255,80,60,0.9)', 0.75 * (0.7 + 0.3 * sin(u * 20)) * (1 - 0.4 * ss((u - at - 0.4) / 0.6))); }
  else { const at = o.pins ?? 1.8, pk = ss((u - at + 0.15) / 0.4), st = ss((u - at - 0.15) / 0.4), C = xHand(g, 520, 960, 0.92, { crack: 1, bend: 1 - st, pins: pk, ring: (1 - st) * ss(u / 0.5) }, u);
    if (u < at) glow(g, C[0], C[1], 190, 'rgba(255,80,60,0.9)', 0.5 * (0.7 + 0.3 * sin(u * 14))); if (st > 0.5) glow(g, C[0], C[1], 200, 'rgba(140,255,170,0.8)', 0.5 * ss((st - 0.5) / 0.3)); }
  g.restore(); grain(g, u); vig(g, 0.28);
}
// the lightbox X-ray drawn into a box (for the clinic plate): x0,y0,w,h plate px
export function xrayBox(g, x0, y0, w, h, u) { g.save(); g.beginPath(); g.rect(x0, y0, w, h); g.clip(); g.fillStyle = '#0B1426'; g.fillRect(x0, y0, w, h); glow(g, x0 + w / 2, y0 + h / 2, 0.7 * w, 'rgba(120,170,255,0.6)', 0.4);
  xHand(g, x0 + 0.5 * w, y0 + 0.58 * h, 0.75 * w / 920, { crack: 1, bend: 1, ring: ss(u / 0.6) }, u); g.restore(); g.lineWidth = 0.02 * w; g.strokeStyle = INK; g.strokeRect(x0, y0, w, h); }

// ---------- gradeBoard: the laptop screen at the kitchen table, the grade page loads, a big red F stamps in at o.stamp ----------
export function gradeBoard(g, u, o = {}) {
  const at = o.stamp ?? 0.75, k = ss((u - at) / 0.18), sh = u > at ? 14 * max(0, 1 - (u - at) / 0.35) * sin(u * 60) : 0, push = 1 + 0.05 * ss(u / 1.4);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#F2A23A'], [1, '#C8602A']]); g.fillRect(0, 0, 1080, 1920); glow(g, 540, 760, 900, 'rgba(255,240,200,0.7)', 0.5);
  g.save(); g.translate(540 + sh, 900); g.scale(push, push); g.translate(-540, -900);
  rr(g, 60, 1440, 960, 260, 30, '#5A3A22'); rr(g, 100, 1390, 880, 120, 20, '#B8C0CC', 8); for (let i = 0; i < 3; i++) for (let j = 0; j < 9; j++) rr(g, 140 + j * 90, 1405 + i * 32, 74, 24, 5, '#6A7280');
  rr(g, 90, 300, 900, 1100, 36, INK); rr(g, 120, 330, 840, 1040, 18, '#F6F8FC'); rr(g, 120, 330, 840, 130, 18, '#3A6AE8'); fitText(g, 'MY GRADES', 540, 395, 600, 80, { col: '#FFFFFF' });
  const ld = ss(u / 0.45); for (let i = 0; i < 3; i++) { rr(g, 170, 520 + i * 90, 480 * ld, 44, 12, '#DDE3EE'); }
  if (u < at) { g.save(); g.translate(540, 1020); g.rotate(u * 9); g.strokeStyle = '#3A6AE8'; g.lineWidth = 22; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, 90, 0, 4.2); g.stroke(); g.restore(); }
  if (k > 0) { const sc = lerp(2.2, 1, k); g.save(); g.translate(540, 1050); g.scale(sc, sc); g.globalAlpha = k; glow(g, 0, 0, 380, 'rgba(255,60,60,0.9)', 0.4); fitText(g, 'F', 0, 0, 420, 460, { col: '#E8202A' }); g.restore(); }
  g.restore(); grain(g, u); vig(g, 0.25);
}

// ---------- knuckBoard: close on the back of his swollen fist on a couch pillow; the pinky knuckle sinks (sink at o.sink) ----------
export function knuckBoard(g, u, o = {}) {
  const skin = o.skin || '#8A5A3A', sk = ss((u - (o.sink ?? 0.35)) / 0.5), tr = 4 * sin(u * 21), push = 1 + 0.06 * ss(u / 1.4);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#6A3AC8'], [1, '#3A2A8A']]); g.fillRect(0, 0, 1080, 1920); ell(g, 540, 1180, 520, 330, 0.08, '#F2C230', 10); glow(g, 540, 1150, 700, 'rgba(255,220,140,0.6)', 0.35);
  g.save(); g.translate(540 + tr, 960); g.scale(push, push); g.translate(-540, -960);
  rr(g, 360, 1040, 380, 900, 60, skin, 12);   // the wrist, off the bottom
  const KX = [330, 460, 590, 720]; rr(g, 250, 760, 590, 300, 90, skin, 12);
  for (let i = 0; i < 4; i++) { const pk = i === 3, dy = pk ? 60 * sk : 0; g.save(); if (pk) { g.translate(KX[i], 1000); g.rotate(0.12 * sk); g.translate(-KX[i], -1000); } rr(g, KX[i] - 64, 880 + dy, 128, 170 - 0.4 * dy, 48, skin, 10); g.restore(); }
  rr(g, 280, 1010, 420, 110, 55, skin, 10); g.strokeStyle = 'rgba(18,14,24,0.5)'; g.lineWidth = 6; g.beginPath(); g.moveTo(600, 1040); g.lineTo(660, 1060); g.stroke();   // the thumb across the front
  for (let i = 0; i < 4; i++) { const pk = i === 3, dy = pk ? 75 * sk : 0, rx = pk ? lerp(64, 56, sk) : 64, ry = pk ? lerp(44, 24, sk) : 44; ell(g, KX[i], 840 + dy, rx, ry, 0, skin, 10); g.save(); g.globalAlpha = 0.35 * (pk ? 1 - sk : 1); ell(g, KX[i] - 12, 828 + dy, 26, 12, -0.2, '#FFFFFF'); g.restore(); }
  g.save(); g.globalAlpha = 0.45 * ss(u / 0.4); ell(g, 700, 960, 190, 150, 0, '#FF4A3A'); g.restore();
  if (sk > 0) { g.save(); g.globalAlpha = sk; g.setLineDash([18, 16]); g.strokeStyle = '#FFFFFF'; g.lineWidth = 9; g.beginPath(); g.arc(720, 880, 72, PI * 1.05, PI * 1.95); g.stroke(); g.setLineDash([]); g.restore();
    g.save(); g.globalAlpha = sk; ln(g, [900, 640], [770, 820], 14, '#FFFFFF'); g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(760, 835); g.lineTo(800, 775); g.lineTo(820, 820); g.closePath(); g.fill(); g.restore(); }
  for (let i = 0; i < 3; i++) { const a = -0.9 + i * 0.45, R0 = 250, R1 = 310 + 20 * sin(u * 10 + i); g.save(); g.globalAlpha = 0.8; ln(g, [700 + cos(a) * R0, 960 + sin(a) * R0 - 120], [700 + cos(a) * R1, 960 + sin(a) * R1 - 120], 12, '#FF3A2A'); g.restore(); }
  g.restore(); grain(g, u); vig(g, 0.3);
}

// ---------- bookBoard: the teacher's gradebook on her computer: his highlighted row's F gets circled (o.circ), then struck through (o.fix), a TYPO tag ----------
export function bookBoard(g, u, o = {}) {
  const c = ss((u - (o.circ ?? 0.2)) / 0.35), f = ss((u - (o.fix ?? 0.65)) / 0.25), push = 1 + 0.05 * ss(u / 1.2);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2AB88A'], [1, '#1A6A6A']]); g.fillRect(0, 0, 1080, 1920); glow(g, 540, 800, 900, 'rgba(220,255,240,0.6)', 0.4);
  g.save(); g.translate(540, 900); g.scale(push, push); g.translate(-540, -900);
  rr(g, 70, 360, 940, 1040, 30, INK); rr(g, 100, 390, 880, 980, 16, '#FBFBFE'); rr(g, 100, 390, 880, 120, 16, '#E8503A'); fitText(g, 'GRADEBOOK', 540, 450, 560, 76, { col: '#FFFFFF' });
  const gr = ['A', 'B', 'C', 'A', 'F', 'B', 'A']; for (let i = 0; i < 7; i++) { const y = 560 + i * 110, me = i === 4; if (me) rr(g, 120, y - 6, 840, 96, 12, '#FFE98A');
    rr(g, 150, y + 22, 360, 40, 10, me ? '#C8B04A' : '#D6DAE4'); fitText(g, gr[i], 800, y + 42, 90, 76, { col: me ? '#E8202A' : '#3A3F58' }); }
  const Y = 560 + 4 * 110 + 42; if (c > 0) { g.strokeStyle = '#E8202A'; g.lineWidth = 12; g.beginPath(); g.ellipse(800, Y, 85, 62, 0, -PI / 2, -PI / 2 + 2 * PI * c); g.stroke(); }
  if (f > 0) { ln(g, [745, Y + 45], [lerp(745, 860, f), lerp(Y + 45, Y - 45, f)], 14, '#E8202A'); g.save(); g.globalAlpha = f; g.translate(800, Y - 170); g.rotate(-0.08); rr(g, -150, -55, 300, 110, 24, INK); rr(g, -140, -45, 280, 90, 18, '#E8202A'); fitText(g, 'TYPO!', 0, 2, 230, 70, { col: '#FFFFFF' }); g.restore(); }
  if (fr(u * 1.6) < 0.5) { g.fillStyle = INK; g.fillRect(868, Y - 34, 8, 68); }
  g.restore(); grain(g, u); vig(g, 0.25);
}
