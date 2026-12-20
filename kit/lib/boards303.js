// kit/lib/boards303.js (W7b 12-20): s303 "What If You Stretched Too Hard in Bed" boards + the held bat. Boards 1080x1920, u = s since the board started. NO flashing (soft pulses <= 0.3 alpha, <= 1.5 Hz). No faces on any object.
// Facts (v3\s303-stretched-in-bed\facts.md): a toe-pointed stretch shortens the calf (gastrocnemius); it can spasm into a hard, painful knot (a cramp); pulling the toes back toward the knee stretches it and it lets go.
//   footBoard   a foot under a blanket edge flexes, then points hard (toes pointed like a ballerina), a pink ribbon, motion arcs
//   calfBoard   the calf: the muscle bunches into a hard knot (lumps, tight fibers, squeeze arrows), a pain star (soft)
//   pullBoard   mom's hands pull the toes back toward the knee, the knot melts away, the leg relaxes, a green check
//   prop        bat303 (held)
import { INK, cl, ss, lerp, grain, vig, rad, lin, shade } from './boards.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI, hypot } = Math;
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const bgf = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1350, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };
const SK0 = '#B8794E';

// ---------- the held baseball bat, upright by the handle: knob at the bottom, barrel up (art along x, handle at -x) ----------
addProp('bat303', 30, 'h', { rot: -PI / 2, use: [-10, 0], band: 2.4, draw(g) {
  g.rotate(-PI / 2); g.lineJoin = 'round'; g.lineCap = 'round'; g.lineWidth = 0.4; g.strokeStyle = '#120E18';
  g.beginPath(); g.moveTo(-15, -1.2); g.lineTo(-14.2, -1.2); g.lineTo(-13.8, -0.7); g.lineTo(-6, -0.7); g.bezierCurveTo(-1, -0.8, 2, -2.2, 6, -2.5); g.lineTo(13.6, -2.5); g.bezierCurveTo(15.2, -2.5, 15.2, 2.5, 13.6, 2.5); g.lineTo(6, 2.5); g.bezierCurveTo(2, 2.2, -1, 0.8, -6, 0.7); g.lineTo(-13.8, 0.7); g.lineTo(-14.2, 1.2); g.lineTo(-15, 1.2); g.closePath();
  g.fillStyle = '#D9A15B'; g.fill(); g.stroke();
  g.fillStyle = '#2E3A5A'; g.fillRect(-13.6, -0.7, 7.6, 1.4);                        // grip tape on the handle
  g.fillStyle = 'rgba(255,240,200,0.55)'; g.fillRect(6.5, -2.1, 7, 0.7);              // a shine on the barrel
  g.fillStyle = '#A8672A'; g.fillRect(9.4, -2.5, 0.6, 5); } });

// ---------- shared drawing ----------
// a limb as a fat stroked line (ink outline + skin + a soft highlight)
function limb(g, pts, w, skin) { g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  const path = () => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); };
  path(); g.strokeStyle = INK; g.lineWidth = w + 16; g.stroke(); path(); g.strokeStyle = skin; g.lineWidth = w; g.stroke();
  path(); g.strokeStyle = 'rgba(255,255,255,0.14)'; g.lineWidth = w * 0.3; g.translate(-w * 0.18, -w * 0.18); g.stroke(); g.restore(); }
// a foot in local coords (ankle at 0,0, the toes point +x). k = 0 flexed -> the caller rotates; the shape is the same
function foot(g, skin, L = 300) { g.save(); g.lineJoin = 'round'; g.lineWidth = 9; g.strokeStyle = INK;
  g.beginPath(); g.moveTo(-30, -62); g.bezierCurveTo(60, -58, 150, -40, L - 40, -16); g.bezierCurveTo(L + 8, -6, L + 10, 16, L - 30, 20); g.bezierCurveTo(L - 90, 30, 140, 44, 60, 74); g.bezierCurveTo(10, 94, -52, 84, -62, 30); g.bezierCurveTo(-68, -10, -52, -50, -30, -62); g.closePath();
  g.fillStyle = skin; g.fill(); g.stroke();
  g.fillStyle = shade(skin, -0.16); g.beginPath(); g.moveTo(60, 70); g.bezierCurveTo(130, 44, 200, 32, L - 40, 20); g.bezierCurveTo(200, 50, 120, 70, 60, 86); g.closePath(); g.fill();   // the sole shade
  g.strokeStyle = shade(skin, -0.3); g.lineWidth = 5; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(L - 34 - i * 2, -10 + i * 7); g.lineTo(L + 2 - i * 4, -8 + i * 7); g.stroke(); }                 // the toes' gaps, together
  g.fillStyle = 'rgba(255,255,255,0.2)'; ell(g, 120, -42, 70, 10, 0.12); g.fill(); g.restore(); }
// the blanket edge (a soft blue wave) drawn over the left side
function blanket(g, x1, y0, y1) { g.save(); g.fillStyle = INK; g.beginPath(); g.moveTo(-20, y0 - 10); g.bezierCurveTo(x1 * 0.5, y0 - 70, x1 * 0.9, y0 + 40, x1 + 10, y0 + 20); g.lineTo(x1 + 24, y1 + 10); g.lineTo(-20, y1 + 10); g.closePath(); g.fill();
  g.fillStyle = '#4C7FD8'; g.beginPath(); g.moveTo(-20, y0); g.bezierCurveTo(x1 * 0.5, y0 - 56, x1 * 0.9, y0 + 52, x1, y0 + 30); g.lineTo(x1 + 12, y1); g.lineTo(-20, y1); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.28)'; g.lineWidth = 12; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(40 + i * 90, y0 + 60); g.quadraticCurveTo(100 + i * 90, (y0 + y1) / 2, 40 + i * 120, y1 - 20); g.stroke(); } g.restore(); }

// ---------- board: the foot flexes, then points hard "like a ballerina" ----------
export function footBoard(g, u, o = {}) { const sk = o.skin || SK0; bgf(g, '#FFD6EA', '#B066D8', 540, 760);
  const k = ss((u - 0.25) / 0.9), pulse = 0.5 + 0.5 * sin(u * 5);                    // 0 flexed -> 1 pointed
  // the window light beams
  g.fillStyle = 'rgba(255,255,255,0.1)'; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(80 + i * 260, 0); g.lineTo(240 + i * 260, 0); g.lineTo(60 + i * 260, 1300); g.lineTo(-100 + i * 260, 1300); g.closePath(); g.fill(); }
  g.fillStyle = '#7A3FA8'; g.fillRect(0, 1480, 1080, 440); g.fillStyle = INK; g.fillRect(0, 1472, 1080, 14);
  // the leg comes out of the blanket, left to right, slightly down
  const AX = 560, AY = 980, la = 0.1;
  limb(g, [[-80, AY - 60 - 0.1 * 640], [AX - 10, AY - 8]], 170, sk);
  g.save(); g.translate(AX, AY); g.rotate(la + (1 - k) * -1.3 + 0.05 * sin(u * 9) * (1 - k)); foot(g, sk, 330); g.restore();
  blanket(g, 330, 700, 1500);
  // motion arcs + sparkles when pointed
  const a = ss((u - 0.9) / 0.35); g.save(); g.globalAlpha = 0.85 * a; g.strokeStyle = '#FFFFFF'; g.lineWidth = 12; g.lineCap = 'round';
  for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(AX, AY, 380 + i * 46, -0.3 + i * 0.1, 0.5 + i * 0.06); g.stroke(); }
  g.fillStyle = '#FFE95A'; for (const [sx, sy, sr] of [[960, 760, 40], [900, 1250, 30], [1010, 1000, 24]]) { g.save(); g.translate(sx, sy); g.rotate(u * 0.8); g.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? sr * 0.35 : sr, aa = i * PI / 4; g.lineTo(cos(aa) * r, sin(aa) * r); } g.closePath(); g.fill(); g.restore(); } g.restore();
  // a pink ribbon around the ankle, a bow (ballerina)
  g.save(); g.translate(AX + 10, AY - 70 + 0 * pulse); g.rotate(la); g.fillStyle = '#FF5FA8'; g.strokeStyle = INK; g.lineWidth = 6;
  g.beginPath(); g.moveTo(0, 0); g.lineTo(-70, -44); g.lineTo(-70, 40); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(0, 0); g.lineTo(70, -44); g.lineTo(70, 40); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.arc(0, 0, 20, 0, 7); g.fillStyle = '#E02A82'; g.fill(); g.stroke(); g.restore();
  vig(g, 0.3, 520, 1300); grain(g, u); }

// ---------- the calf: a leg seen from the side (knee top, foot bottom); the muscle on the back bunches into a hard knot ----------
function legSide(g, sk, bulge, knot, u) {
  // the leg outline: the shin line on the left (straight), the calf bulge on the right (grows with `bulge`)
  const KX = 520, KY = 260, AX = 500, AY = 1460, B = 130 + 150 * bulge;
  g.save(); g.lineJoin = 'round';
  const path = () => { g.beginPath(); g.moveTo(KX - 120, KY); g.bezierCurveTo(KX - 112, 700, AX - 100, 1100, AX - 78, AY); g.lineTo(AX + 78, AY); g.bezierCurveTo(AX + 70, 1300, AX + B * 0.6, 1120, AX + B + 30, 900); g.bezierCurveTo(AX + B + 60, 700, KX + 150, 500, KX + 118, KY); g.closePath(); };
  path(); g.fillStyle = INK; g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); path(); g.fillStyle = sk; g.fill();
  g.save(); path(); g.clip(); g.fillStyle = 'rgba(255,255,255,0.14)'; ell(g, KX - 60, 760, 36, 380, 0.02); g.fill();
  // muscle fibers on the calf
  g.strokeStyle = `rgba(150,50,60,${0.18 + 0.4 * knot})`; g.lineWidth = 7; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(KX + 90 - i * 6, 640 + i * 16); g.bezierCurveTo(KX + 190 + 30 * knot, 800 + i * 18, KX + 190 + 30 * knot, 1000 + i * 10, AX + 20 - i * 6, 1230 - i * 14); g.stroke(); }
  // the KNOT: a hard lumpy ball high on the calf, red-purple, with a highlight and tight bands
  if (knot > 0) { const kx = AX + 120 + 40 * bulge, ky = 940, R = 30 + 130 * knot;
    g.fillStyle = rad(g, kx - R * 0.3, ky - R * 0.3, R * 0.1, R * 1.1, [[0, '#FFB0A8'], [0.45, '#E0485A'], [1, '#7A1E5A']]); ell(g, kx, ky, R * 0.95, R * 1.15, 0.2); g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
    g.strokeStyle = 'rgba(80,10,50,0.55)'; g.lineWidth = 8; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(kx, ky, R * (0.35 + 0.16 * i), 0.6 + i, 2.2 + i); g.stroke(); }
    g.fillStyle = 'rgba(255,255,255,0.4)'; ell(g, kx - R * 0.3, ky - R * 0.4, R * 0.28, R * 0.12, -0.5); g.fill(); }
  g.restore(); g.restore();
  // the foot at the bottom, pointing right (pointed toes)
  g.save(); g.translate(AX + 10, AY + 6); foot(g, sk, 250); g.restore(); }
export function calfBoard(g, u, o = {}) { const sk = o.skin || SK0; bgf(g, '#FF8A8A', '#6A1E5A', 540, 820);
  g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(0, 1560, 1080, 360); g.fillStyle = INK; g.fillRect(0, 1552, 1080, 12);
  const bulge = ss((u - 0.1) / 0.9), knot = ss((u - 0.45) / 0.9), sw = 1 + 0.018 * sin(u * 7) * knot;
  g.save(); g.translate(540, 900); g.scale(sw, sw); g.translate(-540, -900);
  legSide(g, sk, bulge, knot, u); g.restore();
  // squeeze arrows pressing in on the knot (two white arrows)
  const ar = ss((u - 0.55) / 0.4); if (ar > 0) { g.save(); g.globalAlpha = ar; g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 8; g.lineJoin = 'round';
    for (const [x, y, d] of [[900, 760, 1], [900, 1130, 1], [160, 940, -1]]) { const off = 18 * sin(u * 8); g.save(); g.translate(x - d * off, y); g.scale(d, 1); g.beginPath(); g.moveTo(0, 0); g.lineTo(-90, -46); g.lineTo(-90, -18); g.lineTo(-170, -18); g.lineTo(-170, 18); g.lineTo(-90, 18); g.lineTo(-90, 46); g.closePath(); g.fill(); g.stroke(); g.restore(); } g.restore(); }
  // a soft pain star (no strobe)
  const st = ss((u - 0.9) / 0.3); if (st > 0) { g.save(); g.translate(880, 520); g.scale(st, st); g.rotate(0.2 * sin(u * 3)); g.fillStyle = '#FFE95A'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); for (let i = 0; i < 12; i++) { const r = i % 2 ? 54 : 112, a = i * PI / 6; g.lineTo(cos(a) * r, sin(a) * r); } g.closePath(); g.fill(); g.stroke(); g.restore(); }
  vig(g, 0.35, 520, 1300); grain(g, u); }

// ---------- a hand (a mitten with four fingers + a thumb) in local coords, fingers toward +x; a sleeve cuff behind ----------
function hand(g, skin, S = 1) { g.save(); g.scale(S, S); g.lineJoin = 'round'; g.lineWidth = 7; g.strokeStyle = INK;
  g.fillStyle = '#E8704A'; g.beginPath(); g.roundRect(-200, -52, 130, 104, 24); g.fill(); g.stroke(); g.fillStyle = '#F6A07E'; g.fillRect(-92, -52, 24, 104);       // the sleeve + cuff
  g.fillStyle = skin; g.beginPath(); g.roundRect(-70, -46, 130, 92, 26); g.fill(); g.stroke();
  for (let i = 0; i < 4; i++) { g.beginPath(); g.roundRect(40, -50 + i * 25, 80, 22, 11); g.fill(); g.stroke(); }
  g.beginPath(); g.roundRect(-30, -78, 90, 30, 14); g.fill(); g.stroke(); g.restore(); }
// ---------- board: mom's hands pull the toes back toward the knee; the knot melts; a green check ----------
export function pullBoard(g, u, o = {}) { const sk = o.skin || SK0; bgf(g, '#BFF0D2', '#3FA880', 540, 800);
  g.fillStyle = '#E8E0CC'; g.fillRect(0, 1500, 1080, 420); g.fillStyle = INK; g.fillRect(0, 1492, 1080, 12);
  const k = ss((u - 0.15) / 1.3), rel = ss((u - 0.9) / 1.2);                      // k: the toes come back; rel: the knot melts
  // the leg lies along the bed (left to right): the knee on the left, the foot on the right; the calf on top
  const KX = 80, KY = 1130, AX = 700, AY = 1130, L0 = 5, W = 170;
  limb(g, [[KX, KY], [AX, AY]], W, sk);
  // the calf bulge + knot (melts with `rel`)
  const R = lerp(160, 0, rel), bulge = lerp(1, 0.2, rel); g.save(); g.fillStyle = sk; g.strokeStyle = INK; g.lineWidth = 9; ell(g, 360, KY - 80, 220, 80 + 40 * bulge, -0.02); g.fill(); g.stroke(); g.restore();
  if (R > 4) { g.save(); g.fillStyle = rad(g, 330, KY - 120, R * 0.1, R, [[0, '#FFB0A8'], [0.5, '#E0485A'], [1, '#7A1E5A']]); ell(g, 360, KY - 120, R * 0.9, R * 0.62, -0.05); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.restore(); }
  // the foot: pointed (at the start) -> pulled back up toward the knee (toes up)
  g.save(); g.translate(AX, AY); g.rotate(lerp(-0.1, -1.35, k)); foot(g, sk, 260); g.restore();
  // mom's two hands on the toes, pulling up and back
  const T = [AX + cos(lerp(-0.1, -1.35, k)) * 255, AY + sin(lerp(-0.1, -1.35, k)) * 255];
  g.save(); g.translate(T[0] + 16, T[1] - 30); g.rotate(-0.2 + lerp(0, -0.5, k)); hand(g, sk, 1.15); g.restore();
  g.save(); g.translate(T[0] + 90, T[1] + 40); g.rotate(-0.5 + lerp(0, -0.4, k)); hand(g, sk, 1.0); g.restore();
  // a big arrow showing "toes toward the knee"
  g.save(); g.globalAlpha = 0.95 * ss((u - 0.1) / 0.3) * (1 - 0.7 * rel); g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 9; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(940, 760); g.lineTo(1010, 640); g.lineTo(1010, 700); g.bezierCurveTo(1040, 840, 960, 960, 900, 1000); g.lineTo(880, 950); g.bezierCurveTo(930, 920, 970, 820, 930, 740); g.lineTo(930, 760); g.closePath(); g.fill(); g.stroke(); g.restore();
  // the green check when the knot lets go
  const c = ss((u - 1.9) / 0.3); if (c > 0) { g.save(); g.translate(300, 500); g.scale(c, c); g.lineCap = 'round'; for (const q of [[INK, 56], ['#2FD07A', 38]]) { g.strokeStyle = q[0]; g.lineWidth = q[1]; g.beginPath(); g.moveTo(-90, 0); g.lineTo(-30, 70); g.lineTo(100, -80); g.stroke(); } g.restore(); }
  vig(g, 0.3, 520, 1300); grain(g, u); }
