// kit/lib/boards246.js (W2p 12-18): s246 "What If You Shared a Drink" boards + props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s246-shared-drink\facts.md: CDC, Mayo, SMW 2023): mono (EBV) spreads by saliva, also on shared cups, even before symptoms; the spleen swells
// (under the LEFT ribs = screen right in a front view); a hit can tear it -> inside bleeding; surgeons stop it. No numbers on screen.
//   cupBoard     close on the friend's red party cup at dusk (string-light bokeh): green-purple virus specks crawl over the rim and into the drink
//   spleenBoard  inside his belly under the left ribs: {mode: 'swell'} the spleen swells up big (from spleenAt) | 'tear' {tearAt} it splits, red spreads |
//                'fix' a blue-gloved hand closes the tear with stitches, the red fades, a green pulse
// Props (prop units): cupDraw (a red party cup), shakeDraw (a pink milkshake + straw + cream); zzz (sleep letters, plate px), swellGlow (a red swelling at his side)
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
export { sweatDrops } from './boards204.js';
const { sin, cos, max, min, PI, abs } = Math;

// ---------- a virus speck: a round body with knobbed spikes (green-purple), it wobbles ----------
function virus(g, x, y, r, u, a = 1) { g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(u * 0.8);
  for (let i = 0; i < 9; i++) { const t = i / 9 * PI * 2; g.strokeStyle = INK; g.lineWidth = r * 0.28; g.beginPath(); g.moveTo(cos(t) * r * 0.8, sin(t) * r * 0.8); g.lineTo(cos(t) * r * 1.45, sin(t) * r * 1.45); g.stroke();
    g.fillStyle = '#C04AE0'; g.beginPath(); g.arc(cos(t) * r * 1.5, sin(t) * r * 1.5, r * 0.26, 0, 7); g.fill(); g.lineWidth = r * 0.08; g.stroke(); }
  g.fillStyle = INK; g.beginPath(); g.arc(0, 0, r * 1.05, 0, 7); g.fill();
  g.fillStyle = lin(g, -r, -r, r, r, [[0, '#B8F05A'], [1, '#4A9A2A']]); g.beginPath(); g.arc(0, 0, r * 0.92, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.45)'; g.beginPath(); g.ellipse(-r * 0.3, -r * 0.35, r * 0.28, r * 0.16, -0.6, 0, 7); g.fill(); g.restore(); }

// ---------- cupBoard: the friend's red party cup, close, at the party; the virus specks crawl over the rim ----------
export function cupBoard(g, u, o = {}) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#3A2A8A'], [0.45, '#C8508A'], [1, '#F29A4A']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 16; i++) { const x = rnd(i + 2) * 1080, y = 140 + rnd(i + 9) * 760, c = ['rgba(255,220,120,0.9)', 'rgba(255,150,200,0.8)', 'rgba(140,220,255,0.8)'][i % 3]; glow(g, x, y + 8 * sin(u * 2 + i), 60 + 50 * rnd(i), c, 0.55); }
  g.strokeStyle = 'rgba(20,10,30,0.55)'; g.lineWidth = 5; g.beginPath(); g.moveTo(-20, 260); g.quadraticCurveTo(540, 420, 1100, 240); g.stroke();   // the string-light cable
  for (let i = 0; i < 9; i++) { const x = i * 130 + 20, y = 260 + 150 * (1 - ((x - 540) / 560) ** 2) * 0.9; glow(g, x, y + 30, 50, 'rgba(255,230,140,1)', 0.8); g.fillStyle = '#FFF2B0'; g.beginPath(); g.arc(x, y + 30, 14, 0, 7); g.fill(); }
  // the gingham table top (a perspective band)
  g.fillStyle = '#F4F0F0'; g.fillRect(0, 1380, 1080, 540); g.fillStyle = 'rgba(220,40,50,0.55)'; for (let x = -200; x < 1200; x += 120) { g.beginPath(); g.moveTo(x, 1380); g.lineTo(x + 60, 1380); g.lineTo(x + 60 + (x - 480) * 0.6, 1920); g.lineTo(x + (x - 480) * 0.6, 1920); g.closePath(); g.fill(); }
  for (let y = 1420; y < 1920; y += 110) { g.fillStyle = 'rgba(220,40,50,0.35)'; g.fillRect(0, y, 1080, 50); }
  // the cup (big, centred): red outside, white rim, a dark soda inside (seen from a little above)
  const cx = 540, top = 620 + 6 * sin(u * 1.6), bot = 1560, wT = 330, wB = 230;
  g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.ellipse(cx + 30, bot + 10, wB + 60, 50, 0, 0, 7); g.fill();
  g.fillStyle = INK; g.beginPath(); g.moveTo(cx - wT - 14, top); g.lineTo(cx + wT + 14, top); g.lineTo(cx + wB + 12, bot); g.quadraticCurveTo(cx, bot + 50, cx - wB - 12, bot); g.closePath(); g.fill();
  g.fillStyle = lin(g, cx - wT, 0, cx + wT, 0, [[0, '#A8141E'], [0.35, '#F0303A'], [0.6, '#E0202C'], [1, '#8A0E18']]); g.beginPath(); g.moveTo(cx - wT, top); g.lineTo(cx + wT, top); g.lineTo(cx + wB, bot); g.quadraticCurveTo(cx, bot + 38, cx - wB, bot); g.closePath(); g.fill();
  for (const yy of [0.16, 0.3]) { const y = lerp(top, bot, yy), w = lerp(wT, wB, yy); g.strokeStyle = 'rgba(80,0,10,0.45)'; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - w, y); g.quadraticCurveTo(cx, y + 26, cx + w, y); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,0.4)'; g.beginPath(); g.moveTo(cx - wT * 0.62, top + 40); g.lineTo(cx - wT * 0.48, top + 40); g.lineTo(cx - wB * 0.4, bot - 40); g.lineTo(cx - wB * 0.54, bot - 40); g.closePath(); g.fill();
  g.fillStyle = INK; g.beginPath(); g.ellipse(cx, top, wT + 18, 78, 0, 0, 7); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(cx, top, wT + 6, 68, 0, 0, 7); g.fill();
  g.fillStyle = lin(g, 0, top - 50, 0, top + 50, [[0, '#5A2A1A'], [1, '#2A1008']]); g.beginPath(); g.ellipse(cx, top + 6, wT - 18, 50, 0, 0, 7); g.fill();
  for (let i = 0; i < 7; i++) { g.fillStyle = 'rgba(255,240,220,0.7)'; g.beginPath(); g.arc(cx - 200 + i * 66, top + 10 + 12 * sin(u * 5 + i), 6, 0, 7); g.fill(); }   // fizz
  // the virus specks: they ride in on the rim from the front-left (where his friend drank), crawl around it and drop into the drink
  const k = ss((u - 0.05) / 0.5);
  for (let i = 0; i < 11; i++) { const ph = fr(rnd(i + 4) + u * 0.22), a = PI * 0.75 + ph * PI * 1.6, rr = 1 + 0.05 * sin(u * 4 + i), drop = i % 3 === 0 ? ss((u - 0.4 - 0.1 * i % 0.6) / 0.6) : 0;
    const x = cx + cos(a) * (wT + 4) * rr * (1 - 0.6 * drop), y = top + sin(a) * 70 * rr + drop * 30; virus(g, x, y, 26 + 8 * rnd(i), u + i, k * (1 - 0.6 * drop)); }
  for (let i = 0; i < 5; i++) virus(g, cx - 420 + 60 * sin(u * 1.2 + i) + i * 30, top - 260 + i * 70 + 30 * sin(u * 2 + i * 2), 22, u + i, k * 0.9);
  const lab = ss((u - 0.3) / 0.3); if (lab > 0) { g.save(); g.globalAlpha = lab; const x = 540, y = 330; g.fillStyle = INK; g.beginPath(); g.roundRect(x - 300, y - 70, 600, 140, 34); g.fill();
    g.fillStyle = '#8ADB3A'; g.beginPath(); g.roundRect(x - 290, y - 60, 580, 120, 28); g.fill(); fitText(g, 'MONO VIRUS', x, y, 520, 86, { col: INK }); g.restore(); }
  grain(g, u); vig(g, 0.3);
}

// ---------- the belly world (left upper belly): warm pink walls, the lower ribs across the top right, floating cells ----------
function world(g, u, hot = 0) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#F28A9A'], [0.55, '#CC4E70'], [1, '#6A1A40']]); g.fillRect(0, 0, 1080, 1920);
  g.strokeStyle = 'rgba(255,205,215,0.2)'; g.lineWidth = 14; for (let i = 0; i < 15; i++) { const y = 80 + i * 128; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(330, y + 50 * sin(i + u), 760, y - 40, 1080, y + 30 * sin(i * 2)); g.stroke(); }
  for (let i = 0; i < 20; i++) { g.fillStyle = `rgba(255,${205 - 130 * hot},${215 - 130 * hot},${0.18 + 0.18 * rnd(i)})`; g.beginPath(); g.arc(rnd(i + 3) * 1080, fr(rnd(i) - u * 0.05) * 1920, 8 + 10 * rnd(i + 1), 0, 7); g.fill(); }
  glow(g, 560, 980, 720, 'rgba(255,170,185,0.45)', 0.5);
  // the lower ribs: cream bars that curve down across the top (his left side), a soft shadow under each
  for (let i = 0; i < 4; i++) { const y0 = 180 + i * 150, P = [[-40, y0 - 60], [300, y0 + 10], [700, y0 + 90], [1120, y0 + 250]];
    for (const [w, c] of [[86, 'rgba(60,10,30,0.35)'], [70, INK], [56, '#F6E6CC'], [18, '#FFFFFF']]) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(P[0][0], P[0][1] + (w === 86 ? 26 : 0)); g.bezierCurveTo(P[1][0], P[1][1] + (w === 86 ? 26 : 0), P[2][0], P[2][1] + (w === 86 ? 26 : 0), P[3][0], P[3][1] + (w === 86 ? 26 : 0)); g.stroke(); } }
  // the stomach (left, soft orange) + a loop of gut (bottom), behind the spleen
  g.fillStyle = INK; g.beginPath(); g.ellipse(250, 1180, 250, 330, 0.3, 0, 7); g.fill(); g.fillStyle = lin(g, 0, 900, 0, 1500, [[0, '#F6B48A'], [1, '#D88A5A']]); g.beginPath(); g.ellipse(250, 1180, 236, 316, 0.3, 0, 7); g.fill();
  g.strokeStyle = INK; g.lineWidth = 120; g.lineCap = 'round'; g.beginPath(); g.moveTo(80, 1760); g.bezierCurveTo(400, 1600, 700, 1840, 1100, 1660); g.stroke(); g.strokeStyle = '#F7C79A'; g.lineWidth = 100; g.stroke();
}
// the spleen: a purple-red bean under the ribs (screen right), s = size 0..1 (swelling), th = throb; returns its centre + size
function spleen(g, u, s, th = 0) { const cx = 690, cy = 1020, w = 150 + 230 * s + 10 * th, h = 250 + 280 * s + 12 * th;
  g.save(); g.translate(cx, cy); g.rotate(-0.45);
  const bean = (k) => { g.beginPath(); g.moveTo(0, -h * k); g.bezierCurveTo(w * 1.15 * k, -h * k, w * 1.05 * k, h * k, 0, h * k); g.bezierCurveTo(-w * 0.8 * k, h * k, -w * 0.35 * k, h * 0.2 * k, -w * 0.55 * k, 0); g.bezierCurveTo(-w * 0.35 * k, -h * 0.2 * k, -w * 0.8 * k, -h * k, 0, -h * k); g.closePath(); };
  g.fillStyle = INK; bean(1.06); g.fill();
  g.fillStyle = lin(g, -w, -h, w, h, [[0, '#C0506A'], [0.5, '#8A2048'], [1, '#5A1030']]); bean(1); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.32)'; g.beginPath(); g.ellipse(w * 0.35, -h * 0.45, w * 0.18, h * 0.22, 0.2, 0, 7); g.fill();
  if (s > 0.5) { g.strokeStyle = `rgba(255,200,220,${(s - 0.5) * 1.2})`; g.lineWidth = 6; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(w * 0.7, -h * 0.5 + i * h * 0.3); g.lineTo(w * 0.95, -h * 0.4 + i * h * 0.3); g.stroke(); } }   // stretch marks of the swelling
  g.restore(); return { cx, cy, w, h }; }
const tag = (g, x, y, txt, col, tc, k) => { if (k <= 0) return; g.save(); g.globalAlpha = k; g.translate(x, y); g.scale(0.85 + 0.15 * k, 0.85 + 0.15 * k); g.fillStyle = INK; g.beginPath(); g.roundRect(-250, -66, 500, 132, 32); g.fill();
  g.fillStyle = col; g.beginPath(); g.roundRect(-240, -56, 480, 112, 26); g.fill(); fitText(g, txt, 0, 0, 430, 80, { col: tc }); g.restore(); };

// ---------- spleenBoard {mode, spleenAt, tearAt} ----------
export function spleenBoard(g, u, o = {}) { const mode = o.mode || 'swell', th = 0.5 + 0.5 * sin(u * 9);
  if (mode === 'swell') { const s = ss((u - (o.spleenAt ?? 1.0)) / 1.1); world(g, u, 0.2 * s);
    for (let i = 0; i < 9; i++) { const a = rnd(i) * 7, d = 330 + 120 * sin(u * 1.5 + i), x = 690 + d * cos(a + u * 0.4), y = 1020 + d * 1.2 * sin(a + u * 0.4); virus(g, x, y, 20, u + i, ss(u / 0.3)); }
    const S = spleen(g, u, s, th * s); if (s > 0.3) glow(g, S.cx, S.cy, 300 + 200 * s, 'rgba(255,60,90,0.9)', 0.25 * s);
    tag(g, 540, 1640, 'SPLEEN', '#FFE14A', INK, ss((u - (o.spleenAt ?? 1.0) + 0.1) / 0.3)); }
  else if (mode === 'tear') { const at = o.tearAt ?? 1.2, k = ss((u - at) / 0.25), sp = ss((u - at) / 1.2); world(g, u, 0.4 + 0.5 * sp);
    const S = spleen(g, u, 1, th); g.save(); g.translate(S.cx, S.cy); g.rotate(-0.45);
    if (k > 0) { g.strokeStyle = INK; g.lineWidth = 22 * k; g.lineJoin = 'round'; g.beginPath(); for (let j = 0; j < 8; j++) g.lineTo(-S.w * 0.2 + (j % 2 ? 40 : -30) * k, -S.h * 0.75 + j * S.h * 0.21); g.stroke();
      g.strokeStyle = '#E0102A'; g.lineWidth = 10 * k; g.stroke(); }
    g.restore();
    for (let i = 0; i < 22; i++) { const a = rnd(i) * 7, d = sp * (120 + 520 * rnd(i + 5)), x = S.cx - 40 + d * cos(a) * 1.1, y = S.cy + d * sin(a) * 0.9 + 140 * sp * rnd(i + 2); glow(g, x, y, 110 + 150 * sp * rnd(i + 7), 'rgba(220,10,30,0.95)', 0.3 + 0.4 * sp); }
    for (let i = 0; i < 30; i++) { const a = rnd(i + 11) * 7, d = sp * 600 * fr(rnd(i) + u * 0.5), x = S.cx + d * cos(a), y = S.cy + d * sin(a) * 0.8 + 60; g.fillStyle = '#E0202E'; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 12 + 6 * rnd(i), 0, 7); g.fill(); g.stroke(); }
    if (k > 0 && u - at < 0.35) { g.fillStyle = `rgba(255,255,255,${0.6 * (1 - (u - at) / 0.35)})`; g.fillRect(0, 0, 1080, 1920); }
    tag(g, 540, 1640, 'BLEEDING INSIDE', '#E0303A', '#FFFFFF', ss((u - at - 0.3) / 0.3)); }
  else { // fix: the torn spleen, the red haze fades, a blue-gloved hand stitches the tear shut, then a green pulse
    const sp = 1 - ss((u - 0.6) / 1.0); world(g, u, 0.4 * sp); for (let i = 0; i < 16; i++) { const a = rnd(i) * 7, d = 200 + 420 * rnd(i + 5); glow(g, 650 + d * cos(a), 1060 + d * sin(a) * 0.9, 140, 'rgba(220,10,30,0.95)', 0.45 * sp); }
    const S = spleen(g, u, 1, 0.3 * th), st = ss((u - 0.2) / 1.0); g.save(); g.translate(S.cx, S.cy); g.rotate(-0.45);
    g.strokeStyle = INK; g.lineWidth = 18; g.beginPath(); for (let j = 0; j < 8; j++) g.lineTo(-S.w * 0.2 + (j % 2 ? 40 : -30) * (1 - 0.7 * st), -S.h * 0.75 + j * S.h * 0.21); g.stroke();
    const n = Math.floor(st * 6); g.strokeStyle = '#1E2A8A'; g.lineWidth = 9; g.lineCap = 'round'; for (let j = 0; j < n; j++) { const y = -S.h * 0.65 + j * S.h * 0.26; g.beginPath(); g.moveTo(-S.w * 0.2 - 60, y - 14); g.lineTo(-S.w * 0.2 + 60, y + 14); g.stroke(); }
    g.restore();
    // the gloved hand + the needle holder, from the bottom right, following the stitch line
    const j = min(5, Math.floor(st * 6)), hx = S.cx - S.w * 0.2 * cos(0.45) + 60 + (-S.h * 0.65 + j * S.h * 0.26) * sin(0.45) + 20 * sin(u * 9), hy = S.cy + (-S.h * 0.65 + j * S.h * 0.26) * cos(0.45) + 40;
    g.strokeStyle = INK; g.lineWidth = 150; g.lineCap = 'round'; g.beginPath(); g.moveTo(1200, 2000); g.lineTo(hx + 190, hy + 230); g.stroke(); g.strokeStyle = '#5AA8F0'; g.lineWidth = 128; g.stroke();
    g.fillStyle = INK; g.beginPath(); g.ellipse(hx + 150, hy + 180, 112, 92, -0.7, 0, 7); g.fill(); g.fillStyle = '#7AC0FF'; g.beginPath(); g.ellipse(hx + 150, hy + 180, 100, 80, -0.7, 0, 7); g.fill();
    g.strokeStyle = INK; g.lineWidth = 26; g.beginPath(); g.moveTo(hx + 110, hy + 130); g.lineTo(hx + 8, hy + 10); g.stroke(); g.strokeStyle = '#D8DDE6'; g.lineWidth = 14; g.stroke();
    const ok = ss((u - 1.3) / 0.3); if (ok > 0) glow(g, S.cx, S.cy, 420, 'rgba(90,255,140,0.9)', 0.35 * ok * (0.7 + 0.3 * sin(u * 8)));
    tag(g, 540, 1640, 'BLEEDING STOPPED', '#3AD86A', INK, ok); }
  grain(g, u); vig(g, 0.32);
}

// ---------- held props (prop units, centred on the grip) ----------
export function cupDraw(g) {   // a red party cup, rim up (top at y -7)
  g.fillStyle = INK; g.beginPath(); g.moveTo(-4.6, -7.4); g.lineTo(4.6, -7.4); g.lineTo(3.4, 7.4); g.lineTo(-3.4, 7.4); g.closePath(); g.fill();
  g.fillStyle = '#E8202C'; g.beginPath(); g.moveTo(-4.1, -6.8); g.lineTo(4.1, -6.8); g.lineTo(3.0, 6.9); g.lineTo(-3.0, 6.9); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(-2.8, -5.6, 0.9, 11); g.strokeStyle = 'rgba(90,0,10,0.5)'; g.lineWidth = 0.35; for (const y of [-4.6, -3.2]) { g.beginPath(); g.moveTo(-4, y); g.lineTo(4, y); g.stroke(); }
  g.fillStyle = '#FFFFFF'; g.fillRect(-4.6, -7.6, 9.2, 1.1); }
export function shakeDraw(g) {   // a pink milkshake in a clear cup: whipped cream, a cherry, a striped straw (top at y -12)
  g.strokeStyle = INK; g.lineWidth = 1.4; g.beginPath(); g.moveTo(1.2, -2); g.lineTo(3.2, -13); g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 0.9; g.stroke(); g.strokeStyle = '#E8202C'; g.lineWidth = 0.9; g.setLineDash([0.9, 0.9]); g.stroke(); g.setLineDash([]);
  g.fillStyle = INK; g.beginPath(); g.moveTo(-4.4, -3.2); g.lineTo(4.4, -3.2); g.lineTo(3.2, 8); g.lineTo(-3.2, 8); g.closePath(); g.fill();
  g.fillStyle = '#FF8AC0'; g.beginPath(); g.moveTo(-3.9, -2.7); g.lineTo(3.9, -2.7); g.lineTo(2.8, 7.4); g.lineTo(-2.8, 7.4); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(-2.9, -1.8, 0.8, 8);
  g.fillStyle = INK; g.beginPath(); g.arc(-1.8, -3.6, 2.3, 0, 7); g.arc(1.6, -3.8, 2.4, 0, 7); g.arc(0, -5.6, 2.3, 0, 7); g.fill();
  g.fillStyle = '#FFF8F0'; g.beginPath(); g.arc(-1.8, -3.6, 1.9, 0, 7); g.arc(1.6, -3.8, 2.0, 0, 7); g.arc(0, -5.6, 1.9, 0, 7); g.fill();
  g.fillStyle = '#E0202E'; g.beginPath(); g.arc(-0.6, -7.6, 1.1, 0, 7); g.fill(); g.lineWidth = 0.3; g.strokeStyle = INK; g.stroke(); }
// Zzz letters rising beside a sleeper's head (plate px; s = scale)
export function zzz(g, x, y, s, u) { for (let i = 0; i < 3; i++) { const ph = fr(u * 0.6 + i / 3), a = ss(ph / 0.2) * (1 - ss((ph - 0.7) / 0.3)); if (a <= 0) continue;
    g.save(); g.globalAlpha = a; g.translate(x + 40 * s * ph + 18 * s * sin(u * 2 + i), y - 120 * s * ph); g.font = `900 ${(34 + 18 * i) * s}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineWidth = 8 * s; g.strokeStyle = INK; g.strokeText('Z', 0, 0); g.fillStyle = '#FFFFFF'; g.fillText('Z', 0, 0); g.restore(); } }
// a red swelling at his left side (plate px), grows with k, throbs
export function swellGlow(g, x, y, r, u, k = 1) { const th = 0.5 + 0.5 * sin(u * 8); glow(g, x, y, r * (1.2 + 0.8 * k + 0.2 * th), 'rgba(255,30,50,0.95)', (0.3 + 0.35 * k) * (0.8 + 0.2 * th));
  g.strokeStyle = `rgba(255,255,255,${0.5 * k})`; g.lineWidth = 4; for (let i = 0; i < 3; i++) { const a = -0.6 + i * 0.6; g.beginPath(); g.arc(x, y, r * (1.0 + 0.5 * k) + 6 * th, a - 0.2, a + 0.2); g.stroke(); } }
