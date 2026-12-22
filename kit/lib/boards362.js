// kit/lib/boards362.js (L100 12-21): s362 "What If You Played VR in Your Living Room" on the 3D clip people. Boards 1080x1920, u = s since the board started.
// Facts: v3\s362-played-vr\facts.md (VR ER visits rose; hands most often hurt).
//   driftBoard  straight down on the living room: rug, couch, coffee table, the TV on the top wall; his orange dot swings inside a dashed "play space",
//               then drifts out of it toward the TV, leaving a dotted trail; the TV edge glows red as he gets close (o.closeAt = s of "closer")
//   props: headsetBox (cm), towel (cm), headset (cm, worn: drawn at the head), tvBroken (plate px), kiddiePool (plate px), stitchesRing art
import { INK, ss, lerp, grain, vig, rad, lin } from './boards.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

export function driftBoard(g, u, o = {}) {
  const ca = o.closeAt ?? 1.4, D = o.dur ?? 3.8;
  g.fillStyle = '#B8743A'; g.fillRect(0, 0, 1080, 1920);   // wood floor
  g.strokeStyle = 'rgba(80,40,10,0.25)'; g.lineWidth = 4; for (let i = 0; i < 14; i++) { g.beginPath(); g.moveTo(i * 80, 0); g.lineTo(i * 80, 1920); g.stroke(); }
  g.fillStyle = '#5A2AA8'; g.fillRect(0, 0, 1080, 120);   // the top wall
  const kc = ss((u - ca) / (D - ca - 0.3)), hot = ss((kc - 0.6) / 0.4);
  // the TV on the top wall (seen from above: a thin dark slab) + its glow when he's close
  g.save(); if (hot > 0) { g.shadowColor = `rgba(255,60,40,${hot})`; g.shadowBlur = 60; } g.fillStyle = '#16161E'; rr(g, 300, 110, 480, 50, 10); g.fill(); g.restore();
  fitText(g, 'TV', 540, 220, 160, 80, { col: hot > 0.1 ? '#FF4A3A' : '#FFFFFF', stroke: [INK, 8] });
  g.fillStyle = '#E8823A'; rr(g, 120, 1540, 840, 260, 40); g.fill(); g.strokeStyle = INK; g.lineWidth = 10; g.stroke(); fitText(g, 'COUCH', 540, 1670, 300, 90, { col: '#FFF4E0', stroke: [INK, 8] });
  g.fillStyle = '#E8348A'; rr(g, 180, 560, 720, 820, 30); g.fill(); g.fillStyle = 'rgba(255,220,80,0.6)'; rr(g, 230, 610, 620, 720, 20); g.fill();   // rug
  g.fillStyle = '#5A3418'; rr(g, 820, 1100, 200, 300, 16); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();   // side table
  // the cleared play space (dashed square)
  g.save(); g.setLineDash([36, 24]); g.strokeStyle = '#7CF0FF'; g.lineWidth = 12; rr(g, 340, 860, 400, 400, 20); g.stroke(); g.restore();
  // his path: a little swinging inside the box, then the drift up toward the TV
  const P = (k) => [540 + 70 * sin(k * 18) * (1 - k * 0.6), lerp(1060, 300, k)];
  const k = kc; g.save(); g.fillStyle = 'rgba(255,255,255,0.75)'; for (let i = 0; i <= 40; i++) { const kk = i / 40 * k; if (kk > k) break; const [x, y] = P(kk); g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); } g.restore();
  const [x, y] = P(k), pul = 1 + 0.12 * sin(u * 10);
  g.fillStyle = rad(g, x, y, 0, 110, [[0, 'rgba(255,150,60,0.6)'], [1, 'rgba(255,150,60,0)']]); g.fillRect(x - 120, y - 120, 240, 240);
  g.fillStyle = '#FF8A2A'; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.arc(x, y, 46 * pul, 0, 7); g.fill(); g.stroke();
  fitText(g, 'HIM', x, y + 100, 160, 64, { col: '#FFFFFF', stroke: [INK, 8] });
  vig(g, 0.3, 560, 1300); grain(g, u);
}

export const headsetBox = (g) => { g.translate(-4, 9); g.scale(0.72, 0.72); g.lineWidth = 0.8; g.strokeStyle = INK; g.fillStyle = '#F4F6FA'; rr(g, -14, -20, 28, 18, 1.5); g.fill(); g.stroke();
  g.fillStyle = '#1A1E2A'; rr(g, -9, -15, 18, 8, 3); g.fill(); g.fillStyle = '#4AA8F0'; g.fillRect(-14, -5, 28, 2.4); g.fillStyle = '#1A1E2A'; g.font = '900 2.6px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('VR', 8, -17.2); };
export const towel = (g) => { g.lineWidth = 0.7; g.strokeStyle = INK; g.fillStyle = '#F2F2F6'; g.beginPath(); g.moveTo(-5, -4); g.quadraticCurveTo(0, -7, 5, -4); g.lineTo(6, 6); g.quadraticCurveTo(0, 9, -6, 6); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#C83A4A'; g.beginPath(); g.arc(1, 1, 2.4, 0, 7); g.fill(); };
// the worn headset, drawn over the face: cx, cy = head centre (px), r = head radius (px), f = 1 / -1 facing
export function headset(g, cx, cy, r, f = 1) { g.save(); g.translate(cx, cy); g.scale(f, 1); g.lineJoin = 'round'; g.lineWidth = max(3, r * 0.06); g.strokeStyle = INK;
  g.fillStyle = '#2A2E3A'; g.beginPath(); g.ellipse(0, -0.55 * r, 1.0 * r, 0.22 * r, 0, PI, 0); g.stroke();   // the strap over the head
  g.fillStyle = '#F4F6FA'; rr(g, -0.62 * r, -0.28 * r, 1.42 * r, 0.56 * r, 0.18 * r); g.fill(); g.stroke(); g.fillStyle = '#1A1E2A'; rr(g, -0.46 * r, -0.18 * r, 1.12 * r, 0.36 * r, 0.12 * r); g.fill();
  g.fillStyle = 'rgba(120,200,255,0.5)'; g.fillRect(-0.4 * r, -0.12 * r, 0.3 * r, 0.06 * r); g.restore(); }
// the cracked TV he carries (cm, held at the hands: a flat screen ~100 x 60 cm)
export const tvBroken = (g) => { g.translate(4, 14); g.scale(0.62, 0.62); g.lineWidth = 1.2; g.strokeStyle = INK; g.fillStyle = '#16161E'; rr(g, -50, -45, 100, 60, 2); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(220,230,255,0.85)'; g.lineWidth = 0.8; const c = [8, -18]; for (let i = 0; i < 9; i++) { const a = i * 0.7 + 0.3, L = 18 + (i * 13) % 30; g.beginPath(); g.moveTo(c[0], c[1]); g.lineTo(c[0] + cos(a) * L, c[1] + sin(a) * L * 0.8); g.stroke(); }
  g.beginPath(); g.arc(c[0], c[1], 6, 0, 7); g.stroke(); };
// a blue kiddie pool on the lawn (plate px: x, y = centre on the ground, w = width), water wobble
export function kiddiePool(g, x, y, w, u) { g.save(); g.translate(x, y); const h = w * 0.3; g.lineWidth = max(6, w * 0.014); g.strokeStyle = INK;
  g.fillStyle = 'rgba(0,0,0,0.22)'; g.beginPath(); g.ellipse(0, h * 0.62, w * 0.52, h * 0.22, 0, 0, 7); g.fill();
  g.fillStyle = '#2E7AE8'; g.beginPath(); g.ellipse(0, h * 0.35, w / 2, h * 0.38, 0, 0, PI); g.lineTo(-w / 2, 0); g.ellipse(0, 0, w / 2, h * 0.38, 0, PI, 0, false); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#7CD0FF'; g.beginPath(); g.ellipse(0, 0, w * 0.46, h * 0.32, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = max(3, w * 0.008); for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(0, 0, w * (0.15 + 0.1 * i) + 6 * sin(u * 3 + i), h * (0.1 + 0.07 * i), 0, 0, 7); g.stroke(); }
  g.restore(); }
// the front lip of the pool, drawn OVER his legs (same args)
export function kiddiePoolFront(g, x, y, w) { g.save(); g.translate(x, y); const h = w * 0.3; g.lineWidth = max(6, w * 0.014); g.strokeStyle = INK; g.fillStyle = '#2E7AE8';
  g.beginPath(); g.ellipse(0, 0, w / 2, h * 0.38, 0, 0, PI); g.lineTo(-w / 2, h * 0.35); g.ellipse(0, h * 0.35, w / 2, h * 0.38, 0, PI, 0, true); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#FFD23A'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(-w * 0.4 + i * w * 0.16, h * 0.35, w * 0.03, 0, 7); g.fill(); } g.restore(); }

// a moving box carried between both hands (cm, 0,0 = the front palm) + the bandaged hand with eight little stitches
export const movingBox = (g) => { g.translate(6, -4); g.lineWidth = 0.9; g.strokeStyle = INK; g.fillStyle = '#C8925A'; g.fillRect(-22, -30, 44, 34); g.strokeRect(-22, -30, 44, 34); g.fillStyle = '#A87440'; g.fillRect(-22, -30, 44, 7); g.strokeRect(-22, -30, 44, 7); g.fillStyle = '#E8D8B0'; g.fillRect(-3, -30, 6, 16); };
export const stitches = (g) => { g.save(); g.translate(0.5, -3.5); g.rotate(-0.15); g.lineWidth = 0.55; g.strokeStyle = INK; g.fillStyle = '#F6F6FA'; rr(g, -6.5, -4, 13, 8, 2.4); g.fill(); g.stroke(); g.strokeStyle = '#D8485A'; g.lineWidth = 0.5; g.beginPath(); g.moveTo(-5.2, 0); g.lineTo(5.2, 0); g.stroke(); g.strokeStyle = INK; g.lineWidth = 0.45; g.beginPath(); for (let i = 0; i < 8; i++) { const x = -4.6 + i * 1.31; g.moveTo(x, -1.6); g.lineTo(x, 1.6); } g.stroke(); g.restore(); };
