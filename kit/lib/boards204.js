// kit/lib/boards204.js (B1, 2026-12-17): the s204 "sauna contest" boards + props. Boards: 1080x1920, u = s since the board started. Numbers only from v3/s204-sauna-contest/facts.md.
//   desertBoard  Death Valley at noon (red rock, shimmer, the road): a roadside thermometer sign holds at 134 F (HOTTEST DAY ON EARTH), then the mercury shoots on to the
//                SAUNA 230 F mark (o.riseAt), a +96 F bracket between (230 - 134).
//   dizzyBoard   his POV on the top bench: the cedar sauna swims, doubles and tilts, the edges close in (never to black).
//   skinBoard    his forearm (tee sleeve) glowing red under the steam, a heat gauge needle climbing into BLISTER; at o.coolAt cold water splashes over it and the needle drops back.
//   prizeBoard   the twist: a spotlit stage, a gold FIRST PRIZE podium, a giant certificate "1 YEAR OF FREE SAUNAS" (a little steaming sauna drawn on it), confetti + camera flashes.
// Props for the spec (plate px): steamPuff, ladlePour, sweatDrops, stopwatch, ribbon2.
import { INK, cl, ss, lerp, fr, rnd, grain, vig, rad, lin } from './boards.js';
import { glow } from '../wide/v3cplates.js';
const { sin, cos, max, min, PI, abs } = Math;
const T = (g, s, x, y, px, col = '#FFFFFF', o = {}) => { g.save(); g.font = `900 ${px}px "Arial Black", Arial`; g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; if (o.stroke) { g.lineWidth = o.stroke; g.strokeStyle = INK; g.lineJoin = 'round'; g.strokeText(s, x, y); } g.fillStyle = col; g.fillText(s, x, y); g.restore(); };

// ---------- props ----------
export function steamPuff(g, x, y, r, u, a = 1) { g.save(); for (let i = 0; i < 7; i++) { const q = fr(u * 0.7 + rnd(i)), rr = r * (0.45 + 0.7 * q) * (0.8 + 0.4 * rnd(i + 3)), xx = x + (rnd(i + 7) - 0.5) * r * 1.6 + sin(u * 2 + i) * r * 0.15, yy = y - q * r * 1.8;
  g.fillStyle = `rgba(255,248,240,${0.3 * a * sin(q * PI)})`; g.beginPath(); g.arc(xx, yy, rr, 0, 7); g.fill(); } g.restore(); }
export function ladlePour(g, x, y, s, k, u) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.5 + 0.9 * k); g.lineCap = 'round';
  g.strokeStyle = INK; g.lineWidth = 26; g.beginPath(); g.moveTo(0, 0); g.lineTo(330, -260); g.stroke(); g.strokeStyle = '#C8642C'; g.lineWidth = 16; g.stroke();
  g.fillStyle = INK; g.beginPath(); g.ellipse(-18, 10, 62, 44, 0.3, 0, 7); g.fill(); g.fillStyle = '#D89A3A'; g.beginPath(); g.ellipse(-18, 10, 52, 35, 0.3, 0, 7); g.fill();
  if (k > 0.35) { g.fillStyle = 'rgba(120,210,255,0.9)'; for (let i = 0; i < 6; i++) { const q = fr(u * 3 + i / 6); g.beginPath(); g.ellipse(-60 - 20 * q, 40 + 160 * q, 10, 18, 0, 0, 7); g.fill(); } } g.restore(); }
export function sweatDrops(g, hx, hy, r, u, n = 3, k = 1) { for (let i = 0; i < n; i++) { const q = fr(u * 0.8 + i / n), side = i % 2 ? -1 : 1, x = hx + side * (1.05 + 0.1 * rnd(i)) * r, y = hy - 0.6 * r + q * 1.3 * r;
  g.save(); g.globalAlpha = k * (1 - q * 0.6); g.fillStyle = 'rgba(170,230,255,0.95)'; g.strokeStyle = INK; g.lineWidth = max(2, r * 0.04); g.beginPath(); g.moveTo(x, y - r * 0.2); g.quadraticCurveTo(x + r * 0.12, y, x, y + r * 0.1); g.quadraticCurveTo(x - r * 0.12, y, x, y - r * 0.2); g.fill(); g.stroke(); g.restore(); } }
export function stopwatch(g, x, y, s, secs, u) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = INK; g.beginPath(); g.arc(0, 0, 112, 0, 7); g.fill(); g.fillRect(-22, -150, 44, 40); g.fillStyle = '#E8C040'; g.beginPath(); g.roundRect(-34, -172, 68, 30, 10); g.fill();
  const fg = g.createRadialGradient(-30, -30, 10, 0, 0, 100); fg.addColorStop(0, '#FFFFFF'); fg.addColorStop(1, '#D6DCE4'); g.fillStyle = fg; g.beginPath(); g.arc(0, 0, 96, 0, 7); g.fill();
  g.strokeStyle = INK; for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; g.lineWidth = 6; g.beginPath(); g.moveTo(sin(a) * 78, -cos(a) * 78); g.lineTo(sin(a) * 90, -cos(a) * 90); g.stroke(); }
  const m = Math.floor(secs / 60), sc = Math.floor(secs % 60); T(g, `${m}:${String(sc).padStart(2, '0')}`, 0, 34, 40, INK);
  const a = (secs % 60) / 60 * 2 * PI; g.strokeStyle = '#E8302A'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(sin(a) * 76, -cos(a) * 76); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(0, 0, 10, 0, 7); g.fill(); g.restore(); }
export function ribbon2(g, x, y, s, u) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(0.12 + 0.03 * sin(u * 2)); for (const d of [-1, 1]) { g.fillStyle = '#3A6AD8'; g.beginPath(); g.moveTo(d * 10, 40); g.lineTo(d * 46, 190); g.lineTo(d * 26, 172); g.lineTo(d * 8, 196); g.lineTo(-d * 4, 50); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); }
  g.fillStyle = INK; g.beginPath(); g.arc(0, 0, 78, 0, 7); g.fill(); const fg = g.createRadialGradient(-20, -24, 6, 0, 0, 70); fg.addColorStop(0, '#FFFFFF'); fg.addColorStop(1, '#AEB6C4'); g.fillStyle = fg; g.beginPath(); g.arc(0, 0, 68, 0, 7); g.fill(); T(g, '2ND', 0, 4, 44, '#2A3A6A'); g.restore(); }

// ---------- boards ----------
export function desertBoard(g, u, o = {}) { const rise = ss((u - (o.riseAt ?? 0.9)) / 0.7), CX = 540;
  g.fillStyle = lin(g, 0, 0, 0, 1100, [[0, '#FF7A2A'], [0.55, '#FFB84A'], [1, '#FFE08A']]); g.fillRect(0, 0, 1080, 1920);
  const sx = 250, sy = 330; glow(g, sx, sy, 520, 'rgba(255,250,200,0.9)', 0.9); g.fillStyle = '#FFF6D0'; g.beginPath(); g.arc(sx, sy, 110, 0, 7); g.fill();
  // red-rock ridges (two planes, shaded) + the valley floor + the road in perspective
  for (const [y0, col, sh, seed] of [[880, '#C8502E', '#8A2E1A', 3], [1020, '#A83A22', '#6A2012', 9]]) { g.fillStyle = col; g.beginPath(); g.moveTo(0, 1200); for (let x = 0; x <= 1080; x += 60) g.lineTo(x, y0 - 160 * abs(sin(x / 170 + seed)) - 60 * rnd(x + seed)); g.lineTo(1080, 1200); g.fill();
    g.fillStyle = sh; g.globalAlpha = 0.35; g.beginPath(); g.moveTo(0, 1200); for (let x = 0; x <= 1080; x += 60) g.lineTo(x + 40, y0 - 90 * abs(sin(x / 170 + seed))); g.lineTo(1080, 1200); g.fill(); g.globalAlpha = 1; }
  g.fillStyle = lin(g, 0, 1100, 0, 1920, [[0, '#E8A860'], [1, '#C87838']]); g.fillRect(0, 1100, 1080, 820);
  g.fillStyle = '#3A3440'; g.beginPath(); g.moveTo(500, 1100); g.lineTo(580, 1100); g.lineTo(980, 1920); g.lineTo(100, 1920); g.fill(); g.strokeStyle = '#FFD23A'; g.lineWidth = 10; g.setLineDash([60, 50]); g.lineDashOffset = -u * 240; g.beginPath(); g.moveTo(540, 1100); g.lineTo(540, 1920); g.stroke(); g.setLineDash([]);
  for (let i = 0; i < 9; i++) { const x = 60 + rnd(i) * 960, y = 1180 + rnd(i + 4) * 600; if (abs(x - 540) < 120 + (y - 1100) * 0.5) continue; const s = 0.6 + (y - 1100) / 700; g.fillStyle = '#6A8A3A'; for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + (k - 2) * 14 * s, y - 14 * s - 8 * rnd(k + i) * s, 16 * s, 22 * s, 0, 0, 7); g.fill(); } }
  // heat shimmer bands
  g.save(); g.globalAlpha = 0.18; for (let i = 0; i < 6; i++) { const y = 1080 + i * 22 + 6 * sin(u * 5 + i); g.fillStyle = '#FFFFFF'; g.fillRect(0, y, 1080, 6); } g.restore();
  // the roadside thermometer sign: a tall post with a glass tube; marks 134 + 230
  const bx = 760, top = 260, bot = 1240, val = (F) => lerp(bot - 40, top + 80, (F - 60) / (250 - 60)), cur = lerp(134, 230, rise) + (rise > 0.98 ? 1.5 * sin(u * 20) : 0);
  g.fillStyle = INK; g.fillRect(bx - 16, bot, 32, 360); g.beginPath(); g.roundRect(bx - 120, top - 30, 240, bot - top + 120, 60); g.fill(); g.fillStyle = lin(g, bx - 100, 0, bx + 100, 0, [[0, '#F4F0E6'], [1, '#D8D0C0']]); g.beginPath(); g.roundRect(bx - 100, top - 10, 200, bot - top + 80, 50); g.fill();
  g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(bx - 32, top + 20, 64, bot - top - 20, 32); g.fill(); g.stroke(); g.beginPath(); g.arc(bx, bot + 20, 60, 0, 7); g.fillStyle = '#E8302A'; g.fill(); g.stroke();
  g.fillStyle = '#E8302A'; g.fillRect(bx - 20, val(cur), 40, bot + 20 - val(cur)); glow(g, bx, val(cur), 120, 'rgba(255,90,40,0.8)', 0.4 + 0.6 * rise);
  for (const [F, lab, col] of [[134, '134°F', '#1A1418'], [230, '230°F', '#E8302A']]) { const y = val(F); g.strokeStyle = col; g.lineWidth = 8; g.beginPath(); g.moveTo(bx - 60, y); g.lineTo(bx + 60, y); g.stroke(); }
  // labels at the left of the tube (big, readable): HOTTEST DAY ON EARTH 134, then SAUNA 230 + the +96 bracket
  const lx = 440; g.globalAlpha = ss(u / 0.3); T(g, 'HOTTEST DAY', lx, val(134) - 70, 62, '#FFFFFF', { stroke: 14 }); T(g, 'ON EARTH', lx, val(134) - 4, 62, '#FFFFFF', { stroke: 14 }); T(g, '134°F', lx, val(134) + 74, 78, '#FFE24A', { stroke: 14 }); g.globalAlpha = 1;
  if (rise > 0.05) { g.globalAlpha = rise; T(g, 'SAUNA', lx, val(230) - 50, 84, '#FFFFFF', { stroke: 16 }); T(g, '230°F', lx, val(230) + 40, 96, '#FF3A2A', { stroke: 16 }); g.globalAlpha = 1; }
  if (rise > 0.6) { const k = ss((rise - 0.6) / 0.4), y0 = val(230), y1 = val(134), x = bx + 150; g.globalAlpha = k; g.strokeStyle = '#FFFFFF'; g.lineWidth = 10; g.beginPath(); g.moveTo(x - 20, y0); g.lineTo(x, y0); g.lineTo(x, y1); g.lineTo(x - 20, y1); g.stroke(); T(g, '+96°', x + 60, (y0 + y1) / 2, 64, '#FFE24A', { stroke: 12 }); g.globalAlpha = 1; }
  grain(g, u); vig(g, 0.35); }

export function dizzyBoard(g, u, o = {}) { const k = ss(u / 1.2), tilt = 0.25 * sin(u * 2.4) * k + 0.18 * k;
  const room = (g2, a) => { g2.save(); g2.globalAlpha = a; g2.fillStyle = lin(g2, 0, -300, 0, 2200, [[0, '#F29A4A'], [1, '#C8602A']]); g2.fillRect(-400, -400, 1880, 2720);
    for (let i = -6; i < 20; i++) { g2.fillStyle = i % 2 ? 'rgba(255,220,170,0.12)' : 'rgba(120,40,10,0.12)'; g2.fillRect(i * 110, -400, 110, 1500); g2.fillStyle = 'rgba(110,40,12,0.6)'; g2.fillRect(i * 110, -400, 6, 1500); }
    g2.fillStyle = '#D8682A'; g2.fillRect(-400, 1100, 1880, 130); g2.fillStyle = '#A84A1C'; g2.fillRect(-400, 1230, 1880, 400); g2.fillStyle = '#7A3418'; g2.fillRect(-400, 1630, 1880, 900);
    g2.fillStyle = '#24202A'; g2.fillRect(760, 1180, 300, 420); for (let i = 0; i < 9; i++) { g2.fillStyle = i % 3 ? '#6A6670' : '#FF6A2A'; g2.beginPath(); g2.arc(790 + i * 32, 1170 - 20 * rnd(i), 34, 0, 7); g2.fill(); }
    glow(g2, 910, 1150, 300, 'rgba(255,120,40,0.8)', 0.7);
    g2.fillStyle = '#2A2026'; g2.beginPath(); g2.arc(300, 300, 110, 0, 7); g2.fill(); g2.fillStyle = '#FFF8EC'; g2.beginPath(); g2.arc(300, 300, 92, 0, 7); g2.fill(); g2.strokeStyle = '#E8302A'; g2.lineWidth = 10; g2.beginPath(); g2.moveTo(300, 300); g2.lineTo(300 + 70 * cos(-0.3 + u * 3), 300 + 70 * sin(-0.3 + u * 3)); g2.stroke();
    g2.fillStyle = '#16B0A8'; g2.fillRect(-400, 1060, 380, 60); g2.fillStyle = '#E8407A'; g2.fillRect(1180, 1060, 380, 60); g2.restore(); };
  g.fillStyle = '#C8602A'; g.fillRect(0, 0, 1080, 1920);
  for (const [dx, a] of [[0, 1], [70 * k, 0.4 * k], [-60 * k, 0.3 * k]]) { g.save(); g.translate(540, 960); g.rotate(tilt + dx / 900); g.scale(1 + 0.06 * k * sin(u * 3), 1 + 0.06 * k * sin(u * 3)); g.translate(-540 + dx * sin(u * 4), -960); room(g, a); g.restore(); }
  for (let i = 0; i < 3; i++) steamPuff(g, 200 + i * 340, 1600 + 60 * sin(i), 140, u + i * 0.3, 0.6);
  const v = g.createRadialGradient(540, 960, lerp(900, 380, k), 540, 960, 1150); v.addColorStop(0, 'rgba(60,10,20,0)'); v.addColorStop(1, `rgba(90,10,30,${0.5 * k})`); g.fillStyle = v; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalAlpha = 0.5 * k; g.strokeStyle = '#FFFFFF'; g.lineWidth = 10; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(540, 960, 150 + i * 90, u * 4 + i, u * 4 + i + 1.6); g.stroke(); } g.restore(); grain(g, u); }

export function skinBoard(g, u, o = {}) { const cool = ss((u - (o.coolAt ?? 1.1)) / 0.4), heat = ss(u / 0.9) * (1 - 0.55 * cool), blis = o.blis === false ? 0 : ss((u - 0.3) / 0.8) * (1 - 0.7 * cool);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#E8873A'], [1, '#A84A1C']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 12; i++) { g.fillStyle = 'rgba(110,40,12,0.4)'; g.fillRect(i * 100, 0, 6, 1920); }
  // the forearm (from a tee sleeve, lower left, to the hand, upper right), skin red with heat
  const sk = `rgb(${Math.round(lerp(222, 238, heat))},${Math.round(lerp(160, 92, heat))},${Math.round(lerp(120, 80, heat))})`; g.save(); g.translate(540, 1000); g.rotate(-0.55);
  g.fillStyle = INK; g.beginPath(); g.roundRect(-760, -200, 1200, 400, 200); g.fill(); g.fillStyle = sk; g.beginPath(); g.roundRect(-750, -188, 1176, 376, 188); g.fill();
  g.fillStyle = INK; g.beginPath(); g.ellipse(470, 0, 190, 215, 0, 0, 7); g.fill(); g.fillStyle = sk; g.beginPath(); g.ellipse(470, 0, 176, 200, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(120,40,30,0.55)'; g.lineWidth = 8; for (const y of [-100, -35, 30, 95]) { g.beginPath(); g.moveTo(560, y); g.lineTo(640, y); g.stroke(); }
  g.fillStyle = sk; g.beginPath(); g.ellipse(430, -205, 70, 120, -0.5, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.roundRect(-700, -170, 1050, 90, 45); g.fill(); g.fillStyle = 'rgba(150,30,20,0.25)'; g.beginPath(); g.roundRect(-700, 80, 1050, 90, 45); g.fill();
  g.fillStyle = '#F2B233'; g.beginPath(); g.roundRect(-820, -240, 330, 480, 40); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  for (let i = 0; i < 18; i++) { const x = -420 + rnd(i) * 1000, y = -140 + rnd(i + 5) * 280; g.fillStyle = 'rgba(120,40,20,0.35)'; g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); }
  // the blister forming (a glossy dome) at the hottest spot
  if (blis > 0.02) { const r = 70 * blis; g.fillStyle = `rgba(255,236,200,${0.85 * blis})`; g.beginPath(); g.ellipse(120, -30, r * 1.3, r, 0, 0, 7); g.fill(); g.strokeStyle = `rgba(160,40,30,${0.8 * blis})`; g.lineWidth = 6; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.ellipse(100, -50, r * 0.35, r * 0.2, -0.4, 0, 7); g.fill(); }
  for (let i = 0; i < 7; i++) { const q = fr(u * 0.9 + i / 7), x = -500 + i * 160; g.fillStyle = `rgba(190,235,255,${0.9 * (1 - q)})`; g.beginPath(); g.ellipse(x, -150 + q * 330, 12, 18, 0, 0, 7); g.fill(); }
  g.restore();
  for (let i = 0; i < 6; i++) steamPuff(g, 100 + i * 180, 760 + 40 * sin(i), 190, u + i * 0.2, 1 - 0.6 * cool);
  // the heat gauge (top): SAFE - HOT - BLISTER, the needle climbs, drops when the cold water hits
  const gx = 540, gy = 360, R = 250; g.fillStyle = INK; g.beginPath(); g.arc(gx, gy, R + 24, PI, 2 * PI); g.lineTo(gx + R + 24, gy + 40); g.lineTo(gx - R - 24, gy + 40); g.fill();
  for (const [a0, a1, c] of [[PI, PI * 1.4, '#3AC86A'], [PI * 1.4, PI * 1.75, '#FFB43A'], [PI * 1.75, PI * 2, '#E8302A']]) { g.strokeStyle = c; g.lineWidth = 70; g.beginPath(); g.arc(gx, gy, R - 40, a0, a1); g.stroke(); }
  T(g, 'BLISTER', gx + 170, gy - 250, 46, '#FF5A3A', { stroke: 10 }); const na = PI + PI * lerp(0.1, 0.93, heat) + 0.02 * sin(u * 30) * heat; g.strokeStyle = '#FFFFFF'; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(gx, gy); g.lineTo(gx + cos(na) * (R - 30), gy + sin(na) * (R - 30)); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(gx, gy, 22, 0, 7); g.fill();
  // the cold water splash
  if (cool > 0) { g.save(); g.globalAlpha = min(1, cool * 1.5) * (1 - 0.5 * ss((u - (o.coolAt ?? 1.1) - 0.6) / 0.5)); for (let i = 0; i < 14; i++) { const a = rnd(i) * 2 * PI, d = 120 + 420 * cool * rnd(i + 3); g.fillStyle = i % 2 ? '#7FD8FF' : '#E8FAFF'; g.beginPath(); g.ellipse(560 + cos(a) * d, 980 + sin(a) * d * 0.7, 40 + 30 * rnd(i + 1), 24, a, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(140,220,255,0.35)'; g.beginPath(); g.ellipse(560, 980, 520 * cool, 300 * cool, -0.55, 0, 7); g.fill(); g.restore(); }
  grain(g, u); vig(g, 0.3); }

export function prizeBoard(g, u, o = {}) { const pop = ss(u / 0.35), CX = 540;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A1060'], [1, '#0E0830']]); g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = 'lighter'; for (const [x, c] of [[200, 'rgba(255,220,140,0.25)'], [880, 'rgba(160,200,255,0.22)']]) { g.fillStyle = c; g.beginPath(); g.moveTo(x, 0); g.lineTo(CX + 360, 1700); g.lineTo(CX - 360, 1700); g.fill(); } g.restore();
  // the stage + the gold podium
  g.fillStyle = '#8A1E3A'; g.fillRect(0, 1560, 1080, 360); g.fillStyle = '#B02A4A'; g.fillRect(0, 1560, 1080, 30);
  g.fillStyle = lin(g, 0, 1250, 0, 1580, [[0, '#FFE070'], [1, '#C89020']]); g.beginPath(); g.roundRect(CX - 230, 1270, 460, 300, 14); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); T(g, '1', CX, 1420, 170, '#FFF6C0', { stroke: 14 });
  // the giant certificate on the podium (pops up), a little steaming sauna drawn on it
  g.save(); g.translate(CX, 830); const sc = lerp(0.6, 1, pop) * (1 + 0.015 * sin(u * 3)); g.scale(sc, sc); g.rotate(-0.04 + 0.015 * sin(u * 2));
  g.fillStyle = INK; g.beginPath(); g.roundRect(-430, -420, 860, 860, 30); g.fill(); g.fillStyle = '#FFF8E8'; g.beginPath(); g.roundRect(-412, -402, 824, 824, 22); g.fill(); g.strokeStyle = '#E8B030'; g.lineWidth = 16; g.strokeRect(-380, -370, 760, 760);
  T(g, 'FIRST PRIZE', 0, -300, 70, '#B02A4A');
  // the sauna cabin icon (cedar, a door, steam)
  g.fillStyle = '#E8873A'; g.beginPath(); g.moveTo(-170, -70); g.lineTo(0, -190); g.lineTo(170, -70); g.lineTo(170, 120); g.lineTo(-170, 120); g.closePath(); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  for (let i = -3; i <= 3; i++) { g.strokeStyle = 'rgba(110,40,12,0.6)'; g.lineWidth = 4; g.beginPath(); g.moveTo(i * 45, -60 - (3 - abs(i)) * 35); g.lineTo(i * 45, 120); g.stroke(); }
  g.fillStyle = '#8A3A14'; g.fillRect(-45, 0, 90, 120); g.fillStyle = '#FFB070'; g.fillRect(-28, 18, 56, 44); steamPuff(g, 120, -150, 70, u, 1);
  T(g, '1 YEAR OF', 0, 220, 76, INK); T(g, 'FREE SAUNAS', 0, 310, 84, '#E8302A'); g.restore();
  // confetti + flashes
  for (let i = 0; i < 40; i++) { const q = fr(u * 0.35 + rnd(i)), x = rnd(i + 2) * 1080 + 40 * sin(u * 3 + i), y = -40 + q * 1700; g.save(); g.translate(x, y); g.rotate(u * 4 + i); g.fillStyle = ['#FFD23A', '#3CF0B0', '#FF5A8A', '#5AB0FF'][i % 4]; g.fillRect(-12, -6, 24, 12); g.restore(); }
  for (const [t0, x, y] of [[0.5, 160, 1500], [1.1, 930, 1470], [1.7, 300, 1650]]) { const q = u - t0; if (q > 0 && q < 0.18) glow(g, x, y, 260, 'rgba(255,255,255,0.95)', 1 - q / 0.18); }
  grain(g, u); }
