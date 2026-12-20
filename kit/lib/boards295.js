// kit/lib/boards295.js (W6x 12-20): s295 "What If You Caught a Falling Knife" boards + props + overlays. Boards 1080x1920, u = s since the board started. NO flashing. Cartoon level: a small red patch only, no blood spray, no gore.
// No faces on any object (knife, jar, bread, dog's plate): nothing on a board has eyes.
//   slideBoard   the counter edge: bread slices, a jar, the knife tips off the edge and falls (motion lines)
//   grabBoard    close-up: her fingers close on the blade, a small red patch + pain zig-zags
//   fingerBoard  a palm-up hand: three fingers curl, ONE stays stiff straight (a bandage + red patch at its base, a bend arrow with a red X)
//   cordBoard    the forearm cut-away: the pulling cord (tendon) is cut in two, the finger stays straight
//   stitchBoard  the two cord ends are pulled together and stitched, then the finger bends again
//   props        knife295 (held), needle295 (held by the surgeon)
//   overlays     knifeFly (the falling knife), handWrap (towel / splint on a hand joint), tableScene (empty plate + clean knife + dog on the table)
import { INK, cl, ss, lerp, grain, vig, rad, lin, shade } from './boards.js';
import { addProp } from './acts.js';
import { dog207 } from './boards207.js';
const { sin, cos, max, min, PI, hypot, atan2, abs } = Math;
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const bgf = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1350, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };
const RED = '#E0342C', STEEL = '#E6EDF5', STEEL2 = '#AEB8C6', WOOD = '#8A5A32';

// ---------- the knife art, upright (blade up), height h px, centre (x, y), rotated by rot ----------
export function knifeArt(g, x, y, h, rot = 0, sheen = 0) { g.save(); g.translate(x, y); g.rotate(rot); const k = h / 14; g.scale(k, k); g.lineJoin = 'round'; g.lineWidth = 0.55; g.strokeStyle = INK;
  g.beginPath(); g.roundRect(-1.1, 0.4, 2.2, 6.6, 0.9); g.fillStyle = WOOD; g.fill(); g.stroke();
  g.fillStyle = '#C8CDD6'; g.fillRect(-1.15, -0.1, 2.3, 0.7); g.strokeRect(-1.15, -0.1, 2.3, 0.7);
  g.beginPath(); g.moveTo(-1.15, -0.1); g.lineTo(-1.15, -5.6); g.quadraticCurveTo(-1.1, -6.6, 1.2, -7.1); g.lineTo(1.2, -0.1); g.closePath(); g.fillStyle = STEEL; g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.8)'; g.fillRect(-0.7, -5.2, 0.45, 4.8);
  if (sheen > 0) { g.globalAlpha = sheen; g.fillStyle = '#FFFFFF'; g.fillRect(0.1, -5.6, 0.5, 5.2); }
  g.restore(); }
// held props (real size)
addProp('knife295', 8, 'h', { rot: -PI / 2, use: [-3.2, 0], band: 2, draw(g) { g.rotate(-PI / 2); g.lineJoin = 'round'; g.lineWidth = 0.4; g.strokeStyle = INK;
  g.beginPath(); g.roundRect(-6.2, -0.95, 6.4, 1.9, 0.8); g.fillStyle = WOOD; g.fill(); g.stroke();
  g.beginPath(); g.moveTo(0.2, -0.95); g.lineTo(5.2, -0.95); g.quadraticCurveTo(6.2, -0.9, 6.8, 1.0); g.lineTo(0.2, 0.95); g.closePath(); g.fillStyle = STEEL; g.fill(); g.stroke(); } });
addProp('needle295', 3.2, 'h', { rot: 0, use: [0, 1.2], draw(g) { g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.9; g.beginPath(); g.arc(0, 0, 2.2, -2.3, 1.1); g.stroke(); g.strokeStyle = STEEL2; g.lineWidth = 0.5; g.stroke();
  g.strokeStyle = '#2A6AD8'; g.lineWidth = 0.35; g.beginPath(); g.moveTo(1.0, 1.9); g.quadraticCurveTo(2.6, 3.4, 1.4, 5.0); g.stroke(); } });

// ---------- overlay: the falling knife (plate px; x, y centre; h = height px; t drives the tumble) ----------
export function knifeFly(g, x, y, h, rot, k = 1) { if (k <= 0) return; g.save(); g.globalAlpha = k;
  g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = max(2, h * 0.02); g.lineCap = 'round'; for (const dx of [-0.16, 0, 0.16]) { g.beginPath(); g.moveTo(x + dx * h, y - 0.7 * h); g.lineTo(x + dx * h, y - 0.42 * h); g.stroke(); }
  knifeArt(g, x, y, h, rot); g.restore(); }
// ---------- overlay: a towel / a splint on a hand. W = wrist, C = hand centre (plate px), r = head radius px, kind 'towel' | 'splint', k = how far past the hand centre it reaches ----------
export function handWrap(g, W, C, r, kind, k = 1.25, t = 0) { let dx = C[0] - W[0], dy = C[1] - W[1], L = hypot(dx, dy); if (L < 1) { dx = 0; dy = -1; L = 1; } dx /= L; dy /= L;
  const x0 = W[0] - dx * 0.9 * r, y0 = W[1] - dy * 0.9 * r, x1 = W[0] + (C[0] - W[0]) * k + dx * 0.25 * r, y1 = W[1] + (C[1] - W[1]) * k + dy * 0.25 * r, a = atan2(y1 - y0, x1 - x0), len = hypot(x1 - x0, y1 - y0), hw = (kind === 'towel' ? 0.34 : 0.3) * r;
  g.save(); g.translate(x0, y0); g.rotate(a); g.lineJoin = 'round';
  g.fillStyle = INK; rr(g, -0.06 * r, -hw - 0.06 * r, len + 0.12 * r, 2 * hw + 0.12 * r, hw); g.fill();
  if (kind === 'towel') { g.fillStyle = '#F4F1EA'; rr(g, 0, -hw, len, 2 * hw, hw); g.fill(); g.fillStyle = '#7FB4E8'; g.fillRect(0.18 * len, -hw, 0.1 * len, 2 * hw); g.fillRect(0.48 * len, -hw, 0.1 * len, 2 * hw);
    g.fillStyle = RED; ell(g, 0.72 * len, 0.05 * r, 0.12 * r, 0.09 * r); g.fill(); }   // one small red patch
  else { g.fillStyle = '#8FA9C8'; rr(g, 0, -hw, len, 2 * hw, hw * 0.8); g.fill(); g.fillStyle = 'rgba(255,255,255,0.35)'; rr(g, 0.04 * len, -hw * 0.8, len * 0.9, hw * 0.35, hw * 0.2); g.fill();
    for (const q of [0.28, 0.6]) { g.fillStyle = INK; g.fillRect(q * len - 0.05 * r, -hw - 0.02 * r, 0.22 * r, 2 * hw + 0.04 * r); g.fillStyle = '#F4F7FB'; g.fillRect(q * len - 0.03 * r, -hw, 0.18 * r, 2 * hw); } }
  g.restore(); }
// ---------- overlay: the punchline table scene (plate px). x, y = the table-top height at the plate; r = the hero head radius ----------
export function tableScene(g, x, y, r, u, k = 1) { if (k <= 0) return; g.save(); g.globalAlpha = k;
  // the empty plate with the knife licked clean (a big shine)
  g.fillStyle = 'rgba(0,0,0,0.22)'; ell(g, x + 0.05 * r, y + 0.04 * r, 0.95 * r, 0.14 * r); g.fill();
  g.fillStyle = INK; ell(g, x, y - 0.02 * r, 0.9 * r, 0.2 * r); g.fill(); g.fillStyle = '#F7F7F2'; ell(g, x, y - 0.04 * r, 0.84 * r, 0.16 * r); g.fill(); g.fillStyle = 'rgba(160,160,170,0.35)'; ell(g, x, y - 0.03 * r, 0.52 * r, 0.09 * r); g.fill();
  g.fillStyle = '#B8896A'; for (const [cx, cy] of [[-0.55, 0.0], [0.5, -0.02], [-0.2, 0.05]]) { ell(g, x + cx * r, y - 0.06 * r + cy * r * 0.1, 0.03 * r, 0.018 * r); g.fill(); }   // crumbs
  knifeArt(g, x + 0.05 * r, y - 0.48 * r, 0.95 * r, PI / 2 + 0.12, 1);
  const sp = 0.5 + 0.5 * sin(u * 5); g.strokeStyle = '#FFFFFF'; g.lineWidth = 0.035 * r; g.lineCap = 'round'; const sx = x - 0.3 * r, sy = y - 0.62 * r, q = (0.1 + 0.05 * sp) * r;
  g.beginPath(); g.moveTo(sx - q, sy); g.lineTo(sx + q, sy); g.moveTo(sx, sy - q); g.lineTo(sx, sy + q); g.stroke();
  g.restore(); }
// the dog standing on the table (plate px), facing f (-1 = left), tongue out, height ~1.9 r
export function dogOnTable(g, x, y, r, f, u, k = 1) { if (k <= 0) return; g.save(); g.globalAlpha = k; const s = 0.0078 * r;
  g.fillStyle = 'rgba(0,0,0,0.2)'; ell(g, x, y + 0.03 * r, 0.82 * r, 0.1 * r); g.fill();
  dog207(g, x, y, s, u * 0.3, f, 0);
  g.save(); g.translate(x, y); g.scale(s * f, s); const lick = 0.5 + 0.5 * sin(u * 9); g.fillStyle = INK; ell(g, 112 + 3 * lick, -80, 13, 7, 0.5); g.fill(); g.fillStyle = '#F07A92'; ell(g, 112 + 3 * lick, -80, 10, 4.6, 0.5); g.fill(); g.restore();
  g.restore(); }

// ---------- 1. slideBoard: the counter edge, the knife tips off and falls ----------
export function slideBoard(g, u, o = {}) {
  bgf(g, '#FFE9B8', '#C98A50', 540, 700);
  g.fillStyle = 'rgba(255,255,255,0.1)'; for (let i = 0; i < 5; i++) { ell(g, 120 + i * 210, 300 + 40 * sin(i * 2), 90, 90); g.fill(); }
  const ty = 1180;   // the counter top y
  // the counter (right part ends at an edge at x = 700), front face + the floor below
  g.fillStyle = '#6A4327'; g.fillRect(0, ty + 150, 1080, 800); g.fillStyle = '#D8B27E'; g.fillRect(700, ty + 200, 380, 720);
  g.fillStyle = INK; g.fillRect(0, ty - 10, 700, 170); g.fillStyle = '#E3B982'; g.fillRect(0, ty, 700, 150); g.fillStyle = '#C79862'; g.fillRect(0, ty + 110, 700, 40); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(20, ty + 8, 650, 14);
  g.fillStyle = INK; g.fillRect(696, ty - 10, 8, 170);
  g.fillStyle = '#9A6A42'; g.fillRect(0, 1760, 1080, 160); g.fillStyle = 'rgba(0,0,0,0.25)'; ell(g, 880, 1795, 190, 24); g.fill();
  // bread: two slices stacked + a jar (tan, a plain label)
  for (let i = 0; i < 2; i++) { const bx = 150, by = ty - 36 - i * 52; g.fillStyle = INK; rr(g, bx - 128, by - 30, 256, 74, 28); g.fill(); g.fillStyle = '#E8C98A'; rr(g, bx - 118, by - 22, 236, 58, 22); g.fill(); g.fillStyle = '#F6E2B4'; rr(g, bx - 100, by - 14, 200, 36, 16); g.fill(); }
  g.fillStyle = INK; rr(g, 300, ty - 200, 170, 200, 26); g.fill(); g.fillStyle = '#C8884A'; rr(g, 310, ty - 190, 150, 180, 20); g.fill(); g.fillStyle = '#F2E2C0'; rr(g, 310, ty - 140, 150, 80, 4); g.fill(); g.fillStyle = '#B03A2A'; rr(g, 310, ty - 198, 150, 36, 12); g.fill(); g.fillStyle = 'rgba(255,255,255,0.4)'; rr(g, 322, ty - 180, 18, 160, 8); g.fill();
  // the knife: lies handle-left on the counter, the blade end over the edge; it tips, then falls
  const tip = ss((u - 0.15) / 0.5), fall = max(0, u - 0.62), kx = 760 + 230 * ss(fall / 0.9) * 0.55, ky = ty - 40 + 700 * fall * fall * 1.3 + 38 * tip;
  const rot = PI / 2 + 0.0 - 0.0 + 0.5 * tip * (1 - ss(fall / 0.2)) + 5.2 * fall;
  knifeArt(g, kx, ky, 560, rot);
  if (fall > 0) { g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 12; g.lineCap = 'round'; for (const dx of [-70, 0, 70]) { g.beginPath(); g.moveTo(kx + dx, ky - 420); g.lineTo(kx + dx, ky - 300); g.stroke(); } }
  vig(g, 0.34, 520, 1300); grain(g, u); }

// ---------- 2. grabBoard: the fingers close on the blade (a small red patch, pain zig-zags) ----------
export function grabBoard(g, u, o = {}) { const sk = o.skin || '#E0A47A', sk2 = shade(sk, -0.16);
  bgf(g, '#FFE3C0', '#B0643A', 540, 760);
  const bx = 520;   // blade centre x: a big upright knife, blade up, handle low
  g.fillStyle = INK; g.beginPath(); g.moveTo(bx - 130, 1020); g.lineTo(bx - 130, 360); g.quadraticCurveTo(bx - 120, 160, bx + 120, 110); g.lineTo(bx + 130, 1020); g.closePath(); g.fill();
  g.fillStyle = STEEL; g.beginPath(); g.moveTo(bx - 112, 1020); g.lineTo(bx - 112, 372); g.quadraticCurveTo(bx - 104, 190, bx + 112, 140); g.lineTo(bx + 112, 1020); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.8)'; rr(g, bx - 86, 330, 38, 640, 16); g.fill(); g.fillStyle = 'rgba(120,140,170,0.35)'; rr(g, bx + 40, 300, 56, 700, 16); g.fill();
  g.fillStyle = INK; rr(g, bx - 150, 1010, 300, 56, 12); g.fill(); g.fillStyle = '#C8CDD6'; rr(g, bx - 138, 1018, 276, 40, 8); g.fill();
  g.fillStyle = INK; rr(g, bx - 100, 1060, 200, 640, 60); g.fill(); g.fillStyle = WOOD; rr(g, bx - 86, 1074, 172, 612, 50); g.fill(); g.fillStyle = 'rgba(255,255,255,0.2)'; rr(g, bx - 64, 1100, 22, 540, 10); g.fill();
  // the hand: it comes in from the right, the four fingers wrap the blade (u 0.1..0.7), the thumb behind
  const cl_ = ss((u - 0.1) / 0.55);
  const hx = lerp(900, 640, cl_);   // the palm
  g.fillStyle = INK; rr(g, hx - 10, 450, 420, 560, 120); g.fill(); g.fillStyle = sk; rr(g, hx, 462, 400, 536, 110); g.fill();
  for (let i = 0; i < 4; i++) { const fy = 500 + i * 118, fe = lerp(hx - 40, bx - 190 + 20 * (i % 2), cl_); g.fillStyle = INK; rr(g, fe - 6, fy - 6, hx - fe + 140, 112, 54); g.fill(); g.fillStyle = sk; rr(g, fe, fy, hx - fe + 128, 100, 48); g.fill(); g.fillStyle = sk2; rr(g, fe + 8, fy + 62, hx - fe + 100, 28, 14); g.fill(); g.fillStyle = 'rgba(255,255,255,0.3)'; rr(g, fe + 14, fy + 12, 70, 14, 7); g.fill(); }
  g.fillStyle = INK; ell(g, hx + 120, 940, 112, 76, -0.5); g.fill(); g.fillStyle = sk; ell(g, hx + 120, 940, 100, 64, -0.5); g.fill();
  // the cut: a small red patch on the fingers where they meet the edge + three pain zig-zags (no spray)
  const kc = ss((u - 0.62) / 0.12); if (kc > 0) { g.save(); g.globalAlpha = kc; g.fillStyle = RED; ell(g, bx + 128, 700, 22 * kc + 6, 40 * kc + 6, 0.1); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
    g.lineCap = 'round'; g.lineJoin = 'round'; for (const [dx, dy, s] of [[-250, 330, -1], [250, 300, 1], [330, 580, 1]]) { g.strokeStyle = INK; g.lineWidth = 22; g.beginPath(); g.moveTo(bx + dx, dy); g.lineTo(bx + dx + s * 50, dy - 50); g.lineTo(bx + dx + s * 10, dy - 66); g.lineTo(bx + dx + s * 74, dy - 130); g.stroke(); g.strokeStyle = '#FF7A3A'; g.lineWidth = 11; g.stroke(); } g.restore(); }
  vig(g, 0.34, 520, 1300); grain(g, u); }

// ---------- a hand drawing helper for fingerBoard: finger = rounded capsule from the palm, up ----------
function capsule(g, x, y, w, h, fill, lw = 12) { g.fillStyle = INK; rr(g, x - w / 2 - lw, y - h - lw, w + 2 * lw, h + 2 * lw + w * 0.4, w / 2 + lw); g.fill(); g.fillStyle = fill; rr(g, x - w / 2, y - h, w, h + w * 0.4, w / 2); g.fill(); }
// ---------- 3. fingerBoard: three fingers curl, one stays stiff ----------
export function fingerBoard(g, u, o = {}) { const sk = o.skin || '#E0A47A', sk2 = shade(sk, -0.16);
  bgf(g, '#BDE8FF', '#2C6A9A', 540, 760);
  const cx = 500, py = 1330, curl = ss((u - 0.1) / 0.7);
  // stiff index finger (left), straight and tall; three others curl down toward the palm
  const tall = [[300, 700], [440, 760], [580, 740], [700, 620]];   // [x, tipHeightTarget]
  // palm
  g.fillStyle = INK; rr(g, cx - 340, py - 250, 700, 560, 190); g.fill(); g.fillStyle = sk; rr(g, cx - 326, py - 236, 672, 532, 180); g.fill(); g.fillStyle = sk2; ell(g, cx + 10, py + 160, 220, 80); g.fill();
  // fingers
  for (let i = 0; i < 4; i++) { const x = 270 + i * 135, stiff = i === 0, h0 = stiff ? 700 : 560 - 30 * (i === 3), h = stiff ? 700 : lerp(h0, 150, curl), w = 120, y = py - 200;
    capsule(g, x, y, w, h, sk, 12); g.fillStyle = sk2; rr(g, x - w / 2 + 8, y - h * 0.5, 26, h * 0.5, 12); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.25)'; rr(g, x - 20, y - h + 20, 14, max(0, h * 0.25), 7); g.fill();
    g.fillStyle = INK; for (const q of [0.34, 0.66]) { g.fillRect(x - w / 2 + 14, y - h * q, w - 28, 5); } }
  // thumb
  g.save(); g.translate(cx + 320, py + 40); g.rotate(0.9); capsule(g, 0, 0, 120, 260, sk, 12); g.restore();
  // the stiff finger's base: a bandage + a small red patch
  g.fillStyle = INK; rr(g, 270 - 78, py - 330, 156, 112, 20); g.fill(); g.fillStyle = '#F7F3EA'; rr(g, 270 - 66, py - 320, 132, 92, 14); g.fill(); g.fillStyle = RED; ell(g, 270, py - 274, 22, 16); g.fill();
  // the bend arrow + a red X beside the stiff finger (appears late)
  const ka = ss((u - 0.55) / 0.25); if (ka > 0) { g.save(); g.globalAlpha = ka; g.lineCap = 'round'; g.lineWidth = 34; g.strokeStyle = INK; g.setLineDash([46, 40]); g.beginPath(); g.arc(300, 560, 150, -0.5, -2.2, true); g.stroke(); g.strokeStyle = '#FFE14D'; g.lineWidth = 20; g.stroke(); g.setLineDash([]);
    g.strokeStyle = INK; g.lineWidth = 42; g.beginPath(); g.moveTo(190, 420); g.lineTo(290, 520); g.moveTo(290, 420); g.lineTo(190, 520); g.stroke(); g.strokeStyle = RED; g.lineWidth = 26; g.stroke(); g.restore(); }
  vig(g, 0.34, 520, 1300); grain(g, u); }

// ---------- the forearm cut-away shared by cordBoard + stitchBoard: gap = the width of the cut (px), bend = the finger curl 0..1 ----------
function arm(g, sk, gap, bend, stitch, u) { const sk2 = shade(sk, -0.16), y0 = 640, y1 = 1280, ym = (y0 + y1) / 2;
  // forearm (left, big) + hand + the stiff finger straight to the right
  g.fillStyle = INK; rr(g, -80, y0 - 14, 760, y1 - y0 + 28, 120); g.fill(); g.fillStyle = sk; rr(g, -80, y0, 760, y1 - y0, 106); g.fill();
  // the cut-away window: pink muscle
  g.fillStyle = INK; rr(g, 40, y0 + 70, 620, y1 - y0 - 140, 50); g.fill(); g.fillStyle = '#E87A8A'; rr(g, 54, y0 + 84, 592, y1 - y0 - 168, 40); g.fill(); g.fillStyle = '#F2A0AA'; for (let i = 0; i < 4; i++) { rr(g, 70, y0 + 100 + i * 100, 560, 34, 17); g.fill(); }
  // the finger (index) from the hand: straight at bend 0, curls down at bend 1
  const fx = 690; g.save(); g.translate(fx, ym); g.rotate(bend * 1.1); g.fillStyle = INK; rr(g, 0, -64, 430, 128, 64); g.fill(); g.fillStyle = sk; rr(g, 12, -52, 406, 104, 52); g.fill(); g.fillStyle = sk2; rr(g, 30, 14, 360, 26, 13); g.fill(); g.fillStyle = INK; g.fillRect(150, -40, 5, 80); g.fillRect(290, -40, 5, 80); g.restore();
  // the cord (a pale tendon band) with the gap in the middle; ends fray with small tufts
  const cx0 = 90, cx1 = 640, mid = 360, hw = 36; for (const [a, b] of [[cx0, mid - gap / 2], [mid + gap / 2, cx1]]) { if (b <= a) continue; g.fillStyle = INK; rr(g, a - 8, ym - hw - 8, b - a + 16, 2 * hw + 16, hw); g.fill(); g.fillStyle = '#FFF6D8'; rr(g, a, ym - hw, b - a, 2 * hw, hw - 4); g.fill(); g.fillStyle = 'rgba(200,170,110,0.5)'; rr(g, a + 6, ym + 6, max(0, b - a - 12), 18, 8); g.fill(); }
  if (gap > 6) { g.strokeStyle = INK; g.lineWidth = 8; g.lineCap = 'round'; for (const sd of [-1, 1]) for (const dy of [-22, 0, 22]) { const ex = mid + sd * gap / 2; g.beginPath(); g.moveTo(ex, ym + dy); g.lineTo(ex + sd * 20, ym + dy + 8); g.stroke(); }
    g.fillStyle = RED; ell(g, mid, ym, 18, 24); g.fill(); }   // a small red patch in the gap
  // stitches: dark thread crosses over the join
  for (let i = 0; i < stitch; i++) { const sx = mid - 40 + i * 40, a = ss((u * 3 - i * 0.5)); g.strokeStyle = INK; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(sx - 12, ym - 44 * a); g.lineTo(sx + 12, ym + 44 * a); g.moveTo(sx + 12, ym - 44 * a); g.lineTo(sx - 12, ym + 44 * a); g.stroke(); g.strokeStyle = '#2A6AD8'; g.lineWidth = 6; g.stroke(); } }
// ---------- 4. cordBoard: the cord is cut in two ----------
export function cordBoard(g, u, o = {}) { bgf(g, '#FFD0D8', '#7A2E4A', 540, 760); g.save(); g.translate(0, 0); arm(g, o.skin || '#E0A47A', 70 * ss((u - 0.1) / 0.4), 0, 0, u);
  const kx = ss((u - 0.6) / 0.25); if (kx > 0) { g.save(); g.globalAlpha = kx; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 46; g.beginPath(); g.moveTo(900, 1460); g.lineTo(1000, 1560); g.moveTo(1000, 1460); g.lineTo(900, 1560); g.stroke(); g.strokeStyle = RED; g.lineWidth = 28; g.stroke(); g.restore(); }
  g.restore(); vig(g, 0.34, 520, 1300); grain(g, u); }
// ---------- 5. stitchBoard: the ends close, thread crosses, the finger bends ----------
export function stitchBoard(g, u, o = {}) { bgf(g, '#CDEBD8', '#1F6E4E', 540, 760); const gap = 70 * (1 - ss(u / 0.45)), st = u > 0.45 ? 4 : 0, bend = ss((u - 1.0) / 0.5);
  arm(g, o.skin || '#E0A47A', gap, bend, st, max(0, u - 0.45));
  const nk = ss((u - 0.3) / 0.3) * (1 - ss((u - 0.85) / 0.2)); if (nk > 0) { g.save(); g.globalAlpha = nk; g.translate(360, 640 - 80 * (1 - nk)); g.rotate(0.4); g.strokeStyle = INK; g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, 110, -2.3, 1.1); g.stroke(); g.strokeStyle = STEEL2; g.lineWidth = 18; g.stroke(); g.restore(); }
  const ck = ss((u - 1.1) / 0.25); if (ck > 0) { g.save(); g.translate(900, 1560); g.scale(ck, ck); g.fillStyle = INK; g.beginPath(); g.arc(0, 0, 120, 0, 7); g.fill(); g.fillStyle = '#3FBF6A'; g.beginPath(); g.arc(0, 0, 108, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 46; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-50, 4); g.lineTo(-12, 44); g.lineTo(54, -40); g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 24; g.stroke(); g.restore(); }
  vig(g, 0.34, 520, 1300); grain(g, u); }

// ---------- 6. emptyBoard: the plate, empty, a few crumbs, a smear, a question mark (the sandwich is gone) ----------
export function emptyBoard(g, u, o = {}) {
  bgf(g, '#FFE3A8', '#B8743A', 540, 760);
  g.fillStyle = INK; rr(g, -20, 1280, 1120, 700, 0); g.fill(); g.fillStyle = '#D9A066'; g.fillRect(-20, 1290, 1120, 640); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(0, 1300, 1080, 26);
  const k = ss(u / 0.3);
  g.fillStyle = 'rgba(0,0,0,0.25)'; ell(g, 548, 1460, 470, 80); g.fill();
  g.fillStyle = INK; ell(g, 540, 1420, 480, 124); g.fill(); g.fillStyle = '#F7F7F2'; ell(g, 540, 1412, 456, 108); g.fill(); g.fillStyle = 'rgba(150,150,165,0.35)'; ell(g, 540, 1416, 300, 62); g.fill();
  g.fillStyle = '#C48A56'; for (const [x, y, a, b] of [[330, 1400, 22, 12], [440, 1440, 14, 8], [620, 1380, 18, 10], [720, 1430, 24, 12], [560, 1420, 12, 7], [800, 1400, 12, 7]]) { ell(g, x, y, a, b, 0.3); g.fill(); }
  g.strokeStyle = '#B8743A'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(410, 1385); g.quadraticCurveTo(500, 1360, 610, 1400); g.stroke();
  g.save(); g.globalAlpha = k; g.translate(540, 760 + 18 * sin(u * 4)); g.rotate(0.06 * sin(u * 3)); g.fillStyle = INK; g.font = '700 760px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineJoin = 'round'; g.lineWidth = 60; g.strokeStyle = INK; g.strokeText('?', 0, 0); g.fillStyle = '#FFE14D'; g.fillText('?', 0, 0); g.restore();
  vig(g, 0.34, 520, 1300); grain(g, u); }
