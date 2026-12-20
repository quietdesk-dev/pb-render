// kit/lib/boards313.js (W7m 12-20): s313 "What If You Used a Cheap Phone Charger" board + props + overlays. Boards 1080x1920, u = seconds since the board started.
// Facts (v3\s313-used-a-cheap-charger\facts.md): a poorly made charger can have almost no insulation between mains-side parts, so a user can get a shock (rare). Cartoon level: soft sparks, NO gore, NO flashing
// (steady alpha, only the zigzag jitters), NO faces on objects.
//   chargerBoard  the cheap charger: closed shell, then it opens: two bare copper wire ends with a tiny gap and a small spark between them, a red ring pulses on the gap
// Props: charger313 (a cheap yellow charger, prongs up, cable stub), chargerOld313 (a white charger with a snapped, frayed cable)
// Overlays (plate px, for X.shot fore): cordFx (a cord arc), socketFx (a wall outlet), pumpSign (a gas pump sign), zapFx (a small bolt along the arm), hairUp (spiky hair on top of a head), plugSpark (a tiny star at the plug)
import { INK, cl, ss, lerp, grain, vig, rad, lin, rnd } from './boards.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI, hypot, atan2 } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };

// ---------- props ----------
addProp('charger313', 7.5, 'h', { rot: -PI / 2, use: [-1, 0], band: 2, draw(g) {
  g.rotate(-PI / 2); g.lineJoin = 'round'; g.lineWidth = 0.38; g.strokeStyle = INK;
  g.beginPath(); g.moveTo(-4.5, 0); g.bezierCurveTo(-6.2, 0.5, -6.6, 3.2, -9.4, 3.4); g.lineWidth = 0.9; g.stroke(); g.strokeStyle = '#F4F1E6'; g.lineWidth = 0.55; g.stroke();   // the cable stub
  g.lineWidth = 0.38; g.strokeStyle = INK;
  g.beginPath(); g.roundRect(-4.6, -2.5, 6.6, 5, 0.9); g.fillStyle = '#FFC933'; g.fill(); g.stroke();                       // the yellow body
  g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(-4.2, -2.1, 5.8, 0.8);
  g.fillStyle = '#E2573F'; g.fillRect(-4.1, 0.9, 5.6, 0.9);                                                               // a red stripe
  for (const y of [-1.4, 1.4]) { g.beginPath(); g.roundRect(2, y - 0.35, 3, 0.7, 0.2); g.fillStyle = '#C9CED6'; g.fill(); g.stroke(); }   // two prongs
} });
addProp('chargerOld313', 7.5, 'h', { rot: -PI / 2, use: [-1, 0], band: 2, draw(g) {
  g.rotate(-PI / 2); g.lineJoin = 'round'; g.lineCap = 'round'; g.lineWidth = 0.38; g.strokeStyle = INK;
  g.beginPath(); g.moveTo(-4.5, 0); g.bezierCurveTo(-6.0, 0.4, -6.4, 2.2, -7.2, 2.6); g.lineWidth = 0.9; g.stroke(); g.strokeStyle = '#F4F1E6'; g.lineWidth = 0.55; g.stroke();   // the cable breaks off
  g.strokeStyle = '#D9822B'; g.lineWidth = 0.28; for (const dy of [-0.35, 0, 0.35]) { g.beginPath(); g.moveTo(-7.2, 2.6 + dy * 0.6); g.lineTo(-8.5 - dy, 3.7 + dy * 2.2); g.stroke(); }   // frayed copper strands
  g.lineWidth = 0.38; g.strokeStyle = INK;
  g.beginPath(); g.roundRect(-4.6, -2.5, 6.6, 5, 0.9); g.fillStyle = '#F2F2EE'; g.fill(); g.stroke();
  g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(-4.2, 1.2, 5.8, 1);
  for (const y of [-1.4, 1.4]) { g.beginPath(); g.roundRect(2, y - 0.35, 3, 0.7, 0.2); g.fillStyle = '#C9CED6'; g.fill(); g.stroke(); }
} });

// ---------- the board: inside the cheap charger ----------
const bolt = (g, x0, y0, x1, y1, u, n, amp, w, col, core) => {
  const pts = [[x0, y0]]; for (let i = 1; i < n; i++) { const k = i / n, j = floor6(u * 7 + i * 3.1); pts.push([lerp(x0, x1, k) + (rnd(j) - 0.5) * amp, lerp(y0, y1, k) + (rnd(j + 40) - 0.5) * amp]); } pts.push([x1, y1]);
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  for (const [c, ww] of [[INK, w + 10], [col, w], [core, w * 0.4]]) { g.strokeStyle = c; g.lineWidth = ww; g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke(); }
  g.restore(); };
const floor6 = (v) => Math.floor(v);

export function chargerBoard(g, u, o = {}) {
  g.fillStyle = rad(g, 540, 900, 80, 1350, [[0, '#3C6E8C'], [1, '#14233A']]); g.fillRect(0, 0, 1080, 1920);
  const open = ss((u - 1.0) / 0.55), pop = ss(u / 0.3), CX = 540, CY = 930;
  g.save(); g.translate(CX, CY); g.scale(0.94 + 0.06 * pop, 0.94 + 0.06 * pop); g.translate(-CX, -CY);
  // cable out of the bottom + the prongs out of the top (outside the shell)
  g.lineCap = 'round'; g.lineJoin = 'round';
  g.strokeStyle = INK; g.lineWidth = 46; g.beginPath(); g.moveTo(540, 1280); g.bezierCurveTo(540, 1480, 700, 1520, 760, 1700); g.stroke(); g.strokeStyle = '#F4F1E6'; g.lineWidth = 30; g.stroke();
  for (const dx of [-95, 95]) { rr(g, 540 + dx - 28, 450, 56, 130, 10); g.fillStyle = '#C9CED6'; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(540 + dx - 18, 462, 12, 100); }
  // the shell outline (always) and the open inside
  rr(g, 190, 560, 700, 720, 70); g.fillStyle = '#FFC933'; g.fill();
  if (open > 0) {
    g.save(); rr(g, 190, 560, 700, 720, 70); g.clip();
    g.fillStyle = '#1F7A55'; g.fillRect(190, 560, 700, 720);                        // the green circuit board
    g.strokeStyle = 'rgba(190,240,210,0.35)'; g.lineWidth = 7; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(230, 640 + i * 120); g.lineTo(380 + i * 30, 640 + i * 120); g.lineTo(420 + i * 30, 700 + i * 120); g.stroke(); }
    g.fillStyle = '#2B2B33'; rr(g, 640, 1060, 180, 130, 16); g.fill(); g.fillStyle = '#6E6E7A'; g.fillRect(660, 1075, 140, 14);   // a little black chip
    g.restore(); }
  g.lineWidth = 16; g.strokeStyle = INK; rr(g, 190, 560, 700, 720, 70); g.stroke();
  // the two wires: sleeve (red / blue) from the prongs down, then bare copper ends that almost touch
  const wire = (x0, xm, ycut, col) => {
    g.save(); g.globalAlpha = open; g.lineCap = 'round';
    g.strokeStyle = INK; g.lineWidth = 50; g.beginPath(); g.moveTo(x0, 560); g.lineTo(x0, 760); g.lineTo(xm, ycut); g.stroke(); g.strokeStyle = col; g.lineWidth = 34; g.stroke();
    g.strokeStyle = INK; g.lineWidth = 36; g.beginPath(); g.moveTo(xm, ycut); g.lineTo(xm * 0.4 + 540 * 0.6, ycut + 72); g.stroke(); g.strokeStyle = '#E39A3A'; g.lineWidth = 22; g.stroke();   // bare copper
    g.restore(); };
  wire(445, 480, 900, '#E2573F'); wire(635, 600, 900, '#3F7FE0');
  // the gap + a small soft spark + three red pulse rings
  if (open > 0.6) {
    const k = ss((open - 0.6) / 0.4), GX = 540, GY = 988;
    for (let i = 0; i < 3; i++) { const ph = ((u * 0.9 + i / 3) % 1), R = 60 + 170 * ph; g.save(); g.globalAlpha = k * (1 - ph) * 0.9; g.strokeStyle = '#FF4B3A'; g.lineWidth = 14 * (1 - ph) + 4; ell(g, GX, GY, R, R * 0.8); g.stroke(); g.restore(); }
    g.save(); g.globalAlpha = k; bolt(g, 506, GY, 574, GY, u, 5, 26, 12, '#FFD84A', '#FFFFFF'); g.restore();
  }
  // the closed shell cover fades away as it opens (two halves slide apart)
  if (open < 1) {
    g.save(); g.globalAlpha = 1 - open; rr(g, 190, 560, 700, 720, 70); g.clip();
    const dx = 160 * open; g.fillStyle = '#FFC933'; g.fillRect(190 - dx, 560, 350, 720); g.fillRect(540 + dx, 560, 350, 720);
    g.fillStyle = '#E2573F'; g.fillRect(190 - dx, 1090, 350, 70); g.fillRect(540 + dx, 1090, 350, 70);
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(230 - dx, 600, 300, 38); g.fillRect(540 + dx, 600, 300, 38);
    g.restore(); g.lineWidth = 16; g.strokeStyle = INK; rr(g, 190, 560, 700, 720, 70); g.globalAlpha = 1 - open; g.stroke(); g.globalAlpha = 1; }
  g.restore();
  vig(g, 0.3, 540, 1000); grain(g, u); }

// ---------- board 2: the jolt runs up his arm ----------
export function armBoard(g, u, o = {}) {
  const skin = o.skin || '#8A5A3C', tee = o.tee || '#E0B23A';
  g.fillStyle = rad(g, 540, 900, 80, 1350, [[0, '#4A2F8C'], [1, '#150E33']]); g.fillRect(0, 0, 1080, 1920);
  const k = ss(u / 0.3), hand = [720, 1480], wr = [690, 1300], el = [560, 960], sh = [430, 560];
  g.save(); g.translate(540, 960); g.scale(0.92 + 0.08 * k, 0.92 + 0.08 * k); g.translate(-540, -960);
  const limb = (pts, col, wd) => { g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = wd + 18; g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke(); g.strokeStyle = col; g.lineWidth = wd; g.stroke(); };
  limb([wr, el], skin, 150); limb([el, sh], skin, 170); limb([[el[0] - 6, el[1] - 20], sh, [sh[0] - 50, sh[1] - 140]], tee, 210);   // forearm, upper arm, the sleeve up top
  // the fist holding a yellow plug (prongs down) with a cord
  g.strokeStyle = INK; g.lineWidth = 36; g.beginPath(); g.moveTo(hand[0] + 10, hand[1] + 40); g.bezierCurveTo(hand[0] + 60, hand[1] + 240, 900, 1700, 880, 1860); g.stroke(); g.strokeStyle = '#F4F1E6'; g.lineWidth = 20; g.stroke();
  rr(g, hand[0] - 90, hand[1] - 70, 190, 170, 30); g.fillStyle = '#FFC933'; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#E2573F'; g.fillRect(hand[0] - 78, hand[1] + 40, 166, 26);
  for (const dx of [-45, 45]) { rr(g, hand[0] + dx - 14, hand[1] - 150, 28, 90, 6); g.fillStyle = '#C9CED6'; g.fill(); g.stroke(); }
  rr(g, wr[0] - 100, wr[1] - 60, 160, 150, 60); g.fillStyle = skin; g.fill(); g.stroke();   // the hand
  // the jolt: a steady zigzag up the arm with a travelling glow (no flashing)
  const pts = [[hand[0], hand[1] - 60], wr, el, sh], kk = ss((u - 0.2) / 0.4);
  if (kk > 0) { g.save(); g.globalAlpha = kk; for (let i = 0; i + 1 < pts.length; i++) bolt(g, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], u, 6, 46, 16, '#FFD84A', '#FFFFFF'); g.restore();
    const ph = (u * 0.9) % 1, seg = Math.min(2, Math.floor(ph * 3)), q = ph * 3 - seg, gx = lerp(pts[seg][0], pts[seg + 1][0], q), gy = lerp(pts[seg][1], pts[seg + 1][1], q);
    g.fillStyle = rad(g, gx, gy, 0, 110, [[0, 'rgba(255,240,150,0.95)'], [1, 'rgba(255,200,60,0)']]); g.fillRect(gx - 120, gy - 120, 240, 240); }
  g.restore(); vig(g, 0.3, 540, 1000); grain(g, u); }

// ---------- overlays (plate px) ----------
export function cordFx(g, a, b, sag, k = 1, col = '#F4F1E6') {   // a cord arc from a to b hanging down by sag
  if (k <= 0) return; const e = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)], m = [(a[0] + e[0]) / 2, (a[1] + e[1]) / 2 + sag * k];
  g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo(m[0], m[1], e[0], e[1]); g.stroke(); g.strokeStyle = col; g.lineWidth = 8; g.stroke(); g.restore(); }
export function socketFx(g, x, y, s, plug = 0) {   // a wall outlet, optional plug in it
  g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = 'round'; g.lineWidth = 3.4; g.strokeStyle = INK;
  rr(g, -22, -30, 44, 60, 8); g.fillStyle = '#F4EEDC'; g.fill(); g.stroke();
  for (const dy of [-12, 12]) { rr(g, -9, dy - 5, 18, 10, 3); g.fillStyle = '#2A2630'; g.fill(); }
  if (plug > 0) { g.globalAlpha = plug; rr(g, -18, -18, 36, 36, 7); g.fillStyle = '#FFC933'; g.fill(); g.stroke(); g.fillStyle = '#E2573F'; g.fillRect(-14, 4, 28, 6); }
  g.restore(); }
export function pumpSign(g, x, y, s, k = 1) {   // a round yellow sign with a red gas pump (no text)
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(s * (0.8 + 0.2 * k), s * (0.8 + 0.2 * k)); g.globalAlpha = k; g.lineJoin = 'round'; g.lineWidth = 6; g.strokeStyle = INK;
  g.beginPath(); g.arc(0, 0, 70, 0, 7); g.fillStyle = '#FFD23F'; g.fill(); g.stroke();
  rr(g, -28, -42, 40, 78, 6); g.fillStyle = '#E2573F'; g.fill(); g.stroke(); rr(g, -20, -34, 24, 22, 3); g.fillStyle = '#BFE9F4'; g.fill(); g.lineWidth = 3; g.stroke();
  g.lineWidth = 6; g.beginPath(); g.moveTo(12, -22); g.quadraticCurveTo(40, -24, 40, 4); g.lineTo(40, 24); g.stroke(); g.strokeStyle = '#2A2630'; g.lineWidth = 3; g.stroke();
  g.fillStyle = INK; rr(g, -36, 36, 56, 8, 3); g.fill(); g.restore(); }
export function zapFx(g, pts, k, t, r) {   // small cartoon bolts along the arm points (steady alpha, the zigzag jitters; no flashing)
  if (k <= 0) return; g.save(); g.globalAlpha = k;
  for (let i = 0; i + 1 < pts.length; i++) bolt(g, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], t, 5, 0.34 * r, 0.1 * r, '#FFD84A', '#FFFFFF');
  g.restore(); }
export function plugSpark(g, x, y, r, k, t) {   // a tiny star burst at the plug
  if (k <= 0) return; g.save(); g.translate(x, y); g.globalAlpha = k; g.lineCap = 'round';
  for (let i = 0; i < 7; i++) { const a = i * 0.9 + 0.3 * sin(t * 5 + i), l0 = 0.5 * r, l1 = (0.9 + 0.25 * rnd(i)) * r; g.strokeStyle = INK; g.lineWidth = 0.2 * r; g.beginPath(); g.moveTo(cos(a) * l0, sin(a) * l0); g.lineTo(cos(a) * l1, sin(a) * l1); g.stroke(); g.strokeStyle = '#FFD84A'; g.lineWidth = 0.1 * r; g.stroke(); }
  g.restore(); }
export function hairUp(g, cx, cy, R, col, k, t) {   // spiky hair standing straight up on the top of a head (cx, cy = the head centre, R = the head radius)
  if (k <= 0) return; g.save(); g.lineJoin = 'round'; const N = 11;
  for (let i = 0; i < N; i++) {
    const a = -PI * 0.93 + (PI * 0.86) * (i / (N - 1)), bx = cx + cos(a) * R * 0.86, by = cy + sin(a) * R * 0.86, lean = (cos(a) * 0.4 + 0.06 * sin(t * 2.3 + i)), L = R * (0.62 + 0.42 * rnd(i + 3)) * k, wd = R * 0.2;
    const tx = bx + lean * L, ty = by - L; g.beginPath(); g.moveTo(bx - wd, by + R * 0.06); g.lineTo(tx, ty); g.lineTo(bx + wd, by + R * 0.06); g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = R * 0.03; g.strokeStyle = 'rgba(0,0,0,0.5)'; g.stroke(); }
  g.restore(); }
