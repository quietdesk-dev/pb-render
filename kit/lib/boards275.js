// kit/lib/boards275.js (W4k 12-18): s275 "What If You Carried All the Groceries at Once" boards + props.
//   props: groceryBag (hangs from its hook point), waterCase, eggCarton (closed / open + sparkle), sling, wrap, lump, tabletArm, needleHolder
//   boards: tripsBoard (trip 1 OK, trip 2 crossed out), caseBoard (the water case teeters at the red back door), elbowBoard {mode: snap|torn|sew}, lumpBoard
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs, hypot, atan2 } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
export const BAGC = ['#2EA85A', '#F28A2E', '#8A4AD8', '#1FA9C8', '#E8473B', '#F2C230', '#D84A9A', '#3A6AD8'];

// ---------- a grocery bag hanging from its hook point (x, y); s = px per unit (the bag is ~100 units tall), sw = swing (rad), kind 0-3 = what pokes out ----------
export function groceryBag(g, x, y, s, col, kind = 0, sw = 0) { g.save(); g.translate(x, y); g.rotate(sw); g.scale(s, s); g.lineJoin = 'round';
  // what pokes out of the top (behind the front panel)
  if (kind === 0) { g.fillStyle = '#E8B860'; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.ellipse(-12, 22, 7, 22, -0.3, 0, 7); g.fill(); g.stroke(); }          // bread
  if (kind === 1) { g.fillStyle = '#3FB84A'; for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(-8 + 8 * i, 22, 6, 14, -0.4 + 0.4 * i, 0, 7); g.fill(); } }   // greens
  if (kind === 2) { g.fillStyle = '#F4F4F4'; g.strokeStyle = INK; g.lineWidth = 3; rr(g, 2, 14, 16, 34, 4); g.fill(); g.stroke(); g.fillStyle = '#2F7FD8'; g.fillRect(4, 26, 12, 8); }   // milk
  if (kind === 3) { g.fillStyle = '#F2D23A'; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.ellipse(6, 24, 8, 16, 0.5, 0, 7); g.fill(); g.stroke(); }          // banana-ish squash
  // the two handles meet at the hook
  g.strokeStyle = shade(col, -0.35); g.lineWidth = 5; g.beginPath(); g.moveTo(-20, 32); g.quadraticCurveTo(-6, -4, 0, 0); g.quadraticCurveTo(6, -4, 20, 32); g.stroke();
  // body: a slightly flared bag, a fold shade, a highlight
  g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 3.5; g.beginPath(); g.moveTo(-30, 32); g.lineTo(30, 32); g.lineTo(34, 100); g.quadraticCurveTo(0, 106, -34, 100); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = shade(col, -0.22); g.beginPath(); g.moveTo(14, 34); g.lineTo(30, 32); g.lineTo(34, 100); g.lineTo(18, 102); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.28)'; g.beginPath(); g.moveTo(-26, 38); g.lineTo(-18, 38); g.lineTo(-20, 92); g.lineTo(-28, 92); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.arc(-2, 66, 9, 0, 7); g.fill(); g.fillStyle = shade(col, -0.1); g.beginPath(); g.arc(-2, 66, 5, 0, 7); g.fill();   // a store-logo dot (no text)
  g.restore(); }

// ---------- a shrink-wrapped case of water (centre x, y; w wide; rot) ----------
export function waterCase(g, x, y, w, rot = 0) { const s = w / 120; g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.fillStyle = 'rgba(0,0,0,0.18)'; g.beginPath(); g.ellipse(4, 40, 62, 8, 0, 0, 7); g.fill();
  g.fillStyle = '#BFE6F8'; g.strokeStyle = INK; g.lineWidth = 3.5; rr(g, -60, -34, 120, 72, 10); g.fill(); g.stroke();
  for (let i = 0; i < 4; i++) { const bx = -45 + 30 * i; g.fillStyle = '#E9F7FF'; rr(g, bx - 11, -26, 22, 58, 8); g.fill(); g.fillStyle = '#2F7FD8'; rr(g, bx - 7, -40, 14, 10, 3); g.fill(); g.strokeStyle = INK; g.lineWidth = 2.5; g.stroke(); }
  g.fillStyle = '#2F7FD8'; g.fillRect(-60, -2, 120, 16); g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(-40, 6); g.quadraticCurveTo(-30, -4, -20, 6); g.quadraticCurveTo(-10, 16, 0, 6); g.quadraticCurveTo(10, -4, 20, 6); g.lineWidth = 3; g.strokeStyle = '#FFFFFF'; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(-54, -30, 8, 62); g.restore(); }

// ---------- an egg carton: (x, y) = bottom centre, w wide; open 0..1 (lid tips back), shine 0..1 (sparkles on the eggs) ----------
export function eggCarton(g, x, y, w, open = 0, shine = 0, t = 0) { const s = w / 200; g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = 'round';
  const pulp = '#E9C9A0', pulpD = '#C9A27A';
  if (open > 0.02) {   // the lid tipped up behind the eggs
    const lh = 70 * open; g.fillStyle = pulpD; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(-100, -46); g.lineTo(100, -46); g.lineTo(94, -46 - lh); g.lineTo(-94, -46 - lh); g.closePath(); g.fill(); g.stroke();
    // two rows of eggs (back row smaller)
    for (const [row, yy, sz] of [[0, -50, 0.86], [1, -34, 1]]) for (let i = 0; i < 6; i++) { const ex = -84 + 33.6 * i; g.fillStyle = row ? '#FFF6E6' : '#F4E4CC'; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.ellipse(ex, yy - 6, 14 * sz, 18 * sz, 0, 0, 7); g.fill(); g.stroke();
      g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.ellipse(ex - 5 * sz, yy - 13 * sz, 4 * sz, 6 * sz, -0.3, 0, 7); g.fill(); }
  }
  // the base tray with cups
  g.fillStyle = pulp; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(-100, -40); g.lineTo(100, -40); g.lineTo(92, 0); g.lineTo(-92, 0); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = pulpD; g.lineWidth = 3; for (let i = 1; i < 6; i++) { const cx = -92 + 30.7 * i; g.beginPath(); g.moveTo(cx, -36); g.lineTo(cx, -4); g.stroke(); }
  if (open <= 0.02) {   // closed lid on top: bumps
    g.fillStyle = pulp; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(-100, -40); for (let i = 0; i < 6; i++) { const cx = -84 + 33.6 * i; g.quadraticCurveTo(cx - 16, -40, cx - 16, -52); g.quadraticCurveTo(cx, -70, cx + 16, -52); g.quadraticCurveTo(cx + 16, -40, cx + 17, -40); } g.lineTo(100, -40); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(-90, -48, 180, 5); }
  if (shine > 0) for (let i = 0; i < 4; i++) { const a = fr(t * 0.9 + i * 0.27), sx = -70 + 46 * i, sy = -80 - 26 * sin(i * 2.1), k = shine * sin(a * PI), R = 16 * k;
    if (R > 0.5) { g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(sx, sy - R); g.quadraticCurveTo(sx, sy, sx + R, sy); g.quadraticCurveTo(sx, sy, sx, sy + R); g.quadraticCurveTo(sx, sy, sx - R, sy); g.quadraticCurveTo(sx, sy, sx, sy - R); g.fill(); } }
  g.restore(); }

// ---------- a sling: a cloth pouch round the forearm (elbow E -> wrist H) + a strap from each end up to the neck N (r = head radius px) ----------
export function sling(g, N, E, H, r, col = '#2F6FD8') { const dx = H[0] - E[0], dy = H[1] - E[1], d = hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, nx = -uy, ny = ux, wv = 0.3 * r;
  const A = [E[0] - 0.15 * ux * r, E[1] - 0.15 * uy * r], Bp = [H[0] + 0.05 * ux * r, H[1] + 0.05 * uy * r], dn = ny > 0 ? 1 : -1;   // the pouch hangs on the lower side
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  const strap = (P0) => { g.strokeStyle = INK; g.lineWidth = 0.16 * r; g.beginPath(); g.moveTo(P0[0], P0[1]); g.lineTo(N[0], N[1]); g.stroke(); g.strokeStyle = shade(col, -0.15); g.lineWidth = 0.1 * r; g.stroke(); };
  strap(Bp); strap(A);
  g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 0.05 * r; g.beginPath(); g.moveTo(A[0] - nx * dn * wv * 0.5, A[1] - ny * dn * wv * 0.5); g.lineTo(Bp[0] - nx * dn * wv * 0.5, Bp[1] - ny * dn * wv * 0.5);
  g.quadraticCurveTo(Bp[0] + nx * dn * wv * 1.6, Bp[1] + ny * dn * wv * 1.6, (A[0] + Bp[0]) / 2 + nx * dn * wv * 1.5, (A[1] + Bp[1]) / 2 + ny * dn * wv * 1.5); g.quadraticCurveTo(A[0] + nx * dn * wv * 1.4, A[1] + ny * dn * wv * 1.4, A[0] - nx * dn * wv * 0.5, A[1] - ny * dn * wv * 0.5); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 0.04 * r; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(Bp[0], Bp[1]); g.stroke();
  g.restore(); }
// ---------- an elastic wrap round the elbow (E) along the forearm toward H ----------
export function wrap(g, E, H, r) { const dx = H[0] - E[0], dy = H[1] - E[1], d = hypot(dx, dy) || 1, a = atan2(dy, dx); g.save(); g.translate(E[0], E[1]); g.rotate(a);
  g.fillStyle = '#F7F1E6'; g.strokeStyle = INK; g.lineWidth = 0.045 * r; rr(g, -0.32 * r, -0.17 * r, 0.32 * r + 0.55 * min(d, 1.4 * r), 0.34 * r, 0.1 * r); g.fill(); g.stroke();
  g.strokeStyle = '#D8CDBA'; g.lineWidth = 0.035 * r; for (let i = 0; i < 4; i++) { const x = -0.22 * r + 0.18 * r * i; g.beginPath(); g.moveTo(x, -0.15 * r); g.lineTo(x + 0.1 * r, 0.15 * r); g.stroke(); }
  g.restore(); }
// ---------- the bicep lump (a skin bulge on the upper arm), k 0..1 ----------
export function lump(g, x, y, r, k, skin, ang = 0) { if (k <= 0.01) return; const R = 0.22 * r * k; g.save(); g.translate(x, y); g.rotate(ang);
  g.fillStyle = 'rgba(0,0,0,0.18)'; g.beginPath(); g.ellipse(0.04 * r, 0.06 * r, R * 1.25, R * 0.95, 0, 0, 7); g.fill();
  g.fillStyle = skin; g.strokeStyle = INK; g.lineWidth = 0.04 * r; g.beginPath(); g.ellipse(0, 0, R * 1.25, R * 0.95, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(-0.35 * R, -0.35 * R, 0.45 * R, 0.28 * R, -0.4, 0, 7); g.fill(); g.restore(); }
// ---------- the doctor's tablet: an arm drawing, the elbow ringed in red ----------
export function tabletArm(g, x, y, s, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = INK; rr(g, -120, -170, 240, 176, 22); g.fill(); g.fillStyle = '#1E3A66'; rr(g, -110, -160, 220, 156, 14); g.fill();
  g.strokeStyle = '#F2D3B0'; g.lineCap = 'round'; g.lineWidth = 26; g.beginPath(); g.moveTo(-80, -120); g.lineTo(-10, -70); g.lineTo(70, -110); g.stroke();
  g.strokeStyle = '#E8473B'; g.lineWidth = 7; g.beginPath(); g.arc(-10, -70, 26 + 4 * sin(t * 8), 0, 7); g.stroke(); g.restore(); }
// ---------- a needle holder with a curved needle (held in a fist at x, y; pointing up) ----------
export function needleHolder(g, x, y, s, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = '#B8C2CE'; g.lineWidth = 6; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-6, 10); g.lineTo(-2, -70); g.moveTo(6, 10); g.lineTo(2, -70); g.stroke(); g.strokeStyle = '#8A96A6'; g.lineWidth = 4; g.beginPath(); g.arc(-10, 18, 9, 0, 7); g.arc(10, 18, 9, 0, 7); g.stroke();
  g.strokeStyle = '#E9EEF4'; g.lineWidth = 3.5; g.beginPath(); g.arc(8, -76, 14, PI, 2 * PI); g.stroke(); g.strokeStyle = '#2F7FD8'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(22, -76); g.quadraticCurveTo(40, -60 + 6 * sin(t * 4), 34, -30); g.stroke();
  glow(g, 8, -80, 30, 'rgba(255,255,255,1)', 0.35); g.restore(); }

// ================================ BOARDS (1080 x 1920, u = s since the board started) ================================
function sky(g, top, bot) { g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, top], [1, bot]]); g.fillRect(0, 0, 1080, 1920); }

// tripsBoard {x}: a top-down driveway: the car at the bottom, the house + red back door at the top; TRIP 1 runs (dots), TRIP 2 gets stamped out at o.x
export function tripsBoard(g, u, o = {}) { const xk = ss((u - (o.x ?? 0.75)) / 0.18), pop = 1 + 0.25 * sin(cl((u - (o.x ?? 0.75)) / 0.25) * PI);
  sky(g, '#5ED06A', '#2E9E48'); for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(20,90,40,0.35)'; g.fillRect(rnd(i) * 1080, rnd(i + 50) * 1920, 6, 22); }
  // the house wall + the red back door at the top
  g.fillStyle = '#5A7FE0'; g.fillRect(0, 0, 1080, 520); g.strokeStyle = 'rgba(0,0,0,0.15)'; g.lineWidth = 4; for (let y = 30; y < 520; y += 46) { g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); }
  g.fillStyle = '#C82A2A'; g.strokeStyle = INK; g.lineWidth = 8; rr(g, 430, 160, 220, 360, 10); g.fill(); g.stroke(); g.fillStyle = '#F2C230'; g.beginPath(); g.arc(612, 350, 14, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#B9946A'; g.fillRect(380, 520, 320, 60); g.strokeStyle = INK; g.strokeRect(380, 520, 320, 60);
  // the driveway + the car (top-down) at the bottom
  g.fillStyle = '#8C93A3'; g.fillRect(250, 1340, 580, 580); g.fillStyle = '#2F55C8'; g.strokeStyle = INK; g.lineWidth = 8; rr(g, 380, 1460, 320, 440, 70); g.fill(); g.stroke();
  g.fillStyle = '#9FD8F8'; rr(g, 410, 1500, 260, 110, 30); g.fill(); g.stroke(); rr(g, 410, 1780, 260, 90, 30); g.fill(); g.stroke();
  // the two trips (dotted paths, marching)
  const path = (x0, bend, col, k) => { g.save(); g.setLineDash([26, 22]); g.lineDashOffset = -u * 140; g.strokeStyle = col; g.lineWidth = 16; g.lineCap = 'round'; g.globalAlpha = k;
    g.beginPath(); g.moveTo(x0, 1440); g.bezierCurveTo(x0 + bend, 1100, x0 - bend, 800, 540, 620); g.stroke(); g.restore(); };
  path(470, -260, '#FFFFFF', 1); path(610, 260, '#FFF07A', ss(u / 0.3));
  const tag = (x, y, txt, col) => { g.save(); g.translate(x, y); g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 6; rr(g, -150, -50, 300, 100, 24); g.fill(); g.stroke(); fitText(g, txt, 0, 0, 260, 72, { col: INK }); g.restore(); };
  tag(250, 1000, 'TRIP 1', '#FFFFFF'); tag(830, 1000, 'TRIP 2', '#FFF07A');
  if (xk > 0) { g.save(); g.translate(830, 1000); g.scale(pop, pop); g.strokeStyle = '#E8283A'; g.lineWidth = 34; g.lineCap = 'round'; g.globalAlpha = xk;
    g.beginPath(); g.moveTo(-150, -150); g.lineTo(150, 150); g.moveTo(150, -150); g.lineTo(-150, 150); g.stroke(); g.restore(); }
  vig(g, 0.35); grain(g, u); }

// caseBoard {skin, sleeve}: close at the red back door: his two forearms come in from the bottom, bags hang off them, the water case on top teeters more and more
export function caseBoard(g, u, o = {}) { const sk = o.skin || '#F2C6A0', sl = o.sleeve || '#E8503A', wob = 0.06 * sin(u * 9) + 0.16 * ss(u / 1.5), sh = 6 * sin(u * 31);
  g.fillStyle = '#4F74D8'; g.fillRect(0, 0, 1080, 1920); g.strokeStyle = 'rgba(0,0,0,0.16)'; g.lineWidth = 6; for (let y = 40; y < 1920; y += 70) { g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); }
  g.fillStyle = '#C82A2A'; g.strokeStyle = INK; g.lineWidth = 10; rr(g, 300, -40, 560, 1500, 16); g.fill(); g.stroke(); g.fillStyle = '#A81F22'; rr(g, 360, 80, 440, 520, 12); g.fill(); rr(g, 360, 680, 440, 640, 12); g.fill();
  g.fillStyle = '#F2C230'; g.beginPath(); g.arc(790, 760, 26, 0, 7); g.fill(); g.stroke(); glow(g, 900, 200, 420, 'rgba(255,240,200,1)', 0.25);
  g.fillStyle = '#B9946A'; g.fillRect(0, 1460, 1080, 460); g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(0, 1460); g.lineTo(1080, 1460); g.stroke();
  // the two forearms (sleeve at the bottom edge, skin to the fists)
  const arm = (x0, y0, x1, y1) => { g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 120; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = sk; g.lineWidth = 104; g.stroke();
    g.fillStyle = sk; g.beginPath(); g.ellipse(x1 + 20, y1 - 6, 62, 54, 0, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke(); g.fillStyle = sl; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.arc(x0, y0 + 40, 100, 0, 7); g.fill(); g.stroke(); };
  g.save(); g.translate(0, sh); arm(80, 1820, 420, 1230); arm(1000, 1840, 700, 1260);
  [[220, 1530, 0], [330, 1380, 1], [790, 1400, 2], [900, 1560, 3]].forEach(([x, y, k], i) => groceryBag(g, x, y, 4.3, BAGC[i + 2], k, 0.08 * sin(u * 5 + i)));
  // the bags piled on the forearms, the case on top, sliding right
  [[460, 1160, 0], [620, 1150, 1]].forEach(([x, y, k], i) => groceryBag(g, x, y, 3.6, BAGC[i], k, 0.05 * sin(u * 6 + i)));
  waterCase(g, 560 + 140 * ss(u / 1.5), 1020 - 20 * ss(u / 1.5), 620, wob); g.restore();
  if (u > 1.0) { g.strokeStyle = '#FFFFFF'; g.lineWidth = 10; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(900 + 30 * i, 860 + 40 * i); g.lineTo(960 + 30 * i, 830 + 40 * i); g.stroke(); } }
  vig(g, 0.35); grain(g, u); }

// elbowBoard {mode: snap | torn | sew, at}: a cutaway of his arm (bent at the elbow): the humerus, the forearm bones, the biceps, its tendon to the forearm bone
export function elbowBoard(g, u, o = {}) { const mode = o.mode || 'snap', at = o.at ?? 1.0, k = mode === 'snap' ? ss((u - at) / 0.12) : 1, sew = mode === 'sew' ? ss((u - 0.15) / 0.9) : 0;
  g.fillStyle = rad(g, 540, 900, 80, 1300, [[0, '#7A2A8A'], [1, '#2A0E3A']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(255,200,255,${0.05 + 0.05 * rnd(i)})`; g.beginPath(); g.arc(rnd(i + 3) * 1080, fr(rnd(i + 7) + u * 0.03) * 1920, 6 + 18 * rnd(i + 9), 0, 7); g.fill(); }
  const Sh = [250, 430], El = [640, 1120], Wr = [330, 1640];   // shoulder, elbow, wrist
  // the arm outline (see-through skin)
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = 'rgba(255,210,180,0.32)'; g.lineWidth = 330; g.beginPath(); g.moveTo(Sh[0], Sh[1]); g.lineTo(El[0], El[1]); g.lineTo(Wr[0], Wr[1]); g.stroke();
  g.restore();
  // bones (ivory, shaded)
  const bone = (A, Bq, w) => { g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = w + 12; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(Bq[0], Bq[1]); g.stroke(); g.strokeStyle = '#F4E8CC'; g.lineWidth = w; g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = w * 0.25; g.beginPath(); g.moveTo(A[0] - w * 0.2, A[1]); g.lineTo(Bq[0] - w * 0.2, Bq[1]); g.stroke(); g.restore(); };
  bone(Sh, El, 74); bone([El[0] - 20, El[1] + 10], Wr, 56); bone([El[0] + 16, El[1] + 30], [Wr[0] + 44, Wr[1] + 20], 44);
  g.fillStyle = '#F4E8CC'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(El[0], El[1], 60, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.arc(Sh[0], Sh[1], 70, 0, 7); g.fill(); g.stroke();
  // the attachment point on the forearm bone + the tendon end
  const Att = [lerp(El[0], Wr[0], 0.2) + 10, lerp(El[1], Wr[1], 0.2)];
  // the muscle: a spindle along the upper arm; when torn it balls up toward the shoulder
  const ball = mode === 'torn' ? 1 : mode === 'sew' ? 1 - sew : k, mc = [lerp(lerp(Sh[0], El[0], 0.5), lerp(Sh[0], El[0], 0.25), ball) + 70, lerp(lerp(Sh[1], El[1], 0.5), lerp(Sh[1], El[1], 0.25), ball)];
  const mL = lerp(300, 170, ball), mW = lerp(80, 120, ball), ma = atan2(El[1] - Sh[1], El[0] - Sh[0]);
  const tEnd = [mc[0] + cos(ma) * mL / 2, mc[1] + sin(ma) * mL / 2];
  // the tendon (white cord): stretched + wobbling before the snap; after it, a loose end
  const tend = (A, Bq, wv) => { g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 30; const mx = (A[0] + Bq[0]) / 2 + wv, my = (A[1] + Bq[1]) / 2 - wv * 0.4; g.beginPath(); g.moveTo(A[0], A[1]); g.quadraticCurveTo(mx, my, Bq[0], Bq[1]); g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 20; g.stroke(); g.restore(); };
  if (mode === 'snap' && k < 0.5) { const st = ss(u / Math.max(0.2, at)), wv = 26 * sin(u * 40) * st; tend(tEnd, Att, wv);
    g.strokeStyle = `rgba(255,220,80,${0.6 * st})`; g.lineWidth = 6; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc((tEnd[0] + Att[0]) / 2, (tEnd[1] + Att[1]) / 2, 60 + 20 * i + 10 * sin(u * 20), 0, 7); g.stroke(); } }
  else { const looseEnd = mode === 'sew' ? [lerp(tEnd[0] + 30, Att[0], sew), lerp(tEnd[1] + 120, Att[1], sew)] : [tEnd[0] + 30 + 14 * sin(u * 7), tEnd[1] + 120 + 10 * sin(u * 5)]; tend(tEnd, looseEnd, 30 * sin(u * 6) * (1 - sew));
    if (mode !== 'sew' || sew < 0.98) { g.save(); g.translate(Att[0], Att[1]); const pr = 1 + 0.15 * sin(u * 9); g.strokeStyle = '#FF3A3A'; g.lineWidth = 12; g.beginPath(); g.arc(0, 0, 70 * pr, 0, 7); g.stroke(); g.restore(); } }
  // the muscle body on top
  g.save(); g.translate(mc[0], mc[1]); g.rotate(ma); g.fillStyle = lin(g, 0, -mW, 0, mW, [[0, '#FF8A8A'], [0.5, '#E8473B'], [1, '#A82A3A']]); g.strokeStyle = INK; g.lineWidth = 8;
  g.beginPath(); g.ellipse(0, 0, mL / 2, mW, 0, 0, 7); g.fill(); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 5; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(-mL / 2 + 30, i * mW * 0.3); g.quadraticCurveTo(0, i * mW * 0.4, mL / 2 - 30, i * mW * 0.3); g.stroke(); } g.restore();
  // the snap: a flash, recoil lines, a rubber-band zigzag
  if (mode === 'snap' && k > 0) { const f = 1 - ss((u - at - 0.1) / 0.5); glow(g, Att[0] - 40, Att[1] - 120, 360, 'rgba(255,240,120,1)', 0.85 * f); g.strokeStyle = `rgba(255,255,255,${f})`; g.lineWidth = 12; g.lineCap = 'round';
    for (let i = 0; i < 8; i++) { const a = i * PI / 4 + 0.3, R0 = 70 + 120 * (1 - f), R1 = R0 + 90; g.beginPath(); g.moveTo(Att[0] - 40 + cos(a) * R0, Att[1] - 120 + sin(a) * R0); g.lineTo(Att[0] - 40 + cos(a) * R1, Att[1] - 120 + sin(a) * R1); g.stroke(); } }
  // the sew: a curved needle loops thread round the tendon end + the bone
  if (mode === 'sew') { const n = [Att[0] + 60 + 40 * sin(u * 9), Att[1] - 30 + 30 * cos(u * 9)]; g.strokeStyle = '#2F7FD8'; g.lineWidth = 8; g.beginPath(); for (let i = 0; i < 5; i++) { const y = Att[1] - 50 + 25 * i; g.moveTo(Att[0] - 40, y); g.lineTo(Att[0] + 40, y + 12); } g.globalAlpha = sew; g.stroke(); g.globalAlpha = 1;
    g.strokeStyle = '#E9EEF4'; g.lineWidth = 12; g.beginPath(); g.arc(n[0], n[1], 46, PI * 0.9, PI * 2.1); g.stroke(); g.strokeStyle = '#2F7FD8'; g.lineWidth = 6; g.beginPath(); g.moveTo(n[0] + 44, n[1] + 10); g.quadraticCurveTo(n[0] + 100, n[1] + 120, Att[0] + 40, Att[1] + 60); g.stroke();
    if (sew > 0.95) glow(g, Att[0], Att[1], 220, 'rgba(120,255,160,1)', 0.5); }
  vig(g, 0.4); grain(g, u); }

// lumpBoard {skin, sleeve, at}: his side from the shoulder down (coral tee, violet room behind): the upper arm hangs, the elbow bends, the forearm + open hand come forward;
//   the bicep rolls up into a round lump just under the sleeve (a whole arm with a hand, so it reads as an ARM at phone size)
export function lumpBoard(g, u, o = {}) { const sk = o.skin || '#F2C6A0', sl = o.sleeve || '#E8503A', k = ss((u - (o.at ?? 0.1)) / 0.4), bob = 1 + 0.06 * sin(u * 14) * k;
  g.fillStyle = rad(g, 700, 700, 100, 1400, [[0, '#9A6AE0'], [1, '#4A2A8A']]); g.fillRect(0, 0, 1080, 1920); glow(g, 860, 360, 360, 'rgba(255,220,150,1)', 0.35);
  // the tee: his torso at the left
  g.fillStyle = sl; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(-60, 120); g.quadraticCurveTo(300, 60, 420, 300); g.lineTo(330, 2000); g.lineTo(-60, 2000); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = 'rgba(0,0,0,0.14)'; g.fillRect(-60, 900, 360, 1100);
  const S = [430, 470], E = [560, 1180], Hn = [930, 1020];
  const limb = (A, Bq, w) => { g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = w + 24; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(Bq[0], Bq[1]); g.stroke(); g.strokeStyle = sk; g.lineWidth = w; g.stroke(); };
  limb(S, E, 230); limb(E, Hn, 190);
  // the open hand (palm up, four fingers + a thumb)
  g.save(); g.translate(Hn[0], Hn[1]); g.rotate(-0.4); g.fillStyle = sk; g.strokeStyle = INK; g.lineWidth = 11; g.beginPath(); g.ellipse(40, 0, 110, 90, 0, 0, 7); g.fill(); g.stroke();
  for (let i = 0; i < 4; i++) { g.save(); g.translate(130, -60 + 40 * i); g.rotate(-0.1 + 0.05 * i); g.beginPath(); g.ellipse(50, 0, 70, 22, 0, 0, 7); g.fill(); g.stroke(); g.restore(); }
  g.save(); g.translate(40, -90); g.rotate(-1.0); g.beginPath(); g.ellipse(40, 0, 60, 26, 0, 0, 7); g.fill(); g.stroke(); g.restore(); g.restore();
  // the sleeve over the shoulder
  g.fillStyle = sl; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(250, 200); g.quadraticCurveTo(540, 220, 600, 560); g.lineTo(300, 640); g.closePath(); g.fill(); g.stroke();
  // the lump: rises just under the sleeve
  const L = [520, 720], R = 135 * k * bob; if (R > 2) { g.fillStyle = 'rgba(0,0,0,0.16)'; g.beginPath(); g.ellipse(L[0] + 30, L[1] + 30, R * 1.0, R * 1.15, 0.2, 0, 7); g.fill();
    g.fillStyle = sk; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.ellipse(L[0] + 40, L[1], R * 0.95, R * 1.1, 0.2, 0, 7); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(L[0] + 40 - 0.35 * R, L[1] - 0.5 * R, 0.4 * R, 0.25 * R, -0.3, 0, 7); g.fill(); }
  if (k > 0.3) { g.strokeStyle = '#FFFFFF'; g.lineWidth = 12; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const aa = -0.6 + 0.55 * i; g.beginPath(); g.moveTo(L[0] + 40 + cos(aa) * 200, L[1] + sin(aa) * 200); g.lineTo(L[0] + 40 + cos(aa) * 270, L[1] + sin(aa) * 270); g.stroke(); } }
  vig(g, 0.35); grain(g, u); }
