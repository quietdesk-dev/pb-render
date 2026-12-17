// kit/lib/boards208.js (night builder B2, 2026-12-17): the s208 "fell asleep on his phone" boards + props. Boards: 1080x1920, u = s since the board started.
//   feedBoard     1 a.m. in bed: his phone over his face (POV), the feed scrolls and slows, 1:00 + the charging bolt, the cable; the thumb slips, the screen dims + tips away
//   pillowBoard   the pillow cut open on the mattress (case stripes, fluffy fill, his hair on top): the phone inside, heat waves rise, hit the fill and bounce back,
//                 the glow turns orange -> red (o.mode 'heat'); 'smoke' = the battery vents: smoke + sparks leak out of the pillow edge
//   batteryBoard  inside the phone under the pillow: the back cover lifted off, the board + chips, the silver battery pouch puffs up, the screen lifts + cracks
// Props (plate px): phone208, smoke208 (charcoal clouds lit orange from below), alarm208 (a ceiling smoke alarm + red strobe), ambulance208 (a US box ambulance).
// No brands, no gore, no fire on a person: the danger is the swollen battery + the smoke.
import { INK, cl, ss, lerp, fr, rnd, grain, vig, rad, lin, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
const { sin, cos, max, min, PI, floor, abs } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
// ---------------- props ----------------
export function phone208(g, x, y, s, u, o = {}) { const w = 120 * s, h = 236 * s, scr = o.screen ?? 1, mode = o.mode || 'feed';
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); if (o.flat) g.scale(1, o.flat);
  if (o.swell) { const k = o.swell; g.scale(1 + 0.08 * k, 1 + 0.05 * k); }
  g.fillStyle = INK; rr(g, -w / 2 - 5 * s, -h / 2 - 5 * s, w + 10 * s, h + 10 * s, 22 * s); g.fill();
  g.fillStyle = '#3A3F52'; rr(g, -w / 2, -h / 2, w, h, 18 * s); g.fill();
  const sw = w - 12 * s, sh = h - 22 * s; g.save(); rr(g, -sw / 2, -sh / 2, sw, sh, 13 * s); g.clip();
  if (mode === 'back') { g.fillStyle = '#5A6278'; g.fillRect(-sw, -sh, 2 * sw, 2 * sh); g.fillStyle = '#2A2E3A'; rr(g, -sw / 2 + 8 * s, -sh / 2 + 8 * s, 34 * s, 34 * s, 10 * s); g.fill(); }
  else { g.fillStyle = lin(g, 0, -sh / 2, 0, sh / 2, [[0, '#4A7BFF'], [1, '#B04DFF']]); g.fillRect(-sw, -sh, 2 * sw, 2 * sh); g.globalAlpha = 0.9;
    for (let i = 0; i < 5; i++) { const yy = -sh / 2 + 30 * s + ((i * 70 * s - (u * 90 * s) % (70 * s)) + 5 * 70 * s) % (5 * 70 * s) - 10 * s; g.fillStyle = ['#FFD24A', '#3CF0B0', '#FF6B8A', '#FFFFFF', '#7AD8FF'][i]; rr(g, -sw / 2 + 8 * s, yy, sw - 16 * s, 52 * s, 8 * s); g.fill(); } g.globalAlpha = 1; }
  if (scr < 1) { g.fillStyle = `rgba(6,8,20,${1 - scr})`; g.fillRect(-sw, -sh, 2 * sw, 2 * sh); }
  g.restore(); g.restore();
  if (mode !== 'back' && scr > 0.05) glow(g, x, y, h * 1.2, 'rgba(140,150,255,0.7)', 0.55 * scr); }
export function cable208(g, x0, y0, x1, y1, s, sag = 60) { g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 11 * s; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, max(y0, y1) + sag * s, x1, y1); g.stroke();
  g.strokeStyle = '#F4F4F4'; g.lineWidth = 6 * s; g.stroke(); g.restore(); }
// a billow of smoke at (x, y): k = 0..1 amount, s = scale; charcoal-violet clouds lit warm from below (never a flat grey blanket: the colour gate)
export function smoke208(g, x, y, s, u, k = 1, o = {}) { if (k <= 0) return; const n = o.n || 7, spread = o.spread || 1;
  g.save(); for (let i = 0; i < n; i++) { const q = fr(u * (0.35 + 0.1 * rnd(i)) + rnd(i + 3)), a = sin(q * PI) * k, px = x + (rnd(i) - 0.5) * 220 * s * spread + 70 * s * sin(u * 0.9 + i) * q, py = y - q * (o.rise ?? 320) * s, r = (50 + 90 * q + 30 * rnd(i + 7)) * s;
    g.globalAlpha = 0.85 * a; g.fillStyle = rad(g, px, py + r * 0.4, r * 0.1, r * 1.1, [[0, o.lit || '#8A5A6A'], [0.55, '#3E3450'], [1, 'rgba(40,34,58,0)']]); g.beginPath(); g.arc(px, py, r, 0, 7); g.fill(); }
  g.restore(); }
export function alarm208(g, x, y, s, u, on) { g.save(); g.translate(x, y); g.fillStyle = '#F2F0EA'; g.strokeStyle = INK; g.lineWidth = 5 * s; g.beginPath(); g.ellipse(0, 0, 80 * s, 26 * s, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#D6D2C8'; g.beginPath(); g.ellipse(0, 10 * s, 60 * s, 14 * s, 0, 0, PI); g.fill(); const blink = on && fr(u * 3) < 0.5;
  g.fillStyle = blink ? '#FF2A2A' : '#6A1A1A'; g.beginPath(); g.arc(34 * s, 4 * s, 9 * s, 0, 7); g.fill(); g.restore();
  if (on) { glow(g, x + 34 * s, y + 4 * s, (blink ? 420 : 180) * s, 'rgba(255,40,40,0.9)', blink ? 0.9 : 0.4);
    g.save(); g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const q = fr(u * 2 + i / 3); g.strokeStyle = `rgba(255,90,70,${0.9 * (1 - q)})`; g.lineWidth = 8 * s; g.beginPath(); g.arc(x, y + 20 * s, (100 + 160 * q) * s, 0.25, PI - 0.25); g.stroke(); } g.restore(); } }
// a US box ambulance seen 3/4 from the front-left, f = +1 faces right; lights flash red / white
export function ambulance208(g, x, y, s, u, f = 1) { g.save(); g.translate(x, y); g.scale(f * s, s);
  const W = '#F6F4EE', R = '#E0262E';
  g.fillStyle = 'rgba(10,8,30,0.45)'; g.beginPath(); g.ellipse(0, 10, 330, 30, 0, 0, 7); g.fill();
  g.fillStyle = W; g.strokeStyle = INK; g.lineWidth = 7; rr(g, -320, -330, 420, 320, 18); g.fill(); g.stroke();                       // the box
  g.beginPath(); g.moveTo(100, -230); g.lineTo(210, -230); g.lineTo(300, -120); g.lineTo(300, -10); g.lineTo(100, -10); g.closePath(); g.fill(); g.stroke();   // the cab
  g.fillStyle = '#7AC8FF'; g.beginPath(); g.moveTo(120, -210); g.lineTo(200, -210); g.lineTo(270, -125); g.lineTo(120, -125); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = R; g.fillRect(-320, -150, 620, 34); g.fillStyle = '#F7C626'; g.fillRect(-320, -116, 620, 10);
  // the star of life (generic medical star, blue)
  g.save(); g.translate(-110, -235); g.fillStyle = '#2F6FD8'; for (let i = 0; i < 3; i++) { g.save(); g.rotate(i * PI / 3); rr(g, -17, -62, 34, 124, 6); g.fill(); g.restore(); }
  g.strokeStyle = W; g.lineWidth = 6; g.beginPath(); g.moveTo(0, -40); g.lineTo(0, 40); g.stroke(); g.restore();
  g.fillStyle = '#2A2E3A'; for (const wx of [-200, 190]) { g.beginPath(); g.arc(wx, -8, 52, 0, 7); g.fill(); g.fillStyle = '#B8BCC8'; g.beginPath(); g.arc(wx, -8, 22, 0, 7); g.fill(); g.fillStyle = '#2A2E3A'; }
  g.fillStyle = '#FFF6C0'; rr(g, 280, -80, 24, 36, 6); g.fill();
  const ph = fr(u * 2.6) < 0.5; g.fillStyle = ph ? '#FF2A2A' : '#5A1010'; rr(g, -300, -362, 120, 32, 8); g.fill(); g.fillStyle = ph ? '#5A1010' : '#FFFFFF'; rr(g, -40, -362, 120, 32, 8); g.fill();
  g.restore();
  glow(g, x + f * (-240) * s, y - 346 * s, 520 * s, ph ? 'rgba(255,40,40,0.95)' : 'rgba(255,255,255,0.7)', 0.8);
  glow(g, x + f * 20 * s, y - 346 * s, 420 * s, ph ? 'rgba(255,255,255,0.6)' : 'rgba(255,40,40,0.95)', 0.7);
  glow(g, x + f * 300 * s, y - 60 * s, 300 * s, 'rgba(255,246,190,0.9)', 0.6); }
// ---------------- boards ----------------
// the bed under the lamp (warm), seen from above: his pillow at the top, the sheet; the phone over his face in his hand
export function feedBoard(g, u, o = {}) { const slow = ss((u - 0.3) / 1.1), drop = ss((u - (o.dropAt ?? 1.45)) / 0.45), dim = ss((u - (o.dropAt ?? 1.45) - 0.1) / 0.5);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2E3A8A'], [0.55, '#4A3A9A'], [1, '#7A3A7A']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 9; i++) { g.strokeStyle = 'rgba(255,255,255,0.07)'; g.lineWidth = 50; g.beginPath(); g.moveTo(-100, 200 + i * 230); g.bezierCurveTo(300, 150 + i * 230 + 40 * sin(i), 700, 260 + i * 230, 1200, 190 + i * 230); g.stroke(); }   // sheet folds
  glow(g, 900, 120, 700, 'rgba(255,200,120,0.75)', 0.7);   // the bedside lamp, off-frame top right
  // the cable from the charger at the bottom edge to the phone
  const px = 540 + 140 * drop, py = 900 + 420 * drop, rot = -0.08 + 1.1 * drop, sc = 3.6 * (1 - 0.25 * drop);
  cable208(g, 860, 1990, px + sin(rot) * 118 * sc, py + cos(rot) * 118 * sc, 3.0, 40);
  // the hand: fingers wrap the phone sides, the thumb scrolls (slower and slower), then slips off
  const scroll = u * lerp(2.2, 0.25, slow) + slow * 0.6;
  phone208(g, px, py, sc, scroll, { rot, screen: 1 - 0.85 * dim });
  g.save(); g.translate(px, py); g.rotate(rot); const skin = o.skin || '#8A5A3C'; g.fillStyle = skin; g.strokeStyle = INK; g.lineWidth = 7;
  for (const sd of [-1, 1]) for (let i = 0; i < (sd < 0 ? 1 : 3); i++) { rr(g, sd * 222 - (sd > 0 ? 0 : 40), -60 + i * 110, 44, 92, 22); g.fill(); g.stroke(); }
  if (drop < 0.6) { const ty = 60 - 90 * fr(scroll * 0.5) * (1 - slow * 0.8); g.save(); g.globalAlpha = 1 - drop / 0.6; rr(g, -60, ty, 64, 150, 30); g.fill(); g.stroke(); g.restore(); }
  g.restore();
  // the status: 1:00 + the charging bolt, big and plain
  const a = 1 - dim; g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(14,10,30,0.75)'; rr(g, 300, 250, 480, 150, 75); g.fill(); g.fillStyle = '#FFFFFF'; g.font = '900 104px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1:00', 500, 330);
  g.fillStyle = '#3CF06A'; g.beginPath(); g.moveTo(690, 260); g.lineTo(640, 340); g.lineTo(680, 340); g.lineTo(660, 400); g.lineTo(730, 310); g.lineTo(690, 310); g.lineTo(710, 260); g.closePath(); g.fill(); g.restore();
  // drowsy: the frame edges darken as his eyes close
  vig(g, 0.35 + 0.35 * dim, 520, 1250, 540, 960); grain(g, u); }
// the pillow cut open on the mattress; the phone inside it; o.mode 'heat' | 'smoke'
export function pillowBoard(g, u, o = {}) { const smoke = o.mode === 'smoke', heat = smoke ? 1 : ss((u - 0.15) / 1.3), CY = 1040;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#1E2A6A'], [0.45, '#2E2A7A'], [1, '#14103A']]); g.fillRect(0, 0, 1080, 1920);
  glow(g, 880, 260, 700, 'rgba(255,190,110,0.6)', 0.6);   // the lamp
  // the mattress (quilted teal) + the sheet edge
  g.fillStyle = lin(g, 0, CY + 230, 0, 1920, [[0, '#2FA8A0'], [1, '#14605A']]); rr(g, -40, CY + 230, 1160, 800, 40); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.18)'; g.lineWidth = 4;
  for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-40 + i * 220, CY + 240); g.lineTo(-40 + i * 220, 1920); g.stroke(); }
  // the pillow, cut: the case stripes outside, the fluffy fill inside
  const PW = 900, PH = 420, x0 = 90, y0 = CY - 190; g.save(); g.fillStyle = '#E8E4F4'; g.strokeStyle = INK; g.lineWidth = 10; rr(g, x0, y0, PW, PH, 150); g.fill(); g.stroke(); g.clip();
  for (let i = 0; i < 14; i++) { g.fillStyle = i % 2 ? '#C9C2E8' : '#E8E4F4'; g.fillRect(x0 + i * 70, y0, 35, PH); }
  g.fillStyle = '#FFF8EE'; rr(g, x0 + 40, y0 + 40, PW - 80, PH - 80, 120); g.fill();
  for (let i = 0; i < 40; i++) { const fx = x0 + 70 + rnd(i) * (PW - 140), fy = y0 + 60 + rnd(i + 40) * (PH - 120), fr2 = 34 + 26 * rnd(i + 9); g.fillStyle = `rgba(214,206,232,${0.55 + 0.3 * rnd(i + 3)})`; g.beginPath(); g.arc(fx, fy, fr2, 0, 7); g.fill(); }
  // the heat: the fill around the phone goes orange -> red
  const PX = 560, PY = CY + 120; g.fillStyle = rad(g, PX, PY, 20, 420, [[0, `rgba(255,90,30,${0.85 * heat})`], [0.5, `rgba(255,160,60,${0.45 * heat})`], [1, 'rgba(255,160,60,0)']]); g.fillRect(x0, y0, PW, PH);
  g.restore();
  // his curly hair resting on top of the pillow (he sleeps on through all of it)
  g.fillStyle = o.hair || '#1A1418'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(380 + i * 48, y0 - 10 + 18 * sin(i * 1.7), 60, 0, 7); g.fill(); }
  g.fillStyle = o.skin || '#8A5A3C'; g.beginPath(); g.ellipse(560, y0 - 110, 230, 120, 0, PI * 0.05, PI * 0.95, true); g.fill();
  // the phone in the fill, face down (the back shows), lying flat
  phone208(g, PX, PY, 1.5, u, { mode: 'back', rot: PI / 2, swell: smoke ? 0.8 : 0.2 * heat });
  glow(g, PX, PY, 360, 'rgba(255,110,40,0.95)', 0.25 + 0.6 * heat);
  // heat waves: rise from the phone, hit the fill and bounce back down (trapped)
  g.save(); g.lineCap = 'round'; for (let i = 0; i < 6; i++) { const q = fr(u * 0.9 + i / 6), up = q < 0.5, d = up ? q * 2 : 2 - q * 2, wy = PY - 40 - d * 210, wx = PX - 250 + i * 100;
    g.strokeStyle = `rgba(255,${up ? 120 : 70},40,${0.95 * sin(q * PI) * (0.4 + 0.6 * heat)})`; g.lineWidth = 12; g.beginPath(); for (let k = 0; k <= 8; k++) { const xx = wx - 40 + k * 10, yy = wy + 10 * sin(k * 1.2 + u * 9); k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke();
    if (abs(q - 0.5) < 0.06) glow(g, wx, PY - 250, 60, 'rgba(255,200,120,0.9)', 0.8); } g.restore();
  if (smoke) { smoke208(g, PX - 300, y0 + 10, 2.0, u, ss(u / 0.4), { n: 9, rise: 380, lit: '#B0606A' }); smoke208(g, x0 + PW - 60, y0 + 60, 1.6, u + 2, ss((u - 0.2) / 0.4), { n: 6, rise: 420, lit: '#B0606A' });
    for (let i = 0; i < 10; i++) { const q = fr(u * 1.6 + rnd(i)); g.fillStyle = `rgba(255,${200 + 50 * rnd(i)},90,${1 - q})`; g.beginPath(); g.arc(PX + (rnd(i + 2) - 0.5) * 260 * q, PY - 60 - q * 260, 7, 0, 7); g.fill(); } }
  vig(g, 0.45, 520, 1250, 540, 1000); grain(g, u); }
// inside the phone: the back cover lifts, the battery pouch puffs up, the screen bends + cracks
export function batteryBoard(g, u, o = {}) { const sw = ss((u - 0.2) / 1.2), crack = ss((u - 1.0) / 0.3), CX = 540, CY = 1000;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#3A1466'], [1, '#160A30']]); g.fillRect(0, 0, 1080, 1920); glow(g, CX, CY, 900, 'rgba(255,100,60,0.55)', 0.4 + 0.5 * sw);
  // the pillow fill pressing around (soft blobs), the phone in the middle, tilted toward us
  for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI; g.fillStyle = `rgba(240,232,250,${0.18 + 0.1 * rnd(i)})`; g.beginPath(); g.arc(CX + cos(a) * 560, CY + sin(a) * 820, 220, 0, 7); g.fill(); }
  g.save(); g.translate(CX, CY); g.rotate(-0.12 + 0.03 * sin(u * 2));
  const W = 560, H = 1100; g.fillStyle = INK; rr(g, -W / 2 - 14, -H / 2 - 14, W + 28, H + 28, 70); g.fill();
  g.fillStyle = '#2A3A6A'; rr(g, -W / 2, -H / 2, W, H, 60); g.fill();                                     // the screen's back (dark)
  // the circuit board (green, chips, gold lines) at the top
  g.fillStyle = '#1E8A5A'; rr(g, -W / 2 + 30, -H / 2 + 30, W - 60, 250, 30); g.fill(); g.strokeStyle = '#F7C626'; g.lineWidth = 4;
  for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(-W / 2 + 60 + i * 60, -H / 2 + 60); g.lineTo(-W / 2 + 60 + i * 60, -H / 2 + 250); g.stroke(); }
  g.fillStyle = '#20242E'; for (const [cx, cy, cw, ch] of [[-150, -H / 2 + 90, 120, 90], [20, -H / 2 + 110, 160, 110], [-60, -H / 2 + 220, 80, 50]]) { rr(g, cx, cy, cw, ch, 10); g.fill(); }
  // the battery pouch: silver-blue, puffing up like a pillow (bulge + shine), heat red at its middle
  const bx = -W / 2 + 40, by = -H / 2 + 320, bw = W - 80, bh = 700, puff = 1 + 0.22 * sw;
  g.save(); g.translate(0, by + bh / 2); g.scale(1 + 0.06 * sw, puff); g.fillStyle = lin(g, -bw / 2, 0, bw / 2, 0, [[0, '#8A9AC8'], [0.5, '#D8E2FF'], [1, '#7A8AB8']]);
  g.beginPath(); g.moveTo(-bw / 2, -bh / 2); g.bezierCurveTo(-bw / 2 - 60 * sw, -bh / 4, -bw / 2 - 60 * sw, bh / 4, -bw / 2, bh / 2); g.lineTo(bw / 2, bh / 2); g.bezierCurveTo(bw / 2 + 60 * sw, bh / 4, bw / 2 + 60 * sw, -bh / 4, bw / 2, -bh / 2); g.closePath(); g.fill();
  g.strokeStyle = INK; g.lineWidth = 8; g.stroke(); g.fillStyle = rad(g, 0, 0, 10, 300, [[0, `rgba(255,70,40,${0.8 * sw})`], [1, 'rgba(255,70,40,0)']]); g.fill();
  g.fillStyle = `rgba(255,255,255,${0.5 + 0.2 * sw})`; g.beginPath(); g.ellipse(-90, -160, 60, 150 * (1 + sw * 0.4), -0.3, 0, 7); g.fill(); g.restore();
  // the back cover, lifted off by the swelling (it tilts away at the right edge)
  g.save(); g.translate(W / 2 + 10, 0); g.rotate(0.05 + 0.35 * sw); g.fillStyle = 'rgba(122,132,160,0.85)'; rr(g, -40, -H / 2, 60, H, 30); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); g.restore();
  // cracks in the glass from the swelling
  if (crack > 0) { g.strokeStyle = `rgba(255,255,255,${0.9 * crack})`; g.lineWidth = 6; for (let i = 0; i < 6; i++) { const a = -0.6 + i * 0.5; g.beginPath(); g.moveTo(60, 40); let xx = 60, yy = 40; for (let k = 0; k < 4; k++) { xx += cos(a + 0.4 * sin(k + i)) * 70 * crack; yy += sin(a + 0.4 * sin(k + i)) * 70 * crack; g.lineTo(xx, yy); } g.stroke(); } }
  g.restore();
  // heat shimmer + a soft hiss of first wisps at the top edge
  for (let i = 0; i < 5; i++) { const q = fr(u * 0.8 + i / 5); g.strokeStyle = `rgba(255,150,80,${0.7 * sin(q * PI) * sw})`; g.lineWidth = 10; g.beginPath(); for (let k = 0; k <= 10; k++) { const xx = 260 + i * 140 + 14 * sin(k + u * 8), yy = 420 - q * 300 - k * 12; k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); }
  vig(g, 0.5, 480, 1200, CX, CY); grain(g, u); }
