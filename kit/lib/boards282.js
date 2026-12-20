// kit/lib/boards282.js (W6g 12-20): s282 "What If You Brushed Your Tongue Too Far" boards + hand props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s282-brushed-tongue-toothbrush\facts.md): a long object swallowed past the stomach can be too long to pass; doctors take it out through the mouth with a scope. No text.
//   throatBoard  side cut-away: the brush slides down the food pipe (o.slide = s when it starts) into the stomach and lies there
//   scanBoard    the scan: ribs, spine, a glowing stomach with a toothbrush shape inside, a scan line sweeping (o.reveal = s the brush shows)
//   scopeBoard   side cut-away again: a thin scope with a claw goes down (o.grab), grips the brush, pulls it up and out of the mouth (o.pull)
import { INK, cl, ss, lerp, grain, vig, rad, lin, shade } from './boards.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI, hypot, atan2 } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const bg = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1300, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };

// ---------- hand props (real size; the pose kit holds them) ----------
addProp('brush282', 7, 'h', { rot: -PI / 2, use: [0, -13], band: 1.6, draw(g) {
  g.lineJoin = 'round'; g.lineCap = 'round'; g.fillStyle = '#3AA0E8'; g.beginPath(); g.roundRect(-1.0, -8.5, 2.0, 14.5, 0.9); g.fill(); g.lineWidth = 0.5; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#F6F8FC'; g.beginPath(); g.roundRect(-1.9, -13, 3.8, 5.5, 0.8); g.fill(); g.stroke();
  g.fillStyle = '#E8F0FF'; for (let i = 0; i < 4; i++) g.fillRect(-1.5 + i * 0.95, -14.6, 0.55, 2); g.fillStyle = '#FFFFFF'; g.fillRect(-0.4, 1, 0.8, 4); } });
addProp('tube282', 5.2, 'h', { rot: -PI / 2, use: [0, 0], band: 2.4, draw(g) {
  g.lineJoin = 'round'; g.fillStyle = '#F4F6FA'; g.beginPath(); g.moveTo(-2.4, -8); g.lineTo(2.4, -8); g.lineTo(2.9, 7.5); g.lineTo(-2.9, 7.5); g.closePath(); g.fill(); g.lineWidth = 0.55; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#2E86E8'; g.fillRect(-2.7, -2, 5.4, 5); g.fillStyle = '#F2F6FF'; g.beginPath(); g.roundRect(-1.6, -11, 3.2, 3, 0.5); g.fill(); g.stroke();
  g.fillStyle = '#E8302A'; g.fillRect(-0.3, 4, 0.7, 2.4); g.fillStyle = INK; g.fillRect(-1.1, 5.6, 2.2, 0.5); } });
addProp('tablet282', 9, 'h', { rot: -PI / 2, use: [0, 0], band: 6, draw(g) {
  g.fillStyle = '#1A1E2A'; g.beginPath(); g.roundRect(-6.2, -9, 12.4, 18, 1.1); g.fill(); g.lineWidth = 0.6; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#0E2A44'; g.beginPath(); g.roundRect(-5.3, -8.1, 10.6, 16.2, 0.6); g.fill();
  g.strokeStyle = '#9CD8FF'; g.lineWidth = 0.35; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-3.2, -5.6 + i * 1.5); g.quadraticCurveTo(0, -6.4 + i * 1.5, 3.2, -5.6 + i * 1.5); g.stroke(); }
  g.strokeStyle = '#E8F6FF'; g.lineWidth = 0.5; g.beginPath(); g.moveTo(0, -6.4); g.lineTo(0, 1.8); g.stroke();
  g.fillStyle = '#F6F8FC'; g.beginPath(); g.roundRect(-0.9, 1.9, 1.8, 4.6, 0.6); g.fill(); g.fillStyle = '#3AA0E8'; g.fillRect(-0.45, 1.9, 0.9, 3.2); } });
addProp('bagbrush282', 11.4, 'h', { rot: -PI / 2, use: [0, 0], band: 3.5, draw(g) {
  g.lineJoin = 'round'; g.fillStyle = 'rgba(232,244,255,0.78)'; g.beginPath(); g.roundRect(-3.2, -9.5, 6.4, 19, 0.8); g.fill(); g.lineWidth = 0.5; g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(1.2, -8.5, 0.8, 13);
  g.save(); g.rotate(0.12); g.fillStyle = '#3AA0E8'; g.beginPath(); g.roundRect(-0.9, -6, 1.8, 14, 0.8); g.fill(); g.stroke();
  g.fillStyle = '#F6F8FC'; g.beginPath(); g.roundRect(-1.7, -9, 3.4, 4, 0.7); g.fill(); g.stroke(); g.restore();
  g.fillStyle = '#E8302A'; g.fillRect(-3.3, -9.9, 6.6, 1.3); } });

// ---------- shared: the side-view body (head + neck + torso), the food pipe path, the stomach ----------
const LIEX = 840, LIEY = 1400, LIEA = -0.1;
const PIPE = [[372, 600], [470, 628], [560, 700], [592, 860], [600, 1040], [618, 1190], [668, 1318]];
const pipeAt = (s) => { const n = PIPE.length - 1, f = cl(s) * n, i = min(n - 1, Math.floor(f)), k = f - i, a = PIPE[i], b = PIPE[i + 1]; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), atan2(b[1] - a[1], b[0] - a[0])]; };
function body(g, u, o = {}) {
  const sk = o.skin || '#C98A5E', hair = o.hair || '#2A1A10';
  g.fillStyle = INK; ell(g, 540, 1290, 330, 560); g.fill();   // torso (dark outline first)
  g.fillStyle = o.top || '#F2B233'; ell(g, 540, 1290, 318, 548); g.fill(); g.fillStyle = 'rgba(0,0,0,0.12)'; ell(g, 640, 1330, 220, 500); g.fill();
  g.fillStyle = INK; rr(g, 440, 700, 230, 360, 60); g.fill(); g.fillStyle = shade(sk, -0.05); rr(g, 450, 700, 210, 360, 54); g.fill();
  g.fillStyle = INK; ell(g, 520, 470, 250, 270); g.fill(); g.fillStyle = sk; ell(g, 520, 470, 240, 260); g.fill();   // head
  g.fillStyle = INK; ell(g, 284, 512, 30, 36); g.fill(); g.fillStyle = sk; ell(g, 288, 512, 24, 30); g.fill(); g.fillStyle = INK; ell(g, 624, 500, 36, 50); g.fill(); g.fillStyle = shade(sk, -0.1); ell(g, 624, 500, 28, 42); g.fill();   // nose + ear
  g.fillStyle = hair; g.beginPath(); g.ellipse(560, 330, 230, 150, 0, PI, 2 * PI); g.fill(); g.fillStyle = INK; ell(g, 370, 500, 8, 8); g.fill();
  g.fillStyle = INK; ell(g, 392, 392, 14, 18); g.fill(); g.fillStyle = '#FFF'; ell(g, 388, 388, 5, 6); g.fill();   // eye
  g.strokeStyle = INK; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(350, 560); g.quadraticCurveTo(372, 574, 396, 562); g.stroke();   // lips
  // the inside: mouth gap, the pipe, the stomach (cut-away window in a darker pink)
  g.fillStyle = '#7A1E3A'; g.beginPath(); g.moveTo(PIPE[0][0] - 8, PIPE[0][1] - 26); PIPE.forEach(([x, y]) => g.lineTo(x - 40, y - 8)); g.lineTo(PIPE[6][0] - 20, PIPE[6][1] + 30); PIPE.slice().reverse().forEach(([x, y]) => g.lineTo(x + 40, y + 12)); g.closePath(); g.fillStyle = '#B83A5A'; g.fill();
  g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#8E2446'; g.beginPath(); g.moveTo(PIPE[0][0], PIPE[0][1]); PIPE.forEach(([x, y]) => g.lineTo(x, y)); g.lineTo(PIPE[6][0], PIPE[6][1] + 8); PIPE.slice().reverse().forEach(([x, y]) => g.lineTo(x + 14, y + 6)); g.closePath(); g.fill();
  g.fillStyle = INK; ell(g, 700, 1420, 175, 128, -0.4); g.fill(); g.fillStyle = '#D0507A'; ell(g, 700, 1420, 165, 118, -0.4); g.fill(); g.fillStyle = '#9A2C54'; ell(g, 714, 1440, 120, 76, -0.4); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.18)'; ell(g, 650, 1380, 60, 22, -0.5); g.fill();
}
// the brush (bristle end at (x,y), the handle trailing back along -dir)
function brush(g, x, y, ang, len = 250, w = 36) {
  g.save(); g.translate(x, y); g.rotate(ang); g.lineJoin = 'round'; g.lineCap = 'round';
  g.fillStyle = INK; rr(g, -len - 6, -w * 0.3 - 4, len - w * 1.6 + 8, w * 0.6 + 8, w * 0.35); g.fill(); g.fillStyle = '#3AA0E8'; rr(g, -len, -w * 0.3, len - w * 1.6, w * 0.6, w * 0.3); g.fill();
  g.fillStyle = INK; rr(g, -w * 1.7 - 4, -w * 0.62 - 4, w * 1.7 + 8, w * 1.24 + 8, w * 0.3); g.fill(); g.fillStyle = '#F6F8FC'; rr(g, -w * 1.7, -w * 0.62, w * 1.7, w * 1.24, w * 0.28); g.fill();
  g.fillStyle = '#E8F0FF'; for (let i = 0; i < 5; i++) rr(g, -w * 0.5 + 2, -w * 0.58 + i * w * 0.25, w * 0.5, w * 0.14, 4), g.fill();
  g.fillStyle = 'rgba(255,255,255,0.7)'; rr(g, -len + 20, -w * 0.2, len * 0.45, 6, 3); g.fill(); g.restore();
}

export function throatBoard(g, u, o = {}) { const sl = o.slide ?? 0.9, k = ss((u - sl) / 1.1), gag = o.gag ?? 0.1;
  bg(g, '#6AD0C8', '#1E6E96', 540, 800);
  g.save(); g.translate(0, 18 * sin(u * 1.3)); body(g, u, o);
  // the brush: before k it pokes out of the mouth, then it slides along the pipe and lies in the stomach
  { const s0 = lerp(0.07, 0.98, k), P = pipeAt(s0), m = ss((k - 0.86) / 0.14), shake = u < sl + 0.1 && u > gag ? 6 * sin(u * 40) : 0;
    brush(g, lerp(P[0], LIEX, m) + shake, lerp(P[1], LIEY, m), lerp(P[2], LIEA, m), 240); }
  g.restore();
  // a squeeze ring pulse on the pipe as it goes down
  if (k > 0 && k < 1) { const P = pipeAt(lerp(0.07, 0.98, k)); g.strokeStyle = 'rgba(255,230,160,0.7)'; g.lineWidth = 8; ell(g, P[0] + 6, P[1] + 40, 34, 14, 0.2); g.stroke(); }
  vig(g, 0.32, 520, 1300); grain(g, u); }

export function scanBoard(g, u, o = {}) { const rv = o.reveal ?? 1.2, k = ss((u - rv) / 0.5), sw = ((u * 0.55) % 1);
  bg(g, '#1E4F7A', '#07182E', 540, 900);
  g.save(); g.translate(540, 980);
  g.fillStyle = 'rgba(120,200,255,0.12)'; ell(g, 0, 40, 330, 640); g.fill(); g.strokeStyle = 'rgba(160,220,255,0.55)'; g.lineWidth = 6; g.stroke();
  g.strokeStyle = 'rgba(200,236,255,0.8)'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, -520); g.lineTo(0, 480); g.stroke();   // spine
  for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { g.strokeStyle = 'rgba(190,230,255,0.6)'; g.lineWidth = 12; g.beginPath(); g.moveTo(s * 14, -420 + i * 60); g.quadraticCurveTo(s * 230, -400 + i * 62, s * (270 - i * 10), -250 + i * 55); g.stroke(); }
  g.fillStyle = 'rgba(60,140,220,0.35)'; ell(g, 120, 160, 120, 150, 0.3); g.fill(); g.strokeStyle = 'rgba(190,236,255,0.85)'; g.lineWidth = 8; g.stroke();   // the stomach
  g.globalAlpha = 0.25 + 0.75 * k; g.save(); g.translate(120, 170); g.rotate(-0.5); brush(g, 105, 0, 0, 210, 30); g.restore(); g.globalAlpha = 1;
  g.restore();
  if (k > 0) { g.strokeStyle = `rgba(255,255,255,${0.85 * k})`; g.lineWidth = 10; ell(g, 660, 1130, 190 + 26 * sin(u * 5), 180 + 26 * sin(u * 5)); g.stroke(); }
  g.fillStyle = 'rgba(120,255,200,0.22)'; g.fillRect(0, 160 + sw * 1500, 1080, 26); g.fillStyle = 'rgba(160,255,220,0.5)'; g.fillRect(0, 168 + sw * 1500, 1080, 6);
  vig(g, 0.35, 520, 1300); grain(g, u); }

export function scopeBoard(g, u, o = {}) { const gb = o.grab ?? 0.9, pl = o.pull ?? 1.6, kd = ss(u / max(0.3, gb - 0.3)), kg = ss((u - gb + 0.3) / 0.3), kp = ss((u - pl) / 1.1), m = ss(kp / 0.25), s2 = lerp(0.98, 0.0, ss((kp - 0.2) / 0.8));
  bg(g, '#8A6AD8', '#3A2468', 540, 800);
  g.save(); g.translate(0, 12 * sin(u * 1.1)); body(g, u, o);
  // the brush: lies in the stomach, then (claw on the handle) rides up the pipe handle-first and out of the mouth
  const Bp = pipeAt(min(1, s2 + 0.2)), bx = lerp(LIEX, Bp[0], m), by = lerp(LIEY, Bp[1], m), ba = lerp(LIEA, Bp[2], m), L = 240;
  const hx = bx - L * cos(ba), hy = by - L * sin(ba);
  brush(g, bx, by, ba, L);
  // the scope cable: from the mouth along the pipe to the claw (the claw sits on the handle end)
  const E = pipeAt(0.96), cl0 = [lerp(PIPE[0][0], E[0], 0), lerp(PIPE[0][1], E[1], 0)], sc = kp > 0 ? 1 : kd, cx = kp > 0 || kg > 0 ? lerp(E[0], hx, kp > 0 ? 1 : kg) : null, cy = cx === null ? null : lerp(E[1], hy, kp > 0 ? 1 : kg);
  g.strokeStyle = INK; g.lineWidth = 22; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(150, 560); g.lineTo(PIPE[0][0], PIPE[0][1]);
  const smax = kp > 0 ? min(0.96, max(0, s2 + 0.0)) : 0.96 * kd; for (let i = 1; i <= 40; i++) { const P = pipeAt(i / 40 * smax); g.lineTo(P[0], P[1]); }
  let tx, ty; if (kp > 0 && m > 0.95 && s2 < 0.9) { const P = pipeAt(smax); tx = P[0]; ty = P[1]; } else if (kp > 0 || kg > 0) { g.lineTo(E[0], E[1]); g.lineTo(cx, cy); tx = cx; ty = cy; } else { const P = pipeAt(smax); tx = P[0]; ty = P[1]; }
  g.stroke(); g.strokeStyle = '#C9CED6'; g.lineWidth = 11; g.stroke();
  const grip = ss((u - gb) / 0.3); g.save(); g.translate(tx, ty); g.rotate(ba); g.strokeStyle = INK; g.lineWidth = 7; g.fillStyle = '#E8E8F0'; rr(g, -26, -15, 30, 30, 8); g.fill(); g.stroke();
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(2, s * 7); g.lineTo(34, s * (24 - 20 * grip)); g.stroke(); } g.restore();
  g.restore();
  vig(g, 0.32, 520, 1300); grain(g, u); }

// the punchline sticker: the sealed bag with the toothbrush in it (pops in at k 0..1), centre (cx, cy), width W
export function bagCard(g, cx, cy, W, k) { if (k <= 0) return; const H = W * 1.15;
  g.save(); g.translate(cx, cy); g.rotate(-0.05); g.scale(k, k);
  g.fillStyle = 'rgba(0,0,0,0.3)'; rr(g, -W / 2 + 6, -H / 2 + 9, W, H, 20); g.fill(); g.fillStyle = INK; rr(g, -W / 2 - 6, -H / 2 - 6, W + 12, H + 12, 24); g.fill(); g.fillStyle = '#FFF3B8'; rr(g, -W / 2, -H / 2, W, H, 18); g.fill();
  g.fillStyle = 'rgba(210,235,255,0.9)'; rr(g, -W * 0.3, -H * 0.38, W * 0.6, H * 0.76, 10); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#E8302A'; g.fillRect(-W * 0.3, -H * 0.4, W * 0.6, H * 0.07);
  g.save(); g.rotate(0.12); const s = W / 330; g.scale(s, s); g.translate(0, 20); g.fillStyle = INK; rr(g, -18, -130, 36, 300, 16); g.fill(); g.fillStyle = '#3AA0E8'; rr(g, -13, -125, 26, 290, 12); g.fill();
  g.fillStyle = INK; rr(g, -34, -190, 68, 90, 14); g.fill(); g.fillStyle = '#F6F8FC'; rr(g, -29, -185, 58, 80, 10); g.fill(); g.fillStyle = '#C8D8F0'; for (let i = 0; i < 5; i++) g.fillRect(-24 + i * 11, -182, 6, 22); g.restore();
  g.restore(); }

// the mouth, front view: a big open mouth, the brush scrubs the tongue then pushes to the very back (o.push = s it starts); a little gag shake at the end
export function mouthBoard(g, u, o = {}) { const ps = o.push ?? 0.7, k = ss((u - ps) / 0.9), sc = sin(u * 9) * 22 * (1 - k) * (u < ps ? 1 : 0), shake = k > 0.95 ? 7 * sin(u * 45) : 0, sk = o.skin || '#C98A5E';
  bg(g, '#FF9A7A', '#B8325A', 540, 900); g.save(); g.translate(shake, 0);
  g.fillStyle = INK; ell(g, 540, 940, 420, 620); g.fill(); g.fillStyle = '#5A0E24'; ell(g, 540, 940, 396, 596); g.fill();   // the open mouth
  g.fillStyle = '#2A0612'; ell(g, 540, 700, 190, 170); g.fill(); g.fillStyle = '#E8788A'; ell(g, 540, 800, 40, 90); g.fill(); g.fillStyle = INK; g.lineWidth = 5; g.strokeStyle = INK; ell(g, 540, 800, 40, 90); g.stroke();   // the back of the throat + the uvula
  g.fillStyle = '#F6F2EA'; for (let i = 0; i < 6; i++) { rr(g, 190 + i * 112, 410 - 20 * sin(i / 5 * PI), 100, 120, 26); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); }   // top teeth
  g.fillStyle = INK; ell(g, 540, 1180, 330, 300); g.fill(); g.fillStyle = '#E56A80'; ell(g, 540, 1180, 318, 288); g.fill(); g.fillStyle = '#C2485F'; g.fillRect(535, 930, 10, 480); g.fillStyle = 'rgba(255,255,255,0.18)'; ell(g, 440, 1090, 90, 40, -0.3); g.fill();   // the tongue
  const bx = lerp(760, 560, k) + sc, by = lerp(1210, 1000, k), ang = PI + lerp(-0.1, -0.5, k); g.save(); g.translate(bx, by); g.rotate(ang + PI); g.restore();
  brush(g, bx, by, PI - 0.05 * (1 - k) + 0.35 * k, 520, 70);
  if (k > 0.92) { g.strokeStyle = 'rgba(255,255,200,0.85)'; g.lineWidth = 9; g.lineCap = 'round'; for (let i = 0; i < 4; i++) { const a = -PI / 2 + (i - 1.5) * 0.45; g.beginPath(); g.moveTo(540 + 250 * cos(a), 640 + 250 * sin(a)); g.lineTo(540 + 330 * cos(a), 640 + 330 * sin(a)); g.stroke(); } }
  g.restore(); vig(g, 0.35, 520, 1300); grain(g, u); }
