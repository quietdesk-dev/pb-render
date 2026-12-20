// kit/lib/boards281.js (W6h 12-20): s281 "What If You Cooked in Your Hoodie" boards + props + overlays. Boards 1080x1920, u = s since the board started.
// Facts (v3\s281-cooked-in-hoodie-fire\facts.md): loose fluffy sleeves catch on a gas flame; stop, drop and roll puts it out; burns are cooled and wrapped. No gore, no skin burning, no flashing (flames flicker slowly).
//   fabricBoard  close-up: a fleece sleeve cuff over a gas burner; the fuzz lights up like dry grass (o.catch = s it ignites) and the fire climbs the sleeve
//   dropBoard    three stacked pictograms: STOP (palm up) / DROP (down) / ROLL (rolling) appear on o.t = [s, s, s]
//   armBoard     the forearm: red flush on the SAME skin, water cools it (o.cool), gauze wraps it (o.wrap)
//   flameFx / sleeveFire / posterCard / padCard  overlays in plate px (fore functions)
// Props (plate px): pad281 (game controller), alarm281 (smoke alarm with an empty battery tray)
import { INK, cl, ss, lerp, grain, vig, rad, lin, shade, rnd } from './boards.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI, hypot } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const bg = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1300, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };

// ---------- hand props ----------
addProp('pad281', 9, 'h', { rot: -PI / 2, use: [0, 0], band: 5, draw(g) {
  g.lineJoin = 'round'; g.fillStyle = '#2A2E3C'; g.beginPath(); g.moveTo(-6.5, -2); g.quadraticCurveTo(-7.5, -5.5, -3.5, -5.5); g.lineTo(3.5, -5.5); g.quadraticCurveTo(7.5, -5.5, 6.5, -2); g.quadraticCurveTo(7.8, 4, 5.2, 5.6); g.quadraticCurveTo(3.4, 5.8, 2.4, 2.4); g.lineTo(-2.4, 2.4); g.quadraticCurveTo(-3.4, 5.8, -5.2, 5.6); g.quadraticCurveTo(-7.8, 4, -6.5, -2); g.closePath(); g.fill(); g.lineWidth = 0.5; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#6A708A'; g.beginPath(); g.arc(-3.4, -1.2, 1.3, 0, 7); g.fill(); g.beginPath(); g.arc(3.4, 0.8, 1.3, 0, 7); g.fill();
  g.fillStyle = '#E8504A'; g.beginPath(); g.arc(4.4, -2.5, 0.65, 0, 7); g.fill(); g.fillStyle = '#4AB0E8'; g.beginPath(); g.arc(2.9, -1.4, 0.65, 0, 7); g.fill(); g.fillStyle = '#F2C84A'; g.beginPath(); g.arc(5.9, -1.4, 0.65, 0, 7); g.fill();
  g.fillStyle = '#9AA0B8'; g.fillRect(-4.6, -3.2, 1.2, 0.4); g.fillRect(-4.2, -3.6, 0.4, 1.2); } });
addProp('alarm281', 10, 'h', { rot: -PI / 2, use: [0, 0], band: 5, draw(g) {
  g.lineJoin = 'round'; g.fillStyle = '#F4F6F8'; g.beginPath(); g.arc(0, 0, 5.4, 0, 7); g.fill(); g.lineWidth = 0.55; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#DDE2EA'; g.beginPath(); g.arc(0, 0, 3.6, 0, 7); g.fill(); g.fillStyle = '#9AA2B2'; for (let i = 0; i < 6; i++) { const a = i * PI / 3; g.beginPath(); g.arc(2.4 * cos(a), 2.4 * sin(a), 0.5, 0, 7); g.fill(); }
  g.fillStyle = '#2A2E3C'; g.fillRect(-1.4, -4.6, 2.8, 0.7); g.fillStyle = '#E8302A'; g.beginPath(); g.arc(3.7, -3.2, 0.7, 0, 7); g.fill();
  g.fillStyle = '#1A1E2A'; g.beginPath(); g.roundRect(-3.4, 3.2, 6.8, 2.6, 0.5); g.fill(); g.strokeStyle = '#5A6070'; g.lineWidth = 0.3; g.stroke(); } });   // the open, EMPTY battery tray

addProp('gauze281', 6, 'h', { rot: -PI / 2, use: [0, 0], band: 3, draw(g) {
  g.lineJoin = 'round'; g.fillStyle = '#F4F6FA'; g.beginPath(); g.roundRect(-3.4, -3.2, 6.8, 6.4, 1.2); g.fill(); g.lineWidth = 0.5; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = '#B8C0D0'; g.lineWidth = 0.35; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-3, -1.8 + i * 1.8); g.lineTo(3, -1.4 + i * 1.8); g.stroke(); } g.fillStyle = '#3AA0E8'; g.fillRect(-3.4, -0.5, 6.8, 1); } });

// ---------- flames (slow flicker, soft glow, no strobe) ----------
export function flameFx(g, x, y, s, t, sd = 0) {
  const fl = 1 + 0.1 * sin(t * 7 + sd * 2.1) + 0.05 * sin(t * 11 + sd), sw = 6 * s * sin(t * 4 + sd * 1.7);
  g.save(); g.globalAlpha = 0.28; g.fillStyle = rad(g, x, y - 26 * s, 4, 70 * s, [[0, 'rgba(255,200,80,1)'], [1, 'rgba(255,120,30,0)']]); g.fillRect(x - 80 * s, y - 110 * s, 160 * s, 160 * s); g.restore();
  for (const [col, w, h] of [['#E8402A', 1, 1.6], ['#FF9A2A', 0.72, 1.28], ['#FFE45A', 0.4, 0.88]]) {
    g.fillStyle = col; g.beginPath(); g.moveTo(x - w * 20 * s, y); g.quadraticCurveTo(x - w * 27 * s, y - h * 30 * s * fl, x + sw, y - h * 62 * s * fl); g.quadraticCurveTo(x + w * 27 * s, y - h * 26 * s, x + w * 20 * s, y); g.closePath(); g.fill(); }
}
// the fire on a sleeve: flames along the forearm EF -> WF (plate px), k = 0..1 how far it has climbed from the cuff
export function sleeveFire(g, E, W, r, t, k, sc = 1) {
  if (k <= 0) return; const n = 4; for (let i = 0; i < n; i++) { const f = i / (n - 1); if (f > k + 0.001) continue; const gr = min(1, (k - f) * 3 + 0.35), x = lerp(W[0], E[0], f), y = lerp(W[1], E[1], f);
    flameFx(g, x, y + 0.1 * r, (r / 110) * 1.0 * sc * gr, t, i + 1); } }
// the poster on the classroom wall (STOP / DROP / ROLL pictograms), cx, cy = centre, W x H
export function posterCard(g, cx, cy, W, H, u) { const k = ss(u / 0.25); if (k <= 0) return;
  g.save(); g.translate(cx, cy); g.rotate(-0.03); g.scale(k, k); g.fillStyle = 'rgba(0,0,0,0.3)'; rr(g, -W / 2 + 8, -H / 2 + 10, W, H, 16); g.fill(); g.fillStyle = INK; rr(g, -W / 2 - 6, -H / 2 - 6, W + 12, H + 12, 20); g.fill(); g.fillStyle = '#FFF6D8'; rr(g, -W / 2, -H / 2, W, H, 14); g.fill();
  for (let i = 0; i < 3; i++) { const px = -W / 2 + W * (i + 0.5) / 3, py = 0.06 * H; g.fillStyle = ['#E8402A', '#F2A02A', '#3AA0E8'][i]; rr(g, px - W * 0.14, -H * 0.3, W * 0.28, H * 0.78, 12); g.fill(); pict(g, px, py, H * 0.0032, i, 0); }
  g.restore(); }
// a stick pictogram in a coloured box: 0 stop (standing, palm up), 1 drop (down on knees), 2 roll (lying, arrow)
function pict(g, x, y, s, kind, u) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = '#FFFFFF'; g.fillStyle = '#FFFFFF'; g.lineWidth = 16; g.lineCap = 'round'; g.lineJoin = 'round';
  if (kind === 0) { g.beginPath(); g.arc(0, -118, 26, 0, 7); g.fill(); g.beginPath(); g.moveTo(0, -86); g.lineTo(0, 30); g.moveTo(0, 30); g.lineTo(-30, 120); g.moveTo(0, 30); g.lineTo(30, 120); g.moveTo(0, -60); g.lineTo(-52, -14); g.moveTo(0, -60); g.lineTo(60, -92); g.stroke(); g.beginPath(); g.arc(60, -104, 16, 0, 7); g.fill(); }
  else if (kind === 1) { g.beginPath(); g.arc(34, -50, 26, 0, 7); g.fill(); g.beginPath(); g.moveTo(26, -22); g.lineTo(-6, 52); g.lineTo(-52, 52); g.moveTo(-6, 52); g.lineTo(20, 122); g.moveTo(24, -6); g.lineTo(70, 30); g.stroke(); }
  else { g.beginPath(); g.arc(-84, 54, 26, 0, 7); g.fill(); g.beginPath(); g.moveTo(-54, 62); g.lineTo(60, 72); g.moveTo(60, 72); g.lineTo(100, 38); g.moveTo(60, 72); g.lineTo(104, 108); g.stroke(); g.lineWidth = 12; g.beginPath(); g.arc(8, 62, 78, -2.6, -0.4); g.stroke(); g.beginPath(); g.moveTo(66, 4); g.lineTo(80, 28); g.lineTo(50, 28); g.closePath(); g.fill(); }
  g.restore(); }
// the punchline card: a big controller with its battery popped out (a battery cell leaves the back), cx, cy = centre, size s
export function padCard(g, cx, cy, s, u) { const k = ss(u / 0.22), pop = ss((u - 0.15) / 0.35); if (k <= 0) return;
  g.save(); g.translate(cx, cy); g.rotate(-0.1); g.scale(k * s, k * s);
  g.fillStyle = 'rgba(0,0,0,0.32)'; ell(g, 8, 150, 250, 40); g.fill();
  g.fillStyle = INK; g.beginPath(); g.moveTo(-250, -40); g.quadraticCurveTo(-290, -150, -140, -150); g.lineTo(140, -150); g.quadraticCurveTo(290, -150, 250, -40); g.quadraticCurveTo(300, 120, 190, 150); g.quadraticCurveTo(120, 160, 90, 70); g.lineTo(-90, 70); g.quadraticCurveTo(-120, 160, -190, 150); g.quadraticCurveTo(-300, 120, -250, -40); g.closePath(); g.fill();
  g.fillStyle = '#3A4058'; g.beginPath(); g.moveTo(-240, -40); g.quadraticCurveTo(-276, -138, -140, -138); g.lineTo(140, -138); g.quadraticCurveTo(276, -138, 240, -40); g.quadraticCurveTo(284, 112, 186, 138); g.quadraticCurveTo(124, 146, 98, 62); g.lineTo(-98, 62); g.quadraticCurveTo(-124, 146, -186, 138); g.quadraticCurveTo(-284, 112, -240, -40); g.closePath(); g.fill();
  g.fillStyle = '#7A82A0'; ell(g, -120, -30, 46, 46); g.fill(); ell(g, 100, 30, 46, 46); g.fill(); g.fillStyle = INK; ell(g, -120, -30, 24, 24); g.fill(); ell(g, 100, 30, 24, 24); g.fill();
  for (const [x, y, c] of [[150, -70, '#E8504A'], [110, -40, '#4AB0E8'], [190, -40, '#F2C84A'], [150, -10, '#5ACF7A']]) { g.fillStyle = c; ell(g, x, y, 17, 17); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); }
  // the battery pops out of the top edge (a green AA cell), tilted, sliding up
  g.save(); g.translate(-10, -150 - 130 * pop); g.rotate(0.3 * pop); g.fillStyle = INK; rr(g, -34, -78, 68, 156, 14); g.fill(); g.fillStyle = '#3CC25A'; rr(g, -28, -72, 56, 144, 10); g.fill(); g.fillStyle = '#F2F2F4'; rr(g, -28, -72, 56, 34, 10); g.fill(); g.fillStyle = '#C9CED8'; rr(g, -14, -92, 28, 20, 5); g.fill(); g.restore();
  g.restore(); }

// ---- the fleece sleeve over a gas burner (close-up, no skin): the fuzz lights up like dry grass, then the fire climbs ----
export function fabricBoard(g, u, o = {}) { const air = o.air ? 1 : 0, ig = air ? -3 : (o.catch ?? 0.7), top = o.top || '#2FB8E8';
  bg(g, '#5A2A18', '#140A10', 540, 1250);
  const kk = ss((u - ig) / 1.6);
  // the burner: a dark cooktop with a steel ring and the blue gas flame
  g.fillStyle = '#1B1722'; g.fillRect(0, 1330, 1080, 590); g.fillStyle = lin(g, 0, 1330, 0, 1920, [[0, 'rgba(255,255,255,0.10)'], [1, 'rgba(0,0,0,0.35)']]); g.fillRect(0, 1330, 1080, 590);
  g.strokeStyle = '#6A6F7E'; g.lineWidth = 26; ell(g, 330, 1470, 200, 60); g.stroke(); g.strokeStyle = '#2A2E3A'; g.lineWidth = 8; ell(g, 330, 1470, 200, 60); g.stroke();
  for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * PI, x = 330 + 170 * cos(a), y = 1470 + 46 * sin(a), h = 34 + 6 * sin(u * 6 + i); g.fillStyle = '#5AB4FF'; g.beginPath(); g.moveTo(x - 10, y); g.quadraticCurveTo(x, y - h, x + 10, y); g.fill(); g.fillStyle = '#C6E6FF'; g.beginPath(); g.moveTo(x - 4, y); g.quadraticCurveTo(x, y - h * 0.6, x + 4, y); g.fill(); }
  // the baggy sleeve: a thick fleece tube from the top right sagging down to a cuff over the flame
  const cuff = [360, 1330], sh = [1000, 330]; g.save(); g.lineCap = 'round';
  g.strokeStyle = INK; g.lineWidth = 372; g.beginPath(); g.moveTo(...sh); g.quadraticCurveTo(900, 1100, ...cuff); g.stroke();
  g.strokeStyle = top; g.lineWidth = 350; g.beginPath(); g.moveTo(...sh); g.quadraticCurveTo(900, 1100, ...cuff); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.16)'; g.lineWidth = 90; g.beginPath(); g.moveTo(sh[0] - 80, sh[1] + 30); g.quadraticCurveTo(820, 1090, cuff[0] - 60, cuff[1] - 20); g.stroke();
  g.strokeStyle = shade(top, 0.7); g.lineWidth = 70; g.beginPath(); g.moveTo(sh[0] + 90, sh[1] + 30); g.quadraticCurveTo(990, 1110, cuff[0] + 60, cuff[1] - 20); g.stroke(); g.restore();
  g.fillStyle = shade(top, 0.8); g.beginPath(); g.ellipse(cuff[0], cuff[1], 190, 62, 0.15, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();   // the cuff
  for (let i = 0; i < 260; i++) { const f = rnd(i), q = f * 0.98, x = lerp(lerp(sh[0], 900, q), lerp(900, cuff[0], q), q) + (rnd(i + 40) - 0.5) * 300, y = lerp(sh[1], cuff[1], q) + (rnd(i + 90) - 0.5) * 40;   // the fleece fuzz
    const lit = kk > 1 - q + 0.02 ? 1 : 0; g.fillStyle = lit ? (rnd(i + 5) > 0.5 ? '#FFB43A' : '#FF6A2A') : (rnd(i + 7) > 0.5 ? shade(top, 1.25) : shade(top, 0.9)); ell(g, x, y, 5 + 5 * rnd(i + 3), 4 + 3 * rnd(i + 8)); g.fill(); }
  // the fire: starts at the cuff, climbs up the sleeve
  if (u > ig) { const n = 9; for (let i = 0; i < n; i++) { const f = i / (n - 1); if (f > kk * 1.02) continue; const x = lerp(cuff[0], 900, f * 0.7) + (f > 0.5 ? (f - 0.5) * 180 : 0), y = lerp(cuff[1], sh[1], f) + 20 * sin(i), s = (3.0 + 1.3 * air) * (1 - 0.35 * f) * min(1, (kk - f) * 4 + 0.35); flameFx(g, x + 20 * sin(i * 2), y, s, u, i); } }
  if (air) { g.strokeStyle = 'rgba(255,255,255,0.3)'; g.lineWidth = 7; g.lineCap = 'round'; for (let i = 0; i < 9; i++) { const y = 380 + i * 135 + 30 * sin(i * 2.3), x = ((u * 900 + i * 260) % 1500) - 300; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 170, y - 40); g.stroke(); } }   // the air rushing in
  g.fillStyle = 'rgba(30,20,30,0.28)'; for (let i = 0; i < 6; i++) { const y = 900 - ((u * 120 + i * 150) % 900); ell(g, 560 + 90 * sin(u + i), y + 700, 60 + i * 12, 40 + i * 8); g.fill(); }   // smoke wisps
  vig(g, 0.5, 520, 1300); grain(g, u); }

// ---- STOP / DROP / ROLL: three stacked panels, each pops in on its word (o.t = [s, s, s]) ----
export function dropBoard(g, u, o = {}) { const T = o.t || [0.05, 0.7, 1.35];
  bg(g, '#243A7A', '#0A1030', 540, 900);
  for (let i = 0; i < 3; i++) { const k = ss((u - T[i]) / 0.28), y0 = 90 + i * 590, hot = i === 2 ? 1 : 0; if (k <= 0) continue;
    g.save(); g.translate(540, y0 + 270); g.scale(0.7 + 0.3 * k, 0.7 + 0.3 * k); g.globalAlpha = k; const col = ['#E8402A', '#F2A02A', '#3AA0E8'][i];
    g.fillStyle = 'rgba(0,0,0,0.3)'; rr(g, -470, -250 + 14, 940, 540, 40); g.fill(); g.fillStyle = INK; rr(g, -480, -260, 960, 540, 44); g.fill(); g.fillStyle = col; rr(g, -466, -246, 932, 512, 34); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.14)'; rr(g, -466, -246, 932, 150, 34); g.fill();
    const wob = i === 2 ? 0.2 * sin(u * 5) : 0; g.save(); g.rotate(wob); pict(g, 0, 10, 1.9, i, u); g.restore(); g.restore(); }
  vig(g, 0.4, 520, 1300); grain(g, u); }

// ---- the forearm: red flush on the same skin; water cools it, then gauze wraps it ----
export function armBoard(g, u, o = {}) { const sk = o.skin || '#C98A5E', cool = ss((u - (o.cool ?? 0.1)) / 0.9), wrap = ss((u - (o.wrap ?? 0.9)) / 0.7);
  bg(g, '#2E8FA8', '#0C2A3E', 540, 900);
  g.save(); g.translate(540, 1000); g.rotate(-0.06);
  // the sleeve pushed up, then the forearm
  g.fillStyle = INK; g.beginPath(); g.roundRect(-560, -178, 420, 356, 70); g.fill(); g.fillStyle = o.top || '#2FB8E8'; g.beginPath(); g.roundRect(-552, -170, 404, 340, 64); g.fill(); g.fillStyle = 'rgba(255,255,255,0.14)'; g.fillRect(-540, -158, 380, 80);
  g.fillStyle = INK; g.beginPath(); g.roundRect(-170, -118, 640, 236, 100); g.fill(); g.fillStyle = sk; g.beginPath(); g.roundRect(-164, -112, 628, 224, 96); g.fill();
  g.fillStyle = INK; g.beginPath(); g.roundRect(440, -108, 150, 216, 70); g.fill(); g.fillStyle = sk; g.beginPath(); g.roundRect(446, -102, 138, 204, 64); g.fill();   // the hand end
  g.fillStyle = shade(sk, 0.85); g.fillRect(-150, 60, 600, 40);
  const red = 1 - 0.7 * cool; g.globalAlpha = 0.8 * red; g.fillStyle = '#E8402A'; ell(g, 140, -10, 230, 70); g.fill(); g.globalAlpha = 0.5 * red; g.fillStyle = '#FF7A5A'; ell(g, 120, -14, 150, 40); g.fill(); g.globalAlpha = 1;   // the red flush (no blisters, no gore)
  // the gauze: white bands wind over the arm from the wrist side
  if (wrap > 0) { const n = 9, m = wrap * n; for (let i = 0; i < n; i++) { const a = cl(m - i); if (a <= 0) continue; const x = 420 - i * 70; g.save(); g.globalAlpha = a; g.fillStyle = INK; g.beginPath(); g.roundRect(x - 44, -126, 80, 252, 26); g.fill(); g.fillStyle = i % 2 ? '#F2F4F8' : '#E4E8F0'; g.beginPath(); g.roundRect(x - 40, -120, 72, 240, 22); g.fill(); g.strokeStyle = 'rgba(120,130,150,0.55)'; g.lineWidth = 3; for (let j = 0; j < 5; j++) { g.beginPath(); g.moveTo(x - 36, -90 + j * 46); g.lineTo(x + 28, -78 + j * 46); g.stroke(); } g.restore(); } }
  g.restore();
  // cool water from a tap-like spout at the top: a steady stream + droplets + ripples on the arm
  if (cool > 0 && wrap < 0.6) { g.save(); g.globalAlpha = 0.9 * min(1, cool * 3) * (1 - wrap); g.fillStyle = INK; g.beginPath(); g.roundRect(530, 130, 150, 64, 28); g.fill(); g.fillStyle = '#9AA2B8'; g.beginPath(); g.roundRect(536, 136, 138, 50, 22); g.fill();
    g.fillStyle = 'rgba(150,220,255,0.85)'; g.fillRect(588, 190, 36, 690); g.fillStyle = 'rgba(230,248,255,0.7)'; g.fillRect(598, 190, 8, 690);
    for (let i = 0; i < 9; i++) { const y = 200 + ((u * 700 + i * 90) % 690); g.fillStyle = 'rgba(210,240,255,0.8)'; ell(g, 606 + 14 * sin(i * 3.1), y, 6, 10); g.fill(); }
    for (let i = 0; i < 3; i++) { const q = ((u * 1.4 + i / 3) % 1); g.strokeStyle = `rgba(210,240,255,${0.7 * (1 - q)})`; g.lineWidth = 6; ell(g, 606, 890, 40 + 90 * q, 12 + 26 * q); g.stroke(); } g.restore(); }
  vig(g, 0.4, 520, 1300); grain(g, u); }
