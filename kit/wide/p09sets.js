// kit/wide/p09sets.js: the p09 sets (Messi time loop), real size (sizes.js inches x IN px). draw(g, tl, view, so, t).
// FIELD: a stadium soccer pitch seen from the side with an oblique depth (farther = higher on screen + a little to the right + smaller):
//   DY(y) = depth scale at ground y; the goal on the right (goal line at FLD.gx), the stands + the host's stage + the big screen behind the far
//   touchline. People stand on the ground at y (FLOOR = the keeper's line); the ball is a world item (p09lib ballItem).
// HOME (your bedroom: bed, clock radio, calendar, TV + console, door), KITCHEN (stove, fridge with the ticket + Ben's drawing, window),
// YARD (Ben's little goal + the red bottle, fence, swing, sprinkler), DEN (couch, TV off, the gloves on the shelf), ROAD (the highway at
// sunset + Mom's car + the OHIO sign), DINER (counter, stools, wall clock, six mugs), MUSEUM (the glass case). Plus the p11 'stadium' (night).
import { rr, circ, ell, poly, line, lg, rg, glow, shade, rng } from '../engine.js';
import { PX, U_IN, scaleMark } from './people.js';
import { WSETS, FLOOR, IN } from './wsets.js';
import { KEYS, keyBox, mk, txt, crowd, sky, clouds, birds } from './p11sets.js';
const { sin, cos, PI, max, min, floor, abs } = Math;
const I = (n) => n * IN, YD = 36 * IN;
const smark = (g, name, px, x, base, s0) => { g.save(); g.translate(x, base); scaleMark(g, name, px, { base, s0 }); g.restore(); };
// ---------- FIELD ----------
export const FLD = { gx: 12000, near: FLOOR + 70, far: FLOOR - 80, horizon: 560, ox: (y) => (FLOOR - y) * 0.9, DY: (y) => 1 + (y - FLOOR) * 0.0015, stageX: 7600, screenX: 8400 };
FLD.start = FLD.gx - 35 * YD;   // Messi's mark: 35 yards out
export const fx = (yds, y = FLOOR) => FLD.gx - yds * YD + FLD.ox(y);   // world x of a point `yds` yards out from the goal line at ground depth y
function goalFrame(g, so, tl, part) {   // part: 'back' = the net + far post + bar; 'near' = the near post (drawn in front of the keeper)
  const P = (y) => [FLD.gx + FLD.ox(y), y], h = (y) => I(96) * FLD.DY(y), dep = I(72), [nx, ny] = P(FLD.near), [fx0, fy] = P(FLD.far);
  if (part === 'near') { rr(g, nx - 9 * FLD.DY(ny), ny - h(ny), 18 * FLD.DY(ny), h(ny), 4); g.fillStyle = '#FAFAFA'; g.fill(); smark(g, 'goal', h(ny), nx, ny, FLD.DY(ny)); return; }
  const bul = so.bulge ? so.bulge(tl) : 0, by = so.bulgeY ?? (FLOOR - 120);
  // the net: back frame (6 ft behind the line, low), mesh
  g.save(); g.globalAlpha = 0.85; g.strokeStyle = '#E9EEF5'; g.lineWidth = 2.5;
  const back = (y, k) => [FLD.gx + FLD.ox(y) + dep * FLD.DY(y) + bul * 60 * k, y - h(y) * 0.35];
  for (let i = 0; i <= 14; i++) { const y = fy + (ny - fy) * i / 14, top = [FLD.gx + FLD.ox(y), y - h(y)], b = back(y, max(0, 1 - abs(y - by) / 90)); g.beginPath(); g.moveTo(top[0], top[1]); g.quadraticCurveTo(b[0] + 20, top[1] + 10, b[0], b[1]); g.lineTo(b[0] - 6, y); g.stroke(); }
  for (let j = 1; j <= 8; j++) { const u = j / 8; g.beginPath(); for (let i = 0; i <= 14; i++) { const y = fy + (ny - fy) * i / 14, top = [FLD.gx + FLD.ox(y), y - h(y)], b = back(y, max(0, 1 - abs(y - by) / 90)), x = top[0] + (b[0] - top[0]) * u, yy = top[1] + (b[1] - top[1]) * u + (y - b[1]) * u * u * 0.6; if (i) g.lineTo(x, yy); else g.moveTo(x, yy); } g.stroke(); }
  g.restore();
  // far post + crossbar
  rr(g, fx0 - 8 * FLD.DY(fy), fy - h(fy), 16 * FLD.DY(fy), h(fy), 4); g.fillStyle = '#F0F0F0'; g.fill(); smark(g, 'goal', h(fy), fx0, fy, FLD.DY(fy));
  line(g, [[fx0, fy - h(fy)], [nx, ny - h(ny)]], '#FAFAFA', 16);
  if (so.glowSide) { const a = so.glowSide === 'far' ? fy : (fy + ny) / 2, b = so.glowSide === 'far' ? (fy + ny) / 2 + 20 : ny, k = 0.35 + 0.2 * sin(tl * 4); g.save(); g.globalAlpha = k; poly(g, [[FLD.gx + FLD.ox(a), a - h(a)], [FLD.gx + FLD.ox(b), b - h(b)], P(b), P(a)], '#2BE0D0'); g.restore(); }
}
export const fieldNearPost = () => (g, tl, v, t) => goalFrame(g, {}, tl, 'near');
function drawField(g, tl, v, so, t) {
  const night = !!so.night; sky(g, v, -2600, 200, night ? '#060B24' : '#4FA8F0', night ? '#1A2450' : '#CDEBFF'); if (!night) { clouds(g, v, t, -900, 0.08); birds(g, v, t, -500); }
  // the stadium bowl far behind (parallax) + the light towers
  const p = 0.25, cx = (v.x0 + v.x1) / 2 * (1 - p) + 7000 * p; g.fillStyle = night ? '#1E2740' : '#C9D3E0'; g.beginPath(); g.moveTo(cx - 9000, 120); g.quadraticCurveTo(cx, -900, cx + 9000, 120); g.closePath(); g.fill(); mk(g, 'stadium bowl (far)', 0, cx, 120, true);
  for (const lx of [2200, 7000, 11800]) { const x = lx * p + (v.x0 + v.x1) / 2 * (1 - p); line(g, [[x, 120], [x, -1500]], '#8D939B', 30); rr(g, x - 160, -1700, 320, 200, 10); g.fillStyle = '#E8ECF2'; g.fill(); if (night) glow(g, x, -1600, 600, '#FFFFFF', 0.4); }
  // the stands: 12 rows of fans (Argentina flags), excite 0..1
  const sx0 = -400, sx1 = 15200, sTop = 120; g.fillStyle = night ? '#1A2238' : '#2E3A55'; g.fillRect(max(sx0, v.x0 - 50), sTop - 40, min(sx1, v.x1 + 50) - max(sx0, v.x0 - 50), FLD.horizon - sTop + 40);
  if (!so.empty) crowd(g, sx0, sx1, sTop, 12, 34, t, v, { excite: (typeof so.excite === 'function' ? so.excite(tl) : so.excite) || 0, night, seed: 9, flag: 'arg', s: 1.1, sp: 32 });
  else { for (let r = 0; r < 12; r++) { g.fillStyle = r % 2 ? '#3A4560' : '#323C55'; g.fillRect(max(sx0, v.x0 - 50), sTop + r * 34 + 18, min(sx1, v.x1 + 50) - max(sx0, v.x0 - 50), 10); } }
  mk(g, 'stands crowd (far)', 0, 7000, sTop + 200, true);
  // the ad boards along the far touchline (plain colors, no logos)
  for (let x = floor(max(sx0, v.x0) / 600) * 600; x < min(sx1, v.x1 + 600); x += 600) { rr(g, x, FLD.horizon - 46, 590, 46, 2); g.fillStyle = ['#2F7FD8', '#FFFFFF', '#86C5EE', '#1E2A4A'][abs(floor(x / 600)) % 4]; g.fill(); }
  // the big screen (high over the stands) + the host's stage (far side, by the 20)
  const bx = FLD.screenX, bw = 1500, bh = 840, by = -320 - bh; line(g, [[bx + 300, by + bh], [bx + 300, sTop]], '#8D939B', 30); line(g, [[bx + bw - 300, by + bh], [bx + bw - 300, sTop]], '#8D939B', 30);
  rr(g, bx - 30, by - 30, bw + 60, bh + 60, 18); g.fillStyle = '#1B1F2A'; g.fill(); rr(g, bx, by, bw, bh, 8); g.fillStyle = night ? '#0E1A3A' : '#10224A'; g.fill();
  g.save(); g.beginPath(); g.rect(bx, by, bw, bh); g.clip(); if (so.screenDraw) so.screenDraw(g, bx, by, bw, bh, tl, t); else { const s = so.screen || ['FAN CHALLENGE', '5 RUNS · 5 SECONDS']; txt(g, s[0], bx + bw / 2, by + bh * 0.4, 150, '#FFFFFF', { fit: bw - 120 }); txt(g, s[1], bx + bw / 2, by + bh * 0.68, 90, '#86C5EE', { fit: bw - 120 }); } g.restore();
  glow(g, bx + bw / 2, by + bh / 2, 1100, '#9FC3FF', night ? 0.25 : 0.1); mk(g, 'big screen (far)', 0, bx + bw / 2, by + bh, true); keyBox(g, bx - 30, by - 30, bx + bw + 30, by + bh + 30, 'the big screen'); WSETS.field.screenAt = [bx + bw / 2, by + bh / 2, 420];
  const hs = FLD.stageX, hy = FLD.horizon + 40, hsw = 620, hk = FLD.DY(hy); rr(g, hs, hy - I(24) * hk, hsw, I(24) * hk, 6); g.fillStyle = '#1E2A4A'; g.fill(); rr(g, hs, hy - I(24) * hk, hsw, 12, 6); g.fillStyle = '#86C5EE'; g.fill(); smark(g, 'hostStage', I(24) * hk, hs + hsw / 2, hy, hk);
  WSETS.field.stageTop = [hs + hsw / 2, hy - I(24) * hk, hk];
  // the grass: mowed stripes every 5 yards (slanted with the depth), the lines (goal line, 6-yard + 18-yard boxes, the penalty spot)
  const gy0 = FLD.horizon, gy1 = FLOOR + 700; g.fillStyle = night ? '#1F5A2E' : '#3FA34D'; g.fillRect(v.x0 - 10, gy0, v.x1 - v.x0 + 20, gy1 - gy0);
  for (let k = floor((v.x0 - 1000 - FLD.gx) / (5 * YD)); k * 5 * YD + FLD.gx < v.x1 + 1000; k++) { if (k % 2) continue; const xa = FLD.gx + k * 5 * YD, xb = xa + 5 * YD; poly(g, [[xa + FLD.ox(gy0), gy0], [xb + FLD.ox(gy0), gy0], [xb + FLD.ox(gy1), gy1], [xa + FLD.ox(gy1), gy1]], night ? '#24663A' : '#4DB45A'); }
  const L = (x0, ya, x1, yb) => line(g, [[x0 + FLD.ox(ya), ya], [x1 + FLD.ox(yb), yb]], 'rgba(255,255,255,0.9)', 7);
  const dpx = 0.52 * IN / IN;   // depth: 0.52 px of ground y per inch across the field (the goal's 24 ft = 150 px)
  const yAcross = (inch) => (FLD.near + FLD.far) / 2 + inch * 0.52 / 1;   // + = nearer the camera
  L(FLD.gx, gy0, FLD.gx, gy1);   // the goal line
  for (const [d, w] of [[6, 20], [18, 44]]) { const ya = max(gy0, yAcross(-w * 18)), yb = min(gy1, yAcross(w * 18)), xb = FLD.gx - d * YD; L(xb, ya, xb, yb); L(xb, ya, FLD.gx, ya); if (yb < gy1) L(xb, yb, FLD.gx, yb); }
  circ(g, FLD.gx - 12 * YD + FLD.ox(yAcross(0)), yAcross(0), 9, '#FFFFFF'); void dpx;
  // tiny teal marks only the camera sees (shot 100)
  if (so.marks) for (const [yds, y] of so.marks) { g.save(); g.globalAlpha = 0.85; ell(g, fx(yds, y), y, 26, 8, 0, '#2BE0D0'); g.restore(); }
  goalFrame(g, so, tl, 'back');
  if (!night) glow(g, (v.x0 + v.x1) / 2, FLOOR - 200, 1400, '#FFF1C8', 0.06);
}
// ---------- HOME: your bedroom (Ben's room = so.ben) ----------
export const HOME = { bedX0: 640, bedX1: 1380, hipX: 830, winX: 140, clockX: 520, calX: 300, tvX: 1720, doorX: 2180 };
function drawHome(g, tl, v, so0, t) { const so = { ...(WSETS.home.def || {}), ...so0 };   // video-specific props come from WSETS.home.def (p09: the KEEPER poster)
  const night = !!so.night, y0 = -800, wall = so.ben ? (night ? '#2E3A55' : '#BFE3C8') : (night ? '#26304E' : '#BFD6EA'); g.fillStyle = wall; g.fillRect(-800, y0, 3600, FLOOR - y0);
  rr(g, -800, FLOOR - I(5), 3600, I(5), 0); g.fillStyle = night ? '#3B4466' : '#FFFFFF'; g.fill(); g.fillStyle = night ? '#3A2E2A' : '#B9875A'; g.fillRect(-800, FLOOR, 3600, 800);
  // the window (suburb: houses, a tree; the light moves with so.light 0..1 = the time-lapse sweep)
  const wx = HOME.winX - 200, wy = 260, ww = I(40), wh = I(40); rr(g, wx - 16, wy - 16, ww + 32, wh + 32, 6); g.fillStyle = '#FFFFFF'; g.fill(); g.save(); g.beginPath(); g.rect(wx, wy, ww, wh); g.clip();
  g.fillStyle = lg(g, 0, wy, 0, wy + wh, night ? [[0, '#0A1030'], [1, '#2A3560']] : so.dusk ? [[0, '#F29A5A'], [1, '#FFD9A0']] : [[0, '#5BB8F5'], [1, '#D8F0FF']]); g.fillRect(wx, wy, ww, wh);
  for (let i = 0; i < 4; i++) { const hx = wx + i * 90 - 10, hh = 70 + (i * 23) % 40; poly(g, [[hx, wy + wh], [hx, wy + wh - hh], [hx + 40, wy + wh - hh - 40], [hx + 80, wy + wh - hh], [hx + 80, wy + wh]], night ? '#141A33' : ['#E8C97A', '#C0504A', '#9FB8D8', '#F2F2F2'][i]); }
  circ(g, wx + ww - 70, wy + wh - 120, 70, night ? '#16301E' : '#4F8A3C'); if (night) circ(g, wx + 70, wy + 70, 24, '#F4F1E0'); g.restore(); line(g, [[wx + ww / 2, wy], [wx + ww / 2, wy + wh]], '#FFFFFF', 8); line(g, [[wx, wy + wh / 2], [wx + ww, wy + wh / 2]], '#FFFFFF', 8);
  mk(g, 'window', wh, wx + ww / 2, wy + wh, false);
  if (so.light != null) { const lx = -300 + so.light * 2600; g.save(); g.globalAlpha = 0.22; poly(g, [[lx, FLOOR - 700], [lx + 420, FLOOR - 700], [lx + 620, FLOOR], [lx + 200, FLOOR]], '#FFF1C8'); g.restore(); }
  // the calendar on the wall ("FRIDAY / JUNE 8") + a soccer poster
  const cx = HOME.calX, cy = FLOOR - I(64), cw = I(12), ch = I(16); keyBox(g, cx - 6, cy - 6, cx + cw + 6, cy + ch + 6, 'the calendar'); rr(g, cx, cy, cw, ch, 4); g.fillStyle = '#FAFAF6'; g.fill(); rr(g, cx, cy, cw, ch * 0.28, 4); g.fillStyle = '#E8473B'; g.fill();
  const cal = typeof so.cal === 'function' ? so.cal(tl) : so.cal || ['FRIDAY', 'JUNE 8']; txt(g, cal[0], cx + cw / 2, cy + ch * 0.14, 20, '#FFFFFF', { fit: cw - 14 }); txt(g, cal[1], cx + cw / 2, cy + ch * 0.62, 30, '#16161A', { fit: cw - 14 }); mk(g, 'calendar', ch, cx + cw / 2, cy + ch);
  WSETS.home.calAt = [cx + cw / 2, cy + ch / 2, 70];
  if (so.poster === 'keeper' && !so.ben) { const px = 1460, py = FLOOR - I(70); keyBox(g, px, py, px + I(18), py + I(24), 'the poster'); rr(g, px, py, I(18), I(24), 3); g.fillStyle = '#1E2A4A'; g.fill(); circ(g, px + I(9), py + I(10), I(5), '#FAFAFA'); txt(g, 'KEEPER', px + I(9), py + I(20), 22, '#7CD23A', { fit: I(16) }); }
  else if (so.ben && so.poster === 'keeper') { const px = 980, py = FLOOR - I(68); keyBox(g, px, py, px + I(14), py + I(11), 'the drawing'); rr(g, px, py, I(14), I(11), 3); g.fillStyle = '#FFFFFF'; g.fill(); txt(g, 'BEN 10!!', px + I(7), py + I(5.5), 18, '#E8473B', { fit: I(12) }); }
  // the nightstand + the clock radio (red digits)
  const nx = HOME.clockX - 70, nt = FLOOR - I(24); rr(g, nx, nt, 150, I(24), 4); g.fillStyle = '#8A5A34'; g.fill(); rr(g, nx + 10, nt + 40, 130, 8, 2); g.fillStyle = '#6E4428'; g.fill(); mk(g, 'nightstand', I(24), nx + 75, FLOOR);
  rr(g, HOME.clockX - 44, nt - I(4), 88, I(4), 6); g.fillStyle = '#16161A'; g.fill(); keyBox(g, HOME.clockX - 48, nt - I(4) - 4, HOME.clockX + 48, nt + 2, 'the clock'); const ck = (typeof so.clock === 'function' ? so.clock(tl) : so.clock) || '7:00';
  txt(g, ck, HOME.clockX, nt - I(2), 22, '#FF3B30', { font: 'Consolas, monospace', w: 700, fit: 76 }); glow(g, HOME.clockX, nt - I(2), 90, '#FF3B30', night ? 0.35 : 0.12); mk(g, 'clockRadio', I(4), HOME.clockX, nt);
  WSETS.home.clockAt = [HOME.clockX, nt - I(2), 60];
  // the bed (same geometry as the p11 hotel bed: lieBed / sitBed fit it)
  const b0 = HOME.bedX0, b1 = HOME.bedX1, mt = FLOOR - I(24); globalThis.SEATS && globalThis.SEATS.push([b0, b1, mt]); rr(g, b0 - 30, FLOOR - I(44), 40, I(44), 6); g.fillStyle = '#6E4428'; g.fill(); mk(g, 'headboard', I(44), b0 - 10, FLOOR);
  rr(g, b0, mt + 40, b1 - b0, I(24) - 40, 4); g.fillStyle = '#7A5638'; g.fill(); rr(g, b0, mt, b1 - b0, 48, 12); g.fillStyle = '#FAFAF6'; g.fill(); rr(g, b0 + 10, mt - 26, 150, 34, 14); g.fillStyle = '#FFFFFF'; g.fill();
  if (!so.covers) { rr(g, b0 + 220, mt - 6, b1 - b0 - 230, 30, 10); g.fillStyle = so.ben ? '#E8473B' : '#2F7FD8'; g.fill(); } mk(g, 'bed', I(24), (b0 + b1) / 2, FLOOR);
  // the TV on the dresser (so.tv: 'off' | 'game')
  const tx = HOME.tvX, ty = FLOOR - I(30) - I(21) - 20, tw = I(37), th = I(21); rr(g, tx - 20, FLOOR - I(30), tw + 40, I(30), 4); g.fillStyle = '#8A5A34'; g.fill();
  keyBox(g, tx - 10, ty - 10, tx + tw + 10, ty + th + 10, 'the TV'); rr(g, tx - 10, ty - 10, tw + 20, th + 20, 8); g.fillStyle = '#16161A'; g.fill(); g.save(); g.beginPath(); g.rect(tx, ty, tw, th); g.clip();
  if (so.tv === 'game') { g.fillStyle = '#3FA34D'; g.fillRect(tx, ty, tw, th); for (let i = 0; i < 6; i++) circ(g, tx + ((i * 61 + t * 90) % tw), ty + th * (0.3 + (i % 3) * 0.2), 9, i % 2 ? '#E8473B' : '#2F7FD8'); circ(g, tx + ((t * 140) % tw), ty + th * 0.6, 6, '#FAFAFA'); glow(g, tx + tw / 2, ty + th / 2, 400, '#9FE6A0', 0.15); }
  else { g.fillStyle = '#0B0D12'; g.fillRect(tx, ty, tw, th); } g.restore(); mk(g, 'tv', th, tx + tw / 2, ty + th);
  // the door (Mom leans in here)
  const dx = HOME.doorX; rr(g, dx - 12, FLOOR - I(80) - 12, I(36) + 24, I(80) + 12, 3); g.fillStyle = '#FFFFFF'; g.fill(); rr(g, dx, FLOOR - I(80), I(36), I(80), 2); g.fillStyle = so.doorOpen ? '#E8D7B8' : '#A86A40'; g.fill(); if (!so.doorOpen) circ(g, dx + 30, FLOOR - I(36), 8, '#E7C24A'); mk(g, 'door', I(80), dx + I(18), FLOOR);
  if (so.gloves) { rr(g, 1500, FLOOR - I(52), 200, 12, 2); g.fillStyle = '#8A5A34'; g.fill(); for (const gx of [1560, 1610]) { ell(g, gx, FLOOR - I(52) - 24, 20, 26, 0, so.dusty ? '#8FA88A' : '#3FBF4A'); } }
  if (night) glow(g, HOME.clockX, nt, 260, '#FF3B30', 0.12); else glow(g, wx + ww / 2, FLOOR - 40, 700, '#FFF1C8', 0.15);
}
// ---------- KITCHEN (home) ----------
export const KIT9 = { stoveX: 700, fridgeX: 1500, doorX: -120, winX: 1000 };
function drawKitchen(g, tl, v, so0, t) { const so = { ...(WSETS.kitchen9.def || {}), ...so0 };
  const y0 = -800; g.fillStyle = '#F6E7C9'; g.fillRect(-800, y0, 3600, FLOOR - y0); g.fillStyle = '#C9B48E'; g.fillRect(-800, FLOOR, 3600, 800); for (let x = -800; x < 2800; x += 120) line(g, [[x, FLOOR], [x - 60, FLOOR + 800]], 'rgba(0,0,0,0.06)', 3);
  // the window over the sink (the sprinkler outside)
  const wx = KIT9.winX, wy = FLOOR - I(42) - I(36), ww = I(40), wh = I(36); rr(g, wx - 14, wy - 14, ww + 28, wh + 28, 6); g.fillStyle = '#FFFFFF'; g.fill(); g.save(); g.beginPath(); g.rect(wx, wy, ww, wh); g.clip();
  g.fillStyle = lg(g, 0, wy, 0, wy + wh, [[0, '#5BB8F5'], [1, '#D8F0FF']]); g.fillRect(wx, wy, ww, wh); g.fillStyle = '#5DBB46'; g.fillRect(wx, wy + wh * 0.6, ww, wh * 0.4); for (let i = 0; i < 9; i++) { const a = -PI / 2 + (sin(t * 1.6) * 0.9) + (i - 4) * 0.05; line(g, [[wx + ww * 0.5, wy + wh * 0.8], [wx + ww * 0.5 + cos(a) * 90, wy + wh * 0.8 + sin(a) * 90]], 'rgba(220,240,255,0.8)', 3); }
  g.restore(); mk(g, 'windowLow', I(42), wx + ww / 2, FLOOR, false);
  // counters + the stove with the pan (pancake steam)
  rr(g, 200, FLOOR - I(36), 1200, I(36), 4); g.fillStyle = '#FFFFFF'; g.fill(); rr(g, 190, FLOOR - I(36) - 12, 1220, 16, 4); g.fillStyle = '#8D939B'; g.fill(); mk(g, 'counter', I(36), 800, FLOOR);
  for (let x = 240; x < 1380; x += 230) { rr(g, x, FLOOR - I(36) + 30, 200, I(36) - 60, 6); g.lineWidth = 3; g.strokeStyle = '#DADDE2'; g.stroke(); }
  const sx = KIT9.stoveX; rr(g, sx - 120, FLOOR - I(36) - 16, 240, 10, 3); g.fillStyle = '#26282E'; g.fill(); ell(g, sx, FLOOR - I(36) - 26, 80, 14, 0, '#2E3038'); line(g, [[sx + 80, FLOOR - I(36) - 26], [sx + 170, FLOOR - I(36) - 30]], '#2E3038', 10);
  if (so.pancake) { ell(g, sx, FLOOR - I(36) - 34 - (so.flipAt ? 60 * max(0, sin(min(1, max(0, (tl - so.flipAt) / 0.6)) * PI)) : 0), 50, 9, 0, '#E3A857'); for (let i = 0; i < 3; i++) { const yy = FLOOR - I(36) - 60 - ((t * 40 + i * 50) % 150); g.save(); g.globalAlpha = 0.3 * (1 - ((t * 40 + i * 50) % 150) / 150); circ(g, sx - 20 + i * 20 + 10 * sin(t * 2 + i), yy, 14, '#FFFFFF'); g.restore(); } }
  // the fridge: the Saturday tickets + Ben's drawing (so.fridgeHi = glow on the ticket)
  const fx0 = KIT9.fridgeX, fw = I(36), fh = I(70); rr(g, fx0, FLOOR - fh, fw, fh, 14); g.fillStyle = '#E9EEF5'; g.fill(); line(g, [[fx0, FLOOR - fh * 0.62], [fx0 + fw, FLOOR - fh * 0.62]], '#BFC7D2', 4); rr(g, fx0 + 24, FLOOR - fh + 60, 12, 120, 6); g.fillStyle = '#9AA0A8'; g.fill(); mk(g, 'fridge', fh, fx0 + fw / 2, FLOOR);
  const tkx = fx0 + 70, tky = FLOOR - fh + 120; if (so.fridge === 'p09') { rr(g, tkx, tky, 150, 56, 4); g.fillStyle = '#FFD21F'; g.fill(); txt(g, 'SAT JUNE 9', tkx + 75, tky + 20, 20, '#16161A', { fit: 136 }); txt(g, 'ARG v BRA', tkx + 75, tky + 42, 16, '#1E2A4A', { fit: 136 }); keyBox(g, tkx - 4, tky - 4, tkx + 154, tky + 60, 'the tickets');
  if (so.fridgeHi) { glow(g, tkx + 75, tky + 28, 160, '#FFE46B', 0.35 + 0.15 * sin(tl * 4)); }
  const dwx = fx0 + 50, dwy = tky + 90; keyBox(g, dwx, dwy, dwx + 190, dwy + 150, 'the drawing'); rr(g, dwx, dwy, 190, 150, 3); g.fillStyle = '#FFFFFF'; g.fill(); txt(g, 'BEN 10!!', dwx + 95, dwy + 28, 26, '#E8473B', { fit: 176 }); rr(g, dwx + 40, dwy + 60, 110, 70, 2); g.lineWidth = 4; g.strokeStyle = '#2F7FD8'; g.stroke(); circ(g, dwx + 70, dwy + 110, 9, '#16161A'); line(g, [[dwx + 120, dwy + 132], [dwx + 120, dwy + 92]], '#E8473B', 4); circ(g, dwx + 120, dwy + 86, 8, '#16161A');
  } else for (let k = 0; k < 4; k++) circ(g, fx0 + 70 + k * 60, FLOOR - fh + 140 + (k % 2) * 40, 10, ['#E8473B', '#F7C626', '#2F7FD8', '#5DBB46'][k]);   // other videos: plain magnets
  WSETS.kitchen9.fridgeAt = [tkx + 75, tky + 28, 90];
  // the doorway (left) to the hall
  const dx = KIT9.doorX; rr(g, dx - 12, FLOOR - I(80) - 12, I(36) + 24, I(80) + 12, 3); g.fillStyle = '#FFFFFF'; g.fill(); rr(g, dx, FLOOR - I(80), I(36), I(80), 2); g.fillStyle = '#E8D7B8'; g.fill(); mk(g, 'door', I(80), dx + I(18), FLOOR);
  glow(g, wx + ww / 2, wy + wh / 2, 800, '#FFF1C8', 0.16);
}
// ---------- YARD (the backyard: Ben's little goal + the red bottle by the post, fence, swing, the mower next door) ----------
export const YARD = { goalX: 1500, bottleX: 1460, doorX: -40, swingX: 400 };
function drawYard(g, tl, v, so, t) {
  const dusk = !!so.dusk; sky(g, v, -1200, FLOOR - 300, dusk ? '#E87A4A' : '#4FA8F0', dusk ? '#FFD9A0' : '#CDEBFF'); if (!dusk) clouds(g, v, t, -400, 0.1); if (dusk) { circ(g, 2200, 200, 90, '#FFE1A0'); glow(g, 2200, 200, 500, '#FFB070', 0.4); }
  // the neighbors' roofs + trees, the fence (the cat on top), the lawn
  for (let i = 0; i < 6; i++) { const hx = -600 + i * 700; poly(g, [[hx, FLOOR - 330], [hx + 280, FLOOR - 520], [hx + 560, FLOOR - 330]], dusk ? '#6A3E3A' : '#B85C48'); circ(g, hx + 620, FLOOR - 400, 120, dusk ? '#2F4A2A' : '#4F8A3C'); }
  g.fillStyle = dusk ? '#8C6A4A' : '#C9A876'; g.fillRect(v.x0 - 10, FLOOR - I(72), v.x1 - v.x0 + 20, I(72) - 240); for (let x = floor(v.x0 / 70) * 70; x < v.x1 + 70; x += 70) { line(g, [[x, FLOOR - I(72) - 6], [x, FLOOR - 240]], dusk ? '#6E5238' : '#A88A5E', 5); }
  if (so.cat != null) { const cxp = 900 + (tl > so.cat ? (tl - so.cat) * 300 : 0), cy = FLOOR - I(72) - 18 + (tl > so.cat ? (tl - so.cat) ** 2 * 900 : 0); if (cy < FLOOR + 50) { ell(g, cxp, cy, 26, 14, 0, '#3A3A40'); circ(g, cxp + 22, cy - 12, 11, '#3A3A40'); poly(g, [[cxp + 16, cy - 20], [cxp + 20, cy - 32], [cxp + 26, cy - 21]], '#3A3A40'); line(g, [[cxp - 24, cy], [cxp - 44, cy - 20 + 6 * sin(t * 3)]], '#3A3A40', 5); } }
  g.fillStyle = dusk ? '#4E7A3A' : '#5FB84E'; g.fillRect(v.x0 - 10, FLOOR - 240, v.x1 - v.x0 + 20, 1400); for (let x = floor(v.x0 / 200) * 200; x < v.x1 + 200; x += 200) { g.save(); g.globalAlpha = 0.12; poly(g, [[x, FLOOR - 240], [x + 100, FLOOR - 240], [x + 60, FLOOR + 900], [x - 40, FLOOR + 900]], '#FFFFFF'); g.restore(); }
  // the house wall + the back door (left)
  g.fillStyle = '#F2E6C9'; g.fillRect(-1400, FLOOR - 1300, 1300, 1300); const dx = YARD.doorX - 160; rr(g, dx - 12, FLOOR - I(80) - 12, I(36) + 24, I(80) + 12, 3); g.fillStyle = '#FFFFFF'; g.fill(); rr(g, dx, FLOOR - I(80), I(36), I(80), 2); g.fillStyle = '#5A4A40'; g.fill(); mk(g, 'door', I(80), dx + I(18), FLOOR);
  // the swing set
  const sw = YARD.swingX; line(g, [[sw - 160, FLOOR - 40], [sw - 60, FLOOR - 560]], '#C0504A', 14); line(g, [[sw + 260, FLOOR - 40], [sw + 160, FLOOR - 560]], '#C0504A', 14); line(g, [[sw - 70, FLOOR - 560], [sw + 170, FLOOR - 560]], '#C0504A', 14);
  const a = sin(t * 1.7) * 0.25; line(g, [[sw + 50, FLOOR - 560], [sw + 50 + sin(a) * 380, FLOOR - 560 + cos(a) * 380]], '#8D939B', 3); rr(g, sw + 20 + sin(a) * 380, FLOOR - 560 + cos(a) * 380, 60, 10, 3); g.fillStyle = '#1E1E22'; g.fill();
  // Ben's little goal (4 ft) + the red bottle by its near post (THE PLANT)
  const gx = YARD.goalX, gh = I(48), gw = I(72); line(g, [[gx, FLOOR], [gx, FLOOR - gh]], '#FAFAFA', 10); line(g, [[gx + 80, FLOOR - 90], [gx + 80, FLOOR - 90 - gh * 0.86]], '#F0F0F0', 8); line(g, [[gx, FLOOR - gh], [gx + 80, FLOOR - 90 - gh * 0.86]], '#FAFAFA', 9);
  g.save(); g.globalAlpha = 0.7; g.strokeStyle = '#E9EEF5'; g.lineWidth = 2; for (let i = 0; i <= 8; i++) { const u = i / 8; g.beginPath(); g.moveTo(gx + 80 * u, FLOOR - gh - (90 + gh * 0.86 - gh) * u); g.lineTo(gx + 80 * u + 120, FLOOR - 40 - 50 * u); g.stroke(); } g.restore(); mk(g, 'goalKid', gh, gx, FLOOR);
  void gw; WSETS.yard.goalAt = [gx + 40, FLOOR - gh / 2, 140];
  if (so.glowSide) { g.save(); g.globalAlpha = 0.3 + 0.15 * sin(tl * 4); poly(g, [[gx + 40, FLOOR - 45 - gh * 0.93], [gx + 80, FLOOR - 90 - gh * 0.86], [gx + 80, FLOOR - 90], [gx + 40, FLOOR - 45]], '#2BE0D0'); g.restore(); }
  if (!so.noBottle) { const bxp = YARD.bottleX, bh = I(10); rr(g, bxp - 14, FLOOR - bh, 28, bh, 6); g.fillStyle = '#E8473B'; g.fill(); rr(g, bxp - 8, FLOOR - bh - 14, 16, 16, 3); g.fillStyle = '#FAFAFA'; g.fill(); mk(g, 'bottle', bh, bxp, FLOOR); }
  // the mower next door (a moving sound + a head over the fence)
  if (so.mower) { const mx = 2400 - ((t * 120) % 3200); rr(g, mx, FLOOR - I(72) - 30, 60, 40, 20); g.fillStyle = '#1C1C1E'; g.fill(); rr(g, mx - 6, FLOOR - I(72) - 44, 72, 16, 8); g.fillStyle = '#F2C230'; g.fill(); }
}
// ---------- DEN (couch, TV off, the gloves on a shelf) ----------
export const DEN = { couchX0: 700, couchX1: 1500, shelfX: 250 };
function drawDen(g, tl, v, so, t) {
  const y0 = -800; g.fillStyle = '#D9C9E8'; g.fillRect(-800, y0, 3600, FLOOR - y0); g.fillStyle = '#8A6A52'; g.fillRect(-800, FLOOR, 3600, 800); rr(g, -800, FLOOR - I(5), 3600, I(5), 0); g.fillStyle = '#FFFFFF'; g.fill();
  if (so.light != null) { const lx = -300 + so.light * 2600; g.save(); g.globalAlpha = 0.25; poly(g, [[lx, FLOOR - 800], [lx + 420, FLOOR - 800], [lx + 620, FLOOR], [lx + 200, FLOOR]], '#FFF1C8'); g.restore(); }
  // the shelf with the gloves (dust collects: so.dust 0..1)
  const sx = DEN.shelfX, sy = FLOOR - I(56); rr(g, sx - 40, sy, 340, 16, 3); g.fillStyle = '#8A5A34'; g.fill(); mk(g, 'wallShelf', I(56), sx + 130, FLOOR);
  for (const gx of [sx + 40, sx + 130]) { ell(g, gx, sy - 30, 34, 30, 0, '#3FBF4A'); rr(g, gx - 30, sy - 12, 60, 12, 4); g.fillStyle = '#E8ECF2'; g.fill(); if (so.dust) { g.save(); g.globalAlpha = so.dust * 0.7; ell(g, gx, sy - 46, 30, 12, 0, '#C9C0B0'); g.restore(); } }
  WSETS.den.glovesAt = [sx + 85, sy - 30, 90];
  // the couch (34 in back): the seat at chair height so `seated` fits it
  const c0 = DEN.couchX0, c1 = DEN.couchX1; globalThis.SEATS && globalThis.SEATS.push([c0 - 30, c1 + 30, FLOOR - I(18)]); rr(g, c0 - 30, FLOOR - I(34), c1 - c0 + 60, I(34) - 70, 24); g.fillStyle = '#3A5A8C'; g.fill(); rr(g, c0 - 60, FLOOR - I(24), 90, I(24), 18); rr(g, c1 - 30, FLOOR - I(24), 90, I(24), 18); g.fillStyle = '#2F4C82'; g.fill(); mk(g, 'couch', I(34), (c0 + c1) / 2, FLOOR);
  // the TV (off) on the right wall
  const tx = 1850, ty = FLOOR - I(30) - I(21) - 20, tw = I(37), th = I(21); rr(g, tx - 20, FLOOR - I(30), tw + 40, I(30), 4); g.fillStyle = '#5A4A40'; g.fill(); rr(g, tx - 10, ty - 10, tw + 20, th + 20, 8); g.fillStyle = '#16161A'; g.fill(); rr(g, tx, ty, tw, th, 2); g.fillStyle = '#0B0D12'; g.fill(); mk(g, 'tv', th, tx + tw / 2, ty + th);
  keyBox(g, tx - 10, ty - 10, tx + tw + 10, ty + th + 10, 'the TV');
}
export const couchSeat = (g) => { rr(g, DEN.couchX0 - 30, FLOOR - I(18), DEN.couchX1 - DEN.couchX0 + 60, I(18), 12); g.fillStyle = '#4A6FA5'; g.fill(); };   // fore: the seat cushion in front of the hips
// ---------- ROAD (the highway at sunset: Mom's car + the OHIO sign) ----------
export const ROAD = { y: FLOOR + 40, signX: 5200, car: (x) => x };
function drawRoad(g, tl, v, so, t) {
  sky(g, v, -1400, 560, '#E8613A', '#FFD08A'); const sp = 0.1, sunx = (v.x0 + v.x1) / 2 * (1 - sp) + 1200 * sp; circ(g, sunx + 600, 300, 120, '#FFE1A0'); glow(g, sunx + 600, 300, 700, '#FFB070', 0.45);
  const hp = 0.3, hx = (v.x0 + v.x1) / 2 * (1 - hp); g.fillStyle = '#7A4A5A'; g.beginPath(); g.moveTo(v.x0 - 50, 640); for (let x = v.x0 - 50; x <= v.x1 + 50; x += 60) g.lineTo(x, 560 - 60 * sin((x - hx) / 700) - 30 * sin((x - hx) / 260)); g.lineTo(v.x1 + 50, 700); g.lineTo(v.x0 - 50, 700); g.fill();
  g.fillStyle = '#6A8A3A'; g.fillRect(v.x0 - 10, 640, v.x1 - v.x0 + 20, 200); g.fillStyle = '#3A3D46'; g.fillRect(v.x0 - 10, 760, v.x1 - v.x0 + 20, 420); for (let x = floor(v.x0 / 400) * 400; x < v.x1 + 400; x += 400) rr(g, x, 960, 200, 14, 3), g.fillStyle = '#F2C230', g.fill();
  for (let x = floor(v.x0 / 300) * 300; x < v.x1 + 300; x += 300) { line(g, [[x, 760], [x, 700]], '#8D939B', 8); } line(g, [[v.x0, 710], [v.x1, 710]], '#C9CED6', 10);
  const sxp = ROAD.signX; line(g, [[sxp, 760], [sxp, 760 - I(96) - 80]], '#8D939B', 16); line(g, [[sxp + I(120), 760], [sxp + I(120), 760 - I(96) - 80]], '#8D939B', 16); rr(g, sxp - 40, 760 - I(96) - 80 - I(60), I(120) + 80, I(60), 10); g.fillStyle = '#1E7A3E'; g.fill();
  txt(g, 'OHIO', sxp + I(60), 760 - I(96) - 80 - I(30), 160, '#FFFFFF', { fit: I(110) }); scaleMark(g, 'sign', I(96), { base: 760, s0: 1 }); keyBox(g, sxp - 40, 760 - I(96) - 80 - I(60), sxp + I(120) + 40, 760 - I(96) - 80, 'the sign');
}
// Mom's car (side view) at world x (rear at x, nose at x + len): a fore item, with the window cut out so the driver shows
export function carItem(xAt, o = {}) { return (g, tl) => { const x = xAt(tl), y = ROAD.y, L = I(180), H = I(58), sl = o.sill ?? 0.64, bob = 2 * sin(tl * 9); g.save(); g.translate(0, bob);
  const P = new Path2D(); P.moveTo(x, y - 40); P.lineTo(x, y - H * 0.55); P.quadraticCurveTo(x + 40, y - H * 0.6, x + L * 0.22, y - H * 0.62); P.lineTo(x + L * 0.34, y - H); P.lineTo(x + L * 0.66, y - H); P.lineTo(x + L * 0.8, y - H * 0.62); P.quadraticCurveTo(x + L, y - H * 0.55, x + L, y - 40); P.closePath();
  const W1 = new Path2D(); W1.moveTo(x + L * 0.36, y - H * 0.95); W1.lineTo(x + L * 0.64, y - H * 0.95); W1.lineTo(x + L * 0.75 + (0.64 - sl) * L * 0.35, y - H * sl); W1.lineTo(x + L * 0.27 - (0.64 - sl) * L * 0.35, y - H * sl); W1.closePath();
  const B = new Path2D(); B.addPath(P); B.addPath(W1); g.fillStyle = o.col || '#C0504A'; g.fill(B, 'evenodd'); g.fillStyle = 'rgba(190,215,240,0.08)'; g.fill(W1); line(g, [[x + L * 0.5, y - H * 0.95], [x + L * 0.5, y - H * sl]], shade(o.col || '#C0504A', -0.25), 8);
  for (const wx of [x + L * 0.2, x + L * 0.8]) { circ(g, wx, y - 30, 44, '#1E1E22'); circ(g, wx, y - 30, 20, '#8D939B'); line(g, [[wx - 18 * cos(tl * 20), y - 30 - 18 * sin(tl * 20)], [wx + 18 * cos(tl * 20), y - 30 + 18 * sin(tl * 20)]], '#5A5E68', 4); }
  rr(g, x + L - 20, y - H * 0.5, 24, 16, 4); g.fillStyle = '#FFE46B'; g.fill(); rr(g, x - 4, y - H * 0.5, 16, 18, 4); g.fillStyle = '#E8473B'; g.fill(); g.restore(); if (globalThis.CABIN) globalThis.CABIN.push([x, y - H, x + L, y, x + L * 0.27, x + L * 0.75]);   // CAR-CABIN (boss, p12)
  scaleMark(g, 'car', H, { base: y, s0: 1 }); }; }
// ---------- DINER (counter, stools, the wall clock, neon, six mugs) ----------
export const DIN = { counterX0: 300, counterX1: 1900, clockX: 1200 };
function drawDiner(g, tl, v, so, t) {
  const y0 = -800; g.fillStyle = '#2E5A5A'; g.fillRect(-800, y0, 3600, FLOOR - y0); g.fillStyle = '#E8ECF2'; g.fillRect(-800, FLOOR, 3600, 800); for (let x = -800; x < 2800; x += 100) for (let r = 0; r < 8; r++) if ((x / 100 + r) % 2 === 0) { g.fillStyle = '#1E1E22'; g.fillRect(x, FLOOR + r * 100, 100, 100); }
  // neon (buzzing) + the wall clock (so.clock: [h, m, s] fn of tl)
  const nb = 0.75 + 0.25 * (sin(t * 37) > 0.9 ? 0.2 : 1); g.save(); g.globalAlpha = nb; txt(g, 'OPEN 24 HRS', 500, 140, 90, '#FF4B8A', { sw: 0 }); g.restore(); glow(g, 500, 140, 400, '#FF4B8A', 0.25 * nb);
  const cx = DIN.clockX, cy = 170, R = 110; const [hh, mm, ss] = so.clock ? so.clock(tl) : [11, 59, 0]; circ(g, cx, cy, R + 12, '#1E1E22'); circ(g, cx, cy, R, '#FAFAF6'); for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; line(g, [[cx + sin(a) * R * 0.82, cy - cos(a) * R * 0.82], [cx + sin(a) * R * 0.95, cy - cos(a) * R * 0.95]], '#1E1E22', 5); }
  const H = ((hh % 12) + mm / 60) / 12 * 2 * PI, M = (mm + ss / 60) / 60 * 2 * PI, S = ss / 60 * 2 * PI; line(g, [[cx, cy], [cx + sin(H) * R * 0.5, cy - cos(H) * R * 0.5]], '#1E1E22', 9); line(g, [[cx, cy], [cx + sin(M) * R * 0.78, cy - cos(M) * R * 0.78]], '#1E1E22', 6); line(g, [[cx, cy], [cx + sin(S) * R * 0.85, cy - cos(S) * R * 0.85]], '#E8473B', 3); circ(g, cx, cy, 8, '#E8473B');
  keyBox(g, cx - R - 12, cy - R - 12, cx + R + 12, cy + R + 12, 'the clock'); scaleMark(g, 'dinerClock', 2 * R, { base: cy + R, s0: 1 }); WSETS.diner.clockAt = [cx, cy, R];
  // the counter (behind it: the waitress) + the stools in front
  rr(g, DIN.counterX0, FLOOR - I(42), DIN.counterX1 - DIN.counterX0, I(42) - 120, 4); g.fillStyle = '#C0504A'; g.fill(); rr(g, DIN.counterX0 - 20, FLOOR - I(42) - 14, DIN.counterX1 - DIN.counterX0 + 40, 20, 6); g.fillStyle = '#E8ECF2'; g.fill();
  if (so.mugs) for (let i = 0; i < so.mugs; i++) { const mx = 860 + i * 70; rr(g, mx, FLOOR - I(42) - 14 - I(4), I(3), I(4), 4); g.fillStyle = '#FAFAF6'; g.fill(); }
}
export const dinerStools = (xs) => (g) => { for (const x of xs) { line(g, [[x, FLOOR], [x, FLOOR - I(30) + 10]], '#8D939B', 12); ell(g, x, FLOOR, 60, 10, 0, '#8D939B'); rr(g, x - 50, FLOOR - I(30) - 6, 100, 22, 10); g.fillStyle = '#E8473B'; g.fill(); scaleMark(g, 'stool', I(30), { base: FLOOR, s0: 1 }); } };
// ---------- MUSEUM (the glass case under a spotlight) ----------
function drawMuseum(g, tl, v, so, t) {
  g.fillStyle = '#2A2A33'; g.fillRect(-800, -900, 3600, FLOOR + 900); g.fillStyle = '#4A4A55'; g.fillRect(-800, FLOOR, 3600, 800); const cx = 1100; g.save(); g.globalAlpha = 0.18; poly(g, [[cx - 60, -400], [cx + 60, -400], [cx + 380, FLOOR], [cx - 380, FLOOR]], '#FFF6D8'); g.restore();
  rr(g, cx - 200, FLOOR - I(36), 400, I(36), 4); g.fillStyle = '#E8ECF2'; g.fill(); g.save(); g.globalAlpha = 0.25; rr(g, cx - 200, FLOOR - I(60), 400, I(24), 4); g.fillStyle = '#BFE3FF'; g.fill(); g.restore(); g.lineWidth = 3; g.strokeStyle = '#DDEFFF'; g.strokeRect(cx - 200, FLOOR - I(60), 400, I(24));
  poly(g, [[cx - 70, FLOOR - I(36) - 4], [cx + 60, FLOOR - I(36) - 10], [cx + 80, FLOOR - I(36) - 70], [cx - 50, FLOOR - I(36) - 80]], '#FAF4E4'); for (let i = 0; i < 3; i++) line(g, [[cx - 40, FLOOR - I(36) - 30 - i * 14], [cx + 50, FLOOR - I(36) - 34 - i * 14]], '#5A5E68', 2);
  scaleMark(g, 'museumCase', I(60), { base: FLOOR, s0: 1 }); rr(g, cx - 150, FLOOR - I(20), 300, 60, 4); g.fillStyle = '#16161A'; g.fill(); txt(g, so.label || 'SIGNED ON A NAPKIN, 2000', cx, FLOOR - I(20) + 30, 22, '#FFD21F', { fit: 280 });
  WSETS.museum.caseAt = [cx, FLOOR - I(48), 160];
}
Object.assign(WSETS, {
  field: { floor: FLOOR, bounds: [-600, 15200, FLOOR + 700, -2300], anchors: { screen: (sc, t, c) => { const A = WSETS.field.screenAt; return A && abs(A[0] - c.x) < 960 / c.z ? A : [c.x, c.y - 300 / c.z, 110 / c.z]; } }, draw: drawField },
  home: { floor: FLOOR, bounds: [-600, 2700, FLOOR + 500, -700], anchors: { clock: () => WSETS.home.clockAt || [520, 680, 60], cal: () => WSETS.home.calAt || [400, 400, 70], window: [180, 420, 150] }, draw: drawHome },
  kitchen9: { floor: FLOOR, bounds: [-600, 2600, FLOOR + 500, -700], anchors: { fridge: () => WSETS.kitchen9.fridgeAt || [1645, 460, 90], window: [1160, 460, 160] }, draw: drawKitchen },
  yard: { floor: FLOOR, bounds: [-900, 2900, FLOOR + 500, -1100], anchors: { goal: () => WSETS.yard.goalAt || [1540, 700, 140], sky: [1200, 0, 200] }, draw: drawYard },
  den: { floor: FLOOR, bounds: [-600, 2700, FLOOR + 500, -700], anchors: { gloves: () => WSETS.den.glovesAt || [335, 400, 90] }, draw: drawDen },
  road: { floor: FLOOR + 40, bounds: [-2000, 12000, FLOOR + 400, -1200], anchors: { sun: (sc, t, c) => [c.x + 600, 300, 120] }, draw: drawRoad },
  diner: { floor: FLOOR, bounds: [-600, 2600, FLOOR + 500, -500], anchors: { clock: () => WSETS.diner.clockAt || [1200, 170, 110] }, draw: drawDiner },
  museum: { floor: FLOOR, bounds: [-400, 2600, FLOOR + 500, -600], anchors: { glass: () => WSETS.museum.caseAt || [1100, 500, 160] }, draw: drawMuseum },
});
export { KEYS };
