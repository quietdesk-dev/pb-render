// kit/lib/boards235.js (W2c 12-18): s235 "What If You Slept on Your Arm Too Long" boards + props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s235-slept-on-arm\facts.md): radial nerve pressed in the upper arm during deep sleep -> wrist drop; recovery in weeks (6-8 typical) with a splint.
//   nerveBoard  inside his upper arm lying over the couch arm-roll at night: skin + sleeve, the bone, a glowing nerve cord; the roll pushes up, the nerve
//               is squeezed flat and the sparks stop at the pinch (the hand side goes grey); a wall clock with a moon spins through the night.
//   weeksBoard  a wall calendar flips WEEK 1 .. WEEK 6 (fitText), under it the same nerve cord slowly lights back up, segment by segment.
// Props (plate px): bowlSpoon (a cereal bowl on the table, a spoon resting in it), splint (navy wrist brace along a forearm), zzz (Z strokes, no text),
//   sunWin (morning sun on a window point), ball (a soccer ball resting on the grass).
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs, hypot, atan2, exp } = Math;

function clock(g, x, y, R, u, spin, night) {
  g.fillStyle = INK; g.beginPath(); g.arc(x, y, R + 12, 0, 7); g.fill(); g.fillStyle = night ? '#E8ECFF' : '#FFFFFF'; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill();
  g.strokeStyle = INK; for (let i = 0; i < 12; i++) { const a = i * PI / 6; g.lineWidth = i % 3 ? 4 : 9; g.beginPath(); g.moveTo(x + sin(a) * R * 0.78, y - cos(a) * R * 0.78); g.lineTo(x + sin(a) * R * 0.92, y - cos(a) * R * 0.92); g.stroke(); }
  const h = spin * PI * 2 / 12 * 7 + PI * 2 * 11 / 12, m = spin * PI * 2 * 7; g.lineCap = 'round';
  g.lineWidth = 14; g.beginPath(); g.moveTo(x, y); g.lineTo(x + sin(h) * R * 0.5, y - cos(h) * R * 0.5); g.stroke();
  g.lineWidth = 9; g.beginPath(); g.moveTo(x, y); g.lineTo(x + sin(m) * R * 0.78, y - cos(m) * R * 0.78); g.stroke();
  g.fillStyle = '#E8302A'; g.beginPath(); g.arc(x, y, 12, 0, 7); g.fill();
}
// a nerve cord from x0 to x1 along y (a slight wave); lit = 0..1 per point (function of x); pinch at px (k = 0..1 squeeze)
function nerve(g, x0, x1, y, lit, pinch, k, u) {
  const N = 60, P = []; for (let i = 0; i <= N; i++) { const x = lerp(x0, x1, i / N), d = pinch == null ? 9 : abs(x - pinch); const sq = pinch == null ? 0 : k * Math.exp(-(d * d) / (2 * 40 * 40)); P.push([x, y + 10 * sin(x * 0.012 + 1), 26 * (1 - 0.8 * sq)]); }
  for (let i = 0; i < N; i++) { const [xa, ya, ra] = P[i], [xb, yb] = P[i + 1], L = lit(xa); g.strokeStyle = INK; g.lineWidth = ra * 2 + 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(xa, ya); g.lineTo(xb, yb); g.stroke(); }
  for (let i = 0; i < N; i++) { const [xa, ya, ra] = P[i], [xb, yb] = P[i + 1], L = lit(xa); g.strokeStyle = L > 0.5 ? '#FFD23A' : lerp(0, 1, L) > 0.2 ? '#C8B060' : '#8C8C96'; g.lineWidth = ra * 2; g.beginPath(); g.moveTo(xa, ya); g.lineTo(xb, yb); g.stroke();
    if (L > 0.5) { g.strokeStyle = 'rgba(255,255,220,0.8)'; g.lineWidth = ra * 0.6; g.beginPath(); g.moveTo(xa, ya - ra * 0.35); g.lineTo(xb, yb - ra * 0.35); g.stroke(); } }
  return P;
}
function spark(g, x, y, a) { g.save(); g.globalAlpha *= a; glow(g, x, y, 70, 'rgba(255,240,120,0.95)', 0.9); g.fillStyle = '#FFFFFF'; g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 9 : 26, q = i * PI / 5; g.lineTo(x + cos(q) * r, y + sin(q) * r); } g.closePath(); g.fill(); g.restore(); }

export function nerveBoard(g, u, o = {}) {
  const k = ss((u - 0.35) / 0.7);   // the squeeze (on 'presses')
  // night living room behind (violet wall, a dim lamp glow), the coral couch arm-roll at the bottom
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#4A2C9A'], [1, '#2A1A6A']]); g.fillRect(0, 0, 1080, 1920); glow(g, 860, 520, 520, 'rgba(255,200,120,0.55)', 0.6);
  // the couch arm-roll (pushes up into the arm)
  const ry = 1360 - 30 * k - 22 * k * (0.5 + 0.5 * sin(u * 5)); g.fillStyle = INK; g.beginPath(); g.ellipse(540, ry + 260, 330, 300, 0, 0, 7); g.fill(); g.fillStyle = lin(g, 0, ry, 0, ry + 500, [[0, '#FF7A4A'], [1, '#C83A1A']]); g.beginPath(); g.ellipse(540, ry + 260, 316, 286, 0, 0, 7); g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 10; g.beginPath(); g.ellipse(540, ry + 260, 250, 220, 0, PI * 1.15, PI * 1.6); g.stroke();
  // his upper arm lying across it (sleeve + skin), cut open: the bone + the nerve inside
  const ay = 1010, sag = 60 * k; g.save(); g.beginPath(); g.moveTo(-40, ay - 190); g.quadraticCurveTo(540, ay - 190 + sag, 1120, ay - 150); g.lineTo(1120, ay + 190); g.quadraticCurveTo(540, ay + 230 + sag * 0.3, -40, ay + 190); g.closePath();
  g.fillStyle = INK; g.fill(); g.clip(); g.fillStyle = lin(g, 0, ay - 190, 0, ay + 200, [[0, '#F0B48C'], [0.5, '#E0956A'], [1, '#B8704A']]); g.fillRect(0, ay - 220, 1080, 460);
  // the cutaway window (muscle pink), the bone, the nerve
  g.fillStyle = '#E86A6A'; g.beginPath(); g.roundRect(30, ay - 140, 1020, 280, 120); g.fill(); g.fillStyle = 'rgba(255,255,255,0.15)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(80 + i * 120, ay - 60 + 20 * sin(i), 60, 14, 0.1, 0, 7); g.fill(); }
  g.fillStyle = INK; g.beginPath(); g.roundRect(20, ay - 120, 1040, 70, 35); g.fill(); g.fillStyle = '#FFF4DC'; g.beginPath(); g.roundRect(28, ay - 112, 1024, 54, 27); g.fill();
  const px = 540, lit = (x) => (x < px - 40 ? 1 : 1 - k), pts = nerve(g, 40, 1040, ay + 40, lit, px, k, u);
  // sparks travel from the shoulder (left) toward the hand (right); after the squeeze they stop at the pinch
  for (let i = 0; i < 5; i++) { const x = 40 + fr(u * 1.1 + i / 5) * 1000; if (k > 0.4 && x > px - 50) continue; spark(g, x, ay + 40 + 10 * sin(x * 0.012 + 1), 1); }
  if (k > 0.3) { g.save(); g.globalAlpha = cl((k - 0.3) / 0.3); glow(g, px, ay + 40, 150, 'rgba(255,60,40,0.9)', 0.7 + 0.2 * sin(u * 9)); g.restore(); }
  g.restore(); g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(-40, ay - 190); g.quadraticCurveTo(540, ay - 190 + sag, 1120, ay - 150); g.moveTo(1120, ay + 190); g.quadraticCurveTo(540, ay + 230 + sag * 0.3, -40, ay + 190); g.stroke();
  // his red jersey sleeve at the shoulder end (left)
  g.fillStyle = '#E8302A'; g.beginPath(); g.moveTo(-40, ay - 200); g.lineTo(170, ay - 196); g.quadraticCurveTo(200, ay, 170, ay + 200); g.lineTo(-40, ay + 200); g.closePath(); g.fill(); g.lineWidth = 12; g.stroke();
  // the NERVE tag (fits its tag) + the night clock spinning (all night) + a moon
  g.save(); g.translate(300, 640); g.rotate(-0.04); g.fillStyle = INK; g.beginPath(); g.roundRect(-170, -62, 340, 124, 26); g.fill(); g.fillStyle = '#FFD23A'; g.beginPath(); g.roundRect(-160, -52, 320, 104, 20); g.fill();
  fitText(g, 'NERVE', 0, 2, 280, 84, { col: '#120e18' }); g.restore(); g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(330, 700); g.lineTo(420, ay + 20); g.stroke();
  const sp = cl(u / 2.4); clock(g, 790, 380, 150, u, sp, 1); g.fillStyle = '#FFF4C0'; g.beginPath(); g.arc(150, 260, 70, 0, 7); g.fill(); g.fillStyle = '#4A2C9A'; g.beginPath(); g.arc(185, 240, 62, 0, 7); g.fill();
  grain(g, u); vig(g, 0.3);
}

export function weeksBoard(g, u, o = {}) {
  // a bright clinic-blue wall, a big tear-off calendar flipping WEEK 1..6, the nerve below lighting back up
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2AA8E0'], [1, '#1A6AB8']]); g.fillRect(0, 0, 1080, 1920); glow(g, 540, 600, 700, 'rgba(255,255,255,0.45)', 0.6);
  const flips = 5, T = 2.25, wk = min(6, 1 + floor(cl(u / T) * flips + 0.0001)), fk = fr(cl(u / T) * flips);
  // the calendar
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.roundRect(250, 330, 600, 640, 40); g.fill();
  g.fillStyle = INK; g.beginPath(); g.roundRect(230, 300, 620, 660, 40); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(244, 314, 592, 632, 30); g.fill();
  g.fillStyle = '#E8302A'; g.beginPath(); g.roundRect(244, 314, 592, 170, [30, 30, 0, 0]); g.fill(); for (const x of [360, 720]) { g.fillStyle = INK; g.beginPath(); g.roundRect(x - 16, 270, 32, 90, 14); g.fill(); g.fillStyle = '#C8CCD8'; g.beginPath(); g.roundRect(x - 9, 278, 18, 74, 8); g.fill(); }
  fitText(g, 'WEEK', 540, 400, 420, 120, { col: '#FFFFFF' }); fitText(g, String(wk), 540, 720, 400, 380, { col: '#120e18' });
  if (u < T && fk > 0.6) { const a = (fk - 0.6) / 0.4; g.save(); g.translate(540, 484); g.rotate(-a * 1.2); g.globalAlpha = 1 - a; g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.roundRect(-296, 0, 592, 460, 20); g.fill(); g.stroke(); g.restore(); }
  // the nerve wakes up: from the shoulder end, segment by segment
  const L = cl(u / (T + 0.3)); g.fillStyle = '#E8957A'; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.roundRect(-40, 1220, 1160, 360, 160); g.fill(); g.stroke();
  g.fillStyle = '#E86A6A'; g.beginPath(); g.roundRect(30, 1290, 1020, 220, 100); g.fill();
  nerve(g, 40, 1040, 1400, (x) => (x < 40 + 1000 * L ? 1 : 0.1), null, 0, u);
  const sx = 40 + 1000 * L; if (L < 1) spark(g, sx, 1400 + 10 * sin(sx * 0.012 + 1), 1); else spark(g, 40 + fr(u * 0.8) * 1000, 1400, 0.8);
  grain(g, u); vig(g, 0.25);
}
const floor = Math.floor;

// ---------- props (plate px) ----------
export function bowlSpoon(g, x, y, s, t) {   // a cereal bowl resting on the table top at (x, y = the table surface), a spoon resting in it (handle out to the right)
  g.save(); g.translate(x, y); g.scale(s, s);
  g.strokeStyle = INK; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(10, -60); g.lineTo(120, -96); g.stroke(); g.strokeStyle = '#D8DEE6'; g.lineWidth = 4; g.stroke();
  g.fillStyle = INK; g.beginPath(); g.ellipse(120, -96, 16, 9, -0.3, 0, 7); g.fill(); g.fillStyle = '#E8ECF2'; g.beginPath(); g.ellipse(120, -96, 12, 6, -0.3, 0, 7); g.fill();
  g.fillStyle = INK; g.beginPath(); g.moveTo(-96, -70); g.quadraticCurveTo(-90, 8, 0, 8); g.quadraticCurveTo(90, 8, 96, -70); g.closePath(); g.fill();
  g.fillStyle = '#2A9AD0'; g.beginPath(); g.moveTo(-88, -66); g.quadraticCurveTo(-82, 0, 0, 0); g.quadraticCurveTo(82, 0, 88, -66); g.closePath(); g.fill();
  g.fillStyle = INK; g.beginPath(); g.ellipse(0, -68, 98, 20, 0, 0, 7); g.fill(); g.fillStyle = '#FFF4DC'; g.beginPath(); g.ellipse(0, -68, 90, 15, 0, 0, 7); g.fill();
  for (let i = 0; i < 9; i++) { g.fillStyle = ['#F2C230', '#E8702A', '#C8902A'][i % 3]; g.beginPath(); g.arc(-60 + i * 15, -70 + 5 * sin(i * 2.1), 7, 0, 7); g.fill(); }
  g.restore();
}
export function splint(g, E, W, C, r) {   // a navy wrist brace from mid-forearm over the wrist onto the hand (E elbow, W wrist, C hand centre), straps
  const a = atan2(C[1] - E[1], C[0] - E[0]), L = hypot(C[0] - E[0], C[1] - E[1]), th = r * 0.36;
  g.save(); g.translate(lerp(E[0], W[0], 0.35), lerp(E[1], W[1], 0.35)); g.rotate(a); const len = L * 0.78;
  g.fillStyle = INK; g.beginPath(); g.roundRect(-6, -th / 2 - 6, len + 12, th + 12, th / 2); g.fill(); g.fillStyle = '#2A3A8A'; g.beginPath(); g.roundRect(0, -th / 2, len, th, th / 2 - 4); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(6, -th / 2 + 4, len - 12, th * 0.18);
  for (const f of [0.22, 0.55, 0.85]) { g.fillStyle = '#F2C230'; g.fillRect(len * f - th * 0.14, -th / 2 - 4, th * 0.28, th + 8); }
  g.restore();
}
export function zzz(g, x, y, s, t) {   // three Z strokes drifting up (drawn lines, no text)
  for (let i = 0; i < 3; i++) { const c = fr(t * 0.5 + i / 3), zx = x + 40 * c * s + 18 * sin(t * 2 + i) * s, zy = y - 160 * c * s, k = (0.5 + 0.7 * c) * s * 26, a = sin(c * PI);
    g.save(); g.globalAlpha = a; g.lineJoin = 'round'; g.lineCap = 'round'; const P = [[-k, -k], [k, -k], [-k, k], [k, k]];
    for (const [lw, col] of [[k * 0.5, INK], [k * 0.28, '#FFFFFF']]) { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); P.forEach(([px, py], j) => (j ? g.lineTo(zx + px, zy + py) : g.moveTo(zx + px, zy + py))); g.stroke(); } g.restore(); }
}
export function sunWin(g, x, y, R, t) { glow(g, x, y, R * 2.2, 'rgba(255,236,160,0.9)', 0.75 + 0.05 * sin(t * 1.3)); glow(g, x, y, R, 'rgba(255,255,230,0.95)', 0.8); }
export function ball(g, x, y, r) {   // a soccer ball resting at (x, y = the ground)
  const cy = y - r; g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.ellipse(x, y, r * 1.1, r * 0.25, 0, 0, 7); g.fill();
  g.fillStyle = INK; g.beginPath(); g.arc(x, cy, r + 5, 0, 7); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(x, cy, r, 0, 7); g.fill();
  g.fillStyle = INK; const pent = (px, py, q) => { g.beginPath(); for (let i = 0; i < 5; i++) { const a = i * PI * 2 / 5 - PI / 2; g.lineTo(px + cos(a) * q, py + sin(a) * q); } g.closePath(); g.fill(); };
  pent(x, cy, r * 0.34); for (let i = 0; i < 5; i++) { const a = i * PI * 2 / 5 - PI / 2; pent(x + cos(a) * r * 0.82, cy + sin(a) * r * 0.82, r * 0.22); }
}
// the V5 insert (no person rig): his arm over the couch arm-roll, drawn in plate px. (x, y) = the roll top, r = his head radius, skin/top colours, the hand sways
export function armInsert(g, x, y, r, t, skin, top) {
  const s = r / 183, sw = 0.24 * sin(t * 2.6), A = [x + 330 * s, y - 360 * s], E = [x + 10 * s, y - 34 * s], W = [x - 110 * s, y + 175 * s], ha = 0.25 + sw, C = [W[0] + sin(ha) * 105 * s, W[1] + cos(ha) * 105 * s];
  const limb = (P, Q, w, col) => { g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = w + 12 * s; g.beginPath(); g.moveTo(P[0], P[1]); g.lineTo(Q[0], Q[1]); g.stroke(); g.strokeStyle = col; g.lineWidth = w; g.stroke(); };
  limb(E, W, 96 * s, skin); limb(A, E, 112 * s, skin);
  limb(A, [lerp(A[0], E[0], 0.55), lerp(A[1], E[1], 0.55)], 138 * s, top);   // the jersey sleeve
  g.save(); g.translate(C[0], C[1]); g.rotate(-ha); g.fillStyle = INK; g.beginPath(); g.ellipse(0, 0, 54 * s, 80 * s, 0, 0, 7); g.fill(); g.fillStyle = skin; g.beginPath(); g.ellipse(0, 0, 47 * s, 73 * s, 0, 0, 7); g.fill();
  g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 3 * s; for (const d of [-12, 0, 12]) { g.beginPath(); g.moveTo(d * s, 20 * s); g.lineTo(d * s, 52 * s); g.stroke(); } g.restore();
  limb(W, [lerp(W[0], C[0], 0.25), lerp(W[1], C[1], 0.25)], 84 * s, skin);
}
// the punch close-up (board): on the field, a teammate's hand grips his splinted wrist and lifts the floppy hand; his other hand swings down and SLAPS it
//   o = { lift: s when the lift starts, slap: s of the slap, skin: hero skin, skin2: teammate skin, top: jersey }
export function slapBoard(g, u, o = {}) {
  g.fillStyle = lin(g, 0, 0, 0, 900, [[0, '#5A2A9A'], [1, '#F08A4A']]); g.fillRect(0, 0, 1080, 1920); glow(g, 860, 260, 320, 'rgba(255,240,200,0.8)', 0.6);
  for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#3AB84A' : '#2EA040'; g.fillRect(0, 760 + i * 200, 1080, 200); }
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 22; g.beginPath(); g.moveTo(90, 820); g.lineTo(90, 380); g.lineTo(990, 380); g.lineTo(990, 820); g.stroke();
  const lift = ss((u - (o.lift ?? 0)) / 0.45), sl = o.slap ?? 1, hit = ss((u - sl + 0.2) / 0.2), back = ss((u - sl - 0.1) / 0.35), jolt = u > sl ? 30 * exp(-(u - sl) * 8) : 0;
  const sk = o.skin || '#F2C6A0', sk2 = o.skin2 || '#7A4A2A', top = o.top || '#E8302A';
  const limb = (P, Q, w, col) => { g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = w + 14; g.beginPath(); g.moveTo(P[0], P[1]); g.lineTo(Q[0], Q[1]); g.stroke(); g.strokeStyle = col; g.lineWidth = w; g.stroke(); };
  const blob = (x, y, rx, ry, a, col) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = INK; g.beginPath(); g.ellipse(0, 0, rx + 8, ry + 8, 0, 0, 7); g.fill(); g.fillStyle = col; g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, 7); g.fill(); g.restore(); };
  // his forearm from the bottom left (splint), lifted by the wrist
  const W = [lerp(470, 500, lift), lerp(1500, 1060, lift) + jolt], E = [W[0] - 330, W[1] + 760], sway = 0.25 * sin(u * 6) * (1 - hit) + (u > sl ? 0.5 * exp(-(u - sl) * 5) * sin((u - sl) * 20) : 0);
  limb(E, W, 160, sk); splint(g, E, W, [W[0] + 30, W[1] - 60], 330);
  // the floppy hand hangs DOWN from the wrist (palm toward us), fingers drooping
  const Hc = [W[0] + 40 * sin(sway) + 10, W[1] + 120 * cos(sway)]; blob(Hc[0], Hc[1], 78, 120, -sway, sk);
  g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 6; for (const d of [-30, 0, 30]) { g.beginPath(); g.moveTo(Hc[0] + d, Hc[1] + 40); g.lineTo(Hc[0] + d * 1.1, Hc[1] + 100); g.stroke(); }
  // the teammate's grip around the wrist (his arm from the right)
  limb([1180, W[1] + 330], [W[0] + 120, W[1] + 40], 150, sk2); limb([1180, W[1] + 330], [W[0] + 330, W[1] + 140], 170, top);
  blob(W[0] + 50, W[1] + 10, 100, 78, -0.3, sk2); g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 7; for (const d of [-40, -10, 20]) { g.beginPath(); g.moveTo(W[0] + 20 + d, W[1] - 40); g.lineTo(W[0] + 30 + d, W[1] + 40); g.stroke(); }
  // the slapping hand swings in from the top right onto his palm
  const P0 = [900, 330], P1 = [Hc[0] + 110, Hc[1] - 20], k = hit * (1 - 0.6 * back), Sh = [lerp(P0[0], P1[0], k), lerp(P0[1], P1[1], k)];
  limb([1240, -120], Sh, 150, sk2); limb([1240, -120], [lerp(1240, Sh[0], 0.4), lerp(-120, Sh[1], 0.4)], 170, top); blob(Sh[0], Sh[1], 92, 130, 0.5 - 0.4 * k, sk2);
  if (u > sl - 0.03) { const a = exp(-(u - sl) * 2.5), R = 170 + 110 * (1 - a); g.save(); g.globalAlpha = a; g.translate(Hc[0] + 60, Hc[1] - 10); g.fillStyle = '#FFE14A'; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); for (let i = 0; i < 16; i++) { const r = i % 2 ? R * 0.55 : R, q = i * PI / 8; g.lineTo(cos(q) * r, sin(q) * r); } g.closePath(); g.globalCompositeOperation = 'destination-over'; g.fill(); g.globalCompositeOperation = 'source-over'; g.stroke(); g.restore(); }
  grain(g, u); vig(g, 0.25);
}
