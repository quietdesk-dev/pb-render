// kit/lib/boards254.js (W3e 12-18): s254 "What If You Stubbed Your Toe Really Hard" boards + plate FX. Boards 1080x1920, u = s since the board started.
// Facts (v3\s254-stubbed-toe-broke\facts.md): a hard stub can break the small bone at the end of the little toe; it swells and bruises; an X-ray shows the
// crack; doctors "buddy tape" it to the next toe; healing takes weeks. No text, no numbers on the boards.
//   footBoard   inside his foot: the bones glow through the skin (X-ray look) on a violet night board, a shock ring runs from the little toe
//   crackBoard  the little toe's end bone, close: a crack zig-zags across it at o.at, chips pop, a red pain glow pulses
//   sockBoard   morning carpet: the swollen red little toe; two hands tug a striped sock, it jams on the toe and snaps back (o.snap)
//   tapeBoard   top view of the toes on the paper sheet: blue-gloved hands wind white tape around the little toe + the next one
// Plate-px FX: sideFoot (a bare foot in profile, its little toe can go red), impact (a hit star), xfilm (a toe X-ray on the lightbox quad),
//   tapeBand (white tape on a foot), glowStick (a neon tube), partyLights (moving colored spots over a dark room)
import { INK, cl, ss, lerp, fr, grain, vig, rad, lin, shade } from './boards.js';
const { sin, cos, max, min, PI, abs, hypot } = Math;
const SK = '#B97C55', SKL = '#D29A72', SKD = '#8A5A3C';
const bg = (g, c0, c1, cx = 540, cy = 900) => { const G = g.createRadialGradient(cx, cy, 80, cx, cy + 60, 1300); G.addColorStop(0, c0); G.addColorStop(1, c1); g.fillStyle = G; g.fillRect(0, 0, 1080, 1920); };

// ---------- plate FX ----------
// a bare foot in profile. (x, y) = the ball of the foot on the floor line, L = foot length, s = +1 toes to the right, red = how hurt the little toe is (0-1)
export function sideFoot(g, x, y, L, s = 1, red = 0, shin = 1.6) { g.save(); g.translate(x, y); g.scale(s, 1); g.lineJoin = 'round';
  const leg = () => { g.beginPath(); g.moveTo(-0.62 * L, -0.42 * L); g.lineTo(-0.66 * L - 0.25 * L, -shin * L); g.lineTo(-0.1 * L - 0.25 * L, -shin * L); g.lineTo(-0.2 * L, -0.38 * L); g.closePath(); };
  const body = () => { g.beginPath(); g.moveTo(-0.72 * L, -0.05 * L); g.bezierCurveTo(-0.8 * L, -0.3 * L, -0.66 * L, -0.46 * L, -0.5 * L, -0.46 * L); g.bezierCurveTo(-0.3 * L, -0.42 * L, -0.05 * L, -0.26 * L, 0.18 * L, -0.17 * L);
    g.bezierCurveTo(0.3 * L, -0.15 * L, 0.36 * L, -0.08 * L, 0.36 * L, -0.02 * L); g.lineTo(0.3 * L, 0); g.lineTo(-0.6 * L, 0); g.closePath(); };
  g.fillStyle = INK; leg(); g.fill(); g.lineWidth = 0.06 * L; g.strokeStyle = INK; g.stroke(); g.fillStyle = SK; leg(); g.fill();
  { const e = (x0, y0, x1, y1, y) => x0 + (x1 - x0) * (y - y0) / (y1 - y0), yb = -0.95 * L, yt = -shin * L, aL = [-0.62 * L, -0.42 * L, -0.91 * L, yt], aR = [-0.2 * L, -0.38 * L, -0.35 * L, yt];
    g.fillStyle = '#5A3A8A'; g.beginPath(); g.moveTo(e(...aL, yb) - 0.04 * L, yb); g.lineTo(e(...aR, yb) + 0.04 * L, yb); g.lineTo(aR[2] + 0.04 * L, yt); g.lineTo(aL[2] - 0.04 * L, yt); g.closePath(); g.fill(); g.lineWidth = 0.06 * L; g.strokeStyle = INK; g.stroke(); }   // pajama leg
  g.lineWidth = 0.06 * L; g.stroke(); g.fillStyle = INK; body(); g.lineWidth = 0.07 * L; g.stroke(); g.fillStyle = SK; body(); g.fill();
  g.fillStyle = SKL; g.beginPath(); g.ellipse(-0.25 * L, -0.27 * L, 0.22 * L, 0.06 * L, 0.35, 0, 7); g.fill();   // top light
  g.fillStyle = SKD; g.beginPath(); g.ellipse(-0.6 * L, -0.12 * L, 0.08 * L, 0.06 * L, 0, 0, 7); g.fill();   // ankle bone
  // the little toe (near side) in front, swelling + going red
  const tw = (0.1 + 0.05 * red) * L; g.fillStyle = INK; g.beginPath(); g.ellipse(0.3 * L, -0.06 * L, tw + 0.03 * L, tw * 0.75 + 0.03 * L, 0, 0, 7); g.fill();
  g.fillStyle = red > 0.05 ? `rgb(${lerp(185, 232, red) | 0},${lerp(124, 70, red) | 0},${lerp(85, 70, red) | 0})` : SK; g.beginPath(); g.ellipse(0.3 * L, -0.06 * L, tw, tw * 0.75, 0, 0, 7); g.fill();
  g.fillStyle = '#F4E6D8'; g.beginPath(); g.ellipse(0.36 * L, -0.08 * L, 0.035 * L, 0.03 * L, 0, 0, 7); g.fill(); g.restore(); }
// a hit star at (x, y), r = size, k = 0..1 (pops in, then fades)
export function impact(g, x, y, r, k, u = 0) { if (k <= 0 || k >= 1) return; const a = k < 0.2 ? k / 0.2 : 1 - (k - 0.2) / 0.8, R = r * (0.6 + 0.6 * ss(k / 0.3));
  g.save(); g.translate(x, y); g.rotate(0.3 * k); g.globalAlpha = a; for (const [rr, col] of [[1.12, INK], [1, '#FFE14A'], [0.62, '#FFFFFF']]) { g.fillStyle = col; g.beginPath();
    for (let i = 0; i < 16; i++) { const q = i * PI / 8, l = (i % 2 ? 0.45 : 1) * R * rr; g.lineTo(l * cos(q), l * sin(q)); } g.closePath(); g.fill(); }
  g.strokeStyle = '#FF5A3A'; g.lineWidth = 0.08 * r; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { const q = i * PI / 3 + 0.4; g.beginPath(); g.moveTo(1.25 * R * cos(q), 1.25 * R * sin(q)); g.lineTo(1.7 * R * cos(q), 1.7 * R * sin(q)); g.stroke(); } g.restore(); }
// a swollen red little toe (plate FX on a held foot)
export function redToe(g, x, y, r) { g.save(); g.fillStyle = INK; g.beginPath(); g.ellipse(x, y, 1.25 * r, 1.05 * r, 0, 0, 7); g.fill(); g.fillStyle = '#E8463C'; g.beginPath(); g.ellipse(x, y, r, 0.82 * r, 0, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(x - 0.35 * r, y - 0.3 * r, 0.3 * r, 0.2 * r, -0.4, 0, 7); g.fill(); g.restore(); }
// throb rings around a sore spot
export function throb(g, x, y, r, u, a = 1) { if (a <= 0) return; g.save(); g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const q = i * 2.1 - 0.5 + 0.1 * sin(u * 10), R = r * (1 + 0.15 * sin(u * 12));
  g.globalAlpha = a; g.strokeStyle = INK; g.lineWidth = 0.22 * r; g.beginPath(); g.arc(x, y, R, q - 0.45, q + 0.45); g.stroke(); g.strokeStyle = '#FF4A4A'; g.lineWidth = 0.12 * r; g.stroke(); } g.restore(); }
// toe X-ray film on the lightbox quad Q (4 plate px points), k = the crack glow (0-1)
export function xfilm(g, Q, u, k = 0) { const x0 = min(Q[0][0], Q[3][0]), y0 = min(Q[0][1], Q[1][1]), x1 = max(Q[1][0], Q[2][0]), y1 = max(Q[2][1], Q[3][1]), w = x1 - x0, h = y1 - y0;
  g.save(); g.beginPath(); Q.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.fillStyle = '#0A1426'; g.fill(); g.clip();
  g.fillStyle = rad(g, x0 + 0.5 * w, y0 + 0.5 * h, 10, 0.8 * w, [[0, 'rgba(120,170,255,0.35)'], [1, 'rgba(0,0,0,0)']]); g.fillRect(x0, y0, w, h);
  g.lineCap = 'round'; const toes = [[0.18, 0.62], [0.34, 0.66], [0.5, 0.68], [0.66, 0.66], [0.82, 0.58]];
  toes.forEach(([tx, len], i) => { const bx = x0 + (0.3 + 0.4 * tx) * w, by = y1 - 0.12 * h, top = by - len * 0.8 * h, ww = (i ? 0.045 : 0.065) * w;
    g.strokeStyle = 'rgba(235,240,255,0.9)'; g.lineWidth = ww; g.beginPath(); g.moveTo(bx - (tx - 0.5) * 0.1 * w, by + 0.1 * h); g.lineTo(bx, by - 0.35 * h); g.stroke();
    g.lineWidth = ww * 0.85; g.beginPath(); g.moveTo(bx, by - 0.38 * h); g.lineTo(bx + (tx - 0.5) * 0.08 * w, top); g.stroke(); });
  if (k > 0) { const bx = x0 + (0.3 + 0.4 * 0.82) * w + 0.026 * w, by = y1 - 0.12 * h - 0.38 * h - 0.1 * h; g.globalAlpha = k; g.strokeStyle = '#FF3A3A'; g.lineWidth = 0.02 * w;
    g.beginPath(); g.moveTo(bx - 0.04 * w, by); g.lineTo(bx - 0.01 * w, by - 0.02 * h); g.lineTo(bx + 0.01 * w, by + 0.01 * h); g.lineTo(bx + 0.04 * w, by - 0.01 * h); g.stroke();
    g.strokeStyle = '#FF5A5A'; g.lineWidth = 0.012 * w; g.beginPath(); g.arc(bx, by, (0.09 + 0.01 * sin(u * 8)) * w, 0, 7); g.stroke(); }
  g.restore(); }
// white buddy tape around a foot: C = the toe-end point, r = scale, a = the foot's angle
export function tapeBand(g, C, r, a = 0) { g.save(); g.translate(C[0], C[1]); g.rotate(a); g.fillStyle = INK; g.beginPath(); g.roundRect(-0.32 * r, -0.2 * r, 0.42 * r, 0.32 * r, 0.06 * r); g.fill();
  g.fillStyle = '#F6F4EE'; g.beginPath(); g.roundRect(-0.29 * r, -0.17 * r, 0.36 * r, 0.26 * r, 0.05 * r); g.fill(); g.strokeStyle = '#C8C4BA'; g.lineWidth = 0.03 * r; g.beginPath(); g.moveTo(-0.11 * r, -0.17 * r); g.lineTo(-0.11 * r, 0.09 * r); g.stroke(); g.restore(); }
// a neon glow stick, (x, y) = its centre, h = length, vertical by default
export const NEON = ['#FF3DCB', '#3DFF8A', '#3DC8FF', '#FFE83D', '#FF8A3D', '#B03DFF'];
export function glowStick(g, x, y, h, col, u, a = 1, ang = 0) { if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(ang); g.globalAlpha = a; const fl = 0.85 + 0.15 * sin(u * 7 + x);
  g.globalCompositeOperation = 'lighter'; g.fillStyle = rad(g, 0, 0, 2, 0.9 * h, [[0, col + 'AA'], [0.5, col + '33'], [1, col + '00']]); g.globalAlpha = a * fl; g.fillRect(-h, -h, 2 * h, 2 * h);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = a; g.fillStyle = INK; g.beginPath(); g.roundRect(-0.1 * h, -0.52 * h, 0.2 * h, 1.04 * h, 0.1 * h); g.fill();
  g.fillStyle = col; g.beginPath(); g.roundRect(-0.07 * h, -0.49 * h, 0.14 * h, 0.98 * h, 0.07 * h); g.fill(); g.fillStyle = '#FFFFFF'; g.globalAlpha = 0.7 * a; g.beginPath(); g.roundRect(-0.035 * h, -0.42 * h, 0.04 * h, 0.8 * h, 0.02 * h); g.fill();
  g.globalAlpha = a; g.fillStyle = '#F6F4EE'; g.fillRect(-0.12 * h, -0.08 * h, 0.24 * h, 0.12 * h); g.restore(); }
// party light spots sweeping over the frame (1080x1920 screen or plate px region), k = strength
export function partyLights(g, x0, y0, w, h, u, k = 1) { if (k <= 0) return; g.save(); g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 5; i++) { const col = NEON[i], cx = x0 + w * (0.5 + 0.42 * sin(u * (0.9 + 0.17 * i) + i * 1.7)), cy = y0 + h * (0.5 + 0.4 * cos(u * (0.7 + 0.13 * i) + i * 2.3)), R = 0.28 * w;
    g.globalAlpha = 0.45 * k; g.fillStyle = rad(g, cx, cy, 4, R, [[0, col + 'CC'], [1, col + '00']]); g.fillRect(cx - R, cy - R, 2 * R, 2 * R); } g.restore(); }

// ---------- boards ----------
// top view of a foot (toes up): C = centre of the forefoot, s = scale, sw = the little toe swell (0-1), red = its redness (0-1)
function topFoot(g, C, s, sw = 0, red = 0, skin = SK) { g.save(); g.translate(C[0], C[1]); g.lineJoin = 'round';
  const sole = () => { g.beginPath(); g.moveTo(-170 * s, -40 * s); g.bezierCurveTo(-200 * s, 200 * s, -150 * s, 520 * s, -40 * s, 640 * s); g.bezierCurveTo(60 * s, 700 * s, 150 * s, 600 * s, 160 * s, 420 * s);
    g.bezierCurveTo(175 * s, 220 * s, 210 * s, 60 * s, 190 * s, -40 * s); g.bezierCurveTo(120 * s, -110 * s, -110 * s, -110 * s, -170 * s, -40 * s); g.closePath(); };
  g.fillStyle = INK; sole(); g.lineWidth = 16 * s; g.strokeStyle = INK; g.stroke(); g.fillStyle = skin; sole(); g.fill();
  g.fillStyle = shade(skin, 0.18); g.beginPath(); g.ellipse(-40 * s, 240 * s, 70 * s, 220 * s, 0.05, 0, 7); g.fill();
  const T = [[-130, -95, 62, 92], [-30, -120, 44, 70], [45, -112, 40, 62], [110, -92, 36, 54], [168, -58, 32 + 26 * sw, 44 + 22 * sw]];
  T.forEach(([x, y, rx, ry], i) => { g.fillStyle = INK; g.beginPath(); g.ellipse(x * s, y * s, rx * s + 9 * s, ry * s + 9 * s, 0.1 * (i - 2), 0, 7); g.fill();
    g.fillStyle = i === 4 && red > 0 ? `rgb(${lerp(185, 228, red) | 0},${lerp(124, 66, red) | 0},${lerp(85, 80, red) | 0})` : skin; g.beginPath(); g.ellipse(x * s, y * s, rx * s, ry * s, 0.1 * (i - 2), 0, 7); g.fill();
    g.fillStyle = '#F4E3D6'; g.beginPath(); g.ellipse(x * s, (y - 0.45 * ry) * s, 0.45 * rx * s, 0.3 * ry * s, 0.1 * (i - 2), 0, 7); g.fill(); });
  if (red > 0.3) { g.fillStyle = `rgba(110,40,120,${0.35 * red})`; g.beginPath(); g.ellipse(150 * s, 0, 60 * s, 50 * s, 0.3, 0, 7); g.fill(); }   // bruise
  g.restore(); return [C[0] + 168 * s, C[1] - 58 * s]; }

export function footBoard(g, u, o = {}) { bg(g, '#5A3AC8', '#1A0E4A', 560, 1000); const C = [540, 760], s = 1.15, pulse = 0.5 + 0.5 * sin(u * 9);
  g.save(); g.strokeStyle = 'rgba(160,140,255,0.18)'; g.lineWidth = 3; for (let i = 0; i < 14; i++) { g.beginPath(); g.moveTo(0, 140 * i + 60 * sin(u + i)); g.lineTo(1080, 140 * i - 40 + 60 * sin(u + i)); g.stroke(); } g.restore();
  g.save(); g.globalAlpha = 0.55; topFoot(g, C, s, 0, 0, '#C79A84'); g.restore();
  // bones (glowing white), toe bones in 3 parts, the long foot bones
  g.save(); g.lineCap = 'round'; const glowB = (x0, y0, x1, y1, w) => { g.strokeStyle = 'rgba(190,230,255,0.35)'; g.lineWidth = w * 2; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = '#F2F6FF'; g.lineWidth = w; g.stroke(); };
  const T = [[-130, -95], [-30, -120], [45, -112], [110, -92], [168, -58]];
  T.forEach(([x, y], i) => { const bx = C[0] + (x * 0.8) * s, by = C[1] + 330 * s, tx = C[0] + x * s, ty = C[1] + y * s, w = (i ? 26 : 38) * s; glowB(bx, by, lerp(bx, tx, 0.45), lerp(by, ty, 0.45) + 40 * s, w);
    glowB(lerp(bx, tx, 0.5), lerp(by, ty, 0.5) + 30 * s, lerp(bx, tx, 0.82), lerp(by, ty, 0.82) + 10 * s, w * 0.85); glowB(lerp(bx, tx, 0.86), lerp(by, ty, 0.86) + 6 * s, tx, ty + 18 * s, w * 0.75); });
  glowB(C[0] - 60 * s, C[1] + 400 * s, C[0] + 40 * s, C[1] + 560 * s, 90 * s); g.restore();
  // the little toe: red pain glow + a shock ring running out from it
  const P = [C[0] + 168 * s, C[1] - 40 * s]; g.fillStyle = rad(g, P[0], P[1], 4, 170, [[0, `rgba(255,70,60,${0.6 + 0.3 * pulse})`], [1, 'rgba(255,70,60,0)']]); g.fillRect(P[0] - 180, P[1] - 180, 360, 360);
  for (let i = 0; i < 2; i++) { const q = fr(u * 1.2 + i * 0.5); g.strokeStyle = `rgba(255,225,74,${1 - q})`; g.lineWidth = 10; g.beginPath(); g.arc(P[0], P[1], 40 + 300 * q, 0, 7); g.stroke(); }
  vig(g, 0.5, 520, 1250, 560, 900); grain(g, u); }

export function crackBoard(g, u, o = {}) { const at = o.at ?? 0.1, k = ss((u - at) / 0.18), sh = (u > at && u < at + 0.25) ? 10 * sin(u * 90) : 0;
  bg(g, '#FF8A5A', '#8A1E3A', 540, 900); g.save(); g.translate(sh, 0);
  g.fillStyle = 'rgba(255,240,200,0.25)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(540 + 420 * cos(i * 0.7 + u * 0.3), 960 + 700 * sin(i * 1.3 + u * 0.2), 30 + 20 * sin(i), 0, 7); g.fill(); }
  // the end bone (a rounded club) + the joint bone behind it, cream with shading
  const bone = (x, y, w, h, a) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = INK; g.beginPath(); g.ellipse(0, 0, w + 14, h + 14, 0, 0, 7); g.fill();
    g.fillStyle = lin(g, -w, 0, w, 0, [[0, '#FFF6E0'], [0.6, '#F0DDB4'], [1, '#C9AE80']]); g.beginPath(); g.ellipse(0, 0, w, h, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.ellipse(-0.35 * w, -0.3 * h, 0.25 * w, 0.18 * h, -0.3, 0, 7); g.fill(); g.restore(); };
  g.save(); g.globalAlpha = 0.5; g.fillStyle = INK; g.beginPath(); g.roundRect(170, 380, 760, 1700, 380); g.fill(); g.fillStyle = '#D29A72'; g.beginPath(); g.roundRect(186, 396, 728, 1700, 364); g.fill(); g.restore();   // the toe (see-through skin)
  g.fillStyle = INK; g.beginPath(); g.ellipse(560, 470, 250, 110, 0, PI, 2 * PI); g.lineTo(810, 520); g.lineTo(310, 520); g.closePath(); g.fill(); g.fillStyle = '#F7D9C8'; g.beginPath(); g.ellipse(560, 480, 230, 92, 0, PI, 2 * PI); g.lineTo(790, 510); g.lineTo(330, 510); g.closePath(); g.fill();   // the nail
  bone(540, 1480, 150, 300, 0.05); bone(560, 900, 190, 300, 0.03);
  g.fillStyle = 'rgba(255,60,60,' + (0.25 + 0.35 * k * (0.5 + 0.5 * sin(u * 10))) + ')'; g.beginPath(); g.arc(560, 900, 340, 0, 7); g.fill(); bone(560, 900, 190, 300, 0.03);
  if (k > 0) { const pts = [[360, 880], [430, 840], [490, 920], [560, 860], [630, 940], [700, 870], [760, 910]], n = 1 + (pts.length - 1) * k; g.lineCap = 'round'; g.lineJoin = 'round';
    for (const [w, c] of [[30, INK], [14, '#7A1A1A']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); for (let i = 0; i < n; i++) { const j = min(i, pts.length - 1); g.lineTo(pts[j][0], pts[j][1]); } g.stroke(); }
    for (let i = 0; i < 6; i++) { const q = cl((u - at) / 0.6), a = -1.2 - 0.5 * i, d = 80 + 380 * q; if (q < 1) { g.globalAlpha = 1 - q; g.fillStyle = '#F0DDB4'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(560 + d * cos(a) * (i % 2 ? 1 : -1), 860 + d * sin(a) * 0.6 + 400 * q * q, 16, 0, 7); g.fill(); g.stroke(); g.globalAlpha = 1; } } }
  g.restore(); vig(g, 0.45, 480, 1250); grain(g, u); }

export function sockBoard(g, u, o = {}) { const sn = o.snap ?? 0.8; bg(g, '#9FD8FF', '#2E6AB8', 540, 700);
  g.fillStyle = '#5A7AD8'; g.fillRect(0, 1180, 1080, 740); g.fillStyle = 'rgba(255,255,255,0.08)'; for (let i = 0; i < 60; i++) { g.fillRect((i * 173) % 1080, 1200 + (i * 97) % 700, 40, 8); }   // carpet
  g.fillStyle = rad(g, 900, 300, 10, 700, [[0, 'rgba(255,240,190,0.6)'], [1, 'rgba(255,240,190,0)']]); g.fillRect(0, 0, 1080, 1200);   // morning sun
  const sw = 0.6 + 0.1 * sin(u * 6), T = topFoot(g, [520, 1060], 1.15, sw + 0.4, 1, SK); throb(g, T[0], T[1], 90, u, 1);
  // the sock: pulled down from the top by two hands; tugs, jams on the toe, snaps back up at 'sn'
  const tug = u < sn ? 0.5 * ss(u / 0.4) + 0.12 * max(0, sin(u * 14)) : 0.6 - 0.6 * ss((u - sn) / 0.25), y = lerp(260, 760, tug);
  const sock = () => { g.beginPath(); g.moveTo(300, y - 420); g.lineTo(760, y - 420); g.lineTo(780, y + 20); g.bezierCurveTo(700, y + 90, 380, y + 90, 300, y + 20); g.closePath(); };
  g.fillStyle = INK; sock(); g.lineWidth = 20; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#F6F4EE'; sock(); g.fill(); g.save(); sock(); g.clip();
  ['#FF4A6A', '#FFC23A', '#3AB8FF'].forEach((c, i) => { g.fillStyle = c; g.fillRect(280, y - 380 + i * 90, 520, 40); }); g.restore();
  for (const s of [-1, 1]) { const hx = 540 + s * 250, hy = y - 300; g.fillStyle = INK; g.beginPath(); g.ellipse(hx, hy, 98, 82, 0, 0, 7); g.fill(); g.fillStyle = '#B97C55'; g.beginPath(); g.ellipse(hx, hy, 86, 70, 0, 0, 7); g.fill();
    g.fillStyle = INK; g.beginPath(); g.moveTo(hx - 70, hy - 40); g.lineTo(hx - 70 + s * 10, -20); g.lineTo(hx + 70 + s * 10, -20); g.lineTo(hx + 70, hy - 40); g.closePath(); g.fill(); g.fillStyle = '#9B5DE5'; g.beginPath(); g.moveTo(hx - 56, hy - 50); g.lineTo(hx - 56 + s * 10, -20); g.lineTo(hx + 56 + s * 10, -20); g.lineTo(hx + 56, hy - 50); g.closePath(); g.fill(); }
  if (u > sn && u < sn + 0.5) { g.save(); g.globalAlpha = 1 - (u - sn) / 0.5; g.strokeStyle = INK; g.lineWidth = 12; g.lineCap = 'round'; for (let i = 0; i < 5; i++) { const a = -PI / 2 + (i - 2) * 0.35; g.beginPath(); g.moveTo(540 + 300 * cos(a), y + 100 + 160 * sin(a)); g.lineTo(540 + 380 * cos(a), y + 100 + 200 * sin(a)); g.stroke(); } g.restore(); }
  vig(g, 0.35, 520, 1300); grain(g, u); }

export function tapeBoard(g, u, o = {}) { const at = o.at ?? 0.4, k = cl((u - at) / 1.0); bg(g, '#7FE0C8', '#1E7A8A', 540, 900);
  g.fillStyle = '#EAF6FF'; g.beginPath(); g.roundRect(120, 300, 840, 1500, 40); g.fill(); g.strokeStyle = 'rgba(120,160,200,0.4)'; g.lineWidth = 4; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(120, 380 + 160 * i); g.lineTo(960, 380 + 160 * i); g.stroke(); }   // exam paper
  const C = [480, 900], s = 1.25, T = topFoot(g, C, s, 0.35, 0.7, SK), N = [C[0] + 110 * s, C[1] - 92 * s];
  // tape: winds around the little toe + the next one, layer by layer
  const cx = (T[0] + N[0]) / 2, cy = (T[1] + N[1]) / 2 + 10, wraps = k * 3; g.save(); g.lineCap = 'butt';
  for (let i = 0; i < wraps; i++) { const f = min(1, wraps - i), y = cy + 30 - i * 26; g.strokeStyle = INK; g.lineWidth = 40; g.beginPath(); g.ellipse(cx, y, 120, 44, -0.25, PI * 0.1, PI * 0.1 + f * 2 * PI); g.stroke(); g.strokeStyle = '#FBFAF4'; g.lineWidth = 30; g.stroke(); }
  g.restore();
  // the roll + two blue gloved hands (from the top right)
  const ang = u * 6.0 * (k > 0 && k < 1 ? 1 : 0.2), rx = cx + 150 * cos(ang), ry = cy - 160 + 60 * sin(ang);
  g.strokeStyle = '#FBFAF4'; g.lineWidth = 24; if (k > 0 && k < 1) { g.beginPath(); g.moveTo(cx + 80, cy); g.lineTo(rx, ry); g.stroke(); }
  g.fillStyle = INK; g.beginPath(); g.arc(rx, ry, 64, 0, 7); g.fill(); g.fillStyle = '#FBFAF4'; g.beginPath(); g.arc(rx, ry, 54, 0, 7); g.fill(); g.fillStyle = '#C9C3B4'; g.beginPath(); g.arc(rx, ry, 24, 0, 7); g.fill();
  // one blue-gloved hand holds the roll (white coat sleeve from the top-right corner, so the arm comes from off-frame)
  g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 150; g.beginPath(); g.moveTo(1200, -100); g.lineTo(rx + 90, ry - 90); g.stroke(); g.strokeStyle = '#F4F4F4'; g.lineWidth = 128; g.stroke();
  g.fillStyle = INK; g.beginPath(); g.ellipse(rx + 60, ry - 40, 92, 78, -0.6, 0, 7); g.fill(); g.fillStyle = '#4A9BFF'; g.beginPath(); g.ellipse(rx + 60, ry - 40, 80, 66, -0.6, 0, 7); g.fill();
  for (let i = 0; i < 3; i++) { const fx = rx - 20 + i * 30, fy = ry + 30 + i * 12; g.strokeStyle = INK; g.lineWidth = 46; g.beginPath(); g.moveTo(rx + 40, ry - 10 + i * 18); g.lineTo(fx, fy); g.stroke(); g.strokeStyle = '#4A9BFF'; g.lineWidth = 34; g.stroke(); }
  g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 10; g.beginPath(); g.arc(rx + 60, ry - 40, 50, -2.6, -1.6); g.stroke(); g.restore();
  vig(g, 0.35, 520, 1300); grain(g, u); }
