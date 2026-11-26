// kit/lib/boards202.js (builder 5, 2026-11-26): the s202 choking boards + props (kit/lib so cloud_sync.sh copies it). 1080x1920, u = s since the board started.
//   chokeBoard   the neck + chest X-ray in side profile (builder 6): the windpipe from the mouth into ONE lung inside the ribcage, the steak plug in the windpipe, air bounces both ways; lobe() = a side-view lung
//   phoneBoard   frame in frame: the call screen in his hand (911, connected timer, the operator's voice wave pulsing, HIS mic meter flat)
//   raceBoard    a top-down town at dusk: the ambulance leaves the station, lights flashing, a 6 MIN tag rides on it, his house pulses far away
//   usBoard      the lower 48 at night fills with small lights while a counter rolls to 6,000 (no label that repeats the caption)
//   pelicanBoard the gag: a pelican on a pier post gulps a whole steak in one swallow, the pouch bulges, a lump runs down its neck
//   steak(g, x, y, s, rot)  the steak prop (plate, flight, splat);  timers(g, t, o)  the HUD race timers (screen space, X.over)
//   xraySlam(g, p, J, k, o) the in-scene body X-ray over the slam (lungs squeezed, an air blast up the windpipe shoves the steak)
import { INK, cl, ss, lerp, fr, rnd, grain, vig, rad, lin } from './boards.js';
import { glow } from '../wide/v3cplates.js';
const { sin, cos, max, min, PI, floor, abs, atan2, hypot } = Math;
const tube = (g, P, w, col) => { g.beginPath(); P.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.lineWidth = w; g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); };
const along = (P, k) => { const n = P.length - 1, f = cl(k) * n, i = min(n - 1, floor(f)), q = f - i; return [lerp(P[i][0], P[i + 1][0], q), lerp(P[i][1], P[i + 1][1], q)]; };

export function steak(g, x, y, s = 1, rot = 0, o = {}) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s * (o.squash ?? 1));
  g.fillStyle = '#7A2E1C'; g.beginPath(); g.moveTo(-60, -10); g.bezierCurveTo(-62, -42, 10, -48, 42, -30); g.bezierCurveTo(70, -14, 66, 26, 34, 34); g.bezierCurveTo(0, 44, -58, 34, -60, -10); g.closePath(); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#A8442A'; g.beginPath(); g.ellipse(-4, -2, 44, 24, -0.1, 0, 7); g.fill();
  g.strokeStyle = 'rgba(255,226,200,0.75)'; g.lineWidth = 5; for (const [a, b, c, d] of [[-34, -10, 6, -18], [-20, 10, 24, 2], [10, -24, 30, -4]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2, (b + d) / 2 - 8, c, d); g.stroke(); }
  g.strokeStyle = 'rgba(40,14,8,0.85)'; g.lineWidth = 6; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(-40 + i * 18, -22); g.lineTo(-10 + i * 18, 22); g.stroke(); }   // grill marks
  g.restore(); }

// ---------------- the neck + chest X-ray (builder 6, 11-26: side profile, the windpipe into a lung INSIDE the ribcage; replaces the pink tube + two lobes that could misread) ----------------
// o.at = [x, y] where the steak plug sits (screen px; default = the neck in shots 5/7). Everything is drawn relative to it. o.squeeze 0..1 squeezes the lung.
const BONE = 'rgba(214,246,255,0.92)', PIPEC = '#DDF4FF';
// one lung in side view: a pointed apex at -y, a concave base (the diaphragm), the bronchial tree + alveoli texture inside. Centered on the origin, w x h.
export function lobe(g, w, h, sq = 0, o = {}) { g.save(); g.scale(1 - 0.18 * sq, 1 - 0.12 * sq);
  const P = () => { g.beginPath(); g.moveTo(-0.06 * w, -0.5 * h); g.bezierCurveTo(0.2 * w, -0.5 * h, 0.5 * w, -0.16 * h, 0.5 * w, 0.18 * h); g.bezierCurveTo(0.5 * w, 0.42 * h, 0.42 * w, 0.5 * h, 0.3 * w, 0.5 * h);
    g.quadraticCurveTo(0, 0.3 * h, -0.42 * w, 0.5 * h); g.bezierCurveTo(-0.54 * w, 0.28 * h, -0.5 * w, -0.2 * h, -0.06 * w, -0.5 * h); g.closePath(); };
  P(); g.fillStyle = o.fill || 'rgba(236,96,140,0.62)'; g.fill(); g.lineWidth = o.lw || 7; g.strokeStyle = o.edge || 'rgba(255,190,215,0.95)'; g.stroke();
  g.save(); P(); g.clip();
  g.fillStyle = 'rgba(255,215,230,0.35)'; for (let i = 0; i < 70; i++) { g.beginPath(); g.arc((rnd(i + 3) - 0.5) * w, (rnd(i + 41) - 0.45) * h, (0.012 + 0.012 * rnd(i + 7)) * w, 0, 7); g.fill(); }   // alveoli
  const br = (x, y, a, len, lw, d) => { const x1 = x + cos(a) * len, y1 = y + sin(a) * len; g.lineWidth = lw; g.beginPath(); g.moveTo(x, y); g.lineTo(x1, y1); g.stroke(); if (d > 0) { br(x1, y1, a - 0.42, len * 0.72, lw * 0.66, d - 1); br(x1, y1, a + 0.38, len * 0.7, lw * 0.66, d - 1); } };
  g.strokeStyle = 'rgba(255,240,246,0.9)'; g.lineCap = 'round'; g.lineWidth = 0.05 * w; g.beginPath(); g.moveTo(0, -0.62 * h); g.lineTo(0, -0.12 * h); g.stroke();   // the main bronchus to the hilum
  for (const a of [-1.3, -0.75, -0.25, 0.25, 0.75, 1.3]) br(0, -0.12 * h, PI / 2 + a, 0.17 * h, 0.03 * w, 3);
  for (const a of [-0.55, 0.45]) br(0, -0.16 * h, -PI / 2 + a, 0.12 * h, 0.022 * w, 2);
  g.restore(); g.restore(); }
export function chokeBoard(g, u, o = {}) { const shirt = o.shirt || '#F2C230', [ax, ay] = o.at || [560, 880], sq = o.squeeze || 0;
  g.fillStyle = rad(g, 540, 900, 80, 1300, [[0, '#123E5A'], [0.6, '#0A1E34'], [1, '#050A14']]); g.fillRect(-200, -200, 1480, 2320);
  for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(120,220,255,${0.12 + 0.12 * sin(u * 2 + i)})`; g.beginPath(); g.arc(rnd(i + 11) * 1080, rnd(i + 31) * 1900, 3, 0, 7); g.fill(); }
  g.save(); g.translate(ax - 592, ay - 870);
  g.fillStyle = rad(g, 520, 560, 40, 620, [[0, '#8FE0F0'], [0.55, '#3A9DBA'], [1, 'rgba(18,62,90,0)']]); g.fillRect(-300, -300, 1700, 1600);   // the light box behind the head (the black profile separates)
  // the body: shirt (side view, facing right), the neck, the head in profile
  g.beginPath(); g.moveTo(450, 880); g.quadraticCurveTo(300, 900, 262, 1050); g.lineTo(225, 2100); g.lineTo(905, 2100); g.lineTo(890, 1250); g.quadraticCurveTo(885, 960, 690, 880); g.closePath();
  g.fillStyle = shirt; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.fillStyle = shade2(shirt); g.beginPath(); g.moveTo(450, 880); g.quadraticCurveTo(570, 930, 690, 880); g.lineTo(700, 920); g.quadraticCurveTo(570, 975, 440, 920); g.closePath(); g.fill();   // the collar
  g.fillStyle = '#0E0E10'; g.beginPath(); g.moveTo(440, 690); g.lineTo(660, 690); g.lineTo(680, 900); g.lineTo(450, 900); g.closePath(); g.fill();
  g.beginPath(); g.ellipse(500, 470, 290, 300, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(782, 515, 46, 58, 0.2, 0, 7); g.fill();   // head + nose
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(655, 405, 44, 58, 0, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(676, 410, 17, 0, 7); g.fill();   // the eye, wide
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(600, 325); g.quadraticCurveTo(650, 300, 705, 318); g.stroke();   // the brow, up
  // the X-ray window: the mouth + throat (a lens in the lower head), the neck, the chest (a rounded window inside the shirt)
  const win = () => { g.beginPath(); g.arc(612, 680, 150, 0, 7); g.rect(452, 690, 222, 250); g.roundRect(320, 930, 560, 640, 60); };
  g.save(); win(); g.clip();
  g.fillStyle = 'rgba(6,28,56,0.9)'; g.fillRect(250, 500, 700, 1100);
  g.strokeStyle = 'rgba(120,220,255,0.1)'; g.lineWidth = 2; for (let y = 520; y < 1600; y += 40) { g.beginPath(); g.moveTo(250, y); g.lineTo(950, y); g.stroke(); }
  // spine (behind everything), the jaw
  const spX = (y) => y < 900 ? 470 - (y - 600) * 0.03 : lerp(461, 350, cl((y - 900) / 500));
  for (let y = 610; y < 1600; y += 50) { g.fillStyle = 'rgba(190,232,250,0.55)'; g.beginPath(); g.roundRect(spX(y) - 34, y, 68, 38, 12); g.fill(); }
  g.strokeStyle = BONE; g.lineWidth = 20; g.lineCap = 'round'; g.beginPath(); g.moveTo(520, 560); g.quadraticCurveTo(560, 740, 760, 700); g.stroke();
  // the lung, then the windpipe (pale, ringed) from the mouth down into it
  g.save(); g.translate(600, 1250); lobe(g, 430, 560, sq); g.restore();
  const AIR = [[748, 640], [690, 646], [632, 664], [602, 702], [593, 780], [592, 880], [592, 980], [594, 1062]];
  g.fillStyle = '#4A1020'; g.beginPath(); g.moveTo(752, 620); g.quadraticCurveTo(660, 604, 606, 650); g.lineTo(592, 712); g.lineTo(620, 712); g.quadraticCurveTo(660, 690, 752, 672); g.closePath(); g.fill();   // the mouth cavity
  g.fillStyle = '#D85A74'; g.beginPath(); g.ellipse(676, 684, 66, 22, -0.12, 0, 7); g.fill();   // the tongue
  tube(g, AIR, 50, 'rgba(10,20,40,0.95)'); tube(g, AIR, 36, PIPEC);
  g.strokeStyle = 'rgba(120,200,240,0.95)'; g.lineWidth = 6; for (let y = 790; y < 1060; y += 26) { g.beginPath(); g.moveTo(574, y); g.quadraticCurveTo(593, y + 7, 612, y); g.stroke(); }   // the windpipe rings
  // the ribcage OVER the lung (the brightest shapes): 7 ribs from the spine to the breastbone, the breastbone, the collarbone
  for (let i = 0; i < 7; i++) { const y0 = 985 + i * 70, x0 = spX(y0) + 26, y1 = y0 + 95 + i * 6; g.strokeStyle = 'rgba(10,20,40,0.6)'; g.lineWidth = 24; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(620, y0 - 70, 846, y1); g.stroke();
    g.strokeStyle = BONE; g.lineWidth = 15; g.stroke(); }
  g.strokeStyle = BONE; g.lineWidth = 26; g.beginPath(); g.moveTo(852, 1010); g.lineTo(846, 1420); g.stroke(); g.lineWidth = 22; g.beginPath(); g.moveTo(500, 960); g.quadraticCurveTo(680, 925, 848, 958); g.stroke();
  // air: up from the lung + in from the mouth, both bounce off the steak plug (red flash on each hit)
  const plugY = 870; let hit = 0;
  for (let i = 0; i < 6; i++) { const ph = fr(u * 1.1 + i / 6), b = ph < 0.6 ? ph / 0.6 : 1 - (ph - 0.6) / 0.4, y = lerp(1150, plugY + 58, b); if (abs(ph - 0.6) < 0.05) hit = 1;
    g.fillStyle = `rgba(235,252,255,${0.95 - 0.4 * (ph > 0.6)})`; g.beginPath(); g.ellipse(593 + 5 * sin(i * 3), y, 13, 10, 0, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); }
  const IN = [[880, 640], ...AIR.slice(0, 5), [592, plugY - 58]];
  for (let i = 0; i < 4; i++) { const ph = fr(u * 1.3 + i / 4 + 0.3), b = ph < 0.6 ? ph / 0.6 : 1 - (ph - 0.6) / 0.4, p = along(IN, b); if (abs(ph - 0.6) < 0.05) hit = 1;
    g.fillStyle = `rgba(235,252,255,${0.9 - 0.4 * (ph > 0.6)})`; g.beginPath(); g.ellipse(p[0], p[1], 13, 10, 0, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); }
  g.fillStyle = 'rgba(10,20,40,0.95)'; g.beginPath(); g.ellipse(592, plugY, 44, 68, 0, 0, 7); g.fill();   // the windpipe stretched round the plug
  steak(g, 592, plugY, 0.86, PI / 2 + 0.08 * sin(u * 3));
  if (hit) glow(g, 592, plugY, 150, 'rgba(255,80,60,0.9)', 0.7);
  const sy = 520 + fr(u * 0.6) * 1100; g.fillStyle = lin(g, 0, sy - 40, 0, sy + 4, [[0, 'rgba(120,230,255,0)'], [1, 'rgba(160,240,255,0.35)']]); g.fillRect(250, sy - 40, 700, 44);   // the scan line
  g.restore();
  g.strokeStyle = 'rgba(140,230,255,0.9)'; g.lineWidth = 5; g.beginPath(); g.roundRect(320, 930, 560, 640, 60); g.stroke();   // only the chest window's rim (the lens + neck stay seamless)
  g.fillStyle = '#2A0A12'; g.beginPath(); g.ellipse(758, 646, 22, 30, 0.1, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();   // the open mouth
  g.restore();
  // big arrows beside him: up (out) + down (in), each stopped (no air in or out)
  const k = ss((u - 0.3) / 0.4), xx = min(1030, 975 + ax - 592); if (k > 0) for (const [y0, y1, dir] of [[ay + 380, ay + 140, -1], [ay - 380, ay - 140, 1]]) { const a = k * (0.75 + 0.25 * sin(u * 6)), yy = lerp(y0, y1, k);
    g.save(); g.globalAlpha = a; g.strokeStyle = INK; g.lineWidth = 26; g.beginPath(); g.moveTo(xx, y0); g.lineTo(xx, yy); g.stroke(); g.strokeStyle = '#7FE8FF'; g.lineWidth = 14; g.stroke();
    g.fillStyle = '#FF4A4A'; g.beginPath(); g.arc(xx, yy - dir * 6, 40, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.strokeStyle = '#FFF'; g.lineWidth = 9; g.beginPath(); g.moveTo(xx - 18, yy - dir * 6 - 18); g.lineTo(xx + 18, yy - dir * 6 + 18); g.moveTo(xx + 18, yy - dir * 6 - 18); g.lineTo(xx - 18, yy - dir * 6 + 18); g.stroke(); g.restore(); }
  grain(g, u); vig(g, 0.45, 520, 1250, 560, 900); }
const shade2 = (c) => { const n = parseInt(c.slice(1), 16), f = (v) => Math.round(v * 0.78).toString(16).padStart(2, '0'); return '#' + f(n >> 16) + f((n >> 8) & 255) + f(n & 255); };

// ---------------- the call screen (frame in frame: a phone in his hand) ----------------
export function phoneBoard(g, u, o = {}) { const W = 820, H = 1560, X0 = 130, Y0 = 170;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#E9A23B'], [1, '#B8641E']]); g.fillRect(-200, -200, 1480, 2320);   // the kitchen wall behind, blurred
  g.fillStyle = 'rgba(22,117,110,0.5)'; g.fillRect(-200, 1500, 1480, 600);
  g.fillStyle = '#0E0E10'; g.beginPath(); g.roundRect(X0 - 30, Y0 - 30, W + 60, H + 60, 90); g.fill();   // the phone body (black)
  g.fillStyle = lin(g, 0, Y0, 0, Y0 + H, [[0, '#1B2A4A'], [0.5, '#22386A'], [1, '#101A30']]); g.beginPath(); g.roundRect(X0, Y0, W, H, 70); g.fill();
  g.save(); g.beginPath(); g.roundRect(X0, Y0, W, H, 70); g.clip();
  g.fillStyle = '#FFFFFF'; g.textAlign = 'center'; g.font = '900 190px "Arial Black", Arial'; g.fillText('911', 540, Y0 + 300);
  const sec = floor(u + 3), dots = '...'.slice(0, 1 + floor(u * 3) % 3); g.font = '700 64px Arial'; g.fillStyle = '#6BFFA8'; g.fillText(`connected  0:${String(sec).padStart(2, '0')}`, 540, Y0 + 390);
  // the operator: a headset avatar + her voice wave (pulsing)
  g.fillStyle = '#2E4C86'; g.beginPath(); g.arc(540, Y0 + 540, 110, 0, 7); g.fill(); g.fillStyle = '#0E0E10'; g.beginPath(); g.arc(540, Y0 + 528, 64, 0, 7); g.fill(); g.strokeStyle = '#9AD8FF'; g.lineWidth = 12; g.beginPath(); g.arc(540, Y0 + 528, 80, PI * 1.05, PI * 1.95); g.stroke(); g.beginPath(); g.moveTo(478, Y0 + 550); g.quadraticCurveTo(488, Y0 + 596, 534, Y0 + 596); g.stroke();
  for (let i = 0; i < 17; i++) { const x = 180 + i * 45, h = 30 + 110 * abs(sin(u * 7 + i * 0.8)) * (0.5 + 0.5 * sin(u * 2.3 + i * 0.3)); g.fillStyle = '#6FD8FF'; g.beginPath(); g.roundRect(x - 12, Y0 + 740 - h / 2, 24, h, 12); g.fill(); }
  g.font = '700 54px Arial'; g.fillStyle = 'rgba(255,255,255,0.75)'; g.fillText('"911, what is your emergency?"', 540, Y0 + 880);
  // HIS mic: a flat line + a pulsing red dot (no sound)
  g.strokeStyle = '#FF5A5A'; g.lineWidth = 10; g.beginPath(); g.moveTo(200, Y0 + 1010); g.lineTo(880, Y0 + 1010); g.stroke(); g.fillStyle = `rgba(255,80,80,${0.6 + 0.4 * sin(u * 9)})`; g.beginPath(); g.arc(150, Y0 + 1010, 22, 0, 7); g.fill();
  g.fillStyle = '#0E0E10'; g.beginPath(); g.arc(540, Y0 + 1010, 70, 0, 7); g.fill(); g.fillStyle = '#FFF'; g.beginPath(); g.roundRect(518, Y0 + 965, 44, 70, 22); g.fill(); g.strokeStyle = '#FFF'; g.lineWidth = 8; g.beginPath(); g.arc(540, Y0 + 1020, 36, 0.1 * PI, 0.9 * PI); g.stroke();
  g.fillStyle = '#FF4A4A'; g.beginPath(); g.arc(540, Y0 + 1420, 80, 0, 7); g.fill(); g.save(); g.translate(540, Y0 + 1420); g.rotate(2.35); g.fillStyle = '#FFF'; g.beginPath(); g.roundRect(-46, -16, 92, 32, 16); g.fill(); g.restore();
  g.restore();
  // his black fingers round the phone edges (it shakes a little)
  g.fillStyle = '#0E0E10'; for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(X0 - 30 + 6 * sin(u * 20), 900 + i * 150, 60, 52, 0, 0, 7); g.fill(); } g.beginPath(); g.ellipse(X0 + W + 30, 1150 + 4 * sin(u * 18), 64, 120, 0, 0, 7); g.fill();
  grain(g, u); vig(g, 0.4, 600, 1300); }

// ---------------- the ambulance race (top-down town at dusk) ----------------
const ROUTE = [[180, 1180], [180, 860], [540, 860], [540, 520], [900, 520], [900, 250]];
export function raceBoard(g, u, o = {}) { const k = 0.08 + 0.17 * ss(u / 2.0);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A1E4E'], [1, '#3A2258']]); g.fillRect(-200, -200, 1480, 2320);
  for (const x of [180, 540, 900]) { g.fillStyle = '#4A4A6E'; g.fillRect(x - 60, -200, 120, 2320); } for (const y of [250, 520, 860, 1180]) { g.fillStyle = '#4A4A6E'; g.fillRect(-200, y - 60, 1480, 120); }
  g.strokeStyle = '#F2C230'; g.lineWidth = 6; g.setLineDash([30, 30]); for (const x of [180, 540, 900]) { g.beginPath(); g.moveTo(x, -200); g.lineTo(x, 2120); g.stroke(); } for (const y of [250, 520, 860, 1180]) { g.beginPath(); g.moveTo(-200, y); g.lineTo(1280, y); g.stroke(); } g.setLineDash([]);
  const HC = ['#E8503A', '#3FAF5A', '#2A52C4', '#B05ADA', '#FF8A3A', '#16756E'];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) { const cx = 360 + (i - 1) * 360, cy = 385 + j * 330; if (cx > 1100) continue; for (let q = 0; q < 2; q++) { const x = cx - 110 + q * 120, y = cy - 50 + 40 * rnd(i * 9 + j * 3 + q), c = HC[floor(rnd(i * 5 + j * 7 + q) * 6)];
      g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(x + 10, y + 10, 90, 90); g.fillStyle = c; g.fillRect(x, y, 90, 90); g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(x, y, 90, 30); g.lineWidth = 5; g.strokeStyle = INK; g.strokeRect(x, y, 90, 90); }
    g.fillStyle = '#2F7A3A'; g.beginPath(); g.arc(cx + 120, cy + 90, 34, 0, 7); g.fill(); }
  // the station (start) + HIS house (the goal, a ring pulses)
  g.fillStyle = '#F4F0FF'; g.fillRect(250, 1040, 230, 160); g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(250, 1040, 230, 160); g.fillStyle = '#E8402A'; g.fillRect(250, 1040, 230, 34);
  const H = ROUTE.at(-1); g.fillStyle = '#F2C230'; g.fillRect(H[0] + 70, H[1] - 150, 130, 130); g.strokeRect(H[0] + 70, H[1] - 150, 130, 130); glow(g, H[0] + 135, H[1] - 85, 170, 'rgba(255,230,120,0.9)', 0.6 + 0.3 * sin(u * 5));
  const pr = fr(u * 0.8); g.strokeStyle = `rgba(255,90,90,${1 - pr})`; g.lineWidth = 10; g.beginPath(); g.arc(H[0] + 135, H[1] - 85, 80 + 160 * pr, 0, 7); g.stroke();
  // the route: glows ahead, the ambulance on it
  g.strokeStyle = 'rgba(120,230,255,0.35)'; g.lineWidth = 28; g.lineJoin = 'round'; g.beginPath(); ROUTE.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke();
  const A = along(ROUTE, k), A2 = along(ROUTE, k + 0.01), ang = atan2(A2[1] - A[1], A2[0] - A[0]);
  g.save(); g.translate(A[0], A[1]); g.rotate(ang); g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(-58, -26, 130, 64); g.fillStyle = '#F7F7F2'; g.beginPath(); g.roundRect(-66, -34, 132, 68, 10); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#E8402A'; g.fillRect(-66, -6, 132, 12); g.fillStyle = '#9AD8FF'; g.fillRect(36, -26, 22, 52); const fl = sin(u * 18) > 0;
  g.fillStyle = fl ? '#FF3A3A' : '#3A6AFF'; g.fillRect(-10, -30, 18, 18); g.fillStyle = fl ? '#3A6AFF' : '#FF3A3A'; g.fillRect(-10, 12, 18, 18); g.restore();
  glow(g, A[0], A[1], 160, fl ? 'rgba(255,60,60,0.9)' : 'rgba(60,110,255,0.9)', 0.8);
  // the 6 MIN tag riding on it
  const tg = ss(u / 0.4); g.save(); g.translate(A[0] + 80, A[1] - 150); g.scale(tg, tg); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-150, -70, 300, 140, 34); g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(-30, 66); g.lineTo(0, 110); g.lineTo(30, 66); g.fill(); g.fillStyle = '#1B2A6A'; g.textAlign = 'center'; g.font = '900 92px "Arial Black", Arial'; g.fillText('6 MIN', 0, 34); g.restore();
  grain(g, u); vig(g, 0.45, 520, 1250); }

// ---------------- HUD race timers over the set (screen space) ----------------
export function timers(g, u, o = {}) { const k = ss(u / 0.35), burn = ss((u - (o.burnAt ?? 1.0)) / 0.4);
  for (const [i, lab, sec0, col] of [[0, 'AMBULANCE', 360, '#4AA8FF'], [1, 'BRAIN', 240, '#FF4A4A']]) { const x = 175 + i * 730, y = 360, r = 140 * k; if (r < 30) continue; const sec = max(0, sec0 - floor(u * 6)), mm = floor(sec / 60), s = sec % 60;
    g.save(); g.translate(x, y); if (i && burn > 0) { g.rotate(0.05 * sin(u * 40) * burn); glow(g, 0, 0, 280, 'rgba(255,60,40,0.9)', burn * (0.6 + 0.4 * sin(u * 12))); }
    g.fillStyle = 'rgba(10,12,24,0.88)'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.lineWidth = 14; g.strokeStyle = col; g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 10; g.beginPath(); g.arc(0, 0, r - 22, -PI / 2, -PI / 2 + 2 * PI * (sec / 360)); g.stroke();
    g.fillStyle = '#FFF'; g.textAlign = 'center'; g.font = `900 ${0.5 * r}px "Arial Black", Arial`; g.fillText(`${mm}:${String(s).padStart(2, '0')}`, 0, 0.18 * r); g.font = `800 ${0.2 * r}px Arial`; g.fillStyle = col; g.fillText(lab, 0, -0.42 * r); g.restore(); } }

// ---------------- the body X-ray over the slam (in-scene cutaway, drawn in plate px) ----------------
// p = the placed person, J(name) = his world joints now, k = the X-ray fade (0..1), o.d = the slam drop (0..1), o.steakUp = 0..1
export function xraySlam(g, p, J, k, o = {}) { if (k <= 0) return; const H = J('H'), S = J('S'), Hd = J('Hd'), r = p.r, a = atan2(S[1] - H[1], S[0] - H[0]), L = hypot(S[0] - H[0], S[1] - H[1]), d = o.d || 0;
  g.save(); g.globalAlpha = k; const C = [lerp(H[0], Hd[0], 0.5), lerp(H[1], Hd[1], 0.5)], R = 1.15 * hypot(Hd[0] - H[0], Hd[1] - H[1]) / 2 + 0.9 * r;
  g.beginPath(); g.arc(C[0], C[1], R, 0, 7); g.clip(); g.fillStyle = 'rgba(6,26,58,0.86)'; g.fillRect(C[0] - R, C[1] - R, 2 * R, 2 * R);
  for (let i = 0; i < 6; i++) { g.strokeStyle = 'rgba(120,220,255,0.12)'; g.lineWidth = 2; g.beginPath(); g.moveTo(C[0] - R, C[1] - R + i * R / 3); g.lineTo(C[0] + R, C[1] - R + i * R / 3); g.stroke(); }
  g.translate(H[0], H[1]); g.rotate(a);   // +x = up the torso (hip -> shoulder)
  g.save(); g.translate(L * 0.72, 0); g.rotate(PI / 2); lobe(g, 0.72 * r, L * 0.5, d, { lw: 0.05 * r }); g.restore();   // ONE lung in side view (apex up the torso), squeezed on each slam
  g.strokeStyle = 'rgba(214,246,255,0.9)'; g.lineWidth = 0.08 * r; for (let i = 0; i < 6; i++) { const x = L * (0.48 + i * 0.09); g.beginPath(); g.ellipse(x, 0, 0.12 * r, 0.5 * r, 0, -PI / 2, PI / 2); g.stroke(); }   // the ribs OVER the lung
  const top = [hypot(Hd[0] - H[0], Hd[1] - H[1]) - 0.5 * r, 0];
  g.strokeStyle = INK; g.lineWidth = 0.26 * r; g.beginPath(); g.moveTo(L * 0.95, 0); g.lineTo(top[0], top[1] + 0.1 * r); g.stroke(); g.strokeStyle = '#DDF4FF'; g.lineWidth = 0.17 * r; g.stroke();   // the windpipe
  if (d > 0.05) for (let i = 0; i < 4; i++) { const ph = fr(i / 4 + d * 0.8), x = lerp(L * 0.65, top[0] - 0.2 * r, ph); g.fillStyle = `rgba(230,252,255,${0.9 * d})`; g.beginPath(); g.ellipse(x, 0.1 * r, 0.12 * r, 0.08 * r, 0, 0, 7); g.fill(); }   // the air blast
  const sx = lerp(top[0] - 0.75 * r, top[0] - 0.4 * r, o.steakUp || 0); g.restore(); g.save(); g.globalAlpha = k; g.beginPath(); g.arc(C[0], C[1], R, 0, 7); g.clip();
  const sp = [H[0] + cos(a) * sx - sin(a) * 0.1 * r, H[1] + sin(a) * sx + cos(a) * 0.1 * r]; steak(g, sp[0], sp[1], 0.0042 * r, a);
  if (d > 0.3) glow(g, sp[0], sp[1], 1.2 * r, 'rgba(255,240,160,0.9)', d);
  g.restore(); g.save(); g.globalAlpha = k; g.lineWidth = 0.1 * r; g.strokeStyle = 'rgba(140,230,255,0.95)'; g.beginPath(); g.arc(C[0], C[1], R, 0, 7); g.stroke(); g.lineWidth = 0.05 * r; g.strokeStyle = INK; g.beginPath(); g.arc(C[0], C[1], R + 0.08 * r, 0, 7); g.stroke(); g.restore(); }

// ---------------- the lower 48 at night: 6,000 lights ----------------
const US = [[-124.7, 48.4], [-124.1, 46.3], [-124.4, 42.0], [-124.2, 40.4], [-122.5, 37.7], [-120.6, 34.6], [-117.1, 32.5], [-114.7, 32.7], [-111, 31.3], [-108.2, 31.3], [-106.5, 31.8], [-104, 29.5], [-103, 29], [-101.4, 29.8], [-99.5, 27.5], [-97.4, 25.9], [-97.2, 27.8], [-94.7, 29.4], [-90, 29.1], [-89.4, 30.2], [-85, 29.7], [-84, 30.1], [-82.7, 28], [-81.8, 26.1], [-80.4, 25.2], [-80, 26.7], [-80.6, 28.5], [-81.4, 30.7], [-79, 33.6], [-76.5, 34.6], [-75.5, 35.6], [-76, 37], [-75, 38.5], [-74, 40.6], [-71.9, 41.3], [-70, 41.7], [-70.6, 42.7], [-70.2, 43.7], [-67, 44.8], [-67.8, 47.1], [-69.2, 47.4], [-71.5, 45], [-74.9, 45], [-76.4, 44.2], [-79.8, 43.2], [-83, 42], [-82.4, 45.4], [-84.6, 46.5], [-88, 48], [-89.6, 48], [-95.2, 49], [-123.3, 49]];
const usP = US.map(([lo, la]) => [60 + (lo + 125) * 16.3, 700 + (50 - la) * 20.5]);
const inside = (x, y) => { let c = false; for (let i = 0, j = usP.length - 1; i < usP.length; j = i++) { const [xi, yi] = usP[i], [xj, yj] = usP[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
let DOTS = null; const dots = () => { if (DOTS) return DOTS; DOTS = []; let i = 0; while (DOTS.length < 6000 && i < 60000) { const x = 60 + rnd(i * 2 + 1) * 960, y = 700 + rnd(i * 2 + 7) * 520; i++; if (inside(x, y)) DOTS.push([x, y, rnd(i + 3)]); } return DOTS; };
export function usBoard(g, u, o = {}) { const fill = ss((u - 0.3) / 1.6), D = dots(), n = floor(D.length * fill);
  g.fillStyle = rad(g, 540, 960, 60, 1300, [[0, '#1A2A6A'], [0.7, '#0C1236'], [1, '#05071A']]); g.fillRect(-200, -200, 1480, 2320);
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,255,255,${0.3 + 0.3 * sin(u * 2 + i)})`; g.fillRect(rnd(i + 5) * 1080, rnd(i + 9) * 600, 3, 3); }
  g.fillStyle = '#26307A'; g.beginPath(); usP.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.fill(); g.lineWidth = 8; g.strokeStyle = '#6FA8FF'; g.stroke(); glow(g, 540, 960, 700, 'rgba(90,140,255,0.5)', 0.4);
  g.fillStyle = '#FFE48A'; for (let i = 0; i < n; i++) { const d = D[i]; g.globalAlpha = 0.65 + 0.35 * sin(u * 3 + d[2] * 20); g.fillRect(d[0] - 2.5, d[1] - 2.5, 5, 5); } g.globalAlpha = 1;
  if (n > 0) glow(g, D[n - 1][0], D[n - 1][1], 60, 'rgba(255,240,170,0.9)', 0.9);
  const v = Math.round(6000 * fill / 10) * 10; g.save(); g.translate(540, 600); const pop = 1 + 0.06 * sin(u * 10) * (fill > 0.98 ? 1 : 0); g.scale(pop, pop); g.textAlign = 'center'; g.font = '900 230px "Arial Black", Arial';
  g.lineWidth = 22; g.strokeStyle = INK; g.strokeText(v.toLocaleString('en-US'), 0, 0); g.fillStyle = '#FFE48A'; g.fillText(v.toLocaleString('en-US'), 0, 0); g.restore();
  grain(g, u); vig(g, 0.5, 520, 1250); }

// ---------------- the gag: a pelican gulps a whole steak ----------------
export function pelicanBoard(g, u, o = {}) { const open = ss((u - 0.25) / 0.3) * (1 - ss((u - 0.95) / 0.25)), fly = ss((u - 0.35) / 0.45), bulge = ss((u - 0.8) / 0.3) * (1 - ss((u - 1.7) / 0.4)), lump = ss((u - 1.6) / 0.7), bob = 6 * sin(u * 3);
  g.fillStyle = lin(g, 0, 0, 0, 1200, [[0, '#2FA8E8'], [0.7, '#9AE0F8'], [1, '#FFE6A8']]); g.fillRect(-200, -200, 1480, 1500);
  glow(g, 860, 300, 260, 'rgba(255,250,200,0.95)', 1); g.fillStyle = '#FFF8D2'; g.beginPath(); g.arc(860, 300, 80, 0, 7); g.fill();
  for (let i = 0; i < 3; i++) { const x = ((u * 40 + i * 420) % 1500) - 200; g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.ellipse(x, 180 + i * 110, 150, 40, 0, 0, 7); g.fill(); }
  g.fillStyle = lin(g, 0, 1150, 0, 1920, [[0, '#1E9AB0'], [1, '#0E5A7A']]); g.fillRect(-200, 1150, 1480, 900);
  for (let i = 0; i < 9; i++) { const y = 1200 + i * 80, x0 = ((u * 60 * (i % 2 ? 1 : -1)) % 200); g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 5; g.beginPath(); for (let x = -200; x < 1300; x += 100) { g.moveTo(x + x0, y); g.quadraticCurveTo(x + x0 + 25, y - 14, x + x0 + 50, y); } g.stroke(); }
  // the pier: planks + the post he stands on
  g.fillStyle = '#8A5A34'; g.fillRect(-200, 1330, 1480, 70); g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(-200, 1330, 1480, 70); for (let x = -160; x < 1280; x += 120) { g.beginPath(); g.moveTo(x, 1330); g.lineTo(x, 1400); g.stroke(); }
  for (const x of [120, 960]) { g.fillStyle = '#6A4226'; g.fillRect(x - 40, 1400, 80, 600); g.strokeRect(x - 40, 1400, 80, 600); }
  g.fillStyle = '#7A4A2A'; g.fillRect(430, 1190, 150, 150); g.strokeRect(430, 1190, 150, 150);
  // the pelican (faces left): legs, body, wing, the S neck, head, the long bill + the pouch
  g.save(); g.translate(0, bob); g.fillStyle = '#F2A23A'; g.fillRect(470, 1110, 18, 84); g.fillRect(520, 1110, 18, 84);
  g.fillStyle = '#F4F4EE'; g.beginPath(); g.ellipse(520, 1010, 190, 120, -0.2, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#B8C0C8'; g.beginPath(); g.ellipse(590, 990, 140, 70, -0.35, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#3A3E48'; g.beginPath(); g.ellipse(700, 950, 60, 30, -0.35, 0, 7); g.fill();
  const neck = [[400, 960], [330, 860], [360, 740], [420, 660]]; tube(g, neck, 96, INK); tube(g, neck, 80, '#F4F4EE');
  if (lump > 0 && lump < 1) { const p = along(neck.slice().reverse(), lump); g.fillStyle = '#F4F4EE'; g.beginPath(); g.ellipse(p[0], p[1], 66, 58, 0, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
  const hx = 440, hy = 620; g.fillStyle = '#F8F0C8'; g.beginPath(); g.arc(hx, hy, 70, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  const shut = fr(u * 0.4) < 0.05 || (u > 2.0 && u < 2.15); g.fillStyle = '#111'; if (shut) g.fillRect(hx - 28, hy - 18, 30, 6); else { g.beginPath(); g.arc(hx - 14, hy - 14, 11, 0, 7); g.fill(); }
  // the bill: the upper mandible lifts with `open`, the pouch below swells with the steak
  const tip = [80, 700 + 10 * open], up = -0.35 * open; g.save(); g.translate(hx - 40, hy + 10); g.rotate(up); g.fillStyle = '#F2A23A'; g.beginPath(); g.moveTo(0, -18); g.lineTo(tip[0] - (hx - 40), -6); g.lineTo(tip[0] - (hx - 40) + 10, 8); g.lineTo(0, 14); g.closePath(); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.restore();
  const pb = 40 + 150 * bulge + 40 * open; g.fillStyle = '#F6C65A'; g.beginPath(); g.moveTo(hx - 40, hy + 24); g.lineTo(tip[0] + 10, hy + 30); g.quadraticCurveTo(lerp(tip[0], hx, 0.45), hy + 30 + pb * 2, hx - 10, hy + 70); g.closePath(); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  if (bulge > 0.05) { g.save(); g.globalAlpha = 0.55; steak(g, lerp(tip[0], hx, 0.5), hy + 40 + pb * 0.9, 0.9 + 0.5 * bulge, 0.2); g.restore(); }
  g.restore();
  // the steak flies in from the left (it left his kitchen) into the open bill
  if (fly > 0 && fly < 1) { const x = lerp(-150, 180, fly), y = lerp(500, hy + 40, fly) - 120 * sin(PI * fly); steak(g, x, y, 1.1, u * 12); for (let i = 1; i < 4; i++) { g.fillStyle = `rgba(255,255,255,${0.4 - i * 0.1})`; g.beginPath(); g.arc(x - i * 60, y + i * 10, 24 - i * 4, 0, 7); g.fill(); } }
  grain(g, u); vig(g, 0.3, 600, 1300); }
