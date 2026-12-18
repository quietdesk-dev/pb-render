// kit/lib/boards260.js (W3i 12-18): s260 "What If You Bit Your Nails Too Much" boards + 2D props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s260-bit-nails-er\facts.md: AAFP + StatPearls 'paronychia'): biting tears the skin at the nail fold, mouth germs get in, the side swells and
// throbs, a pus bump forms, it is numbed and drained. Kept light + cartoon (a pale-topped bump, gauze, no blood pools). Bitter polish = story only (no claim on screen).
//   thumbBoard {mode, skin, at}  ONE big thumb macro, its own world per mode:
//     'rip'    the class desk + test sheet: the other hand's fingertips pinch a hangnail by the nail and RIP it off at o.at (it stays in the pinch); a thin red line
//     'germs'  a teal micro world: a spit sheen on the thumb, cartoon germs slide down it and crawl INTO the cut (o.at = when they reach it); the fold turns pink
//     'bump'   bathroom tiles under a warm light: the side swells red, a round pale-topped bump PUFFS up at o.at, throb rings
//     'drain'  the blue ER sheet, gloved fingers hold the thumb: a tiny needle + a blue numb ring at o.numbAt; gauze presses the bump flat at o.drainAt; a bandage wraps
//     'polish' the kitchen table: a polish brush strokes a glossy coat over the nail; the bottle labelled BITTER stands beside it
// Props (plate px, drawn at a live hand joint by the spec): soreThumb, sparkleNails, brush, bottle, syringe, gauzePad, testSheet
import { INK, cl, ss, lerp, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const ell = (g, x, y, a, b, r, col) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); if (col) { g.fillStyle = col; g.fill(); } };
const RED = '#E8444A', PUS = '#FFF2C8';

// ---------- worlds (each board its own place, lit, textured) ----------
function deskWorld(g, u) {   // the class desk at the test: warm wood, the test sheet, a pencil, the window light
  g.fillStyle = lin(g, 0, 0, 1080, 1920, [[0, '#C98A4E'], [1, '#8E5428']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 26; i++) { g.strokeStyle = `rgba(90,48,18,${0.12 + 0.1 * rnd(i)})`; g.lineWidth = 3 + 5 * rnd(i + 3); g.beginPath(); const y = i * 78 + 20 * rnd(i + 7); g.moveTo(-20, y); g.bezierCurveTo(300, y + 30 * sin(i), 700, y - 30 * cos(i), 1100, y + 10); g.stroke(); }
  g.save(); g.translate(560, 820); g.rotate(-0.12); g.fillStyle = '#FBFBF4'; g.strokeStyle = INK; g.lineWidth = 6; rr(g, -470, -620, 940, 1180, 10); g.fill(); g.stroke();
  g.fillStyle = INK; fitText(g, 'TEST', -330, -540, 220, 80, { col: '#2A3A8A' });
  for (let i = 0; i < 11; i++) { g.strokeStyle = '#9EC0E8'; g.lineWidth = 3; g.beginPath(); g.moveTo(-420, -440 + i * 90); g.lineTo(420, -440 + i * 90); g.stroke();
    g.fillStyle = '#3A3A4A'; g.beginPath(); g.arc(-380, -470 + i * 90, 9, 0, 7); g.fill(); g.strokeStyle = '#5A5A6A'; g.lineWidth = 4; g.beginPath(); g.moveTo(-340, -470 + i * 90); for (let k = 0; k < 8; k++) g.lineTo(-330 + k * 45 + 20 * rnd(i * 9 + k), -478 + i * 90 + 8 * rnd(i + k)); g.stroke(); }
  g.restore();
  g.save(); g.translate(880, 1640); g.rotate(-0.7); g.fillStyle = '#F2C230'; g.strokeStyle = INK; g.lineWidth = 5; rr(g, -260, -22, 440, 44, 8); g.fill(); g.stroke(); g.fillStyle = '#E8A0A0'; rr(g, 180, -22, 60, 44, 8); g.fill(); g.stroke();
  g.fillStyle = '#F2D8B0'; g.beginPath(); g.moveTo(-260, -22); g.lineTo(-330, 0); g.lineTo(-260, 22); g.closePath(); g.fill(); g.stroke(); g.restore();
  g.fillStyle = rad(g, 160, 80, 40, 900, [[0, 'rgba(255,246,210,0.55)'], [1, 'rgba(255,246,210,0)']]); g.fillRect(0, 0, 1080, 1920); }
function microWorld(g, u) {   // inside the spit: a deep teal micro world with drifting bubbles
  g.fillStyle = rad(g, 540, 820, 80, 1300, [[0, '#2FB8B0'], [0.55, '#137A86'], [1, '#0A3A5A']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 26; i++) { const x = 1080 * rnd(i), y = (1920 * rnd(i + 40) - 90 * u * (0.5 + rnd(i + 9))) % 1920, r = 14 + 46 * rnd(i + 3); const yy = y < 0 ? y + 1920 : y;
    g.strokeStyle = 'rgba(200,255,250,0.35)'; g.lineWidth = 4; g.beginPath(); g.arc(x, yy, r, 0, 7); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.arc(x - r * 0.35, yy - r * 0.35, r * 0.2, 0, 7); g.fill(); } }
function tileWorld(g, u) {   // the bathroom under the sink light: pink tiles, cobalt band, warm light
  g.fillStyle = '#F28CA8'; g.fillRect(0, 0, 1080, 1920);
  for (let y = 0; y < 1920; y += 150) for (let x = (y / 150) % 2 ? -75 : 0; x < 1080; x += 150) { g.fillStyle = shade('#F28CA8', 0.06 * (rnd(x * 3 + y) - 0.5) * 2); rr(g, x + 5, y + 5, 140, 140, 10); g.fill(); g.fillStyle = 'rgba(255,255,255,0.25)'; rr(g, x + 14, y + 14, 50, 18, 8); g.fill(); }
  g.fillStyle = '#2A4AC8'; g.fillRect(0, 1500, 1080, 90); g.fillStyle = '#F6F2EA'; g.fillRect(0, 1590, 1080, 330); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 1590); g.lineTo(1080, 1590); g.stroke();
  g.fillStyle = rad(g, 540, -100, 60, 1300, [[0, 'rgba(255,240,190,0.75)'], [1, 'rgba(255,240,190,0)']]); g.fillRect(0, 0, 1080, 1920);
  glow(g, 540, -40, 300, 'rgba(255,236,170,1)', 0.6); }
function sheetWorld(g, u) {   // the ER: a blue sheet, a steel tray with gauze, the cool lamp
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#4A8AE8'], [1, '#2A5AB8']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 14; i++) { g.strokeStyle = 'rgba(20,40,110,0.25)'; g.lineWidth = 10; g.beginPath(); g.moveTo(-50, 140 * i); g.bezierCurveTo(300, 140 * i + 60, 700, 140 * i - 60, 1130, 140 * i + 30); g.stroke(); }
  g.save(); g.translate(860, 1620); g.rotate(0.08); g.fillStyle = lin(g, -200, -90, 200, 90, [[0, '#E8EEF4'], [1, '#9AA8B8']]); g.strokeStyle = INK; g.lineWidth = 6; rr(g, -230, -110, 460, 220, 26); g.fill(); g.stroke();
  for (let i = 0; i < 3; i++) { g.fillStyle = '#FFFFFF'; rr(g, -190 + i * 125, -70, 110, 110, 10); g.fill(); g.strokeStyle = '#C8D0DA'; g.lineWidth = 3; g.stroke(); } g.restore();
  g.fillStyle = rad(g, 540, 300, 60, 1200, [[0, 'rgba(230,250,255,0.45)'], [1, 'rgba(230,250,255,0)']]); g.fillRect(0, 0, 1080, 1920); }
function tableWorld(g, u) {   // the kitchen table at home: emerald placemat on warm wood, a fruit bowl edge
  g.fillStyle = lin(g, 0, 0, 1080, 1920, [[0, '#D89A5A'], [1, '#A2602E']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 20; i++) { g.strokeStyle = `rgba(100,52,20,${0.1 + 0.1 * rnd(i)})`; g.lineWidth = 4; g.beginPath(); g.moveTo(-20, i * 100); g.bezierCurveTo(400, i * 100 + 40, 700, i * 100 - 40, 1100, i * 100); g.stroke(); }
  g.fillStyle = '#1E9A72'; g.strokeStyle = INK; g.lineWidth = 6; rr(g, 60, 360, 960, 1300, 40); g.fill(); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 6; rr(g, 100, 400, 880, 1220, 30); g.stroke();
  ell(g, 120, 180, 260, 160, 0, '#F2C230'); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); ell(g, 60, 120, 80, 70, 0, '#E8444A'); g.stroke(); ell(g, 190, 110, 70, 64, 0, '#8AD83A'); g.stroke();
  g.fillStyle = rad(g, 900, 100, 60, 1100, [[0, 'rgba(255,240,200,0.5)'], [1, 'rgba(255,240,200,0)']]); g.fillRect(0, 0, 1080, 1920); }

// ---------- the big thumb (local units: tip up at y -640, base off the bottom; the nail fold SIDE at (175, -430)) ----------
const SIDE = [176, -432];
function thumbPath() { const P = new Path2D(); P.moveTo(-235, 760); P.bezierCurveTo(-245, 200, -215, -380, -190, -560); P.bezierCurveTo(-160, -760, 160, -760, 190, -560); P.bezierCurveTo(215, -380, 250, 200, 240, 760); P.closePath(); return P; }
function fingersBehind(g, sk) {   // the curled fingers of the same hand, behind the thumb (left), knuckle creases
  for (const [x, y, a, b] of [[-300, 180, 150, 120], [-330, 400, 160, 125], [-320, 620, 155, 120], [-290, 820, 140, 110]]) { ell(g, x, y, a, b, 0.2, shade(sk, -0.08)); g.strokeStyle = INK; g.lineWidth = 7; g.stroke();
    g.strokeStyle = shade(sk, -0.3); g.lineWidth = 5; g.beginPath(); g.moveTo(x + 40, y - 60); g.quadraticCurveTo(x + 90, y, x + 50, y + 60); g.stroke(); } }
function drawThumb(g, sk, o = {}) {   // o: short (bitten nail), gloss, flush (0-1 red side), cut (0-1 red line), sheen (spit), polish
  const T = thumbPath();
  g.fillStyle = lin(g, -240, 0, 240, 0, [[0, shade(sk, -0.22)], [0.45, sk], [0.75, shade(sk, 0.12)], [1, shade(sk, -0.12)]]); g.fill(T);
  if (o.flush > 0) { g.save(); g.clip(T); g.globalAlpha = cl(o.flush); g.fillStyle = rad(g, SIDE[0] + 10, SIDE[1] + 40, 20, 330, [[0, 'rgba(232,60,60,0.9)'], [0.6, 'rgba(232,80,80,0.45)'], [1, 'rgba(232,80,80,0)']]); g.fillRect(-300, -800, 600, 1000); g.restore(); }
  g.strokeStyle = INK; g.lineWidth = 9; g.stroke(T);
  g.strokeStyle = shade(sk, -0.28); g.lineWidth = 5; for (const y of [140, 190]) { g.beginPath(); g.moveTo(-170, y); g.quadraticCurveTo(0, y + 26, 170, y); g.stroke(); }   // the knuckle creases
  // the nail (bitten short: a ragged free edge low on the plate)
  const top = o.short ? -560 : -650, N = new Path2D(); N.moveTo(-130, -300); N.bezierCurveTo(-150, -420, -140, top + 40, -120, top);
  if (o.short) { for (let i = 0; i <= 8; i++) N.lineTo(-120 + 30 * i, top + (i % 2 ? 14 : -6) + 6 * sin(i * 2.3)); } else N.bezierCurveTo(-60, top - 40, 60, top - 40, 120, top);
  N.bezierCurveTo(140, top + 40, 150, -420, 130, -300); N.bezierCurveTo(60, -275, -60, -275, -130, -300); N.closePath();
  g.fillStyle = o.polish ? lin(g, -130, top, 130, -300, [[0, '#FFE8EE'], [1, '#F4B8C8']]) : lin(g, 0, top, 0, -300, [[0, '#FFF6F2'], [0.3, '#F8C8C4'], [1, '#F0A8A8']]); g.fill(N); g.strokeStyle = INK; g.lineWidth = 7; g.stroke(N);
  g.fillStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); g.ellipse(-60, -470, 26, 90, 0.1, 0, 7); g.fill();   // the nail shine
  if (o.gloss > 0) { g.save(); g.clip(N); g.globalAlpha = cl(o.gloss); g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.ellipse(30, -440, 34, 130, 0.15, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(-150, top - 20, 300, 40); g.restore(); }
  // the cuticle line + the side nail fold (where it all happens)
  g.strokeStyle = shade(sk, -0.35); g.lineWidth = 6; g.beginPath(); g.moveTo(-128, -300); g.bezierCurveTo(-60, -262, 60, -262, 128, -300); g.stroke();
  g.beginPath(); g.moveTo(150, -540); g.quadraticCurveTo(172, -430, 150, -300); g.stroke();
  if (o.cut > 0) { g.save(); g.globalAlpha = cl(o.cut); g.strokeStyle = '#C8202E'; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(160, -500); g.quadraticCurveTo(182, -430, 164, -360); g.stroke();
    g.strokeStyle = 'rgba(255,190,190,0.9)'; g.lineWidth = 3; g.beginPath(); g.moveTo(168, -492); g.quadraticCurveTo(186, -430, 170, -368); g.stroke(); g.restore(); }
  if (o.sheen > 0) { g.save(); g.clip(T); g.globalAlpha = cl(o.sheen) * 0.55; g.fillStyle = '#BFEFFF'; g.beginPath(); g.ellipse(70, -520, 190, 330, 0.2, 0, 7); g.fill();
    g.globalAlpha = cl(o.sheen); g.fillStyle = 'rgba(255,255,255,0.9)'; for (const [x, y, a] of [[-20, -690, 22], [120, -600, 14], [40, -380, 16], [-70, -200, 12]]) { g.beginPath(); g.ellipse(x, y, a * 0.6, a * 1.6, 0.3, 0, 7); g.fill(); } g.restore(); }
}
function germ(g, x, y, r, t, col = '#7ED83A', k = 1) {   // a cartoon germ: a round wobbly body, little cilia, two eyes
  g.save(); g.translate(x, y); g.globalAlpha = cl(k); g.rotate(0.3 * sin(t * 3 + x));
  g.strokeStyle = shade(col, -0.35); g.lineWidth = r * 0.12; g.lineCap = 'round'; for (let i = 0; i < 10; i++) { const a = i * PI / 5 + 0.2 * sin(t * 8 + i); g.beginPath(); g.moveTo(cos(a) * r, sin(a) * r); g.lineTo(cos(a) * r * 1.35, sin(a) * r * 1.35); g.stroke(); }
  g.beginPath(); for (let i = 0; i <= 24; i++) { const a = i * PI / 12, rr2 = r * (1 + 0.08 * sin(a * 3 + t * 6)); g.lineTo(cos(a) * rr2, sin(a) * rr2); } g.closePath();
  g.fillStyle = rad(g, -r * 0.3, -r * 0.3, r * 0.1, r * 1.2, [[0, shade(col, 0.4)], [1, col]]); g.fill(); g.strokeStyle = INK; g.lineWidth = r * 0.12; g.stroke();
  for (const ex of [-0.32, 0.32]) { ell(g, ex * r, -0.15 * r, 0.24 * r, 0.3 * r, 0, '#FFFFFF'); ell(g, ex * r + 0.06 * r, -0.1 * r, 0.11 * r, 0.14 * r, 0, INK); }
  g.strokeStyle = INK; g.lineWidth = r * 0.09; g.beginPath(); g.arc(0, 0.25 * r, 0.25 * r, 0.2, PI - 0.2); g.stroke(); g.restore(); }
function finger(g, x, y, a, wd, col, nail) {   // a long finger whose TIP is at (x, y), running back off-frame along angle a (attached to a hand outside the frame)
  g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = lin(g, 0, -wd / 2, 0, wd / 2, [[0, shade(col, 0.12)], [1, shade(col, -0.2)]]); g.strokeStyle = INK; g.lineWidth = 7;
  g.beginPath(); g.moveTo(1600, -wd / 2); g.lineTo(wd / 2, -wd / 2); g.arc(wd / 2, 0, wd / 2, -PI / 2, PI / 2, true); g.lineTo(1600, wd / 2); g.fill(); g.stroke();
  g.strokeStyle = shade(col, -0.3); g.lineWidth = 4; for (const k of [1.9, 2.15]) { g.beginPath(); g.moveTo(k * wd, -wd * 0.4); g.quadraticCurveTo(k * wd + 14, 0, k * wd, wd * 0.4); g.stroke(); }
  if (nail) { ell(g, wd * 0.42, -wd * 0.18, wd * 0.3, wd * 0.22, 0, '#F8D4CC'); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); } else { g.fillStyle = 'rgba(255,255,255,0.3)'; rr(g, wd * 0.3, -wd * 0.32, wd * 1.6, wd * 0.16, wd * 0.08); g.fill(); }
  g.restore(); }

// ---------- the board ----------
export function thumbBoard(g, u, o = {}) { const mode = o.mode || 'rip', sk = o.skin || '#F2C9A8', A = o.at ?? 0.4, push = 1 + 0.07 * ss(u / 2.0);
  ({ rip: deskWorld, germs: microWorld, bump: tileWorld, drain: sheetWorld, polish: tableWorld })[mode](g, u);
  g.save(); g.translate(540, 980); g.scale(push, push); g.translate(-540, -980);
  const rot = { rip: -0.22, germs: -0.12, bump: -0.18, drain: -0.26, polish: -0.2 }[mode] + 0.04 * sin(u * 2.6), bob = 16 * sin(u * 3.1);
  g.save(); g.translate(520, 1180 + bob); g.rotate(rot); g.scale(1.05, 1.05);
  if (mode !== 'germs') { g.save(); g.globalAlpha = 0.28; g.fillStyle = '#1A0A0A'; g.beginPath(); g.ellipse(60, 120, 300, 820, 0, 0, 7); g.fill(); g.restore(); }   // a soft shadow under the hand
  fingersBehind(g, sk);
  const rip = ss((u - A) / 0.18), flush = mode === 'bump' ? 0.55 + 0.45 * ss((u - A + 0.3) / 0.6) : mode === 'germs' ? 0.55 * ss((u - A) / 0.5) : mode === 'drain' ? 0.75 * (1 - ss((u - (o.drainAt ?? 1)) / 0.6)) : 0;
  const cut = mode === 'rip' ? rip : mode === 'germs' ? 1 : 0;
  drawThumb(g, sk, { short: mode !== 'polish' || true, flush, cut, sheen: mode === 'germs' ? 1 : 0, polish: mode === 'polish', gloss: mode === 'polish' ? ss((u - A) / 0.45) : 0 });
  if (mode === 'rip') {   // the hangnail: a sliver peeling up from the side fold; the other hand's fingertips pinch it and pull it away (it stays in the pinch)
    const pull = rip + (1 - rip) * 0.1 * (0.5 + 0.5 * sin(u * 16)), tx = SIDE[0] + 30 + 220 * pull, ty = SIDE[1] - 90 - 200 * pull;
    g.fillStyle = shade(sk, 0.05); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(SIDE[0] - 8, SIDE[1] + 70 - 60 * pull); g.quadraticCurveTo(SIDE[0] + 40, SIDE[1] - 40, tx, ty); g.lineTo(tx + 14, ty + 10); g.quadraticCurveTo(SIDE[0] + 52, SIDE[1] - 10, SIDE[0] + 10, SIDE[1] + 80 - 60 * pull); g.closePath(); g.fill(); g.stroke();
    finger(g, tx + 12, ty - 52, -0.55, 104, sk, true); finger(g, tx + 14, ty + 50, -0.2, 112, sk, true);   // the other hand: index + thumb tips pinch the strip (from off-frame)
    if (u > A && u < A + 0.35) { g.save(); g.globalAlpha = 1 - (u - A) / 0.35; g.strokeStyle = '#FFFFFF'; g.lineWidth = 8; for (let i = 0; i < 5; i++) { const a = -1.2 + i * 0.4; g.beginPath(); g.moveTo(SIDE[0] + 60 + cos(a) * 60, SIDE[1] - 60 + sin(a) * 60); g.lineTo(SIDE[0] + 60 + cos(a) * 120, SIDE[1] - 60 + sin(a) * 120); g.stroke(); } g.restore(); }
  }
  if (mode === 'germs') {   // germs from the spit slide down the thumb and crawl into the cut (they shrink into it on arrival)
    for (let i = 0; i < 6; i++) { const d = i * 0.12, k = ss((u - d) / (A + 0.25)), x0 = -120 + 50 * i, y0 = -760 - 60 * (i % 3), x = lerp(x0, SIDE[0] - 4 + 8 * (i % 2), k), y = lerp(y0, SIDE[1] - 30 + 24 * (i % 3), k), inn = ss((u - d - A - 0.2) / 0.35);
      germ(g, x, y, 44 * (1 - 0.85 * inn), u + i, i % 2 ? '#B65AE8' : '#7ED83A', 1 - inn); }
    if (u > A) { g.save(); g.globalAlpha = 0.6 * ss((u - A) / 0.4) * (0.7 + 0.3 * sin(u * 12)); g.fillStyle = rad(g, SIDE[0], SIDE[1], 5, 110, [[0, 'rgba(255,80,90,1)'], [1, 'rgba(255,80,90,0)']]); g.fillRect(SIDE[0] - 120, SIDE[1] - 120, 240, 240); g.restore(); }
  }
  const bumpK = mode === 'bump' ? ss((u - A) / 0.5) : mode === 'drain' ? 1 - ss((u - (o.drainAt ?? 1)) / 0.45) : 0;
  if (bumpK > 0.01) {   // the bump: a skin-coloured dome with a pale top + a red flush ring; throb rings
    const bx = SIDE[0] + 18, by = SIDE[1] + 10, br = 95 * bumpK * (1 + 0.04 * sin(u * 9));
    g.fillStyle = rad(g, bx - br * 0.3, by - br * 0.35, br * 0.1, br * 1.1, [[0, PUS], [0.45, shade(sk, 0.1)], [0.8, '#F08080'], [1, '#E05A5A']]); g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(bx, by, br, br * 1.15, 0.1, 0, 7); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.ellipse(bx - br * 0.35, by - br * 0.45, br * 0.18, br * 0.28, 0.4, 0, 7); g.fill();
    if (mode === 'bump') for (let i = 0; i < 2; i++) { const ph = (u * 1.4 + i * 0.5) % 1; g.save(); g.globalAlpha = 0.8 * (1 - ph) * bumpK; g.strokeStyle = '#FFE14A'; g.lineWidth = 10; g.beginPath(); g.ellipse(bx, by, br * (1.3 + 0.9 * ph), br * (1.45 + 1.0 * ph), 0.1, -1.2, 1.2); g.stroke(); g.restore(); }
  }
  if (mode === 'drain') {   // gloved fingers hold the thumb; the needle + numb ring; then gauze presses flat; then a bandage
    const nA = o.numbAt ?? 0.3, dA = o.drainAt ?? 1, nIn = ss((u - nA + 0.25) / 0.25) * (1 - ss((u - nA - 0.35) / 0.25)), numb = ss((u - nA) / 0.3), gz = ss((u - dA + 0.15) / 0.3), band = ss((u - dA - 0.6) / 0.4);
    finger(g, -150, -80, PI + 0.5, 120, '#7A6AE8', false);
    if (nIn > 0.01) { g.save(); g.translate(SIDE[0] + 60 + 220 * (1 - nIn), SIDE[1] + 230); g.rotate(-0.9); g.fillStyle = '#F4FAFF'; g.strokeStyle = INK; g.lineWidth = 6; rr(g, 40, -26, 300, 52, 10); g.fill(); g.stroke(); g.fillStyle = '#8AD8FF'; g.fillRect(60, -18, 180, 36);
      g.strokeStyle = '#B8C0C8'; g.lineWidth = 6; g.beginPath(); g.moveTo(40, 0); g.lineTo(-40, 0); g.stroke(); g.fillStyle = '#F2C230'; g.fillRect(330, -34, 28, 68); g.restore(); }
    if (numb > 0 && u < dA) for (let i = 0; i < 2; i++) { const ph = (u * 1.2 + i * 0.5) % 1; g.save(); g.globalAlpha = 0.85 * (1 - ph) * numb; g.strokeStyle = '#7FD8FF'; g.lineWidth = 12; g.beginPath(); g.arc(SIDE[0] + 18, SIDE[1] + 10, 90 + 150 * ph, 0, 7); g.stroke(); g.restore(); }
    if (gz > 0.01) { const gx = SIDE[0] + 160 - 130 * gz, gy = SIDE[1] + 10; g.save(); g.translate(gx, gy); g.rotate(0.15); g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 6; rr(g, -40, -120, 200, 240, 20); g.fill(); g.stroke();
      g.strokeStyle = '#DDE4EC'; g.lineWidth = 3; for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(-40 + i * 33, -120); g.lineTo(-40 + i * 33, 120); g.stroke(); g.beginPath(); g.moveTo(-40, -120 + i * 40); g.lineTo(160, -120 + i * 40); g.stroke(); }
      g.fillStyle = `rgba(250,230,150,${0.5 * ss((u - dA) / 0.4)})`; g.beginPath(); g.ellipse(0, 0, 30, 46, 0, 0, 7); g.fill(); g.restore();
      finger(g, gx + 150, gy - 10, -0.25, 110, '#7A6AE8', false); }
    if (band > 0.01) { g.save(); g.globalAlpha = band; g.fillStyle = '#F4D2A8'; g.strokeStyle = INK; g.lineWidth = 7; rr(g, -250, -240, 500, 150, 30); g.fill(); g.stroke(); g.fillStyle = '#FFF4E4'; rr(g, -90, -230, 180, 130, 18); g.fill();
      g.fillStyle = 'rgba(150,100,60,0.35)'; for (let i = 0; i < 18; i++) { g.beginPath(); g.arc(-230 + 26 * i, -210 + 90 * (i % 2), 4, 0, 7); g.fill(); } g.restore(); }
  }
  if (mode === 'polish') {   // the brush strokes down the nail; the coat goes glossy behind it; sparkles
    const k = ss((u - A + 0.2) / 0.55), bx = lerp(-40, 60, k), by = lerp(-640, -330, k);
    g.save(); g.translate(bx + 40, by - 40); g.rotate(-0.75); g.fillStyle = '#1E1E28'; g.strokeStyle = INK; g.lineWidth = 6; rr(g, 30, -22, 360, 44, 14); g.fill(); g.stroke();
    g.fillStyle = '#F4D2DA'; g.beginPath(); g.moveTo(30, -18); g.lineTo(-40, -8); g.quadraticCurveTo(-56, 0, -40, 8); g.lineTo(30, 18); g.closePath(); g.fill(); g.stroke(); g.restore();
    const sp = ss((u - A - 0.3) / 0.3); if (sp > 0) for (let i = 0; i < 4; i++) { const ph = (u * 1.6 + i * 0.25) % 1, x = -100 + 70 * i, y = -560 + 60 * (i % 2); g.save(); g.globalAlpha = sp * sin(PI * ph); g.translate(x, y); g.rotate(ph); g.fillStyle = '#FFFFFF';
      g.beginPath(); for (let j = 0; j < 8; j++) { const a = j * PI / 4, rr2 = j % 2 ? 8 : 34; g.lineTo(cos(a) * rr2, sin(a) * rr2); } g.closePath(); g.fill(); g.restore(); }
  }
  g.restore();
  if (mode === 'polish') bottle(g, 880, 1420, 2.4, u);
  if (mode === 'germs') { const k = ss((u - 0.15) / 0.3); if (k > 0) { g.save(); g.globalAlpha = k; g.fillStyle = '#FFE14A'; g.strokeStyle = INK; g.lineWidth = 7; rr(g, 120, 210, 520, 120, 30); g.fill(); g.stroke(); g.fillStyle = INK; fitText(g, 'MOUTH GERMS', 380, 270, 460, 84, { col: INK }); g.restore(); } }
  g.restore();
  grain(g, u); vig(g, 0.42); }

// ---------- props (plate px) ----------
// the polish bottle (x, y = its base centre), scale s (~1 = 60 px tall): a glossy clear bottle, black cap, a white label BITTER
export function bottle(g, x, y, s, t = 0) { g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = 'rgba(255,220,230,0.85)'; g.strokeStyle = INK; g.lineWidth = 3; rr(g, -26, -70, 52, 70, 14); g.fill(); g.stroke();
  g.fillStyle = '#1E1E28'; rr(g, -10, -118, 20, 50, 5); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.8)'; rr(g, -20, -64, 8, 54, 4); g.fill();
  g.fillStyle = '#FFFFFF'; rr(g, -22, -50, 44, 30, 4); g.fill(); g.lineWidth = 1.5; g.stroke(); fitText(g, 'BITTER', 0, -35, 40, 22, { col: '#C8202E' }); g.restore(); }
// a red, puffy, throbbing thumb on a live hand point (x, y), scale from the head radius r
export function soreThumb(g, x, y, r, t, k = 1) { if (k <= 0) return; g.save(); g.globalAlpha = cl(k);
  g.fillStyle = rad(g, x, y, 1, 0.42 * r, [[0, 'rgba(240,70,70,0.75)'], [1, 'rgba(240,70,70,0)']]); g.beginPath(); g.arc(x, y, 0.42 * r, 0, 7); g.fill();
  for (let i = 0; i < 2; i++) { const ph = (t * 1.5 + i * 0.5) % 1; g.globalAlpha = cl(k) * 0.9 * (1 - ph); g.strokeStyle = '#FFE14A'; g.lineWidth = max(4, 0.08 * r); g.beginPath(); g.arc(x, y, (0.3 + 0.35 * ph) * r, -2.4, -0.7); g.stroke(); g.beginPath(); g.arc(x, y, (0.3 + 0.35 * ph) * r, 0.7, 2.4); g.stroke(); }
  g.restore(); }
// sparkles on freshly polished nails at a live hand point
export function sparkleNails(g, x, y, r, t) { for (let i = 0; i < 4; i++) { const ph = (t * 1.7 + i * 0.27) % 1, a = -2.6 + i * 0.9, d = 0.22 * r + 0.06 * r * i, s = 0.26 * r * (0.35 + 0.65 * sin(PI * ph));
  g.save(); g.translate(x + cos(a) * d, y + sin(a) * d); g.rotate(ph * 1.5); g.fillStyle = '#FFFFFF'; g.strokeStyle = 'rgba(255,200,230,0.9)'; g.lineWidth = 2;
  g.beginPath(); for (let j = 0; j < 8; j++) { const b = j * PI / 4, q = j % 2 ? s * 0.25 : s; g.lineTo(cos(b) * q, sin(b) * q); } g.closePath(); g.fill(); g.stroke(); g.restore(); } }
// a tiny polish brush held in a hand at (x, y), pointing at angle a, length ~0.55 r
export function brush(g, x, y, r, a) { g.save(); g.translate(x, y); g.rotate(a); const L = 0.55 * r, w = 0.06 * r;
  g.fillStyle = '#1E1E28'; g.strokeStyle = INK; g.lineWidth = max(2, w * 0.3); rr(g, -0.1 * L, -w, 0.75 * L, 2 * w, w); g.fill(); g.stroke();
  g.fillStyle = '#F4D2DA'; g.beginPath(); g.moveTo(0.65 * L, -w * 0.8); g.lineTo(L, 0); g.lineTo(0.65 * L, w * 0.8); g.closePath(); g.fill(); g.stroke(); g.restore(); }
// a small numbing syringe held up in a hand at (x, y) (needle up), size from r
export function syringe(g, x, y, r, a = -1.2) { g.save(); g.translate(x, y); g.rotate(a); const L = 1.3 * r, w = 0.065 * r;
  g.fillStyle = '#F4FAFF'; g.strokeStyle = INK; g.lineWidth = max(2, w * 0.25); rr(g, -0.2 * L, -w, 0.75 * L, 2 * w, w * 0.4); g.fill(); g.stroke(); g.fillStyle = '#8AD8FF'; g.fillRect(0, -w * 0.6, 0.4 * L, w * 1.2);
  g.fillStyle = '#F2C230'; g.fillRect(-0.32 * L, -w * 1.3, 0.12 * L, w * 2.6); g.strokeStyle = '#9AA4B0'; g.lineWidth = max(3, w * 0.35); g.beginPath(); g.moveTo(0.55 * L, 0); g.lineTo(1.05 * L, 0); g.stroke(); g.restore(); }
// a folded gauze pad held in a hand at (x, y)
export function gauzePad(g, x, y, r) { g.save(); g.translate(x, y); g.rotate(-0.2); const s = 0.3 * r; g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = max(2, 0.03 * r); rr(g, -s, -1.6 * s, 2 * s, 1.6 * s, 0.2 * s); g.fill(); g.stroke();
  g.strokeStyle = '#D4DCE6'; g.lineWidth = max(1, 0.015 * r); for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(-s + i * 0.5 * s, -1.6 * s); g.lineTo(-s + i * 0.5 * s, 0); g.stroke(); } g.restore(); }
// a test sheet lying on a desk at (x, y) (its centre), width wd in plate px
export function testSheet(g, x, y, wd, rot = -0.08) { g.save(); g.translate(x, y); g.rotate(rot); g.transform(1, 0, -0.35, 0.42, 0, 0); const h = wd * 1.25;
  g.fillStyle = '#FBFBF4'; g.strokeStyle = INK; g.lineWidth = max(2, wd * 0.012); rr(g, -wd / 2, -h / 2, wd, h, 6); g.fill(); g.stroke();
  g.strokeStyle = '#9EC0E8'; g.lineWidth = max(1.5, wd * 0.008); for (let i = 1; i < 9; i++) { g.beginPath(); g.moveTo(-wd * 0.42, -h / 2 + i * h / 9.5); g.lineTo(wd * 0.42, -h / 2 + i * h / 9.5); g.stroke(); }
  g.fillStyle = '#2A3A8A'; g.fillRect(-wd * 0.42, -h * 0.46, wd * 0.3, h * 0.05); g.restore(); }
// two fingertips with their nails AT his teeth (drawn over the face at the live fist, pointing at the mouth point m): reads as nail-biting
export function biteTips(g, c, m, r) { const a = Math.atan2(m[1] - c[1], m[0] - c[0]), d = Math.hypot(m[0] - c[0], m[1] - c[1]), L = min(d, 0.12 * r);
  g.save(); g.translate(c[0], c[1]); g.rotate(a); for (const [dy, k] of [[-0.035 * r, 1], [0.035 * r, 0.92]]) { const x = L * k, w = 0.06 * r;
    g.fillStyle = '#F2C9A8'; g.strokeStyle = '#7A4A3A'; g.lineWidth = max(1.5, 0.008 * r); g.beginPath(); g.ellipse(x - 0.02 * r, dy, 0.07 * r, w * 0.55, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#FFF2EE'; g.beginPath(); g.ellipse(x + 0.015 * r, dy - 0.006 * r, 0.026 * r, w * 0.32, 0, 0, 7); g.fill(); g.stroke(); } g.restore(); }
