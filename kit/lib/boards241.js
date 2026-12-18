// kit/lib/boards241.js (W2d, 2026-12-18): s241 "What If You Hit Your Head and Felt Fine" boards + props. Every label through fitText.
//   starsBoard {}            POV after the hit: the kitchen ceiling light blurred, cartoon stars + sparkles spin round the view (it tilts)
//   skullBoard {tearAt}      a cutaway under his scalp: hair, skin, the skull bone, the brain; an artery along the inside of the skull tears, a dark-red pool spreads
//   gameBoard {}             the TV: a bright racing game (track, cars, a lap counter), his hands on a controller at the bottom
//   pupilBoard {bigAt}       his eyes close-up (his skin, brows, blue eyes); a phone light sweeps in; the LEFT pupil swells on 'bigger'
//   cabDoor / noodle / stars / bandage / controller  props drawn on plates (plate px)
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs, floor, hypot, atan2 } = Math;
export const SKIN241 = '#F6D3BC', HAIR241 = '#D6AE62';

// ---------- props ----------
export function star5(g, x, y, r, rot, col = '#FFE14A') { g.save(); g.translate(x, y); g.rotate(rot); g.beginPath();
  for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, R = i % 2 ? r * 0.45 : r; g.lineTo(cos(a) * R, sin(a) * R); } g.closePath();
  g.fillStyle = col; g.fill(); g.lineWidth = max(2, r * 0.14); g.strokeStyle = INK; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.arc(-r * 0.15, -r * 0.25, r * 0.16, 0, 7); g.fill(); g.restore(); }
// a ring of cartoon stars circling ABOVE a head (hx, hy = head centre, rh = head radius, px); k = 0..1 strength
export function headStars(g, hx, hy, rh, t, k) { if (k <= 0) return; g.save(); g.globalAlpha = min(1, k * 1.5);
  for (let i = 0; i < 5; i++) { const a = t * 4.2 + i * 2 * PI / 5, x = hx + cos(a) * 1.25 * rh, y = hy - 1.35 * rh + sin(a) * 0.32 * rh, s = (0.26 + 0.06 * sin(a)) * rh * (0.6 + 0.4 * k);
    star5(g, x, y, s, a * 0.7, i % 2 ? '#FFE14A' : '#FFF6A0'); } g.restore(); }
// an open cabinet door: Q = 4 projected corners (hinge-bottom, hinge-top, free-top, free-bottom) in plate px
export function cabDoor(g, Q, col = '#1E7F86', t = 0) { const [a, b, c, d] = Q;
  g.save(); g.lineJoin = 'round'; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.lineTo(...d); g.closePath();
  const gr = g.createLinearGradient(a[0], a[1], c[0], c[1]); gr.addColorStop(0, shade(col, -0.25)); gr.addColorStop(1, shade(col, 0.18)); g.fillStyle = gr; g.fill();
  g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  const inset = (p, q, r, s, k) => [lerp(lerp(p[0], q[0], k), lerp(s[0], r[0], k), 0.5), 0];
  // the inner panel (a smaller quad)
  const L = (p, q, k) => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)], m = 0.14, A = L(L(a, d, m), L(b, c, m), m), B = L(L(a, d, m), L(b, c, m), 1 - m), C = L(L(a, d, 1 - m), L(b, c, 1 - m), 1 - m), D = L(L(a, d, 1 - m), L(b, c, 1 - m), m);
  g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.lineTo(...C); g.lineTo(...D); g.closePath(); g.fillStyle = shade(col, 0.1); g.fill(); g.lineWidth = 4; g.strokeStyle = shade(col, -0.45); g.stroke();
  // the gold knob near the free bottom corner + the sharp corner glint
  const kn = L(L(d, c, 0.22), L(a, b, 0.22), 0.1); g.fillStyle = '#F2C230'; g.beginPath(); g.arc(kn[0], kn[1], 0.035 * hypot(c[0] - b[0], c[1] - b[1]) + 6, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
  glow(g, d[0], d[1], 60, 'rgba(255,255,255,0.9)', 0.35 + 0.2 * sin(t * 6)); g.restore(); }
// the open cabinet's inside (where the door was): dark navy, a shelf, mugs + plates. Q = 4 projected corners (left-bottom, left-top, right-top, right-bottom)
export function cabOpening(g, Q) { const [a, b, c, d] = Q, L = (p, q, k) => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)];
  g.save(); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.lineTo(...d); g.closePath(); g.fillStyle = '#16203A'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.clip();
  const s1 = L(a, b, 0.5), s2 = L(d, c, 0.5), W = hypot(d[0] - a[0], d[1] - a[1]); g.strokeStyle = '#F4EAD2'; g.lineWidth = 0.06 * W; g.beginPath(); g.moveTo(...s1); g.lineTo(...s2); g.stroke();
  ['#FF5A5A', '#FFE14A', '#5AD8FF'].forEach((col, i) => { const p = L(s1, s2, 0.2 + 0.3 * i), mw = 0.16 * W; g.fillStyle = INK; g.fillRect(p[0] - mw / 2 - 3, p[1] - 0.95 * mw - 3, mw + 6, 0.95 * mw + 3); g.fillStyle = col; g.fillRect(p[0] - mw / 2, p[1] - 0.95 * mw, mw, 0.95 * mw); });
  const lo = L(L(a, b, 0.02), L(d, c, 0.02), 0.5); for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? '#FFFFFF' : '#E8E4DA'; g.beginPath(); g.ellipse(lo[0], lo[1] - 0.03 * W * i, 0.36 * W, 0.05 * W, 0, 0, 7); g.fill(); g.lineWidth = 2; g.strokeStyle = INK; g.stroke(); }
  g.restore(); }
// a pool noodle along a projected segment p -> q (plate px), thickness w px, with 2 tape strips
export function noodle(g, p, q, w, col, t = 0) { const a = atan2(q[1] - p[1], q[0] - p[0]), L = hypot(q[0] - p[0], q[1] - p[1]);
  g.save(); g.translate(p[0], p[1]); g.rotate(a); g.lineCap = 'round';
  g.strokeStyle = INK; g.lineWidth = w + 8; g.beginPath(); g.moveTo(0, 0); g.lineTo(L, 0); g.stroke();
  g.strokeStyle = col; g.lineWidth = w; g.stroke(); g.strokeStyle = shade(col, 0.35); g.lineWidth = w * 0.3; g.beginPath(); g.moveTo(w * 0.3, -w * 0.18); g.lineTo(L - w * 0.3, -w * 0.18); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.ellipse(L + w * 0.05, 0, w * 0.18, w * 0.5, 0, 0, 7); g.fill(); g.fillStyle = shade(col, -0.2); g.beginPath(); g.ellipse(L + w * 0.05, 0, w * 0.1, w * 0.36, 0, 0, 7); g.fill();
  for (const k of [0.22, 0.75]) { g.fillStyle = 'rgba(235,235,225,0.92)'; g.fillRect(k * L - w * 0.22, -w * 0.62, w * 0.44, w * 1.24); g.lineWidth = 2; g.strokeStyle = 'rgba(18,14,24,0.6)'; g.strokeRect(k * L - w * 0.22, -w * 0.62, w * 0.44, w * 1.24); }
  g.restore(); }
// a white head bandage round the top of a head (hx, hy, rh) - above the brows, never over the eyes
export function bandage(g, hx, hy, rh, dy = -0.55) { g.save(); g.translate(hx, hy + (dy + 0.55) * rh);
  g.beginPath(); g.ellipse(0, -0.55 * rh, 1.03 * rh, 0.3 * rh, 0, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.ellipse(0, -0.55 * rh, 0.97 * rh, 0.24 * rh, 0, 0, 7); g.fillStyle = '#F7F5EE'; g.fill();
  g.strokeStyle = 'rgba(150,150,160,0.6)'; g.lineWidth = 0.03 * rh; for (const y of [-0.6, -0.5]) { g.beginPath(); g.moveTo(-0.9 * rh, y * rh); g.lineTo(0.9 * rh, y * rh); g.stroke(); }
  g.fillStyle = '#F7F5EE'; g.beginPath(); g.ellipse(0.85 * rh, -0.45 * rh, 0.14 * rh, 0.1 * rh, 0.5, 0, 7); g.fill(); g.restore(); }
// a game controller centred at x, y (plate px), s = scale (1 = 160 px wide)
export function controller(g, x, y, s, rot = 0, t = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.fillStyle = INK; g.beginPath(); g.ellipse(-48, 8, 40, 36, -0.4, 0, 7); g.ellipse(48, 8, 40, 36, 0.4, 0, 7); g.fill(); g.fillRect(-56, -26, 112, 46);
  g.fillStyle = '#3A3E52'; g.beginPath(); g.ellipse(-48, 8, 33, 29, -0.4, 0, 7); g.ellipse(48, 8, 33, 29, 0.4, 0, 7); g.fill(); g.fillRect(-52, -20, 104, 36);
  g.fillStyle = '#9AA0B8'; g.fillRect(-56, -8, 16, 6); g.fillRect(-51, -13, 6, 16);
  [['#FF5A5A', 52, -12], ['#5AD8FF', 62, -2], ['#7CE05A', 42, -2], ['#FFE14A', 52, 8]].forEach(([c, a, b], i) => { g.fillStyle = c; g.beginPath(); g.arc(a, b, 5 + (sin(t * 14 + i) > 0.7 ? 1.5 : 0), 0, 7); g.fill(); });
  g.restore(); }

// ---------- boards ----------
export function starsBoard(g, u, o = {}) {
  const tilt = 0.18 * sin(u * 2.6) + 0.12 * u;
  g.save(); g.translate(540, 900); g.rotate(tilt); g.translate(-540, -900);
  g.fillStyle = lin(g, 0, -200, 0, 2100, [[0, '#E89A3A'], [0.5, '#F4C060'], [1, '#2A7E86']]); g.fillRect(-400, -400, 1900, 2700);   // saffron wall, teal cabinets below (blurred)
  for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(30,127,134,0.55)'; g.fillRect(-200 + i * 420, 1350, 360, 700); }
  glow(g, 540, 520, 700, 'rgba(255,250,220,0.95)', 0.9); g.fillStyle = '#FFFBEA'; g.beginPath(); g.ellipse(540, 520, 190, 70, 0, 0, 7); g.fill();
  g.restore();
  // the swirl of stars
  for (let i = 0; i < 14; i++) { const a = u * (2.4 + 0.15 * (i % 3)) + i * 2 * PI / 14, R = 260 + 170 * (i % 3) + 30 * sin(u * 3 + i), x = 540 + cos(a) * R, y = 900 + sin(a) * R * 0.85, s = 38 + 18 * (i % 3) + 8 * sin(u * 8 + i);
    star5(g, x, y, s, a * 1.3, ['#FFE14A', '#FFF6A0', '#FF9A3A'][i % 3]); }
  for (let i = 0; i < 26; i++) { const a = -u * 3 + i * 0.7, R = 120 + fr(i * 0.37 + u * 0.8) * 760, x = 540 + cos(a) * R, y = 900 + sin(a) * R; g.fillStyle = `rgba(255,255,255,${0.8 * (1 - R / 900)})`; g.beginPath(); g.arc(x, y, 6 + 4 * rnd(i), 0, 7); g.fill(); }
  vig(g, 0.5, 420, 1200); grain(g, u); }

export function skullBoard(g, u, o = {}) { const TA = o.tearAt ?? 1.0, tear = ss((u - TA) / 0.2), pool = ss((u - TA - 0.2) / 1.3), CX = 520, CY = 1000, push = 1 + 0.05 * ss(u / 2.4);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A1E5A'], [1, '#6A2A6A']]); g.fillRect(0, 0, 1080, 1920); glow(g, 540, 900, 900, 'rgba(255,140,170,0.45)', 0.6);
  g.save(); g.translate(CX, CY); g.scale(push, push);
  // his head in profile (facing right): skin, ear, hair on top
  g.fillStyle = INK; g.beginPath(); g.ellipse(0, 0, 470, 520, 0, 0, 7); g.fill();
  g.fillStyle = SKIN241; g.beginPath(); g.ellipse(0, 0, 458, 508, 0, 0, 7); g.fill();
  g.fillStyle = HAIR241; g.beginPath(); g.ellipse(-30, -300, 470, 280, -0.15, PI, 2 * PI); g.fill(); g.beginPath(); g.ellipse(-60, -250, 420, 250, -0.2, PI * 0.95, PI * 2.05); g.fill();
  // the cutaway window (a circle into the head): skin edge, bone, the gap, the brain
  const WX = 40, WY = -40, WR = 360;
  g.save(); g.beginPath(); g.arc(WX, WY, WR, 0, 7); g.clip();
  g.fillStyle = '#E9A08A'; g.fillRect(-500, -500, 1000, 1000);   // scalp tissue
  g.fillStyle = '#F4EAD2'; g.beginPath(); g.ellipse(-20, 60, 520, 560, 0, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = shade('#F4EAD2', -0.35); g.stroke();   // the skull bone
  for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(200,180,150,0.5)'; g.beginPath(); g.arc(-20 + cos(i) * (470 + 20 * rnd(i)), 60 + sin(i) * (510 + 20 * rnd(i + 3)), 6, 0, 7); g.fill(); }
  g.fillStyle = '#5A1E3A'; g.beginPath(); g.ellipse(-20, 60, 455, 495, 0, 0, 7); g.fill();   // the thin gap under the bone
  // the brain (pink, folds)
  const bR = 430 - 40 * pool; g.fillStyle = '#F29AB8'; g.beginPath(); g.ellipse(-20, 90 + 30 * pool, bR, bR * 1.08, 0, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = '#C8607E'; g.stroke();
  g.strokeStyle = '#D9708E'; g.lineWidth = 10; g.lineCap = 'round'; for (let i = 0; i < 9; i++) { g.beginPath(); const y0 = -260 + i * 70; for (let x = -380; x < 360; x += 30) g.lineTo(x, y0 + 30 * pool + 22 * sin(x * 0.03 + i * 1.7)); g.stroke(); }
  // the dark-red pool spreading between the skull and the brain (top right), pressing the brain in
  if (pool > 0) { g.fillStyle = '#7A0E1E'; g.beginPath(); g.ellipse(150, -280, 60 + 300 * pool, 26 + 95 * pool, 0.55, 0, 7); g.fill(); g.fillStyle = 'rgba(255,90,90,0.45)'; g.beginPath(); g.ellipse(120, -300, 30 + 160 * pool, 10 + 30 * pool, 0.55, 0, 7); g.fill(); }
  // the artery along the inside of the skull (red tube), the tear at mid-length
  g.lineCap = 'round'; const ART = [[-250, -350], [-60, -440], [140, -400], [300, -270], [390, -80]];
  for (const [c, lw] of [[INK, 30], ['#E8283A', 20], ['#FF8A8A', 6]]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); ART.forEach((p, i) => { if (tear > 0 && i === 3) { g.lineTo(p[0] - 50 * tear, p[1] - 40 * tear); g.moveTo(p[0] + 30 * tear, p[1] + 30 * tear); } else g.lineTo(...p); }); g.stroke(); }
  if (tear > 0) { const k = 0.5 + 0.5 * sin(u * 18); for (let i = 0; i < 8; i++) { const a = 2.2 + i * 0.22 + 0.1 * sin(u * 9 + i), R = 40 + 120 * fr(u * 1.5 + i / 8); g.fillStyle = '#C8102A'; g.beginPath(); g.arc(280 + cos(a) * R, -300 + sin(a) * R * 0.6 + 20, 14 - 6 * fr(u * 1.5 + i / 8), 0, 7); g.fill(); } glow(g, 280, -300, 120, 'rgba(255,40,40,0.9)', 0.5 * k * tear); }
  g.restore();
  g.lineWidth = 16; g.strokeStyle = INK; g.beginPath(); g.arc(WX, WY, WR, 0, 7); g.stroke(); g.lineWidth = 8; g.strokeStyle = '#FFF6DC'; g.stroke();
  g.restore();
  // the label (fitText): ARTERY with a pointer
  const lk = ss((u - 0.15) / 0.3); if (lk > 0) { g.save(); g.globalAlpha = lk; g.fillStyle = INK; g.beginPath(); g.roundRect(640, 330, 360, 110, 22); g.fill(); g.fillStyle = '#FFE14A'; g.beginPath(); g.roundRect(648, 338, 344, 94, 18); g.fill();
    fitText(g, tear > 0.5 ? 'TORN ARTERY' : 'ARTERY', 820, 385, 320, 80, { col: '#120e18' }); g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(720, 440); g.lineTo(700, 560); g.stroke(); g.restore(); }
  vig(g, 0.45, 520, 1250); grain(g, u); }

export function gameBoard(g, u, o = {}) {
  g.fillStyle = '#121626'; g.fillRect(0, 0, 1080, 1920); glow(g, 540, 820, 900, 'rgba(90,180,255,0.55)', 0.7);
  // the TV screen (a thick frame), the game inside
  const X0 = 60, Y0 = 380, W = 960, H = 900; g.fillStyle = INK; g.beginPath(); g.roundRect(X0 - 24, Y0 - 24, W + 48, H + 48, 30); g.fill();
  g.save(); g.beginPath(); g.rect(X0, Y0, W, H); g.clip();
  g.fillStyle = lin(g, 0, Y0, 0, Y0 + 380, [[0, '#3AA0FF'], [1, '#BFE8FF']]); g.fillRect(X0, Y0, W, 400);
  g.fillStyle = '#2E9A48'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(X0 + i * 200 + 60, Y0 + 400, 120, PI, 0); g.fill(); }
  g.fillStyle = '#4ABA4A'; g.fillRect(X0, Y0 + 400, W, H - 400);
  // the road in perspective, stripes rushing toward us
  g.fillStyle = '#4A4E5E'; g.beginPath(); g.moveTo(540 - 40, Y0 + 400); g.lineTo(540 + 40, Y0 + 400); g.lineTo(X0 + W + 200, Y0 + H); g.lineTo(X0 - 200, Y0 + H); g.fill();
  for (let i = 0; i < 7; i++) { const k = fr(u * 1.8 + i / 7), y = Y0 + 400 + (H - 400) * k * k, w = 6 + 40 * k * k; g.fillStyle = '#FFF6DC'; g.fillRect(540 - w / 2, y, w, 18 + 50 * k * k); }
  // two cars: his red one in front, a blue one passing
  const car = (x, y, s, c) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = INK; g.beginPath(); g.roundRect(-110, -60, 220, 120, 26); g.fill(); g.fillStyle = c; g.beginPath(); g.roundRect(-100, -50, 200, 100, 20); g.fill(); g.fillStyle = '#BFE8FF'; g.fillRect(-60, -42, 120, 34); g.fillStyle = INK; g.fillRect(-120, 30, 50, 34); g.fillRect(70, 30, 50, 34); g.restore(); };
  car(540 + 180 * sin(u * 1.3), Y0 + 640 - 40 * fr(u * 0.7), 0.5, '#3A7AE8'); car(540 + 40 * sin(u * 2.6), Y0 + H - 160, 1.25, '#E8283A');
  // the HUD: lap + place (fitText)
  g.fillStyle = 'rgba(18,14,24,0.75)'; g.beginPath(); g.roundRect(X0 + 30, Y0 + 30, 300, 100, 18); g.fill(); fitText(g, 'LAP 2/3', X0 + 180, Y0 + 80, 270, 76, { col: '#FFE14A' });
  g.fillStyle = 'rgba(18,14,24,0.75)'; g.beginPath(); g.roundRect(X0 + W - 230, Y0 + 30, 200, 100, 18); g.fill(); fitText(g, '1ST', X0 + W - 130, Y0 + 80, 170, 76, { col: '#7CE05A' });
  g.restore();
  // his hands on the controller (bottom, lit by the screen)
  const bob = 6 * sin(u * 11);
  g.fillStyle = INK; g.beginPath(); g.ellipse(250, 1700 + bob, 190, 160, 0.5, 0, 7); g.ellipse(830, 1700 - bob, 190, 160, -0.5, 0, 7); g.fill();
  g.fillStyle = SKIN241; g.beginPath(); g.ellipse(250, 1700 + bob, 178, 148, 0.5, 0, 7); g.ellipse(830, 1700 - bob, 178, 148, -0.5, 0, 7); g.fill();
  controller(g, 540, 1560, 3.2, 0, u);
  g.fillStyle = INK; g.beginPath(); g.ellipse(395, 1500 + bob, 44, 30, -0.3, 0, 7); g.ellipse(685, 1500 - bob, 44, 30, 0.3, 0, 7); g.fill(); g.fillStyle = SKIN241; g.beginPath(); g.ellipse(395, 1500 + bob, 36, 23, -0.3, 0, 7); g.ellipse(685, 1500 - bob, 36, 23, 0.3, 0, 7); g.fill();   // thumbs
  vig(g, 0.35, 520, 1250); grain(g, u); }

export function pupilBoard(g, u, o = {}) { const BA = o.bigAt ?? 0.8, big = ss((u - BA) / 0.35), lit = ss(u / 0.3), push = 1 + 0.06 * ss(u / 1.3);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#E9B89C'], [1, '#D8A486']]); g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 960); g.scale(push, push); g.translate(-540, -960);
  g.fillStyle = rad(g, 540, 960, 100, 900, [[0, SKIN241], [1, '#E9B89C']]); g.fillRect(0, 0, 1080, 1920);
  // the bandage-free brows + two eyes (half-closed, tired), the nose bridge between
  const eye = (cx, R, pr) => { g.fillStyle = INK; g.beginPath(); g.ellipse(cx, 980, R + 14, R * 0.62 + 14, 0, 0, 7); g.fill(); g.fillStyle = '#FBF8F2'; g.beginPath(); g.ellipse(cx, 980, R, R * 0.62, 0, 0, 7); g.fill();
    g.save(); g.beginPath(); g.ellipse(cx, 980, R, R * 0.62, 0, 0, 7); g.clip(); g.fillStyle = '#3D7CC2'; g.beginPath(); g.arc(cx, 985, R * 0.55, 0, 7); g.fill(); g.strokeStyle = '#2A5A9A'; g.lineWidth = 6;
      for (let a = 0; a < 2 * PI; a += 0.3) { g.beginPath(); g.moveTo(cx + cos(a) * pr * 1.1, 985 + sin(a) * pr * 1.1); g.lineTo(cx + cos(a) * R * 0.5, 985 + sin(a) * R * 0.5); g.stroke(); }
      g.fillStyle = '#0A0A10'; g.beginPath(); g.arc(cx, 985, pr, 0, 7); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(cx - R * 0.18, 960, R * 0.1, 0, 7); g.fill();
      g.fillStyle = SKIN241; g.fillRect(cx - R - 20, 980 - R * 0.62 - 20, 2 * R + 40, R * 0.38); g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(cx - R - 20, 980 - R * 0.62 + R * 0.38 - 20); g.lineTo(cx + R + 20, 980 - R * 0.62 + R * 0.38 - 20); g.stroke();   // heavy, drooping lid
    g.restore();
    g.fillStyle = '#B98A3A'; g.beginPath(); g.ellipse(cx, 980 - R * 0.62 - 70, R * 1.05, 28, 0, 0, 7); g.fill(); };   // brow
  eye(290, 210, 52); eye(790, 210, 52 + 78 * big);
  g.strokeStyle = 'rgba(160,100,80,0.7)'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(540, 900); g.quadraticCurveTo(520, 1150, 560, 1300); g.stroke();
  g.restore();
  // her phone light sweeps in from the bottom right (a soft white cone)
  g.save(); g.globalAlpha = 0.5 * lit; g.fillStyle = rad(g, 1000, 1800, 30, 1100, [[0, 'rgba(255,255,240,1)'], [1, 'rgba(255,255,240,0)']]); g.beginPath(); g.moveTo(1000, 1800); g.lineTo(100, 700); g.lineTo(700, 520); g.closePath(); g.fill(); g.restore();
  // a ring that pulses round the big pupil (the sign)
  if (big > 0.2) { const p = 0.5 + 0.5 * sin(u * 10); g.strokeStyle = `rgba(255,60,60,${0.9 * big})`; g.lineWidth = 14; g.beginPath(); g.arc(790, 985, 250 + 20 * p, 0, 7); g.stroke(); }
  vig(g, 0.4, 520, 1250); grain(g, u); }
