// kit/lib/boards217.js (W1a, 2026-12-17): s217 "What If You Got Bitten on the Toilet" boards + props. Every label through fitText.
//   snake(g, pts, w, u, o)   an albino python along a path (ink outline, pale-yellow body, gold blotches, head + flicking tongue at the end)
//   toiletOpen(g, c, rx, ry, o)   the seat UP view drawn over a plate toilet: the lid raised against the tank, the white seat ring, the water
//   bowlBoard {mode: hook|rise, biteAt}   down into the bowl: ripples, then the python's head bursts up with a CHOMP flash (nothing of him is shown)
//   coilBoard {}             the bowl from above: the five-foot python coiled in it, a tape measure tag 5 FEET
//   pipesBoard {}            the building cut open: the python's path from the neighbor's apartment down the pipes and up into his toilet
//   tanksBoard {}            the neighbor's wall of glass tanks, a snake in each, a counter to 10 MORE
//   planeBoard {}            the gag: an airplane bathroom, his hand shines a flashlight into the steel bowl, clouds in the window
//   lightBar / copCap / flashlight / clipboard   props
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs, floor, atan2, hypot } = Math;
export const SKIN217 = '#EDBA94';
const BODY = '#F6ECB8', BLOT = '#F0B638';

function pathThru(g, P) { g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length - 1; i++) { const m = [(P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2]; g.quadraticCurveTo(P[i][0], P[i][1], m[0], m[1]); } const L = P[P.length - 1]; g.lineTo(L[0], L[1]); }
export function snake(g, P, w, u, o = {}) { g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  pathThru(g, P); g.strokeStyle = INK; g.lineWidth = w + 0.22 * w; g.stroke(); g.strokeStyle = BODY; g.lineWidth = w; g.stroke();
  g.setLineDash([w * 0.55, w * 0.7]); g.lineDashOffset = -u * w * 0.3; g.strokeStyle = BLOT; g.lineWidth = w * 0.62; g.stroke(); g.setLineDash([]);
  g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = w * 0.16; g.translate(-w * 0.18, -w * 0.18); pathThru(g, P); g.stroke(); g.translate(w * 0.18, w * 0.18);
  if (o.head !== false) { const A = P[P.length - 2], B = P[P.length - 1], a = atan2(B[1] - A[1], B[0] - A[0]), open = o.open || 0; g.translate(B[0], B[1]); g.rotate(a);
    const tf = fr(u * 1.6) < 0.35 ? 1 : 0; if (tf && !open) { g.strokeStyle = '#E8303A'; g.lineWidth = w * 0.09; g.beginPath(); g.moveTo(w * 0.7, 0); g.lineTo(w * 1.15, 0); g.lineTo(w * 1.35, -w * 0.14); g.moveTo(w * 1.15, 0); g.lineTo(w * 1.35, w * 0.14); g.stroke(); }
    g.fillStyle = INK; g.beginPath(); g.ellipse(w * 0.1, 0, w * 0.82, w * 0.62, 0, 0, 7); g.fill(); g.fillStyle = BODY; g.beginPath(); g.ellipse(w * 0.1, 0, w * 0.7, w * 0.5, 0, 0, 7); g.fill();
    if (open > 0) { g.fillStyle = INK; g.beginPath(); g.moveTo(w * 0.1, 0); g.lineTo(w * 0.85, -w * 0.5 * open); g.lineTo(w * 0.85, w * 0.5 * open); g.fill(); g.fillStyle = '#E86A8A'; g.beginPath(); g.moveTo(w * 0.18, 0); g.lineTo(w * 0.8, -w * 0.4 * open); g.lineTo(w * 0.8, w * 0.4 * open); g.fill();
      g.fillStyle = '#FFFFFF'; for (const d of [-1, 1]) for (let i = 0; i < 3; i++) { const x = w * (0.4 + 0.14 * i), y = d * w * (0.18 + 0.12 * i) * open; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w * 0.05, y - d * w * 0.1); g.lineTo(x + w * 0.1, y); g.fill(); } }
    for (const d of [-1, 1]) { g.fillStyle = '#E8303A'; g.beginPath(); g.arc(w * 0.28, d * w * 0.26, w * 0.13, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(w * 0.3, d * w * 0.26, w * 0.05, 0, 7); g.fill(); } }
  g.restore(); }
// the seat-up toilet over a plate toilet (c = the lid point); o.lid = draw the raised lid; o.water = the dark water in the bowl
export function toiletOpen(g, c, rx, ry, o = {}) { const [x, y] = c; g.save();
  if (o.lid !== false) { g.fillStyle = INK; g.beginPath(); g.ellipse(x + rx * 0.1, y - ry * 2.3, rx * 0.86, ry * 2.4, -0.05, 0, 7); g.fill(); g.fillStyle = lin(g, x - rx, 0, x + rx, 0, [[0, '#F29A3A'], [1, '#C8701E']]); g.beginPath(); g.ellipse(x + rx * 0.1, y - ry * 2.3, rx * 0.78, ry * 2.25, -0.05, 0, 7); g.fill(); }
  g.fillStyle = INK; g.beginPath(); g.ellipse(x, y, rx * 1.04, ry * 1.1, 0, 0, 7); g.fill(); g.fillStyle = lin(g, 0, y - ry, 0, y + ry, [[0, '#FFFFFF'], [1, '#D8DCE6']]); g.beginPath(); g.ellipse(x, y, rx * 0.96, ry, 0, 0, 7); g.fill();
  g.fillStyle = INK; g.beginPath(); g.ellipse(x - rx * 0.04, y + ry * 0.04, rx * 0.66, ry * 0.62, 0, 0, 7); g.fill(); g.fillStyle = o.water || rad(g, x, y + ry * 0.2, 4, rx * 0.6, [[0, '#2A5AA8'], [1, '#0E2A5A']]); g.beginPath(); g.ellipse(x - rx * 0.04, y + ry * 0.06, rx * 0.6, ry * 0.55, 0, 0, 7); g.fill();
  g.restore(); }

function waterBg(g, u) { g.fillStyle = rad(g, 540, 1000, 60, 1100, [[0, '#4AA8E8'], [0.6, '#1A5AA8'], [1, '#0A2250']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 5; i++) { const q = fr(u * 0.6 + i / 5); g.strokeStyle = `rgba(200,240,255,${0.5 * (1 - q)})`; g.lineWidth = 8; g.beginPath(); g.ellipse(540, 1000, 120 + 520 * q, 70 + 300 * q, 0, 0, 7); g.stroke(); } }
// down into the bowl (porcelain rim around the frame), the python bursts up out of the water
export function bowlBoard(g, u, o = {}) { const B = o.biteAt ?? 0.55, rise = ss((u - B + 0.45) / 0.45), snap = ss((u - B) / 0.08), sh = (1 - ss((u - B - 0.3) / 0.4)) * snap;
  waterBg(g, u); g.save(); g.translate(14 * sh * sin(u * 70), 10 * sh * cos(u * 60));
  // the snake: a coil under the water (dim), the neck rising toward the camera, the mouth opening on the bite
  g.save(); g.globalAlpha = 0.45; snake(g, [[300, 1300], [520, 1460], [780, 1300], [700, 1080], [420, 1100]], 120, u, { head: false }); g.restore();
  if (rise > 0) { const hx = 540 + 40 * sin(u * 3), hy = lerp(1150, 760, rise), w = lerp(130, 230, rise); snake(g, [[420, 1120], [500, 1060], [hx - 20, hy + 220 * (1 - rise) + 120], [hx, hy]], w, u, { open: snap });
    for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI, d = 140 + 160 * rise; g.fillStyle = 'rgba(220,245,255,0.85)'; g.beginPath(); g.arc(540 + cos(a) * d, 1000 + sin(a) * d * 0.6 - 60 * rise, 16 + 10 * rnd(i), 0, 7); g.fill(); } }
  g.restore();
  // the porcelain rim (a white ring at the frame edge)
  g.fillStyle = '#F4F4F8'; g.beginPath(); g.rect(0, 0, 1080, 1920); g.moveTo(1060, 1000); g.ellipse(540, 1000, 520, 860, 0, 0, 2 * PI); g.fill('evenodd'); g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.ellipse(540, 1000, 520, 860, 0, 0, 7); g.stroke();
  if (snap > 0) { const k = 1 - ss((u - B) / 0.35); g.fillStyle = `rgba(255,255,255,${0.4 * k})`; g.fillRect(0, 0, 1080, 1920);
    g.save(); g.translate(540, 420); g.rotate(-0.08); g.scale(0.8 + 0.3 * snap, 0.8 + 0.3 * snap); g.fillStyle = INK; g.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI, r = i % 2 ? 190 : 300; g.lineTo(cos(a) * r, sin(a) * r * 0.62); } g.closePath(); g.fill();
      g.fillStyle = '#FFE14A'; g.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI, r = i % 2 ? 165 : 270; g.lineTo(cos(a) * r, sin(a) * r * 0.58); } g.closePath(); g.fill(); fitText(g, 'CHOMP!', 0, 0, 330, 120, { col: '#E8302A' }); g.restore(); }
  grain(g, u); vig(g, 0.3); }
// the bowl from above: five feet of python coiled inside, a tape measure tag
export function coilBoard(g, u, o = {}) { const k = ss((u - 0.3) / 0.5);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2AC8C0'], [1, '#1A8AA8']]); g.fillRect(0, 0, 1080, 1920); for (let x = 0; x < 1080; x += 135) for (let y = 0; y < 1920; y += 135) { g.strokeStyle = 'rgba(255,255,255,0.2)'; g.lineWidth = 4; g.strokeRect(x, y, 135, 135); }
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(560, 1010, 470, 640, 0, 0, 7); g.fill();
  toiletOpen(g, [540, 960], 460, 600, { lid: false });
  g.save(); g.beginPath(); g.ellipse(522, 984, 270, 340, 0, 0, 7); g.clip(); const S = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * 4.2 * PI, r = 230 - i * 4.2; S.push([522 + cos(a) * r, 984 + sin(a) * r * 1.25]); } snake(g, S, 92, u, { head: false }); g.restore();
  snake(g, [[522 + 60, 984 - 40], [600, 860], [640, 720], [600 + 20 * sin(u * 3), 600]], 100, u);
  if (k > 0) { g.save(); g.globalAlpha = k; g.translate(540, 1690); g.rotate(-0.04); g.fillStyle = INK; g.beginPath(); g.roundRect(-330, -90, 660, 180, 26); g.fill(); g.fillStyle = '#FFE14A'; g.beginPath(); g.roundRect(-318, -78, 636, 156, 20); g.fill();
    g.fillStyle = INK; for (let i = 0; i < 24; i++) g.fillRect(-300 + i * 25, -78, 4, i % 4 ? 26 : 44); fitText(g, '5 FEET', 0, 22, 420, 100, { col: '#120e18' }); g.restore(); }
  grain(g, u); vig(g, 0.25); }
// the building cut open: the neighbor's apartment (top) down the pipes into his toilet (bottom)
export function pipesBoard(g, u, o = {}) { const k = ss(u / 1.7);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#F2B26A'], [1, '#E07A4A']]); g.fillRect(0, 0, 1080, 1920);
  const room = (y, h, col, lab) => { g.fillStyle = INK; g.fillRect(60, y, 960, h); g.fillStyle = col; g.fillRect(76, y + 16, 928, h - 32); g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(76, y + 16, 928, 40);
    g.fillStyle = INK; g.beginPath(); g.roundRect(100, y + 34, 260, 74, 14); g.fill(); g.fillStyle = '#FFF4D0'; g.beginPath(); g.roundRect(108, y + 42, 244, 58, 10); g.fill(); fitText(g, lab, 230, y + 71, 220, 46, { col: '#120e18' }); };
  room(140, 640, '#7A5AC8', 'NEIGHBOR'); room(1060, 640, '#2AA8B8', 'HIM');
  // the neighbor's tank (open lid) top left, his toilet bottom right
  g.fillStyle = INK; g.fillRect(150, 470, 340, 250); g.fillStyle = 'rgba(190,240,220,0.8)'; g.fillRect(162, 482, 316, 226); g.fillStyle = '#6A8A3A'; g.fillRect(162, 660, 316, 48); g.fillStyle = INK; g.save(); g.translate(150, 470); g.rotate(-0.5); g.fillRect(0, -16, 200, 16); g.restore();
  g.fillStyle = INK; g.beginPath(); g.roundRect(700, 1450, 240, 230, 30); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(712, 1462, 216, 206, 24); g.fill(); toiletOpen(g, [800, 1430], 120, 34, { lid: false });
  // the pipes: from under the tank, down through the floor, to his toilet
  const P = [[330, 700], [330, 800], [330, 900], [560, 960], [820, 990], [820, 1180], [820, 1300], [800, 1430]];
  g.lineCap = 'round'; g.lineJoin = 'round'; pathThru(g, P); g.strokeStyle = INK; g.lineWidth = 90; g.stroke(); g.strokeStyle = '#B8C0CC'; g.lineWidth = 70; g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.4)'; g.lineWidth = 14; g.stroke();
  // the python crawls along the pipe (a sampled stretch)
  const N = 60, pts = []; for (let i = 0; i <= N; i++) { const q = i / N, seg = q * (P.length - 1), j = min(P.length - 2, floor(seg)), f = seg - j; pts.push([lerp(P[j][0], P[j + 1][0], f), lerp(P[j][1], P[j + 1][1], f)]); }
  const head = floor(k * N), tail = max(0, head - 22); if (head > 1) snake(g, pts.slice(tail, head + 1).map(([x, y], i) => [x + 6 * sin(i * 0.9 + u * 6), y]), 44, u);
  grain(g, u); vig(g, 0.25); }
// the neighbor's wall of tanks: ten more
export function tanksBoard(g, u, o = {}) { const n = min(10, floor(u / 0.08) + 1);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#4A2A7A'], [1, '#2A1A4A']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 10; i++) { const c = i % 2, r = floor(i / 2), x = 90 + c * 470, y = 200 + r * 300, on = i < n;
    g.fillStyle = INK; g.fillRect(x, y, 430, 260); g.fillStyle = on ? 'rgba(170,240,200,0.9)' : 'rgba(120,150,140,0.5)'; g.fillRect(x + 12, y + 12, 406, 236); if (on) glow(g, x + 215, y + 130, 200, 'rgba(200,255,220,0.8)', 0.4);
    g.fillStyle = '#6A8A3A'; g.fillRect(x + 12, y + 200, 406, 48); g.fillStyle = '#8A5A2A'; g.fillRect(x + 60, y + 170, 120, 30);
    if (on) snake(g, [[x + 60, y + 190], [x + 160, y + 140], [x + 260, y + 190], [x + 330, y + 130], [x + 360 + 10 * sin(u * 4 + i), y + 90]], 34, u + i); }
  g.save(); g.translate(540, 1740); g.fillStyle = INK; g.beginPath(); g.roundRect(-300, -90, 600, 180, 26); g.fill(); g.fillStyle = '#FFE14A'; g.beginPath(); g.roundRect(-288, -78, 576, 156, 20); g.fill(); fitText(g, n + ' MORE', 0, 4, 500, 120, { col: '#120e18' }); g.restore();
  grain(g, u); vig(g, 0.3); }
// the gag: an airplane bathroom, his hand + flashlight into the steel bowl
export function planeBoard(g, u, o = {}) { const sk = o.skin || SKIN217, k = ss((u - 0.1) / 0.4), sw = 0.08 * sin(u * 2.2);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#DCE4EE'], [1, '#A8B4C8']]); g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = INK; g.beginPath(); g.ellipse(780, 420, 170, 220, 0, 0, 7); g.fill(); g.fillStyle = lin(g, 0, 200, 0, 640, [[0, '#4AA8F8'], [1, '#BEE4FF']]); g.beginPath(); g.ellipse(780, 420, 150, 200, 0, 0, 7); g.fill();   // the window
  for (let i = 0; i < 3; i++) { const x = 680 + fr(u * 0.25 + i * 0.37) * 260, y = 330 + i * 70; g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(x, y, 60, 22, 0, 0, 7); g.ellipse(x + 34, y - 12, 40, 20, 0, 0, 7); g.fill(); }
  g.fillStyle = '#8A96AA'; g.fillRect(60, 160, 380, 300); g.fillStyle = INK; g.fillRect(60, 160, 380, 10); g.fillStyle = '#C8D0DC'; g.fillRect(80, 190, 340, 250);   // a steel panel
  // the steel bowl
  g.fillStyle = INK; g.beginPath(); g.ellipse(540, 1380, 380, 170, 0, 0, 7); g.fill(); g.fillStyle = lin(g, 160, 0, 920, 0, [[0, '#E8ECF2'], [0.5, '#A8B2C0'], [1, '#E0E6EE']]); g.beginPath(); g.ellipse(540, 1380, 364, 156, 0, 0, 7); g.fill();
  g.fillStyle = INK; g.beginPath(); g.ellipse(540, 1400, 230, 92, 0, 0, 7); g.fill(); g.fillStyle = '#2A3A5A'; g.beginPath(); g.ellipse(540, 1400, 214, 80, 0, 0, 7); g.fill();
  g.fillStyle = INK; g.fillRect(250, 1460, 580, 460); g.fillStyle = lin(g, 250, 0, 830, 0, [[0, '#C8D0DC'], [1, '#8A96AA']]); g.fillRect(264, 1474, 552, 446);
  // the flashlight beam + his hand from the top right
  const hx = 820 - 30 * k, hy = 820 + 40 * k; g.save(); g.globalAlpha = 0.55 * k; g.fillStyle = 'rgba(255,250,200,1)'; g.beginPath(); g.moveTo(hx - 60, hy + 40); g.lineTo(380, 1400); g.lineTo(700, 1420); g.closePath(); g.fill(); g.restore();
  glow(g, 540, 1400, 260, 'rgba(255,250,200,0.9)', 0.7 * k);
  g.save(); g.translate(hx, hy); g.rotate(2.2 + sw); g.fillStyle = INK; g.beginPath(); g.roundRect(-40, -170, 80, 230, 20); g.fill(); g.fillStyle = '#2A2E3A'; g.beginPath(); g.roundRect(-30, -160, 60, 210, 14); g.fill(); g.fillStyle = '#FFF6C0'; g.beginPath(); g.roundRect(-34, 40, 68, 30, 8); g.fill(); g.restore();
  g.save(); g.translate(hx + 40, hy - 70); g.rotate(-0.6); g.fillStyle = INK; g.beginPath(); g.roundRect(-70, -60, 360, 130, 60); g.fill(); g.fillStyle = sk; g.beginPath(); g.roundRect(-60, -50, 340, 110, 52); g.fill(); g.fillStyle = '#3A8AE8'; g.fillRect(180, -54, 120, 118); g.restore();   // the hand + his sleeve
  grain(g, u); vig(g, 0.25); }
// props
export function lightBar(g, x, y, s, t) { const on = fr(t * 2.2) < 0.5; g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = INK; g.beginPath(); g.roundRect(-120, -26, 240, 46, 14); g.fill();
  g.fillStyle = on ? '#FF3A3A' : '#7A1A1A'; g.beginPath(); g.roundRect(-112, -20, 104, 34, 10); g.fill(); g.fillStyle = on ? '#2A4A8A' : '#3A8AFF'; g.beginPath(); g.roundRect(8, -20, 104, 34, 10); g.fill(); g.restore();
  glow(g, x + (on ? -60 : 60) * s, y, 360 * s, on ? 'rgba(255,50,50,0.9)' : 'rgba(60,140,255,0.9)', 0.7); }
export function copCap(g, hx, hy, r, f) { g.save(); g.translate(hx, hy - 0.62 * r); g.fillStyle = INK; g.beginPath(); g.roundRect(-0.95 * r, -0.5 * r, 1.9 * r, 0.62 * r, 0.2 * r); g.fill(); g.fillStyle = '#1E2A5A'; g.beginPath(); g.roundRect(-0.88 * r, -0.44 * r, 1.76 * r, 0.5 * r, 0.16 * r); g.fill();
  g.fillStyle = INK; g.beginPath(); g.ellipse(0.25 * r * f, 0.1 * r, 1.05 * r, 0.16 * r, 0, 0, 7); g.fill(); g.fillStyle = '#F2C230'; g.beginPath(); g.arc(0, -0.2 * r, 0.14 * r, 0, 7); g.fill(); g.restore(); }
export function flashlight(g, x, y, s, a, on, t) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); if (on) { g.fillStyle = 'rgba(255,250,200,0.35)'; g.beginPath(); g.moveTo(60, -14); g.lineTo(420, -110); g.lineTo(420, 110); g.lineTo(60, 14); g.fill(); }
  g.fillStyle = INK; g.beginPath(); g.roundRect(-70, -20, 140, 40, 12); g.fill(); g.fillStyle = '#2A2E3A'; g.beginPath(); g.roundRect(-62, -13, 120, 26, 8); g.fill(); g.fillStyle = '#FFF6C0'; g.fillRect(56, -16, 14, 32); g.restore(); if (on) glow(g, x + cos(a) * 70 * s, y + sin(a) * 70 * s, 60 * s, 'rgba(255,250,200,0.9)', 0.8); }
export function clipboard(g, x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.08); g.fillStyle = INK; g.beginPath(); g.roundRect(-110, -150, 220, 300, 16); g.fill(); g.fillStyle = '#C8904A'; g.beginPath(); g.roundRect(-102, -142, 204, 284, 12); g.fill();
  g.fillStyle = '#FFFFFF'; g.fillRect(-86, -116, 172, 244); g.fillStyle = '#8A96AA'; g.beginPath(); g.roundRect(-40, -160, 80, 34, 8); g.fill();
  g.strokeStyle = '#E8302A'; g.lineWidth = 12; g.beginPath(); g.arc(0, -30, 62, 0, 7); g.moveTo(-44, 14); g.lineTo(44, -74); g.stroke(); g.fillStyle = '#3AB84A'; g.beginPath(); g.moveTo(0, -70); g.quadraticCurveTo(26, -34, 0, 0); g.quadraticCurveTo(-26, -34, 0, -70); g.fill();
  fitText(g, 'NO VENOM', 0, 86, 160, 46, { col: '#120e18' }); g.restore(); }
