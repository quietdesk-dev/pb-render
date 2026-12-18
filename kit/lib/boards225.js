// kit/lib/boards225.js (W2f 12-18): s225 "What If You Drank a Wasp in Your Soda". Boards + drawn props.
//   canBoard     the sugar smell: a giant red soda can top on the gingham table, sugar-scent swirls, the wasp flies in and lands by the opening
//   stingBoard   inside his throat (a side cutaway of his head, skin = guyA): the wasp at the back of the throat, the sting flash, the wall puffs up red
//   airwayBoard  the airway narrows: a lit tube with air arrows that get thin and slow as the red walls close in
//   burgerBoard  the next cookout, close: a burger on a paper plate in his hands, the wasp lands right on the bun
//   wasp(g,x,y,s,t,o)  a code-drawn wasp (yellow/black, wings buzzing); canDraw / burgerDraw / plateDraw for the held props
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
const { sin, cos, max, min, PI } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const SKIN = '#7A4A2E', SKIN_D = '#5E3820';

// ---------- the wasp: body along +x (head at +x), s = body length / 60 ----------
export function wasp(g, x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.rotate(o.ang || 0); g.scale(s, s);
  const fl = o.still ? 0.2 : sin(t * 90);   // wing beat
  g.fillStyle = 'rgba(220,240,255,0.55)'; g.strokeStyle = 'rgba(60,70,90,0.7)'; g.lineWidth = 1.2;
  for (const d of [-1, 1]) { g.save(); g.translate(4, -6); g.rotate(d * (0.5 + 0.35 * fl) - 0.2); g.beginPath(); g.ellipse(-12, 0, 16, 6, 0, 0, 7); g.fill(); g.stroke(); g.restore(); }
  g.strokeStyle = INK; g.lineWidth = 2; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-2 + i * 7, 4); g.lineTo(-6 + i * 7 + 3 * sin(t * 20 + i), 14); g.stroke(); }
  // abdomen (stripes), waist, thorax, head
  g.save(); g.beginPath(); g.ellipse(-16, 2, 16, 9, 0.12, 0, 7); g.clip(); g.fillStyle = '#F7C51E'; g.fillRect(-34, -10, 36, 24); g.fillStyle = INK; for (let i = 0; i < 3; i++) g.fillRect(-30 + i * 9, -10, 4.5, 24); g.restore();
  g.beginPath(); g.ellipse(-16, 2, 16, 9, 0.12, 0, 7); g.strokeStyle = INK; g.lineWidth = 1.8; g.stroke();
  g.fillStyle = INK; g.beginPath(); g.moveTo(-32, 4); g.lineTo(-40, 6); g.lineTo(-31, 7.5); g.fill();   // stinger
  g.fillStyle = '#2A2218'; g.beginPath(); g.ellipse(6, 0, 8, 7, 0, 0, 7); g.fill(); g.fillStyle = '#F7C51E'; g.fillRect(2, -6, 3, 4);
  g.fillStyle = '#F7C51E'; g.beginPath(); g.arc(17, 0, 6, 0, 7); g.fill(); g.strokeStyle = INK; g.stroke(); g.fillStyle = INK; g.beginPath(); g.ellipse(19, -1.5, 3, 4, 0, 0, 7); g.fill();
  g.strokeStyle = INK; g.lineWidth = 1.4; g.beginPath(); g.moveTo(20, -4); g.quadraticCurveTo(26, -12, 30, -10); g.moveTo(18, -5); g.quadraticCurveTo(22, -14, 26, -14); g.stroke();
  g.restore(); }

// ---------- props (drawn centred, along -y = up before the HELD rot) ----------
export function canDraw(g) { rr(g, -3.6, -7, 7.2, 14, 1.4); g.fillStyle = '#E8473B'; g.fill(); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(-2.6, -6, 1.2, 12);
  g.fillStyle = '#FFFFFF'; rr(g, -3.6, -1.6, 7.2, 3.2, 0.6); g.fill(); g.fillStyle = '#E8473B'; g.fillRect(-2.2, -0.7, 4.4, 1.4);
  rr(g, -3.6, -7.8, 7.2, 1.8, 0.8); g.fillStyle = '#C9CED6'; g.fill(); rr(g, -3.4, 6, 6.8, 1.6, 0.7); g.fillStyle = '#B0B6C0'; g.fill(); g.lineWidth = 0.4; g.strokeStyle = INK; rr(g, -3.6, -7.8, 7.2, 15.4, 1.4); g.stroke(); }
export function burgerDraw(g) { g.fillStyle = '#E0A050'; g.beginPath(); g.ellipse(0, -2.4, 7, 3.6, 0, PI, 0); g.fill(); g.fillStyle = '#F2C040'; g.fillRect(-7.2, -2.4, 14.4, 1.4);
  g.fillStyle = '#4FB040'; g.fillRect(-7.4, -1.2, 14.8, 1); g.fillStyle = '#5A3220'; rr(g, -7, -0.4, 14, 2.4, 1); g.fill(); g.fillStyle = '#D89448'; rr(g, -6.8, 2, 13.6, 2.2, 1); g.fill();
  g.fillStyle = '#FFF2C8'; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(-4 + i * 2, -4 + (i % 2), 0.5, 0.3, 0, 0, 7); g.fill(); } g.lineWidth = 0.35; g.strokeStyle = INK; g.beginPath(); g.ellipse(0, -2.4, 7, 3.6, 0, PI, 0); g.stroke(); }
export function plateDraw(g) { g.fillStyle = '#F4F1EA'; g.beginPath(); g.ellipse(0, 3.4, 11, 2.2, 0, 0, 7); g.fill(); g.lineWidth = 0.4; g.strokeStyle = '#B8B0A0'; g.stroke();
  g.save(); g.translate(0, -0.6); burgerDraw(g); g.restore(); }

function gingham(g, y0, u) { g.fillStyle = '#F4F1EA'; g.fillRect(0, y0, 1080, 1920 - y0); g.fillStyle = 'rgba(226,52,48,0.55)';
  for (let i = 0; i < 12; i++) { g.fillRect(i * 100 - 20, y0, 50, 1920 - y0); } for (let j = 0; j < 14; j++) g.fillRect(0, y0 + j * 100 * (1 + j * 0.06), 1080, 50 * (1 + j * 0.06)); }

// ---------- 1. the sugar smell ----------
export function canBoard(g, u, o = {}) {
  g.fillStyle = lin(g, 0, 0, 0, 900, [[0, '#46A8F8'], [1, '#B8E6FF']]); g.fillRect(0, 0, 1080, 1920); glow(g, 860, 200, 420, 'rgba(255,240,180,0.95)', 0.8);
  g.fillStyle = '#2E9A48'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(i * 135 + 20, 760, 120 + 30 * rnd(i), PI, 0); g.fill(); }
  g.fillStyle = '#3FB858'; g.fillRect(0, 760, 1080, 300); gingham(g, 1000, u);
  // the giant can, slowly pushing in
  const k = 1 + 0.04 * u, cx = 540, top = 760; g.save(); g.translate(cx, 1240); g.scale(k, k); g.translate(-cx, -1240);
  g.fillStyle = lin(g, 250, 0, 830, 0, [[0, '#A82A22'], [0.3, '#F2584A'], [0.55, '#E8473B'], [1, '#8E2018']]); rr(g, 250, top, 580, 900, 30); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.9)'; rr(g, 250, top + 330, 580, 150, 10); g.fill(); g.fillStyle = '#E8473B'; rr(g, 330, top + 370, 420, 70, 35); g.fill();
  g.fillStyle = lin(g, 250, 0, 830, 0, [[0, '#8C939E'], [0.4, '#F2F4F8'], [1, '#7A808A']]); g.beginPath(); g.ellipse(cx, top, 300, 90, 0, 0, 7); g.fill();
  g.fillStyle = '#C3C8D0'; g.beginPath(); g.ellipse(cx, top + 6, 255, 70, 0, 0, 7); g.fill();
  g.fillStyle = '#1A1410'; g.beginPath(); g.ellipse(cx + 70, top + 8, 70, 30, 0, 0, 7); g.fill();   // the drinking opening
  g.fillStyle = '#9AA0AA'; rr(g, cx - 120, top - 18, 130, 40, 18); g.fill(); g.strokeStyle = '#6A707A'; g.lineWidth = 5; g.stroke();
  // sugar scent: sticky drops + sweet swirls rising
  for (let i = 0; i < 6; i++) { const ph = fr(u * 0.5 + i / 6), x = cx + 70 + 60 * sin(ph * 7 + i) * ph, y = top - 10 - 520 * ph; g.strokeStyle = `rgba(255,170,220,${0.75 * (1 - ph)})`; g.lineWidth = 14 * (1 - ph) + 3;
    g.beginPath(); for (let a = 0; a < 1; a += 0.1) { const yy = y + 90 * a, xx = x + 26 * sin(a * 9 + u * 3 + i); a ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); }
  g.fillStyle = 'rgba(255,230,120,0.9)'; for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(cx + 20 + i * 30, top + 14 + 6 * (i % 2), 6, 9, 0, 0, 7); g.fill(); }
  g.restore();
  // the wasp follows the scent down and lands by the opening
  const a = ss(u / 1.2), wx = lerp(980, cx + 40, a) + 30 * sin(u * 6) * (1 - a), wy = lerp(260, top - 30, a) + 40 * sin(u * 9) * (1 - a);
  wasp(g, wx, wy, 2.8, u, { ang: lerp(0.5, 0.15, a) + (1 - a) * 0.2 * sin(u * 7), still: a > 0.98 });
  vig(g, 0.35); grain(g, u); }

// ---------- 2. the sting, inside his throat ----------
export function stingBoard(g, u, o = {}) {
  const st = o.stingAt ?? 0.45, ks = ss((u - st) / 0.25), sw = ss((u - st - 0.2) / 1.2);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#3A1E6A'], [1, '#1A1036']]); g.fillRect(0, 0, 1080, 1920);
  // his head in profile (facing right), a big cutaway window over the mouth + throat
  g.fillStyle = SKIN; g.beginPath(); g.ellipse(470, 640, 330, 380, 0, 0, 7); g.fill();
  g.beginPath(); g.moveTo(260, 900); g.lineTo(700, 900); g.lineTo(720, 1700); g.lineTo(240, 1700); g.fill();
  g.beginPath(); g.moveTo(760, 560); g.quadraticCurveTo(860, 660, 800, 760); g.lineTo(780, 900); g.quadraticCurveTo(760, 980, 640, 980); g.fill();   // nose + chin
  g.fillStyle = '#1A1010'; g.beginPath(); g.ellipse(410, 330, 330, 150, -0.1, PI, 0); g.fill(); for (let i = 0; i < 12; i++) { g.beginPath(); g.arc(160 + i * 50, 320 + 18 * sin(i), 48, 0, 7); g.fill(); }   // curly hair
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(690, 560, 34, 24, 0, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(700 + 4 * sin(u * 3), 562, 14, 0, 7); g.fill();
  // the cutaway: the mouth, tongue, back of the throat, the tube down
  g.save(); g.beginPath(); g.ellipse(520, 1060, 330, 430, 0, 0, 7); g.clip();
  g.fillStyle = rad(g, 520, 1000, 40, 520, [[0, '#FF9AA8'], [1, '#B23A52']]); g.fillRect(150, 600, 760, 900);
  g.fillStyle = '#E0607A'; g.beginPath(); g.moveTo(820, 900); g.quadraticCurveTo(600, 820, 420, 980); g.quadraticCurveTo(560, 1010, 820, 1000); g.fill();   // tongue
  const wall = 1 + 0.35 * sw + 0.08 * sin(u * 11); g.fillStyle = shade('#C83A50', -0.1 * sw); g.beginPath(); g.ellipse(330, 1000, 70 * wall, 150 * wall, 0, 0, 7); g.fill();   // back wall
  g.fillStyle = '#5A1020'; rr(g, 380 + 30 * sw, 1050, 140 - 60 * sw, 520, 60 - 25 * sw); g.fill();   // the airway down (narrowing)
  g.fillStyle = `rgba(255,40,40,${0.55 * sw})`; g.beginPath(); g.ellipse(360, 1020, 120 * wall, 200 * wall, 0, 0, 7); g.fill();
  wasp(g, 420 - 10 * ks + 14 * sin(u * 13), 960 + 16 * sin(u * 8), 2.2, u, { ang: PI + 0.25 + 0.25 * sin(u * 10) });
  for (let i = 0; i < 3; i++) { const ph = (u * 1.4 + i / 3) % 1; g.strokeStyle = `rgba(255,90,90,${0.8 * (1 - ph)})`; g.lineWidth = 12; g.beginPath(); g.arc(360, 1000, 60 + 260 * ph, 0, 7); g.stroke(); }
  if (ks > 0) { glow(g, 360, 990, 260 * ks, 'rgba(255,240,120,0.95)', (1 - ss((u - st - 0.3) / 0.4)) * 0.9); g.strokeStyle = '#FFE24A'; g.lineWidth = 10;
    for (let i = 0; i < 8; i++) { const a = i * PI / 4, r0 = 70, r1 = 70 + 110 * ks * (1 - ss((u - st - 0.35) / 0.4)); g.beginPath(); g.moveTo(360 + r0 * cos(a), 990 + r0 * sin(a)); g.lineTo(360 + r1 * cos(a), 990 + r1 * sin(a)); g.stroke(); } }
  g.restore(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 10; g.beginPath(); g.ellipse(520, 1060, 330, 430, 0, 0, 7); g.stroke();
  for (let i = 0; i < 3; i++) glow(g, 360, 1020, (180 + 60 * i) * sw, 'rgba(255,80,60,0.8)', 0.25 * sw * (0.7 + 0.3 * sin(u * 6 + i)));
  vig(g, 0.45); grain(g, u); }

// ---------- 3. the airway narrows ----------
export function airwayBoard(g, u, o = {}) {
  const k = ss(u / 1.3);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#7A1A3A'], [1, '#3A0A22']]); g.fillRect(0, 0, 1080, 1920);
  // the tube going down into the chest, with cartilage rings; the walls swell inward
  const half = lerp(260, 80, k), cx = 540;
  g.fillStyle = '#F08A9A'; g.fillRect(cx - 420, 0, 840, 1920);
  for (let y = -40; y < 1960; y += 120) { const yy = y + (u * 40) % 120; g.fillStyle = 'rgba(255,220,230,0.5)'; rr(g, cx - 420, yy, 840, 40, 20); g.fill(); }
  g.fillStyle = lin(g, cx - 420, 0, cx - half, 0, [[0, '#B8304A'], [1, '#FF5A6A']]); g.beginPath(); g.moveTo(cx - 420, 0); for (let y = 0; y <= 1920; y += 40) g.lineTo(cx - half - 30 * sin(y / 140 + u * 4) * k, y); g.lineTo(cx - 420, 1920); g.fill();
  g.fillStyle = lin(g, cx + half, 0, cx + 420, 0, [[0, '#FF5A6A'], [1, '#B8304A']]); g.beginPath(); g.moveTo(cx + 420, 0); for (let y = 0; y <= 1920; y += 40) g.lineTo(cx + half + 30 * sin(y / 150 + u * 4 + 1) * k, y); g.lineTo(cx + 420, 1920); g.fill();
  glow(g, cx, 960, 700, 'rgba(255,60,60,0.6)', 0.4 * k * (0.8 + 0.2 * sin(u * 8)));
  // air arrows: big + fast at first, then thin + slow
  for (let i = 0; i < 5; i++) { const sp = lerp(900, 260, k), y = ((u * sp + i * 420) % 2100) - 100, w = lerp(150, 40, k);
    g.fillStyle = 'rgba(200,240,255,0.92)'; g.beginPath(); g.moveTo(cx - w / 2, y); g.lineTo(cx + w / 2, y); g.lineTo(cx + w / 2, y + 150); g.lineTo(cx + w, y + 150); g.lineTo(cx, y + 260); g.lineTo(cx - w, y + 150); g.lineTo(cx - w / 2, y + 150); g.closePath(); g.fill(); }
  vig(g, 0.5); grain(g, u); }

// ---------- 4. the next cookout: the wasp lands on his burger ----------
export function burgerBoard(g, u, o = {}) {
  g.fillStyle = lin(g, 0, 0, 0, 1000, [[0, '#4AA8F0'], [1, '#C8ECFF']]); g.fillRect(0, 0, 1080, 1920); glow(g, 200, 220, 380, 'rgba(255,240,190,0.9)', 0.7);
  g.fillStyle = '#2E8A40'; for (let i = 0; i < 8; i++) { g.beginPath(); g.arc(i * 150 + 40, 820, 140 + 40 * rnd(i + 2), PI, 0); g.fill(); }
  g.fillStyle = '#6A4428'; g.fillRect(0, 820, 1080, 1100); glow(g, 860, 1500, 420, 'rgba(255,150,60,0.8)', 0.4 + 0.1 * sin(u * 9));   // the campfire glow from the right
  const k = 1 + 0.03 * u; g.save(); g.translate(540, 1150); g.scale(k, k);
  // his hands holding the paper plate (skin = guyA, from the bottom edge)
  g.fillStyle = '#F4F1EA'; g.beginPath(); g.ellipse(0, 120, 470, 130, 0, 0, 7); g.fill(); g.strokeStyle = '#C8BFAE'; g.lineWidth = 8; g.stroke();
  g.strokeStyle = 'rgba(200,190,170,0.6)'; g.lineWidth = 4; g.beginPath(); g.ellipse(0, 120, 380, 100, 0, 0, 7); g.stroke();
  for (const d of [-1, 1]) { g.fillStyle = '#2F5FD0'; rr(g, d * 470 - 90, 200, 180, 600, 60); g.fill(); g.fillStyle = SKIN; g.beginPath(); g.ellipse(d * 450, 170, 85, 70, 0, 0, 7); g.fill(); g.fillStyle = SKIN_D; g.beginPath(); g.ellipse(d * 400, 120, 60, 26, d * 0.3, 0, 7); g.fill(); }
  g.save(); g.translate(0, 20); g.scale(28, 28); burgerDraw(g); g.restore();
  g.restore();
  const a = ss(u / 0.7), wx = lerp(980, 560, a) + 25 * sin(u * 8) * (1 - a), wy = lerp(380, 930, a) + 30 * sin(u * 11) * (1 - a);
  const cr = a > 0.98 ? (u - 0.7) : 0; wasp(g, wx + 60 * sin(cr * 2.2), wy - 10 * sin(cr * 4.4), 3.2, u, { ang: lerp(0.9, 0.1, a) + 0.4 * sin(cr * 2.2) });
  for (let i = 0; i < 4; i++) { const ph = (u * 0.9 + i / 4) % 1; g.strokeStyle = `rgba(255,255,255,${0.6 * sin(ph * PI)})`; g.lineWidth = 10; g.beginPath(); g.moveTo(480 + i * 40, 1000 - 400 * ph); g.quadraticCurveTo(520 + i * 40 + 40 * sin(u * 3 + i), 960 - 400 * ph, 480 + i * 40, 920 - 400 * ph); g.stroke(); }
  if (a > 0.98) glow(g, wx, wy + 30, 160, 'rgba(255,230,120,0.7)', 0.4 * (1 - ss((u - 0.75) / 0.4)));
  vig(g, 0.35); grain(g, u); }
