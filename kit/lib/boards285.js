// kit/lib/boards285.js (W6h 12-20): s285 "What If You Skipped Your Seatbelt" boards + props + overlays. Boards 1080x1920, u = s since the board started.
// Facts (v3\s285-skipped-seatbelt\facts.md): unbelted riders keep moving when the car stops; chest hits the dash -> rib fractures, a collapsed lung, a chest tube. Cartoon-level crash: no blood, no gore.
//   crashBoard  side view: the car meets a truck and halts (o.hit), the unbelted girl keeps going into the dash (o.hit + 0.35), a comic burst
//   xrayBoard   a chest X-ray: the rib cage, two ribs crack (o.crack), the left lung shrinks to a small shape (o.lung)
//   beltBoard   the back seat: a pizza box with the seatbelt across it; the buckle clicks (o.click)
//   truckFx / beltHang / pizzaCard  overlays in plate px (fore functions)
// Props (plate px): pizzabox285, xray285, tube285
import { INK, cl, ss, lerp, grain, vig, rad, lin, shade, rnd } from './boards.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI, hypot } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const star = (g, x, y, R, n, k) => { g.beginPath(); for (let i = 0; i < 2 * n; i++) { const a = i * PI / n - PI / 2, r = i % 2 ? R * k : R; g.lineTo(x + r * cos(a), y + r * sin(a)); } g.closePath(); };
const bg = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1300, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };

// ---------- hand props ----------
addProp('pizzabox285', 12, 'h', { rot: -PI / 2, use: [0, 0], band: 7, draw(g) {
  g.lineJoin = 'round'; g.fillStyle = INK; g.beginPath(); g.roundRect(-8.4, -8.4, 16.8, 16.8, 0.8); g.fill(); g.fillStyle = '#E8C48A'; g.beginPath(); g.roundRect(-7.8, -7.8, 15.6, 15.6, 0.6); g.fill();
  g.fillStyle = '#D6A860'; g.fillRect(-7.8, 5.6, 15.6, 2.2); g.fillStyle = '#E8302A'; g.beginPath(); g.arc(0, -0.5, 3.6, 0, 7); g.fill(); g.fillStyle = '#FFF6D8'; g.beginPath(); g.arc(0, -0.5, 2, 0, 7); g.fill(); } });
addProp('xray285', 9, 'h', { rot: -PI / 2, use: [0, 0], band: 6, draw(g) {
  g.fillStyle = '#1A1E2A'; g.beginPath(); g.roundRect(-6.4, -8, 12.8, 16, 0.8); g.fill(); g.lineWidth = 0.5; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#0E2A44'; g.beginPath(); g.roundRect(-5.6, -7.2, 11.2, 14.4, 0.5); g.fill();
  g.strokeStyle = '#CDEBFF'; g.lineWidth = 0.55; g.beginPath(); g.moveTo(0, -6.4); g.lineTo(0, 5.8); g.stroke(); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 0.5, -4.4 + i * 2.5); g.quadraticCurveTo(s * 4.2, -4.6 + i * 2.5, s * 4.6, -1.6 + i * 2.5); g.stroke(); } } });
addProp('tube285', 12, 'h', { rot: -PI / 2, use: [0, 0], band: 2.4, draw(g) {
  g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 2.4; g.beginPath(); g.moveTo(0, -9); g.quadraticCurveTo(4, 0, 0, 9); g.stroke(); g.strokeStyle = 'rgba(190,235,255,0.95)'; g.lineWidth = 1.7; g.beginPath(); g.moveTo(0, -9); g.quadraticCurveTo(4, 0, 0, 9); g.stroke();
  g.fillStyle = '#3AA0E8'; g.beginPath(); g.roundRect(-1.7, -10.4, 3.4, 2.6, 0.5); g.fill(); } });

// ---------- overlays ----------
// the truck filling the windshield (front view, k 0..1 = far .. in your face), cx, cy = centre of the windshield, s = size at k = 1
export function truckFx(g, cx, cy, s, k) { if (k <= 0) return; const z = 0.12 + 0.95 * k * k; g.save(); g.translate(cx, cy); g.scale(z * s, z * s); g.lineJoin = 'round';
  g.fillStyle = 'rgba(0,0,0,0.3)'; ell(g, 0, 300, 360, 40); g.fill();
  g.fillStyle = INK; rr(g, -366, -300, 732, 600, 44); g.fill(); g.fillStyle = '#F2A02A'; rr(g, -350, -284, 700, 568, 34); g.fill();      // the cab
  g.fillStyle = INK; rr(g, -300, -250, 600, 190, 26); g.fill(); g.fillStyle = '#6FB8E8'; rr(g, -286, -236, 572, 162, 20); g.fill(); g.fillStyle = 'rgba(255,255,255,0.4)'; rr(g, -266, -226, 190, 60, 14); g.fill();   // the windshield
  g.fillStyle = INK; rr(g, -300, -20, 600, 150, 24); g.fill(); g.fillStyle = '#8A90A0'; rr(g, -288, -8, 576, 126, 18); g.fill(); g.fillStyle = INK; for (let i = 0; i < 6; i++) g.fillRect(-250 + i * 90, 0, 10, 110);   // the grille
  for (const s2 of [-1, 1]) { g.fillStyle = INK; ell(g, s2 * 270, 190, 64, 52); g.fill(); g.fillStyle = '#FFF2B0'; ell(g, s2 * 270, 190, 50, 40); g.fill(); }   // headlights
  g.fillStyle = INK; rr(g, -380, 230, 760, 70, 22); g.fill(); g.fillStyle = '#C9CED8'; rr(g, -366, 240, 732, 48, 16); g.fill();   // the bumper
  g.restore(); }
// the seatbelt NOT in use: the strap hangs from the pillar behind her shoulder, the metal tongue dangles. A = the pillar top, len = hang length (plate px), w = strap width
export function beltHang(g, ax, ay, len, w, t = 0) { const sw = 0.03 * len * sin(t * 1.6); g.save(); g.lineCap = 'round';
  for (const [col, lw] of [[INK, w * 1.35], ['#3A3F52', w]]) { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(ax, ay); g.lineTo(ax + sw, ay + len); g.stroke(); }
  g.fillStyle = INK; rr(g, ax + sw - w * 0.9, ay + len - w * 0.3, w * 1.8, w * 2.1, w * 0.3); g.fill(); g.fillStyle = '#C9CED8'; rr(g, ax + sw - w * 0.7, ay + len - w * 0.1, w * 1.4, w * 1.7, w * 0.25); g.fill(); g.restore(); }
// the perfect pizza on the table (an open box + 8 untouched slices), cx, cy = box centre, s = width
export function pizzaCard(g, cx, cy, s, u) { const k = ss(u / 0.22); if (k <= 0) return; g.save(); g.translate(cx, cy); g.scale(k, k);
  g.fillStyle = 'rgba(0,0,0,0.3)'; ell(g, 6, s * 0.34, s * 0.55, s * 0.1); g.fill();
  g.fillStyle = INK; rr(g, -s * 0.52, -s * 0.34, s * 1.04, s * 0.68, s * 0.05); g.fill(); g.fillStyle = '#E8C48A'; rr(g, -s * 0.5, -s * 0.32, s, s * 0.64, s * 0.04); g.fill();
  g.fillStyle = '#F2D8A0'; rr(g, -s * 0.5, -s * 0.5, s, s * 0.18, s * 0.03); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();   // the lid, open behind
  g.fillStyle = INK; ell(g, 0, 0, s * 0.31, s * 0.275); g.fill(); g.fillStyle = '#F2B84A'; ell(g, 0, 0, s * 0.295, s * 0.26); g.fill(); g.fillStyle = '#E8502A'; ell(g, 0, 0, s * 0.26, s * 0.23); g.fill();
  g.strokeStyle = 'rgba(255,240,180,0.9)'; g.lineWidth = 5; for (let i = 0; i < 4; i++) { const a = i * PI / 4; g.beginPath(); g.moveTo(-s * 0.29 * cos(a), -s * 0.255 * sin(a)); g.lineTo(s * 0.29 * cos(a), s * 0.255 * sin(a)); g.stroke(); }
  g.fillStyle = '#C8283A'; for (let i = 0; i < 7; i++) { const a = i * 0.9; ell(g, s * 0.16 * cos(a) * (i % 2 ? 1 : 0.6), s * 0.14 * sin(a) * (i % 2 ? 1 : 0.6), s * 0.035, s * 0.032); g.fill(); }
  g.restore(); }

// ---- the crash: car left, truck right; the car halts, she keeps flying into the dash (cartoon, no gore) ----
export function crashBoard(g, u, o = {}) { const hit = o.hit ?? 0.5, sk = o.skin || '#C98A5E', hair = o.hair || '#2A1A10', top = o.top || '#E8704A';
  bg(g, '#F2A04A', '#B8324A', 540, 800);
  g.fillStyle = '#5A5F78'; g.fillRect(0, 1250, 1080, 670); g.fillStyle = '#F6D24A'; for (let i = 0; i < 6; i++) g.fillRect(i * 200 + (u < hit ? -((u * 600) % 200) : 0), 1560, 110, 18);
  g.fillStyle = INK; g.fillRect(0, 1244, 1080, 12);
  // the truck (right): a big orange cab, front to the left
  g.save(); g.translate(790, 1010); g.fillStyle = INK; rr(g, -250, -330, 520, 570, 40); g.fill(); g.fillStyle = '#F2A02A'; rr(g, -236, -316, 492, 542, 30); g.fill(); g.fillStyle = '#6FB8E8'; rr(g, -236, -310, 200, 250, 24); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
  g.fillStyle = INK; ell(g, -120, 250, 100, 100); g.fill(); g.fillStyle = '#C9CED8'; ell(g, -120, 250, 52, 52); g.fill(); g.restore();
  // the car: moves right, halts at x = 300; the front crumples (squash) at the hit
  const cx = u < hit ? lerp(-260, 300, ss(u / hit)) : 300, sq = ss((u - hit) / 0.12) * 0.1, shake = u > hit && u < hit + 0.4 ? 8 * sin(u * 70) : 0;
  g.save(); g.translate(cx + shake, 1110); g.scale(1 - sq, 1);
  g.fillStyle = INK; rr(g, -370, -140, 640, 230, 50); g.fill(); g.fillStyle = '#2E6FE0'; rr(g, -356, -126, 612, 202, 40); g.fill();
  g.fillStyle = INK; rr(g, -250, -250, 380, 150, 46); g.fill(); g.fillStyle = '#9AD0F2'; rr(g, -236, -238, 352, 124, 36); g.fill();   // the cabin glass
  g.fillStyle = '#8A2A2A'; rr(g, 70, -140, 70, 40, 8); g.fill();   // the dash corner (the target)
  g.fillStyle = INK; ell(g, -230, 100, 70, 70); g.fill(); ell(g, 130, 100, 70, 70); g.fill(); g.fillStyle = '#C9CED8'; ell(g, -230, 100, 34, 34); g.fill(); ell(g, 130, 100, 34, 34); g.fill();
  g.restore();
  // the girl: sits in the cabin; after the hit she slides forward (right), the upper body leaning into the dash
  const fly = ss((u - hit - 0.05) / 0.3), gx = cx + shake - 90 + 175 * fly, gy = 1000 - 8 * fly;
  g.save(); g.translate(gx, gy); g.rotate(0.35 * fly); g.fillStyle = INK; rr(g, -52, -10, 104, 140, 36); g.fill(); g.fillStyle = top; rr(g, -44, -2, 88, 124, 30); g.fill();
  g.fillStyle = INK; ell(g, 0, -62, 52, 52); g.fill(); g.fillStyle = sk; ell(g, 0, -62, 46, 46); g.fill(); g.fillStyle = hair; g.beginPath(); g.arc(0, -66, 49, PI * 1.02, PI * 1.98); g.fill(); g.fillStyle = INK; ell(g, 16, -62, 6, 8); g.fill(); g.restore();
  // motion lines while she flies; the burst at the dash
  if (fly > 0 && fly < 1) { g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 8; g.lineCap = 'round'; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(gx - 120 - i * 26, gy - 70 + i * 36); g.lineTo(gx - 40 - i * 26, gy - 70 + i * 36); g.stroke(); } }
  const bk = ss((u - hit - 0.3) / 0.12) * (1 - ss((u - hit - 0.9) / 0.4)); if (bk > 0) { g.save(); g.translate(cx + 120, 1010); g.scale(bk, bk); g.fillStyle = INK; star(g, 0, 0, 150, 9, 0.5); g.fill(); g.fillStyle = '#FFE14A'; star(g, 0, 0, 136, 9, 0.5); g.fill(); g.fillStyle = '#FF4A2A'; star(g, 0, 0, 74, 9, 0.5); g.fill(); g.restore(); }
  vig(g, 0.4, 520, 1300); grain(g, u); }

// ---- the chest X-ray: the rib cage, two ribs crack, one lung shrinks ----
export function xrayBoard(g, u, o = {}) { const ck = ss((u - (o.crack ?? 0.5)) / 0.3), lk = ss((u - (o.lung ?? 1.3)) / 0.5), sw = (u * 0.5) % 1;
  bg(g, '#1E4F7A', '#06162C', 540, 900);
  g.save(); g.translate(540, 950); g.strokeStyle = 'rgba(200,236,255,0.85)'; g.lineWidth = 22; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, -560); g.lineTo(0, 560); g.stroke();   // the spine
  for (let i = 0; i < 8; i++) for (const s of [-1, 1]) { const crack = (i === 3 && s === -1) || (i === 5 && s === 1); g.strokeStyle = 'rgba(190,230,255,0.72)'; g.lineWidth = 20; g.beginPath(); g.moveTo(s * 18, -440 + i * 70); g.quadraticCurveTo(s * 300, -430 + i * 72, s * (330 - i * 14), -250 + i * 62); g.stroke();
    if (crack && ck > 0) { const x = s * 270, y = -330 + i * 70; g.strokeStyle = `rgba(255,90,70,${ck})`; g.lineWidth = 10; g.beginPath(); g.moveTo(x - 26, y - 22); g.lineTo(x + 8, y + 2); g.lineTo(x - 12, y + 18); g.lineTo(x + 22, y + 40); g.stroke(); g.fillStyle = `rgba(255,90,70,${0.18 * ck})`; ell(g, x, y + 10, 70, 52); g.fill(); } }
  g.fillStyle = 'rgba(80,160,230,0.28)'; ell(g, 150, 20, 150, 290, 0.06); g.fill();   // the healthy lung
  const sh = 1 - 0.62 * lk; g.fillStyle = 'rgba(60,120,200,0.3)'; ell(g, -150 + 70 * lk, 20 + 150 * lk, 150 * sh, 290 * sh, -0.06); g.fill(); g.strokeStyle = 'rgba(190,236,255,0.8)'; g.lineWidth = 6; g.stroke();   // the shrunken lung
  if (lk > 0) { g.fillStyle = `rgba(2,10,24,${0.7 * lk})`; ell(g, -190, -60, 130 * lk, 180 * lk); g.fill(); g.strokeStyle = `rgba(255,200,90,${lk})`; g.lineWidth = 8; g.setLineDash([16, 12]); g.stroke(); g.setLineDash([]); }   // the dark gap
  g.restore();
  g.fillStyle = 'rgba(120,255,200,0.2)'; g.fillRect(0, 160 + sw * 1500, 1080, 24); vig(g, 0.35, 520, 1300); grain(g, u); }

// ---- the back seat: a pizza box with the seatbelt across it; the buckle clicks ----
export function beltBoard(g, u, o = {}) { const cl0 = o.click ?? 0.55, k = ss((u - 0.1) / (cl0 - 0.1 + 0.2)), pop = ss((u - cl0) / 0.12) * (1 - ss((u - cl0 - 0.3) / 0.3));
  bg(g, '#7A3AA8', '#1A0E34', 540, 1000);
  g.fillStyle = INK; rr(g, 40, 900, 1000, 900, 80); g.fill(); g.fillStyle = '#E8502A'; rr(g, 56, 916, 968, 868, 70); g.fill(); g.fillStyle = 'rgba(255,255,255,0.1)'; rr(g, 56, 916, 968, 220, 70); g.fill();   // the seat
  g.fillStyle = 'rgba(0,0,0,0.3)'; ell(g, 560, 1380, 380, 70); g.fill();
  g.save(); g.translate(540, 1180); g.rotate(-0.04); g.fillStyle = INK; rr(g, -340, -260, 680, 520, 30); g.fill(); g.fillStyle = '#E8C48A'; rr(g, -326, -246, 652, 492, 22); g.fill(); g.fillStyle = '#D6A860'; rr(g, -326, 140, 652, 106, 22); g.fill();
  g.fillStyle = '#E8302A'; ell(g, 0, -20, 150, 120); g.fill(); g.fillStyle = '#FFF6D8'; ell(g, 0, -20, 86, 66); g.fill(); g.restore();
  // the strap: from the top-left pillar across the box to the buckle at the right
  const ex = lerp(60, 700, k), ey = lerp(560, 1260, k); g.save(); g.lineCap = 'round'; for (const [col, lw] of [[INK, 100], ['#3A3F52', 78]]) { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(60, 560); g.lineTo(ex, ey); g.stroke(); }
  g.fillStyle = INK; rr(g, ex - 56, ey - 44, 112, 100, 16); g.fill(); g.fillStyle = '#C9CED8'; rr(g, ex - 44, ey - 32, 88, 76, 12); g.fill(); g.restore();
  if (pop > 0) { g.save(); g.translate(740, 1240); g.scale(pop, pop); g.fillStyle = INK; star(g, 0, 0, 130, 8, 0.5); g.fill(); g.fillStyle = '#FFE14A'; star(g, 0, 0, 114, 8, 0.5); g.fill(); g.restore(); }
  vig(g, 0.4, 520, 1300); grain(g, u); }
