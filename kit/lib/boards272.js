// kit/lib/boards272.js (W4h 12-18): s272 "What If You Leaned Back in Your Chair" boards + 2D props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s272-tipped-chair-back\facts.md): a hit to the head can make the brain bump the inside of the skull (concussion); signs = repeating questions,
// no memory of the fall; doctors check the eyes + memory; rest for a day or two. Cartoon only: stars, no blood.
//   floorBoard {hit, skin, hair, top}   floor level in the classroom: the blue chair goes over backward, the back of his head bonks the tiles on o.hit (flash + stars)
//   eyeBoard {skin}                     his eye, huge: the doctor's penlight beam comes in, the pupil shrinks, a blink
//   daysBoard {}                        his dark bedroom wall: curtains shut, the light behind them goes day-night-day-night, the calendar flips two pages
// Props (plate px): chair272 (rig units, for the rig's back layer), skullBubble, bearBubble, stars, icePack, penlight; re-exported: neonCover (boards261), fist (boards264)
import { INK, cl, ss, lerp, rnd, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
export { neonCover } from './boards261.js';
export { fist } from './boards264.js';
const { sin, cos, max, min, PI, abs, hypot } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const ell = (g, x, y, a, b, r, col) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); if (col) { g.fillStyle = col; g.fill(); } };
const CH = '#2F6FD8';   // the school chair blue (the class plates' chairs)

// a school chair in RIG units (people.js: floor y = 0, x forward), seat top at -sy, back post behind; drawn in the rig's back layer
export function chair272(g, sy = 46, col = CH) {
  const bk = -sy - 50; g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  g.strokeStyle = '#9AA3B5'; g.lineWidth = 3.4; for (const [a, b] of [[-17, -19], [16, 18]]) { g.beginPath(); g.moveTo(a, -sy + 5); g.lineTo(b, 0); g.stroke(); }   // metal legs
  g.beginPath(); g.moveTo(-17, -sy * 0.45); g.lineTo(16, -sy * 0.45); g.stroke();
  g.fillStyle = shade(col, -0.15); rr(g, -24, bk, 7, -bk - sy + 6, 2.5); g.fill();   // back post
  g.fillStyle = col; rr(g, -26, bk - 2, 12, 30, 4); g.fill(); g.strokeStyle = INK; g.lineWidth = 1.4; g.stroke();   // back panel
  rr(g, -22, -sy, 42, 7, 3); g.fillStyle = col; g.fill(); g.stroke();   // seat
  g.fillStyle = 'rgba(255,255,255,0.25)'; rr(g, -19, -sy + 1, 30, 2, 1); g.fill(); g.restore();
}

// dizzy cartoon stars circling a head (x, y = head centre px, r = head radius px); k = strength 0..1
export function stars(g, x, y, r, t, k = 1, n = 4) {
  if (k <= 0) return; g.save(); g.globalAlpha *= cl(k);
  for (let i = 0; i < n; i++) { const a = t * 3.2 + i * 2 * PI / n, sx = x + 1.25 * r * cos(a), sy = y - 1.15 * r + 0.28 * r * sin(a), s = 0.2 * r * (0.85 + 0.25 * sin(a));
    g.save(); g.translate(sx, sy); g.rotate(t * 4 + i); g.beginPath(); for (let j = 0; j < 10; j++) { const rr2 = j % 2 ? 0.45 * s : s, b = j * PI / 5 - PI / 2; g.lineTo(rr2 * cos(b), rr2 * sin(b)); } g.closePath();
    g.fillStyle = '#FFE14D'; g.fill(); g.lineWidth = 0.05 * r; g.strokeStyle = INK; g.stroke(); g.restore(); }
  g.restore();
}

// a blue gel ice pack (centre x, y; s = its width px), a little frost
export function icePack(g, x, y, s, t = 0, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.lineJoin = 'round';
  g.fillStyle = lin(g, 0, -0.35 * s, 0, 0.35 * s, [[0, '#9FE3FF'], [1, '#2F9BFF']]); rr(g, -0.5 * s, -0.33 * s, s, 0.66 * s, 0.16 * s); g.fill(); g.lineWidth = 0.06 * s; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 0.05 * s; g.beginPath(); g.moveTo(-0.32 * s, -0.16 * s); g.lineTo(0.1 * s, -0.16 * s); g.stroke();
  for (let i = 0; i < 4; i++) { const a = t * 1.5 + i * 1.7; glow(g, (rnd(i) - 0.5) * 0.8 * s, (rnd(i + 5) - 0.5) * 0.5 * s, 0.12 * s, 'rgba(220,250,255,1)', 0.4 + 0.3 * sin(a)); }
  g.restore();
}

// the doctor's penlight (pen at x, y, pointing along angle a, length L px) + a soft beam of length B px
export function penlight(g, x, y, a, L, B = 0, k = 1) {
  g.save(); g.translate(x, y); g.rotate(a);
  if (B > 0 && k > 0) { g.globalAlpha = 0.55 * k; g.fillStyle = lin(g, 0.5 * L, 0, 0.5 * L + B, 0, [[0, 'rgba(255,250,200,0.95)'], [1, 'rgba(255,250,200,0)']]); g.beginPath(); g.moveTo(0.5 * L, -0.08 * L); g.lineTo(0.5 * L + B, -0.32 * B); g.lineTo(0.5 * L + B, 0.32 * B); g.lineTo(0.5 * L, 0.08 * L); g.closePath(); g.fill(); g.globalAlpha = 1; }
  rr(g, -0.5 * L, -0.07 * L, L, 0.14 * L, 0.07 * L); g.fillStyle = '#D8DEE8'; g.fill(); g.lineWidth = 0.035 * L; g.strokeStyle = INK; g.stroke();
  rr(g, -0.5 * L, -0.07 * L, 0.3 * L, 0.14 * L, 0.07 * L); g.fillStyle = '#3A4A6A'; g.fill(); g.stroke();
  if (k > 0) glow(g, 0.5 * L, 0, 0.25 * L, 'rgba(255,250,200,1)', 0.9 * k); g.restore();
}

// the cutaway bubble beside a head: inside, his head from the side (skin), the skull, the brain; on hit the brain slams the BACK of the skull and bounces forward
// (cx, cy, R) bubble px; (px, py) the tail end (his head); u = s since the bubble opened; hit = s of the bump; a = opacity
export function skullBubble(g, cx, cy, R, u, px, py, hit, a = 1, skin = '#C68A5A', hair = '#2A1A12') {
  if (a <= 0) return; g.save(); g.globalAlpha = a;
  const d = hypot(px - cx, py - cy) || 1; g.fillStyle = '#FFFFFF'; for (let i = 1; i <= 3; i++) { const k = i / 4; g.beginPath(); g.arc(cx + (px - cx) * (R / d + (1 - R / d) * k), cy + (py - cy) * (R / d + (1 - R / d) * k), (0.1 - 0.02 * i) * R, 0, 7); g.fill(); g.lineWidth = 0.02 * R; g.strokeStyle = INK; g.stroke(); }
  g.beginPath(); g.arc(cx, cy, R, 0, 7); g.save(); g.clip();
  g.fillStyle = rad(g, cx, cy, 0.1 * R, R, [[0, '#3A2A7A'], [1, '#120A3A']]); g.fillRect(cx - R, cy - R, 2 * R, 2 * R);
  const s = R / 300, e = u - hit, back = e < 0 ? 0 : (e < 0.12 ? ss(e / 0.12) : max(0, 1 - (e - 0.12) / 0.25)), wob = e > 0.37 ? 0.5 * sin((e - 0.37) * 18) * Math.exp(-(e - 0.37) * 3) : 0;
  const shake = e > 0 && e < 0.3 ? 6 * s * sin(e * 80) : 0;
  g.translate(cx + shake, cy + 20 * s);
  // the head in profile, facing LEFT (face at -x, back of the head at +x): skin, neck, a nose + chin bump, the hair cap at the back
  g.fillStyle = skin; g.strokeStyle = INK; g.lineWidth = 7 * s; g.beginPath(); g.ellipse(10 * s, -20 * s, 200 * s, 215 * s, 0, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-170 * s, 20 * s); g.quadraticCurveTo(-232 * s, 40 * s, -186 * s, 70 * s); g.fill(); g.stroke();   // nose
  g.fillRect(-60 * s, 150 * s, 150 * s, 140 * s);   // neck
  g.fillStyle = hair; g.beginPath(); g.ellipse(40 * s, -70 * s, 185 * s, 175 * s, 0.25, PI * 1.05, PI * 2.25); g.fill();
  // the skull (bone) + the brain, cut away
  g.fillStyle = '#F4E6C8'; g.beginPath(); g.ellipse(15 * s, -40 * s, 165 * s, 150 * s, 0, 0, 7); g.fill(); g.lineWidth = 6 * s; g.strokeStyle = '#B89A6A'; g.stroke();
  g.fillStyle = '#5A1A3A'; g.beginPath(); g.ellipse(15 * s, -40 * s, 140 * s, 126 * s, 0, 0, 7); g.fill();   // the fluid space
  const bx = 15 * s + 22 * s * back - 18 * s * wob, sq = 1 - 0.12 * back;
  g.save(); g.translate(bx, -40 * s); g.scale(sq, 1 / sq);
  g.fillStyle = rad(g, -30 * s, -40 * s, 10 * s, 150 * s, [[0, '#FFB8CC'], [1, '#E0607E']]); g.beginPath(); g.ellipse(0, 0, 118 * s, 104 * s, 0, 0, 7); g.fill(); g.lineWidth = 6 * s; g.strokeStyle = '#A8304E'; g.stroke();
  g.lineWidth = 5 * s; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { const yy = -70 * s + i * 26 * s; g.beginPath(); for (let x = -90; x <= 90; x += 15) { const y = yy + 9 * s * sin(x / 14 + i * 1.3); x === -90 ? g.moveTo(x * s * (1 - abs(yy) / (160 * s)), y) : g.lineTo(x * s * (1 - abs(yy) / (160 * s)), y); } g.stroke(); }
  g.restore();
  if (back > 0.05) { g.strokeStyle = `rgba(255,225,77,${back})`; g.lineWidth = 9 * s; for (let i = -1; i <= 1; i++) { const a2 = i * 0.45; g.beginPath(); g.moveTo(15 * s + 150 * s * cos(a2), -40 * s + 140 * s * sin(a2)); g.lineTo(15 * s + 205 * s * cos(a2), -40 * s + 185 * s * sin(a2)); g.stroke(); } glow(g, 150 * s, -40 * s, 120 * s, 'rgba(255,200,80,1)', 0.6 * back); }
  g.restore();
  g.lineWidth = 0.06 * R; g.strokeStyle = INK; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke(); g.lineWidth = 0.03 * R; g.strokeStyle = '#FFFFFF'; g.beginPath(); g.arc(cx, cy, 0.96 * R, 0, 7); g.stroke();
  g.restore();
}

// a cartoon bear (local units, feet at 0,0, about 300 tall, facing right); sw = paw swing 0..1
function bear(g, sw, t) {
  const B1 = '#8A4E24', B2 = '#6A3A18', MU = '#E2B482'; g.save(); g.lineJoin = 'round'; g.lineWidth = 6; g.strokeStyle = INK;
  ell(g, -30, -40, 42, 40, 0, B2); g.stroke(); ell(g, 40, -40, 42, 40, 0, B2); g.stroke();   // feet/legs
  ell(g, 5, -140, 105, 110, 0, B1); g.stroke(); ell(g, 18, -125, 55, 62, 0, MU);   // body + belly
  g.save(); g.translate(-60, -190); g.rotate(0.6); ell(g, 0, 40, 26, 55, 0, B2); g.stroke(); g.restore();   // back arm
  ell(g, 20, -265, 70, 62, 0, B1); g.stroke(); ell(g, -25, -315, 20, 20, 0, B1); g.stroke(); ell(g, 60, -315, 20, 20, 0, B1); g.stroke(); ell(g, -25, -315, 10, 10, 0, MU); ell(g, 60, -315, 10, 10, 0, MU);
  ell(g, 62, -250, 32, 24, 0, MU); g.stroke(); ell(g, 82, -258, 10, 7, 0, INK);   // snout + nose
  ell(g, 25, -282, 7, 9, 0, INK); ell(g, 55, -282, 7, 9, 0, INK);
  g.fillStyle = '#8A1A2A'; g.beginPath(); g.ellipse(68, -228, 16, 9 + 5 * sw, 0, 0, PI); g.fill();   // roar
  g.save(); g.translate(70, -185); g.rotate(-1.9 + 2.2 * sw); ell(g, 0, 48, 28, 58, 0, B1); g.stroke();   // the swiping arm + claws
  g.fillStyle = '#F4F2EC'; for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(i * 14 - 5, 100); g.lineTo(i * 14, 124); g.lineTo(i * 14 + 5, 100); g.closePath(); g.fill(); g.lineWidth = 3; g.stroke(); } g.restore();
  g.restore();
}
// the THOUGHT bubble (the friends' story): a cloud with dot tail to (px, py); inside, a bear swats a classroom chair over and a kid in the hero's tee flies off it (stars)
export function bearBubble(g, cx, cy, R, u, px, py, a = 1, o = {}) {
  if (a <= 0) return; const top = o.top || '#E8503A', hair = o.hair || '#2A1A12', skin = o.skin || '#C68A5A'; g.save(); g.globalAlpha = a;
  const d = hypot(px - cx, py - cy) || 1; g.fillStyle = '#FFFFFF'; g.strokeStyle = INK;
  for (let i = 1; i <= 3; i++) { const k = 0.35 + 0.2 * i; g.beginPath(); g.arc(px + (cx - px) * k * 0.82, py + (cy - py) * k * 0.82, (0.04 + 0.025 * i) * R, 0, 7); g.fill(); g.lineWidth = 0.02 * R; g.stroke(); }
  const cloud = () => { g.beginPath(); for (let i = 0; i < 9; i++) { const b = i * 2 * PI / 9; g.moveTo(cx + 0.82 * R * cos(b) + 0.34 * R, cy + 0.7 * R * sin(b)); g.arc(cx + 0.82 * R * cos(b), cy + 0.7 * R * sin(b), 0.34 * R, 0, 7); } g.ellipse(cx, cy, 0.95 * R, 0.8 * R, 0, 0, 7); };
  cloud(); g.lineWidth = 0.05 * R; g.stroke(); g.fill();
  g.save(); g.beginPath(); g.ellipse(cx, cy, 0.98 * R, 0.86 * R, 0, 0, 7); g.clip();
  g.fillStyle = lin(g, 0, cy - R, 0, cy + R, [[0, '#F2B233'], [0.62, '#F2B233'], [0.63, '#1E9E8A'], [0.8, '#1E9E8A'], [0.81, '#F4E6C8'], [1, '#E8D2A8']]); g.fillRect(cx - R, cy - R, 2 * R, 2 * R);
  g.fillStyle = '#1E5A3A'; rr(g, cx - 0.75 * R, cy - 0.72 * R, 0.8 * R, 0.42 * R, 0.03 * R); g.fill(); g.lineWidth = 0.025 * R; g.strokeStyle = '#7A4A1A'; g.stroke();   // the chalkboard
  const s = R / 330, sw = 0.5 + 0.5 * sin(u * 7), fl = ss((u - 0.15) / 0.5);
  g.save(); g.translate(cx - 0.42 * R, cy + 0.66 * R); g.scale(s, s); bear(g, sw, u); g.restore();
  // the chair flying over + the kid (simple: hair, skin face, his tee, jeans) tumbling up-right, stars
  g.save(); g.translate(cx + (0.15 + 0.3 * fl) * R, cy + (0.45 - 0.25 * fl) * R); g.rotate(-0.4 - 1.6 * fl); g.scale(s * 2.2, s * 2.2); chair272(g, 46); g.restore();
  g.save(); g.translate(cx + (0.32 + 0.22 * fl) * R, cy + (0.05 - 0.3 * fl) * R); g.rotate(0.6 + 2.4 * fl); g.lineWidth = 6 * s; g.strokeStyle = INK; g.lineCap = 'round';
  g.fillStyle = '#2F4C82'; rr(g, -18 * s, 40 * s, 36 * s, 90 * s, 14 * s); g.fill(); g.stroke(); g.fillStyle = top; rr(g, -32 * s, -45 * s, 64 * s, 95 * s, 22 * s); g.fill(); g.stroke();
  g.fillStyle = skin; g.beginPath(); g.arc(0, -85 * s, 40 * s, 0, 7); g.fill(); g.stroke(); g.fillStyle = hair; g.beginPath(); g.arc(0, -92 * s, 41 * s, PI * 1.02, PI * 1.98); g.fill();
  g.fillStyle = INK; g.beginPath(); g.arc(-13 * s, -84 * s, 4.5 * s, 0, 7); g.arc(13 * s, -84 * s, 4.5 * s, 0, 7); g.fill(); g.beginPath(); g.ellipse(0, -66 * s, 9 * s, 7 * s, 0, 0, 7); g.fill(); g.restore();
  stars(g, cx + (0.32 + 0.22 * fl) * R, cy + (0.05 - 0.3 * fl) * R - 0.05 * R, 0.16 * R, u, fl);
  g.restore();
  g.strokeStyle = INK; g.beginPath(); g.ellipse(cx, cy, 0.98 * R, 0.86 * R, 0, 0, 7); g.lineWidth = 0.03 * R; g.stroke();
  g.restore();
}

// ---------------- BOARDS ----------------
// floor level in the classroom (side view, big): he goes over backward WITH the chair; on o.hit the back of his head bonks the tiles (squash, flash, stars, dust). No blood.
// Everything is drawn in the chair's local units (rig-like: floor y 0, the back-leg foot = the pivot), rotated by th about the pivot, scale S.
export function floorBoard(g, u, o = {}) {
  const hit = o.hit ?? 0.45, skin = o.skin || '#F2D2B8', hair = o.hair || '#D8B060', top = o.top || '#E83A6A', k = ss(u / hit), e = u - hit, bump = e > 0 ? Math.exp(-e * 6) : 0;
  const sh = e > 0 && e < 0.35 ? 16 * sin(e * 70) * (1 - e / 0.35) : 0, FL = 1150, S = 5.4, piv = [880, FL];
  g.save(); g.translate(sh, 0);
  g.fillStyle = lin(g, 0, 0, 0, FL, [[0, '#F2B233'], [0.62, '#E89A2A'], [0.63, '#1E9E8A'], [1, '#16806E']]); g.fillRect(-40, 0, 1160, FL);
  g.fillStyle = lin(g, 0, FL, 0, 1920, [[0, '#F4E6C8'], [1, '#D8C098']]); g.fillRect(-40, FL, 1160, 800);
  g.strokeStyle = 'rgba(90,60,30,0.35)'; g.lineWidth = 4; for (let i = 1; i < 9; i++) { const y = FL + i * i * 10 + i * 18; g.beginPath(); g.moveTo(-40, y); g.lineTo(1120, y); g.stroke(); } for (let i = -8; i <= 8; i++) { g.beginPath(); g.moveTo(540 + i * 80, FL); g.lineTo(540 + i * 330, 1920); g.stroke(); }
  g.fillStyle = '#1E5A3A'; rr(g, 120, 160, 840, 360, 18); g.fill(); g.lineWidth = 14; g.strokeStyle = '#7A4A1A'; g.stroke();   // the chalkboard behind
  for (const x of [60, 1020]) { g.fillStyle = '#9AA3B5'; rr(g, x - 10, 760, 20, FL - 760, 6); g.fill(); g.fillStyle = '#F4E6A8'; rr(g, x - 150, 730, 300, 48, 12); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
  const th = lerp(-0.85, -1.5, k) + (e > 0 ? 0.05 * bump * sin(e * 40) : 0), sq = 1 - 0.14 * bump;
  g.save(); g.translate(piv[0], piv[1]); g.rotate(th); g.scale(S, S); g.translate(15, 0); g.lineCap = 'round'; g.lineJoin = 'round';
  chair272(g, 46);
  // legs: thighs along the seat to the knees at its front edge, shins down, sneakers
  const hip = [-8, -52], kn = [24, -54], ft = [30, -10];
  g.strokeStyle = INK; g.lineWidth = 17; g.beginPath(); g.moveTo(...hip); g.lineTo(...kn); g.lineTo(...ft); g.stroke(); g.strokeStyle = '#2F4C82'; g.lineWidth = 13; g.stroke();
  g.fillStyle = '#20242E'; ell(g, ft[0] + 5, ft[1] + 2, 10, 5.5, 0.1); g.fill();
  // torso (his tee) up the backrest, the near arm flung up
  g.fillStyle = top; g.strokeStyle = INK; g.lineWidth = 1.6; rr(g, -18, -104, 26, 58, 9); g.fill(); g.stroke();
  g.strokeStyle = INK; g.lineWidth = 9.5; g.beginPath(); g.moveTo(0, -96); g.lineTo(18, -118 + 6 * sin(u * 14)); g.lineTo(30, -136 + 8 * sin(u * 14)); g.stroke(); g.strokeStyle = skin; g.lineWidth = 7; g.stroke();
  g.strokeStyle = top; g.lineWidth = 10; g.beginPath(); g.moveTo(0, -96); g.lineTo(10, -108); g.stroke();
  // the head beyond the backrest top: skin, hair at the back + top, an ear, eyes squeezed shut, mouth open
  g.save(); g.translate(-4, -126); g.scale(1, sq); g.fillStyle = skin; g.strokeStyle = INK; g.lineWidth = 1.6; ell(g, 0, 0, 18, 21, 0); g.fill(); g.stroke();
  g.fillStyle = hair; g.beginPath(); g.ellipse(-3, -4, 18.5, 20, 0, PI * 0.55, PI * 1.75); g.fill(); g.beginPath(); g.ellipse(4, -18, 13, 6, 0.3, 0, 7); g.fill();
  g.fillStyle = skin; ell(g, -6, 2, 3.5, 5, 0); g.fill(); g.lineWidth = 1; g.stroke();
  g.strokeStyle = INK; g.lineWidth = 1.6; g.beginPath(); g.moveTo(6, -4); g.lineTo(11, -2); g.lineTo(6, 0); g.stroke(); g.fillStyle = '#8A1A2A'; ell(g, 12, 9, 3.5, 2.6 + 1.5 * k, 0.2); g.fill();
  g.restore(); g.restore();
  // the head's contact point on the floor (where it lands)
  const hc = [piv[0] + S * ((-4 + 15) * cos(-1.5) - (-126) * sin(-1.5)), piv[1] + S * ((-4 + 15) * sin(-1.5) + (-126) * cos(-1.5))];
  if (e > -0.02) { const f = bump; glow(g, hc[0], FL - 20, 460, 'rgba(255,240,150,1)', 0.9 * f); g.strokeStyle = `rgba(255,225,77,${f})`; g.lineWidth = 16; g.lineCap = 'round';
    for (let i = 0; i < 7; i++) { const a = PI + 0.15 + i * 0.47, r0 = 160 + 30 * (1 - f), r1 = r0 + 150 * f; g.beginPath(); g.moveTo(hc[0] + r0 * cos(a), FL - 40 + r0 * sin(a) * 0.7); g.lineTo(hc[0] + r1 * cos(a), FL - 40 + r1 * sin(a) * 0.7); g.stroke(); }
    for (let i = 0; i < 6; i++) { const q = cl(e / 0.6), x = hc[0] + (rnd(i) - 0.5) * 420 * (0.4 + q), y = FL + 10 - 60 * q * rnd(i + 9); g.fillStyle = `rgba(240,225,200,${0.7 * (1 - q)})`; g.beginPath(); g.arc(x, y, 30 + 40 * q, 0, 7); g.fill(); } }
  stars(g, hc[0], FL - 120, 150, u, ss((u - hit - 0.05) / 0.2));
  g.restore();
}

// his eye, huge: the penlight beam comes in from the right at 0.15 s, the pupil snaps small, a blink at the end
export function eyeBoard(g, u, o = {}) {
  const skin = o.skin || '#C68A5A', k = ss((u - 0.12) / 0.18), bl = max(0, 1 - abs(u - 0.62) / 0.08), push = 1 + 0.05 * u;
  g.fillStyle = skin; g.fillRect(0, 0, 1080, 1920); g.fillStyle = rad(g, 540, 980, 100, 1100, [[0, 'rgba(255,255,255,0.12)'], [1, 'rgba(0,0,0,0.35)']]); g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 980); g.scale(push, push);
  g.fillStyle = shade(skin, -0.25); g.beginPath(); g.ellipse(0, -330, 420, 60, -0.05, 0, 7); g.fill();   // the brow
  g.save(); g.beginPath(); g.ellipse(0, 0, 420, 250 * (1 - bl), 0, 0, 7); g.clip();
  g.fillStyle = '#FBFBF7'; g.fillRect(-440, -260, 880, 520); g.fillStyle = lin(g, 0, -250, 0, 0, [[0, 'rgba(120,120,140,0.35)'], [1, 'rgba(0,0,0,0)']]); g.fillRect(-440, -260, 880, 260);
  g.fillStyle = rad(g, 0, 0, 20, 200, [[0, '#8A5A2A'], [0.7, '#5A3414'], [1, '#2A1A08']]); g.beginPath(); g.arc(0, 0, 195, 0, 7); g.fill();
  g.strokeStyle = 'rgba(255,220,160,0.35)'; g.lineWidth = 6; for (let i = 0; i < 24; i++) { const a = i * PI / 12; g.beginPath(); g.moveTo(80 * cos(a), 80 * sin(a)); g.lineTo(185 * cos(a), 185 * sin(a)); g.stroke(); }
  const pr = lerp(118, 42, k) + 3 * sin(u * 20) * k; g.fillStyle = '#0A0808'; g.beginPath(); g.arc(0, 0, pr, 0, 7); g.fill();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(-60, -70, 34, 0, 7); g.fill(); g.beginPath(); g.arc(70, 50, 14, 0, 7); g.fill();
  g.restore();
  g.lineWidth = 16; g.strokeStyle = INK; g.beginPath(); g.ellipse(0, 0, 420, 250 * (1 - bl), 0, PI, 2 * PI); g.stroke(); g.lineWidth = 9; g.beginPath(); g.ellipse(0, 0, 420, 250 * (1 - bl), 0, 0, PI); g.stroke();
  g.lineWidth = 10; g.lineCap = 'round'; for (let i = 0; i < 9; i++) { const a = PI + 0.25 + i * 0.33, x = 420 * cos(a), y = 250 * (1 - bl) * sin(a); g.beginPath(); g.moveTo(x, y); g.lineTo(x * 1.08, y * 1.2 - 30); g.stroke(); }
  g.restore();
  penlight(g, lerp(1300, 900, ss(u / 0.15)), 760, PI + 0.35, 320, 520, k);
}

// "For a couple of days": his dark bedroom wall, the curtains shut; behind them the light goes day -> night -> day -> night; the calendar flips two pages
export function daysBoard(g, u, o = {}) {
  const T = o.dur || 1.3, ph = (u / T) * 2, day = 0.5 + 0.5 * cos(ph * 2 * PI), page = min(2, Math.floor((u / T) * 2.2));
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A2458'], [1, '#141030']]); g.fillRect(0, 0, 1080, 1920);
  glow(g, 540, 700, 700, day > 0.5 ? 'rgba(255,200,90,1)' : 'rgba(120,150,255,1)', 0.25 + 0.35 * abs(day - 0.5) * 2);
  g.fillStyle = '#E8E0D0'; rr(g, 150, 130, 780, 700, 20); g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();   // the window frame
  g.fillStyle = lerp(0, 1, day) > 0.5 ? '#FFD86A' : '#3A4A9A'; g.fillRect(180, 160, 720, 640);
  const cur = (x0, x1, dir) => { g.fillStyle = '#6A2A8A'; g.beginPath(); g.moveTo(x0, 130); for (let y = 130; y <= 850; y += 60) g.lineTo(x1 + dir * 14 * sin(y / 40 + u * 2), y); g.lineTo(x0, 850); g.closePath(); g.fill(); g.strokeStyle = '#3A1450'; g.lineWidth = 8; for (let i = 1; i < 5; i++) { const x = lerp(x0, x1, i / 5); g.beginPath(); g.moveTo(x, 140); g.lineTo(x + dir * 10, 840); g.stroke(); } };
  cur(120, 545, 1); cur(960, 535, -1); glow(g, 540, 480, 140, day > 0.5 ? 'rgba(255,230,140,1)' : 'rgba(160,190,255,1)', 0.5 + 0.3 * sin(u * 6));   // light through the gap
  g.fillStyle = '#5A3A2A'; rr(g, 90, 100, 900, 34, 10); g.fill();   // the rod
  // the wall calendar, flipping
  g.save(); g.translate(540, 1110); g.fillStyle = '#F4F2EC'; rr(g, -230, -200, 460, 400, 24); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#E8283A'; rr(g, -230, -200, 460, 100, 24); g.fill(); g.stroke();
  for (const x of [-120, 120]) { g.fillStyle = '#9AA3B5'; rr(g, x - 12, -232, 24, 64, 10); g.fill(); g.stroke(); }
  fitText(g, String(page + 1), 0, 50, 300, 230, { col: INK }); const fp = ((u / T) * 2.2) % 1;
  if (page < 2 && fp > 0.75) { const q = (fp - 0.75) / 0.25; g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(-230, -100); g.lineTo(230, -100); g.lineTo(230 - 40 * q, 200 - 300 * q); g.lineTo(-230 + 40 * q, 200 - 300 * q); g.closePath(); g.fill(); g.lineWidth = 8; g.stroke(); }
  g.restore();
}
