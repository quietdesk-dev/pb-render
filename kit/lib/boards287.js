// kit/lib/boards287.js (W6m 12-20): s287 "What If You Wore a Hair Tie on Your Wrist" boards + overlays. Boards 1080x1920, u = s since the board started. Cartoon level: no blood, no gore.
// Facts (v3\s287-wore-a-hair-tie\facts.md): a tight hair tie worn on the wrist can trap germs against the skin (hair follicles); a documented infection (abscess) needed surgery to drain and clean it.
//   bandBoard   close-up of a forearm: the hair tie squeezes the wrist, the skin puffs on both sides, pressure ticks
//   germBoard   skin cut-away: the band presses the top, little germs crawl under it and drop down the hair roots
//   cleanBoard  skin cut-away: a pocket of germs under the skin is flushed out with a stream, the pocket shrinks, a bandage goes on (no blood, no cutting shown)
//   nurseWrist  close-up of the nurse's wrist: the hair tie is pinched off her wrist over her hand
// Overlays (drawn in a plate shot): tieRing, bump, golfBall, bandage
import { INK, cl, ss, lerp, grain, vig, rad, lin, shade, rnd } from './boards.js';
const { sin, cos, max, min, PI, abs, hypot } = Math;
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const bg = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1300, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };
const TIE = '#FF4FA0', TIE2 = '#B8207A';

// ---- the hair tie: a ring seen from the front (cx, cy, outer radius R); thick = ring thickness fraction ----
export function tieDraw(g, cx, cy, R, thick = 0.36, a = 1) { g.save(); g.globalAlpha *= a; g.lineJoin = 'round';
  const mid = R * (1 - thick / 2); g.lineCap = 'butt'; g.strokeStyle = INK; g.lineWidth = R * thick + R * 0.16; g.beginPath(); g.arc(cx, cy, mid, 0, 7); g.stroke(); g.strokeStyle = TIE; g.lineWidth = R * thick; g.beginPath(); g.arc(cx, cy, mid, 0, 7); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = R * 0.12; g.lineCap = 'round'; g.beginPath(); g.arc(cx, cy, mid, -2.5, -1.6); g.stroke();
  g.fillStyle = '#FFE1F0'; for (let i = 0; i < 6; i++) { const aa = i * 1.05 + 0.4; g.beginPath(); g.arc(cx + mid * cos(aa), cy + mid * sin(aa), R * 0.05, 0, 7); g.fill(); }
  g.restore(); }

// ---- overlay: a hair tie around a wrist, drawn in a plate shot (x, y = the wrist, ang = the forearm direction, r = the head radius) ----
export function tieRing(g, x, y, ang, r, a = 1) { g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(ang);
  const A = 0.15 * r, Bq = 0.34 * r; g.lineJoin = 'round'; g.lineCap = 'round';
  g.strokeStyle = INK; g.lineWidth = 0.2 * r; g.beginPath(); g.ellipse(0, 0, A, Bq, 0, 0, 7); g.stroke();
  g.strokeStyle = TIE; g.lineWidth = 0.12 * r; g.beginPath(); g.ellipse(0, 0, A, Bq, 0, 0, 7); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.65)'; g.lineWidth = 0.035 * r; g.beginPath(); g.ellipse(0, 0, A, Bq, 0, 3.7, 4.6); g.stroke();
  g.restore(); }

// ---- overlay: a swollen bump on the wrist (same skin, a soft highlight, no color change), k = 0..1 grown, R = max radius ----
export function bump(g, x, y, R, k, skin, a = 1) { if (k <= 0) return; g.save(); g.globalAlpha *= a; const rr = R * (0.15 + 0.85 * ss(k));
  g.beginPath(); g.arc(x, y, rr * 1.1, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(x, y, rr, 0, 7); g.fillStyle = skin; g.fill();
  g.fillStyle = 'rgba(255,255,255,0.35)'; ell(g, x - rr * 0.3, y - rr * 0.35, rr * 0.35, rr * 0.22, -0.6); g.fill();
  g.fillStyle = 'rgba(0,0,0,0.12)'; g.beginPath(); g.arc(x + rr * 0.15, y + rr * 0.25, rr * 0.85, 0.2, 2.6); g.lineTo(x, y); g.fill(); g.restore(); }

// ---- overlay + prop art: a golf ball (white, dimples) ----
export function golfBall(g, x, y, R) { g.save(); g.beginPath(); g.arc(x, y, R * 1.08, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(x, y, R, 0, 7); g.fillStyle = rad(g, x - R * 0.3, y - R * 0.35, R * 0.1, R * 1.1, [[0, '#FFFFFF'], [1, '#CFD6E0']]); g.fill();
  g.fillStyle = 'rgba(120,130,150,0.45)'; for (let i = 0; i < 11; i++) { const aa = i * 2.4, rr = R * (0.2 + 0.5 * rnd(i + 5)); g.beginPath(); g.arc(x + rr * cos(aa), y + rr * sin(aa), R * 0.07, 0, 7); g.fill(); } g.restore(); }

// ---- overlay: a bandage on the wrist ----
export function bandage(g, x, y, ang, r, a = 1) { g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(ang); const W = 0.9 * r, H = 0.5 * r;
  g.beginPath(); g.roundRect(-W / 2 - 3, -H / 2 - 3, W + 6, H + 6, 8); g.fillStyle = INK; g.fill(); g.beginPath(); g.roundRect(-W / 2, -H / 2, W, H, 6); g.fillStyle = '#F6F2E8'; g.fill();
  g.fillStyle = '#E6C79A'; g.fillRect(-W * 0.18, -H / 2, W * 0.36, H); g.restore(); }

// ---- a forearm (skin) from the left edge to a wrist at (wx, wy) and a hand beyond; thick = forearm thickness ----
function arm(g, wx, wy, th, skin, sleeve, puff = 0, opts = {}) {
  const hl = shade(skin, 0.3), dk = shade(skin, -0.18);
  // the forearm
  g.lineJoin = 'round'; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-40, wy - th / 2); g.lineTo(wx - 80, wy - th / 2 + 6); g.quadraticCurveTo(wx - 10, wy - th / 2 + 10, wx + 20, wy - th * 0.45); g.lineTo(wx + 20, wy + th * 0.45); g.quadraticCurveTo(wx - 10, wy + th / 2 - 10, wx - 80, wy + th / 2 - 6); g.lineTo(-40, wy + th / 2); g.closePath();
  g.fillStyle = INK; g.lineWidth = 26; g.strokeStyle = INK; g.stroke(); g.fill(); g.fillStyle = skin; g.fill();
  g.fillStyle = rad(g, wx - 200, wy - th * 0.3, 20, th, [[0, 'rgba(255,255,255,0.28)'], [1, 'rgba(255,255,255,0)']]); g.fill();
  // the hand: a palm and four fingers + thumb, loose
  const hx = wx + 20, hh = th * 0.82;
  g.beginPath(); g.roundRect(hx - 10, wy - hh / 2, 250, hh, 60); g.fillStyle = INK; g.fill(); g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); g.fillStyle = skin; g.fill();
  for (let i = 0; i < 4; i++) { const fy = wy - hh * 0.4 + i * hh * 0.27; g.beginPath(); g.roundRect(hx + 180, fy - 24, 140 - (i % 2) * 14, 48, 24); g.fillStyle = INK; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.fillStyle = skin; g.fill(); }
  g.beginPath(); g.roundRect(hx + 40, wy + hh * 0.38, 150, 52, 26); g.fillStyle = INK; g.fill(); g.lineWidth = 8; g.stroke(); g.fillStyle = skin; g.fill();
  if (sleeve) { g.beginPath(); g.moveTo(-40, wy - th / 2 - 18); g.lineTo(wx - 170, wy - th / 2 - 4); g.lineTo(wx - 170, wy + th / 2 + 4); g.lineTo(-40, wy + th / 2 + 18); g.closePath(); g.fillStyle = INK; g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); g.fill(); g.fillStyle = sleeve; g.fill();
    g.fillStyle = 'rgba(255,255,255,0.2)'; g.fillRect(-40, wy - th / 2, wx - 210, 24); g.fillStyle = shade(sleeve, -0.25); g.fillRect(wx - 196, wy - th / 2 - 4, 22, th + 8); }
}

// ---- the tie squeezes the wrist: the skin puffs on both sides of the band (o.skin) ----
export function bandBoard(g, u, o = {}) { const sk = o.skin || '#F6D3BC'; bg(g, '#FFB6D8', '#7A2A6A', 540, 900);
  const wx = 560, wy = 980, th = 420, sq = ss((u - 0.3) / 0.7), pf = sq * 46, sh = sq * 7 * sin(u * 60) * (1 - ss((u - 1.1) / 0.3));
  g.save(); g.translate(0, 0);
  // soft shadow
  g.fillStyle = 'rgba(0,0,0,0.22)'; ell(g, 540, wy + th * 0.62, 480, 60); g.fill();
  arm(g, wx, wy, th, sk, null, sq);
  // the puffs: skin bulges just left and right of the band
  for (const dx of [-76, 76]) { g.beginPath(); g.ellipse(wx + dx - (dx < 0 ? 0 : -14), wy, 56 + pf * 0.3, th / 2 + pf * 0.7, 0, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.ellipse(wx + dx - (dx < 0 ? 0 : -14), wy, 48 + pf * 0.28, th / 2 - 8 + pf * 0.7, 0, 0, 7); g.fillStyle = sk; g.fill(); }
  // the tie: a vertical band around the wrist that tightens
  const bw = lerp(70, 40, sq), bh = th + 56 - sq * 30; g.save(); g.translate(sh, 0);
  g.beginPath(); g.roundRect(wx - bw / 2 - 8, wy - bh / 2 - 8, bw + 16, bh + 16, 38); g.fillStyle = INK; g.fill(); g.beginPath(); g.roundRect(wx - bw / 2, wy - bh / 2, bw, bh, 30); g.fillStyle = TIE; g.fill();
  g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(wx - bw / 2 + 8, wy - bh / 2 + 24, 10, bh - 48); g.fillStyle = TIE2; g.fillRect(wx + bw / 2 - 16, wy - bh / 2 + 18, 8, bh - 36);
  g.fillStyle = '#FFE1F0'; for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(wx - 6 + 4 * rnd(i), wy - bh / 2 + 50 + i * (bh - 100) / 6, 6, 0, 7); g.fill(); } g.restore();
  // pressure ticks pointing at the band
  g.strokeStyle = '#FFE14A'; g.lineWidth = 14; g.lineCap = 'round'; for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { const yy = wy + (i - 1) * 150, x0 = wx + sd * (230 - 18 * sq), x1 = wx + sd * (140 - 10 * sq); g.globalAlpha = sq; g.beginPath(); g.moveTo(x0, yy); g.lineTo(x1, yy); g.stroke(); } g.globalAlpha = 1;
  g.restore(); vig(g, 0.3, 520, 1300); grain(g, u); }

// ---- a germ: a round green blob with spikes and two eyes ----
function germ(g, x, y, R, t = 0, a = 1) { g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(0.2 * sin(t * 5));
  g.fillStyle = INK; for (let i = 0; i < 9; i++) { const aa = i * 0.7 + 0.2; g.beginPath(); g.arc(R * 1.16 * cos(aa), R * 1.16 * sin(aa), R * 0.3, 0, 7); g.fill(); }
  g.beginPath(); g.arc(0, 0, R * 1.07, 0, 7); g.fill(); g.fillStyle = '#7CD05A'; for (let i = 0; i < 9; i++) { const aa = i * 0.7 + 0.2; g.beginPath(); g.arc(R * 1.16 * cos(aa), R * 1.16 * sin(aa), R * 0.22, 0, 7); g.fill(); }
  g.beginPath(); g.arc(0, 0, R, 0, 7); g.fillStyle = rad(g, -R * 0.3, -R * 0.3, R * 0.1, R, [[0, '#B6F08A'], [1, '#4FAE3A']]); g.fill();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(-R * 0.3, -R * 0.1, R * 0.26, 0, 7); g.arc(R * 0.3, -R * 0.1, R * 0.26, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(-R * 0.26, -R * 0.06, R * 0.12, 0, 7); g.arc(R * 0.34, -R * 0.06, R * 0.12, 0, 7); g.fill();
  g.strokeStyle = INK; g.lineWidth = R * 0.09; g.beginPath(); g.arc(0, R * 0.32, R * 0.2, 0.2, PI - 0.2); g.stroke(); g.restore(); }

// ---- a skin cut-away (a slab): top surface y0, layers below; hair roots dip down at xs; returns nothing ----
function slab(g, y0, sk, roots, open = 0) {
  g.fillStyle = INK; g.fillRect(-30, y0 - 26, 1140, 1000);
  const top = shade(sk, 0.1), mid = shade(sk, -0.08), low = '#E89898';
  g.fillStyle = top; g.fillRect(-30, y0 - 12, 1140, 90); g.fillStyle = mid; g.fillRect(-30, y0 + 78, 1140, 330); g.fillStyle = low; g.fillRect(-30, y0 + 408, 1140, 520);
  g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(-30, y0 - 12, 1140, 18);
  for (const x of roots) { g.fillStyle = INK; g.beginPath(); g.roundRect(x - 34, y0 - 12, 68, 300, 30); g.fill(); g.fillStyle = shade(sk, -0.45); g.beginPath(); g.roundRect(x - 26, y0 - 12, 52, 290, 24); g.fill();
    g.strokeStyle = INK; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y0 - 12); g.lineTo(x + 6, y0 - 90); g.stroke(); }
}

// ---- germs slip under the tie and down the hair roots ----
export function germBoard(g, u, o = {}) { const sk = o.skin || '#F6D3BC'; bg(g, '#7AD2C0', '#1F4A66', 540, 900);
  const y0 = 760, roots = [250, 540, 830]; g.save(); slab(g, y0, sk, roots);
  // the tie pressing down on the top (a side view of the band)
  const pr = ss(u / 0.5) * 6; g.beginPath(); g.roundRect(120, y0 - 120 + pr, 840, 120, 60); g.fillStyle = INK; g.fill(); g.beginPath(); g.roundRect(132, y0 - 108 + pr, 816, 96, 48); g.fillStyle = TIE; g.fill(); g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(180, y0 - 98 + pr, 700, 12);
  g.restore();
  // germs: they crawl in from the left under the tie, then drop down a root each
  for (let i = 0; i < 6; i++) { const rt = roots[i % 3], t0 = 0.15 + i * 0.22, k = cl((u - t0) / 1.6), k1 = ss(k / 0.55), k2 = ss((k - 0.55) / 0.45);
    if (k <= 0) continue; const x = lerp(-60, rt, k1) + 0, yy = lerp(y0 + 34, y0 + 34, k1) + lerp(0, 130 + (i % 2) * 70, k2), xx = lerp(x, rt, k2); germ(g, xx, yy + 6 * sin(u * 9 + i), 34 - (i % 2) * 3, u + i, 1); }
  // little "squish" ticks on the tie
  g.strokeStyle = '#FFE14A'; g.lineWidth = 12; g.lineCap = 'round'; const pk = ss(u / 0.5); for (let i = 0; i < 4; i++) { const x = 220 + i * 200; g.globalAlpha = pk; g.beginPath(); g.moveTo(x, y0 - 210); g.lineTo(x, y0 - 160); g.stroke(); } g.globalAlpha = 1;
  vig(g, 0.3, 520, 1300); grain(g, u); }

// ---- a pocket of germs under the skin is flushed out (no cutting shown, no blood): o.flush = the second the stream starts ----
export function cleanBoard(g, u, o = {}) { const sk = o.skin || '#F6D3BC'; bg(g, '#8FD8FF', '#1E4A8A', 540, 900);
  const y0 = 620, fl = o.flush ?? 0.5, k = ss((u - fl) / 1.3), px = 540, py = y0 + 320; g.save(); slab(g, y0, sk, []);
  // the pocket: a pale yellow bubble that shrinks as it is flushed
  const R = lerp(230, 40, k); g.beginPath(); ell(g, px, py, R * 1.12, R * 0.88); g.fillStyle = INK; g.fill(); ell(g, px, py, R, R * 0.78); g.fillStyle = rad(g, px - R * 0.3, py - R * 0.3, R * 0.1, R, [[0, '#FFF6B0'], [1, '#E8C84A']]); g.fill();
  g.save(); ell(g, px, py, R, R * 0.78); g.clip(); for (let i = 0; i < 7; i++) { const a = 1 - k * 1.1; if (a > 0) germ(g, px - 90 + (i % 4) * 62 + 8 * sin(u * 6 + i), py - 40 + (i % 3) * 45 + 6 * cos(u * 5 + i), 26, u + i, a); } g.restore();
  g.restore();
  // the tool: a silver tube comes in from the top right, a blue stream flows into the pocket, a thin drain out on the left
  const tk = ss((u - 0.1) / 0.5), tx = 840, ty = lerp(y0 - 400, y0 - 20, tk); g.save(); g.lineCap = 'round';
  g.strokeStyle = INK; g.lineWidth = 60; g.beginPath(); g.moveTo(tx + 140, ty - 320); g.lineTo(tx, ty); g.stroke(); g.strokeStyle = '#C9D2DC'; g.lineWidth = 40; g.beginPath(); g.moveTo(tx + 140, ty - 320); g.lineTo(tx, ty); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 9; g.beginPath(); g.moveTo(tx + 128, ty - 330); g.lineTo(tx - 6, ty - 12); g.stroke();
  const fs = ss((u - fl) / 0.3) * (1 - ss((u - fl - 1.6) / 0.4)); if (fs > 0) { g.globalAlpha = fs; g.strokeStyle = '#5AC8FF'; g.lineWidth = 34; for (let i = 0; i < 6; i++) { const f = ((u * 2.2 + i / 6) % 1); g.beginPath(); g.moveTo(lerp(tx, px + 40, f), lerp(ty, py - 40, f)); g.lineTo(lerp(tx, px + 40, min(1, f + 0.12)), lerp(ty, py - 40, min(1, f + 0.12))); g.stroke(); }
    // germs wash out to the left
    for (let i = 0; i < 4; i++) { const f = ((u * 0.9 + i / 4) % 1); germ(g, lerp(px - 60, 120, f), lerp(py, y0 - 90, f) - 90 * sin(f * PI), 28, u + i, fs * (1 - f * 0.4)); } }
  g.restore();
  // a clean bandage goes on at the end
  const bk = ss((u - fl - 1.7) / 0.4); if (bk > 0) { g.save(); g.globalAlpha = bk; g.translate(540, y0 - 20 - (1 - bk) * 120); g.rotate(-0.06); g.beginPath(); g.roundRect(-230, -62, 460, 124, 24); g.fillStyle = INK; g.fill(); g.beginPath(); g.roundRect(-218, -50, 436, 100, 16); g.fillStyle = '#F6F2E8'; g.fill(); g.fillStyle = '#E6C79A'; g.fillRect(-70, -50, 140, 100); g.restore(); }
  vig(g, 0.3, 520, 1300); grain(g, u); }

// ---- the nurse's wrist: the tie is pinched off over her hand (o.skin = her skin, o.sleeve = her scrubs) ----
export function nurseWrist(g, u, o = {}) { const sk = o.skin || '#D9A178', sl = o.sleeve || '#5FB8A8'; bg(g, '#9AE8D8', '#1F6A6A', 540, 900);
  const wx = 420, wy = 980, th = 360; g.fillStyle = 'rgba(0,0,0,0.22)'; ell(g, 540, wy + th * 0.62, 480, 56); g.fill();
  arm(g, wx, wy, th, sk, sl, 0);
  // the tie slides off over the hand
  const k = ss((u - 0.1) / 0.8), x = lerp(wx - 30, wx + 330, k), s = lerp(1, 0.72, ss((k - 0.3) / 0.4));
  g.save(); g.translate(x, wy); g.scale(0.42 * s, 1); tieDraw(g, 0, 0, th * 0.5 * (0.95 + 0.1 * s), 0.34); g.restore();
  // the pinching fingers (the other hand) at the tie
  const fx = x + 60, fy = wy - th * 0.58 - 20 * (1 - k); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 78; g.beginPath(); g.moveTo(fx + 150, fy - 220); g.lineTo(fx, fy); g.stroke(); g.strokeStyle = sk; g.lineWidth = 56; g.beginPath(); g.moveTo(fx + 150, fy - 220); g.lineTo(fx, fy); g.stroke();
  g.strokeStyle = INK; g.lineWidth = 78; g.beginPath(); g.moveTo(fx + 200, fy - 60); g.lineTo(fx + 8, fy + 10); g.stroke(); g.strokeStyle = sk; g.lineWidth = 56; g.beginPath(); g.moveTo(fx + 200, fy - 60); g.lineTo(fx + 8, fy + 10); g.stroke();
  // a pop mark when the tie is free
  const pk = ss((u - 0.85) / 0.15) * (1 - ss((u - 1.1) / 0.3)); if (pk > 0) { g.save(); g.globalAlpha = pk; g.strokeStyle = '#FFE14A'; g.lineWidth = 14; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { const a = -PI / 2 + (i - 2.5) * 0.5; g.beginPath(); g.moveTo(x + 300 + 120 * cos(a), wy - 40 + 120 * sin(a)); g.lineTo(x + 300 + 190 * cos(a), wy - 40 + 190 * sin(a)); g.stroke(); } g.restore(); }
  vig(g, 0.3, 520, 1300); grain(g, u); }

// ---- one board: the squeeze, then the cut-away with the germs (one board, so no two board styles in a row) ----
export function wristBoard(g, u, o = {}) { const sw = o.swap ?? 1.3, ph = ss((u - sw) / 0.22);
  if (ph < 1) bandBoard(g, u, o);
  if (ph > 0) { g.save(); g.globalAlpha = ph; germBoard(g, max(0, u - sw + 0.2), o); g.restore(); } }
