// kit/lib/boards324.js (W8b 12-20): s324 "What If You Texted While Driving". Boards 1080x1920, u = seconds since the board started.
// Cartoon level: no blood, no gore, NO faces on objects, no flashing. Facts (v3\s324-texted-while-driving\facts.md): NHTSA, texting takes the eyes off the road ~5 s; at highway speed that is a football field.
//   phoneBoard  a big phone on the left (a typing message) + a road strip where the car keeps going and a stopped car waits; a counter 1..5 (o.t0 = first count)
//   fieldBoard  a football field seen from above; a car sweeps across it in 5 s; "FIVE SECONDS" / "ONE FOOTBALL FIELD"
//   rearFx      the back of a stopped car rushing at the windshield (car_v POV), burst = the cartoon crash star
//   rings: ringArm (arm X-ray, a crack), ringPhone (phone, not a scratch), ringMsg (the text: Drive safe!)
import { INK, cl, ss, lerp, grain, vig, rad, lin, rnd } from './boards.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const bgf = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1350, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };

// ---------- a top-down car (nose up) centred at 0,0, length 2*L ----------
function carTop(g, L, col = '#2A6FD8') {
  const W = L * 0.5; g.lineJoin = 'round';
  g.fillStyle = INK; rr(g, -W - 8, -L - 8, 2 * W + 16, 2 * L + 16, W * 0.5); g.fill(); g.fillStyle = col; rr(g, -W, -L, 2 * W, 2 * L, W * 0.45); g.fill();
  g.fillStyle = INK; rr(g, -W * 0.78 - 5, -L * 0.42 - 5, W * 1.56 + 10, L * 0.7 + 10, W * 0.3); g.fill(); g.fillStyle = '#8FC6F0'; rr(g, -W * 0.78, -L * 0.42, W * 1.56, L * 0.7, W * 0.28); g.fill();
  g.fillStyle = col; rr(g, -W * 0.7, -L * 0.22, W * 1.4, L * 0.32, W * 0.2); g.fill();      // the roof
  g.fillStyle = '#FFF2B0'; for (const s of [-1, 1]) { rr(g, s * W * 0.62 - W * 0.17, -L + L * 0.05, W * 0.34, L * 0.07, 6); g.fill(); }
}

// ---------- 1. phoneBoard (line 4): the phone, the counter, the road ----------
export function phoneBoard(g, u, o = {}) {
  const t0 = o.t0 ?? 0.35, step = o.step ?? 0.6, n = cl((u - t0) / step), cnt = min(5, 1 + Math.floor(max(0, (u - t0) / step)));
  bgf(g, '#2A3F78', '#0C1430', 540, 700);
  // the phone
  const px = 150, py = 220, pw = 460, ph = 900; g.save(); g.lineJoin = 'round';
  g.fillStyle = 'rgba(0,0,0,0.35)'; rr(g, px + 14, py + 20, pw, ph, 64); g.fill();
  g.fillStyle = INK; rr(g, px - 12, py - 12, pw + 24, ph + 24, 70); g.fill(); g.fillStyle = '#0F1A38'; rr(g, px, py, pw, ph, 58); g.fill();
  g.fillStyle = '#EAF2FF'; rr(g, px + 28, py + 70, pw - 56, ph - 140, 26); g.fill();
  // a chat: grey bubbles in, a blue message being typed
  const bub = (y, w, col, right) => { g.fillStyle = col; rr(g, right ? px + pw - 60 - w : px + 52, y, w, 82, 36); g.fill(); };
  bub(py + 120, 250, '#C8D2E8', false); bub(py + 236, 300, '#C8D2E8', false); bub(py + 352, 220, '#2A6FD8', true);
  const dots = (Math.floor(u * 4) % 3) + 1; g.fillStyle = '#2A6FD8'; rr(g, px + 52, py + ph - 330, 200, 86, 38); g.fill(); g.fillStyle = '#EAF2FF'; for (let i = 0; i < 3; i++) { g.globalAlpha = i < dots ? 1 : 0.35; g.beginPath(); g.arc(px + 96 + i * 50, py + ph - 287, 11, 0, 7); g.fill(); } g.globalAlpha = 1;
  g.fillStyle = '#C8D2E8'; rr(g, px + 52, py + ph - 210, pw - 104, 70, 30); g.fill(); g.restore();
  // a soft glow around the phone: the eyes are stuck on it
  g.save(); g.globalAlpha = 0.25 + 0.1 * sin(u * 4); g.fillStyle = rad(g, px + pw / 2, py + ph / 2, 200, 640, [[0, 'rgba(120,180,255,0.55)'], [1, 'rgba(120,180,255,0)']]); g.fillRect(0, 0, 1080, 1920); g.restore();
  // the counter on the right: big number + ring filling in five steps
  const cx = 800, cy = 560; g.save(); g.lineCap = 'round'; g.lineWidth = 34; g.strokeStyle = 'rgba(255,255,255,0.2)'; g.beginPath(); g.arc(cx, cy, 150, 0, 7); g.stroke();
  g.strokeStyle = cnt >= 5 ? '#FF6A4A' : '#FFD23A'; g.beginPath(); g.arc(cx, cy, 150, -PI / 2, -PI / 2 + 2 * PI * min(1, n / 5 * 1.0)); g.stroke(); g.restore();
  g.save(); g.translate(cx, cy + 6); const pop = 1 + 0.15 * (1 - ss((u - t0 - (cnt - 1) * step) / 0.2)); g.scale(pop, pop); fitText(g, String(cnt), 0, 0, 170, 190, { col: cnt >= 5 ? '#FF6A4A' : '#FFFFFF', stroke: [INK, 10] }); g.restore();
  fitText(g, 'SECONDS', cx, cy + 250, 330, 70, { col: '#FFFFFF', stroke: [INK, 8] });
  // the road: the car keeps going, a stopped car waits ahead
  const ry = 1220; g.fillStyle = INK; g.fillRect(0, ry - 8, 1080, 520); g.fillStyle = '#3B4258'; g.fillRect(0, ry, 1080, 504);
  g.fillStyle = '#F2C230'; for (let i = 0; i < 12; i++) g.fillRect(((i * 120 - u * 260) % 1320 + 1320) % 1320 - 120, ry + 244, 70, 12);
  const sc = 1, car = (x, y, col, front) => { g.save(); g.translate(x, y); g.lineJoin = 'round'; g.fillStyle = INK; rr(g, -150, -70, 300, 140, 50); g.fill(); g.fillStyle = col; rr(g, -142, -62, 284, 124, 44); g.fill();
    g.fillStyle = INK; rr(g, -78, -112, 170, 90, 34); g.fill(); g.fillStyle = '#8FC6F0'; rr(g, -70, -104, 154, 74, 28); g.fill(); g.fillStyle = '#FFF2B0'; rr(g, front ? 118 : -142, -34, 26, 24, 8); g.fill();
    for (const wx of [-86, 86]) { g.fillStyle = INK; ell(g, wx, 66, 38, 38); g.fill(); g.fillStyle = '#C9D2DC'; ell(g, wx, 66, 14, 14); g.fill(); } g.restore(); };
  const gx = lerp(170, 640, ss(u / 3.0)); car(gx, ry + 260, '#2A6FD8', true); car(930, ry + 260, '#E8503A', false);
  g.fillStyle = '#E8473B'; rr(g, 782, ry + 236, 26, 24, 8); g.fill();
  fitText(g, 'EYES OFF THE ROAD', 540, 110, 900, 130, { col: '#FFFFFF', stroke: [INK, 10] });
  vig(g, 0.3, 520, 1300); grain(g, u);
}

// ---------- 2. fieldBoard (line 7): a football field from above; the car sweeps the whole length ----------
export function fieldBoard(g, u, o = {}) {
  bgf(g, '#3A8A4A', '#1B4A2C', 540, 900);
  const fx = 190, fw = 700, fy0 = 300, fy1 = 1620, fh = fy1 - fy0;
  g.save(); g.fillStyle = INK; rr(g, fx - 12, fy0 - 12, fw + 24, fh + 24, 20); g.fill();
  for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? '#3FA05A' : '#379650'; g.fillRect(fx, fy0 + (i * fh) / 10, fw, fh / 10 + 1); }
  g.fillStyle = '#2A6FD8'; g.fillRect(fx, fy0, fw, 120); g.fillStyle = '#E8503A'; g.fillRect(fx, fy1 - 120, fw, 120);                  // end zones
  g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 8; for (let i = 0; i <= 10; i++) { const y = fy0 + 120 + (i * (fh - 240)) / 10; g.beginPath(); g.moveTo(fx, y); g.lineTo(fx + fw, y); g.stroke(); }
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 10; g.strokeRect(fx, fy0, fw, fh); g.restore();
  // the car drives the whole length in five seconds (bottom -> top)
  const k = ss((u - 0.35) / 2.4), cy = lerp(fy1 - 40, fy0 + 60, k); g.save(); g.translate(540, cy); carTop(g, 130, '#F2C230'); g.restore();
  g.save(); g.setLineDash([26, 22]); g.strokeStyle = '#FFFFFF'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(540, fy1 - 40); g.lineTo(540, cy + 170); g.stroke(); g.restore();
  const wob = 1 + 0.04 * sin(u * 6); g.save(); g.translate(540, 190); g.scale(wob, wob); fitText(g, 'FIVE SECONDS', 0, 0, 900, 130, { col: '#FFFFFF', stroke: [INK, 10] }); g.restore();
  const k2 = ss((u - 2.6) / 0.35); if (k2 > 0) { g.save(); g.globalAlpha = k2; fitText(g, 'ONE FOOTBALL FIELD', 540, 1760, 960, 120, { col: '#FFD23A', stroke: [INK, 10] }); g.restore(); }
  vig(g, 0.28, 520, 1300); grain(g, u);
}

// ---------- overlays ----------
// the back of a stopped car rushing at the windshield (car_v). cx, cy = windshield centre, s = size at k = 1, k 0..1 far .. in your face
export function rearFx(g, cx, cy, s, k) {
  if (k <= 0) return; const z = 0.1 + 1.0 * k * k; g.save(); g.translate(cx, cy); g.scale(z * s, z * s); g.lineJoin = 'round';
  g.fillStyle = 'rgba(0,0,0,0.3)'; ell(g, 0, 260, 360, 36); g.fill();
  g.fillStyle = INK; rr(g, -366, -150, 732, 400, 70); g.fill(); g.fillStyle = '#E8503A'; rr(g, -350, -134, 700, 368, 60); g.fill();                  // the body
  g.fillStyle = INK; rr(g, -250, -300, 500, 200, 60); g.fill(); g.fillStyle = '#E8503A'; rr(g, -238, -288, 476, 188, 52); g.fill();                  // the cabin
  g.fillStyle = INK; rr(g, -200, -262, 400, 142, 36); g.fill(); g.fillStyle = '#8FC6F0'; rr(g, -188, -250, 376, 118, 28); g.fill(); g.fillStyle = 'rgba(255,255,255,0.4)'; rr(g, -170, -240, 120, 50, 14); g.fill();   // the rear window
  for (const sg of [-1, 1]) { g.fillStyle = INK; rr(g, sg * 250 - 70, -100, 140, 70, 18); g.fill(); g.fillStyle = '#FF3A2A'; rr(g, sg * 250 - 62, -92, 124, 54, 14); g.fill(); g.fillStyle = 'rgba(255,255,255,0.45)'; rr(g, sg * 250 - 50, -86, 50, 16, 8); g.fill(); }   // the brake lights, on
  g.fillStyle = INK; rr(g, -78, 20, 156, 70, 10); g.fill(); g.fillStyle = '#F4F4EE'; rr(g, -70, 28, 140, 54, 8); g.fill();                              // the plate (blank)
  g.fillStyle = INK; rr(g, -380, 150, 760, 70, 30); g.fill(); g.fillStyle = '#9AA3B0'; rr(g, -368, 158, 736, 54, 24); g.fill();                         // the bumper
  for (const sg of [-1, 1]) { g.fillStyle = INK; ell(g, sg * 250, 250, 60, 50); g.fill(); }
  g.restore();
}
// the cartoon crash star (no gore): a spiky burst, grows then hangs, k 0..1
export function burst(g, cx, cy, s, k) {
  if (k <= 0) return; const z = (0.25 + 0.9 * ss(k / 0.5)) * s, n = 11; g.save(); g.translate(cx, cy); g.rotate(0.15); g.lineJoin = 'round';
  for (const [col, sc, lw] of [[INK, 1.08, 0], ['#FF8A2A', 1, 0], ['#FFD23A', 0.7, 0]]) { g.beginPath(); for (let i = 0; i < 2 * n; i++) { const a = (i * PI) / n, r = z * sc * (i % 2 ? 0.55 : 1) * (0.9 + 0.1 * rnd(i)); g.lineTo(r * cos(a), r * sin(a)); } g.closePath(); g.fillStyle = col; g.fill(); if (!lw && col === INK) { g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); } }
  g.restore();
}

// ---------- zoom-ring art (r = ring radius) ----------
export function ringArm(g, r, t) {
  g.fillStyle = '#0E2A4A'; g.fillRect(-r, -r, 2 * r, 2 * r); const k = r / 150, grow = ss((t - 0.25) / 0.45);
  g.save(); g.lineCap = 'round'; g.strokeStyle = '#EAF4FF'; g.fillStyle = '#EAF4FF';
  g.lineWidth = 30 * k; g.beginPath(); g.moveTo(-110 * k, -20 * k); g.lineTo(100 * k, 20 * k); g.stroke();       // the long forearm bone
  g.lineWidth = 18 * k; g.beginPath(); g.moveTo(-100 * k, 30 * k); g.lineTo(100 * k, 62 * k); g.stroke();      // the thinner one
  for (const s of [-1, 1]) { g.beginPath(); g.arc(s * 118 * k, (s > 0 ? 24 : -22) * k, 24 * k, 0, 7); g.fill(); }
  g.strokeStyle = '#0E2A4A'; g.lineWidth = 9 * k; const L = 30 * k * grow, cx = 5 * k, cy = 0; g.beginPath(); g.moveTo(cx - 6 * k, cy - L); g.lineTo(cx + 7 * k, cy - L * 0.3); g.lineTo(cx - 6 * k, cy + L * 0.3); g.lineTo(cx + 5 * k, cy + L); g.stroke();
  g.restore(); g.fillStyle = '#FF4A3A'; g.beginPath(); g.arc(r * 0.62, -r * 0.62, 5 * k * (1 + 0.1 * sin(t * 5)), 0, 7); g.fill();
}
export function ringPhone(g, r, t) {
  g.fillStyle = '#FFF4D6'; g.fillRect(-r, -r, 2 * r, 2 * r); const k = r / 150;
  g.save(); g.rotate(-0.12); g.lineJoin = 'round'; g.fillStyle = INK; rr(g, -62 * k, -118 * k, 124 * k, 236 * k, 24 * k); g.fill(); g.fillStyle = '#3A7AE0'; rr(g, -54 * k, -108 * k, 108 * k, 216 * k, 18 * k); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.35)'; rr(g, -46 * k, -100 * k, 34 * k, 190 * k, 12 * k); g.fill(); g.restore();
  const s = ss((t - 0.3) / 0.3), sp = (x, y, a) => { g.save(); g.translate(x * k, y * k); g.scale(s * a, s * a); g.fillStyle = '#FFD23A'; g.strokeStyle = INK; g.lineWidth = 5 * k; g.beginPath(); for (let i = 0; i < 8; i++) { const an = i * PI / 4, rr0 = (i % 2 ? 9 : 26) * k; g.lineTo(rr0 * cos(an), rr0 * sin(an)); } g.closePath(); g.fill(); g.stroke(); g.restore(); };
  sp(70, -70, 1); sp(-76, 30, 0.7); sp(60, 80, 0.8);
}
export function ringMsg(g, r, t) {
  g.fillStyle = '#10182E'; g.fillRect(-r, -r, 2 * r, 2 * r); g.fillStyle = '#F4F8FF'; g.beginPath(); g.roundRect(-0.88 * r, -0.62 * r, 1.76 * r, 1.24 * r, 0.2 * r); g.fill(); g.lineWidth = 0.05 * r; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#2A6FD8'; g.beginPath(); g.roundRect(-0.74 * r, -0.4 * r, 1.48 * r, 0.62 * r, 0.22 * r); g.fill(); fitText(g, 'Drive safe!', 0, -0.09 * r, 1.36 * r, 0.42 * r, { col: '#FFFFFF' });
  fitText(g, 'sending...', 0.36 * r, 0.42 * r, 0.9 * r, 0.2 * r, { col: '#5A6AA0' }); g.fillStyle = '#E8473B'; g.beginPath(); g.arc(0.76 * r, -0.62 * r, 0.12 * r + 0.01 * r * sin(t * 5), 0, 7); g.fill();
}
