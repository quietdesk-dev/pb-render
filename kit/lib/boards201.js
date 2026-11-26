// kit/lib/boards201.js (builder 8, 2026-11-26): the s201 "ate 5-day-old pasta" boards + props. Boards: 1080x1920, u = s since the board started.
//   microBoard   INSIDE the real microwave: the turntable spins the bowl, heat waves rise, the germ clusters on the noodles shrivel + pop (o.popAt),
//                but the purple poison crystals they already made (o.poisonAt) stay whole and glow hotter (heat can't destroy it). The spec pushes the camera into the bowl.
//   trialBoard   the gag: a TV on a living-room wall shows a sign-up page (no real brand): a "LEFTOVERS" poster with the fuzzy pasta, "5-DAY FREE TRIAL", a cursor clicks the button
// Props drawn by the spec (in plate px): pastaBowl, phoneProp (alarm / rewind / night screens), fridgeXray, liverXray (a lying body under the blanket: ribs, spine, liver, stomach),
//   bucket, soccerBall, timerRing, throbRings. Anatomy in context (ribs + spine around the liver); germs = round fuzzy clusters (no rods); no vomit, no gore.
import { INK, cl, ss, lerp, fr, rnd, grain, vig, rad, lin } from './boards.js';
import { glow } from '../wide/v3cplates.js';
const { sin, cos, max, min, PI, floor, abs, hypot, atan2 } = Math;
export const POISON = '#B04DFF', POISON_HI = '#E7B8FF';
// ---------- small pieces ----------
export function germ(g, x, y, r, u, o = {}) { const die = cl(o.die || 0), pop = cl(o.pop || 0); if (pop >= 1) return; const R = r * (1 - 0.45 * die) * (1 + 0.6 * pop), a = 1 - pop;
  g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(u * 0.6 + x * 0.01);
  for (let i = 0; i < 9; i++) { const q = i / 9 * 2 * PI, w = 0.22 + 0.06 * sin(u * 5 + i); g.fillStyle = die > 0.4 ? '#8A9A5A' : '#7ED957'; g.beginPath(); g.arc(cos(q) * R * 0.78, sin(q) * R * 0.78, R * w, 0, 7); g.fill(); }
  g.fillStyle = die > 0.4 ? '#6A7A44' : '#4CB43A'; g.beginPath(); g.arc(0, 0, R * 0.8, 0, 7); g.fill(); g.lineWidth = max(1.5, R * 0.08); g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(220,255,190,0.7)'; g.beginPath(); g.arc(-R * 0.25, -R * 0.25, R * 0.22, 0, 7); g.fill();
  if (pop > 0) { g.strokeStyle = `rgba(255,240,180,${a})`; g.lineWidth = 3; for (let i = 0; i < 8; i++) { const q = i / 8 * 2 * PI; g.beginPath(); g.moveTo(cos(q) * R, sin(q) * R); g.lineTo(cos(q) * R * 1.6, sin(q) * R * 1.6); g.stroke(); } }
  g.restore(); }
export function crystal(g, x, y, r, u, hot = 0) { g.save(); g.translate(x, y); g.rotate(0.4 + 0.15 * sin(u * 2 + x)); glow(g, 0, 0, r * 3.2, hot > 0.3 ? 'rgba(255,110,200,0.8)' : 'rgba(176,77,255,0.8)', 0.55 + 0.2 * sin(u * 6 + y));
  g.beginPath(); for (let i = 0; i < 6; i++) { const q = i / 6 * 2 * PI; g.lineTo(cos(q) * r, sin(q) * r * 1.25); } g.closePath(); g.fillStyle = POISON; g.fill(); g.lineWidth = max(2, r * 0.14); g.strokeStyle = hot > 0.3 ? '#FF6A3A' : INK; g.stroke();
  g.fillStyle = POISON_HI; g.beginPath(); g.moveTo(-r * 0.5, -r * 0.6); g.lineTo(0, -r * 1.1); g.lineTo(r * 0.3, -r * 0.2); g.closePath(); g.fill(); g.restore(); }
// a bowl of spaghetti in red sauce: o.fuzz (grey-green mold spots 0-1), o.steam, o.poison (purple crystals 0-1), o.spin (turntable angle), o.germs (0-1 visible), o.die, o.pop
export function pastaBowl(g, x, y, s, u, o = {}) { const W = 300 * s, H = 110 * s; g.save(); g.translate(x, y);
  g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.ellipse(0, H * 0.9, W * 0.55, H * 0.3, 0, 0, 7); g.fill();
  g.fillStyle = o.bowl || '#F2EEE4'; g.beginPath(); g.moveTo(-W / 2, 0); g.quadraticCurveTo(-W * 0.45, H * 1.05, 0, H * 1.05); g.quadraticCurveTo(W * 0.45, H * 1.05, W / 2, 0); g.closePath(); g.fill(); g.lineWidth = 6 * s; g.strokeStyle = INK; g.stroke();
  g.fillStyle = o.band || '#2A8CC8'; g.fillRect(-W * 0.44, H * 0.32, W * 0.88, 10 * s);
  g.save(); g.beginPath(); g.ellipse(0, 0, W / 2, H * 0.32, 0, 0, 7); g.clip(); g.fillStyle = '#B86A2A'; g.fill();
  g.rotate(o.spin || 0); g.lineCap = 'round';
  for (let i = 0; i < 26; i++) { const a0 = rnd(i + 3) * 6.28, rr = (0.1 + 0.8 * rnd(i + 7)) * W * 0.5; g.strokeStyle = i % 3 ? '#E8B860' : '#D9A24A'; g.lineWidth = 8 * s; g.beginPath(); g.ellipse(0, 0, rr, rr * 0.36, 0, a0, a0 + 2.2); g.stroke(); }
  for (let i = 0; i < 9; i++) { const a = rnd(i + 11) * 6.28, rr = rnd(i + 13) * W * 0.34; g.fillStyle = '#C8402A'; g.beginPath(); g.ellipse(cos(a) * rr, sin(a) * rr * 0.34, 24 * s, 11 * s, 0, 0, 7); g.fill(); }
  const fz = cl(o.fuzz || 0); for (let i = 0; i < 12; i++) { const k = cl(fz * 12 - i); if (k <= 0) continue; const a = rnd(i + 21) * 6.28, rr = rnd(i + 23) * W * 0.4; g.fillStyle = `rgba(150,190,130,${0.9 * k})`; g.beginPath(); g.arc(cos(a) * rr, sin(a) * rr * 0.34, (10 + 10 * rnd(i)) * s * k, 0, 7); g.fill();
    g.fillStyle = `rgba(210,230,200,${0.7 * k})`; g.beginPath(); g.arc(cos(a) * rr - 4 * s, sin(a) * rr * 0.34 - 4 * s, 5 * s * k, 0, 7); g.fill(); }
  g.restore();
  g.lineWidth = 6 * s; g.strokeStyle = INK; g.beginPath(); g.ellipse(0, 0, W / 2, H * 0.32, 0, 0, 7); g.stroke();
  const pz = cl(o.poison || 0); if (pz > 0) for (let i = 0; i < 7; i++) { const a = rnd(i + 41) * 6.28 + (o.spin || 0), rr = (0.15 + 0.6 * rnd(i + 43)) * W * 0.45; g.globalAlpha = cl(pz * 7 - i); crystal(g, cos(a) * rr, sin(a) * rr * 0.34 - 6 * s, 13 * s, u, o.hot || 0); }
  g.globalAlpha = 1; const gm = cl(o.germs || 0); if (gm > 0) for (let i = 0; i < 6; i++) { const a = rnd(i + 61) * 6.28 + (o.spin || 0), rr = (0.2 + 0.6 * rnd(i + 63)) * W * 0.42; g.globalAlpha = gm; germ(g, cos(a) * rr, sin(a) * rr * 0.34 - 10 * s, 18 * s, u, { die: o.die, pop: cl(((o.pop || 0) - rnd(i + 5) * 0.4) / 0.6) }); }
  g.globalAlpha = 1; const st = cl(o.steam || 0); if (st > 0) { g.lineCap = 'round'; for (let i = 0; i < 4; i++) { const ph = fr(u * 0.7 + i * 0.25), sx = (-0.3 + 0.2 * i) * W; g.strokeStyle = `rgba(255,255,255,${0.6 * st * sin(ph * PI)})`; g.lineWidth = 10 * s; g.beginPath();
    for (let k = 0; k < 8; k++) { const yy = -H * 0.2 - ph * 220 * s - k * 22 * s, xx = sx + 18 * s * sin(k * 0.9 + u * 3 + i); k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); } }
  if (o.tag) { g.save(); g.translate(W * 0.38, H * 0.55); g.rotate(-0.12); g.fillStyle = '#FFE14A'; g.fillRect(-58 * s, -26 * s, 116 * s, 52 * s); g.lineWidth = 3 * s; g.strokeStyle = INK; g.strokeRect(-58 * s, -26 * s, 116 * s, 52 * s);
    g.fillStyle = INK; g.font = `900 ${21 * s}px Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.tag, 0, 1 * s); g.restore(); }
  g.restore(); }
export function fly(g, x, y, s, u) { const px = x + 60 * s * sin(u * 2.3), py = y + 30 * s * sin(u * 3.7); g.save(); g.fillStyle = INK; g.beginPath(); g.ellipse(px, py, 9 * s, 6 * s, 0, 0, 7); g.fill();
  g.fillStyle = 'rgba(220,235,255,0.75)'; const fl = 0.6 + 0.4 * sin(u * 60); g.beginPath(); g.ellipse(px - 4 * s, py - 8 * s * fl, 7 * s, 4 * s, -0.5, 0, 7); g.ellipse(px + 4 * s, py - 8 * s * fl, 7 * s, 4 * s, 0.5, 0, 7); g.fill(); g.restore(); }
// a phone (plate px) with a screen: mode 'alarm' (7:00 AM + a shaking bell), 'rewind' (the clock digits spin back, days flip back), 'night' (12:41 AM)
export function phoneProp(g, x, y, s, u, o = {}) { const w = 130 * s, h = 250 * s, mode = o.mode || 'alarm', buzz = mode === 'alarm' ? 4 * s * sin(u * 70) * (fr(u * 1.2) < 0.6 ? 1 : 0) : 0;
  g.save(); g.translate(x + buzz, y); g.rotate(o.rot || 0); g.fillStyle = INK; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 18 * s); g.fill();
  const sw = w - 14 * s, sh = h - 26 * s; g.fillStyle = mode === 'night' ? '#1A1E4A' : mode === 'rewind' ? '#3A1A6A' : '#2A4AA8'; g.beginPath(); g.roundRect(-sw / 2, -sh / 2, sw, sh, 12 * s); g.fill();
  glow(g, 0, 0, w * 1.4, mode === 'alarm' ? 'rgba(140,180,255,0.6)' : 'rgba(180,140,255,0.5)', 0.6);
  g.fillStyle = '#FFFFFF'; g.textAlign = 'center'; g.textBaseline = 'middle';
  if (mode === 'rewind') { const sp = u * 9; g.font = `900 ${30 * s}px Arial`; const hh = 7 - floor(sp) % 12, mm = (60 - floor(sp * 17) % 60) % 60; g.globalAlpha = 0.85; g.fillText(`${(hh + 11) % 12 + 1}:${String(mm).padStart(2, '0')}`, 0, -40 * s); g.globalAlpha = 1;
    const days = ['MON', 'SUN', 'SAT', 'FRI', 'THU', 'WED'], d = min(5, floor(u * 3.2)); g.font = `900 ${20 * s}px Arial`; g.fillStyle = '#FFE14A'; g.fillText(days[d], 0, -78 * s);
    g.fillStyle = '#FFFFFF'; for (const dx of [-14, 14]) { g.beginPath(); g.moveTo(dx * s + 14 * s, 18 * s); g.lineTo(dx * s - 12 * s, 40 * s); g.lineTo(dx * s + 14 * s, 62 * s); g.closePath(); g.fill(); } }
  else { g.font = `900 ${38 * s}px Arial`; g.fillText(mode === 'night' ? '12:41' : '7:00', 0, -50 * s); g.font = `900 ${16 * s}px Arial`; g.fillText('AM', 0, -18 * s);
    if (mode === 'alarm') { g.save(); g.translate(0, 40 * s); g.rotate(0.35 * sin(u * 30)); g.fillStyle = '#FFD24A'; g.beginPath(); g.moveTo(-22 * s, 14 * s); g.quadraticCurveTo(-22 * s, -24 * s, 0, -26 * s); g.quadraticCurveTo(22 * s, -24 * s, 22 * s, 14 * s); g.closePath(); g.fill(); g.beginPath(); g.arc(0, 18 * s, 6 * s, 0, 7); g.fill(); g.restore();
      g.font = `900 ${15 * s}px Arial`; g.fillStyle = '#FFFFFF'; g.fillText('ALARM', 0, 88 * s); } }
  g.restore();
  if (mode === 'alarm') { g.save(); g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const q = fr(u * 1.4 + i / 3); g.strokeStyle = `rgba(255,236,140,${0.9 * (1 - q)})`; g.lineWidth = 8 * s; for (const sd of [-1, 1]) { g.beginPath(); g.arc(x, y, w * (0.75 + 0.9 * q), sd > 0 ? -0.6 : PI - 0.6, sd > 0 ? 0.6 : PI + 0.6); g.stroke(); } } g.restore(); } }
// the fridge X-ray (rect [x0,y0,x1,y1] plate px): k = the reveal wipe 0-1 top->bottom; o.fill = the bowl slides onto the empty shelf (0-1); o.empty = show the dashed outline
export function fridgeXray(g, R, k, u, o = {}) { if (k <= 0) return; const [x0, y0, x1, y1] = R, w = x1 - x0, h = y1 - y0, yk = y0 + h * k;
  g.save(); g.beginPath(); g.rect(x0 - 10, y0 - 10, w + 20, yk - y0 + 10); g.clip();
  g.fillStyle = 'rgba(10,40,90,0.82)'; g.fillRect(x0, y0, w, h); g.fillStyle = rad(g, x0 + w / 2, y0 + h * 0.3, 10, w, [[0, 'rgba(160,230,255,0.55)'], [1, 'rgba(160,230,255,0)']]); g.fillRect(x0, y0, w, h);
  g.strokeStyle = 'rgba(200,245,255,0.95)'; g.lineWidth = 5; g.strokeRect(x0 + 8, y0 + 8, w - 16, h - 16);
  const sh = [0.22, 0.42, 0.62, 0.8].map((q) => y0 + h * q); for (const yy of sh) { g.beginPath(); g.moveTo(x0 + 12, yy); g.lineTo(x1 - 12, yy); g.stroke(); }
  g.fillStyle = 'rgba(220,250,255,0.9)'; g.fillRect(x0 + w * 0.12, sh[0] - h * 0.13, w * 0.16, h * 0.13); g.fillRect(x0 + w * 0.66, sh[1] - h * 0.09, w * 0.2, h * 0.09);
  g.beginPath(); g.arc(x0 + w * 0.3, sh[2] - h * 0.035, w * 0.06, 0, 7); g.arc(x0 + w * 0.45, sh[2] - h * 0.035, w * 0.06, 0, 7); g.fill(); g.fillRect(x0 + w * 0.7, sh[3] - h * 0.1, w * 0.12, h * 0.1);
  const bx = x0 + w * 0.52, by = sh[1] - h * 0.045, bw = w * 0.38;
  if (o.empty && !(o.fill > 0)) { g.setLineDash([16, 12]); g.lineDashOffset = -u * 40; g.strokeStyle = `rgba(255,255,255,${0.7 + 0.3 * sin(u * 8)})`; g.lineWidth = 6; g.beginPath(); g.ellipse(bx, by, bw * 0.5, h * 0.035, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(bx - bw * 0.48, by); g.quadraticCurveTo(bx, by + h * 0.09, bx + bw * 0.48, by); g.stroke(); g.setLineDash([]); }
  g.restore();
  if (o.fill > 0) { const f = ss(o.fill), sx = lerp(x0 - w * 0.6, bx, f); pastaBowl(g, sx, by - 12, bw / 300, u, { tag: null }); if (f > 0.95) glow(g, bx, by, bw, 'rgba(160,230,255,0.9)', 0.5); }
  if (k < 1) { g.fillStyle = 'rgba(200,245,255,0.95)'; g.fillRect(x0 - 6, yk - 4, w + 12, 8); glow(g, x0 + w / 2, yk, w * 0.6, 'rgba(160,230,255,0.9)', 0.7); } }
// the liver X-ray over a lying person (p = X.place of a head on the pillow, the body lying along +x to `chest` then on): k = the wipe, o.hurt (0-1), o.flow (dots 0-1)
export function liverXray(g, H, C, r, k, u, o = {}) { if (k <= 0) return; const ang = atan2(C[1] - H[1], C[0] - H[0]), L = hypot(C[0] - H[0], C[1] - H[1]);
  g.save(); g.translate(H[0], H[1]); g.rotate(ang); const sc = r / 100, len = L * 2.6;   // local: x along the body (head at 0), y across; the camera sees the body from the front-side
  g.beginPath(); g.rect(r * 0.85, -r * 3, (len + r * 0.4) * cl(k * 1.15), r * 6); g.clip();
  g.fillStyle = 'rgba(14,20,60,0.86)'; g.beginPath(); g.moveTo(r * 0.9, -r * 0.55); g.quadraticCurveTo(r * 1.4, -r * 1.35, r * 2.2, -r * 1.4); g.lineTo(len, -r * 1.25); g.quadraticCurveTo(len + r * 0.5, 0, len, r * 1.25); g.lineTo(r * 2.2, r * 1.4); g.quadraticCurveTo(r * 1.4, r * 1.35, r * 0.9, r * 0.55); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(160,220,255,0.9)'; g.lineWidth = 4; g.stroke();
  // the spine (vertebrae) + the ribs (arcs across the chest) + the hips
  for (let i = 0; i < 16; i++) { const xx = r * 1.0 + i * (len - r * 1.3) / 16; g.fillStyle = 'rgba(225,245,255,0.95)'; g.beginPath(); g.roundRect(xx, r * 0.55, (len - r * 1.3) / 16 * 0.78, r * 0.24, 4 * sc); g.fill(); }
  g.strokeStyle = 'rgba(225,245,255,0.92)'; g.lineWidth = 7 * sc + 3; g.lineCap = 'round';
  for (let i = 0; i < 6; i++) { const xx = r * 2.0 + i * r * 0.42; g.beginPath(); g.moveTo(xx, r * 0.6); g.quadraticCurveTo(xx - r * 0.35, -r * 0.2, xx + r * 0.15, -r * 1.15); g.stroke(); }
  g.beginPath(); g.ellipse(len - r * 0.7, r * 0.2, r * 0.55, r * 0.95, 0, 0, 7); g.stroke();
  // the stomach (pink, left-centre) + the liver (big wedge under the lower ribs, dark red, nearest the viewer)
  const hurt = cl(o.hurt || 0), lx = r * 3.6, ly = -r * 0.2, beat = 0.5 + 0.5 * sin(u * 7);
  g.fillStyle = '#F07AA8'; g.beginPath(); g.ellipse(r * 4.6, r * 0.15, r * 0.7, r * 0.42, 0.3, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
  g.fillStyle = hurt > 0 ? `rgb(${lerp(178, 90, hurt) | 0},${lerp(52, 24, hurt) | 0},${lerp(40, 60, hurt) | 0})` : '#B23428'; g.beginPath(); g.moveTo(lx - r * 1.0, ly - r * 0.6); g.quadraticCurveTo(lx, ly - r * 0.95, lx + r * 1.05, ly - r * 0.45); g.quadraticCurveTo(lx + r * 0.8, ly + r * 0.4, lx - r * 0.2, ly + r * 0.55); g.quadraticCurveTo(lx - r * 1.1, ly + r * 0.2, lx - r * 1.0, ly - r * 0.6); g.closePath(); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
  glow(g, lx, ly, r * 1.6, hurt > 0.3 ? 'rgba(255,60,60,0.8)' : 'rgba(255,140,90,0.6)', 0.35 + 0.35 * beat * (0.3 + hurt));
  if (hurt > 0.2) { g.strokeStyle = `rgba(255,230,160,${hurt})`; g.lineWidth = 3; for (let i = 0; i < 4; i++) { const a = i * 1.6 + 0.4, x0 = lx + cos(a) * r * 0.2, y0 = ly + sin(a) * r * 0.15; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + cos(a) * r * 0.35, y0 + sin(a) * r * 0.2 + r * 0.08); g.lineTo(x0 + cos(a) * r * 0.6, y0 + sin(a) * r * 0.3); g.stroke(); } }
  // the poison: purple dots stream from the stomach to the liver and cling to it
  const fl = cl(o.flow || 0); for (let i = 0; i < 18; i++) { const q = fr(u * 0.8 + i / 18), x = lerp(r * 4.5, lx + (rnd(i) - 0.5) * r * 1.4, ss(q)), y = lerp(r * 0.1, ly + (rnd(i + 3) - 0.5) * r * 0.8, ss(q)) - r * 0.4 * sin(q * PI);
    g.globalAlpha = fl * (q < 0.1 ? q / 0.1 : 1); glow(g, x, y, r * 0.3, 'rgba(176,77,255,0.9)', 0.6); g.fillStyle = POISON; g.beginPath(); g.arc(x, y, r * 0.1, 0, 7); g.fill(); g.lineWidth = 2; g.strokeStyle = INK; g.stroke(); }
  g.globalAlpha = 1; g.restore();
  if (k < 1) { g.save(); g.translate(H[0], H[1]); g.rotate(ang); const xk = r * 0.85 + (len + r * 0.4) * cl(k * 1.15); g.fillStyle = 'rgba(170,230,255,0.95)'; g.fillRect(xk - 4, -r * 2.6, 8, r * 5.2); glow(g, xk, 0, r * 2, 'rgba(160,230,255,0.9)', 0.7); g.restore(); } }
export function bucket(g, x, y, s) { const w = 150 * s, h = 120 * s; g.save(); g.translate(x, y); g.fillStyle = '#2A8CE8'; g.beginPath(); g.moveTo(-w / 2, -h); g.lineTo(w / 2, -h); g.lineTo(w * 0.38, 0); g.lineTo(-w * 0.38, 0); g.closePath(); g.fill(); g.lineWidth = 5 * s; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#1A5AA8'; g.beginPath(); g.ellipse(0, -h, w / 2, 16 * s, 0, 0, 7); g.fill(); g.stroke(); g.strokeStyle = '#C9CED6'; g.lineWidth = 5 * s; g.beginPath(); g.arc(0, -h, w * 0.46, PI * 1.05, PI * 1.95); g.stroke(); g.restore(); }
export function soccerBall(g, x, y, r, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.lineWidth = max(2, r * 0.1); g.strokeStyle = INK; g.stroke();
  g.fillStyle = INK; const pent = (cx, cy, rr) => { g.beginPath(); for (let i = 0; i < 5; i++) { const a = i / 5 * 2 * PI - PI / 2; g.lineTo(cx + cos(a) * rr, cy + sin(a) * rr); } g.closePath(); g.fill(); };
  pent(0, 0, r * 0.32); for (let i = 0; i < 5; i++) { const a = i / 5 * 2 * PI - PI / 2; g.save(); g.beginPath(); g.arc(0, 0, r, 0, 7); g.clip(); pent(cos(a) * r * 0.85, sin(a) * r * 0.85, r * 0.26); g.restore(); } g.restore(); }
export function timerRing(g, x, y, R, k, label, u) { g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgba(0,0,0,0.45)'; g.lineWidth = R * 0.16; g.beginPath(); g.arc(x, y, R, 0, 7); g.stroke();
  g.strokeStyle = '#FFD24A'; g.lineWidth = R * 0.12; g.beginPath(); g.arc(x, y, R, -PI / 2, -PI / 2 + 2 * PI * cl(k)); g.stroke(); const a = -PI / 2 + 2 * PI * cl(k); glow(g, x + cos(a) * R, y + sin(a) * R, R * 0.35, 'rgba(255,220,90,0.9)', 0.8);
  if (label) { const w = R * 1.25, h = R * 0.4; g.fillStyle = '#FFD24A'; g.beginPath(); g.roundRect(x - w / 2, y - R - h * 1.6, w, h, h / 2); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); g.fillStyle = INK; g.font = `900 ${h * 0.62}px Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(label, x, y - R - h * 1.1); }
  g.restore(); }
export function throbRings(g, x, y, r, u, col = '255,70,70') { g.save(); g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const q = fr(u * 1.6 + i / 3); g.strokeStyle = `rgba(${col},${0.9 * (1 - q)})`; g.lineWidth = 10; g.beginPath(); g.arc(x, y, r * (1.05 + 0.7 * q), 0, 7); g.stroke(); } g.restore(); }
// ---------- the microwave board ----------
export function microBoard(g, u, o = {}) { const PA = o.poisonAt ?? 1.3, PO = o.popAt ?? 2.2, spin = u * 1.6, CX = 540, CY = 1080;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#3A1606'], [0.5, '#7A2E0A'], [1, '#2A0E04']]); g.fillRect(0, 0, 1080, 1920);
  // the oven box in perspective: back wall, side walls, ceiling, the floor glass tray; a warm bulb
  g.fillStyle = '#C8622A'; g.fillRect(160, 520, 760, 820); g.fillStyle = '#A84E1E'; g.beginPath(); g.moveTo(0, 260); g.lineTo(160, 520); g.lineTo(160, 1340); g.lineTo(0, 1660); g.closePath(); g.fill(); g.beginPath(); g.moveTo(1080, 260); g.lineTo(920, 520); g.lineTo(920, 1340); g.lineTo(1080, 1660); g.closePath(); g.fill();
  g.fillStyle = '#8A3E16'; g.beginPath(); g.moveTo(0, 260); g.lineTo(1080, 260); g.lineTo(920, 520); g.lineTo(160, 520); g.closePath(); g.fill();
  g.fillStyle = '#5A2A10'; g.beginPath(); g.moveTo(0, 1660); g.lineTo(1080, 1660); g.lineTo(920, 1340); g.lineTo(160, 1340); g.closePath(); g.fill();
  glow(g, 540, 560, 520, 'rgba(255,214,140,0.85)', 0.85); glow(g, CX, CY + 80, 700, 'rgba(255,150,60,0.55)', 0.6 + 0.1 * sin(u * 5));
  // the turntable (glass) + the bowl spinning on it
  g.fillStyle = 'rgba(230,245,255,0.35)'; g.beginPath(); g.ellipse(CX, CY + 150, 380, 95, 0, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = 'rgba(255,255,255,0.7)'; g.stroke();
  const die = ss((u - 0.3) / 1.4), pop = cl((u - PO) / 0.9), hot = ss((u - PO) / 0.6);
  pastaBowl(g, CX, CY + 60, 1.55, u, { spin, steam: ss(u / 0.6), fuzz: 0.6 * (1 - die), germs: 1, die, pop, poison: ss((u - PA) / 0.7), hot });
  // the heat: wavy orange lines rising from the tray + over the bowl
  g.lineCap = 'round'; for (let i = 0; i < 7; i++) { const ph = fr(u * 0.9 + i / 7), x0 = 200 + i * 115; g.strokeStyle = `rgba(255,${160 + 60 * sin(i)},70,${0.75 * sin(ph * PI)})`; g.lineWidth = 12; g.beginPath();
    for (let k = 0; k < 10; k++) { const yy = 1500 - ph * 900 - k * 34, xx = x0 + 22 * sin(k * 0.8 + u * 4 + i); k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); }
  // the door frame (the window we look through): dark rim + the mesh dots at the edges
  g.lineWidth = 60; g.strokeStyle = '#1C1F26'; g.strokeRect(30, 230, 1020, 1460); g.lineWidth = 8; g.strokeStyle = '#4A505C'; g.strokeRect(60, 260, 960, 1400);
  vig(g, 0.5, 520, 1250, 540, 1000); grain(g, u); }
// ---------- the gag board: a TV sign-up page ----------
export function trialBoard(g, u, o = {}) { const pop = ss(u / 0.35), CX = 540;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A1446'], [1, '#120A24']]); g.fillRect(0, 0, 1080, 1920); glow(g, 540, 700, 900, 'rgba(120,90,255,0.45)', 0.8);
  g.fillStyle = '#5A3A2A'; g.fillRect(0, 1480, 1080, 440); g.fillStyle = '#3A2418'; g.fillRect(0, 1480, 1080, 24);   // the TV stand / cabinet
  const tw = 980, th = 620, tx = CX - tw / 2, ty = 640 - th / 2 + 40 * (1 - pop); g.save(); g.globalAlpha = pop;
  g.fillStyle = '#0A0A10'; g.beginPath(); g.roundRect(tx - 22, ty - 22, tw + 44, th + 44, 22); g.fill(); g.fillStyle = '#16122E'; g.fillRect(tx, ty, tw, th);
  g.fillRect(CX - 60, ty + th + 22, 120, 60); g.fillStyle = '#0A0A10'; g.fillRect(CX - 200, ty + th + 78, 400, 22);
  // the poster card: the fuzzy pasta, "LEFTOVERS"
  const px = tx + 50, py = ty + 60, pw = 330, ph = 480; g.fillStyle = lin(g, 0, py, 0, py + ph, [[0, '#2A9E6E'], [1, '#0E4A3A']]); g.beginPath(); g.roundRect(px, py, pw, ph, 18); g.fill();
  pastaBowl(g, px + pw / 2, py + 220, 0.95, u, { fuzz: 0.4 + 0.6 * ss((u - 0.6) / 1.2), steam: 0 }); fly(g, px + pw * 0.6, py + 120, 1.2, u);
  g.fillStyle = '#FFFFFF'; g.font = '900 50px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('LEFTOVERS', px + pw / 2, py + ph - 70);
  // the headline + the button (pulses, the cursor clicks it at ~1.0 s)
  const rx = px + pw + 60; g.textAlign = 'left'; g.fillStyle = '#FFFFFF'; g.font = '900 64px Arial'; g.fillText('5-DAY', rx, ty + 140); g.fillText('FREE TRIAL', rx, ty + 220);
  const click = u > 1.0 && u < 1.25, bw = 470, bh = 110, bx = rx, by = ty + 330, bp = 1 + 0.04 * sin(u * 9) - (click ? 0.06 : 0);
  g.save(); g.translate(bx + bw / 2, by + bh / 2); g.scale(bp, bp); g.fillStyle = '#FFD24A'; g.beginPath(); g.roundRect(-bw / 2, -bh / 2, bw, bh, bh / 2); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
  g.fillStyle = INK; g.font = '900 40px Arial'; g.textAlign = 'center'; g.fillText('START TRIAL', 0, 2); g.restore();
  g.fillStyle = 'rgba(255,255,255,0.6)'; g.font = '700 30px Arial'; g.textAlign = 'left'; g.fillText('Cancel anytime*', rx, ty + 500);
  const cu = ss((u - 0.3) / 0.65), cx = lerp(tx + tw - 40, bx + bw * 0.62, cu), cy = lerp(ty + th - 30, by + bh * 0.7, cu);
  if (u > 1.0) { const q = cl((u - 1.0) / 0.4); g.strokeStyle = `rgba(255,255,255,${1 - q})`; g.lineWidth = 6; g.beginPath(); g.arc(cx, cy, 20 + 70 * q, 0, 7); g.stroke(); }
  g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx, cy + 64); g.lineTo(cx + 16, cy + 50); g.lineTo(cx + 30, cy + 78); g.lineTo(cx + 42, cy + 72); g.lineTo(cx + 28, cy + 46); g.lineTo(cx + 48, cy + 44); g.closePath(); g.fill(); g.stroke();
  g.restore(); vig(g, 0.45, 600, 1300, 540, 800); grain(g, u); }
