// kit/lib/boards296.js (W6w 12-20): s296 "What If You Iced Your Ankle Too Long" boards + zoom-ring art + the held peas bag. Boards 1080x1920, u = s since the board started.
// Cartoon level: no blood, no gore, NO faces on objects. Soft motion only (no flashing).
// Facts (v3\s296-iced-his-ankle\facts.md): ice straight on bare skin for a long time freezes the skin (frostnip / frostbite): numb, blisters, a doctor wraps it.
//   ankleBoard(o.mode): 'bag' (the peas bag lands on bare skin, frost creeps) | 'clock' (asleep, bag still on, a clock sweeps 3 turns) | 'numb' (a poke, no feeling) | 'blister' (pale bubbles where the bag was)
//   ring art: ringAnkle (the ankle with the bag), ringPunch (bag = bowl of peas); held prop peas296
import { INK, cl, ss, lerp, grain, vig, rad, lin, shade, rnd } from './boards.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI, abs, hypot } = Math;
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const bgf = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1350, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };
const BAG = '#9FD6F2', PEA = '#4FBF4A', PEA2 = '#7ED957';

// the frozen-peas bag, centred on (0,0), w x h in the caller's units, a crimped top and bottom, a pea picture on the front (no faces)
export function bagArt(g, w, h, lw = 0.07) { const L = Math.min(w, h) * lw; g.save(); g.lineJoin = 'round'; g.lineCap = 'round'; g.lineWidth = L; g.strokeStyle = INK;
  const x0 = -w / 2, x1 = w / 2, y0 = -h / 2, y1 = h / 2, c = h * 0.07;
  g.beginPath(); g.moveTo(x0, y0 + c); for (let i = 0; i < 10; i++) { g.lineTo(x0 + (i + 0.5) * w / 10, y0); g.lineTo(x0 + (i + 1) * w / 10, y0 + c); }
  g.lineTo(x1, y1 - c); for (let i = 9; i >= 0; i--) { g.lineTo(x0 + (i + 0.5) * w / 10, y1); g.lineTo(x0 + i * w / 10, y1 - c); } g.closePath(); g.fillStyle = BAG; g.fill(); g.stroke();
  g.fillStyle = '#F4FAFF'; g.fillRect(x0 + w * 0.08, y0 + h * 0.2, w * 0.84, h * 0.6);
  for (let i = 0; i < 9; i++) { const px = x0 + w * (0.2 + 0.2 * (i % 4) + 0.1 * ((i >> 2) % 2)), py = y0 + h * (0.34 + 0.15 * (i >> 2)); g.beginPath(); g.arc(px, py, h * 0.065, 0, 7); g.fillStyle = i % 2 ? PEA : PEA2; g.fill(); g.lineWidth = L * 0.55; g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(x0 + w * 0.12, y0 + h * 0.1, w * 0.1, h * 0.8); g.restore(); }
addProp('peas296', 12, 'h', { rot: -PI / 2, use: [0, 0], band: 0, draw(g) { g.rotate(-PI / 2); bagArt(g, 7, 10, 0.06); } });

// the ankle lying sideways (foot to the right), centre (cx, cy), scale S (1 = 1100 px long). o: bagK 0..1 (drops onto the ankle), bagOff, frost 0..1, tint 0..1 (blue-grey numb), bub 0..1 (blisters), patch 0..1 (red-purple freeze patch), skin
export function drawAnkle(g, cx, cy, S, o = {}, t = 0) { const sk = o.skin || '#8A5A3A'; g.save(); g.translate(cx, cy); g.scale(S, S); g.lineJoin = 'round'; g.lineCap = 'round';
  const shapes = [() => { g.beginPath(); g.moveTo(-480, -135); g.lineTo(-60, -92); g.lineTo(-60, 92); g.lineTo(-480, 135); g.quadraticCurveTo(-600, 135, -600, 0); g.quadraticCurveTo(-600, -135, -480, -135); g.closePath(); },
    () => ell(g, -60, 0, 100, 100),
    () => { g.save(); g.translate(-60, 0); g.rotate(-1.1); g.translate(60, 0); g.beginPath(); g.moveTo(-120, -80); g.quadraticCurveTo(-215, -20, -205, 70); g.quadraticCurveTo(-200, 140, -120, 140); g.lineTo(250, 140); g.quadraticCurveTo(375, 138, 372, 70); g.quadraticCurveTo(368, 30, 300, 20); g.quadraticCurveTo(150, 0, 20, -70); g.closePath(); g.restore(); }];
  for (const sh of shapes) { sh(); g.fillStyle = INK; g.fill(); g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); }
  for (const sh of shapes) { sh(); g.fillStyle = sk; g.fill(); }
  g.strokeStyle = shade ? shade(sk, -0.3) : 'rgba(0,0,0,0.3)'; g.lineWidth = 7; g.save(); g.translate(-60, 0); g.rotate(-1.1); g.translate(60, 0); for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(300 + i * 18, 78 + i * 6); g.lineTo(330 + i * 12, 112 + i * 5); g.stroke(); } g.restore();   // toe lines
  g.fillStyle = 'rgba(255,255,255,0.14)'; ell(g, -300, -50, 190, 34, 0); g.fill();   // a soft shine on the calf
  const pk = o.patch || 0; if (pk > 0) { g.save(); g.globalAlpha = 0.55 * pk; g.fillStyle = '#B2506E'; rr(g, -230, -100, 330, 220, 60); g.fill(); g.restore(); }
  const tn = o.tint || 0; if (tn > 0) { g.save(); g.globalAlpha = 0.5 * tn; g.fillStyle = '#9FB4D8'; ell(g, -60, 0, 135, 135); g.fill(); ell(g, 70, -124, 190, 70, -1.1); g.fill(); g.restore(); }
  const fr = o.frost || 0; if (fr > 0) { g.save(); g.strokeStyle = 'rgba(235,248,255,0.92)'; g.lineWidth = 7;
    for (let i = 0; i < 16; i++) { const a = i * 2.399, d = (50 + 150 * fr) * (0.45 + 0.55 * ((i * 37 % 10) / 10)), x = -60 + cos(a) * d, y = sin(a) * d * 0.8, L = 22 + 16 * (i % 3);
      for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(x - cos(k * 1.047) * L, y - sin(k * 1.047) * L); g.lineTo(x + cos(k * 1.047) * L, y + sin(k * 1.047) * L); g.stroke(); } }
    g.globalAlpha = 0.28 * fr; g.fillStyle = '#DDF0FF'; ell(g, -60, 0, 60 + 120 * fr, 60 + 100 * fr); g.fill(); g.restore(); }
  const bb = o.bub || 0; if (bb > 0) { for (let i = 0; i < 6; i++) { const bx = -170 + 60 * (i % 3) + 18 * (i >> 2), by = -40 + 62 * (i >> 1) % 124 - 30, R = (30 + 14 * ((i * 5) % 3)) * bb;
      ell(g, bx, by, R, R * 0.9); g.fillStyle = 'rgba(255,236,180,0.85)'; g.fill(); g.lineWidth = 6; g.strokeStyle = 'rgba(150,70,70,0.9)'; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.8)'; ell(g, bx - R * 0.3, by - R * 0.35, R * 0.28, R * 0.18); g.fill(); } }
  const bk = o.bagK ?? 0; if (bk > 0) { g.save(); g.translate(-60, -60 - (1 - bk) * 560); g.rotate(-0.07); g.globalAlpha = min(1, bk * 2); bagArt(g, 470, 260, 0.05); g.restore(); }
  g.restore(); }

// ---------- boards ----------
export function ankleBoard(g, u, o = {}) { const sk = o.skin || '#8A5A3A', m = o.mode || 'bag';
  if (m === 'bag') { bgf(g, '#5BA6E0', '#1E3A7A', 540, 800); drawAnkle(g, 560, 1000, 0.95, { skin: sk, bagK: ss(u / 0.45), frost: ss((u - 0.45) / 1.6) }, u); }
  if (m === 'clock') { bgf(g, '#2E3A7A', '#0E1030', 540, 800); drawAnkle(g, 560, 1250, 0.95, { skin: sk, bagK: 1, frost: 1 }, u);
    const R = 190, cx = 540, cy = 480; g.fillStyle = INK; g.beginPath(); g.arc(cx, cy, R + 14, 0, 7); g.fill(); g.fillStyle = '#F4F6FA'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
    g.strokeStyle = INK; g.lineWidth = 10; g.lineCap = 'round'; for (let i = 0; i < 12; i++) { const a = i * PI / 6; g.beginPath(); g.moveTo(cx + cos(a) * (R - 30), cy + sin(a) * (R - 30)); g.lineTo(cx + cos(a) * (R - 8), cy + sin(a) * (R - 8)); g.stroke(); }
    const a = -PI / 2 + ss(u / 1.4) * 3 * 2 * PI * 0.5; g.lineWidth = 18; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + cos(a) * (R - 55), cy + sin(a) * (R - 55)); g.stroke(); g.lineWidth = 12; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + cos(a * 12) * (R - 30), cy + sin(a * 12) * (R - 30)); g.stroke();
    g.fillStyle = '#CFE6FF'; g.font = '900 120px Arial Black, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 0; i < 3; i++) { g.globalAlpha = 0.35 + 0.5 * ((u * 1.3 + i * 0.33) % 1); g.fillText('z', 800 + i * 70, 760 - ((u * 1.3 + i * 0.33) % 1) * 90 - i * 70); } g.globalAlpha = 1; }
  if (m === 'numb') { bgf(g, '#4A5E8A', '#161A30', 540, 800); drawAnkle(g, 540, 1150, 0.95, { skin: sk, frost: 0.7, tint: ss(u / 0.6), patch: 0.4 }, u);
    // a hand (blue sleeve) pokes the ankle: nothing happens (grey feeling meter drains to zero)
    const k = ss(u / 0.3), tipY = lerp(560, 1000, k) + 22 * max(0, sin(u * 9)) * (u > 0.35 ? 1 : 0), fx = 470; g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
    g.fillStyle = INK; rr(g, fx - 92, 120, 184, 330, 44); g.fill(); g.fillStyle = o.sleeve || '#3FA8E8'; rr(g, fx - 80, 108, 160, 330, 38); g.fill();
    g.fillStyle = INK; ell(g, fx, 480, 98, 110); g.fill(); g.fillStyle = sk; ell(g, fx, 480, 84, 96); g.fill();
    g.strokeStyle = INK; g.lineWidth = 78; g.beginPath(); g.moveTo(fx, 520); g.lineTo(fx, tipY); g.stroke(); g.strokeStyle = sk; g.lineWidth = 62; g.beginPath(); g.moveTo(fx, 520); g.lineTo(fx, tipY); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.45)'; ell(g, fx, tipY - 6, 20, 14); g.fill(); g.restore();
    const mw = 560, mx = 260, my = 1640; g.fillStyle = INK; rr(g, mx - 12, my - 12, mw + 24, 60, 30); g.fill(); g.fillStyle = '#2A2F48'; rr(g, mx, my, mw, 36, 18); g.fill(); const fill = lerp(1, 0.04, ss(u / 0.55)); g.fillStyle = '#4CD08A'; rr(g, mx, my, max(26, mw * fill), 36, 18); g.fill();
    g.strokeStyle = '#E8473B'; g.lineWidth = 22; g.lineCap = 'round'; if (u > 0.55) { const a = ss((u - 0.55) / 0.2); g.globalAlpha = a; g.beginPath(); g.moveTo(880, 1625); g.lineTo(940, 1685); g.moveTo(940, 1625); g.lineTo(880, 1685); g.stroke(); g.globalAlpha = 1; } }
  if (m === 'blister') { bgf(g, '#7A3A7A', '#2A1040', 540, 800); drawAnkle(g, 540, 1000, 0.95, { skin: sk, patch: 1, bub: ss(u / 0.7) + 0.4 * ss((u - 1.0) / 0.5) + 0.04 * sin(u * 8), frost: 0.2 }, u);
    for (let i = 0; i < 2; i++) { const a = ss((u - 1.0 - 0.18 * i) / 0.5); if (a > 0 && a < 1) { g.strokeStyle = `rgba(255,220,160,${0.5 * (1 - a)})`; g.lineWidth = 10; g.beginPath(); g.arc(520, 940, 120 + a * 260, 0, 7); g.stroke(); } } }
  vig(g, 0.34, 540, 1000); grain(g, u); }

// ---------- zoom-ring art (r = ring radius) ----------
export function ringAnkle(g, r, t) { g.fillStyle = '#5BA6E0'; g.fillRect(-r, -r, 2 * r, 2 * r); drawAnkle(g, 0.12 * r, 0.1 * r, r / 640, { skin: '#8A5A3A', bagK: 1, frost: ss(t * 0.8) }, t); }
export function ringPunch(g, r, t, m = 1) { g.fillStyle = '#FFE9B8'; g.fillRect(-r, -r, 2 * r, 2 * r);
  g.save(); g.translate(-0.5 * r, -0.05 * r); g.rotate(-0.18); bagArt(g, 0.62 * r, 0.9 * r, 0.06); g.restore();
  g.strokeStyle = INK; g.lineWidth = 0.07 * r; g.lineCap = 'round'; g.beginPath(); g.moveTo(-0.08 * r, -0.12 * r); g.lineTo(0.2 * r, -0.12 * r); g.moveTo(-0.08 * r, 0.08 * r); g.lineTo(0.2 * r, 0.08 * r); g.stroke();
  const bx = 0.55 * r, by = 0.2 * r; g.fillStyle = INK; g.beginPath(); g.arc(bx, by, 0.4 * r, 0, PI); g.fill(); g.fillStyle = '#F4F6FA'; g.beginPath(); g.arc(bx, by, 0.35 * r, 0, PI); g.fill();
  for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(bx + (-0.26 + 0.13 * (i % 5)) * r, by - 0.02 * r - 0.08 * r * (i >> 2) + 0.03 * r * (i % 2), 0.075 * r, 0, 7); g.fillStyle = i % 2 ? PEA : PEA2; g.fill(); g.lineWidth = 0.02 * r; g.strokeStyle = INK; g.stroke(); }
  g.strokeStyle = 'rgba(120,120,140,0.7)'; g.lineWidth = 0.05 * r; for (let i = 0; i < 3; i++) { g.beginPath(); const x0 = bx + (-0.2 + 0.2 * i) * r, ph = (t * 1.4 + i * 0.3) % 1; g.moveTo(x0, by - 0.2 * r - ph * 0.2 * r); g.bezierCurveTo(x0 + 0.08 * r, by - 0.3 * r - ph * 0.2 * r, x0 - 0.08 * r, by - 0.4 * r - ph * 0.2 * r, x0, by - 0.5 * r - ph * 0.2 * r); g.stroke(); } }

// ---------- overlays (plate px) ----------
// a bowl of hot green peas with steam (centre x, y = rim line, width W), a = fade
export function bowlPeas(g, cx, cy, W, t = 0, a = 1) { g.save(); g.globalAlpha *= a; g.translate(cx, cy); g.lineJoin = 'round'; const H = W * 0.36;
  g.fillStyle = 'rgba(0,0,0,0.22)'; ell(g, 0, H * 0.85, W * 0.5, H * 0.2); g.fill();
  g.beginPath(); g.moveTo(-W / 2, 0); g.bezierCurveTo(-W / 2, H * 1.0, -W * 0.3, H * 1.05, 0, H * 1.05); g.bezierCurveTo(W * 0.3, H * 1.05, W / 2, H * 1.0, W / 2, 0); g.closePath(); g.fillStyle = '#F4F6FA'; g.fill(); g.lineWidth = W * 0.025; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#E8473B'; g.fillRect(-W * 0.44, H * 0.14, W * 0.88, H * 0.1);
  for (let i = 0; i < 16; i++) { const px = (-0.4 + 0.8 * ((i * 7) % 16) / 15) * W * 0.5 * 2 * 0.5 * 1, py = -H * 0.12 * (1 - abs(px) / (W * 0.4)) - H * 0.1 * ((i * 5) % 3) / 2; g.beginPath(); g.arc(px, py - H * 0.02, W * 0.045, 0, 7); g.fillStyle = i % 2 ? PEA : PEA2; g.fill(); g.lineWidth = W * 0.012; g.strokeStyle = INK; g.stroke(); }
  g.strokeStyle = 'rgba(230,236,244,0.85)'; g.lineWidth = W * 0.03; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const ph = (t * 1.2 + i * 0.33) % 1, x0 = (-0.2 + 0.2 * i) * W; g.globalAlpha *= 1 - 0.7 * ph; g.beginPath(); g.moveTo(x0, -H * 0.3 - ph * H * 0.5); g.bezierCurveTo(x0 + W * 0.05, -H * 0.5 - ph * H * 0.5, x0 - W * 0.05, -H * 0.7 - ph * H * 0.5, x0, -H * 0.9 - ph * H * 0.5); g.stroke(); g.globalAlpha = a; }
  g.restore(); }
// a wrapped ankle (an elastic bandage): centre x, y, head radius r, k 0..1
export function wrapAnkle(g, x, y, r, k = 1) { if (k <= 0) return; g.save(); g.globalAlpha = k; const w = 0.62 * r, h = 0.46 * r; rr(g, x - w / 2, y - h / 2, w, h, 0.1 * r); g.fillStyle = '#F2EBDD'; g.fill(); g.lineWidth = 0.05 * r; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(170,150,120,0.8)'; g.lineWidth = 0.03 * r; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(x - w / 2 + 0.02 * r, y - h / 2 + i * h / 4 + 0.05 * r); g.lineTo(x + w / 2 - 0.02 * r, y - h / 2 + i * h / 4 - 0.05 * r); g.stroke(); } g.restore(); }
