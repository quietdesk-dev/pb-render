// kit/lib/boards308.js (W7q 12-20): s308 "What If You Used Nasal Spray Every Day" boards + props + overlays. Boards 1080x1920, u = seconds since the board started.
// Facts (v3\s308-used-nasal-spray-daily\facts.md): used past a few days, a decongestant spray can swell the nose lining (rebound), so the nose stuffs shut when the spray wears off. Cartoon level, NO faces on objects.
//   noseBoard308  side cutaway of the nose passage: 7 spray days tick, the mist opens the passage, the mist fades, the lining swells shut, the air bounces off
//   faceBoard308  the hero's face on the pillow at night, eyes closed, smiling, air flows in through his nose (the punchline)
// Props: spray308 (a small blue nasal spray bottle, nozzle up), tissue308 (a white tissue wad)
// Overlays (plate px, drawn through X.tops so they may sit on a face): mistFx (a small spray puff at the nostril), breathFx (soft air lines flowing into the nose)
import { INK, cl, ss, lerp, grain, vig, rad, lin, rnd, shade } from './boards.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI, hypot } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };

// ---------- props (art along x, base at -x, nozzle at +x; rot -PI/2 points the nozzle up) ----------
const sprayArt = (g) => {
  g.rotate(-PI / 2); g.lineJoin = 'round'; g.lineWidth = 0.38; g.strokeStyle = INK;
  g.beginPath(); g.roundRect(-4.6, -1.9, 5.4, 3.8, 0.8); g.fillStyle = '#F4F7FB'; g.fill(); g.stroke();          // the white bottle
  g.fillStyle = '#3F8AE0'; g.fillRect(-4.3, -0.9, 4.8, 1.5);                                                        // a blue label band
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(-4.2, -1.6, 4.6, 0.45);
  g.beginPath(); g.roundRect(0.8, -1.2, 1.8, 2.4, 0.4); g.fillStyle = '#3F8AE0'; g.fill(); g.stroke();             // the blue collar
  g.beginPath(); g.roundRect(2.6, -0.55, 1.9, 1.1, 0.4); g.fillStyle = '#E6EAF0'; g.fill(); g.stroke(); };         // the nozzle
// spray308 = sprayed at the nose (the drink pose puts `use` at the mouth: use = the nozzle end (screen frame after the art rotation: up = -y), 1.8 art units below the tip so the tip reaches the nostril); sprayHeld308 = held (use = the middle)
addProp('spray308', 8.5, 'h', { rot: -PI / 2, use: [0, -2.7], band: 2, draw: sprayArt });
addProp('sprayHeld308', 6.0, 'h', { rot: -PI / 2, use: [-1.2, 0], band: 2, draw: sprayArt });
addProp('tissue308', 6.0, 'h', { rot: -PI / 2, use: [-0.5, 0], band: 2, draw(g) {
  g.rotate(-PI / 2); g.lineJoin = 'round'; g.lineWidth = 0.3; g.strokeStyle = INK;
  g.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2, r = 2.2 + 0.35 * sin(i * 2.7); g.lineTo(cos(a) * r - 0.4, sin(a) * r * 0.82); } g.closePath(); g.fillStyle = '#FFFFFF'; g.fill(); g.stroke();
  g.strokeStyle = 'rgba(140,150,180,0.6)'; g.lineWidth = 0.18; g.beginPath(); g.moveTo(-1.2, -0.8); g.lineTo(0.2, 0.3); g.moveTo(0.7, -1.2); g.lineTo(1.2, 0.8); g.stroke();
} });

// ---------- board 1: the nose passage ----------
const passage = (g, h, swell, cx = 560, cy = 1050) => {   // the lining top + bottom; h = the open half-gap (px)
  const top = cy - h, bot = cy + h;
  g.save(); ell(g, cx, cy, 340, 270, -0.06); g.clip();
  g.fillStyle = rad(g, cx - 60, cy - 40, 20, 360, [[0, '#FFC9CF'], [1, '#E27B8C']]); g.fillRect(cx - 360, cy - 300, 720, 600);   // all pink flesh
  // the open air gap (dark red-brown tunnel) between two swelling pads
  if (h > 1) { g.fillStyle = '#5B1E34'; g.fillRect(cx - 360, top, 720, bot - top); g.fillStyle = 'rgba(255,255,255,0.1)'; g.fillRect(cx - 360, top, 720, 8); }
  // the swelling pads: bumps that grow toward the middle
  const pad = (y0, sgn) => { g.beginPath(); g.moveTo(cx - 360, y0); for (let i = 0; i <= 12; i++) { const x = cx - 360 + i * 60, b = sin(i * 1.3) * 10 * swell; g.lineTo(x, y0 - sgn * (b + 18 * swell * sin(i * 0.9 + 1))); } g.lineTo(cx + 360, y0 - sgn * 30); g.lineTo(cx + 360, y0 + sgn * 400); g.lineTo(cx - 360, y0 + sgn * 400); g.closePath();
    g.fillStyle = swell > 0.05 ? `rgb(${Math.round(236 + 12 * swell)},${Math.round(130 - 50 * swell)},${Math.round(150 - 60 * swell)})` : '#EE8A9C'; g.fill(); g.lineWidth = 8; g.strokeStyle = 'rgba(120,20,50,0.85)'; g.stroke(); };
  pad(top, 1); pad(bot, -1);
  // little vessels on the pads
  g.strokeStyle = 'rgba(190,30,60,0.7)'; g.lineWidth = 5; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { const x = cx - 280 + i * 100; for (const [y0, s] of [[top - 60, 1], [bot + 60, -1]]) { g.beginPath(); g.moveTo(x, y0); g.quadraticCurveTo(x + 30, y0 - s * 30, x + 70, y0 + s * 10); g.stroke(); } }
  g.restore(); g.lineWidth = 10; g.strokeStyle = INK; ell(g, cx, cy, 340, 270, -0.06); g.stroke(); };
export function noseBoard308(g, u, o = {}) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#FFE7D2'], [1, '#EFA98C']]); g.fillRect(0, 0, 1080, 1920);
  const push = 1 + 0.05 * ss(u / 4); g.save(); g.translate(540, 1150); g.scale(push, push); g.translate(-540, -1150);
  // the head in profile (facing left): forehead, a clear nose sticking out at the left with a nostril, lips, chin
  g.fillStyle = o.skin || '#F2C9A8'; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(1180, 330); g.lineTo(1180, 1750); g.lineTo(560, 1750); g.quadraticCurveTo(400, 1650, 330, 1540); g.quadraticCurveTo(250, 1500, 262, 1440); g.quadraticCurveTo(220, 1400, 262, 1350);
  g.quadraticCurveTo(190, 1300, 250, 1250); g.quadraticCurveTo(210, 1230, 120, 1250); g.quadraticCurveTo(30, 1240, 40, 1170); g.quadraticCurveTo(60, 1100, 190, 760); g.quadraticCurveTo(260, 500, 360, 450); g.quadraticCurveTo(480, 330, 760, 330); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#3A1A1E'; ell(g, 150, 1205, 46, 20, 0.35); g.fill();                                  // the nostril
  g.fillStyle = '#C2706E'; ell(g, 252, 1345, 34, 16, 0.1); g.fill(); ell(g, 254, 1400, 30, 15, -0.1); g.fill();   // the lips
  g.fillStyle = 'rgba(255,255,255,0.14)'; g.beginPath(); g.ellipse(800, 480, 230, 90, -0.15, 0, 7); g.fill();
  const spray = ss((u - 0.1) / 0.25) * (1 - ss((u - 2.3) / 0.9)), openK = 1 - ss((u - 2.4) / 1.0), swell = ss((u - 2.4) / 1.0);   // mist ON until ~2.3, then fades; the gap closes after
    passage(g, u < 0.1 ? 8 : (u < 2.4 ? 82 * (0.75 + 0.25 * spray) : 82 * openK), swell, 560, 1150);
  // the mist puffs travelling through the open passage (left -> right)
  if (spray > 0.02) for (let i = 0; i < 9; i++) { const ph = ((u * 0.8 + i / 9) % 1), x = 260 + 600 * ph, y = 1150 + 38 * sin(i * 2.4 + u * 3), r = (16 + 14 * rnd(i)) * (0.6 + 0.6 * ph);
    g.save(); g.globalAlpha = spray * (1 - ph) * 0.9; g.fillStyle = '#C9ECFF'; g.strokeStyle = '#6FB6E8'; g.lineWidth = 4; ell(g, x, y, r, r * 0.8); g.fill(); g.stroke(); g.restore(); }
  // the air arrows: they pass while open, then bounce off the shut passage (shake) with a red glow
  const arrow = (x, y, k) => { g.save(); g.translate(x, y); g.globalAlpha = k; g.strokeStyle = INK; g.lineWidth = 22; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-60, 0); g.lineTo(40, 0); g.moveTo(10, -34); g.lineTo(46, 0); g.lineTo(10, 34); g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 11; g.stroke(); g.restore(); };
  if (u >= 0.6) { const a = ss((u - 0.6) / 0.3); for (let i = 0; i < 2; i++) { const ph = ((u * 0.7 + i * 0.5) % 1); if (u < 2.4) arrow(lerp(120, 760, ph), 1150 + (i ? 30 : -30), a * (1 - ph * 0.5)); } }
  if (u > 2.9) { const b = ss((u - 2.9) / 0.2), shake = 14 * sin(u * 26) * b; arrow(150 + shake - 40 * ss((u - 3.0) / 0.5), 1150, b); arrow(180 + shake, 1120, b * 0.7);
    g.save(); g.globalAlpha = 0.5 * b * (0.7 + 0.3 * sin(u * 8)); g.strokeStyle = '#FF4B3A'; g.lineWidth = 16; ell(g, 560, 1150, 350, 280, -0.06); g.stroke(); g.restore(); }
  g.restore();
  // the 7 spray days along the top (they tick on, then "a week" is done)
  const n = Math.min(7, Math.floor(u / 0.3)); for (let i = 0; i < 7; i++) { const x = 150 + i * 130, on = i < n; g.save(); g.lineWidth = 8; g.strokeStyle = INK; g.fillStyle = on ? '#3F8AE0' : 'rgba(255,255,255,0.65)'; ell(g, x, 250, 40, 40); g.fill(); g.stroke();
    if (on) { g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(x, 222); g.quadraticCurveTo(x + 18, 252, x, 270); g.quadraticCurveTo(x - 18, 252, x, 222); g.fill(); } g.restore(); }
  vig(g, 0.3, 520, 1250); grain(g, u); }

// ---------- board 2: the punchline face ----------
export function faceBoard308(g, u, o = {}) {
  const skin = o.skin || '#8A5A3C', hair = o.hair || '#1A1416';
  g.fillStyle = rad(g, 540, 700, 80, 1300, [[0, '#2C3D7A'], [1, '#0C1233']]); g.fillRect(0, 0, 1080, 1920);
  // a moon in the window + a few stars
  g.fillStyle = '#F6EFC8'; g.beginPath(); g.arc(880, 330, 90, 0, 7); g.fill(); g.fillStyle = '#0F1740'; g.beginPath(); g.arc(915, 310, 80, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.8)'; for (let i = 0; i < 12; i++) { g.beginPath(); g.arc(80 + rnd(i) * 700, 120 + rnd(i + 30) * 380, 4 + 4 * rnd(i + 7), 0, 7); g.fill(); }
  const k = ss(u / 0.4), CX = 540, CY = 1010, bob = 5 * sin(u * 1.8);
  g.save(); g.translate(CX, CY + bob); g.scale(0.95 + 0.05 * k, 0.95 + 0.05 * k); g.translate(-CX, -CY);
  // the pillow + blanket
  g.lineWidth = 12; g.strokeStyle = INK; g.fillStyle = '#EAF0FF'; rr(g, 60, 1010, 960, 560, 150); g.fill(); g.stroke();
  g.fillStyle = '#5C7BD8'; g.beginPath(); g.moveTo(0, 1560); g.quadraticCurveTo(540, 1480, 1080, 1560); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.closePath(); g.fill(); g.stroke();
  // the head
  g.fillStyle = skin; g.beginPath(); g.moveTo(190, 900); g.quadraticCurveTo(190, 520, 540, 500); g.quadraticCurveTo(890, 520, 890, 900); g.quadraticCurveTo(890, 1330, 540, 1390); g.quadraticCurveTo(190, 1330, 190, 900); g.closePath(); g.fill(); g.lineWidth = 12; g.stroke();
  g.fillStyle = shade(skin, -0.12); g.beginPath(); g.ellipse(190, 960, 34, 80, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(890, 960, 34, 80, 0, 0, 7); g.fill();   // ears
  // curly hair on top
  g.fillStyle = hair; g.strokeStyle = INK; g.lineWidth = 8; for (let i = 0; i < 12; i++) { const a = PI + (PI * i) / 11, x = 540 + cos(a) * 345, y = 700 + sin(a) * 235; g.beginPath(); g.arc(x, y, 78 + 12 * rnd(i), 0, 7); g.fill(); g.stroke(); }
  g.beginPath(); g.ellipse(540, 600, 330, 120, 0, 0, 7); g.fill();
  // closed eyes (happy arcs), brows, a calm smile
  g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 14; for (const dx of [-140, 140]) { g.beginPath(); g.arc(540 + dx, 900, 54, 0.15 * PI, 0.85 * PI); g.stroke(); g.lineWidth = 16; g.beginPath(); g.moveTo(540 + dx - 70, 805); g.quadraticCurveTo(540 + dx, 770, 540 + dx + 70, 805); g.stroke(); g.lineWidth = 14; }
  g.beginPath(); g.arc(540, 1130, 120, 0.15 * PI, 0.85 * PI); g.lineWidth = 16; g.stroke();
  // the nose: a clear big nose with two open nostrils
  g.fillStyle = shade(skin, -0.08); g.lineWidth = 10; g.beginPath(); g.moveTo(520, 920); g.quadraticCurveTo(470, 1040, 440, 1070); g.quadraticCurveTo(540, 1110, 640, 1070); g.quadraticCurveTo(610, 1040, 560, 920); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#3A1A1E'; for (const dx of [-42, 42]) { ell(g, 540 + dx, 1062, 20, 12, dx > 0 ? 0.3 : -0.3); g.fill(); }
  g.restore();
  // clean air: a big arrow on each cheek slides toward the nostril and fades (loops, steady)
  const NX = CX, NY = 1062 + bob; g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { const ph = ((u * 0.5 + i * 0.5) % 1), x = NX + s * (330 - 190 * ph), y = NY - 30 + 6 * sin(ph * 6); g.save(); g.translate(x, y); g.scale(-s, 1); g.globalAlpha = ss(min(1, ph * 4)) * (1 - ss((ph - 0.7) / 0.3)) * 0.95;
    g.strokeStyle = INK; g.lineWidth = 30; g.beginPath(); g.moveTo(-70, 0); g.lineTo(40, 0); g.moveTo(5, -38); g.lineTo(50, 0); g.lineTo(5, 38); g.stroke(); g.strokeStyle = '#D6F4FF'; g.lineWidth = 16; g.stroke(); g.restore(); }
  g.restore();
  // a few sparkles around the nose = clear
  g.save(); g.fillStyle = '#FFFFFF'; for (let i = 0; i < 5; i++) { const ph = (u * 0.5 + i / 5) % 1, x = NX + 160 * cos(i * 2.2) * (0.6 + 0.4 * ph), y = NY - 40 + 90 * sin(i * 2.9) - 50 * ph, r = 14 * (1 - ph) * ss(u / 0.5); g.globalAlpha = 0.9 * (1 - ph); g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r * 0.3, y - r * 0.3); g.lineTo(x + r, y); g.lineTo(x + r * 0.3, y + r * 0.3); g.lineTo(x, y + r); g.lineTo(x - r * 0.3, y + r * 0.3); g.lineTo(x - r, y); g.lineTo(x - r * 0.3, y - r * 0.3); g.closePath(); g.fill(); } g.restore();
  vig(g, 0.35, 520, 1250); grain(g, u); }

// ---------- overlays (plate px, via X.tops) ----------
export function mistFx(g, x, y, r, k, t) {   // a small spray puff at (x, y) = the nostril; r = the head radius; k 0..1 (fades). Small + low so it stays off the eyes
  if (k <= 0) return; g.save(); g.lineWidth = 0.03 * r; g.strokeStyle = 'rgba(40,90,150,0.85)';
  for (let i = 0; i < 8; i++) { const a = -0.5 + (i - 3.5) * 0.5 + 0.08 * sin(t * 12 + i), ph = (t * 2.4 + i * 0.13) % 1, d = (0.12 + 0.32 * ph) * r, rr0 = (0.05 + 0.03 * rnd(i)) * r;
    g.globalAlpha = k * (1 - ph * 0.8); g.fillStyle = '#E8F7FF'; ell(g, x + cos(a) * d * 1.3, y + sin(a) * d * 0.8 + 0.1 * r * ph, rr0, rr0 * 0.85); g.fill(); g.stroke(); }
  g.restore(); }
export function breathFx(g, x, y, r, k, t) {   // soft air lines flowing in toward the nostrils (x, y)
  if (k <= 0) return; g.save(); g.lineCap = 'round';
  for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { const ph = ((t * 0.7 + i / 3) % 1), a = 1 - ph, x0 = x + s * r * (1.5 - 1.1 * ph), y0 = y + r * (1.1 - 0.8 * ph);
    g.globalAlpha = k * a * 0.9; g.strokeStyle = 'rgba(30,60,110,0.8)'; g.lineWidth = 0.1 * r; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 - s * 0.1 * r, y0 - 0.15 * r, x0 - s * 0.3 * r, y0 - 0.4 * r); g.stroke();
    g.strokeStyle = '#E4F6FF'; g.lineWidth = 0.05 * r; g.stroke(); }
  g.restore(); }
