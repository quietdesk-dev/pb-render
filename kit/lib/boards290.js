// kit/lib/boards290.js (W6s 12-20): s290 "What If You Tried On a Ring That Was Too Small" boards + props + overlays. Boards 1080x1920, u = s since the board started. Cartoon level: no blood, no gore. Objects have NO faces.
// Facts (v3\s290-tried-on-a-ring\facts.md): a ring stuck on a swelling finger squeezes tighter; soap/ice/butter often fail; a ring cutter cuts it off.
//   ringOnBoard   a big hand, a gold ring with a purple gem is pushed onto the finger
//   pullBoard     the hand pulls and twists the ring, the finger puffs around it (arrows show the twist)
//   homeBoard     three quick rows: soap, ice, butter: each tries, the ring stays (red X)
//   bendBoard     the finger bends and straightens easily; the cut ring lies beside it
// Props (addProp in the spec or here): ring290, cutter290. Overlays: ringBand, puffFinger, gumballMachine, cutRing.
import { addProp } from './acts.js';
import { INK, cl, ss, lerp, grain, vig, rad, lin, shade, rnd } from './boards.js';
const { sin, cos, max, min, PI, abs, hypot } = Math;
const GOLD = '#F2B91E', GOLD2 = '#B8820E', GEM = '#8A4BE0';
const bg = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1300, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

// ---- the ring seen from the front (cx, cy = centre, R = outer radius): gold band + a purple plastic gem on top ----
export function ringArt(g, cx, cy, R, a = 1) { g.save(); g.globalAlpha *= a; g.lineJoin = 'round';
  const th = R * 0.3, mid = R - th / 2;
  g.strokeStyle = INK; g.lineWidth = th + R * 0.14; g.beginPath(); g.arc(cx, cy, mid, 0, 7); g.stroke();
  g.strokeStyle = GOLD; g.lineWidth = th; g.beginPath(); g.arc(cx, cy, mid, 0, 7); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = R * 0.07; g.lineCap = 'round'; g.beginPath(); g.arc(cx, cy, mid, 3.7, 4.5); g.stroke();
  // the gem on top
  const gy = cy - R - R * 0.06, gr = R * 0.34; g.beginPath(); g.moveTo(cx - gr, gy + gr * 0.4); g.lineTo(cx - gr * 0.7, gy - gr * 0.7); g.lineTo(cx + gr * 0.7, gy - gr * 0.7); g.lineTo(cx + gr, gy + gr * 0.4); g.lineTo(cx, gy + gr * 0.95); g.closePath();
  g.fillStyle = INK; g.lineWidth = R * 0.14; g.strokeStyle = INK; g.stroke(); g.fill(); g.fillStyle = GEM; g.fill();
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.moveTo(cx - gr * 0.6, gy - gr * 0.45); g.lineTo(cx - gr * 0.1, gy - gr * 0.45); g.lineTo(cx - gr * 0.35, gy + gr * 0.2); g.closePath(); g.fill();
  g.restore(); }
// held prop: a ring ~1.5 in across (cartoon size so it reads on a phone)
addProp('ring290', 3.0, 'd', { rot: -PI / 2, use: [0, 0], band: 0, draw(g) { ringArt(g, 0, 0, 4); } });
// the ring cutter: a hand grip + a stem with a small round saw blade at the tip (tip = +y, like the kit's syringe)
addProp('cutter290', 7.5, 'h', { rot: 0, use: [0, 11], draw(g) {
  g.lineJoin = 'round'; g.beginPath(); g.roundRect(-1.9, -8, 3.8, 10, 1.4); g.fillStyle = '#E8473B'; g.fill(); g.lineWidth = 0.5; g.strokeStyle = '#120E18'; g.stroke();
  g.fillStyle = '#C9D2DC'; g.fillRect(-0.5, 2, 1, 5); g.strokeRect(-0.5, 2, 1, 5);
  g.beginPath(); g.arc(0, 8.6, 3.0, 0, 7); g.fillStyle = '#E3E9F0'; g.fill(); g.lineWidth = 0.5; g.stroke();
  g.fillStyle = '#9AA6B4'; g.beginPath(); g.arc(0, 8.6, 0.9, 0, 7); g.fill();
  g.strokeStyle = '#120E18'; g.lineWidth = 0.35; for (let i = 0; i < 12; i++) { const a = i * PI / 6; g.beginPath(); g.moveTo(3.0 * cos(a), 8.6 + 3.0 * sin(a)); g.lineTo(3.55 * cos(a + 0.12), 8.6 + 3.55 * sin(a + 0.12)); g.stroke(); } } });

// ---- overlay: a ring around a finger/hand point (x, y), ang = finger direction, r = head radius ----
export function ringBand(g, x, y, ang, r, a = 1) { g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(ang);
  const A = 0.07 * r, Bq = 0.2 * r; g.lineCap = 'round';
  g.strokeStyle = INK; g.lineWidth = 0.13 * r; g.beginPath(); g.ellipse(0, 0, A, Bq, 0, 0, 7); g.stroke();
  g.strokeStyle = GOLD; g.lineWidth = 0.07 * r; g.beginPath(); g.ellipse(0, 0, A, Bq, 0, 0, 7); g.stroke();
  g.fillStyle = GEM; g.beginPath(); g.arc(0.02 * r, -Bq * 0.98, 0.09 * r, 0, 7); g.fill(); g.lineWidth = 0.02 * r; g.strokeStyle = INK; g.stroke();
  g.restore(); }

// ---- a finger (skin), from (x, base) up to (x, base - len), width w; puff widens it near the ring at y = ringY ----
function finger(g, x, base, len, w, skin, ringY, puff = 0) {
  const top = base - len, hl = shade(skin, 0.3), dk = shade(skin, -0.2), steps = 28, L = [], Rr = [];
  for (let i = 0; i <= steps; i++) { const y = lerp(base, top, i / steps), d = (y - ringY) / (w * 0.9), bulge = puff * w * 0.34 * Math.exp(-d * d), pinch = abs(y - ringY) < w * 0.16 ? -puff * w * 0.06 : 0, tip = i / steps > 0.88 ? -(((i / steps) - 0.88) / 0.12) * (((i / steps) - 0.88) / 0.12) * w * 0.38 : 0, half = w / 2 + bulge + pinch + tip; L.push([x - half, y]); Rr.push([x + half, y]); }
  const path = () => { g.beginPath(); g.moveTo(L[0][0], L[0][1]); for (const p of L) g.lineTo(p[0], p[1]); for (let i = Rr.length - 1; i >= 0; i--) g.lineTo(Rr[i][0], Rr[i][1]); g.closePath(); };
  g.lineJoin = 'round'; path(); g.fillStyle = INK; g.lineWidth = 26; g.strokeStyle = INK; g.stroke(); g.fill(); path(); g.fillStyle = skin; g.fill();
  g.save(); path(); g.clip(); g.fillStyle = hl; g.fillRect(x - w * 0.35, top, w * 0.14, len); g.fillStyle = 'rgba(0,0,0,0.1)'; g.fillRect(x + w * 0.22, top, w * 0.5, len); g.restore();
  // nail
  g.beginPath(); g.roundRect(x - w * 0.27, top + 8, w * 0.54, w * 0.5, [w * 0.2, w * 0.2, w * 0.1, w * 0.1]); g.fillStyle = '#F8E4DA'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  // knuckle creases
  g.strokeStyle = dk; g.lineWidth = 5; g.lineCap = 'round'; for (const k of [0.38, 0.62]) { const y = lerp(base, top, k); g.beginPath(); g.moveTo(x - w * 0.3, y); g.lineTo(x + w * 0.3, y); g.stroke(); }
}
// the rest of the hand under the finger (fist), base y
function fist(g, x, base, w, skin) { const hh = w * 1.5; g.lineJoin = 'round';
  rr(g, x - w * 1.4, base - 30, w * 2.8, hh + 160, w * 0.7); g.fillStyle = INK; g.lineWidth = 26; g.strokeStyle = INK; g.stroke(); g.fill(); rr(g, x - w * 1.4, base - 30, w * 2.8, hh + 160, w * 0.7); g.fillStyle = skin; g.fill();
  g.fillStyle = 'rgba(0,0,0,0.1)'; g.fillRect(x + w * 0.6, base + 20, w * 0.7, hh + 100);
  g.strokeStyle = shade(skin, -0.25); g.lineWidth = 6; g.lineCap = 'round'; for (let i = -1; i <= 1; i += 2) { g.beginPath(); g.moveTo(x + i * w * 0.55, base + 40); g.lineTo(x + i * w * 0.55, base + 190); g.stroke(); } }
// a ring seen on the finger from the side: an upright band (skin puffs on both sides drawn by finger())
function ringOnFinger(g, x, y, w, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); const bw = w * 0.2, bh = w * 1.02;
  rr(g, -bw / 2 - 9, -bh / 2 - 9, bw + 18, bh + 18, 22); g.fillStyle = INK; g.fill(); rr(g, -bw / 2, -bh / 2, bw, bh, 15); g.fillStyle = GOLD; g.fill();
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(-bw / 2 + 5, -bh / 2 + 14, 8, bh - 28); g.fillStyle = GOLD2; g.fillRect(bw / 2 - 12, -bh / 2 + 12, 7, bh - 24);
  // the gem faces the viewer
  g.beginPath(); g.arc(bw * 0.12, 0, w * 0.2, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(bw * 0.12, 0, w * 0.16, 0, 7); g.fillStyle = GEM; g.fill(); g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.arc(bw * 0.12 - w * 0.05, -w * 0.05, w * 0.05, 0, 7); g.fill();
  g.restore(); }

// ---- BOARD 1: the ring is pushed onto the finger ----
export function ringOnBoard(g, u, o = {}) { const sk = o.skin || '#F2C7A8'; bg(g, '#C48CFF', '#3A1E7A', 540, 900);
  const w = 190, base = 1640, len = 760, x = 540, fy = base - len * 0.55, k = ss((u - 0.1) / 0.8);
  g.fillStyle = 'rgba(0,0,0,0.22)'; ell(g, 540, 1720, 420, 50); g.fill();
  finger(g, x, base, len, w, sk, -999, 0); fist(g, x, base, w, sk);
  // the ring comes down from above and slides onto the finger
  const ry = lerp(300, fy, k), sq = ss((u - 0.8) / 0.2);
  if (k < 0.98) { ringArt(g, x, ry, 190); } else ringOnFinger(g, x, fy, w * 1.0);
  // motion ticks and a "snap"
  g.strokeStyle = '#FFE14A'; g.lineWidth = 16; g.lineCap = 'round'; if (k < 0.98) for (const dx of [-300, 300]) { g.beginPath(); g.moveTo(x + dx, ry - 90); g.lineTo(x + dx, ry + 20); g.stroke(); }
  if (sq > 0 && u < 1.6) { g.globalAlpha = 1 - ss((u - 1.2) / 0.4); for (let i = 0; i < 6; i++) { const a = i * PI / 3 + 0.3; g.beginPath(); g.moveTo(x + cos(a) * 190, fy + sin(a) * 190); g.lineTo(x + cos(a) * (250 + 40 * sq), fy + sin(a) * (250 + 40 * sq)); g.stroke(); } g.globalAlpha = 1; }
  vig(g, 0.3, 520, 1300); grain(g, u); }

// ---- BOARD 2: pull and twist: the ring turns, arrows, the finger puffs around it ----
export function pullBoard(g, u, o = {}) { const sk = o.skin || '#F2C7A8'; bg(g, '#FF9A70', '#7A2A3A', 540, 900);
  const w = 190, base = 1640, len = 780, x = 540, fy = base - len * 0.55, p = ss((u - 0.4) / 1.0), tw = sin(u * 18) * 0.12 * (1 - 0.6 * p), pull = -26 * abs(sin(u * 9));
  g.fillStyle = 'rgba(0,0,0,0.22)'; ell(g, 540, 1720, 420, 50); g.fill();
  finger(g, x, base, len, w, sk, fy, p); fist(g, x, base, w, sk);
  g.save(); g.translate(0, pull); ringOnFinger(g, x, fy, w * (1 + 0.1 * p), tw); g.restore();
  // pull arrow (up) + twist arrows (curved)
  g.strokeStyle = '#FFE14A'; g.lineWidth = 22; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(x + 330, fy + 140); g.lineTo(x + 330, fy - 150); g.stroke(); g.beginPath(); g.moveTo(x + 330 - 60, fy - 90); g.lineTo(x + 330, fy - 160); g.lineTo(x + 330 + 60, fy - 90); g.stroke();
  const ta = u * 6; g.beginPath(); g.arc(x - 340, fy, 120, ta, ta + 3.6); g.stroke(); const ex = x - 340 + 120 * cos(ta + 3.6), ey = fy + 120 * sin(ta + 3.6); g.beginPath(); g.arc(ex, ey, 14, 0, 7); g.fillStyle = '#FFE14A'; g.fill();
  vig(g, 0.3, 520, 1300); grain(g, u); }

// ---- BOARD 3: three rows: soap, ice, butter, each fails (red X); no faces on anything ----
function soapArt(g, x, y, s) { g.save(); g.translate(x, y); rr(g, -150 * s, -80 * s, 300 * s, 160 * s, 50 * s); g.fillStyle = INK; g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); g.fill(); rr(g, -150 * s, -80 * s, 300 * s, 160 * s, 50 * s); g.fillStyle = '#9FE3FF'; g.fill();
  g.fillStyle = 'rgba(255,255,255,0.55)'; rr(g, -120 * s, -58 * s, 150 * s, 36 * s, 18 * s); g.fill();
  for (const [bx, by, br] of [[-130, -110, 34], [-70, -150, 24], [90, -120, 30], [150, -150, 20]]) { g.beginPath(); g.arc(bx * s, by * s, br * s, 0, 7); g.fillStyle = 'rgba(255,255,255,0.8)'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); } g.restore(); }
function iceArt(g, x, y, s) { g.save(); g.translate(x, y); g.rotate(-0.12); rr(g, -110 * s, -110 * s, 220 * s, 220 * s, 30 * s); g.fillStyle = INK; g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); g.fill(); rr(g, -110 * s, -110 * s, 220 * s, 220 * s, 30 * s); g.fillStyle = '#BFE9FF'; g.fill();
  g.fillStyle = '#E9F8FF'; rr(g, -92 * s, -92 * s, 130 * s, 130 * s, 22 * s); g.fill(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(-70 * s, -60 * s); g.lineTo(-70 * s, -80 * s); g.lineTo(-48 * s, -80 * s); g.stroke(); g.restore(); }
function butterArt(g, x, y, s) { g.save(); g.translate(x, y); rr(g, -170 * s, -70 * s, 340 * s, 140 * s, 18 * s); g.fillStyle = INK; g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); g.fill(); rr(g, -170 * s, -70 * s, 340 * s, 140 * s, 18 * s); g.fillStyle = '#FFE680'; g.fill();
  g.fillStyle = '#FFF3B8'; rr(g, -150 * s, -56 * s, 220 * s, 34 * s, 12 * s); g.fill(); g.fillStyle = '#F2C94A'; g.fillRect(100 * s, -70 * s, 70 * s, 140 * s); g.restore(); }
export function homeBoard(g, u, o = {}) { const sk = o.skin || '#F2C7A8'; bg(g, '#FFD36E', '#7A4A12', 540, 900);
  const rows = [[430, soapArt, '#9FE3FF'], [960, iceArt, '#BFE9FF'], [1490, butterArt, '#FFE680']], T = o.dur || 2.6, rt = T / 3;
  rows.forEach(([cy, art, col], i) => { const t0 = i * rt, k = ss((u - t0) / 0.18), tx = ss((u - t0 - 0.12) / (rt * 0.55)); if (k <= 0) return; g.save(); g.globalAlpha = k;
    // row card
    rr(g, 60, cy - 220, 960, 440, 40); g.fillStyle = 'rgba(255,255,255,0.18)'; g.fill();
    // the finger lies sideways (a hand from the right) with the ring on it; the item rubs over it
    const fx = 760, w = 150; g.save(); g.translate(fx, cy); g.rotate(-PI / 2); finger(g, 0, 330, 560, w, sk, 60, 0.7); g.restore();
    g.save(); g.translate(fx - 60, cy); ringOnFinger(g, 0, 0, w * 1.15, 0); g.restore();
    art(g, lerp(250, 420, tx) + 14 * sin(u * 26), cy - 10 + 10 * sin(u * 31), 1.0);
    // the red X (stuck)
    const xk = ss((u - t0 - rt * 0.65) / 0.15); if (xk > 0) { g.strokeStyle = '#E8283A'; g.lineWidth = 42; g.lineCap = 'round'; const cx = 880, cy2 = cy - 150, d = 60 * xk; g.beginPath(); g.moveTo(cx - d, cy2 - d); g.lineTo(cx + d, cy2 + d); g.moveTo(cx + d, cy2 - d); g.lineTo(cx - d, cy2 + d); g.stroke(); }
    g.restore(); });
  vig(g, 0.3, 520, 1300); grain(g, u); }

// ---- BOARD 4: the finger bends and straightens easily; the two halves of the cut ring lie beside it ----
export function bendBoard(g, u, o = {}) { const sk = o.skin || '#F2C7A8'; bg(g, '#7CE0A8', '#1A5A4A', 540, 900);
  const w = 190, x = 540, base = 1640, len = 760, fx = x, ph = ss((sin(u * 6.5 - 0.5) + 1) / 2), ang = ph * 1.05;
  g.fillStyle = 'rgba(0,0,0,0.22)'; ell(g, 540, 1720, 420, 50); g.fill(); fist(g, x, base, w, sk);
  // finger in two parts: the lower stays, the upper bends at the knuckle
  g.save(); finger(g, x, base, len * 0.5, w, sk, -999, 0); g.restore();
  g.save(); g.translate(x, base - len * 0.5); g.rotate(ang); finger(g, 0, 0, len * 0.55, w * 0.96, sk, -999, 0); g.restore();
  // the cut ring, two halves, tiny gem, with a green check
  g.save(); g.translate(860, 520); g.rotate(-0.3); ringArt(g, 0, 0, 120); g.restore();
  const ck = ss((u - 0.3) / 0.3); g.strokeStyle = '#22C55E'; g.lineWidth = 40; g.lineCap = 'round'; g.lineJoin = 'round'; g.globalAlpha = ck; g.beginPath(); g.moveTo(200, 420); g.lineTo(270, 500); g.lineTo(400, 340); g.stroke(); g.globalAlpha = 1;
  // easy-bend ticks
  g.strokeStyle = '#FFE14A'; g.lineWidth = 16; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const a = -0.4 + i * 0.35; g.beginPath(); g.arc(x, base - len * 0.5, 330 + i * 0, -PI / 2 + a - 0.0, -PI / 2 + a + 0.18); g.stroke(); }
  vig(g, 0.3, 520, 1300); grain(g, u); }

// ---- zoom-ring art ----
// a swollen finger with the ring squeezing it (side view, inside a circle of radius R at the origin); k = swelling 0..1
export function puffFinger(g, R, skin, k = 1) { g.save(); g.beginPath(); g.arc(0, 0, R, 0, 7); g.clip(); const w = R * 0.62; g.translate(0, R * 0.95); finger(g, 0, 0, R * 1.9, w, skin, -R * 0.8, k); g.translate(0, -R * 0.0); g.restore();
  g.save(); g.beginPath(); g.arc(0, 0, R, 0, 7); g.clip(); ringOnFinger(g, 0, R * 0.15, R * 0.62, 0); g.restore(); }
// a gumball machine (glass globe of coloured balls on a red base with a coin slot + "25" coin), s = overall scale, origin = base centre
export function gumballMachine(g, x, y, s) { g.save(); g.translate(x, y); g.lineJoin = 'round';
  // base
  rr(g, -90 * s, -120 * s, 180 * s, 120 * s, 18 * s); g.fillStyle = INK; g.lineWidth = 18; g.strokeStyle = INK; g.stroke(); g.fill(); rr(g, -90 * s, -120 * s, 180 * s, 120 * s, 18 * s); g.fillStyle = '#E8283A'; g.fill();
  g.fillStyle = '#B31824'; g.fillRect(-90 * s, -30 * s, 180 * s, 30 * s);
  // chute + coin slot
  rr(g, -34 * s, -78 * s, 68 * s, 40 * s, 10 * s); g.fillStyle = INK; g.fill(); g.fillStyle = '#C9CED6'; g.fillRect(-8 * s, -112 * s, 16 * s, 8 * s);
  // globe
  g.beginPath(); g.arc(0, -230 * s, 105 * s, 0, 7); g.fillStyle = INK; g.lineWidth = 18; g.stroke(); g.fill(); g.beginPath(); g.arc(0, -230 * s, 105 * s, 0, 7); g.fillStyle = 'rgba(210,240,255,0.9)'; g.fill();
  const cols = ['#FF4F7A', '#FFD23F', '#3FB6FF', '#7BE06A', '#FF9A3F', '#B069FF']; for (let i = 0; i < 14; i++) { const a = i * 2.4, rrr = 20 + 52 * rnd(i + 3) * 0.9, bx = rrr * cos(a) * 0.9, by = -230 * s + rrr * sin(a) * 0.9 * s + 16 * s; g.beginPath(); g.arc(bx * s, by, 20 * s, 0, 7); g.fillStyle = cols[i % 6]; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(-48 * s, -270 * s, 16 * s, 34 * s, 0.5, 0, 7); g.fill();
  // a 25-cent coin on the slot: a round silver coin with "25"
  g.beginPath(); g.arc(120 * s, -70 * s, 34 * s, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(120 * s, -70 * s, 29 * s, 0, 7); g.fillStyle = '#D7DCE4'; g.fill(); g.fillStyle = INK; g.font = `bold ${Math.round(30 * s)}px Arial Black, Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('25', 120 * s, -68 * s);
  g.restore(); }
