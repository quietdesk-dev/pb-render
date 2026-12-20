// kit/lib/boards293.js (W6u 12-20): s293 "What If You Dyed Your Hair at Home" boards + props + overlays. Boards 1080x1920, u = s since the board started. NO flashing (soft pulses <= 0.3 alpha, <= 1.5 Hz).
// No faces on any board object (no eyes on cells, no head eggs): the swelling is drawn on the REAL hero by the spec (boards252.eyePuff + lipsPuff below).
//   boxBoard      the hair-dye box (HAIR COLOR + a brown swatch) and its label card: SKIN TEST FIRST, a red X, a SKIPPED stamp
//   allergyBoard  a dye molecule lands on the scalp skin, an alarm bell rings, plain blue defender cells rush to it
//   swellDownBoard an IV drip + a gauge: the needle falls from red to green, a green check
//   natBoard      the box close-up: NATURAL BROWN on its band and the brown swatch (the ending's key object)
//   overlays      goo (dye on the hair), itchMarks, lipsPuff (head units), tableBox (the box standing on the kitchen table)
//   props         dyebox293 (held), dyebottle293 (held applicator bottle)
import { INK, cl, ss, lerp, grain, vig, rad, lin, shade, rnd } from './boards.js';
import { fitText } from './short.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI, hypot } = Math;
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const bgf = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1350, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };
const ORANGE = '#F2A83A', ORANGE2 = '#D9831E';

// ---------- the box art (shared by the boards, the held prop and the table box). x, y = centre, w x h = size; hair = the swatch colour; name = the band text (or null) ----------
export function boxArt(g, x, y, w, h, hair, name, k = 1) { g.save(); g.translate(x, y); g.scale(k, k); const lw = max(2, w * 0.022);
  g.fillStyle = INK; rr(g, -w / 2 - lw, -h / 2 - lw, w + 2 * lw, h + 2 * lw, w * 0.07); g.fill();
  g.fillStyle = '#FFF8EA'; rr(g, -w / 2, -h / 2, w, h, w * 0.06); g.fill();
  g.fillStyle = ORANGE; g.save(); rr(g, -w / 2, -h / 2, w, h * 0.2, w * 0.06); g.clip(); g.fillRect(-w / 2, -h / 2, w, h * 0.2); g.restore();   // header band
  if (w > 100) fitText(g, 'HAIR COLOR', 0, -h / 2 + h * 0.1, w * 0.86, h * 0.13, { col: '#FFFFFF', stroke: [INK, max(3, w * 0.014)] }); else { g.fillStyle = '#FFFFFF'; g.fillRect(-w * 0.34, -h / 2 + h * 0.07, w * 0.68, h * 0.06); }   // held prop: bars, no text
  g.fillStyle = INK; g.beginPath(); g.arc(0, -h * 0.04, w * 0.3 + lw, 0, 7); g.fill(); g.fillStyle = hair; g.beginPath(); g.arc(0, -h * 0.04, w * 0.3, 0, 7); g.fill();   // the swatch
  g.fillStyle = 'rgba(255,255,255,0.28)'; ell(g, -w * 0.1, -h * 0.04 - w * 0.12, w * 0.14, w * 0.07, -0.5); g.fill();
  g.fillStyle = ORANGE2; g.fillRect(-w * 0.36, h * 0.24, w * 0.72, h * 0.035); g.fillRect(-w * 0.36, h * 0.3, w * 0.5, h * 0.03);   // small print bars
  if (name) { g.fillStyle = INK; rr(g, -w * 0.46, h * 0.34, w * 0.92, h * 0.13, w * 0.03); g.fill(); fitText(g, name, 0, h * 0.405, w * 0.84, h * 0.095, { col: '#FFE14D', stroke: [INK, 2] }); }
  g.restore(); }

// ---------- held props (real size) ----------
addProp('dyebox293', 8, 'h', { rot: -PI / 2, use: [0, 0], band: 5, draw(g) { boxArt(g, 0, 0, 12, 18, '#6A4327', null); } });
addProp('dyebottle293', 6.5, 'h', { rot: -PI / 2, use: [0, 0], band: 2.4, draw(g) {
  g.lineJoin = 'round'; g.beginPath(); g.moveTo(-0.4, -9); g.lineTo(0.4, -9); g.lineTo(0.5, -6.6); g.lineTo(-0.5, -6.6); g.closePath(); g.fillStyle = '#F4F6FA'; g.fill(); g.lineWidth = 0.5; g.strokeStyle = INK; g.stroke();   // nozzle
  g.beginPath(); g.roundRect(-2.7, -6.6, 5.4, 14.6, 1.7); g.fillStyle = ORANGE; g.fill(); g.stroke();
  g.fillStyle = '#FFF8EA'; g.fillRect(-2.7, -1.6, 5.4, 5.6); g.fillStyle = '#6A4327'; g.beginPath(); g.arc(0, 1.2, 1.7, 0, 7); g.fill(); g.stroke(); } });

// ---------- overlays (plate px; x, y = the head centre, r = head radius, f = facing) ----------
// the dye on the hair: cream clumps on top and down the sides, brown-tinted at the edges (k 0..1 = how much is on)
export function goo(g, x, y, r, f, k = 1, t = 0) { if (k <= 0) return; g.save();
  const P = [[-0.78, -0.45, 0.24], [-0.5, -0.78, 0.26], [-0.18, -0.96, 0.27], [0.18, -0.98, 0.27], [0.5, -0.8, 0.26], [0.8, -0.46, 0.24], [-0.9, -0.05, 0.2], [0.9, -0.05, 0.2], [0, -0.7, 0.24], [-0.4, -0.5, 0.2], [0.4, -0.52, 0.2]];
  P.forEach(([dx, dy, rd], i) => { const a = cl((k * P.length - i) / 2, 0, 1); if (a <= 0) return; const cx = x + dx * r, cy = y + dy * r + 0.015 * r * sin(t * 3 + i), R = rd * r * (0.6 + 0.4 * a);
    g.fillStyle = INK; ell(g, cx, cy, R + 0.03 * r, R * 0.86 + 0.03 * r); g.fill(); g.fillStyle = '#F1E7D2'; ell(g, cx, cy, R, R * 0.86); g.fill(); g.fillStyle = 'rgba(150,100,60,0.3)'; ell(g, cx + 0.04 * r, cy + 0.05 * r, R * 0.6, R * 0.4); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.7)'; ell(g, cx - 0.3 * R, cy - 0.35 * R, R * 0.3, R * 0.16, -0.5); g.fill(); });
  g.restore(); }
// soft itch / burn marks beside the head: three short zig-zags + two warm arcs (no flashing)
export function itchMarks(g, x, y, r, f, k = 1, t = 0) { if (k <= 0) return; g.save(); g.globalAlpha = k * (0.75 + 0.2 * sin(t * 7)); g.lineCap = 'round'; g.lineJoin = 'round';
  for (const [dx, dy, s] of [[-1.35, -0.7, -1], [1.35, -0.75, 1], [-1.45, -0.15, -1], [1.45, -0.2, 1]]) { const bx = x + dx * r, by = y + dy * r + 0.03 * r * sin(t * 9 + dx);
    g.strokeStyle = INK; g.lineWidth = 0.1 * r; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + s * 0.16 * r, by - 0.16 * r); g.lineTo(bx + s * 0.04 * r, by - 0.2 * r); g.lineTo(bx + s * 0.24 * r, by - 0.4 * r); g.stroke();
    g.strokeStyle = '#FF6A3A'; g.lineWidth = 0.05 * r; g.stroke(); }
  g.restore(); }
// the swollen lips, in HEAD UNITS inside a FACE transform (mouth at x = mx, y = 18): k 0..1
export function lipsPuff(g, mx, my, k, sk) { if (k <= 0) return; const lipC = shade(sk, -0.12);
  g.fillStyle = lipC; g.beginPath(); g.ellipse(mx, my - 1.9 * k, 6.2 + 1.6 * k, 1.6 + 1.9 * k, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(mx, my + 2.1 * k, 5.6 + 1.6 * k, 1.7 + 2.3 * k, 0, 0, 7); g.fill();
  g.fillStyle = `rgba(214,92,112,${0.34 + 0.2 * k})`; g.beginPath(); g.ellipse(mx, my - 1.9 * k, 6.2 + 1.6 * k, 1.6 + 1.9 * k, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(mx, my + 2.1 * k, 5.6 + 1.6 * k, 1.7 + 2.3 * k, 0, 0, 7); g.fill();
  g.strokeStyle = shade(sk, -0.5); g.lineWidth = 0.9; g.lineCap = 'round'; g.beginPath(); g.moveTo(mx - 6.6 - 1.2 * k, my + 0.1); g.quadraticCurveTo(mx, my + 1.1, mx + 6.6 + 1.2 * k, my + 0.1); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(mx - 1.6, my + 1.1 * k, 2.4, 0.9, 0, 0, 7); g.fill(); }
// the dye box standing on the kitchen table: base centre (x, y), height h (plate px), the swatch = the hero's hair colour
export function tableBox(g, x, y, h, hair, name, k = 1) { if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(-0.04);
  g.fillStyle = 'rgba(0,0,0,0.22)'; ell(g, 0.05 * h, 0.01 * h, 0.4 * h, 0.05 * h); g.fill(); boxArt(g, 0, -h / 2, h * 0.66, h, hair, name, k); g.restore(); }

// ---------- 1. boxBoard: the box + the label card with SKIN TEST FIRST, skipped ----------
export function boxBoard(g, u, o = {}) { const hair = o.hair || '#6A4327';
  bgf(g, '#B88AE8', '#3A2478', 540, 800); g.fillStyle = 'rgba(255,255,255,0.08)'; for (let i = 0; i < 5; i++) { ell(g, 150 + i * 200, 1760 + 30 * sin(i * 3), 120, 120); g.fill(); }
  const kb = ss(u / 0.35); boxArt(g, 540, 640 + 40 * (1 - kb), 560, 800, hair, null, 0.7 + 0.3 * kb);
  const kc = ss((u - 0.3) / 0.3), cy = 1420 + 160 * (1 - kc); g.save(); g.globalAlpha = kc;
  g.fillStyle = INK; rr(g, 70, cy - 150, 940, 300, 36); g.fill(); g.fillStyle = '#FFFFFF'; rr(g, 86, cy - 134, 908, 268, 28); g.fill();
  g.fillStyle = INK; rr(g, 120, cy - 60, 120, 120, 14); g.fill(); g.fillStyle = '#F7F7F7'; rr(g, 130, cy - 50, 100, 100, 8); g.fill();   // the empty check box
  fitText(g, 'SKIN TEST FIRST', 640, cy - 20, 640, 120, { col: '#1A1E2A', stroke: ['#FFFFFF', 1] }); fitText(g, 'WAIT 48 HOURS', 640, cy + 78, 520, 62, { col: '#6A6F80', stroke: ['#FFFFFF', 1] });
  const kx = ss((u - 1.1) / 0.18); if (kx > 0) { g.strokeStyle = INK; g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); g.moveTo(138, cy - 54); g.lineTo(138 + 84 * kx, cy - 54 + 108 * kx); g.moveTo(222, cy - 54); g.lineTo(222 - 84 * kx, cy - 54 + 108 * kx); g.stroke(); g.strokeStyle = '#E8302A'; g.lineWidth = 20; g.stroke(); }
  g.restore();
  const ks = ss((u - 1.35) / 0.2); if (ks > 0) { g.save(); g.translate(560, 1010); g.rotate(-0.14); g.scale(0.7 + 0.3 * ks, 0.7 + 0.3 * ks); g.globalAlpha = ks; g.fillStyle = INK; rr(g, -330, -84, 660, 168, 26); g.fill(); g.fillStyle = '#E8302A'; rr(g, -316, -70, 632, 140, 20); g.fill(); fitText(g, 'SKIPPED', 0, 0, 560, 112, { col: '#FFFFFF', stroke: [INK, 6] }); g.restore(); }
  vig(g, 0.34, 520, 1300); grain(g, u); }

// ---------- 2. allergyBoard: a molecule lands on the scalp, the alarm rings, plain defender cells rush in ----------
export function allergyBoard(g, u, o = {}) { const sk = o.skin || '#E0A47A';
  bgf(g, '#B060D8', '#2E1A5E', 540, 800);
  // the scalp: a skin band with a hair shaft coming out of it, cut-away side view
  g.fillStyle = INK; g.fillRect(-10, 1228, 1100, 700); g.fillStyle = sk; g.fillRect(0, 1240, 1080, 150); g.fillStyle = shade(sk, -0.14); g.fillRect(0, 1390, 1080, 530);
  g.fillStyle = INK; rr(g, 786, 1010, 54, 260, 22); g.fill(); g.fillStyle = o.hair || '#6A4327'; rr(g, 794, 1018, 38, 246, 16); g.fill();
  // the molecule: a hexagon ring of six atoms + two bumps (green, no eyes), drops in then sits on the skin
  const k = ss(u / 0.55), mx = lerp(300, 420, k), my = lerp(330, 1100, k) + (k >= 1 ? 6 * sin(u * 6) : 0);
  g.save(); g.translate(mx, my); g.rotate(u * 0.5); g.strokeStyle = INK; g.lineWidth = 30; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= 6; i++) { const a = i * PI / 3; g[i ? 'lineTo' : 'moveTo'](cos(a) * 92, sin(a) * 92); } g.stroke();
  g.strokeStyle = '#7ED03A'; g.lineWidth = 16; g.stroke(); for (let i = 0; i < 6; i++) { const a = i * PI / 3; g.fillStyle = INK; g.beginPath(); g.arc(cos(a) * 92, sin(a) * 92, 36, 0, 7); g.fill(); g.fillStyle = i % 2 ? '#3FA83A' : '#A8E85A'; g.beginPath(); g.arc(cos(a) * 92, sin(a) * 92, 28, 0, 7); g.fill(); }
  g.restore();
  // the alarm bell (top right): swings, soft red rings
  const kb = ss((u - 0.5) / 0.3); if (kb > 0) { g.save(); g.translate(830, 360); g.globalAlpha = kb; for (let i = 0; i < 3; i++) { const ph = ((u * 1.3 + i / 3) % 1); g.strokeStyle = `rgba(255,90,70,${0.45 * (1 - ph)})`; g.lineWidth = 14; g.beginPath(); g.arc(0, 40, 150 * (0.7 + 0.8 * ph), 0, 7); g.stroke(); }
    g.rotate(0.18 * sin(u * 14)); g.fillStyle = INK; g.beginPath(); g.moveTo(-150, 120); g.quadraticCurveTo(-140, -150, 0, -150); g.quadraticCurveTo(140, -150, 150, 120); g.closePath(); g.fill(); g.fillStyle = '#FFD84A'; g.beginPath(); g.moveTo(-130, 106); g.quadraticCurveTo(-122, -128, 0, -128); g.quadraticCurveTo(122, -128, 130, 106); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.5)'; ell(g, -52, -60, 24, 52, 0.4); g.fill(); g.fillStyle = INK; ell(g, 0, 140, 44, 34); g.fill(); g.fillStyle = '#FFB020'; ell(g, 0, 138, 32, 24); g.fill(); g.restore(); }
  // the defenders: 9 plain blue cells (white shine, no faces) stream from the right toward the molecule
  const kd = ss((u - 0.7) / 0.9); if (kd > 0) for (let i = 0; i < 9; i++) { const sx = 1180 + 140 * (i % 3), sy = 1040 + 140 * ((i * 5) % 4) - 200, ex = mx + 140 + 90 * (i % 3) - 60 * ((i * 7) % 3), ey = my - 80 + 100 * (i % 4) - 30, a = cl(kd * 1.5 - i * 0.06, 0, 1), x = lerp(sx, ex, ss(a)), y = lerp(sy, ey, ss(a)) + 8 * sin(u * 8 + i), R = 54 + 8 * rnd(i);
    g.fillStyle = INK; g.beginPath(); g.arc(x, y, R + 9, 0, 7); g.fill(); g.fillStyle = '#3FA0F0'; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.55)'; ell(g, x - 0.3 * R, y - 0.38 * R, 0.34 * R, 0.2 * R, -0.5); g.fill(); g.fillStyle = 'rgba(20,60,140,0.25)'; ell(g, x + 0.25 * R, y + 0.3 * R, 0.5 * R, 0.4 * R); g.fill(); }
  vig(g, 0.34, 520, 1300); grain(g, u); }

// ---------- 3. swellDownBoard: an IV drip bag + a gauge falling from red to green ----------
export function swellDownBoard(g, u, o = {}) {
  bgf(g, '#7ADBC8', '#1E6E86', 540, 800);
  // IV bag + stand
  g.fillStyle = INK; rr(g, 150, 330, 10, 330, 5); g.fill(); g.fillStyle = INK; rr(g, 120, 330, 560, 20, 10); g.fill();
  g.fillStyle = INK; rr(g, 290, 340, 300, 500, 70); g.fill(); g.fillStyle = 'rgba(235,248,255,0.95)'; rr(g, 302, 352, 276, 476, 60); g.fill(); const lv = 1 - 0.25 * ss(u / 1.2); g.save(); rr(g, 302, 352, 276, 476, 60); g.clip(); g.fillStyle = '#9ADAF8'; g.fillRect(302, 352 + 476 * (1 - lv), 276, 476 * lv); g.restore();
  g.fillStyle = 'rgba(255,255,255,0.6)'; rr(g, 322, 390, 28, 300, 14); g.fill(); g.fillStyle = INK; rr(g, 420, 836, 40, 130, 14); g.fill(); g.fillStyle = '#E8F6FF'; rr(g, 428, 844, 24, 114, 10); g.fill();
  const dy = ((u * 1.4) % 1); g.fillStyle = INK; ell(g, 440, 990 + 140 * dy, 16, 22); g.fill(); g.fillStyle = '#9ADAF8'; ell(g, 440, 990 + 140 * dy, 10, 15); g.fill();
  g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(440, 1000); g.quadraticCurveTo(440, 1500, 760, 1500); g.stroke(); g.strokeStyle = '#E8F6FF'; g.lineWidth = 7; g.stroke();
  // the gauge (right): a half dial, red -> yellow -> green, the needle swings down the scale
  const gx = 760, gy = 1020, R = 270; g.fillStyle = INK; g.beginPath(); g.arc(gx, gy, R + 22, PI, 0); g.closePath(); g.fill(); g.fillStyle = '#FFF8EA'; g.beginPath(); g.arc(gx, gy, R, PI, 0); g.closePath(); g.fill();
  const cols = ['#E8302A', '#F2A83A', '#F7DC3A', '#7ED03A', '#3FBF6A']; cols.forEach((c, i) => { g.strokeStyle = c; g.lineWidth = 54; g.beginPath(); g.arc(gx, gy, R - 56, PI + i * PI / 5, PI + (i + 1) * PI / 5); g.stroke(); });
  const na = PI + lerp(0.12, 0.88, ss((u - 0.1) / 0.9)) * PI * 0.0 + PI * lerp(0.08, 0.92, ss((u - 0.1) / 1.0)); g.save(); g.translate(gx, gy); g.rotate(na); g.fillStyle = INK; g.beginPath(); g.moveTo(0, -16); g.lineTo(R - 40, 0); g.lineTo(0, 16); g.closePath(); g.fill(); g.restore(); g.fillStyle = INK; g.beginPath(); g.arc(gx, gy, 34, 0, 7); g.fill(); g.fillStyle = '#E8F0FA'; g.beginPath(); g.arc(gx, gy, 20, 0, 7); g.fill();
  const ck = ss((u - 1.0) / 0.25); if (ck > 0) { g.save(); g.translate(700, 1480); g.scale(ck, ck); g.fillStyle = INK; g.beginPath(); g.arc(0, 0, 150, 0, 7); g.fill(); g.fillStyle = '#3FBF6A'; g.beginPath(); g.arc(0, 0, 136, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 56; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-64, 4); g.lineTo(-18, 52); g.lineTo(70, -50); g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 34; g.stroke(); g.restore(); }
  vig(g, 0.34, 520, 1300); grain(g, u); }

// ---------- 4. natBoard: the box close-up, NATURAL BROWN on the band, big ----------
export function natBoard(g, u, o = {}) { const hair = o.hair || '#6A4327';
  bgf(g, '#F2C06A', '#8A4A1E', 540, 820); const k = ss(u / 0.3);
  boxArt(g, 540, 900, 700 * (0.9 + 0.1 * k), 1060 * (0.9 + 0.1 * k), hair, 'NATURAL BROWN', 1);
  vig(g, 0.34, 520, 1300); grain(g, u); }
