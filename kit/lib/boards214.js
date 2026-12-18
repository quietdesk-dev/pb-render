// kit/lib/boards214.js (W1a, 2026-12-17): s214 "What If You Got Popcorn Stuck in Your Teeth" boards + props. Every label through fitText.
//   mouthBoard {mode: stuck|dig, stuckAt, cutAt}  his open mouth close: a popcorn hull wedges between the back molars, the tongue pokes it / a metal nail digs, slips, nicks the gum
//   bloodBoard {slipAt}     a gum cross-section: germs at the nick slip down into a red blood vessel and ride the flow away
//   nightBoard {}           the nightstand at 3:00 AM: the clock, a water glass, the sweat-soaked pillow; the weekday strip flips (every night)
//   heartBoard {reachAt}    a beating heart; germs ride a vessel in and reach it (a sick glow)
//   valveBoard {growAt}     inside: a heart valve's three flaps open + shut; green germ clumps grow on the flap edges
//   clock7Board {}          the OR wall clock: the hands sweep seven hours, a 7 HOURS tag
//   lobbyBoard {}           the movie theater lobby a month later: NOW SHOWING, the popcorn machine, a LARGE bucket slides onto the counter
//   kernelBoard {}          his fingers hold up ONE kernel in the theater glow (one kernel at a time)
//   popBowl / bucket / theater / nailProp  props + the theater set paint (drawn under people on a plate)
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
import { germ } from './boards201.js';
const { sin, cos, max, min, PI, abs, floor } = Math;
export const SKIN214 = '#B97C55';

// ---------- small pieces ----------
export function kernel(g, x, y, r, rot = 0, burnt = 0) { g.save(); g.translate(x, y); g.rotate(rot);
  g.fillStyle = INK; for (const [a, b, c] of [[-0.45, -0.2, 0.62], [0.4, -0.3, 0.6], [0, 0.32, 0.64], [-0.1, -0.5, 0.5]]) { g.beginPath(); g.arc(a * r, b * r, (c + 0.08) * r, 0, 7); g.fill(); }
  for (const [a, b, c] of [[-0.45, -0.2, 0.62], [0.4, -0.3, 0.6], [0, 0.32, 0.64], [-0.1, -0.5, 0.5]]) { g.fillStyle = burnt ? '#E8C27A' : '#FFF6DC'; g.beginPath(); g.arc(a * r, b * r, c * r, 0, 7); g.fill(); }
  g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.arc(-0.5 * r, -0.4 * r, 0.22 * r, 0, 7); g.fill(); g.fillStyle = '#F2B233'; g.beginPath(); g.arc(0.1 * r, 0.55 * r, 0.22 * r, 0, 7); g.fill(); g.restore(); }
export function hull(g, x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = INK; g.beginPath(); g.moveTo(-34, -6); g.quadraticCurveTo(0, -26, 36, -4); g.quadraticCurveTo(4, 14, -34, -6); g.fill();
  g.fillStyle = '#E8A23A'; g.beginPath(); g.moveTo(-28, -6); g.quadraticCurveTo(0, -20, 30, -4); g.quadraticCurveTo(4, 8, -28, -6); g.fill(); g.fillStyle = 'rgba(255,240,200,0.8)'; g.beginPath(); g.ellipse(-4, -9, 12, 3, -0.15, 0, 7); g.fill(); g.restore(); }
export function nailProp(g, x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineCap = 'round';
  g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(-120, 0); g.lineTo(110, 0); g.stroke(); g.strokeStyle = '#C8D0DA'; g.lineWidth = 9; g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-110, -2); g.lineTo(90, -2); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.moveTo(108, -8); g.lineTo(140, 0); g.lineTo(108, 8); g.fill(); g.fillStyle = INK; g.beginPath(); g.roundRect(-136, -22, 22, 44, 5); g.fill(); g.fillStyle = '#AEB8C4'; g.beginPath(); g.roundRect(-132, -18, 14, 36, 4); g.fill(); g.restore(); }
export function popBowl(g, x, y, s, u) { g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(6, 70, 130, 22, 0, 0, 7); g.fill();
  for (let i = 0; i < 14; i++) kernel(g, -95 + (i % 7) * 32 + (i > 6 ? 14 : 0), -18 - (i > 6 ? 26 : 0) + 6 * rnd(i), 21, rnd(i + 2) * 3);
  g.fillStyle = INK; g.beginPath(); g.moveTo(-128, -14); g.lineTo(128, -14); g.quadraticCurveTo(118, 78, 0, 80); g.quadraticCurveTo(-118, 78, -128, -14); g.fill();
  g.fillStyle = lin(g, 0, -14, 0, 76, [[0, '#E8503A'], [1, '#A82E24']]); g.beginPath(); g.moveTo(-119, -8); g.lineTo(119, -8); g.quadraticCurveTo(110, 70, 0, 72); g.quadraticCurveTo(-110, 70, -119, -8); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(-60, 18, 30, 10, -0.3, 0, 7); g.fill(); g.restore(); }
export function bucket(g, x, y, s, u, full = 1) { g.save(); g.translate(x, y); g.scale(s, s);
  for (let i = 0; i < 16; i++) kernel(g, -78 + (i % 6) * 31 + (floor(i / 6) % 2) * 14, -122 - floor(i / 6) * 22 + 8 * rnd(i), 22, rnd(i + 5) * 3);
  g.fillStyle = INK; g.beginPath(); g.moveTo(-100, -120); g.lineTo(100, -120); g.lineTo(76, 110); g.lineTo(-76, 110); g.closePath(); g.fill();
  g.save(); g.beginPath(); g.moveTo(-92, -112); g.lineTo(92, -112); g.lineTo(69, 102); g.lineTo(-69, 102); g.closePath(); g.clip(); g.fillStyle = '#FFF8EE'; g.fillRect(-100, -120, 200, 230);
  g.fillStyle = '#E8302A'; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(i * 30 - 9, -120); g.lineTo(i * 30 + 9, -120); g.lineTo(i * 23 + 7, 110); g.lineTo(i * 23 - 7, 110); g.fill(); }
  g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(30, -120, 80, 230); g.restore();
  g.fillStyle = INK; g.beginPath(); g.roundRect(-56, -40, 112, 64, 10); g.fill(); g.fillStyle = '#FFE14A'; g.beginPath(); g.roundRect(-50, -34, 100, 52, 8); g.fill();
  fitText(g, 'LARGE', 0, -8, 92, 40, { col: '#120e18' }); g.restore(); }

// the mouth (a close of HIS mouth: medium-brown skin, open wide)
function mouthBase(g, u, o) { const sk = o.skin || SKIN214, op = 0.92 + 0.05 * sin(u * 2.1);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, shade(sk, 0.08)], [1, shade(sk, -0.12)]]); g.fillRect(0, 0, 1080, 1920);
  glow(g, 380, 520, 520, 'rgba(255,230,200,0.5)', 0.6);
  g.fillStyle = 'rgba(60,30,20,0.25)'; for (let i = 0; i < 70; i++) { g.beginPath(); g.arc(160 + rnd(i) * 760, 1440 + rnd(i + 9) * 300, 3, 0, 7); g.fill(); }   // stubble
  const cx = 540, cy = 960, RX = 470, RY = 520 * op;
  g.fillStyle = INK; g.beginPath(); g.ellipse(cx, cy, RX + 70, RY + 70, 0, 0, 7); g.fill(); g.fillStyle = '#9A4A42'; g.beginPath(); g.ellipse(cx, cy, RX + 56, RY + 56, 0, 0, 7); g.fill();   // lips
  g.fillStyle = 'rgba(255,255,255,0.25)'; g.beginPath(); g.ellipse(cx - 160, cy - RY - 30, 140, 16, -0.1, 0, 7); g.fill();
  g.save(); g.beginPath(); g.ellipse(cx, cy, RX, RY, 0, 0, 7); g.clip();
  g.fillStyle = rad(g, cx, cy + 80, 40, RX * 1.2, [[0, '#3A0A12'], [1, '#7A1E2A']]); g.fillRect(0, 0, 1080, 1920);
  // gums + teeth (top + bottom rows, molars at the right = the back)
  const row = (y0, dir) => { g.fillStyle = INK; g.fillRect(cx - RX, y0 - dir * 30, 2 * RX, dir * 150); g.fillStyle = '#E87A86'; g.beginPath(); g.rect(cx - RX, y0 - dir * 24, 2 * RX, dir * 120); g.fill();
    const W = [74, 78, 84, 96, 112, 120, 124]; let x = cx - RX + 24; const T = [];
    for (let i = 0; i < W.length; i++) { const w = W[i], h = 120 - i * 6, ty = y0 + dir * 18; g.fillStyle = INK; g.beginPath(); g.roundRect(x - 4, dir > 0 ? ty - 4 : ty - h - 4, w + 8, h + 8, 22); g.fill();
      g.fillStyle = lin(g, x, 0, x + w, 0, [[0, '#FFFFFF'], [1, '#E8E2D2']]); g.beginPath(); g.roundRect(x, dir > 0 ? ty : ty - h, w, h, 20); g.fill(); T.push([x, w, ty, h]); x += w + 6; }
    return T; };
  const top = row(cy - RY + 60, 1), bot = row(cy + RY - 60, -1);
  return { cx, cy, RX, RY, top, bot, clipEnd: () => g.restore() }; }
export function mouthBoard(g, u, o = {}) { const M = mouthBase(g, u, o), mode = o.mode || 'stuck', b = M.bot, gap = [b[4][0] + b[4][1] + 3, b[4][2] - 70];   // between the 5th + 6th lower teeth
  // the tongue (pokes toward the hull in 'stuck')
  const poke = mode === 'stuck' ? ss((u - (o.stuckAt ?? 0.6) - 0.25) / 0.3) * (0.6 + 0.4 * sin(u * 9)) : 0.2 + 0.1 * sin(u * 3);
  g.fillStyle = INK; g.beginPath(); g.ellipse(M.cx - 40 + 170 * poke, M.cy + 170 - 20 * poke, 330, 170, -0.12 * poke, 0, 7); g.fill();
  g.fillStyle = lin(g, 0, M.cy, 0, M.cy + 300, [[0, '#F07A88'], [1, '#C24A5A']]); g.beginPath(); g.ellipse(M.cx - 40 + 170 * poke, M.cy + 176 - 20 * poke, 318, 158, -0.12 * poke, 0, 7); g.fill();
  g.strokeStyle = 'rgba(120,20,40,0.5)'; g.lineWidth = 6; g.beginPath(); g.moveTo(M.cx - 260 + 170 * poke, M.cy + 170); g.quadraticCurveTo(M.cx + 170 * poke, M.cy + 120, M.cx + 200 + 170 * poke, M.cy + 160); g.stroke();
  if (mode === 'stuck') { const k = ss((u - (o.stuckAt ?? 0.6) + 0.35) / 0.35), x = lerp(240, gap[0], k), y = lerp(260, gap[1], k) - 140 * sin(PI * k), rot = lerp(-2, 1.35, k);
    hull(g, x, y, 1.6, rot); if (k >= 1) { const w = 0.5 + 0.5 * sin(u * 14); g.strokeStyle = `rgba(255,240,120,${0.8 * w})`; g.lineWidth = 7; for (const a of [-0.6, 0, 0.6]) { g.beginPath(); g.moveTo(gap[0] + cos(a - PI / 2) * 70, gap[1] + sin(a - PI / 2) * 70); g.lineTo(gap[0] + cos(a - PI / 2) * 110, gap[1] + sin(a - PI / 2) * 110); g.stroke(); } } }
  else { const cut = o.cutAt ?? 1.1, sl = ss((u - cut) / 0.12), back = ss((u - cut - 0.25) / 0.3), jig = (1 - sl) * 10 * sin(u * 34);
    hull(g, gap[0], gap[1] + 30 * sl, 1.6, 1.35 + 0.2 * sl);
    if (sl > 0) { const a = cl((u - cut) / 0.15); g.fillStyle = INK; g.beginPath(); g.ellipse(gap[0] - 10, gap[1] + 112, 46 * a, 16 * a, 0.2, 0, 7); g.fill(); g.fillStyle = '#E2242C'; g.beginPath(); g.ellipse(gap[0] - 10, gap[1] + 112, 40 * a, 11 * a, 0.2, 0, 7); g.fill();
      glow(g, gap[0], gap[1] + 110, 260, 'rgba(255,60,60,0.9)', 0.8 * (1 - ss((u - cut - 0.2) / 0.6)) + 0.2); }
    nailProp(g, gap[0] + 230 + 40 * back + 0 * jig, gap[1] - 40 + 130 * sl - 60 * back + jig, 1.5, PI + 0.35 + 0.25 * sl); }
  M.clipEnd(); grain(g, u); vig(g, 0.45); }

// the gum + the blood vessel: germs slip from the nick into the blood
export function bloodBoard(g, u, o = {}) { const SL = o.slipAt ?? 0.5, flow = u * 260;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#F4A6B0'], [0.5, '#E07888'], [1, '#B8485A']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.ellipse(rnd(i) * 1080, rnd(i + 3) * 1920, 50 + 40 * rnd(i + 7), 30, rnd(i) * 3, 0, 7); g.fill(); }   // tissue cells
  // the tooth at the top + the gum line + the nick
  g.fillStyle = INK; g.beginPath(); g.roundRect(170, -60, 520, 400, 90); g.fill(); g.fillStyle = lin(g, 170, 0, 690, 0, [[0, '#FFFFFF'], [1, '#E2DCCC']]); g.beginPath(); g.roundRect(184, -60, 492, 386, 80); g.fill();
  g.fillStyle = INK; g.beginPath(); g.moveTo(0, 300); g.quadraticCurveTo(430, 420, 1080, 300); g.lineTo(1080, 330); g.quadraticCurveTo(430, 450, 0, 330); g.fill();
  const N = [760, 360]; g.fillStyle = INK; g.beginPath(); g.moveTo(N[0] - 60, N[1] - 20); g.lineTo(N[0], N[1] + 170); g.lineTo(N[0] + 60, N[1] - 20); g.fill(); g.fillStyle = '#D21E2A'; g.beginPath(); g.moveTo(N[0] - 44, N[1] - 14); g.lineTo(N[0], N[1] + 150); g.lineTo(N[0] + 44, N[1] - 14); g.fill();
  glow(g, N[0], N[1] + 60, 200, 'rgba(255,60,60,0.8)', 0.5);
  // the vessel: a fat red tube across the lower half, red cells flowing right
  const VY = 1300, VH = 300; g.fillStyle = INK; g.fillRect(0, VY - VH / 2 - 16, 1080, VH + 32); g.fillStyle = lin(g, 0, VY - VH / 2, 0, VY + VH / 2, [[0, '#E8303A'], [0.5, '#B8121E'], [1, '#7A0A14']]); g.fillRect(0, VY - VH / 2, 1080, VH);
  g.fillStyle = 'rgba(255,255,255,0.22)'; g.fillRect(0, VY - VH / 2 + 18, 1080, 20);
  for (let i = 0; i < 12; i++) { const x = fr((i * 0.137 + flow / 1300)) * 1300 - 110, y = VY - 90 + (i * 61) % 180; g.fillStyle = INK; g.beginPath(); g.ellipse(x, y, 52, 30, 0.2 * sin(i), 0, 7); g.fill(); g.fillStyle = '#FF4A52'; g.beginPath(); g.ellipse(x, y, 46, 25, 0.2 * sin(i), 0, 7); g.fill(); g.fillStyle = '#C21E2A'; g.beginPath(); g.ellipse(x, y, 20, 9, 0.2 * sin(i), 0, 7); g.fill(); }
  // germs: wait at the nick, slip down through the tissue, then ride the flow right
  for (let i = 0; i < 6; i++) { const d = 0.12 * i, k = ss((u - SL - d) / 0.45), ride = max(0, u - SL - d - 0.45) * 420, x = N[0] - 50 + (i % 3) * 50 + ride, y = lerp(N[1] + 40 + (i > 2 ? 60 : 0), VY - 40 + (i % 3) * 40, k) + 6 * sin(u * 7 + i);
    if (x < 1160) germ(g, x, y, 42, u + i); }
  grain(g, u); vig(g, 0.35); }

// the nightstand at 3:00 AM: every night
export function nightBoard(g, u, o = {}) { const days = ['MON', 'TUE', 'WED', 'THU', 'FRI'], di = min(days.length - 1, floor(u / 0.28));
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A3A9A'], [1, '#5A3AA8']]); g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = INK; g.beginPath(); g.roundRect(620, 140, 340, 460, 16); g.fill(); g.fillStyle = '#1A2460'; g.beginPath(); g.roundRect(636, 156, 308, 428, 10); g.fill();   // the window + moon
  g.fillStyle = '#FFF2B0'; g.beginPath(); g.arc(800, 300, 70, 0, 7); g.fill(); glow(g, 800, 300, 260, 'rgba(255,240,170,0.6)', 0.7); g.fillStyle = INK; g.fillRect(784, 156, 12, 428); g.fillRect(636, 364, 308, 12);
  // the pillow + the soaked sheet (left), dark sweat patches spreading
  g.fillStyle = INK; g.beginPath(); g.roundRect(-80, 900, 640, 330, 140); g.fill(); g.fillStyle = '#F2F0FA'; g.beginPath(); g.roundRect(-70, 912, 618, 306, 130); g.fill();
  g.fillStyle = INK; g.fillRect(-20, 1200, 700, 760); g.fillStyle = '#8FB8F0'; g.fillRect(-20, 1216, 684, 760);
  const wet = 0.7 + 0.3 * ss(u / 1.0); g.fillStyle = `rgba(40,70,150,${0.45 * wet})`; for (const [x, y, rx, ry] of [[250, 1060, 200 * wet, 90 * wet], [300, 1450, 260 * wet, 150 * wet], [180, 1700, 160 * wet, 120 * wet]]) { g.beginPath(); g.ellipse(x, y, rx, ry, 0.2, 0, 7); g.fill(); }
  for (let i = 0; i < 5; i++) { const q = fr(u * 0.9 + i / 5), x = 120 + i * 90, y = 980 + q * 420; g.fillStyle = `rgba(160,220,255,${1 - q})`; g.beginPath(); g.moveTo(x, y - 26); g.quadraticCurveTo(x + 16, y, x, y + 14); g.quadraticCurveTo(x - 16, y, x, y - 26); g.fill(); }
  // the nightstand + the clock + a glass of water
  g.fillStyle = INK; g.fillRect(560, 1180, 560, 760); g.fillStyle = lin(g, 560, 0, 1080, 0, [[0, '#C8783A'], [1, '#8A4A22']]); g.fillRect(576, 1196, 520, 740); g.fillStyle = shade('#C8783A', 0.2); g.fillRect(576, 1196, 520, 22);
  g.fillStyle = INK; g.beginPath(); g.roundRect(600, 900, 400, 270, 40); g.fill(); g.fillStyle = '#2A2A34'; g.beginPath(); g.roundRect(614, 914, 372, 242, 30); g.fill();
  g.fillStyle = '#100808'; g.beginPath(); g.roundRect(640, 944, 320, 150, 16); g.fill(); glow(g, 800, 1020, 260, 'rgba(255,40,40,0.75)', 0.55);
  fitText(g, '3:00', 800, 1020, 290, 128, { col: '#FF3A3A', font: '700 {px}px "Courier New", monospace' });
  g.fillStyle = INK; g.beginPath(); g.roundRect(700, 1100, 200, 50, 10); g.fill(); g.fillStyle = '#FFE14A'; g.beginPath(); g.roundRect(706, 1106, 188, 38, 8); g.fill();
  fitText(g, days[di], 800, 1125, 170, 34, { col: '#120e18' });
  g.fillStyle = INK; g.beginPath(); g.moveTo(880, 1180); g.lineTo(1010, 1180); g.lineTo(996, 960); g.lineTo(894, 960); g.fill(); g.fillStyle = 'rgba(190,230,255,0.85)'; g.beginPath(); g.moveTo(890, 1172); g.lineTo(1000, 1172); g.lineTo(988, 1040); g.lineTo(902, 1040); g.fill();
  grain(g, u); vig(g, 0.3); }

// a beating heart; germs ride a vessel in
function heartShape(g, cx, cy, s) { g.save(); g.translate(cx, cy); g.scale(s, s); g.beginPath(); g.moveTo(0, 300); g.bezierCurveTo(-260, 120, -330, -120, -170, -230); g.bezierCurveTo(-80, -290, -10, -240, 0, -170); g.bezierCurveTo(30, -260, 150, -290, 220, -200); g.bezierCurveTo(330, -80, 230, 140, 0, 300); g.closePath(); g.restore(); }
export function heartBoard(g, u, o = {}) { const RA = o.reachAt ?? 0.65, beat = 1 + 0.045 * max(0, sin(u * 2 * PI * 1.3)) ** 6, CX = 560, CY = 900, sick = ss((u - RA) / 0.5);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#FF8A6A'], [1, '#C83A5A']]); g.fillRect(0, 0, 1080, 1920); glow(g, CX, CY, 700, 'rgba(255,220,180,0.6)', 0.7);
  // the vessels: the aorta arch + the incoming vein from the lower left
  g.lineCap = 'round'; for (const [c, w] of [[INK, 150], ['#5A7ADA', 124]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(-60, 1700); g.quadraticCurveTo(160, 1300, CX - 200, CY + 160); g.stroke(); }
  for (const [c, w] of [[INK, 150], ['#E8403A', 124]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(CX + 40, CY - 220); g.quadraticCurveTo(CX + 60, CY - 560, CX + 300, CY - 480); g.lineTo(CX + 330, CY - 260); g.stroke(); }
  g.save(); g.translate(CX, CY); g.scale(beat, beat); g.translate(-CX, -CY);
  heartShape(g, CX, CY, 1.55); g.fillStyle = INK; g.fill(); heartShape(g, CX, CY, 1.48); g.fillStyle = rad(g, CX - 120, CY - 120, 40, 520, [[0, '#FF6A5A'], [1, '#B8162A']]); g.fill();
  g.strokeStyle = 'rgba(120,10,30,0.6)'; g.lineWidth = 10; g.beginPath(); g.moveTo(CX + 20, CY - 240); g.quadraticCurveTo(CX - 60, CY + 60, CX + 20, CY + 400); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(CX - 220, CY - 160, 90, 40, -0.6, 0, 7); g.fill();
  if (sick > 0) glow(g, CX - 60, CY + 120, 360, 'rgba(120,255,80,0.8)', 0.55 * sick);
  g.restore();
  // germs ride the vein in and sink into the heart
  for (let i = 0; i < 5; i++) { const k = cl((u + 0.15 - i * 0.12) / (RA + 0.1)), x = lerp(0, CX - 200, k), y = lerp(1660, CY + 160, k) - 240 * sin(PI * k) * 0.5, inside = ss((u - RA - i * 0.08) / 0.3);
    germ(g, lerp(x, CX - 80 + (i - 2) * 70, inside), lerp(y, CY + 120 + (i % 2) * 60, inside), 40 * (1 - 0.3 * inside), u + i); }
  grain(g, u); vig(g, 0.3); }
// inside the heart: a valve's three flaps open + shut; germ clumps grow on the flap edges
export function valveBoard(g, u, o = {}) { const GA = o.growAt ?? 0.35, open = 0.5 + 0.5 * sin(u * 2 * PI * 1.1), grow = ss((u - GA) / 1.1), CX = 540, CY = 930, R = 400;
  g.fillStyle = rad(g, CX, CY, 100, 1100, [[0, '#FF9A8A'], [1, '#B8304A']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 18; i++) { g.strokeStyle = 'rgba(140,20,50,0.35)'; g.lineWidth = 8; g.beginPath(); const a = i / 18 * 2 * PI; g.moveTo(CX + cos(a) * (R + 60), CY + sin(a) * (R + 60)); g.lineTo(CX + cos(a) * 1000, CY + sin(a) * 1000); g.stroke(); }   // muscle
  g.fillStyle = INK; g.beginPath(); g.arc(CX, CY, R + 34, 0, 7); g.fill(); g.fillStyle = '#E8A0A8'; g.beginPath(); g.arc(CX, CY, R + 20, 0, 7); g.fill(); g.fillStyle = '#3A0A16'; g.beginPath(); g.arc(CX, CY, R, 0, 7); g.fill();
  for (let i = 0; i < 3; i++) { const a0 = -PI / 2 + i * 2 * PI / 3, a1 = a0 + 2 * PI / 3, am = (a0 + a1) / 2, tipD = R * (0.06 + 0.5 * open), tip = [CX + cos(am) * tipD, CY + sin(am) * tipD];
    g.fillStyle = INK; g.beginPath(); g.moveTo(CX + cos(a0) * R, CY + sin(a0) * R); g.arc(CX, CY, R, a0, a1); g.quadraticCurveTo(CX + cos(am) * (tipD + 40), CY + sin(am) * (tipD + 40), tip[0], tip[1]); g.closePath(); g.fill();
    g.fillStyle = lin(g, CX + cos(am) * R, CY + sin(am) * R, tip[0], tip[1], [[0, '#FFC8C0'], [1, '#F08A90']]); g.beginPath(); g.moveTo(CX + cos(a0 + 0.04) * (R - 10), CY + sin(a0 + 0.04) * (R - 10)); g.arc(CX, CY, R - 10, a0 + 0.04, a1 - 0.04); g.quadraticCurveTo(CX + cos(am) * (tipD + 50), CY + sin(am) * (tipD + 50), tip[0] + cos(am) * 14, tip[1] + sin(am) * 14); g.closePath(); g.fill();
    for (let j = 0; j < 3; j++) { const s = (j - 1) * 0.28, d = tipD + 60 + 40 * abs(j - 1), gx = CX + cos(am + s) * d, gy = CY + sin(am + s) * d, r = 46 * grow * (0.8 + 0.3 * rnd(i * 3 + j)); if (r > 3) germ(g, gx, gy, r, u + i + j); } }
  if (grow > 0) glow(g, CX, CY, 520, 'rgba(120,255,80,0.6)', 0.35 * grow);
  grain(g, u); vig(g, 0.35); }

// the OR wall clock: seven hours go by
export function clock7Board(g, u, o = {}) { const k = ss((u - 0.05) / 0.85), mins = 8 * 60 + 420 * k, CX = 540, CY = 860, R = 330, pop = ss((u - 0.55) / 0.25);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#3ACAC0'], [1, '#1A8A9A']]); g.fillRect(0, 0, 1080, 1920);
  g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 4; for (let x = 0; x < 1080; x += 120) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1920); g.stroke(); } for (let y = 0; y < 1920; y += 120) { g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); }
  glow(g, CX, CY, 600, 'rgba(255,255,240,0.7)', 0.6);
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.arc(CX + 24, CY + 30, R + 40, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(CX, CY, R + 40, 0, 7); g.fill(); g.fillStyle = '#E8ECF2'; g.beginPath(); g.arc(CX, CY, R + 26, 0, 7); g.fill();
  g.fillStyle = rad(g, CX - 80, CY - 90, 20, R, [[0, '#FFFFFF'], [1, '#DCD8CC']]); g.beginPath(); g.arc(CX, CY, R, 0, 7); g.fill();
  for (let i = 0; i < 60; i++) { const a = i / 60 * 2 * PI, L = i % 5 ? 18 : 46; g.strokeStyle = INK; g.lineWidth = i % 5 ? 5 : 12; g.beginPath(); g.moveTo(CX + sin(a) * (R - 16), CY - cos(a) * (R - 16)); g.lineTo(CX + sin(a) * (R - 16 - L), CY - cos(a) * (R - 16 - L)); g.stroke(); }
  // a swept arc = the seven hours that went by
  g.fillStyle = 'rgba(255,90,60,0.35)'; g.beginPath(); g.moveTo(CX, CY); g.arc(CX, CY, R * 0.72, -PI / 2 + (8 / 12) * 2 * PI, -PI / 2 + ((mins / 60) / 12) * 2 * PI); g.closePath(); g.fill();
  const hand = (a, L, w, c) => { g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = w + 10; g.beginPath(); g.moveTo(CX, CY); g.lineTo(CX + sin(a) * L, CY - cos(a) * L); g.stroke(); g.strokeStyle = c; g.lineWidth = w; g.stroke(); };
  hand(((mins / 60) % 12) / 12 * 2 * PI, R * 0.55, 22, '#2A2E3A'); hand((mins % 60) / 60 * 2 * PI, R * 0.82, 14, '#2A2E3A'); g.fillStyle = '#E8302A'; g.beginPath(); g.arc(CX, CY, 22, 0, 7); g.fill();
  if (pop > 0) { g.save(); g.translate(CX, 1440); g.scale(0.7 + 0.3 * pop, 0.7 + 0.3 * pop); g.globalAlpha = pop; g.rotate(-0.04); g.fillStyle = INK; g.beginPath(); g.roundRect(-300, -100, 600, 200, 30); g.fill(); g.fillStyle = '#FFE14A'; g.beginPath(); g.roundRect(-288, -88, 576, 176, 24); g.fill();
    fitText(g, '7 HOURS', 0, 4, 530, 130, { col: '#120e18' }); g.restore(); }
  grain(g, u); vig(g, 0.3); }

// the theater lobby a month later: a LARGE bucket slides onto the counter
export function lobbyBoard(g, u, o = {}) { const k = ss((u - 0.1) / 0.5), CX = 540;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#B81E3A'], [1, '#7A1030']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 9; i++) { g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(i * 130 + 30, 0, 40, 1100); }   // curtain folds
  // the marquee
  g.fillStyle = INK; g.beginPath(); g.roundRect(110, 150, 860, 300, 30); g.fill(); g.fillStyle = '#FFE8A0'; g.beginPath(); g.roundRect(126, 166, 828, 268, 22); g.fill();
  for (let i = 0; i < 22; i++) { const on = fr(u * 3 + i / 4) < 0.5, x = 140 + i * 38; for (const y of [182, 418]) { g.fillStyle = on ? '#FFF6D0' : '#E8A030'; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); if (on) glow(g, x, y, 26, 'rgba(255,240,170,0.8)', 0.6); } }
  fitText(g, 'NOW SHOWING', CX, 300, 740, 150, { col: '#B81E3A' });
  // the popcorn machine (glowing) on the left, the counter
  g.fillStyle = INK; g.beginPath(); g.roundRect(90, 640, 380, 520, 24); g.fill(); g.fillStyle = 'rgba(255,240,200,0.9)'; g.beginPath(); g.roundRect(108, 700, 344, 440, 16); g.fill(); glow(g, 280, 920, 300, 'rgba(255,220,120,0.9)', 0.8);
  for (let i = 0; i < 26; i++) kernel(g, 130 + rnd(i) * 300, 900 + rnd(i + 4) * 220 - 30 * fr(u * 2 + rnd(i)), 20, i);
  g.fillStyle = '#E8302A'; g.beginPath(); g.roundRect(108, 650, 344, 60, 12); g.fill();
  g.fillStyle = INK; g.fillRect(0, 1240, 1080, 700); g.fillStyle = lin(g, 0, 1256, 0, 1920, [[0, '#F2C230'], [1, '#C8901A']]); g.fillRect(0, 1256, 1080, 680); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(0, 1256, 1080, 18);
  // the LARGE bucket slides in from the right onto the counter
  bucket(g, lerp(1300, 700, k), 1110 + 8 * sin(u * 3), 2.0, u);
  grain(g, u); vig(g, 0.3); }
// one kernel at a time: his fingers hold one kernel up in the screen glow
export function kernelBoard(g, u, o = {}) { const sk = o.skin || SKIN214, fl = 0.85 + 0.15 * sin(u * 9) * sin(u * 3.3), lift = ss(u / 0.5), CX = 560, CY = lerp(1080, 860, lift);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#3A2A8A'], [1, '#B8284A']]); g.fillRect(0, 0, 1080, 1920); glow(g, 540, 300, 900, `rgba(170,210,255,${0.75 * fl})`, 0.8);
  // the big bucket blurred behind (lower right)
  g.save(); g.globalAlpha = 0.85; g.filter = 'blur(6px)'; bucket(g, 840, 1500, 3.2, u); g.restore();
  // his hand from below: the wrist + sleeve, a fist with curled fingers, the thumb + index pinching ONE kernel at the top
  g.save(); g.translate(CX, CY); g.rotate(-0.12 + 0.04 * sin(u * 2));
  g.fillStyle = INK; g.beginPath(); g.roundRect(-150, 280, 300, 900, 120); g.fill(); g.fillStyle = sk; g.beginPath(); g.roundRect(-136, 294, 272, 880, 110); g.fill();   // the wrist
  g.fillStyle = INK; g.fillRect(-190, 760, 380, 400); g.fillStyle = '#F2C230'; g.fillRect(-176, 774, 352, 400); g.fillStyle = 'rgba(0,0,0,0.15)'; g.fillRect(60, 774, 116, 400);   // his mustard tee sleeve
  g.fillStyle = INK; g.beginPath(); g.ellipse(0, 230, 200, 190, 0, 0, 7); g.fill(); g.fillStyle = sk; g.beginPath(); g.ellipse(0, 230, 186, 176, 0, 0, 7); g.fill();   // the fist
  for (let i = 0; i < 3; i++) { const x = -110 + i * 80; g.fillStyle = INK; g.beginPath(); g.ellipse(x + 40, 110, 50, 62, 0, 0, 7); g.fill(); g.fillStyle = shade(sk, 0.06); g.beginPath(); g.ellipse(x + 40, 112, 40, 52, 0, 0, 7); g.fill(); }   // curled knuckles
  for (const [x0, y0, x1, y1] of [[90, 120, 40, 10], [-120, 170, -38, 22]]) { g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 96; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = sk; g.lineWidth = 74; g.stroke(); }   // the index + the thumb
  g.fillStyle = 'rgba(255,235,225,0.75)'; for (const [x, y] of [[36, 6], [-34, 18]]) { g.beginPath(); g.ellipse(x, y, 20, 14, 0, 0, 7); g.fill(); }   // the nails
  kernel(g, 0, -60, 64, 0.3 + 0.2 * sin(u * 1.7)); glow(g, 0, -60, 160, 'rgba(255,250,220,0.7)', 0.5 * fl);
  g.restore(); grain(g, u); vig(g, 0.35); }

// the THEATER set, painted over a plate under the people (so.under): seats in rows behind him, the screen glow on everything
export function theater(g, PWp, PHp, seat, s, t) { const fl = 0.85 + 0.15 * sin(t * 9) * sin(t * 3.3);
  g.fillStyle = lin(g, 0, 0, 0, PHp, [[0, '#6A1E5A'], [0.55, '#A82A48'], [1, '#5A1838']]); g.fillRect(0, 0, PWp, PHp);
  for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(0,0,0,0.16)'; g.fillRect(i * 130, 0, 46, PHp * 0.5); }   // curtain folds on the back wall
  for (let i = 0; i < 6; i++) { const x = 120 + i * 280; glow(g, x, 260, 120, 'rgba(255,210,140,0.9)', 0.7); g.fillStyle = '#FFE8B0'; g.beginPath(); g.arc(x, 260, 26, 0, 7); g.fill(); }   // wall sconces
  // rows of seats rising behind him (far = small + high), a few moviegoers
  for (let r = 3; r >= 1; r--) { const y = seat[1] - r * 330 * s, sc = s * (1 - 0.14 * r), w = 250 * sc;
    for (let x = seat[0] - 8 * w + (r % 2) * w / 2; x < PWp + w; x += w) { g.fillStyle = INK; g.beginPath(); g.roundRect(x - w * 0.46, y - 260 * sc, w * 0.92, 300 * sc, 40 * sc); g.fill(); g.fillStyle = shade('#D8283A', -0.08 * r); g.beginPath(); g.roundRect(x - w * 0.4, y - 248 * sc, w * 0.8, 280 * sc, 34 * sc); g.fill();
      if (rnd(x * 0.013 + r) > 0.55) { const hx = x + 10 * sc, hy = y - 300 * sc; g.fillStyle = INK; g.beginPath(); g.arc(hx, hy, 62 * sc, 0, 7); g.fill(); g.fillStyle = ['#F6D3BC', '#B97C55', '#8D5A3B', '#EDBA94'][floor(rnd(x + r) * 4)]; g.beginPath(); g.arc(hx, hy + 6 * sc, 54 * sc, 0, 7); g.fill();
        g.fillStyle = ['#3B2416', '#1A1412', '#D6AE62', '#8A3B1E'][floor(rnd(x * 2 + r) * 4)]; g.beginPath(); g.arc(hx, hy - 10 * sc, 56 * sc, PI, 0); g.fill(); g.fillStyle = INK; for (const d of [-1, 1]) { g.beginPath(); g.arc(hx + d * 18 * sc, hy + 6 * sc, 6 * sc, 0, 7); g.fill(); } } } }
  // his own seat back (behind him)
  g.fillStyle = INK; g.beginPath(); g.roundRect(seat[0] - 190 * s, seat[1] - 520 * s, 380 * s, 600 * s, 60 * s); g.fill(); g.fillStyle = lin(g, 0, seat[1] - 520 * s, 0, seat[1], [[0, '#F0384A'], [1, '#A81A2A']]); g.beginPath(); g.roundRect(seat[0] - 176 * s, seat[1] - 506 * s, 352 * s, 572 * s, 52 * s); g.fill();
  g.fillStyle = `rgba(170,210,255,${0.18 * fl})`; g.fillRect(0, 0, PWp, PHp); }   // the screen light flickers over the room
// his seat's front + armrests (over his legs), cup holders
export function theaterFront(g, seat, s, t) { g.fillStyle = INK; for (const d of [-1, 1]) { g.beginPath(); g.roundRect(seat[0] + d * 230 * s - 50 * s, seat[1] - 40 * s, 100 * s, 520 * s, 26 * s); g.fill(); g.fillStyle = '#C8203A'; g.beginPath(); g.roundRect(seat[0] + d * 230 * s - 40 * s, seat[1] - 30 * s, 80 * s, 500 * s, 20 * s); g.fill(); g.fillStyle = INK; }
  g.beginPath(); g.roundRect(seat[0] - 300 * s, seat[1] + 180 * s, 600 * s, 600 * s, 40 * s); g.fill(); g.fillStyle = lin(g, 0, seat[1] + 180 * s, 0, seat[1] + 700 * s, [[0, '#D8283A'], [1, '#8A1424']]); g.beginPath(); g.roundRect(seat[0] - 286 * s, seat[1] + 194 * s, 572 * s, 580 * s, 34 * s); g.fill(); }
