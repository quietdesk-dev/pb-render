// kit/lib/boards255.js (W3c 12-18): s255 "What If You Rolled Over and the Room Started Spinning" boards + 2D props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s255-rolled-over-room-spinning\facts.md: Merck BPPV, Johns Hopkins): tiny calcium crystals break loose and drift into a semicircular canal; head moves
// (rolling over, looking down) set off seconds of spinning; the doctor's head-turn maneuver (Epley) rolls them back. No numbers on screen.
//   ceilingBoard  his view from the pillow: the bedroom ceiling (fan, light, poster, window corner) whips around faster and faster
//   earBoard      inside his ear: the bony loops (3 tubes) + the jelly pad with sparkly crystals; mode 'loose': they break off (breakAt) and roll into the
//                 low loop (rollAt), it glows red, tag WRONG TUBE; mode 'back': they roll back out onto the pad, it glows green, tag BACK IN PLACE
// Plate-px props: swirl (dizzy arcs AROUND a head, outside the face), phoneFlat (the phone buzzing flat on the nightstand), grabPhone (the insert: a hand
// from the left edge grabs it), spinClock (a wall clock whose hands race), cereal (a bowl of cereal on the table, a spoon in it)
import { INK, cl, ss, lerp, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText, clockFace } from './short.js';
import { phoneDraw } from './boards248.js';
const { sin, cos, max, min, PI, abs, hypot, atan2 } = Math;
const SKIN = '#5E3B27', SKD = '#4A2C1C';
const tag = (g, txt, x, y, w, h, col, k = 1) => { if (k <= 0) return; const s = 0.7 + 0.3 * ss(k); g.save(); g.globalAlpha = cl(k * 2); g.translate(x, y); g.scale(s, s);
  g.fillStyle = INK; g.beginPath(); g.roundRect(-w / 2 - 7, -h / 2 - 7, w + 14, h + 14, 20); g.fill(); g.fillStyle = col; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 15); g.fill();
  fitText(g, txt, 0, 3, w - 28, h - 18, { col: INK, font: '900 {px}px Impact, "Arial Black", sans-serif' }); g.restore(); };

// ---------- ceilingBoard: lying on his back, the ceiling spins (speed builds); a warm morning light from the window corner ----------
export function ceilingBoard(g, u) {
  const a = 0.5 + 2.2 * u + 1.4 * u * u, wob = 0.05 * sin(u * 9);
  g.fillStyle = '#F4E2C4'; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 960); g.rotate(a); g.scale(1 + wob, 1 - wob);
  // the ceiling plane (warm cream, a soft light pool) + the walls' top edges as a big square frame around it
  g.fillStyle = rad(g, 0, 0, 60, 1400, [[0, '#FFF6E2'], [0.6, '#F2D9AE'], [1, '#C89A6A']]); g.fillRect(-1500, -1500, 3000, 3000);
  g.fillStyle = '#7A5AC8'; for (const s of [-1, 1]) { g.fillRect(-1500, s * 820 - (s > 0 ? 0 : 680), 3000, 680); g.fillRect(s * 820 - (s > 0 ? 0 : 680), -1500, 680, 3000); }
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 26; g.strokeRect(-820, -820, 1640, 1640); g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(-834, -834, 1668, 1668);
  // a window corner (sky + sun light) on one wall, a poster on another, a crack
  g.fillStyle = lin(g, 0, -1200, 0, -860, [[0, '#7EC8F0'], [1, '#CFEFFF']]); g.fillRect(-300, -1240, 600, 380); g.lineWidth = 16; g.strokeStyle = '#FFFFFF'; g.strokeRect(-300, -1240, 600, 380); g.beginPath(); g.moveTo(0, -1240); g.lineTo(0, -860); g.stroke();
  glow(g, 0, -900, 420, 'rgba(255,230,160,1)', 0.35);
  g.save(); g.translate(1000, 120); g.rotate(PI / 2); g.fillStyle = INK; g.fillRect(-190, -150, 380, 300); g.fillStyle = lin(g, -180, -140, 180, 140, [[0, '#F2706A'], [1, '#F2B233']]); g.fillRect(-180, -140, 360, 280);
  g.fillStyle = '#2A2E5A'; g.beginPath(); g.arc(-40, -10, 70, 0, 7); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(60, -80); g.lineTo(150, 60); g.lineTo(-20, 60); g.closePath(); g.fill(); g.restore();
  g.strokeStyle = 'rgba(120,90,60,0.6)'; g.lineWidth = 5; g.beginPath(); g.moveTo(-500, 380); g.lineTo(-420, 330); g.lineTo(-380, 360); g.lineTo(-300, 300); g.stroke();
  // the ceiling fan: 5 wooden blades + a brass hub + a glowing bowl light (the fan itself turns too)
  g.save(); g.rotate(u * 6); for (let i = 0; i < 5; i++) { g.save(); g.rotate(i * 2 * PI / 5); g.fillStyle = INK; g.beginPath(); g.roundRect(40, -62, 430, 124, 50); g.fill();
    g.fillStyle = lin(g, 40, -50, 40, 50, [[0, '#C08048'], [1, '#8A5230']]); g.beginPath(); g.roundRect(52, -50, 406, 100, 42); g.fill(); g.fillStyle = 'rgba(255,255,255,0.2)'; g.fillRect(80, -40, 340, 14); g.restore(); }
  g.restore();
  glow(g, 0, 0, 300, 'rgba(255,240,190,1)', 0.7); g.fillStyle = INK; g.beginPath(); g.arc(0, 0, 118, 0, 7); g.fill(); g.fillStyle = rad(g, -30, -30, 10, 110, [[0, '#FFFFFF'], [1, '#F2D27A']]); g.beginPath(); g.arc(0, 0, 104, 0, 7); g.fill();
  g.fillStyle = '#B8863A'; g.beginPath(); g.arc(0, 0, 40, 0, 7); g.fill();
  g.restore();
  // motion streaks: curved arcs around the centre that grow with the speed
  const sp = cl(0.35 + 0.45 * u); g.save(); g.translate(540, 960); g.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const R = 360 + i * 95, a0 = a * 1.1 + i * 1.7; g.strokeStyle = `rgba(255,255,255,${0.35 * sp})`; g.lineWidth = 16 - i; g.beginPath(); g.arc(0, 0, R, a0, a0 + 0.5 + 0.5 * sp); g.stroke(); }
  g.restore(); vig(g, 0.45); grain(g, u); }

// ---------- the inner ear (shared by earBoard): bony cream loops in warm pink tissue ----------
const LOOPS = [{ c: [560, 700], R: 250, a0: PI * 0.62, a1: PI * 2.38 }, { c: [800, 1010], R: 230, a0: PI * 1.1, a1: PI * 2.85 }, { c: [600, 1330], R: 240, a0: -PI * 0.35, a1: PI * 1.32 }];
const POD = [430, 1020];                                      // the jelly pad (the crystals' home) in the round chamber
const pathPt = (k) => { // the crystals' road: from the pad down the short neck (k 0..0.35), then round the low loop (k 0.35..1)
  const L = LOOPS[2], e = [L.c[0] + L.R * cos(L.a1), L.c[1] + L.R * sin(L.a1)];
  if (k < 0.35) { const q = k / 0.35; return [lerp(POD[0] + 40, e[0], q), lerp(POD[1] + 50, e[1], q)]; }
  const q = (k - 0.35) / 0.65, an = L.a1 - q * 1.15 * PI; return [L.c[0] + L.R * cos(an), L.c[1] + L.R * sin(an)]; };
function earScene(g, u, hot, cool) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#F7B49A'], [0.5, '#E8806E'], [1, '#B8504A']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 26; i++) { const x = rnd(i) * 1080, y = rnd(i + 40) * 1920, r = 30 + 70 * rnd(i + 7); g.fillStyle = `rgba(255,220,200,${0.08 + 0.08 * rnd(i + 3)})`; g.beginPath(); g.ellipse(x + 10 * sin(u + i), y, r, r * 0.7, rnd(i + 9) * 3, 0, 7); g.fill(); }
  glow(g, 560, 1000, 700, 'rgba(255,240,220,1)', 0.25);
  // the bone shell behind the loops
  g.fillStyle = 'rgba(250,232,200,0.55)'; g.beginPath(); g.ellipse(600, 1010, 470, 560, 0.1, 0, 7); g.fill();
  // the three loops: an ink edge, a cream bone tube, a pale fluid core with a moving shine
  LOOPS.forEach((L, i) => { const red = i === 2 ? hot : 0, grn = i === 2 ? cool : 0; g.lineCap = 'round';
    g.strokeStyle = INK; g.lineWidth = 120; g.beginPath(); g.arc(L.c[0], L.c[1], L.R, L.a0, L.a1); g.stroke();
    g.strokeStyle = '#F6E6C8'; g.lineWidth = 100; g.stroke(); g.strokeStyle = red > 0 ? `rgb(${255},${lerp(214, 110, red)},${lerp(230, 110, red)})` : grn > 0 ? `rgb(${lerp(206, 150, grn)},${lerp(236, 240, grn)},${lerp(244, 170, grn)})` : '#CDEBF4'; g.lineWidth = 56; g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 12; g.beginPath(); g.arc(L.c[0], L.c[1], L.R - 12, L.a0 + 0.3 + 0.2 * sin(u * 2 + i), L.a0 + 1.2 + 0.2 * sin(u * 2 + i)); g.stroke();
    if (red > 0) glow(g, L.c[0], L.c[1] + L.R * 0.6, 380, 'rgba(255,50,50,1)', 0.45 * red);
    if (grn > 0) glow(g, POD[0], POD[1], 300, 'rgba(90,230,120,1)', 0.45 * grn); });
  // the round chamber + the neck down to the low loop
  g.strokeStyle = INK; g.lineWidth = 120; g.lineCap = 'round'; const e = pathPt(0.35); g.beginPath(); g.moveTo(POD[0] + 40, POD[1] + 50); g.lineTo(e[0], e[1]); g.stroke(); g.strokeStyle = '#F6E6C8'; g.lineWidth = 100; g.stroke(); g.strokeStyle = '#CDEBF4'; g.lineWidth = 56; g.stroke();
  g.fillStyle = INK; g.beginPath(); g.ellipse(POD[0], POD[1], 200, 170, -0.2, 0, 7); g.fill(); g.fillStyle = '#F6E6C8'; g.beginPath(); g.ellipse(POD[0], POD[1], 186, 156, -0.2, 0, 7); g.fill();
  g.fillStyle = '#CDEBF4'; g.beginPath(); g.ellipse(POD[0], POD[1], 150, 122, -0.2, 0, 7); g.fill();
  // the jelly pad (soft violet) the crystals sit on
  g.fillStyle = INK; g.beginPath(); g.ellipse(POD[0], POD[1] + 36, 118, 52, -0.15, 0, 7); g.fill(); g.fillStyle = lin(g, 0, POD[1], 0, POD[1] + 80, [[0, '#C8A8F0'], [1, '#8A6AC8']]); g.beginPath(); g.ellipse(POD[0], POD[1] + 34, 108, 44, -0.15, 0, 7); g.fill();
}
function crystal(g, x, y, s, rot, tw) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = INK; g.beginPath(); g.moveTo(0, -s * 1.25); g.lineTo(s * 0.9, 0); g.lineTo(0, s * 1.25); g.lineTo(-s * 0.9, 0); g.closePath(); g.fill();
  g.fillStyle = lin(g, -s, -s, s, s, [[0, '#FFFFFF'], [0.5, '#DDF4FF'], [1, '#9FD8F2']]); g.beginPath(); g.moveTo(0, -s); g.lineTo(s * 0.68, 0); g.lineTo(0, s); g.lineTo(-s * 0.68, 0); g.closePath(); g.fill();
  g.fillStyle = `rgba(255,255,255,${0.5 + 0.5 * tw})`; g.beginPath(); g.moveTo(-s * 0.15, -s * 0.6); g.lineTo(s * 0.25, -s * 0.1); g.lineTo(-s * 0.1, 0); g.closePath(); g.fill(); g.restore(); }
// earBoard: o.mode 'loose' (breakAt, rollAt) | 'back' (start in the loop, roll home by ~1.2 s)
export function earBoard(g, u, o = {}) {
  const N = 7, back = o.mode === 'back', bk = o.breakAt ?? 0.5, rl = o.rollAt ?? 0.9;
  const travel = back ? 1 - ss((u - 0.1) / 1.1) : ss((u - rl) / 1.0), loose = back ? 1 : ss((u - bk) / 0.25), hot = back ? 1 - ss((u - 0.6) / 0.5) : ss((u - rl - 0.5) / 0.5), cool = back ? ss((u - 1.0) / 0.4) : 0;
  earScene(g, u, hot, cool);
  for (let i = 0; i < N; i++) { const home = [POD[0] - 70 + i * 24, POD[1] + 4 - 14 * (i % 2) - 22 * sin((i + 0.5) / N * PI)], lag = i * 0.045;
    const k = cl(travel * (1 + N * 0.045) - lag), p = pathPt(min(0.97, 0.06 + 0.92 * k) - 0.012 * i), shake = (1 - loose) * (back ? 0 : 1) * 4 * sin(u * 40 + i);
    const x = lerp(home[0], p[0], ss(k * 3) * (k > 0 ? 1 : 0)) + shake, y = lerp(home[1], p[1], ss(k * 3) * (k > 0 ? 1 : 0)) - (back ? 0 : 6 * loose * (1 - ss(k * 3)) * abs(sin(u * 12 + i)));
    crystal(g, x, y, 34 + 8 * (i % 3), u * (1 + i % 3) * (k > 0 && k < 1 ? 3 : 0.3) + i, 0.5 + 0.5 * sin(u * 7 + i * 2)); }
  if (!back && loose > 0.2 && travel < 0.2) for (let i = 0; i < 6; i++) { const an = i / 6 * 2 * PI + u, r = 150 + 60 * fr2(u * 2 + i * 0.3); g.strokeStyle = `rgba(255,255,255,${0.6 * (1 - fr2(u * 2 + i * 0.3))})`; g.lineWidth = 6; g.beginPath(); g.moveTo(POD[0] + cos(an) * r * 0.8, POD[1] + sin(an) * r * 0.5); g.lineTo(POD[0] + cos(an) * r, POD[1] + sin(an) * r * 0.62); g.stroke(); }
  tag(g, 'INSIDE HIS EAR', 540, 300, 560, 110, '#FFFFFF', ss(u / 0.3));
  if (!back) tag(g, 'WRONG TUBE', 700, 1690, 470, 110, '#FF6A5A', ss((u - rl - 0.35) / 0.3));
  else tag(g, 'BACK IN PLACE', 540, 1690, 560, 110, '#6CE08A', ss((u - 1.05) / 0.3));
  vig(g, 0.35); grain(g, u); }
const fr2 = (x) => ((x % 1) + 1) % 1;

// ---------- plate-px props ----------
// swirl: 3 dizzy arcs circling ABOVE a head (a flat halo 1.05 r over its centre, lowest point ~0.67 r above it: clear of the eyes), a = alpha
export function swirl(g, hx, hy, r, t, a = 1) { if (a <= 0) return; g.save(); g.lineCap = 'round'; g.globalAlpha = a;
  for (let i = 0; i < 3; i++) { const R = (1.05 + 0.16 * i) * r, a0 = t * (5 - i) + i * 2.1; g.strokeStyle = INK; g.lineWidth = 0.16 * r; g.beginPath(); g.ellipse(hx, hy - 1.05 * r, R, R * 0.28, 0, a0, a0 + 1.6); g.stroke();
    g.strokeStyle = ['#FFFFFF', '#FFD24A', '#7FE0FF'][i]; g.lineWidth = 0.09 * r; g.stroke(); }
  g.restore(); }
// phoneFlat: the phone lying face-up on the nightstand top (x, y = top centre), buzzing (u = s), alarm rings
export function phoneFlat(g, x, y, s, u) { const bz = (u % 0.5) < 0.3 ? 1 : 0, jx = 0.03 * s * sin(u * 90) * bz;
  g.save(); g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.ellipse(x, y + 0.04 * s, 0.62 * s, 0.13 * s, 0, 0, 7); g.fill(); g.restore();
  g.save(); g.translate(x + jx, y - 0.1 * s); g.scale(1, 0.42); phoneDraw(g, 0, 0, s, PI / 2 + 0.05 * sin(u * 70) * bz, 1, 0); g.restore();
  g.save(); g.lineCap = 'round'; for (let i = 0; i < 2; i++) for (const sd of [-1, 1]) { const k = fr2(u * 1.6 + i * 0.5); g.strokeStyle = `rgba(255,255,255,${0.9 * (1 - k)})`; g.lineWidth = 0.06 * s; g.beginPath(); g.arc(x + sd * 0.55 * s, y - 0.2 * s, (0.15 + 0.35 * k) * s, sd > 0 ? -0.9 : PI - 0.9 + 0.9 * 0, sd > 0 ? 0.6 : PI + 0.9); g.stroke(); } g.restore(); }
// grabPhone: the insert. A forearm + hand reach in from the left frame edge (from him in bed), close on the phone at grabAt, lift it up and away
export function grabPhone(g, u, o) { const { x, y, s, grabAt } = o, reachK = ss(u / grabAt), lift = ss((u - grabAt - 0.15) / 0.5);
  const px = lerp(x, x - 0.9 * s, lift), py = lerp(y, y - 1.1 * s, lift);
  if (lift <= 0) phoneFlat(g, x, y, s, u); else { g.save(); g.translate(px, py - 0.1 * s); g.scale(1, lerp(0.42, 0.9, lift)); phoneDraw(g, 0, 0, s, lerp(PI / 2, 0.3, lift), 1, 0); g.restore(); }
  const hx = lerp(x - 3.2 * s, x - 0.2 * s, reachK) + (px - x), hy = lerp(y - 0.4 * s, y - 0.12 * s, reachK) + (py - y), ex = hx - 2.6 * s, ey = hy + 0.5 * s;
  g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.5 * s; g.beginPath(); g.moveTo(ex, ey); g.lineTo(hx - 0.15 * s, hy); g.stroke(); g.strokeStyle = '#3A7BD5'; g.lineWidth = 0.42 * s; g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex + 0.9 * s, ey - 0.17 * s); g.stroke();
  g.strokeStyle = SKIN; g.lineWidth = 0.38 * s; g.beginPath(); g.moveTo(ex + 0.85 * s, ey - 0.16 * s); g.lineTo(hx - 0.15 * s, hy); g.stroke();
  g.fillStyle = SKIN; g.strokeStyle = INK; g.lineWidth = 0.04 * s; g.translate(hx, hy); g.rotate(-0.15);
  g.beginPath(); g.roundRect(-0.32 * s, -0.22 * s, 0.52 * s, 0.44 * s, 0.17 * s); g.fill(); g.stroke();
  const cur = ss((u - grabAt + 0.1) / 0.2); for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(lerp(0.3, 0.22, cur) * s, -0.13 * s + i * 0.13 * s, 0.1 * s, 0.065 * s, 0, 0, 7); g.fill(); g.stroke(); }
  g.fillStyle = SKD; g.beginPath(); g.ellipse(-0.05 * s, -0.24 * s, 0.14 * s, 0.07 * s, -0.5, 0, 7); g.fill(); g.restore(); }
// spinClock: a wall clock (c = centre, r) whose hands race round (rate turns/s for the big hand)
export function spinClock(g, c, r, t, rate = 2.2) { clockFace(g, c, r); g.save(); g.translate(c[0], c[1]); g.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; g.strokeStyle = INK; g.lineWidth = r * (i % 3 ? 0.04 : 0.08); g.beginPath(); g.moveTo(cos(a) * r * 0.78, sin(a) * r * 0.78); g.lineTo(cos(a) * r * 0.9, sin(a) * r * 0.9); g.stroke(); }
  const am = t * rate * 2 * PI, ah = am / 12; g.strokeStyle = INK; g.lineWidth = r * 0.11; g.beginPath(); g.moveTo(0, 0); g.lineTo(sin(ah) * r * 0.5, -cos(ah) * r * 0.5); g.stroke();
  g.lineWidth = r * 0.07; g.beginPath(); g.moveTo(0, 0); g.lineTo(sin(am) * r * 0.78, -cos(am) * r * 0.78); g.stroke();
  g.strokeStyle = 'rgba(40,40,60,0.25)'; g.lineWidth = r * 0.5; g.beginPath(); g.arc(0, 0, r * 0.5, am - PI / 2 - 0.9, am - PI / 2 - 0.1); g.stroke();
  g.fillStyle = '#E8503A'; g.beginPath(); g.arc(0, 0, r * 0.09, 0, 7); g.fill(); g.restore(); }
// cereal: a bowl of cereal + milk on the table top (x, y = the table surface under the bowl), s = px per unit (~ r / 105); slosh = milk tilt
export function cereal(g, x, y, s, t, slosh = 0) { g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(0, 4, 150, 22, 0, 0, 7); g.fill();
  g.fillStyle = INK; g.beginPath(); g.moveTo(-142, -92); g.quadraticCurveTo(-132, 8, 0, 10); g.quadraticCurveTo(132, 8, 142, -92); g.closePath(); g.fill();
  g.fillStyle = lin(g, -130, 0, 130, 0, [[0, '#E8503A'], [1, '#B83A2A']]); g.beginPath(); g.moveTo(-130, -88); g.quadraticCurveTo(-120, -2, 0, -1); g.quadraticCurveTo(120, -2, 130, -88); g.closePath(); g.fill();
  g.save(); g.rotate(0.12 * slosh); g.fillStyle = '#FFF8EC'; g.beginPath(); g.ellipse(0, -90, 128, 26, 0, 0, 7); g.fill(); g.restore();
  for (let i = 0; i < 14; i++) { const cx = -100 + (i % 7) * 33 + 8 * sin(t * 2 + i), cy = -94 + (i > 6 ? 6 : -8) + 4 * slosh * sin(t * 6 + i); g.fillStyle = INK; g.beginPath(); g.arc(cx, cy, 15, 0, 7); g.fill(); g.fillStyle = ['#F2B233', '#E8A030', '#F2C860'][i % 3]; g.beginPath(); g.arc(cx, cy, 11, 0, 7); g.fill(); g.fillStyle = '#B87A20'; g.beginPath(); g.arc(cx, cy, 4, 0, 7); g.fill(); }
  g.strokeStyle = INK; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(30, -96); g.lineTo(150, -150); g.stroke(); g.strokeStyle = '#D8DEE6'; g.lineWidth = 6; g.stroke();
  g.restore(); }
