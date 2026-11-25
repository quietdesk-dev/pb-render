// kit/wide/wsets.js: bright 16:9 sets for the long-video 2D style. World = 1920x1080 at camera zoom 1, the floor at y = FLOOR,
// drawn from x -500 to 2420 so the camera can drift. Living details move (clouds, birds, steam, a ceiling fan, a ticking clock).
import { rr, circ, ell, poly, line, lg, rg, glow, shade, rng } from '../engine.js';
import { PX, U_IN, scaleMark } from './people.js';
const { sin, cos, PI } = Math;
export const FLOOR = 900;
const X0 = -500, X1 = 2420;
function sky(g, y0, y1, a = '#5BB8F5', b = '#D8F0FF') { g.fillStyle = lg(g, 0, y0, 0, y1, [[0, a], [1, b]]); g.fillRect(X0, y0, X1 - X0, y1 - y0); }
function cloud(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#FFFFFF'; for (const [cx, cy, r] of [[-60, 10, 40], [-15, -12, 55], [40, 0, 45], [80, 15, 32]]) { g.beginPath(); g.arc(cx, cy, r, 0, 2 * PI); g.fill(); } g.fillRect(-100, 10, 200, 37); g.restore(); }
function clouds(g, t, y, n, seed) { const r = rng(seed); for (let i = 0; i < n; i++) { const x = ((r() * 3200 + t * (14 + r() * 16)) % 3200) - 700; cloud(g, x, y + r() * 140, 0.7 + r() * 0.8); } }
function win(g, x, y, w, h, t, o = {}) { rr(g, x - 14, y - 14, w + 28, h + 28, 8); g.fillStyle = o.frame || '#FFFFFF'; g.fill(); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); sky(g, y, y + h); clouds(g, t * 0.6, y + 10, 3, 4); g.fillStyle = '#7CC36A'; g.fillRect(x, y + h * 0.78, w, h); for (let i = 0; i < 4; i++) { circ(g, x + 40 + i * w / 3.6, y + h * 0.74, 34, '#4FA84E'); } g.restore();
  line(g, [[x + w / 2, y], [x + w / 2, y + h]], o.frame || '#FFFFFF', 9); line(g, [[x, y + h / 2], [x + w, y + h / 2]], o.frame || '#FFFFFF', 9); rr(g, x - 26, y + h + 12, w + 52, 14, 5); g.fillStyle = shade(o.frame || '#FFFFFF', -0.1); g.fill();
  if (o.curtain) for (const s of [-1, 1]) { const cx = s < 0 ? x - 30 : x + w + 30; poly(g, [[cx - 34, y - 40], [cx + 34, y - 40], [cx + 24 + sin(t + s) * 4, y + h + 40], [cx - 30 + sin(t * 1.2 + s) * 4, y + h + 40]], o.curtain); } }
function boards(g, y, col) { g.fillStyle = col; g.fillRect(X0, y, X1 - X0, 600); g.globalAlpha = 0.1; for (let i = 0; i < 40; i++) { g.fillStyle = i % 2 ? '#000' : '#fff'; g.fillRect(X0 + i * 80, y, 3, 600); } g.globalAlpha = 1; g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(X0, y, X1 - X0, 10); }
function frameArt(g, x, y, w, h, c1, c2) { rr(g, x, y, w, h, 4); g.fillStyle = '#F8F3E8'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#8A5A34'; g.stroke(); g.save(); g.beginPath(); g.rect(x + 12, y + 12, w - 24, h - 24); g.clip(); g.fillStyle = c1; g.fillRect(x, y, w, h); circ(g, x + w * 0.7, y + h * 0.35, w * 0.16, '#FFE27A'); poly(g, [[x, y + h], [x + w * 0.35, y + h * 0.45], [x + w * 0.7, y + h]], c2); g.restore(); }
function plant(g, x, y, s = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); poly(g, [[-36, 0], [36, 0], [28, 66], [-28, 66]], '#E2774A'); for (let i = 0; i < 7; i++) { g.save(); g.rotate((i - 3) * 0.36 + sin(t * 1.3 + i) * 0.04); ell(g, 0, -56, 14, 54, 0, i % 2 ? '#3E9A4C' : '#56B860'); g.restore(); } g.restore(); }
function lampHang(g, x, y, t) { line(g, [[x, -200], [x, y - 40]], '#3B3F55', 4); glow(g, x, y + 60, 420, '#FFE3A0', 0.28); poly(g, [[x - 60, y + 14], [x + 60, y + 14], [x + 34, y - 40], [x - 34, y - 40]], '#2E3550'); ell(g, x, y + 16, 42, 9, 0, '#FFE8A8'); }
function clock(g, x, y, t, r = 46) { circ(g, x, y, r, '#FFFFFF'); g.lineWidth = 6; g.strokeStyle = '#2E3550'; g.stroke(); const a = t * 2 * PI / 60; line(g, [[x, y], [x + sin(a) * r * 0.74, y - cos(a) * r * 0.74]], '#E2463C', 3); line(g, [[x, y], [x + r * 0.43, y - r * 0.3]], '#2E3550', 6); circ(g, x, y, 5, '#2E3550'); }
// REAL SIZE: world px per inch next to an adult (s = 1) standing on the floor line; every set piece is laid out in inches (sizes.js)
export const IN = PX * U_IN;
const I = (n) => n * IN;
// mark a real-size set piece for the SCALE check: its main size (px), the x of its middle, the y of its base; far = distant background (exempt
// only when its base is clearly farther back than the floor line)
function mk(g, name, px, x, base, far = false) { g.save(); g.translate(x, base ?? FLOOR); scaleMark(g, name, px, { base, far }); g.restore(); }
const PLANT_S = I(24) / 176;   // the floor plant: pot + leaves = 176 units tall

export const WSETS = {
  kitchen: { floor: FLOOR, anchors: { window: [1288, 407, 120] },
    draw(g, t) { g.fillStyle = lg(g, 0, 0, 0, FLOOR, [[0, '#FBE9C9'], [1, '#F2D3A4']]); g.fillRect(X0, -600, X1 - X0, FLOOR + 600);
      const CT = FLOOR - I(36), CB = FLOOR - I(54), CH = I(30), WB = FLOOR - I(42), WS = I(36);
      g.fillStyle = '#FFFFFF'; g.globalAlpha = 0.5; for (let x = 764; x < 1956; x += 46) for (let y = CB + 4; y < CT - 40; y += 46) rr(g, x, y, 42, 42, 4), g.fill(); g.globalAlpha = 1;
      win(g, 1140, WB - WS, WS, WS, t, { curtain: '#E8705A' }); mk(g, 'window', WS, 1288, FLOOR); mk(g, 'windowW', WS, 1288, FLOOR); mk(g, 'windowLow', FLOOR - WB, 1288, FLOOR);
      for (const x of [760, 945, 1464, 1649]) { rr(g, x, CB - CH, 180, CH, 10); g.fillStyle = '#5FA8D8'; g.fill(); rr(g, x + 12, CB - CH + 12, 156, CH - 24, 6); g.fillStyle = '#74BBE6'; g.fill(); circ(g, x + 150, CB - 30, 7, '#F2F2F2'); }
      mk(g, 'cabinet', CH, 850, FLOOR); mk(g, 'cabinetLow', FLOOR - CB, 850, FLOOR);
      rr(g, 760, CT, 1200, I(1.5), 5); g.fillStyle = '#F7F7F2'; g.fill(); rr(g, 770, CT + I(1.5), 1180, FLOOR - CT - I(1.5), 6); g.fillStyle = '#4C95CE'; g.fill();
      for (let x = 790; x < 1940; x += 196) { rr(g, x, CT + 28, 180, FLOOR - CT - 50, 8); g.fillStyle = '#5BA6DE'; g.fill(); rr(g, x + 70, CT + 48, 40, 8, 4); g.fillStyle = '#E6EEF5'; g.fill(); }
      mk(g, 'counter', FLOOR - CT, 1360, FLOOR);
      rr(g, 1240, CT - 10, 210, 10, 3); g.fillStyle = '#3B3F4D'; g.fill(); for (const x of [1290, 1400]) ell(g, x, CT - 10, 34, 5, 0, '#222');
      const PH = I(6), PW = I(9); for (let i = 0; i < 3; i++) { g.globalAlpha = 0.35; const yy = CT - 10 - PH - 20 - ((t * 40 + i * 30) % 90); ell(g, 1400 + sin(t * 2 + i) * 10, yy, 12, 18, 0, '#FFFFFF'); } g.globalAlpha = 1;
      rr(g, 1400 - PW / 2, CT - 10 - PH, PW, PH, 8); g.fillStyle = '#E2463C'; g.fill(); rr(g, 1400 - PW / 2 - 8, CT - 10 - PH, PW + 16, 7, 3); g.fillStyle = '#B9352D'; g.fill(); mk(g, 'pot', PH, 1400, FLOOR);
      const JH = I(6), JW = I(4.5); for (const [x, c] of [[850, '#F4C26B'], [900, '#7FB7E8']]) { rr(g, x, CT - JH, JW, JH, 7); g.fillStyle = c; g.fill(); rr(g, x - 2, CT - JH - 6, JW + 4, 8, 3); g.fillStyle = shade(c, -0.2); g.fill(); } mk(g, 'jar', JH, 870, FLOOR);
      const FW = I(36), FH = I(70), FX = 2010, FT = FLOOR - FH; rr(g, FX, FT, FW, FH, 18); g.fillStyle = '#E9EEF3'; g.fill(); line(g, [[FX, FT + FH * 0.34], [FX + FW, FT + FH * 0.34]], '#C9D2DC', 5);
      rr(g, FX + 26, FT + 50, 14, 110, 7); g.fillStyle = '#9AA6B4'; g.fill(); rr(g, FX + 26, FT + FH * 0.34 + 40, 14, 150, 7); g.fill(); mk(g, 'fridge', FH, FX + FW / 2, FLOOR); mk(g, 'fridgeW', FW, FX + FW / 2, FLOOR);
      const CR = I(6); clock(g, 520, 250, t, CR); mk(g, 'clock', 2 * CR, 520, FLOOR);
      plant(g, 150, FLOOR - 66 * PLANT_S, PLANT_S, t); mk(g, 'plantFloor', 176 * PLANT_S, 150, FLOOR);
      frameArt(g, 260, 360, 200, I(18), '#9FD3F2', '#5DB46A'); mk(g, 'frame', I(18), 360, FLOOR);
      lampHang(g, 380, 120, t); mk(g, 'lampShade', 120, 380, FLOOR);
      boards(g, FLOOR, '#D79B62'); } },
  living: { floor: FLOOR, anchors: { tv: [1512, 599, 90] },
    draw(g, t) { g.fillStyle = lg(g, 0, 0, 0, FLOOR, [[0, '#CFE6D8'], [1, '#B4D6C4']]); g.fillRect(X0, -600, X1 - X0, FLOOR + 600); g.globalAlpha = 0.18; for (let x = X0; x < X1; x += 70) { g.fillStyle = '#FFFFFF'; g.fillRect(x, -600, 22, FLOOR + 600); } g.globalAlpha = 1;
      const BH = I(5); rr(g, X0, FLOOR - BH, X1 - X0, BH, 0); g.fillStyle = '#F4F1E8'; g.fill(); mk(g, 'baseboard', BH, 960, FLOOR);
      const WS = I(36), WB = FLOOR - I(30); win(g, 160, WB - WS, WS, WS, t, { curtain: '#5A7AB0' }); mk(g, 'window', WS, 308, FLOOR);
      frameArt(g, 1180, 200, 200, I(18), '#F6C7A0', '#E2774A'); frameArt(g, 1420, 240, 132, I(12), '#BFD8F2', '#5A7AB0'); mk(g, 'frame', I(18), 1280, FLOOR); mk(g, 'frameSmall', I(12), 1486, FLOOR);
      const ST = FLOOR - I(24), SW = I(37), SH = I(21), TB = ST - 8, TT = TB - SH - 20, TX = 1512;
      rr(g, TX - SW / 2 - 10, TT, SW + 20, SH + 20, 10); g.fillStyle = '#1E2230'; g.fill(); rr(g, TX - SW / 2, TT + 10, SW, SH, 6); g.fillStyle = lg(g, 0, TT, 0, TB, [[0, '#3E7BD8'], [1, '#7CC7F5']]); g.fill(); circ(g, TX + sin(t) * 40, TT + 10 + SH * 0.45, 26, '#FFE27A');
      rr(g, TX - 30, TB, 60, 8, 2); g.fillStyle = '#1E2230'; g.fill(); mk(g, 'tv', SH, TX, FLOOR); mk(g, 'tvW', SW, TX, FLOOR);
      rr(g, TX - 182, ST, 364, FLOOR - ST, 8); g.fillStyle = '#8A5A34'; g.fill(); for (const dx of [-170, 6]) { rr(g, TX + dx, ST + 16, 164, FLOOR - ST - 30, 6); g.fillStyle = '#9C6A40'; g.fill(); circ(g, TX + dx + (dx < 0 ? 150 : 14), ST + (FLOOR - ST) / 2, 5, '#E7C24A'); } mk(g, 'tvStand', FLOOR - ST, TX, FLOOR);
      plant(g, 1840, FLOOR - 66 * PLANT_S, PLANT_S, t); mk(g, 'plantFloor', 176 * PLANT_S, 1840, FLOOR);
      line(g, [[2000, -200], [2000, 520]], '#3B3F55', 5); glow(g, 2000, 600, 380, '#FFE3A0', 0.3); poly(g, [[1940, 600], [2060, 600], [2030, 520], [1970, 520]], '#F4C26B'); mk(g, 'lampShade', 120, 2000, FLOOR);
      boards(g, FLOOR, '#C7874E'); ell(g, 900, FLOOR + 60, 520, 40, 0, '#E25B6A'); ell(g, 900, FLOOR + 60, 470, 30, 0, '#F07C88'); } },
  park: { floor: FLOOR, anchors: { sun: [1500, 150, 70] },
    draw(g, t) { sky(g, -600, FLOOR, '#4FA8F0', '#CDEBFF'); circ(g, 1500, 150, 70, '#FFE680'); glow(g, 1500, 150, 260, '#FFF2B0', 0.5); clouds(g, t, 40, 6, 11);
      g.fillStyle = '#8FCB7A'; g.beginPath(); g.moveTo(X0, 640); for (let x = X0; x <= X1; x += 40) g.lineTo(x, 610 - 60 * sin(x / 260) - 30 * sin(x / 97)); g.lineTo(X1, FLOOR); g.lineTo(X0, FLOOR); g.fill();
      const r = rng(5); for (let i = 0; i < 14; i++) { const x = X0 + r() * (X1 - X0), y = 640 + r() * 60, s = 0.6 + r() * 0.5; line(g, [[x, y], [x, y - 120 * s]], '#7A5230', 14 * s); circ(g, x, y - 150 * s, 70 * s, i % 2 ? '#3E9A4C' : '#4FB45A'); circ(g, x - 40 * s, y - 120 * s, 50 * s, '#46A752'); }
      mk(g, 'trees on the far hills', 0, 960, 700, true);
      for (let i = 0; i < 3; i++) { const bx = ((t * 60 + i * 700) % 2900) - 500, by = 180 + i * 60 + sin(t * 3 + i) * 10, wg = sin(t * 12 + i) * 8; line(g, [[bx - 14, by - wg], [bx, by], [bx + 14, by - wg]], '#2E3550', 3); }
      g.fillStyle = '#6DBB5C'; g.fillRect(X0, 720, X1 - X0, FLOOR - 720 + 400); g.fillStyle = '#E7D2A6'; g.fillRect(X0, FLOOR - 20, X1 - X0, 60); g.fillStyle = 'rgba(0,0,0,0.08)'; g.fillRect(X0, FLOOR - 20, X1 - X0, 6);
      for (let i = 0; i < 60; i++) { const x = X0 + ((i * 97) % (X1 - X0)), y = 760 + ((i * 53) % 110); line(g, [[x, y], [x + 4 + sin(t * 2 + i) * 2, y - 14]], '#4E9E44', 3); }
      { const BB = FLOOR - 18, L = I(72), bx = 180, sy = BB - I(18), ty = BB - I(32);   // a real park bench: seat 18 in, back 32 in, 6 ft long
        for (const x of [bx + 30, bx + L - 40]) { rr(g, x, ty, 12, BB - ty, 3); g.fillStyle = '#5A3A26'; g.fill(); rr(g, x - 6, sy, 12, BB - sy, 3); g.fill(); }
        rr(g, bx, ty, L, I(3.5), 5); g.fillStyle = '#B5653A'; g.fill(); rr(g, bx, ty + I(5.5), L, I(3.5), 5); g.fill(); rr(g, bx - 6, sy, L + 12, I(2.2), 5); g.fillStyle = '#C57444'; g.fill();
        mk(g, 'bench', BB - sy, bx + L / 2, BB); mk(g, 'benchBack', BB - ty, bx + L / 2, BB); mk(g, 'benchLen', L, bx + L / 2, BB); }
      { const LH = I(144), lx = 2062, lb = FLOOR - 12; rr(g, lx - 13, lb - LH, 26, LH, 6); g.fillStyle = '#3B3F55'; g.fill(); rr(g, lx - 24, lb - 30, 48, 30, 6); g.fill(); rr(g, lx - 30, lb - LH - 20, 60, 26, 8); g.fill(); ell(g, lx, lb - LH + 14, 26, 14, 0, '#FFF6D0'); glow(g, lx, lb - LH + 20, 160, '#FFF6D0', 0.25); mk(g, 'lampPost', LH, lx, lb); } } },
  garage: { floor: FLOOR, anchors: { door: [1574, 555, 140] },
    draw(g, t) { g.fillStyle = lg(g, 0, 0, 0, FLOOR, [[0, '#D9DEE6'], [1, '#C3CAD6']]); g.fillRect(X0, -600, X1 - X0, FLOOR + 600);
      const GW = I(96), GH = I(84), gx = 1180, gt = FLOOR - GH; rr(g, gx, gt, GW, GH, 6); g.fillStyle = '#8A97A8'; g.fill(); for (let y = gt + 16; y < FLOOR - 20; y += GH / 4) { rr(g, gx + 14, y, GW - 28, GH / 4 - 14, 4); g.fillStyle = '#A3AFBF'; g.fill(); }
      rr(g, gx + 40, FLOOR - 60, GW - 80, 14, 4); g.fillStyle = '#F2C230'; g.fill(); mk(g, 'garageDoor', GH, gx + GW / 2, FLOOR); mk(g, 'garageDoorW', GW, gx + GW / 2, FLOOR);
      const SH = I(72), lv = [FLOOR - SH, FLOOR - SH * 2 / 3, FLOOR - SH / 3];
      for (const ux of [100, 520]) for (const y of lv) { rr(g, ux, y, 380, 14, 3); g.fillStyle = '#5A6476'; g.fill(); }
      const boxes = [[112, 1, 110, 92, '#D9A566'], [230, 1, 104, 80, '#E2774A'], [342, 1, 115, 100, '#C98B4A'], [112, 2, 125, 90, '#7FB7E8'], [245, 2, 106, 106, '#D9A566'], [359, 2, 104, 78, '#F4C26B'],
        [535, 1, 120, 95, '#5DBB63'], [663, 1, 110, 104, '#D9A566'], [781, 1, 104, 80, '#C98B4A'], [535, 2, 126, 82, '#F4C26B'], [669, 2, 115, 100, '#C98B4A'], [792, 2, 90 + 18, 90, '#7FB7E8']];
      for (const [x, k, w, h, c] of boxes) { const y = lv[k] - h; rr(g, x, y, w, h, 4); g.fillStyle = c; g.fill(); rr(g, x + w / 2 - 8, y, 16, h, 0); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fill(); mk(g, 'storageBox', w, x + w / 2, FLOOR); }
      for (const x of [100, 466, 520, 886]) { rr(g, x, FLOOR - SH, 14, SH, 3); g.fillStyle = '#3B4456'; g.fill(); } mk(g, 'shelf', SH, 500, FLOOR);
      for (const x of [400, 1000, 1600]) { line(g, [[x, -200], [x, 80]], '#3B3F55', 4); rr(g, x - 70, 80, 140, 18, 6); g.fillStyle = '#2E3550'; g.fill(); glow(g, x, 160, 360, '#FFF6D8', 0.35 + 0.04 * sin(t * 30 + x)); }
      g.fillStyle = '#9AA4B2'; g.fillRect(X0, FLOOR, X1 - X0, 600); g.globalAlpha = 0.15; for (let i = 0; i < 30; i++) { g.fillStyle = '#000'; g.fillRect(X0 + i * 120, FLOOR, 2, 600); } g.globalAlpha = 1; g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(X0, FLOOR, X1 - X0, 10);
      line(g, [[X0, FLOOR + 120], [X1, FLOOR + 120]], '#F2C230', 10); } },
  // a soccer stadium, side-on: a bobbing crowd in the stands (far), floodlights, plain ad boards (no brands), mowing stripes, and a REAL goal at
  // the right: 8 ft high (788 px at zoom 1), seen from the touchline, so its 24 ft width runs into the screen; the net runs back 6 ft at the ground
  pitch: { floor: FLOOR, anchors: { board: [960, 55, 70] }, goal: { x: 1760, h: I(96), top: I(36), back: I(72) },
    draw(g, t) { sky(g, -600, 420, '#3F9BEA', '#BFE3FF'); clouds(g, t, -40, 4, 21);
      g.fillStyle = '#2E3A55'; g.fillRect(X0, 300, X1 - X0, 420); rr(g, X0, 280, X1 - X0, 30, 0); g.fillStyle = '#E8ECF2'; g.fill();
      const cols = ['#E8473B', '#F7C626', '#2F7FD8', '#FFFFFF', '#5DBB46', '#F2A0B8', '#FF8A3D'];
      for (let row = 0; row < 7; row++) { const y = 340 + row * 52; g.fillStyle = row % 2 ? '#34405E' : '#2A3550'; g.fillRect(X0, y + 18, X1 - X0, 8);
        for (let x = X0 + (row % 2) * 18; x < X1; x += 36) { const k = (Math.round((x - X0) / 36) * 3 + row * 5) % 7, hop = Math.max(0, sin(t * 6 + x * 0.05 + row)) * 5; circ(g, x, y - hop, 9, cols[k]); circ(g, x, y - 14 - hop, 7, k % 3 ? '#E9B98F' : '#7A4E35'); } }
      mk(g, 'crowd in the far stands', 0, 960, 680, true);
      for (const x of [0, 960, 1900]) { line(g, [[x, 280], [x, 70]], '#B9C2CF', 10); rr(g, x - 70, 30, 140, 50, 6); g.fillStyle = '#E8ECF2'; g.fill(); glow(g, x, 55, 220, '#FFFBE0', 0.4); } mk(g, 'floodlights (far)', 0, 960, 280, true);
      for (let x = X0, i = 0; x < X1; x += 260, i++) { rr(g, x, 712, 250, 40, 4); g.fillStyle = ['#1E6FD9', '#E8473B', '#F7C626', '#13A05A'][i % 4]; g.fill(); } mk(g, 'ad boards on the far touchline', 0, 960, 752, true);
      for (let x = X0, i = 0; x < X1; x += 200, i++) { g.fillStyle = i % 2 ? '#5FB84E' : '#6CC65A'; g.fillRect(x, 752, 200, 900); }
      line(g, [[X0, 800], [X1, 800]], '#FFFFFF', 6); line(g, [[X0, FLOOR + 80], [X1, FLOOR + 80]], 'rgba(255,255,255,0.9)', 8);
      const G = this.goal, gx = G.x, gt = FLOOR - G.h, bt = gx + G.top, bb = gx + G.back;
      g.save(); g.globalAlpha = 0.55; for (let i = 0; i <= 14; i++) { const u = i / 14, xt = gx + G.top * u, xb = gx + G.back * u; line(g, [[xt, gt], [xb, FLOOR]], '#FFFFFF', 2.2); }
      for (let j = 1; j <= 16; j++) { const v = j / 16, y = gt + G.h * v; line(g, [[gx, y], [bt + (bb - bt) * v, y]], '#FFFFFF', 2.2); } g.restore();
      line(g, [[gx, gt], [bt, gt], [bb, FLOOR]], '#E6E9EE', 8); line(g, [[gx, FLOOR], [bb, FLOOR]], '#E6E9EE', 6);
      rr(g, gx - 16, gt - 16, 32, G.h + 16, 8); g.fillStyle = '#FFFFFF'; g.fill(); g.lineWidth = 2; g.strokeStyle = '#B9C2CF'; g.stroke();
      line(g, [[gx - 30, FLOOR + 6], [bb + 40, FLOOR + 6]], 'rgba(255,255,255,0.9)', 8);
      mk(g, 'goal', G.h, gx, FLOOR); mk(g, 'goalDepth', G.back, gx + G.back / 2, FLOOR); } },
};
// where the back of the pitch goal's net is at a height h px above the floor (world x)
export function goalBackAt(h) { const G = WSETS.pitch.goal; return G.x + G.back - (G.back - G.top) * Math.min(1, h / G.h); }
