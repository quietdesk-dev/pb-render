// kit/lib/boards210.js (night builder B11, 2026-12-17): the s210 "laughed so hard he passed out" boards + props. Boards: 1080x1920, u = s since the board started.
//   sinusBoard  the buddy's head in a profile cutaway: a laugh jolts mid-sip, the soda flips up the back of the throat into the nose and sprays out of the nostrils
//   chest210    his torso opened through the green polo: ribs + lungs squeeze on every laugh pulse, the big vein into the heart pinches, the blood flow thins, the heart dims
//   faceDrain   his face big + a chrome stopwatch hitting 10 s: the flush drains out of his face (red -> white), the laugh goes slack
//   chat210     the friends' group chat (the app fills the frame): the pancake video, "he's joking", laughing faces pile up
//   floor210    a diner-floor insert (counted as the DINER): low on the checker floor, his head lands, BONK, a bump + stars
// Props (plate px): diner210 (a chrome diner + neon DINER sign over the car_v_lot store), pancakes210 (a stack with butter + syrup; squash), bandage210, spray210.
// No gore, no brands, no number the script doesn't say (only "10" seconds).
import { INK, cl, ss, lerp, fr, rnd, grain, vig, rad, lin, back } from './boards.js';
import { anatomicalHeart } from '../wide/v3d195gfx.js';
import { glow } from '../wide/v3cplates.js';
import { CAST } from '../wide/people.js';
import { drawReal } from './real.js';
const { sin, cos, max, min, PI, abs, floor } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const bump = (u, a, b) => max(0, sin(cl((u - a) / (b - a)) * PI));
export const mixHex = (a, b, k) => { const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
export const SKIN210 = { base: '#B97C55', red: '#C9563F', pale: '#E6DAD0' };
// a real-look head (drawReal) at (x, y), k px per rig unit; P0 = pose bits (ex, mouth, lookUp, head, yaw)
export function head210(g, x, y, k, C, P0, t) { const P = { lean: 0, head: 0, ex: 'neutral', mouth: 0, lookCam: 1, lookUp: 0, hold: {}, ...P0 };
  g.save(); g.translate(x, y); g.rotate(P0.rot || 0); g.scale(k, k); drawReal(g, { Hd: [0, 0], S: [0, 36] }, P, C, t, { yaw: P0.yaw ?? 0, seed: P0.seed || 3 }); g.restore(); }
// shoulders + a polo/tee under a head210 (k px per rig unit)
function torso210(g, x, y, k, col, kind) { g.save(); g.translate(x, y); g.scale(k, k); g.beginPath(); g.moveTo(-14, 30); g.bezierCurveTo(-40, 34, -58, 44, -64, 80); g.lineTo(-70, 140); g.lineTo(70, 140); g.lineTo(64, 80); g.bezierCurveTo(58, 44, 40, 34, 14, 30); g.closePath();
  g.fillStyle = lin(g, -70, 0, 70, 0, [[0, shadeH(col, -0.25)], [0.45, col], [1, shadeH(col, 0.12)]]); g.fill(); g.lineWidth = 1.2; g.strokeStyle = INK; g.stroke();
  if (kind === 'polo') { g.fillStyle = shadeH(col, -0.18); g.beginPath(); g.moveTo(-15, 29); g.lineTo(-3, 46); g.lineTo(-20, 42); g.closePath(); g.fill(); g.beginPath(); g.moveTo(15, 29); g.lineTo(3, 46); g.lineTo(20, 42); g.closePath(); g.fill(); for (const yy of [52, 60]) { g.fillStyle = '#F4F4EE'; g.beginPath(); g.arc(0, yy, 1.4, 0, 7); g.fill(); } }
  g.restore(); }
const shadeH = (c, k) => mixHex(c, k < 0 ? '#000000' : '#ffffff', abs(k));
// ---------------- props ----------------
// a chrome diner front + a neon DINER sign (car_v_lot plate px: covers the grocery store, x 100-1520, roof y ~640); on = the neon flick-on (0..1)
export function diner210(g, u, on = 1) { const X0 = 90, X1 = 1530, Y0 = 640, Y1 = 1170;
  g.save(); g.fillStyle = lin(g, 0, Y0, 0, Y1, [[0, '#E8EEF6'], [0.18, '#9AA6B8'], [0.22, '#D23A3A'], [0.34, '#B82A30'], [0.36, '#E8EEF6'], [1, '#B8C2D2']]); rr(g, X0, Y0, X1 - X0, Y1 - Y0, 60); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  for (let i = 0; i < 6; i++) { const x = X0 + 70 + i * 230; if (i === 3) { g.fillStyle = '#7A2A30'; rr(g, x + 20, Y0 + 250, 150, Y1 - Y0 - 250, 14); g.fill(); g.stroke(); continue; }
    g.fillStyle = lin(g, 0, Y0 + 240, 0, Y0 + 420, [[0, '#FFE6A0'], [1, '#F2A850']]); rr(g, x, Y0 + 240, 190, 180, 18); g.fill(); g.lineWidth = 8; g.stroke(); glow(g, x + 95, Y0 + 330, 160, 'rgba(255,210,120,0.7)', 0.5); }
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(X0 + 30, Y0 + 30, X1 - X0 - 60, 16); g.fillRect(X0 + 30, Y0 + 205, X1 - X0 - 60, 10);
  // the roof sign: a navy board + neon letters
  const sx = 810, sy = 520, fl = on * (u > 0.15 || fr(u * 9) < 0.5 ? 1 : 0.35); g.fillStyle = '#1E2450'; rr(g, sx - 470, sy - 130, 940, 230, 40); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.lineWidth = 14; g.strokeStyle = '#2A2E3A'; g.beginPath(); g.moveTo(sx - 300, sy + 100); g.lineTo(sx - 300, Y0); g.moveTo(sx + 300, sy + 100); g.lineTo(sx + 300, Y0); g.stroke();
  glow(g, sx, sy - 10, 620, 'rgba(255,80,170,0.95)', 0.75 * fl); g.font = '900 190px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 16; g.strokeStyle = `rgba(255,90,180,${0.9 * fl})`; g.strokeText('DINER', sx, sy - 10);
  g.fillStyle = fl > 0.5 ? '#FFE3F4' : '#8A5A7A'; g.fillText('DINER', sx, sy - 10); g.restore(); }
// a pancake stack (base centre x, y = plate top), s = px per cm-ish unit, sq = squash 0..1 (face in it), sp = splat burst 0..1
export function pancakes210(g, x, y, s, u, sq = 0, sp = 0) { g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = 'rgba(40,20,20,0.25)'; g.beginPath(); g.ellipse(0, 6, 150, 22, 0, 0, 7); g.fill();
  g.fillStyle = '#F7F5EE'; g.beginPath(); g.ellipse(0, 0, 140, 26, 0, 0, 7); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
  const n = 6, h = 22 * (1 - 0.45 * sq); for (let i = 0; i < n; i++) { const yy = -8 - i * h, w = 100 + 6 * sin(i * 2.3) + 26 * sq;
    g.fillStyle = lin(g, 0, yy - h, 0, yy, [[0, '#F2B65A'], [0.5, '#D9893A'], [1, '#A85A24']]); g.beginPath(); g.ellipse(4 * sin(i * 1.7), yy - h * 0.5, w, h * 0.62, 0, 0, 7); g.fill(); g.lineWidth = 3.5; g.stroke(); }
  const top = -8 - n * h; if (sq < 0.5) { g.fillStyle = '#FFE680'; rr(g, -22, top - 18, 44, 22, 6); g.fill(); g.lineWidth = 3; g.stroke(); }
  g.fillStyle = 'rgba(150,70,20,0.85)'; g.beginPath(); g.ellipse(0, top + 4, 80, 12, 0, 0, 7); g.fill(); for (let i = 0; i < 4; i++) { const dx = -70 + i * 46, d = 18 + 22 * fr(u * 0.4 + i * 0.3); g.beginPath(); g.ellipse(dx, top + 4 + d, 7, d * 0.7, 0, 0, 7); g.fill(); }
  if (sp > 0) for (let i = 0; i < 22; i++) { const a = -PI * (0.08 + 0.84 * rnd(i)), r = (60 + 260 * rnd(i + 5)) * sp, yy = top - 10 + sin(a) * r + 300 * sp * sp * rnd(i + 2);
    g.fillStyle = i % 3 ? 'rgba(160,80,25,0.9)' : '#E9A24A'; g.beginPath(); g.arc(cos(a) * r * 1.4, yy, (i % 3 ? 9 : 15) * (1 - 0.4 * sp), 0, 7); g.fill(); }
  g.restore(); }
// a white head bandage around the forehead of a placed real-look person (p = X.place result; hx/hy/rh)
export function bandage210(g, p, tilt = 0) { const r = p.rh; g.save(); g.translate(p.hx, p.hy); g.rotate(tilt); g.fillStyle = '#F6F4EE'; g.strokeStyle = '#B9B4AA'; g.lineWidth = 0.05 * r;
  g.beginPath(); g.ellipse(0, -0.42 * r, 0.98 * r, 0.3 * r, 0, PI * 1.02, PI * 1.98); g.lineTo(0.96 * r, -0.2 * r); g.ellipse(0, -0.2 * r, 0.96 * r, 0.28 * r, 0, 0, PI); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#E9A0A0'; g.beginPath(); g.ellipse(0.3 * r, -0.32 * r, 0.12 * r, 0.07 * r, 0, 0, 7); g.fill(); g.restore(); }
// a soda spray from a nose point (x, y) toward the viewer + down, s = size, k = 0..1 strength
export function spray210(g, x, y, s, u, k) { if (k <= 0) return; g.save(); for (let i = 0; i < 26; i++) { const q = fr(u * 1.8 + rnd(i)), a = PI * (0.15 + 0.7 * rnd(i + 3)), r = s * (0.2 + 2.2 * q);
    g.globalAlpha = k * (1 - q); g.fillStyle = i % 4 ? '#B8742E' : '#F6E3B8'; g.beginPath(); g.arc(x + cos(a) * r * 0.9 * (rnd(i + 7) - 0.5) * 2, y + sin(a) * r * 0.5 + q * q * s * 1.2, s * (0.1 + 0.08 * rnd(i)) * (1 + q), 0, 7); g.fill(); }
  g.restore(); }
// ---------------- 1. sinusBoard: the buddy's head in profile, the soda goes up the nose ----------------
const SIN_PATH = [[430, 1012], [520, 1016], [588, 1000], [606, 944], [584, 892], [500, 882], [420, 900], [352, 918]];
const along = (P, k) => { const n = P.length - 1, f = cl(k) * n, i = min(n - 1, floor(f)), t = f - i; return [lerp(P[i][0], P[i + 1][0], t), lerp(P[i][1], P[i + 1][1], t)]; };
export function sinusBoard(g, u, o = {}) { const sk = o.skin || '#8D5A3B', jolt = bump(u, 0.25, 0.6), up = ss((u - 0.35) / 0.55), out = ss((u - 0.85) / 0.25);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#123A4A'], [1, '#08202C']]); g.fillRect(0, 0, 1080, 1920); glow(g, 520, 820, 900, 'rgba(90,220,230,0.6)', 0.45);
  for (let i = 0; i < 30; i++) { const x = 1080 * rnd(i), y = 1920 * fr(rnd(i + 4) - u * 0.05 * (1 + rnd(i))); g.fillStyle = `rgba(170,240,255,${0.15 + 0.15 * rnd(i + 9)})`; g.beginPath(); g.arc(x, y, 4 + 10 * rnd(i + 2), 0, 7); g.fill(); }
  g.save(); g.translate(540, 960); g.rotate(-0.06 * jolt); g.translate(-540 + 30 * jolt, -960 - 30 * jolt);
  // the head silhouette (facing left)
  const H = () => { g.beginPath(); g.moveTo(470, 600); g.bezierCurveTo(560, 540, 800, 540, 860, 700); g.bezierCurveTo(900, 820, 880, 990, 800, 1090); g.lineTo(780, 1330); g.lineTo(560, 1330); g.lineTo(540, 1170);
    g.bezierCurveTo(470, 1160, 420, 1140, 405, 1100); g.lineTo(398, 1040); g.lineTo(384, 1030); g.lineTo(392, 1004); g.lineTo(378, 990); g.lineTo(392, 960); g.lineTo(386, 940); g.bezierCurveTo(330, 935, 300, 912, 320, 880); g.lineTo(390, 790); g.bezierCurveTo(395, 730, 410, 660, 470, 600); g.closePath(); };
  H(); g.fillStyle = rad(g, 560, 820, 40, 520, [[0, shadeH(sk, 0.18)], [1, shadeH(sk, -0.25)]]); g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.save(); H(); g.clip(); g.fillStyle = '#1A1412'; g.beginPath(); g.moveTo(450, 640); g.bezierCurveTo(560, 560, 800, 560, 870, 720); g.lineTo(880, 820); g.bezierCurveTo(820, 740, 700, 650, 450, 680); g.closePath(); g.fill();   // buzz cut
  g.fillStyle = '#1A1412'; g.beginPath(); g.moveTo(398, 1050); g.bezierCurveTo(400, 1120, 450, 1150, 520, 1150); g.lineTo(500, 1110); g.bezierCurveTo(450, 1100, 430, 1080, 420, 1045); g.closePath(); g.fill();   // goatee
  // the cutaway window: the mouth, the palate, the back of the throat, the nasal channel (warm pink, wet light)
  g.fillStyle = '#5A1A2A'; g.beginPath(); g.ellipse(520, 960, 150, 120, 0, 0, 7); g.fill(); g.fillStyle = '#C8505E'; g.lineWidth = 46; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#E07A86';
  g.beginPath(); SIN_PATH.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke(); g.lineWidth = 16; g.strokeStyle = '#F2EEE6'; g.beginPath(); g.moveTo(400, 950); g.lineTo(590, 950); g.stroke();   // the palate (bone)
  g.lineWidth = 50; g.strokeStyle = '#E07A86'; g.beginPath(); g.moveTo(606, 980); g.lineTo(620, 1300); g.stroke();
  // the soda: in the mouth (sip), then pushed up behind the palate and forward through the nose
  const kk = 0.32 + 0.68 * up, N = 40; g.lineWidth = 30; g.strokeStyle = '#B8742E'; g.beginPath(); for (let i = 0; i <= N; i++) { const p = along(SIN_PATH, (i / N) * kk); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } g.stroke();
  for (let i = 0; i < 14; i++) { const p = along(SIN_PATH, kk * fr(rnd(i) + u * 1.3)); g.fillStyle = 'rgba(255,240,200,0.8)'; g.beginPath(); g.arc(p[0] + 6 * sin(i), p[1] + 5 * cos(i * 2), 4 + 3 * rnd(i), 0, 7); g.fill(); }
  // the laugh: a burst of air up the windpipe
  if (jolt > 0) for (let i = 0; i < 4; i++) { const y = 1300 - 320 * fr(u * 2.5 + i / 4); g.fillStyle = `rgba(255,255,255,${0.55 * jolt})`; g.beginPath(); g.ellipse(616, y, 18, 30, 0, 0, 7); g.fill(); }
  g.restore();
  // ear, a squeezed eye, the brow (on top of the skin)
  g.fillStyle = shadeH(sk, -0.1); g.beginPath(); g.ellipse(720, 900, 34, 62, 0.1, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.lineWidth = 9; g.beginPath(); g.moveTo(420, 795); g.quadraticCurveTo(450, 778 - 14 * (1 - jolt), 486, 795); g.stroke(); g.lineWidth = 14; g.strokeStyle = '#1A1412'; g.beginPath(); g.moveTo(410, 750); g.lineTo(500, 742 - 10 * jolt); g.stroke();
  g.restore();
  // the spray out of the nostril (toward the left, fizzing)
  if (out > 0) for (let i = 0; i < 40; i++) { const q = fr(u * 2.2 + rnd(i)), a = PI + (rnd(i + 3) - 0.5) * 0.9, r = 40 + 560 * q * out; g.globalAlpha = (1 - q) * out; g.fillStyle = i % 4 ? '#B8742E' : '#FFF1C8';
    g.beginPath(); g.arc(330 + cos(a) * r, 915 + sin(a) * r + 140 * q * q, 9 + 14 * rnd(i) * (1 + q), 0, 7); g.fill(); g.globalAlpha = 1; }
  vig(g, 0.5, 460, 1250, 540, 920); grain(g, u); }
// ---------------- 2. chest210: the laugh squeezes his chest, less blood reaches the heart ----------------
export function chest210(g, u, o = {}) { const shirt = o.shirt || '#2E9E6A', pulse = (q) => max(0, sin(q * 2 * PI * 3.1)) ** 2, sq = pulse(u + 0.05), less = ss((u - 1.7) / 0.7), CX = 540, CY = 960;
  g.fillStyle = lin(g, 0, 0, 1080, 1920, [[0, shadeH(shirt, 0.1)], [1, shadeH(shirt, -0.35)]]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 7; i++) { g.strokeStyle = 'rgba(0,30,10,0.18)'; g.lineWidth = 18; g.beginPath(); g.moveTo(-50, 200 + i * 260); g.quadraticCurveTo(540, 150 + i * 260 + 60 * sin(i + u * 6 * sq), 1130, 220 + i * 260); g.stroke(); }
  // the torn shirt window
  g.save(); g.translate(CX, CY); g.scale(1 - 0.05 * sq, 1 - 0.02 * sq); const W = () => { g.beginPath(); for (let i = 0; i <= 48; i++) { const a = i / 48 * 2 * PI, j = 1 + 0.05 * sin(i * 7.3) + 0.03 * sin(i * 13.1); const x = cos(a) * 440 * j, y = sin(a) * 700 * j; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); };
  W(); g.fillStyle = rad(g, 0, -60, 40, 760, [[0, '#7A2A3A'], [1, '#2A0A18']]); g.fill(); g.save(); W(); g.clip();
  // lungs (squeezed on every laugh pulse), the heart between them, the big vein into it, the ribs over everything
  for (const sd of [-1, 1]) { g.save(); g.translate(sd * 190, -70); g.scale((1 - 0.22 * sq) * sd, 1 - 0.12 * sq); g.fillStyle = rad(g, -30, -120, 20, 380, [[0, '#FFB4C0'], [1, '#D05A78']]);
    g.beginPath(); g.moveTo(60, -380); g.bezierCurveTo(170, -330, 210, 60, 170, 330); g.bezierCurveTo(100, 380, -10, 340, -40, 260); g.bezierCurveTo(-10, 80, 0, -200, 60, -380); g.closePath(); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
    for (let i = 0; i < 18; i++) { g.fillStyle = 'rgba(255,230,235,0.5)'; g.beginPath(); g.arc(20 + 140 * rnd(i + sd * 10), -300 + 600 * rnd(i + 3), 8 + 10 * rnd(i + 7), 0, 7); g.fill(); } g.restore(); }
  // the windpipe + the air puffing out on every laugh
  g.fillStyle = '#E8C8B8'; rr(g, -34, -700, 68, 330, 30); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  for (let i = 0; i < 3; i++) { const q = fr(u * 3.1 + i / 3); g.fillStyle = `rgba(255,255,255,${0.7 * (1 - q) * (0.3 + sq)})`; g.beginPath(); g.ellipse(0, -420 - 360 * q, 40 + 60 * q, 30 + 30 * q, 0, 0, 7); g.fill(); }
  // the vein (blue) into the heart: pinched on each squeeze; the blood dots slow + thin out ("less blood")
  const vw = 64 * (1 - 0.55 * sq) * (1 - 0.35 * less), VX = -20; g.lineCap = 'round'; g.lineWidth = vw + 14; g.strokeStyle = INK; g.beginPath(); g.moveTo(VX - 120, -560); g.quadraticCurveTo(VX - 160, -200, VX - 30, 80); g.stroke();
  g.lineWidth = vw; g.strokeStyle = '#4A66D8'; g.stroke(); const n = floor(16 * (1 - 0.7 * less)); for (let i = 0; i < n; i++) { const q = fr(i / 16 + u * (0.9 - 0.5 * less)), x = lerp(VX - 120, VX - 30, q * q) - 40 * sin(q * PI), y = lerp(-560, 80, q);
    g.fillStyle = '#E8384A'; g.beginPath(); g.ellipse(x, y, vw * 0.28, vw * 0.2, 0.6, 0, 7); g.fill(); }
  const hb = max(0, sin(u * 2 * PI * 1.6)) ** 3; g.save(); g.globalAlpha = 1 - 0.35 * less; anatomicalHeart(g, 20, 210, 330 * (1 - 0.1 * less), hb * (1 - 0.5 * less)); g.restore();
  if (less > 0) { g.fillStyle = `rgba(30,10,40,${0.3 * less})`; g.beginPath(); g.arc(20, 210, 260, 0, 7); g.fill(); }
  for (let i = 0; i < 7; i++) { const y = -470 + i * 150, w = (330 - 12 * abs(i - 3)) * (1 - 0.1 * sq); g.lineWidth = 30; g.strokeStyle = '#F4EEE2'; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * 40, y); g.quadraticCurveTo(sd * w * 1.05, y - 40, sd * w, y + 90); g.stroke(); } }
  g.fillStyle = '#F4EEE2'; rr(g, -36, -500, 72, 860, 30); g.fill();   // the breastbone
  g.restore(); g.restore();
  g.lineWidth = 16; g.strokeStyle = INK; g.save(); g.translate(CX, CY); g.scale(1 - 0.05 * sq, 1 - 0.02 * sq); W(); g.stroke(); g.lineWidth = 5; g.strokeStyle = shadeH(shirt, 0.3); g.stroke(); g.restore();
  // the squeeze: pressure arcs pushing in from both sides on each pulse
  for (const sd of [-1, 1]) { g.strokeStyle = `rgba(255,240,150,${0.85 * sq})`; g.lineWidth = 16; for (let j = 0; j < 3; j++) { const x = CX + sd * (560 - 50 * sq + j * 50); g.beginPath(); g.arc(x, CY - 60, 160 + 40 * j, PI / 2 + sd * PI / 2 - 0.5, PI / 2 + sd * PI / 2 + 0.5); g.stroke(); } }
  vig(g, 0.5, 520, 1300, 540, 960); grain(g, u); }
// ---------------- 3. faceDrain: ten seconds in, his face goes white ----------------
export function faceDrain(g, u, o = {}) { const C0 = CAST[o.who || 'guyC'], drain = ss((u - 0.75) / 1.0), tick = ss(u / 0.25), sk = drain > 0 ? mixHex(SKIN210.red, SKIN210.pale, drain) : SKIN210.red;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#3A1650'], [1, '#14082A']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 14; i++) glow(g, 1080 * rnd(i), 1920 * rnd(i + 3), 140 + 120 * rnd(i + 5), i % 2 ? 'rgba(255,90,150,0.8)' : 'rgba(255,200,110,0.8)', 0.25 * (1 - 0.6 * drain));
  glow(g, 540, 1000, 780, drain > 0.5 ? 'rgba(190,220,255,0.8)' : 'rgba(255,120,90,0.8)', 0.4);
  const C = { ...C0, skin: sk }, shake = (1 - drain) * 6 * sin(u * 40), k = 11.5;
  torso210(g, 540, 1020 + shake, k, C0.top || '#2E9E6A', 'polo');
  head210(g, 540 + shake, 1000, k, C, { ex: drain > 0.6 ? 'tired' : 'pain', mouth: lerp(0.75 + 0.2 * abs(sin(u * 14)), 0.45, drain), head: 0.02 * sin(u * 3) }, u);
  // the flush leaves: red fades down the neck and out at the collar
  if (drain > 0 && drain < 1) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = lin(g, 0, 1000 + 900 * drain - 500, 0, 1000 + 900 * drain, [[0, 'rgba(255,255,255,0)'], [1, 'rgba(220,60,50,0.55)']]); g.fillRect(260, 1150, 560, 520); g.restore(); }
  // the stopwatch: the hand sweeps onto 10 (the script's "ten seconds")
  const SX = 850, SY = 330, R = 150, sec = lerp(8.6, 10, tick) + max(0, u - 0.25) * 0.6; g.save(); g.translate(SX, SY); g.rotate(0.12 * sin(u * 2));
  g.fillStyle = '#C9D2DE'; rr(g, -26, -R - 60, 52, 40, 10); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.fillStyle = rad(g, -40, -50, 10, R + 20, [[0, '#FFFFFF'], [1, '#AEB8C8']]); g.beginPath(); g.arc(0, 0, R + 18, 0, 7); g.fill(); g.lineWidth = 10; g.stroke(); g.fillStyle = '#FFFDF6'; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill();
  for (let i = 0; i < 60; i++) { const a = i / 60 * 2 * PI - PI / 2, l = i % 5 ? 12 : 26; g.lineWidth = i % 5 ? 3 : 6; g.strokeStyle = INK; g.beginPath(); g.moveTo(cos(a) * (R - 6), sin(a) * (R - 6)); g.lineTo(cos(a) * (R - 6 - l), sin(a) * (R - 6 - l)); g.stroke(); }
  const a10 = 10 / 60 * 2 * PI - PI / 2; g.fillStyle = 'rgba(255,80,80,0.35)'; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, R - 8, -PI / 2, -PI / 2 + sec / 60 * 2 * PI); g.closePath(); g.fill();
  g.font = '900 54px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = tick > 0.9 ? '#E02A3A' : INK; g.fillText('10', cos(a10) * (R - 62), sin(a10) * (R - 62));
  const ha = sec / 60 * 2 * PI - PI / 2; g.lineWidth = 9; g.strokeStyle = '#E02A3A'; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(cos(ha) * (R - 20), sin(ha) * (R - 20)); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(0, 0, 12, 0, 7); g.fill(); g.restore();
  vig(g, 0.45, 520, 1300, 540, 960); grain(g, u); }
// ---------------- 4. chat210: the friends' group chat ----------------
function laughFace(g, x, y, r, u, ph = 0) { const b = 1 + 0.06 * sin(u * 18 + ph); g.save(); g.translate(x, y); g.rotate(0.15 * sin(u * 9 + ph)); g.scale(b, b);
  g.fillStyle = rad(g, -r * 0.3, -r * 0.4, r * 0.1, r * 1.1, [[0, '#FFE98A'], [1, '#F2B21E']]); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.lineWidth = r * 0.07; g.strokeStyle = '#8A5A10'; g.stroke();
  g.lineWidth = r * 0.12; g.strokeStyle = '#5A3A10'; g.lineCap = 'round'; for (const sd of [-1, 1]) { g.beginPath(); g.arc(sd * r * 0.36, -r * 0.2, r * 0.2, PI * 1.15, PI * 1.85); g.stroke(); }
  g.fillStyle = '#5A1A1A'; g.beginPath(); g.moveTo(-r * 0.55, r * 0.12); g.quadraticCurveTo(0, r * 0.95, r * 0.55, r * 0.12); g.closePath(); g.fill(); g.fillStyle = '#FFFFFF'; g.fillRect(-r * 0.45, r * 0.12, r * 0.9, r * 0.14);
  g.fillStyle = '#4AB8FF'; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * r * 0.78, -r * 0.02 + r * 0.25 * fr(u * 2 + ph), r * 0.14, r * 0.22, 0, 0, 7); g.fill(); } g.restore(); }
function bubble(g, x, y, w, h, mine, k, text, col) { if (k <= 0) return; g.save(); g.translate(x + (mine ? w : 0), y + h); g.scale(back(k), back(k)); g.translate(-(mine ? w : 0), -h);
  g.fillStyle = col; rr(g, 0, 0, w, h, 40); g.fill(); if (text) { g.fillStyle = '#FFFFFF'; g.font = '800 62px Arial'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(text, 40, h / 2 + 2); } g.restore(); }
export function chat210(g, u, o = {}) { const vid = ss(u / 0.3), b1 = ss((u - 1.45) / 0.25), b2 = ss((u - 1.95) / 0.25), burst = ss((u - 2.2) / 0.3);
  g.fillStyle = '#20232E'; g.fillRect(0, 0, 1080, 1920);   // the phone body edge
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#14161E'], [1, '#0B0C12']]); rr(g, 30, 40, 1020, 1860, 80); g.fill(); g.lineWidth = 10; g.strokeStyle = '#3A3E4E'; g.stroke();
  // header: back arrow, 3 avatars, the group name
  g.fillStyle = '#1C1F2A'; rr(g, 30, 40, 1020, 230, 80); g.fill(); const AV = [['#8D5A3B', '#7A5AC8'], ['#EDBA94', '#2F7FD8'], ['#B97C55', '#2E9E6A']];
  AV.forEach(([s, t], i) => { const x = 200 + i * 70; g.fillStyle = t; g.beginPath(); g.arc(x, 160, 52, 0, 7); g.fill(); g.fillStyle = s; g.beginPath(); g.arc(x, 148, 30, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = '#1C1F2A'; g.beginPath(); g.arc(x, 160, 52, 0, 7); g.stroke(); });
  g.fillStyle = '#FFFFFF'; g.font = '800 54px Arial'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('the crew', 420, 140); g.fillStyle = '#7FE08A'; g.font = '600 36px Arial'; g.fillText('3 online', 420, 196);
  // the video bubble: him face-down in the pancakes, a play button
  if (vid > 0) { g.save(); g.translate(90, 330 + 60 * (1 - vid)); g.globalAlpha = vid; g.fillStyle = '#2E3244'; rr(g, 0, 0, 680, 820, 50); g.fill(); g.save(); rr(g, 20, 20, 640, 700, 36); g.clip();
    g.fillStyle = lin(g, 0, 20, 0, 720, [[0, '#E83A3A'], [0.55, '#B82A30'], [0.56, '#F7F5EE'], [1, '#E8E0D0']]); g.fillRect(20, 20, 640, 700); for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) { g.fillStyle = '#E04848'; g.fillRect(20 + i * 80, 560 + j * 60, 80, 60); }
    pancakes210(g, 340, 560, 1.5, u, 0.8, 0); head210(g, 330, 420, 5.2, CAST.guyC, { ex: 'asleep', rot: 1.35, yaw: 0.9 }, u); pancakes210(g, 340, 560, 1.5, u, 0.8, 0.15);
    g.restore(); g.fillStyle = 'rgba(0,0,0,0.45)'; g.beginPath(); g.arc(340, 370, 90, 0, 7); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(310, 320); g.lineTo(310, 420); g.lineTo(395, 370); g.closePath(); g.fill();
    g.font = '700 40px Arial'; g.fillText('0:14', 40, 770); g.restore(); }
  bubble(g, 90, 1200, 640, 140, false, b1, "he's joking", '#3A3F55'); if (b1 > 0.5) laughFace(g, 800, 1270, 70 * b1, u, 1);
  bubble(g, 340, 1390, 650, 140, true, b2, 'LMAOOOO', '#2F7FD8'); if (b2 > 0.5) laughFace(g, 250, 1460, 70 * b2, u, 2);
  if (burst > 0) for (let i = 0; i < 9; i++) { const q = ss((u - 2.2 - i * 0.04) / 0.3), x = 150 + 800 * rnd(i + 11), y = 1700 - 900 * rnd(i + 2) * q; if (q > 0) laughFace(g, x, y, 60 + 30 * rnd(i), u, i); }
  // the typing field
  g.fillStyle = '#1C1F2A'; rr(g, 70, 1740, 940, 110, 55); g.fill(); g.fillStyle = '#6A6E80'; g.font = '600 42px Arial'; g.fillText('Message', 120, 1796);
  // her thumb at the bottom right (skin s2)
  g.fillStyle = '#EDBA94'; g.beginPath(); g.ellipse(1010, 1830 - 30 * bump(u, 1.2, 1.6), 120, 200, -0.5, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = '#C08A64'; g.stroke();
  grain(g, u); }
// ---------------- 5. floor210: the diner floor insert: his head hits the checker floor ----------------
export function floor210(g, u, o = {}) { const fall = ss(u / 0.42), hit = u > 0.42 ? 1 : 0, ring = cl((u - 0.42) / 0.4), bumpK = ss((u - 0.5) / 0.4), sh = hit ? 14 * max(0, 1 - (u - 0.42) / 0.25) * sin(u * 90) : 0;
  g.save(); g.translate(sh, sh * 0.6);
  g.fillStyle = lin(g, 0, 0, 0, 900, [[0, '#B82A30'], [1, '#E04848']]); g.fillRect(-40, -40, 1160, 960);   // the diner wall + counter base far back
  g.fillStyle = '#E8EEF6'; g.fillRect(-40, 700, 1160, 60);
  // the checker floor in perspective (horizon y 760)
  for (let j = 0; j < 14; j++) for (let i = -12; i < 12; i++) { const y0 = 760 + 1200 * (j / 14) ** 1.6, y1 = 760 + 1200 * ((j + 1) / 14) ** 1.6, s0 = 0.25 + 1.9 * (j / 14) ** 1.6, s1 = 0.25 + 1.9 * ((j + 1) / 14) ** 1.6;
    g.fillStyle = (i + j) % 2 ? '#1E1E26' : '#F2F0EA'; g.beginPath(); g.moveTo(540 + i * 110 * s0, y0); g.lineTo(540 + (i + 1) * 110 * s0, y0); g.lineTo(540 + (i + 1) * 110 * s1, y1); g.lineTo(540 + i * 110 * s1, y1); g.closePath(); g.fill(); }
  // stool legs + the friends' sneakers at the sides
  for (const [x, s] of [[170, 1], [900, 1.1]]) { g.fillStyle = '#C9D2DE'; g.fillRect(x - 18 * s, 380, 36 * s, 560); g.fillStyle = '#9AA6B8'; g.beginPath(); g.ellipse(x, 950, 130 * s, 34 * s, 0, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#E8384A'; rr(g, x - 150 * s, 330, 300 * s, 70, 30); g.fill(); g.stroke(); }
  for (const [x, c] of [[60, '#7A5AC8'], [1020, '#2F7FD8']]) { g.fillStyle = c; rr(g, x - 60, 900, 120, 300, 40); g.fill(); g.fillStyle = '#F4F4EE'; rr(g, x - 90, 1160, 190, 90, 40); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
  // his shoulder (green polo) + head dropping in from the top, landing on its side
  const hx = 520, hy = lerp(-300, 1230, fall), C = { ...CAST.guyC, skin: SKIN210.pale };
  g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.ellipse(hx + 40, 1400, 330 * fall, 60 * fall, 0, 0, 7); g.fill();
  g.save(); g.translate(hx + 330, hy + 120); g.rotate(-0.25); g.fillStyle = '#2E9E6A'; rr(g, -40, -170, 560, 340, 150); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); g.restore();
  head210(g, hx, hy, 8.5, C, { ex: 'asleep', rot: -1.45 + 0.2 * (1 - fall), yaw: 0.1, mouth: 0.15 }, u);
  if (bumpK > 0) { g.fillStyle = mixHex('#E6DAD0', '#E07A70', 0.6); g.beginPath(); g.ellipse(hx - 40, hy - 250, 60 * bumpK, 50 * bumpK, 0, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = '#B85A50'; g.stroke(); }
  if (hit) { g.strokeStyle = `rgba(255,255,255,${1 - ring})`; g.lineWidth = 22 * (1 - ring); g.beginPath(); g.ellipse(hx - 60, hy - 40, 120 + 420 * ring, 40 + 140 * ring, 0, 0, 7); g.stroke();
    for (let i = 0; i < 5; i++) { const a = u * 4 + i * 2 * PI / 5, x = hx - 40 + cos(a) * 230, y = hy - 330 + sin(a) * 60; g.save(); g.translate(x, y); g.rotate(u * 3 + i); g.fillStyle = '#FFE14A'; g.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 18 : 42, aa = k * PI / 5; g.lineTo(cos(aa) * r, sin(aa) * r); } g.closePath(); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); g.restore(); } }
  g.restore(); vig(g, 0.45, 520, 1300, 540, 1100); grain(g, u); }
