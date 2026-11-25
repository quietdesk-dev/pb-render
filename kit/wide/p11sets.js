// kit/wide/p11sets.js: the p11 sets (Bolt time loop), real size (sizes.js inches x IN px). draw(g, tl, view, so, t): view = the visible world
// rect (for culling the 100 m track), so = scene options (night, screen text, clock text, blocks, excite, school, old, tv, spill ...).
// TRACK: eight lanes west -> east = screen left -> right, the camera on the infield side (lane 1 nearest); the stands, the big screen and the
// host's stage on the far (north) side beyond lane 8; the finish at 100 m with the photo-finish pole on the north side. 1 m = TRK.PXM px.
import { rr, circ, ell, poly, line, lg, rg, glow, shade, rng } from '../engine.js';
import { PX, U_IN, scaleMark } from './people.js';
import { WSETS, FLOOR, IN } from './wsets.js';
const { sin, cos, PI, max, min, floor, abs } = Math;
const I = (n) => n * IN;
// key set pieces (a TV, the clock, the big screen, the scoreboard): their screen boxes are logged so no graphic is placed over them
export const KEYS = { on: false, log: [] };
// keyBox kind (boss, p12): 'story' = a screen/sign whose text the plot uses (KEY-PROP-IN-FRAME checks it); 'bg' = decor (posters, calendars, photos, mirrors): no check
export const KEY_BG = /poster|calendar|photo|mirror|picture|painting|sticky|note wall|frame|bus stop|bus-stop|the tv|clock|the counter|the sign$/i;
export const keyBox = (g, x0, y0, x1, y1, name, kind) => { if (!KEYS.on) return; const m = g.getTransform(), P = (x, y) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f], a = P(x0, y0), b = P(x1, y1); KEYS.log.push([Math.round(Math.min(a[0], b[0])), Math.round(Math.min(a[1], b[1])), Math.round(Math.max(a[0], b[0])), Math.round(Math.max(a[1], b[1])), name, 0, kind || (KEY_BG.test(name) ? 'bg' : 'story')]); };
export const mk = (g, name, px, x, base, far = false) => { g.save(); g.translate(x, base); scaleMark(g, name, px, { base, far }); g.restore(); };
export const txt = (g, s, x, y, px, col, o = {}) => { g.save(); g.font = `${o.w || 900} ${px}px ${o.font || '"Arial Black", Arial'}`; if (o.fit) { const w = g.measureText(s).width; if (w > o.fit) { px *= o.fit / w; g.font = `${o.w || 900} ${px}px ${o.font || '"Arial Black", Arial'}`; } }   // o.fit: text on a board/screen shrinks to fit it (v3)
  g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; if (o.sw) { g.lineJoin = 'round'; g.lineWidth = px * o.sw; g.strokeStyle = o.sc || '#0E1222'; g.strokeText(s, x, y); } g.fillStyle = col; g.fillText(s, x, y); g.restore(); };
export const TRK = { PXM: 39.37 * IN, X0: 0, laneY: (L) => 984 - (L - 1) * 27, laneS: (L) => 1 - (L - 1) * 0.04, x: (m) => m * 39.37 * IN };
const LY0 = TRK.laneY(8) - 18, LY1 = TRK.laneY(1) + 22;   // the track band (far edge .. near edge)
const SKIN = ['#E9B98F', '#7A4E35', '#C68A5E', '#5B3A28', '#F1C9A5', '#9C6644'], SHIRT = ['#E8473B', '#F7C626', '#2F7FD8', '#FFFFFF', '#5DBB46', '#F2A0B8', '#FF8A3D', '#0E8F3E', '#FFD21F', '#1E1E22'];
// a crowd in rows: blobs with heads that bob; phones up; flags (Jamaica: green-gold-black, plain); o.excite 0..1 = they stand + throw arms up
export function crowd(g, x0, x1, yTop, rows, rowH, t, v, o = {}) { const r = rng(o.seed || 5), ex = o.excite || 0, sp = o.sp || 30, sk = o.s || 1;
  for (let row = 0; row < rows; row++) { const y = yTop + row * rowH, s = sk * (0.82 + row * 0.03); g.fillStyle = o.bench || (row % 2 ? '#3A4560' : '#323C55'); g.fillRect(max(x0, v.x0 - 60), y + 16 * s, min(x1, v.x1 + 60) - max(x0, v.x0 - 60), 12 * s);
    const a0 = max(x0, floor((v.x0 - 60) / sp) * sp), a1 = min(x1, v.x1 + 60);
    for (let x = a0 + (row % 2) * sp * 0.5; x < a1; x += sp) { const k = (Math.round(x / sp) * 7 + row * 13) % 97, hop = (max(0, sin(t * (5 + (k % 5)) + k)) * 3 + ex * max(0, sin(t * 9 + k)) * 8) * s, up = ex > 0.4 && k % 3 === 0;
      const col = SHIRT[k % SHIRT.length], skin = SKIN[k % SKIN.length], bx = x, by = y - hop;
      rr(g, bx - 9 * s, by - 6 * s, 18 * s, 22 * s, 6 * s); g.fillStyle = col; g.fill(); circ(g, bx, by - 14 * s, 8 * s, skin);
      if (up) { line(g, [[bx - 7 * s, by - 2 * s], [bx - 13 * s, by - 26 * s]], col, 4.5 * s); line(g, [[bx + 7 * s, by - 2 * s], [bx + 13 * s, by - 26 * s]], col, 4.5 * s); }
      else if (k % 9 === 0) { line(g, [[bx + 6 * s, by], [bx + 10 * s, by - 24 * s]], col, 4.5 * s); rr(g, bx + 6 * s, by - 36 * s, 8 * s, 13 * s, 1.5 * s); g.fillStyle = '#1B1F2A'; g.fill(); rr(g, bx + 7.5 * s, by - 34.5 * s, 5 * s, 10 * s, 1 * s); g.fillStyle = o.night ? '#F4F8FF' : '#8FB8E8'; g.fill(); if (o.night) glow(g, bx + 10 * s, by - 30 * s, 26 * s, '#FFFFFF', 0.35); }
      else if (k % 13 === 0) { const w = sin(t * 4 + k) * 6 * s; line(g, [[bx + 8 * s, by + 6 * s], [bx + 8 * s, by - 44 * s]], '#D9D9D9', 2 * s); const jm = !o.flag && k % 2 === 0; g.save(); g.translate(bx + 8 * s, by - 44 * s); poly(g, [[0, 0], [34 * s, w], [34 * s, 20 * s + w], [0, 20 * s]], jm ? '#0E8F3E' : o.flag === 'arg' ? '#86C5EE' : '#2F7FD8'); if (o.flag === 'arg') { poly(g, [[0, 6.7 * s], [34 * s, 6.7 * s + w], [34 * s, 13.3 * s + w], [0, 13.3 * s]], '#FFFFFF'); circ(g, 17 * s, 10 * s + w / 2, 2.2 * s, '#F7C626'); } if (jm) { line(g, [[0, 0], [34 * s, 20 * s + w]], '#FFD21F', 4 * s); line(g, [[0, 20 * s], [34 * s, w]], '#FFD21F', 4 * s); poly(g, [[0, 3 * s], [14 * s, 10 * s + w * 0.4], [0, 17 * s]], '#16161A'); } g.restore(); } } } }
export function sky(g, v, top, bot, a, b) { g.fillStyle = lg(g, 0, top, 0, bot, [[0, a], [1, b]]); g.fillRect(v.x0 - 10, top, v.x1 - v.x0 + 20, bot - top); }
export function clouds(g, v, t, y, p = 0.08, night = false) { if (night) return; const r = rng(9); for (let i = 0; i < 14; i++) { const cx = (i * 1400 + r() * 900 + t * 12) % 19600 + floor(v.x0 * (1 - p) / 19600) * 19600 + v.x0 * p, cy = y + r() * 160, s = 0.8 + r() * 0.9; g.save(); g.translate(cx, cy); g.scale(s, s); g.fillStyle = '#FFFFFF'; for (const [a, b, c] of [[-60, 10, 40], [-15, -12, 55], [40, 0, 45], [80, 15, 32]]) { g.beginPath(); g.arc(a, b, c, 0, 2 * PI); g.fill(); } g.restore(); } }
export function birds(g, v, t, y) { for (let i = 0; i < 3; i++) { const x = v.x0 + ((t * (90 + i * 30) + i * 700) % (v.x1 - v.x0 + 400)) - 200, yy = y + i * 40 + 10 * sin(t * 2 + i), f = sin(t * 9 + i) * 8; line(g, [[x - 12, yy - f], [x, yy], [x + 12, yy - f]], '#2A2F3E', 3); } }
// ---------- TRACK ----------
function drawTrack(g, tl, v, so, t) {
  const night = !!so.night, old = !!so.old, school = !!so.school, X = TRK.x, fin = X(100);
  sky(g, v, -2200, 520, night ? '#0B1230' : '#3F9BEA', night ? '#25305A' : '#CFE9FF'); clouds(g, v, t, -260, 0.08, night); if (!night) birds(g, v, t, -120);
  if (!school && !old) {   // the huge main stadium rising behind (parallax 0.2: far away)
    const p = 0.2, ox = v.x0 * (1 - p) + v.x1 * 0, cx = X(55) * p + (v.x0 + v.x1) / 2 * (1 - p); g.save(); g.fillStyle = night ? '#1E2740' : '#C9D3E0'; g.beginPath(); g.moveTo(cx - 5200, 470); g.quadraticCurveTo(cx, -300, cx + 5200, 470); g.closePath(); g.fill();
    g.strokeStyle = night ? '#3A4870' : '#E9EEF5'; g.lineWidth = 26; g.beginPath(); g.moveTo(cx - 4800, 300); g.quadraticCurveTo(cx, -360, cx + 4800, 300); g.stroke(); for (let i = -6; i <= 6; i++) line(g, [[cx + i * 700, 470], [cx + i * 620, -10 + abs(i) * 50]], night ? '#2A3658' : '#B5C0D0', 8);
    if (night) for (let i = 0; i < 60; i++) circ(g, cx - 4000 + i * 140, 120 + (i % 5) * 50, 3, 'rgba(255,255,255,0.7)'); g.restore(); mk(g, 'the main stadium (far)', 0, cx, 470, true); void ox; }
  if (school) { g.fillStyle = '#7FB069'; g.fillRect(v.x0 - 10, 380, v.x1 - v.x0 + 20, 300); for (let x = floor(v.x0 / 260) * 260; x < v.x1 + 260; x += 260) { circ(g, x, 420, 90, '#4F8A3C'); circ(g, x + 60, 450, 70, '#5E9C48'); } mk(g, 'trees (far)', 0, v.x0 + 500, 500, true); }
  // the concourse behind the track (the whole length): a wall, a green bank, small trees
  if (!old) { g.fillStyle = night ? '#141B30' : school ? '#8FBF73' : '#AFC0D2'; g.fillRect(v.x0 - 10, 460, v.x1 - v.x0 + 20, LY0 - 455); g.fillStyle = night ? '#1E2A44' : '#6FB45A'; g.fillRect(v.x0 - 10, LY0 - 120, v.x1 - v.x0 + 20, 125);
    for (let x = floor(v.x0 / 520) * 520; x < v.x1 + 520; x += 520) { line(g, [[x + 60, LY0 - 110], [x + 60, LY0 - 230]], '#6E4A2E', 12); circ(g, x + 60, LY0 - 270, 70, night ? '#22324A' : '#4F8A3C'); circ(g, x + 110, LY0 - 240, 50, night ? '#26384F' : '#5E9C48'); } mk(g, 'trees (far)', 0, v.x0 + 300, LY0 - 110, true); }
  else { g.fillStyle = '#A89A84'; g.fillRect(v.x0 - 10, 400, v.x1 - v.x0 + 20, LY0 - 395); }
  // the stands (north side): small stands near the finish (the warm-up end is open: cones, a water table, a fence)
  // v2 (boss): stands behind every race shot, the whole length
  const sx0 = school ? X(20) : X(-12), sx1 = school ? X(80) : X(108), sTop = old ? 470 : 520;
  g.fillStyle = night ? '#1A2238' : old ? '#8A7A62' : '#2E3A55'; g.fillRect(max(sx0, v.x0 - 50), sTop - 40, min(sx1, v.x1 + 50) - max(sx0, v.x0 - 50), LY0 - sTop + 40);
  if (sx1 > v.x0 && sx0 < v.x1) crowd(g, sx0 + 30, sx1 - 30, sTop, school ? 4 : old ? 7 : 8, 30, t, v, { excite: so.excite || 0, night, seed: 3, bench: old ? '#6E5E48' : null });
  mk(g, 'stands crowd (far)', 0, (sx0 + sx1) / 2, sTop + 200, true);
  rr(g, sx0 - 20, LY0 - 46, sx1 - sx0 + 40, 30, 3); g.fillStyle = night ? '#3A4560' : '#E8ECF2'; g.fill();
  // the front-row rail (Grandpa's spot by the finish) + ad-free boards
  for (let x = max(sx0, floor(v.x0 / 400) * 400); x < min(sx1, v.x1 + 400); x += 400) { rr(g, x, LY0 - 70, 380, 26, 3); g.fillStyle = ['#0E8F3E', '#FFD21F', '#2F7FD8', '#E8473B'][abs(floor(x / 400)) % 4]; g.fill(); }
  if (!school && !old) {   // the big screen (north, near the finish) + the host's stage + the photo-finish pole
    const bx = X(51), bw = 1100, bh = 620, by = 150 - bh;   // v2: smaller + higher (a low race camera never shows it half cut) line(g, [[bx + 200, by + bh], [bx + 200, sTop]], '#8D939B', 24); line(g, [[bx + bw - 200, by + bh], [bx + bw - 200, sTop]], '#8D939B', 24);
    rr(g, bx - 24, by - 24, bw + 48, bh + 48, 16); g.fillStyle = '#1B1F2A'; g.fill(); rr(g, bx, by, bw, bh, 8); g.fillStyle = night ? '#0E1A3A' : '#10224A'; g.fill();
    g.save(); g.beginPath(); g.rect(bx, by, bw, bh); g.clip(); if (so.screenDraw) so.screenDraw(g, bx, by, bw, bh, tl); else { const s = so.screen || ['WORLD RECORD', '9.58']; txt(g, s[0], bx + bw / 2, by + bh * 0.3, 88, '#FFFFFF', { fit: bw - 80 }); txt(g, s[1], bx + bw / 2, by + bh * 0.66, 240, '#FFD21F', { fit: bw - 80 }); } g.restore();
    glow(g, bx + bw / 2, by + bh / 2, 900, '#9FC3FF', night ? 0.25 : 0.1); mk(g, 'big screen (far)', 0, bx + bw / 2, by + bh, true); keyBox(g, bx - 24, by - 24, bx + bw + 24, by + bh + 24, 'the big screen');
    WSETS.track.screenAt = [bx + bw / 2, by + bh / 2, 320];
    // the host's stage (24 in) just past the finish, north side, in front of the stands
    const hs = X(34.5), hy = TRK.laneY(8) - 30, hsw = I(96) * 0.72; rr(g, hs, hy - I(24) * 0.72, hsw, I(24) * 0.72, 4); g.fillStyle = '#C0392B'; g.fill(); rr(g, hs, hy - I(24) * 0.72, hsw, 10, 3); g.fillStyle = '#E8ECF2'; g.fill(); g.save(); g.translate(hs + hsw / 2, hy); scaleMark(g, 'hostStage', I(24) * 0.72, { s0: 0.72 }); g.restore();
    WSETS.track.stageTop = [hs + hsw / 2, hy - I(24) * 0.72];
    const pole = fin + 40, py = TRK.laneY(8) - 26; line(g, [[pole, py], [pole, py - I(84) * 0.72]], '#3A3F4A', 9); rr(g, pole - 30, py - I(84) * 0.72 - 40, 60, 44, 6); g.fillStyle = '#1B1F2A'; g.fill(); circ(g, pole + 26, py - I(84) * 0.72 - 18, 10, '#6FA8FF');
  }
  if (!school) {   // the warm-up area (west end): cones, a water table, two staff carrying water
    for (const m of [-14, -11, -8]) { const x = X(m); poly(g, [[x - 16, LY0 - 10], [x + 16, LY0 - 10], [x + 6, LY0 - 46], [x - 6, LY0 - 46]], '#FF8A3D'); }
    const wx = X(-20); rr(g, wx, LY0 - 80, 260, 12, 3); g.fillStyle = '#F4F4F4'; g.fill(); line(g, [[wx + 20, LY0 - 70], [wx + 20, LY0 - 10]], '#9AA0A8', 6); line(g, [[wx + 240, LY0 - 70], [wx + 240, LY0 - 10]], '#9AA0A8', 6); for (let i = 0; i < 6; i++) rr(g, wx + 30 + i * 36, LY0 - 116, 18, 36, 5), g.fillStyle = 'rgba(150,215,255,0.9)', g.fill(); }
  // the track: eight lanes, white lines, lane numbers, the start line (0 m), chalk marks at 30 m, the finish line (100 m)
  const a = v.x0 - 20, b = v.x1 + 20; g.fillStyle = night ? '#7A2E22' : old ? '#9A9088' : '#C8553D'; g.fillRect(a, LY0, b - a, LY1 - LY0);
  for (let L = 0; L <= 8; L++) { const y = L === 0 ? LY1 : TRK.laneY(L) - 13.5; line(g, [[a, y], [b, y]], 'rgba(255,255,255,0.92)', L === 0 || L === 8 ? 5 : 3.2); }
  const ly = (L) => TRK.laneY(L);
  const vline = (x, w = 9, col = '#FFFFFF') => { if (x < a - 100 || x > b + 100) return; g.save(); g.lineWidth = w; g.strokeStyle = col; g.beginPath(); g.moveTo(x - 8, LY0); g.lineTo(x + 10, LY1); g.stroke(); g.restore(); };
  vline(X(0)); vline(fin, 12); if (!old) { g.save(); g.globalAlpha = 0.85; for (let L = 1; L <= 8; L++) txt(g, String(L), X(-1.2), ly(L), 22, '#FFFFFF', { w: 900 }); g.restore(); }
  for (let m = 10; m < 100; m += 10) { const x = X(m); if (x < a - 300 || x > b + 300) continue; rr(g, x - 26, LY1 + 22, 52, 34, 4); g.fillStyle = '#F4F4F4'; g.fill(); txt(g, String(m), x, LY1 + 40, 22, '#16161A'); }
  for (const L of [1, 5]) { const x = X(30); if (x > a - 200 && x < b + 200) { line(g, [[x - 6, ly(L) - 12], [x + 6, ly(L) + 12]], '#FFFFFF', 4); } }
  if (!old && X(30) > a - 200 && X(30) < b + 200) { const x = X(30) - 70, y = LY1 + 30; poly(g, [[x - 26, y + 10], [x + 26, y + 10], [x + 7, y + 10 - I(12)], [x - 7, y + 10 - I(12)]], '#FF8A3D'); g.save(); g.translate(x, y + 10); scaleMark(g, 'cone', I(12), { s0: 1 }); g.restore(); txt(g, '30 m', x + 70, y + 60, 26, '#FFFFFF', { sw: 0.2 }); }
  // starting blocks (so.blocks: [{m, lane}])
  for (const B of so.blocks || []) { const x = X(B.m) - 40, y = ly(B.lane), s = TRK.laneS(B.lane); if (x < a - 300 || x > b + 300) continue; g.save(); g.translate(x, y); g.scale(s, s); rr(g, -I(30) + 30, -6, I(30), 8, 2); g.fillStyle = '#9AA0A8'; g.fill();
    for (const px of [-I(8), -I(22)]) { poly(g, [[px, 0], [px + 16, 0], [px + 6, -I(7)], [px - 4, -I(7)]], '#E23B3B'); } g.restore(); mk(g, 'blockPedal', I(7) * s, x, y); }
  // the infield (south): grass, a low fence, a photographer kneeling (never in a lane)
  g.fillStyle = night ? '#1E4A2A' : old ? '#7E8A74' : '#5FB84E'; g.fillRect(a, LY1, b - a, 1400); for (let x = floor(a / 400) * 400; x < b; x += 400) { g.fillStyle = night ? '#215030' : '#6CC65A'; g.fillRect(x, LY1, 200, 1400); }
  line(g, [[a, LY1 + 120], [b, LY1 + 120]], '#E8ECF2', 6); for (let x = floor(a / 120) * 120; x < b; x += 120) line(g, [[x, LY1 + 120], [x, LY1 + 74]], '#E8ECF2', 5);
}
// ---------- HOTEL ROOM (bed side-on: the headboard at the left, the person's feet toward the TV at the right) ----------
export const HOTEL = { bedX0: 640, bedX1: 1380, hipX: 830, winX: 140, tvX: 1700, clockX: 560, binX: 2060, doorX: 2180 };
function drawHotel(g, tl, v, so, t) {
  const night = !!so.night, y0 = -700; g.fillStyle = night ? '#2C3350' : '#EFE3CF'; g.fillRect(-700, y0, 3400, FLOOR - y0); g.fillStyle = night ? '#232A44' : '#E2D3BA'; g.fillRect(-700, FLOOR - 120, 3400, 120);
  rr(g, -700, FLOOR - I(5), 3400, I(5), 0); g.fillStyle = night ? '#3B4466' : '#FFFFFF'; g.fill(); g.fillStyle = night ? '#3A2E2A' : '#9C6B47'; g.fillRect(-700, FLOOR, 3400, 700);
  // the window over Berlin rooftops (curtain breathing)
  const wx = HOTEL.winX, wy = 300, ww = I(36) * 1.1, wh = I(36); rr(g, wx - 16, wy - 16, ww + 32, wh + 32, 6); g.fillStyle = '#FFFFFF'; g.fill(); g.save(); g.beginPath(); g.rect(wx, wy, ww, wh); g.clip();
  g.fillStyle = lg(g, 0, wy, 0, wy + wh, night ? [[0, '#0A1030'], [1, '#2A3560']] : [[0, '#5BB8F5'], [1, '#D8F0FF']]); g.fillRect(wx, wy, ww, wh);
  for (let i = 0; i < 6; i++) { const rx = wx + i * 64 - 20, rh = 90 + (i * 37) % 70; poly(g, [[rx, wy + wh], [rx, wy + wh - rh], [rx + 30, wy + wh - rh - 30], [rx + 60, wy + wh - rh], [rx + 60, wy + wh]], night ? '#141A33' : ['#C0504A', '#9A6A50', '#B85C48'][i % 3]); if (night) for (let k = 0; k < 3; k++) rr(g, rx + 10 + k * 16, wy + wh - rh + 20, 8, 10, 1), g.fillStyle = '#FFD98A', g.fill(); }
  if (night) circ(g, wx + ww - 60, wy + 70, 26, '#F4F1E0'); g.restore(); line(g, [[wx + ww / 2, wy], [wx + ww / 2, wy + wh]], '#FFFFFF', 8); line(g, [[wx, wy + wh / 2], [wx + ww, wy + wh / 2]], '#FFFFFF', 8);
  const br = sin(t * 0.9) * 14; g.fillStyle = night ? '#5A4A78' : '#7FB3D5'; g.beginPath(); g.moveTo(wx + ww + 10, wy - 30); g.quadraticCurveTo(wx + ww + 60 + br, wy + wh * 0.5, wx + ww + 30 + br * 1.4, wy + wh + 40); g.lineTo(wx + ww + 90 + br, wy + wh + 40); g.quadraticCurveTo(wx + ww + 110, wy + wh * 0.4, wx + ww + 80, wy - 30); g.closePath(); g.fill();
  mk(g, 'window', wh, wx + ww / 2, wy + wh, false);
  // nightstand + the red-digit clock + the remote
  const nx = HOTEL.clockX - 70, nt = FLOOR - I(24); rr(g, nx, nt, 150, I(24), 4); g.fillStyle = '#8A5A34'; g.fill(); rr(g, nx + 10, nt + 40, 130, 8, 2); g.fillStyle = '#6E4428'; g.fill(); mk(g, 'nightstand', I(24), nx + 75, FLOOR);
  rr(g, HOTEL.clockX - 40, nt - I(4), 80, I(4), 6); g.fillStyle = '#16161A'; g.fill(); keyBox(g, HOTEL.clockX - 44, nt - I(4) - 4, HOTEL.clockX + 44, nt + 2, 'the clock'); txt(g, (typeof so.clock === 'function' ? so.clock(tl) : so.clock) || '7:00', HOTEL.clockX, nt - I(2), 22, '#FF3B30', { font: 'Consolas, monospace', w: 700 }); glow(g, HOTEL.clockX, nt - I(2), 90, '#FF3B30', night ? 0.35 : 0.12); mk(g, 'alarmClock', I(4), HOTEL.clockX, nt);
  rr(g, nx + 100, nt - 6, 40, 6, 2); g.fillStyle = '#26282E'; g.fill();
  WSETS.hotel.clockAt = [HOTEL.clockX, nt - I(2), 60];
  // the bed: headboard (left), mattress 24 in, a pillow, the duvet drawn by the person's pose (lieBed)
  const b0 = HOTEL.bedX0, b1 = HOTEL.bedX1, mt = FLOOR - I(24); rr(g, b0 - 30, FLOOR - I(44), 40, I(44), 6); g.fillStyle = '#6E4428'; g.fill(); mk(g, 'headboard', I(44), b0 - 10, FLOOR);
  rr(g, b0, mt + 40, b1 - b0, I(24) - 40, 4); g.fillStyle = '#7A5638'; g.fill(); rr(g, b0, mt, b1 - b0, 48, 12); g.fillStyle = '#FAFAF6'; g.fill(); rr(g, b0 + 10, mt - 26, 150, 34, 14); g.fillStyle = '#FFFFFF'; g.fill(); g.lineWidth = 2; g.strokeStyle = '#DCD6C8'; g.stroke();
  if (!so.covers) { rr(g, b0 + 220, mt - 6, b1 - b0 - 230, 30, 10); g.fillStyle = so.duvet || '#F4F1EA'; g.fill(); } mk(g, 'bed', I(24), (b0 + b1) / 2, FLOOR);
  // the TV on the wall opposite the bed (always moving: the replay)
  const tx = HOTEL.tvX, ty = 300, tw = I(37), th = I(21); keyBox(g, tx - 10, ty - 10, tx + tw + 10, ty + th + 10, 'the TV'); rr(g, tx - 10, ty - 10, tw + 20, th + 20, 8); g.fillStyle = '#16161A'; g.fill(); g.save(); g.beginPath(); g.rect(tx, ty, tw, th); g.clip(); tvReplay(g, tx, ty, tw, th, t, so.tv); g.restore(); glow(g, tx + tw / 2, ty + th / 2, 420, '#9FC3FF', night ? 0.3 : 0.08); mk(g, 'tv', th, tx + tw / 2, ty + th, false);
  WSETS.hotel.tvAt = [tx + tw / 2, ty + th / 2, 120];
  rr(g, tx - 20, FLOOR - I(30), tw + 40, I(30), 4); g.fillStyle = '#8A5A34'; g.fill();
  // the trash can + the door (a real door in a real frame)
  const bx = HOTEL.binX; poly(g, [[bx - 40, FLOOR - I(14)], [bx + 40, FLOOR - I(14)], [bx + 32, FLOOR], [bx - 32, FLOOR]], '#6E7480'); rr(g, bx - 44, FLOOR - I(14) - 6, 88, 10, 3); g.fillStyle = '#8D939B'; g.fill(); mk(g, 'trashCan', I(14), bx, FLOOR);
  WSETS.hotel.binTop = [bx, FLOOR - I(14)];
  const dx = HOTEL.doorX; rr(g, dx - 12, FLOOR - I(80) - 12, I(36) + 24, I(80) + 12, 3); g.fillStyle = '#FFFFFF'; g.fill(); rr(g, dx, FLOOR - I(80), I(36), I(80), 2); g.fillStyle = '#A86A40'; g.fill(); circ(g, dx + 30, FLOOR - I(36), 8, '#E7C24A'); mk(g, 'door', I(80), dx + I(18), FLOOR);
  if (!night) glow(g, wx + ww / 2, FLOOR - 40, 700, '#FFF1C8', 0.18); else glow(g, HOTEL.clockX, nt, 260, '#FF3B30', 0.12);
}
// the TV replay: last night's final, a few running figures + "9.58" (so.tv: 'replay' | 'news' | 'off')
function tvReplay(g, x, y, w, h, t, mode = 'replay') {
  if (mode === 'off') { g.fillStyle = '#0B0D12'; g.fillRect(x, y, w, h); return; }
  g.fillStyle = '#C8553D'; g.fillRect(x, y + h * 0.55, w, h * 0.45); g.fillStyle = '#2E3A55'; g.fillRect(x, y, w, h * 0.55); for (let i = 0; i < 30; i++) circ(g, x + ((i * 47 + t * 40) % w), y + 30 + (i % 4) * 18, 6, SHIRT[i % 10]);
  if (mode === 'news') { rr(g, x + 10, y + h - 60, w - 20, 44, 4); g.fillStyle = '#E8473B'; g.fill(); txt(g, 'BOLT: 200 m THURSDAY', x + w / 2, y + h - 38, 22, '#FFFFFF', { fit: w - 40 }); return; }
  for (let i = 0; i < 5; i++) { const rx = x + ((t * (60 + i * 8) + i * 50) % (w + 60)) - 30, ry = y + h * 0.62 + i * 14, ph = t * 12 + i; line(g, [[rx, ry - 26], [rx, ry - 8]], i === 2 ? '#FFD21F' : '#E9E9E9', 8); line(g, [[rx, ry - 8], [rx + 8 * sin(ph), ry + 6]], '#1C1C1E', 4); line(g, [[rx, ry - 8], [rx - 8 * sin(ph), ry + 6]], '#1C1C1E', 4); circ(g, rx, ry - 32, 6, '#16161A'); }
  rr(g, x + w - 150, y + 12, 136, 54, 6); g.fillStyle = 'rgba(14,18,38,0.85)'; g.fill(); txt(g, '9.58', x + w - 82, y + 40, 40, '#FFD21F', { fit: 120 });
}
// ---------- BREAKFAST ROOM ----------
export const BREAK = { tableX: 980, doorX: 120, buffetX: 1520, juice: [520, 3.1] };
function drawBreakfast(g, tl, v, so, t) {
  const y0 = -700; g.fillStyle = '#F6EAD6'; g.fillRect(-700, y0, 3400, FLOOR - y0); g.fillStyle = '#B98A5E'; g.fillRect(-700, FLOOR, 3400, 700); for (let x = -700; x < 2700; x += 120) line(g, [[x, FLOOR], [x - 60, FLOOR + 700]], 'rgba(0,0,0,0.06)', 3);
  // the big window on a street with trees
  const wx = 500, wy = 160, ww = 1500, wh = 470; rr(g, wx - 14, wy - 14, ww + 28, wh + 28, 6); g.fillStyle = '#FFFFFF'; g.fill(); g.save(); g.beginPath(); g.rect(wx, wy, ww, wh); g.clip();
  g.fillStyle = lg(g, 0, wy, 0, wy + wh, [[0, '#7CC4F5'], [1, '#DDF2FF']]); g.fillRect(wx, wy, ww, wh); g.fillStyle = '#B9C2CF'; g.fillRect(wx, wy + wh - 90, ww, 90);
  for (let i = 0; i < 6; i++) { const tx = wx + 80 + i * 260, s = sin(t * 1.1 + i) * 6; line(g, [[tx, wy + wh - 90], [tx, wy + wh - 220]], '#6E4A2E', 14); circ(g, tx + s, wy + wh - 270, 80, '#5E9C48'); circ(g, tx + 50 + s, wy + wh - 240, 60, '#4F8A3C'); }
  const cx = wx + ((t * 160) % (ww + 400)) - 200; rr(g, cx, wy + wh - 70, 170, 50, 14); g.fillStyle = '#E8473B'; g.fill(); circ(g, cx + 36, wy + wh - 20, 14, '#1E1E22'); circ(g, cx + 134, wy + wh - 20, 14, '#1E1E22');
  g.restore(); for (let k = 1; k < 3; k++) line(g, [[wx + k * ww / 3, wy], [wx + k * ww / 3, wy + wh]], '#FFFFFF', 10);
  // the doorway to the lobby (a real opening)
  const dx = BREAK.doorX; rr(g, dx - 14, FLOOR - I(80) - 14, I(36) + 28, I(80) + 14, 3); g.fillStyle = '#FFFFFF'; g.fill(); rr(g, dx, FLOOR - I(80), I(36), I(80), 1); g.fillStyle = '#C9B89A'; g.fill(); mk(g, 'door', I(80), dx + I(18), FLOOR);
  // the buffet counter (36 in) + the coffee machine (steam) + a TV over the buffet
  const bx = BREAK.buffetX; rr(g, bx, FLOOR - I(36), 560, I(36), 4); g.fillStyle = '#E2D3BA'; g.fill(); rr(g, bx - 8, FLOOR - I(36) - 8, 576, 14, 4); g.fillStyle = '#FFFFFF'; g.fill(); mk(g, 'counter', I(36), bx + 280, FLOOR);
  rr(g, bx + 380, FLOOR - I(36) - 150, 110, 142, 10); g.fillStyle = '#3A3F4A'; g.fill(); for (let i = 0; i < 3; i++) { const u = ((t * 0.5 + i / 3) % 1); g.save(); g.globalAlpha = 0.5 * (1 - u); circ(g, bx + 430 + sin(t * 2 + i) * 10, FLOOR - I(36) - 160 - u * 120, 12 + u * 20, '#FFFFFF'); g.restore(); }
  for (let i = 0; i < 5; i++) { rr(g, bx + 30 + i * 66, FLOOR - I(36) - 30, 50, 22, 8); g.fillStyle = ['#F2C230', '#E8473B', '#F4F1EA', '#FF8A3D', '#5DBB46'][i]; g.fill(); }
  const tx = bx + 120, ty = 40, tw = I(37), th = I(21); keyBox(g, tx - 10, ty - 10, tx + tw + 10, ty + th + 10, 'the TV'); rr(g, tx - 10, ty - 10, tw + 20, th + 20, 8); g.fillStyle = '#16161A'; g.fill(); g.save(); g.beginPath(); g.rect(tx, ty, tw, th); g.clip(); tvReplay(g, tx, ty, tw, th, t, so.tv || 'replay'); g.restore(); mk(g, 'tv', th, tx + tw / 2, ty + th, false);
  // the other tables (white cloths) far back; the juice table where a kid spills at the same moment every loop
  for (const [x, w] of [[380, 160], [1860, 160]]) { rr(g, x - w / 2, FLOOR - I(30) - 10, w, 24, 6); g.fillStyle = '#FFFFFF'; g.fill(); line(g, [[x, FLOOR - I(30) + 10], [x, FLOOR]], '#9AA0A8', 8); mk(g, 'table', I(30), x, FLOOR); }
  const [jx, jt] = BREAK.juice, sp = so.spill ?? jt, u = tl - sp; rr(g, jx - 10, FLOOR - I(30) - 26, 16, 22, 3); g.fillStyle = 'rgba(255,170,60,0.9)'; if (u < 0) g.fill(); else { g.save(); g.translate(jx, FLOOR - I(30) - 6); g.rotate(min(1.4, u * 6)); rr(g, -8, -22, 16, 22, 3); g.fillStyle = 'rgba(255,170,60,0.9)'; g.fill(); g.restore(); g.save(); g.globalAlpha = 0.85; ell(g, jx + 20 + min(40, u * 120), FLOOR - I(30) - 8, min(46, u * 140), 5, 0, '#FFAA3C'); g.restore(); }
  WSETS.breakfast.tvAt = [tx + tw / 2, ty + th / 2, 120];
}
// our round table (30 in) with a white cloth, cups, the sunscreen bottle (so.sunscreen), the Grandpa coffee cup is held by the pose
export function tableItem(x = BREAK.tableX, o = {}) { return (g, tl) => { const top = FLOOR - I(30), jump = o.slapAt != null ? max(0, sin(clamp01((tl - o.slapAt) / 0.25) * PI)) * 6 : 0;
  rr(g, x - 150, top, 300, 22, 6); g.fillStyle = '#FFFFFF'; g.fill(); poly(g, [[x - 150, top + 10], [x + 150, top + 10], [x + 160, top + 70], [x - 160, top + 70]], '#FAFAF6'); line(g, [[x, top + 70], [x, FLOOR]], '#9AA0A8', 10); ell(g, x, FLOOR, 60, 8, 0, '#9AA0A8');
  for (const cx of o.cups || [x - 60, x + 70]) { rr(g, cx - 12, top - 26 - jump, 24, 26, 4); g.fillStyle = '#F4F1EA'; g.fill(); ell(g, cx, top - 2 - jump * 0.5, 22, 5, 0, '#E8E2D4'); }
  if (o.sunscreen && !(o.sunscreenUntil != null && tl > o.sunscreenUntil)) { rr(g, x + 10, top - 58, 22, 58, 6); g.fillStyle = '#FAFAF6'; g.fill(); rr(g, x + 14, top - 70, 14, 14, 3); g.fillStyle = '#FF8A3D'; g.fill(); }
  g.save(); g.translate(x, FLOOR); scaleMark(g, 'table', I(30)); g.restore(); }; }
const clamp01 = (x) => max(0, min(1, x));
// ---------- LAB (diagram backdrop for cutaways) ----------
function drawLab(g, tl, v, so, t) { g.fillStyle = lg(g, 0, v.y0, 0, v.y1, [[0, so.c0 || '#13204A'], [1, so.c1 || '#24407A']]); g.fillRect(v.x0 - 10, v.y0 - 10, v.x1 - v.x0 + 20, v.y1 - v.y0 + 20);
  g.save(); g.globalAlpha = 0.12; for (let x = floor(v.x0 / 120) * 120; x < v.x1; x += 120) line(g, [[x, v.y0], [x, v.y1]], '#FFFFFF', 2); for (let y = floor(v.y0 / 120) * 120; y < v.y1; y += 120) line(g, [[v.x0, y], [v.x1, y]], '#FFFFFF', 2); g.restore();
  if (so.floor !== false) { g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(v.x0 - 10, FLOOR, v.x1 - v.x0 + 20, 8); g.fillStyle = 'rgba(10,16,40,0.35)'; g.fillRect(v.x0 - 10, FLOOR + 8, v.x1 - v.x0 + 20, 900); }
  if (so.draw) so.draw(g, tl, v, t); }
// ---------- OVERHEAD (top-down practice track; the look-back cone) ----------
// so.dots: (tl) => [{lane, m, col, label}] ; so.cone: (tl) => {lane, m, a0, a1, on}
export const OVH = { x: (m) => 160 + m * 16, y: (L) => 820 - (L - 1) * 70 };
function drawOverhead(g, tl, v, so, t) { g.fillStyle = '#5FB84E'; g.fillRect(v.x0 - 10, v.y0 - 10, v.x1 - v.x0 + 20, v.y1 - v.y0 + 20);
  const X = OVH.x, Y = OVH.y; g.fillStyle = '#2E3A55'; g.fillRect(X(-8), Y(8) - 330, X(108) - X(-8), 290); crowd(g, X(30), X(108), Y(8) - 300, 6, 40, t, v, { sp: 34, seed: 7, s: 1.0 }); txt(g, 'STANDS', X(20), Y(8) - 190, 46, '#FFFFFF', { sw: 0.18 });
  g.fillStyle = '#C8553D'; g.fillRect(X(-8), Y(8) - 35, X(108) - X(-8), Y(1) - Y(8) + 70); for (let L = 1; L <= 9; L++) line(g, [[X(-8), Y(L) + 35], [X(108), Y(L) + 35]], '#FFFFFF', 4); line(g, [[X(0), Y(8) - 35], [X(0), Y(1) + 35]], '#FFFFFF', 6); line(g, [[X(100), Y(8) - 35], [X(100), Y(1) + 35]], '#FFFFFF', 10);
  for (let L = 1; L <= 8; L++) txt(g, String(L), X(-4), Y(L), 34, '#FFFFFF'); txt(g, 'FINISH', X(100), Y(1) + 90, 36, '#FFFFFF', { sw: 0.2 });
  if (so.glow) { const L = so.glow; g.save(); g.globalAlpha = 0.35 + 0.2 * sin(t * 5); g.fillStyle = '#FFE46B'; g.fillRect(X(-8), Y(L) - 35, X(108) - X(-8), 70); g.restore(); }
  const C = so.cone && so.cone(tl); if (C && C.on) { const cx = X(C.m), cy = Y(C.lane); g.save(); g.globalAlpha = 0.42; g.fillStyle = '#FFE46B'; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, 1400, C.a0, C.a1); g.closePath(); g.fill(); g.restore(); }
  for (const D of (so.dots ? so.dots(tl) : [])) { const x = X(D.m), y = Y(D.lane); circ(g, x, y, 26, '#16161A'); circ(g, x, y, 22, D.col); txt(g, D.label, x, y - 50, 30, '#FFFFFF', { sw: 0.22 }); } }
// ---------- TRAIN (platform by day/evening -> night carriage) ----------
function drawTrain(g, tl, v, so, t) { const night = !!so.night;
  if (!night) { g.fillStyle = '#C9D3E0'; g.fillRect(v.x0 - 10, -900, v.x1 - v.x0 + 20, 1300); for (let x = floor(v.x0 / 300) * 300; x < v.x1 + 300; x += 300) { line(g, [[x, -900], [x + 150, 200]], '#9AA6B8', 8); } g.fillStyle = 'rgba(190,225,255,0.5)'; g.fillRect(v.x0 - 10, -900, v.x1 - v.x0 + 20, 300);
    // the train beside the platform: a long carriage with windows and one open door (a real opening) at so.door
    const ty = FLOOR - 470; rr(g, -900, ty, 3800, 420, 30); g.fillStyle = '#E9EEF5'; g.fill(); g.fillStyle = '#E8473B'; g.fillRect(-900, ty + 330, 3800, 34); for (let x = -860; x < 2900; x += 260) { rr(g, x, ty + 70, 190, 130, 14); g.fillStyle = '#3A4766'; g.fill(); }
    const dx = so.door ?? 1500; rr(g, dx, ty + 60, 170, 360, 6); g.fillStyle = '#E8C97A'; g.fill(); rr(g, dx - 160, ty + 60, 150, 360, 6); g.fillStyle = '#CDD5E0'; g.fill(); WSETS.train.doorAt = [dx + 85, ty + 240, 120];
    g.fillStyle = '#B9B2A2'; g.fillRect(v.x0 - 10, FLOOR - 50, v.x1 - v.x0 + 20, 50); g.fillStyle = '#9A9284'; g.fillRect(v.x0 - 10, FLOOR, v.x1 - v.x0 + 20, 700); line(g, [[v.x0, FLOOR - 50], [v.x1, FLOOR - 50]], '#F2C230', 12); return; }
  // night: black fields sliding by, a few farm lights; the carriage (lit inside) with the window glass
  g.fillStyle = '#050816'; g.fillRect(v.x0 - 10, v.y0 - 10, v.x1 - v.x0 + 20, v.y1 - v.y0 + 20); for (let i = 0; i < 40; i++) circ(g, ((i * 337 - t * 600) % 4000 + 4000) % 4000 - 1000, 380 + (i * 53) % 160, 3 + (i % 3), i % 4 ? '#FFD98A' : '#FFFFFF');
}
export function trainInside(t) { return (g) => { const ty = FLOOR - 560; g.save(); const P = new Path2D(); P.rect(-900, ty, 3800, 700); for (let x = -700; x < 2900; x += 420) P.roundRect(x, ty + 110, 300, 210, 24); g.fillStyle = '#DDE3EC'; g.fill(P, 'evenodd');
  g.fillStyle = '#C0504A'; g.fillRect(-900, ty + 520, 3800, 40); for (let x = -700; x < 2900; x += 420) { g.save(); g.globalAlpha = 0.18; g.fillStyle = '#9FC3FF'; g.fillRect(x, ty + 110, 300, 210); g.restore(); g.lineWidth = 6; g.strokeStyle = '#8D939B'; g.strokeRect(x, ty + 110, 300, 210); } g.restore(); }; }
// ---------- BIG STADIUM (morning empty / Thursday night full) ----------
function drawStadium(g, tl, v, so, t) { const night = !!so.night; sky(g, v, -2400, 300, night ? '#060B24' : '#58B0F0', night ? '#1A2450' : '#D8F0FF'); if (!night) clouds(g, v, t, -400, 0.1);
  for (let r = 0; r < 26; r++) { const y = -560 + r * 52, w = 4200 - r * 40; g.fillStyle = night ? (r % 2 ? '#1B2440' : '#202A4A') : r % 2 ? '#C0392B' : '#D4453A'; g.fillRect(960 - w / 2, y, w, 40); }
  if (night || so.full) crowd(g, -1100, 3000, -560, 26, 52, t, v, { excite: so.excite ?? 0.6, night, seed: 11, sp: 26, s: 0.9 }); else for (let i = 0; i < 400; i++) { const x = -1000 + (i * 97) % 4000, y = -540 + floor(i / 40) * 104; rr(g, x, y, 20, 14, 3); g.fillStyle = '#E8ECF2'; g.globalAlpha = 0.5; g.fill(); g.globalAlpha = 1; }
  mk(g, 'stadium crowd (far)', 0, 960, 700, true);
  g.fillStyle = night ? '#7A2E22' : '#C8553D'; g.fillRect(v.x0 - 10, 790, v.x1 - v.x0 + 20, 120); for (let k = 0; k < 6; k++) line(g, [[v.x0, 800 + k * 20], [v.x1, 800 + k * 20]], 'rgba(255,255,255,0.8)', 2.5); g.fillStyle = night ? '#1E4A2A' : '#5FB84E'; g.fillRect(v.x0 - 10, 910, v.x1 - v.x0 + 20, 900);
  const sx = 1300, sy = -900; keyBox(g, sx, sy, sx + 900, sy + 360, 'the scoreboard'); rr(g, sx, sy, 900, 360, 14); g.fillStyle = '#16161A'; g.fill(); if (so.board) { txt(g, so.board[0], sx + 450, sy + 110, 90, '#FFFFFF', { fit: 820 }); txt(g, so.board[1], sx + 450, sy + 250, 150, '#FFD21F', { fit: 820 }); } WSETS.stadium.boardAt = [sx + 450, sy + 180, 160];
  if (night) { for (const x of [-600, 2500]) { line(g, [[x, -600], [x, -1300]], '#8D939B', 16); rr(g, x - 120, -1420, 240, 120, 10); g.fillStyle = '#F4F8FF'; g.fill(); glow(g, x, -1360, 900, '#FFFFFF', 0.3); } for (let i = 0; i < 6; i++) { const fx = ((i * 811 + t * 300) % 4000) - 1000; if ((t * 3 + i) % 1 < 0.08) glow(g, fx, -300 + (i * 97) % 600, 60, '#FFFFFF', 0.9); } } }
// the front of the stands at night (Grandpa and you standing in a row): a seat row + a rail in front
export function seatRow(y = FLOOR) { return (g) => { rr(g, -900, y - I(18), 3800, I(18), 4); g.fillStyle = '#2A3658'; g.fill(); rr(g, -900, y - I(18) - 8, 3800, 12, 4); g.fillStyle = '#3A4870'; g.fill(); }; }
// ---------- CAFE (a pavement table near the stadium) ----------
function drawCafe(g, tl, v, so, t) { sky(g, v, -900, 520, '#58B0F0', '#D8F0FF'); clouds(g, v, t, -300); g.fillStyle = '#C9D3E0'; g.beginPath(); g.moveTo(-200, 520); g.quadraticCurveTo(900, -120, 2100, 520); g.closePath(); g.fill(); mk(g, 'the stadium (far)', 0, 900, 520, true);
  g.fillStyle = '#E2D3BA'; g.fillRect(-700, 380, 900, 520); rr(g, -650, 380, 820, 70, 6); g.fillStyle = '#2F7FD8'; g.fill(); for (let i = 0; i < 6; i++) poly(g, [[-650 + i * 137, 450], [-650 + (i + 1) * 137, 450], [-650 + (i + 0.5) * 137, 500]], i % 2 ? '#FFFFFF' : '#2F7FD8');
  g.fillStyle = '#B9B2A2'; g.fillRect(v.x0 - 10, 520, v.x1 - v.x0 + 20, 380); g.fillStyle = '#A8A090'; g.fillRect(v.x0 - 10, FLOOR, v.x1 - v.x0 + 20, 700); for (let x = floor(v.x0 / 160) * 160; x < v.x1; x += 160) line(g, [[x, FLOOR], [x - 80, FLOOR + 700]], 'rgba(0,0,0,0.08)', 3);
  for (let i = 0; i < 4; i++) { const tx = 300 + i * 520, s = sin(t + i) * 5; line(g, [[tx, 520], [tx, 300]], '#6E4A2E', 16); circ(g, tx + s, 240, 110, '#5E9C48'); }
  const x = 1060, top = FLOOR - I(30); ell(g, x, top, 150, 18, 0, '#F4F4F4'); line(g, [[x, top], [x, FLOOR]], '#3A3F4A', 10); mk(g, 'table', I(30), x, FLOOR); rr(g, x - 70, top - 28, 26, 28, 5); g.fillStyle = '#F4F1EA'; g.fill();
  if (!(so.ticketUntil != null && tl > so.ticketUntil)) { rr(g, x + 10, top - 6, 64, 8, 2); g.fillStyle = '#FFE46B'; g.fill(); } }
// ---------- CHAMPS (old film: the track variant, b&w filter + grain from the scene) ----------
export function grain(t) { return (g, tl, v) => { const r = rng(floor(t * 24) % 97 + 3); g.save(); g.globalAlpha = 0.16; for (let i = 0; i < 220; i++) { const x = v.x0 + r() * (v.x1 - v.x0), y = v.y0 + r() * (v.y1 - v.y0); g.fillStyle = r() > 0.5 ? '#FFFFFF' : '#000000'; g.fillRect(x, y, 3 / v.z, 3 / v.z); }
  if (r() > 0.7) { g.globalAlpha = 0.3; line(g, [[v.x0 + r() * (v.x1 - v.x0), v.y0], [v.x0 + r() * (v.x1 - v.x0), v.y1]], '#FFFFFF', 2 / v.z); } g.restore(); }; }
Object.assign(WSETS, {
  track: { floor: TRK.laneY(1), bounds: [TRK.x(-30), TRK.x(118), LY1 + 600, -2100], anchors: { screen: (sc, t, c) => { const A = WSETS.track.screenAt; return A && Math.abs(A[0] - c.x) < 960 / c.z ? A : [c.x, c.y - 300 / c.z, 110 / c.z]; } }, draw: drawTrack },
  hotel: { floor: FLOOR, bounds: [-600, 2500, FLOOR + 500, -600], anchors: { clock: () => WSETS.hotel.clockAt || [560, 680, 60], tv: () => WSETS.hotel.tvAt || [1850, 400, 120], window: [300, 450, 150] }, draw: drawHotel },
  breakfast: { floor: FLOOR, bounds: [-600, 2500, FLOOR + 500, -600], anchors: { tv: () => WSETS.breakfast.tvAt || [1800, 120, 120], window: [1250, 400, 200] }, draw: drawBreakfast },
  lab: { floor: FLOOR, bounds: [-6000, 9000, FLOOR + 600, -2000], anchors: { mid: (sc) => [960, 540, 200] }, draw: drawLab },
  overhead: { floor: FLOOR, bounds: [-400, 2400, 1300, -300], anchors: { mid: [1000, 500, 200] }, draw: drawOverhead },
  train: { floor: FLOOR, bounds: [-900, 2900, FLOOR + 500, -900], anchors: { door: () => WSETS.train.doorAt || [1585, 670, 120], window: [800, 500, 160] }, draw: drawTrain },
  stadium: { floor: FLOOR, bounds: [-1200, 3100, FLOOR + 500, -1700], anchors: { board: () => WSETS.stadium.boardAt || [1750, -720, 160] }, draw: drawStadium },
  cafe: { floor: FLOOR, bounds: [-600, 2500, FLOOR + 500, -900], anchors: { ticket: [1100, 680, 80] }, draw: drawCafe },
});
