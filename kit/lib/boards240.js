// kit/lib/boards240.js (W2o, 2026-12-18): s240 "What If You Picked Your Nose Too Much" boards + props. Every label through fitText. Blood stays light + cartoon (thin red drips, pink tissues).
//   winterBoard {}              a frosty window: snow falls on a winter street outside; on the sill a humidity dial's needle sinks into the red DRY zone
//   noseBoard {mode, tearAt, touchAt}   a cutaway of his nose (side view): 'scrape' = a fingernail scrapes the web of tiny vessels at the front, one tears + drips;
//                                       'seal' = a thin silver stick with a glowing tip touches the torn vessel: a tiny spark + puff, the drip stops, the spot seals
//   tissueBoard {}              tissue after tissue: a fresh tissue goes red, drops into the trash can, the can fills up
//   drip / redTissue / gauzePlug / worksheet / picDay / flash    props drawn on plates (plate px)
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs, hypot } = Math;
export const RED = '#E8323C', SKIN240 = '#F6D3BC';
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

// ---------- props on plates ----------
// a thin cartoon drip from a nostril at (x, y): length k (0..1) * L, a round drop at the end (light: no pools)
export function drip(g, x, y, L, s, k) { if (k <= 0) return; const l = L * cl(k), wob = 1.5 * s * sin(k * 9);
  g.save(); g.lineCap = 'round'; g.strokeStyle = RED; g.lineWidth = 4.5 * s; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + wob, y + l * 0.5, x + 0.5 * wob, y + l); g.stroke();
  g.fillStyle = RED; g.beginPath(); g.arc(x + 0.5 * wob, y + l + 2 * s, 4.2 * s, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.arc(x - 1.2 * s + 0.5 * wob, y + l, 1.3 * s, 0, 7); g.fill(); g.restore(); }
// a crumpled tissue (soft white lump) with a red stain of size k at (x, y), scale s (px per 1 = a tissue ~44 px wide at s 1)
export function redTissue(g, x, y, s, k, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.fillStyle = '#FFFFFF'; g.strokeStyle = 'rgba(40,40,70,0.55)'; g.lineWidth = 2; g.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2, r = 22 + 4 * sin(i * 2.7); g.lineTo(cos(a) * r, sin(a) * r * 0.8); } g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(150,160,190,0.5)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-10, -6); g.lineTo(2, 2); g.moveTo(6, -10); g.lineTo(10, 6); g.stroke();
  if (k > 0) { g.fillStyle = 'rgba(232,50,60,0.85)'; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, r = (6 + 12 * k) * (1 + 0.18 * sin(i * 3.1)); g.lineTo(3 + cos(a) * r, 2 + sin(a) * r * 0.8); } g.closePath(); g.fill(); }
  g.restore(); }
// a white gauze plug sticking out of a nostril at (x, y) toward side d, scale s
export function gauzePlug(g, x, y, d, s) { g.save(); g.translate(x, y); g.scale(d * s, s); g.fillStyle = '#FFFFFF'; g.strokeStyle = 'rgba(120,120,150,0.8)'; g.lineWidth = 1.2;   // run 3: a soft cotton plug + a short tail (no lines: run 2 read as teeth / a snout)
  g.beginPath(); g.ellipse(2, 0, 5.5, 4, 0.2, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(3, 3); g.quadraticCurveTo(6, 8, 4, 12); g.lineTo(1, 11.5); g.quadraticCurveTo(2.5, 7, 0, 3.5); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = 'rgba(232,50,60,0.35)'; g.beginPath(); g.arc(0, 0.5, 1.8, 0, 7); g.fill(); g.restore(); }
// a math worksheet lying on a desk top: centre x, desk-top y, width W (px); n red drops landed (0..n)
export function worksheet(g, x, y, W, nDrops, t) { const H = W * 0.36; g.save(); g.translate(x, y);
  g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(-W / 2 + 0.08 * W, -H); g.lineTo(W / 2 - 0.02 * W, -H); g.lineTo(W / 2, 0); g.lineTo(-W / 2, 0); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = '#7FA8E8'; g.lineWidth = 2; for (let i = 1; i < 5; i++) { const yy = -H + i * H / 5; g.beginPath(); g.moveTo(-W / 2 + 0.07 * W + 0.02 * W * i / 5, yy); g.lineTo(W / 2 - 0.03 * W, yy); g.stroke(); }
  g.fillStyle = '#2A3A7A'; const eqs = ['2x + 5 = 17', 'x = 6']; eqs.forEach((e, i) => fitText(g, e, -0.12 * W, -H + (i + 0.9) * H / 5 * 1.6, 0.42 * W, 0.16 * H, { font: '700 {px}px Arial', col: '#2A3A7A' }));
  const D = [[0.18, -0.55], [0.26, -0.32], [0.1, -0.7], [0.3, -0.62], [0.05, -0.4]];
  for (let i = 0; i < min(nDrops, D.length); i++) { const k = cl(nDrops - i), [dx, dy] = D[i]; g.fillStyle = RED; g.beginPath(); g.ellipse(dx * W, dy * H, (0.018 + 0.012 * k) * W, (0.012 + 0.008 * k) * W, 0.2, 0, 7); g.fill(); }
  g.restore(); }
// a falling drop between (x, y0) and (x, y1), u = 0..1
export function fallDrop(g, x, y0, y1, s, u) { if (u <= 0 || u >= 1) return; const y = lerp(y0, y1, u * u); g.fillStyle = RED; g.beginPath(); g.moveTo(x, y - 7 * s); g.quadraticCurveTo(x + 4 * s, y, x, y + 4 * s); g.quadraticCurveTo(x - 4 * s, y, x, y - 7 * s); g.fill(); }
// PICTURE DAY: the school-photo backdrop painted over the whole plate behind him (mottled blue, the light falloff), a gym floor, a posing stool under his hips,
// an umbrella light at the side and a PICTURE DAY banner. (hx, hy) = his head, r = his head radius, seatY = his hip line (plate px)
export function picDay(g, hx, hy, r, seatY, t) { g.save();
  g.fillStyle = rad(g, hx, hy + r, 0, 9 * r, [[0, '#7FB2F2'], [0.45, '#4A7FD8'], [1, '#22408A']]); g.fillRect(hx - 40 * r, hy - 40 * r, 80 * r, 80 * r);
  for (let i = 0; i < 40; i++) { const a = rnd(i) * 7, d = 1.5 * r + rnd(i + 40) * 8 * r; g.fillStyle = `rgba(${rnd(i + 3) > 0.5 ? '200,230,255' : '20,40,110'},0.12)`; g.beginPath(); g.arc(hx + cos(a) * d, hy + r + sin(a) * d, (0.8 + rnd(i + 9) * 1.6) * r, 0, 7); g.fill(); }
  const fy = seatY + 2.9 * r; g.fillStyle = lin(g, 0, fy, 0, fy + 6 * r, [[0, '#D9A25E'], [1, '#B07A3A']]); g.fillRect(hx - 40 * r, fy, 80 * r, 40 * r);
  g.strokeStyle = 'rgba(120,70,30,0.35)'; g.lineWidth = 0.05 * r; for (let i = -20; i < 20; i++) { g.beginPath(); g.moveTo(hx + i * 1.2 * r, fy); g.lineTo(hx + i * 2.4 * r, fy + 8 * r); g.stroke(); }
  g.fillStyle = 'rgba(30,30,60,0.25)'; g.beginPath(); g.ellipse(hx, fy + 0.2 * r, 1.6 * r, 0.25 * r, 0, 0, 7); g.fill();
  // the stool: a black round seat at the hip line, chrome legs to the floor + a foot ring
  g.strokeStyle = '#C8CCD8'; g.lineWidth = 0.12 * r; for (const dx of [-0.9, -0.3, 0.3, 0.9]) { g.beginPath(); g.moveTo(hx + dx * 0.7 * r, seatY + 0.2 * r); g.lineTo(hx + dx * 1.25 * r, fy + 0.1 * r); g.stroke(); }
  g.beginPath(); g.ellipse(hx, seatY + 1.6 * r, 1.05 * r, 0.18 * r, 0, 0, 7); g.stroke();
  g.fillStyle = '#22242E'; g.beginPath(); g.ellipse(hx, seatY + 0.12 * r, 1.25 * r, 0.3 * r, 0, 0, 7); g.fill();
  // the umbrella light at the left, the banner at the top
  const ux = hx - 4.6 * r, uy = hy - 2.6 * r; g.strokeStyle = '#2A2A33'; g.lineWidth = 0.1 * r; g.beginPath(); g.moveTo(ux, uy); g.lineTo(ux + 0.2 * r, fy); g.stroke();
  g.fillStyle = '#F4F4FA'; g.beginPath(); g.moveTo(ux - 1.6 * r, uy - 0.6 * r); g.quadraticCurveTo(ux, uy - 2.2 * r, ux + 1.6 * r, uy - 0.6 * r); g.lineTo(ux, uy + 0.2 * r); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 0.06 * r; g.stroke();
  glow(g, ux, uy - 0.5 * r, 2.6 * r, 'rgba(255,255,230,0.9)', 0.5 + 0.08 * sin(t * 3));
  const bx = hx, by = hy - 3.1 * r, bw = 6.4 * r, bh = 1.25 * r; g.fillStyle = '#FFD23A'; rr(g, bx - bw / 2, by - bh / 2, bw, bh, 0.2 * r); g.fill(); g.strokeStyle = INK; g.lineWidth = 0.08 * r; g.stroke();
  g.fillStyle = '#C2204A'; fitText(g, 'PICTURE DAY', bx, by, bw * 0.92, bh * 0.8);
  g.restore(); }
// the camera flash: a white bloom over the whole frame at (x, y), k = 0..1
export function flash(g, x, y, R, k) { if (k <= 0) return; glow(g, x, y, R, 'rgba(255,255,255,1)', 0.85 * k); g.save(); g.globalAlpha = 0.35 * k; g.fillStyle = '#FFFFFF'; g.fillRect(x - 3 * R, y - 3 * R, 6 * R, 6 * R); g.restore(); }

// ---------- boards ----------
export function winterBoard(g, u, o = {}) { const push = 1 + 0.06 * ss(u / 2.2), dry = ss((u - 0.5) / 1.1);
  g.save(); g.translate(540, 960); g.scale(push, push); g.translate(-540, -960);
  g.fillStyle = '#E9D2B0'; g.fillRect(-100, -100, 1300, 2200);   // the warm wall
  // outside through the window: a winter street, snow roofs, falling snow
  const W0 = [120, 160, 960, 960]; g.save(); rr(g, W0[0], W0[1], W0[2] - W0[0], W0[3] - W0[1], 20); g.clip();
  g.fillStyle = lin(g, 0, W0[1], 0, W0[3], [[0, '#8EC5F2'], [1, '#DCEEFF']]); g.fillRect(W0[0], W0[1], 840, 920);
  for (let i = 0; i < 4; i++) { const x = 140 + i * 230, h = 260 + 60 * rnd(i); g.fillStyle = ['#D85A4A', '#4A7FD8', '#F2B233', '#5AB87A'][i]; g.fillRect(x, 960 - h, 180, h); g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(x - 20, 960 - h); g.lineTo(x + 90, 960 - h - 110); g.lineTo(x + 200, 960 - h); g.closePath(); g.fill();
    g.fillStyle = '#FFE58A'; g.fillRect(x + 60, 960 - h + 60, 50, 50); }
  g.fillStyle = '#FFFFFF'; g.fillRect(W0[0], 880, 840, 100);
  for (let i = 0; i < 70; i++) { const x = W0[0] + fr(rnd(i) + u * 0.04 * (1 + rnd(i + 7))) * 840 + 20 * sin(u * 2 + i), y = W0[1] + fr(rnd(i + 50) + u * 0.22 * (0.6 + rnd(i + 3))) * 920, r = 4 + 7 * rnd(i + 11); g.fillStyle = 'rgba(255,255,255,0.95)'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  // frost creeping in from the corners
  for (const [cx, cy] of [[W0[0], W0[1]], [W0[2], W0[1]], [W0[0], W0[3]], [W0[2], W0[3]]]) { g.fillStyle = rad(g, cx, cy, 0, 260, [[0, 'rgba(255,255,255,0.85)'], [1, 'rgba(255,255,255,0)']]); g.fillRect(cx - 300, cy - 300, 600, 600); }
  g.restore();
  g.lineWidth = 26; g.strokeStyle = '#FFFFFF'; rr(g, W0[0], W0[1], W0[2] - W0[0], W0[3] - W0[1], 20); g.stroke(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.lineWidth = 18; g.strokeStyle = '#FFFFFF'; g.beginPath(); g.moveTo(540, W0[1]); g.lineTo(540, W0[3]); g.moveTo(W0[0], 560); g.lineTo(W0[2], 560); g.stroke();
  g.fillStyle = '#B07A4A'; g.fillRect(60, 970, 960, 70); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(60, 970, 960, 70);   // the sill
  // the humidity dial on the sill: the needle sinks from comfy (green) into DRY (red)
  const DX = 540, DY = 1300, R = 230; g.fillStyle = '#2A2E44'; rr(g, DX - R - 40, DY - R - 40, 2 * R + 80, 2 * R + 140, 50); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#F8F6EE'; g.beginPath(); g.arc(DX, DY, R, 0, 7); g.fill(); g.stroke();
  const arc = (a0, a1, col) => { g.strokeStyle = col; g.lineWidth = 46; g.beginPath(); g.arc(DX, DY, R - 50, a0, a1); g.stroke(); };
  arc(PI * 0.8, PI * 1.25, '#E8323C'); arc(PI * 1.25, PI * 1.75, '#5AC85A'); arc(PI * 1.75, PI * 2.2, '#3F8FE0');
  g.fillStyle = '#E8323C'; fitText(g, 'DRY', DX - 105, DY + 120, 160, 90, { col: '#E8323C' }); g.fillStyle = '#2F7FD8'; fitText(g, 'WET', DX + 105, DY + 120, 160, 90, { col: '#2F7FD8' });
  const na = lerp(PI * 1.5, PI * 0.95, dry) + 0.04 * sin(u * 9) * dry; g.strokeStyle = INK; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(DX, DY); g.lineTo(DX + cos(na) * (R - 40), DY + sin(na) * (R - 40)); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(DX, DY, 26, 0, 7); g.fill();
  if (dry > 0.6) glow(g, DX - 130, DY - 100, 200, 'rgba(255,60,60,0.8)', 0.35 * (dry - 0.6) / 0.4 * (0.7 + 0.3 * sin(u * 10)));
  g.restore(); vig(g, 0.35, 520, 1250); grain(g, u); }

// the nose cutaway (shared by 'scrape' and 'seal'): a big side-view nose (facing right), the front inside opened up with a web of tiny vessels
function noseCut(g, u, torn, sealed) { g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#FFE1CC'], [1, '#F2B89A']]); g.fillRect(-100, -100, 1300, 2200);
  g.fillStyle = SKIN240; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.moveTo(-100, 300); g.quadraticCurveTo(420, 340, 640, 900); g.quadraticCurveTo(900, 1300, 860, 1420); g.quadraticCurveTo(820, 1520, 640, 1500);
  g.quadraticCurveTo(560, 1600, 420, 1560); g.quadraticCurveTo(300, 1700, -100, 1700); g.closePath(); g.fill(); g.stroke();
  // the opened window into the front of the nose (the inside lining)
  const CX = 560, CY = 1270; g.save(); g.beginPath(); g.ellipse(CX, CY, 260, 200, -0.3, 0, 7); g.fillStyle = '#F7A7B0'; g.fill(); g.clip();
  g.fillStyle = rad(g, CX - 60, CY - 40, 0, 300, [[0, '#FFC4CC'], [1, '#E07A8A']]); g.fillRect(CX - 300, CY - 260, 600, 520);
  const V = [[[300, 1180], [430, 1220], [520, 1200], [640, 1260], [780, 1240]], [[340, 1330], [470, 1300], [560, 1350], [700, 1320]], [[430, 1110], [500, 1220], [560, 1350], [600, 1450]], [[620, 1120], [640, 1260], [700, 1400]]];
  g.lineCap = 'round'; for (const L of V) { g.strokeStyle = '#C4203A'; g.lineWidth = 11; g.beginPath(); L.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.stroke(); g.strokeStyle = 'rgba(255,140,150,0.8)'; g.lineWidth = 3; g.stroke(); }
  for (let i = 0; i < 10; i++) { const x = 380 + rnd(i) * 360, y = 1150 + rnd(i + 20) * 260; g.strokeStyle = '#D23A50'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 40 * cos(i), y + 30 * sin(i * 2)); g.stroke(); }
  if (torn > 0) { const T = [560, 1290]; g.fillStyle = '#FFE0E4'; g.beginPath(); g.ellipse(T[0], T[1], 26 * torn, 12 * torn, 0.5, 0, 7); g.fill();
    if (!sealed || sealed < 1) for (let i = 0; i < 3; i++) { const k = fr(u * 0.9 + i / 3) * (1 - (sealed || 0)); g.fillStyle = RED; g.beginPath(); g.arc(T[0] + 10 - 6 * i, T[1] + 20 + 160 * k, 12 * torn * (1 - 0.4 * k), 0, 7); g.fill(); } }
  if (sealed > 0) { g.fillStyle = `rgba(120,40,40,${0.75 * sealed})`; g.beginPath(); g.ellipse(560, 1290, 30, 16, 0.5, 0, 7); g.fill(); }
  g.restore(); g.lineWidth = 9; g.strokeStyle = INK; g.beginPath(); g.ellipse(CX, CY, 260, 200, -0.3, 0, 7); g.stroke();
  g.lineWidth = 5; g.strokeStyle = 'rgba(255,255,255,0.8)'; g.setLineDash([18, 14]); g.beginPath(); g.ellipse(CX, CY, 285, 225, -0.3, 0, 7); g.stroke(); g.setLineDash([]); }
export function noseBoard(g, u, o = {}) { const seal = o.mode === 'seal', TA = o.tearAt ?? 1.1, CA = o.touchAt ?? 1.0, push = 1 + 0.06 * ss(u / 2.3);
  g.save(); g.translate(540, 960); g.scale(push, push); g.translate(-540, -960);
  if (!seal) { const torn = ss((u - TA) / 0.2); noseCut(g, u, torn, 0);
    // the finger comes in from below-left, the nail scrapes back and forth across the vessels
    const sc = sin(u * 9) * ss(u / 0.4), fx = lerp(150, 500, ss(u / 0.45)) + 60 * sc, fy = lerp(1900, 1380, ss(u / 0.45)) - 20 * sc;
    g.save(); g.translate(fx, fy); g.rotate(-0.95); g.fillStyle = SKIN240; g.strokeStyle = INK; g.lineWidth = 8; rr(g, -70, -40, 600, 130, 64); g.fill(); g.stroke();
    g.fillStyle = '#FFF2EE'; rr(g, -60, -30, 120, 70, 30); g.fill(); g.lineWidth = 5; g.stroke(); g.strokeStyle = 'rgba(150,90,80,0.5)'; g.lineWidth = 4; for (const x of [200, 230]) { g.beginPath(); g.moveTo(x, -30); g.lineTo(x + 10, 80); g.stroke(); } g.restore();
    if (torn > 0.2) { const B = 1 - ss((u - TA - 0.1) / 0.5); glow(g, 560, 1290, 200, 'rgba(255,60,80,0.9)', 0.6 * B); }
  } else { const tc = ss((u - CA) / 0.15), sealed = ss((u - CA - 0.2) / 0.5); noseCut(g, u, 1, sealed);
    // the thin silver stick with a glowing tip comes in from the lower right
    const sx = lerp(1100, 600, ss(u / CA)), sy = lerp(1800, 1330, ss(u / CA));
    g.save(); g.translate(sx, sy); g.rotate(-2.3); g.fillStyle = '#C8CCD8'; g.strokeStyle = INK; g.lineWidth = 6; rr(g, 0, -12, 900, 24, 12); g.fill(); g.stroke(); g.fillStyle = '#5A5E70'; rr(g, 380, -26, 520, 52, 22); g.fill(); g.stroke();
    g.fillStyle = tc > 0 ? '#FFE070' : '#E8EAF2'; g.beginPath(); g.arc(0, 0, 16, 0, 7); g.fill(); g.stroke(); g.restore();
    if (tc > 0) { const f = max(0, 1 - (u - CA) / 0.6); glow(g, sx, sy, 160, 'rgba(255,230,120,1)', 0.9 * f); for (let i = 0; i < 8; i++) { const a = i / 8 * 7 + u * 3, d = 40 + 120 * (1 - f); g.strokeStyle = `rgba(255,220,90,${f})`; g.lineWidth = 6; g.beginPath(); g.moveTo(sx + cos(a) * d * 0.5, sy + sin(a) * d * 0.5); g.lineTo(sx + cos(a) * d, sy + sin(a) * d); g.stroke(); }
      const pk = ss((u - CA) / 0.4); for (let i = 0; i < 3; i++) { g.fillStyle = `rgba(240,240,250,${0.55 * (1 - pk)})`; g.beginPath(); g.arc(sx + 30 - i * 30, sy - 60 - 160 * pk - 40 * i, 30 + 40 * pk, 0, 7); g.fill(); } }
  }
  g.restore(); vig(g, 0.35, 520, 1250); grain(g, u); }

export function tissueBoard(g, u, o = {}) { const push = 1 + 0.05 * ss(u / 2.1);
  g.save(); g.translate(540, 960); g.scale(push, push); g.translate(-540, -960);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#8FD8E8'], [1, '#4AA8C8']]); g.fillRect(-100, -100, 1300, 2200);   // the bathroom tiles
  g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 4; for (let i = -1; i < 12; i++) { g.beginPath(); g.moveTo(i * 120, -100); g.lineTo(i * 120, 2100); g.stroke(); g.beginPath(); g.moveTo(-100, i * 180); g.lineTo(1200, i * 180); g.stroke(); }
  // the trash can (front) filling up with red tissues
  const per = 0.62, n = u / per, CX = 540, top = 1300, bot = 1820; g.fillStyle = '#7A5AC8'; g.strokeStyle = INK; g.lineWidth = 9;
  g.beginPath(); g.moveTo(CX - 300, top); g.lineTo(CX + 300, top); g.lineTo(CX + 240, bot); g.lineTo(CX - 240, bot); g.closePath(); g.fill(); g.stroke();
  const fill = min(5 + 4 * n, 18); for (let i = 0; i < fill; i++) redTissue(g, CX - 230 + (i * 97) % 460, top - 10 - 18 * Math.floor(i / 5) + 14 * sin(i), 2.4, 0.7 + 0.3 * rnd(i), i);
  g.lineWidth = 9; g.beginPath(); g.ellipse(CX, top, 300, 40, 0, PI, 0, true); g.stroke();
  // the current tissue: held up (red stain growing), then it drops into the can
  const k = fr(n), j = Math.floor(n), st = ss(k / 0.55), dr = ss((k - 0.6) / 0.35);
  const tx = CX + 80 * sin(j * 2.1), ty = lerp(720, top - 60, dr * dr); redTissue(g, tx, ty, lerp(6.5, 2.4, dr), st, 0.3 * sin(j) + dr);
  if (st > 0.3 && dr < 0.1) for (let i = 0; i < 2; i++) fallDrop(g, tx - 20 + 40 * i, ty + 90, ty + 420, 3, fr(u * 1.6 + i * 0.5));
  g.restore(); vig(g, 0.35, 520, 1250); grain(g, u); }
