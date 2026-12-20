// kit/lib/boards315.js (W7r 12-20): s315 "What If You Plucked a Nose Hair": 3 boards + 3 held props + 1 face overlay. Boards 1080x1920, u = s since the board started.
// Cartoon level: no gore, NO faces on objects, NO text, no flashing (soft swings only). Skin = the hero's skin (guyA s6, #5E3B27): a red bump is a red bump, never a tone change of the person.
// Facts (v3\s315-plucked-a-nose-hair\facts.md): a plucked nose hair leaves a tiny wound; a bump / infection there can, rarely, spread toward the brain; strong medicine by IV.
//   bumpBoard315   close-up of the skin beside a nostril: a hair follicle, a small bump forms and grows red
//   brainBoard315  side cutaway of a head: a red spot at the nose, plain germ dots drift up a dotted path toward the brain (RARE is said in the caption, not drawn)
//   daysBoard315   a hospital window: sun and moon wheel round twice (days pass) beside an IV bag that drips
// Props: tweez315 (tweezers, tips up), thermo315 (a digital thermometer), tissue315 (a white tissue wad), scissors315 (tiny orange-handled scissors)
// Overlay (plate px, via X.tops): noseFx315 (a red, puffy nose over the hero's own nose)
import { INK, ss, lerp, rad, lin, shade } from './boards.js';
import { addProp } from './acts.js';
const { sin, cos, PI, max, min, hypot } = Math;
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const stroke = (g, w = 12, c = INK) => { g.lineWidth = w; g.strokeStyle = c; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); };
const SK = '#7A4E34';   // the board skin (a lit version of the hero's s6)

// ---------- props (art along x, base at -x, tip at +x; rot -PI/2 points the tip up) ----------
addProp('tweez315', 6.5, 'h', { rot: -PI / 2, use: [0, -2.7], band: 2, draw(g) {   // same bbox + use as the nasal spray (spray308), so the arm reaches the nostril the same way
  g.rotate(-PI / 2); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.34;
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(-4.6, s * 0.95); g.lineTo(4.2, s * 0.14); g.lineTo(4.5, s * 0.05); g.lineTo(4.2, s * 0.5); g.lineTo(-4.6, s * 1.5); g.closePath(); g.fillStyle = s < 0 ? '#C9D2DC' : '#E3E9EF'; g.fill(); g.stroke(); }
  g.fillStyle = '#E8503A'; g.beginPath(); g.roundRect(-4.7, -1.6, 1.6, 3.2, 0.3); g.fill(); g.stroke(); } });
addProp('thermo315', 6.5, 'h', { rot: -PI / 2, use: [0, -2.7], band: 2, draw(g) {   // a digital thermometer: white stick, a small blue screen, a silver tip
  g.rotate(-PI / 2); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.34;
  g.beginPath(); g.roundRect(-4.6, -0.95, 7.6, 1.9, 0.7); g.fillStyle = '#F4F7FB'; g.fill(); g.stroke();
  g.beginPath(); g.moveTo(3.0, -0.6); g.lineTo(4.5, -0.2); g.lineTo(4.5, 0.2); g.lineTo(3.0, 0.6); g.closePath(); g.fillStyle = '#C9D2DC'; g.fill(); g.stroke();
  g.fillStyle = '#3F8AE0'; g.beginPath(); g.roundRect(-3.7, -0.55, 3.0, 1.1, 0.25); g.fill(); g.stroke(); g.fillStyle = '#F2812C'; g.beginPath(); g.arc(0.8, 0, 0.3, 0, 7); g.fill(); } });
addProp('tissue315', 6.0, 'h', { rot: -PI / 2, use: [0, -1.2], band: 2, draw(g) {
  g.rotate(-PI / 2); g.lineJoin = 'round'; g.lineWidth = 0.3; g.strokeStyle = INK;
  g.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2, r = 2.2 + 0.35 * sin(i * 2.7); g.lineTo(cos(a) * r - 0.4, sin(a) * r * 0.82); } g.closePath(); g.fillStyle = '#FFFFFF'; g.fill(); g.stroke();
  g.strokeStyle = 'rgba(140,150,180,0.6)'; g.lineWidth = 0.18; g.beginPath(); g.moveTo(-1.2, -0.8); g.lineTo(0.2, 0.3); g.moveTo(0.7, -1.2); g.lineTo(1.2, 0.8); g.stroke(); } });
addProp('scissors315', 8.0, 'h', { rot: -PI / 2, use: [-0.6, 0], band: 2, draw(g) {   // two orange handle rings (base, -x) + two silver blades (tip, +x)
  g.rotate(-PI / 2); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.32;
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(-0.2, 0); g.lineTo(3.7, s * 0.7); g.lineTo(3.9, s * 0.25); g.lineTo(0.2, -s * 0.1); g.closePath(); g.fillStyle = '#E3E9EF'; g.fill(); g.stroke(); }
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(-2.5, s * 1.15, 1.35, 0.95, s * 0.35, 0, 7); g.fillStyle = '#F2812C'; g.fill(); g.stroke(); g.beginPath(); g.ellipse(-2.5, s * 1.15, 0.72, 0.45, s * 0.35, 0, 7); g.fillStyle = '#FFF4E4'; g.fill(); g.stroke(); }
  g.beginPath(); g.arc(0, 0, 0.32, 0, 7); g.fillStyle = '#7A8896'; g.fill(); g.stroke(); } });

// ---------- overlay: the red, puffy nose (cx, cy = the hero's head centre, r = p.rh, f = facing, k 0..1.4 = how swollen) ----------
export function noseFx315(g, cx, cy, r, f, k, t) {
  if (k <= 0) return; const x = cx + f * 0.16 * r, y = cy + 0.27 * r, pul = 1 + 0.03 * sin(t * 3.1);
  g.save(); g.globalAlpha = min(1, 0.9 * k);
  ell(g, x, y, 0.2 * r * (0.8 + 0.4 * k) * pul, 0.17 * r * (0.8 + 0.4 * k) * pul);
  g.fillStyle = rad(g, x - 0.04 * r, y - 0.05 * r, 0.02 * r, 0.26 * r * (0.8 + 0.4 * k), [[0, '#F0705E'], [0.65, '#D93A3A'], [1, '#B72B35']]); g.fill();
  g.lineWidth = 0.025 * r; g.strokeStyle = 'rgba(100,20,30,0.7)'; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.5)'; ell(g, x - 0.06 * r, y - 0.07 * r, 0.05 * r, 0.03 * r, -0.5); g.fill();
  g.fillStyle = 'rgba(70,10,20,0.75)'; for (const s of [-1, 1]) { ell(g, x + s * 0.075 * r, y + 0.1 * r * (0.8 + 0.4 * k), 0.032 * r, 0.02 * r); g.fill(); }
  g.restore(); }

// ---------- 1. the bump board ----------
export function bumpBoard315(g, u) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#5A2E4A'], [1, '#2A1330']]); g.fillRect(0, 0, 1080, 1920);
  const zoom = 1 + 0.05 * ss(u / 2.4);
  g.save(); g.translate(540, 960); g.scale(zoom, zoom); g.translate(-540, -960);
  // a big patch of skin, lit from the top left
  g.beginPath(); g.moveTo(-40, 380); g.bezierCurveTo(200, 250, 800, 230, 1120, 400); g.lineTo(1120, 1560); g.bezierCurveTo(800, 1700, 220, 1690, -40, 1540); g.closePath();
  g.fillStyle = rad(g, 420, 760, 60, 1100, [[0, '#9A6648'], [0.6, SK], [1, '#4A2C1C']]); g.fill(); stroke(g, 14);
  g.fillStyle = 'rgba(40,18,10,0.18)'; for (let i = 0; i < 26; i++) { const x = 140 + (i * 211) % 800, y = 460 + (i * 137) % 1000; ell(g, x, y, 6, 4); g.fill(); }   // pores
  // the nostril (a dark opening, soft rim) low left
  ell(g, 330, 1280, 190, 120, -0.25); g.fillStyle = rad(g, 330, 1280, 20, 200, [[0, '#120508'], [1, '#2E1210']]); g.fill(); stroke(g, 16, '#2A120C');
  ell(g, 330, 1280, 215, 142, -0.25); g.lineWidth = 10; g.strokeStyle = 'rgba(255,200,170,0.22)'; g.stroke();
  // a few fine hairs in the nostril edge
  g.strokeStyle = '#1B0F0A'; g.lineWidth = 7; g.lineCap = 'round'; for (let i = 0; i < 5; i++) { const x0 = 250 + i * 46, y0 = 1210 - (i % 2) * 14; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + 18, y0 - 40, x0 + 8 + i * 4, y0 - 76); g.stroke(); }
  // the spot where the hair was: a tiny dot, then the bump grows around it
  const bx = 640, by = 900, k = ss((u - 0.55) / 1.4), r = 18 + 120 * k, wob = 1 + 0.03 * sin(u * 4);
  if (k > 0) { ell(g, bx, by, (r + 30) * wob, (r + 22) * wob); g.fillStyle = 'rgba(214,70,70,0.35)'; g.fill();
    ell(g, bx, by, r * wob, r * 0.92 * wob); g.fillStyle = rad(g, bx - r * 0.3, by - r * 0.3, r * 0.1, r * 1.1, [[0, '#F58A7A'], [0.6, '#DA3F42'], [1, '#B02A38']]); g.fill(); stroke(g, 10, '#6A1426');
    g.fillStyle = 'rgba(255,255,255,0.55)'; ell(g, bx - r * 0.35, by - r * 0.4, r * 0.22, r * 0.13, -0.5); g.fill(); }
  g.fillStyle = '#1B0F0A'; g.beginPath(); g.arc(bx + 6, by + 6, 11, 0, 7); g.fill();   // the follicle dot
  // a soft "sting" burst (a few static short lines that grow, no flicker)
  const sb = ss((u - 0.2) / 0.4) * (1 - ss((u - 1.5) / 0.5)); if (sb > 0) { g.strokeStyle = '#FFD84A'; g.lineWidth = 14; g.lineCap = 'round';
    for (let i = 0; i < 8; i++) { const a = i * PI / 4 + 0.2, r0 = 150 + 18 * sb, r1 = r0 + 70 * sb; g.beginPath(); g.moveTo(bx + cos(a) * r0, by + sin(a) * r0); g.lineTo(bx + cos(a) * r1, by + sin(a) * r1); g.stroke(); } }
  g.restore(); }

// ---------- 2. the brain board ----------
export function brainBoard315(g, u) {
  g.fillStyle = rad(g, 540, 900, 80, 1300, [[0, '#3B2A6A'], [1, '#150D2C']]); g.fillRect(0, 0, 1080, 1920);
  const pan = 1 + 0.03 * ss(u / 1.7);
  g.save(); g.translate(540, 960); g.scale(pan, pan); g.translate(-540, -960);
  // the head (side view, nose to the right)
  g.beginPath(); g.moveTo(330, 1500); g.bezierCurveTo(200, 1250, 190, 800, 380, 560); g.bezierCurveTo(560, 400, 860, 460, 930, 760); g.bezierCurveTo(950, 860, 960, 930, 1010, 1060);
  g.quadraticCurveTo(1030, 1110, 980, 1130); g.bezierCurveTo(960, 1140, 950, 1170, 960, 1210); g.bezierCurveTo(920, 1300, 860, 1360, 790, 1400); g.lineTo(760, 1560); g.lineTo(330, 1560); g.closePath();
  g.fillStyle = rad(g, 600, 800, 60, 700, [[0, '#8A5A40'], [1, '#5E3B27']]); g.fill(); stroke(g, 16);
  // the brain
  const bx = 580, by = 800; g.beginPath(); g.moveTo(bx - 210, by + 40); g.bezierCurveTo(bx - 260, by - 150, bx - 80, by - 250, bx + 60, by - 200); g.bezierCurveTo(bx + 220, by - 190, bx + 290, by - 40, bx + 220, by + 80);
  g.bezierCurveTo(bx + 170, by + 160, bx - 20, by + 180, bx - 130, by + 140); g.bezierCurveTo(bx - 190, by + 120, bx - 210, by + 80, bx - 210, by + 40); g.closePath();
  g.fillStyle = rad(g, bx - 40, by - 80, 20, 330, [[0, '#FFC0CC'], [1, '#E07A92']]); g.fill(); stroke(g, 12, '#7A2A44');
  g.strokeStyle = 'rgba(122,42,68,0.7)'; g.lineWidth = 8; for (const [x0, y0, x1, y1] of [[-120, -60, -20, -110], [20, -130, 110, -60], [-150, 40, -50, 10], [60, 20, 170, 60], [-30, -20, 40, 40]]) { g.beginPath(); g.moveTo(bx + x0, by + y0); g.quadraticCurveTo(bx + (x0 + x1) / 2 + 20, by + (y0 + y1) / 2 - 30, bx + x1, by + y1); g.stroke(); }
  // the dotted path from the nose up to the brain
  const P = [[955, 1100], [900, 1010], [820, 930], [730, 870], [650, 830]];
  g.setLineDash([4, 26]); g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 10; g.beginPath(); g.moveTo(...P[0]); for (let i = 1; i < P.length; i++) g.lineTo(...P[i]); g.stroke(); g.setLineDash([]);
  // the red spot at the nose
  const sp = 1 + 0.06 * sin(u * 4); ell(g, 975, 1105, 46 * sp, 40 * sp); g.fillStyle = '#E03A3F'; g.fill(); stroke(g, 8, '#6A1426');
  // plain germ dots (no faces) drifting along the path
  for (let i = 0; i < 4; i++) { const q = ((u * 0.5 + i / 4) % 1), s = q * (P.length - 1), a = min(P.length - 2, Math.floor(s)), f = s - a, x = lerp(P[a][0], P[a + 1][0], f), y = lerp(P[a][1], P[a + 1][1], f);
    g.save(); g.translate(x, y); g.strokeStyle = INK; g.lineWidth = 6; for (let j = 0; j < 8; j++) { const aa = j * PI / 4; g.beginPath(); g.moveTo(cos(aa) * 16, sin(aa) * 16); g.lineTo(cos(aa) * 28, sin(aa) * 28); g.stroke(); }
    g.fillStyle = '#8A3FD0'; g.beginPath(); g.arc(0, 0, 17, 0, 7); g.fill(); g.lineWidth = 5; g.stroke(); g.restore(); }
  g.restore(); }

// ---------- 3. the days board ----------
export function daysBoard315(g, u) {
  const turn = u * 2 * PI / 0.95, day = 0.5 + 0.5 * sin(turn - PI / 2 + PI);   // 1 = noon, 0 = midnight (two full days in ~1.7 s)
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2F7FD8'], [1, '#CFE6F5']]); g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = `rgba(20,24,64,${0.78 * (1 - day)})`; g.fillRect(0, 0, 1080, 1920);
  // the window (sky seen through it) + the sun / moon on a wheel
  g.save(); g.beginPath(); g.roundRect(120, 420, 560, 900, 26); g.clip();
  g.fillStyle = lin(g, 0, 420, 0, 1320, [[0, `rgb(${Math.round(lerp(20, 90, day))},${Math.round(lerp(26, 170, day))},${Math.round(lerp(70, 240, day))})`], [1, `rgb(${Math.round(lerp(40, 190, day))},${Math.round(lerp(44, 225, day))},${Math.round(lerp(90, 250, day))})`]]); g.fillRect(100, 400, 600, 940);
  g.translate(400, 1500); g.rotate(turn - PI / 2);
  g.fillStyle = '#FFE066'; g.beginPath(); g.arc(0, -820, 90, 0, 7); g.fill(); stroke(g, 8);
  g.rotate(PI); g.fillStyle = '#E9ECF7'; g.beginPath(); g.arc(0, -820, 78, 0, 7); g.fill(); stroke(g, 8); g.fillStyle = 'rgba(160,170,200,0.7)'; for (const [x, y, rr] of [[-20, -840, 14], [24, -800, 10], [10, -850, 8]]) { g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); }
  g.restore();
  g.beginPath(); g.roundRect(120, 420, 560, 900, 26); stroke(g, 22, '#F4F2EC'); g.beginPath(); g.moveTo(400, 420); g.lineTo(400, 1320); g.moveTo(120, 870); g.lineTo(680, 870); stroke(g, 14, '#F4F2EC');
  // the IV bag on a hook (right), the fluid level sinks, drops fall in the chamber
  const bx = 880, by = 760; g.strokeStyle = '#8A93A0'; g.lineWidth = 16; g.beginPath(); g.moveTo(bx, 420); g.lineTo(bx, by - 150); g.stroke();
  g.beginPath(); g.roundRect(bx - 110, by - 150, 220, 360, 60); g.fillStyle = 'rgba(235,245,255,0.8)'; g.fill(); stroke(g, 12);
  const lvl = 1 - 0.3 * ss(u / 1.7); g.save(); g.beginPath(); g.roundRect(bx - 110, by - 150, 220, 360, 60); g.clip(); g.fillStyle = 'rgba(120,200,240,0.9)'; g.fillRect(bx - 120, by + 210 - 360 * lvl * 0.9, 240, 400); g.restore();
  g.beginPath(); g.roundRect(bx - 110, by - 150, 220, 360, 60); stroke(g, 12);
  g.fillStyle = 'rgba(220,240,255,0.9)'; g.beginPath(); g.roundRect(bx - 34, by + 210, 68, 120, 22); g.fill(); stroke(g, 8);
  const dy = (u * 2.6) % 1; g.fillStyle = '#8FD0F5'; ell(g, bx, by + 240 + 70 * dy, 9, 14); g.fill();
  g.strokeStyle = 'rgba(190,225,245,0.9)'; g.lineWidth = 9; g.beginPath(); g.moveTo(bx, by + 330); g.bezierCurveTo(bx, by + 520, bx - 60, by + 640, bx - 140, by + 760); g.stroke(); }

// ---------- overlay: a vanity drawer pulled open toward the camera, tiny scissors inside (plate px; cx, y = the counter front; r = the person's head radius; k 0..1 = how far open) ----------
export function drawerFx315(g, cx, y, r, k) {
  if (k <= 0) return; const W = 3.6 * r, H = 0.9 * r, d = 0.8 * r * k;
  g.save(); g.lineJoin = 'round';
  g.beginPath(); g.moveTo(cx - W / 2, y); g.lineTo(cx + W / 2, y); g.lineTo(cx + W / 2 + 0.25 * r, y + d); g.lineTo(cx - W / 2 - 0.25 * r, y + d); g.closePath(); g.fillStyle = '#3B2A22'; g.fill(); stroke(g, 0.05 * r);   // the dark inside
  g.fillStyle = '#E6EAF0'; g.strokeStyle = INK; g.lineWidth = 0.04 * r; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx - 0.2 * r, y + 0.35 * d); g.lineTo(cx + 0.9 * r, y + 0.2 * d + s * 0.1 * r); g.lineTo(cx + 0.95 * r, y + 0.25 * d + s * 0.05 * r); g.lineTo(cx - 0.1 * r, y + 0.4 * d + s * 0.05 * r); g.closePath(); g.fill(); g.stroke(); }
  g.fillStyle = '#F2812C'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx - 0.5 * r, y + 0.4 * d + s * 0.12 * r, 0.22 * r, 0.14 * r, 0, 0, 7); g.fill(); g.stroke(); }
  g.beginPath(); g.roundRect(cx - (W + 0.5 * r) / 2, y + d, W + 0.5 * r, H, 0.08 * r); g.fillStyle = '#B07A4A'; g.fill(); stroke(g, 0.05 * r);   // the drawer front
  g.beginPath(); g.roundRect(cx - 0.45 * r, y + d + 0.3 * H, 0.9 * r, 0.16 * r, 0.08 * r); g.fillStyle = '#D9DEE6'; g.fill(); stroke(g, 0.035 * r);
  g.restore(); }
