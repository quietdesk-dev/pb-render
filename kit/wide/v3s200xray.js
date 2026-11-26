// kit/wide/v3s200xray.js (s200 v2, 2026-11-26): ONE living X-ray / cutaway of the REAL tub in the yard plate (creator: graphics "inside the story",
// "more alive, more professional"). Drawn in plate-world px over a yard plate; every point comes from the plate camera (pj = (p3) => X.proj(ang, p3)).
//   xray(g, pj, t, o): o.k reveal 0..1 (a scan line sweeps across the tub), o.fireX 0 = the fire under the tub .. 1 = in the side stove box,
//   o.heat 'under' | 'oneEnd' | 'mix', o.flowK (heat chevrons through the stove pipes), o.pump (the pump loop flowing), o.jets (0..1 air + bubble streams),
//   o.jetAt [x, y, z] (the nozzle the bubbles aim at = her upper back), o.ice (frost at the cold end 0..1)
import * as G from './v3s200gfx.js';
const { sin, cos, max, min, PI, hypot } = Math;
const TUB = { x: 0, z: -1.6, r: 0.78, base: 0.3, h: 0.95, water: 1.05 }, RIM = TUB.base + TUB.h;
const cl = (x) => max(0, min(1, x)), ss = (x) => { const u = cl(x); return u * u * (3 - 2 * u); }, lerp = (a, b, k) => a + (b - a) * k;
const ring = (pj, r, y, n = 40, cx = TUB.x, cz = TUB.z) => { const P = []; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; P.push(pj([cx + r * sin(a), y, cz + r * cos(a)])); } return P; };
function hull(P) { const p = P.map((q) => [q[0], q[1]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of p.reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1)); }
const path = (g, P) => { g.beginPath(); P.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.closePath(); };
const bbox = (P) => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y] of P) { x0 = min(x0, x); x1 = max(x1, x); y0 = min(y0, y); y1 = max(y1, y); } return [x0, y0, x1, y1]; };
export const tubBox = (pj) => bbox([...ring(pj, TUB.r + 0.05, RIM, 24), ...ring(pj, TUB.r + 0.08, 0, 24)]);
const STOVE = [TUB.x + TUB.r + 0.42, TUB.base + 0.34, TUB.z + 0.34];
const PUMP = [TUB.x - TUB.r - 0.95, 1.07, TUB.z + 0.35];
// a polyline flow: dashes sliding along it (speed in px/s), arrow chevrons
function flow(g, P, t, col, w, sp = 220, gap = 46) { let L = 0; const seg = []; for (let i = 1; i < P.length; i++) { const d = hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); seg.push([P[i - 1], P[i], L, d]); L += d; }
  g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgba(18,14,24,0.55)'; g.lineWidth = w + 10; path(g, P); g.beginPath(); P.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.stroke();
  g.strokeStyle = 'rgba(160,240,255,0.35)'; g.lineWidth = w + 4; g.stroke();
  const at = (s) => { for (const [a, b, l0, d] of seg) if (s <= l0 + d) { const u = (s - l0) / d; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), Math.atan2(b[1] - a[1], b[0] - a[0])]; } return null; };
  for (let s = (t * sp) % gap; s < L; s += gap) { const q = at(s); if (!q) continue; g.save(); g.translate(q[0], q[1]); g.rotate(q[2]); g.fillStyle = col; g.beginPath(); g.moveTo(w * 0.9, 0); g.lineTo(-w * 0.5, -w * 0.7); g.lineTo(-w * 0.2, 0); g.lineTo(-w * 0.5, w * 0.7); g.closePath(); g.fill(); g.restore(); }
  g.restore(); }
export function xray(g, pj, t, o = {}) {
  const k = o.k ?? 1; if (k <= 0.001) return;
  // o.face (the camera's angle round the tub) = FRONT mode: only the camera half below the water line is cut open, so a person sitting in the
  // tub (above the water, at the back) is never painted over; else the whole tub shell
  const front = (P, f) => P.filter((q, i) => { const a = i / P.length * 2 * PI; return cos(a - f) > -0.05; });
  const F = o.face, wTop = ring(pj, TUB.r * 0.96, TUB.water), wBot = ring(pj, TUB.r * 0.96, TUB.base + 0.05);
  const shell = F == null ? hull([...ring(pj, TUB.r + 0.04, RIM), ...ring(pj, TUB.r + 0.07, 0)]) : hull([...front(ring(pj, TUB.r + 0.04, TUB.water + 0.02), F), ...ring(pj, TUB.r + 0.07, 0)]);
  const fx = o.fireX ?? 0;
  const [x0, y0, x1, y1] = bbox(shell), W = x1 - x0, sx = x0 - 40 + (W + 80) * k;   // the scan edge
  const water = F == null ? hull([...wTop, ...wBot]) : hull([...front(wTop, F), ...wBot]), [wx0, wy0, wx1, wy1] = bbox(water);
  if (o.shell !== false) {
  g.save(); g.beginPath(); g.rect(-1e4, -1e4, sx + 1e4, 3e4); g.clip(); path(g, shell); g.clip();
  // the see-through shell: deep x-ray glass + a faint grid
  g.fillStyle = o.heat === 'cool' ? 'rgba(6,26,44,0.5)' : 'rgba(6,26,44,0.86)'; g.fillRect(x0 - 10, y0 - 10, W + 20, y1 - y0 + 20);
  g.strokeStyle = 'rgba(120,220,255,0.12)'; g.lineWidth = 2; for (let x = x0 - (x0 % 40); x < x1; x += 40) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke(); } for (let y = y0 - (y0 % 40); y < y1; y += 40) { g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); }
  // the water volume: heat colours (hot = orange/red, cold = blue)
  const heat = o.heat || 'under', gr = heat === 'oneEnd' ? g.createLinearGradient(wx1, 0, wx0, 0) : g.createLinearGradient(0, wy1, 0, wy0);
  if (heat === 'oneEnd') { gr.addColorStop(0, 'rgba(255,90,40,0.9)'); gr.addColorStop(0.35, 'rgba(255,170,60,0.75)'); gr.addColorStop(0.65, 'rgba(80,170,255,0.7)'); gr.addColorStop(1, 'rgba(60,120,255,0.85)'); }
  else if (heat === 'mix') { const p = 0.5 + 0.5 * sin(t * 2); gr.addColorStop(0, `rgba(255,${150 + 20 * p},70,0.8)`); gr.addColorStop(1, 'rgba(255,190,110,0.7)'); }
  else if (heat === 'cool') { gr.addColorStop(0, 'rgba(30,120,190,0.38)'); gr.addColorStop(1, 'rgba(80,190,240,0.3)'); }
  else { gr.addColorStop(0, 'rgba(255,80,30,0.95)'); gr.addColorStop(0.5, 'rgba(255,150,60,0.75)'); gr.addColorStop(1, 'rgba(110,190,255,0.7)'); }
  g.fillStyle = gr; path(g, water); g.fill();
  // the surface line (wavy) + rising heat shimmer
  g.strokeStyle = 'rgba(220,250,255,0.9)'; g.lineWidth = 5; g.beginPath(); wTop.forEach((q, i) => { const y = q[1] + 4 * sin(t * 5 + i * 0.7); i ? g.lineTo(q[0], y) : g.moveTo(q[0], y); }); g.closePath(); g.stroke();
  // circulation particles (mix / jets): little arrows going round the water
  if (heat === 'mix' || o.jets) { for (let i = 0; i < 26; i++) { const a = i / 26 * 2 * PI + t * 1.6, yy = lerp(TUB.base + 0.12, TUB.water - 0.08, 0.5 + 0.42 * sin(a * 2 + i)), p = pj([TUB.x + TUB.r * 0.7 * sin(a), yy, TUB.z + TUB.r * 0.7 * cos(a)]);
      g.fillStyle = 'rgba(255,240,200,0.8)'; g.beginPath(); g.arc(p[0], p[1], 5 + 3 * sin(i), 0, 7); g.fill(); } }
  // cold end frost
  if (o.ice) { const c = pj([TUB.x - TUB.r * 0.55, (TUB.water + TUB.base) / 2, TUB.z]); G.frost(g, c[0], c[1], (wx1 - wx0) * 0.22, (wy1 - wy0) * 0.35, o.ice, t, wy0); for (let i = 0; i < 4; i++) G.snowflake(g, c[0] + 60 * sin(i * 2.1 + t * 0.6), c[1] - 40 + 60 * cos(i * 1.7 + t * 0.5), 16, 'rgba(230,248,255,0.95)', 4); }
  // the fire: under the tub (0) -> through the base -> into the stove box (1)
  const f0 = pj([TUB.x, 0.12, TUB.z]), f1 = pj([STOVE[0], STOVE[1] - 0.12, STOVE[2] - 0.3]), fp = [lerp(f0[0], f1[0], ss(fx)), lerp(f0[1], f1[1], ss(fx)) - 30 * sin(PI * cl(fx))];
  if (fx < 0.98) G.fire(g, fp[0], fp[1], 1.6 * (f0[2] / 1100), t, 1, { spread: 1.2 });
  g.restore(); }
  // outside the shell (still inside the scan): the stove box glowing + the 2 heat pipes, the pump loop, the jets
  g.save(); g.beginPath(); g.rect(-1e4, -1e4, sx + 1e4, 3e4); g.clip();
  if (fx > 0.5) { const sp = pj(STOVE); G.glow(g, sp[0], sp[1], 200 * (sp[2] / 1100), 'rgba(255,110,30,0.5)', cl((fx - 0.5) * 2)); if (fx > 0.95) G.fire(g, sp[0], sp[1] + 10, 1.1 * (sp[2] / 1100), t, 1, { spread: 0.8 }); }
  if (o.flowK) for (const [ya, dir] of [[TUB.base + 0.18, 1], [TUB.base + 0.58, -1]]) { const a = pj([STOVE[0] - 0.05, ya, TUB.z + 0.05]), b = pj([TUB.x + TUB.r * 0.2, ya, TUB.z + 0.05]); g.save(); g.globalAlpha = o.flowK; flow(g, dir > 0 ? [b, a] : [a, b], t, dir > 0 ? 'rgba(120,200,255,0.95)' : 'rgba(255,150,60,0.95)', 16); g.restore(); }
  if (o.pump) { const [px, , pz] = PUMP, a = [[px + 0.22, 1.0, pz], [px + 0.5, 0.9, pz - 0.05], [TUB.x - TUB.r - 0.25, 0.5, TUB.z + 0.25], [TUB.x - TUB.r + 0.02, 0.55, TUB.z + 0.2], [TUB.x + 0.1, 0.6, TUB.z + 0.1]].map(pj),
      b = [[TUB.x + 0.1, 0.95, TUB.z - 0.15], [TUB.x - TUB.r + 0.02, 1.0, TUB.z - 0.2], [TUB.x - TUB.r - 0.2, 0.9, TUB.z - 0.25], [px + 0.4, 0.4, pz - 0.35], [px + 0.1, 0.92, pz - 0.2]].map(pj);
    g.save(); g.globalAlpha = o.pump; flow(g, a, t, 'rgba(255,190,90,0.95)', 14, 260); flow(g, b, t, 'rgba(120,200,255,0.95)', 14, 260); g.restore(); }
  if (o.jets) { const j = o.jetAt || [TUB.x, TUB.water - 0.25, TUB.z - TUB.r * 0.9], blower = pj([TUB.x + TUB.r + 0.5, 0.45, TUB.z - 0.5]), into = pj([TUB.x + TUB.r * 0.95, TUB.base + 0.15, TUB.z - 0.35]), ring2 = ring(pj, TUB.r * 0.92, TUB.base + 0.25, 12);
    g.save(); g.globalAlpha = cl(o.jets * 2); // the blower (a fan in a box) + the air pipe round the bottom to the nozzles
    g.fillStyle = '#2B2F38'; g.strokeStyle = 'rgba(160,240,255,0.9)'; g.lineWidth = 5; g.beginPath(); g.roundRect(blower[0] - 60, blower[1] - 50, 120, 100, 16); g.fill(); g.stroke();
    g.save(); g.translate(blower[0], blower[1]); g.rotate(t * 18); for (let i = 0; i < 3; i++) { g.rotate(2 * PI / 3); g.fillStyle = 'rgba(160,240,255,0.9)'; g.beginPath(); g.ellipse(18, 0, 22, 9, 0, 0, 7); g.fill(); } g.restore();
    flow(g, [blower, into, ...ring2.slice(3, 9)], t, 'rgba(230,250,255,0.95)', 12, 300, 38);
    // tiny nozzles + bubble streams toward her back
    const tj = pj(j); for (let i = 0; i < 5; i++) { const n = ring2[3 + i]; g.fillStyle = '#E8F6FF'; g.beginPath(); g.arc(n[0], n[1], 7, 0, 7); g.fill();
      for (let b = 0; b < 6; b++) { const ph = (t * 1.8 + b / 6 + i * 0.13) % 1, x = lerp(n[0], tj[0] + (i - 2) * 18, ph), y = lerp(n[1], tj[1], ph) - 30 * sin(PI * ph); g.strokeStyle = `rgba(240,252,255,${(o.jets * (1 - ph * 0.6)).toFixed(3)})`; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 7 + 15 * ph, 0, 7); g.stroke(); g.fillStyle = `rgba(200,245,255,${(0.35 * o.jets * (1 - ph)).toFixed(3)})`; g.fill(); } }
    g.restore(); }
  g.restore();
  // the glowing x-ray outline of the shell + the scan line
  if (o.shell !== false) { g.save(); g.beginPath(); g.rect(-1e4, -1e4, sx + 1e4, 3e4); g.clip(); g.strokeStyle = 'rgba(120,230,255,0.9)'; g.lineWidth = 6; path(g, shell); g.stroke();
  g.strokeStyle = 'rgba(120,230,255,0.5)'; g.lineWidth = 3; g.beginPath(); ring(pj, TUB.r, RIM).forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.closePath(); g.stroke(); g.restore(); }
  if (k < 1) { g.save(); const lg = g.createLinearGradient(sx - 60, 0, sx + 20, 0); lg.addColorStop(0, 'rgba(120,230,255,0)'); lg.addColorStop(1, 'rgba(200,250,255,0.95)'); g.fillStyle = lg; g.fillRect(sx - 60, y0 - 80, 80, y1 - y0 + 160); g.restore(); }
}
