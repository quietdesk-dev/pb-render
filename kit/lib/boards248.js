// kit/lib/boards248.js (W2t 12-18): s248 "What If You Scrolled in Bed in the Dark" boards + 2D props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s248-scrolled-in-bed-blind\facts.md: NEJM 2016 'transient smartphone blindness'): one eye on the bright screen (light-adapted), the other in the pillow
// (dark-adapted); in the dark the screen eye sees nothing for minutes, then it comes back. No numbers on screen.
//   pillowBoard  close on his face on its side: the lower eye squashed shut in the dark pillow, the upper eye wide in the blue screen glare (feed scrolling)
//   pupilBoard   the two eyes in the dark room: SCREEN EYE pupil tiny -> its view circle is black; PILLOW EYE pupil wide -> its view shows the room
//   searchBoard  the phone in his hand at 2:00 AM: he types 'why did one eye go blind' into a search bar
// Props (plate px): phoneDraw (a phone, screen on/off), bedPhone (held on his chest in bed + scrolling thumb), handPhone (the insert: hand lays it face-down),
// mwClock (the microwave's green 2:00), door (a door edge he bumps), blind (the black half of his view), dim (a night tint)
import { INK, cl, ss, lerp, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs } = Math;
const SKIN = '#5E3B27', SKD = '#4A2C1C', HAIR = '#1A1412';

// ---------- a phone: (cx, cy) centre, h tall, rot; on = 0..1 screen light; scroll = feed offset; back = 1 shows the back ----------
export function phoneDraw(g, cx, cy, h, rot, on = 1, scroll = 0, back = 0) {
  const w = 0.5 * h; g.save(); g.translate(cx, cy); g.rotate(rot);
  if (on > 0 && !back) glow(g, 0, 0, 1.1 * h, 'rgba(150,200,255,1)', 0.35 * on);
  g.fillStyle = INK; g.beginPath(); g.roundRect(-w / 2 - 0.03 * h, -h / 2 - 0.03 * h, w + 0.06 * h, 1.06 * h, 0.1 * h); g.fill();
  if (back) { g.fillStyle = '#3A3550'; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 0.08 * h); g.fill(); g.fillStyle = '#22202E'; g.beginPath(); g.roundRect(-w / 2 + 0.06 * h, -h / 2 + 0.06 * h, 0.17 * h, 0.17 * h, 0.04 * h); g.fill(); g.restore(); return; }
  g.fillStyle = on > 0.05 ? lin(g, 0, -h / 2, 0, h / 2, [[0, `rgba(235,246,255,${on})`], [1, `rgba(170,210,255,${on})`]]) : '#14121C'; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 0.08 * h); g.fill();
  if (on > 0.05) { g.save(); g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 0.08 * h); g.clip(); g.globalAlpha = on;
    const rowH = 0.27 * h, off = ((scroll % 1) + 1) % 1 * rowH, cols = ['#F2706A', '#6CC24A', '#F2B233', '#7A5AC8', '#1FA7B8'];
    for (let i = -1; i < 6; i++) { const y = -h / 2 + 0.06 * h + i * rowH - off, k = (i + Math.floor(scroll)) % 5; g.fillStyle = cols[(k + 5) % 5]; g.beginPath(); g.roundRect(-w / 2 + 0.05 * h, y, w - 0.1 * h, rowH * 0.62, 0.03 * h); g.fill();
      g.fillStyle = 'rgba(60,70,100,0.5)'; g.fillRect(-w / 2 + 0.05 * h, y + rowH * 0.68, (w - 0.1 * h) * (0.5 + 0.4 * rnd(k + 3)), 0.025 * h); }
    g.restore(); }
  g.restore();
}

// ---------- the phone held up on his chest in bed (the bed.js hands are under it) + a thumb that scrolls ----------
export function bedPhone(g, hx, hy, r, t, on = 1) {
  const x = hx + 0.34 * r, y = hy + 1.98 * r + 0.08 * r * sin(t * 3.6), h = 1.0 * r, k = (t * 1.6) % 1, th = k < 0.6 ? ss(k / 0.6) : 1 - ss((k - 0.6) / 0.4);
  phoneDraw(g, x, y, h, -0.28 + 0.08 * sin(t * 2.9), on, t * 3 + 2 * ss(k / 0.6));
  // the thumb (from the near hand below): a skin oval over the lower screen, sliding up as it scrolls
  g.save(); g.translate(x + 0.05 * r, y + 0.42 * r - 0.22 * r * th); g.rotate(-0.5); g.fillStyle = SKIN; g.strokeStyle = shade(SKIN, -0.42); g.lineWidth = 0.035 * r;
  g.beginPath(); g.ellipse(0, 0, 0.1 * r, 0.2 * r, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = shade(SKIN, 0.25); g.beginPath(); g.ellipse(0, -0.11 * r, 0.06 * r, 0.06 * r, 0, 0, 7); g.fill(); g.restore();
}

// ---------- the insert: his hand holds the bright phone over the nightstand, then lays it face-down (at u = downAt) and slides away ----------
// (x0, y0) = where it is held, (x1, y1) = the nightstand top, s = px per phone height
export function handPhone(g, u, o) {
  const { x0, y0, x1, y1, s, downAt } = o, d = ss((u - downAt) / 0.5), away = ss((u - downAt - 0.6) / 0.5), flip = cl((u - downAt - 0.15) / 0.3);
  const x = lerp(x0, x1, d) + 0.08 * s * sin(u * 4.4) * (1 - d), y = lerp(y0, y1, d) - 0.25 * s * sin(d * PI) + 0.1 * s * sin(u * 5.2) * (1 - d), rot = lerp(-0.2 + 0.1 * sin(u * 3.7), 1.45, d), on = 1 - ss(flip / 0.6);
  // the glow on the wood once it is down (fades out)
  if (d > 0.9) glow(g, x1, y1 + 0.1 * s, 0.7 * s, 'rgba(150,200,255,1)', 0.25 * (1 - ss((u - downAt - 0.5) / 0.5)));
  g.save(); g.translate(x, y); g.scale(1, 1 - 0.45 * d); g.translate(-x, -y);
  phoneDraw(g, x, y, s, rot, on, u * 1.8, flip > 0.5 ? 1 : 0); g.restore();
  // the forearm + hand from the left frame edge (from his shoulder off-frame); it leaves after the phone is down
  const hx = lerp(x, x0 - 2.6 * s, away), hy = lerp(y + 0.15 * s, y0 + 0.4 * s, away), ex = hx - 2.4 * s, ey = hy + 0.6 * s;
  g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.46 * s; g.beginPath(); g.moveTo(ex, ey); g.lineTo(hx - 0.2 * s, hy); g.stroke();
  g.strokeStyle = SKIN; g.lineWidth = 0.38 * s; g.stroke();
  g.fillStyle = SKIN; g.strokeStyle = INK; g.lineWidth = 0.04 * s; g.translate(hx, hy); g.rotate(rot * (1 - away));
  g.beginPath(); g.roundRect(-0.3 * s, -0.2 * s, 0.5 * s, 0.42 * s, 0.16 * s); g.fill(); g.stroke();   // the palm under the phone's edge
  for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(0.22 * s, -0.12 * s + i * 0.13 * s, 0.09 * s, 0.06 * s, 0, 0, 7); g.fill(); g.stroke(); }   // finger tips round the edge
  g.restore();
}

// ---------- the microwave clock: 1:59 -> 2:00 at u = flipAt, the colon blinks (plate px, w = display width) ----------
export function mwClock(g, x, y, w, u, flipAt) {
  const h = 0.42 * w; g.save(); g.fillStyle = '#0C1A14'; g.strokeStyle = INK; g.lineWidth = 0.03 * w; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 0.08 * w); g.fill(); g.stroke();
  glow(g, x, y, 0.75 * w, 'rgba(80,255,150,1)', 0.35); glow(g, x, y + 0.6 * w, 2.4 * w, 'rgba(80,255,150,1)', 0.22 + 0.16 * sin(u * 9));
  const txt = u < flipAt ? (sin(u * PI * 2) > -0.2 ? '1:59' : '1 59') : (sin((u - flipAt) * PI * 2) > -0.2 ? '2:00' : '2 00');
  fitText(g, txt, x, y + 0.02 * h, w * 0.86, h * 0.8, { col: '#7DFFB0', font: '700 {px}px "Courier New", monospace' }); g.restore();
}

// ---------- a door edge (plate px): the slab from top to bottom at x (its edge toward +side), it shakes after hitAt ----------
export function door(g, x, top, bot, w, side, t, hitAt) {
  const k = t > hitAt ? Math.exp(-(t - hitAt) * 6) * sin((t - hitAt) * 40) : 0, dx = 0.04 * w * k; g.save(); g.translate(dx, 0);
  const x0 = side > 0 ? x - w : x, x1 = x0 + w;
  g.fillStyle = lin(g, x0, 0, x1, 0, [[0, '#5A2E22'], [0.5, '#7A4430'], [1, '#4A2418']]); g.strokeStyle = INK; g.lineWidth = 0.035 * w; g.beginPath(); g.rect(x0, top, w, bot - top); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(20,8,4,0.45)'; g.lineWidth = 0.03 * w; for (const [a, b] of [[0.06, 0.42], [0.5, 0.92]]) { g.strokeRect(x0 + 0.18 * w, top + a * (bot - top), 0.64 * w, (b - a) * (bot - top)); }
  g.fillStyle = 'rgba(255,255,255,0.10)'; g.fillRect(side > 0 ? x1 - 0.12 * w : x0, top, 0.12 * w, bot - top);   // the lit edge
  const ky = top + 0.5 * (bot - top), kx = side > 0 ? x1 - 0.2 * w : x0 + 0.2 * w; g.fillStyle = '#E8B84A'; g.beginPath(); g.arc(kx, ky, 0.08 * w, 0, 7); g.fill(); g.stroke();
  g.restore();
}

// ---------- the blind half of his view (plate px): black from far left to edge x, a soft edge; a = 0..1 ----------
export function blind(g, x, a, soft = 160) { if (a <= 0) return; g.save(); g.globalAlpha = a;
  g.fillStyle = '#05040A'; g.fillRect(x - 9000 - soft, -9000, 9000, 20000); g.fillStyle = lin(g, x - soft, 0, x + soft * 0.4, 0, [[0, 'rgba(5,4,10,1)'], [1, 'rgba(5,4,10,0)']]); g.fillRect(x - soft, -9000, 1.4 * soft, 20000); g.restore(); }
export function dim(g, a = 0.5) { g.save(); g.fillStyle = `rgba(14,16,52,${a})`; g.fillRect(-9000, -9000, 20000, 20000); g.restore(); }

// ---------- an eye (board px): lids open 0..1, pupil 0..1 of the iris ----------
function eye(g, x, y, R, open, pupil, lit = 0) {
  g.save(); g.translate(x, y);
  const ry = R * 0.62 * max(0.04, open);
  g.fillStyle = SKD; g.beginPath(); g.ellipse(0, 0, R * 1.18, R * 0.82, 0, 0, 7); g.fill();   // the socket shade
  g.save(); g.beginPath(); g.ellipse(0, 0, R, ry, 0, 0, 7); g.clip();
  g.fillStyle = '#F6F4F0'; g.fillRect(-R, -R, 2 * R, 2 * R);
  g.fillStyle = rad(g, 0, 0, 0, R * 0.55, [[0, '#7A4A2A'], [0.7, '#4A2A16'], [1, '#2A160A']]); g.beginPath(); g.arc(0, 0, R * 0.55, 0, 7); g.fill();
  g.fillStyle = '#0A0608'; g.beginPath(); g.arc(0, 0, R * 0.55 * lerp(0.12, 0.88, pupil), 0, 7); g.fill();
  if (lit) { g.fillStyle = `rgba(235,246,255,${0.9 * lit})`; g.beginPath(); g.roundRect(R * 0.12, -R * 0.3, R * 0.2, R * 0.34, R * 0.04); g.fill(); }   // the phone's reflection
  g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.arc(-R * 0.18, -R * 0.2, R * 0.09, 0, 7); g.fill();
  g.restore();
  g.strokeStyle = INK; g.lineWidth = R * 0.07; g.beginPath(); g.ellipse(0, 0, R, ry, 0, PI, 2 * PI); g.stroke();   // upper lid line
  g.lineWidth = R * 0.04; g.beginPath(); g.ellipse(0, 0, R, ry, 0, 0, PI); g.stroke();
  for (let i = 0; i < 6; i++) { const a = PI + 0.35 + i * 0.48, px = cos(a) * R, py = sin(a) * ry; g.lineWidth = R * 0.05; g.beginPath(); g.moveTo(px, py); g.lineTo(px * 1.12, py - R * 0.16); g.stroke(); }   // lashes
  g.restore();
}

// ---------- pillowBoard: his face on its side in the dark; the lower eye squashed into the pillow, the upper eye wide in the glare ----------
export function pillowBoard(g, u, o = {}) {
  const sc = o.scroll ?? 1.6, fl = 0.85 + 0.15 * sin(u * 9) * sin(u * 3.3);
  g.fillStyle = lin(g, 0, 0, 1080, 1920, [[0, '#120E3A'], [0.6, '#241A5A'], [1, '#0E0A28']]); g.fillRect(0, 0, 1080, 1920);
  // the face, turned on its side (rotated), filling the frame
  g.save(); g.translate(560, 820); g.rotate(-0.5 + 0.02 * sin(u * 1.2)); const S = 1 + 0.04 * ss(u / 2.5); g.scale(S, S);
  g.fillStyle = SKIN; g.beginPath(); g.ellipse(0, 120, 620, 760, 0, 0, 7); g.fill();
  g.fillStyle = HAIR; g.beginPath(); g.ellipse(0, -560, 700, 330, 0, 0, 7); g.fill(); for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(-640 + i * 98, -300 + 30 * sin(i * 2.1), 70, 0, 7); g.fill(); }
  g.strokeStyle = HAIR; g.lineWidth = 34; g.lineCap = 'round'; for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(sx * 300, -170); g.quadraticCurveTo(sx * 200, -215, sx * 90, -175); g.stroke(); }   // brows
  g.strokeStyle = SKD; g.lineWidth = 20; g.beginPath(); g.moveTo(0, -60); g.quadraticCurveTo(-30, 140, 40, 190); g.stroke();   // the nose ridge
  // the screen eye (lit, wide, tiny pupil) at +x; the pillow eye (shut, squashed) at -x
  eye(g, 210, -40, 130, 1, 0.1, fl);
  g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(-330, -40); g.quadraticCurveTo(-210, 10, -90, -40); g.stroke();   // shut lid
  g.lineWidth = 7; g.strokeStyle = SKD; g.beginPath(); g.moveTo(-320, -85); g.quadraticCurveTo(-210, -120, -100, -85); g.stroke(); g.strokeStyle = INK; for (const k of [-0.6, 0, 0.6]) { g.beginPath(); g.moveTo(-210 + 110 * k, -18 + 14 * abs(k)); g.lineTo(-215 + 130 * k, 4 + 14 * abs(k)); g.stroke(); }   // the lid crease + 3 short lashes
  g.restore();
  // the blue glare from the phone (right) onto the upper face
  g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = rad(g, 1000, 520, 40, 700, [[0, `rgba(120,170,255,${0.55 * fl})`], [1, 'rgba(120,170,255,0)']]); g.fillRect(0, 0, 1080, 1920); g.restore();
  // the pillow: a big soft mound across the bottom-left, over the lower eye's side, a dark shadow inside its fold
  const py = 1180 + 10 * sin(u * 1.4);
  g.fillStyle = lin(g, 0, py - 200, 0, 1920, [[0, '#B8B4E8'], [0.4, '#8A84C8'], [1, '#4A4488']]); g.strokeStyle = INK; g.lineWidth = 8;
  g.beginPath(); g.moveTo(-40, py - 60); g.bezierCurveTo(260, py - 260, 560, py - 120, 760, py + 40); g.bezierCurveTo(900, py + 160, 1120, py + 120, 1120, py + 300); g.lineTo(1120, 1960); g.lineTo(-40, 1960); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = 'rgba(20,14,60,0.45)'; g.beginPath(); g.ellipse(300, py + 40, 330, 90, -0.3, 0, 7); g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 10; g.beginPath(); g.moveTo(80, py - 70); g.bezierCurveTo(300, py - 210, 520, py - 110, 700, py + 20); g.stroke();
  // the phone at the right edge, glowing, the feed scrolling
  phoneDraw(g, 960, 560, 520, -0.18, 1, u * sc);
  vig(g, 0.5, 520, 1300, 560, 900); grain(g, u);
}

// ---------- pupilBoard: the phone is off; two eyes in the dark. SCREEN EYE: tiny pupil, its view = black. PILLOW EYE: wide pupil, its view = the room ----------
export function pupilBoard(g, u) {
  const off = ss(u / 0.35), grow = ss((u - 0.8) / 2.5) * 0.12;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#4A40B0'], [1, '#2A2278']]); g.fillRect(0, 0, 1080, 1920);
  glow(g, 540, 300, 520, 'rgba(150,200,255,1)', 0.5 * (1 - off));   // the screen light going out
  const cols = [[300, 'SCREEN EYE', 0.1 + grow, 0], [780, 'PILLOW EYE', 0.86, 1]];
  for (const [x0, lab, p, sees] of cols) { const x = x0 + 16 * sin(u * 2.3 + x0), bob = 22 * sin(u * 2.7 + x0 * 0.01); g.save(); g.translate(0, bob);
    g.fillStyle = SKIN; g.beginPath(); g.ellipse(x, 640, 230, 170, 0, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
    eye(g, x, 640, 170, 1, p, 0);
    // the label tag
    g.fillStyle = sees ? '#6CC24A' : '#F2706A'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.roundRect(x - 200, 330, 400, 110, 30); g.fill(); g.stroke();
    fitText(g, lab, x, 385, 360, 80, { col: '#FFFFFF' });
    // the view circle under it: what this eye sees now
    g.save(); g.beginPath(); g.arc(x, 1260, 215, 0, 7); g.clip();
    if (sees) { g.fillStyle = '#3A3490'; g.fillRect(x - 220, 1040, 440, 440); g.fillStyle = '#4E46B0'; g.fillRect(x - 220, 1300, 440, 200);   // the dim room: a bed + a door + a window
      g.fillStyle = '#6A62C8'; g.beginPath(); g.roundRect(x - 170, 1250, 250, 90, 20); g.fill(); g.fillStyle = '#5A3A7A'; g.fillRect(x + 100, 1110, 90, 200); g.fillStyle = '#8A84E0'; g.fillRect(x - 120, 1100, 110, 90);
      g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(x - 220, 1040, 440, 440); }
    else { g.fillStyle = '#020104'; g.fillRect(x - 220, 1040, 440, 440); g.fillStyle = `rgba(150,110,220,${0.35 * (1 - ss((u - 0.5) / 1.8))})`; g.beginPath(); g.roundRect(x - 50, 1170, 100, 180, 14); g.fill(); }   // a fading after-image of the phone
    g.restore(); g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.arc(x, 1260, 215, 0, 7); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 8; g.setLineDash([18, 16]); g.lineDashOffset = -u * 60; g.beginPath(); g.moveTo(x, 820); g.lineTo(x, 1035); g.stroke(); g.setLineDash([]); g.restore();
  }
  vig(g, 0.45, 520, 1300, 540, 900); grain(g, u);
}

// ---------- searchBoard: the next night, the phone in his hand in the dark; 2:00 AM; he types the question ----------
export function searchBoard(g, u, o = {}) {
  const q = 'why did one eye go blind', n = Math.floor(cl((u - 0.25) / 1.3) * q.length), res = ss((u - 1.65) / 0.3);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#3A2E9A'], [1, '#1E1860']]); g.fillRect(0, 0, 1080, 1920);
  glow(g, 540, 900, 700, 'rgba(150,200,255,1)', 0.45);
  const PX = 540 + 22 * sin(u * 1.9), PY = 930 + 26 * sin(u * 2.6), W = 640, H = 1260; g.save(); g.translate(540, 930); g.rotate(0.035 * sin(u * 1.6)); g.translate(-540, -930);
  // the hand under the phone (from the bottom edge), then the phone body
  g.fillStyle = SKIN; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(PX - 240, 1960); g.lineTo(PX - 260, PY + 380); g.quadraticCurveTo(PX - 300, PY + 250, PX - 330, PY + 160); g.lineTo(PX + 330, PY + 160); g.lineTo(PX + 300, PY + 420); g.lineTo(PX + 220, 1960); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.roundRect(PX - W / 2 - 18, PY - H / 2 - 18, W + 36, H + 36, 70); g.fill();
  g.fillStyle = '#F4F6FB'; g.beginPath(); g.roundRect(PX - W / 2, PY - H / 2, W, H, 56); g.fill();
  g.fillStyle = '#1A1A2A'; fitText(g, '2:00 AM', PX, PY - H / 2 + 60, 220, 50, { col: '#1A1A2A' });
  // the search bar + the typed text + a caret
  g.fillStyle = '#FFFFFF'; g.strokeStyle = '#7A5AC8'; g.lineWidth = 8; g.beginPath(); g.roundRect(PX - W / 2 + 40, PY - H / 2 + 150, W - 80, 120, 60); g.fill(); g.stroke();
  const tx = q.slice(0, n) + (sin(u * 12) > 0 ? '|' : ' ');
  fitText(g, tx, PX - W / 2 + 130, PY - H / 2 + 210, W - 180, 80, { col: '#1A1A2A', align: 'left', px: 50, font: '700 {px}px Arial, sans-serif' });
  g.fillStyle = '#7A5AC8'; g.beginPath(); g.arc(PX - W / 2 + 85, PY - H / 2 + 210, 22, 0, 7); g.lineWidth = 9; g.stroke();
  // result cards slide in
  for (let i = 0; i < 4; i++) { const k = ss(res * 1.6 - i * 0.2); if (k <= 0) continue; g.save(); g.globalAlpha = k; g.translate(0, 40 * (1 - k));
    g.fillStyle = ['#E6ECFA', '#EEE6FA', '#E6F6EE', '#FAF0E2'][i]; g.beginPath(); g.roundRect(PX - W / 2 + 40, PY - H / 2 + 330 + i * 200, W - 80, 170, 30); g.fill();
    g.fillStyle = '#3A3A6A'; g.fillRect(PX - W / 2 + 80, PY - H / 2 + 370 + i * 200, (W - 200) * (0.75 + 0.2 * rnd(i)), 26); g.fillStyle = '#9A9AB8'; g.fillRect(PX - W / 2 + 80, PY - H / 2 + 420 + i * 200, (W - 200) * 0.6, 18); g.restore(); }
  // the thumb on the keyboard area, tapping
  const tap = abs(sin(u * 14)) * (u < 1.6 ? 1 : 0); g.fillStyle = SKIN; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(PX + 140 + 60 * sin(u * 9) * (u < 1.6 ? 1 : 0), PY + 470 - 24 * tap, 70, 110, -0.5, 0, 7); g.fill(); g.stroke(); g.restore();
  vig(g, 0.5, 520, 1300, 540, 900); grain(g, u);
}
