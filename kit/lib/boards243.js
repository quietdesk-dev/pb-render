// kit/lib/boards243.js (W2g 12-18): s243 "What If You Stopped Brushing Your Teeth". Boards: 1080x1920, u = s since the board started. Every label through fitText.
//   brushBoard   ALL SUMMER: his bathroom counter close, the dry toothbrush in its cup, a cobweb spinning between brush and cup, a spider letting itself down,
//                a wall calendar flipping JUNE -> JULY -> AUGUST, sunny window light
//   cavityBoard  inside a back tooth (cross-section in the pink gum): a black hole eats down through the white crown to the pink root canal, the root throbs red
//   neckBoard    his head + neck in profile (same skin), a cutaway: o.mode 'spread' = red swelling grows under the tongue and runs down the neck, the tongue lifts;
//                o.mode 'drain' = a doctor's clear tube drains it into a bag, the swelling shrinks
//   timerBoard   the night bathroom counter: a phone stopwatch on a stand counts up to 10:00, foam piles up over the sink
// Props: brushDraw (toothbrush, prop units ~7 in), padDraw243 (game controller). Facts: v3/s243-stopped-brushing-teeth/facts.md (no numbers on screen but 10:00).
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
import { CAST } from '../wide/people.js';
const { sin, cos, max, min, PI, abs, floor } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const HERO = () => CAST.hero || { skin: '#B97C55', top: '#F25C54' };

// ---------- props ----------
export function brushDraw(g) { rr(g, -7, -0.45, 10.5, 0.9, 0.45); g.fillStyle = '#3FA8F0'; g.fill(); g.lineWidth = 0.22; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#FFFFFF'; g.fillRect(-4.5, -0.32, 3.2, 0.25); rr(g, 3.2, -0.6, 3.6, 1.2, 0.3); g.fillStyle = '#E8F4FF'; g.fill(); g.stroke();
  for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#7FD0FF' : '#FFFFFF'; g.fillRect(3.4 + i * 0.55, -1.35, 0.42, 0.8); } }
export function padDraw243(g) { rr(g, -6, -2.4, 12, 4.8, 2.2); g.fillStyle = '#1E1E22'; g.fill(); g.fillStyle = '#1E1E22'; g.beginPath(); g.arc(-3.6, 1.6, 2, 0, 7); g.arc(3.6, 1.6, 2, 0, 7); g.fill();
  g.fillStyle = '#E8473B'; g.beginPath(); g.arc(3.4, -0.6, 0.7, 0, 7); g.fill(); g.fillStyle = '#3AD86A'; g.beginPath(); g.arc(2.2, 0.4, 0.7, 0, 7); g.fill(); g.fillStyle = 'rgba(120,190,255,0.9)'; g.fillRect(-1.2, -1.9, 2.4, 0.8); }
// the toothbrush big (board scale): handle from (x,y) at angle a, s px per prop unit
function bigBrush(g, x, y, a, s, wet = 0) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); brushDraw(g); if (wet) { g.fillStyle = `rgba(255,255,255,${0.8 * wet})`; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(3.6 + i * 0.7, -1.6 - 0.3 * sin(i * 2), 0.45, 0, 7); g.fill(); } } g.restore(); }

// ---------- brushBoard: all summer, the toothbrush never moves ----------
export function brushBoard(g, u, o = {}) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2EB8C8'], [0.62, '#1FA0B8'], [0.63, '#F06A9A'], [1, '#C8466E']]); g.fillRect(0, 0, 1080, 1920);
  // tiles + the sunny window light sweeping
  g.strokeStyle = 'rgba(255,255,255,0.18)'; g.lineWidth = 4; for (let y = 1210; y < 1920; y += 90) { g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); } for (let x = 0; x < 1080; x += 90) { g.beginPath(); g.moveTo(x, 1210); g.lineTo(x, 1920); g.stroke(); }
  glow(g, 900 - 120 * u, 300, 620, 'rgba(255,236,150,0.95)', 0.6);
  // the wall calendar: JUNE -> JULY -> AUGUST, a page flips every ~0.5 s
  const pages = ['JUNE', 'JULY', 'AUGUST'], k = min(2, floor(u / 0.5)), flip = ss((u % 0.5) / 0.18) * (k < 2 ? 1 : 0), cx = 290, cy = 430;
  g.fillStyle = 'rgba(0,0,0,0.2)'; rr(g, cx - 205, cy - 175, 420, 470, 22); g.fill();
  g.fillStyle = '#FFFFFF'; rr(g, cx - 215, cy - 190, 420, 470, 22); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#F2B233'; rr(g, cx - 215, cy - 190, 420, 120, 22); g.fill(); g.stroke();
  fitText(g, pages[k], cx - 5, cy - 130, 360, 90, { col: '#FFFFFF', stroke: [INK, 10] });
  g.fillStyle = '#C8D2E0'; for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { rr(g, cx - 185 + c * 60, cy - 40 + r * 70, 46, 52, 8); g.fill(); }
  g.strokeStyle = '#E8473B'; g.lineWidth = 9; g.lineCap = 'round'; const xs = min(24, floor(((u % 0.5) / 0.5) * 24)); for (let i = 0; i < xs; i++) { const r = floor(i / 6), c = i % 6, x = cx - 162 + c * 60, y = cy - 14 + r * 70; g.beginPath(); g.moveTo(x - 14, y - 14); g.lineTo(x + 14, y + 14); g.moveTo(x + 14, y - 14); g.lineTo(x - 14, y + 14); g.stroke(); }
  const fl = ss((u % 0.5) / 0.4); if (k > 0 && fl < 1 && u < 1.4) { g.save(); g.translate(cx - 5 + 700 * fl, cy - 100 - 520 * fl + 300 * fl * fl); g.rotate(1.6 * fl); g.fillStyle = '#FFFFFF'; rr(g, -215, -90, 420, 470, 22); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#F2B233'; rr(g, -215, -90, 420, 120, 22); g.fill(); g.stroke(); fitText(g, pages[k - 1], -5, -30, 360, 90, { col: '#FFFFFF', stroke: [INK, 10] }); g.restore(); }
  for (const d of [-1, 1]) { g.fillStyle = '#5A5A66'; g.beginPath(); g.arc(cx - 5 + d * 120, cy - 195, 14, 0, 7); g.fill(); }
  // the counter + the cup with the dry brush
  g.fillStyle = lin(g, 0, 1380, 0, 1920, [[0, '#7A3A8A'], [0.12, '#5A2A6A'], [1, '#3A1A48']]); g.fillRect(0, 1380, 1080, 540); g.fillStyle = '#9A5AAA'; g.fillRect(0, 1380, 1080, 26);
  const X0 = 640, Y0 = 1390; g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(X0, Y0, 150, 26, 0, 0, 7); g.fill();
  bigBrush(g, X0 - 10, Y0 - 230, -1.25, 30);
  g.fillStyle = lin(g, X0 - 110, 0, X0 + 110, 0, [[0, '#F2C230'], [0.5, '#FFE27A'], [1, '#D69A1A']]); g.beginPath(); g.moveTo(X0 - 110, Y0 - 300); g.lineTo(X0 + 110, Y0 - 300); g.lineTo(X0 + 90, Y0); g.lineTo(X0 - 90, Y0); g.closePath(); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  // dust on the bristles + a cobweb spinning out between the brush head and the cup rim
  const web = ss((u - 0.2) / 1.2), hx = X0 - 10 + cos(-1.25) * 30 * 5.5, hy = Y0 - 230 + sin(-1.25) * 30 * 5.5;
  g.strokeStyle = `rgba(255,255,255,${0.85 * web})`; g.lineWidth = 3; const anc = [[X0 + 110, Y0 - 300], [X0 + 260, Y0 - 520], [X0 + 30, Y0 - 620]];
  for (const a of anc) { g.beginPath(); g.moveTo(hx, hy); g.lineTo(lerp(hx, a[0], web), lerp(hy, a[1], web)); g.stroke(); }
  for (let r = 1; r <= 4; r++) { const f = r / 4.5 * web; g.beginPath(); anc.forEach((a, i) => { const x = lerp(hx, a[0], f), y = lerp(hy, a[1], f); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); }
  // the spider lets itself down on a thread
  const sy = lerp(Y0 - 900, Y0 - 420, ss((u - 0.2) / 0.9)) + 14 * sin(u * 6), sx = X0 + 200; g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 2; g.beginPath(); g.moveTo(sx, 0); g.lineTo(sx, sy); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(sx, sy + 18, 20, 0, 7); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; for (const d of [-1, 1]) for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(sx, sy + 18); g.quadraticCurveTo(sx + d * 30, sy + 4 + i * 9, sx + d * 40, sy + 18 + i * 10); g.stroke(); }
  g.fillStyle = '#FFFFFF'; for (const d of [-1, 1]) { g.beginPath(); g.arc(sx + d * 7, sy + 12, 5, 0, 7); g.fill(); }
  // dust motes in the sun
  for (let i = 0; i < 26; i++) { const x = fr(i * 0.37) * 1080, y = (fr(i * 0.71) * 1300 + u * 40 * (1 + fr(i))) % 1300; g.fillStyle = 'rgba(255,250,210,0.55)'; g.beginPath(); g.arc(x, y, 3 + 3 * fr(i * 1.3), 0, 7); g.fill(); }
  vig(g, 0.35);
}

// ---------- cavityBoard: the hole eats down to the root ----------
export function cavityBoard(g, u, o = {}) {
  g.fillStyle = rad(g, 540, 900, 80, 1300, [[0, '#F27AA0'], [1, '#B8306A']]); g.fillRect(0, 0, 1080, 1920);
  // the gum (pink, glossy) with the tooth sunk in it
  g.fillStyle = lin(g, 0, 1050, 0, 1920, [[0, '#E8506E'], [1, '#A82A4A']]); g.beginPath(); g.moveTo(0, 1120); g.bezierCurveTo(300, 1040, 780, 1040, 1080, 1120); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.closePath(); g.fill();
  // the tooth: a molar crown + two roots
  const T = new Path2D(); T.moveTo(300, 760); T.bezierCurveTo(300, 560, 400, 560, 450, 610); T.bezierCurveTo(500, 560, 580, 560, 630, 610); T.bezierCurveTo(680, 560, 780, 560, 780, 760);
  T.bezierCurveTo(790, 980, 760, 1100, 720, 1500); T.bezierCurveTo(700, 1620, 620, 1620, 610, 1500); T.lineTo(570, 1200); T.bezierCurveTo(550, 1150, 530, 1150, 510, 1200); T.lineTo(470, 1500); T.bezierCurveTo(460, 1620, 380, 1620, 360, 1500); T.bezierCurveTo(320, 1100, 290, 980, 300, 760); T.closePath();
  g.fillStyle = lin(g, 300, 0, 780, 0, [[0, '#E6E2D6'], [0.4, '#FFFFFF'], [1, '#D8D2C0']]); g.fill(T); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(T);
  // the inner dentin + the pulp / root canals
  g.fillStyle = '#F4E2B0'; g.beginPath(); g.moveTo(360, 790); g.bezierCurveTo(360, 700, 720, 700, 720, 790); g.bezierCurveTo(725, 1000, 700, 1200, 670, 1480); g.lineTo(520, 1180); g.lineTo(410, 1480); g.bezierCurveTo(380, 1200, 355, 1000, 360, 790); g.fill();
  const thr = ss((u - 0.75) / 0.3), pul = 0.5 + 0.5 * sin(u * 14), pc = thr ? `rgb(${230 + 25 * pul * thr | 0},${90 - 50 * thr | 0},${110 - 70 * thr | 0})` : '#F08AA0';
  g.fillStyle = pc; g.beginPath(); g.moveTo(450, 860); g.bezierCurveTo(450, 800, 630, 800, 630, 860); g.lineTo(612, 1000); g.lineTo(650, 1460); g.lineTo(630, 1470); g.lineTo(540, 1060); g.lineTo(440, 1470); g.lineTo(420, 1460); g.lineTo(470, 1000); g.closePath(); g.fill(); g.lineWidth = 5; g.strokeStyle = shade('#B8306A', -0.2); g.stroke();
  if (thr) { glow(g, 540, 1300, 330 + 60 * pul, 'rgba(255,40,40,0.95)', 0.5 * thr); for (let i = 0; i < 3; i++) { const rr2 = 120 + ((u * 260 + i * 110) % 330); g.strokeStyle = `rgba(255,70,70,${0.7 * (1 - rr2 / 450) * thr})`; g.lineWidth = 10; g.beginPath(); g.arc(540, 1300, rr2, 0, 7); g.stroke(); } }
  // the cavity: a black hole sinking from the top of the crown down toward the root
  const d = ss(u / 0.8), depth = lerp(30, 470, d), wob = 6 * sin(u * 9);
  g.fillStyle = '#2A1A12'; g.beginPath(); g.moveTo(470 + wob, 640); g.bezierCurveTo(440, 640 + depth * 0.5, 500, 640 + depth, 545, 640 + depth); g.bezierCurveTo(590, 640 + depth, 640, 640 + depth * 0.45, 610 - wob, 640); g.closePath(); g.fill();
  g.fillStyle = '#5A3A20'; g.beginPath(); g.ellipse(540, 642, 72, 20, 0, 0, 7); g.fill();
  for (let i = 0; i < 5; i++) { const a = u * 3 + i * 1.3; g.fillStyle = '#8ACF4A'; g.beginPath(); g.arc(540 + 50 * cos(a), 660 + depth * (0.3 + 0.12 * i) + 10 * sin(a * 2), 13, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); }
  // a neighbour tooth each side (dim), shine
  for (const x of [-60, 1140]) { g.fillStyle = 'rgba(240,236,224,0.85)'; g.beginPath(); g.ellipse(x, 900, 150, 300, 0, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); g.ellipse(360, 800, 18, 90, 0.1, 0, 7); g.fill();
  vig(g, 0.4);
}

// ---------- the profile head (same skin) for the neck boards ----------
function profile(g, C, sw, tongueUp, sq = 0) {
  const skin = C.skin || '#B97C55', hair = C.hairCol || '#1A1412';
  // neck + shoulders (tee)
  g.fillStyle = C.top || '#F25C54'; g.beginPath(); g.moveTo(140, 1920); g.bezierCurveTo(160, 1560, 300, 1480, 470, 1460); g.lineTo(720, 1460); g.bezierCurveTo(880, 1490, 980, 1580, 1000, 1920); g.closePath(); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  const neck = new Path2D(); neck.moveTo(450, 1500); neck.lineTo(440 - 50 * sw, 1180); neck.bezierCurveTo(470, 1120, 620, 1080, 700, 1120); neck.lineTo(730, 1500); neck.closePath();
  g.fillStyle = skin; g.fill(neck); g.stroke(neck);
  // the head (facing left): skull, forehead, nose, lips, chin, jaw (the jaw + under-chin bulge out by sw)
  const H = new Path2D(); H.moveTo(700, 1130); H.bezierCurveTo(860, 1060, 900, 820, 860, 640); H.bezierCurveTo(820, 420, 560, 360, 400, 470); H.bezierCurveTo(330, 520, 300, 600, 300, 680);
  H.lineTo(240, 800); H.bezierCurveTo(232, 818, 250, 830, 300, 836); H.lineTo(290, 880); H.bezierCurveTo(300, 900, 296, 916, 292, 930); H.bezierCurveTo(300, 948, 296, 962, 296, 980);
  H.bezierCurveTo(300, 1040 + 40 * sw, 360 - 40 * sw, 1080 + 70 * sw, 450 - 30 * sw, 1110 + 60 * sw); H.bezierCurveTo(540, 1140 + 40 * sw, 640, 1150, 700, 1130); H.closePath();
  g.fillStyle = lin(g, 280, 0, 900, 0, [[0, shade(skin, 0.08)], [1, shade(skin, -0.12)]]); g.fill(H); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(H);
  if (sw > 0.05) { g.save(); g.clip(H); glow(g, 470, 1080, 220 * sw + 60, 'rgba(255,60,60,0.9)', 0.35 * sw); g.restore(); }
  // the cutaway window into the mouth + neck (rounded, dark pink inside)
  g.save(); const W = new Path2D(); W.ellipse(500, 1060, 230, 300, 0.15, 0, 7); g.clip(W);
  g.fillStyle = '#6A1E36'; g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = '#F4F0E6'; for (let i = 0; i < 5; i++) { rr(g, 300 + i * 36, 900, 30, 44, 8); g.fill(); rr(g, 300 + i * 36, 990 + 30 * sw, 30, 40, 8); g.fill(); }
  // the airway (a pale tube down the neck) that the swelling squeezes
  g.fillStyle = '#F2B8C8'; const aw = lerp(54, 22, cl(sw)); g.beginPath(); g.moveTo(560 - aw, 980); g.lineTo(600 - aw, 1400); g.lineTo(600 + aw, 1400); g.lineTo(560 + aw, 980); g.closePath(); g.fill();
  // the tongue (pushed up by sw / tongueUp)
  g.fillStyle = '#E86A8A'; g.beginPath(); g.moveTo(330, 960 - 40 * tongueUp); g.bezierCurveTo(400, 930 - 70 * tongueUp, 520, 940 - 60 * tongueUp, 560, 990 - 30 * tongueUp); g.bezierCurveTo(540, 1050, 420, 1040, 330, 1000); g.closePath(); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.restore(); g.lineWidth = 8; g.strokeStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(500, 1060, 230, 300, 0.15, 0, 7); g.stroke();
  // hair, ear, eye (calm-worried; never a skin change)
  g.fillStyle = hair; g.beginPath(); g.moveTo(860, 640); g.bezierCurveTo(820, 400, 560, 350, 390, 470); g.bezierCurveTo(470, 450, 600, 470, 700, 560); g.bezierCurveTo(760, 600, 820, 640, 860, 700); g.closePath(); g.fill();
  g.fillStyle = shade(skin, -0.05); g.beginPath(); g.ellipse(700, 720, 44, 70, 0.1, 0, 7); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(380, 690, 30, 22 * (1 - 0.5 * sq), 0, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(366, 690, 12, 0, 7); g.fill();
  g.strokeStyle = hair; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(340, 640 - 10 * sq); g.lineTo(420, 626 + 6 * sq); g.stroke();
}
// red swelling blobs in the cutaway (k 0..1 spread under the tongue, then down the neck)
function swell(g, k, pul) { g.save(); const W = new Path2D(); W.ellipse(500, 1060, 230, 300, 0.15, 0, 7); g.clip(W);
  const pts = [[440, 1040], [500, 1070], [560, 1110], [590, 1190], [600, 1270], [610, 1350]];
  pts.forEach((p, i) => { const a = cl(k * pts.length - i); if (a <= 0) return; const r = (70 + 12 * pul) * a; g.fillStyle = rad(g, p[0], p[1], 4, r, [[0, 'rgba(255,90,60,0.95)'], [0.7, 'rgba(220,30,40,0.85)'], [1, 'rgba(180,20,40,0)']]); g.beginPath(); g.arc(p[0], p[1], r, 0, 7); g.fill(); });
  g.restore(); }
export function neckBoard(g, u, o = {}) { const C = HERO(), drain = o.mode === 'drain', pul = 0.5 + 0.5 * sin(u * 10);
  g.fillStyle = lin(g, 0, 0, 0, 1920, drain ? [[0, '#4AA8F0'], [1, '#2A6AC8']] : [[0, '#F2A62A'], [1, '#E8503A']]); g.fillRect(0, 0, 1080, 1920);
  glow(g, 900, 300, 500, drain ? 'rgba(200,240,255,0.8)' : 'rgba(255,240,180,0.8)', 0.45);
  const k = drain ? 1 - ss((u - 0.3) / 1.0) : ss((u - 0.1) / 1.6), sw = drain ? 0.9 * k : 0.9 * ss((u - 0.3) / 1.4), tu = drain ? 0.6 * k : ss((u - 0.9) / 0.8);
  profile(g, C, sw, tu, drain ? 0.2 : 0.4 + 0.3 * tu); swell(g, k, pul);
  if (drain) { // the clear tube from the neck down to a bag, red running out
    g.lineWidth = 26; g.strokeStyle = 'rgba(230,245,255,0.9)'; g.lineCap = 'round'; g.beginPath(); g.moveTo(600, 1250); g.bezierCurveTo(800, 1300, 900, 1500, 900, 1660); g.stroke();
    g.lineWidth = 12; g.strokeStyle = 'rgba(220,30,40,0.85)'; g.setLineDash([30, 26]); g.lineDashOffset = -u * 400; g.stroke(); g.setLineDash([]);
    g.fillStyle = 'rgba(230,245,255,0.92)'; rr(g, 790, 1640, 220, 260, 30); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
    const lv = 0.15 + 0.6 * ss(u / 1.4); g.fillStyle = '#D8343A'; rr(g, 806, 1884 - 230 * lv, 188, 230 * lv, 20); g.fill(); }
  vig(g, 0.3);
}

// ---------- timerBoard: the stopwatch hits 10:00, foam piles up ----------
export function timerBoard(g, u, o = {}) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A2A7A'], [0.55, '#3A3AA8'], [0.56, '#7A3A8A'], [1, '#4A1A58']]); g.fillRect(0, 0, 1080, 1920);
  glow(g, 540, 380, 560, 'rgba(255,230,160,0.9)', 0.5); g.fillStyle = '#FFE070'; rr(g, 140, 120, 800, 40, 20); g.fill();   // the light bar
  // the sink + the foam mountain growing
  g.fillStyle = '#E8ECF4'; g.beginPath(); g.ellipse(540, 1560, 330, 90, 0, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  const fm = ss(u / 1.6); for (let i = 0; i < 34; i++) { const a = fr(i * 0.31), b = fr(i * 0.77), x = 540 + (a - 0.5) * 640 * (0.6 + 0.4 * fm), y = 1540 - b * 260 * fm - 20 * sin(u * 3 + i), r = 40 + 50 * fr(i * 1.9);
    g.fillStyle = i % 3 ? '#FFFFFF' : '#DDF4FF'; g.beginPath(); g.arc(x, y, r * (0.5 + 0.5 * fm), 0, 7); g.fill(); }
  // the counter
  g.fillStyle = lin(g, 0, 1620, 0, 1920, [[0, '#9A5AAA'], [0.06, '#7A3A8A'], [1, '#3A1A48']]); g.fillRect(0, 1620, 1080, 300);
  // the phone on a stand: the stopwatch counts 9:57 -> 10:00, then flashes
  const secs = min(600, 597 + floor(u / 0.3)), hit = secs >= 600, fl = hit ? (sin(u * 18) > 0 ? 1 : 0.6) : 1, txt = `${floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
  g.save(); g.translate(540, 760); g.rotate(-0.05 + 0.03 * (hit ? sin(u * 30) : 0));
  g.fillStyle = '#2A2A30'; g.beginPath(); g.moveTo(-160, 260); g.lineTo(160, 260); g.lineTo(100, 180); g.lineTo(-100, 180); g.closePath(); g.fill();
  g.fillStyle = '#16161C'; rr(g, -230, -260, 460, 470, 50); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.fillStyle = hit ? `rgba(255,${200 * fl | 0},60,1)` : '#3AD8A8'; rr(g, -200, -230, 400, 410, 34); g.fill();
  fitText(g, txt, 0, -40, 360, 200, { col: '#FFFFFF', stroke: [INK, 14] });
  fitText(g, 'MIN', 0, 110, 200, 70, { col: '#FFFFFF', stroke: [INK, 8] });
  g.restore();
  if (hit) for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2 + u; g.strokeStyle = 'rgba(255,240,120,0.9)'; g.lineWidth = 12; g.beginPath(); g.moveTo(540 + 300 * cos(a), 720 + 300 * sin(a)); g.lineTo(540 + 360 * cos(a), 720 + 360 * sin(a)); g.stroke(); }
  bigBrush(g, 800, 1690, -0.2, 30, 1);   // a toothbrush resting on the counter, foamy
  vig(g, 0.3);
}
