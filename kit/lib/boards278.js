// kit/lib/boards278.js (W6c 12-20): s278 "What If You Sprinted Across the Street" boards + props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s278-ran-across-street\facts.md): a sprint start can snap the Achilles tendon (a sudden "kick in the leg" feeling, a pop); then he cannot push off the toes;
// the squeeze test (Thompson): squeeze the calf and the foot should flex, a torn tendon = no movement; repair surgery, boot + crutches. No text, no numbers.
//   crossBoard    top view of the crosswalk: he runs across; at o.hit a white burst at his back leg, he stops (o.top = his shirt, o.hair, o.skin)
//   legBoard      cut-away side view of the lower leg: calf, the thick cord, the heel; at o.snap the cord snaps (ends curl)
//   squeezeBoard  the exam-table leg: a blue-gloved hand squeezes the calf at o.sq; the healthy-foot ghost flexes, his real foot stays limp
//   scheduleBoard a locker + timetable, the first period is a big "?" (the reveal is on the field shot)
// Props (plate px): signalBox (the blinking hand), boot, crutches
import { INK, cl, ss, lerp, grain, vig, rad, lin, shade, rnd } from './boards.js';
import { glow } from '../wide/v3cplates.js';
const { sin, cos, max, min, PI, abs, hypot } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const star = (g, x, y, R, n, k) => { g.beginPath(); for (let i = 0; i < 2 * n; i++) { const a = i * PI / n - PI / 2, r = i % 2 ? R * k : R; g.lineTo(x + r * cos(a), y + r * sin(a)); } g.closePath(); };
const bg = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1300, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };
const burst = (g, x, y, R, k, u) => { if (k <= 0) return; g.save(); g.globalAlpha = cl(k); glow(g, x, y, R * 1.6, 'rgba(255,230,120,1)', 0.7 * k);
  g.fillStyle = INK; star(g, x, y, R * 1.08, 9, 0.46); g.fill(); g.fillStyle = '#FFE14A'; star(g, x, y, R, 9, 0.46); g.fill(); g.fillStyle = '#FF4A2A'; star(g, x, y, R * 0.55, 9, 0.46); g.fill(); g.fillStyle = '#FFFFFF'; star(g, x, y, R * 0.25, 9, 0.46); g.fill(); g.restore(); };

// ---- the crosswalk from above: he runs left -> right; on o.hit the burst at his back leg and he stops ----
export function crossBoard(g, u, o = {}) { const hit = o.hit ?? 1.5, top = o.top || '#3AA0E8', hair = o.hair || '#2A1A10', sk = o.skin || '#C98A5E';
  bg(g, '#5A66C8', '#2E3A90', 540, 900);
  g.fillStyle = '#F2D08A'; g.fillRect(0, 0, 1080, 380); g.fillRect(0, 1540, 1080, 380); g.fillStyle = INK; g.fillRect(0, 372, 1080, 14); g.fillRect(0, 1534, 1080, 14);   // sidewalks + curbs
  g.fillStyle = '#E8A83A'; g.fillRect(0, 386, 1080, 16); g.fillRect(0, 1518, 1080, 16);
  g.fillStyle = '#F6B83A'; for (let i = 0; i < 6; i++) g.fillRect(i * 200 + 30, 940, 110, 40);   // the road's middle dashes
  g.fillStyle = '#F4F4F6'; for (let i = 0; i < 7; i++) g.fillRect(-20, 430 + i * 150, 1120, 92);   // zebra stripes
  g.fillStyle = 'rgba(255,255,255,0.12)'; for (let i = 0; i < 7; i++) g.fillRect(-20, 430 + i * 150, 1120, 18);
  const run = u < hit, x = run ? 80 + (540 - 80) * (u / hit) ** 1.0 : 540, ph = u * 16, y = 975, S = 1.5;
  g.save(); g.translate(x, y); g.scale(S, S);
  g.fillStyle = 'rgba(0,0,0,0.25)'; ell(g, 6, 12, 74, 40); g.fill();
  const leg = (dy, ph2, c) => { const st = run ? 34 * sin(ph2) : 0, hurt = !run && c === 'b' ? 22 : 0; g.strokeStyle = INK; g.lineWidth = 36; g.lineCap = 'round'; g.beginPath(); g.moveTo(-12, dy); g.lineTo(-48 + st - hurt, dy + (c === 'b' ? 8 : -2)); g.stroke(); g.strokeStyle = '#2A3E7A'; g.lineWidth = 26; g.stroke(); g.fillStyle = '#F6F4EE'; rr(g, -70 + st - hurt, dy - 14 + (c === 'b' ? 8 : -2), 40, 26, 12); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); };
  leg(-24, ph, 'f'); leg(24, ph + PI, 'b');
  ell(g, 0, 0, 26, 72); g.fillStyle = INK; g.fill(); ell(g, 0, 0, 22, 67); g.fillStyle = top; g.fill();   // shoulders (a tee from above)
  [[-1], [1]].forEach(([s]) => { const sw = run ? 30 * sin(ph + (s > 0 ? 0 : PI)) : 4; g.strokeStyle = INK; g.lineWidth = 24; g.beginPath(); g.moveTo(0, s * 62); g.lineTo(sw + 20, s * 84); g.stroke(); g.strokeStyle = sk; g.lineWidth = 15; g.stroke(); });
  g.fillStyle = INK; ell(g, 14, 0, 36, 34); g.fill(); g.fillStyle = hair; ell(g, 14, 0, 32, 30); g.fill(); g.fillStyle = 'rgba(255,255,255,0.22)'; ell(g, 6, -10, 14, 8, 0.4); g.fill(); g.restore();
  if (u > hit) { const k = 1 - cl((u - hit) / 0.5); burst(g, x - 100, y + 36 * S, 150 + 40 * (1 - k), k, u); g.strokeStyle = `rgba(255,70,50,${0.9 * k})`; g.lineWidth = 10; for (let i = 0; i < 3; i++) { ell(g, x - 100, y + 54, 110 + 90 * (1 - k) + i * 34, 90 + 70 * (1 - k) + i * 30); g.stroke(); } }
  vig(g, 0.3, 520, 1300); grain(g, u); }

// ---- the heel cut-away: the cord from the calf muscle to the heel bone; at o.snap it snaps ----
export function legBoard(g, u, o = {}) { const sn = o.snap ?? 2.0, sk = o.skin || '#C98A5E', k = ss((u - sn) / 0.22), gap = 150 * k;
  bg(g, '#FFE08A', '#E8742A', 540, 700); g.fillStyle = '#FFB84A'; g.fillRect(0, 1500, 1080, 420); g.fillStyle = '#B8641E'; g.fillRect(0, 1496, 1080, 12);
  const leg = () => { g.beginPath(); g.moveTo(560, 120); g.lineTo(548, 900); g.quadraticCurveTo(552, 1180, 590, 1290); g.quadraticCurveTo(740, 1330, 900, 1400); g.quadraticCurveTo(1010, 1440, 1010, 1500); g.lineTo(300, 1500); g.quadraticCurveTo(262, 1440, 282, 1360); g.quadraticCurveTo(318, 1180, 336, 1020); g.quadraticCurveTo(190, 780, 240, 520); g.quadraticCurveTo(290, 260, 330, 120); g.closePath(); };
  g.lineJoin = 'round'; leg(); g.fillStyle = INK; g.lineWidth = 24; g.strokeStyle = INK; g.stroke(); g.fillStyle = sk; g.fill(); leg(); g.fillStyle = lin(g, 220, 0, 700, 0, [[0, 'rgba(255,235,210,0.18)'], [1, 'rgba(60,20,0,0.28)']]); g.fill();
  g.fillStyle = '#F2F2F4'; rr(g, 640, 1286, 420, 230, 30); g.fillStyle = INK; g.beginPath(); g.roundRect(246, 1486, 780, 24, 8); g.fill();   // the floor edge
  // the window into the leg
  g.save(); leg(); g.clip(); g.fillStyle = '#6A2230'; ell(g, 392, 1100, 330, 1000, 0.1); g.fill(); g.fillStyle = '#FF9A8A'; g.globalAlpha = 0.22; ell(g, 392, 1100, 300, 980, 0.1); g.fill(); g.globalAlpha = 1;
  const mus = lin(g, 200, 300, 520, 900, [[0, '#E0584A'], [1, '#9A2A3A']]); g.fillStyle = mus; g.beginPath(); g.moveTo(262, 330); g.quadraticCurveTo(200, 560, 280, 800); g.quadraticCurveTo(340, 900, 370, 960); g.lineTo(470, 960); g.quadraticCurveTo(520, 700, 500, 330); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(255,200,190,0.5)'; g.lineWidth = 6; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(290 + i * 34, 360); g.quadraticCurveTo(260 + i * 40, 620, 330 + i * 24, 940); g.stroke(); }
  const cx = 420, cw = 62, top = 940, bot = 1380, pul = 0.5 + 0.5 * sin(u * 8);
  const cord = (y0, y1, wid) => { g.beginPath(); g.moveTo(cx - wid, y0); g.lineTo(cx - wid * 0.7, y1); g.lineTo(cx + wid * 0.7, y1); g.lineTo(cx + wid, y0); g.closePath(); g.fillStyle = INK; g.fill(); };
  g.fillStyle = '#EDE6C8'; g.strokeStyle = INK; g.lineWidth = 8;   // the heel bone
  ell(g, 392, 1420, 128, 84, 0.2); g.fillStyle = INK; g.fill(); ell(g, 392, 1420, 118, 74, 0.2); g.fillStyle = '#F6F0D6'; g.fill();
  const cut = (y0, y1, wid, col) => { const gr = lin(g, cx - wid, 0, cx + wid, 0, [[0, shade(col, -0.2)], [0.5, col], [1, shade(col, -0.25)]]); g.beginPath(); g.moveTo(cx - wid - 8, y0); g.lineTo(cx - wid * 0.7 - 8, y1); g.lineTo(cx + wid * 0.7 + 8, y1); g.lineTo(cx + wid + 8, y0); g.closePath(); g.fillStyle = INK; g.fill();
    g.beginPath(); g.moveTo(cx - wid, y0); g.lineTo(cx - wid * 0.7, y1); g.lineTo(cx + wid * 0.7, y1); g.lineTo(cx + wid, y0); g.closePath(); g.fillStyle = gr; g.fill(); };
  const mid = 1150, yT = mid - gap * 0.5 - 30 * k, yB = mid + gap * 0.5;
  if (k < 0.02) { cut(top, bot - 40, cw, '#F4E8B8'); glow(g, cx, 1150, 150, 'rgba(255,255,200,1)', 0.3 + 0.2 * pul); }
  else { cut(top, yT, cw * 0.8, '#F4E8B8'); cut(yB, bot - 40, cw * 0.8, '#F4E8B8');
    g.strokeStyle = INK; g.lineWidth = 12; g.lineCap = 'round'; g.fillStyle = '#F4E8B8'; for (const [yy, dir] of [[yT, -1], [yB, 1]]) { g.beginPath(); g.moveTo(cx - 52, yy); for (let i = 0; i < 6; i++) g.lineTo(cx - 52 + i * 21 + (i % 2 ? 0 : 0), yy + dir * (i % 2 ? 24 : -4)); g.stroke(); }
    g.beginPath(); g.moveTo(cx, yT); g.bezierCurveTo(cx - 70, yT - 80, cx + 60, yT - 140, cx - 10, yT - 190); g.lineWidth = 34; g.strokeStyle = INK; g.stroke(); g.lineWidth = 20; g.strokeStyle = '#F4E8B8'; g.stroke(); }
  g.restore();
  if (u >= sn) { const kk = 1 - cl((u - sn) / 0.5); burst(g, 420, 1150, 150 + 40 * (1 - kk), kk, u); }
  g.strokeStyle = INK; g.lineWidth = 10; leg(); g.stroke();
  vig(g, 0.3, 520, 1300); grain(g, u); }

// ---- the exam-table squeeze: a blue-gloved hand on the calf; his foot stays limp; the healthy-foot ghost flexes ----
export function squeezeBoard(g, u, o = {}) { const sq = o.sq ?? 0.25, sk = o.skin || '#C98A5E', k = ss((u - sq) / 0.25), pr = k * (0.5 + 0.5 * sin(u * 9)) * 0.4 + k * 0.6;
  bg(g, '#BFEFF4', '#4AA6C8', 540, 800); g.fillStyle = '#6A4AC8'; g.fillRect(0, 1300, 1080, 620); g.fillStyle = '#F6F2E8'; rr(g, -40, 1140, 1160, 220, 30); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();   // the table paper
  g.fillStyle = '#F6F2E8'; g.fillRect(-40, 1150, 1160, 200); g.strokeStyle = 'rgba(0,0,0,0.12)'; g.lineWidth = 3; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(-40 + i * 140, 1150); g.lineTo(-40 + i * 140, 1350); g.stroke(); }
  const leg = (dy = 0) => { g.beginPath(); g.moveTo(-60, 980 + dy); g.quadraticCurveTo(200, 860 + dy, 470, 940 + dy - 30 * pr); g.quadraticCurveTo(620, 1000 + dy, 700, 1060 + dy); g.lineTo(700, 1130 + dy); g.quadraticCurveTo(560, 1160 + dy, 440, 1148 + dy + 24 * pr); g.quadraticCurveTo(200, 1170 + dy, -60, 1150 + dy); g.closePath(); };
  leg(); g.lineJoin = 'round'; g.fillStyle = INK; g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); g.fillStyle = sk; g.fill(); leg(); g.fillStyle = lin(g, 0, 880, 0, 1170, [[0, 'rgba(255,235,210,0.28)'], [1, 'rgba(60,20,0,0.3)']]); g.fill();
  // the foot: limp, toes pointing down-right (it does not move)
  const fo = () => { g.beginPath(); g.moveTo(680, 1050); g.quadraticCurveTo(790, 1050, 870, 1110); g.quadraticCurveTo(960, 1170, 930, 1230); g.quadraticCurveTo(870, 1250, 800, 1200); g.quadraticCurveTo(730, 1170, 680, 1136); g.closePath(); };
  fo(); g.fillStyle = INK; g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); g.fillStyle = sk; g.fill(); g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 5; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(900 - i * 20, 1196 + i * 8); g.lineTo(930 - i * 16, 1222 - i * 4); g.stroke(); }
  // the ghost: how a healthy foot flexes (dashed, green) while the real one stays put
  const fl = u > sq + 0.1 ? 0.5 + 0.5 * sin((u - sq) * 6) : 0; g.save(); g.translate(700, 1090); g.rotate(-0.8 * fl); g.translate(-700, -1090); g.setLineDash([22, 16]); g.strokeStyle = '#2AE070'; g.lineWidth = 12; g.globalAlpha = 0.9 * k; fo(); g.stroke(); g.restore();
  const kx = ss((u - (sq + 1.0)) / 0.15); if (kx > 0) { glow(g, 900, 1090, 260 * kx, 'rgba(255,60,40,1)', 0.5 * kx); g.strokeStyle = '#FF3A2A'; g.lineWidth = 14 + 14 * kx; g.lineCap = 'round'; g.beginPath(); g.moveTo(860, 1050); g.lineTo(940, 1130); g.moveTo(940, 1050); g.lineTo(860, 1130); g.stroke(); }
  // the gloved hand squeezing from above
  const hx = 280, hy = 780 + 70 * k, GL = '#3AA0F2', GD = '#1E6AC0';
  g.save(); g.translate(hx, hy); g.lineJoin = 'round'; g.lineCap = 'round';
  g.strokeStyle = INK; g.lineWidth = 78; g.beginPath(); g.moveTo(-30, -500); g.lineTo(-10, -120); g.stroke(); g.strokeStyle = '#F6F4EE'; g.lineWidth = 60; g.stroke();   // the sleeve
  rr(g, -90, -150, 200, 180, 60); g.fillStyle = INK; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); rr(g, -82, -142, 184, 164, 54); g.fillStyle = GL; g.fill();
  for (let i = 0; i < 4; i++) { const fx = -70 + i * 48, ln = 150 - abs(i - 1.5) * 12 + 14 * pr; g.strokeStyle = INK; g.lineWidth = 50; g.beginPath(); g.moveTo(fx, 6); g.lineTo(fx + 18 * pr, 6 + ln); g.stroke(); g.strokeStyle = GL; g.lineWidth = 36; g.stroke(); g.strokeStyle = GD; g.lineWidth = 4; g.beginPath(); g.moveTo(fx + 16, 20); g.lineTo(fx + 30 * pr, 6 + ln - 12); g.stroke(); }
  g.restore();
  if (k > 0.2) { g.strokeStyle = `rgba(255,255,255,${0.9 * k})`; g.lineWidth = 8; g.lineCap = 'round'; for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(hx + sx * 190, hy + 130); g.lineTo(hx + sx * 250, hy + 110 + 30 * pr); g.stroke(); } }
  vig(g, 0.3, 520, 1300); grain(g, u); }

// ---- the locker + the timetable: the first period is a big "?" ----
export function scheduleBoard(g, u, o = {}) { bg(g, '#FFE27A', '#F2A02A', 540, 700);
  for (let i = 0; i < 4; i++) { g.fillStyle = INK; rr(g, i * 290 - 30, 80, 280, 1760, 18); g.fill(); g.fillStyle = ['#2E9E8A', '#2F6FD8', '#E8484A', '#7A4AC8'][i]; rr(g, i * 290 - 20, 92, 260, 1736, 14); g.fill(); g.fillStyle = 'rgba(255,255,255,0.14)'; g.fillRect(i * 290 - 20, 92, 40, 1736);
    g.fillStyle = 'rgba(0,0,0,0.3)'; for (let j = 0; j < 4; j++) g.fillRect(i * 290 + 60 + j * 36, 200, 20, 100); }
  const w = ss(u / 0.35), y0 = lerp(1900, 330, w) + 4 * sin(u * 2);
  g.save(); g.translate(540, y0); g.rotate(-0.03); g.fillStyle = 'rgba(0,0,0,0.3)'; rr(g, -440, 30, 900, 1200, 26); g.fill(); g.fillStyle = INK; rr(g, -450, 0, 900, 1200, 26); g.fill(); g.fillStyle = '#FFFDF2'; rr(g, -438, 12, 876, 1176, 20); g.fill();
  g.fillStyle = '#2F6FD8'; rr(g, -438, 12, 876, 120, 20); g.fill(); g.fillStyle = '#FFFFFF'; for (let i = 0; i < 5; i++) { ell(g, -300 + i * 150, 72, 28, 28); g.fill(); }
  const rows = ['#E8484A', '#2E9E8A', '#F2B233', '#7A4AC8', '#3AA0E8'], pk = 0.5 + 0.5 * sin(u * 7);
  for (let i = 0; i < 5; i++) { const y = 170 + i * 200; g.fillStyle = i === 0 ? '#FFD84A' : '#F0EBDC'; rr(g, -410, y, 820, 170, 20); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
    g.fillStyle = INK; ell(g, -330, y + 85, 58, 58); g.fill(); g.fillStyle = rows[i]; ell(g, -330, y + 85, 52, 52); g.fill(); g.fillStyle = '#FFF'; g.font = '900 56px Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(i + 1), -330, y + 89);
    g.fillStyle = 'rgba(30,20,60,0.2)'; rr(g, -240, y + 60, 360 - i * 30, 24, 12); g.fill(); rr(g, -240, y + 100, 240 - i * 20, 18, 9); g.fill();
    if (i === 0) { g.fillStyle = INK; g.font = `900 ${150 + 14 * pk}px Arial, sans-serif`; g.fillText('?', 250, y + 92); g.fillStyle = '#FF3A2A'; g.fillText('?', 246, y + 88); } }
  g.restore(); vig(g, 0.3, 520, 1300); grain(g, u); }

// ---- props in plate px ----
// the pedestrian signal box (the walking-person / orange-hand signal) centred at (x, y), height h; blink = the orange hand lights on a 0.4 s on/off
export function signalBox(g, x, y, h, t, blink = 1) { const w = h * 0.78, on = blink ? (Math.floor(t * 4) % 2 === 0) : 1;
  g.save(); g.translate(x, y); g.lineJoin = 'round'; g.fillStyle = INK; rr(g, -w / 2 - 7, -h / 2 - 7, w + 14, h + 14, h * 0.1); g.fill(); g.fillStyle = '#2A2E48'; rr(g, -w / 2, -h / 2, w, h, h * 0.08); g.fill();
  g.fillStyle = on ? '#FF8A1E' : '#5A3A1E'; if (on) glow(g, 0, 0, h * 0.8, 'rgba(255,140,30,1)', 0.7);
  const s = h * 0.011; g.translate(0, 0); g.scale(s, s); g.fillStyle = on ? '#FFA02E' : '#5A3A1E'; rr(g, -26, -4, 52, 44, 10); g.fill(); [[-27, -34], [-10, -42], [7, -42], [24, -34]].forEach(([fx, fy], i) => { rr(g, fx - 6, fy, 12, 42, 6); g.fill(); }); rr(g, -38, -8, 14, 30, 7); g.fill(); g.restore(); }
// a walking boot (a light-blue shell, straps), the sole bottom-centre at (x, y), toe right, height ~ 150 s
export function boot(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = 'round';
  g.beginPath(); g.moveTo(-60, -4); g.lineTo(-64, -150); g.quadraticCurveTo(-60, -168, -36, -166); g.lineTo(26, -152); g.quadraticCurveTo(60, -120, 96, -60); g.quadraticCurveTo(130, -34, 124, -4); g.closePath(); g.fillStyle = INK; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(-54, -10); g.lineTo(-58, -148); g.quadraticCurveTo(-54, -160, -36, -158); g.lineTo(24, -144); g.quadraticCurveTo(52, -116, 88, -58); g.quadraticCurveTo(118, -36, 114, -10); g.closePath(); g.fillStyle = lin(g, 0, -160, 0, 0, [[0, '#6AC8FF'], [1, '#2F8AE0']]); g.fill();
  g.fillStyle = '#FFFFFF'; for (let i = 0; i < 3; i++) { rr(g, -62, -130 + i * 38, 82, 18, 8); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }
  g.fillStyle = INK; rr(g, -70, -14, 208, 20, 8); g.fill(); g.fillStyle = '#F6F4EE'; rr(g, -66, -12, 200, 14, 6); g.fill(); g.restore(); }
// a pair of crutches leaning to the right (top at (x, y), foot on the floor at y + len), len ~ 560 s, the armpit pads at the top
export function crutches(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.lineCap = 'round';
  for (const [dx, a, col] of [[0, 0.1, '#E8A83A'], [46, 0.19, '#F2C25A']]) { g.save(); g.translate(dx, 0); g.rotate(a); g.strokeStyle = INK; g.lineWidth = 26; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 560); g.stroke(); g.strokeStyle = col; g.lineWidth = 15; g.stroke();
    g.strokeStyle = INK; g.lineWidth = 30; g.beginPath(); g.moveTo(-46, 0); g.lineTo(46, 0); g.stroke(); g.strokeStyle = '#7A4AC8'; g.lineWidth = 20; g.stroke();
    g.strokeStyle = INK; g.lineWidth = 22; g.beginPath(); g.moveTo(-26, 250); g.lineTo(26, 250); g.stroke(); g.strokeStyle = '#2E2E36'; g.lineWidth = 12; g.stroke(); g.restore(); }
  g.restore(); }

// W6d: ONE crutch from the pad (x0, y0) to the rubber tip (x1, y1) (plate px), w = shaft width; the hand grip sits at k along the shaft (0.42). Used held (pad in the armpit, shaft through the hand) or leaning on the couch arm.
export function crutchLine(g, x0, y0, x1, y1, w, col = '#E8A83A', k = 0.42) { const L = hypot(x1 - x0, y1 - y0) || 1, ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy, ny = ux; g.save(); g.lineCap = 'round';
  g.strokeStyle = INK; g.lineWidth = w * 1.5; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = col; g.lineWidth = w; g.stroke();
  const gx = x0 + (x1 - x0) * k, gy = y0 + (y1 - y0) * k; g.strokeStyle = INK; g.lineWidth = w * 1.55; g.beginPath(); g.moveTo(gx - nx * w * 1.5, gy - ny * w * 1.5); g.lineTo(gx + nx * w * 1.5, gy + ny * w * 1.5); g.stroke(); g.strokeStyle = '#2E2E36'; g.lineWidth = w * 0.95; g.stroke();
  g.strokeStyle = INK; g.lineWidth = w * 1.9; g.beginPath(); g.moveTo(x0 - nx * w * 2.2, y0 - ny * w * 2.2); g.lineTo(x0 + nx * w * 2.2, y0 + ny * w * 2.2); g.stroke(); g.strokeStyle = '#7A4AC8'; g.lineWidth = w * 1.3; g.stroke();
  g.strokeStyle = INK; g.lineWidth = w * 1.7; g.beginPath(); g.moveTo(x1 - ux * w * 0.2, y1 - uy * w * 0.2); g.lineTo(x1, y1); g.stroke(); g.restore(); }
// the plate's own signal blinks: a pulsing orange glow at (x, y) on a 0.4 s on/off (u = s since the insert started)
export function blinkGlow(g, x, y, u) { const on = Math.floor(u * 2.5) % 2 === 0; glow(g, x, y, 190, 'rgba(255,150,30,1)', on ? 0.85 : 0.12); }
// a big ringing alarm clock (red, two bells, the hands at 8:00 = late) centred at (x, y), s = 1 -> ~460 px wide; u = s since the shot started (it shakes)
export function alarmClock(g, x, y, s, u) { const sh = 9 * sin(u * 60) * min(1, u * 4 + 0.3); g.save(); g.translate(x + sh, y); g.scale(s, s); g.lineJoin = 'round'; g.lineCap = 'round';
  g.fillStyle = 'rgba(0,0,0,0.25)'; ell(g, 6, 250, 200, 34); g.fill();
  for (const sx of [-1, 1]) { g.save(); g.translate(sx * 150, -190); g.rotate(sx * 0.6); g.fillStyle = INK; ell(g, 0, 0, 92, 64); g.fill(); g.fillStyle = '#FFD84A'; ell(g, 0, 0, 82, 54); g.fill(); g.fillStyle = 'rgba(255,255,255,0.5)'; ell(g, -20, -18, 34, 14); g.fill(); g.restore(); }
  g.strokeStyle = INK; g.lineWidth = 34; g.beginPath(); g.moveTo(-120, 230); g.lineTo(-170, 290); g.moveTo(120, 230); g.lineTo(170, 290); g.stroke();
  ell(g, 0, 0, 236, 236); g.fillStyle = INK; g.fill(); ell(g, 0, 0, 222, 222); g.fillStyle = '#E8283A'; g.fill(); ell(g, 0, 0, 176, 176); g.fillStyle = INK; g.fill(); ell(g, 0, 0, 168, 168); g.fillStyle = '#FFFDF2'; g.fill();
  g.fillStyle = INK; for (let i = 0; i < 12; i++) { const a = i * PI / 6; ell(g, 138 * sin(a), -138 * cos(a), 7, 7); g.fill(); }
  g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -120); g.stroke(); g.lineWidth = 22; g.beginPath(); g.moveTo(0, 0); g.lineTo(-96, 28 - 28); g.stroke();   // minute at 12, hour at 8-ish
  g.fillStyle = INK; ell(g, 0, 0, 16, 16); g.fill();
  g.strokeStyle = '#FF3A2A'; g.lineWidth = 12; for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { const a = -0.9 + i * 0.5; g.beginPath(); g.moveTo(sx * (260 + 20 * i) , -60 - 70 * i + 120); g.lineTo(sx * (320 + 20 * i), -100 - 80 * i + 120); g.stroke(); }
  g.restore(); }
