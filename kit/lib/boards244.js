// kit/lib/boards244.js (W2r 12-18): s244 "What If You Microwaved Water Too Long" boards + props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s244-microwaved-water\facts.md, FDA): water in a clean cup can go past boiling with no bubbles; a spoonful of powder sets off a violent eruption;
// scalds on hands. No numbers on screen (facts.md has none): the thermometer says BOILING, nothing else.
//   mugBoard      inside the running microwave: the turntable turns, a clean glossy mug, the water glass-flat; a thermometer's red climbs PAST the BOILING line
//   cocoaBoard    his nightstand at night (lamp glow): a heaped spoon tips cocoa into the glass-flat water; tiny bubbles flash, the surface bulges (about to blow)
//   ceilingBoard  looking straight up at his bedroom ceiling: o.hit = the brown column slams it and splats; o.dry = the morning after, a dried brown spot + drip marks
// Props (prop units): mugDraw (a teal mug, rim up, top at y -6), tinDraw (a cocoa tin), toolDraw (a red toolbox), coffeeDraw (the dad's white coffee mug)
// Plate-px FX: geyser (the cocoa-water eruption out of the mug), steamPuffs, redHand (a red flush on the hand, same skin), stream (faucet water)
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const COCOA = '#7A4424', COCOA_L = '#A8683A', FOAM = '#F6E6CF';

// ---------------- held props (prop units) ----------------
export function mugDraw(g) {   // a teal mug, rim up (top at y -6), handle at the right
  g.fillStyle = INK; rr(g, -5.1, -6.4, 10.2, 12.6, 1.6); g.fill(); g.lineWidth = 1.6; g.strokeStyle = INK; g.beginPath(); g.ellipse(5.4, 0, 2.6, 3.2, 0, 0, 7); g.stroke();
  g.strokeStyle = '#16A6A0'; g.lineWidth = 0.9; g.beginPath(); g.ellipse(5.4, 0, 2.6, 3.2, 0, 0, 7); g.stroke();
  g.fillStyle = '#19B5AE'; rr(g, -4.5, -5.8, 9, 11.4, 1.2); g.fill(); g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(-3.4, -4.6, 1.1, 8.6);
  g.fillStyle = '#0E7E7A'; g.fillRect(-4.5, 2.2, 9, 1.2); g.fillStyle = '#F4F0E6'; g.beginPath(); g.ellipse(0, -5.8, 4.5, 1.1, 0, 0, 7); g.fill(); }
export function tinDraw(g) {   // a cocoa tin: brown can, a cream label with a little steaming mug, gold lid (top at y -6)
  g.fillStyle = INK; rr(g, -4.4, -6.6, 8.8, 13.2, 1.2); g.fill(); g.fillStyle = '#6A3418'; rr(g, -3.8, -5.6, 7.6, 11.6, 0.8); g.fill();
  g.fillStyle = '#F2D27A'; g.fillRect(-4.0, -6.2, 8.0, 1.5); g.fillStyle = '#F7E8CC'; rr(g, -3.2, -2.6, 6.4, 5.4, 0.8); g.fill();
  g.fillStyle = '#C8402A'; rr(g, -1.6, -1.0, 3.0, 2.6, 0.4); g.fill(); g.strokeStyle = 'rgba(120,80,60,0.8)'; g.lineWidth = 0.4; for (const x of [-0.8, 0.5]) { g.beginPath(); g.moveTo(x, -1.4); g.quadraticCurveTo(x + 0.6, -2.0, x, -2.4); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(-3.2, -5.2, 0.9, 10); }
export function toolDraw(g) {   // a red toolbox: handle on top, a latch (top at y -7)
  g.fillStyle = INK; rr(g, -9, -4.4, 18, 10.4, 1.4); g.fill(); g.lineWidth = 2.2; g.strokeStyle = INK; g.beginPath(); g.moveTo(-4, -4); g.lineTo(-4, -7); g.lineTo(4, -7); g.lineTo(4, -4); g.stroke();
  g.lineWidth = 1.1; g.strokeStyle = '#8A8E98'; g.beginPath(); g.moveTo(-4, -4); g.lineTo(-4, -7); g.lineTo(4, -7); g.lineTo(4, -4); g.stroke();
  g.fillStyle = '#E8302A'; rr(g, -8.3, -3.7, 16.6, 9.1, 1); g.fill(); g.fillStyle = '#B01E1A'; g.fillRect(-8.3, -0.4, 16.6, 1.2); g.fillStyle = '#D8DCE4'; g.fillRect(-1.2, -1.2, 2.4, 2.6);
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(-7.4, -3.0, 14.8, 0.9); }
export function coffeeDraw(g) {   // the dad's white coffee mug (top at y -5), a wisp
  g.fillStyle = INK; rr(g, -4.3, -5.4, 8.6, 10.6, 1.4); g.fill(); g.lineWidth = 1.4; g.strokeStyle = INK; g.beginPath(); g.ellipse(4.6, 0, 2.2, 2.7, 0, 0, 7); g.stroke();
  g.fillStyle = '#F4F2EC'; rr(g, -3.7, -4.8, 7.4, 9.4, 1); g.fill(); g.fillStyle = '#E8402A'; g.fillRect(-3.7, -1.0, 7.4, 1.4); g.fillStyle = '#4A2814'; g.beginPath(); g.ellipse(0, -4.8, 3.7, 0.9, 0, 0, 7); g.fill(); }

// ---------------- plate-px FX ----------------
// the eruption: a cocoa-brown column + white foam bursting UP out of the mug top (x, y), s = px per prop unit-ish (use the head radius / 6), u = s since the burst
// (u < 0: nothing yet), o.h = how high the column reaches (px, default 9 r), o.lean = the column's tilt (rad), o.k = strength 0..1
export function geyser(g, x, y, s, u, o = {}) { if (u < 0) return; const k = (o.k ?? 1) * (0.55 + 0.45 * ss(u / 0.1)), H = (o.h ?? 42 * s) * k, ln = o.lean || 0, burst = 1 - ss(u / 0.28);
  g.save(); g.translate(x, y); g.rotate(ln); g.lineCap = 'round'; g.lineJoin = 'round';
  // five jets out of the rim: the middle one straight up and tall, the side ones arcing out and falling (a fountain of hot cocoa-water)
  const jets = [[0.0, 0.62], [0.1, 1], [0.2, 0.8], [0.34, 0.55], [0.5, 0.42], [0.66, 0.3], [0.84, 0.22]];   // a dense uneven spray (never five even 'fingers')   // all lean AWAY from his face (the mug is on his right)
  jets.forEach(([a, L], j) => { const wob = 0.06 * sin(u * 17 + j * 2), A = a + wob, len = H * L * (1 + 0.06 * sin(u * 23 + j)), P = [];
    for (let i = 0; i <= 16; i++) { const q = i / 16, px = sin(A) * len * q * 1.25 + (j - 1) * 0.5 * s, py = -cos(A) * len * q + abs(sin(A)) * len * 0.9 * q * q; P.push([px, py]); }
    for (const [c, wk] of [[INK, 1.0], [COCOA_L, 0.72], ['#E8B07A', 0.3]]) { for (let i = 1; i < P.length; i++) { const q = i / 16, wd = (5.2 - 4.2 * q) * s * (j === 1 ? 1.25 : 0.75) * wk + (c === INK ? 0.7 * s : 0); g.strokeStyle = c; g.lineWidth = max(0.5, wd); g.beginPath(); g.moveTo(P[i - 1][0], P[i - 1][1]); g.lineTo(P[i][0], P[i][1]); g.stroke(); } }
    const tip = P[P.length - 1]; for (let d = 0; d < 4; d++) { const dd = fr(u * 2.2 + d * 0.25 + j * 0.13); g.fillStyle = d % 2 ? COCOA_L : '#FFFFFF'; g.globalAlpha = 1 - dd; g.beginPath(); g.arc(tip[0] + (rnd(j * 7 + d) - 0.5) * 6 * s * dd, tip[1] - 3 * s * dd + 9 * s * dd * dd, (0.9 - 0.4 * dd) * s, 0, 7); g.fill(); } g.globalAlpha = 1; });
  // the first instant: a white foam blast over the rim (so the starting jets never read as fingers)
  if (burst > 0.01) { g.globalAlpha = burst; for (let i = 0; i < 9; i++) { const a = -PI / 2 + (i - 4) * 0.34, r = (2.6 + 1.6 * rnd(i + 90)) * s * (0.7 + 0.6 * (1 - burst)); g.fillStyle = i % 2 ? FOAM : '#FFFFFF'; g.beginPath(); g.arc(cos(a) * 4.2 * s, -3.2 * s + sin(a) * 3.4 * s, r, 0, 7); g.fill(); } g.globalAlpha = 1; }
  // the splash crown on the rim
  for (let i = 0; i < 7; i++) { const a = -PI / 2 + (i - 3) * 0.42, r = (1.2 + 0.6 * rnd(i)) * s * k; g.fillStyle = i % 2 ? FOAM : '#FFFFFF'; g.beginPath(); g.arc(cos(a) * 2.6 * s, -0.6 * s + sin(a) * 1.4 * s, r, 0, 7); g.fill(); }
  // droplets flying out and falling back (white highlights + cocoa)
  for (let i = 0; i < 30; i++) { const ph = fr(u * 1.3 + rnd(i)), vx = (rnd(i + 7) - 0.15) * 46 * s, vy = -(20 + 22 * rnd(i + 3)) * s, t = ph * 1.1, px = vx * t, py = vy * t + 55 * s * t * t;
    g.fillStyle = i % 3 ? COCOA_L : '#FFFFFF'; g.globalAlpha = k * (1 - ph * 0.7); g.beginPath(); g.ellipse(px, py, (0.55 + 0.5 * rnd(i + 5)) * s, (0.8 + 0.6 * rnd(i + 5)) * s, 0, 0, 7); g.fill(); }
  g.globalAlpha = 1; g.restore();
  steamPuffs(g, x, y - H * 0.25, s * 0.8, u, 0.55 * k); }
// a chrome bathroom faucet standing on the counter at (x + 0.9 L, yBase), its spout mouth at (x, y)
export function faucet(g, x, y, yBase, L) { g.save(); g.lineCap = 'round'; const bx = x + 0.9 * L;
  for (const [w, c] of [[0.42 * L, INK], [0.28 * L, '#C8D0DA'], [0.1 * L, '#FFFFFF']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(bx, yBase); g.lineTo(bx, y - 0.45 * L); g.quadraticCurveTo(bx, y - 0.9 * L, x + 0.3 * L, y - 0.75 * L); g.lineTo(x, y - 0.1 * L); g.stroke(); }
  g.fillStyle = INK; g.fillRect(bx - 0.45 * L, yBase - 0.12 * L, 0.9 * L, 0.2 * L); g.fillStyle = '#C8D0DA'; g.fillRect(bx - 0.4 * L, yBase - 0.09 * L, 0.8 * L, 0.12 * L); g.restore(); }
export function steamPuffs(g, x, y, s, u, a = 1) { g.save(); for (let i = 0; i < 7; i++) { const ph = fr(u * 0.55 + i / 7), r = (6 + 10 * ph) * s; g.globalAlpha = a * 0.45 * sin(ph * PI);
    g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(x + (rnd(i) - 0.5) * 30 * s + 8 * s * sin(u * 2 + i), y - ph * 50 * s, r, 0, 7); g.fill(); } g.restore(); }
// a red flush on the hand (same skin under it: a translucent red glow + a few heat lines), k 0..1
export function redHand(g, x, y, r, k, u) { if (k <= 0) return; g.save(); g.globalAlpha = 0.55 * k; g.fillStyle = rad(g, x, y, 0, r, [[0, 'rgba(255,40,30,0.95)'], [0.6, 'rgba(255,60,40,0.6)'], [1, 'rgba(255,60,40,0)']]);
  g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.restore(); glow(g, x, y, r * 1.4, 'rgba(255,70,50,0.7)', 0.35 * k); steamPuffs(g, x, y - r * 0.4, r / 40, u, 0.8 * k); }
// faucet water: a glassy stream from (x, y0) down to y1, splashing at the bottom
export function stream(g, x, y0, y1, w, u) { g.save(); g.fillStyle = lin(g, x - w, 0, x + w, 0, [[0, 'rgba(150,210,255,0.85)'], [0.5, 'rgba(235,250,255,0.95)'], [1, 'rgba(120,190,250,0.85)']]);
  g.beginPath(); g.moveTo(x - w * 0.7, y0); g.lineTo(x + w * 0.7, y0); g.lineTo(x + w * (1 + 0.1 * sin(u * 30)), y1); g.lineTo(x - w * (1 + 0.1 * sin(u * 27)), y1); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = w * 0.18; g.beginPath(); g.moveTo(x - w * 0.2, y0); g.lineTo(x - w * 0.25, y1); g.stroke();
  for (let i = 0; i < 10; i++) { const ph = fr(u * 2.6 + rnd(i)), a = (rnd(i + 3) - 0.5) * 2.6; g.fillStyle = `rgba(210,240,255,${0.9 * (1 - ph)})`; g.beginPath(); g.arc(x + sin(a) * w * 3 * ph, y1 - w * 2 * ph * (1 - ph) * 4, w * 0.22, 0, 7); g.fill(); } g.restore(); }

// a chrome faucet spout ending at (x, y), coming in from the right (plate px), L = its length
export function spout(g, x, y, L) { g.save(); g.lineCap = 'round'; for (const [w, c] of [[0.34 * L, INK], [0.22 * L, '#D8DEE6'], [0.08 * L, '#FFFFFF']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x + 1.3 * L, y - 0.5 * L); g.quadraticCurveTo(x + 0.1 * L, y - 0.7 * L, x, y - 0.05 * L); g.stroke(); } g.restore(); }

// ---------------- BOARD 1: inside the running microwave ----------------
export function mugBoard(g, u, o = {}) { const T = ss((u - 0.3) / 1.7), CX = 540, CY = 1080;
  // the oven cavity: warm amber light, the back wall vents, the door's dot screen at the front
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#FFB24A'], [0.5, '#F08A2A'], [1, '#B8501E']]); g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = 'rgba(120,40,10,0.25)'; for (let i = 0; i < 9; i++) rr(g, 330 + i * 48, 300, 22, 110, 8), g.fill();
  glow(g, 540, 380, 620, 'rgba(255,240,180,0.85)', 0.6 + 0.08 * sin(u * 40));
  // the turntable (glass plate, turning) + its shadow
  g.save(); g.translate(CX, CY + 360); g.scale(1, 0.26); g.fillStyle = 'rgba(80,20,0,0.35)'; g.beginPath(); g.arc(0, 40, 470, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.arc(0, 0, 450, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 10; g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 6; for (let i = 0; i < 3; i++) { const a = u * 1.6 + i * 2.09; g.beginPath(); g.moveTo(cos(a) * 120, sin(a) * 120); g.lineTo(cos(a) * 400, sin(a) * 400); g.stroke(); } g.restore();
  // the MUG, big and glossy (clean + smooth: one long white highlight, no scratches), turning a little
  const sway = 14 * sin(u * 1.6), mx = CX - 60 + sway, top = CY - 330, bot = CY + 340, hw = 250;
  g.fillStyle = INK; rr(g, mx - hw - 14, top - 14, 2 * hw + 28, bot - top + 28, 50); g.fill(); g.lineWidth = 46; g.strokeStyle = INK; g.beginPath(); g.ellipse(mx + hw + 70, CY + 10, 92, 150, 0, 0, 7); g.stroke();
  g.lineWidth = 26; g.strokeStyle = '#19B5AE'; g.beginPath(); g.ellipse(mx + hw + 70, CY + 10, 92, 150, 0, 0, 7); g.stroke();
  g.fillStyle = lin(g, mx - hw, 0, mx + hw, 0, [[0, '#0E8C86'], [0.25, '#2FD0C8'], [0.6, '#19B5AE'], [1, '#0A6A66']]); rr(g, mx - hw, top, 2 * hw, bot - top, 40); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.7)'; rr(g, mx - hw + 52, top + 70, 34, bot - top - 140, 17); g.fill();
  // the water: glass-flat, a mirror, NOT a single bubble (a soft ripple of light only)
  g.fillStyle = INK; g.beginPath(); g.ellipse(mx, top + 8, hw + 4, 74, 0, 0, 7); g.fill(); g.fillStyle = '#E8F7FF'; g.beginPath(); g.ellipse(mx, top + 10, hw - 14, 60, 0, 0, 7); g.fill();
  g.fillStyle = lin(g, 0, top - 50, 0, top + 70, [[0, '#BFE8FF'], [1, '#7CC8F0']]); g.beginPath(); g.ellipse(mx, top + 18, hw - 30, 48, 0, 0, 7); g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 6; g.beginPath(); g.ellipse(mx - 40 + 20 * sin(u * 2), top + 12, 120, 16, 0, PI * 1.1, PI * 1.9); g.stroke();
  // the thermometer dipped in: the red climbs past the BOILING line and keeps going
  const tx = mx + 120, ty0 = top - 520, ty1 = top + 140, bulbY = ty1 + 40, lineY = lerp(ty0, ty1, 0.42), redTop = lerp(ty1, ty0 + 40, 0.15 + 0.85 * T);
  g.save(); g.translate(tx, 0); g.rotate(0.1); g.fillStyle = INK; rr(g, -38, ty0 - 10, 76, ty1 - ty0 + 40, 38); g.fill(); g.beginPath(); g.arc(0, bulbY, 62, 0, 7); g.fill();
  g.fillStyle = '#F8FBFF'; rr(g, -28, ty0, 56, ty1 - ty0 + 30, 28); g.fill(); g.beginPath(); g.arc(0, bulbY, 52, 0, 7); g.fill();
  g.fillStyle = '#E8202C'; g.beginPath(); g.arc(0, bulbY, 40, 0, 7); g.fill(); rr(g, -12, redTop, 24, bulbY - redTop, 12); g.fill();
  g.strokeStyle = '#120e18'; g.lineWidth = 8; g.beginPath(); g.moveTo(-40, lineY); g.lineTo(40, lineY); g.stroke();
  const past = redTop < lineY - 10, pulse = past ? 0.5 + 0.5 * sin(u * 14) : 0; g.restore();
  // the BOILING tag beside the line (fitText; it flashes red once the red is past it)
  const tagX = tx - 470, tagY = lineY - 60, tw = 330, th = 110; g.fillStyle = INK; rr(g, tagX - 8, tagY - 8, tw + 16, th + 16, 26); g.fill();
  g.fillStyle = past ? `rgb(${Math.round(232 + 20 * pulse)},${Math.round(60 - 30 * pulse)},44)` : '#FFF4D8'; rr(g, tagX, tagY, tw, th, 20); g.fill();
  g.fillStyle = past ? '#FFFFFF' : INK; fitText(g, 'BOILING', tagX + tw / 2, tagY + th / 2, tw - 40, th - 30);
  g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(tagX + tw, tagY + th / 2); g.lineTo(tx - 46, lineY); g.stroke();
  // the door screen in front (a dot grid, very light) + heat shimmer
  g.fillStyle = 'rgba(40,10,0,0.10)'; for (let y = 40; y < 1920; y += 44) for (let x = 20 + ((y / 44) % 2) * 22; x < 1080; x += 44) { g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); }
  glow(g, mx, top, 380, 'rgba(255,200,120,0.5)', 0.25 + 0.25 * T); vig(g, 0.45); grain(g, u); }

// ---------------- BOARD 2: the spoonful of cocoa (his nightstand, night) ----------------
export function cocoaBoard(g, u, o = {}) { const tip = ss((u - 0.35) / 0.45), fall = cl((u - 0.55) / 0.6), fizz = ss((u - (o.fizzAt ?? 1.35)) / 0.35), CX = 500, CY = 1180;
  // the bedroom at night: a navy wall, the lamp glow at the left, the window lights far right
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A2A78'], [0.6, '#4A2E8A'], [1, '#1E1A4A']]); g.fillRect(0, 0, 1080, 1920);
  glow(g, 120, 520, 700, 'rgba(255,210,120,0.9)', 0.75); g.fillStyle = '#F2C230'; g.beginPath(); g.moveTo(30, 300); g.lineTo(230, 300); g.lineTo(270, 520); g.lineTo(-10, 520); g.closePath(); g.fill();
  for (let i = 0; i < 30; i++) { g.fillStyle = i % 3 ? '#FFD86A' : '#8AE0FF'; g.globalAlpha = 0.5 + 0.5 * sin(u * 2 + i); g.fillRect(820 + (i * 53) % 240, 180 + (i * 97) % 520, 12, 16); } g.globalAlpha = 1;
  // the nightstand top (wood) + the cocoa tin behind the mug
  g.fillStyle = lin(g, 0, CY + 170, 0, 1920, [[0, '#B0763E'], [1, '#6A3E22']]); g.fillRect(0, CY + 170, 1080, 1920); g.fillStyle = '#C88A50'; g.fillRect(0, CY + 170, 1080, 24);
  g.save(); g.translate(860, CY + 20); g.scale(26, 26); tinDraw(g); g.restore();
  // the mug (from slightly above: we see into it), the water glass-flat until the cocoa lands
  const hw = 340, top = CY - 250; g.fillStyle = INK; rr(g, CX - hw - 14, top - 10, 2 * hw + 28, 470, 50); g.fill();
  g.fillStyle = lin(g, CX - hw, 0, CX + hw, 0, [[0, '#0E8C86'], [0.3, '#2FD0C8'], [1, '#0A6A66']]); rr(g, CX - hw, top, 2 * hw, 450, 40); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.6)'; rr(g, CX - hw + 46, top + 80, 30, 300, 15); g.fill();
  const bulge = fizz * (18 + 10 * sin(u * 30)); g.fillStyle = INK; g.beginPath(); g.ellipse(CX, top, hw + 6, 96, 0, 0, 7); g.fill(); g.fillStyle = '#F4F0E6'; g.beginPath(); g.ellipse(CX, top, hw - 10, 84, 0, 0, 7); g.fill();
  g.fillStyle = lin(g, 0, top - 60, 0, top + 60, [[0, '#BFE8FF'], [1, '#6AB8E8']]); g.beginPath(); g.ellipse(CX, top + 14 - bulge, hw - 36, 64 + bulge * 0.6, 0, 0, 7); g.fill();
  // the cocoa: a brown cloud on the surface, spreading
  const sp = ss((u - 0.95) / 0.4); if (sp > 0) { g.fillStyle = `rgba(122,68,36,${0.9 * sp})`; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(CX - 20 + (rnd(i) - 0.5) * 220 * sp, top + 14 - bulge + (rnd(i + 3) - 0.5) * 50 * sp, 40 + 40 * rnd(i + 1) * sp, 0, 7); g.fill(); } }
  // the BUBBLES: the moment the powder hits, a ring of tiny bubbles flashes up all at once (the trigger)
  if (fizz > 0) { for (let i = 0; i < 46; i++) { const a = rnd(i) * 2 * PI, rr0 = (0.2 + 0.8 * rnd(i + 9)) * (hw - 50), ph = fr(u * 3 + rnd(i + 4)); g.fillStyle = 'rgba(255,255,255,0.95)'; g.globalAlpha = fizz;
      g.beginPath(); g.arc(CX + cos(a) * rr0, top + 14 - bulge + sin(a) * rr0 * 0.22 - ph * 16, 6 + 8 * rnd(i + 2), 0, 7); g.fill(); } g.globalAlpha = 1;
    for (let i = 0; i < 8; i++) { const a = -PI / 2 + (i - 3.5) * 0.3, L = 60 + 120 * fizz; g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 8; g.beginPath(); g.moveTo(CX + cos(a) * 200, top - 40 + sin(a) * 60); g.lineTo(CX + cos(a) * (200 + L), top - 40 + sin(a) * (60 + L)); g.stroke(); } }
  // the spoon: comes in from the upper right, heaped with cocoa, tips over the mug; the powder falls in a stream
  const sx = lerp(1000, CX + 170, ss(u / 0.4)), sy = lerp(420, top - 330, ss(u / 0.4)), ang = lerp(-0.25, 0.9, tip);
  if (fall > 0 && fall < 1) { for (let i = 0; i < 40; i++) { const q = fr(rnd(i) + u * 2.4), x0 = sx - 90 + (rnd(i + 2) - 0.5) * 50, y0 = sy + 40; g.fillStyle = i % 2 ? COCOA : '#5A2E14'; g.globalAlpha = 1 - fall * 0.4;
      g.beginPath(); g.arc(x0 + (rnd(i + 5) - 0.5) * 40 * q, lerp(y0, top + 10, q), 6 + 6 * rnd(i + 1), 0, 7); g.fill(); } g.globalAlpha = 1; }
  g.save(); g.translate(sx, sy); g.rotate(ang); g.scale(1.7, 1.7); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 50; g.beginPath(); g.moveTo(40, 0); g.lineTo(460, -30); g.stroke();
  g.strokeStyle = '#D8DCE4'; g.lineWidth = 30; g.beginPath(); g.moveTo(40, 0); g.lineTo(460, -30); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.ellipse(-40, 0, 120, 74, 0, 0, 7); g.fill(); g.fillStyle = '#E8ECF2'; g.beginPath(); g.ellipse(-40, 0, 104, 60, 0, 0, 7); g.fill();
  const heap = 1 - fall; if (heap > 0) { g.fillStyle = COCOA; g.beginPath(); g.ellipse(-40, -20 * heap, 96, 60 * heap + 10, 0, PI, 2 * PI); g.fill(); g.fillStyle = '#5A2E14'; g.beginPath(); g.ellipse(-40, -6, 96, 26, 0, 0, 7); g.fill(); }
  g.restore();
  glow(g, CX, top, 420, 'rgba(255,220,160,0.5)', 0.3 + 0.4 * fizz); vig(g, 0.5); grain(g, u); }

// ---------------- BOARD 3: the ceiling (looking straight up) ----------------
export function ceilingBoard(g, u, o = {}) { const hit = !!o.hit, dry = !!o.dry, CX = 560, CY = 880, k = hit ? ss((u - 0.18) / 0.22) : 1;
  // the ceiling: warm white plaster, a round light fixture, the crown molding + the wall tops at the frame edges (a room seen from below)
  g.fillStyle = dry ? lin(g, 0, 0, 1080, 1920, [[0, '#FFF2D8'], [1, '#F2D8B0']]) : lin(g, 0, 0, 1080, 1920, [[0, '#C8C0F0'], [1, '#9A8AD8']]); g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = dry ? '#7AB8F0' : '#4A3AA8'; g.beginPath(); g.moveTo(0, 0); g.lineTo(150, 170); g.lineTo(150, 1750); g.lineTo(0, 1920); g.closePath(); g.fill(); g.beginPath(); g.moveTo(1080, 0); g.lineTo(930, 170); g.lineTo(930, 1750); g.lineTo(1080, 1920); g.closePath(); g.fill();
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 18; g.strokeRect(150, 170, 780, 1580);
  const lx = 540, ly = 1450; g.fillStyle = INK; g.beginPath(); g.arc(lx, ly, 130, 0, 7); g.fill(); g.fillStyle = dry ? '#FFF8E0' : '#FFE9A8'; g.beginPath(); g.arc(lx, ly, 116, 0, 7); g.fill(); glow(g, lx, ly, 320, 'rgba(255,240,190,0.8)', dry ? 0.35 : 0.7);
  if (dry) glow(g, 900, 300, 700, 'rgba(255,220,150,0.7)', 0.5);   // morning sun on the ceiling
  // the splat: an irregular brown star + spray rays, drip trails hanging down
  const S = (dry ? 1 : 0.4 + 0.6 * k) * 1.0; if (S > 0.01) { g.fillStyle = dry ? '#8A5530' : COCOA; g.beginPath(); for (let i = 0; i <= 28; i++) { const a = i / 28 * 2 * PI, r = (170 + 90 * rnd(i) + (i % 3 === 0 ? 120 : 0)) * S; const x = CX + cos(a) * r, y = CY + sin(a) * r * 0.9; if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.closePath(); g.fill();
    g.fillStyle = dry ? '#6A3E22' : '#5A2E14'; g.beginPath(); g.ellipse(CX + 10, CY + 10, 120 * S, 100 * S, 0.3, 0, 7); g.fill();
    for (let i = 0; i < 22; i++) { const a = rnd(i + 30) * 2 * PI, d = (300 + 260 * rnd(i + 31)) * S; g.fillStyle = dry ? '#8A5530' : COCOA_L; g.beginPath(); g.arc(CX + cos(a) * d, CY + sin(a) * d * 0.9, (10 + 16 * rnd(i + 32)) * S, 0, 7); g.fill(); }
    for (let i = 0; i < 6; i++) { const x = CX - 160 + i * 64, L = (60 + 80 * rnd(i + 40)) * (dry ? 1 : ss((u - 0.45) / 0.8)); g.strokeStyle = dry ? '#7A4828' : COCOA; g.lineCap = 'round'; g.lineWidth = 20; g.beginPath(); g.moveTo(x, CY + 120); g.lineTo(x, CY + 120 + L); g.stroke(); }
    if (dry) { for (let j = 0; j < 4; j++) { const x = CX - 150 + j * 96, d = fr(u * 1.25 + j * 0.27), grow = ss(d / 0.35), fall = cl((d - 0.35) / 0.65), y0 = CY + 170 + 40 * rnd(j + 70);
        g.fillStyle = '#7A4828'; g.strokeStyle = '#7A4828'; g.lineCap = 'round'; g.lineWidth = 22; g.beginPath(); g.moveTo(x, y0 - 40); g.lineTo(x, y0 + 60 * grow); g.stroke();   // a drip swelling on the spot
        g.beginPath(); g.ellipse(x, y0 + 60 * grow + 18 * grow, 20 * grow + 6, 26 * grow + 6, 0, 0, 7); g.fill();
        if (fall > 0) { const yy = y0 + 90 + fall * fall * 1300; g.beginPath(); g.ellipse(x, yy, 18, 28, 0, 0, 7); g.fill(); } } } }
  // the column coming up at the viewer and slamming (hit): a huge brown disc rushing in from the centre + foam ring, then a flash
  if (hit) { const c = ss(u / 0.2) * (1 - ss((u - 0.2) / 0.25)); if (c > 0.01) { g.fillStyle = COCOA_L; g.globalAlpha = c; g.beginPath(); g.arc(CX, CY, 520 * c + 60, 0, 7); g.fill(); g.fillStyle = FOAM; g.beginPath(); g.arc(CX, CY, 300 * c + 30, 0, 7); g.fill(); g.globalAlpha = 1; }
    const fl = max(0, 1 - abs(u - 0.22) / 0.12); if (fl > 0) { g.fillStyle = `rgba(255,255,255,${0.5 * fl})`; g.fillRect(0, 0, 1080, 1920); }
    for (let i = 0; i < 30; i++) { const ph = cl((u - 0.2) / 0.9), a = rnd(i + 60) * 2 * PI, d = 200 + 900 * ph * (0.5 + rnd(i + 61)); if (ph <= 0) break; g.fillStyle = COCOA_L; g.globalAlpha = 1 - ph; g.beginPath(); g.arc(CX + cos(a) * d, CY + sin(a) * d, 14 + 10 * rnd(i), 0, 7); g.fill(); } g.globalAlpha = 1; }
  vig(g, dry ? 0.3 : 0.45); grain(g, u); }
