// kit/lib/boards203.js (builder 6, 2026-11-26): the s203 "woke up during surgery" boards. 1080x1920, u = s since the board started. No blood, no visible cutting.
//   tubeBoard     the throat X-ray in side profile: the breathing tube goes in at the mouth, down past the voice box; the voice rings die against it, an empty speech bubble
//   drugBoard     the IV bag (snowflake) pumps a blue drug down the line into a body outline that freezes joint by joint (frost + a padlock on each joint)
//   nerveBoard    a red spark at the belly races up a glowing nerve + the spine to the brain, which flashes (a pain burst)
//   oddsBoard     zoom out over a sea of tiny operating tables to 19,000; ONE stays lit red
//   podcastBoard  the gag: the two masked surgeons in headphones at podcast mics, ON AIR, you on the table between them, blinking
import { INK, cl, ss, lerp, fr, rnd, grain, vig, rad, lin } from './boards.js';
import { glow } from '../wide/v3cplates.js';
const { sin, cos, max, min, PI, floor, abs, exp, round } = Math;
const tube = (g, P, w, col) => { g.beginPath(); P.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.lineWidth = w; g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); };
const along = (P, k) => { const n = P.length - 1, f = cl(k) * n, i = min(n - 1, floor(f)), q = f - i; return [lerp(P[i][0], P[i + 1][0], q), lerp(P[i][1], P[i + 1][1], q)]; };
const GOWN = '#9AD0F0', BONE = 'rgba(214,246,255,0.92)';

// ---------------- the throat X-ray: the breathing tube, the voice that can't get out ----------------
export function tubeBoard(g, u, o = {}) {
  g.fillStyle = rad(g, 540, 820, 60, 1300, [[0, '#4A1C7A'], [0.6, '#22093E'], [1, '#0C0318']]); g.fillRect(-200, -200, 1480, 2320);
  g.fillStyle = rad(g, 520, 560, 40, 620, [[0, '#E0B8FF'], [0.55, '#9A5AD8'], [1, 'rgba(60,20,100,0)']]); g.fillRect(-200, -200, 1480, 1600);   // the light box behind the head
  g.save(); g.translate(600, 760); g.scale(1.28, 1.28); g.translate(-600, -760);
  g.beginPath(); g.moveTo(450, 880); g.quadraticCurveTo(300, 900, 262, 1050); g.lineTo(225, 2100); g.lineTo(905, 2100); g.lineTo(890, 1250); g.quadraticCurveTo(885, 960, 690, 880); g.closePath(); g.fillStyle = GOWN; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(40,90,130,0.5)'; g.lineWidth = 6; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(330 + (i % 3) * 200, 1150 + floor(i / 3) * 230, 14, 0, 7); g.stroke(); }   // the gown's dots
  g.fillStyle = '#0E0E10'; g.beginPath(); g.moveTo(440, 690); g.lineTo(660, 690); g.lineTo(680, 900); g.lineTo(450, 900); g.closePath(); g.fill();
  g.beginPath(); g.ellipse(500, 470, 290, 300, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(782, 515, 46, 58, 0.2, 0, 7); g.fill();
  const dart = 10 * sin(u * 7); g.fillStyle = '#FFF'; g.beginPath(); g.ellipse(655, 405, 44, 58, 0, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(674 + dart, 412, 17, 0, 7); g.fill();   // the eye, darting
  // the X-ray lens: the mouth + throat + neck
  const win = (nb) => { if (!nb) g.beginPath(); g.moveTo(780, 690); g.arc(615, 690, 165, 0, 7); g.rect(452, 690, 222, 280); };
  g.save(); win(); g.clip(); g.fillStyle = 'rgba(14,10,40,0.92)'; g.fillRect(300, 480, 600, 600);
  for (let y = 600; y < 1000; y += 50) { g.fillStyle = 'rgba(190,232,250,0.5)'; g.beginPath(); g.roundRect(470 - (y - 600) * 0.03 - 34, y, 68, 38, 12); g.fill(); }   // the neck spine
  g.strokeStyle = BONE; g.lineWidth = 20; g.lineCap = 'round'; g.beginPath(); g.moveTo(520, 560); g.quadraticCurveTo(560, 740, 760, 700); g.stroke();   // the jaw
  const AIR = [[748, 640], [690, 646], [632, 664], [602, 702], [593, 780], [592, 880], [592, 1000]];
  g.fillStyle = '#4A1020'; g.beginPath(); g.moveTo(752, 620); g.quadraticCurveTo(660, 604, 606, 650); g.lineTo(592, 712); g.lineTo(620, 712); g.quadraticCurveTo(660, 690, 752, 672); g.closePath(); g.fill();
  g.fillStyle = '#D85A74'; g.beginPath(); g.ellipse(676, 686, 66, 20, -0.12, 0, 7); g.fill();   // the tongue
  tube(g, AIR, 54, 'rgba(8,6,24,0.95)'); tube(g, AIR, 40, '#F3D6E2');   // the throat
  const VB = 800; g.fillStyle = '#E2506E'; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(592 + sd * 22, VB - 18); g.lineTo(592 + sd * 6, VB); g.lineTo(592 + sd * 22, VB + 18); g.closePath(); g.fill(); }   // the voice box folds
  // the voice: rings born at the voice box, they hit the tube and die (red flash), none reach the mouth
  let hit = 0; for (let i = 0; i < 4; i++) { const ph = fr(u * 1.6 + i / 4), r = 24 + 60 * ph; if (ph > 0.55 && ph < 0.62) hit = 1;
    g.strokeStyle = `rgba(255,210,60,${0.95 * (1 - 0.7 * ph)})`; g.lineWidth = 11; g.beginPath(); g.arc(592, VB, r, -PI * 0.9, -PI * 0.1); g.stroke(); }
  // the breathing tube: in at the mouth from the machine, down past the folds (clear blue plastic, a white stripe, the cuff)
  const TB = [[1100, 300], [930, 520], [800, 630], [700, 652], [632, 672], [604, 712], [594, 790], [592, 900], [592, 990]];
  tube(g, TB, 30, 'rgba(10,30,60,0.9)'); tube(g, TB, 22, 'rgba(110,200,255,0.92)'); tube(g, TB.map(([x, y]) => [x - 4, y - 2]), 5, 'rgba(255,255,255,0.85)');
  g.fillStyle = 'rgba(140,215,255,0.7)'; g.beginPath(); g.ellipse(592, 950, 26, 34, 0, 0, 7); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
  if (hit) glow(g, 592, VB - 30, 120, 'rgba(255,70,70,0.9)', 0.7);
  g.restore(); g.save(); g.beginPath(); g.rect(-400, -400, 2000, 2800); g.arc(615, 690, 165, 0, 7, true); g.clip();
  const TO = [[1100, 300], [930, 520], [800, 630]]; tube(g, TO, 30, 'rgba(10,30,60,0.9)'); tube(g, TO, 22, 'rgba(110,200,255,0.92)'); tube(g, TO.map(([x, y]) => [x - 4, y - 2]), 5, 'rgba(255,255,255,0.85)'); g.restore();
  g.fillStyle = '#E8F4FA'; g.beginPath(); g.roundRect(935, 470, 70, 46, 10); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();   // the tube connector (to the machine)
  g.restore();
  // the empty speech bubble at his mouth: the dots try, then fade
  const bk = ss((u - 0.15) / 0.3), sh = 6 * sin(u * 30) * ss((u - 0.5) / 0.2); if (bk > 0) { g.save(); g.globalAlpha = bk; g.translate(905 + sh, 790); g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(0, 0, 120, 80, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(-80, -40); g.lineTo(-120, -120); g.lineTo(-20, -70); g.closePath(); g.fill();
    g.lineWidth = 8; g.strokeStyle = INK; g.beginPath(); g.ellipse(0, 0, 120, 80, 0, 0, 7); g.stroke();
    for (let i = 0; i < 3; i++) { g.fillStyle = `rgba(30,20,50,${cl(1 - (u - 0.6 - i * 0.12) / 0.3)})`; g.beginPath(); g.arc(-40 + i * 40, 0, 13, 0, 7); g.fill(); } g.restore(); }
  grain(g, u); vig(g, 0.45, 520, 1250, 560, 900); }

// ---------------- a body outline (front view), shared by the drug + nerve boards ----------------
const PARTS = { head: [540, 560, 120], torso: [[420, 720], [660, 720], [690, 1180], [390, 1180]], armL: [[420, 740], [330, 960], [300, 1200]], armR: [[660, 740], [750, 960], [780, 1200]], legL: [[465, 1180], [450, 1430], [440, 1700]], legR: [[615, 1180], [630, 1430], [640, 1700]] };
const JOINTS = [['armL', 300, 1200, 0.0], ['armL', 330, 960, 0.12], ['armL', 420, 745, 0.24], ['torso', 540, 900, 0.36], ['armR', 660, 745, 0.46], ['armR', 750, 960, 0.56], ['armR', 780, 1200, 0.64], ['legL', 450, 1430, 0.74], ['legR', 630, 1430, 0.8], ['legL', 440, 1700, 0.88], ['legR', 640, 1700, 0.94]];
function bodyOut(g, fill, edge, lw = 10) { g.lineCap = 'round'; g.lineJoin = 'round';
  for (const k of ['armL', 'armR', 'legL', 'legR']) { tube(g, PARTS[k], k[0] === 'a' ? 92 : 112, edge); tube(g, PARTS[k], k[0] === 'a' ? 92 - 2 * lw : 112 - 2 * lw, fill); }
  g.beginPath(); PARTS.torso.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = fill; g.fill(); g.lineWidth = lw; g.strokeStyle = edge; g.stroke();
  const [hx, hy, hr] = PARTS.head; g.fillStyle = '#0E0E10'; g.beginPath(); g.arc(hx, hy, hr, 0, 7); g.fill(); g.fillRect(hx - 40, hy + 80, 80, 70); }
const lock = (g, x, y, s, a) => { g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.arc(0, -16, 22, PI, 0); g.stroke(); g.strokeStyle = '#E8F4FF'; g.lineWidth = 9; g.stroke();
  g.fillStyle = '#FFD23A'; g.beginPath(); g.roundRect(-34, -18, 68, 52, 10); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(0, 4, 7, 0, 7); g.fill(); g.restore(); };

// ---------------- the freeze drug ----------------
export function drugBoard(g, u, o = {}) { const k = ss((u - 0.15) / 0.95);
  g.fillStyle = rad(g, 540, 1000, 80, 1250, [[0, '#0F5A66'], [0.6, '#06303A'], [1, '#021318']]); g.fillRect(-200, -200, 1480, 2320);
  // the IV bag + line, the blue drug running down it into the left hand
  const bag = [130, 170, 250, 330]; g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.moveTo(255, 90); g.lineTo(255, 170); g.stroke();
  g.fillStyle = 'rgba(220,245,255,0.92)'; g.beginPath(); g.roundRect(...bag, 40); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  const lvl = 0.75 - 0.2 * k; g.fillStyle = '#2EB8FF'; g.beginPath(); g.roundRect(bag[0] + 14, bag[1] + bag[3] * (1 - lvl), bag[2] - 28, bag[3] * lvl - 14, 26); g.fill();
  g.save(); g.translate(255, 330); g.rotate(u * 0.6); g.strokeStyle = '#FFFFFF'; g.lineWidth = 10; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { g.rotate(PI / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -60); g.moveTo(0, -38); g.lineTo(-16, -52); g.moveTo(0, -38); g.lineTo(16, -52); g.stroke(); } g.restore();   // the snowflake
  const LINE = [[255, 500], [255, 640], [180, 820], [170, 1080], [250, 1210], [300, 1200]];
  tube(g, LINE, 18, INK); tube(g, LINE, 10, '#BFE6F5'); tube(g, LINE.slice(0, 2 + floor(cl(u / 0.5) * 4)), 10, '#2EB8FF');
  for (let i = 0; i < 8; i++) { const p = along(LINE, fr(u * 0.9 + i / 8)); g.fillStyle = '#E8FBFF'; g.beginPath(); g.arc(p[0], p[1], 7, 0, 7); g.fill(); }
  // the body, freezing joint by joint
  bodyOut(g, GOWN, INK, 10);
  const fp = (part) => max(0, ...JOINTS.filter((j) => j[0] === part).map((j) => ss((k - j[3]) / 0.18)));
  for (const part of ['armL', 'armR', 'legL', 'legR']) { const f = fp(part); if (f > 0) tube(g, PARTS[part], part[0] === 'a' ? 72 : 92, `rgba(80,205,255,${0.9 * f})`); }
  { const f = fp('torso'); if (f > 0) { g.beginPath(); PARTS.torso.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = `rgba(80,205,255,${0.9 * f})`; g.fill(); } }
  for (const [, x, y, t0] of JOINTS) { const f = ss((k - t0) / 0.18); if (f <= 0) continue; for (let i = 0; i < 5; i++) { const a = i * 1.26 + x, r = 30 + 30 * rnd(i + x); g.strokeStyle = `rgba(255,255,255,${0.8 * f})`; g.lineWidth = 4; g.beginPath(); g.moveTo(x + cos(a) * r, y + sin(a) * r); g.lineTo(x + cos(a) * (r + 22), y + sin(a) * (r + 22)); g.stroke(); }
    const pop = f < 1 ? 0.6 + 0.6 * f : 1 + 0.06 * sin(u * 8 + x); lock(g, x + 46, y - 10, 0.75 * pop, f); }
  const [hx, hy] = PARTS.head; g.fillStyle = '#FFF'; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(hx + sd * 40, hy - 10, 26, 34, 0, 0, 7); g.fill(); } g.fillStyle = '#111'; for (const sd of [-1, 1]) { g.beginPath(); g.arc(hx + sd * 40 + 6 * sin(u * 9), hy - 6, 11, 0, 7); g.fill(); }   // the eyes still dart (the mind is awake)
  grain(g, u); vig(g, 0.5, 520, 1250, 540, 1000); }

// ---------------- the pain nerve ----------------
export function nerveBoard(g, u, o = {}) { const run = ss((u - 0.08) / 0.5), burst = ss((u - 0.55) / 0.15) * (1 - 0.35 * ss((u - 0.9) / 0.3));
  g.fillStyle = rad(g, 540, 1000, 80, 1250, [[0, '#4A0E26'], [0.6, '#22061A'], [1, '#0A0208']]); g.fillRect(-200, -200, 1480, 2320);
  bodyOut(g, 'rgba(154,208,240,0.2)', 'rgba(154,208,240,0.8)', 8);   // the gown blue (not skin: no bare body read)
  const [hx, hy, hr] = PARTS.head;
  g.fillStyle = lerp(0, 1, burst) > 0.5 ? '#FF7A9A' : '#C86A8A'; for (const [dx, dy, r] of [[-45, -20, 48], [0, -45, 52], [45, -20, 48], [-30, 25, 42], [30, 25, 42]]) { g.beginPath(); g.arc(hx + dx, hy + dy, r, 0, 7); g.fill(); }   // the brain (lobes)
  g.strokeStyle = 'rgba(90,20,40,0.8)'; g.lineWidth = 5; g.beginPath(); g.moveTo(hx, hy - 90); g.lineTo(hx, hy + 60); g.stroke();
  for (let y = 720; y < 1180; y += 40) { g.fillStyle = 'rgba(255,220,230,0.35)'; g.beginPath(); g.roundRect(hx - 18, y, 36, 26, 8); g.fill(); }   // the spine
  const N = [[595, 920], [570, 895], [548, 850], [540, 780], [540, 700], [540, 600]];   // the spark sits at the UPPER belly (well above the hips)
  tube(g, N, 12, 'rgba(255,200,120,0.35)'); tube(g, N.slice(0, 1 + max(1, floor(run * 5))), 12, '#FFB23A');
  for (let i = 0; i < 6; i++) { const q = run - i * 0.04; if (q <= 0 || q >= 1) continue; const p = along(N, q); glow(g, p[0], p[1], 70 - i * 8, 'rgba(255,230,120,0.95)', 1 - i * 0.15); }
  const sp = 1 + 0.25 * sin(u * 30); glow(g, 595, 920, 120 * sp, 'rgba(255,60,40,0.95)', 0.9);
  g.save(); g.translate(595, 920); g.rotate(u * 3); g.fillStyle = '#FFE14A'; g.beginPath(); for (let i = 0; i < 16; i++) { const r = (i % 2 ? 22 : 56) * sp; g.lineTo(cos(i * PI / 8) * r, sin(i * PI / 8) * r); } g.closePath(); g.fill(); g.restore();   // the spark at the belly
  if (burst > 0) { glow(g, hx, hy, 320 * burst, 'rgba(255,90,60,0.9)', burst); g.save(); g.translate(hx, hy - 10); g.scale(burst, burst); g.rotate(-u); g.lineWidth = 14; g.strokeStyle = '#FFE14A'; g.fillStyle = 'rgba(255,70,50,0.35)'; g.beginPath();
    for (let i = 0; i < 24; i++) { const r = i % 2 ? 190 : 270 + 20 * sin(u * 20 + i); g.lineTo(cos(i * PI / 12) * r, sin(i * PI / 12) * r); } g.closePath(); g.fill(); g.stroke(); g.restore(); }
  g.fillStyle = '#FFF'; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(hx + sd * 42, hy + 70, 20, 26 + 10 * burst, 0, 0, 7); g.fill(); } g.fillStyle = '#111'; for (const sd of [-1, 1]) { g.beginPath(); g.arc(hx + sd * 42, hy + 72, 9, 0, 7); g.fill(); }
  grain(g, u); vig(g, 0.5, 520, 1250, 540, 1000); }

// ---------------- 1 in 19,000: zoom out over the tables ----------------
const COLS = 100, ROWS = 190;
export function oddsBoard(g, u, o = {}) { const z = ss(u / 2.1), cell = 200 * exp(-z * Math.log(200 / 9.6)), cx = 50, cy = 95;
  g.fillStyle = rad(g, 540, 960, 80, 1300, [[0, '#2A1452'], [0.6, '#160A30'], [1, '#08040F']]); g.fillRect(-200, -200, 1480, 2320);
  const ox = 540 - (cx + 0.5) * cell, oy = 1000 - (cy + 0.5) * cell, c0 = max(0, floor(-ox / cell) - 1), c1 = min(COLS, floor((1080 - ox) / cell) + 2), r0 = max(0, floor(-oy / cell) - 1), r1 = min(ROWS, floor((1920 - oy) / cell) + 2);
  for (let r = r0; r < r1; r++) for (let c = c0; c < c1; c++) { if (c === cx && r === cy) continue; const x = ox + c * cell, y = oy + r * cell, tw = 0.5 + 0.5 * sin(u * 3 + c * 0.7 + r * 1.3);
    if (cell > 34) { const s = cell / 120; g.fillStyle = `rgba(255,240,190,${0.12 + 0.08 * tw})`; g.beginPath(); g.moveTo(x + 50 * s, y + 26 * s); g.lineTo(x + 70 * s, y + 26 * s); g.lineTo(x + 100 * s, y + 80 * s); g.lineTo(x + 20 * s, y + 80 * s); g.closePath(); g.fill();
      g.fillStyle = '#5A6470'; g.fillRect(x + 56 * s, y + 84 * s, 8 * s, 22 * s); g.fillStyle = '#3FB8A8'; g.beginPath(); g.roundRect(x + 14 * s, y + 70 * s, 92 * s, 16 * s, 5 * s); g.fill(); g.fillStyle = '#9AD0F0'; g.beginPath(); g.roundRect(x + 30 * s, y + 60 * s, 72 * s, 14 * s, 6 * s); g.fill();
      g.fillStyle = '#0E0E10'; g.beginPath(); g.arc(x + 26 * s, y + 60 * s, 12 * s, 0, 7); g.fill(); g.fillStyle = `rgba(255,248,215,${0.75 + 0.25 * tw})`; g.beginPath(); g.ellipse(x + 60 * s, y + 22 * s, 24 * s, 9 * s, 0, 0, 7); g.fill(); }
    else { g.fillStyle = ['#3FE0C8', '#5AA8FF', '#B07AFF'][(c + 2 * r) % 3]; g.globalAlpha = 0.7 + 0.25 * tw; g.fillRect(x + cell * 0.15, y + cell * 0.25, cell * 0.7, cell * 0.5); g.globalAlpha = 1; } }   // vivid hues when tiny (a dull grey field read flat, colour gate)
  const x = ox + cx * cell, y = oy + cy * cell, s = max(cell, 44) / 120, pul = 1 + 0.1 * sin(u * 10);   // the ONE: red, glowing, a ring
  glow(g, x + cell / 2, y + cell / 2, max(190, 3 * cell) * pul, 'rgba(255,50,50,0.95)', 0.95);
  g.fillStyle = '#FF3A3A'; g.fillRect(x + cell / 2 - 38 * s, y + cell / 2 + 6 * s, 76 * s, 22 * s); g.fillStyle = '#0E0E10'; g.beginPath(); g.arc(x + cell / 2 - 30 * s, y + cell / 2 - 4 * s, 9 * s, 0, 7); g.fill();
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 6; g.beginPath(); g.arc(x + cell / 2, y + cell / 2, max(88, 1.2 * cell) * pul, 0, 7); g.stroke();
  const n = max(1, min(19000, round(19000 * ss((u - 0.1) / 2.0) ** 1.4))); g.font = '900 150px Arial Black, Arial'; g.textAlign = 'center'; g.lineWidth = 18; g.strokeStyle = INK; g.strokeText(n.toLocaleString('en-US'), 540, 330); g.fillStyle = '#FFE14A'; g.fillText(n.toLocaleString('en-US'), 540, 330);
  grain(g, u); vig(g, 0.5, 520, 1300, 540, 1000); }

// ---------------- the gag: your surgery has a podcast ----------------
function surgeonBust(g, x, y, s, cap, gown, talk, look) { g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = gown; g.beginPath(); g.moveTo(-170, 420); g.quadraticCurveTo(-170, 170, 0, 160); g.quadraticCurveTo(170, 170, 170, 420); g.closePath(); g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#0E0E10'; g.beginPath(); g.arc(0, 0, 130, 0, 7); g.fill();
  g.fillStyle = cap; g.beginPath(); g.ellipse(0, -40, 142, 100, 0, PI, 0); g.closePath(); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#CFEFF8'; g.beginPath(); g.roundRect(-96, 26, 192, 84 + 8 * talk, 26); g.fill(); g.lineWidth = 6; g.stroke(); g.strokeStyle = 'rgba(70,120,140,0.7)'; g.lineWidth = 4; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-70, 52 + i * 18); g.lineTo(70, 52 + i * 18); g.stroke(); }   // the mask
  g.fillStyle = '#FFF'; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 44, -14, 24, 28 - 14 * (talk > 0.8), 0, 0, 7); g.fill(); } g.fillStyle = '#111'; for (const sd of [-1, 1]) { g.beginPath(); g.arc(sd * 44 + 9 * look, -12, 10, 0, 7); g.fill(); }
  g.strokeStyle = INK; g.lineWidth = 26; g.beginPath(); g.arc(0, -10, 150, PI * 1.08, PI * 1.92); g.stroke(); g.strokeStyle = '#2B2B33'; g.lineWidth = 16; g.stroke();   // headphones
  for (const sd of [-1, 1]) { g.fillStyle = '#2B2B33'; g.beginPath(); g.roundRect(sd * 150 - 34, -60, 68, 110, 24); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#FF4A8A'; g.beginPath(); g.roundRect(sd * 150 - 20, -40, 40, 70, 14); g.fill(); }
  g.restore(); }
function mic(g, x, y, s, ax) { g.save(); g.strokeStyle = INK; g.lineWidth = 16 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(ax, 0); g.lineTo(ax + (x - ax) * 0.5, y - 220 * s); g.lineTo(x, y - 60 * s); g.stroke(); g.strokeStyle = '#5A5A66'; g.lineWidth = 9 * s; g.stroke();
  g.fillStyle = '#2B2B33'; g.beginPath(); g.roundRect(x - 34 * s, y - 70 * s, 68 * s, 120 * s, 32 * s); g.fill(); g.lineWidth = 6 * s; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(200,200,220,0.5)'; g.lineWidth = 3 * s; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(x - 26 * s, y - 50 * s + i * 20 * s); g.lineTo(x + 26 * s, y - 50 * s + i * 20 * s); g.stroke(); } g.restore(); }
export function podcastBoard(g, u, o = {}) { const bob = (p) => 8 * sin(u * 7 + p), laugh = ss((u - 1.2) / 0.2);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#3B1E5C'], [0.6, '#2A1446'], [1, '#160A26']]); g.fillRect(-200, -200, 1480, 2320);
  for (let r = 0; r < 7; r++) for (let c = 0; c < 6; c++) { const x = c * 190 - 30 + (r % 2) * 95, y = 380 + r * 150; g.fillStyle = (r + c) % 2 ? '#4A2872' : '#43226A'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 95, y - 50); g.lineTo(x + 190, y); g.lineTo(x + 95, y + 50); g.closePath(); g.fill(); }   // foam wall
  const on = 0.75 + 0.25 * sin(u * 5); glow(g, 540, 250, 300, `rgba(255,40,60,${0.8 * on})`, 0.8); g.fillStyle = '#C8102E'; g.beginPath(); g.roundRect(330, 180, 420, 140, 26); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.font = '900 92px Arial Black, Arial'; g.textAlign = 'center'; g.fillStyle = `rgba(255,240,240,${0.85 + 0.15 * on})`; g.fillText('ON AIR', 540, 284);
  // the table + you (lying, head on the pillow, blinking), between them
  g.fillStyle = '#5A6470'; g.fillRect(180, 1520, 720, 40); g.fillRect(500, 1560, 80, 260); g.fillStyle = '#7FC8E8'; g.beginPath(); g.roundRect(150, 1380, 780, 150, 40); g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#F4F7FA'; g.beginPath(); g.ellipse(300, 1380, 120, 50, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#0E0E10'; g.beginPath(); g.arc(310, 1320, 95, 0, 7); g.fill(); const bl = fr(u * 0.9) < 0.12 ? 0.15 : 1;
  g.fillStyle = '#FFF'; for (const dx of [-30, 40]) { g.beginPath(); g.ellipse(310 + dx, 1300, 20, 26 * bl, 0, 0, 7); g.fill(); } g.fillStyle = '#111'; for (const dx of [-30, 40]) { g.beginPath(); g.arc(310 + dx + 8 * sin(u * 2), 1300, 9 * bl, 0, 7); g.fill(); }
  // the two hosts + mics (booms come down between the heads)
  const talkA = u < 1.2 ? 0.5 + 0.5 * sin(u * 16) : laugh, talkB = u < 1.2 ? 0.5 + 0.5 * sin(u * 13 + 2) : laugh;
  surgeonBust(g, 250, 860 + bob(0) - 30 * laugh * abs(sin(u * 14)), 1.0, '#5FC8E0', '#2F9AC0', talkA, 1);
  surgeonBust(g, 830, 880 + bob(1.5) - 30 * laugh * abs(sin(u * 13)), 0.97, '#7FE0C0', '#3FB89A', talkB, -1);
  mic(g, 430, 1010, 1, 520); mic(g, 650, 1030, 1, 560);
  g.fillStyle = '#C8102E'; g.beginPath(); g.roundRect(330, 180, 420, 140, 26); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); g.fillStyle = `rgba(255,240,240,${0.85 + 0.15 * on})`; g.fillText('ON AIR', 540, 284);
  for (const [x, y, d, p] of [[440, 920, 1, 0], [640, 940, -1, 1.3]]) for (let i = 0; i < 3; i++) { const ph = fr(u * 1.8 + i / 3 + p); g.strokeStyle = `rgba(255,225,90,${0.9 * (1 - ph)})`; g.lineWidth = 7; g.beginPath(); g.arc(x, y, 30 + 60 * ph, d > 0 ? -0.6 : PI - 0.6, d > 0 ? 0.6 : PI + 0.6); g.stroke(); }
  grain(g, u); vig(g, 0.4, 560, 1300, 540, 960); }
