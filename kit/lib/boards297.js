// kit/lib/boards297.js (W7a 12-20): s297 "What If You Breathed Too Fast" boards + props + overlays. Boards 1080x1920, u = s since the board started.
// Facts (v3\s297-breathed-too-fast\facts.md): fast breathing blows off too much carbon dioxide; tingling fingers and spasms that curl the hands (carpopedal); it settles as breathing slows.
// NO flashing (soft scale swings <= 1.8 Hz, no strobe). No faces on objects. No paper bag. The gas is CO2 (never oxygen).
//   clawBoard    two stiff claw hands (fingers hooked, tendons tight, tingle sparkles) on a dark crimson glow
//   breathBoard  a pounding heart + a pulse line + two lungs puffing fast (o.calm = 1: slow, green, a calm pulse)
//   gasBoard     the lungs breathe out CO2 molecules and the CO2 meter drops from full to nearly empty
//   paperOn      (plate px) a TEST sheet that drops onto a desk (the insert)
//   msgCard      (plate px) the punchline card: ONLY A PRACTICE TEST
// Props: paper297 (a test sheet held up by the teacher)
import { INK, cl, ss, lerp, grain, vig, rad, lin, shade, rnd } from './boards.js';
import { fitText } from './short.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI, hypot } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const bgf = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1350, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };

// ---------- the held test sheet ----------
addProp('paper297', 9, 'h', { rot: -PI / 2, use: [0, 0], band: 4, draw(g) {
  g.lineJoin = 'round'; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-3.4, -4.6, 6.8, 9.2, 0.35); g.fill(); g.lineWidth = 0.4; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#E0342E'; g.fillRect(-2.6, -3.7, 3.2, 0.9); g.strokeStyle = '#7A8398'; g.lineWidth = 0.3; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-2.6, -1.8 + i * 1.5); g.lineTo(2.6, -1.8 + i * 1.5); g.stroke(); } } });

// ---------- a sparkle (tingle): a four-point star ----------
const spark = (g, x, y, r, a) => { g.save(); g.globalAlpha = a; g.fillStyle = '#FFE95A'; g.strokeStyle = INK; g.lineWidth = r * 0.14; g.beginPath(); for (let i = 0; i < 8; i++) { const an = -PI / 2 + i * PI / 4, rd = i % 2 ? r * 0.3 : r; if (i) g.lineTo(x + cos(an) * rd, y + sin(an) * rd); else g.moveTo(x + cos(an) * rd, y + sin(an) * rd); } g.closePath(); g.fill(); g.stroke(); g.restore(); };

// ---------- 1. clawBoard: both hands locked in claws ----------
function clawHand(g, cx, cy, sd, sk, t) { g.save(); g.translate(cx, cy); g.scale(sd, 1);
  const dark = shade(sk, -0.2), W = 340, H = 330, tr = 3.2 * sin(t * 24 + sd);   // a tight tremble
  // the thumb, hooked in from the side
  const fing = (pts, w) => { g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = w + 26; g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke(); g.strokeStyle = sk; g.lineWidth = w; g.stroke(); };
  fing([[-150, 60], [-250, -10], [-262, -110], [-190, -150]], 64);
  // the four fingers: up from the knuckles, hooked over at the tips
  const F = [[-110, -130, 0.1, 250], [-36, -150, 0.02, 285], [38, -148, -0.04, 270], [108, -122, -0.12, 215]];
  for (const [x0, y0, lean, L] of F) { const a0 = -PI / 2 + lean, p1 = [x0 + cos(a0) * L * 0.5, y0 + sin(a0) * L * 0.5 + tr], a1 = a0 + 1.0, p2 = [p1[0] + cos(a1) * L * 0.36, p1[1] + sin(a1) * L * 0.36], a2 = a1 + 1.15, p3 = [p2[0] + cos(a2) * L * 0.3, p2[1] + sin(a2) * L * 0.3]; fing([[x0, y0], p1, p2, p3], 58); }
  // the palm + the back of the hand over the finger roots
  g.fillStyle = INK; rr(g, -W / 2 - 14, -150 - 14, W + 28, H + 28, 110); g.fill(); g.fillStyle = sk; rr(g, -W / 2, -150, W, H, 98); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.18)'; ell(g, -60, -40, 110, 90); g.fill();
  g.strokeStyle = dark; g.lineWidth = 12; g.lineCap = 'round'; for (const x of [-96, -32, 32, 96]) { g.beginPath(); g.moveTo(x, -110); g.lineTo(x * 0.8, 90); g.stroke(); }   // tight tendons
  g.restore(); }
export function clawBoard(g, u, o = {}) { const sk = o.skin || '#E0A47A', k = ss(u / 0.45);
  bgf(g, '#7A1F48', '#1E0C2A', 540, 860);
  g.strokeStyle = 'rgba(255,200,120,0.12)'; g.lineWidth = 26; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(540, 960, 260 + i * 130 + 12 * sin(u * 3 + i), 0, 7); g.stroke(); }
  g.save(); g.translate(0, 80 * (1 - k)); g.globalAlpha = k;
  clawHand(g, 290, 960, 1, sk, u); clawHand(g, 790, 960, -1, sk, u);
  g.restore();
  for (let i = 0; i < 9; i++) { const ph = (u * 1.1 + rnd(i)) % 1, x = 120 + rnd(i + 4) * 840, y = 540 + rnd(i + 8) * 760; spark(g, x, y, 34 + 26 * rnd(i + 2), 0.85 * sin(ph * PI)); }   // tingling
  vig(g, 0.4, 520, 1300); grain(g, u); }

// ---------- lungs + heart pieces ----------
function lungs(g, cx, cy, s, inf, tint) { const sc = 1 + 0.14 * inf;
  g.save(); g.translate(cx, cy);
  g.strokeStyle = INK; g.lineWidth = 120 * s + 24; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, -330 * s); g.lineTo(0, -80 * s); g.stroke(); g.strokeStyle = '#E9C9C2'; g.lineWidth = 120 * s; g.stroke();
  for (const sd of [-1, 1]) { g.save(); g.translate(sd * 215 * s, 0); g.scale(sd * sc * s, sc * s);
    g.beginPath(); g.moveTo(-40, -300); g.bezierCurveTo(110, -330, 230, -130, 240, 70); g.bezierCurveTo(245, 270, 140, 340, -20, 320); g.bezierCurveTo(-120, 300, -150, 170, -130, 0); g.bezierCurveTo(-120, -170, -140, -270, -40, -300); g.closePath();
    g.fillStyle = rad(g, 40, -110, 20, 380, [[0, tint[0]], [0.6, tint[1]], [1, tint[2]]]); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.28)'; ell(g, 60, -150, 44, 96, 0.3); g.fill(); g.restore(); }
  g.restore(); }
function heart(g, cx, cy, s) { g.save(); g.translate(cx, cy); g.scale(s, s); g.beginPath(); g.moveTo(0, 150); g.bezierCurveTo(-210, 10, -190, -170, -80, -170); g.bezierCurveTo(-20, -170, 0, -120, 0, -100); g.bezierCurveTo(0, -120, 20, -170, 80, -170); g.bezierCurveTo(190, -170, 210, 10, 0, 150); g.closePath();
  g.fillStyle = rad(g, -50, -70, 10, 260, [[0, '#FF7A86'], [0.6, '#E02A44'], [1, '#8A1030']]); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.35)'; ell(g, -85, -95, 34, 18, -0.6); g.fill(); g.restore(); }
function pulseLine(g, x0, y, w, u, hz, col) { g.lineJoin = 'round'; g.lineCap = 'round'; const f = (x) => { const ph = ((x / w) * 4 - u * hz) % 1, q = ph < 0 ? ph + 1 : ph; return q < 0.55 ? 0 : q < 0.62 ? -(q - 0.55) / 0.07 * 120 : q < 0.7 ? -120 + (q - 0.62) / 0.08 * 200 : q < 0.78 ? 80 - (q - 0.7) / 0.08 * 80 : 0; };
  for (const [c, lw] of [[INK, 30], [col, 16]]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); for (let x = 0; x <= w; x += 6) { const yy = y + f(x); if (x) g.lineTo(x0 + x, yy); else g.moveTo(x0 + x, yy); } g.stroke(); } }

// ---------- 2. breathBoard: heart pounds, lungs puff (o.calm = the slow, relaxed version) ----------
export function breathBoard(g, u, o = {}) { const calm = !!o.calm, hz = calm ? 0.45 : 1.7, k = ss(u / 0.4);
  if (calm) bgf(g, '#2FA58E', '#0E3A4A', 540, 900); else bgf(g, '#B23A52', '#2A0F3A', 540, 900);
  g.fillStyle = 'rgba(255,255,255,0.07)'; for (let i = 0; i < 5; i++) { ell(g, 100 + i * 220, 1700 + 24 * sin(i * 2.3), 120, 120); g.fill(); }
  const beat = max(0, sin(u * hz * 2 * PI)), pop = 1 + (calm ? 0.04 : 0.1) * beat;
  heart(g, 540, 470, 1.25 * pop * k);
  g.strokeStyle = calm ? 'rgba(150,255,220,0.5)' : 'rgba(255,170,170,0.55)'; g.lineWidth = 12; for (let i = 0; i < 2; i++) { const ph = (u * hz + i * 0.5) % 1; g.globalAlpha = (1 - ph) * 0.8; g.beginPath(); g.arc(540, 470, 250 + ph * 130, 0, 7); g.stroke(); } g.globalAlpha = 1;
  pulseLine(g, 70, 870, 940, u, calm ? 1.2 : 3.6, calm ? '#B6FFE0' : '#FFE9A8');
  const inf = sin(u * (calm ? 0.35 : 1.6) * 2 * PI);
  lungs(g, 540, 1180, 0.95, inf, calm ? ['#C8F5E4', '#6FD3B0', '#2A7F78'] : ['#FFC4CC', '#E87A90', '#8A2E4A']);
  g.lineCap = 'round'; g.lineJoin = 'round'; for (let i = 0; i < 4; i++) { const ph = ((u * (calm ? 0.4 : 1.7)) + i / 4) % 1, dir = inf > 0 ? 1 : -1, x = 540 + (i - 1.5) * 38, y = 960 - dir * 0; g.strokeStyle = `rgba(235,250,255,${0.8 * sin(ph * PI)})`; g.lineWidth = 12; g.beginPath(); g.moveTo(x, 940 - 60 * ph * dir); g.lineTo(x, 900 - 60 * ph * dir); g.stroke(); }
  vig(g, 0.34, 520, 1300); grain(g, u); }

// ---------- 3. gasBoard: CO2 leaves the lungs, the meter drops ----------
function co2(g, x, y, s, a, rot) { g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(rot); g.scale(s, s);
  for (const [dx, col, r] of [[-62, '#E8483E', 34], [62, '#E8483E', 34], [0, '#3A3F4E', 44]]) { g.beginPath(); g.arc(dx, 0, r, 0, 7); g.fillStyle = col; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.4)'; g.beginPath(); g.arc(dx - r * 0.3, -r * 0.3, r * 0.25, 0, 7); g.fill(); }
  g.restore(); }
export function gasBoard(g, u, o = {}) { const k = ss(u / 0.4), drop = ss((u - 0.25) / 1.9);
  bgf(g, '#2A6F9A', '#0B2038', 420, 960);
  g.fillStyle = 'rgba(255,255,255,0.07)'; for (let i = 0; i < 5; i++) { ell(g, 80 + i * 230, 1720 + 26 * sin(i * 2.1), 120, 120); g.fill(); }
  const inf = sin(u * 1.5 * 2 * PI) * 0.8 - 0.2 * drop;
  lungs(g, 380, 1230, 0.78, inf, ['#FFC4CC', '#E87A90', '#8A2E4A']);
  // CO2 molecules rush out of the windpipe, up and to the right, and fade
  for (let i = 0; i < 9; i++) { const ph = (u * 0.8 + i / 9) % 1, e = ph * ph * 0.3 + ph * 0.7, x = 380 + 40 * sin(i * 2.4) + e * (i % 2 ? 330 : 190), y = 900 - e * 640 + 30 * sin(ph * 9 + i); co2(g, x, y, 0.62 + 0.25 * rnd(i), sin(ph * PI) * 0.95 * k, (i * 0.9 + u * 0.8) % 6.28); }
  // the CO2 meter on the right: the level falls, green -> red
  const mx = 880, my = 1160, mh = 760, lvl = lerp(0.92, 0.1, drop), col = lvl > 0.55 ? '#3BD070' : lvl > 0.3 ? '#F2C21A' : '#E8402E';
  g.fillStyle = INK; rr(g, mx - 78, my - mh / 2 - 18, 156, mh + 36, 78); g.fill(); g.fillStyle = '#F4F0E6'; rr(g, mx - 62, my - mh / 2, 124, mh, 62); g.fill();
  g.fillStyle = col; rr(g, mx - 62, my + mh / 2 - lvl * mh, 124, lvl * mh, 62); g.fill(); g.fillStyle = 'rgba(255,255,255,0.35)'; rr(g, mx - 42, my + mh / 2 - lvl * mh + 14, 26, max(0, lvl * mh - 40), 13); g.fill();
  g.strokeStyle = INK; g.lineWidth = 8; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(mx - 104, my - mh / 2 + 70 + i * 155); g.lineTo(mx - 78, my - mh / 2 + 70 + i * 155); g.stroke(); }
  g.fillStyle = INK; rr(g, mx - 150, 430, 300, 130, 40); g.fill(); g.fillStyle = '#FFD84A'; rr(g, mx - 138, 442, 276, 106, 30); g.fill(); fitText(g, 'CO2', mx, 495, 250, 90, { col: INK });
  g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 10; g.lineCap = 'round'; g.lineJoin = 'round'; const ay = lerp(640, 1180, drop); g.beginPath(); g.moveTo(mx - 150, ay - 40); g.lineTo(mx - 150, ay + 30); g.moveTo(mx - 178, ay + 4); g.lineTo(mx - 150, ay + 36); g.lineTo(mx - 122, ay + 4); g.stroke();
  vig(g, 0.34, 520, 1300); grain(g, u); }

// ---------- overlays (plate px) ----------
// a TEST sheet that drops onto the desk: (cx, cy) = where it lands, w = its width, k = 0..1 (the drop)
export function paperOn(g, cx, cy, w, k, t = 0) { if (k <= 0) return; const h = w * 1.3, y = cy - (1 - k) * 0.9 * h, rot = -0.08 + 0.05 * (1 - k);
  g.save(); g.translate(cx, y); g.rotate(rot); g.globalAlpha = min(1, k * 3);
  g.fillStyle = 'rgba(0,0,0,0.18)'; rr(g, -w / 2 + w * 0.03, -h / 2 + w * 0.04, w, h, w * 0.03); g.fill();
  g.fillStyle = INK; rr(g, -w / 2 - w * 0.012, -h / 2 - w * 0.012, w * 1.024, h + w * 0.024, w * 0.035); g.fill(); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -h / 2, w, h, w * 0.03); g.fill();
  g.fillStyle = '#E0342E'; rr(g, -w * 0.38, -h * 0.42, w * 0.76, h * 0.14, w * 0.02); g.fill(); fitText(g, 'TEST', 0, -h * 0.35, w * 0.7, h * 0.11, { col: '#FFFFFF', stroke: [INK, w * 0.02] });
  for (let i = 0; i < 4; i++) { const y0 = -h * 0.16 + i * h * 0.17; fitText(g, '?', -w * 0.33, y0, w * 0.1, h * 0.1, { col: '#3A5AD8' }); g.strokeStyle = '#7A8398'; g.lineWidth = w * 0.014; g.lineCap = 'round'; g.beginPath(); g.moveTo(-w * 0.22, y0 + h * 0.03); g.lineTo(w * 0.36, y0 + h * 0.03); g.stroke(); }
  g.restore(); }
// the punchline card: ONLY A PRACTICE TEST (cx, cy = centre, w = width, k = 0..1 pop)
export function msgCard(g, cx, cy, w, k, t = 0) { if (k <= 0) return; const h = w * 0.34, s = 0.6 + 0.4 * ss(k) + 0.03 * sin(t * 5) * ss(k); g.save(); g.translate(cx, cy); g.scale(s, s); g.globalAlpha = min(1, k * 2.5);
  g.fillStyle = 'rgba(0,0,0,0.22)'; rr(g, -w / 2 + 10, -h / 2 + 14, w, h, h * 0.2); g.fill();
  g.fillStyle = INK; rr(g, -w / 2 - 10, -h / 2 - 10, w + 20, h + 20, h * 0.22); g.fill(); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -h / 2, w, h, h * 0.2); g.fill();
  g.fillStyle = '#3A8FF0'; rr(g, -w / 2, -h / 2, w, h * 0.3, h * 0.2); g.fill(); g.fillRect(-w / 2, -h / 2 + h * 0.15, w, h * 0.15); fitText(g, 'NEW MESSAGE', -w * 0.04, -h / 2 + h * 0.15, w * 0.8, h * 0.2, { col: '#FFFFFF' });
  g.fillStyle = INK; fitText(g, 'ONLY A', 0, -h * 0.06, w * 0.8, h * 0.2, { col: INK }); fitText(g, 'PRACTICE TEST', 0, h * 0.24, w * 0.9, h * 0.3, { col: '#E0342E', stroke: [INK, 3] });
  g.restore(); }
