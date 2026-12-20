// kit/lib/boards276.js (W6b 12-20, K2 rebuild): s276 "What If You Chewed on Your Pen Cap" boards + props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s276-chewed-pen-cap\facts.md): a pen cap inhaled into the airway; air can still pass (the safety hole in the cap, ISO 11540); plastic is not seen on an X-ray;
// doctors remove it with a camera (bronchoscope). No text, no numbers, no gore. The cap is shown only on boards.
//   alarmBoard   a red fire-alarm box on the classroom wall: the strobe flashes, sound arcs, the test paper + pencil below (o.ring = when it starts)
//   windpipeBoard  a front cutaway of the throat: the blue cap drops from the mouth down the windpipe (o.shoot) and lodges at the fork; red alarm glow
//   xrayBoard    a chest film on a lightbox: ribs + two clear lungs; the translucent plastic cap beside it, the beam passes straight through (o.ghost)
//   scopeBoard   the windpipe + a scope tube from the top; the camera view inset; the claw grabs the cap (o.grab) and pulls it up and out (o.pull)
//   holeBoard    mode 'hole': the huge pen cap on a table, the tiny hole in its tip lit by a ring (o.ring); mode 'air': the cap lodged in the windpipe, air streams through the hole
// Props (plate px): none (the pen / cap / X-ray in hand are addProp'd in the spec)
import { INK, cl, ss, lerp, fr, grain, vig, rad, lin, shade, rnd } from './boards.js';
import { glow } from '../wide/v3cplates.js';
const { sin, cos, max, min, PI, abs } = Math;
export const CAPBLUE = '#2F7BE8';
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const bg = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1300, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };
// a pen cap seen from the side, centre (x, y), height-axis rotated by a, length ~ 300 s; the hole = a tiny dark dot on the tip (o.hole), o.alpha for the see-through plastic
export function penCap(g, x, y, s, a = 0, o = {}) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.lineJoin = 'round'; g.lineCap = 'round'; if (o.alpha != null) g.globalAlpha = o.alpha;
  const body = () => { g.beginPath(); g.moveTo(-34, 150); g.lineTo(-34, -118); g.quadraticCurveTo(-34, -150, 0, -150); g.quadraticCurveTo(34, -150, 34, -118); g.lineTo(34, 150); g.closePath(); };
  body(); g.fillStyle = o.col || CAPBLUE; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  body(); g.fillStyle = lin(g, -34, 0, 34, 0, [[0, 'rgba(255,255,255,0.35)'], [0.35, 'rgba(255,255,255,0)'], [1, 'rgba(0,0,0,0.3)']]); g.fill();
  g.fillStyle = shade(o.col || CAPBLUE, -0.25); g.fillRect(-34, 112, 68, 38); g.lineWidth = 7; g.strokeStyle = INK; g.strokeRect(-34, 112, 68, 38);   // the open rim band
  g.fillStyle = '#E8ECF2'; rr(g, 26, -92, 14, 190, 7); g.fill(); g.lineWidth = 6; g.stroke();   // the clip
  const hl = o.hole ?? 1; g.fillStyle = INK; ell(g, 0, -134, 8 * hl, 5 * hl); g.fill();   // the little air hole in the tip
  g.restore(); }
// the windpipe (trachea) + two bronchi + lungs, front view, centred x = 540; returns the fork point
function airway(g, u, o = {}) { const top = o.top ?? 380, fork = 1140, brz = 1.0;
  g.fillStyle = INK; rr(g, 440, top - 12, 200, fork - top + 40, 40); g.fill();
  g.fillStyle = lin(g, 450, 0, 630, 0, [[0, '#F4A8B0'], [0.5, '#FFD0D4'], [1, '#E88C9A']]); rr(g, 452, top, 176, fork - top + 14, 32); g.fill();
  g.strokeStyle = 'rgba(160,60,80,0.45)'; g.lineWidth = 7; for (let y = top + 30; y < fork - 10; y += 46) { g.beginPath(); g.moveTo(462, y); g.quadraticCurveTo(540, y + 14, 618, y); g.stroke(); }   // the cartilage rings
  for (const sd of [-1, 1]) { g.strokeStyle = INK; g.lineWidth = 98; g.lineCap = 'round'; g.beginPath(); g.moveTo(540, fork); g.quadraticCurveTo(540 + sd * 120, fork + 40, 540 + sd * 230, fork + 190); g.stroke();
    g.strokeStyle = '#F7B8C0'; g.lineWidth = 78; g.stroke();
    g.fillStyle = INK; g.beginPath(); g.moveTo(540 + sd * 150, fork + 120); g.bezierCurveTo(540 + sd * 480, fork + 80, 540 + sd * 530, fork + 700, 540 + sd * 330, fork + 780); g.bezierCurveTo(540 + sd * 150, fork + 820, 540 + sd * 140, fork + 400, 540 + sd * 150, fork + 120); g.fill();
    g.fillStyle = lin(g, 540, fork, 540 + sd * 450, fork + 700, [[0, '#FFB4C0'], [1, '#E8707E']]); g.beginPath(); g.moveTo(540 + sd * 160, fork + 134); g.bezierCurveTo(540 + sd * 450, fork + 100, 540 + sd * 506, fork + 690, 540 + sd * 326, fork + 762); g.bezierCurveTo(540 + sd * 170, fork + 800, 540 + sd * 156, fork + 400, 540 + sd * 160, fork + 134); g.fill(); }
  return [540 + (o.side ?? 1) * 70, fork + 70]; }
const bubbles = (g, u, n, x0, y0, spread, col) => { for (let i = 0; i < n; i++) { const p = fr(u * 0.9 + i / n); g.fillStyle = col; ell(g, x0 + spread * (rnd(i + 2) - 0.5) * 2 + 10 * sin(u * 3 + i), y0 - 700 * p, 7 + 8 * rnd(i + 9), 7 + 8 * rnd(i + 9)); g.fill(); } };

export function alarmBoard(g, u, o = {}) { const r0 = o.ring ?? 0.1, on = u > r0, fl = on ? (sin((u - r0) * 22) > 0 ? 1 : 0.25) : 0.1;
  bg(g, '#F6EBC8', '#D8C490'); g.fillStyle = '#6E9AB8'; g.fillRect(0, 1180, 1080, 740); g.fillStyle = '#4C7898'; g.fillRect(0, 1180, 1080, 28);   // the wall + a floor
  for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(120,90,50,0.1)'; g.fillRect(0, 160 + i * 190, 1080, 6); }
  glow(g, 540, 640, 760, 'rgba(255,40,30,1)', 0.5 * fl);
  g.fillStyle = INK; rr(g, 300, 330, 480, 640, 34); g.fill(); g.fillStyle = '#D81E2A'; rr(g, 316, 346, 448, 608, 26); g.fill(); g.fillStyle = 'rgba(255,255,255,0.18)'; rr(g, 330, 356, 150, 590, 20); g.fill();
  g.fillStyle = INK; ell(g, 540, 560, 190, 190); g.fill(); g.fillStyle = '#E8ECF2'; ell(g, 540, 560, 172, 172); g.fill(); g.fillStyle = 'rgba(0,0,0,0.15)'; ell(g, 560, 580, 120, 120); g.fill();
  const sh = on ? 10 * sin((u - r0) * 60) : 0; g.fillStyle = INK; ell(g, 540 + sh, 560, 52, 52); g.fill(); g.fillStyle = '#F2C230'; ell(g, 540 + sh, 560, 40, 40); g.fill();   // the bell
  g.fillStyle = INK; rr(g, 420, 800, 240, 90, 18); g.fill(); g.fillStyle = '#FFFFFF'; rr(g, 432, 810, 216, 70, 12); g.fill(); g.fillStyle = '#D81E2A'; g.fillRect(452, 838, 176, 12);   // the pull handle (no words)
  if (on) for (let k = 0; k < 4; k++) { const p = fr((u - r0) * 1.6 + k / 4); for (const sd of [-1, 1]) { g.strokeStyle = `rgba(255,255,255,${0.9 * (1 - p)})`; g.lineWidth = 16 * (1 - p) + 4; g.beginPath(); g.arc(540, 560, 230 + 280 * p, sd < 0 ? PI * 0.78 : -PI * 0.22, sd < 0 ? PI * 1.22 : PI * 0.22); g.stroke(); } }
  g.fillStyle = '#FFFFFF'; g.save(); g.translate(540, 1530); g.rotate(-0.1); g.fillStyle = INK; rr(g, -330, -150, 660, 330, 12); g.fill(); g.fillStyle = '#FFFDF4'; rr(g, -318, -140, 636, 310, 8); g.fill();   // the test paper
  g.strokeStyle = '#8AA8D8'; g.lineWidth = 6; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-270, -90 + i * 46); g.lineTo(150 + 60 * rnd(i), -90 + i * 46); g.stroke(); } g.fillStyle = '#D8C4A6'; rr(g, 140, 10, 380, 36, 10); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.restore();
  vig(g, 0.35, 520, 1300); grain(g, u); }

export function windpipeBoard(g, u, o = {}) { bg(g, '#2A3A6A', '#0A0F24'); const sh = o.shoot ?? 0.3, k = ss((u - sh) / 0.45), fork = [540, 1140];
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(150,190,255,${0.12 + 0.12 * sin(u * 2 + i)})`; ell(g, rnd(i + 5) * 1080, rnd(i + 40) * 1900, 3, 3); g.fill(); }
  // the head + neck from the front: skin, the open mouth at the top
  g.fillStyle = INK; rr(g, 330, 40, 420, 380, 150); g.fill(); g.fillStyle = o.skin || '#E0A47A'; rr(g, 342, 52, 396, 356, 140); g.fill(); g.fillStyle = '#7A1E30'; ell(g, 540, 300, 96, 70); g.fill(); g.fillStyle = '#C24A5A'; ell(g, 540, 330, 66, 28); g.fill();   // the open mouth + the tongue
  airway(g, u, { top: 360 });
  const cy = k < 1 ? lerp(300, 1050, k * k) : 1050 + 4 * sin(u * 14), cx = 540 + (k < 1 ? 0 : 0), spin = k < 1 ? 7 * k : 0.2;
  if (k > 0 && k < 1) { g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 10; g.lineCap = 'round'; for (const dx of [-40, 40]) { g.beginPath(); g.moveTo(540 + dx, cy - 200); g.lineTo(540 + dx, cy - 90); g.stroke(); } }
  penCap(g, cx, cy, 0.52, spin + PI / 2 * 0, { alpha: 1 });
  if (k >= 1) { const hit = ss((u - sh - 0.45) / 0.15); glow(g, 540, 1060, 260, 'rgba(255,50,40,1)', 0.35 + 0.3 * (0.5 + 0.5 * sin(u * 12)));
    for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * PI + u, R = 120 + 40 * sin(u * 9 + i); g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.moveTo(540 + R * cos(a), 1060 + R * sin(a)); g.lineTo(540 + (R + 50) * cos(a), 1060 + (R + 50) * sin(a)); g.stroke(); g.strokeStyle = '#FFE14A'; g.lineWidth = 7; g.stroke(); }
    { const fl = 0.5 + 0.5 * sin(u * 16); g.fillStyle = `rgba(255,40,40,${0.12 + 0.2 * fl})`; ell(g, 540 - 330, 1480, 170, 260); g.fill(); ell(g, 540 + 330, 1480, 170, 260); g.fill(); for (let j = 0; j < 3; j++) { const rp = fr(u * 1.4 + j / 3); g.strokeStyle = `rgba(255,200,80,${0.8 * (1 - rp)})`; g.lineWidth = 16 * (1 - rp) + 3; g.beginPath(); g.arc(540, 1060, 90 + 330 * rp, 0, 7); g.stroke(); } }
    if (hit > 0) { g.strokeStyle = `rgba(255,255,255,${0.6 * hit})`; g.lineWidth = 8; for (const sd of [-1, 1]) for (let j = 0; j < 3; j++) { g.beginPath(); g.moveTo(540 + sd * (170 + 40 * j), fork[1] + 200 + 50 * j); g.lineTo(540 + sd * (170 + 40 * j), fork[1] + 270 + 50 * j); g.stroke(); } } }   // the lungs, starved
  vig(g, 0.5, 480, 1250); grain(g, u); }

export function xrayBoard(g, u, o = {}) { bg(g, '#1E3A5C', '#07101C'); const gh = ss((u - (o.ghost ?? 0.9)) / 0.5);
  g.fillStyle = '#0E1A2A'; rr(g, 70, 150, 940, 1180, 30); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();   // the film
  g.fillStyle = lin(g, 0, 150, 0, 1330, [[0, '#1B3A5E'], [1, '#0B1A30']]); rr(g, 86, 166, 908, 1148, 22); g.fill();
  const bone = 'rgba(214,236,255,0.78)'; g.strokeStyle = bone; g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); g.moveTo(540, 220); g.lineTo(540, 1290); g.stroke();   // the spine
  g.lineWidth = 26; for (let i = 0; i < 7; i++) for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(540 + sd * 22, 380 + i * 110); g.bezierCurveTo(540 + sd * 220, 360 + i * 110, 540 + sd * 360, 420 + i * 110, 540 + sd * 400, 520 + i * 110); g.stroke(); }   // ribs
  g.strokeStyle = 'rgba(214,236,255,0.6)'; g.lineWidth = 30; g.beginPath(); g.moveTo(330, 230); g.lineTo(540, 320); g.lineTo(750, 230); g.stroke();   // the collar bones
  for (const sd of [-1, 1]) { g.fillStyle = 'rgba(8,16,30,0.62)'; g.beginPath(); g.moveTo(540 + sd * 60, 420); g.bezierCurveTo(540 + sd * 330, 380, 540 + sd * 380, 900, 540 + sd * 240, 1040); g.bezierCurveTo(540 + sd * 120, 1080, 540 + sd * 60, 760, 540 + sd * 60, 420); g.fill(); }   // the clear dark lungs
  g.fillStyle = 'rgba(214,236,255,0.5)'; ell(g, 500, 1000, 90, 120, 0.2); g.fill();   // the heart shadow
  // the lightbox rim + a green tick-free "all clear" glow
  glow(g, 540, 740, 700, 'rgba(120,200,255,1)', 0.18);
  // the plastic cap in front of the beam: it is see-through, the beam goes straight through it
  const cy = 1560; g.save(); for (let i = 0; i < 9; i++) { const x = 300 + i * 60, a = 0.5 * sin(u * 4 + i) * 0.3 + 0.55; g.strokeStyle = `rgba(210,240,255,${a})`; g.lineWidth = 10; g.beginPath(); g.moveTo(x, cy - 190); g.lineTo(x, cy + 190); g.stroke(); } g.restore();
  penCap(g, 540, cy, 0.62, PI / 2, { alpha: lerp(0.95, 0.18, gh) });
  vig(g, 0.5, 520, 1250); grain(g, u); }

export function scopeBoard(g, u, o = {}) { bg(g, '#3A2E5A', '#0C0A1A'); const gr = ss((u - (o.grab ?? 0.7)) / 0.3), pl = ss((u - (o.pull ?? 1.0)) / 1.1), fork = [540, 1140];
  g.fillStyle = INK; rr(g, 330, 40, 420, 300, 150); g.fill(); g.fillStyle = o.skin || '#E0A47A'; rr(g, 342, 52, 396, 270, 140); g.fill(); g.fillStyle = '#7A1E30'; ell(g, 540, 250, 96, 60); g.fill();
  airway(g, u, { top: 340 });
  const dep = ss(u / 0.6) * (1 - pl), tipY = lerp(300, 1030, dep), capY = lerp(1070, 1070 - 760, pl);
  // the cap sits in the windpipe; the claw closes on it, then both rise out through the mouth
  penCap(g, 540, pl > 0 ? capY : 1060, 0.46, PI / 2 * 0 + 0.5, {});
  g.strokeStyle = INK; g.lineWidth = 46; g.lineCap = 'round'; g.beginPath(); g.moveTo(540, -40); g.lineTo(540, tipY); g.stroke(); g.strokeStyle = '#3A3F4C'; g.lineWidth = 32; g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.3)'; g.lineWidth = 7; g.beginPath(); g.moveTo(530, -40); g.lineTo(530, tipY); g.stroke();
  const open = (1 - gr) * 40 + 8; for (const sd of [-1, 1]) { g.strokeStyle = '#C9CED6'; g.lineWidth = 12; g.beginPath(); g.moveTo(540, tipY); g.quadraticCurveTo(540 + sd * (open + 30), tipY + 40, 540 + sd * open, tipY + 90); g.stroke(); }
  glow(g, 540, tipY + 10, 170, 'rgba(255,250,210,1)', 0.85);
  // the camera view inset (top right): pink tunnel, the blue cap, a green focus ring
  const cx = 820, cy = 1500, R = 190; g.save(); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.clip(); g.fillStyle = '#3A0A14'; g.fillRect(cx - R, cy - R, 2 * R, 2 * R);
  for (let i = 0; i < 8; i++) { const ph = fr(i / 8 + u * 0.9), r = R * 1.5 * ph * ph; g.strokeStyle = `rgba(255,${150 + 60 * ph},${160 + 40 * ph},${0.9 * ph})`; g.lineWidth = 6 + 16 * ph; g.beginPath(); ell(g, cx, cy, r, r * 0.92); g.stroke(); }
  if (pl < 0.2) penCap(g, cx, cy + 40, 0.55 + 0.2 * dep, 0.5, {}); g.restore(); g.lineWidth = 14; g.strokeStyle = INK; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke(); g.lineWidth = 5; g.strokeStyle = '#E8EEF4'; g.beginPath(); g.arc(cx, cy, R + 10, 0, 7); g.stroke();
  g.fillStyle = '#FF3A3A'; g.beginPath(); g.arc(cx + R * 0.62, cy - R * 0.62, 13 * (0.6 + 0.4 * (sin(u * 8) > 0)), 0, 7); g.fill();
  if (pl > 0.85) { const k = ss((pl - 0.85) / 0.15); for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * PI; g.strokeStyle = `rgba(255,230,120,${1 - k})`; g.lineWidth = 9; g.beginPath(); g.moveTo(540 + cos(a) * 130 * k, 320 + sin(a) * 130 * k); g.lineTo(540 + cos(a) * 190 * k, 320 + sin(a) * 190 * k); g.stroke(); } }
  vig(g, 0.5, 480, 1250); grain(g, u); }

export function holeBoard(g, u, o = {}) { const mode = o.mode || 'hole';
  if (mode === 'hole') { bg(g, '#F4E6C8', '#C8A872'); g.fillStyle = '#9A6A3A'; g.fillRect(0, 1380, 1080, 540); g.fillStyle = '#B88450'; g.fillRect(0, 1380, 1080, 36);   // the table
    const rp = fr(u * 0.9), z = 1 + 0.04 * sin(u * 2); g.save(); g.translate(540, 760); g.scale(z, z); penCap(g, 0, 0, 2.15, 0.12, { col: CAPBLUE }); g.restore();
    const hx = 540 + sin(0.12) * 288 * 1.0 * 1, hy = 760 - cos(0.12) * 288 * 1.0; const k = ss((u - (o.at ?? 0.4)) / 0.3);   // the hole = the tip of the tilted cap
    const tx = 540 + 288 * sin(0.12) * 0.995, ty = 760 - 288 * cos(0.12) * 0.995;
    if (k > 0) { g.strokeStyle = `rgba(255,225,70,${0.9 * k})`; g.lineWidth = 12; ell(g, tx, ty, 60 + 14 * rp, 60 + 14 * rp); g.stroke(); g.strokeStyle = `rgba(255,255,255,${0.9 * k * (1 - rp)})`; g.lineWidth = 8; ell(g, tx, ty, 60 + 130 * rp, 60 + 130 * rp); g.stroke(); }
    vig(g, 0.3, 520, 1300); grain(g, u); return; }
  bg(g, '#2A3A6A', '#0A0F24'); const fork = [540, 1140];
  for (let i = 0; i < 18; i++) { g.fillStyle = `rgba(150,190,255,${0.12 + 0.12 * sin(u * 2 + i)})`; ell(g, rnd(i + 5) * 1080, rnd(i + 40) * 1900, 3, 3); g.fill(); }
  airway(g, u, { top: 120 }); penCap(g, 540, 1040, 0.52, PI, {});   // lodged tip-down, the hole at the bottom
  // air: white streams run down the windpipe on both sides of the cap, then a thin bright stream THROUGH the cap's hole into both lungs
  g.strokeStyle = 'rgba(225,248,255,0.95)'; g.lineCap = 'round';
  for (let i = 0; i < 8; i++) { const p = fr(u * 1.1 + i / 8), x = 540 + (i % 2 ? 1 : -1) * (40 + 8 * (i % 3)); if (p < 0.78) { g.lineWidth = 9; g.beginPath(); g.moveTo(x, 150 + 900 * p); g.lineTo(x, 150 + 900 * p + 60); g.stroke(); } }
  const q = fr(u * 1.3); g.lineWidth = 7; g.strokeStyle = 'rgba(255,255,255,0.95)'; for (let i = 0; i < 4; i++) { const p = fr(q + i / 4); g.beginPath(); g.moveTo(540, 1160 + 20 * p); g.lineTo(540 - 130 * p, 1230 + 150 * p); g.moveTo(540, 1160 + 20 * p); g.lineTo(540 + 130 * p, 1230 + 150 * p); g.stroke(); }
  glow(g, 540, 1190, 150, 'rgba(160,230,255,1)', 0.6 + 0.2 * sin(u * 8));
  for (const sd of [-1, 1]) { const b = 0.5 + 0.5 * sin(u * 3); g.strokeStyle = `rgba(190,255,200,${0.5 + 0.4 * b})`; g.lineWidth = 12; g.beginPath(); g.arc(540 + sd * 330, 1480, 70 + 18 * b, 0, 7); g.stroke(); }   // the lungs keep getting air
  vig(g, 0.5, 480, 1250); grain(g, u); }
// the air-through-the-hole picture inside a round bubble (plate px): centred (x, y), radius R
export function airBubble(g, x, y, R, t, k = 1) { if (k <= 0) return; const s = R / 400; g.save(); g.globalAlpha = k; g.beginPath(); g.arc(x, y, R + 0.04 * R, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(x, y, R, 0, 7); g.clip();
  g.translate(x - 540 * s, y - 1130 * s); g.scale(s, s); holeBoard(g, t, { mode: 'air' }); g.restore(); }
