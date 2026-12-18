// kit/lib/boards263.js (W4a 12-18): s263 "What If You Ignored a Stuffy Nose" boards + 2D props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s263-ignored-stuffy-nose\facts.md): frontal sinusitis: germs fill the space behind the forehead bone with pus; a soft lump on the forehead;
// a scan shows the infection pushing through the bone toward the brain; surgeons drain it. Cartoon only, no gore, no numbers.
//   sinusBoard     a cutaway of the forehead (skin, the bone, the hollow behind it, the eye below): germs multiply, yellow pus fills the hollow (o.fill s)
//   scanBoard263   a head scan on a dark screen (profile): the infection glows behind the forehead, pushes through a crack toward the brain (o.push, o.brain s)
// Plate-px props: controller, tissuePile, bowl, lump (same skin), bandage, drawing (the sister's crayon unicorn picture), capsFix.
import { INK, cl, ss, lerp, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
import { tissue } from './boards252.js';
const { sin, cos, max, min, PI, abs } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const tag = (g, txt, x, y, w, h, col, k = 1) => { if (k <= 0) return; const s = 0.7 + 0.3 * ss(k); g.save(); g.globalAlpha = cl(k * 2); g.translate(x, y); g.scale(s, s);
  g.fillStyle = INK; rr(g, -w / 2 - 7, -h / 2 - 7, w + 14, h + 14, 20); g.fill(); g.fillStyle = col; rr(g, -w / 2, -h / 2, w, h, 15); g.fill();
  fitText(g, txt, 0, 3, w - 28, h - 18, { col: INK, font: '900 {px}px Impact, "Arial Black", sans-serif' }); g.restore(); };
// a germ: a green spiky blob that wobbles
const germ = (g, x, y, r, t, i) => { g.save(); g.translate(x, y); g.rotate(0.3 * sin(t * 2 + i)); const n = 9; g.beginPath();
  for (let k = 0; k <= 2 * n; k++) { const a = k * PI / n, rr2 = r * (k % 2 ? 1.22 : 0.9 + 0.06 * sin(t * 6 + k + i)); g.lineTo(cos(a) * rr2, sin(a) * rr2); } g.closePath();
  g.fillStyle = rad(g, -r * 0.3, -r * 0.3, 2, r * 1.3, [[0, '#B8F05A'], [0.6, '#5CC23A'], [1, '#2E7A22']]); g.fill(); g.lineWidth = max(3, r * 0.1); g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(30,80,20,0.55)'; for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(r * 0.35 * cos(k * 2.1 + i), r * 0.35 * sin(k * 2.1 + i), r * 0.14, 0, 7); g.fill(); } g.restore(); };

// ---------- sinusBoard: the forehead cutaway (a big round lens over a warm close-up) ----------
export function sinusBoard(g, u, o = {}) { const F = o.fill ?? 0.4, kf = ss((u - F) / 1.5), push = 1 + 0.06 * ss(u / 2.3), CX = 540, CY = 930, R = 440;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#F7C9A8'], [1, '#E79C7A']]); g.fillRect(0, 0, 1080, 1920);
  // the face behind the lens: a forehead, a brow, an eye (big, soft) so the lens reads "inside his forehead"
  g.fillStyle = '#F6D3BC'; g.beginPath(); g.ellipse(540, 1120, 760, 980, 0, 0, 7); g.fill();
  g.strokeStyle = '#B98A50'; g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); g.moveTo(170, 1560); g.quadraticCurveTo(330, 1480, 470, 1530); g.moveTo(610, 1530); g.quadraticCurveTo(750, 1480, 910, 1560); g.stroke();
  g.save(); g.translate(CX, CY); g.scale(push, push); g.translate(-CX, -CY);
  glow(g, CX, CY, R + 120, 'rgba(255,240,200,1)', 0.45);
  g.save(); g.beginPath(); g.arc(CX, CY, R, 0, 7); g.clip();
  const yS = 560, yB0 = 640, yB1 = 760, yF = 1150, yE = 1250;   // skin top, bone top/bottom, the hollow's floor, the eye socket line
  g.fillStyle = lin(g, 0, 380, 0, yB0, [[0, '#F2C2A2'], [1, '#E8A688']]); g.fillRect(0, 380, 1080, yB0 - 380);                                   // skin
  g.fillStyle = '#C8586A'; g.fillRect(0, yB0 - 26, 1080, 26);                                                                               // the tissue on the bone
  g.fillStyle = lin(g, 0, yB0, 0, yB1, [[0, '#FFF6DE'], [1, '#E7D5A8']]); g.fillRect(0, yB0, 1080, yB1 - yB0);                             // the forehead bone
  g.fillStyle = 'rgba(190,160,110,0.55)'; for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(100 + rnd(i) * 880, yB0 + 15 + rnd(i + 3) * (yB1 - yB0 - 30), 4 + 5 * rnd(i + 7), 0, 7); g.fill(); }
  // the hollow behind the bone (a dark pocket with a pink lining), then its bony floor above the eye
  g.fillStyle = '#5A1E3A'; g.beginPath(); g.moveTo(80, yB1); g.lineTo(1000, yB1); g.quadraticCurveTo(1000, yF, 760, yF); g.lineTo(320, yF); g.quadraticCurveTo(80, yF, 80, yB1); g.fill();
  g.strokeStyle = '#E88AA0'; g.lineWidth = 14; g.stroke();
  // the pus rises from the floor
  const top = lerp(yF + 10, yB1 + 30, kf), wv = (x) => top + 10 * sin(x * 0.02 + u * 4);
  if (kf > 0) { g.save(); g.beginPath(); g.moveTo(80, yB1); g.lineTo(1000, yB1); g.quadraticCurveTo(1000, yF, 760, yF); g.lineTo(320, yF); g.quadraticCurveTo(80, yF, 80, yB1); g.clip();
    g.beginPath(); g.moveTo(0, 1300); for (let x = 0; x <= 1080; x += 20) g.lineTo(x, wv(x)); g.lineTo(1080, 1300); g.closePath();
    g.fillStyle = lin(g, 0, top, 0, yF, [[0, '#FFE45C'], [1, '#D9A620']]); g.fill(); g.lineWidth = 8; g.strokeStyle = '#B88A10'; g.stroke();
    for (let i = 0; i < 9; i++) { const bx = 120 + rnd(i + 20) * 840, by = lerp(yF - 20, top + 20, ((u * 0.5 + rnd(i + 30)) % 1)); if (by > top + 10) { g.fillStyle = 'rgba(255,255,230,0.8)'; g.beginPath(); g.arc(bx, by, 8 + 6 * rnd(i), 0, 7); g.fill(); } }
    g.restore(); }
  // the germs: a few at first, more and more (they ride on the pus once it rises)
  const n = 4 + Math.floor(10 * ss((u - 0.1) / 1.8));
  for (let i = 0; i < n; i++) { const gx = 140 + rnd(i + 50) * 800 + 12 * sin(u * 2 + i), gy0 = yB1 + 60 + rnd(i + 60) * (yF - yB1 - 120), gy = min(gy0, (kf > 0 ? top : 9e9) - 20) + 6 * sin(u * 3 + i);
    germ(g, gx, max(yB1 + 50, gy), 30 + 10 * rnd(i + 70), u, i); }
  g.fillStyle = '#FFF6DE'; g.fillRect(0, yF, 1080, yE - yF); g.fillStyle = '#F6D3BC'; g.fillRect(0, yE, 1080, 300);      // the floor bone, the skin around the eye
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(540, yE + 170, 210, 120, 0, PI, 2 * PI); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();   // the top of the eye
  g.fillStyle = '#4A86D8'; g.beginPath(); g.arc(540, yE + 170, 80, PI, 2 * PI); g.fill();
  // pressure: the bone glows red at the end
  const pr = ss((u - F - 1.2) / 0.5); if (pr > 0) glow(g, 540, yB1, 360, 'rgba(255,60,40,1)', 0.35 * pr * (0.8 + 0.2 * sin(u * 10)));
  g.restore();
  g.lineWidth = 26; g.strokeStyle = INK; g.beginPath(); g.arc(CX, CY, R, 0, 7); g.stroke(); g.lineWidth = 12; g.strokeStyle = '#FFF4E0'; g.beginPath(); g.arc(CX, CY, R - 18, 0, 7); g.stroke();
  g.restore();
  tag(g, 'BONE', 540, 330, 250, 96, '#FFF4E0', ss((u - 0.2) / 0.3));
  tag(g, 'PUS', 540, 1650, 250, 110, '#FFE14D', ss((u - F - 0.6) / 0.3));
  vig(g, 0.45); grain(g, u); }

// ---------- scanBoard263: a head scan (profile, facing left) on a dark screen ----------
export function scanBoard263(g, u, o = {}) { const P0 = o.push ?? 1.0, B0 = o.brain ?? 2.0, kp = ss((u - P0) / 0.9), kb = ss((u - B0) / 0.3), push = 1 + 0.06 * ss(u / 2.4);
  g.fillStyle = '#16233F'; g.fillRect(0, 0, 1080, 1920); g.fillStyle = '#0B1222'; rr(g, 60, 170, 960, 1580, 50); g.fill(); g.strokeStyle = '#5A6A8E'; g.lineWidth = 16; g.stroke();
  g.save(); rr(g, 90, 200, 900, 1520, 36); g.clip(); g.fillStyle = rad(g, 540, 960, 60, 1000, [[0, '#30436A'], [1, '#04070E']]); g.fillRect(0, 0, 1080, 1920);
  g.translate(540, 960); g.scale(push, push); g.translate(-540, -960);
  const HX = 560, HY = 900;
  // the skull: a white ring (the forehead at the LEFT), the face below-left, the neck
  g.strokeStyle = 'rgba(235,242,255,0.92)'; g.lineWidth = 34; g.beginPath(); g.ellipse(HX, HY, 330, 360, 0, 0, 7); g.stroke();
  g.lineWidth = 26; g.beginPath(); g.moveTo(HX - 300, HY + 160); g.quadraticCurveTo(HX - 330, HY + 330, HX - 250, HY + 470); g.quadraticCurveTo(HX - 120, HY + 560, HX + 40, HY + 520); g.stroke();
  g.strokeStyle = 'rgba(235,242,255,0.5)'; g.lineWidth = 60; g.beginPath(); g.moveTo(HX + 160, HY + 340); g.lineTo(HX + 190, HY + 700); g.stroke();
  // the brain (soft folds)
  g.fillStyle = 'rgba(200,190,230,0.55)'; g.beginPath(); g.ellipse(HX + 30, HY - 30, 270, 290, 0, 0, 7); g.fill();
  g.strokeStyle = 'rgba(120,110,170,0.7)'; g.lineWidth = 10; for (let i = 0; i < 7; i++) { g.beginPath(); const yy = HY - 250 + i * 75; g.moveTo(HX - 200, yy); for (let x = -200; x <= 260; x += 40) g.lineTo(HX + x, yy + 18 * sin(x * 0.05 + i)); g.stroke(); }
  if (kb > 0) glow(g, HX - 120, HY - 60, 260, 'rgba(255,70,70,1)', 0.45 * kb * (0.75 + 0.25 * sin(u * 12)));
  // the hollow behind the forehead (low, at the front), full of infection
  const SX = HX - 300, SY = HY + 70; glow(g, SX, SY, 180, 'rgba(255,230,80,1)', 0.7 + 0.1 * sin(u * 8));
  g.fillStyle = '#FFE14D'; g.beginPath(); g.ellipse(SX, SY, 70, 95, 0.2, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = '#C89A10'; g.stroke();
  // the crack in the bone wall, then the infection pushing through it toward the brain
  const cx = SX + 60, cy = SY - 70; g.strokeStyle = `rgba(255,90,60,${0.4 + 0.6 * ss((u - P0 + 0.2) / 0.3)})`; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 20, cy + 30); g.lineTo(cx + 8, cy + 8); g.lineTo(cx - 6, cy - 12); g.lineTo(cx + 18, cy - 34); g.stroke();
  if (kp > 0) { const ex = lerp(cx, HX - 140, kp), ey = lerp(cy, HY - 90, kp); g.strokeStyle = '#FFE14D'; g.lineCap = 'round'; g.lineWidth = 46; g.beginPath(); g.moveTo(cx, cy); g.lineTo(ex, ey); g.stroke();
    glow(g, ex, ey, 120, 'rgba(255,200,60,1)', 0.6); const a = Math.atan2(ey - cy, ex - cx); g.save(); g.translate(ex, ey); g.rotate(a); g.fillStyle = '#FF5A3A'; g.beginPath(); g.moveTo(70, 0); g.lineTo(-10, -52); g.lineTo(-10, 52); g.closePath(); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.restore(); }
  for (let y = 0; y < 1920; y += 8) { g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(0, y, 1080, 3); }
  const sl = ((u * 0.8) % 1) * 1920; g.fillStyle = 'rgba(120,200,255,0.16)'; g.fillRect(0, sl - 30, 1080, 60);
  g.restore();
  tag(g, 'BRAIN', 640, 380, 300, 100, '#9FD0FF', ss((u - 0.15) / 0.3));
  tag(g, 'INFECTION', 420, 1650, 440, 110, '#FFE14D', ss((u - 0.35) / 0.3));
  g.fillStyle = '#3CF08A'; g.beginPath(); g.arc(160, 1660, 14 + 4 * sin(u * 6), 0, 7); g.fill(); grain(g, u); }

// ---------- props (plate px) ----------
// a game controller held at (x, y) (centre), width ~ 1.0 * s * 100
export function controller(g, x, y, s, a = 0, t = 0) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.lineWidth = 5; g.strokeStyle = INK;
  g.fillStyle = '#2B2F3A'; g.beginPath(); g.moveTo(-50, -14); g.quadraticCurveTo(0, -26, 50, -14); g.quadraticCurveTo(66, 10, 56, 30); g.quadraticCurveTo(44, 40, 30, 22); g.lineTo(-30, 22); g.quadraticCurveTo(-44, 40, -56, 30); g.quadraticCurveTo(-66, 10, -50, -14); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#9AA2B4'; g.fillRect(-36, -6, 16, 5); g.fillRect(-30.5, -11.5, 5, 16);
  [['#E8443A', 34, -8], ['#3CB4F0', 42, 0], ['#F2C230', 26, 0], ['#5CC23A', 34, 8]].forEach(([c, bx, by]) => { g.fillStyle = c; g.beginPath(); g.arc(bx, by + 0.6 * sin(t * 20 + bx), 4, 0, 7); g.fill(); });
  g.fillStyle = 'rgba(80,200,255,0.9)'; g.fillRect(-8, -10, 16, 3); g.restore(); }
// a pile of used tissues (n balls) around (x, y = the pile's base centre)
export function tissuePile(g, x, y, s, n = 6) { for (let i = 0; i < n; i++) { const a = rnd(i + 3), b = rnd(i + 9); tissue(g, x + (a - 0.5) * 140 * s, y - (b * 0.5 + (i > n / 2 ? 0.35 : 0)) * 50 * s, s * (0.75 + 0.3 * rnd(i + 1)), (a - 0.5) * 2); } }
// a big mixing bowl standing at (x, y = its base)
export function bowl(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.lineWidth = 6; g.strokeStyle = INK;
  g.fillStyle = lin(g, -110, 0, 110, 0, [[0, '#3C8CF0'], [0.5, '#7FC0FF'], [1, '#2E6AC0']]); g.beginPath(); g.moveTo(-110, -80); g.quadraticCurveTo(-100, 0, -40, 0); g.lineTo(40, 0); g.quadraticCurveTo(100, 0, 110, -80); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#1E4A90'; g.beginPath(); g.ellipse(0, -80, 110, 18, 0, 0, 7); g.fill(); g.stroke(); g.restore(); }
// the forehead lump (head units, drawn inside the real.js head transform): a same-skin dome, a soft shade + highlight; k 0..1 = size
export function lump(g, x, y, k, sk) { if (k <= 0) return; const rx = 3 + 6.5 * k, ry = 2.5 + 6 * k; g.save();
  g.fillStyle = 'rgba(0,0,0,0.12)'; g.beginPath(); g.ellipse(x + 0.6, y + 1.2, rx * 1.05, ry * 0.95, 0, 0, 7); g.fill();
  g.fillStyle = rad(g, x - rx * 0.3, y - ry * 0.4, 0.5, rx * 1.2, [[0, shade(sk, 0.18)], [0.7, sk], [1, shade(sk, -0.12)]]); g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill();
  g.strokeStyle = shade(sk, -0.35); g.lineWidth = 0.7; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0.2, PI - 0.2); g.stroke();
  g.fillStyle = 'rgba(255,120,110,0.28)'; g.beginPath(); g.ellipse(x, y, rx * 0.7, ry * 0.6, 0, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.ellipse(x - rx * 0.35, y - ry * 0.45, rx * 0.25, ry * 0.18, -0.4, 0, 7); g.fill(); g.restore(); }
// a bandage over the middle of the forehead (head units)
export function bandage(g, x, y) { g.save(); g.fillStyle = '#FFFFFF'; g.strokeStyle = 'rgba(40,30,40,0.7)'; g.lineWidth = 0.8; g.beginPath(); g.roundRect(x - 9, y - 5, 18, 10, 2.5); g.fill(); g.stroke();
  g.fillStyle = '#F3E7D8'; g.beginPath(); g.roundRect(x - 4, y - 3.2, 8, 6.4, 1.5); g.fill(); g.strokeStyle = 'rgba(200,180,160,0.9)'; g.lineWidth = 0.5;
  for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(x - 8, y + i * 3); g.lineTo(x - 5, y + i * 3); g.moveTo(x + 5, y + i * 3); g.lineTo(x + 8, y + i * 3); g.stroke(); } g.restore(); }
// the sister's crayon drawing, held at its bottom-left corner (x, y): her brother with a huge rainbow horn, stars, a heart
export function drawing(g, x, y, s, t, skin, hair) { g.save(); g.translate(x, y); g.rotate(-0.06 + 0.03 * sin(t * 2.5)); g.scale(s, s);
  const W = 200, H = 240; g.fillStyle = '#FFFDF4'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.rect(0, -H, W, H); g.fill(); g.stroke();
  g.lineCap = 'round'; g.lineJoin = 'round';
  const cx = 100, cy = -120;
  g.strokeStyle = '#3C8CF0'; g.lineWidth = 7; g.beginPath(); g.moveTo(cx, cy + 32); g.lineTo(cx, cy + 82); g.moveTo(cx - 36, cy + 52); g.lineTo(cx + 36, cy + 52); g.moveTo(cx, cy + 82); g.lineTo(cx - 24, cy + 112); g.moveTo(cx, cy + 82); g.lineTo(cx + 24, cy + 112); g.stroke();
  g.fillStyle = skin; g.beginPath(); g.arc(cx, cy, 34, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
  g.strokeStyle = hair; g.lineWidth = 7; g.beginPath(); for (let i = 0; i < 6; i++) { g.moveTo(cx - 28 + i * 11, cy - 24); g.lineTo(cx - 24 + i * 11, cy - 38); } g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(cx - 12, cy - 2, 4, 0, 7); g.arc(cx + 12, cy - 2, 4, 0, 7); g.fill(); g.strokeStyle = '#E8443A'; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy + 10, 12, 0.2, PI - 0.2); g.stroke();
  // the horn: a tall striped rainbow cone out of the forehead
  const hb = [cx, cy - 30], ht = [cx + 10, cy - 112], cols = ['#E8443A', '#F2A230', '#F2E230', '#5CC23A', '#3C8CF0', '#9A5AD8'];
  g.save(); g.beginPath(); g.moveTo(hb[0] - 16, hb[1]); g.lineTo(ht[0], ht[1]); g.lineTo(hb[0] + 16, hb[1]); g.closePath(); g.clip();
  for (let i = 0; i < 6; i++) { g.fillStyle = cols[i]; g.fillRect(cx - 30, hb[1] - (i + 1) * 14 + 2, 60, 15); } g.restore();
  g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(hb[0] - 16, hb[1]); g.lineTo(ht[0], ht[1]); g.lineTo(hb[0] + 16, hb[1]); g.stroke();
  const st = (sx, sy, r, c) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * PI / 5 - PI / 2, q = i % 2 ? r * 0.45 : r; g.lineTo(sx + q * cos(a), sy + q * sin(a)); } g.closePath(); g.fill(); };
  st(36, -200, 16 + 2 * sin(t * 6), '#F2C230'); st(170, -190, 12, '#F25AA0'); st(160, -60, 14, '#9A5AD8');
  g.fillStyle = '#F25AA0'; g.beginPath(); g.moveTo(40, -40); g.bezierCurveTo(20, -60, 10, -30, 40, -14); g.bezierCurveTo(70, -30, 60, -60, 40, -40); g.fill();
  g.restore(); }
// cartoon pain lines around the top of a head (x, y = the head centre, r = the drawn head radius): short red strokes that throb, never on the face
export function throb(g, x, y, r, t, k = 1) { if (k <= 0) return; const q = 0.5 + 0.5 * sin(t * 14); g.save(); g.globalAlpha = cl(k); g.strokeStyle = '#E8283A'; g.lineCap = 'round'; g.lineWidth = max(3, 0.08 * r);
  for (const a of [-2.5, -2.0, -1.15, -0.65]) { const r0 = r * (1.15 + 0.04 * q), r1 = r * (1.38 + 0.16 * q); g.beginPath(); g.moveTo(x + cos(a) * r0, y + sin(a) * r0); g.lineTo(x + cos(a) * r1, y + sin(a) * r1); g.stroke(); } g.restore(); }
// a fist (plate px) drawn on top of a held prop: (x, y) = the hand, r = the person's head radius
export function fist(g, x, y, r, skin) { g.save(); g.fillStyle = skin; g.strokeStyle = INK; g.lineWidth = max(2, 0.035 * r); g.beginPath(); g.ellipse(x, y, 0.17 * r, 0.14 * r, 0, 0, 7); g.fill(); g.stroke();
  g.strokeStyle = shade(skin, -0.3); g.lineWidth = max(1.5, 0.02 * r); for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(x + i * 0.06 * r, y - 0.1 * r); g.lineTo(x + i * 0.06 * r, y - 0.02 * r); g.stroke(); } g.restore(); }
// a surgical cap + mask, drawn in head units inside the real.js head transform (c = the face centre line x)
export function capMask(g, c, cap, mask) { g.save(); g.fillStyle = cap; g.strokeStyle = INK; g.lineWidth = 1.2;
  g.beginPath(); g.ellipse(c * 0.3, -19, 31, 19, 0, PI, 2 * PI); g.lineTo(31 + c * 0.3, -15); g.lineTo(-31 + c * 0.3, -15); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(-31 + c * 0.3, -19, 62, 4);
  g.fillStyle = mask; g.beginPath(); g.roundRect(c - 15, 4, 29, 20, 6); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(60,110,140,0.6)'; g.lineWidth = 0.8; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(c - 13, 9 + i * 5); g.lineTo(c + 12, 9 + i * 5); g.stroke(); }
  g.strokeStyle = '#E8EEF2'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(c - 15, 8); g.lineTo(-24, 2); g.moveTo(c - 15, 20); g.lineTo(-24, 14); g.stroke(); g.restore(); }
// the cap + mask in plate px: H = the head centre (jointAt 'Hd'), rh = the drawn head radius, f = facing (1 right, -1 left)
export function capMaskPx(g, H, rh, f, cap, mask) { const [x, y] = H; g.save(); g.lineWidth = max(2, 0.035 * rh); g.strokeStyle = INK;
  g.fillStyle = cap; g.beginPath(); g.ellipse(x - f * 0.05 * rh, y - 0.42 * rh, 0.98 * rh, 0.6 * rh, 0, PI, 2 * PI); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = 'rgba(0,0,0,0.14)'; g.fillRect(x - f * 0.05 * rh - 0.98 * rh, y - 0.48 * rh, 1.96 * rh, 0.06 * rh);
  g.fillStyle = mask; g.beginPath(); g.roundRect(x + f * 0.22 * rh - 0.42 * rh, y + 0.22 * rh, 0.84 * rh, 0.52 * rh, 0.14 * rh); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(60,110,140,0.6)'; g.lineWidth = max(1.5, 0.02 * rh); for (let i = 0; i < 3; i++) { const yy = y + (0.34 + 0.12 * i) * rh; g.beginPath(); g.moveTo(x + f * 0.22 * rh - 0.36 * rh, yy); g.lineTo(x + f * 0.22 * rh + 0.36 * rh, yy); g.stroke(); }
  g.restore(); }
