// kit/lib/boards234.js (W2a 12-18): s234 "What If You Stood Up Too Fast". Boards: 1080x1920, u = s since the board started. Every label through fitText.
//   fiveBoard     FIVE HOURS: his coffee table close (violet wall, the window going from day to night), a wall clock spinning, empty soda cans popping up
//   bloodBoard    a cutaway of him standing in his living room: the blood (red dots) slides down the vessels into his legs, the legs fill red,
//                 the brain bubble beside his head dims from pink to grey; his face goes slack (same skin)
//   tvOffBoard    the living-room TV close: the game picture collapses into a white line, then a dot, then the glass goes dark (the room stays lit)
//   legsBoard     low on the kitchen checker floor: his jeans + sneakers, the knees buckle and the body sinks, the sneakers skid
//   topBoard      straight down on the kitchen floor: he lies flat, eyes shut; the cat pads in from the side (o.catAt)
// Props: cat234 (a sitting orange cat, plate px), pizzaDraw (for the spec's addProp). Facts: v3/s234-stood-up-fast/facts.md (no numbers on screen but "5 HOURS").
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
import { CAST } from '../wide/people.js';
import { head210 } from './boards210.js';
const { sin, cos, max, min, PI, abs, floor } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const bump = (u, a, b) => max(0, sin(cl((u - a) / (b - a)) * PI));
const HERO = () => CAST.s234 || CAST.guyB;

// ---------- props ----------
// a sitting orange tabby (x, y = where its paws/bottom sit), s = scale (1 = ~200 px tall), u = time, o.look = -1..1 head turn, o.walk = 0..1 walking cycle
export function cat234(g, x, y, s, u, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); const wk = o.walk || 0, bob = wk ? 4 * abs(sin(u * 9)) : 0, tl = sin(u * 2.4);
  g.fillStyle = 'rgba(0,0,0,0.22)'; g.beginPath(); g.ellipse(0, 4, 85, 16, 0, 0, 7); g.fill();
  // tail
  g.strokeStyle = INK; g.lineWidth = 26; g.lineCap = 'round'; g.beginPath(); g.moveTo(40, -20); g.quadraticCurveTo(110, -10 + 10 * tl, 100, -90 + 20 * tl); g.stroke();
  g.strokeStyle = '#F08A2A'; g.lineWidth = 18; g.stroke();
  // body
  g.fillStyle = '#F08A2A'; g.beginPath(); g.ellipse(0, -60 - bob, 62, 70, 0, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = '#C8601A'; g.lineWidth = 8; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(0, -60 - bob, 40 + i * 9, PI * 1.15, PI * 1.45); g.stroke(); }
  g.fillStyle = '#FFE6C8'; g.beginPath(); g.ellipse(0, -40 - bob, 30, 42, 0, 0, 7); g.fill();
  // paws
  for (const d of [-1, 1]) { g.fillStyle = '#FFE6C8'; g.beginPath(); g.ellipse(d * 26 + (wk ? d * 6 * sin(u * 9) : 0), -6, 18, 11, 0, 0, 7); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }
  // head
  const hx = 8 * (o.look || 0), hy = -150 - bob;
  for (const d of [-1, 1]) { g.fillStyle = '#F08A2A'; g.beginPath(); g.moveTo(hx + d * 22, hy - 30); g.lineTo(hx + d * 46, hy - 74); g.lineTo(hx + d * 52, hy - 18); g.closePath(); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
    g.fillStyle = '#FF9AB0'; g.beginPath(); g.moveTo(hx + d * 30, hy - 32); g.lineTo(hx + d * 44, hy - 60); g.lineTo(hx + d * 46, hy - 26); g.closePath(); g.fill(); }
  g.fillStyle = '#F08A2A'; g.beginPath(); g.ellipse(hx, hy, 58, 48, 0, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#C8601A'; for (const d of [-1, 0, 1]) { g.beginPath(); g.ellipse(hx + d * 14, hy - 38, 5, 11, 0, 0, 7); g.fill(); }
  g.fillStyle = '#FFE6C8'; g.beginPath(); g.ellipse(hx, hy + 18, 30, 20, 0, 0, 7); g.fill();
  const blink = fr(u * 0.4 + (o.seed || 0)) > 0.94;
  for (const d of [-1, 1]) { g.fillStyle = '#B8E04A'; g.beginPath(); g.ellipse(hx + d * 22, hy - 6, 13, blink ? 2 : 14, 0, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
    if (!blink) { g.fillStyle = INK; g.beginPath(); g.ellipse(hx + d * 22 + 2 * (o.look || 0), hy - 6, 4, 11, 0, 0, 7); g.fill(); } }
  g.fillStyle = '#E86A8A'; g.beginPath(); g.moveTo(hx - 7, hy + 10); g.lineTo(hx + 7, hy + 10); g.lineTo(hx, hy + 18); g.closePath(); g.fill();
  g.strokeStyle = INK; g.lineWidth = 3; for (const d of [-1, 1]) for (const k of [-1, 1]) { g.beginPath(); g.moveTo(hx + d * 30, hy + 18 + k * 4); g.lineTo(hx + d * 72, hy + 12 + k * 12); g.stroke(); }
  g.restore(); }
// the pizza box drawn by the spec's addProp (prop units, ~16 in wide): a plain cardboard box, a red stripe (no brand)
export function pizzaDraw(g) { rr(g, -8, -1.6, 16, 3.2, 0.4); g.fillStyle = '#E8D2A2'; g.fill(); g.lineWidth = 0.35; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#D94032'; g.fillRect(-8, -0.5, 16, 0.7); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(-7.4, -1.3, 14.8, 0.4); }

// a front-view body (tee + jeans + sneakers) hanging under a head at (x, y), k px per rig unit; arms down; legs bend by kn (0..1)
function body234(g, x, y, k, C, kn = 0, arm = 0) { g.save(); g.translate(x, y); g.scale(k, k);
  const pants = C.pants || '#2F4C82', top = C.top || '#17C3B2', skin = C.skin || '#E9B48A';
  for (const d of [-1, 1]) { const kx = d * (14 + 16 * kn), ky = 118 - 14 * kn; g.strokeStyle = pants; g.lineWidth = 22; g.lineCap = 'round'; g.beginPath(); g.moveTo(d * 13, 92); g.lineTo(kx, ky); g.lineTo(d * 15, 150 - 22 * kn); g.stroke();
    g.fillStyle = '#F4F4EE'; rr(g, d * 15 - 13, 146 - 22 * kn, 26, 14, 6); g.fill(); g.lineWidth = 2; g.strokeStyle = INK; g.stroke(); }
  for (const d of [-1, 1]) { g.strokeStyle = top; g.lineWidth = 15; g.beginPath(); g.moveTo(d * 30, 40); g.lineTo(d * (38 + 14 * arm), 70 - 10 * arm); g.stroke(); g.strokeStyle = skin; g.lineWidth = 11; g.beginPath(); g.moveTo(d * (38 + 14 * arm), 70 - 10 * arm); g.lineTo(d * (40 + 26 * arm), 96 - 30 * arm); g.stroke();
    g.fillStyle = skin; g.beginPath(); g.arc(d * (40 + 26 * arm), 98 - 30 * arm, 6.5, 0, 7); g.fill(); }
  g.beginPath(); g.moveTo(-12, 28); g.bezierCurveTo(-30, 30, -36, 40, -36, 56); g.lineTo(-32, 98); g.lineTo(32, 98); g.lineTo(36, 56); g.bezierCurveTo(36, 40, 30, 30, 12, 28); g.closePath();
  g.fillStyle = lin(g, -36, 0, 36, 0, [[0, shade(top, -0.25)], [0.45, top], [1, shade(top, 0.15)]]); g.fill(); g.lineWidth = 1.6; g.strokeStyle = INK; g.stroke();
  g.restore(); }

// ---------- 1. FIVE HOURS ----------
export function fiveBoard(g, u, o = {}) { const night = ss(u / 1.2), spin = u * 26, cans = min(9, floor(u / 0.12) + 2);
  g.fillStyle = lin(g, 0, 0, 0, 1300, [[0, shade('#6A3FD8', -0.25 * night)], [1, shade('#4E2CB8', -0.25 * night)]]); g.fillRect(0, 0, 1080, 1920);
  // the window: day blue -> sunset -> night navy with a moon
  const wx = 600, wy = 150, ww = 400, wh = 520; g.fillStyle = lin(g, 0, wy, 0, wy + wh, [[0, night < 0.5 ? '#5AB8FF' : '#18225A'], [1, night < 0.5 ? '#FFC870' : '#3A2A8A']]); rr(g, wx, wy, ww, wh, 10); g.fill();
  if (night > 0.5) { g.fillStyle = '#FFF4C8'; g.beginPath(); g.arc(wx + 280, wy + 120, 46, 0, 7); g.fill(); for (let i = 0; i < 8; i++) { g.fillStyle = 'rgba(255,255,255,0.8)'; g.fillRect(wx + 30 + rnd(i) * 340, wy + 30 + rnd(i + 9) * 300, 5, 5); } }
  else { g.fillStyle = '#FFE070'; g.beginPath(); g.arc(wx + 120, wy + 380 * (0.5 + night), 50, 0, 7); g.fill(); }
  g.lineWidth = 16; g.strokeStyle = '#F4F2EC'; g.strokeRect(wx, wy, ww, wh); g.beginPath(); g.moveTo(wx + ww / 2, wy); g.lineTo(wx + ww / 2, wy + wh); g.moveTo(wx, wy + wh / 2); g.lineTo(wx + ww, wy + wh / 2); g.stroke();
  g.fillStyle = '#F2B233'; g.fillRect(wx - 60, wy - 30, 70, wh + 80); g.fillRect(wx + ww - 10, wy - 30, 70, wh + 80);
  // the wall clock, hands spinning
  const cx = 290, cy = 420, R = 170; glow(g, cx, cy, 260, 'rgba(255,255,255,0.5)', 0.4); g.fillStyle = '#22262E'; g.beginPath(); g.arc(cx, cy, R * 1.1, 0, 7); g.fill(); g.fillStyle = '#FFFDF4'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
  g.fillStyle = INK; for (let i = 0; i < 12; i++) { const a = i * PI / 6; g.fillRect(cx + cos(a) * R * 0.82 - 6, cy + sin(a) * R * 0.82 - 6, 12, 12); }
  g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + sin(spin / 12) * R * 0.5, cy - cos(spin / 12) * R * 0.5); g.stroke();
  g.lineWidth = 8; g.strokeStyle = '#E8473B'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + sin(spin) * R * 0.78, cy - cos(spin) * R * 0.78); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(cx, cy, 14, 0, 7); g.fill();
  for (let i = 0; i < 3; i++) { g.strokeStyle = `rgba(255,255,255,${0.5 - i * 0.15})`; g.lineWidth = 6; g.beginPath(); g.arc(cx, cy, R + 30 + i * 22, spin * 0.2 + i, spin * 0.2 + i + 1.2); g.stroke(); }
  // the coffee table (walnut) with empty soda cans popping up + a chip bag
  g.fillStyle = lin(g, 0, 1150, 0, 1920, [[0, '#7A4A2A'], [1, '#4A2A16']]); g.fillRect(0, 1180, 1080, 740); g.fillStyle = '#9A6238'; g.fillRect(0, 1150, 1080, 60); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, 1210, 1080, 20);
  const cols = ['#E8473B', '#2F7FD8', '#3AC86A', '#F2B233'];
  for (let i = 0; i < cans; i++) { const pop = ss((u - (i - 2) * 0.12) / 0.15), x = 120 + (i % 5) * 200 + (i > 4 ? 100 : 0), y = i > 4 ? 1500 : 1330, sx = 1 + 0.25 * bump(u, (i - 2) * 0.12, (i - 2) * 0.12 + 0.2), tip = (i % 3 === 1) ? 1.35 : 0;
    g.save(); g.translate(x, y); g.rotate(tip); g.scale(sx * (i < 2 ? 1 : pop), sx * (i < 2 ? 1 : pop)); const c = cols[i % 4];
    g.fillStyle = lin(g, -45, 0, 45, 0, [[0, shade(c, -0.3)], [0.4, shade(c, 0.25)], [1, shade(c, -0.2)]]); rr(g, -45, -150, 90, 150, 14); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
    g.fillStyle = '#C9D2DE'; rr(g, -40, -164, 80, 22, 8); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fillRect(-28, -130, 12, 100); g.restore(); }
  // the 5 HOURS tag
  const tg = ss((u - 0.15) / 0.3), ts = 0.6 + 0.4 * tg + 0.06 * sin(u * 8); g.save(); g.translate(540, 900); g.rotate(-0.06); g.scale(ts, ts);
  g.fillStyle = 'rgba(0,0,0,0.35)'; rr(g, -250, -90, 520, 200, 30); g.fill(); g.fillStyle = '#FFE14A'; rr(g, -270, -110, 520, 200, 30); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  fitText(g, '5 HOURS', -10, -10, 470, 150, { col: INK }); g.restore();
  vig(g, 0.35); grain(g, u); }

// ---------- 2. the blood slides down into his legs ----------
const VESS = [[[540, 690], [540, 900], [540, 1040]], [[540, 1040], [480, 1180], [470, 1420], [460, 1640]], [[540, 1040], [600, 1180], [610, 1420], [620, 1640]]];
export function bloodBoard(g, u, o = {}) { const C = HERO(), drop = ss((u - 0.15) / 1.2), dim = ss((u - 0.7) / 0.9), sway = 0.02 * sin(u * 3.2) * (0.3 + dim);
  // his living room, soft (violet wall, the coral couch behind him, the lamp glow)
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#6A3FD8'], [0.62, '#5A34C0'], [0.63, '#B86A38'], [1, '#8A4A22']]); g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = '#F2705A'; rr(g, -60, 980, 1200, 340, 60); g.fill(); g.fillStyle = shade('#F2705A', -0.2); rr(g, -60, 1220, 1200, 100, 30); g.fill(); glow(g, 940, 520, 360, 'rgba(255,220,140,0.8)', 0.5);
  g.save(); g.translate(540, 1700); g.rotate(sway); g.translate(-540, -1700);
  // the body (front view, ~2x life on the board) + a see-through window over the torso and legs
  body234(g, 540, 560, 9.2, C, 0.05 * dim, 0);
  g.save(); g.globalAlpha = 0.9; g.fillStyle = 'rgba(255,215,215,0.55)'; rr(g, 400, 860, 280, 820, 120); g.fill(); g.restore(); g.lineWidth = 6; g.strokeStyle = 'rgba(255,255,255,0.8)'; g.setLineDash([18, 12]); rr(g, 400, 860, 280, 820, 120); g.stroke(); g.setLineDash([]);
  // the heart + the vessels
  g.fillStyle = '#D8344A'; g.beginPath(); g.ellipse(560, 960, 46, 54, 0.3, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  for (const L of VESS) { g.strokeStyle = '#B82A3E'; g.lineWidth = 26; g.lineCap = 'round'; g.beginPath(); g.moveTo(L[0][0], L[0][1]); for (const p of L.slice(1)) g.lineTo(p[0], p[1]); g.stroke(); g.strokeStyle = '#FF8A9A'; g.lineWidth = 10; g.stroke(); }
  // blood dots stream down (fast), the legs fill red from the bottom
  for (let i = 0; i < 26; i++) { const k = fr(u * 1.3 + rnd(i)), L = VESS[1 + (i % 2)], s = k, n = L.length - 1, j = min(n - 1, floor(s * n)), f = s * n - j, x = lerp(L[j][0], L[j + 1][0], f), y = lerp(L[j][1], L[j + 1][1], f);
    g.fillStyle = '#E8203A'; g.beginPath(); g.ellipse(x, y, 13, 9, 0, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); }
  const lv = 1660 - 420 * drop; g.save(); rr(g, 400, 860, 280, 820, 120); g.clip(); g.fillStyle = 'rgba(232,32,58,0.45)'; g.fillRect(400, lv, 280, 1700 - lv); g.restore();
  for (let i = 0; i < 3; i++) { const y = 1150 + i * 120 + 40 * fr(u * 2); g.fillStyle = '#FFE14A'; g.beginPath(); g.moveTo(760, y); g.lineTo(820, y); g.lineTo(790, y + 60); g.closePath(); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); }
  // his head (real look, same skin): the eyes go dull as the brain runs short
  head210(g, 540, 470, 7.4, C, { ex: dim > 0.5 ? 'tired' : 'shocked', mouth: 0.3 + 0.2 * dim, yaw: 0, head: 0 }, u);
  g.restore();
  // the brain bubble beside him: bright pink -> dim grey-blue, a battery bar drains
  const bx = 850, by = 300, br = 130; g.fillStyle = 'rgba(255,255,255,0.92)'; g.beginPath(); g.arc(bx, by, br + 26, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  for (const [x, y, r] of [[690, 400, 20], [655, 440, 12]]) { g.fillStyle = 'rgba(255,255,255,0.92)'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); }
  const bc = dim > 0 ? shade('#FF8AB0', -0.45 * dim) : '#FF8AB0'; glow(g, bx, by, 170, 'rgba(255,140,190,0.9)', 0.6 * (1 - dim));
  g.fillStyle = bc; g.beginPath(); g.ellipse(bx, by, br * 0.85, br * 0.68, 0, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = shade(bc, -0.3); g.lineWidth = 7; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(bx - 50 + i * 34, by + (i % 2 ? 14 : -14), 30, 0.3, 2.6); g.stroke(); } g.beginPath(); g.moveTo(bx, by - br * 0.6); g.lineTo(bx, by + br * 0.6); g.stroke();
  const bl = 1 - 0.85 * dim; g.fillStyle = '#22262E'; rr(g, bx - 90, by + 120, 180, 44, 10); g.fill(); g.fillStyle = bl > 0.4 ? '#3AD86A' : '#E8473B'; rr(g, bx - 84, by + 126, 168 * bl, 32, 6); g.fill();
  vig(g, 0.3); grain(g, u); }

// ---------- 3. the TV switches off ----------
export function tvOffBoard(g, u, o = {}) { const sq = ss(u / 0.32), sh = ss((u - 0.32) / 0.28), fade = ss((u - 0.62) / 0.5);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#5A34C0'], [0.7, '#4A2AA8'], [0.71, '#6A2A1A'], [1, '#3A1A10']]); g.fillRect(0, 0, 1080, 1920); glow(g, 120, 500, 420, 'rgba(255,220,140,0.85)', 0.55); glow(g, 980, 1500, 360, 'rgba(255,120,200,0.6)', 0.4);
  // the TV console + the set
  g.fillStyle = '#3A2418'; rr(g, 60, 1360, 960, 420, 24); g.fill(); g.fillStyle = '#5A3A26'; rr(g, 60, 1360, 960, 50, 16); g.fill();
  const X0 = 90, Y0 = 520, W = 900, H = 620; g.fillStyle = '#16161C'; rr(g, X0 - 30, Y0 - 30, W + 60, H + 60, 30); g.fill(); g.fillStyle = '#26262E'; g.fillRect(500, Y0 + H + 30, 80, 140);
  g.save(); rr(g, X0, Y0, W, H, 14); g.clip(); g.fillStyle = '#0C0C14'; g.fillRect(X0, Y0, W, H);
  // the picture squeezes into a line, then the line into a dot
  const ph = lerp(H, 8, sq), pw = lerp(W, 10, sh), cx = X0 + W / 2, cy = Y0 + H / 2;
  if (fade < 1) { g.save(); g.beginPath(); g.rect(cx - pw / 2, cy - ph / 2, pw, ph); g.clip();
    g.fillStyle = lin(g, 0, Y0, 0, Y0 + H, [[0, '#5AB8FF'], [0.6, '#A8E4FF'], [0.61, '#3AC86A'], [1, '#2E8A36']]); g.fillRect(X0, Y0, W, H);
    g.fillStyle = '#FFE070'; g.beginPath(); g.arc(X0 + 720, Y0 + 130, 60, 0, 7); g.fill(); g.fillStyle = '#E8473B'; rr(g, X0 + 300 + 40 * sin(u * 6), Y0 + 290, 90, 120, 16); g.fill();
    g.fillStyle = `rgba(255,255,255,${0.4 + 0.6 * sq})`; g.fillRect(X0, Y0, W, H); g.restore();
    glow(g, cx, cy, 120 + 200 * (1 - sh), 'rgba(255,255,255,0.95)', (0.4 + 0.6 * sq) * (1 - fade)); }
  g.restore(); g.lineWidth = 10; g.strokeStyle = INK; rr(g, X0, Y0, W, H, 14); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.08)'; g.beginPath(); g.moveTo(X0 + 40, Y0 + 20); g.lineTo(X0 + 340, Y0 + 20); g.lineTo(X0 + 140, Y0 + H - 20); g.lineTo(X0 + 20, Y0 + H - 20); g.closePath(); g.fill();
  g.fillStyle = fade > 0.5 ? '#3A3A40' : '#E8473B'; g.beginPath(); g.arc(X0 + W - 30, Y0 + H + 14, 9, 0, 7); g.fill();
  // his vision closing in from the edges (dark violet, never black over the whole frame)
  const vr = lerp(1500, 820, ss(u / 1.4)); const gr = g.createRadialGradient(540, 860, vr * 0.45, 540, 860, vr); gr.addColorStop(0, 'rgba(20,10,40,0)'); gr.addColorStop(1, 'rgba(40,20,80,0.6)'); g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920);
  grain(g, u); }

// ---------- 4. his legs fold (low on the kitchen floor) ----------
export function legsBoard(g, u, o = {}) { const C = HERO(), kn = ss((u - (o.foldAt ?? 0.3)) / 0.35), drop = 520 * ss((u - (o.foldAt ?? 0.3) - 0.1) / 0.6), wob = (1 - kn) * 10 * sin(u * 14);
  g.fillStyle = lin(g, 0, 0, 0, 900, [[0, '#F2A62A'], [1, '#E8902A']]); g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = '#1E9A8A'; g.fillRect(0, 520, 1080, 360); g.fillStyle = shade('#1E9A8A', -0.2); for (let i = 0; i < 4; i++) g.fillRect(40 + i * 270, 560, 230, 280); g.fillStyle = '#F2C14A'; for (let i = 0; i < 4; i++) g.fillRect(140 + i * 270, 690, 40, 12);
  for (let j = 0; j < 12; j++) for (let i = -10; i < 10; i++) { const y0 = 880 + 1040 * (j / 12) ** 1.5, y1 = 880 + 1040 * ((j + 1) / 12) ** 1.5, s0 = 0.4 + 1.7 * (j / 12) ** 1.5, s1 = 0.4 + 1.7 * ((j + 1) / 12) ** 1.5;
    g.fillStyle = (i + j) % 2 ? '#D8342E' : '#F6EEE2'; g.beginPath(); g.moveTo(540 + i * 120 * s0, y0); g.lineTo(540 + (i + 1) * 120 * s0, y0); g.lineTo(540 + (i + 1) * 120 * s1, y1); g.lineTo(540 + i * 120 * s1, y1); g.closePath(); g.fill(); }
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(540, 1660, 360, 70, 0, 0, 7); g.fill();
  // the legs from the hips down: knees knock in and bend, the body sinks
  const pants = C.pants || '#2F4C82', hipY = 260 + drop, footY = 1640;
  for (const d of [-1, 1]) { const hx = 540 + d * 120 + wob, kx = 540 + d * lerp(150, 40, kn) + wob * 0.6, ky = lerp((hipY + footY) / 2, footY - 260, kn), fx = 540 + d * lerp(150, 230, kn);
    g.strokeStyle = INK; g.lineWidth = 196; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(hx, hipY); g.lineTo(kx, ky); g.lineTo(fx, footY - 60); g.stroke();
    g.strokeStyle = pants; g.lineWidth = 180; g.stroke(); g.strokeStyle = shade(pants, 0.2); g.lineWidth = 30; g.beginPath(); g.moveTo(hx - d * 40, hipY + 40); g.lineTo(kx - d * 40, ky); g.stroke();
    g.save(); g.translate(fx + d * 20, footY); g.rotate(d * 0.15 * kn); g.fillStyle = '#F4F4EE'; rr(g, -120, -90, 240, 110, 44); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#E8473B'; g.fillRect(-120, -10, 240, 24); g.restore(); }
  if (hipY < 1000) { g.fillStyle = C.top || '#17C3B2'; rr(g, 280 + wob, hipY - 420, 520, 460, 60); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); }
  for (const d of [-1, 1]) for (let i = 0; i < 3; i++) { const k = fr(u * 3 + i / 3); g.strokeStyle = `rgba(255,255,255,${0.9 * (1 - k) * kn})`; g.lineWidth = 8; g.beginPath(); g.moveTo(540 + d * (330 + 80 * k), 1600 - i * 30); g.lineTo(540 + d * (420 + 80 * k), 1580 - i * 30); g.stroke(); }
  vig(g, 0.3); grain(g, u); }

// ---------- 5. straight down: he lies on the kitchen floor, out cold; the cat pads in ----------
export function topBoard(g, u, o = {}) { const C = HERO(), ca = o.catAt ?? 0.2, cw = ss((u - ca) / 0.7);
  for (let j = -1; j < 13; j++) for (let i = -1; i < 8; i++) { g.fillStyle = (i + j) % 2 ? '#D8342E' : '#F6EEE2'; g.fillRect(i * 160 + 20 * sin(0), j * 160 + 30 * u, 160, 160); }
  g.fillStyle = '#1E9A8A'; g.fillRect(0, 0, 150, 1920); g.fillStyle = shade('#1E9A8A', 0.15); g.fillRect(150, 0, 18, 1920);
  // him: flat on his back, arms out a little, head at the top
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(560, 1100, 330, 780, 0, 0, 7); g.fill();
  body234(g, 560, 560, 8.4, C, 0, 0.55);
  head210(g, 560, 470, 7.0, C, { ex: 'asleep', mouth: 0.15, yaw: 0, head: 0 }, u);
  for (let i = 0; i < 3; i++) { const a = u * 2 + i * 2.1; g.save(); g.translate(560 + cos(a) * 250, 230 + sin(a) * 50); g.rotate(u * 3 + i); g.fillStyle = '#FFE14A'; g.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 14 : 34, aa = k * PI / 5; g.lineTo(cos(aa) * r, sin(aa) * r); } g.closePath(); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); g.restore(); }
  // the cat walks in from the right toward his chest
  cat234(g, lerp(1250, 860, cw), 1080, 1.25, u, { walk: cw < 1 ? 1 : 0, look: -1 });
  vig(g, 0.3); grain(g, u); }
