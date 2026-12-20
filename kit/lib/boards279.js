// kit/lib/boards279.js (W6p 12-20): s279 "What If You Stood on a Rolling Chair" boards + props. Boards 1080x1920, u = s since the board started. No text, no numbers.
//   chairBoard    a swivel desk chair rolls past a two-step stool with a red X (too lazy for the step stool)
//   ankleBoard    side cut-away of the ankle: at o.snap the foot rolls over and the bone cracks (a bright zigzag + burst, no gore)
//   balloonBoard  the ankle swells up like a red balloon (shine, knot, string)
//   xrayBoard     an X-ray light box: foot + shin bones, a glowing crack ringed at o.ring
//   cabinetBoard  the open top cabinet: cans, plates, and a white bandage box with a red cross glowing on the top shelf
// Props (plate px): deskChair(g, x, y, s, rot, col), bandageBox(g, x, y, s)
import { INK, cl, ss, lerp, grain, vig, rad, lin, shade, rnd } from './boards.js';
import { glow } from '../wide/v3cplates.js';
const { sin, cos, max, min, PI, abs, hypot } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const star = (g, x, y, R, n, k) => { g.beginPath(); for (let i = 0; i < 2 * n; i++) { const a = i * PI / n - PI / 2, r = i % 2 ? R * k : R; g.lineTo(x + r * cos(a), y + r * sin(a)); } g.closePath(); };
const bg = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1300, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };
const burst = (g, x, y, R, k) => { if (k <= 0) return; g.save(); g.globalAlpha = cl(k); glow(g, x, y, R * 1.6, 'rgba(255,230,120,1)', 0.7 * k);
  g.fillStyle = INK; star(g, x, y, R * 1.08, 9, 0.46); g.fill(); g.fillStyle = '#FFE14A'; star(g, x, y, R, 9, 0.46); g.fill(); g.fillStyle = '#FF4A2A'; star(g, x, y, R * 0.55, 9, 0.46); g.fill(); g.fillStyle = '#FFFFFF'; star(g, x, y, R * 0.25, 9, 0.46); g.fill(); g.restore(); };

// ---- a swivel desk chair, floor point (x, y), s = scale (the chair is ~150 s tall), rot = a lean about the base (rad) ----
export function deskChair(g, x, y, s, rot = 0, col = '#3A3F5A', spin = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = 'round'; g.lineCap = 'round';
  const ink = (w, c) => { g.strokeStyle = INK; g.lineWidth = w + 5; g.stroke(); g.strokeStyle = c; g.lineWidth = w; g.stroke(); };
  g.fillStyle = 'rgba(0,0,0,0.22)'; ell(g, 0, 2, 64, 9); g.fill();
  g.save(); g.rotate(rot);
  g.beginPath(); g.moveTo(-50, -16); g.lineTo(0, -26); g.lineTo(50, -16); ink(7, '#8A90A0');   // the five-star base seen from the side
  for (const wx of [-50, -26, 0, 26, 50]) { g.beginPath(); g.arc(wx, -8, 8, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(wx, -8, 4.5, 0, 7); g.fillStyle = '#C9CFDA'; g.fill();
    g.strokeStyle = INK; g.lineWidth = 1.5; g.beginPath(); g.moveTo(wx, -8); g.lineTo(wx + 4.5 * cos(spin + wx), -8 + 4.5 * sin(spin + wx)); g.stroke(); }
  g.beginPath(); g.moveTo(0, -26); g.lineTo(0, -62); ink(9, '#B8BCC8');   // the gas lift
  rr(g, -44, -84, 88, 24, 10); g.fillStyle = INK; g.fill(); rr(g, -41, -81, 82, 18, 8); g.fillStyle = col; g.fill(); g.fillStyle = 'rgba(255,255,255,0.18)'; rr(g, -37, -80, 74, 6, 3); g.fill();   // the seat
  g.beginPath(); g.moveTo(-34, -70); g.quadraticCurveTo(-52, -112, -40, -158); ink(10, shade(col, -0.2));   // the back post
  rr(g, -60, -176, 70, 76, 16); g.fillStyle = INK; g.fill(); rr(g, -56, -172, 62, 68, 13); g.fillStyle = col; g.fill(); g.fillStyle = 'rgba(255,255,255,0.18)'; rr(g, -52, -169, 12, 60, 6); g.fill();   // the backrest
  g.restore(); g.restore(); }

// ---- a white bandage box with a red cross and a plaster peeking out (centre x, bottom y, s = scale; the box is ~130 x 84 s) ----
export function bandageBox(g, x, y, s, k = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = 'round'; g.lineCap = 'round';
  g.fillStyle = 'rgba(0,0,0,0.22)'; ell(g, 4, 2, 80, 8); g.fill();
  rr(g, -66, -86, 132, 86, 9); g.fillStyle = INK; g.fill(); rr(g, -61, -81, 122, 76, 6); g.fillStyle = lin(g, 0, -81, 0, -5, [[0, '#FFFFFF'], [1, '#D8E0EC']]); g.fill();
  g.fillStyle = '#E8283A'; rr(g, -50, -66, 40, 44, 4); g.fill(); g.fillStyle = '#FFFFFF'; rr(g, -42, -48, 24, 8, 2); g.fill(); rr(g, -34, -56, 8, 24, 2); g.fill();   // the red cross panel
  g.fillStyle = '#F2C28A'; rr(g, -2, -62, 50, 15, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 2.4; g.stroke(); g.fillStyle = '#E8A86A'; rr(g, 12, -59, 22, 9, 3); g.fill();   // a plaster
  g.fillStyle = '#F2C28A'; rr(g, 4, -40, 50, 15, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 2.4; g.stroke(); g.fillStyle = '#E8A86A'; rr(g, 18, -37, 22, 9, 3); g.fill();
  g.restore(); }

// ---- the desk chair rolls in from the left past the abandoned step stool (red X) ----
export function chairBoard(g, u, o = {}) { bg(g, '#8AD8FF', '#2A6AC8', 540, 800);
  g.fillStyle = '#F2C27A'; g.fillRect(0, 1380, 1080, 540); g.fillStyle = INK; g.fillRect(0, 1372, 1080, 14); g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(0, 1386, 1080, 60);
  // the step stool (left): two steps, red X on top of it
  const sx = 230, sy = 1380; g.lineJoin = 'round'; g.fillStyle = INK; rr(g, sx - 120, sy - 232, 240, 232, 14); g.fill();
  g.fillStyle = '#E8A83A'; rr(g, sx - 110, sy - 222, 220, 50, 10); g.fill(); g.fillStyle = '#F2C25A'; rr(g, sx - 110, sy - 222, 220, 14, 8); g.fill();
  g.fillStyle = '#C9852A'; rr(g, sx - 100, sy - 160, 200, 40, 8); g.fill(); g.fillStyle = '#E8A83A'; rr(g, sx - 100, sy - 160, 200, 12, 6); g.fill();
  g.fillStyle = '#7A4A1E'; rr(g, sx - 90, sy - 108, 22, 108, 6); g.fill(); rr(g, sx + 68, sy - 108, 22, 108, 6); g.fill();
  const kx = ss((u - 0.15) / 0.25); if (kx > 0) { g.save(); g.translate(sx, sy - 130); g.scale(kx, kx); g.lineCap = 'round'; for (const [w, c] of [[44, INK], [28, '#FF2A3A']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(-120, -110); g.lineTo(120, 110); g.moveTo(120, -110); g.lineTo(-120, 110); g.stroke(); } g.restore(); }
  // the chair rolls left -> right with a slight bounce, wheels turning, speed lines
  const T = o.dur ?? 1.65, p = cl(u / T), cx = lerp(120, 840, ss(p * 0.9 + 0.1 * p)) + 0, S = 3.1;
  for (let i = 0; i < 4; i++) { g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 10; g.lineCap = 'round'; const yy = 1150 + i * 58; g.beginPath(); g.moveTo(cx - 300 - i * 20, yy); g.lineTo(cx - 190 - i * 20, yy); g.stroke(); }
  deskChair(g, cx, 1380 - 2 * abs(sin(u * 11)), S, 0.05 * sin(u * 9), '#3A3F5A', u * 24);
  vig(g, 0.3, 520, 1300); grain(g, u); }

// ---- side cut-away of the ankle: at o.snap the foot rolls over and the shin bone cracks ----
export function ankleBoard(g, u, o = {}) { const sn = o.snap ?? 0.7, sk = o.skin || '#C98A5E', k = ss((u - sn) / 0.2), roll = 0.62 * k + 0.22 * ss((u - 0.25) / 0.45) * (1 - k);
  bg(g, '#FFE08A', '#E8742A', 540, 700); g.fillStyle = '#FFB84A'; g.fillRect(0, 1480, 1080, 440); g.fillStyle = INK; g.fillRect(0, 1472, 1080, 12);
  const AX = 520, AY = 1190;   // the ankle pivot
  g.lineJoin = 'round'; g.lineCap = 'round';
  const shin = () => { g.beginPath(); g.moveTo(380, 120); g.lineTo(380, 1090); g.quadraticCurveTo(372, 1160, 400, 1230); g.lineTo(640, 1230); g.quadraticCurveTo(668, 1160, 660, 1090); g.lineTo(660, 120); g.closePath(); };
  // the foot (rolls about the ankle): a sole on the floor + the toes to the right
  g.save(); g.translate(AX, AY); g.rotate(roll); g.translate(-AX, -AY);
  const foot = () => { g.beginPath(); g.moveTo(380, 1220); g.quadraticCurveTo(340, 1330, 360, 1470); g.lineTo(930, 1470); g.quadraticCurveTo(1030, 1450, 1010, 1390); g.quadraticCurveTo(960, 1320, 780, 1290); g.quadraticCurveTo(700, 1240, 660, 1180); g.closePath(); };
  foot(); g.fillStyle = INK; g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); g.fill(); foot(); g.fillStyle = sk; g.fill(); g.fillStyle = 'rgba(70,30,0,0.16)'; foot(); g.fill();
  g.save(); foot(); g.clip(); g.fillStyle = '#6A2230'; ell(g, 560, 1370, 330, 150, 0); g.fill(); g.fillStyle = 'rgba(255,154,138,0.2)'; ell(g, 560, 1370, 310, 132, 0); g.fill();
  g.fillStyle = '#F6F0D6'; g.strokeStyle = INK; g.lineWidth = 7;   // the foot bones
  for (const [bx, by, a, b, r] of [[520, 1330, 120, 70, 0.1], [700, 1380, 90, 44, 0.05], [820, 1400, 70, 34, 0], [920, 1420, 56, 26, 0]]) { ell(g, bx, by, a, b, r); g.fill(); g.stroke(); }
  g.restore(); g.strokeStyle = INK; g.lineWidth = 12; foot(); g.stroke(); g.restore();
  // the shin: fixed
  shin(); g.fillStyle = INK; g.lineWidth = 24; g.strokeStyle = INK; g.stroke(); g.fill(); shin(); g.fillStyle = sk; g.fill();
  g.save(); shin(); g.clip(); g.fillStyle = '#6A2230'; rr(g, 340, 100, 340, 1140, 20); g.fill(); g.fillStyle = 'rgba(255,154,138,0.2)'; rr(g, 352, 100, 316, 1140, 20); g.fill();
  g.fillStyle = '#E0584A'; rr(g, 392, 160, 70, 960, 30); g.fill(); rr(g, 590, 160, 56, 960, 26); g.fill();
  // the shin bone: whole before the snap, split with a zigzag gap after
  const bone = (y0, y1, a = 0, side = 0) => { g.fillStyle = INK; rr(g, 470 - 6, y0 - 6, 124 + 12, y1 - y0 + 12, 26); g.fill(); g.fillStyle = '#F6F0D6'; rr(g, 470, y0, 124, y1 - y0, 22); g.fill(); g.fillStyle = 'rgba(0,0,0,0.08)'; rr(g, 560, y0 + 6, 28, y1 - y0 - 12, 12); g.fill(); };
  if (k < 0.02) { bone(150, 1150); glow(g, 530, 1020, 150, 'rgba(255,255,200,1)', 0.3 + 0.2 * (0.5 + 0.5 * sin(u * 10))); }
  else { const gap = 60 * k; bone(150, 1010 - gap * 0.3); g.save(); g.translate(14 * k, 10 * k); g.translate(AX, AY); g.rotate(roll * 0.35); g.translate(-AX, -AY); bone(1010 + gap, 1210); g.restore(); }
  g.restore();
  if (k > 0.02) { g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(468, 1004); for (let i = 0; i < 6; i++) g.lineTo(468 + i * 25, 1004 + (i % 2 ? 26 : -8)); g.stroke(); g.strokeStyle = '#FFE14A'; g.lineWidth = 6; g.stroke(); }
  g.strokeStyle = INK; g.lineWidth = 12; shin(); g.stroke();
  if (u >= sn) { const kk = 1 - cl((u - sn) / 0.45); burst(g, 530, 1040, 150 + 40 * (1 - kk), kk); }
  vig(g, 0.3, 520, 1300); grain(g, u); }

// ---- the ankle swells up like a red balloon ----
export function balloonBoard(g, u, o = {}) { const sk = o.skin || '#C98A5E', k = ss(u / 0.9), pul = 0.5 + 0.5 * sin(u * 9), R = lerp(70, 250, k) + 5 * pul * k;
  bg(g, '#FFF0A0', '#F2706A', 540, 800); g.fillStyle = '#FFB84A'; g.fillRect(0, 1500, 1080, 420); g.fillStyle = INK; g.fillRect(0, 1492, 1080, 12);
  g.lineJoin = 'round'; g.lineCap = 'round';
  const leg = () => { g.beginPath(); g.moveTo(400, 100); g.lineTo(404, 1050); g.quadraticCurveTo(410, 1180, 430, 1260); g.lineTo(630, 1260); g.quadraticCurveTo(650, 1180, 652, 1050); g.lineTo(656, 100); g.closePath(); };
  const foot = () => { g.beginPath(); g.moveTo(420, 1250); g.quadraticCurveTo(380, 1380, 392, 1490); g.lineTo(940, 1490); g.quadraticCurveTo(1030, 1470, 1010, 1420); g.quadraticCurveTo(940, 1350, 760, 1320); g.quadraticCurveTo(690, 1290, 640, 1240); g.closePath(); };
  for (const f of [foot, leg]) { f(); g.fillStyle = INK; g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); g.fill(); f(); g.fillStyle = sk; g.fill(); }
  const cx = 530, cy = 1260 - 0.15 * R;
  g.save(); g.translate(cx, cy); g.beginPath(); g.ellipse(0, 0, R * 1.02, R, 0, 0, 7); g.fillStyle = INK; g.fill();
  g.beginPath(); g.ellipse(0, 0, R * 0.96, R * 0.94, 0, 0, 7); g.fillStyle = rad(g, -R * 0.3, -R * 0.35, R * 0.1, R * 1.1, [[0, '#FF8A8A'], [0.6, '#E8283A'], [1, '#A81428']]); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.65)'; g.beginPath(); g.ellipse(-R * 0.4, -R * 0.45, R * 0.2, R * 0.1, -0.6, 0, 7); g.fill(); g.beginPath(); g.ellipse(-R * 0.62, -R * 0.2, R * 0.06, R * 0.05, -0.6, 0, 7); g.fill();
  g.fillStyle = INK; g.beginPath(); g.moveTo(-14, R * 0.93); g.lineTo(14, R * 0.93); g.lineTo(8, R * 1.08); g.lineTo(-8, R * 1.08); g.closePath(); g.fill(); g.fillStyle = '#C81830'; g.beginPath(); g.moveTo(-10, R * 0.94); g.lineTo(10, R * 0.94); g.lineTo(5, R * 1.05); g.lineTo(-5, R * 1.05); g.closePath(); g.fill();
  g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(0, R * 1.07); g.quadraticCurveTo(26 * sin(u * 4), R * 1.2, -10, R * 1.3); g.stroke(); g.restore();
  g.strokeStyle = INK; g.lineWidth = 12; for (const f of [leg]) { f(); g.save(); g.beginPath(); g.rect(0, 0, 1080, 1000); g.clip(); f(); g.stroke(); g.restore(); }
  vig(g, 0.3, 520, 1300); grain(g, u); }

// ---- an X-ray light box: shin + foot bones, a glowing crack ringed at o.ring ----
export function xrayBoard(g, u, o = {}) { const rg = o.ring ?? 0.55, kr = ss((u - rg) / 0.25);
  bg(g, '#1A3A6A', '#07122A', 540, 800);
  g.fillStyle = INK; rr(g, 70, 250, 940, 1300, 36); g.fill(); g.fillStyle = '#E8F2FF'; rr(g, 90, 270, 900, 1260, 28); g.fill(); glow(g, 540, 900, 700, 'rgba(160,210,255,1)', 0.35);
  g.fillStyle = '#071A3A'; rr(g, 140, 320, 800, 1160, 14); g.fill(); g.fillStyle = rad(g, 540, 900, 60, 620, [[0, 'rgba(60,120,200,0.45)'], [1, 'rgba(7,26,58,0)']]); g.fillRect(140, 320, 800, 1160);
  g.save(); rr(g, 140, 320, 800, 1160, 14); g.clip(); g.lineJoin = 'round';
  const bn = (draw) => { g.save(); g.shadowColor = 'rgba(190,225,255,0.9)'; g.shadowBlur = 24; g.fillStyle = '#DCEBFA'; draw(); g.fill(); g.restore(); g.fillStyle = 'rgba(120,170,230,0.5)'; };
  const soft = 'rgba(90,150,220,0.35)'; g.fillStyle = soft; g.beginPath(); g.moveTo(330, 320); g.lineTo(334, 1000); g.quadraticCurveTo(300, 1150, 350, 1200); g.lineTo(880, 1210); g.quadraticCurveTo(940, 1130, 920, 1060); g.lineTo(700, 1030); g.lineTo(690, 320); g.closePath(); g.fill();   // the soft tissue ghost
  bn(() => { rr(g, 440, 330, 120, 640, 40); });   // the shin bone (top part)
  bn(() => { rr(g, 580, 340, 62, 630, 26); });   // the thin bone beside it
  bn(() => { rr(g, 440, 1020, 130, 160, 36); });   // the lower shin piece (tilted after the crack)
  bn(() => { g.beginPath(); g.ellipse(520, 1230, 140, 70, 0.1, 0, 7); });   // the heel / ankle bone
  for (const [bx, by, a, b] of [[690, 1260, 90, 46], [800, 1270, 70, 38], [880, 1280, 54, 30]]) bn(() => { g.beginPath(); g.ellipse(bx, by, a, b, 0.05, 0, 7); });
  for (let i = 0; i < 4; i++) bn(() => { rr(g, 650 + i * 62, 1330, 56, 28, 12); });
  // the crack: a black gap + a bright zigzag at the lower shin
  g.strokeStyle = '#06122A'; g.lineWidth = 26; g.lineCap = 'round'; g.beginPath(); g.moveTo(436, 990); for (let i = 0; i < 6; i++) g.lineTo(436 + i * 25, 990 + (i % 2 ? 34 : -6)); g.stroke();
  const pulse = 0.5 + 0.5 * sin(u * 10); g.strokeStyle = `rgba(255,${200 + 30 * pulse | 0},70,1)`; g.lineWidth = 9; g.stroke();
  g.restore();
  if (kr > 0) { g.save(); g.translate(500, 1000); g.scale(kr, kr); g.beginPath(); g.arc(0, 0, 150, 0, 7); g.strokeStyle = INK; g.lineWidth = 26; g.stroke(); g.strokeStyle = '#FFE14A'; g.lineWidth = 14; g.stroke();
    g.restore(); }
  vig(g, 0.3, 520, 1300); grain(g, u); }

// ---- the open top cabinet: the bandage box on the top shelf glows ----
export function cabinetBoard(g, u, o = {}) { bg(g, '#FFD88A', '#E8742A', 540, 800);
  g.fillStyle = INK; rr(g, 60, 220, 960, 1380, 22); g.fill(); g.fillStyle = '#2FA8A0'; rr(g, 80, 240, 920, 1340, 16); g.fill();
  g.fillStyle = lin(g, 0, 300, 0, 1500, [[0, '#7A4A2A'], [1, '#B8885A']]); rr(g, 130, 300, 820, 1220, 8); g.fill(); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(130, 300, 820, 80);
  for (const sy of [760, 1180]) { g.fillStyle = INK; g.fillRect(120, sy, 840, 34); g.fillStyle = '#E8C48A'; g.fillRect(120, sy, 840, 22); }
  // top shelf: the bandage box (big, glowing), cans, a jar
  const pul = 0.5 + 0.5 * sin(u * 6); glow(g, 640, 600, 320 + 20 * pul, 'rgba(255,250,200,1)', 0.45 + 0.15 * pul);
  bandageBox(g, 650, 760, 3.0);
  for (const [cx, col] of [[230, '#E8A83A'], [330, '#C9423A']]) { g.fillStyle = INK; rr(g, cx - 50, 590, 100, 170, 14); g.fill(); g.fillStyle = col; rr(g, cx - 44, 596, 88, 158, 10); g.fill(); g.fillStyle = '#FFF'; rr(g, cx - 44, 640, 88, 64, 4); g.fill(); }
  g.fillStyle = INK; rr(g, 840, 640, 96, 120, 14); g.fill(); g.fillStyle = '#9AD0FF'; rr(g, 846, 646, 84, 108, 10); g.fill();
  // lower shelves: plates + mugs
  for (let i = 0; i < 4; i++) { g.fillStyle = INK; ell(g, 270 + i * 18, 1170 - i * 22, 120, 26); g.fill(); g.fillStyle = ['#F2F2F6', '#9AD0FF', '#FFE14A', '#FFF'][i]; ell(g, 270 + i * 18, 1166 - i * 22, 112, 21); g.fill(); }
  for (const x of [640, 760, 880]) { g.fillStyle = INK; rr(g, x - 42, 1050, 84, 100, 14); g.fill(); g.fillStyle = '#E8283A'; rr(g, x - 36, 1056, 72, 88, 10); g.fill(); }
  g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(130, 1180, 820, 330);
  vig(g, 0.3, 520, 1300); grain(g, u); }

// ---- "the chair spins right out from under him": a sneaker + pant leg on the seat, the chair shoots away to the right, the leg drops ----
export function spinBoard(g, u, o = {}) { const sh = o.shoot ?? 0.45, k = ss((u - sh) / 0.8), pants = o.pants || '#2A3E7A';
  bg(g, '#FFE08A', '#E8742A', 540, 800); g.fillStyle = '#F2C27A'; g.fillRect(0, 1380, 1080, 540); g.fillStyle = INK; g.fillRect(0, 1372, 1080, 14); g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(0, 1386, 1080, 60);
  const S = 3.6, cx = 330 + 900 * k, seatY = 1380 - 72 * S;
  g.lineJoin = 'round'; g.lineCap = 'round';
  for (let i = 0; i < 4 && k > 0.02 && k < 0.98; i++) { g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 12; const yy = 1000 + i * 90; g.beginPath(); g.moveTo(cx - 420 - i * 30, yy); g.lineTo(cx - 240 - i * 30, yy); g.stroke(); }
  deskChair(g, cx, 1380, S, 0.5 * k, '#3A3F5A', u * 30);
  // the whole guy from the side: head, hoodie, flailing arms, pants, sneaker; he stands on the seat, then tips back about the hip when the chair leaves
  const sk = o.skin || '#8A5A3A', ang = 0.55 * ss((u - sh - 0.05) / 0.7), HY = 640, L = seatY - 4 - HY, fl = sin(u * 20) * 0.08 * ss((u - sh) / 0.3);
  g.save(); g.translate(330, HY); g.rotate(ang);
  const limb = (x0, y0, x1, y1, w, col) => { g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = w + 10; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = col; g.lineWidth = w; g.stroke(); };
  g.fillStyle = INK; g.beginPath(); g.roundRect(-52, 0, 104, L + 10, 18); g.fill(); g.fillStyle = pants; g.beginPath(); g.roundRect(-44, 0, 88, L, 14); g.fill(); g.fillStyle = 'rgba(255,255,255,0.14)'; g.fillRect(-36, 6, 14, L - 20);
  g.save(); g.translate(0, L); g.fillStyle = INK; g.beginPath(); g.roundRect(-64, -34, 200, 44, 20); g.fill(); g.fillStyle = '#F6F6FA'; g.beginPath(); g.roundRect(-58, -29, 188, 34, 16); g.fill(); g.fillStyle = '#E8283A'; g.fillRect(-58, -12, 188, 8); g.restore();
  limb(-50, -250, -190 + 40 * fl * 10, -450 - 20 * fl * 10, 46, '#E8A83A'); limb(50, -250, 190 - 40 * fl * 10, -440 + 20 * fl * 10, 46, '#E8A83A');
  g.fillStyle = sk; for (const [hx, hy] of [[-190 + 40 * fl * 10, -450 - 20 * fl * 10], [190 - 40 * fl * 10, -440 + 20 * fl * 10]]) { g.beginPath(); g.arc(hx, hy, 30, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(hx, hy, 24, 0, 7); g.fillStyle = sk; g.fill(); }
  g.fillStyle = INK; g.beginPath(); g.roundRect(-84, -330, 168, 350, 34); g.fill(); g.fillStyle = '#E8A83A'; g.beginPath(); g.roundRect(-76, -322, 152, 334, 28); g.fill(); g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(40, -322, 36, 334);
  g.fillStyle = INK; g.beginPath(); g.arc(0, -420, 104, 0, 7); g.fill(); g.fillStyle = sk; g.beginPath(); g.arc(0, -420, 96, 0, 7); g.fill();
  g.fillStyle = '#120E18'; for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(-84 + i * 28, -496 + 8 * abs(i - 3) * 0.6, 24, 0, 7); g.fill(); }
  for (const ex of [-34, 34]) { g.fillStyle = INK; g.beginPath(); g.arc(ex, -432, 26, 0, 7); g.fill(); g.fillStyle = '#FFF'; g.beginPath(); g.arc(ex, -432, 21, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(ex + 4, -430, 9, 0, 7); g.fill(); }
  g.fillStyle = INK; g.beginPath(); g.ellipse(4, -366, 22, 30, 0, 0, 7); g.fill(); g.fillStyle = '#8A1A2A'; g.beginPath(); g.ellipse(4, -362, 15, 22, 0, 0, 7); g.fill(); g.restore();
  vig(g, 0.3, 520, 1300); grain(g, u); }
