// kit/lib/boards259.js (W3f 12-18): s259 "What If You Swallowed Your Spit Wrong" boards + 2D props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s259-swallowed-spit-wrong\facts.md, Cleveland Clinic + Mayo 'laryngospasm'): spit going into the airway makes the vocal cords clamp shut;
// breathing in is hard and makes a high squeak (stridor); after seconds the cords let go on their own. No numbers on screen.
//   pipeBoard   side cutaway of his head + neck: the FOOD PIPE behind, the WINDPIPE in front; a spit drop slides off the tongue into the windpipe
//   cordsBoard  looking down his throat (a scope view): the two vocal cords. o.mode 'clamp' (snap shut at o.clampAt, the drop lands on top),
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
  tag(g, 'WINDPIPE', 700, 1470, 330, 110, 640, 1300, ss((u - 0.12) / 0.2));
  tag(g, 'FOOD PIPE', 60, 1250, 330, 110, 470, 1300, ss((u - 0.12) / 0.2), '#FFFFFF');
  g.restore(); vig(g, 0.35, 520, 1250); grain(g, u); }

// ---------- boards 2-4: looking down his throat at the vocal cords ----------
// a = how open (0 shut, 1 wide V), tr = tremble
function cords(g, a, tr, u) { const cx = 540, top = 640, bot = 1240, sp = 30 + 170 * a;
  // pink throat walls (the scope view)
  g.fillStyle = rad(g, cx, 930, 40, 520, [[0, '#F29AA8'], [0.6, '#D8607A'], [1, '#5A1830']], cx, 930); g.beginPath(); g.arc(cx, 930, 500, 0, 7); g.fill();
  // the dark airway between the cords
  g.fillStyle = '#16060E'; g.beginPath(); g.moveTo(cx, top + 30); g.lineTo(cx + sp, bot); g.quadraticCurveTo(cx, bot + 70, cx - sp, bot); g.closePath(); g.fill();
  if (a > 0.3) { g.save(); g.globalAlpha = cl((a - 0.3) * 1.5) * 0.6; g.strokeStyle = '#3A1828'; g.lineWidth = 10; for (let i = 1; i < 4; i++) { g.beginPath(); g.ellipse(cx, bot - 40 - i * 110, sp * (0.3 + 0.2 * i) * 0.8, 18, 0, 0, PI); g.stroke(); } g.restore(); }
  // the two cords (pearly bands), each hinged at the top
  for (const s of [-1, 1]) { const j = tr * sin(u * 60 + s) * 3, ox = s * (sp + 4) + j;
    g.fillStyle = lin(g, cx + s * 20, 0, cx + ox + s * 80, 0, [[0, '#FFFFFF'], [1, '#E2C8D2']]); g.strokeStyle = INK; g.lineWidth = 8;
    g.beginPath(); g.moveTo(cx + s * 4, top); g.lineTo(cx + ox, bot); g.lineTo(cx + ox + s * 90, bot - 10); g.lineTo(cx + s * 70, top + 20); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = 'rgba(200,150,170,0.8)'; g.lineWidth = 4; g.beginPath(); g.moveTo(cx + s * 30, top + 80); g.lineTo(cx + ox + s * 45, bot - 40); g.stroke(); }
  // the bumps at the back (top of the view) + the round opening ring
  g.fillStyle = '#E8788A'; g.strokeStyle = INK; g.lineWidth = 7; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * 110, top - 50, 90, 70, 0, 0, 7); g.fill(); g.stroke(); }
  g.strokeStyle = INK; g.lineWidth = 18; g.beginPath(); g.arc(cx, 930, 500, 0, 7); g.stroke();
  g.strokeStyle = '#F6D0B0'; g.lineWidth = 8; g.beginPath(); g.arc(cx, 930, 515, 0, 7); g.stroke(); }

export function cordsBoard(g, u, o = {}) { const mode = o.mode || 'clamp', push = 1 + 0.06 * ss(u / 2.2);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A1A6A'], [1, '#140E3A']]); g.fillRect(0, 0, 1080, 1920);
  glow(g, 540, 930, 700, 'rgba(255,170,150,1)', 0.3);
  let a = 0, tr = 0, sh = 0, dropY = 470, dropOn = 1;
  if (mode === 'clamp') { const C = o.clampAt ?? 1.9, k = ss((u - C) / 0.09); a = 1 - k + 0.05 * sin(u * 3) * (1 - k); sh = u > C ? 16 * exp(-(u - C) * 7) * sin((u - C) * 55) : 0; tr = u > C ? 0.5 : 0;
    dropY = 470 + 90 * ss((u - 0.1) / 0.8) + (u > C ? 60 * ss((u - C - 0.1) / 0.25) : 0); }
  if (mode === 'squeak') { a = 0.02; tr = 1; dropY = 600; }
  if (mode === 'open') { const O = o.openAt ?? 1.8, k = ss((u - O) / 0.16); a = 1.08 * k - 0.08 * ss((u - O - 0.16) / 0.3); tr = k < 0.5 ? 1.4 : 0.2; dropOn = 0; }
  g.save(); g.translate(540 + sh, 960); g.scale(push, push); g.translate(-540, -960);
  cords(g, max(0, a), tr, u);
  if (mode === 'clamp' && u > (o.clampAt ?? 1.9)) glow(g, 540, 950, 320, 'rgba(255,255,230,1)', 0.8 * max(0, 1 - (u - (o.clampAt ?? 1.9)) / 0.35));
  if (dropOn) drop(g, 540 + 8 * sin(u * 2.4), dropY, 46, 0.6 * sin(u * 9));
  if (mode === 'squeak') { for (const b of o.breaths || [0.2, 0.9]) { const d = u - b; if (d < 0 || d > 0.7) continue; const f = d / 0.7;
      for (let i = 0; i < 6; i++) { const y = lerp(640, 1240, (f * 1.6 + i / 6) % 1); g.strokeStyle = `rgba(200,240,255,${0.9 * sin(PI * f)})`; g.lineWidth = 6; g.beginPath(); g.moveTo(540, y); g.lineTo(540, y + 60); g.stroke(); }
      for (let i = 0; i < 3; i++) { const r = 60 + 260 * ((f + i * 0.25) % 1); g.strokeStyle = `rgba(255,230,90,${0.9 * (1 - ((f + i * 0.25) % 1))})`; g.lineWidth = 12; g.beginPath(); g.arc(540, 700, r, -PI * 0.85, -PI * 0.15); g.stroke(); } } }
  if (mode === 'open') { const O = o.openAt ?? 1.8, n = 12, done = cl(u / O);   // the seconds ring around the scope: ticks light up one by one
    for (let i = 0; i < n; i++) { const on = i / n < done, ang = -PI / 2 + i / n * 2 * PI; g.strokeStyle = on ? '#FFE14A' : 'rgba(255,255,255,0.25)'; g.lineWidth = 16; g.lineCap = 'round';
      g.beginPath(); g.moveTo(540 + cos(ang) * 560, 930 + sin(ang) * 560); g.lineTo(540 + cos(ang) * 610, 930 + sin(ang) * 610); g.stroke(); }
    if (u > O) { const k = ss((u - O) / 0.4); for (let i = 0; i < 12; i++) { const ph = (u * 2.4 + i / 12) % 1, x = 540 + (i % 2 ? 1 : -1) * (20 + (i * 23) % 110) * k, y = lerp(380, 1250, ph);
      g.strokeStyle = `rgba(150,225,255,${0.95 * k * sin(PI * ph)})`; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y - 90); g.lineTo(x, y); g.stroke(); } } }
  g.restore();
  if (mode === 'clamp') tag(g, 'VOCAL CORDS', 330, 1540, 420, 116, 470, 1150, ss((u - 0.25) / 0.25));
  if (mode === 'open' && u > (o.openAt ?? 1.8)) tag(g, 'AIR', 420, 1560, 240, 110, 540, 1180, ss((u - (o.openAt ?? 1.8) - 0.15) / 0.2), '#9AE0FF');
  vig(g, 0.35, 520, 1250); grain(g, u); }
