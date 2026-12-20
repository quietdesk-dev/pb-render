// kit/lib/boards284.js (W6j 12-20): s284 "What If You Texted in the Bath" boards. Boards 1080x1920, u = s since the board started. No text. NO flashing: the current is a SOFT slow glow (alpha swing <= 0.25, <= 1.5 Hz).
// Facts (v3\s284-texted-in-the-bath\facts.md): an extension cord dropped into bath water puts house current through the water and the person in it.
//   cordBoard   rim close-up: his hand lays the charger end on the tub rim, the orange cord runs along the rim to the right edge (o.lay = s the hand sets it down)
//   knockBoard  same rim: his elbow swings in and bumps the cord, the charger slides off the rim and splashes into the foam (o.hit = s of the bump)
//   currentBoard side cut-away: wall socket, the cord to the water, soft zigzag current through the water to him (o.start = s it starts)
//   plugBoard   wall socket close-up: mom's hand yanks the plug out of the wall (o.yank = s of the yank)
//   heartBoard  ER monitor: a calm green heart line + a heart that pulses gently
import { INK, cl, ss, lerp, grain, vig, rad, lin, shade } from './boards.js';
const { sin, cos, max, min, PI, hypot } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const bg = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1300, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };
const ORANGE = '#FF8A1F';
const stroke2 = (g, w, c) => { g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = w + 10; g.stroke(); g.strokeStyle = c; g.lineWidth = w; g.stroke(); };
function cloud(g, x, y, s, c = '#F4F0FF') { g.fillStyle = INK; for (const [dx, dy, r] of [[-1, 0, 1], [0, -0.5, 1.3], [1.1, 0, 1], [0.2, 0.3, 1.2]]) { ell(g, x + dx * s * 60, y + dy * s * 60, s * 60 + 7, s * 52 + 7); g.fill(); } g.fillStyle = c; for (const [dx, dy, r] of [[-1, 0, 1], [0, -0.5, 1.3], [1.1, 0, 1], [0.2, 0.3, 1.2]]) { ell(g, x + dx * s * 60, y + dy * s * 60, s * 60, s * 52); g.fill(); } }
// the charger block (white plug body) at (x,y), angle a
function charger(g, x, y, a = 0, sc = 1) { g.save(); g.translate(x, y); g.rotate(a); g.scale(sc, sc); g.fillStyle = INK; rr(g, -78, -52, 156, 104, 22); g.fill(); g.fillStyle = '#F6F8FC'; rr(g, -70, -44, 140, 88, 16); g.fill(); g.fillStyle = '#C8D0DC'; rr(g, -70, 14, 140, 30, 12); g.fill(); g.fillStyle = ORANGE; ell(g, 52, -16, 9, 9); g.fill(); g.restore(); }
// a forearm + fist coming in from (x0,y0) to the hand at (x,y)
function arm(g, x0, y0, x, y, sk, sleeve, w = 120) { const a = Math.atan2(y - y0, x - x0), L = hypot(x - x0, y - y0); g.save(); g.translate(x0, y0); g.rotate(a); g.fillStyle = INK; rr(g, -20, -w / 2 - 6, L * 0.62 + 20, w + 12, w * 0.4); g.fill(); g.fillStyle = sleeve; rr(g, -14, -w / 2, L * 0.62 + 8, w, w * 0.36); g.fill();
  g.fillStyle = INK; rr(g, L * 0.55, -w * 0.42 - 6, L * 0.45 + 6, w * 0.84 + 12, w * 0.4); g.fill(); g.fillStyle = sk; rr(g, L * 0.56, -w * 0.42, L * 0.43, w * 0.84, w * 0.36); g.fill();
  g.fillStyle = shade(sk, -0.12); for (let i = 0; i < 3; i++) g.fillRect(L * 0.88, -w * 0.3 + i * w * 0.24, L * 0.08, 4); g.restore(); }
// ---- the tub rim close-up (water/foam above the rim band, pink tile + floor below) ----
function rimScene(g, u) {
  bg(g, '#8FD6F0', '#3C8FC0', 540, 600);
  g.fillStyle = '#7FD0EE'; g.fillRect(0, 0, 1080, 1130);
  for (let i = 0; i < 9; i++) cloud(g, 90 + i * 130 + 14 * sin(u * 0.9 + i), 330 + (i % 3) * 190 + 6 * sin(u * 1.1 + i * 2), 1.2 + (i % 2) * 0.35, i % 2 ? '#F0ECFF' : '#FFFFFF');
  g.fillStyle = INK; rr(g, -40, 1090, 1160, 210, 50); g.fill(); g.fillStyle = '#FFFFFF'; rr(g, -40, 1100, 1160, 192, 46); g.fill(); g.fillStyle = 'rgba(0,0,0,0.07)'; g.fillRect(0, 1230, 1080, 62);
  g.fillStyle = '#F06AA8'; g.fillRect(0, 1296, 1080, 640); g.strokeStyle = '#A8286A'; g.lineWidth = 6; for (let x = 0; x <= 1080; x += 180) { g.beginPath(); g.moveTo(x, 1296); g.lineTo(x, 1920); g.stroke(); } for (let y = 1296; y <= 1920; y += 180) { g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); }
}
// the orange cord along the rim from the right edge to (x,y) on the rim
function rimCord(g, x, y, sag = 0) { g.beginPath(); g.moveTo(1140, 1130); g.bezierCurveTo(960, 1196 + sag, 760, 1082 + sag, x, y); stroke2(g, 30, ORANGE); }
export function cordBoard(g, u, o = {}) {
  const lay = o.lay ?? 0.9, k = ss((u - lay + 0.7) / 0.7), kk = ss((u - lay - 0.3) / 0.6), sk = o.skin || '#C98A5E', sl = o.top || '#F2B233';
  rimScene(g, u);
  const hx = lerp(420, 360, k), hy = lerp(500, 1086, k);
  rimCord(g, 380, 1146, 0); charger(g, 380 + 10 * (1 - k), lerp(hy + 40, 1130, k), -0.08, 1.0);
  if (kk < 1) arm(g, lerp(300, 120, kk) - 80, lerp(-80, -240, kk), lerp(hx, 250, kk), lerp(hy, 420, kk), sk, sl, 150);
  g.fillStyle = 'rgba(0,0,0,0.12)'; ell(g, 380, 1210, 130, 22); g.fill();
  vig(g, 0.3, 520, 1300); grain(g, u); }
export function knockBoard(g, u, o = {}) {
  const hit = o.hit ?? 0.9, k = ss((u - hit + 0.6) / 0.6), sl = ss((u - hit - 0.05) / 0.45), sk = o.skin || '#C98A5E', top = o.top || '#F2B233';
  rimScene(g, u);
  // charger rests on the rim, then the bump slides it up over the edge into the foam and it splashes
  const cx = lerp(560, 470, sl), cy = sl < 0.5 ? lerp(1130, 1090, sl * 2) : lerp(1090, 780, ss((sl - 0.5) / 0.5)) , ca = sl * 2.2;
  rimCord(g, 560, 1146, 0);
  if (sl < 0.98) { g.beginPath(); g.moveTo(1140, 1130); g.bezierCurveTo(960, 1190, 800, 1090, cx, cy); stroke2(g, 30, ORANGE); charger(g, cx, cy, ca, 1); }
  else { g.beginPath(); g.moveTo(1140, 1130); g.bezierCurveTo(960, 1190, 760, 1080, 470, 770); stroke2(g, 30, ORANGE); }
  const sp = ss((u - hit - 0.55) / 0.6); if (sp > 0 && sp < 1) { g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 6; for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI, d = 40 + 190 * sp, r = 22 * (1 - sp) + 4; ell(g, 470 + cos(a) * d * 1.2, 770 + sin(a) * d * 0.8 - 160 * sin(PI * sp) * (i % 2), r, r); g.fill(); g.stroke(); } g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 10; ell(g, 470, 780, 60 + 260 * sp, 28 + 100 * sp); g.stroke(); }
  // his elbow swings in from the right and bumps the cord
  const ex = lerp(1260, 760, k) + 40 * sin(u * 2), ey = lerp(500, 1040, k);
  arm(g, 1300, 200, ex, ey, sk, top, 160);
  vig(g, 0.3, 520, 1300); grain(g, u); }
export function currentBoard(g, u, o = {}) {
  const st = o.start ?? 0.5, k = ss((u - st) / 0.5), sk = o.skin || '#C98A5E', hair = o.hair || '#2A1A10', top = o.top || '#F2B233', pulse = 0.5 + 0.25 * sin(u * 8);
  bg(g, '#FFD9A0', '#C07A5A', 540, 900);
  g.fillStyle = '#F6C58A'; g.fillRect(0, 0, 1080, 1920); g.fillStyle = 'rgba(0,0,0,0.05)'; for (let x = 0; x < 1080; x += 120) g.fillRect(x, 0, 60, 1920);
  // wall socket + plug at the left, the cord runs to the tub
  g.fillStyle = INK; rr(g, 40, 1000, 150, 200, 26); g.fill(); g.fillStyle = '#FFFFFF'; rr(g, 50, 1010, 130, 180, 20); g.fill(); g.fillStyle = INK; rr(g, 86, 1060, 14, 46, 5); g.fill(); rr(g, 130, 1060, 14, 46, 5); g.fill();
  g.beginPath(); g.moveTo(190, 1100); g.bezierCurveTo(300, 1180, 330, 1300, 420, 1290); stroke2(g, 26, ORANGE);
  // the tub (side cut-away), water, foam, him
  g.fillStyle = INK; rr(g, 230, 1000, 800, 640, 90); g.fill(); g.fillStyle = '#FFFFFF'; rr(g, 242, 1012, 776, 616, 80); g.fill();
  g.fillStyle = '#5CC4EE'; rr(g, 262, 1090, 736, 520, 64); g.fill(); g.fillStyle = 'rgba(255,255,255,0.28)'; ell(g, 600, 1100, 330, 18); g.fill();
  g.save(); g.translate(640, 1040);   // him: head + shoulders above the foam
  g.fillStyle = INK; ell(g, 0, -200, 126, 138); g.fill(); g.fillStyle = sk; ell(g, 0, -200, 118, 130); g.fill(); g.fillStyle = hair; g.beginPath(); g.ellipse(0, -258, 120, 74, 0, PI, 2 * PI); g.fill();
  g.fillStyle = INK; ell(g, -42, -196, 11, 15); g.fill(); ell(g, 42, -196, 11, 15); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.ellipse(0, -140, 26, 18, 0, 0, 7); g.stroke();
  g.fillStyle = INK; rr(g, -190, -90, 380, 200, 90); g.fill(); g.fillStyle = top; rr(g, -180, -80, 360, 190, 84); g.fill(); g.restore();
  for (let i = 0; i < 6; i++) cloud(g, 330 + i * 120, 1120 + (i % 2) * 20, 0.8, i % 2 ? '#F0ECFF' : '#FFFFFF');
  // the current: soft glowing zigzag lines from the cord end through the water to him (slow pulse, never a flash)
  if (k > 0) {
    const pts = [[420, 1290], [500, 1230], [540, 1330], [610, 1200], [650, 1290], [690, 1160], [700, 1100]];
    for (let w = 0; w < 3; w++) { g.beginPath(); pts.forEach(([x, y], i) => { const j = (w - 1) * 34 + 5 * sin(u * 5 + i + w); i ? g.lineTo(x + j, y + (w - 1) * 12) : g.moveTo(x + j, y); }); g.strokeStyle = `rgba(255,236,120,${(0.25 + 0.2 * pulse) * k})`; g.lineWidth = 44; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); g.strokeStyle = `rgba(255,250,200,${(0.7 + 0.2 * pulse) * k})`; g.lineWidth = 12; g.stroke(); }
    g.fillStyle = rad(g, 640, 980, 40, 360, [[0, `rgba(255,240,140,${0.35 * k * pulse})`], [1, 'rgba(255,240,140,0)']]); g.fillRect(200, 640, 880, 700);
    g.strokeStyle = INK; g.lineWidth = 8; g.lineCap = 'round'; for (const [dx, dy, s] of [[-190, -120, -1], [190, -140, 1], [-210, 0, -1], [214, -10, 1]]) { g.beginPath(); g.moveTo(640 + dx, 1040 + dy); g.lineTo(640 + dx + s * 40, 1040 + dy - 20); g.lineTo(640 + dx + s * 28, 1040 + dy + 10); g.lineTo(640 + dx + s * 66, 1040 + dy - 6); g.stroke(); }
  }
  vig(g, 0.3, 520, 1300); grain(g, u); }
export function plugBoard(g, u, o = {}) {
  const yk = o.yank ?? 0.7, k = ss((u - yk + 0.5) / 0.5), po = ss((u - yk) / 0.25), sk = o.skin || '#C98A5E', sl = o.top || '#E8704A';
  bg(g, '#FFE2B0', '#D8946A', 540, 900); g.fillStyle = 'rgba(0,0,0,0.05)'; for (let x = 0; x < 1080; x += 120) g.fillRect(x, 0, 60, 1920);
  // wall socket (the plug is in it, then it pulls out)
  g.fillStyle = INK; rr(g, 340, 760, 400, 460, 50); g.fill(); g.fillStyle = '#FFFFFF'; rr(g, 354, 774, 372, 432, 42); g.fill(); g.fillStyle = INK; ell(g, 540, 900, 12, 12); g.fill(); ell(g, 540, 1090, 12, 12); g.fill();
  g.fillStyle = INK; rr(g, 440, 950, 22, 64, 7); g.fill(); rr(g, 618, 950, 22, 64, 7); g.fill();
  const pxx = lerp(540, 540 + 520, po), pyy = lerp(1000, 940, po), ax = lerp(1300, pxx + 130, k) + 0;
  // the plug body + the cord (it whips slack after the yank)
  g.beginPath(); g.moveTo(pxx, pyy); g.bezierCurveTo(pxx + 120, pyy + 160 + 80 * po, pxx + 260, pyy + 340 - 120 * po, 1160, 1500 + 40 * sin(u * 6) * po); stroke2(g, 30, ORANGE);
  g.save(); g.translate(pxx, pyy); g.rotate(-0.1 * po); g.fillStyle = INK; rr(g, -100, -82, 200, 164, 30); g.fill(); g.fillStyle = '#F6F8FC'; rr(g, -92, -74, 184, 148, 24); g.fill(); g.fillStyle = '#C8D0DC'; rr(g, -92, 20, 184, 54, 18); g.fill(); g.restore();
  arm(g, lerp(1500, 1180, k), lerp(300, 520, k), pxx + 60 + 30 * po, pyy - 30, sk, sl, 170);
  if (po > 0 && po < 1) { g.fillStyle = `rgba(255,255,255,${0.8 * (1 - po)})`; for (let i = 0; i < 5; i++) { ell(g, 560 + i * 36, 980 - po * 160 + (i % 2) * 40, 40 * (1 - po * 0.3), 30); g.fill(); } }
  vig(g, 0.3, 520, 1300); grain(g, u); }
export function heartBoard(g, u, o = {}) {
  bg(g, '#CFE8F2', '#5A8DA8', 540, 900);
  g.fillStyle = INK; rr(g, 120, 380, 840, 1100, 70); g.fill(); g.fillStyle = '#E4EBF0'; rr(g, 134, 394, 812, 1072, 60); g.fill();
  g.fillStyle = INK; rr(g, 190, 470, 700, 640, 36); g.fill(); g.fillStyle = '#062A1A'; rr(g, 202, 482, 676, 616, 28); g.fill();
  // steady heart trace scrolling left, a calm heart that pulses gently
  g.strokeStyle = '#3CF08A'; g.lineWidth = 10; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath();
  for (let i = 0; i <= 120; i++) { const x = 210 + i * 5.5, ph = (((x - 210) / 330) - u * 0.55) % 1, p = ph < 0 ? ph + 1 : ph, y = 880 - (p > 0.40 && p < 0.44 ? -50 : p > 0.44 && p < 0.5 ? 220 * Math.sin((p - 0.44) / 0.06 * PI) : p > 0.5 && p < 0.54 ? -90 * Math.sin((p - 0.5) / 0.04 * PI) : p > 0.68 && p < 0.8 ? 40 * Math.sin((p - 0.68) / 0.12 * PI) : 0); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  const hb = 1 + 0.08 * max(0, sin(u * 5.2)); g.save(); g.translate(540, 640); g.scale(hb, hb); g.fillStyle = '#FF4F6E'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(0, 70); g.bezierCurveTo(-120, -10, -80, -80, 0, -30); g.bezierCurveTo(80, -80, 120, -10, 0, 70); g.fill(); g.stroke(); g.restore();
  g.fillStyle = '#3CF08A'; for (let i = 0; i < 4; i++) { ell(g, 260 + i * 60, 1060, 12, 12); g.fill(); }
  g.fillStyle = INK; rr(g, 280, 1160, 520, 180, 30); g.fill(); g.fillStyle = '#9AA6B0'; for (let i = 0; i < 3; i++) { ell(g, 360 + i * 180, 1250, 40, 40); g.fill(); }
  g.fillStyle = INK; rr(g, 520, 1480, 40, 300, 14); g.fill();
  vig(g, 0.3, 520, 1300); grain(g, u); }
// the punchline card: a big phone, water dripping off it, and a blue water-drop badge with a check (no text). k = 0..1 appear
export function phoneCard(g, cx, cy, W, k, t = 0) { if (k <= 0) return; const H = W * 1.9; g.save(); g.translate(cx, cy); g.scale(0.7 + 0.3 * k, 0.7 + 0.3 * k); g.globalAlpha = k; g.rotate(-0.06);
  g.fillStyle = INK; rr(g, -W / 2 - 10, -H / 2 - 10, W + 20, H + 20, W * 0.16); g.fill(); g.fillStyle = '#E8ECF2'; rr(g, -W / 2, -H / 2, W, H, W * 0.13); g.fill(); g.fillStyle = '#12243C'; rr(g, -W * 0.44, -H * 0.45, W * 0.88, H * 0.9, W * 0.08); g.fill();
  g.fillStyle = '#2E86E8'; g.beginPath(); g.moveTo(0, -H * 0.3); g.bezierCurveTo(W * 0.34, H * 0.02, W * 0.26, H * 0.2, 0, H * 0.2); g.bezierCurveTo(-W * 0.26, H * 0.2, -W * 0.34, H * 0.02, 0, -H * 0.3); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  g.strokeStyle = '#FFFFFF'; g.lineWidth = W * 0.07; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-W * 0.14, -H * 0.02); g.lineTo(-W * 0.03, H * 0.08); g.lineTo(W * 0.16, -H * 0.12); g.stroke();
  g.fillStyle = 'rgba(120,200,255,0.9)'; g.strokeStyle = INK; g.lineWidth = 4; for (let i = 0; i < 5; i++) { const ph = ((t * 1.3 + i * 0.37) % 1), x = (-0.36 + i * 0.18) * W, y = H / 2 + ph * W * 0.5; g.beginPath(); g.ellipse(x, y, W * 0.035, W * 0.055, 0, 0, 7); g.fill(); g.stroke(); }
  g.restore(); }
export function phoneBoard(g, u, o = {}) { bg(g, '#9CE0F4', '#2E7FB8', 540, 900); for (let i = 0; i < 7; i++) { g.fillStyle = 'rgba(255,255,255,0.35)'; ell(g, 140 + i * 140 + 12 * sin(u * 1.5 + i), 300 + (i % 3) * 420 + 20 * sin(u * 1.1 + i), 44, 44); g.fill(); } phoneCard(g, 540, 930, 540, ss(u / 0.3), u); vig(g, 0.3, 520, 1300); grain(g, u); }
// W6l 12-20: the punchline phone HELD in his hand (plate coords): (hx,hy) = his fist, r = head radius, k = 0..1 appear. Big, dripping, a green check + water drop on the screen, fingers wrap the lower body, a thumb on the screen edge. No floating card.
export function phoneHeld(g, hx, hy, r, k, t = 0, sk = '#C98A5E') { if (k <= 0) return; const W = 1.5 * r, H = 2.7 * r, cx = hx + 0.1 * r, cy = hy - 0.42 * H + 0.32 * r;
  g.save(); g.globalAlpha = Math.min(1, k * 2); g.translate(cx, cy); g.rotate(-0.07); g.scale(0.85 + 0.15 * k, 0.85 + 0.15 * k);
  g.fillStyle = INK; rr(g, -W / 2 - 9, -H / 2 - 9, W + 18, H + 18, W * 0.16); g.fill(); g.fillStyle = '#E8ECF2'; rr(g, -W / 2, -H / 2, W, H, W * 0.13); g.fill(); g.fillStyle = '#12243C'; rr(g, -W * 0.44, -H * 0.46, W * 0.88, H * 0.92, W * 0.08); g.fill();
  g.fillStyle = '#2FB36B'; ell(g, 0, -H * 0.06, W * 0.3, W * 0.3); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  g.strokeStyle = '#FFFFFF'; g.lineWidth = W * 0.07; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-W * 0.14, -H * 0.05); g.lineTo(-W * 0.03, H * 0.03); g.lineTo(W * 0.16, -H * 0.14); g.stroke();
  g.fillStyle = '#6EC8F8'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(0, H * 0.2); g.bezierCurveTo(W * 0.14, H * 0.29, W * 0.11, H * 0.36, 0, H * 0.36); g.bezierCurveTo(-W * 0.11, H * 0.36, -W * 0.14, H * 0.29, 0, H * 0.2); g.fill(); g.stroke();
  g.fillStyle = 'rgba(140,215,255,0.95)'; for (const [x, y] of [[-0.3, -0.38], [0.28, -0.3], [-0.34, 0.1], [0.33, 0.18]]) { ell(g, x * W, y * H, W * 0.035, W * 0.05); g.fill(); }
  g.restore();
  // the hand: four fingers across the lower body, a thumb up the left edge (drawn over the phone)
  g.save(); g.translate(hx, hy); g.rotate(-0.07); g.fillStyle = INK; for (let i = 0; i < 4; i++) { rr(g, -0.6 * W - 6, -0.3 * r + i * 0.3 * r - 6, 1.2 * W + 12, 0.3 * r + 12, 0.15 * r); g.fill(); }
  g.fillStyle = sk; for (let i = 0; i < 4; i++) { rr(g, -0.6 * W, -0.3 * r + i * 0.3 * r, 1.2 * W - 4, 0.3 * r, 0.15 * r); g.fill(); }
  g.fillStyle = INK; rr(g, -0.62 * W - 6, -0.9 * r - 6, 0.34 * W + 12, 1.0 * r + 12, 0.17 * W); g.fill(); g.fillStyle = sk; rr(g, -0.62 * W, -0.9 * r, 0.34 * W, 1.0 * r, 0.17 * W); g.fill(); g.restore();
  g.save(); g.fillStyle = 'rgba(120,200,255,0.9)'; g.strokeStyle = INK; g.lineWidth = 4; for (let i = 0; i < 5; i++) { const ph = (((t * 1.3 + i * 0.37) % 1) + 1) % 1, x = hx + (-0.34 + i * 0.17) * W, y = cy + H / 2 + ph * 1.1 * r + 0.1 * r; g.globalAlpha = Math.min(1, k * 2) * (1 - ph * 0.5); ell(g, x, y, W * 0.035, W * 0.055); g.fill(); g.stroke(); } g.restore(); }
// W6l: knock then shock as ONE board (the creator hates the same tub picture coming back): the rim close-up until o.split, then the side cut-away with the soft current.
export function shockBoard(g, u, o = {}) { const sp = o.split ?? 1.75; if (u < sp) knockBoard(g, u, o); else currentBoard(g, u - sp, { ...o, start: 0.15 }); }
