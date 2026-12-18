// kit/lib/boards259.js (W3f 12-18): s259 "What If You Swallowed Your Spit Wrong" boards + 2D props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s259-swallowed-spit-wrong\facts.md, Cleveland Clinic + Mayo 'laryngospasm'): spit going into the airway makes the vocal cords clamp shut;
// breathing in is hard and makes a high squeak (stridor); after seconds the cords let go on their own. No numbers on screen.
//   pipeBoard   side cutaway of his head + neck: the FOOD PIPE behind, the WINDPIPE in front; a spit drop slides off the tongue into the windpipe
//   cordsBoard  a front cutaway of his neck: the throat above, the windpipe (rings) below, the two vocal cords = two flaps across it like doors. o.mode 'clamp' (snap shut at o.clampAt, the drop lands on top),
//               'squeak' (shut, a thin slit; each breath in o.breaths whistles through it: sound rings), 'open' (a seconds ring ticks; at o.openAt they spring open, air rushes in)
// Props (plate px): phone (a phone playing a video), sweat (drops around a head)
import { INK, cl, ss, lerp, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs, exp } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const SKIN = '#9A5E3A', FLESH = '#E8788A', DEEP = '#5A1830', CORD = '#F6EEF2', SPIT = '#BFE8FF';

// ---------- props ----------
// a phone held in a hand at (x, y) (the hand point), scale s (~1 = 30 x 56 px), playing a bright video
export function phone(g, x, y, s, rot = 0, t = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  glow(g, 0, -20, 60, 'rgba(140,220,255,1)', 0.35);
  g.fillStyle = '#1E1E28'; g.strokeStyle = INK; g.lineWidth = 3; rr(g, -16, -52, 32, 58, 6); g.fill(); g.stroke();
  g.fillStyle = lin(g, 0, -48, 0, 2, [[0, '#FF7AC8'], [0.5, '#FFD24A'], [1, '#4AD8FF']]); rr(g, -13, -48, 26, 50, 3); g.fill();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(-2 + 6 * sin(t * 4), -26 + 4 * cos(t * 5), 6, 0, 7); g.fill();   // the video: a bouncing face
  g.fillStyle = INK; g.beginPath(); g.arc(-4 + 6 * sin(t * 4), -27 + 4 * cos(t * 5), 1.2, 0, 7); g.arc(0 + 6 * sin(t * 4), -27 + 4 * cos(t * 5), 1.2, 0, 7); g.fill();
  g.restore(); }
// sweat drops around a head (hx, hy, drawn head radius rh), n drops, phase t
export function sweat(g, hx, hy, rh, t, n = 3) { for (let i = 0; i < n; i++) { const ph = (t * 0.8 + i * 0.37) % 1, a = -0.6 + i * 0.55, x = hx + cos(a) * rh * 1.05, y = hy - rh * 0.2 + i * 0.18 * rh + ph * 0.5 * rh, s = rh * 0.09;
  g.save(); g.globalAlpha = 0.9 * sin(PI * ph); g.fillStyle = '#BFEFFF'; g.strokeStyle = 'rgba(40,90,140,0.8)'; g.lineWidth = max(1.5, s * 0.18);
  g.beginPath(); g.moveTo(x, y - 1.6 * s); g.quadraticCurveTo(x + s, y, x, y + s); g.quadraticCurveTo(x - s, y, x, y - 1.6 * s); g.fill(); g.stroke(); g.restore(); } }

// a tag with an arrow: label box (x, y, w, h) -> the point (px, py)
function tag(g, txt, x, y, w, h, px, py, k = 1, col = '#FFE14A') { if (k <= 0) return; g.save(); g.globalAlpha = cl(k);
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 8; g.beginPath(); g.moveTo(x + w / 2, y + (py > y ? h : 0)); g.lineTo(px, py); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(px, py, 12, 0, 7); g.fill();
  g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 7; rr(g, x, y, w, h, 22); g.fill(); g.stroke(); g.fillStyle = INK; fitText(g, txt, x + w / 2, y + h / 2, w - 40, h - 26); g.restore(); }
function drop(g, x, y, r, wob = 0) { g.save(); g.translate(x, y); g.scale(1 + 0.08 * wob, 1 - 0.08 * wob);
  g.fillStyle = rad(g, -r * 0.3, -r * 0.4, 1, r * 1.3, [[0, '#FFFFFF'], [0.45, SPIT], [1, '#6FB8E8']], 0, 0); g.strokeStyle = '#1A3A5A'; g.lineWidth = max(3, r * 0.1);
  g.beginPath(); g.moveTo(0, -1.5 * r); g.bezierCurveTo(r * 0.9, -0.5 * r, r, 0.3 * r, 0, r); g.bezierCurveTo(-r, 0.3 * r, -r * 0.9, -0.5 * r, 0, -1.5 * r); g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.ellipse(-0.3 * r, -0.3 * r, 0.18 * r, 0.32 * r, -0.4, 0, 7); g.fill(); g.restore(); }

// ---------- board 1: the wrong pipe (side cutaway) ----------
export function pipeBoard(g, u, o = {}) { const push = 1 + 0.08 * ss(u / 1.0);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#3A2A8A'], [1, '#1A1450']]); g.fillRect(0, 0, 1080, 1920);
  glow(g, 560, 900, 760, 'rgba(255,150,120,1)', 0.25);
  g.save(); g.translate(540, 960); g.scale(push, push); g.translate(-540, -960);
  // the head (profile facing right) + the neck, in skin
  g.fillStyle = SKIN; g.strokeStyle = INK; g.lineWidth = 12;
  g.beginPath(); g.moveTo(300, 1920); g.lineTo(330, 1080); g.bezierCurveTo(180, 900, 170, 420, 470, 250); g.bezierCurveTo(760, 120, 930, 330, 900, 560);
  g.lineTo(980, 690); g.lineTo(905, 720); g.bezierCurveTo(930, 800, 900, 880, 820, 900); g.bezierCurveTo(780, 960, 760, 1040, 770, 1120); g.lineTo(790, 1920); g.closePath(); g.fill(); g.stroke();
  // the cutaway: mouth + throat inside
  g.save(); g.beginPath(); g.moveTo(420, 1920); g.lineTo(430, 1000); g.bezierCurveTo(430, 760, 600, 640, 870, 700); g.lineTo(880, 860); g.bezierCurveTo(760, 900, 700, 1000, 700, 1100); g.lineTo(705, 1920); g.closePath(); g.clip();
  g.fillStyle = DEEP; g.fillRect(380, 600, 560, 1400);
  // the food pipe (behind, left) and the windpipe (front, right, cartilage rings)
  g.fillStyle = lin(g, 430, 0, 560, 0, [[0, '#C84A64'], [1, '#E87890']]); rr(g, 448, 1040, 104, 900, 40); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  g.fillStyle = lin(g, 570, 0, 690, 0, [[0, '#9AD8F0'], [1, '#D8F2FF']]); rr(g, 572, 1060, 112, 880, 30); g.fill(); g.stroke();
  for (let i = 0; i < 9; i++) { g.strokeStyle = 'rgba(70,120,170,0.75)'; g.lineWidth = 8; g.beginPath(); g.moveTo(576, 1120 + i * 90); g.quadraticCurveTo(628, 1140 + i * 90, 680, 1120 + i * 90); g.stroke(); }
  // the tongue + the little flap over the windpipe
  g.fillStyle = FLESH; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(880, 840); g.bezierCurveTo(760, 760, 600, 800, 560, 960); g.lineTo(610, 1000); g.bezierCurveTo(650, 880, 760, 860, 880, 880); g.closePath(); g.fill(); g.stroke();
  const flap = 0.35 + 0.25 * ss((u - 0.1) / 0.3); g.fillStyle = '#F2A0B0'; g.save(); g.translate(640, 1050); g.rotate(-flap); g.beginPath(); g.ellipse(0, -40, 16, 46, 0, 0, 7); g.fill(); g.stroke(); g.restore();
  // the spit drop: off the back of the tongue, down, and INTO the windpipe
  const pth = [[800, 820], [660, 900], [590, 1010], [628, 1130], [628, 1330]], k = ss(u / 0.62) * (pth.length - 1), i0 = min(pth.length - 2, Math.floor(k)), f = k - i0;
  const dx = lerp(pth[i0][0], pth[i0 + 1][0], f), dy = lerp(pth[i0][1], pth[i0 + 1][1], f), inWP = u > 0.42;
  if (inWP) glow(g, 628, 1160, 230, 'rgba(255,40,40,1)', 0.55 + 0.35 * (sin(u * 26) > 0 ? 1 : 0));
  drop(g, dx, dy, 34, sin(u * 18));
  g.restore();
  tag(g, 'WINDPIPE', 720, 1180, 320, 110, 660, 1290, ss((u - 0.12) / 0.2));
  tag(g, 'FOOD PIPE', 110, 1080, 320, 110, 480, 1280, ss((u - 0.12) / 0.2), '#FFFFFF');
  g.restore(); vig(g, 0.35, 520, 1250); grain(g, u); }

// ---------- boards 2-4: a front cutaway of his neck, the vocal cords = two flaps across the airway ----------
// a = how open (0 shut, 1 wide), tr = tremble; returns the gap centre y
const WX0 = 330, WX1 = 750, WY0 = 430, WY1 = 1380, CY = 860;
function neck(g, a, tr, u) {
  g.fillStyle = SKIN; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(190, 1920); g.lineTo(215, 560); g.quadraticCurveTo(540, 170, 865, 560); g.lineTo(890, 1920); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = shade(SKIN, -0.15); g.beginPath(); g.moveTo(215, 560); g.quadraticCurveTo(540, 300, 865, 560); g.quadraticCurveTo(540, 420, 215, 560); g.fill();   // the jaw shadow
  g.save(); rr(g, WX0, WY0, WX1 - WX0, WY1 - WY0, 60); g.clip();
  g.fillStyle = lin(g, 0, WY0, 0, CY, [[0, '#F2A0B0'], [1, '#D8607A']]); g.fillRect(WX0, WY0, WX1 - WX0, CY - WY0 + 40);
  g.fillStyle = DEEP; g.fillRect(WX0, CY, WX1 - WX0, WY1 - CY);
  // the windpipe below the cords: a pale-blue tube with cartilage rings
  g.fillStyle = lin(g, 400, 0, 680, 0, [[0, '#8ACCE8'], [0.5, '#D8F2FF'], [1, '#8ACCE8']]); g.fillRect(400, CY + 40, 280, WY1 - CY); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(400, CY + 40, 280, WY1 - CY);
  for (let i = 0; i < 6; i++) { g.strokeStyle = 'rgba(60,110,160,0.8)'; g.lineWidth = 10; g.beginPath(); g.moveTo(404, CY + 110 + i * 85); g.quadraticCurveTo(540, CY + 140 + i * 85, 676, CY + 110 + i * 85); g.stroke(); }
  // the two cords: pearly flaps from the walls, tips meet in the middle when shut
  const gap = 6 + 230 * max(0, a), j = tr * 3 * sin(u * 60);
  for (const sd of [-1, 1]) { const wall = sd < 0 ? WX0 : WX1, tip = 540 + sd * gap / 2 + sd * j;
    g.fillStyle = lin(g, 0, CY - 40, 0, CY + 40, [[0, '#FFFFFF'], [1, '#E2C8D2']]); g.strokeStyle = INK; g.lineWidth = 7;
    g.beginPath(); g.moveTo(wall, CY - 46); g.lineTo(tip, CY - 8); g.quadraticCurveTo(tip + sd * 10, CY, tip, CY + 8); g.lineTo(wall, CY + 46); g.closePath(); g.fill(); g.stroke(); }
  g.restore();
  g.strokeStyle = INK; g.lineWidth = 12; rr(g, WX0, WY0, WX1 - WX0, WY1 - WY0, 60); g.stroke(); }

export function cordsBoard(g, u, o = {}) { const mode = o.mode || 'clamp', push = 1 + 0.06 * ss(u / 2.2);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A1A6A'], [1, '#140E3A']]); g.fillRect(0, 0, 1080, 1920);
  glow(g, 540, 860, 700, 'rgba(255,170,150,1)', 0.3);
  let a = 0, tr = 0, sh = 0, dropY = 600, dropOn = 1;
  if (mode === 'clamp') { const C = o.clampAt ?? 1.9, k = ss((u - C) / 0.09); a = (1 - k) * (0.85 + 0.08 * sin(u * 3)); sh = u > C ? 16 * exp(-(u - C) * 7) * sin((u - C) * 55) : 0; tr = u > C ? 0.5 : 0;
    dropY = 560 + 140 * ss((u - 0.1) / 0.9) + (u > C ? 120 * ss((u - C - 0.05) / 0.3) : 0); }
  if (mode === 'squeak') { a = 0.0; tr = 1; dropY = 800; }
  if (mode === 'open') { const O = o.openAt ?? 1.8, k = ss((u - O) / 0.16); a = 1.05 * k - 0.05 * ss((u - O - 0.16) / 0.3); tr = k < 0.5 ? 1.4 : 0.2; dropOn = 0; }
  g.save(); g.translate(540 + sh, 960); g.scale(push, push); g.translate(-540, -960);
  neck(g, a, tr, u);
  g.save(); rr(g, WX0, WY0, WX1 - WX0, WY1 - WY0, 60); g.clip();
  if (mode === 'clamp' && u > (o.clampAt ?? 1.9)) glow(g, 540, CY, 260, 'rgba(255,255,230,1)', 0.8 * max(0, 1 - (u - (o.clampAt ?? 1.9)) / 0.35));
  if (dropOn) drop(g, 540 + 6 * sin(u * 2.4), min(dropY, CY - 80), 44, 0.6 * sin(u * 9));
  if (mode === 'squeak') { for (const b of o.breaths || [0.2, 0.9]) { const d = u - b; if (d < 0 || d > 0.7) continue; const f = d / 0.7;
      for (let i = 0; i < 5; i++) { const y = lerp(CY - 220, CY + 420, (f * 1.6 + i / 5) % 1); g.strokeStyle = `rgba(220,245,255,${0.95 * sin(PI * f)})`; g.lineWidth = 5; g.beginPath(); g.moveTo(540, y); g.lineTo(540, y + 50); g.stroke(); } } }
  if (mode === 'open' && u > (o.openAt ?? 1.8)) { const k = ss((u - (o.openAt ?? 1.8)) / 0.4); for (let i = 0; i < 12; i++) { const ph = (u * 2.4 + i / 12) % 1, x = 540 + (i % 2 ? 1 : -1) * (15 + (i * 23) % 100) * k, y = lerp(WY0 + 20, WY1, ph);
      g.strokeStyle = `rgba(150,225,255,${0.95 * k * sin(PI * ph)})`; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y - 90); g.lineTo(x, y); g.stroke(); } }
  g.restore();
  if (mode === 'squeak') for (const b of o.breaths || [0.2, 0.9]) { const d = u - b; if (d < 0 || d > 0.7) continue; const f = d / 0.7;   // the squeak: sound rings from the slit, out across the neck
    for (let i = 0; i < 3; i++) { const q = (f + i * 0.25) % 1, r = 50 + 330 * q; g.strokeStyle = `rgba(255,230,90,${0.95 * (1 - q)})`; g.lineWidth = 12; g.beginPath(); g.arc(540, CY, r, -PI * 0.92, -PI * 0.08); g.stroke(); g.beginPath(); g.arc(540, CY, r, PI * 0.08, PI * 0.92); g.stroke(); } }
  g.restore();
  if (mode === 'open') { const O = o.openAt ?? 1.8, done = cl(u / O), cx = 540, cy = 230, R = 105;   // a stopwatch: the hand sweeps, the ticks light up
    g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill(); g.stroke(); rr(g, cx - 22, cy - R - 34, 44, 30, 8); g.fillStyle = '#FFE14A'; g.fill(); g.stroke();
    for (let i = 0; i < 12; i++) { const ang = -PI / 2 + i / 12 * 2 * PI; g.strokeStyle = i / 12 < done ? '#E8443A' : '#C8C8D8'; g.lineWidth = 9; g.beginPath(); g.moveTo(cx + cos(ang) * (R - 30), cy + sin(ang) * (R - 30)); g.lineTo(cx + cos(ang) * (R - 12), cy + sin(ang) * (R - 12)); g.stroke(); }
    const ha = -PI / 2 + done * 2 * PI; g.strokeStyle = INK; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + cos(ha) * (R - 22), cy + sin(ha) * (R - 22)); g.stroke(); }
  if (mode === 'clamp') tag(g, 'VOCAL CORDS', 330, 140, 420, 116, 450, 850, ss((u - 0.25) / 0.25));
  if (mode === 'open' && u > (o.openAt ?? 1.8)) tag(g, 'AIR', 760, 980, 240, 110, 560, 1080, ss((u - (o.openAt ?? 1.8) - 0.15) / 0.2), '#9AE0FF');
  vig(g, 0.35, 520, 1250); grain(g, u); }
