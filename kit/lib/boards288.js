// kit/lib/boards288.js (W6o 12-20): s288 "What If You Chewed Ice All Day" boards + props. Boards 1080x1920, u = s since the board started. NO flashing: every glow is a soft swing (<= 0.25 alpha, <= 1.5 Hz).
// Facts (v3\s288-chewed-ice\facts.md): chewing ice makes tiny enamel cracks that can grow and split a tooth; craving ice is linked to low iron (iron deficiency, "pagophagia").
//   toothBoard   a molar cut-away in the gum: the crack grows down the crown and into the root, the nerve glows red, soft pain bolts rise out of the tooth (o.bolt = s the bolts start)
//   cracksBoard  enamel close-up: three ice cubes hit the crown one after the other, each crunch lengthens the hairline cracks; a clock spins in the corner ("over time")
//   ironBoard    a blood tube + a vertical IRON meter: the level drains to near empty, a soft LOW tag
//   iceCube / iceCup  held props (the kit's eat / holdCup / drink poses take them by name)
import { INK, cl, ss, lerp, grain, vig, rad, lin, shade } from './boards.js';
import { fitText } from './short.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI, hypot, floor } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const bgf = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1350, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };
const edge = (g, w, c) => { g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = w + 10; g.stroke(); g.strokeStyle = c; g.lineWidth = w; g.stroke(); };

// ---------- the ice cube (held prop + board art): a clear pale-blue cube with a bright face and a white glint ----------
function cubeArt(g, x, y, s, rot = 0, a = 1) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.globalAlpha = a;
  g.fillStyle = INK; rr(g, -66, -66, 132, 132, 22); g.fill();
  g.fillStyle = '#BFE9FF'; rr(g, -58, -58, 116, 116, 17); g.fill();
  g.fillStyle = '#E9F8FF'; rr(g, -50, -50, 74, 74, 13); g.fill();
  g.fillStyle = '#8CCFF2'; g.beginPath(); g.moveTo(58, -20); g.lineTo(58, 41); g.quadraticCurveTo(58, 58, 41, 58); g.lineTo(-20, 58); g.lineTo(34, 4); g.closePath(); g.fill();
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(-38, -22); g.lineTo(-38, -38); g.lineTo(-22, -38); g.stroke();
  g.restore();
}
addProp('iceCube288', 2.6, 'd', { rot: -PI / 2, use: [0, 0], band: 0, draw(g) { g.save(); g.scale(0.05, 0.05); cubeArt(g, 0, 0, 1, 0.25); g.restore(); } });
// a clear plastic cup, three-quarters full of ice cubes (side view), like the kit's cup
addProp('iceCup288', 5.2, 'h', { rot: -PI / 2, use: [-4.6, -6.5], band: 7, draw(g) {
  g.lineJoin = 'round'; g.beginPath(); g.moveTo(-5, -6.5); g.lineTo(5, -6.5); g.lineTo(3.9, 6.5); g.lineTo(-3.9, 6.5); g.closePath(); g.fillStyle = 'rgba(190,230,250,0.92)'; g.fill(); g.lineWidth = 0.5; g.strokeStyle = '#120E18'; g.stroke();
  for (const [x, y, r] of [[-2.4, -1.6, 2.1], [1.9, -2.6, 2.2], [-0.4, 1.8, 2.1], [2.6, 2.2, 1.7], [-2.7, 3.4, 1.6]]) { g.save(); g.translate(x, y); g.rotate(x * 0.4); g.fillStyle = '#F4FCFF'; g.fillRect(-r, -r, 2 * r, 2 * r); g.lineWidth = 0.35; g.strokeStyle = '#2A4A62'; g.strokeRect(-r, -r, 2 * r, 2 * r); g.restore(); }
  g.fillStyle = '#E8473B'; g.fillRect(2.3, -9.8, 0.9, 5.4); g.fillRect(2.3, -9.8, 3.6, 0.9);   // a straw
  g.beginPath(); g.moveTo(-5, -6.5); g.lineTo(5, -6.5); g.strokeStyle = '#120E18'; g.lineWidth = 0.7; g.stroke(); } });
// an orange pill bottle (white cap, white label with a red cross band), held in a fist
addProp('pills288', 4.2, 'h', { rot: -PI / 2, use: [0, 0], band: 3, draw(g) {
  g.lineJoin = 'round'; g.beginPath(); g.roundRect(-3.2, -3.6, 6.4, 8.6, 1.1); g.fillStyle = '#F29A22'; g.fill(); g.lineWidth = 0.45; g.strokeStyle = '#120E18'; g.stroke();
  g.beginPath(); g.roundRect(-3.5, -6.0, 7.0, 2.8, 0.9); g.fillStyle = '#FFFFFF'; g.fill(); g.stroke();
  g.fillStyle = '#FFFFFF'; g.fillRect(-3.2, -1.7, 6.4, 4.4); g.strokeRect(-3.2, -1.7, 6.4, 4.4); g.fillStyle = '#E8283A'; g.fillRect(-0.55, -0.9, 1.1, 2.8); g.fillRect(-1.6, 0.0, 3.2, 1.0); } });
// a blood-draw syringe, bigger than the kit's (reads at phone size): a clear barrel full of dark red blood, a silver needle
addProp('bloodSyringe288', 8.5, 'h', { rot: 0, use: [0, 13], draw(g) {
  g.beginPath(); g.moveTo(-0.3, 6); g.lineTo(0.3, 6); g.lineTo(0.12, 13); g.lineTo(-0.12, 13); g.closePath(); g.fillStyle = '#C9D2DC'; g.fill(); g.lineWidth = 0.3; g.strokeStyle = '#120E18'; g.stroke();
  g.beginPath(); g.roundRect(-1.7, -6, 3.4, 12, 0.7); g.fillStyle = 'rgba(235,246,252,0.97)'; g.fill(); g.lineWidth = 0.5; g.strokeStyle = '#120E18'; g.stroke();
  g.fillStyle = '#C8142E'; g.fillRect(-1.35, -1, 2.7, 6.6); g.fillStyle = '#F4F6F8'; g.fillRect(-3, -6.7, 6, 1.0); g.fillRect(-0.5, -11, 1, 4.4); g.fillRect(-1.9, -11.8, 3.8, 1.0); } });
// a soda can (warm): the kit's can, plus steam is drawn by the spec
// ---------- the molar ----------
const MOLAR = [[-150, 0], [-190, -90, -170, -190, -90, -190], [-50, -190, -20, -150, 0, -150], [20, -150, 50, -190, 90, -190], [170, -190, 190, -90, 150, 0], [140, 90, 120, 230, 70, 330], [55, 355, 30, 340, 28, 300], [22, 220, 18, 120, 0, 70], [-18, 120, -22, 230, -28, 300], [-30, 340, -55, 355, -70, 330], [-120, 230, -140, 90, -150, 0]];
function molarPath(g, cx, cy, s) { g.beginPath(); g.moveTo(cx + MOLAR[0][0] * s, cy + MOLAR[0][1] * s); for (let i = 1; i < MOLAR.length; i++) { const p = MOLAR[i]; g.bezierCurveTo(cx + p[0] * s, cy + p[1] * s, cx + p[2] * s, cy + p[3] * s, cx + p[4] * s, cy + p[5] * s); } g.closePath(); }
function molar(g, cx, cy, s, o = {}) {
  molarPath(g, cx, cy, s); g.fillStyle = lin(g, cx - 190 * s, cy - 190 * s, cx + 190 * s, cy + 340 * s, [[0, '#FFFFFF'], [0.5, '#F4EEDD'], [1, '#D9CFB4']]); g.fill();
  g.save(); molarPath(g, cx, cy, s); g.clip();
  g.fillStyle = 'rgba(120,90,50,0.14)'; g.fillRect(cx + 70 * s, cy - 200 * s, 140 * s, 600 * s);       // the shaded side
  g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(cx - 100 * s, cy - 120 * s, 30 * s, 56 * s, 0.2, 0, 7); g.fill();  // a gloss
  const nv = o.nerve || 0;                                                                                                              // the nerve: a pink-red line down the middle, glowing red when it hurts
  g.strokeStyle = nv > 0 ? `rgba(255,${floor(110 - 80 * nv)},${floor(120 - 90 * nv)},1)` : '#F0A8B0'; g.lineWidth = 24 * s; g.lineCap = 'round';
  g.beginPath(); g.moveTo(cx, cy - 20 * s); g.lineTo(cx, cy + 120 * s); g.moveTo(cx, cy + 90 * s); g.lineTo(cx - 36 * s, cy + 290 * s); g.moveTo(cx, cy + 90 * s); g.lineTo(cx + 40 * s, cy + 290 * s); g.stroke();
  g.restore();
  molarPath(g, cx, cy, s); g.lineWidth = 11 * s; g.lineJoin = 'round'; g.strokeStyle = INK; g.stroke();
}
// a jagged crack from a list of points, drawn up to the fraction k
function crackLine(g, pts, k, w = 9, col = '#2A1A10') {
  if (k <= 0) return; let tot = 0; for (let i = 1; i < pts.length; i++) tot += hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  let run = k * tot; g.beginPath(); g.moveTo(...pts[0]);
  for (let i = 1; i < pts.length && run > 0; i++) { const d = hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]), f = min(1, run / d); g.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f); run -= d; }
  g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = col; g.lineWidth = w; g.stroke(); }
function bolt(g, x, y, ang, len, w, a = 1) {   // a lightning zig-zag from (x,y) along ang
  g.save(); g.translate(x, y); g.rotate(ang); g.globalAlpha = a; g.beginPath(); g.moveTo(0, 0); const n = 5; for (let i = 1; i <= n; i++) g.lineTo(len * i / n, (i % 2 ? -1 : 1) * w * 1.4 * (1 - i / (n + 2))); edge(g, w, '#FFE34A'); g.restore();
}

// ---------- 1. tooth board: the crack runs down the crown into the root, the nerve glows, bolts shoot up ----------
export function toothBoard(g, u, o = {}) {
  bgf(g, '#FF9A6B', '#B8324A', 540, 900); const cx = 540, cy = 760, s = 2.05;
  const kC = ss((u - 0.2) / 1.0), kP = ss((u - (o.bolt ?? 1.15)) / 0.5), pulse = 0.5 + 0.5 * sin(u * 7);
  // the gum + bone block the root sits in (a cut-away)
  g.fillStyle = INK; rr(g, 70, cy + 12 * s - 6, 940, 880, 90); g.fill(); g.fillStyle = lin(g, 0, cy + 10 * s, 0, cy + 880, [[0, '#F7889A'], [1, '#C8405E']]); rr(g, 76, cy + 12 * s, 928, 868, 86); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.16)'; ell(g, 300, cy + 300, 110, 220, 0.2); g.fill();
  const shake = kP > 0.05 && kP < 1 ? 5 * sin(u * 40) : 0;
  g.save(); g.translate(shake, 0);
  molar(g, cx, cy, s, { nerve: kP * (0.6 + 0.4 * pulse) });
  // the crack: top of the crown -> the neck -> down the left root; a side branch and a chip that falls off the crown
  const pts = [[0, -150], [-22, -100], [10, -52], [-26, 0], [6, 60], [-14, 130], [-30, 210], [-24, 290]].map(([x, y]) => [cx + x * s, cy + y * s]);
  crackLine(g, pts, kC, 17); crackLine(g, [[10, -52], [60, -20], [58, 30]].map(([x, y]) => [cx + x * s, cy + y * s]), ss((u - 0.6) / 0.5), 11);
  if (kC > 0.12) { const f = ss((u - 0.35) / 0.5); g.save(); g.translate(cx + (-120 - 70 * f) * s, cy + (-150 + 120 * f * f) * s); g.rotate(-0.5 - 1.6 * f); g.globalAlpha = 1 - 0.7 * ss((u - 1.2) / 0.6); g.beginPath(); g.moveTo(-26, -20); g.lineTo(24, -26); g.lineTo(30, 20); g.lineTo(-18, 28); g.closePath(); g.fillStyle = '#FAF4E4'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); g.restore(); }
  g.restore();
  // pain: soft rings from the nerve + bolts rising up past the crown
  if (kP > 0) { for (let i = 0; i < 2; i++) { const r = 120 + 380 * ss(kP * 0.9 + i * 0.0) * (1 - i * 0.35); g.strokeStyle = `rgba(255,70,70,${0.38 * (1 - kP) + 0.1})`; g.lineWidth = 16; g.beginPath(); g.arc(cx, cy + 40 * s, r, 0, 7); g.stroke(); }
    const L = [[-300, 300, -2.0, 440], [300, 280, -1.15, 470], [-70, 240, -1.56, 560], [-470, 520, -2.55, 330], [470, 520, -0.6, 330]];
    L.forEach(([dx, dy, a, len], i) => bolt(g, cx + dx * 0.5, cy + dy * 0.5 + 40, a, len * ss(kP * 1.3 - i * 0.06), 22, ss(kP * 4 - i * 0.2)));
  }
  vig(g, 0.34, 520, 1300); grain(g, u);
}

// ---------- 2. cracks board: ice hits the enamel three times, the hairline cracks grow, a clock spins ----------
export function cracksBoard(g, u, o = {}) {
  bgf(g, '#7FD3F2', '#2C5E9E', 540, 760); const cx = 540, cy = 1010, s = 2.7, hits = [0.12, 0.8, 1.45];
  // soft blue "enamel macro" backdrop: big circles
  g.fillStyle = 'rgba(255,255,255,0.10)'; for (let i = 0; i < 6; i++) { ell(g, 160 + i * 170, 1530 + 60 * sin(i * 2), 110, 110); g.fill(); }
  const lv = (i) => ss((u - hits[i] - 0.1) / 0.45), c1 = lv(0), c2 = lv(1), c3 = lv(2);
  // the crown (only the top of the tooth, big)
  g.save(); g.translate(0, 0); molar(g, cx, cy, s, {}); g.restore();
  const P = (a) => a.map(([x, y]) => [cx + x * s, cy + y * s]);
  crackLine(g, P([[-4, -150], [-6, -120], [8, -92]]), c1, 12);
  crackLine(g, P([[8, -92], [-10, -58], [4, -20]]), c2, 14); crackLine(g, P([[-6, -122], [-60, -96], [-86, -60]]), c2, 9); crackLine(g, P([[-4, -150], [60, -120], [92, -80]]), c2, 9);
  crackLine(g, P([[4, -20], [-24, 30], [-8, 80], [-30, 150]]), c3, 17); crackLine(g, P([[-86, -60], [-110, -10]]), c3, 9); crackLine(g, P([[92, -80], [112, -20], [96, 30]]), c3, 9); crackLine(g, P([[-10, -58], [50, -34], [66, 8]]), c3, 10);
  // the ice cubes: drop from above, hit the crown, split and fall away
  hits.forEach((h, i) => { const k = (u - (h - 0.32)) / 0.32; if (k < 0 || u > h + 0.55) return; const top = cy - 190 * s - 60;
    if (u < h) { const y = lerp(-140, top, k * k), x = cx + (i - 1) * 40; cubeArt(g, x, y, 1.15, 0.2 * (i + 1) * k); }
    else { const f = (u - h) / 0.5, x0 = cx + (i - 1) * 40;
      for (const sd of [-1, 1]) cubeArt(g, x0 + sd * (30 + 170 * f), top + 20 + 520 * f * f, 0.6, sd * (0.4 + 3 * f), 1 - f);
      // crunch lines
      g.strokeStyle = INK; g.lineWidth = 11; g.lineCap = 'round'; for (let a = 0; a < 7; a++) { const an = -PI + (a + 0.5) * PI / 7, r0 = 110 + 30 * f, r1 = r0 + 70 * (1 - f); g.globalAlpha = 1 - f; g.beginPath(); g.moveTo(x0 + cos(an) * r0, top + 20 + sin(an) * r0 * 0.7); g.lineTo(x0 + cos(an) * (r0 + r1 * 0.5), top + 20 + sin(an) * (r0 + r1 * 0.5) * 0.7); g.stroke(); g.globalAlpha = 1; } } });
  // the clock ("over time")
  const kx = 190, ky = 330, R = 120; g.fillStyle = INK; g.beginPath(); g.arc(kx, ky, R + 12, 0, 7); g.fill(); g.fillStyle = '#FFF8E8'; g.beginPath(); g.arc(kx, ky, R, 0, 7); g.fill();
  g.strokeStyle = INK; g.lineWidth = 8; g.lineCap = 'round'; for (let i = 0; i < 12; i++) { const a = i * PI / 6; g.beginPath(); g.moveTo(kx + sin(a) * (R - 14), ky - cos(a) * (R - 14)); g.lineTo(kx + sin(a) * (R - 4), ky - cos(a) * (R - 4)); g.stroke(); }
  const ha = u * 5.2; g.lineWidth = 12; g.beginPath(); g.moveTo(kx, ky); g.lineTo(kx + sin(ha) * (R - 22), ky - cos(ha) * (R - 22)); g.stroke(); g.lineWidth = 15; g.beginPath(); g.moveTo(kx, ky); g.lineTo(kx + sin(ha / 12) * (R - 62), ky - cos(ha / 12) * (R - 62)); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(kx, ky, 12, 0, 7); g.fill();
  vig(g, 0.3, 520, 1300); grain(g, u);
}

// ---------- 3. iron board: a blood tube + a vertical IRON meter that drains to almost empty ----------
export function ironBoard(g, u, o = {}) {
  bgf(g, '#B07BE8', '#4A2A86', 540, 800);
  const fill = lerp(0.62, 0.1, ss((u - 0.5) / 0.9)), low = ss((u - 1.35) / 0.3), pulse = 0.5 + 0.5 * sin(u * 6);
  // the blood tube (left): glass, red blood, a white cap with a stripe and a label
  const tx = 300, ty = 520, tw = 170, th = 900;
  g.fillStyle = INK; rr(g, tx - tw / 2 - 10, ty - 10, tw + 20, th + 20, 90); g.fill(); g.fillStyle = 'rgba(225,244,255,0.95)'; rr(g, tx - tw / 2, ty, tw, th, 80); g.fill();
  const bl = ty + 230; g.save(); rr(g, tx - tw / 2, ty, tw, th, 80); g.clip(); g.fillStyle = lin(g, 0, bl, 0, ty + th, [[0, '#E8283A'], [1, '#A5122A']]); g.fillRect(tx - tw / 2, bl + 8 * sin(u * 3), tw, th); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(tx - tw / 2 + 22, bl + 20, 22, th - 140); g.restore();
  g.fillStyle = INK; rr(g, tx - tw / 2 - 18, ty - 70, tw + 36, 100, 22); g.fill(); g.fillStyle = '#F2D23A'; rr(g, tx - tw / 2 - 8, ty - 60, tw + 16, 80, 16); g.fill();
  g.fillStyle = '#FFFFFF'; rr(g, tx - tw / 2 + 14, ty + 560, tw - 28, 190, 14); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); g.fillStyle = '#E8283A'; g.beginPath(); g.arc(tx, ty + 640, 34, 0, 7); g.fill();
  // the IRON meter (right): a tall tube with a scale; the fill drains; a soft LOW tag
  const mx = 740, my = 400, mw = 230, mh = 1100;
  fitText(g, 'IRON', mx, my - 150, 460, 150, { col: '#FFFFFF', stroke: [INK, 14] });
  g.fillStyle = INK; rr(g, mx - mw / 2 - 12, my - 12, mw + 24, mh + 24, 70); g.fill(); g.fillStyle = '#F4EFFF'; rr(g, mx - mw / 2, my, mw, mh, 60); g.fill();
  g.save(); rr(g, mx - mw / 2, my, mw, mh, 60); g.clip(); const fy = my + mh * (1 - fill); g.fillStyle = lin(g, 0, fy, 0, my + mh, [[0, low > 0.5 ? '#FF4A3A' : '#F2A02A'], [1, '#B8461C']]); g.fillRect(mx - mw / 2, fy, mw, mh); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(mx - mw / 2 + 24, fy + 10, 24, mh * fill - 40); g.restore();
  g.strokeStyle = INK; g.lineWidth = 7; g.lineCap = 'round'; for (let i = 1; i < 8; i++) { const y = my + (mh / 8) * i; g.beginPath(); g.moveTo(mx + mw / 2 + 12, y); g.lineTo(mx + mw / 2 + (i % 2 ? 44 : 70), y); g.stroke(); }
  // the LOW tag beside the fill line
  if (low > 0) { const y = my + mh * (1 - fill) - 30; g.save(); g.translate(mx + mw / 2 + 100 - 40 * (1 - low), y - 90); g.scale(low, low); g.globalAlpha = 0.9 + 0.1 * pulse; g.fillStyle = INK; rr(g, -110, -52, 220, 104, 24); g.fill(); g.fillStyle = '#FF4A3A'; rr(g, -102, -44, 204, 88, 18); g.fill(); fitText(g, 'LOW', 0, 0, 170, 62, { col: '#FFFFFF' }); g.restore(); }
  // an iron nugget (Fe tile) top-left
  g.save(); g.translate(150, 250); g.rotate(-0.12); g.fillStyle = INK; rr(g, -92, -92, 184, 184, 28); g.fill(); g.fillStyle = '#C9D2DC'; rr(g, -82, -82, 164, 164, 22); g.fill(); fitText(g, 'Fe', 0, 8, 120, 90, { col: '#2A3550' }); g.restore();
  vig(g, 0.3, 520, 1300); grain(g, u);
}

// ---------- 4. no-ice board: a big ice cube wobbles (a smug face), then a red no-sign stamps down on it ("he can't stand ice") ----------
export function noIceBoard(g, u, o = {}) {
  bgf(g, '#5FD0C8', '#14606E', 540, 860); const st = o.stamp ?? 0.7, k = ss((u - st) / 0.22), cx = 540, cy = 930;
  g.fillStyle = 'rgba(255,255,255,0.12)'; for (let i = 0; i < 7; i++) { ell(g, 120 + i * 140, 1560 + 50 * sin(i * 2 + u), 100, 100); g.fill(); }
  g.fillStyle = 'rgba(0,0,0,0.18)'; ell(g, cx, cy + 330, 300 - 40 * k, 50); g.fill();
  const wob = (1 - k) * 0.05 * sin(u * 9), sh = k > 0 ? 7 * sin(u * 45) * (1 - ss((u - st - 0.3) / 0.4)) : 0;
  g.save(); g.translate(cx + sh, cy); g.rotate(wob); cubeArt(g, 0, 0, 4.1); g.restore();
  // the face on the cube: smug before the stamp, sick after
  g.save(); g.translate(cx + sh, cy + 20); g.lineCap = 'round'; g.strokeStyle = INK; g.fillStyle = INK;
  if (k < 0.5) { for (const sd of [-1, 1]) { g.beginPath(); g.arc(sd * 105, -40, 30, 0, 7); g.fill(); } g.lineWidth = 14; g.beginPath(); g.arc(0, 40, 95, 0.15 * PI, 0.85 * PI); g.stroke(); }
  else { g.lineWidth = 14; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * 105 - 28, -70); g.lineTo(sd * 105 + 28, -10); g.moveTo(sd * 105 + 28, -70); g.lineTo(sd * 105 - 28, -10); g.stroke(); } g.beginPath(); g.arc(0, 130, 80, 1.15 * PI, 1.85 * PI); g.stroke(); }
  g.restore();
  if (k > 0) { g.save(); g.translate(cx, cy); const sc = lerp(1.7, 1, k); g.scale(sc, sc); g.globalAlpha = k; g.lineCap = 'round'; const R = 400;
    g.strokeStyle = INK; g.lineWidth = 86; g.beginPath(); g.arc(0, 0, R, 0, 7); g.moveTo(-R * 0.71, -R * 0.71); g.lineTo(R * 0.71, R * 0.71); g.stroke();
    g.strokeStyle = '#E8283A'; g.lineWidth = 64; g.stroke(); g.restore(); }
  vig(g, 0.3, 520, 1300); grain(g, u);
}
