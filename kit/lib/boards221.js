// kit/lib/boards221.js (W2k, 2026-12-18): s221 "What If You Sneezed While Driving" boards + props. Every label through fitText. Numbers only from facts.md (60 mph = 88 ft/s, 1 second).
//   tickleBoard {}            his nose in a sunbeam from the windshield: light sparkles stream in, a zap runs up the nose, the nostrils flare + twitch
//   lidsBoard {shutAt}        his POV of the sunny road (a red pickup ahead): the eyelids SLAM shut (a dark band with lashes, never full black), a 1 SEC timer
//   feetBoard {}              top view of the 2-lane road: the cobalt sedan (a blindfold band on its windshield) rolls along an 88 FT ruler, 60 MPH tag
//   clipBoard {hitAt}         top view: the sedan drifts over the double yellow, clips the red pickup's back corner (sparks, CRUNCH!), starts to spin
//   standBoard {}             side view: the spinning sedan plows into the farm stand, pumpkins fly, crates burst
//   pumpkin / pickupRear / mistPuff   props drawn on plates (plate px)
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
export const SKIN221 = '#F3C9A4';

// ---------- props on plates ----------
export function pumpkin(g, x, y, r, i = 0, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); const c = ['#FF8A1F', '#F57A12', '#FF9A30'][i % 3];
  for (const k of [-0.55, 0.55, 0]) { g.fillStyle = lin(g, k * r, -r, k * r + 0.3 * r, r, [[0, shade(c, 0.25)], [1, shade(c, -0.25)]]); g.beginPath(); g.ellipse(k * r, 0, 0.62 * r, 0.82 * r, 0, 0, 7); g.fill(); g.lineWidth = 0.07 * r; g.strokeStyle = INK; g.stroke(); }
  g.fillStyle = '#4E8A2A'; rr(g, -0.1 * r, -1.05 * r, 0.2 * r, 0.32 * r, 0.06 * r); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(-0.25 * r, -0.4 * r, 0.12 * r, 0.25 * r, -0.3, 0, 7); g.fill(); g.restore(); }
// the back of a red pickup truck seen from behind (POV, on the road ahead): x, y = the bottom centre, s = width
export function pickupRear(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s / 400, s / 400); g.lineWidth = 7; g.strokeStyle = INK;
  g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.ellipse(0, 4, 230, 26, 0, 0, 7); g.fill();
  g.fillStyle = '#1E1E26'; rr(g, -190, -70, 70, 74, 14); g.fill(); rr(g, 120, -70, 70, 74, 14); g.fill();
  g.fillStyle = lin(g, 0, -330, 0, -40, [[0, '#E8443A'], [1, '#A8201C']]); rr(g, -200, -330, 400, 290, 26); g.fill(); g.stroke();         // body + tailgate
  g.fillStyle = '#8FCBFF'; rr(g, -150, -330, 300, 0.001, 4); g.fillStyle = '#C8302A'; rr(g, -150, -440, 300, 120, 24); g.fill(); g.stroke();   // the cab behind the bed
  g.fillStyle = lin(g, 0, -430, 0, -340, [[0, '#BFE6FF'], [1, '#6FA8D8']]); rr(g, -120, -425, 240, 78, 14); g.fill(); g.stroke();         // rear window
  g.fillStyle = '#D9D9E2'; rr(g, -210, -70, 420, 40, 12); g.fill(); g.stroke();                                                               // bumper
  for (const k of [-1, 1]) { g.fillStyle = '#FF2A2A'; rr(g, k * 180 - 18, -300, 36, 90, 8); g.fill(); g.stroke(); glow(g, k * 180, -255, 60, 'rgba(255,40,40,0.9)', 0.5); }
  g.fillStyle = '#F4F0D8'; rr(g, -50, -160, 100, 44, 6); g.fill(); g.lineWidth = 4; g.stroke(); g.restore(); }
// a spray of sneeze mist from (x, y) toward dir (+1 right / -1 left / 0 = toward the camera, sideways), k = 0..1 growth; r = head radius
export function mistPuff(g, x, y, dir, k, r, seed = 0) { if (k <= 0) return; g.save(); const n = 40;
  for (let i = 0; i < n; i++) { const a = (rnd(i + seed) - 0.5) * (dir ? 0.9 : 2.6) + (dir ? (dir > 0 ? 0 : PI) : PI / 2), d = r * (0.25 + 2.1 * k * (0.35 + 0.65 * rnd(i * 3 + seed))), s = r * (0.05 + 0.09 * rnd(i * 5 + seed)) * (1 - 0.3 * k);
    const px = x + cos(a) * d * (dir ? 1 : 1.2), py = y + sin(a) * d * (dir ? 0.6 : 0.35) + (dir ? 0 : 0.2 * r * k);
    g.fillStyle = `rgba(235,248,255,${0.85 * (1 - 0.6 * k)})`; g.beginPath(); g.arc(px, py, s, 0, 7); g.fill(); }
  g.globalAlpha = 0.6 * (1 - 0.7 * k); g.fillStyle = '#F4FBFF'; g.beginPath(); g.ellipse(x + (dir || 0) * 0.7 * r * k, y + (dir ? 0 : 0.25 * r * k), r * (0.3 + 0.8 * k), r * (0.2 + 0.4 * k), 0, 0, 7); g.fill(); g.restore(); }

// ---------- boards ----------
// tickle: his nose (profile, big) in a sunbeam through the windshield; sparkles stream up the nostril, a zap, the nose twitches
export function tickleBoard(g, u, o = {}) { const tw = sin(u * 30) * ss((u - 0.6) / 0.3), push = 1 + 0.05 * ss(u / 1.6);
  g.fillStyle = lin(g, 0, 0, 1080, 1920, [[0, '#FFD86A'], [0.5, '#FF9F45'], [1, '#E8506E']]); g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 960); g.scale(push, push); g.translate(-540, -960);
  for (let i = 0; i < 7; i++) { const y0 = -200 + i * 150; g.fillStyle = `rgba(255,255,230,${0.18 + 0.08 * sin(u * 3 + i)})`; g.beginPath(); g.moveTo(1080, y0); g.lineTo(1080, y0 + 70); g.lineTo(300, 980 + i * 8); g.lineTo(300, 940 + i * 8); g.closePath(); g.fill(); }
  // the face in profile (facing right): cheek, the big nose, the upper lip, a squinting eye
  g.fillStyle = lin(g, 0, 400, 0, 1700, [[0, shade(SKIN221, 0.1)], [1, shade(SKIN221, -0.12)]]); g.beginPath(); g.moveTo(-40, 300); g.lineTo(470, 300); g.quadraticCurveTo(520, 520, 560, 700);
  g.quadraticCurveTo(700 + 8 * tw, 980, 690 + 8 * tw, 1060); g.quadraticCurveTo(650, 1120, 560, 1110); g.quadraticCurveTo(560, 1190, 600, 1250); g.quadraticCurveTo(560, 1330, 520, 1400); g.lineTo(-40, 1700); g.closePath(); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  g.fillStyle = shade(SKIN221, -0.3); g.beginPath(); g.ellipse(600 + 6 * tw, 1075, 48 + 10 * abs(tw), 22, 0.2, 0, 7); g.fill();                                   // nostril (flares)
  g.lineWidth = 12; g.strokeStyle = INK; g.beginPath(); g.moveTo(330, 640); g.quadraticCurveTo(400, 610 - 10 * ss(u / 0.5), 460, 640); g.stroke();                    // squinting eye
  for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(340 + i * 28, 650); g.lineTo(330 + i * 30, 690); g.stroke(); }
  glow(g, 470, 640, 260, 'rgba(255,255,220,0.9)', 0.5);
  // sparkles stream into the nostril
  for (let i = 0; i < 16; i++) { const q = fr(u * 0.9 + i / 16), x = lerp(1000, 610, q), y = lerp(200 + 80 * (i % 6), 1070, q) + 30 * sin(i + u * 4), s = 14 + 10 * rnd(i);
    g.save(); g.translate(x, y); g.rotate(u * 3 + i); g.fillStyle = i % 2 ? '#FFFFFF' : '#FFF2A0'; g.beginPath(); for (let k = 0; k < 8; k++) { const R = k % 2 ? s * 0.35 : s; g.lineTo(cos(k * PI / 4) * R, sin(k * PI / 4) * R); } g.closePath(); g.fill(); g.restore(); }
  // the zap up the nose
  const z = ss((u - 0.45) / 0.3); if (z > 0) { g.save(); g.globalAlpha = 0.6 + 0.4 * (sin(u * 40) > 0 ? 1 : 0); g.strokeStyle = '#FFFFFF'; g.lineWidth = 14; g.beginPath(); const pts = [[600, 1060], [570, 960], [600, 880], [560, 790], [590, 700]];
    pts.forEach((p, i) => { const k = cl(z * 5 - i); if (k > 0) g.lineTo(p[0] + 10 * sin(u * 50 + i), p[1]); }); g.stroke(); glow(g, 590, 860, 200, 'rgba(255,255,255,0.9)', 0.5 * z); g.restore(); }
  g.restore(); vig(g, 0.3, 560, 1300); grain(g, u); }

// eyelids: his POV of the road, the lids slam shut, a 1 SEC timer
export function lidsBoard(g, u, o = {}) { const SA = o.shutAt ?? 0.55, k = ss((u - SA) / 0.12), wob = 0.03 * sin(u * 7) * k;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#4FB8FF'], [0.42, '#BDE8FF'], [0.47, '#69C46A'], [0.5, '#5A5C70'], [1, '#3A3C4E']]); g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = '#5A5C70'; g.beginPath(); g.moveTo(480, 900); g.lineTo(600, 900); g.lineTo(1200, 1920); g.lineTo(-120, 1920); g.closePath(); g.fill();
  for (let i = 0; i < 8; i++) { const q = fr(i / 8 + u * 1.6), y = lerp(910, 1920, q * q), w = lerp(4, 40, q * q), x = lerp(540, 520, q); g.fillStyle = '#F4F4F0'; g.fillRect(x - w / 2, y, w, lerp(10, 140, q * q)); }
  for (const s of [-1, 1]) { g.strokeStyle = '#FFD23A'; g.lineWidth = 6; g.beginPath(); g.moveTo(530 - s * 4, 900); g.lineTo(lerp(530, 380, 1) - s * 20, 1920); g.stroke(); }
  pickupRear(g, 600, 980, 120 + 30 * ss(u / 2));
  glow(g, 900, 300, 500, 'rgba(255,255,220,0.95)', 0.6);
  // the lids (never full black: the gap stays ~12 %)
  const gap = lerp(1, 0.12, k), tY = 960 - 960 * gap, bY = 960 + 960 * gap;
  for (const [y0, dir] of [[tY, -1], [bY, 1]]) { g.fillStyle = lin(g, 0, y0, 0, y0 + dir * 700, [[0, shade(SKIN221, -0.25)], [1, shade(SKIN221, -0.5)]]); g.beginPath(); g.moveTo(-40, y0 + dir * 2000);
    g.lineTo(-40, y0 + dir * 120); g.quadraticCurveTo(540, y0 - dir * 120 + dir * 60 * wob, 1120, y0 + dir * 120); g.lineTo(1120, y0 + dir * 2000); g.closePath(); g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke();
    if (dir < 0) for (let i = 0; i < 14; i++) { const x = 80 + i * 70, yy = y0 + 120 - 240 * (1 - (2 * (x - 540) / 1160) ** 2) * 0.5; g.lineWidth = 10; g.beginPath(); g.moveTo(x, yy - 4); g.lineTo(x + 10, yy + 40); g.stroke(); } }
  // the 1 SEC timer (top, on a white disc)
  const tk = ss((u - SA - 0.1) / 0.25); if (tk > 0) { g.save(); g.translate(540, 360); g.scale(tk, tk); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(0, 0, 170, 0, 7); g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
    const a = cl((u - SA) / 1.0) * 2 * PI; g.fillStyle = '#FF4A3A'; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 140, -PI / 2, -PI / 2 + a); g.closePath(); g.fill();
    fitText(g, '1 SEC', 0, 250, 340, 110, { col: '#FFFFFF', stroke: [INK, 12] }); g.restore(); }
  grain(g, u); }

// top view: the sedan rolls 88 ft with its eyes shut
function sedanTop(g, x, y, a, s, blind = 1) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.lineWidth = 8; g.strokeStyle = INK;
  g.fillStyle = 'rgba(0,0,0,0.3)'; rr(g, -98, -186, 210, 390, 60); g.fill();
  g.fillStyle = lin(g, -100, 0, 100, 0, [[0, '#1C3AC8'], [0.5, '#3A62FF'], [1, '#1C3AC8']]); rr(g, -105, -195, 210, 390, 60); g.fill(); g.stroke();
  g.fillStyle = '#9FD4FF'; rr(g, -80, -110, 160, 70, 16); g.fill(); g.stroke(); rr(g, -76, 90, 152, 50, 14); g.fill(); g.stroke();
  g.fillStyle = '#2A4AE0'; rr(g, -82, -30, 164, 110, 18); g.fill(); g.stroke();
  if (blind) { g.fillStyle = '#16161E'; rr(g, -92, -92, 184, 32, 8); g.fill(); }
  for (const k of [-1, 1]) { g.fillStyle = '#FFF6C8'; rr(g, k * 70 - 22, -200, 44, 18, 6); g.fill(); g.stroke(); glow(g, k * 70, -230, 90, 'rgba(255,250,200,0.9)', 0.6); } g.restore(); }
function pickupTop(g, x, y, a, s) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.lineWidth = 8; g.strokeStyle = INK;
  g.fillStyle = 'rgba(0,0,0,0.3)'; rr(g, -105, -226, 230, 470, 40); g.fill();
  g.fillStyle = '#D8342C'; rr(g, -115, -235, 230, 470, 40); g.fill(); g.stroke(); g.fillStyle = '#B5241E'; rr(g, -95, 10, 190, 200, 14); g.fill(); g.stroke();
  g.fillStyle = '#9FD4FF'; rr(g, -85, -150, 170, 60, 14); g.fill(); g.stroke(); g.fillStyle = '#E8443A'; rr(g, -90, -85, 180, 80, 16); g.fill(); g.stroke(); g.restore(); }
function road(g, u, sp = 0) { g.fillStyle = '#5DBE4E'; g.fillRect(0, 0, 1080, 1920); for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(40,120,40,0.35)'; g.beginPath(); g.arc(rnd(i) * 1080, fr(rnd(i + 3) + u * sp) * 1920, 20 + 30 * rnd(i + 5), 0, 7); g.fill(); }
  g.fillStyle = lin(g, 180, 0, 900, 0, [[0, '#4A4C5E'], [0.5, '#5A5C70'], [1, '#4A4C5E']]); g.fillRect(180, 0, 720, 1920); g.fillStyle = '#EDEDE6'; g.fillRect(180, 0, 14, 1920); g.fillRect(886, 0, 14, 1920);
  for (const x of [530, 550]) { g.fillStyle = '#FFD23A'; g.fillRect(x - 6, 0, 12, 1920); } }
export function feetBoard(g, u, o = {}) { const q = ss(u / (o.dur ?? 2.2)); road(g, u, 0.6);
  const y0 = 1700, y1 = 420, cy = lerp(y0, y1 + 40, q);
  // the 88 FT ruler along the right edge of the lane
  g.fillStyle = '#FFE14A'; rr(g, 920, y1, 90, y0 - y1, 16); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  for (let i = 0; i <= 8; i++) { const y = lerp(y0, y1, i / 8); g.beginPath(); g.moveTo(920, y); g.lineTo(i % 4 ? 960 : 990, y); g.stroke(); }
  g.fillStyle = 'rgba(255,74,58,0.55)'; rr(g, 930, cy, 70, y0 - cy, 10); g.fill();
  sedanTop(g, 720, cy + 200, 0, 1.0);
  // the dashed path behind it
  g.setLineDash([30, 26]); g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 12; g.beginPath(); g.moveTo(720, y0 + 200); g.lineTo(720, cy + 400); g.stroke(); g.setLineDash([]);
  g.save(); g.translate(330, 300); const k = ss((u - 0.1) / 0.3); g.scale(k, k); g.fillStyle = '#FFFFFF'; rr(g, -230, -90, 460, 180, 40); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); fitText(g, '60 MPH', 0, 0, 420, 140, { col: '#2E5BFF' }); g.restore();
  const k2 = ss((u - 0.9) / 0.3); if (k2 > 0) { g.save(); g.translate(330, 1520); g.scale(k2, k2); g.fillStyle = '#FF4A3A'; rr(g, -230, -100, 460, 200, 40); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); fitText(g, '88 FT', 0, 0, 420, 160, { col: '#FFFFFF', stroke: [INK, 10] }); g.restore(); }
  vig(g, 0.25, 600, 1300); grain(g, u); }
export function clipBoard(g, u, o = {}) { const HA = o.hitAt ?? 0.2, d = ss(u / HA), sp = u > HA ? ss((u - HA) / 1.1) : 0, sh = u > HA ? 16 * sin((u - HA) * 60) * max(0, 1 - (u - HA) / 0.4) : 0; road(g, u, 0.3);
  g.save(); g.translate(sh, 0);
  pickupTop(g, 400 + 60 * sp, 820 - 120 * sp, -0.15 * sp, 1.05);
  sedanTop(g, lerp(700, 560, d) + 120 * sp, lerp(1300, 1080, d) + 80 * sp, lerp(-0.25, -0.35, d) + 2.6 * sp, 1.0, 0);
  // skid marks as it spins
  if (sp > 0) { g.strokeStyle = 'rgba(20,20,26,0.6)'; g.lineWidth = 18; g.beginPath(); for (let i = 0; i <= 12; i++) { const s2 = sp * i / 12; g.lineTo(560 + 120 * s2 + 60 * sin(s2 * 6), 1080 + 80 * s2 + 60 * cos(s2 * 6)); } g.stroke(); }
  g.restore();
  const bk = ss((u - HA) / 0.1); if (bk > 0) { for (let i = 0; i < 18; i++) { const a = i * 0.35 + 0.3, r = 60 + 260 * fr((u - HA) * 2 + rnd(i)); g.fillStyle = i % 2 ? '#FFE14A' : '#FF8A1F'; g.beginPath(); g.arc(520 + cos(a) * r, 960 + sin(a) * r * 0.7, 10, 0, 7); g.fill(); }
    g.save(); g.translate(560, 560); g.scale(bk, bk); g.rotate(-0.08); g.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * PI, R = i % 2 ? 170 : 290; g.lineTo(cos(a) * R * 1.2, sin(a) * R * 0.75); } g.closePath();
    g.fillStyle = '#FFE14A'; g.fill(); g.lineWidth = 12; g.strokeStyle = '#E8343A'; g.stroke(); fitText(g, 'CRUNCH!', 0, 6, 460, 140, { col: '#E8343A', stroke: [INK, 12] }); g.restore(); }
  vig(g, 0.25, 600, 1300); grain(g, u); }
// side view: the spinning sedan plows into the pumpkin stand
export function standBoard(g, u, o = {}) { const HA = o.hitAt ?? 0.25, k = ss(u / HA), q = u > HA ? (u - HA) : 0, sh = u > HA ? 14 * sin(q * 60) * max(0, 1 - q / 0.4) : 0, push = 1 + 0.06 * ss(u / 1.2);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#5AB8FF'], [0.5, '#CBEBFF'], [0.55, '#7AC85A'], [1, '#4E9A3A']]); g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 1000); g.scale(push, push); g.translate(-540 + sh, -1000);
  g.fillStyle = '#B5652A'; g.fillRect(-200, 1270, 1500, 40);
  // the stand: a wooden counter + roof, crates of pumpkins
  g.lineWidth = 9; g.strokeStyle = INK; g.fillStyle = '#C8783A'; g.fillRect(560, 820, 30, 460); g.strokeRect(560, 820, 30, 460); g.fillRect(1000, 820, 30, 460); g.strokeRect(1000, 820, 30, 460);
  g.fillStyle = '#E8443A'; g.beginPath(); g.moveTo(520, 840); g.lineTo(1080, 840); g.lineTo(1040, 740); g.lineTo(560, 740); g.closePath(); g.fill(); g.stroke();
  for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? '#FFFFFF' : '#E8443A'; g.fillRect(560 + i * 96, 742, 96, 96); } g.strokeRect(560, 742, 480, 96);
  g.fillStyle = '#A85E2A'; g.fillRect(560, 1110, 470, 170); g.strokeRect(560, 1110, 470, 170);
  for (let i = 0; i < 9; i++) { const sx = 610 + (i % 5) * 92, sy = 1080 - floorI(i / 5) * 80, fly = q > 0 ? 1 : 0, vx = (rnd(i) - 0.3) * 1400, vy = -900 - 700 * rnd(i + 4);
    pumpkin(g, sx + vx * q * fly, sy + vy * q * fly + 2200 * q * q * fly, 42, i, q * 8 * (rnd(i) - 0.5)); }
  // the sedan, side view, spinning in from the left
  const cx = lerp(-300, 520, k), rot = (1 - k) * 2.4 + 0.15 * sin(q * 20) * max(0, 1 - q / 0.5);
  g.save(); g.translate(cx, 1180); g.rotate(-0.05); g.scale(cos(rot) * 0.9 + 0.1, 1);
  g.fillStyle = lin(g, 0, -180, 0, 40, [[0, '#4A70FF'], [1, '#1C3AC8']]); rr(g, -330, -120, 660, 150, 50); g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#2A4AE0'; g.beginPath(); g.moveTo(-200, -120); g.lineTo(-120, -230); g.lineTo(150, -230); g.lineTo(240, -120); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#9FD4FF'; g.beginPath(); g.moveTo(-170, -125); g.lineTo(-105, -212); g.lineTo(10, -212); g.lineTo(10, -125); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(30, -125); g.lineTo(30, -212); g.lineTo(140, -212); g.lineTo(215, -125); g.closePath(); g.fill(); g.stroke();
  for (const x of [-200, 200]) { g.fillStyle = '#1E1E26'; g.beginPath(); g.arc(x, 30, 72, 0, 7); g.fill(); g.fillStyle = '#C8C8D4'; g.beginPath(); g.arc(x, 30, 30, 0, 7); g.fill(); }
  g.fillStyle = '#FFF6C8'; rr(g, 300, -90, 34, 40, 8); g.fill(); g.restore();
  if (q > 0) { const bk = ss(q / 0.1); g.save(); g.translate(760, 560); g.scale(bk, bk); g.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * PI, R = i % 2 ? 160 : 270; g.lineTo(cos(a) * R * 1.2, sin(a) * R * 0.75); } g.closePath();
    g.fillStyle = '#FFE14A'; g.fill(); g.lineWidth = 12; g.strokeStyle = '#E8343A'; g.stroke(); fitText(g, 'SMASH!', 0, 6, 420, 130, { col: '#E8343A', stroke: [INK, 12] }); g.restore(); }
  g.restore(); vig(g, 0.25, 600, 1300); grain(g, u); }
const floorI = (x) => Math.floor(x);
