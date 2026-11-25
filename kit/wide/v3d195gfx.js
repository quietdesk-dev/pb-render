// kit/wide/v3d195gfx.js (s195 READY-D, 2026-11-25): the boards, REDESIGNED after the creator's note "looks like Claude made it on a template".
// No shared template: each board has its own world and design language, all drawn in code (screen space 1080x1920, world = screen):
//   cafe (line 3)      : a warm cafe counter at night, bokeh, a real pour (arc, splash, rising levels, steam, sheen), cups land with squash/stretch,
//                        a chalkboard tally counts them (3 x 5).
//   chest (line 4)     : a chest cutaway in depth layers (hoodie edge, ribs, lungs, the heart, vessels behind); the camera dollies through them;
//                        a stylized-anatomical heart pounds with a pressure wave; the readout is a bedside-monitor strip (no invented numbers).
//   wires (line 6)     : the heart's electrical wiring as a cyan hologram: clean pulses, then misfires crackle across it; a jagged glitch trace.
//   storm (line 7)     : inside his head (profile): a real brain shape (lobes, folds, cerebellum), a neuron web, storms of firing rolling through it.
//   clip (line 8)      : a doctor's clipboard on a desk: grain, metal clip, paper curl, a pen drawing on the line, a 5th cup struck out, a MAX stamp.
//   savanna (twist)    : outdoors, a huge elephant thumps down with a giant can: dust burst, cracks, birds, a slurp.
// Truth: no number appears that the script doesn't say (no BPM values). No board label repeats the caption.
import { glow, can2D, shadeC } from './v3cplates.js';
const { sin, cos, max, min, PI, abs, floor, exp, hypot, atan2, sqrt } = Math;
export const INK = '#120e18';
const cl = (x) => max(0, min(1, x)), ss = (x) => { const u = cl(x); return u * u * u * (u * (u * 6 - 15) + 10); }, lerp = (a, b, k) => a + (b - a) * k;
const back = (x, s = 1.70158) => { const u = cl(x) - 1; return 1 + (s + 1) * u * u * u + s * u * u; };
const fr = (x) => ((x % 1) + 1) % 1;
const rnd = (i) => { const x = sin(i * 127.1 + 311.7) * 43758.5453; return x - floor(x); };
const grainC = (a = 16) => { const c = new OffscreenCanvas(256, 256), g = c.getContext('2d'), d = g.createImageData(256, 256); let s = 7; for (let i = 0; i < d.data.length; i += 4) { s = (s * 16807) % 2147483647; const v = s % 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = a; } g.putImageData(d, 0, 0); return c; };
const GR = grainC(15); let GP = null;
const grain = (g, u) => { if (!GP) GP = g.createPattern(GR, 'repeat'); g.save(); g.translate(floor(rnd(floor(u * 24)) * 256), floor(rnd(floor(u * 24) + 9) * 256)); g.fillStyle = GP; g.fillRect(-512, -512, 2200, 3000); g.restore(); };
const vig = (g, a = 0.55, r0 = 480, r1 = 1250, cx = 540, cy = 900) => { const r = g.createRadialGradient(cx, cy, r0, cx, cy, r1); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = r; g.fillRect(-200, -200, 1480, 2320); };
const lin = (g, x0, y0, x1, y1, stops) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; };
const rad = (g, x, y, r0, r1, stops, x1 = x, y1 = y) => { const gr = g.createRadialGradient(x, y, r0, x1, y1, r1); stops.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; };
const T9 = (g, s, x, y, px, col, o = {}) => { g.save(); g.font = `${o.w || 900} ${px}px ${o.font || '"Arial Black", Arial'}`; g.textAlign = o.al || 'center'; g.textBaseline = 'middle'; if (o.stroke) { g.lineJoin = 'round'; g.lineWidth = px * 0.16; g.strokeStyle = o.stroke; g.strokeText(s, x, y); } g.fillStyle = col; g.fillText(s, x, y); g.restore(); };

// =============================================================== CAFE (line 3) ===============================================================
// a white ceramic cup: x, y = bottom centre; fill 0..1 (coffee level), sq = squash (landing), u = time (steam)
function mug(g, x, y, s, fill, sq, u, i) { g.save(); g.translate(x, y); g.scale(s * (1 + 0.22 * sq), s * (1 - 0.26 * sq));
  // saucer
  g.fillStyle = lin(g, 0, -10, 0, 12, [[0, '#FFFFFF'], [1, '#B9B2A8']]); g.beginPath(); g.ellipse(0, 0, 92, 20, 0, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
  // handle
  g.lineWidth = 15; g.strokeStyle = INK; g.beginPath(); g.ellipse(58, -62, 26, 30, 0, -1.3, 1.4); g.stroke(); g.lineWidth = 8; g.strokeStyle = '#E9E4DC'; g.stroke();
  // body (ceramic: warm key from the left, cool bounce right, a vertical sheen)
  g.beginPath(); g.moveTo(-60, -120); g.lineTo(60, -120); g.bezierCurveTo(60, -40, 48, -6, 0, -4); g.bezierCurveTo(-48, -6, -60, -40, -60, -120); g.closePath();
  g.fillStyle = lin(g, -60, 0, 60, 0, [[0, '#FFF6E8'], [0.28, '#FFFFFF'], [0.7, '#D9D3CB'], [1, '#9C978F']]); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.ellipse(-36, -72, 7, 34, 0.08, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,170,80,0.18)'; g.beginPath(); g.ellipse(36, -40, 14, 30, -0.2, 0, 7); g.fill();   // warm bounce from the coffee light
  // the rim + the coffee inside (level rises; crema ring; a moving sheen)
  g.fillStyle = '#2A1A12'; g.beginPath(); g.ellipse(0, -120, 60, 15, 0, 0, 7); g.fill();
  if (fill > 0) { const k = 0.25 + 0.75 * fill; g.save(); g.beginPath(); g.ellipse(0, -120, 57, 13, 0, 0, 7); g.clip(); g.fillStyle = rad(g, -12, -124, 2, 60, [[0, '#C98A4E'], [0.45, '#7A4320'], [1, '#3A1E0C']]); g.beginPath(); g.ellipse(0, -120 + 6 * (1 - k), 56 * k, 12.5 * k, 0, 0, 7); g.fill();
    g.strokeStyle = 'rgba(240,200,140,0.7)'; g.lineWidth = 3; g.beginPath(); g.ellipse(0, -120 + 6 * (1 - k), 44 * k, 9 * k, 0, 0, 7); g.stroke();
    g.fillStyle = 'rgba(255,240,210,0.55)'; g.beginPath(); g.ellipse(-18 + 10 * sin(u * 3 + i), -123, 14 * k, 3, 0, 0, 7); g.fill(); g.restore(); }
  g.lineWidth = 5; g.strokeStyle = INK; g.beginPath(); g.ellipse(0, -120, 60, 15, 0, 0, 7); g.stroke();
  // steam (filled cups)
  if (fill > 0.6) { g.lineCap = 'round'; for (let j = 0; j < 3; j++) { const ph = (u * 0.9 + j * 0.33 + i * 0.17) % 1, a = sin(ph * PI) * 0.55 * cl((fill - 0.6) / 0.3); g.strokeStyle = `rgba(255,245,230,${a})`; g.lineWidth = 9 - 5 * ph;
    g.beginPath(); const x0 = -22 + j * 22; g.moveTo(x0, -138 - ph * 40); g.bezierCurveTo(x0 - 18, -160 - ph * 70, x0 + 18, -185 - ph * 80, x0 - 6, -215 - ph * 90); g.stroke(); } }
  g.restore(); }
// the cafe: 15 cups in 3 rows on a glossy counter; the can (from the match cut) pours along the rows; a chalkboard tallies the count
export function cafeBoard(g, u) {
  // back wall: espresso dark, warm practical lights, bokeh discs drifting
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#1A0E08'], [0.45, '#2E180C'], [1, '#0E0704']]); g.fillRect(-200, -200, 1480, 2320);
  for (let i = 0; i < 26; i++) { const x = (rnd(i) * 1300 - 110 + u * 18 * (0.5 + rnd(i + 3))) , y = 180 + rnd(i + 7) * 640, r = 30 + rnd(i + 11) * 70, warm = rnd(i + 2) < 0.75;
    g.fillStyle = warm ? `rgba(255,${150 + floor(rnd(i + 5) * 60)},80,${0.08 + 0.12 * rnd(i + 9)})` : `rgba(120,190,255,${0.06 + 0.06 * rnd(i)})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  for (const [x, y] of [[170, 120], [910, 150]]) { glow(g, x, y + 120, 260, 'rgba(255,170,80,0.55)', 0.9); g.strokeStyle = '#2A1A10'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, -200); g.lineTo(x, y); g.stroke();
    g.fillStyle = lin(g, x - 50, 0, x + 50, 0, [[0, '#5A3A1E'], [0.5, '#9A6A3A'], [1, '#3A2412']]); g.beginPath(); g.moveTo(x - 60, y + 60); g.lineTo(x - 22, y); g.lineTo(x + 22, y); g.lineTo(x + 60, y + 60); g.closePath(); g.fill(); g.fillStyle = '#FFE2A8'; g.beginPath(); g.ellipse(x, y + 62, 40, 9, 0, 0, 7); g.fill(); }
  // the chalkboard (tally marks build as the cups land: 3 groups of 5; then "= 15" in chalk)
  { const bx = 190, by = 400, bw = 700, bh = 280; g.save(); g.translate(540, by + bh / 2); g.rotate(-0.02); g.translate(-540, -(by + bh / 2));
    g.fillStyle = '#5A3A22'; g.beginPath(); g.roundRect(bx - 18, by - 18, bw + 36, bh + 36, 14); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
    g.fillStyle = lin(g, bx, by, bx + bw, by + bh, [[0, '#2C3A34'], [1, '#1A2420']]); g.fillRect(bx, by, bw, bh);
    g.fillStyle = 'rgba(255,255,255,0.05)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(bx + 60 + rnd(i + 40) * 460, by + 50 + rnd(i + 50) * 200, 70, 22, rnd(i) * 3, 0, 7); g.fill(); }   // smudges
    const n = cupsLanded(u); g.strokeStyle = '#F4F1E6'; g.lineCap = 'round'; g.lineWidth = 11;
    for (let k = 0; k < n.count; k++) { const grp = floor(k / 5), j = k % 5, gx = bx + 70 + grp * 150, part = k === n.count - 1 ? n.frac : 1; g.globalAlpha = 0.92;
      g.beginPath(); if (j < 4) { const x = gx + j * 26; g.moveTo(x, by + 70); g.lineTo(x + 2 * sin(k), by + 70 + 150 * part); } else { g.moveTo(gx - 16, by + 200); g.lineTo(gx - 16 + 130 * part, by + 200 - 120 * part); } g.stroke(); }
    if (u > 1.2) { const k = back((u - 1.2) / 0.25); g.save(); g.globalAlpha = 0.95 * cl((u - 1.2) / 0.1); g.translate(bx + 590, by + 150); g.scale(k, k); T9(g, '=15', 0, 0, 96, '#FFE07A', { font: '"Comic Sans MS", "Segoe Print", cursive', w: 700 }); g.restore(); }
    g.restore(); }
  // the counter: a glossy dark-wood top in perspective + a front edge, warm rim light
  const cy = 1000; g.fillStyle = lin(g, 0, cy - 40, 0, 1500, [[0, '#6A3E22'], [0.25, '#4A2A16'], [1, '#1E0F06']]); g.beginPath(); g.moveTo(-200, 1500); g.lineTo(-200, cy - 10); g.lineTo(1280, cy - 10); g.lineTo(1280, 1500); g.fill();
  g.fillStyle = 'rgba(255,200,140,0.35)'; g.fillRect(-200, cy - 12, 1480, 6); g.fillStyle = lin(g, 0, 1440, 0, 1920, [[0, '#2A160A'], [1, '#0A0503']]); g.fillRect(-200, 1440, 1480, 500); g.fillStyle = 'rgba(255,190,120,0.25)'; g.fillRect(-200, 1440, 1480, 5);
  // cups: 3 rows of 5, the back row smaller; reflections in the gloss
  const C = cupPos(); const P = pourState(u);
  for (let pass = 0; pass < 2; pass++) for (let i = 14; i >= 0; i--) { const c = C[i], L = u - c.t; if (L < 0) continue; const drop = L < 0.12 ? (1 - L / 0.12) : 0, sq = L >= 0.12 && L < 0.34 ? sin((L - 0.12) / 0.22 * PI) * exp(-(L - 0.12) * 6) : 0, st = drop > 0 ? -0.18 * drop : sq;
    const fill = cl((u - c.t - 0.12) / 0.3), y = c.y - 260 * drop * drop;
    if (pass === 0) { g.save(); g.globalAlpha = 0.22; g.translate(c.x, c.y + 8); g.scale(1, -0.45); mug(g, 0, 0, c.s, fill, 0, u, i); g.restore(); }
    else mug(g, c.x, y, c.s, fill, st, u, i); }
  // the can pours: a thick liquid stream (arc from the can mouth to the cup that is filling), a splash crown + droplets, a sheen line
  { const [mx, my, ang, h] = P.can; can2D(g, mx, my, h, '#1E9BF0', { tilt: ang });
    if (P.k > 0) { const sx = mx + h * 0.98 * sin(ang) - 6, sy = my - h * 0.98 * cos(ang) + 4, [tx, ty] = P.to, w = 30 * P.k, cx1 = sx + 70, cy1 = sy + 10;
      g.lineCap = 'round'; for (const [lw, col] of [[w + 10, INK], [w, '#6B3A18'], [w * 0.45, '#A8662E'], [w * 0.15, 'rgba(255,230,190,0.9)']]) { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(cx1 + 6 * sin(u * 31), cy1, tx + 3 * sin(u * 23), ty); g.stroke(); }
      for (let j = 0; j < 9; j++) { const ph = (u * 3.2 + j / 9) % 1, a = (j / 9) * PI * 2 + u, r = 18 + 70 * ph; g.fillStyle = `rgba(150,90,40,${0.9 * (1 - ph)})`; g.beginPath(); g.arc(tx + cos(a) * r, ty - 18 - 80 * ph * (1 - ph) * 4 * (0.5 + 0.5 * rnd(j)), 6 * (1 - ph) + 2, 0, 7); g.fill(); }
      g.strokeStyle = 'rgba(255,240,220,0.75)'; g.lineWidth = 4; g.beginPath(); g.ellipse(tx, ty - 4, 30 + 6 * sin(u * 40), 8, 0, PI, 2 * PI); g.stroke(); } }
  grain(g, u); vig(g, 0.6, 520, 1300, 540, 860); }
// cups: positions + landing times (they land in pour order, front row first, left to right; the pour follows)
const cupPos = () => { const out = []; const rows = [[1370, 1.16, 0], [1185, 0.98, 5], [1025, 0.82, 10]];
  for (const [y, s, i0] of rows) for (let c = 0; c < 5; c++) { const i = i0 + c, x = 540 + (c - 2) * 182 * s; out.push({ x, y, s, t: 0.18 + i * 0.062 }); } return out; };
const cupsLanded = (u) => { const C = cupPos(); let n = 0, frac = 1; for (const c of C) if (u >= c.t) { n++; frac = cl((u - c.t) / 0.06); } return { count: n, frac }; };
function pourState(u) { const C = cupPos(), i = max(0, min(14, floor((u - 0.18) / 0.062))), c = C[i], k = ss((u - 0.12) / 0.12) * (1 - ss((u - 1.28) / 0.15));
  const enter = ss(u / 0.22), h = lerp(620, 300, enter), ang = lerp(0.2, 1.95, ss((u - 0.02) / 0.2)); const tx = c.x, ty = c.y - 120 * c.s;
  const mx = lerp(540, tx - 250, enter), my = lerp(1150, ty - 300, enter); return { can: [mx, my, ang, h], to: [tx, ty], k }; }

// =============================================================== CHEST (line 4) ===============================================================
// a stylized-anatomical heart (front view, his left on the right of the screen): ventricles, atria, aorta arch + branches, pulmonary trunk,
// vena cava, coronary vessels, shading + rim + a highlight. b = beat 0..1 (contraction), s = size
export function anatomicalHeart(g, x, y, s, b, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s / 300, s / 300); const sq = 1 - 0.09 * b, st = 1 + 0.05 * b;
  const ink = (lw = 7) => { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); };
  // great vessels (behind): vena cava (blue, right of screen-left), aorta arch (red) + 3 branches, pulmonary trunk (purple-blue)
  g.lineCap = 'round';
  const tube = (pts, w, c0, c1) => { g.beginPath(); g.moveTo(...pts[0]); g.bezierCurveTo(...pts[1], ...pts[2], ...pts[3]); g.lineWidth = w + 14; g.strokeStyle = INK; g.stroke(); g.lineWidth = w; g.strokeStyle = c0; g.stroke(); g.lineWidth = w * 0.35; g.strokeStyle = c1; g.stroke(); };
  tube([[-120, -60], [-130, -170], [-125, -260], [-120, -330]], 70, '#3F5FB8', 'rgba(170,200,255,0.55)');
  for (const [bx, by, ex, ey] of [[-40, -250, -70, -360], [10, -262, 10, -380], [60, -250, 90, -350]]) tube([[bx, by], [bx, by - 40], [ex, ey + 30], [ex, ey]], 30, '#C8283A', 'rgba(255,160,170,0.6)');
  g.beginPath(); g.moveTo(-30, -60); g.bezierCurveTo(-40, -230, 120, -300, 150, -150); g.lineWidth = 92; g.strokeStyle = INK; g.stroke(); g.lineWidth = 78; g.strokeStyle = '#D8343F'; g.stroke(); g.lineWidth = 26; g.strokeStyle = 'rgba(255,170,170,0.6)'; g.beginPath(); g.moveTo(-40, -90); g.bezierCurveTo(-48, -220, 100, -280, 132, -170); g.stroke();
  tube([[30, -40], [60, -150], [120, -170], [190, -200]], 66, '#5A4FA8', 'rgba(200,190,255,0.5)');
  g.save(); g.scale(sq, st);
  // atria (back bumps)
  g.beginPath(); g.ellipse(-130, -40, 80, 70, -0.3, 0, 7); g.fillStyle = rad(g, -150, -70, 10, 100, [[0, '#E86070'], [1, '#8A1A2A']]); g.fill(); ink();
  g.beginPath(); g.ellipse(120, -50, 70, 60, 0.3, 0, 7); g.fillStyle = rad(g, 110, -70, 10, 90, [[0, '#E05868'], [1, '#801828']]); g.fill(); ink();
  // ventricles: one muscular body, apex down-left
  g.beginPath(); g.moveTo(-150, -20); g.bezierCurveTo(-210, 80, -150, 230, -40, 300); g.bezierCurveTo(10, 330, 40, 310, 80, 250); g.bezierCurveTo(170, 140, 200, 20, 150, -40); g.bezierCurveTo(80, -90, -90, -90, -150, -20); g.closePath();
  g.fillStyle = rad(g, -60, -10, 20, 330, [[0, '#FF7A82'], [0.35, '#E0303E'], [0.8, '#9A1424'], [1, '#5E0A16']], 10, 90); g.fill(); ink(8);
  g.save(); g.clip();
  g.fillStyle = 'rgba(40,0,20,0.35)'; g.beginPath(); g.ellipse(150, 140, 140, 260, -0.3, 0, 7); g.fill();   // core shadow on his left side
  g.strokeStyle = 'rgba(255,190,150,0.5)'; g.lineWidth = 18; g.beginPath(); g.moveTo(-170, 40); g.bezierCurveTo(-180, 140, -120, 250, -40, 300); g.stroke();   // warm rim
  // the groove between the ventricles + coronary vessels (with fat-yellow edging) and veins (blue)
  g.lineCap = 'round'; const ves = (pts, w, col) => { g.beginPath(); g.moveTo(...pts[0]); for (let i = 1; i < pts.length; i++) g.quadraticCurveTo(...pts[i]); g.lineWidth = w + 6; g.strokeStyle = 'rgba(255,214,120,0.55)'; g.stroke(); g.lineWidth = w; g.strokeStyle = col; g.stroke(); };
  ves([[20, -60], [-10, 60, 10, 140], [40, 260, 20, 300]], 12, '#8A0E1E');
  ves([[20, 40], [-60, 80, -90, 150]], 7, '#A0142A'); ves([[30, 120], [90, 150, 120, 210]], 7, '#A0142A'); ves([[0, 190], [-40, 230, -70, 260]], 6, '#A0142A');
  ves([[-120, -10], [-150, 60, -150, 140]], 9, '#4A5AB0'); ves([[110, 0], [150, 70, 140, 150]], 8, '#4A5AB0');
  g.restore();
  // specular highlight
  g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(-90, 30, 34, 16, -0.9, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.ellipse(-100, 22, 12, 6, -0.9, 0, 7); g.fill();
  g.restore(); g.restore(); }
const beatOf = (u, f) => { const ph = fr(u * f); return exp(-ph * 9) + 0.5 * exp(-fr(ph + 0.82) * 9); };
// u = s since the board start (negative while the portal opens), d = how long the rate climbs
export function chestBoard(g, u, d = 1.4) { const f = lerp(1.6, 2.7, ss((u + 0.6) / (d + 0.6))), b = beatOf(u + 1, f), cam = ss((u + 0.6) / 1.6);
  // deep cavity
  g.fillStyle = rad(g, 540, 760, 40, 1100, [[0, '#5A0E1C'], [0.6, '#260610'], [1, '#0A0206']]); g.fillRect(-200, -200, 1480, 2320);
  // vessel web on the back wall (depth 0.1)
  g.save(); g.translate(540, 760); g.scale(1 + 0.08 * cam, 1 + 0.08 * cam); g.strokeStyle = 'rgba(255,80,100,0.16)'; g.lineCap = 'round';
  for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2 + 0.2; let x = 0, y = 0; g.lineWidth = 10; g.beginPath(); g.moveTo(x, y); for (let k = 1; k < 6; k++) { const aa = a + 0.4 * sin(k * 1.7 + i); x += cos(aa) * 130; y += sin(aa) * 130; g.lineTo(x, y); g.lineWidth = 10 - k; } g.stroke(); }
  g.restore();
  // the pressure waves (one per beat), behind the heart
  { const ph = fr(u * f); for (let r = 0; r < 2; r++) { const k = fr(ph + r * 0.5), R = 180 + 820 * k; g.strokeStyle = `rgba(255,140,150,${0.45 * (1 - k) * (1 - k)})`; g.lineWidth = 40 * (1 - k) + 4; g.beginPath(); g.arc(540, 740, R, 0, 7); g.stroke(); } }
  glow(g, 540, 720, 560 * (0.85 + 0.25 * b), 'rgba(255,70,90,0.55)', 0.7);
  // the lungs (depth 0.5): soft lobes either side, they shove on each beat
  const pz = 1 + 0.35 * cam, sh = 10 * b;
  for (const sd of [-1, 1]) { g.save(); g.translate(540 + sd * (330 * pz + sh), 760); g.scale(pz * sd, pz);
    g.beginPath(); g.moveTo(-60, -360); g.bezierCurveTo(90, -380, 190, -150, 200, 60); g.bezierCurveTo(205, 300, 120, 400, -10, 380); g.bezierCurveTo(-90, 360, -130, 200, -110, 0); g.bezierCurveTo(-100, -200, -130, -330, -60, -360); g.closePath();
    g.fillStyle = rad(g, 30, -120, 20, 420, [[0, '#F5A8B4'], [0.6, '#D86E86'], [1, '#7A2A44']]); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
    g.save(); g.clip(); g.strokeStyle = 'rgba(120,30,60,0.35)'; g.lineWidth = 6; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(-80 + i * 10, -300 + i * 70); g.bezierCurveTo(0, -260 + i * 70, 80, -240 + i * 70, 190, -200 + i * 75); g.stroke(); }
    g.fillStyle = 'rgba(255,255,255,0.22)'; g.beginPath(); g.ellipse(20, -200, 40, 90, 0.3, 0, 7); g.fill(); g.restore(); g.restore(); }
  // THE HEART (depth 0.7)
  { const hz = 1 + 0.5 * cam; anatomicalHeart(g, 540 + 6 * sin(u * 40) * b, 760, 300 * hz * (1 + 0.1 * b), b, { rot: 0.18 }); }
  // the ribcage (depth 1.6: it slides past the camera: the dolly through the layers)
  { const rz = 1 + 1.6 * cam, spread = 1 + 1.1 * cam, a = 1 - ss((cam - 0.5) / 0.4); g.save(); g.globalAlpha = a; g.translate(540, 760); g.scale(rz, rz);
    // sternum
    { const sa = 1 - ss(cam / 0.45); if (sa > 0) { g.save(); g.globalAlpha *= sa; g.translate(0, -700 * ss(cam / 0.45)); g.fillStyle = lin(g, -40, 0, 40, 0, [[0, '#CFC2A6'], [0.5, '#FFF6E2'], [1, '#B8A888']]); g.beginPath(); g.roundRect(-38, -520, 76, 560, 30); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); g.restore(); } }
    for (let i = 0; i < 6; i++) { const y = -470 + i * 120; for (const sd of [-1, 1]) { g.save(); g.scale(sd, 1); g.translate(60 * spread + 60 * (spread - 1) * 2, 0);
      g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(160, y - 70, 340, y - 10, 430, y + 110); g.lineWidth = 46; g.lineCap = 'round'; g.strokeStyle = INK; g.stroke(); g.lineWidth = 34; g.strokeStyle = '#E9DDC2'; g.stroke(); g.lineWidth = 10; g.strokeStyle = 'rgba(255,255,245,0.9)'; g.beginPath(); g.moveTo(10, y - 8); g.bezierCurveTo(160, y - 80, 330, y - 22, 420, y + 96); g.stroke();
      g.lineWidth = 8; g.strokeStyle = 'rgba(120,90,60,0.5)'; g.beginPath(); g.moveTo(20, y + 12); g.bezierCurveTo(170, y - 50, 330, y + 8, 410, y + 120); g.stroke(); g.restore(); } }
    g.restore(); }
  // the hoodie cutaway edge (depth 3: the near frame, almost gone): teal fabric with a torn, stitched rim
  { const ez = 1 + 3.2 * cam; g.save(); g.translate(540, 760); g.scale(ez, ez); g.beginPath(); g.rect(-3000, -3000, 6000, 6000); g.moveTo(560, 0); for (let i = 0; i <= 48; i++) { const a = i / 48 * PI * 2, r = 560 + 22 * sin(i * 7.3) + 12 * sin(i * 3.1); g.lineTo(cos(a) * r, sin(a) * r * 1.25); }
    g.fillStyle = '#17B3A6'; g.fill('evenodd'); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); g.restore(); }
  // the bedside readout (in the world: a monitor strip, no numbers): a fast ECG + a heart icon + the rate bar climbing
  { const x0 = 70, y0 = 250, w = 600, h = 150; g.save(); g.fillStyle = lin(g, 0, y0 - 14, 0, y0 + h + 14, [[0, '#3A3F4A'], [1, '#1E2128']]); g.beginPath(); g.roundRect(x0 - 14, y0 - 14, w + 28, h + 28, 18); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
    g.fillStyle = '#03140A'; g.fillRect(x0, y0, w, h); g.restore(); trace(g, x0, y0, w - 130, h, u, { col: '#3CF08A', f: f, chaos: 0 });
    const hb = 1 + 0.25 * b; g.save(); g.translate(x0 + w - 70, y0 + 52); g.scale(hb, hb); heartIcon(g, 0, 0, 26, '#FF4A5A'); g.restore(); glow(g, x0 + w - 70, y0 + 52, 60, 'rgba(255,60,80,0.8)', 0.5 * b);
    const lv = ss((u + 0.6) / (d + 0.6)); for (let i = 0; i < 8; i++) { const on = i / 8 < lv * 0.95 + 0.1; g.fillStyle = on ? (i > 5 ? '#FF4A5A' : i > 3 ? '#FFD21F' : '#3CF08A') : 'rgba(255,255,255,0.08)'; g.fillRect(x0 + w - 108 + i * 12, y0 + h - 22 - i * 5, 9, 12 + i * 5); } }
  grain(g, u); vig(g, 0.55 + 0.1 * b, 420, 1200, 540, 760); }
// an ECG trace in a box (u, f beats/s, chaos 0..1): a bright head + a fading tail (a monitor sweep)
function trace(g, x0, y0, w, h, u, o = {}) { const N = 160, ym = y0 + h * 0.6, pts = []; g.save(); g.beginPath(); g.rect(x0, y0, w, h); g.clip();
  g.strokeStyle = 'rgba(60,240,138,0.1)'; g.lineWidth = 2; for (let x = x0; x < x0 + w; x += 30) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y0 + h); g.stroke(); }
  for (let i = 0; i <= N; i++) { const q = (i / N) * 2.4 + u * (o.f || 2) * 0.0, p = ((i / N) * 2.6 * (o.f || 2) / 1.6) % 1, sp = p < 0.05 ? -h * 0.45 * sin(p / 0.05 * PI) : p < 0.09 ? h * 0.14 * sin((p - 0.05) / 0.04 * PI) : p > 0.3 && p < 0.42 ? -h * 0.08 * sin((p - 0.3) / 0.12 * PI) : 0;
    pts.push([x0 + w * i / N, ym + sp + (o.chaos || 0) * h * 0.3 * sin(q * 37 + u * 9)]); }
  const head = fr(u * 0.9), hi = min(N, floor(head * N)); g.lineJoin = 'round';
  for (let i = 1; i <= N; i++) { const age = ((hi - i) + N) % N / N; if (age > 0.85) continue; g.strokeStyle = o.col; g.globalAlpha = 1 - age; g.lineWidth = 5; g.beginPath(); g.moveTo(...pts[i - 1]); g.lineTo(...pts[i]); g.stroke(); }
  g.globalAlpha = 1; glow(g, pts[hi][0], pts[hi][1], 40, 'rgba(120,255,170,0.9)', 0.9); g.restore(); }
function heartIcon(g, x, y, s, col) { g.beginPath(); g.moveTo(x, y + 0.42 * s); g.bezierCurveTo(x - 1.15 * s, y - 0.3 * s, x - 0.6 * s, y - 1.05 * s, x, y - 0.48 * s); g.bezierCurveTo(x + 0.6 * s, y - 1.05 * s, x + 1.15 * s, y - 0.3 * s, x, y + 0.42 * s); g.fillStyle = col; g.fill(); }

// =============================================================== WIRES (line 6) ===============================================================
// the heart's electrical system as a hologram: the outline quivers, clean pulses run SA node -> AV node -> down the walls,
// then misfires: sparks pop up all over and lightning crackles between them; a jagged glitch trace across the screen
const HOLO = new OffscreenCanvas(1080, 1300);
const HEART_OUT = (() => { const P = []; for (let i = 0; i <= 90; i++) { const a = i / 90 * PI * 2; const r = 300 * (1 - 0.18 * sin(a) + 0.12 * cos(2 * a) - 0.05 * cos(3 * a)); P.push([cos(a + 0.35) * r * 0.92, sin(a + 0.35) * r * 1.05 + 20]); } return P; })();
const WIRE = [[150, -230], [60, -120], [0, -40], [-10, 60], [-60, 160], [-120, 230], [-170, 200], [-200, 80]];
const WIRE2 = [[0, -40], [40, 70], [100, 170], [130, 120], [170, 20]];
const along = (pts, k) => { const n = pts.length - 1, f = cl(k) * n, i = min(n - 1, floor(f)), t = f - i; return [lerp(pts[i][0], pts[i + 1][0], t), lerp(pts[i][1], pts[i + 1][1], t)]; };
function bolt(g, a, b, seed, jag = 26, lw = 5, col = '#FFF27A') { const n = 7; g.beginPath(); g.moveTo(...a); for (let i = 1; i < n; i++) { const k = i / n, nx = -(b[1] - a[1]), ny = b[0] - a[0], L = hypot(nx, ny) || 1, o = (rnd(seed * 13 + i) - 0.5) * 2 * jag; g.lineTo(lerp(a[0], b[0], k) + nx / L * o, lerp(a[1], b[1], k) + ny / L * o); } g.lineTo(...b);
  g.lineJoin = 'round'; g.lineWidth = lw * 3; g.strokeStyle = 'rgba(80,220,255,0.25)'; g.stroke(); g.lineWidth = lw; g.strokeStyle = col; g.stroke(); }
export function wiresBoard(g, u) { const w = ss((u - 0.25) / 0.45), fr = floor(u * 14);
  g.fillStyle = rad(g, 540, 720, 60, 1200, [[0, '#0E2440'], [0.5, '#071426'], [1, '#02060E']]); g.fillRect(-200, -200, 1480, 2320);
  g.strokeStyle = 'rgba(80,200,255,0.07)'; g.lineWidth = 2; for (let x = -20; x < 1100; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1920); g.stroke(); } for (let y = 0; y < 1920; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); }
  g.save(); g.translate(540 + 14 * w * sin(u * 29) * sin(u * 7), 700 + 9 * w * sin(u * 23)); g.rotate(0.12 + 0.05 * w * sin(u * 17));
  // the heart: the anatomical heart washed into a blue hologram (offscreen), it QUIVERS once things go wrong; a cyan halo
  { const hg = HOLO.getContext('2d'); hg.setTransform(1, 0, 0, 1, 0, 0); hg.globalCompositeOperation = 'source-over'; hg.clearRect(0, 0, 1080, 1300); anatomicalHeart(hg, 540, 700, 300, 0.4 * (1 - w) * exp(-(((u * 1.5) % 1 + 1) % 1) * 8), {});
    hg.globalCompositeOperation = 'source-atop'; hg.fillStyle = 'rgba(16,70,150,0.62)'; hg.fillRect(0, 0, 1080, 1300); hg.globalCompositeOperation = 'source-over';
    glow(g, 0, 20, 420, 'rgba(80,200,255,0.35)', 0.8); g.save(); g.transform(1 + 0.03 * w * sin(u * 41), 0.04 * w * sin(u * 29), 0.04 * w * sin(u * 33), 1 + 0.03 * w * sin(u * 37), 0, 0); g.globalAlpha = 0.95; g.drawImage(HOLO, -540, -700); g.restore(); }
  // the wiring (dim) + the clean pulses (before the chaos)
  for (const W of [WIRE, WIRE2]) { g.beginPath(); W.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.lineWidth = 8; g.strokeStyle = 'rgba(255,230,120,0.25)'; g.stroke(); }
  const node = (p, r, a) => { glow(g, p[0], p[1], r * 3, 'rgba(255,240,140,0.9)', a); g.fillStyle = `rgba(255,250,200,${a})`; g.beginPath(); g.arc(p[0], p[1], r, 0, 7); g.fill(); };
  node(WIRE[0], 14, 0.6 + 0.4 * (1 - w)); node(WIRE[2], 11, 0.5);
  if (w < 1) { const ph = (((u * 1.7) % 1) + 1) % 1; for (const W of [WIRE, WIRE2]) { const p = along(W, ph * 1.2); glow(g, p[0], p[1], 90, 'rgba(255,240,120,0.95)', 1 - w); g.fillStyle = `rgba(255,255,230,${1 - w})`; g.beginPath(); g.arc(p[0], p[1], 12, 0, 7); g.fill(); } }
  // the misfires: sparks pop at random spots on the heart (re-rolled ~14x a second), lightning crackles between them (thin, local: no full-screen flash)
  if (w > 0) { const S = []; for (let i = 0; i < 9; i++) { const a = rnd(fr * 7 + i) * PI * 2, r = 60 + 220 * rnd(fr * 11 + i * 3); S.push([cos(a) * r, sin(a) * r * 1.05]); }
    for (let i = 0; i < 8; i++) if (rnd(fr * 5 + i) < 0.75 * w) bolt(g, S[i], S[i + 1], fr * 17 + i, 30, 4 + 3 * rnd(i + fr), i % 3 ? '#FFF27A' : '#9FF0FF');
    for (let i = 0; i < 9; i++) node(S[i], 8 + 8 * rnd(fr + i), w * (0.5 + 0.5 * rnd(fr * 3 + i)));
    for (let i = 0; i < 3; i++) { const a = rnd(fr * 9 + i) * PI * 2, R = 310; bolt(g, [cos(a) * R * 0.9, sin(a) * R], [cos(a) * (R + 160), sin(a) * (R + 160)], fr * 23 + i, 22, 3, '#9FF0FF'); }   // arcs jump off the edge
  }
  g.restore();
  // the trace: full width, jagged + jumping, with an RGB split; it was a clean rhythm a moment ago
  { const y0 = 1180, H = 200, N = 140, pts = []; for (let i = 0; i <= N; i++) { const x = i / N * 1080, p = ((((i / N) * 3.2 + u * 1.6) % 1) + 1) % 1; const clean = p < 0.05 ? -H * 0.5 * sin(p / 0.05 * PI) : p < 0.09 ? H * 0.15 * sin((p - 0.05) / 0.04 * PI) : 0;
      const jag = (rnd(i * 3 + fr * 31) - 0.5) * H * 0.9 + H * 0.35 * sin(i * 0.9 + u * 19); pts.push([x, y0 + lerp(clean, jag, w)]); }
    const glitch = w * (rnd(fr * 3) < 0.35 ? (rnd(fr) - 0.5) * 60 : 0);
    g.save(); g.globalCompositeOperation = 'lighter'; for (const [dx, col] of [[-5 - glitch * 0.3, 'rgba(255,40,80,0.7)'], [5 + glitch * 0.3, 'rgba(40,200,255,0.7)'], [0, 'rgba(255,242,122,1)']]) { g.strokeStyle = col; g.lineWidth = col.startsWith('rgba(255,242') ? 7 : 5; g.beginPath(); pts.forEach((p, i) => { const q = [p[0] + dx, p[1] + (i > N * 0.4 && i < N * 0.6 ? glitch : 0)]; i ? g.lineTo(...q) : g.moveTo(...q); }); g.stroke(); }
    g.restore(); }
  // scanlines + grain
  g.fillStyle = 'rgba(0,0,0,0.16)'; for (let y = (u * 120) % 6; y < 1920; y += 6) g.fillRect(0, y, 1080, 2);
  grain(g, u); vig(g, 0.65, 420, 1150, 540, 760); }

// =============================================================== STORM (line 7) ===============================================================
// inside his head, side view (facing right): the black head (the cast's look: white eyes), the skull cut away, a brain with lobes + folds,
// a neuron web over it; storms of firing roll through it from three centres (each wave ~0.5 s; local flashes only)
const BRAIN = (() => { const K = [[330, 40], [345, -60], [300, -170], [200, -260], [60, -305], [-90, -300], [-220, -250], [-320, -150], [-360, -30], [-330, 80], [-250, 130], [-120, 150], [-40, 135], [20, 190], [120, 220], [230, 190], [300, 120]], P = [];
  for (let i = 0; i < K.length; i++) { const a = K[i], b = K[(i + 1) % K.length], c = K[(i + 2) % K.length]; for (let k = 0; k < 6; k++) { const t = k / 6, m1 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], m2 = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2];
    P.push([(1 - t) ** 2 * m1[0] + 2 * (1 - t) * t * b[0] + t * t * m2[0], (1 - t) ** 2 * m1[1] + 2 * (1 - t) * t * b[1] + t * t * m2[1]]); } } return P; })();
const NEUR = (() => { const N = []; for (let i = 0; i < 46; i++) { const a = rnd(i * 3.1) * PI * 2, r = sqrt(rnd(i * 5.7)) * 300; const x = cos(a) * r * 1.08, y = sin(a) * r * 0.62 - 40; if (y > 120) continue; N.push([x, y]); } return N; })();
const EDGE = (() => { const E = []; NEUR.forEach((p, i) => { const d = NEUR.map((q, j) => [hypot(q[0] - p[0], q[1] - p[1]), j]).sort((a, b) => a[0] - b[0]); for (let k = 1; k <= 2; k++) if (d[k][1] > i) E.push([i, d[k][1]]); }); return E; })();
export function stormBoard(g, u) { const k = ss((u + 0.3) / 0.5);
  g.fillStyle = rad(g, 540, 760, 60, 1200, [[0, '#2A1450'], [0.6, '#12082A'], [1, '#05020C']]); g.fillRect(-200, -200, 1480, 2320);
  for (let i = 0; i < 40; i++) { const x = rnd(i + 70) * 1080, y = rnd(i + 90) * 1500 + 100, a = 0.25 + 0.25 * sin(u * 3 + i); g.fillStyle = `rgba(190,150,255,${a})`; g.beginPath(); g.arc(x, y, 2 + 2 * rnd(i), 0, 7); g.fill(); }
  g.save(); g.translate(540 - 30, 780); const z = 1 + 0.12 * ss((u + 0.3) / 1.4); g.scale(z, z);
  // his head in profile (black disc, a white eye looking right, the ear) with the top cut away as a lit ring
  g.fillStyle = '#0E0E10'; g.beginPath(); g.arc(0, 0, 520, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = 'rgba(255,255,255,0.8)'; g.stroke();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(400, 90, 46, 62, 0, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(415 + 6 * sin(u * 30) * k, 100, 22, 0, 7); g.fill();
  g.fillStyle = '#1B1B1F'; g.beginPath(); g.ellipse(-40, 170, 52, 70, 0, 0, 7); g.fill();
  // the skull window
  g.save(); g.beginPath(); g.ellipse(-20, -70, 430 * k + 1, 330 * k + 1, 0, 0, 7); g.clip();
  g.fillStyle = rad(g, -20, -60, 30, 460, [[0, '#3A1A5A'], [1, '#12061E']]); g.fillRect(-600, -600, 1200, 1200);
  // the brain: body + lobes + folds (sulci) + the cerebellum + the stem
  g.save(); g.translate(-20, -40);
  g.beginPath(); g.moveTo(-190, 160); g.quadraticCurveTo(-90, 260, -20, 300); g.lineTo(30, 300); g.quadraticCurveTo(0, 230, -20, 160); g.fillStyle = '#C76A96'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();   // stem
  g.beginPath(); g.ellipse(-250, 150, 120, 80, 0.2, 0, 7); g.fillStyle = rad(g, -270, 120, 10, 140, [[0, '#F2A6C8'], [1, '#A04878']]); g.fill(); g.lineWidth = 6; g.stroke();
  g.save(); g.clip(); g.strokeStyle = 'rgba(90,20,60,0.55)'; g.lineWidth = 5; for (let i = 0; i < 7; i++) { g.beginPath(); g.ellipse(-250, 150 + (i - 3) * 22, 120, 14, 0.2, 0, PI); g.stroke(); } g.restore();   // cerebellum ridges
  g.beginPath(); BRAIN.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.closePath(); g.fillStyle = rad(g, -60, -160, 20, 420, [[0, '#FFC6E0'], [0.55, '#E888B4'], [1, '#9A3E72']]); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.save(); g.clip(); g.lineCap = 'round';
  for (let i = 0; i < 26; i++) { const x = -330 + (i % 9) * 80 + 30 * rnd(i), y = -240 + floor(i / 9) * 130 + 30 * rnd(i + 4); g.strokeStyle = 'rgba(110,30,70,0.55)'; g.lineWidth = 7; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 30, y + 40 * (rnd(i) - 0.5) * 2, x + 40, y + 60, x + 10 * (rnd(i + 2) - 0.5) * 6, y + 100); g.stroke();
    g.strokeStyle = 'rgba(255,230,240,0.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 8, y + 2); g.bezierCurveTo(x + 36, y + 36, x + 46, y + 56, x + 16, y + 92); g.stroke(); }
  g.strokeStyle = 'rgba(90,20,60,0.75)'; g.lineWidth = 10; g.beginPath(); g.moveTo(-40, -280); g.bezierCurveTo(-10, -150, 30, -60, 10, 40); g.stroke();   // the central fold
  g.beginPath(); g.moveTo(-40, 120); g.bezierCurveTo(40, 40, 160, 20, 270, 60); g.stroke();   // the side fold (above the temporal lobe)
  g.fillStyle = 'rgba(255,255,255,0.3)'; g.beginPath(); g.ellipse(-120, -230, 120, 34, -0.15, 0, 7); g.fill();
  // the neuron web: dim links; storm waves roll out from three centres, links + cells light as the front passes; sparks run along lit links
  const C3 = [[-180, -120], [140, -160], [0, 40]], wave = (p, c, i) => { const ph = fr(u * 1.4 + i * 0.37), R = 40 + 520 * ph, d = hypot(p[0] - c[0], p[1] - c[1]); return max(0, 1 - abs(d - R) / 70) * (1 - ph); };
  const lit = NEUR.map((p) => min(1, C3.reduce((s, c, i) => s + wave(p, c, i), 0) * k));
  for (const [a, b] of EDGE) { const L = (lit[a] + lit[b]) / 2; g.strokeStyle = `rgba(${floor(lerp(140, 255, L))},${floor(lerp(90, 240, L))},${floor(lerp(220, 120, L))},${0.25 + 0.7 * L})`; g.lineWidth = 2 + 4 * L; const [p, q] = [NEUR[a], NEUR[b]];
    g.beginPath(); g.moveTo(...p); g.quadraticCurveTo((p[0] + q[0]) / 2 + 20 * sin(a), (p[1] + q[1]) / 2 + 20 * cos(b), ...q); g.stroke();
    if (L > 0.4) { const t = fr(u * 3 + a * 0.13); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(lerp(p[0], q[0], t), lerp(p[1], q[1], t), 4, 0, 7); g.fill(); } }
  for (const [a, b] of EDGE) if (lit[a] > 0.55 && lit[b] > 0.55) bolt(g, NEUR[a], NEUR[b], a * 7 + b + floor(u * 12) * 31, 14, 3, '#FFF27A');
  NEUR.forEach((p, i) => { const L = lit[i]; g.fillStyle = L > 0.3 ? '#FFF6A0' : '#B68AE8'; g.beginPath(); g.arc(p[0], p[1], 6 + 6 * L, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); if (L > 0.25) glow(g, p[0], p[1], 40 + 30 * L, 'rgba(255,230,120,0.9)', 0.55 * L); });
  for (const [i, c] of C3.entries()) { const ph = fr(u * 1.4 + i * 0.37); glow(g, c[0], c[1], 200 * (1 - ph) + 60, 'rgba(230,140,255,0.8)', 0.3 * (1 - ph) * k); }
  g.restore(); g.restore();
  g.restore();
  g.lineWidth = 12; g.strokeStyle = 'rgba(255,240,255,0.9)'; g.beginPath(); g.ellipse(-20, -70, 430 * k + 1, 330 * k + 1, 0, 0, 7); g.stroke(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
  g.restore();
  grain(g, u); vig(g, 0.6, 450, 1200, 540, 760); }

// =============================================================== CLIP (line 8) ===============================================================
// the clipboard stays at the same place as READY-C's (the frame-in-frame from the doctor's hands crops 110,240 860x1400)
const MASONITE = (() => { const c = new OffscreenCanvas(256, 256), g = c.getContext('2d'); g.fillStyle = '#9A6A3E'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 160; i++) { g.strokeStyle = `rgba(${rnd(i) < 0.5 ? '60,30,10' : '200,150,100'},${0.08 + 0.1 * rnd(i + 3)})`; g.lineWidth = 1 + 2 * rnd(i + 5); const y = rnd(i + 7) * 256; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(80, y + 6 * (rnd(i) - 0.5), 170, y + 8 * (rnd(i + 1) - 0.5), 256, y); g.stroke(); } return c; })();
let MP = null;
function sketchCup(g, x, y, s, k, col) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(s, s); g.lineCap = g.lineJoin = 'round';
  // marker fill first (wipes in from left), then the ink line drawn on (dash offset)
  g.save(); g.beginPath(); g.rect(-70, -130, 140 * cl(k * 1.6 - 0.5), 160); g.clip(); g.fillStyle = col; g.beginPath(); g.moveTo(-52, -100); g.lineTo(52, -100); g.lineTo(42, -10); g.quadraticCurveTo(0, 4, -42, -10); g.closePath(); g.fill(); g.restore();
  g.strokeStyle = '#1C2A4A'; g.lineWidth = 7; g.setLineDash([600]); g.lineDashOffset = 600 * (1 - cl(k * 1.4));
  g.beginPath(); g.moveTo(-54, -100); g.lineTo(54, -102); g.lineTo(44, -8); g.quadraticCurveTo(0, 6, -43, -9); g.closePath(); g.moveTo(50, -80); g.bezierCurveTo(88, -84, 86, -30, 46, -36); g.stroke(); g.setLineDash([]);
  if (k > 0.7) { g.strokeStyle = 'rgba(28,42,74,0.6)'; g.lineWidth = 4; for (let j = 0; j < 2; j++) { g.beginPath(); g.moveTo(-14 + j * 26, -116); g.bezierCurveTo(-26 + j * 26, -136, 0 + j * 26, -150, -12 + j * 26, -168); g.stroke(); } }
  g.restore(); }
export function clipDBoard(g, u) {
  // a desk at night under a lamp: bokeh of the ER behind, a pen + a cup ring on the desk
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#24364E'], [0.5, '#16243A'], [1, '#0A121E']]); g.fillRect(-200, -200, 1480, 2320);
  for (let i = 0; i < 18; i++) { g.fillStyle = `rgba(${rnd(i) < 0.6 ? '150,210,255' : '255,210,150'},${0.06 + 0.08 * rnd(i + 4)})`; g.beginPath(); g.arc(rnd(i + 20) * 1080, rnd(i + 30) * 400 + 40, 40 + 60 * rnd(i + 40), 0, 7); g.fill(); }
  glow(g, 540, 700, 900, 'rgba(255,230,190,0.35)', 0.9);
  g.save(); g.translate(540, 1000); g.rotate(-0.025);
  g.fillStyle = 'rgba(0,0,0,0.45)'; g.beginPath(); g.roundRect(-410, -690, 860, 1400, 40); g.fill();   // drop shadow
  if (!MP) MP = g.createPattern(MASONITE, 'repeat'); g.fillStyle = MP; g.beginPath(); g.roundRect(-430, -720, 860, 1400, 40); g.fill(); g.fillStyle = lin(g, -430, -720, 430, 680, [[0, 'rgba(255,220,170,0.25)'], [1, 'rgba(0,0,0,0.3)']]); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  // the paper: slight curl shadow at the bottom-right, ruled lines, a margin line
  g.fillStyle = 'rgba(0,0,0,0.2)'; g.beginPath(); g.moveTo(380, 560); g.quadraticCurveTo(390, 640, 300, 650); g.lineTo(380, 650); g.fill();
  g.fillStyle = lin(g, 0, -640, 0, 640, [[0, '#FFFFFF'], [1, '#EEE8DA']]); g.beginPath(); g.moveTo(-380, -630); g.lineTo(380, -630); g.lineTo(380, 600); g.quadraticCurveTo(372, 636, 330, 640); g.lineTo(-380, 640); g.closePath(); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(80,130,210,0.28)'; g.lineWidth = 3; for (let y = -520; y < 620; y += 64) { g.beginPath(); g.moveTo(-370, y); g.lineTo(370, y); g.stroke(); } g.strokeStyle = 'rgba(230,80,90,0.35)'; g.beginPath(); g.moveTo(-300, -630); g.lineTo(-300, 640); g.stroke();
  // the metal clip: brushed gradient + a spring roll + a hard shadow on the paper
  g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.roundRect(-140, -660, 300, 70, 16); g.fill();
  g.fillStyle = lin(g, -150, 0, 150, 0, [[0, '#7E8794'], [0.3, '#E8EEF4'], [0.55, '#A8B0BC'], [0.8, '#F4F8FC'], [1, '#6E7684']]); g.beginPath(); g.roundRect(-150, -770, 300, 120, 22); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.fillStyle = lin(g, 0, -800, 0, -760, [[0, '#F0F4F8'], [1, '#7E8794']]); g.beginPath(); g.roundRect(-70, -805, 140, 50, 22); g.fill(); g.stroke();
  // the day dial (sun -> moon): one full day
  { const dk = ss(u / 1.0); g.save(); g.translate(0, -470); g.fillStyle = '#FFF4D6'; g.beginPath(); g.arc(0, 0, 92, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = '#1C2A4A'; g.stroke(); g.strokeStyle = '#FFB020'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, 68, -PI / 2, -PI / 2 + 2 * PI * dk); g.stroke();
    const a = -PI / 2 + 2 * PI * dk; g.fillStyle = dk < 0.5 ? '#FFB020' : '#6C7CC8'; g.beginPath(); g.arc(cos(a) * 68, sin(a) * 68, 16, 0, 7); g.fill(); T9(g, '24H', 0, 4, 40, '#1C2A4A', { font: '"Segoe Print", "Comic Sans MS", cursive', w: 700 }); g.restore(); }
  // four cups sketched on (ink + marker), then a 5th faint one gets struck out in red
  const cols = ['#C98A4E', '#C98A4E', '#C98A4E', '#C98A4E'];
  for (let i = 0; i < 4; i++) sketchCup(g, -255 + i * 170, 80, 1.3, cl((u - 0.15 - i * 0.12) / 0.3), cols[i]);
  { const k5 = cl((u - 0.75) / 0.2); g.save(); g.globalAlpha = 0.45; sketchCup(g, 0, 330, 1.05, k5, '#DDD0C0'); g.restore();
    const x5 = cl((u - 1.0) / 0.16), x6 = cl((u - 1.16) / 0.16); g.strokeStyle = '#E8283A'; g.lineWidth = 16; g.lineCap = 'round'; if (x5 > 0) { g.beginPath(); g.moveTo(-80, 210); g.lineTo(-80 + 160 * x5, 210 + 150 * x5); g.stroke(); } if (x6 > 0) { g.beginPath(); g.moveTo(80, 210); g.lineTo(80 - 160 * x6, 210 + 150 * x6); g.stroke(); } }
  // the red line under the four (a marker stroke with a pen drawing it)
  { const ln = ss((u - 0.6) / 0.35); g.strokeStyle = '#E8283A'; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= 30 * ln; i++) { const x = -350 + 700 * i / 30, y = 150 + 4 * sin(i * 0.9); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
    const px = u < 0.6 ? 420 : u < 0.95 ? -350 + 700 * ln : lerp(350, 420, cl((u - 0.95) / 0.2)), py = u < 0.6 ? 0 : u < 0.95 ? 150 : lerp(150, 30, cl((u - 0.95) / 0.2));   // the pen
    g.save(); g.translate(px, py); g.rotate(-0.7); g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.roundRect(14, -10, 300, 34, 16); g.fill(); g.fillStyle = lin(g, 0, -17, 0, 17, [[0, '#FF6A72'], [0.5, '#C8202E'], [1, '#7A0E18']]); g.beginPath(); g.roundRect(30, -17, 280, 34, 16); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
    g.fillStyle = '#E8EEF4'; g.beginPath(); g.moveTo(30, -15); g.lineTo(0, 0); g.lineTo(30, 15); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#C8202E'; g.beginPath(); g.arc(2, 0, 5, 0, 7); g.fill(); g.restore(); }
  // the MAX stamp (lands with overshoot, ink speckle)
  if (u > 1.25) { const k = back((u - 1.25) / 0.22), p = 1 + 0.03 * sin(u * 6); g.save(); g.translate(200, -230); g.rotate(-0.2); g.scale(k * p * 1.6 - 0.6 * min(1, k), k * p * 1.6 - 0.6 * min(1, k)); g.globalAlpha = 0.92;
    g.strokeStyle = '#D8202E'; g.lineWidth = 14; g.beginPath(); g.roundRect(-150, -70, 300, 140, 18); g.stroke(); g.lineWidth = 5; g.beginPath(); g.roundRect(-134, -54, 268, 108, 12); g.stroke(); T9(g, 'MAX', 0, 6, 104, '#D8202E');
    g.fillStyle = '#D8202E'; for (let i = 0; i < 14; i++) { g.beginPath(); g.arc((rnd(i) - 0.5) * 380, (rnd(i + 3) - 0.5) * 200, 2 + 4 * rnd(i + 6), 0, 7); g.fill(); } g.restore(); }
  g.restore();
  grain(g, u); vig(g, 0.5, 520, 1250, 540, 900); }

// =============================================================== SAVANNA (the twist) ===============================================================
const CLOUD = (g, x, y, s, a = 1) => { g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= a; const B = [[-120, 20, 70], [-50, -20, 95], [40, -40, 110], [130, 0, 80], [190, 30, 55], [-180, 40, 45]];
  g.fillStyle = '#C9D7F0'; for (const [bx, by, r] of B) { g.beginPath(); g.arc(bx + 8, by + 14, r, 0, 7); g.fill(); } g.fillStyle = '#FFFFFF'; for (const [bx, by, r] of B) { g.beginPath(); g.arc(bx, by, r, 0, 7); g.fill(); }
  g.fillStyle = 'rgba(255,220,180,0.5)'; for (const [bx, by, r] of B) { g.beginPath(); g.arc(bx - r * 0.3, by - r * 0.35, r * 0.5, 0, 7); g.fill(); } g.restore(); };
function acacia(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round'; g.lineWidth = 16; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-10, -120, 20, -200); g.moveTo(5, -110); g.quadraticCurveTo(-60, -170, -90, -210); g.moveTo(15, -150); g.quadraticCurveTo(80, -190, 110, -220); g.stroke();
  g.beginPath(); g.ellipse(10, -235, 190, 40, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(-60, -250, 90, 30, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(80, -255, 100, 32, 0, 0, 7); g.fill(); g.restore(); }
// the elephant, sitting on its rump, facing left; can = the giant can in its trunk; sip 0..1; land = 0..1 squash; blink
function elephant(g, x, y, s, o) { const { sip = 0, sq = 0, ear = 0, eye = 0 } = o; g.save(); g.translate(x, y); g.scale(s * (1 + 0.12 * sq), s * (1 - 0.14 * sq));
  const skin = (x0, y0, r) => rad(g, x0 - r * 0.35, y0 - r * 0.45, r * 0.1, r * 1.1, [[0, '#B8C2CE'], [0.55, '#8C97A6'], [1, '#5C6676']]);
  const ink = (lw = 9) => { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); };
  // tail + back legs + belly (the rump on the ground)
  g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(250, -60); g.quadraticCurveTo(330, -20, 320, 40); g.stroke(); g.strokeStyle = '#7C8796'; g.lineWidth = 9; g.stroke(); g.fillStyle = INK; g.beginPath(); g.ellipse(320, 50, 14, 22, 0, 0, 7); g.fill();
  g.beginPath(); g.ellipse(60, -150, 260, 230, -0.15, 0, 7); g.fillStyle = skin(60, -150, 260); g.fill(); ink();   // body
  g.beginPath(); g.ellipse(170, -10, 120, 70, 0, 0, 7); g.fillStyle = skin(170, -10, 130); g.fill(); ink();   // back leg (folded)
  g.beginPath(); g.ellipse(80, 20, 90, 36, 0, 0, 7); g.fillStyle = skin(80, 20, 100); g.fill(); ink();   // the foot sole forward
  g.fillStyle = '#E8E2D2'; for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(20 + i * 30, 30 - abs(i - 1) * 6, 13, 10, 0, 0, 7); g.fill(); g.lineWidth = 4; g.stroke(); }
  // front legs: straight columns down to the ground
  for (const [lx, sh] of [[-140, 0.92], [-60, 1]]) { g.beginPath(); g.moveTo(lx - 50, -230); g.lineTo(lx - 54, 20); g.quadraticCurveTo(lx, 40, lx + 54, 20); g.lineTo(lx + 50, -230); g.closePath(); g.fillStyle = skin(lx, -100, 140); g.globalAlpha = sh === 1 ? 1 : 0.94; g.fill(); g.globalAlpha = 1; ink();
    g.strokeStyle = 'rgba(40,40,60,0.3)'; g.lineWidth = 4; for (let j = 0; j < 3; j++) { g.beginPath(); g.arc(lx, -40 + j * 22, 40, 0.3, 2.8); g.stroke(); }
    g.fillStyle = '#E8E2D2'; for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(lx - 30 + i * 30, 22, 12, 9, 0, PI, 2 * PI); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); } }
  // the head (dome), the ear flapping, the eye, the tusk
  g.beginPath(); g.ellipse(-190, -400, 170, 160, 0.1, 0, 7); g.fillStyle = skin(-190, -400, 180); g.fill(); ink();
  g.save(); g.translate(-90, -400); g.rotate(-0.15 + 0.18 * ear); g.scale(1 + 0.08 * ear, 1); g.beginPath(); g.moveTo(0, -150); g.bezierCurveTo(170, -190, 230, 40, 120, 170); g.bezierCurveTo(60, 230, 0, 160, 10, 60); g.closePath();
  g.fillStyle = rad(g, 80, -20, 20, 220, [[0, '#D8A8B8'], [0.5, '#A6A0B0'], [1, '#6E7684']]); g.fill(); ink(); g.strokeStyle = 'rgba(120,60,80,0.35)'; g.lineWidth = 5; g.beginPath(); g.moveTo(40, -100); g.bezierCurveTo(120, -60, 150, 40, 100, 120); g.stroke(); g.restore();

  // trunk: from the face, curling up to hold the can at the mouth (sip lifts it)
  const tx = -330 + 30 * sip, ty = -260 - 180 * sip; g.lineCap = 'round'; g.beginPath(); g.moveTo(-290, -340); g.bezierCurveTo(-400, -250, -420, -120, tx - 60, ty + 60); g.strokeStyle = INK; g.lineWidth = 92; g.stroke(); g.strokeStyle = '#8E99A8'; g.lineWidth = 76; g.stroke();
  g.strokeStyle = 'rgba(40,40,60,0.35)'; g.lineWidth = 5; for (let i = 0; i < 7; i++) { const k = 0.2 + i * 0.1, bx = (1 - k) ** 3 * -290 + 3 * (1 - k) ** 2 * k * -400 + 3 * (1 - k) * k * k * -420 + k ** 3 * (tx - 60), by = (1 - k) ** 3 * -340 + 3 * (1 - k) ** 2 * k * -250 + 3 * (1 - k) * k * k * -120 + k ** 3 * (ty + 60); g.beginPath(); g.arc(bx, by, 30, -0.6, 1.0); g.stroke(); }
  // the GIANT can wrapped in the trunk tip (tilted to the mouth while sipping)
  can2D(g, tx - 20, ty + 200, 280, '#1E9BF0', { tilt: -0.35 - 0.95 * sip }); g.save(); g.translate(tx - 60, ty + 60); g.beginPath(); g.arc(0, 0, 40, -1.0, 2.2); g.strokeStyle = INK; g.lineWidth = 50; g.stroke(); g.strokeStyle = '#8E99A8'; g.lineWidth = 36; g.stroke(); g.restore();
  // tusk + mouth + eye (big, then blissful when sipping)
  g.beginPath(); g.moveTo(-270, -300); g.quadraticCurveTo(-330, -250, -360, -270); g.quadraticCurveTo(-320, -290, -280, -330); g.fillStyle = '#FFF8E8'; g.fill(); ink(5);
  if (eye > 0.5) { g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.arc(-230, -440, 26, PI * 1.1, PI * 1.9); g.stroke(); g.fillStyle = 'rgba(255,120,150,0.6)'; g.beginPath(); g.ellipse(-250, -385, 30, 16, 0, 0, 7); g.fill(); }
  else { g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(-230, -440, 28, 34, 0, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(-240, -436, 14, 0, 7); g.fill(); g.fillStyle = '#FFF'; g.beginPath(); g.arc(-245, -442, 5, 0, 7); g.fill(); }
  g.restore(); }
// u = s since the cut; the elephant drops in and lands at LAND, sips from ~0.7 s; dust + cracks + birds
export const SAV_LAND = 0.28;
export function savannaBoard(g, u) { const L = SAV_LAND, dropK = cl(u / L), imp = u - L;
  // sky: big, warm afternoon
  g.fillStyle = lin(g, 0, 0, 0, 1300, [[0, '#2F7FD8'], [0.55, '#7EC0F0'], [0.85, '#FFD9A0'], [1, '#FFB070']]); g.fillRect(-200, -200, 1480, 1600);
  glow(g, 820, 520, 520, 'rgba(255,240,190,0.9)', 0.9); g.fillStyle = '#FFF6D8'; g.beginPath(); g.arc(820, 520, 70, 0, 7); g.fill();
  CLOUD(g, 260 + u * 14, 330, 1.1); CLOUD(g, 900 + u * 9, 240, 0.8, 0.95); CLOUD(g, 560 + u * 6, 700, 0.6, 0.8);
  // far hills + acacias (birds leave on the thud)
  g.fillStyle = '#C9935A'; g.beginPath(); g.moveTo(-200, 1180); g.quadraticCurveTo(200, 1080, 520, 1150); g.quadraticCurveTo(820, 1210, 1280, 1110); g.lineTo(1280, 1400); g.lineTo(-200, 1400); g.fill();
  acacia(g, 880, 1180, 0.9, '#5A3E2A'); acacia(g, 120, 1170, 0.6, '#6A4A32');
  for (let i = 0; i < 7; i++) { const t0 = imp - 0.05 * i, fly = imp > 0 ? cl(t0 / 1.2) : 0, bx = 860 + (i - 3) * 30 + 380 * fly * (i % 2 ? 1 : 0.6), by = 960 - 10 * i - 520 * fly * (0.7 + 0.3 * rnd(i)); g.strokeStyle = '#2A2030'; g.lineWidth = 5; g.lineCap = 'round';
    const fl = sin(u * 30 + i) * 12 * (fly > 0 ? 1 : 0.2); g.beginPath(); g.moveTo(bx - 16, by - fl); g.quadraticCurveTo(bx - 6, by - 6, bx, by); g.quadraticCurveTo(bx + 6, by - 6, bx + 16, by - fl); g.stroke(); }
  // the ground: golden grass field, tufts; cracks spread from the landing point
  g.fillStyle = lin(g, 0, 1180, 0, 1920, [[0, '#E0A850'], [0.4, '#C98A3A'], [1, '#8A5A22']]); g.beginPath(); g.moveTo(-200, 1260); g.quadraticCurveTo(540, 1190, 1280, 1250); g.lineTo(1280, 2200); g.lineTo(-200, 2200); g.fill();
  for (let i = 0; i < 40; i++) { const x = rnd(i + 200) * 1200 - 60, y = 1280 + rnd(i + 300) * 560, s = 0.6 + (y - 1280) / 560; g.strokeStyle = rnd(i) < 0.5 ? '#A8702C' : '#F0C070'; g.lineWidth = 4 * s; g.lineCap = 'round'; for (let j = -2; j <= 2; j++) { g.beginPath(); g.moveTo(x + j * 6 * s, y); g.quadraticCurveTo(x + j * 10 * s, y - 20 * s, x + j * 16 * s + 6 * sin(u * 3 + i), y - 40 * s); g.stroke(); } }
  const gx = 560, gy = 1470;
  if (imp > 0) { const ck = ss(imp / 0.25); g.strokeStyle = '#5A3A18'; g.lineWidth = 7; g.lineCap = 'round'; for (let i = 0; i < 8; i++) { const a = PI + (i / 7) * PI * 0.95 + 0.03, r = (180 + 160 * rnd(i)) * ck; g.beginPath(); g.moveTo(gx + cos(a) * 140, gy + sin(a) * 20 + 40); g.lineTo(gx + cos(a) * (140 + r * 0.5) + 20 * rnd(i + 1), gy + 40 + sin(a) * 30 + 30 * rnd(i + 2)); g.lineTo(gx + cos(a) * (140 + r), gy + 40 + sin(a) * 50 + 10); g.stroke(); } }
  // the shadow grows as it falls
  g.fillStyle = `rgba(60,30,10,${0.15 + 0.35 * dropK})`; g.beginPath(); g.ellipse(gx - 20, gy + 40, 260 * (0.5 + 0.5 * dropK), 44 * (0.5 + 0.5 * dropK), 0, 0, 7); g.fill();
  // the elephant: drops in from above, lands with a squash, settles, then sips the giant can (blissful)
  const fall = u < L ? -1500 * (1 - (u / L) ** 2) : 0, sq = imp > 0 ? exp(-imp * 7) * cos(imp * 22) : 0, sip = ss((u - 0.75) / 0.35) * (0.85 + 0.15 * sin(u * 7));
  elephant(g, gx, gy + 40 + fall, 0.92, { sip, sq: max(-0.3, sq), ear: sin(u * 5) * (imp > 0 ? 1 : 0.3), eye: sip > 0.6 ? 1 : 0 });
  // slurp bubbles + a happy steam puff (after the sip starts)
  if (sip > 0.3) for (let j = 0; j < 8; j++) { const ph = (u * 1.4 + j / 8) % 1; g.fillStyle = `rgba(255,255,255,${0.9 * sin(ph * PI)})`; g.beginPath(); g.arc(gx - 240 + 30 * sin(j * 2.1 + u), gy - 380 - ph * 200, 10 + 4 * (j % 3), 0, 7); g.fill(); }
  // the dust burst: big soft puffs rolling out low + grit flying
  if (imp > 0) { const al = cl(1 - (imp - 1.0) / 0.8), grow = 1 - exp(-imp * 3.2);
    for (let i = 0; i < 14; i++) { const sd = i % 2 ? 1 : -1, k = floor(i / 2) / 6, px = gx + sd * (230 + 260 * k * grow + 90 * grow), py = gy + 70 - 60 * rnd(i + 8) * grow - 30 * imp, pr = (50 + 50 * rnd(i + 3)) * (0.55 + 0.6 * grow) * (1 - 0.35 * k);
      g.save(); g.globalAlpha = al; for (const [dx, dy, rr] of [[0, 0, 1], [-0.55, 0.25, 0.7], [0.55, 0.2, 0.75]]) { g.fillStyle = rad(g, px + dx * pr - pr * 0.3, py + dy * pr - pr * 0.4, pr * 0.1, pr * rr * 1.05, [[0, '#FBEBCB'], [0.6, '#DDB582'], [1, '#B08450']]); g.beginPath(); g.arc(px + dx * pr, py + dy * pr, pr * rr, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = 'rgba(90,60,30,0.55)'; g.stroke(); } g.restore(); }
    for (let i = 0; i < 26; i++) { const a = PI + rnd(i + 50) * PI, v = 600 + 700 * rnd(i + 60), t = imp; const px = gx + cos(a) * v * t, py = gy + 40 + sin(a) * v * t * 0.8 + 900 * t * t; if (t > 1) continue; g.fillStyle = '#7A5226'; g.beginPath(); g.arc(px, py, 5 + 5 * rnd(i), 0, 7); g.fill(); } }
  // foreground grass (parallax, out of focus)
  g.fillStyle = 'rgba(120,80,30,0.85)'; for (let i = 0; i < 12; i++) { const x = i * 100 - 20 + 8 * sin(u * 2 + i), h = 120 + 80 * rnd(i + 400); g.beginPath(); g.moveTo(x - 20, 1950); g.quadraticCurveTo(x - 10 + 20 * sin(u * 2.4 + i), 1950 - h * 0.6, x + 10 * sin(u * 2 + i), 1950 - h); g.quadraticCurveTo(x + 14, 1950 - h * 0.5, x + 24, 1950); g.fill(); }
  grain(g, u); vig(g, 0.35, 600, 1400, 540, 900); }

// the ER monitor screen in a unit square (drawn with onQuad): a sweeping trace + a pleth wave + a blinking heart icon. NO numbers.
export function monitorScreenD(g, u, o = {}) { g.save(); g.fillStyle = '#02140A'; g.fillRect(0, 0, 1, 1); g.scale(1 / 540, 1 / 370);
  trace(g, 14, 30, 512, 200, u, { col: o.col || '#3CF08A', f: o.f || 2.4, chaos: o.chaos || 0 });
  g.save(); g.beginPath(); g.rect(14, 250, 512, 100); g.clip(); g.strokeStyle = '#5FD3FF'; g.lineWidth = 6; g.beginPath(); for (let i = 0; i <= 80; i++) { const x = 14 + 512 * i / 80, y = 320 - 40 * max(0, sin((i / 80) * 9 - u * 7)) ** 2; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore();
  const on = sin(u * 2 * PI * (o.blink || 1.25)) > 0; heartIcon(g, 490, 60, 22, on ? (o.alarm ? '#FF3B30' : '#3CF08A') : '#0E3A1C'); if (on) glow(g, 490, 50, 70, o.alarm ? 'rgba(255,60,50,0.9)' : 'rgba(60,240,138,0.7)', 0.8); g.restore(); }
