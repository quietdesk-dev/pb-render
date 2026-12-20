// kit/lib/boards291.js (W6r 12-20): s291 "What If You Shaved Too Close" boards + head overlays + props. Boards 1080x1920, u = s since the board started. NO flashing (soft swings <= 0.25 alpha, <= 1.5 Hz). NO blood, no gore: nicks are tiny pink lines, the drain is a bump that shrinks.
// Facts (v3\s291-shaved-too-close\facts.md): a razor nick lets germs into a hair root (folliculitis); a deep infection can become an abscess that a doctor drains.
//   strokeBoard  the lower face, a razor sweeps UP the chin three times against the grain (hairs point down), the skin gets red streaks
//   nickBoard    skin cross-section: tiny nicks open in the surface, germs drop in and dive down the hair roots
//   bumpBoard    the chin in profile: a red bump swells while soft throb rings pulse out of it
//   grapeBoard   the bump beside a real grape, an equals sign (same size)
//   drainBoard   the bump shrinks, a clean gauze pad slides over it, a green check
//   overlays (plate px, follow the head joint Hd): foam, bumpHead, bandage; hairsRing (the punchline ring); razor291 held prop; scalpel291 held prop
import { INK, cl, ss, lerp, grain, vig, rad, lin, shade, rnd } from './boards.js';
import { fitText } from './short.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI, hypot } = Math;
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const bgf = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1350, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };
const BUMP = '#E4626A', BUMP2 = '#F08A8E';

// ---------- held props ----------
// an old safety razor, held upright by the handle: chrome handle with a dark grip, a T head with a silver blade edge
addProp('razor291', 11, 'h', { rot: -PI / 2, use: [-2.6, 0], band: 2.2, draw(g) {
  g.rotate(-PI / 2); g.lineJoin = 'round'; g.lineCap = 'round';
  g.beginPath(); g.roundRect(-6.2, -0.95, 8.6, 1.9, 0.9); g.fillStyle = '#2E3440'; g.fill(); g.lineWidth = 0.4; g.strokeStyle = '#120E18'; g.stroke();
  g.fillStyle = '#C9D2DC'; g.fillRect(2.2, -0.7, 1.6, 1.4); g.strokeRect(2.2, -0.7, 1.6, 1.4);
  g.beginPath(); g.roundRect(3.6, -2.7, 2.8, 5.4, 0.5); g.fillStyle = '#9AA3B0'; g.fill(); g.stroke();
  g.fillStyle = '#F4F8FC'; g.fillRect(5.6, -2.4, 0.7, 4.8); g.fillStyle = '#E8473B'; g.fillRect(-4.8, -0.95, 1.1, 1.9); } });
// a small scalpel (handle + a tiny silver blade), held by the doctor: no blood, cartoon-size
addProp('scalpel291', 7.5, 'h', { rot: 0, use: [0, 3.4], draw(g) {
  g.lineJoin = 'round'; g.beginPath(); g.roundRect(-0.9, -1.8, 1.8, 6.4, 0.7); g.fillStyle = '#4A90E0'; g.fill(); g.lineWidth = 0.4; g.strokeStyle = '#120E18'; g.stroke();
  g.beginPath(); g.moveTo(-0.5, -1.8); g.lineTo(0.5, -1.8); g.lineTo(0.15, -5.4); g.closePath(); g.fillStyle = '#E6EDF5'; g.fill(); g.stroke(); } });

// ---------- head overlays (plate px, around the head centre x, y, head radius r, facing f) ----------
// shaving foam on the jaw and chin (below the mouth): white clumps with a soft shade, k = 0..1 fade-in
export function foam(g, x, y, r, f, k = 1, t = 0) { if (k <= 0) return; g.save(); g.globalAlpha = k;
  const pts = [[-0.62, 0.4, 0.22], [-0.48, 0.66, 0.24], [-0.26, 0.86, 0.26], [0, 0.94, 0.27], [0.26, 0.86, 0.26], [0.48, 0.66, 0.24], [0.62, 0.4, 0.22], [-0.3, 0.64, 0.2], [0.3, 0.64, 0.2], [0, 0.72, 0.22]];
  for (const [dx, dy, rad_] of pts) { g.fillStyle = INK; ell(g, x + dx * r, y + dy * r + 0.02 * r * sin(t * 3 + dx * 9), rad_ * r + 0.03 * r, rad_ * r * 0.9 + 0.03 * r); g.fill(); }
  for (const [dx, dy, rad_] of pts) { g.fillStyle = '#FFFFFF'; ell(g, x + dx * r, y + dy * r + 0.02 * r * sin(t * 3 + dx * 9), rad_ * r, rad_ * r * 0.9); g.fill(); g.fillStyle = 'rgba(150,170,200,0.28)'; ell(g, x + dx * r + 0.04 * r, y + dy * r + 0.06 * r, rad_ * r * 0.6, rad_ * r * 0.42); g.fill(); }
  g.restore(); }
// the chin bump: a red dome (k 0..1, 1 = grape size), a bright glint, throb rings at the larger sizes (soft). cx offset: o.dx (head radii, along facing), o.dy
export function bumpHead(g, x, y, r, f, k = 1, t = 0, o = {}) { if (k <= 0) return; const bx = x + (o.dx ?? 0.3) * r * f, by = y + (o.dy ?? 0.84) * r, R = r * (0.07 + 0.3 * k);
  g.save(); if (k > 0.5) { g.strokeStyle = `rgba(240,90,90,${0.2 + 0.1 * sin(t * 6)})`; g.lineWidth = 0.05 * r; for (let i = 0; i < 2; i++) { g.beginPath(); g.arc(bx, by, R * (1.35 + 0.22 * i + 0.05 * sin(t * 6 + i)), 0, 7); g.stroke(); } }
  g.fillStyle = INK; ell(g, bx, by, R + 0.035 * r, R * 0.95 + 0.035 * r); g.fill(); g.fillStyle = BUMP; ell(g, bx, by, R, R * 0.95); g.fill();
  g.fillStyle = BUMP2; ell(g, bx - 0.2 * R, by - 0.25 * R, 0.55 * R, 0.4 * R); g.fill(); g.fillStyle = 'rgba(255,255,255,0.65)'; ell(g, bx - 0.38 * R, by - 0.42 * R, 0.2 * R, 0.12 * R, -0.5); g.fill(); g.restore(); }
// a big bandage on the chin: a white gauze pad with an ink outline, two cream tape strips crossing it
export function bandage(g, x, y, r, f, k = 1, o = {}) { if (k <= 0) return; const bx = x + (o.dx ?? 0.12) * r * f, by = y + (o.dy ?? 0.82) * r, W = (o.w ?? 0.85) * r, H = (o.h ?? 0.62) * r;
  g.save(); g.globalAlpha = k; g.translate(bx, by); g.rotate(0.06 * f);
  g.fillStyle = INK; rr(g, -W / 2 - 0.045 * r, -H / 2 - 0.045 * r, W + 0.09 * r, H + 0.09 * r, 0.1 * r); g.fill(); g.fillStyle = '#F7F3EA'; rr(g, -W / 2, -H / 2, W, H, 0.08 * r); g.fill();
  g.fillStyle = '#FFFFFF'; rr(g, -0.3 * W, -0.32 * H, 0.6 * W, 0.64 * H, 0.05 * r); g.fill(); g.strokeStyle = 'rgba(160,130,90,0.55)'; g.lineWidth = 0.025 * r; g.strokeRect(-0.3 * W, -0.32 * H, 0.6 * W, 0.64 * H);
  g.strokeStyle = 'rgba(190,160,120,0.6)'; g.lineWidth = 0.02 * r; for (let i = -1; i <= 1; i += 2) { g.beginPath(); g.moveTo(i * 0.5 * W, -H / 2 + 0.05 * r); g.lineTo(i * 0.5 * W, H / 2 - 0.05 * r); g.stroke(); }
  g.restore(); }

// ---------- the punchline ring: a zoomed chin with SIX hairs, a little 6 ----------
export function hairsRing(g, cx, cy, R, k, skin, t = 0) { if (k <= 0) return; g.save(); g.translate(cx, cy); g.scale(k, k);
  g.beginPath(); g.arc(0, 0, R + 0.09 * R, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(0, 0, R, 0, 7); g.fillStyle = '#FFF0D2'; g.fill(); g.save(); g.beginPath(); g.arc(0, 0, R, 0, 7); g.clip();
  g.fillStyle = INK; ell(g, 0, 0.55 * R, 0.78 * R + 6, 0.62 * R + 6); g.fill(); g.fillStyle = skin; ell(g, 0, 0.55 * R, 0.78 * R, 0.62 * R); g.fill();   // a big chin
  const H = [[-0.44, 0.1], [-0.22, 0.2], [0.02, 0.06], [0.26, 0.22], [0.46, 0.1], [0.0, 0.34]];
  g.lineCap = 'round'; for (const [dx, dy] of H) { const hx = dx * R, hy = dy * R + 0.12 * R, sw = 0.03 * sin(t * 4 + dx * 7); g.strokeStyle = INK; g.lineWidth = 0.1 * R; g.beginPath(); g.moveTo(hx, hy + 0.1 * R); g.quadraticCurveTo(hx + 0.05 * R, hy - 0.1 * R, hx + (0.1 + sw) * R, hy - 0.3 * R); g.stroke();
    g.strokeStyle = '#3A2A20'; g.lineWidth = 0.05 * R; g.stroke(); }
  g.restore(); fitText(g, 'SIX HAIRS', 0, 0.78 * R, R * 1.55, R * 0.3, { col: '#FFD84A', stroke: [INK, 7] }); g.restore(); }

// ---------- 1. strokeBoard: the lower face, the razor sweeps UP the chin three times against the grain ----------
export function strokeBoard(g, u, o = {}) { const sk = o.skin || '#E0A47A';
  bgf(g, '#9AD4F0', '#2E6FA6', 540, 800); g.fillStyle = 'rgba(255,255,255,0.1)'; for (let i = 0; i < 5; i++) { ell(g, 150 + i * 200, 1700 + 40 * sin(i * 3), 120, 120); g.fill(); }
  const cx = 540, cy = 760; g.fillStyle = INK; ell(g, cx, cy, 430 + 12, 600 + 12); g.fill(); g.fillStyle = sk; ell(g, cx, cy, 430, 600); g.fill();
  g.strokeStyle = INK; g.lineWidth = 22; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - 190, 520); g.quadraticCurveTo(cx, 590, cx + 190, 520); g.stroke();   // the mouth
  const per = 0.65, ph = (u % per) / per, pass = Math.floor(u / per);   // three passes up the same spot
  const x0 = cx + 8, yBot = 1230, yTop = 780, ry = lerp(yBot, yTop, ss(ph));
  // red streak: grows with every pass
  const red = min(0.55, 0.18 * (pass + (pass >= 3 ? 0 : ph))); g.fillStyle = `rgba(230,70,80,${red})`; rr(g, x0 - 70, yTop - 10, 140, yBot - yTop, 50); g.fill();
  // the stubble: hairs point DOWN (the grain); a few lie flat after each pass
  g.strokeStyle = '#4A3226'; g.lineWidth = 7; for (let i = 0; i < 70; i++) { const hx = cx - 300 + rnd(i + 3) * 600, hy = 700 + rnd(i + 91) * 520; if (((hx - cx) / 430) ** 2 + ((hy - cy) / 600) ** 2 > 0.85) continue; g.beginPath(); g.moveTo(hx, hy); g.lineTo(hx + 4, hy + 24); g.stroke(); }
  // the razor (head up the chin, handle down-right) and the up arrows
  g.save(); g.translate(x0 + 40, ry); g.rotate(0.25); g.fillStyle = INK; rr(g, -26, 20, 52, 390, 24); g.fill(); g.fillStyle = '#2E3440'; rr(g, -18, 28, 36, 374, 18); g.fill();
  g.fillStyle = INK; rr(g, -92, -46, 184, 78, 20); g.fill(); g.fillStyle = '#9AA3B0'; rr(g, -82, -38, 164, 62, 14); g.fill(); g.fillStyle = '#F4F8FC'; rr(g, -78, -34, 156, 14, 7); g.fill(); g.restore();
  for (let i = 0; i < 3; i++) { const ax = cx - 250 + i * 250 + (i === 1 ? 0 : 0), ay = 1060 - 40 * ((u * 1.6 + i * 0.3) % 1); g.fillStyle = INK; g.beginPath(); g.moveTo(ax, ay - 70); g.lineTo(ax - 52, ay + 4); g.lineTo(ax - 20, ay + 4); g.lineTo(ax - 20, ay + 70); g.lineTo(ax + 20, ay + 70); g.lineTo(ax + 20, ay + 4); g.lineTo(ax + 52, ay + 4); g.closePath(); g.fill(); g.fillStyle = '#FFE14D'; g.beginPath(); g.moveTo(ax, ay - 56); g.lineTo(ax - 38, ay - 4); g.lineTo(ax - 8, ay - 4); g.lineTo(ax - 8, ay + 56); g.lineTo(ax + 8, ay + 56); g.lineTo(ax + 8, ay - 4); g.lineTo(ax + 38, ay - 4); g.closePath(); g.fill(); }
  vig(g, 0.34, 520, 1300); grain(g, u); }

// ---------- 2. nickBoard: skin cross-section, tiny nicks, germs drop in and dive down the hair roots ----------
export function nickBoard(g, u, o = {}) { const sk = o.skin || '#E0A47A';
  bgf(g, '#C07A9A', '#4A2A5E', 540, 900); const top = 700;
  // layers: epidermis (skin), dermis (a bit pinker), fat (cream)
  g.fillStyle = INK; g.fillRect(-10, top - 12, 1100, 1300); g.fillStyle = sk; g.fillRect(0, top, 1080, 190); g.fillStyle = shade(sk, -0.12); g.fillRect(0, top + 190, 1080, 520); g.fillStyle = '#F6DFA8'; g.fillRect(0, top + 710, 1080, 400);
  g.strokeStyle = 'rgba(0,0,0,0.12)'; g.lineWidth = 6; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(0, top + 190 + i * 4); g.lineTo(1080, top + 190 + i * 4); g.stroke(); break; }
  const roots = [180, 400, 640, 880], nicks = [[290, 0.2], [520, 0.45], [760, 0.7], [975, 0.9]];
  // the hairs: shaft out of the skin (cut short) down to a bulb root
  roots.forEach((x) => { g.fillStyle = INK; rr(g, x - 26, top - 70, 52, 500, 22); g.fill(); g.fillStyle = '#4A3226'; rr(g, x - 17, top - 62, 34, 486, 17); g.fill(); g.fillStyle = INK; ell(g, x, top + 460, 56, 48); g.fill(); g.fillStyle = '#E8B8A8'; ell(g, x, top + 460, 46, 38); g.fill(); });
  // the nicks: V-cuts in the surface line (tiny, pink, no blood)
  nicks.forEach(([x, at]) => { const k = ss((u - at) / 0.25); if (k <= 0) return; g.fillStyle = INK; g.beginPath(); g.moveTo(x - 40 * k, top - 14); g.lineTo(x, top + 110 * k); g.lineTo(x + 40 * k, top - 14); g.closePath(); g.fill(); g.fillStyle = '#F2A0B0'; g.beginPath(); g.moveTo(x - 24 * k, top - 8); g.lineTo(x, top + 84 * k); g.lineTo(x + 24 * k, top - 8); g.closePath(); g.fill(); });
  // the germs: green blobs with angry eyes, drop into each nick, then slide down along the nearest root
  const germ = (x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = INK; for (let a = 0; a < 8; a++) { const an = a * PI / 4; g.beginPath(); g.arc(cos(an) * 46, sin(an) * 46, 13, 0, 7); g.fill(); } ell(g, 0, 0, 44, 40); g.fill(); g.fillStyle = '#6CC83A'; ell(g, 0, 0, 36, 32); g.fill(); g.fillStyle = '#FFFFFF'; ell(g, -12, -6, 9, 11); g.fill(); ell(g, 12, -6, 9, 11); g.fill(); g.fillStyle = INK; ell(g, -11, -4, 4, 5); g.fill(); ell(g, 13, -4, 4, 5); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.beginPath(); g.moveTo(-22, -20); g.lineTo(-4, -12); g.moveTo(22, -20); g.lineTo(4, -12); g.stroke(); g.restore(); };
  nicks.forEach(([x, at], i) => { const t0 = at + 0.15, k = (u - t0) / 0.9; if (k < 0) return; const rx = roots[i], drop = ss(k / 0.4), dive = ss((k - 0.35) / 0.65);
    const gx = lerp(x, rx, dive), gy = lerp(top - 380, top + 80, drop) + (top + 430 - (top + 80)) * dive; germ(gx, gy, 1.0 - 0.25 * dive); });
  // a big magnified ring-free caption bar is not used: the picture explains itself
  vig(g, 0.34, 520, 1300); grain(g, u); }

// ---------- the face, front view (for the bump boards): an egg with eyes, nose, mouth; the chin is at the bottom ----------
function chinProfile(g, sk, cx, cy, s = 1) { g.save(); g.translate(cx, cy); g.scale(s, s);
  g.fillStyle = INK; ell(g, 0, 0, 430 + 12, 560 + 12); g.fill(); g.fillStyle = sk; ell(g, 0, 0, 430, 560); g.fill();
  for (const sd of [-1, 1]) { g.fillStyle = INK; ell(g, sd * 150, -170, 70, 80); g.fill(); g.fillStyle = '#FFFFFF'; ell(g, sd * 150, -170, 60, 70); g.fill(); g.fillStyle = INK; ell(g, sd * 150, -158, 28, 32); g.fill(); }
  g.strokeStyle = INK; g.lineWidth = 18; g.lineCap = 'round'; g.beginPath(); g.moveTo(-30, 20); g.quadraticCurveTo(0, 60, 40, 24); g.stroke();   // the nose
  g.beginPath(); g.moveTo(-160, 230); g.quadraticCurveTo(0, 330, 160, 230); g.stroke(); g.restore(); }
// ---------- 3. bumpBoard: the chin swells, soft throb rings ----------
export function bumpBoard(g, u, o = {}) { const sk = o.skin || '#E0A47A';
  bgf(g, '#F2926A', '#8A2A4A', 540, 900); const cx = 540, cy = 800; chinProfile(g, sk, cx, cy, 1);
  const k = ss(u / 1.1), bx = cx + 90, by = cy + 560 - 15, R = 40 + 150 * k;
  if (k > 0.2) for (let i = 0; i < 3; i++) { const ph = ((u * 1.2 + i / 3) % 1); g.strokeStyle = `rgba(255,255,255,${0.35 * (1 - ph)})`; g.lineWidth = 12; g.beginPath(); g.arc(bx, by, R * (1.15 + 0.8 * ph), 0, 7); g.stroke(); }
  g.fillStyle = INK; ell(g, bx, by, R + 12, R * 0.92 + 12); g.fill(); g.fillStyle = BUMP; ell(g, bx, by, R, R * 0.92); g.fill(); g.fillStyle = BUMP2; ell(g, bx - 0.2 * R, by - 0.25 * R, 0.6 * R, 0.4 * R); g.fill(); g.fillStyle = 'rgba(255,255,255,0.7)'; ell(g, bx - 0.4 * R, by - 0.42 * R, 0.2 * R, 0.12 * R, -0.5); g.fill();
  vig(g, 0.34, 520, 1300); grain(g, u); }
// ---------- 4. grapeBoard: the bump = a grape ----------
export function grapeBoard(g, u, o = {}) { const sk = o.skin || '#E0A47A';
  bgf(g, '#B88AE8', '#3A2478', 540, 900); const k = ss(u / 0.35), Rb = 190;
  // left: the bump on a skin disc; right: a purple grape on a stem
  g.save(); g.translate(0, 120 * (1 - k)); g.globalAlpha = k;
  g.fillStyle = INK; ell(g, 290, 960, 270, 270); g.fill(); g.fillStyle = sk; ell(g, 290, 960, 258, 258); g.fill(); g.fillStyle = INK; ell(g, 290, 960, Rb + 12, Rb * 0.92 + 12); g.fill(); g.fillStyle = BUMP; ell(g, 290, 960, Rb, Rb * 0.92); g.fill(); g.fillStyle = BUMP2; ell(g, 250, 910, 0.6 * Rb, 0.4 * Rb); g.fill(); g.fillStyle = 'rgba(255,255,255,0.7)'; ell(g, 215, 880, 0.2 * Rb, 0.12 * Rb, -0.5); g.fill();
  g.fillStyle = INK; ell(g, 800, 970, Rb + 12, Rb * 0.95 + 12); g.fill(); g.fillStyle = '#7A3AB8'; ell(g, 800, 970, Rb, Rb * 0.95); g.fill(); g.fillStyle = '#9A5AD8'; ell(g, 760, 920, 0.6 * Rb, 0.42 * Rb); g.fill(); g.fillStyle = 'rgba(255,255,255,0.7)'; ell(g, 722, 886, 0.2 * Rb, 0.12 * Rb, -0.5); g.fill();
  g.strokeStyle = INK; g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); g.moveTo(800, 790); g.quadraticCurveTo(800, 700, 850, 650); g.stroke(); g.strokeStyle = '#5AA84A'; g.lineWidth = 18; g.stroke();
  g.fillStyle = INK; for (const y of [880, 1040]) { rr(g, 460, y - 14, 160, 36, 14); g.fill(); } g.fillStyle = '#FFE14D'; for (const y of [880, 1040]) { rr(g, 468, y - 7, 144, 22, 9); g.fill(); }
  g.restore(); vig(g, 0.34, 520, 1300); grain(g, u); }
// ---------- 5. drainBoard: the bump shrinks, a clean gauze pad slides over it, a green check ----------
export function drainBoard(g, u, o = {}) { const sk = o.skin || '#E0A47A';
  bgf(g, '#7ADBC8', '#1E6E86', 540, 900); const cx = 540, cy = 800; chinProfile(g, sk, cx, cy, 1);
  const sh = ss((u - 0.1) / 0.55), bx = cx + 90, by = cy + 560 - 15, R = 190 - 140 * sh;
  g.fillStyle = INK; ell(g, bx, by, R + 12, R * 0.92 + 12); g.fill(); g.fillStyle = BUMP; ell(g, bx, by, R, R * 0.92); g.fill(); g.fillStyle = BUMP2; ell(g, bx - 0.2 * R, by - 0.25 * R, 0.6 * R, 0.4 * R); g.fill();
  // the gauze pad slides in from the right and covers it
  const pk = ss((u - 0.6) / 0.45); if (pk > 0) { g.save(); g.translate(lerp(520, 0, pk), 0); g.fillStyle = INK; rr(g, bx - 175, by - 125, 350, 250, 36); g.fill(); g.fillStyle = '#F7F3EA'; rr(g, bx - 160, by - 110, 320, 220, 28); g.fill(); g.fillStyle = '#FFFFFF'; rr(g, bx - 100, by - 70, 200, 140, 18); g.fill(); g.strokeStyle = 'rgba(160,130,90,0.55)'; g.lineWidth = 8; g.strokeRect(bx - 100, by - 70, 200, 140); g.restore(); }
  const ck = ss((u - 0.95) / 0.3); if (ck > 0) { g.save(); g.translate(760, 560); g.scale(ck, ck); g.fillStyle = INK; g.beginPath(); g.arc(0, 0, 150, 0, 7); g.fill(); g.fillStyle = '#3FBF6A'; g.beginPath(); g.arc(0, 0, 136, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 56; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-64, 4); g.lineTo(-18, 52); g.lineTo(70, -50); g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 34; g.stroke(); g.restore(); }
  vig(g, 0.34, 520, 1300); grain(g, u); }
