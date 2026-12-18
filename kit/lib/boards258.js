// kit/lib/boards258.js (W3j 12-18): s258 "What If You Yelled at Your Game Too Loud" boards + 2D props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s258-yelled-at-game-lost-voice\facts.md, Weill Cornell / BIDMC / Loyola 'vocal fold hemorrhage'): screaming can burst a tiny blood vessel on a vocal cord;
// the voice cracks / fails; a scope camera sees the bleed; voice rest (no talking, no whispering) for days. No numbers on screen.
//   tvBoard      his TV at night (whole TV, wall clock near midnight, dark window): the game, his team's bar drains, a red LOSING banner, his hands on the controller
//   throatBoard  o.mode 'yell': a push into his screaming mouth, down to the two vocal cords slapping together (sound rings), a tiny red vessel on one cord (tags);
//                o.mode 'burst': close on the cords, at o.at the vessel bursts (flash, a red bleed spreads over the cord)
//   scopeBoard   his head in profile in the clinic, mouth open; the doctor's gloved hand slides a thin camera tube in; its light travels down inside the neck
//   winBoard     the game's VICTORY screen: rays, confetti, the team's helmets jumping, a trophy
// Props (plate px): controller, headset (+ mute badge), shout, crack, squeak, bubble, notepad, zipper, clockHands, dayCard
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs, exp } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
export const SKIN258 = '#D9A178', HAIR258 = '#3B2416';
const FLESH = '#E8788A', DEEP = '#4A1028', CORD = '#FBF3F6', BLOOD = '#C8102E';

// ---------- props ----------
// a game controller at (x, y), scale s (~1 = 230 px wide), rot; the buttons flicker
export function controller(g, x, y, s, rot = 0, t = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.fillStyle = INK; g.beginPath(); g.ellipse(-48, 8, 40, 36, -0.4, 0, 7); g.ellipse(48, 8, 40, 36, 0.4, 0, 7); g.fill(); g.fillRect(-56, -26, 112, 46);
  g.fillStyle = '#3A3E52'; g.beginPath(); g.ellipse(-48, 8, 33, 29, -0.4, 0, 7); g.ellipse(48, 8, 33, 29, 0.4, 0, 7); g.fill(); g.fillRect(-52, -20, 104, 36);
  g.fillStyle = '#9AA0B8'; g.fillRect(-56, -8, 16, 6); g.fillRect(-51, -13, 6, 16);
  g.fillStyle = '#1E2130'; g.beginPath(); g.arc(-18, 8, 9, 0, 7); g.arc(18, 8, 9, 0, 7); g.fill();
  [['#FF5A5A', 52, -12], ['#5AD8FF', 62, -2], ['#7CE05A', 42, -2], ['#FFE14A', 52, 8]].forEach(([c, a, b], i) => { g.fillStyle = c; g.beginPath(); g.arc(a, b, 5 + (sin(t * 14 + i) > 0.7 ? 1.5 : 0), 0, 7); g.fill(); });
  g.restore(); }
// a gaming headset on a drawn head: H = the head centre, rh = the drawn head radius, f = facing (+1 right), mute = 0..1 (a red muted-mic badge)
export function headset(g, H, rh, f = 1, t = 0, mute = 0) { const x = H[0], y = H[1] + 0.09 * rh; g.save(); g.lineCap = 'round';
  g.strokeStyle = INK; g.lineWidth = 0.22 * rh; g.beginPath(); g.arc(x, y + 0.02 * rh, 1.1 * rh, PI * 1.05, PI * 1.95); g.stroke();
  g.strokeStyle = '#2A2C3A'; g.lineWidth = 0.14 * rh; g.stroke(); g.strokeStyle = '#3AE0F0'; g.lineWidth = 0.04 * rh; g.beginPath(); g.arc(x, y + 0.02 * rh, 1.1 * rh, PI * 1.25, PI * 1.75); g.stroke();
  for (const sd of [-1, 1]) { const cx = x + sd * 0.98 * rh, cy = y + 0.12 * rh; g.fillStyle = '#23252F'; g.strokeStyle = INK; g.lineWidth = 0.05 * rh; rr(g, cx - 0.17 * rh, cy - 0.3 * rh, 0.34 * rh, 0.6 * rh, 0.14 * rh); g.fill(); g.stroke();
    g.fillStyle = '#3AE0F0'; rr(g, cx - 0.07 * rh + sd * 0.07 * rh, cy - 0.16 * rh, 0.06 * rh, 0.32 * rh, 0.03 * rh); g.fill(); }
  // the mic boom: from the front cup down + forward to just beside the mouth corner
  const bx = x + f * 0.98 * rh, by = y + 0.3 * rh, mx = x + f * 0.52 * rh, my = y + 0.66 * rh;
  g.strokeStyle = INK; g.lineWidth = 0.1 * rh; g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx + f * 0.02 * rh, my, mx, my); g.stroke(); g.strokeStyle = '#3A3C4A'; g.lineWidth = 0.05 * rh; g.stroke();
  g.fillStyle = '#1A1C24'; g.strokeStyle = INK; g.lineWidth = 0.04 * rh; g.beginPath(); g.ellipse(mx, my, 0.1 * rh, 0.08 * rh, 0, 0, 7); g.fill(); g.stroke();
  if (mute > 0) { const k = cl(mute), qx = x + f * 1.55 * rh, qy = y + 0.55 * rh, R = 0.26 * rh * (0.6 + 0.4 * k); g.globalAlpha = k;
    g.fillStyle = '#E8243A'; g.strokeStyle = '#FFFFFF'; g.lineWidth = 0.05 * rh; g.beginPath(); g.arc(qx, qy, R, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#FFFFFF'; rr(g, qx - 0.25 * R, qy - 0.55 * R, 0.5 * R, 0.8 * R, 0.25 * R); g.fill(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 0.12 * R; g.beginPath(); g.arc(qx, qy - 0.05 * R, 0.42 * R, 0.2, PI - 0.2); g.stroke();
    g.beginPath(); g.moveTo(qx, qy + 0.38 * R); g.lineTo(qx, qy + 0.6 * R); g.stroke(); g.lineWidth = 0.16 * R; g.beginPath(); g.moveTo(qx - 0.62 * R, qy - 0.62 * R); g.lineTo(qx + 0.62 * R, qy + 0.62 * R); g.stroke(); }
  g.restore(); }
// a scream: yellow sound arcs + jagged rays out of the mouth M toward f, strength k
export function shout(g, M, s, t, k = 1, f = 1) { if (k <= 0) return; const [x, y] = M; g.save(); g.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const q = fr(t * 2.2 + i / 3), R = s * (0.5 + 1.4 * q); g.strokeStyle = `rgba(255,225,74,${0.95 * k * (1 - q)})`; g.lineWidth = 0.1 * s; g.beginPath(); g.arc(x, y, R, f > 0 ? -0.75 : PI - 0.75, f > 0 ? 0.75 : PI + 0.75); g.stroke(); }
  for (let i = -1; i <= 1; i++) { const a = (f > 0 ? 0 : PI) + i * 0.45, j = 0.08 * s * sin(t * 40 + i), r0 = 0.55 * s, r1 = 1.25 * s + j;
    g.strokeStyle = `rgba(255,255,255,${0.9 * k})`; g.lineWidth = 0.07 * s; g.beginPath(); g.moveTo(x + cos(a) * r0, y + sin(a) * r0); g.lineTo(x + cos(a) * r1, y + sin(a) * r1); g.stroke(); }
  g.restore(); }
// the voice cracks: rough, broken little scribble lines out of the mouth (grey-orange) + a small crack bolt; k = strength
export function crack(g, M, s, t, k = 1, f = 1) { if (k <= 0) return; const [x, y] = M; g.save(); g.globalAlpha = cl(k); g.lineJoin = 'round'; g.lineCap = 'round';
  for (let j = -1; j <= 1; j++) { const a = j * 0.42, ca = cos(a) * f, sa = sin(a); for (const [c, w] of [[INK, 0.075], ['#FFB04A', 0.04]]) { g.strokeStyle = c; g.lineWidth = w * s; g.beginPath();
    for (let i = 0; i <= 12; i++) { if (i === 6 || i === 7) { if (i === 7) { const d = (0.55 + 0.06 * i) * s; g.moveTo(x + ca * d, y + sa * d); } continue; } const d = (0.55 + 0.06 * i) * s, n = 0.045 * s * ((i % 2 ? 1 : -1) + 0.5 * sin(t * 37 + i * 3 + j)); i ? g.lineTo(x + ca * d - sa * n * f, y + sa * d + cos(a) * n) : g.moveTo(x + ca * d, y + sa * d); } g.stroke(); } }
  g.restore(); }
// a tiny squeak: one thin, weak wiggle out of the mouth that fades (k)
export function squeak(g, M, s, t, k = 1, f = 1) { if (k <= 0) return; const [x, y] = M; g.save(); g.globalAlpha = cl(k); g.lineCap = 'round';
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 0.035 * s; g.beginPath(); for (let i = 0; i <= 20; i++) { const u = i / 20, px = x + f * (0.45 + 0.9 * u) * s, py = y - 0.15 * s * u + 0.05 * s * sin(u * 18 + t * 20) * (1 - u); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(x + f * 1.4 * s, y - 0.17 * s, 0.035 * s, 0, 7); g.fill(); g.restore(); }
// a speech bubble (x, y = centre, w x h) with a tail to (tx, ty); text fitted inside; k = pop-in
export function bubble(g, x, y, w, h, txt, tx, ty, k = 1, o = {}) { if (k <= 0) return; const sc = 0.6 + 0.4 * ss(k / 0.6); g.save(); g.translate(x, y); g.scale(sc, sc); g.translate(-x, -y); g.globalAlpha = cl(k * 2);
  g.fillStyle = o.fill || '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = o.lw || 8; const bx = x - w / 2, by = y - h / 2;
  g.beginPath(); g.roundRect(bx, by, w, h, h * 0.42); g.fill(); g.stroke();
  const ax = max(0.25, min(0.75, (tx - bx) / w)) * w + bx, ay = ty > y ? by + h : by; g.beginPath(); g.moveTo(ax - 0.07 * w, ay); g.lineTo(tx, ty); g.lineTo(ax + 0.07 * w, ay); g.fill(); g.stroke();
  g.fillStyle = o.fill || '#FFFFFF'; g.fillRect(ax - 0.065 * w, ay - (ty > y ? 9 : -1), 0.13 * w, 9);
  const L = [].concat(txt), lh = (h - 0.3 * h) / L.length, aw = w - 0.16 * w; g.font = '900 100px "Arial Black", Arial'; const P = min(...L.map((s0) => { const m = g.measureText(s0); return 100 * 0.9 * aw / max(1, m.actualBoundingBoxLeft + m.actualBoundingBoxRight); }), 0.8 * 0.92 * lh);
  L.forEach((s0, i) => fitText(g, s0, x, y - (h - 0.3 * h) / 2 + lh * (i + 0.5), aw, 0.92 * lh, { col: o.ink || INK, px: P })); g.restore(); }
// a yellow notepad held up: centre (x, y), width s, marker text (lines fitted)
export function notepad(g, x, y, s, lines, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); const w = s, h = 0.78 * s;
  g.fillStyle = 'rgba(0,0,0,0.25)'; rr(g, -w / 2 + 8, -h / 2 + 10, w, h, 10); g.fill();
  g.fillStyle = '#FFE873'; g.strokeStyle = INK; g.lineWidth = 0.025 * s; rr(g, -w / 2, -h / 2, w, h, 0.04 * s); g.fill(); g.stroke();
  g.fillStyle = '#E8443A'; g.fillRect(-w / 2, -h / 2, w, 0.11 * h); g.strokeRect(-w / 2, -h / 2, w, 0.11 * h);
  g.strokeStyle = 'rgba(90,140,220,0.55)'; g.lineWidth = 0.008 * s; for (let i = 1; i < 6; i++) { const yy = -h / 2 + 0.11 * h + i * 0.15 * h; g.beginPath(); g.moveTo(-0.44 * w, yy); g.lineTo(0.44 * w, yy); g.stroke(); }
  g.fillStyle = '#1A2A8A'; const L = [].concat(lines), lh = 0.78 * h / L.length; L.forEach((s0, i) => fitText(g, s0, 0, -h / 2 + 0.14 * h + lh * (i + 0.5), 0.86 * w, 0.8 * lh, { col: '#1A2A8A' }));
  g.restore(); }
// a zipper closing across the lips: M = mouth centre, rh = drawn head radius, k = how closed (0..1)
export function zipper(g, M, rh, k = 1) { if (k <= 0) return; const [x, y] = M, hw = 0.3 * rh, x1 = x - hw + 2 * hw * cl(k); g.save(); g.lineCap = 'round';
  g.strokeStyle = INK; g.lineWidth = 0.07 * rh; g.beginPath(); g.moveTo(x - hw, y); g.lineTo(x + hw, y); g.stroke();
  g.strokeStyle = '#C9CDD8'; g.lineWidth = 0.035 * rh; g.beginPath(); g.moveTo(x - hw, y); g.lineTo(x1, y); g.stroke();
  g.strokeStyle = '#8A8E9A'; g.lineWidth = 0.02 * rh; for (let i = 0; i <= 10; i++) { const px = x - hw + i * 0.06 * rh; if (px > x1) break; g.beginPath(); g.moveTo(px, y - 0.05 * rh); g.lineTo(px, y + 0.05 * rh); g.stroke(); }
  g.fillStyle = '#E0E4EC'; g.strokeStyle = INK; g.lineWidth = 0.025 * rh; rr(g, x1 - 0.05 * rh, y - 0.02 * rh, 0.1 * rh, 0.2 * rh, 0.03 * rh); g.fill(); g.stroke(); g.restore(); }
// clock hands at a plate clock point C (radius R px): hours, minutes
export function clockHands(g, C, R, hh, mm) { const [x, y] = C, am = -PI / 2 + mm / 60 * 2 * PI, ah = -PI / 2 + ((hh % 12) + mm / 60) / 12 * 2 * PI; g.save(); g.lineCap = 'round'; g.strokeStyle = INK;
  g.lineWidth = 0.16 * R; g.beginPath(); g.moveTo(x, y); g.lineTo(x + cos(ah) * 0.5 * R, y + sin(ah) * 0.5 * R); g.stroke(); g.lineWidth = 0.1 * R; g.beginPath(); g.moveTo(x, y); g.lineTo(x + cos(am) * 0.78 * R, y + sin(am) * 0.78 * R); g.stroke();
  g.fillStyle = '#E8443A'; g.beginPath(); g.arc(x, y, 0.1 * R, 0, 7); g.fill(); g.restore(); }
// a day card (a sheet taped on the chalkboard): flips to the next name at each time in at[]
export function dayCard(g, x, y, w, names, at, t) { let i = 0; while (i < at.length && t >= at[i]) i++; const k = i ? ss((t - at[i - 1]) / 0.18) : 1, h = 0.62 * w; g.save(); g.translate(x, y); g.scale(1, 0.2 + 0.8 * k);
  g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 0.035 * w; rr(g, -w / 2, -h / 2, w, h, 0.06 * w); g.fill(); g.stroke(); g.fillStyle = '#E8443A'; g.fillRect(-w / 2 + 0.02 * w, -h / 2 + 0.02 * w, w - 0.04 * w, 0.2 * h);
  fitText(g, names[min(i, names.length - 1)], 0, 0.1 * h, 0.82 * w, 0.56 * h, { col: INK }); g.fillStyle = 'rgba(255,240,150,0.9)'; g.fillRect(-0.12 * w, -h / 2 - 0.08 * w, 0.24 * w, 0.14 * w); g.restore(); }
// a tag with an arrow: label box (x, y, w, h) -> the point (px, py)
function tag(g, txt, x, y, w, h, px, py, k = 1, col = '#FFE14A') { if (k <= 0) return; g.save(); g.globalAlpha = cl(k);
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 8; g.beginPath(); g.moveTo(x + w / 2, y + (py > y ? h : 0)); g.lineTo(px, py); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(px, py, 12, 0, 7); g.fill();
  g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 7; rr(g, x, y, w, h, 22); g.fill(); g.stroke(); fitText(g, txt, x + w / 2, y + h / 2, w - 40, h - 26, { col: INK }); g.restore(); }
// two hands (skin) holding the controller, seen from behind (the bottom of a board)
function hands(g, x, y, s, t, skin) { g.save(); g.translate(x + 3 * sin(t * 23), y + 2 * sin(t * 31));
  for (const sd of [-1, 1]) { g.fillStyle = shade(skin, -0.1); g.strokeStyle = INK; g.lineWidth = 0.05 * s; g.beginPath(); g.moveTo(sd * 0.75 * s, 0.9 * s); g.quadraticCurveTo(sd * 0.7 * s, 0.25 * s, sd * 0.45 * s, 0.05 * s); g.lineTo(sd * 0.22 * s, 0.2 * s); g.quadraticCurveTo(sd * 0.35 * s, 0.6 * s, sd * 0.4 * s, 0.95 * s); g.closePath(); g.fill(); g.stroke(); }
  controller(g, 0, 0.02 * s, s / 140, 0, t);
  for (const sd of [-1, 1]) { g.fillStyle = skin; g.strokeStyle = INK; g.lineWidth = 0.045 * s; g.beginPath(); g.ellipse(sd * 0.4 * s, 0.1 * s, 0.17 * s, 0.22 * s, sd * 0.5, 0, 7); g.fill(); g.stroke();
    g.beginPath(); g.ellipse(sd * (0.16 + 0.03 * sin(t * 30 + sd)) * s, -0.06 * s, 0.07 * s, 0.05 * s, 0, 0, 7); g.fill(); g.stroke(); }   // the thumbs mash
  g.restore(); }

// ---------- board: the TV at night, his team losing ----------
export function tvBoard(g, u, o = {}) { const skin = o.skin || SKIN258, push = 1 + 0.05 * ss(u / 1.6);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A1A66'], [0.7, '#1A1046'], [1, '#2A123A']]); g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 900); g.scale(push, push); g.translate(-540, -900);
  // the dark window with the moon, the wall clock near midnight
  g.fillStyle = '#0E1440'; g.strokeStyle = '#E6D8FF'; g.lineWidth = 14; rr(g, 70, 170, 300, 330, 10); g.fill(); g.stroke(); g.lineWidth = 8; g.beginPath(); g.moveTo(220, 170); g.lineTo(220, 500); g.moveTo(70, 335); g.lineTo(370, 335); g.stroke();
  glow(g, 300, 240, 120, 'rgba(255,250,210,1)', 0.5); g.fillStyle = '#FFF6D0'; g.beginPath(); g.arc(300, 240, 34, 0, 7); g.fill(); g.fillStyle = '#0E1440'; g.beginPath(); g.arc(316, 230, 30, 0, 7); g.fill();
  for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(255,255,255,${0.5 + 0.5 * sin(u * 5 + i)})`; g.beginPath(); g.arc(90 + rnd(i) * 270, 190 + rnd(i + 7) * 290, 3, 0, 7); g.fill(); }
  g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.arc(840, 320, 120, 0, 7); g.fill(); g.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; g.strokeStyle = INK; g.lineWidth = i % 3 ? 5 : 9; g.beginPath(); g.moveTo(840 + cos(a) * 92, 320 + sin(a) * 92); g.lineTo(840 + cos(a) * 108, 320 + sin(a) * 108); g.stroke(); }
  clockHands(g, [840, 320], 110, 11, 52 + u * 2);
  // the TV glow on the wall + the TV (whole), on its console
  const TX = 70, TY = 620, TW = 940, TH = 560; glow(g, 540, 900, 760, 'rgba(120,170,255,1)', 0.35 + 0.08 * sin(u * 17));
  g.fillStyle = '#4A2A1E'; g.strokeStyle = INK; g.lineWidth = 10; rr(g, 160, 1240, 760, 170, 14); g.fill(); g.stroke(); g.fillStyle = '#3A1E14'; g.fillRect(190, 1290, 330, 90); g.fillRect(560, 1290, 330, 90);
  g.fillStyle = '#16161E'; g.fillRect(500, TY + TH, 80, 70); rr(g, TX - 18, TY - 18, TW + 36, TH + 36, 22); g.fill(); g.stroke();
  g.save(); rr(g, TX, TY, TW, TH, 8); g.clip();
  g.fillStyle = lin(g, 0, TY, 0, TY + TH, [[0, '#FF8A4A'], [0.45, '#C83A6A'], [1, '#2A1A4A']]); g.fillRect(TX, TY, TW, TH);   // the game: a sunset arena
  g.fillStyle = '#3A1A4A'; for (let i = 0; i < 7; i++) { const bx = TX + i * 150 - 40, bh = 120 + 70 * rnd(i + 3); g.fillRect(bx, TY + TH - 160 - bh, 110, bh + 160); }
  g.fillStyle = '#1A0E2A'; g.fillRect(TX, TY + TH - 120, TW, 120);
  for (let i = 0; i < 3; i++) { const q = fr(u * 1.3 + i * 0.37), ex = TX + 180 + 300 * i + 40 * sin(i * 5), ey = TY + 300 + 60 * rnd(i); if (q < 0.6) { const R = 30 + 110 * q; glow(g, ex, ey, R * 1.6, 'rgba(255,220,120,1)', 0.8 * (1 - q / 0.6)); g.fillStyle = `rgba(255,120,40,${0.9 * (1 - q / 0.6)})`; g.beginPath(); g.arc(ex, ey, R, 0, 7); g.fill(); } }
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 5; g.beginPath(); g.arc(TX + TW / 2, TY + 330, 26, 0, 7); g.moveTo(TX + TW / 2 - 44, TY + 330); g.lineTo(TX + TW / 2 + 44, TY + 330); g.moveTo(TX + TW / 2, TY + 286); g.lineTo(TX + TW / 2, TY + 374); g.stroke();
  // the HUD: two team bars, his (blue) drains
  const blue = lerp(0.62, 0.12, ss(u / 1.4)); for (const [x0, col, v, nm] of [[TX + 40, '#3AA0FF', blue, 'BLUE'], [TX + TW / 2 + 30, '#FF4A4A', 0.92, 'RED']]) {
    g.fillStyle = 'rgba(0,0,0,0.55)'; rr(g, x0, TY + 34, TW / 2 - 70, 54, 12); g.fill(); g.fillStyle = col; rr(g, x0 + 8, TY + 42, (TW / 2 - 86) * v, 38, 8); g.fill();
    g.fillStyle = '#FFFFFF'; fitText(g, nm, x0 + 90, TY + 120, 150, 44); }
  const pul = 1 + 0.06 * sin(u * 14), bk = ss((u - 0.25) / 0.25); if (bk > 0) { g.save(); g.translate(TX + TW / 2, TY + 470); g.scale(pul * bk, pul * bk); g.fillStyle = '#E8243A'; g.strokeStyle = '#FFFFFF'; g.lineWidth = 8; rr(g, -260, -55, 520, 110, 18); g.fill(); g.stroke(); g.fillStyle = '#FFFFFF'; fitText(g, 'LOSING', 0, 0, 440, 84); g.restore(); }
  g.fillStyle = 'rgba(255,255,255,0.08)'; g.beginPath(); g.moveTo(TX, TY); g.lineTo(TX + 300, TY); g.lineTo(TX, TY + 260); g.fill();
  g.restore();
  g.restore();
  vig(g, 0.45, 480, 1250); grain(g, u); }

// ---------- boards: inside his throat (a FRONT view: his lower face + neck, a window cut into the neck shows the voice box) ----------
const WX0 = 375, WX1 = 705, WY0 = 800, WY1 = 1400, CY = 1060;
// the scene: o.mouth (0..1 open), o.a (cord gap 0..1), o.ves (vessel pulse), o.bleed (0..1), o.tube (0..1 the scope slides in), o.mic (the headset boom)
function neckScene(g, u, o = {}) { const mo = o.mouth ?? 0.6, skin = o.skin || SKIN258;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#3A1A7A'], [1, '#1A0E46']]); g.fillRect(0, 0, 1080, 1920); glow(g, 540, 1000, 820, 'rgba(255,170,150,1)', 0.28);
  // shoulders + the cyan tee
  g.fillStyle = '#2FB8E8'; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(-20, 1940); g.lineTo(-20, 1580); g.quadraticCurveTo(200, 1460, 400, 1450); g.lineTo(680, 1450); g.quadraticCurveTo(880, 1460, 1100, 1580); g.lineTo(1100, 1940); g.closePath(); g.fill(); g.stroke();
  // the neck
  g.fillStyle = skin; g.beginPath(); g.moveTo(300, 1500); g.lineTo(318, 560); g.lineTo(762, 560); g.lineTo(780, 1500); g.quadraticCurveTo(540, 1560, 300, 1500); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = shade(skin, -0.14); g.beginPath(); g.moveTo(318, 600); g.quadraticCurveTo(540, 760, 762, 600); g.lineTo(762, 560); g.lineTo(318, 560); g.closePath(); g.fill();   // the shadow under the jaw
  // the lower face: jaw + chin, nose, the mouth
  g.fillStyle = skin; g.beginPath(); g.moveTo(40, -40); g.lineTo(60, 260); g.quadraticCurveTo(120, 560, 400, 650); g.quadraticCurveTo(540, 690, 680, 650); g.quadraticCurveTo(960, 560, 1020, 260); g.lineTo(1040, -40); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = 'rgba(232,120,110,0.25)'; g.beginPath(); g.ellipse(210, 250, 120, 80, 0, 0, 7); g.ellipse(870, 250, 120, 80, 0, 0, 7); g.fill();   // cheeks
  g.fillStyle = shade(skin, -0.1); g.beginPath(); g.moveTo(470, -40); g.quadraticCurveTo(430, 120, 470, 150); g.quadraticCurveTo(540, 185, 610, 150); g.quadraticCurveTo(650, 120, 610, -40); g.closePath(); g.fill();
  g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.moveTo(460, 120); g.quadraticCurveTo(540, 185, 620, 120); g.stroke(); g.fillStyle = shade(skin, -0.45); g.beginPath(); g.ellipse(505, 140, 16, 10, 0.3, 0, 7); g.ellipse(575, 140, 16, 10, -0.3, 0, 7); g.fill();   // the nose
  const mh = 30 + 150 * mo, my = 360; g.fillStyle = '#B4606A'; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.ellipse(540, my, 210, mh + 34, 0, 0, 7); g.fill(); g.stroke();   // the lips
  g.fillStyle = '#3A0A1E'; g.beginPath(); g.ellipse(540, my, 175, mh, 0, 0, 7); g.fill();
  g.save(); g.beginPath(); g.ellipse(540, my, 175, mh, 0, 0, 7); g.clip(); g.fillStyle = '#FFFFFF'; g.fillRect(380, my - mh - 4, 320, 0.28 * mh + 10); g.fillStyle = FLESH; g.beginPath(); g.ellipse(540, my + mh, 140, 0.55 * mh, 0, 0, 7); g.fill();
  g.fillStyle = '#12040C'; g.beginPath(); g.ellipse(540, my + 0.05 * mh, 55, 0.45 * mh, 0, 0, 7); g.fill(); g.restore();
  if (o.mic) { g.strokeStyle = INK; g.lineWidth = 22; g.lineCap = 'round'; g.beginPath(); g.moveTo(1100, 220); g.quadraticCurveTo(900, 420, 770, 400); g.stroke(); g.strokeStyle = '#3A3C4A'; g.lineWidth = 12; g.stroke(); g.fillStyle = '#1A1C24'; g.beginPath(); g.ellipse(760, 400, 34, 28, 0, 0, 7); g.fill(); }
  // the window into his throat: the airway (pink), the two cords across it like doors, the windpipe + rings below
  g.save(); rr(g, WX0, WY0, WX1 - WX0, WY1 - WY0, 60); g.clip();
  g.fillStyle = lin(g, 0, WY0, 0, CY, [[0, '#F6B0BE'], [1, '#D8607A']]); g.fillRect(WX0, WY0, WX1 - WX0, CY - WY0 + 40);
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(450, 880, 34, 60, -0.3, 0, 7); g.fill();
  g.fillStyle = DEEP; g.fillRect(WX0, CY, WX1 - WX0, WY1 - CY);
  g.fillStyle = lin(g, 430, 0, 650, 0, [[0, '#8ACCE8'], [0.5, '#D8F2FF'], [1, '#8ACCE8']]); g.fillRect(430, CY + 30, 220, WY1 - CY); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(430, CY + 30, 220, WY1 - CY);
  for (let i = 0; i < 5; i++) { g.strokeStyle = 'rgba(60,110,160,0.8)'; g.lineWidth = 10; g.beginPath(); g.moveTo(434, CY + 100 + i * 80); g.quadraticCurveTo(540, CY + 125 + i * 80, 646, CY + 100 + i * 80); g.stroke(); }
  const gap = 6 + 150 * max(0, o.a ?? 0.3);
  if (o.tube > 0) { const ty = lerp(WY0 - 20, CY - 30, ss(o.tube)); g.strokeStyle = INK; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(540, WY0 - 40); g.lineTo(540, ty); g.stroke(); g.strokeStyle = '#3A3C4A'; g.lineWidth = 8; g.stroke();
    glow(g, 540, ty + 18, 120, 'rgba(255,255,230,1)', 0.9); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(540, ty + 10, 12, 0, 7); g.fill(); }
  for (const sd of [-1, 1]) { const wall = sd < 0 ? WX0 : WX1, tip = 540 + sd * gap / 2;
    g.fillStyle = lin(g, 0, CY - 44, 0, CY + 44, [[0, '#FFFFFF'], [1, '#E2C8D2']]); g.strokeStyle = INK; g.lineWidth = 7;
    g.beginPath(); g.moveTo(wall, CY - 46); g.lineTo(tip, CY - 9); g.quadraticCurveTo(tip + sd * 10, CY, tip, CY + 9); g.lineTo(wall, CY + 46); g.closePath(); g.fill(); g.stroke(); }
  const vx = lerp(WX1, 540 + gap / 2, 0.5), ves = o.ves || 0;   // the tiny vessel along the right cord
  g.strokeStyle = BLOOD; g.lineWidth = 5 + 3 * ves; g.lineCap = 'round'; g.beginPath(); g.moveTo(WX1 - 8, CY - 22); g.bezierCurveTo(vx + 40, CY - 8, vx + 14, CY + 10, vx - 24, CY - 3); g.stroke();
  if (ves > 0.05) { g.fillStyle = BLOOD; g.beginPath(); g.arc(vx, CY, 5 + 8 * ves, 0, 7); g.fill(); }
  if (o.bleed > 0) { g.save(); g.globalAlpha = 0.95; g.translate(vx, CY); g.scale(24 + 70 * o.bleed, 14 + 24 * o.bleed); g.fillStyle = rad(g, 0, 0, 0, 1, [[0, '#7A0018'], [0.6, BLOOD], [1, 'rgba(200,16,46,0)']]); g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); }
  g.restore();
  g.strokeStyle = INK; g.lineWidth = 10; rr(g, WX0, WY0, WX1 - WX0, WY1 - WY0, 60); g.stroke();
  return [vx, CY]; }
export function throatBoard(g, u, o = {}) { const mode = o.mode || 'yell';
  if (mode === 'yell') { const slap = abs(sin(u * 26)), ves = ss((u - (o.vesAt ?? 1.5)) / 0.4) * (0.7 + 0.3 * sin(u * 20));
    const V = neckScene(g, u, { mouth: 0.85 + 0.1 * sin(u * 25), a: 0.1 + 0.9 * slap, ves: 0.25 + 0.75 * ves, mic: 1, skin: o.skin });
    for (let i = 0; i < 3; i++) { const q = fr(u * 2.4 + i / 3), R = 230 + 420 * q; g.strokeStyle = `rgba(255,225,74,${0.9 * (1 - q)})`; g.lineWidth = 16; g.beginPath(); g.arc(540, 360, R, -PI * 0.88, -PI * 0.12); g.stroke(); }   // the scream out of his mouth
    for (let i = 0; i < 2; i++) { const q = fr(u * 3 + i / 2); g.strokeStyle = `rgba(255,225,74,${0.8 * (1 - q)})`; g.lineWidth = 8; g.beginPath(); g.moveTo(540, CY - 30 - 260 * q); g.lineTo(540, CY - 90 - 260 * q); g.stroke(); }   // the buzz going up the throat
    tag(g, 'VOCAL CORDS', 20, 1170, 400, 140, WX0 + 30, CY, ss((u - 0.35) / 0.25), '#FFE14A');
    tag(g, 'BLOOD VESSEL', 660, 1170, 400, 140, V[0], V[1] + 6, ss((u - (o.vesAt ?? 1.5)) / 0.25), '#FF8A9A'); }
  else { const at = o.at ?? 0.1, b = ss((u - at) / 0.35), hit = u > at ? exp(-(u - at) * 6) : 0;
    g.save(); g.translate(18 * hit * sin(u * 70), 0); const V = neckScene(g, u, { mouth: 0.7, a: 0.12 + 0.1 * abs(sin(u * 20)) * (1 - b), ves: u < at ? 0.9 + 0.1 * sin(u * 30) : 0, bleed: b, mic: 1, skin: o.skin });
    if (u > at) { g.save(); rr(g, WX0, WY0, WX1 - WX0, WY1 - WY0, 60); g.clip(); glow(g, V[0], V[1], 200, 'rgba(255,255,230,1)', 0.9 * hit);
      for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * PI + 0.3, d = 20 + 110 * ss((u - at) / 0.4); g.fillStyle = BLOOD; g.beginPath(); g.arc(V[0] + cos(a) * d, V[1] + sin(a) * d * 0.5, 6 * (1 - 0.6 * ss((u - at) / 0.5)), 0, 7); g.fill(); } g.restore(); }
    g.restore(); }
  vig(g, 0.4, 520, 1250); grain(g, u); }

// ---------- board: the scope camera slides in (the same front view, mouth open; the doctor's gloved hand + handle; the light goes down to the cords) ----------
export function scopeBoard(g, u, o = {}) { const sl = ss((u - 0.25) / 1.3);
  neckScene(g, u, { mouth: 0.75, a: 0.3 + 0.05 * sin(u * 3), tube: sl, skin: o.skin });
  // the tube from the handle into his mouth, the glow travels down the neck under the skin
  const HX = 900 - 60 * sl, HY = 250 + 20 * sl; g.strokeStyle = INK; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(HX - 60, HY + 40); g.quadraticCurveTo(640, 300, 545, 380); g.stroke(); g.strokeStyle = '#3A3C4A'; g.lineWidth = 8; g.stroke();
  const gy = lerp(400, WY0 - 10, cl(sl * 1.6)); if (sl > 0.05 && sl < 0.75) glow(g, 540, gy, 110, 'rgba(255,250,220,1)', 0.75);
  g.fillStyle = '#2A2C38'; g.strokeStyle = INK; g.lineWidth = 8; rr(g, HX - 80, HY - 10, 170, 70, 22); g.fill(); g.stroke(); g.fillStyle = '#3AE0F0'; g.fillRect(HX - 10, HY + 10, 40, 12);
  g.fillStyle = '#5AB8F0'; g.strokeStyle = INK; g.lineWidth = 8; for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(HX - 50 + i * 38, HY - 6, 22, 30, 0.15, 0, 7); g.fill(); g.stroke(); }   // the gloved fingers over the handle
  g.beginPath(); g.moveTo(HX - 70, HY + 50); g.quadraticCurveTo(HX + 20, HY + 120, HX + 110, HY + 60); g.lineTo(1120, HY + 20); g.lineTo(1120, HY - 120); g.lineTo(HX + 90, HY - 30); g.closePath(); g.fill(); g.stroke();   // the glove + wrist
  g.fillStyle = '#F4F4F4'; g.beginPath(); g.moveTo(1010, HY - 150); g.lineTo(1120, HY - 170); g.lineTo(1120, HY + 60); g.lineTo(1020, HY + 40); g.closePath(); g.fill(); g.stroke();   // the white coat sleeve
  tag(g, 'TINY CAMERA', 20, 1170, 400, 140, 540, lerp(WY0 - 20, CY - 30, sl) + 10, ss((u - 0.8) / 0.25), '#FFE14A');
  vig(g, 0.35, 520, 1250); grain(g, u); }

// ---------- board: VICTORY ----------
function helmet(g, x, y, s, col, t, ph) { const j = abs(sin(t * 9 + ph)) * 40 * s; g.save(); g.translate(x, y - j);
  g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 8 * s; g.beginPath(); g.arc(0, 0, 80 * s, PI, 2 * PI); g.lineTo(80 * s, 40 * s); g.lineTo(-80 * s, 40 * s); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#1A1C2A'; rr(g, -60 * s, -20 * s, 120 * s, 44 * s, 18 * s); g.fill(); g.fillStyle = '#7AF0FF'; rr(g, -46 * s, -12 * s, 50 * s, 10 * s, 5 * s); g.fill();
  g.fillStyle = col; g.strokeStyle = INK; for (const sd of [-1, 1]) { g.save(); g.translate(sd * 70 * s, 30 * s); g.rotate(sd * (-0.9 - 0.3 * sin(t * 12 + ph))); rr(g, -14 * s, -110 * s, 28 * s, 110 * s, 14 * s); g.fill(); g.stroke(); g.restore(); }
  g.restore(); }
export function winBoard(g, u, o = {}) { g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2AD0E0'], [0.55, '#5A7AF0'], [1, '#7A3AD8']]); g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 760); g.rotate(u * 0.4); for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,0.16)' : 'rgba(255,230,120,0.16)'; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1800, i / 16 * 2 * PI, (i + 0.5) / 16 * 2 * PI); g.fill(); } g.restore();
  glow(g, 540, 760, 520, 'rgba(255,240,170,1)', 0.7);
  // the trophy
  const ty = 820 + 10 * sin(u * 4); g.fillStyle = '#FFC83A'; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(400, ty - 200); g.lineTo(680, ty - 200); g.quadraticCurveTo(680, ty + 20, 540, ty + 40); g.quadraticCurveTo(400, ty + 20, 400, ty - 200); g.fill(); g.stroke();
  for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(540 + sd * 170, ty - 120, 50, 70, 0, 0, 7); g.stroke(); }
  g.fillRect(515, ty + 40, 50, 80); g.strokeRect(515, ty + 40, 50, 80); rr(g, 440, ty + 120, 200, 56, 10); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fillRect(440, ty - 180, 30, 150);
  // the banner slams in
  const k = ss(u / 0.25), sc = (1.6 - 0.6 * k) * (1 + 0.04 * sin(u * 10)); g.save(); g.translate(540, 360); g.scale(sc, sc); g.globalAlpha = k;
  g.fillStyle = '#FFE14A'; g.strokeStyle = INK; g.lineWidth = 12; rr(g, -430, -100, 860, 200, 40); g.fill(); g.stroke(); fitText(g, 'VICTORY', 0, 4, 760, 150, { col: '#E8243A', stroke: [INK, 6] }); g.restore();
  // the team: four blue helmets jumping, arms up
  [[180, 0], [400, 1.3], [680, 2.1], [900, 0.6]].forEach(([x, ph], i) => helmet(g, x, 1420 + (i % 2) * 40, 1.05, '#3AA0FF', u, ph));
  g.fillStyle = '#2A1A6A'; g.fillRect(0, 1560, 1080, 360);
  for (let i = 0; i < 40; i++) { const x = (rnd(i) * 1080 + 60 * sin(u * 2 + i)) % 1080, y = (rnd(i + 50) * 1920 + u * (380 + 200 * rnd(i + 9))) % 1920; g.save(); g.translate(x, y); g.rotate(u * 6 + i); g.fillStyle = ['#FFE14A', '#FF5A8A', '#5AF0A0', '#FFFFFF'][i % 4]; g.fillRect(-10, -5, 20, 10); g.restore(); }
  vig(g, 0.3, 560, 1300); grain(g, u); }

// the scope image on the clinic screen quad Q (4 plate-px corners): dark screen, a round camera view: the cords as two flaps, a red bleed on one (bleed 0..1)
export function scopeScreen(g, Q, t, bleed = 1) { g.save(); g.beginPath(); Q.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.clip(); g.fillStyle = '#0A0A14'; g.fillRect(-9999, -9999, 30000, 30000);
  const xs = Q.map((q) => q[0]), ys = Q.map((q) => q[1]), cx = (min(...xs) + max(...xs)) / 2, cy = (min(...ys) + max(...ys)) / 2, R = 0.4 * min(max(...xs) - min(...xs), max(...ys) - min(...ys)), a = 0.25 + 0.05 * sin(t * 3);
  g.save(); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.clip(); g.fillStyle = rad(g, cx, cy, 0, 1.1 * R, [[0, '#F2A0B0'], [1, '#B8486A']]); g.fillRect(cx - R, cy - R, 2 * R, 2 * R);
  g.fillStyle = '#2A0818'; g.fillRect(cx - R, cy, 2 * R, R);
  for (const sd of [-1, 1]) { const tip = cx + sd * a * 0.4 * R; g.fillStyle = '#FBF3F6'; g.strokeStyle = INK; g.lineWidth = max(2, 0.02 * R); g.beginPath(); g.moveTo(cx + sd * R, cy - 0.16 * R); g.lineTo(tip, cy - 0.03 * R); g.lineTo(tip, cy + 0.03 * R); g.lineTo(cx + sd * R, cy + 0.16 * R); g.closePath(); g.fill(); g.stroke(); }
  if (bleed > 0) { g.save(); g.globalAlpha = 0.95; g.translate(cx + 0.55 * R, cy); g.scale((0.1 + 0.3 * bleed) * R, (0.06 + 0.1 * bleed) * R); g.fillStyle = rad(g, 0, 0, 0, 1, [[0, '#7A0018'], [0.6, BLOOD], [1, 'rgba(200,16,46,0)']]); g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); }
  g.restore(); g.strokeStyle = '#3AE0F0'; g.lineWidth = max(3, 0.03 * R); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
  if (bleed > 0.3) { g.strokeStyle = `rgba(255,225,74,${0.6 + 0.4 * sin(t * 10)})`; g.lineWidth = max(4, 0.04 * R); g.beginPath(); g.arc(cx + 0.55 * R, cy, 0.32 * R * (1 + 0.08 * sin(t * 10)), 0, 7); g.stroke(); }
  g.fillStyle = '#E8243A'; g.beginPath(); g.arc(min(...xs) + 0.08 * (max(...xs) - min(...xs)), min(...ys) + 0.14 * (max(...ys) - min(...ys)), 0.05 * R, 0, 7); g.fill();
  g.restore(); }

// a morning sky painted into a window pane R = [x0, y0, x1, y1] (plate px): pale blue to warm gold, a low sun, soft clouds, pale rooftops
export function morningSky(g, R, t = 0) { const [x0, y0, x1, y1] = R, w = x1 - x0, h = y1 - y0; g.save(); g.beginPath(); g.rect(x0, y0, w, h); g.clip();
  g.fillStyle = lin(g, 0, y0, 0, y1, [[0, '#7FCBFF'], [0.65, '#CDEBFF'], [1, '#FFE2A0']]); g.fillRect(x0, y0, w, h);
  const sx = x0 + 0.7 * w, sy = y0 + 0.7 * h; glow(g, sx, sy, 0.7 * max(w, h), 'rgba(255,236,160,1)', 0.7); g.fillStyle = '#FFF3C0'; g.beginPath(); g.arc(sx, sy, 0.09 * max(w, h), 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.9)'; for (let i = 0; i < 3; i++) { const cx = x0 + ((0.2 + 0.33 * i + 0.01 * t) % 1) * w, cy = y0 + (0.15 + 0.12 * (i % 2)) * h, c = 0.06 * max(w, h); g.beginPath(); g.ellipse(cx, cy, 2.2 * c, c, 0, 0, 7); g.ellipse(cx + 1.4 * c, cy - 0.5 * c, 1.3 * c, c, 0, 0, 7); g.fill(); }
  g.fillStyle = '#B9B4E8'; for (let i = 0; i < 6; i++) { const bx = x0 + (i / 6) * w, bh = (0.12 + 0.12 * rnd(i + 2)) * h; g.fillRect(bx + 4, y1 - bh, w / 6 - 8, bh); }
  g.restore(); }
