// kit/lib/boards205.js (B7, 2026-12-17): the s205 "cracked neck" boards + props. Boards: 1080x1920, u = s since the board started. Facts: v3/s205-cracked-neck/facts.md.
//   arteryBoard  INSIDE HIS NECK (a real inside world, not an x-ray box): muscle walls, the spine column, the red artery climbing through it to the brain glowing at the top;
//                at o.tearAt a tiny tear rips open in the artery wall (flash), labels ARTERY / BRAIN / TEAR.
//   clotBoard    inside the artery (a tunnel up to the brain): blood cells stream up, the torn flap on the wall, a dark clot builds on it and the stream narrows (CLOT).
//   numbBoard    his left hand on the coral couch cushion: the color drains from the sleeve down to the fingers (pins and needles), the keys slip and fall. LEFT SIDE NUMB.
//   ctBoard      the ER reading screen: a brain CT slice scans in, a bright clot spot + the dark patch it starves get circled red: CLOT.
//   jarBoard     the gag: a giant stuck pickle jar on a kitchen counter, HIS face on the lid, two big hands wrench it, the lid snaps (burst lines).
// Props (plate px): crackBurst, bubble (scrambled words), carKeys, traffic (cars + brake lights in the car_v POV), monitorBlip.
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin } from './boards.js';
import { glow } from '../wide/v3cplates.js';
const { sin, cos, max, min, PI, abs } = Math;
const T = (g, s, x, y, px, col = '#FFFFFF', o = {}) => { g.save(); g.font = `900 ${px}px "Arial Black", Arial`; g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; if (o.stroke) { g.lineWidth = o.stroke; g.strokeStyle = INK; g.lineJoin = 'round'; g.strokeText(s, x, y); } g.fillStyle = col; g.fillText(s, x, y); g.restore(); };
const arrow = (g, x0, y0, x1, y1, col = '#FFFFFF', w = 12) => { const a = Math.atan2(y1 - y0, x1 - x0); g.save(); g.lineCap = 'round'; for (const [c, lw] of [[INK, w + 10], [col, w]]) { g.strokeStyle = c; g.fillStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 - cos(a) * 24, y1 - sin(a) * 24); g.stroke();
  const s = lw === w ? 1 : 1.35; g.beginPath(); g.moveTo(x1 + cos(a) * 6 * s, y1 + sin(a) * 6 * s); g.lineTo(x1 - cos(a - 0.5) * 46 * s, y1 - sin(a - 0.5) * 46 * s); g.lineTo(x1 - cos(a + 0.5) * 46 * s, y1 - sin(a + 0.5) * 46 * s); g.fill(); } g.restore(); };
const HERO = { skin: '#B97C55', dk: '#8A5638', hair: '#1A1412', top: '#F2C230' };

// ---------- props ----------
export function crackBurst(g, x, y, r, k, rot = 0) { if (k <= 0 || k >= 1) return; const a = sin(k * PI); g.save(); g.translate(x, y); g.rotate(rot); g.lineCap = 'round';
  for (let i = 0; i < 8; i++) { const an = i / 8 * 2 * PI + 0.2, r0 = r * (0.35 + 0.5 * k), r1 = r * (0.8 + 0.9 * k); for (const [c, lw] of [[INK, r * 0.16], ['#FFF6C8', r * 0.09]]) { g.strokeStyle = c; g.globalAlpha = a; g.lineWidth = lw;
    g.beginPath(); g.moveTo(cos(an) * r0, sin(an) * r0); g.lineTo(cos(an + 0.08) * (r0 + r1) / 2, sin(an + 0.08) * (r0 + r1) / 2); g.lineTo(cos(an) * r1, sin(an) * r1); g.stroke(); } }
  glow(g, 0, 0, r * 1.4, 'rgba(255,250,210,0.9)', 0.7 * a); g.restore(); }
// a speech bubble whose letters wobble, swap and melt (slurred words); tail toward (tx, ty)
export function bubble(g, x, y, s, k, u, tx, ty, txt = 'HEBB... FFR HEBLP!!') { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(s * (0.6 + 0.4 * ss(k)), s * (0.6 + 0.4 * ss(k))); g.globalAlpha = cl(k * 2);
  const W = 520, H = 230; g.fillStyle = INK; g.beginPath(); g.ellipse(0, 0, W / 2 + 12, H / 2 + 12, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(-60, 60); g.lineTo((tx - x) / s, (ty - y) / s); g.lineTo(40, 80); g.fill();
  g.fillStyle = '#FFFDF4'; g.beginPath(); g.ellipse(0, 0, W / 2, H / 2, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(-50, 70); g.lineTo((tx - x) / s * 0.97, (ty - y) / s * 0.97); g.lineTo(30, 86); g.fill();
  const ch = txt.split(''), n = ch.length; g.font = '900 64px "Arial Black", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let i = 0; i < n; i++) { const xx = -W * 0.4 + (i / (n - 1)) * W * 0.8, wob = sin(u * 9 + i * 1.7), yy = (i % 2 ? 22 : -26) + 10 * wob; g.save(); g.translate(xx, yy); g.rotate(0.35 * sin(u * 6 + i * 2.3)); g.scale(1 + 0.25 * sin(u * 7 + i), 1 - 0.2 * sin(u * 5 + i));
    g.fillStyle = i % 3 === 0 ? '#E8302A' : '#2A2440'; g.fillText(ch[i], 0, 0); g.restore(); } g.restore(); }
export function carKeys(g, x, y, s, rot = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(rot); g.lineWidth = 7; g.strokeStyle = INK; g.fillStyle = '#C8CCD4';
  g.beginPath(); g.arc(0, 0, 26, 0, 7); g.stroke(); g.strokeStyle = '#D8DCE4'; g.lineWidth = 4; g.stroke();
  for (const [a, c] of [[0.5, '#D8B040'], [1.4, '#C8CCD4']]) { g.save(); g.rotate(a); g.fillStyle = INK; g.beginPath(); g.roundRect(20, -14, 92, 28, 8); g.fill(); g.fillStyle = c; g.beginPath(); g.roundRect(24, -10, 84, 20, 6); g.fill(); g.restore(); }
  g.fillStyle = INK; g.beginPath(); g.roundRect(-74, 10, 56, 74, 14); g.fill(); g.fillStyle = '#2A3A6A'; g.beginPath(); g.roundRect(-70, 14, 48, 66, 11); g.fill(); g.fillStyle = '#E8302A'; g.beginPath(); g.arc(-46, 36, 8, 0, 7); g.fill(); g.restore(); }
// the jam ahead (car_v POV, plate px): rows of car backs from near to far along the road, brake lights glowing, a soft flicker as they creep
export function traffic(g, near, far, u, sc = 1) { for (let i = 7; i >= 0; i--) { const q = i / 7, x = lerp(near[0], far[0], q) + (i % 2 ? 70 : -60) * (1 - q) * sc, y = lerp(near[1], far[1], q) + 4 * sin(u * 2 + i), s = lerp(1.0, 0.16, q ** 0.7) * sc;
  for (const lane of [0]) { const lx = x, col = ['#E8E2D8', '#3A6AD8', '#2A2A30', '#D83A3A', '#F2C230', '#5AA85A', '#8A8A94', '#F28A3A'][(i * 3 + lane * 5) % 8];
    g.save(); g.translate(lx, y); g.scale(s, s); g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.ellipse(0, 150, 300, 40, 0, 0, 7); g.fill();
    g.fillStyle = INK; g.beginPath(); g.roundRect(-290, -170, 580, 330, 50); g.fill(); g.fillStyle = col; g.beginPath(); g.roundRect(-278, -40, 556, 186, 40); g.fill(); g.beginPath(); g.roundRect(-220, -160, 440, 140, 46); g.fill();
    g.fillStyle = '#5A7A9A'; g.beginPath(); g.roundRect(-196, -142, 392, 104, 30); g.fill(); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(-150, -132, 80, 84);
    g.fillStyle = '#F4F0E6'; g.fillRect(-70, 40, 140, 44); g.fillStyle = INK; g.fillRect(-290, 110, 580, 20);
    const br = 0.75 + 0.25 * sin(u * 3 + i + lane); for (const d of [-1, 1]) { g.fillStyle = INK; g.beginPath(); g.roundRect(d * 205 - 62, -14, 124, 56, 14); g.fill(); g.fillStyle = '#FF2A1A'; g.beginPath(); g.roundRect(d * 205 - 54, -8, 108, 44, 10); g.fill(); glow(g, d * 205, 14, 220, 'rgba(255,40,20,0.9)', 0.7 * br); }
    g.restore(); } } }
export function monitorBlip(g, x, y, w, h, u, fast = 1) { g.save(); g.fillStyle = 'rgba(10,30,20,0.85)'; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 12); g.fill(); g.strokeStyle = '#3CF08A'; g.lineWidth = max(3, h * 0.05); g.beginPath();
  for (let i = 0; i <= 40; i++) { const q = i / 40, ph = fr(q * 2 - u * fast), v = ph < 0.08 ? -sin(ph / 0.08 * PI) * 0.8 : ph < 0.12 ? 0.3 * sin((ph - 0.08) / 0.04 * PI) : 0; const xx = x - w * 0.45 + q * w * 0.9, yy = y + v * h * 0.4; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); g.restore(); }

// ---------- boards ----------
// shared inside-the-neck world: muscle walls (fibers + light), the spine column at the left, the artery climbing to the brain
function neckWorld(g, u, pulse) { g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#7A1A2E'], [0.45, '#B23A3E'], [1, '#6A1424']]); g.fillRect(0, 0, 1080, 1920);
  g.save(); for (let i = 0; i < 26; i++) { const x = rnd(i) * 1080, w = 40 + 50 * rnd(i + 2); g.strokeStyle = i % 2 ? 'rgba(255,150,140,0.18)' : 'rgba(60,0,20,0.25)'; g.lineWidth = w * 0.3; g.beginPath(); g.moveTo(x, 1920); g.bezierCurveTo(x + 60 * sin(i), 1300, x - 80 * cos(i), 700, x + 30, 380); g.stroke(); } g.restore();
  // the brain at the top: pink folds, lit
  g.save(); glow(g, 600, 230, 640, 'rgba(255,190,200,0.85)', 0.8); g.fillStyle = INK; g.beginPath(); g.ellipse(600, 170, 560, 300, 0, 0, 7); g.fill(); g.fillStyle = lin(g, 0, -130, 0, 470, [[0, '#FFC8D0'], [1, '#E87A92']]); g.beginPath(); g.ellipse(600, 170, 544, 284, 0, 0, 7); g.fill();
  g.strokeStyle = 'rgba(150,40,70,0.55)'; g.lineWidth = 12; g.lineCap = 'round'; for (let i = 0; i < 9; i++) { g.beginPath(); const y0 = 40 + i * 42; for (let x = 120; x <= 1080; x += 40) g.lineTo(x, y0 + 22 * sin(x / 37 + i * 2.1)); g.stroke(); } g.restore();
  // the spine column (vertebrae stacked, bone shading) at the left
  for (let i = 0; i < 6; i++) { const y = 560 + i * 240; g.fillStyle = INK; g.beginPath(); g.roundRect(70, y, 330, 190, 40); g.fill(); g.fillStyle = lin(g, 80, 0, 390, 0, [[0, '#F4EAD6'], [0.6, '#E2D2B0'], [1, '#B8A47E']]); g.beginPath(); g.roundRect(80, y + 10, 310, 170, 34); g.fill();
    g.fillStyle = '#C86A6E'; g.fillRect(90, y + 196, 290, 34); g.fillStyle = INK; g.beginPath(); g.roundRect(380, y + 50, 150, 90, 30); g.fill(); g.fillStyle = '#E8D8B8'; g.beginPath(); g.roundRect(388, y + 58, 134, 74, 24); g.fill(); }
  // the artery: a thick red tube that climbs through the little bone rings and bends into the brain
  const P = (q) => { const y = lerp(1960, 330, q); return [470 + 40 * sin(q * 7) + (q > 0.85 ? (q - 0.85) * 900 : 0), y]; };
  const wd = 70 * (1 + 0.06 * pulse); g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; for (const [c, lw] of [[INK, wd + 20], ['#C81E2A', wd], ['#F2585A', wd * 0.45], ['rgba(255,220,220,0.7)', wd * 0.12]]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); for (let i = 0; i <= 60; i++) { const [x, y] = P(i / 60); i ? g.lineTo(x - (lw < wd * 0.5 ? wd * 0.18 : 0), y) : g.moveTo(x, y); } g.stroke(); } g.restore();
  // blood flow dashes up the tube
  g.save(); g.fillStyle = 'rgba(255,200,200,0.85)'; for (let i = 0; i < 14; i++) { const q = fr(i / 14 + u * 0.35), [x, y] = P(q); g.beginPath(); g.ellipse(x + 8, y, 10, 22, 0, 0, 7); g.fill(); } g.restore();
  return P; }
export function arteryBoard(g, u, o = {}) { const tear = ss((u - (o.tearAt ?? 0.8)) / 0.25), P = neckWorld(g, u, sin(u * 7));
  const [tx, ty] = P(0.42);
  if (tear > 0) { g.save(); g.translate(tx + 28, ty); g.fillStyle = '#3A0610'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(0, -70 * tear); for (let i = 0; i <= 6; i++) g.lineTo((i % 2 ? 16 : -4) * tear, -70 * tear + i * 140 * tear / 6); g.lineTo(-18 * tear, 0); g.closePath(); g.fill(); g.stroke(); g.restore();
    const fl = u - (o.tearAt ?? 0.8); if (fl > 0 && fl < 0.35) glow(g, tx + 30, ty, 300, 'rgba(255,255,220,0.95)', 1 - fl / 0.35); }
  g.globalAlpha = ss(u / 0.3); T(g, 'BRAIN', 820, 520, 76, '#FFFFFF', { stroke: 16 }); g.globalAlpha = 1;
  const la = ss((u - (o.arteryAt ?? 1.7)) / 0.3); if (la > 0) { g.globalAlpha = la; T(g, 'ARTERY', 800, 1500, 80, '#FFE24A', { stroke: 16 }); arrow(g, 720, 1440, P(0.3)[0] + 60, P(0.3)[1] + 30, '#FFE24A'); g.globalAlpha = 1; }
  if (tear > 0) { g.globalAlpha = tear; T(g, 'TEAR', 830, ty - 40, 96, '#FF5A3A', { stroke: 18 }); arrow(g, 720, ty - 30, tx + 60, ty, '#FF5A3A', 14); g.globalAlpha = 1; }
  grain(g, u); vig(g, 0.35); }
export function clotBoard(g, u, o = {}) { const k = ss(u / 1.3), X0 = 170, X1 = 910, ty = 1060;
  g.fillStyle = lin(g, 0, 0, 1080, 0, [[0, '#5A0A1A'], [0.5, '#A8182A'], [1, '#5A0A1A']]); g.fillRect(0, 0, 1080, 1920);
  // the tunnel walls (ribbed, lit from the middle), the lumen glow
  for (const [x, d] of [[X0, -1], [X1, 1]]) { g.fillStyle = lin(g, x, 0, x + d * 170, 0, [[0, '#E8505A'], [1, '#7A1022']]); g.fillRect(min(x, x + d * 170), 0, 170, 1920); for (let i = 0; i < 16; i++) { g.strokeStyle = 'rgba(255,170,170,0.3)'; g.lineWidth = 10; g.beginPath(); const y = fr(i / 16 + u * 0.05) * 1920; g.moveTo(x, y); g.quadraticCurveTo(x + d * 80, y - 40, x + d * 170, y - 10); g.stroke(); } }
  glow(g, 540, 300, 600, 'rgba(255,210,200,0.6)', 0.6); T(g, 'TO THE BRAIN', 540, 170, 64, '#FFFFFF', { stroke: 14 }); arrow(g, 540, 330, 540, 240, '#FFFFFF', 12);
  // the torn flap on the right wall
  g.fillStyle = INK; g.beginPath(); g.moveTo(X1, ty - 120); g.quadraticCurveTo(X1 - 120, ty - 40, X1 - 90, ty + 140); g.lineTo(X1, ty + 60); g.fill(); g.fillStyle = '#F06A70'; g.beginPath(); g.moveTo(X1, ty - 104); g.quadraticCurveTo(X1 - 106, ty - 36, X1 - 84, ty + 124); g.lineTo(X1, ty + 50); g.fill();
  // the clot: lumps + fibrin strands that grow off the flap toward the middle
  const R = 60 + 300 * k; g.save(); for (let i = 0; i < 14; i++) { const a = rnd(i) * PI - PI / 2, d = R * (0.3 + 0.6 * rnd(i + 4)), x = X1 - 40 - abs(cos(a)) * d, y = ty + sin(a) * d * 0.9, rr = (30 + 50 * rnd(i + 8)) * (0.4 + 0.6 * k);
    g.fillStyle = INK; g.beginPath(); g.arc(x, y, rr + 7, 0, 7); g.fill(); g.fillStyle = i % 3 ? '#5A0814' : '#7A1220'; g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); g.fillStyle = 'rgba(255,150,150,0.25)'; g.beginPath(); g.arc(x - rr * 0.3, y - rr * 0.3, rr * 0.35, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(255,236,220,0.75)'; g.lineWidth = 5; for (let i = 0; i < 12; i++) { g.beginPath(); const y = ty - R * 0.8 + i * R * 0.15; g.moveTo(X1 - 20, y); g.bezierCurveTo(X1 - R * 0.6, y - 40, X1 - R * 0.9, y + 40, X1 - R * (0.8 + 0.3 * rnd(i)), y + 20 * sin(u * 3 + i)); g.stroke(); } g.restore();
  // blood cells: stream up; the ones near the clot slow down and pile up
  const gap = X1 - 40 - R * 0.95; for (let i = 0; i < 34; i++) { const lane = rnd(i + 1), x0 = lerp(X0 + 60, X1 - 60, lane), stuck = x0 > gap - 30, q = fr(rnd(i) + u * (stuck ? 0.08 : 0.42)), y = 1980 - q * 2100;
    const x = stuck && abs(y - ty) < R ? min(x0, gap - 20 + 20 * rnd(i)) : x0, s = 1 + 0.15 * sin(u * 4 + i); g.save(); g.translate(x, y); g.rotate(i); g.fillStyle = INK; g.beginPath(); g.ellipse(0, 0, 44 * s, 28 * s, 0, 0, 7); g.fill(); g.fillStyle = '#E8303A'; g.beginPath(); g.ellipse(0, 0, 38 * s, 22 * s, 0, 0, 7); g.fill(); g.fillStyle = '#A8121E'; g.beginPath(); g.ellipse(0, 0, 16 * s, 8 * s, 0, 0, 7); g.fill(); g.restore(); }
  const lk = ss((u - 0.35) / 0.3); if (lk > 0) { g.globalAlpha = lk; T(g, 'CLOT', 470, ty - 420, 120, '#FFE24A', { stroke: 20 }); arrow(g, 560, ty - 340, X1 - R * 0.6, ty - 60, '#FFE24A', 14); g.globalAlpha = 1; }
  grain(g, u); vig(g, 0.35); }
export function numbBoard(g, u, o = {}) { const k = ss((u - 0.15) / 1.0), drop = ss((u - (o.dropAt ?? 0.6)) / 0.45);
  // the coral couch cushion (tufted, stitched, lit from the lamp at the top right)
  g.fillStyle = lin(g, 0, 0, 1080, 1920, [[0, '#FF8A6A'], [0.6, '#E8503A'], [1, '#A82A2A']]); g.fillRect(0, 0, 1080, 1920); for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) { const x = 140 + i * 270, y = 200 + j * 320; g.fillStyle = 'rgba(120,20,20,0.35)'; g.beginPath(); g.arc(x, y, 18, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,200,180,0.25)'; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 60, 0.5, 2.2); g.stroke(); }
  glow(g, 900, 200, 700, 'rgba(255,230,180,0.6)', 0.5);
  // the arm from the yellow sleeve (top left) down to the hand (low right); the skin drains toward grey-blue from the shoulder down (k)
  const sk = (q) => { const d = cl(k * 1.6 - q * 0.6); return `rgb(${Math.round(lerp(185, 150, d))},${Math.round(lerp(124, 150, d))},${Math.round(lerp(85, 178, d))})`; };
  g.save(); g.translate(420, 960); g.rotate(0.62); g.fillStyle = INK; g.beginPath(); g.roundRect(-760, -170, 1180, 340, 170); g.fill(); g.fillStyle = lin(g, -760, 0, 420, 0, [[0, sk(0)], [0.5, sk(0.5)], [1, sk(1)]]); g.beginPath(); g.roundRect(-748, -158, 1156, 316, 158); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.16)'; g.beginPath(); g.roundRect(-700, -140, 1060, 70, 35); g.fill();
  g.fillStyle = INK; g.beginPath(); g.ellipse(470, 0, 180, 200, 0, 0, 7); g.fill(); g.fillStyle = sk(1); g.beginPath(); g.ellipse(470, 0, 166, 186, 0, 0, 7); g.fill();
  // fingers: they start curled around the keys, then go slack (open)
  for (let i = 0; i < 4; i++) { const y = -105 + i * 70, open = drop; g.fillStyle = INK; g.beginPath(); g.roundRect(560, y - 30, lerp(120, 210, open), 62, 30); g.fill(); g.fillStyle = sk(1); g.beginPath(); g.roundRect(566, y - 24, lerp(108, 198, open), 50, 25); g.fill(); }
  g.fillStyle = sk(1); g.beginPath(); g.ellipse(430, -190, 60, 110, -0.6, 0, 7); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#F2C230'; g.beginPath(); g.roundRect(-840, -210, 330, 420, 40); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); g.strokeStyle = 'rgba(150,110,0,0.5)'; g.lineWidth = 8; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-560, -180 + i * 110); g.lineTo(-520, -150 + i * 110); g.stroke(); }
  // the keys: in the fingers, then they slide out and drop off the cushion
  carKeys(g, 640 + 240 * drop, 10 + 700 * drop * drop, 1.6, 0.3 + 2.5 * drop); g.restore();
  // pins and needles: cold sparkles crawling down the arm
  g.save(); for (let i = 0; i < 26; i++) { const q = fr(rnd(i) + u * 0.8), x = lerp(120, 900, q) + 70 * (rnd(i + 3) - 0.5), y = lerp(560, 1500, q) + 90 * (rnd(i + 5) - 0.5), a = k * sin(fr(u * 3 + rnd(i + 9)) * PI); g.globalAlpha = a; g.strokeStyle = i % 2 ? '#BFF4FF' : '#FFFFFF'; g.lineWidth = 6;
    g.beginPath(); g.moveTo(x - 18, y); g.lineTo(x + 18, y); g.moveTo(x, y - 18); g.lineTo(x, y + 18); g.stroke(); } g.restore();
  g.globalAlpha = ss(u / 0.3); T(g, 'LEFT SIDE', 540, 250, 110, '#FFFFFF', { stroke: 20 }); g.globalAlpha = k; T(g, 'NUMB', 540, 390, 130, '#8FE8FF', { stroke: 22 }); g.globalAlpha = 1;
  grain(g, u); vig(g, 0.3); }
export function ctBoard(g, u, o = {}) { const scan = ss(u / 0.55), find = ss((u - (o.findAt ?? 0.55)) / 0.3);
  // the reading room: a dark blue wall, the screen in a bezel, a desk edge + a keyboard glow
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#1A2A5A'], [1, '#0E1430']]); g.fillRect(0, 0, 1080, 1920); glow(g, 540, 900, 900, 'rgba(120,180,255,0.5)', 0.6);
  g.fillStyle = '#2A2E3A'; g.beginPath(); g.roundRect(60, 330, 960, 1160, 34); g.fill(); g.fillStyle = '#05070C'; g.beginPath(); g.roundRect(96, 366, 888, 1088, 18); g.fill();
  g.fillStyle = '#3A2A1E'; g.fillRect(0, 1560, 1080, 360); g.fillStyle = '#5A4430'; g.fillRect(0, 1560, 1080, 26); g.fillStyle = '#20242E'; g.beginPath(); g.roundRect(200, 1640, 680, 120, 16); g.fill(); glow(g, 540, 1700, 300, 'rgba(120,200,255,0.4)', 0.4);
  // the CT slice (skull ring, brain, the dark butterfly in the middle), revealed by the scan line
  g.save(); g.beginPath(); g.rect(96, 366, 888, 1088 * scan); g.clip(); const cx = 540, cy = 900; g.fillStyle = '#F4F4F0'; g.beginPath(); g.ellipse(cx, cy, 340, 430, 0, 0, 7); g.fill(); g.fillStyle = '#8A8E94'; g.beginPath(); g.ellipse(cx, cy, 306, 396, 0, 0, 7); g.fill();
  for (let i = 0; i < 40; i++) { const a = rnd(i) * 2 * PI, d = rnd(i + 2) * 280; g.fillStyle = `rgba(${i % 2 ? 160 : 110},${i % 2 ? 164 : 114},${i % 2 ? 170 : 120},0.5)`; g.beginPath(); g.arc(cx + cos(a) * d * 0.9, cy + sin(a) * d * 1.15, 30 + 30 * rnd(i + 5), 0, 7); g.fill(); }
  g.fillStyle = '#3A3E46'; for (const d of [-1, 1]) { g.beginPath(); g.ellipse(cx + d * 60, cy - 30, 40, 120, d * 0.3, 0, 7); g.fill(); }
  // the starved patch (darker wedge) + the bright clot in the artery beside it
  g.fillStyle = `rgba(40,44,52,${0.85 * find})`; g.beginPath(); g.moveTo(cx + 40, cy - 60); g.arc(cx + 40, cy - 60, 260, -1.0, -0.15); g.closePath(); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(cx + 150, cy - 150, 24, 0, 7); g.fill(); glow(g, cx + 150, cy - 150, 90, 'rgba(255,255,255,0.9)', 0.6 * find);
  g.restore(); if (scan < 1) { g.fillStyle = 'rgba(120,220,255,0.9)'; g.fillRect(96, 366 + 1088 * scan - 6, 888, 12); glow(g, 540, 366 + 1088 * scan, 400, 'rgba(120,220,255,0.6)', 0.6); }
  if (find > 0) { const r = lerp(260, 150, find); g.strokeStyle = '#FF2A2A'; g.lineWidth = 16; g.beginPath(); g.arc(cx + 150, cy - 140, r, 0, 7); g.stroke(); g.globalAlpha = find; T(g, 'CLOT', 760, 470, 120, '#FF3A2A', { stroke: 22 }); g.globalAlpha = 1; }
  T(g, 'ER  CT  SCAN', 540, 230, 60, '#BFE4FF', { stroke: 12 }); grain(g, u); vig(g, 0.3); }
export function jarBoard(g, u, o = {}) { const pop = o.popAt ?? 1.5, tw = u < pop ? 0.12 * sin(u * 14) * ss(u / 0.3) : 0.12 * sin(pop * 14) + 0.9 * ss((u - pop) / 0.12), shake = u < pop ? 6 * sin(u * 40) : 0;
  // the kitchen: teal tile backsplash, a window with daylight, the wood counter
  g.fillStyle = '#2FA8A0'; g.fillRect(0, 0, 1080, 1340); g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 6; for (let y = 0; y < 1340; y += 110) { g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); } for (let x = 0; x < 1080; x += 110) for (let y = 0; y < 1340; y += 220) { g.beginPath(); g.moveTo(x + (y % 220 ? 55 : 0), y); g.lineTo(x + (y % 220 ? 55 : 0), y + 110); g.stroke(); }
  g.fillStyle = INK; g.beginPath(); g.roundRect(640, 120, 380, 420, 16); g.fill(); g.fillStyle = lin(g, 0, 130, 0, 530, [[0, '#BFE8FF'], [1, '#FFF2C8']]); g.beginPath(); g.roundRect(656, 136, 348, 388, 10); g.fill(); g.fillStyle = INK; g.fillRect(824, 136, 12, 388); glow(g, 830, 330, 500, 'rgba(255,250,220,0.7)', 0.5);
  g.fillStyle = lin(g, 0, 1340, 0, 1920, [[0, '#C8843A'], [1, '#8A5420']]); g.fillRect(0, 1340, 1080, 580); g.fillStyle = '#E8A458'; g.fillRect(0, 1340, 1080, 24);
  // the giant jar: glass, brine, pickles, glare
  g.save(); g.translate(540 + shake, 1000); g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.ellipse(0, 560, 380, 60, 0, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.roundRect(-360, -330, 720, 900, 90); g.fill();
  g.fillStyle = lin(g, -340, 0, 340, 0, [[0, '#8AB83A'], [0.5, '#C8E07A'], [1, '#6A9A2A']]); g.beginPath(); g.roundRect(-344, -314, 688, 868, 80); g.fill();
  for (let i = 0; i < 9; i++) { const x = -240 + (i % 3) * 240 + 30 * sin(i), y = -160 + Math.floor(i / 3) * 250; g.save(); g.translate(x, y); g.rotate(0.3 * sin(i * 2)); g.fillStyle = '#3A6A1A'; g.beginPath(); g.ellipse(0, 0, 70, 120, 0, 0, 7); g.fill(); g.fillStyle = '#5A8A2A'; g.beginPath(); g.ellipse(-12, -10, 46, 96, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(200,240,120,0.6)'; for (let j = 0; j < 5; j++) { g.beginPath(); g.arc(-20 + 30 * rnd(i * 5 + j), -70 + j * 34, 8, 0, 7); g.fill(); } g.restore(); }
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.roundRect(-300, -280, 70, 760, 35); g.fill(); g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.roundRect(220, -260, 40, 700, 20); g.fill();
  // the lid (gold metal, ribbed) with HIS face on it, wincing; it turns with tw
  g.save(); g.translate(0, -400); g.rotate(tw * 0.3); g.fillStyle = INK; g.beginPath(); g.roundRect(-330, -110, 660, 200, 36); g.fill(); g.fillStyle = lin(g, -320, 0, 320, 0, [[0, '#B88A2A'], [0.45, '#FFE07A'], [1, '#A87A1A']]); g.beginPath(); g.roundRect(-316, -96, 632, 172, 30); g.fill();
  g.strokeStyle = 'rgba(100,60,0,0.5)'; g.lineWidth = 6; for (let x = -290; x <= 290; x += 36) { g.beginPath(); g.moveTo(x, -90); g.lineTo(x, 70); g.stroke(); }
  // his face (skin disc on the lid top, hair, squeezed eyes, gritted teeth)
  g.translate(0, -230); g.rotate(tw * 0.5); g.fillStyle = INK; g.beginPath(); g.arc(0, 0, 190, 0, 7); g.fill(); g.fillStyle = HERO.skin; g.beginPath(); g.arc(0, 0, 178, 0, 7); g.fill(); g.fillStyle = HERO.hair; g.beginPath(); g.arc(0, -10, 178, PI * 1.08, PI * 1.92); g.quadraticCurveTo(0, -110, -170, -70); g.fill();
  g.fillStyle = HERO.dk; for (const d of [-1, 1]) { g.beginPath(); g.ellipse(d * 120, 30, 26, 40, 0, 0, 7); g.fill(); }
  g.strokeStyle = INK; g.lineWidth = 12; g.lineCap = 'round'; const sq = u < pop ? 1 : 0.4; for (const d of [-1, 1]) { g.beginPath(); g.moveTo(d * 90, -20); g.lineTo(d * 40, -10 + 14 * sq); g.lineTo(d * 90, 4 + 10 * sq); g.stroke(); g.beginPath(); g.moveTo(d * 100, -60); g.lineTo(d * 35, -45); g.stroke(); }
  g.fillStyle = INK; g.beginPath(); g.roundRect(-70, 60, 140, 60, 22); g.fill(); g.fillStyle = '#FFFFFF'; g.fillRect(-58, 70, 116, 40); g.strokeStyle = INK; g.lineWidth = 5; for (let x = -38; x <= 38; x += 26) { g.beginPath(); g.moveTo(x, 70); g.lineTo(x, 110); g.stroke(); }
  g.restore(); g.restore();
  // two big hands (his skin) gripping the lid from both sides, wrenching
  for (const d of [-1, 1]) { g.save(); g.translate(540 + d * 400 + shake, 590 + d * 30 * tw); g.rotate(d * (0.3 + 0.2 * tw)); g.fillStyle = INK; g.beginPath(); g.roundRect(-110, -95, 220, 190, 70); g.fill(); g.fillStyle = HERO.skin; g.beginPath(); g.roundRect(-98, -83, 196, 166, 60); g.fill();
    for (let i = 0; i < 4; i++) { g.strokeStyle = HERO.dk; g.lineWidth = 7; g.beginPath(); g.moveTo(-d * 80, -55 + i * 36); g.lineTo(-d * 20, -55 + i * 36); g.stroke(); } g.fillStyle = '#F2C230'; g.fillRect(d > 0 ? 80 : -170, -90, 90, 180); g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(d > 0 ? 80 : -170, -90, 90, 180); g.restore(); }
  const pk = u - pop; if (pk > 0) { crackBurst(g, 170, 620, 150, cl(pk / 0.5)); crackBurst(g, 910, 620, 150, cl(pk / 0.5), 0.4); for (const d of [-1, 1]) { g.strokeStyle = '#FFFFFF'; g.lineWidth = 12; g.lineCap = 'round'; g.globalAlpha = cl(1 - pk / 0.6); g.beginPath(); g.arc(540, 380, 330, d > 0 ? -0.6 : PI - 0.2, d > 0 ? 0.2 : PI + 0.6); g.stroke(); g.globalAlpha = 1; } }
  grain(g, u); vig(g, 0.25); }
// a pickle jar prop on a counter (plate px, s = px per unit): glass, brine, pickles, a gold lid
export function jarProp(g, x, y, s, u) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.ellipse(0, 4, 74, 14, 0, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.roundRect(-70, -190, 140, 194, 24); g.fill();
  g.fillStyle = lin(g, -64, 0, 64, 0, [[0, '#8AB83A'], [0.5, '#C8E07A'], [1, '#6A9A2A']]); g.beginPath(); g.roundRect(-64, -178, 128, 176, 20); g.fill(); g.fillStyle = '#3A6A1A'; for (const [px, py] of [[-30, -110], [20, -70], [-10, -40], [30, -140]]) { g.beginPath(); g.ellipse(px, py, 18, 34, 0.3, 0, 7); g.fill(); }
  g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(-52, -170, 14, 150); g.fillStyle = INK; g.beginPath(); g.roundRect(-74, -226, 148, 44, 10); g.fill(); g.fillStyle = lin(g, -70, 0, 70, 0, [[0, '#B88A2A'], [0.5, '#FFE07A'], [1, '#A87A1A']]); g.beginPath(); g.roundRect(-68, -220, 136, 32, 8); g.fill(); g.restore(); }
