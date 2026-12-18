// kit/lib/boards256.js (W3d 12-18): s256 "What If You Ignored a Sore Throat" boards + plate props. Boards 1080x1920, u = s since the board started.
// Facts (v3\s256-ignored-sore-throat\facts.md): a throat infection can spread into the big neck vein (internal jugular) and form an infected clot;
// the lungs are where it most often spreads; antibiotics for three to six weeks through an IV. No body numbers on screen. Cartoon germs, no gore.
//   neckBoard  a side cutaway of the neck: the throat tube + a big blue vein; green germ blobs creep from the throat into the vein and pile into a dark clot (o.clotAt)
//   lungBoard  a chest scan on a lightbox in a dim reading room: ribs + both lungs; a scan bar sweeps down, cloudy white spots bloom in both lungs (o.spotsAt), a red ring
//   ivBoard    close-up: the IV bag (ANTIBIOTIC label) drips into the chamber, the tube curves down to his taped forearm on the white blanket
// Plate-px props: ivBag, tube, keys, tissues, ojGlass, calendar, ahem, swell (a skin-coloured neck bump + red flush), pant (breath puffs)
import { INK, cl, ss, lerp, fr } from './boards.js';
import { fitText, glow } from './short.js';
const { sin, cos, max, min, PI, abs } = Math;
const bg = (g, c0, c1) => { const G = g.createRadialGradient(540, 900, 80, 540, 960, 1250); G.addColorStop(0, c0); G.addColorStop(1, c1); g.fillStyle = G; g.fillRect(0, 0, 1080, 1920); };
const rnd = (i) => fr(sin(i * 12.9898) * 43758.5453);

// a cartoon germ: a lime blob with little bumps and two dot eyes (light, never gross)
function germ(g, x, y, R, u, i) { g.save(); g.translate(x, y); g.rotate(0.3 * sin(u * 3 + i)); g.fillStyle = INK; g.beginPath(); for (let k = 0; k <= 16; k++) { const a = k / 16 * 2 * PI, rr = R * (1.12 + 0.12 * sin(a * 5 + u * 4 + i)); g.lineTo(rr * cos(a), rr * sin(a)); } g.fill();
  g.fillStyle = '#8EE04A'; g.beginPath(); for (let k = 0; k <= 16; k++) { const a = k / 16 * 2 * PI, rr = R * (1.0 + 0.12 * sin(a * 5 + u * 4 + i)); g.lineTo(rr * cos(a), rr * sin(a)); } g.fill();
  g.fillStyle = '#C8F57A'; g.beginPath(); g.ellipse(-0.3 * R, -0.35 * R, 0.35 * R, 0.22 * R, -0.5, 0, 7); g.fill();
  g.fillStyle = INK; g.beginPath(); g.arc(-0.25 * R, -0.05 * R, 0.13 * R, 0, 7); g.arc(0.25 * R, -0.05 * R, 0.13 * R, 0, 7); g.fill(); g.restore(); }

// ---------- boards ----------
export function neckBoard(g, u, o = {}) { bg(g, '#FFC7A8', '#D2604A'); const ca = o.clotAt ?? 2.1;
  // the neck in profile: skin, the jaw + chin at the top left, the collar at the bottom
  g.save(); g.fillStyle = '#E9A57E'; g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(160, 0); g.lineTo(980, 0); g.lineTo(980, 1920); g.lineTo(240, 1920); g.bezierCurveTo(260, 1500, 330, 1050, 250, 700); g.bezierCurveTo(200, 520, 120, 420, 60, 380); g.lineTo(60, 0); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#4A7FD8'; g.fillRect(0, 1780, 1080, 140); g.restore();   // the shirt collar
  // the throat (airway) tube: pink, ringed
  g.save(); g.fillStyle = '#F08A8A'; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.roundRect(330, 300, 170, 1500, 80); g.fill(); g.stroke(); g.strokeStyle = 'rgba(150,40,50,0.55)'; g.lineWidth = 10;
  for (let i = 0; i < 12; i++) { const y = 420 + i * 115; g.beginPath(); g.moveTo(345, y); g.quadraticCurveTo(415, y + 26, 485, y); g.stroke(); } g.restore();
  // the sore spot at the top of the throat (red, throbbing)
  glow(g, 415, 380, 160 + 20 * sin(u * 8), 'rgba(255,40,40,0.95)', 0.55);
  // the big vein: blue, flowing down beside the throat
  const VX = 720; g.save(); g.fillStyle = INK; g.beginPath(); g.roundRect(VX - 115, 160, 230, 1700, 110); g.fill(); g.fillStyle = '#3F6FE0'; g.beginPath(); g.roundRect(VX - 98, 175, 196, 1670, 98); g.fill();
  g.fillStyle = 'rgba(160,200,255,0.6)'; g.beginPath(); g.roundRect(VX - 70, 200, 40, 1600, 20); g.fill(); g.globalAlpha = 0.5; g.fillStyle = '#9CC3FF';
  for (let i = 0; i < 9; i++) { const y = 200 + fr(u * 0.45 + i / 9) * 1600; g.beginPath(); g.ellipse(VX + 20 * sin(i * 2), y, 22, 12, 0, 0, 7); g.fill(); } g.restore();   // blood cells flowing down
  // the clot: dark red, grows on clotAt in the vein (at y 980)
  const kc = ss((u - ca + 0.35) / 0.4), C = [VX, 1000]; if (kc > 0) { g.save(); g.fillStyle = INK; g.beginPath(); g.ellipse(C[0], C[1], 104 * kc, 180 * kc, 0, 0, 7); g.fill(); g.fillStyle = '#8E1B2C'; g.beginPath(); for (let k = 0; k <= 20; k++) { const a = k / 20 * 2 * PI, rr = 1 + 0.08 * sin(a * 6); g.lineTo(C[0] + 92 * kc * rr * cos(a), C[1] + 168 * kc * rr * sin(a)); } g.fill();
    g.fillStyle = 'rgba(255,120,130,0.5)'; g.beginPath(); g.ellipse(C[0] - 30, C[1] - 60, 26 * kc, 50 * kc, 0, 0, 7); g.fill(); g.restore();
    const kr = ss((u - ca) / 0.25); if (kr > 0) { g.save(); g.globalAlpha = kr; g.strokeStyle = INK; g.lineWidth = 26; const R = 230 + 12 * sin(u * 10); g.beginPath(); g.ellipse(C[0], C[1], R * 0.75, R, 0, 0, 7); g.stroke(); g.strokeStyle = '#FF3B3B'; g.lineWidth = 15; g.stroke(); g.restore(); } }
  g.save(); for (const [tx, x, y, w0] of [['THROAT', 415, 1290, 230], ['BIG VEIN', 720, 1290, 250]]) { g.fillStyle = INK; g.beginPath(); g.roundRect(x - w0 / 2 - 8, y - 44, w0 + 16, 88, 18); g.fill(); g.fillStyle = '#FFFFFF'; fitText(g, tx, x, y, w0, 64); } g.restore();
  // the germs: start in the sore spot, cross the neck to the vein, then ride down and stick in the clot
  for (let i = 0; i < 7; i++) { const s = cl((u - 0.15 * i) / 1.3), sx = 415 + 60 * sin(i * 1.7), sy = 380 + 50 * cos(i * 2.3), ex = VX + 50 * sin(i * 2.1), ey = 1000 + 120 * sin(i * 1.3);
    const mx = lerp(sx, VX, ss(cl(s / 0.55))), my = lerp(sy, 520 + 40 * i, ss(cl(s / 0.55))), q = ss(cl((s - 0.55) / 0.45)), x = lerp(mx, ex, q), y = lerp(my, ey, q);
    germ(g, x + 6 * sin(u * 5 + i), y, 46 - 2 * i, u, i); } }

export function lungBoard(g, u, o = {}) { const sa = o.spotsAt ?? 1.5; bg(g, '#2A3A6A', '#070A18');
  // the lightbox on the wall: a glowing white panel with a chrome frame, a desk edge below
  g.save(); g.fillStyle = '#B8C2D8'; g.beginPath(); g.roundRect(70, 230, 940, 1280, 30); g.fill(); g.fillStyle = INK; g.beginPath(); g.roundRect(100, 260, 880, 1220, 18); g.fill(); g.restore();
  glow(g, 540, 870, 700, 'rgba(160,210,255,0.6)', 0.25);
  g.save(); g.beginPath(); g.roundRect(110, 270, 860, 1200, 14); g.clip(); g.fillStyle = '#0B1630'; g.fillRect(110, 270, 860, 1200);
  const line = (w, c, a) => { g.strokeStyle = c; g.lineWidth = w; g.globalAlpha = a; }; g.lineCap = 'round';
  // both lungs (soft grey shapes), the spine + ribs, the heart shadow
  const brz = 1 + 0.04 * sin(u * 5); g.translate(540, 860); g.scale(brz, brz); g.translate(-540, -860); for (const s of [-1, 1]) { g.globalAlpha = 0.55; g.fillStyle = '#5E7398'; g.beginPath(); g.moveTo(540 + s * 50, 420); g.bezierCurveTo(540 + s * 330, 400, 540 + s * 380, 900, 540 + s * 330, 1300); g.bezierCurveTo(540 + s * 220, 1340, 540 + s * 90, 1300, 540 + s * 60, 1200); g.closePath(); g.fill(); }
  g.globalAlpha = 0.5; g.fillStyle = '#C9D6EE'; g.beginPath(); g.ellipse(590, 1080, 120, 150, -0.3, 0, 7); g.fill();
  line(34, '#DCEBFF', 0.8); g.beginPath(); g.moveTo(540, 300); g.lineTo(540, 1460); g.stroke();
  for (let i = 0; i < 8; i++) { const y = 440 + i * 112, wd = 260 + 22 * min(i, 4); line(18, '#DCEBFF', 0.7); g.beginPath(); g.ellipse(540, y, wd, 100, 0, PI * 0.1, PI * 0.9); g.stroke(); }
  // the spots: white cloudy patches bloom in both lungs on spotsAt
  const ks = ss((u - sa) / 0.5); if (ks > 0) { const SP = [[-200, 620, 70], [-250, 900, 90], [-170, 1150, 60], [210, 700, 80], [240, 980, 70], [180, 1180, 60]];
    SP.forEach(([dx, y, r], i) => { const k = ss((u - sa - 0.08 * i) / 0.4) * (0.85 + 0.15 * sin(u * 7 + i)); g.globalAlpha = 0.85 * k; const G = g.createRadialGradient(540 + dx, y, 4, 540 + dx, y, r * (0.6 + 0.5 * k)); G.addColorStop(0, 'rgba(255,255,255,1)'); G.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = G; g.beginPath(); g.arc(540 + dx, y, r * (0.6 + 0.5 * k), 0, 7); g.fill(); }); }
  // the scan bar
  const Y = lerp(280, 1460, fr(u / 1.2)); g.globalAlpha = 0.9; g.fillStyle = '#7FE3FF'; g.fillRect(110, Y - 6, 860, 12); g.globalAlpha = 0.22; g.fillRect(110, Y - 46, 860, 40); g.restore();
  // red rings on both lungs after the spots
  const kr = ss((u - sa - 0.4) / 0.25); if (kr > 0) for (const s of [-1, 1]) { g.save(); g.globalAlpha = kr; g.strokeStyle = INK; g.lineWidth = 22; const R = 190 + 10 * sin(u * 10 + s); g.beginPath(); g.ellipse(540 + s * 215, 900, R * 0.8, R * 1.35, 0, 0, 7); g.stroke(); g.strokeStyle = '#FF3B3B'; g.lineWidth = 13; g.stroke(); g.restore(); }
  // the desk edge + a mouse, the room's blue glow
  g.save(); g.fillStyle = '#3A2A4A'; g.fillRect(0, 1620, 1080, 300); g.fillStyle = '#5A4470'; g.fillRect(0, 1610, 1080, 26); g.fillStyle = '#DDE3F0'; g.beginPath(); g.ellipse(820, 1700, 50, 34, 0.2, 0, 7); g.fill(); g.restore(); }

export function ivBoard(g, u, o = {}) { bg(g, '#BFE8F0', '#3E8FB0');
  // the white blanket at the bottom, his forearm across it (the hero's skin), white tape, the tube end
  const sk = o.skin || '#B97C55'; g.save(); g.fillStyle = '#F4F4F8'; g.beginPath(); g.moveTo(0, 1320); g.bezierCurveTo(300, 1280, 700, 1360, 1080, 1300); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.fill(); g.strokeStyle = 'rgba(140,150,180,0.5)'; g.lineWidth = 10;
  for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(80 + 250 * i, 1420); g.quadraticCurveTo(180 + 250 * i, 1520, 120 + 250 * i, 1700); g.stroke(); } g.restore();
  const br = 0.5 + 0.5 * sin(u * 2.2); g.save(); g.translate(0, 4 * br); g.fillStyle = '#8A62D0'; g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.roundRect(-60, 1430, 420, 230, 60); g.fill(); g.stroke();   // the sleeve
  g.fillStyle = sk; g.beginPath(); g.moveTo(340, 1450); g.lineTo(860, 1480); g.quadraticCurveTo(930, 1530, 880, 1600); g.lineTo(340, 1640); g.closePath(); g.fill(); g.stroke();   // the forearm
  g.beginPath(); g.ellipse(930, 1545, 95, 80, 0.1, 0, 7); g.fill(); g.stroke();   // a plain closed hand
  g.fillStyle = '#FFFFFF'; g.strokeStyle = 'rgba(30,20,30,0.5)'; g.lineWidth = 6; g.beginPath(); g.roundRect(560, 1470, 190, 130, 14); g.fill(); g.stroke(); g.restore();   // the tape
  // the IV bag at the top, swaying a little; the drip chamber; the tube curves down to the tape
  const sw = 0.03 * sin(u * 1.6); g.save(); g.translate(540, 120); g.rotate(sw); g.strokeStyle = '#B0B8C8'; g.lineWidth = 18; g.beginPath(); g.moveTo(0, -140); g.lineTo(0, 30); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.85)'; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.roundRect(-210, 30, 420, 520, 70); g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,236,150,0.85)'; g.beginPath(); g.roundRect(-190, 170, 380, 360, 50); g.fill();   // the medicine inside
  g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(-160, 230, 320, 120, 16); g.fill(); g.stroke(); fitText(g, 'ANTIBIOTIC', 0, 290, 290, 90, { col: '#2A7A5A' });
  g.fillStyle = 'rgba(255,255,255,0.9)'; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.roundRect(-55, 600, 110, 200, 30); g.fill(); g.stroke();   // drip chamber
  g.fillStyle = 'rgba(255,236,150,0.95)'; g.fillRect(-45, 730, 90, 60); g.restore();
  const dr = fr(u * 1.6), dy = 120 + 600 + dr * 70; g.save(); g.fillStyle = '#FFD84A'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.ellipse(540, dy, 14, 20, 0, 0, 7); g.fill(); g.stroke(); g.restore();   // a falling drop
  g.save(); g.lineCap = 'round'; for (const [w, c] of [[34, INK], [22, '#F2F6FF']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(540, 920); g.bezierCurveTo(540, 1150, 380, 1200, 520, 1360); g.quadraticCurveTo(600, 1450, 640, 1520); g.stroke(); }
  g.strokeStyle = 'rgba(255,216,74,0.9)'; g.lineWidth = 10; g.setLineDash([26, 30]); g.lineDashOffset = -u * 160; g.beginPath(); g.moveTo(540, 920); g.bezierCurveTo(540, 1150, 380, 1200, 520, 1360); g.quadraticCurveTo(600, 1450, 640, 1520); g.stroke(); g.restore(); }

// ---------- plate-px props (s = a size in px; drawn by the spec at live joints) ----------
export function ivBag(g, x, y, s, t = 0) { g.save(); g.translate(x, y); g.rotate(0.05 * sin(t * 2)); g.fillStyle = 'rgba(255,255,255,0.9)'; g.strokeStyle = INK; g.lineWidth = 0.05 * s; g.beginPath(); g.roundRect(-0.35 * s, -1.0 * s, 0.7 * s, 0.95 * s, 0.14 * s); g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,226,120,0.9)'; g.beginPath(); g.roundRect(-0.3 * s, -0.6 * s, 0.6 * s, 0.5 * s, 0.1 * s); g.fill(); g.fillStyle = '#FFFFFF'; g.fillRect(-0.22 * s, -0.5 * s, 0.44 * s, 0.16 * s); g.restore(); }
export function tube(g, pts, s) { g.save(); g.lineCap = 'round'; for (const [w, c] of [[0.07 * s, INK], [0.045 * s, '#F2F6FF']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); g.bezierCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1], pts[3][0], pts[3][1]); g.stroke(); } g.restore(); }
export function keys(g, x, y, s, t = 0) { g.save(); g.translate(x, y); g.rotate(0.25 * sin(t * 14)); g.strokeStyle = INK; g.lineWidth = 0.08 * s; g.fillStyle = '#F2C230'; g.beginPath(); g.arc(0, 0, 0.22 * s, 0, 7); g.stroke();
  for (const [a, c] of [[0.5, '#D9DEE8'], [1.1, '#F2C230'], [1.8, '#D9DEE8']]) { g.save(); g.rotate(a); g.fillStyle = c; g.beginPath(); g.roundRect(-0.13 * s, 0.15 * s, 0.26 * s, 0.75 * s, 0.06 * s); g.fill(); g.stroke(); g.restore(); }
  g.fillStyle = '#2A2E3A'; g.beginPath(); g.roundRect(-0.3 * s, -0.75 * s, 0.6 * s, 0.5 * s, 0.15 * s); g.fill(); g.stroke(); g.fillStyle = '#FF4A4A'; g.beginPath(); g.arc(0, -0.5 * s, 0.09 * s, 0, 7); g.fill(); g.restore(); }   // the car fob on top
export function tissues(g, x, y, s) { g.save(); g.translate(x, y); g.fillStyle = '#4AB8E8'; g.strokeStyle = INK; g.lineWidth = 0.05 * s; g.beginPath(); g.roundRect(-0.6 * s, -0.5 * s, 1.2 * s, 0.5 * s, 0.06 * s); g.fill(); g.stroke();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(-0.2 * s, -0.5 * s); g.quadraticCurveTo(0, -1.0 * s, 0.25 * s, -0.5 * s); g.fill(); g.stroke();
  for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(-0.9 * s + 0.35 * i * s, -0.05 * s, 0.2 * s, 0, 7); g.fill(); g.stroke(); } g.restore(); }   // crumpled ones beside the box
export function ojGlass(g, x, y, s, lv = 1) { g.save(); g.translate(x, y); g.fillStyle = 'rgba(255,255,255,0.75)'; g.strokeStyle = INK; g.lineWidth = 0.06 * s; g.beginPath(); g.moveTo(-0.32 * s, -0.9 * s); g.lineTo(0.32 * s, -0.9 * s); g.lineTo(0.26 * s, 0.1 * s); g.lineTo(-0.26 * s, 0.1 * s); g.closePath(); g.fill();
  const top = lerp(0.05, -0.8, lv) * s; g.fillStyle = '#FFA21A'; g.beginPath(); g.moveTo(-0.3 * s - 0.02 * top, top); g.lineTo(0.3 * s + 0.02 * top, top); g.lineTo(0.26 * s, 0.1 * s); g.lineTo(-0.26 * s, 0.1 * s); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(-0.32 * s, -0.9 * s); g.lineTo(0.32 * s, -0.9 * s); g.lineTo(0.26 * s, 0.1 * s); g.lineTo(-0.26 * s, 0.1 * s); g.closePath(); g.stroke(); g.restore(); }
export function calendar(g, x, y, s, n, flip = 0) { g.save(); g.translate(x, y); g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 0.05 * s; g.beginPath(); g.roundRect(-0.6 * s, -0.7 * s, 1.2 * s, 1.4 * s, 0.08 * s); g.fill(); g.stroke();
  g.fillStyle = '#E8443A'; g.fillRect(-0.6 * s, -0.7 * s, 1.2 * s, 0.4 * s); g.fillStyle = '#FFFFFF'; fitText(g, 'WEEK', 0, -0.5 * s, 1.0 * s, 0.3 * s); fitText(g, String(n), 0, 0.2 * s, 0.9 * s, 0.85 * s, { col: INK });
  if (flip > 0 && flip < 1) { g.save(); g.fillStyle = '#F6F2EA'; g.beginPath(); g.moveTo(-0.6 * s, -0.3 * s); g.lineTo(0.6 * s, -0.3 * s); g.lineTo(0.6 * s, lerp(0.7, -0.3, flip) * s); g.lineTo(-0.6 * s, lerp(0.7, -0.3, flip) * s); g.closePath(); g.fill(); g.stroke(); g.restore(); } g.restore(); }
export function ahem(g, x, y, s, k) { if (k <= 0) return; g.save(); g.globalAlpha = k; g.strokeStyle = INK; g.lineWidth = 0.08 * s; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const a = -0.6 + 0.6 * i, r0 = (0.5 + 0.25 * k) * s; g.beginPath(); g.moveTo(x + r0 * cos(a), y + r0 * sin(a)); g.lineTo(x + (r0 + 0.35 * s) * cos(a), y + (r0 + 0.35 * s) * sin(a)); g.stroke(); } g.restore(); }
export function swell(g, x, y, r, k, sk, f = 1, t = 0) { if (k <= 0) return; const pu = 1 + 0.04 * sin(t * 7); g.save(); const gr = g.createRadialGradient(x - 0.1 * r * f, y - 0.1 * r, 0.05 * r, x, y, 0.5 * r * k * pu); gr.addColorStop(0, sk); gr.addColorStop(0.75, sk); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, 0.42 * r * k * pu, 0.46 * r * k * pu, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(40,20,10,0.55)'; g.lineWidth = 0.04 * r; g.beginPath(); g.ellipse(x + 0.05 * r * f, y + 0.04 * r, 0.4 * r * k * pu, 0.44 * r * k * pu, 0, -0.2 * PI, 0.75 * PI); g.stroke();
  glow(g, x, y, 0.5 * r * k, 'rgba(255,60,50,0.9)', 0.3 * k); g.restore(); }
export function pant(g, x, y, s, t, f = 1) { g.save(); for (let i = 0; i < 2; i++) { const q = fr(t * 2.6 + i / 2); g.globalAlpha = 0.6 * sin(q * PI); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(x + f * (0.2 + 0.7 * q) * s, y + 0.1 * s * q, (0.12 + 0.2 * q) * s, 0, 7); g.fill(); } g.restore(); }
