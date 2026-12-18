// kit/lib/boards223.js (W1d 12-18): s223 "What If You Got Hit by a Jumping Whale". Code-drawn, sunny + saturated; nothing gory.
//   humpback(g, x, y, L, ang, o)   a side-view humpback (dark slate back, white throat grooves, long white flippers, knobby head), L = length px, o.flip faces left
//   fluke / spout / splash / foam / drops / wheel223 / phone223   in-scene pieces (plate px)
//   scaleBoard   a giant balance on a harbor pier: the whale on one pan, three yellow school buses drop onto the other (o.busAt), it levels out
//   underBoard   underwater (bright turquoise): HIM tumbling in a burst of bubbles (the real rig drawn), a giant white flipper sweeps past him (o.sweepAt)
//   phoneBoard   his phone sinking into the deep blue, the screen still lit, bubbles
//   newsTV       the TV news inside the living_v quad: BREAKING + the headline (fitText) + a small photo inset
//   photoBoard   THE GAG: the other boat's photo, full screen: the whale midair over the bow, and HIM flying off the deck (the real rig, phone flying)
// No number on screen (the script's only number is spoken: "three").
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
import { drawPerson } from '../wide/people.js';
const { sin, cos, max, min, PI, abs } = Math;
const WH = '#34466E', WH2 = '#22304F', BELLY = '#E9EEF4';
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

// ---------- the whale (unit length 1000, facing +x, centre 0,0) ----------
export function humpback(g, x, y, L, ang = 0, o = {}) { const u = o.u || 0; g.save(); g.translate(x, y); g.rotate(ang); g.scale((o.flip ? -1 : 1) * L / 1000, L / 1000); g.lineJoin = 'round';
  const pec = o.pec ?? 0.15 * sin(u * 2.2), tailA = o.tail ?? 0.12 * sin(u * 2.6);
  // far flipper (behind the body)
  const flipper = (px, py, a, k) => { g.save(); g.translate(px, py); g.rotate(a); g.beginPath(); g.moveTo(0, -18); g.bezierCurveTo(-90, 10, -230, 70, -330, 150); g.quadraticCurveTo(-345, 168, -322, 166);
    for (let i = 0; i < 5; i++) g.quadraticCurveTo(-260 + i * 52, 120 - i * 22, -240 + i * 52, 104 - i * 22 + 10);   // the knobby leading edge
    g.bezierCurveTo(-40, 60, 10, 30, 22, 14); g.closePath(); g.fillStyle = k ? '#C9D3DE' : '#F4F7FA'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
    g.fillStyle = 'rgba(52,70,110,0.35)'; g.beginPath(); g.ellipse(-150, 80, 60, 14, 0.45, 0, 7); g.fill(); g.restore(); };
  flipper(170, 40, -0.25 - pec, 1);
  // tail stock + fluke
  g.save(); g.translate(-400, -5); g.rotate(tailA); g.beginPath(); g.moveTo(40, -40); g.quadraticCurveTo(-60, -30, -110, -8); g.lineTo(-110, 8); g.quadraticCurveTo(-60, 30, 40, 40); g.closePath(); g.fillStyle = WH; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(-100, 0); g.bezierCurveTo(-140, -40, -200, -120, -250, -150); g.quadraticCurveTo(-200, -60, -175, -8); g.quadraticCurveTo(-200, 60, -250, 150); g.bezierCurveTo(-200, 120, -140, 40, -100, 0); g.closePath(); g.fillStyle = WH2; g.fill(); g.stroke(); g.restore();
  // the body
  const body = () => { g.beginPath(); g.moveTo(480, -6); g.bezierCurveTo(470, -55, 400, -92, 300, -104); g.bezierCurveTo(150, -122, 0, -118, -150, -92); g.lineTo(-180, -108); g.lineTo(-215, -82);
    g.bezierCurveTo(-300, -64, -360, -46, -410, -34); g.lineTo(-410, 34); g.bezierCurveTo(-300, 70, -120, 118, 60, 124); g.bezierCurveTo(250, 128, 380, 96, 440, 50); g.quadraticCurveTo(490, 24, 480, -6); g.closePath(); };
  body(); const gr = g.createLinearGradient(0, -120, 0, 130); gr.addColorStop(0, '#2A3A60'); gr.addColorStop(0.55, '#3E5486'); gr.addColorStop(1, '#5A6E9E'); g.fillStyle = gr; g.fill();
  g.save(); body(); g.clip();
  g.fillStyle = BELLY; g.beginPath(); g.moveTo(470, 30); g.bezierCurveTo(380, 120, 200, 140, -60, 130); g.lineTo(-60, 180); g.lineTo(480, 180); g.closePath(); g.fill();   // the white throat
  g.strokeStyle = 'rgba(52,70,110,0.75)'; g.lineWidth = 6; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(450 - i * 8, 46 + i * 9); g.bezierCurveTo(300, 70 + i * 9, 120, 84 + i * 8, -40, 96 + i * 5); g.stroke(); }   // the grooves
  g.fillStyle = 'rgba(255,255,255,0.16)'; g.beginPath(); g.ellipse(80, -80, 300, 22, -0.03, 0, 7); g.fill();   // a sun sheen on the back
  g.fillStyle = 'rgba(14,24,48,0.55)'; for (let i = 0; i < 12; i++) { g.beginPath(); g.arc(470 - (i % 4) * 32 - (i > 7 ? 18 : 0), -20 - Math.floor(i / 4) * 24 + (i % 2) * 6, 7, 0, 7); g.fill(); }   // head knobs
  g.restore(); body(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(478, 2); g.bezierCurveTo(430, 24, 380, 34, 300, 30); g.stroke();   // the mouth line
  g.fillStyle = INK; g.beginPath(); g.ellipse(300, 6, 13, 10, 0, 0, 7); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(304, 2, 4, 0, 7); g.fill();   // the eye
  flipper(160, 50, 0.1 + pec, 0);   // near flipper
  if (o.wet) { g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 7; g.lineCap = 'round'; for (let i = 0; i < 14; i++) { const x0 = -350 + i * 58, y0 = 60 + 30 * sin(i * 1.7), d = 60 + 120 * fr(u * 1.4 + rnd(i)); g.globalAlpha = 0.8; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + 6, y0 + d); g.stroke(); } g.globalAlpha = 1; }
  g.restore(); }
// a tail fluke rising out of the water (seen from behind): the dark top, white underside marks, water pouring off
export function fluke(g, x, y, s, u, k = 1) { g.save(); g.translate(x, y); g.scale(s, s); const rise = 1 - k;
  g.translate(0, 140 * rise); g.rotate(-0.08 + 0.05 * sin(u * 1.6));
  g.fillStyle = WH; g.lineWidth = 8; g.strokeStyle = INK; g.beginPath(); g.moveTo(-34, 160); g.quadraticCurveTo(-28, 60, -12, 0); g.lineTo(12, 0); g.quadraticCurveTo(28, 60, 34, 160); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(0, 6); g.bezierCurveTo(-60, -10, -170, -40, -250, -20); g.quadraticCurveTo(-210, -90, -120, -86); g.quadraticCurveTo(-40, -80, 0, -40); g.quadraticCurveTo(40, -80, 120, -86); g.quadraticCurveTo(210, -90, 250, -20); g.bezierCurveTo(170, -40, 60, -10, 0, 6); g.closePath();
  g.fillStyle = '#F4F7FA'; g.fill(); g.save(); g.clip(); g.fillStyle = WH2; for (const [a, b, r] of [[-170, -40, 40], [-90, -30, 30], [110, -36, 44], [180, -30, 30], [0, -20, 26]]) { g.beginPath(); g.ellipse(a, b, r, r * 0.6, 0, 0, 7); g.fill(); } g.restore(); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 6; g.lineCap = 'round'; for (let i = 0; i < 9; i++) { const xx = -230 + i * 57, yy = -24 - 30 * sin((i + 0.5) / 9 * PI), d = 40 + 80 * fr(u * 1.8 + rnd(i + 4)); g.beginPath(); g.moveTo(xx, yy + 10); g.lineTo(xx + 3, yy + 10 + d); g.stroke(); }
  g.restore(); foam(g, x, y + 160 * s, 120 * s, u); }
export function spout(g, x, y, s, k) { if (k <= 0 || k >= 1.6) return; g.save(); g.translate(x, y); g.scale(s, s); const a = k < 1 ? ss(k) : 1 - (k - 1) / 0.6; g.globalAlpha = 0.85 * a;
  for (let i = 0; i < 16; i++) { const t = i / 16, h = 260 * ss(min(1, k * 1.4)) * t; g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.arc((i % 2 ? 1 : -1) * 40 * t * (1 + 0.3 * rnd(i)), -h, 26 + 40 * t, 0, 7); g.fill(); } g.restore(); }
export function splash(g, x, y, s, k) { if (k <= 0 || k >= 1) return; g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha = k < 0.7 ? 1 : 1 - (k - 0.7) / 0.3; const h = ss(min(1, k * 2.2));
  g.fillStyle = '#FFFFFF'; g.strokeStyle = '#7FD8F4'; g.lineWidth = 6;
  for (let i = 0; i < 13; i++) { const a = -PI / 2 + (i - 6) * 0.2, len = (160 + 120 * rnd(i)) * h; g.beginPath(); g.moveTo(cos(a - 0.08) * 30, 0); g.quadraticCurveTo(cos(a) * len * 0.6, sin(a) * len * 0.8, cos(a) * len, sin(a) * len); g.quadraticCurveTo(cos(a) * len * 0.6 + 10, sin(a) * len * 0.8 + 10, cos(a + 0.08) * 30, 0); g.fill(); g.stroke(); }
  for (let i = 0; i < 18; i++) { const a = -PI / 2 + (rnd(i + 9) - 0.5) * 2.4, d = (120 + 220 * rnd(i + 2)) * h; g.beginPath(); g.arc(cos(a) * d, sin(a) * d + 120 * k * k, 10 + 10 * rnd(i), 0, 7); g.fill(); }
  g.restore(); }
export function foam(g, x, y, R, u, a = 1) { g.save(); g.globalAlpha = a; g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = max(3, R * 0.06);
  for (let i = 0; i < 3; i++) { const rr2 = R * (0.7 + 0.25 * i + 0.08 * sin(u * 3 + i)); g.beginPath(); g.ellipse(x, y, rr2, rr2 * 0.22, 0, 0, 7); g.stroke(); } g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.ellipse(x, y, R * 0.8, R * 0.16, 0, 0, 7); g.fill(); g.restore(); }
export function drops(g, x, y, w, h, u, n = 30) { g.save(); g.strokeStyle = 'rgba(220,245,255,0.85)'; g.lineWidth = 5; g.lineCap = 'round'; for (let i = 0; i < n; i++) { const xx = x + w * rnd(i), yy = y + h * fr(u * (1.2 + rnd(i + 3)) + rnd(i + 7)); g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx + 2, yy + 26); g.stroke(); } g.restore(); }
// a ship's wheel (8 spokes with handles), r = rim radius px, ang = steer angle (rad)
export function wheel223(g, x, y, r, ang) { g.save(); g.translate(x, y); g.rotate(ang); g.lineCap = 'round';
  for (let i = 0; i < 8; i++) { const a = i * PI / 4; g.strokeStyle = INK; g.lineWidth = r * 0.16; g.beginPath(); g.moveTo(0, 0); g.lineTo(cos(a) * r * 1.28, sin(a) * r * 1.28); g.stroke(); g.strokeStyle = '#B87A3A'; g.lineWidth = r * 0.1; g.stroke(); }
  g.lineWidth = r * 0.22; g.strokeStyle = INK; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); g.lineWidth = r * 0.14; g.strokeStyle = '#C8884A'; g.stroke();
  g.fillStyle = '#E0B040'; g.beginPath(); g.arc(0, 0, r * 0.2, 0, 7); g.fill(); g.lineWidth = r * 0.05; g.strokeStyle = INK; g.stroke(); g.restore(); }
// his phone (screen up, glowing), centre x, y; w = width px
export function phone223(g, x, y, w, ang, u) { g.save(); g.translate(x, y); g.rotate(ang); const h = w * 2;
  g.fillStyle = INK; rr(g, -w / 2 - 6, -h / 2 - 6, w + 12, h + 12, w * 0.18); g.fill(); g.fillStyle = '#1E2330'; rr(g, -w / 2, -h / 2, w, h, w * 0.14); g.fill();
  g.fillStyle = lin(g, 0, -h / 2, 0, h / 2, [[0, '#7FE0FF'], [1, '#2A7AE0']]); rr(g, -w / 2 + w * 0.08, -h / 2 + w * 0.12, w * 0.84, h - w * 0.24, w * 0.08); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.arc(0, h * 0.32, w * 0.12, 0, 7); g.fill(); g.restore(); }
// a code-drawn tour boat in side view (bow to the right), deck at y, length L
function sideBoat(g, x, y, L, u, o = {}) { g.save(); g.translate(x, y); g.scale(L / 1000, L / 1000);
  g.lineWidth = 10; g.strokeStyle = INK; g.fillStyle = o.hull || '#F6F6F0'; g.beginPath(); g.moveTo(-500, -20); g.lineTo(380, -20); g.quadraticCurveTo(470, -10, 520, -70); g.lineTo(460, 120); g.lineTo(-470, 120); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#1E3A8A'; g.fillRect(-470, 30, 940, 20); g.fillStyle = '#E8302A'; g.fillRect(-466, 92, 920, 22);
  g.fillStyle = '#F4F2EA'; rr(g, -380, -230, 300, 210, 10); g.fill(); g.stroke(); g.fillStyle = '#8FD8F8'; for (let i = 0; i < 3; i++) { rr(g, -360 + i * 95, -200, 75, 70, 8); g.fill(); g.lineWidth = 6; g.stroke(); }
  g.fillStyle = '#1E3A8A'; g.fillRect(-395, -248, 330, 22); g.lineWidth = 8; g.strokeStyle = '#DDE4EC'; g.beginPath(); g.moveTo(-60, -90); g.lineTo(470, -90); g.stroke();
  for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(-40 + i * 44, -90); g.lineTo(-40 + i * 44, -20); g.stroke(); }
  g.restore(); }

// ---------- boards ----------
const sky = (g, top = '#1E6AE0', low = '#9AD8FF') => { g.fillStyle = lin(g, 0, 0, 0, 900, [[0, top], [1, low]]); g.fillRect(0, 0, 1080, 1920); };
function sea(g, y0, u, deep = '#0A5AB0') { g.fillStyle = lin(g, 0, y0, 0, 1920, [[0, '#18B4D8'], [1, deep]]); g.fillRect(0, y0, 1080, 1920 - y0);
  g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 4; for (let i = 0; i < 18; i++) { const yy = y0 + 20 + i * i * 4.5, ph = u * 1.4 + i; g.beginPath(); for (let x = -40; x < 1120; x += 40) g.lineTo(x, yy + 5 * sin(x * 0.02 + ph)); g.stroke(); } }
function cloud(g, x, y, s) { g.fillStyle = 'rgba(255,255,255,0.92)'; g.beginPath(); g.ellipse(x, y, 120 * s, 34 * s, 0, 0, 7); g.ellipse(x + 70 * s, y - 22 * s, 80 * s, 36 * s, 0, 0, 7); g.ellipse(x - 60 * s, y - 10 * s, 60 * s, 26 * s, 0, 0, 7); g.fill(); }
function bus(g, x, y, s, ang = 0) { g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s); g.lineWidth = 8; g.strokeStyle = INK;
  g.fillStyle = '#F7B81E'; rr(g, -200, -90, 400, 150, 18); g.fill(); g.stroke(); g.fillStyle = '#1A1A22'; g.fillRect(-200, 4, 400, 12); g.fillRect(-200, 30, 400, 8);
  g.fillStyle = '#9AD8F8'; for (let i = 0; i < 6; i++) { rr(g, -180 + i * 56, -70, 44, 50, 6); g.fill(); g.lineWidth = 5; g.stroke(); }
  g.fillStyle = '#E8302A'; g.beginPath(); g.arc(186, -60, 9, 0, 7); g.fill(); g.fillStyle = INK; for (const xx of [-120, 120]) { g.beginPath(); g.arc(xx, 64, 34, 0, 7); g.fill(); g.fillStyle = '#9AA4B4'; g.beginPath(); g.arc(xx, 64, 14, 0, 7); g.fill(); g.fillStyle = INK; }
  g.restore(); }
// the scale: a giant seesaw balance on a sunny harbor pier; the whale lies on the left pan; three buses drop onto the right pan (busAt), the beam levels
// gulls: n white gulls flapping as they fly (x = the flock's lead, s = size); big near ones read as life over open water
export function gulls(g, x, y, s, u, n = 3) { g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  for (let i = 0; i < n; i++) { const gx = x + i * 170 * s + 30 * sin(u * 2 + i), gy = y + (i % 2 ? 70 : -40) * s + 18 * sin(u * 3 + i * 2), fl = sin(u * 13 + i * 1.7), w = 95 * s, d = 42 * s * fl;
    g.strokeStyle = INK; g.lineWidth = 22 * s; g.beginPath(); g.moveTo(gx - w, gy - d); g.quadraticCurveTo(gx - w * 0.45, gy - d * 1.4 - 22 * s, gx, gy); g.quadraticCurveTo(gx + w * 0.45, gy - d * 1.4 - 22 * s, gx + w, gy - d); g.stroke();
    g.strokeStyle = '#FFFFFF'; g.lineWidth = 13 * s; g.stroke(); g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 4 * s; g.beginPath(); g.ellipse(gx, gy + 4 * s, 26 * s, 11 * s, 0, 0, 7); g.fill(); g.stroke(); }
  g.restore(); }
export function scaleBoard(g, u, o = {}) { const bA = o.busAt ?? 0.6, drop = [0, 1, 2].map((i) => ss((u - bA - i * 0.38) / 0.3)), lev = ss((u - bA - 0.2) / 1.0), tilt = lerp(0.32, 0, lev) + 0.09 * sin(u * 6) * (1 - lev) + 0.06 * sin(u * 8) * lev;
  sky(g, '#2A7AF0', '#BEE8FF'); glow(g, 860, 260, 360, 'rgba(255,240,180,0.95)', 0.8); g.fillStyle = '#FFF4C0'; g.beginPath(); g.arc(860, 260, 64, 0, 7); g.fill(); cloud(g, 200 + 10 * u, 260, 1.2); cloud(g, 620 - 8 * u, 420, 0.8);
  sea(g, 760, u); g.fillStyle = '#3AA060'; g.beginPath(); g.ellipse(160, 770, 260, 40, 0, PI, 0); g.fill(); g.fillStyle = '#2E8A5A'; g.beginPath(); g.ellipse(900, 772, 200, 30, 0, PI, 0); g.fill();
  // the pier: planks + posts
  g.fillStyle = '#B8834E'; g.fillRect(0, 1380, 1080, 540); g.strokeStyle = 'rgba(80,40,10,0.45)'; g.lineWidth = 4; for (let y = 1400; y < 1920; y += 46) { g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); } g.fillStyle = '#7A4A2A'; g.fillRect(0, 1370, 1080, 22);
  // the scale: a red A-frame, the beam pivots
  const PX0 = 540, PY0 = 1020; g.lineWidth = 12; g.strokeStyle = INK; g.fillStyle = '#E8302A'; g.beginPath(); g.moveTo(PX0 - 120, 1400); g.lineTo(PX0, PY0); g.lineTo(PX0 + 120, 1400); g.closePath(); g.fill(); g.stroke();
  g.save(); g.translate(PX0, PY0); g.rotate(-tilt); g.fillStyle = '#F2C230'; rr(g, -400, -22, 800, 44, 14); g.fill(); g.stroke(); g.restore();
  const end = (d) => [PX0 + d * 380 * cos(tilt), PY0 - d * 380 * sin(tilt)];
  for (const d of [-1, 1]) { const [ex, ey] = end(d); g.lineWidth = 6; g.strokeStyle = INK; g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex - 170, ey + 170); g.moveTo(ex, ey); g.lineTo(ex + 170, ey + 170); g.stroke();
    g.fillStyle = '#9AA4B4'; rr(g, ex - 210, ey + 160, 420, 34, 14); g.fill(); g.lineWidth = 8; g.stroke(); }
  const [lx, ly] = end(-1), [rx, ry] = end(1);
  humpback(g, lx + 100, ly + 160 - 0.13 * 430 - 6 - 30 * abs(sin(u * 6)), 430, 0.04 * sin(u * 6), { u, pec: 0.25 * sin(u * 7), tail: 0.3 * sin(u * 8) });
  for (let i = 0; i < 3; i++) { const k = drop[i]; if (k <= 0) continue; bus(g, rx - 15 + (i - 1) * 8, lerp(ry - 900, ry + 100 - i * 92, k), 0.48, (1 - k) * 0.3 * (i % 2 ? 1 : -1)); }
  // labels (fit their tags)
  const tag = (x, y, txt, a) => { g.save(); g.globalAlpha = a; g.translate(x, y); g.fillStyle = INK; rr(g, -190, -46, 380, 92, 22); g.fill(); g.fillStyle = '#FFFFFF'; rr(g, -182, -38, 364, 76, 16); g.fill(); fitText(g, txt, 0, 2, 330, 60, { col: '#120e18' }); g.restore(); };
  gulls(g, 1200 - 520 * u, 520, 1.7, u, 3);
  tag(270, 1560, 'WHALE', ss(u / 0.3)); tag(810, 1560, '3 SCHOOL BUSES', ss((u - bA) / 0.3));
  grain(g, u); vig(g, 0.2); }
// underwater: bright turquoise, light shafts, the hull above, HIM tumbling (the real rig, actor a), the giant white flipper sweeps past (sweepAt)
export function underBoard(g, u, o = {}) { const sw = o.sweepAt ?? 1.0, k = ss((u - sw + 0.6) / 1.4);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#5AE8F0'], [0.5, '#16B0D8'], [1, '#0A70C0']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 6; i++) { g.save(); g.globalAlpha = 0.16; g.fillStyle = '#FFFFFF'; g.beginPath(); const x = 80 + i * 190 + 30 * sin(u + i); g.moveTo(x, 0); g.lineTo(x + 90, 0); g.lineTo(x + 260, 1920); g.lineTo(x + 120, 1920); g.fill(); g.restore(); }
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); for (let x = -20; x < 1120; x += 30) g.lineTo(x, 120 + 10 * sin(x * 0.02 + u * 2)); g.lineTo(1100, 0); g.lineTo(-20, 0); g.fill();
  g.fillStyle = 'rgba(20,40,80,0.55)'; g.beginPath(); g.moveTo(-40, 70); g.lineTo(560, 70); g.quadraticCurveTo(640, 110, 600, 230); g.lineTo(-40, 230); g.fill();   // the boat hull above (shadow)
  // the whale's dark body far below (the deep), then the flipper sweeping right -> left past him
  g.save(); g.globalAlpha = 0.55; humpback(g, lerp(1300, 300, k), 1560, 1300, -0.05, { flip: 1, u, pec: 0.3 }); g.restore();
  // him: the real rig, tumbling + bubbles from his mouth
  const a = o.actor; if (a) { const P = { ...a }; P.x = a.x + 30 * sin(u * 1.3); drawPerson(g, P, u); }
  for (let i = 0; i < 26; i++) { const bx = (a ? a.x : 540) + 140 * (rnd(i) - 0.5) + 30 * sin(u * 3 + i), by = (a ? a.y - 520 : 700) - fr(u * 0.5 + rnd(i + 5)) * 700, r = 8 + 18 * rnd(i + 2);
    g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 4; g.beginPath(); g.arc(bx, by, r, 0, 7); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.arc(bx - r * 0.3, by - r * 0.3, r * 0.3, 0, 7); g.fill(); }
  // the giant flipper (near, white): it sweeps across in front, below his body
  g.save(); g.translate(lerp(1500, -500, k), 1260 + 80 * sin(k * PI)); g.rotate(-0.25 + 0.3 * k); g.scale(-2.2, 2.2); g.lineJoin = 'round';
  g.beginPath(); g.moveTo(0, -18); g.bezierCurveTo(-90, 10, -230, 70, -330, 150); g.quadraticCurveTo(-345, 168, -322, 166); for (let i = 0; i < 5; i++) g.quadraticCurveTo(-260 + i * 52, 120 - i * 22, -240 + i * 52, 104 - i * 22 + 10);
  g.bezierCurveTo(-40, 60, 10, 30, 22, 14); g.closePath(); g.fillStyle = '#F4F7FA'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); g.restore();
  grain(g, u); vig(g, 0.18); }
// the phone sinking into the deep (still lit)
export function phoneBoard(g, u) { g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#22C8E8'], [0.6, '#0E7ACC'], [1, '#0A4AA0']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 5; i++) { g.save(); g.globalAlpha = 0.14; g.fillStyle = '#FFFFFF'; g.beginPath(); const x = 120 + i * 220; g.moveTo(x, 0); g.lineTo(x + 80, 0); g.lineTo(x + 200, 1920); g.lineTo(x + 90, 1920); g.fill(); g.restore(); }
  const y = 700 + 420 * u, x = 540 + 40 * sin(u * 2.4); glow(g, x, y, 260, 'rgba(140,230,255,0.9)', 0.55); phone223(g, x, y, 150, 0.4 * sin(u * 2.1) + 0.2, u);
  for (let i = 0; i < 16; i++) { const bx = x + 120 * (rnd(i) - 0.5), by = y - 160 - fr(u * 0.9 + rnd(i + 3)) * 600, r = 6 + 12 * rnd(i + 1); g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 4; g.beginPath(); g.arc(bx, by, r, 0, 7); g.stroke(); }
  g.fillStyle = 'rgba(240,220,160,0.9)'; g.beginPath(); for (let x2 = -20; x2 < 1120; x2 += 60) g.lineTo(x2, 1840 + 20 * sin(x2 * 0.01)); g.lineTo(1100, 1920); g.lineTo(-20, 1920); g.fill();   // the sandy bottom far below
  grain(g, u); vig(g, 0.2); }
// the TV news inside a quad (screen px corners q = [tl, tr, br, bl]); photo inset fades in at photoAt
export function newsTV(g, q, u, o = {}) { const [A, B, C, D] = q, x0 = min(A[0], D[0]), x1 = max(B[0], C[0]), y0 = min(A[1], B[1]), y1 = max(C[1], D[1]), W = x1 - x0, H = y1 - y0;
  g.save(); g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.lineTo(...C); g.lineTo(...D); g.closePath(); g.clip();
  g.fillStyle = lin(g, x0, y0, x1, y1, [[0, '#1E3AA8'], [1, '#3A1E8A']]); g.fillRect(x0, y0, W, H);
  for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(255,255,255,0.06)'; g.fillRect(x0 + i * W / 6, y0, W / 12, H); }
  // the anchor desk + a simple anchor silhouette with a face
  const ax = x0 + W * 0.25, ay = y0 + H * 0.55, s = H / 400; g.fillStyle = '#2A2E5A'; g.beginPath(); g.ellipse(ax, ay + 80 * s, 90 * s, 70 * s, 0, PI, 0); g.fill();
  g.fillStyle = '#B97C55'; g.beginPath(); g.arc(ax, ay - 20 * s, 42 * s, 0, 7); g.fill(); g.fillStyle = '#1A1412'; g.beginPath(); g.arc(ax, ay - 36 * s, 44 * s, PI, 0); g.fill();
  g.fillStyle = '#C8D0E0'; g.fillRect(x0, ay + 70 * s, W * 0.55, H);
  // the photo inset (the whale over a boat), slides in
  const pk = ss((u - (o.photoAt ?? 0.2)) / 0.4); if (pk > 0) { const px = lerp(x1 + 20, x0 + W * 0.52, pk), py = y0 + H * 0.12, pw = W * 0.42, ph = H * 0.5; g.fillStyle = '#FFFFFF'; g.fillRect(px - 6, py - 6, pw + 12, ph + 12);
    g.save(); g.beginPath(); g.rect(px, py, pw, ph); g.clip(); g.fillStyle = lin(g, 0, py, 0, py + ph, [[0, '#4AA8F8'], [1, '#9AD8FF']]); g.fillRect(px, py, pw, ph); g.fillStyle = '#0C86D0'; g.fillRect(px, py + ph * 0.66, pw, ph); sideBoat(g, px + pw * 0.45, py + ph * 0.72, pw * 0.55, u); humpback(g, px + pw * 0.62, py + ph * 0.35, pw * 0.7, -0.5, { u }); g.restore(); }
  // BREAKING + the headline bar (fitText)
  g.fillStyle = '#E8302A'; g.fillRect(x0, y1 - H * 0.3, W * 0.3, H * 0.12); fitText(g, 'BREAKING', x0 + W * 0.15, y1 - H * 0.24, W * 0.26, H * 0.09, { col: '#FFFFFF' });
  g.fillStyle = '#FFFFFF'; g.fillRect(x0, y1 - H * 0.18, W, H * 0.18); fitText(g, 'WHALE LANDS ON TOUR BOAT', x0 + W * 0.5, y1 - H * 0.09, W * 0.9, H * 0.13, { col: '#120e18' });
  g.restore(); }
// THE GAG: the other boat's photo, full screen: the whale midair over the bow, HIM flying off the deck (actor a), his phone flying away
export function photoBoard(g, u, o = {}) { const k = ss(u / 0.3);
  g.fillStyle = '#F4F0E6'; g.fillRect(0, 0, 1080, 1920);   // the photo paper border
  const X0 = 40, Y0 = 200, W = 1000, H = 1520; g.save(); g.beginPath(); g.rect(X0, Y0, W, H); g.clip();
  g.fillStyle = lin(g, 0, Y0, 0, Y0 + 900, [[0, '#2A7AF0'], [1, '#BEE8FF']]); g.fillRect(X0, Y0, W, H); glow(g, 860, 360, 300, 'rgba(255,240,180,0.9)', 0.7); cloud(g, 260, 420, 1.1); cloud(g, 820, 560, 0.7);
  sea(g, 1150, u * 0.2);
  sideBoat(g, 520, 1240, 900, u);
  splash(g, 900, 1170, 1.6, 0.35);
  humpback(g, 690, 640, 900, -0.5, { u: 0.3, pec: 0.35, wet: 1 });
  const a = o.actor; if (a) drawPerson(g, a, o.at ?? 0.4);
  phone223(g, 200, 640, 70, 1.2, u);
  g.restore(); g.lineWidth = 6; g.strokeStyle = 'rgba(0,0,0,0.25)'; g.strokeRect(X0, Y0, W, H);
  g.fillStyle = 'rgba(255,255,255,0.12)'; g.beginPath(); g.moveTo(X0, Y0); g.lineTo(X0 + 400, Y0); g.lineTo(X0, Y0 + 700); g.fill();   // a gloss sheen
  grain(g, u); vig(g, 0.15); }
