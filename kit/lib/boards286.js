// kit/lib/boards286.js (W6i 12-20): s286 "What If You Ate a Grilled Hot Dog" boards + props. Boards 1080x1920, u = s since the board started. Cartoon level: no blood, no gore.
// Facts (v3\s286-ate-a-hot-dog\facts.md): a loose wire-brush bristle can end up in grilled food; swallowed, it can poke through the gut wall (belly pain, a scan finds it); surgery removes it.
//   brushBoard   top view of the grill: the wire brush scrubs the grate back and forth
//   snapBoard    a bristle snaps off, lands on the grate, a hot dog is set on it, the bun closes: the wire is inside (x-ray ring)
//   bellyBoard   the belly cut-away: the thin wire pokes the gut wall, a star of pain at each turn
//   scanBoard    a scan screen: the gut slice with a bright thin wire through the wall
//   oldBrush     close-up of the worn grill brush (bristles missing, rust) with the dad's hand-shaped glow
// Props: brushShape(g, x, y, s, rot, o) (the brush drawn by hand), wireGlint
import { INK, cl, ss, lerp, grain, vig, rad, lin, shade, rnd } from './boards.js';
import { glow } from '../wide/v3cplates.js';
const { sin, cos, max, min, PI, abs, hypot } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const star = (g, x, y, R, n, k) => { g.beginPath(); for (let i = 0; i < 2 * n; i++) { const a = i * PI / n - PI / 2, r = i % 2 ? R * k : R; g.lineTo(x + r * cos(a), y + r * sin(a)); } g.closePath(); };
const bg = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1300, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };
const burst = (g, x, y, R, k) => { if (k <= 0) return; g.save(); g.globalAlpha = cl(k); glow(g, x, y, R * 1.6, 'rgba(255,230,120,1)', 0.7 * k);
  g.fillStyle = INK; star(g, x, y, R * 1.08, 9, 0.46); g.fill(); g.fillStyle = '#FFE14A'; star(g, x, y, R, 9, 0.46); g.fill(); g.fillStyle = '#FF4A2A'; star(g, x, y, R * 0.55, 9, 0.46); g.fill(); g.fillStyle = '#FFFFFF'; star(g, x, y, R * 0.25, 9, 0.46); g.fill(); g.restore(); };

// ---- the wire brush (side view, handle to the right, head left): drawn at (x,y), scale s, rotation rot; o.gap = how many bristle groups are missing ----
export function brushShape(g, x, y, s, rot = 0, o = {}) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineJoin = 'round'; g.lineCap = 'round';
  // handle
  g.beginPath(); g.roundRect(20, -13, 260, 26, 12); g.fillStyle = INK; g.fill(); g.beginPath(); g.roundRect(24, -9, 252, 18, 9); g.fillStyle = o.handle || '#6A3A22'; g.fill(); g.fillStyle = 'rgba(255,255,255,0.22)'; g.fillRect(34, -7, 232, 4);
  g.fillStyle = '#B8BCC8'; g.fillRect(-4, -9, 40, 18); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(-4, -9, 40, 18);
  // head block + bristles
  g.beginPath(); g.roundRect(-110, -20, 120, 40, 8); g.fillStyle = INK; g.fill(); g.beginPath(); g.roundRect(-106, -16, 112, 32, 6); g.fillStyle = '#8A8E9A'; g.fill();
  const N = 11, miss = o.miss || [], rust = o.rust ? 1 : 0;
  for (let i = 0; i < N; i++) { if (miss.includes(i)) continue; const bx = -104 + i * 10.4, L = 56 + (rnd(i + 3) * 10); g.strokeStyle = INK; g.lineWidth = 7.5; g.beginPath(); g.moveTo(bx, 18); g.lineTo(bx - 2 + 3 * rnd(i), 18 + L); g.stroke();
    g.strokeStyle = rust && i % 3 === 0 ? '#B8682A' : '#D8DCE6'; g.lineWidth = 4.2; g.beginPath(); g.moveTo(bx, 18); g.lineTo(bx - 2 + 3 * rnd(i), 18 + L); g.stroke(); }
  g.restore(); }

// ---- the grill grate from above, hot coals glowing under it ----
function grate(g, u, o = {}) { bg(g, '#FF9A3A', '#7A2A14', 540, 1000);
  g.fillStyle = INK; g.fillRect(0, 300, 1080, 1320); const gl = rad(g, 540, 960, 40, 700, [[0, 'rgba(255,170,60,0.9)'], [0.6, 'rgba(230,70,20,0.55)'], [1, 'rgba(60,10,10,0)']]); g.fillStyle = gl; g.fillRect(0, 300, 1080, 1320);
  for (let i = 0; i < 22; i++) { const y = 330 + i * 60; g.fillStyle = INK; g.fillRect(0, y, 1080, 30); g.fillStyle = '#5A5E6A'; g.fillRect(0, y + 3, 1080, 20); g.fillStyle = 'rgba(255,255,255,0.28)'; g.fillRect(0, y + 5, 1080, 5); }
  g.fillStyle = INK; g.fillRect(0, 280, 1080, 28); g.fillRect(0, 1600, 1080, 28); g.fillStyle = '#C8CCD6'; g.fillRect(0, 288, 1080, 12); g.fillRect(0, 1608, 1080, 12);
  for (let i = 0; i < 16; i++) { const a = (u * 0.6 + rnd(i) * 3) % 1, x = 100 + rnd(i + 9) * 880, y = 1500 - a * 1100; g.globalAlpha = (1 - a) * 0.8; g.fillStyle = '#FFD84A'; g.fillRect(x, y, 6, 6); } g.globalAlpha = 1; }

export function brushBoard(g, u, o = {}) { grate(g, u);
  const k = u * 7.5, x = 540 + 170 * sin(k), y = 960 + 25 * sin(k * 0.5);
  g.save(); g.fillStyle = 'rgba(0,0,0,0.28)'; ell(g, x + 40, y + 70, 330, 40); g.fill(); g.restore();
  brushShape(g, x - 40, y, 2.1, 0.0, { miss: [], handle: '#6A3A22' });
  // ash flecks + a pass spark at each end of the stroke
  const e = abs(cos(k)); for (let i = 0; i < 6; i++) { const a = (u * 3 + i / 6) % 1; g.globalAlpha = (1 - a) * 0.7; g.fillStyle = '#FFE9A8'; g.fillRect(x - 330 + rnd(i) * 220, y + 120 - a * 60, 7, 7); } g.globalAlpha = 1;
  vig(g, 0.32, 520, 1300); grain(g, u); }

// ---- the bristle snaps off (o.snap), lands on the grate, the hot dog is set on it (o.dog), the bun closes (o.shut), x-ray ring on the sausage ----
export function snapBoard(g, u, o = {}) { grate(g, u); const sn = o.snap ?? 1.1, dg = o.dog ?? 2.1, sh = o.shut ?? 2.6;
  const bx = 330, by = 1000;
  if (u < sn + 0.45) { const k = min(u, sn) * 7.5, x = 480 + 120 * sin(k), y = 900; brushShape(g, x - 40, y, 2.1, 0.0, { miss: u >= sn ? [5] : [] }); }
  // the bristle: from the brush head -> flies in an arc -> lies on the grate bars
  if (u >= sn) { const a = cl((u - sn) / 0.7), x = lerp(430, 760, a), y = lerp(1000, 1120, a) - 360 * sin(a * PI) * (1 - a * 0.2), rot = a * 9 + 0.4, lie = a >= 1;
    g.save(); g.translate(lie ? 760 : x, lie ? 1120 : y); g.rotate(lie ? 0.35 : rot); g.strokeStyle = INK; g.lineWidth = 15; g.lineCap = 'round'; g.beginPath(); g.moveTo(-70, 0); g.lineTo(70, 0); g.stroke(); g.strokeStyle = '#EEF2FA'; g.lineWidth = 8; g.beginPath(); g.moveTo(-70, 0); g.lineTo(70, 0); g.stroke(); g.restore();
    burst(g, 430, 1005, 110, 1 - cl((u - sn) / 0.45)); if (lie) glow(g, 760, 1120, 110, 'rgba(255,255,255,1)', 0.35 + 0.25 * sin(u * 9)); }
  // the hot dog set down over the wire
  if (u >= dg) { const a = ss((u - dg) / 0.35), y = lerp(560, 1090, a), shut = ss((u - sh) / 0.4);
    g.save(); g.translate(760, y); g.rotate(-0.06);
    g.fillStyle = 'rgba(0,0,0,0.3)'; ell(g, 14, 70, 330, 36); g.fill();
    const bun = (yy) => { g.beginPath(); g.roundRect(-300, yy - 60, 600, 120, 60); g.fillStyle = INK; g.fill(); g.beginPath(); g.roundRect(-288, yy - 50, 576, 100, 50); g.fillStyle = lin(g, 0, yy - 50, 0, yy + 50, [[0, '#F6C77A'], [1, '#C98A3A']]); g.fill(); };
    bun(40); g.beginPath(); g.roundRect(-262, -34, 524, 74, 37); g.fillStyle = INK; g.fill(); g.beginPath(); g.roundRect(-252, -26, 504, 58, 29); g.fillStyle = lin(g, 0, -26, 0, 32, [[0, '#E0584A'], [1, '#A82A2A']]); g.fill();
    g.strokeStyle = '#F6D84A'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(-200, -6); for (let i = 0; i < 9; i++) g.lineTo(-200 + i * 50 + 25, -6 + (i % 2 ? 12 : -12)); g.stroke();
    if (shut > 0) { g.save(); g.translate(0, lerp(-80, -4, shut)); g.beginPath(); g.roundRect(-300, -64, 600, 130, 62); g.fillStyle = INK; g.fill(); g.beginPath(); g.roundRect(-288, -54, 576, 110, 52); g.fillStyle = lin(g, 0, -54, 0, 56, [[0, '#FFD98A'], [1, '#D89A44']]); g.fill(); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(-200, -42, 360, 8); g.restore(); }
    g.restore();
    if (shut > 0.95) { const q = ss((u - sh - 0.4) / 0.4), pu = 0.5 + 0.5 * sin(u * 8); g.save(); g.globalAlpha = q; glow(g, 880, 1080, 240, 'rgba(255,255,255,1)', 0.25);
      g.beginPath(); g.arc(840, 1330, 190, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(840, 1330, 178, 0, 7); g.fillStyle = '#A82A2A'; g.fill();
      g.save(); g.beginPath(); g.arc(840, 1330, 178, 0, 7); g.clip(); g.fillStyle = '#C9423A'; g.fillRect(640, 1260, 400, 140);
      g.strokeStyle = INK; g.lineWidth = 22; g.lineCap = 'round'; g.beginPath(); g.moveTo(710, 1352); g.lineTo(970, 1296); g.stroke(); g.strokeStyle = '#EEF2FA'; g.lineWidth = 12; g.beginPath(); g.moveTo(710, 1352); g.lineTo(970, 1296); g.stroke(); g.restore();
      g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.arc(840, 1330, 190, 0, 7); g.stroke(); glow(g, 840, 1324, 120, 'rgba(255,255,255,1)', 0.2 + 0.25 * pu);
      g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(790, 1150); g.lineTo(760, 1040); g.stroke(); g.restore(); } }
  vig(g, 0.32, 520, 1300); grain(g, u); }

// ---- the belly cut-away: the thin wire pokes the gut wall; a star of pain at each jolt ----
export function bellyBoard(g, u, o = {}) { const sk = o.skin || '#C98A5E', top = o.top || '#3AA0E8';
  bg(g, '#FF8AA0', '#7A2A5A', 540, 900);
  const body = () => { g.beginPath(); g.moveTo(250, 140); g.quadraticCurveTo(150, 520, 210, 960); g.quadraticCurveTo(160, 1380, 270, 1780); g.lineTo(810, 1780); g.quadraticCurveTo(920, 1380, 870, 960); g.quadraticCurveTo(930, 520, 830, 140); g.closePath(); };
  const jolt = pow(u, 0.0001) * 0, ph = (u * 1.15) % 1, pk = ss(ph * 8) * (1 - ss((ph - 0.12) * 7)), sh = 14 * pk * sin(u * 70);
  g.save(); g.translate(sh, 0); g.lineJoin = 'round'; body(); g.fillStyle = INK; g.lineWidth = 26; g.strokeStyle = INK; g.stroke(); g.fillStyle = sk; g.fill();
  g.fillStyle = top; g.fillRect(0, 100, 1080, 270); g.save(); body(); g.clip(); g.fillStyle = top; g.fillRect(0, 100, 1080, 250); g.restore(); g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(190, 350); g.lineTo(890, 350); g.stroke();
  // the window into the belly
  g.save(); g.beginPath(); g.ellipse(540, 1040, 290, 330, 0, 0, 7); g.clip(); g.fillStyle = '#7A2A3A'; g.fillRect(200, 700, 680, 700); g.fillStyle = 'rgba(255,170,170,0.2)'; g.fillRect(200, 700, 680, 200);
  // the gut: a fat pink tube coiled
  g.lineCap = 'round'; g.lineJoin = 'round'; const gut = () => { g.beginPath(); g.moveTo(330, 860); for (let r = 0; r < 4; r++) { const yy = 860 + r * 125; g.bezierCurveTo(330, yy - 40, 760, yy - 40, 760, yy + 60); g.bezierCurveTo(760, yy + 170, 330, yy + 90, 330, yy + 130); } };
  gut(); g.strokeStyle = INK; g.lineWidth = 98; g.stroke(); gut(); g.strokeStyle = '#F29A9A'; g.lineWidth = 80; g.stroke(); gut(); g.strokeStyle = 'rgba(255,230,230,0.5)'; g.lineWidth = 14; g.stroke(); g.restore();
  g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.ellipse(540, 1040, 290, 330, 0, 0, 7); g.stroke();
  // the wire poking out of the gut wall
  const wy = 1075, ww = lerp(0, 150, ss(u / 0.5)); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 26; g.beginPath(); g.moveTo(560, wy + 40); g.lineTo(560 + ww * 1.2, wy - ww * 0.35); g.stroke(); g.strokeStyle = '#EEF2FA'; g.lineWidth = 14; g.beginPath(); g.moveTo(560, wy + 40); g.lineTo(560 + ww * 1.2, wy - ww * 0.35); g.stroke();
  g.restore(); burst(g, 560 + 180 * 1.0, wy - 55, 150 * pk + 20, pk * 1.2);
  // jolt lines
  g.strokeStyle = '#FFE14A'; g.lineWidth = 12; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { const a = -PI / 2 + (i - 2.5) * 0.45, r0 = 380, r1 = 380 + 90 * pk; g.globalAlpha = pk; g.beginPath(); g.moveTo(540 + r0 * cos(a), 1040 + r0 * 1.0 * sin(a)); g.lineTo(540 + r1 * cos(a), 1040 + r1 * sin(a)); g.stroke(); } g.globalAlpha = 1;
  vig(g, 0.3, 520, 1300); grain(g, u); }
const pow = Math.pow;

// ---- the scan: a dark screen, the gut slice, a bright thin wire through the wall, a pointer ring ----
export function scanBoard(g, u, o = {}) { bg(g, '#2A6AC8', '#0E1A44', 540, 800);
  g.fillStyle = INK; rr(g, 70, 260, 940, 1320, 56); g.fill(); g.fillStyle = '#0A1220'; rr(g, 96, 286, 888, 1268, 40); g.fill();
  const sw = ss(u / 0.7); g.save(); rr(g, 96, 286, 888, 1268, 40); g.clip();
  g.fillStyle = rad(g, 540, 900, 40, 520, [[0, '#33405A'], [1, '#0A1220']]); g.fillRect(96, 286, 888, 1268);
  // the body slice (ellipse, skin tone dim) with the spine at the bottom and the gut loops
  g.fillStyle = '#566478'; ell(g, 540, 930, 420, 340); g.fill(); g.strokeStyle = '#8FA0B8'; g.lineWidth = 12; ell(g, 540, 930, 420, 340); g.stroke();
  g.fillStyle = '#E6ECF6'; ell(g, 540, 1180, 70, 56); g.fill(); ell(g, 470, 1200, 28, 24); g.fill(); ell(g, 610, 1200, 28, 24); g.fill();
  const loops = [[400, 860], [540, 800], [680, 870], [450, 990], [620, 1000], [540, 910]]; loops.forEach(([x, y], i) => { g.fillStyle = i % 2 ? '#7E8CA4' : '#92A0B8'; ell(g, x, y, 96, 78, i * 0.4); g.fill(); g.strokeStyle = '#B6C4D8'; g.lineWidth = 7; ell(g, x, y, 96, 78, i * 0.4); g.stroke(); g.fillStyle = '#4A5870'; ell(g, x, y, 42, 32, i * 0.4); g.fill(); });
  // the wire, bright, through the wall of the loop at (680,870)
  const wp = 0.6 + 0.4 * sin(u * 7); g.strokeStyle = '#FFFFFF'; g.lineWidth = 14; g.lineCap = 'round'; g.globalAlpha = sw; g.beginPath(); g.moveTo(610, 930); g.lineTo(820, 800); g.stroke(); glow(g, 715, 865, 120, 'rgba(255,255,255,1)', 0.3 * wp * sw); g.globalAlpha = 1;
  // scan line sweep
  g.fillStyle = 'rgba(120,255,200,0.16)'; g.fillRect(96, 286 + (u * 900) % 1268, 888, 14); g.restore();
  // the pointer ring + arrow
  const rk = ss((u - 0.8) / 0.4); if (rk > 0) { g.save(); g.globalAlpha = rk; g.strokeStyle = '#FFE14A'; g.lineWidth = 16; g.beginPath(); g.arc(715, 865, 140 - 20 * rk, 0, 7); g.stroke();
    g.fillStyle = INK; star(g, 0, 0, 1, 3, 1); g.beginPath(); g.moveTo(960, 520); g.lineTo(860, 640); g.lineTo(900, 650); g.lineTo(790, 760); g.lineWidth = 20; g.strokeStyle = INK; g.stroke(); g.strokeStyle = '#FFE14A'; g.lineWidth = 11; g.stroke(); g.restore(); }
  g.fillStyle = INK; rr(g, 380, 1590, 320, 70, 20); g.fill(); g.fillStyle = '#33405A'; rr(g, 392, 1600, 296, 50, 14); g.fill();
  vig(g, 0.3, 520, 1300); grain(g, u); }

// ---- the old grill brush close-up: a few bristles missing, rust, the glint ----
export function oldBrush(g, u, o = {}) { bg(g, '#FFE9A8', '#E8A83A', 540, 800);
  g.fillStyle = '#C98A3A'; g.fillRect(0, 1380, 1080, 540); g.fillStyle = INK; g.fillRect(0, 1372, 1080, 14);
  const sw = 4 * sin(u * 2.2);
  g.save(); g.fillStyle = 'rgba(0,0,0,0.25)'; ell(g, 560, 1440, 440, 40); g.fill(); g.restore();
  brushShape(g, 360, 900 + sw, 4.1, 0.55, { miss: [2, 3, 7], rust: 1, handle: '#6A3A22' });
  glow(g, 640, 1010, 140, 'rgba(255,255,255,1)', 0.25 + 0.2 * sin(u * 6));
  vig(g, 0.28, 520, 1300); grain(g, u); }
