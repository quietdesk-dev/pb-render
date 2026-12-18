// kit/lib/boards247.js (W2q 12-18): s247 "What If You Made Toast the Wrong Way" boards + 2D props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s247-made-toast\facts.md): a toaster's heating wires are live while it is plugged in; a metal fork touching them conducts the current
// through the body (hand -> arm -> chest); a shock across the chest can throw the heart rhythm off (arrhythmia); the ER watches it on a heart monitor.
// No numbers on screen.
//   stuckBoard    the toaster close on the island: the bagel jammed in the slot, smoke; the camera slides along the cord to the plug in the outlet (it glows: still plugged in)
//   wireBoard     inside the toaster slot: the orange glowing wires; the fork tines come down and touch one -> a blue-white spark burst
//   chestBoard    his chest (hoodie) + the arm holding the fork: a bright current runs up the fork, the arm, across the chest to the heart, the heart flashes
//   monitorBoard  the ER heart monitor close: a wild jagged line that settles into a steady beat, the doctors' reflections
//   unplugBoard   the patio outlet on the blue siding: dad's hand (sleeve from the shoulder side) pulls the plug out, the cord swings
// Props (plate px): toaster(g, x, yBase, W, o)  a chrome toaster standing on a surface (yBase = its bottom), fork(g, hx, hy, tx, ty, W), smoke(g, x, y, s, u), sparks(g, x, y, s, u)
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs, hypot, atan2 } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const ink = (g, f, pad = 8) => { g.fillStyle = INK; f(pad); g.fill(); };

// ---------- the toaster: W wide, sits ON yBase (its feet touch the surface); o.bagel 0..1 = how far the bagel is pushed in, o.glow 0..1 the slot glow, o.flip 0..1 (turned upside down) ----------
export function toaster(g, x, yBase, W, o = {}) {
  const H = W * 0.62, fl = o.flip || 0, rot = PI * ss(fl);
  g.save(); g.translate(x, yBase - H / 2); g.rotate(rot);
  // body
  g.fillStyle = INK; rr(g, -W / 2 - 6, -H / 2 - 6, W + 12, H + 12, W * 0.16); g.fill();
  g.fillStyle = lin(g, -W / 2, 0, W / 2, 0, [[0, '#9AA6B8'], [0.35, '#F2F6FC'], [0.6, '#C8D2E0'], [1, '#6E7A8E']]); rr(g, -W / 2, -H / 2, W, H, W * 0.14); g.fill();
  g.fillStyle = '#E8473B'; rr(g, -W / 2, H * 0.18, W, H * 0.16, 4); g.fill();   // red band
  g.fillStyle = 'rgba(255,255,255,0.55)'; rr(g, -W * 0.36, -H * 0.34, W * 0.1, H * 0.5, 8); g.fill();   // shine
  // the lever + the knob on the right side
  g.fillStyle = INK; rr(g, W / 2 - 4, -H * 0.1, W * 0.12, H * 0.12, 6); g.fill(); g.fillStyle = '#2A2E5A'; rr(g, W / 2, -H * 0.08, W * 0.09, H * 0.08, 4); g.fill();
  // feet
  g.fillStyle = INK; for (const s of [-1, 1]) { rr(g, s * W * 0.34 - W * 0.07, H / 2 - 2, W * 0.14, H * 0.08, 4); g.fill(); }
  // the slot on top (the bagel inside)
  const sw = W * 0.62, sx = -sw / 2, sy = -H / 2 - 4;
  g.fillStyle = INK; rr(g, sx - 4, sy - 8, sw + 8, 20, 8); g.fill();
  if (o.glow) glow(g, 0, sy, W * 0.5, 'rgba(255,120,30,0.9)', 0.5 * o.glow);
  if (o.bagel != null && fl < 0.5) { const bi = o.bagel, bh = H * 0.42 * (1 - 0.7 * bi), bw = sw * 0.8;
    g.save(); g.beginPath(); g.rect(-W, -H * 3, 2 * W, H * 3 + sy + 6); g.clip();
    g.fillStyle = INK; g.beginPath(); g.ellipse(0, sy - bh * 0.5, bw / 2 + 6, bh * 0.75 + 6, 0, 0, 7); g.fill();
    g.fillStyle = lin(g, 0, sy - bh * 1.2, 0, sy, [[0, '#E9B36A'], [0.6, '#B8742E'], [1, '#5A3418']]); g.beginPath(); g.ellipse(0, sy - bh * 0.5, bw / 2, bh * 0.75, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,240,200,0.6)'; g.beginPath(); g.ellipse(-bw * 0.15, sy - bh * 0.9, bw * 0.16, bh * 0.16, 0, 0, 7); g.fill(); g.restore(); }
  g.restore();
  return { slot: [x, yBase - H - 4], H, W };
}
// ---------- a bagel on its own (falling / landing) ----------
export function bagel(g, x, y, W, a = 0) {
  g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = INK; g.beginPath(); g.ellipse(0, 0, W / 2 + 7, W * 0.36 + 7, 0, 0, 7); g.fill();
  g.fillStyle = lin(g, 0, -W * 0.36, 0, W * 0.36, [[0, '#F0C07A'], [1, '#A8652A']]); g.beginPath(); g.ellipse(0, 0, W / 2, W * 0.36, 0, 0, 7); g.fill();
  g.fillStyle = '#3A2412'; g.beginPath(); g.ellipse(0, -W * 0.03, W * 0.13, W * 0.07, 0, 0, 7); g.fill(); g.restore();
}
// ---------- a metal fork from the hand (hx, hy) to the tines (tx, ty); W = the handle width ----------
export function fork(g, hx, hy, tx, ty, W = 16, hot = 0) {
  const a = atan2(ty - hy, tx - hx), L = hypot(tx - hx, ty - hy);
  g.save(); g.translate(hx, hy); g.rotate(a);
  g.fillStyle = INK; rr(g, -W * 0.8, -W * 0.5 - 4, L * 0.72 + W, W + 8, W * 0.5); g.fill();
  g.fillStyle = lin(g, 0, -W / 2, 0, W / 2, [[0, '#F4F8FF'], [1, '#8A96AA']]); rr(g, -W * 0.8 + 4, -W * 0.5, L * 0.72 + W - 8, W, W * 0.4); g.fill();
  for (let i = -1.5; i <= 1.5; i++) { g.fillStyle = INK; rr(g, L * 0.7, i * W * 0.42 - W * 0.17 - 3, L * 0.3 + 3, W * 0.34 + 6, 3); g.fill(); g.fillStyle = hot ? '#FFF6B0' : '#DDE4F0'; rr(g, L * 0.7, i * W * 0.42 - W * 0.17, L * 0.3, W * 0.34, 2); g.fill(); }
  g.restore();
}
// ---------- smoke curls rising from (x, y), s = scale ----------
export function smoke(g, x, y, s, u, a = 1) {
  for (let i = 0; i < 5; i++) { const k = fr(u * 0.6 + i / 5), yy = y - k * 260 * s, xx = x + 170 * s * k + 30 * s * sin(u * 2 + i * 1.7 + k * 4);
    g.fillStyle = `rgba(120,120,130,${a * 0.32 * (1 - k)})`; g.beginPath(); g.arc(xx, yy, (20 + 40 * k) * s, 0, 7); g.fill(); }
}
// ---------- sparks: a burst of blue-white zigzags around (x, y) ----------
export function sparks(g, x, y, s, u, a = 1) {
  glow(g, x, y, 160 * s, 'rgba(160,220,255,0.95)', 0.6 * a);
  g.lineCap = 'round';
  for (let i = 0; i < 8; i++) { const an = i / 8 * 7 + u * 9, L = (60 + 70 * fr(rnd(i) + u * 5)) * s; g.strokeStyle = i % 2 ? `rgba(255,255,255,${a})` : `rgba(120,210,255,${a})`; g.lineWidth = 6 * s;
    g.beginPath(); g.moveTo(x, y); for (let j = 1; j <= 3; j++) g.lineTo(x + cos(an) * L * j / 3 + (j % 2 ? 12 : -12) * s * sin(an), y + sin(an) * L * j / 3 + (j % 2 ? -12 : 12) * s * cos(an)); g.stroke(); }
}
// a jagged bolt along a path of points
function bolt(g, P, w, u, a = 1) {
  g.lineCap = 'round'; g.lineJoin = 'round';
  for (const [ww, c] of [[w * 3, `rgba(120,200,255,${0.35 * a})`], [w, `rgba(255,250,200,${a})`]]) { g.strokeStyle = c; g.lineWidth = ww; g.beginPath();
    P.forEach(([x, y], i) => { const j = i && i < P.length - 1 ? 18 * sin(u * 40 + i * 2.3) : 0; i ? g.lineTo(x + j, y - j * 0.6) : g.moveTo(x, y); }); g.stroke(); }
}
function kitchenBack(g, u) {   // the soft kitchen-2 world behind a close-up: emerald wall, plum cabinets, a window glow
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#1F8A6A'], [0.55, '#16765A'], [1, '#0E4E3C']]); g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = '#6A2A6A'; g.fillRect(-200, 0, 1600, 360); g.fillStyle = 'rgba(0,0,0,0.25)'; for (let i = 0; i < 6; i++) g.fillRect(-200 + i * 300, 20, 8, 320);
  glow(g, 880, 560, 520, 'rgba(255,230,160,0.7)', 0.55);
}
// ---------- stuckBoard: the jammed bagel + smoke, then the camera slides along the cord to the glowing plug in the outlet ----------
export function stuckBoard(g, u, o = {}) {
  const pan = ss((u - (o.panAt ?? 1.0)) / 0.45), ox = -620 * pan;
  kitchenBack(g, u);
  g.save(); g.translate(ox, 0);
  // the island top (butcher block)
  g.fillStyle = INK; g.fillRect(-300, 1330, 2400, 600); g.fillStyle = lin(g, 0, 1340, 0, 1920, [[0, '#E0A060'], [1, '#9A5A2A']]); g.fillRect(-300, 1342, 2400, 600);
  g.strokeStyle = 'rgba(90,40,10,0.35)'; g.lineWidth = 6; for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(-300 + i * 220, 1342); g.lineTo(-340 + i * 220, 1920); g.stroke(); }
  // the cord: from the toaster back, along the island to the outlet on its side panel (right)
  const T = [440, 1360], OUT = [1500, 1080];
  g.strokeStyle = INK; g.lineWidth = 26; g.beginPath(); g.moveTo(T[0] + 260, 1300); g.bezierCurveTo(900, 1400, 1250, 1360, OUT[0] - 40, OUT[1] + 40); g.stroke();
  g.strokeStyle = '#3A3A44'; g.lineWidth = 14; g.stroke();
  // the outlet on the backsplash + the plug (glowing a little: LIVE)
  g.fillStyle = INK; rr(g, OUT[0] - 120, OUT[1] - 190, 240, 380, 26); g.fill(); g.fillStyle = '#F4F0E6'; rr(g, OUT[0] - 108, OUT[1] - 178, 216, 356, 20); g.fill();
  g.fillStyle = INK; rr(g, OUT[0] - 60, OUT[1] - 130, 120, 110, 20); g.fill(); g.fillStyle = '#E8E2D4'; rr(g, OUT[0] - 50, OUT[1] - 120, 100, 90, 16); g.fill();
  g.fillStyle = INK; for (const s of [-1, 1]) g.fillRect(OUT[0] + s * 22 - 5, OUT[1] - 100, 10, 34);
  const pl = 0.5 + 0.5 * sin(u * 10); glow(g, OUT[0], OUT[1] + 60, 210, 'rgba(255,210,60,0.95)', (0.25 + 0.4 * pl) * pan);
  g.fillStyle = INK; rr(g, OUT[0] - 70, OUT[1] + 0, 140, 130, 24); g.fill(); g.fillStyle = '#2E2E36'; rr(g, OUT[0] - 60, OUT[1] + 10, 120, 110, 20); g.fill();
  for (let i = 0; i < 3; i++) { const a = -PI / 2 + (i - 1) * 0.8, k = fr(u * 2 + i / 3); g.strokeStyle = `rgba(255,220,80,${(1 - k) * pan})`; g.lineWidth = 8; g.beginPath(); g.arc(OUT[0], OUT[1] + 60, 110 + 80 * k, a - 0.3, a + 0.3); g.stroke(); }
  // the toaster + the jammed bagel + smoke
  const jig = u < 0.9 ? 6 * sin(u * 30) * (1 - ss(u / 0.9)) : 0;
  toaster(g, T[0] + jig, 1380, 560, { bagel: 0.55, glow: 0.8 + 0.2 * sin(u * 6) });
  smoke(g, T[0] - 60, 960, 1.3, u, 0.9); smoke(g, T[0] + 80, 980, 1.1, u + 0.4, 0.8);
  g.restore();
  // the label (fades in with the pan)
  if (pan > 0.6) { g.save(); g.globalAlpha = ss((pan - 0.6) / 0.3); const x = 540, y = 420; g.fillStyle = INK; rr(g, x - 300, y - 66, 600, 132, 32); g.fill(); g.fillStyle = '#FFD23A'; rr(g, x - 290, y - 56, 580, 112, 26); g.fill();
    fitText(g, 'STILL PLUGGED IN', x, y, 530, 84, { col: INK }); g.restore(); }
  grain(g, u); vig(g, 0.3);
}
// ---------- wireBoard: inside the slot, glowing wires; the fork tines come down and touch one -> spark ----------
export function wireBoard(g, u, o = {}) {
  const at = o.touchAt ?? 0.65, k = ss(u / Math.max(0.2, at - 0.05)), hit = u > at ? 1 : 0, fl = hit * (0.5 + 0.5 * sin(u * 50));
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A1810'], [1, '#120806']]); g.fillRect(0, 0, 1080, 1920);
  // the slot walls (metal) + the mica sheet + the zigzag wires on both sides
  for (const s of [-1, 1]) { const x0 = 540 + s * 330; g.fillStyle = lin(g, x0 - 160, 0, x0 + 160, 0, s < 0 ? [[0, '#4A4038'], [1, '#2A221C']] : [[0, '#2A221C'], [1, '#4A4038']]); g.fillRect(s < 0 ? 0 : x0, 0, s < 0 ? x0 : 1080 - x0, 1920);
    g.lineCap = 'round'; g.lineJoin = 'round';
    for (const [w, c] of [[44, 'rgba(255,90,20,0.45)'], [20, '#FF7A1A'], [8, '#FFE28A']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath();
      for (let i = 0; i <= 14; i++) { const y = 200 + i * 115, x = x0 + s * (i % 2 ? -50 : 30); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } }
  glow(g, 210, 960, 700, 'rgba(255,110,20,0.8)', 0.45); glow(g, 870, 960, 700, 'rgba(255,110,20,0.8)', 0.45);
  // the bagel edge (bottom) in the middle
  g.fillStyle = INK; g.beginPath(); g.ellipse(540, 1900, 360, 300, 0, 0, 7); g.fill(); g.fillStyle = lin(g, 0, 1600, 0, 1920, [[0, '#C8843A'], [1, '#6A3A16']]); g.beginPath(); g.ellipse(540, 1900, 345, 285, 0, 0, 7); g.fill();
  // the fork coming down from the top, tilting to the right wire
  const tip = [lerp(560, 840, k), lerp(-200, 980, k)];
  fork(g, tip[0] - 380, tip[1] - 900, tip[0], tip[1], 70, hit);
  if (hit) { sparks(g, tip[0] + 20, tip[1] + 20, 2.2, u, 1); g.fillStyle = `rgba(200,235,255,${0.35 * fl * (1 - ss((u - at) / 0.4))})`; g.fillRect(0, 0, 1080, 1920); }
  grain(g, u); vig(g, 0.35);
}
// ---------- chestBoard: the current runs up the fork, the arm, across the chest to the heart ----------
export function chestBoard(g, u, o = {}) {
  const top = o.top || '#3A7BD5', skin = o.skin || '#EDBA94', k = ss(u / 0.75), hb = 0.5 + 0.5 * sin(u * 18);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#1A1440'], [1, '#0A0820']]); g.fillRect(0, 0, 1080, 1920); glow(g, 540, 900, 900, 'rgba(120,140,255,0.4)', 0.5);
  // the torso (hoodie) with the right arm raised from the shoulder (screen right) holding the fork up-right
  g.fillStyle = INK; rr(g, 120, 560, 840, 1500, 220); g.fill(); g.fillStyle = lin(g, 0, 0, 1080, 0, [[0, shade(top, -0.2)], [0.5, top], [1, shade(top, -0.3)]]); rr(g, 134, 574, 812, 1480, 210); g.fill();
  g.strokeStyle = shade(top, -0.35); g.lineWidth = 12; g.beginPath(); g.moveTo(420, 600); g.lineTo(470, 900); g.moveTo(660, 600); g.lineTo(610, 900); g.stroke();   // hoodie strings
  const SH = [880, 700], EL = [1000, 480], HA = [900, 250];
  g.lineCap = 'round'; for (const [w, c] of [[190, INK], [170, top]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(SH[0], SH[1]); g.lineTo(EL[0], EL[1]); g.lineTo(HA[0], HA[1] + 60); g.stroke(); }
  g.fillStyle = INK; g.beginPath(); g.ellipse(HA[0], HA[1], 92, 82, 0, 0, 7); g.fill(); g.fillStyle = skin; g.beginPath(); g.ellipse(HA[0], HA[1], 80, 70, 0, 0, 7); g.fill();
  fork(g, HA[0] - 20, HA[1] + 10, 640, -60, 34, 1);
  // the heart (behind the chest, glowing through) on his left = screen right of centre
  const H = [600, 1080], hs = 1 + 0.12 * hb * k;
  glow(g, H[0], H[1], 260 * hs, 'rgba(255,40,60,0.95)', 0.25 + 0.5 * k * hb);
  g.save(); g.translate(H[0], H[1]); g.scale(hs, hs); g.fillStyle = INK; g.beginPath(); g.moveTo(0, 120); g.bezierCurveTo(-200, -10, -120, -170, 0, -70); g.bezierCurveTo(120, -170, 200, -10, 0, 120); g.fill();
  g.fillStyle = '#E8303E'; g.scale(0.88, 0.88); g.beginPath(); g.moveTo(0, 120); g.bezierCurveTo(-200, -10, -120, -170, 0, -70); g.bezierCurveTo(120, -170, 200, -10, 0, 120); g.fill(); g.restore();
  // the current path: fork tines -> hand -> elbow -> shoulder -> across the chest -> heart
  const P = [[660, -40], [HA[0], HA[1]], [EL[0], EL[1]], [SH[0], SH[1]], [760, 860], [H[0], H[1]]], n = P.length - 1, m = k * n, Q = [];
  for (let i = 0; i <= n; i++) { if (i <= m) Q.push(P[i]); else { const j = i - 1, f = m - j; if (f > 0) Q.push([lerp(P[j][0], P[i][0], f), lerp(P[j][1], P[i][1], f)]); break; } }
  if (Q.length > 1) bolt(g, Q, 22, u, 1);
  if (Q.length) { const e = Q[Q.length - 1]; sparks(g, e[0], e[1], 1.1, u, 0.9); }
  grain(g, u); vig(g, 0.35);
}
// ---------- monitorBoard: the heart monitor close; a wild jagged line that settles into a steady beat ----------
export function monitorBoard(g, u, o = {}) {
  const calm = ss((u - 0.5) / 0.8);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2E8E7A'], [1, '#14463C']]); g.fillRect(0, 0, 1080, 1920); glow(g, 540, 300, 600, 'rgba(255,255,230,0.5)', 0.5);
  // the monitor body on its arm
  g.fillStyle = INK; g.fillRect(500, 1500, 80, 420); g.fillStyle = '#9AA6B8'; g.fillRect(512, 1500, 56, 420);
  g.fillStyle = INK; rr(g, 60, 520, 960, 1020, 60); g.fill(); g.fillStyle = '#2E3440'; rr(g, 76, 536, 928, 988, 50); g.fill();
  g.fillStyle = '#04140C'; rr(g, 120, 600, 840, 760, 24); g.fill();
  g.strokeStyle = 'rgba(60,200,120,0.18)'; g.lineWidth = 3; for (let i = 1; i < 8; i++) { g.beginPath(); g.moveTo(120 + i * 105, 600); g.lineTo(120 + i * 105, 1360); g.stroke(); } for (let i = 1; i < 7; i++) { g.beginPath(); g.moveTo(120, 600 + i * 108); g.lineTo(960, 600 + i * 108); g.stroke(); }
  // the trace: jagged (fibrillation-like wiggle) on the left, steady beats on the right as it settles
  g.save(); g.beginPath(); g.rect(120, 600, 840, 760); g.clip(); g.lineJoin = 'round';
  const tr = (x) => { const s = u * 420 - x; const wild = (1 - calm) * (90 * sin(s * 0.09) + 60 * sin(s * 0.23 + 1) + 40 * sin(s * 0.41)); const ph = ((s % 210) + 210) % 210; const beat = calm * (ph < 14 ? -260 * (ph / 14) : ph < 28 ? -260 + 340 * ((ph - 14) / 14) : ph < 40 ? 80 * (1 - (ph - 28) / 12) : 0); return 980 + wild + beat; };
  for (const [w, c] of [[16, 'rgba(60,255,120,0.3)'], [6, '#5CFF8A']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); for (let x = 120; x <= 960; x += 6) { const y = tr(x); x === 120 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
  g.restore();
  // a heart icon that blinks red, then green
  const bl = 0.5 + 0.5 * sin(u * (calm > 0.5 ? 8 : 20)), hc = calm > 0.5 ? '#5CFF8A' : '#FF4A4A';
  g.save(); g.translate(870, 680); g.scale(0.32, 0.32); g.globalAlpha = 0.4 + 0.6 * bl; g.fillStyle = hc; g.beginPath(); g.moveTo(0, 120); g.bezierCurveTo(-200, -10, -120, -170, 0, -70); g.bezierCurveTo(120, -170, 200, -10, 0, 120); g.fill(); g.restore();
  if (calm < 0.5) glow(g, 540, 980, 600, 'rgba(255,40,40,0.9)', 0.25 * bl);
  // the light bar on top
  g.fillStyle = calm > 0.5 ? '#3AD86A' : (bl > 0.5 ? '#FF3A3A' : '#7A1A1A'); rr(g, 420, 548, 240, 30, 12); g.fill();
  grain(g, u); vig(g, 0.3);
}
// ---------- unplugBoard: the patio outlet on the blue siding; dad's hand pulls the plug out, the cord swings ----------
export function unplugBoard(g, u, o = {}) {
  const skin = o.skin || '#EDBA94', sleeve = o.sleeve || '#C0392B', at = o.pullAt ?? 0.15, k = ss((u - at) / 0.3), sw = k * sin((u - at) * 9) * Math.exp(-max(0, u - at) * 2.5);
  g.fillStyle = '#6C8FD8'; g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 16; i++) { const y = i * 124; g.fillStyle = INK; g.fillRect(0, y, 1080, 10); g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(0, y + 10, 1080, 14); }
  glow(g, 300, 200, 700, 'rgba(255,170,90,0.6)', 0.55);   // the dusk porch light
  const O = [540, 900];
  g.fillStyle = INK; rr(g, O[0] - 170, O[1] - 250, 340, 500, 30); g.fill(); g.fillStyle = '#B8BEC8'; rr(g, O[0] - 156, O[1] - 236, 312, 472, 24); g.fill();
  g.fillStyle = INK; rr(g, O[0] - 80, O[1] - 40, 160, 150, 26); g.fill(); g.fillStyle = '#ECE6D8'; rr(g, O[0] - 68, O[1] - 28, 136, 126, 20); g.fill();
  g.fillStyle = INK; for (const s of [-1, 1]) g.fillRect(O[0] + s * 28 - 7, O[1] - 8, 14, 44);
  // the plug: in the socket, then pulled out up-right + swinging
  const px = O[0] + 380 * k + 40 * sw, py = O[1] + 30 - 340 * k + 30 * sw;
  g.strokeStyle = INK; g.lineWidth = 30; g.beginPath(); g.moveTo(px, py + 60); g.bezierCurveTo(px - 60 * (1 - k), py + 400, 200, 1500, 120, 1920); g.stroke(); g.strokeStyle = '#3A3A44'; g.lineWidth = 16; g.stroke();
  g.save(); g.translate(px, py); g.rotate(0.5 * k + 0.2 * sw); g.fillStyle = INK; rr(g, -78, -30, 156, 150, 26); g.fill(); g.fillStyle = '#2E2E36'; rr(g, -66, -18, 132, 126, 20); g.fill();
  g.fillStyle = '#D8DCE4'; if (k > 0.3) for (const s of [-1, 1]) g.fillRect(s * 28 - 6, -70, 12, 44); g.restore();
  // his hand (a closed fist around the plug) + the sleeve going off to the right edge (toward his shoulder)
  const hx = px + 70, hy = py + 40;
  g.lineCap = 'round'; for (const [w, c] of [[200, INK], [180, sleeve]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(hx + 80, hy + 40); g.lineTo(1300, hy + 260); g.stroke(); }
  g.fillStyle = INK; g.beginPath(); g.ellipse(hx, hy, 120, 100, -0.3, 0, 7); g.fill(); g.fillStyle = skin; g.beginPath(); g.ellipse(hx, hy, 108, 88, -0.3, 0, 7); g.fill();
  g.strokeStyle = shade(skin, -0.3); g.lineWidth = 8; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(hx - 60, hy - 40 + i * 38, 22, -PI / 2, PI / 2); g.stroke(); }
  grain(g, u); vig(g, 0.3);
}
