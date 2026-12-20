// kit/lib/boards316.js (W7j 12-20): s316 "What If You Crossed Your Legs Too Long" boards + the crossed-leg overlay for seated people.
// Boards are 1080x1920, u = seconds since the board started. Cartoon level: no gore, NO faces on objects. Soft motion only (no flashing).
// Facts (v3\s316-crossed-his-legs\facts.md): sitting with one knee crossed over the other can press the common peroneal nerve (outside of the knee, behind the
//   fibula head) against the bone; that nerve lifts the front of the foot, so the foot slaps/drags (foot drop) until the pressure stops; it usually recovers in weeks.
//   legsDesk: his crossed legs under a school desk | nerveBoard: the pinched nerve + the foot going dark | crossLeg(): overlay of the top leg drawn on a seated rig person.
import { INK, cl, ss, lerp, grain, vig, rad } from './boards.js';
const { sin, cos, max, min, PI, hypot, atan2 } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const ell = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); };
// a thick ink-outlined limb through the points
function limb(g, pts, col, w, hi = true) {
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  g.strokeStyle = INK; g.lineWidth = w + 0.16 * w; g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke();
  g.strokeStyle = col; g.lineWidth = w; g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke();
  if (hi) { g.strokeStyle = 'rgba(255,255,255,0.16)'; g.lineWidth = w * 0.22; g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1] - w * 0.26) : g.moveTo(p[0], p[1] - w * 0.26))); g.stroke(); }
  g.restore(); }
function shoe(g, x, y, k, d = 1, col = '#F4F4EE', sole = '#C3C9D0', rot = 0) {   // k = px per rig unit; d = facing (+1 right); the ankle at (x, y)
  g.save(); g.translate(x, y); g.rotate(rot * d); g.scale(d * k, k); g.lineJoin = 'round'; g.lineWidth = 1.1; g.strokeStyle = INK;
  rr(g, -8, -6, 25, 9.5, 4.7); g.fillStyle = col; g.fill(); g.stroke(); rr(g, -8, 1.5, 25, 3, 1.5); g.fillStyle = sole; g.fill(); g.restore(); }

// ---------- OVERLAY: the top leg of a crossed pair on a seated rig person (the rig's far leg is tucked behind the near one by the act) ----------
// H, K, A = hip, near knee, near ankle (px, from X.jointAt); f = facing; k = p.sc; k a = the cast entry (pants, shoe, sole, wide)
export function crossLeg(g, H, K, A, f, k, C, a = 1, sag = 0) {
  if (a <= 0) return;
  const wd = (C.wide || 1), w = 12.5 * wd * k * 1.04, lift = 0.92 * w, ln = 50.1 * k;
  const th = [H[0] + f * 3 * k, H[1] - lift], kn = [K[0] + f * 3 * k, K[1] - lift - 2 * k];
  const ang = 0.62 - 0.1 * sag, an = [kn[0] + f * sin(ang) * ln * 0.98, kn[1] + cos(ang) * ln * 0.98];
  g.save(); g.globalAlpha = a;
  limb(g, [th, kn], C.pants, w, true); limb(g, [kn, an], C.pants, w, true);
  shoe(g, an[0], an[1], k, f, C.shoe || '#F4F4EE', C.sole || '#C3C9D0', -0.25 - 0.9 * sag);
  g.restore(); }

// ---------- board 1: his crossed legs under a school desk (side view) ----------
export function legsDesk(g, u, o = {}) {
  const pants = o.pants || '#2F3A5A', shoeC = o.shoe || '#F4F4EE';
  g.fillStyle = rad(g, 540, 800, 60, 1350, [[0, '#3FB6A8'], [1, '#1B5E7A']]); g.fillRect(0, 0, 1080, 1920);
  // floor
  g.fillStyle = '#C79A62'; g.fillRect(0, 1500, 1080, 420); g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(0, 1500, 1080, 14);
  for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(80,40,10,0.12)'; g.fillRect(i * 190 - 40, 1514, 4, 410); }
  // the desk: a slab on two metal legs
  g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = INK;
  rr(g, 120, 470, 860, 96, 22); g.fillStyle = '#E9B35C'; g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.28)'; g.fillRect(150, 486, 800, 20);
  g.strokeStyle = INK; g.lineCap = 'round'; g.lineWidth = 56; g.beginPath(); g.moveTo(930, 566); g.lineTo(930, 1500); g.stroke(); g.strokeStyle = '#8D98A6'; g.lineWidth = 36; g.beginPath(); g.moveTo(930, 566); g.lineTo(930, 1500); g.stroke();
  // the chair: seat + metal legs
  rr(g, 80, 930, 560, 70, 20); g.fillStyle = '#E2573F'; g.lineWidth = 12; g.strokeStyle = INK; g.fill(); g.stroke();
  for (const x of [130, 560]) { g.strokeStyle = INK; g.lineWidth = 46; g.beginPath(); g.moveTo(x, 1000); g.lineTo(x, 1500); g.stroke(); g.strokeStyle = '#8D98A6'; g.lineWidth = 28; g.beginPath(); g.moveTo(x, 1000); g.lineTo(x, 1500); g.stroke(); }
  // the legs: near leg straight down, top leg crossed over the near knee
  const sw = 0.5 + 0.5 * sin(u * 4), W = 168, nearH = [170, 840], nearK = [640, 850], nearA = [650, 1380];
  limb(g, [nearH, nearK, nearA], pants, W, true); shoe(g, nearA[0] + 4, nearA[1] + 6, 11.5, 1, shoeC, '#C3C9D0', 0);
  const bob = 8 * sin(u * 3.2), topH = [170, 700], topK = [690, 690], topA = [900 + bob, 1130 + 0.4 * bob];
  limb(g, [topH, topK], pants, W, true); limb(g, [topK, topA], pants, W, true); shoe(g, topA[0] + 6, topA[1] + 8, 11.5, 1, shoeC, '#C3C9D0', 0.3 + 0.08 * sin(u * 3.2));
  // the squeeze: the spot where the top knee presses the near knee pulses
  const k0 = ss(u / 0.35);
  for (let i = 0; i < 3; i++) { const ph = ((u * 0.9 + i / 3) % 1), R = 70 + 190 * ph; g.save(); g.globalAlpha = k0 * (1 - ph) * 0.9; g.strokeStyle = '#FF4B3A'; g.lineWidth = 16 * (1 - ph) + 4; ell(g, 650, 770, R, R * 0.8); g.stroke(); g.restore(); }
  g.save(); g.globalAlpha = k0; g.fillStyle = INK; for (const dx of [-50, 50]) { const y = 520 + 14 * sin(u * 6 + dx); g.beginPath(); g.moveTo(650 + dx - 30, y + 90); g.lineTo(650 + dx + 30, y + 90); g.lineTo(650 + dx, y + 150); g.closePath(); g.fill(); }
  g.fillStyle = '#FF4B3A'; for (const dx of [-50, 50]) { const y = 520 + 14 * sin(u * 6 + dx); g.beginPath(); g.moveTo(650 + dx - 20, y + 92); g.lineTo(650 + dx + 20, y + 92); g.lineTo(650 + dx, y + 134); g.closePath(); g.fill(); } g.restore();
  vig(g, 0.3, 540, 1000); grain(g, u); }

// ---------- board 2: the squashed nerve; the foot below it goes dark ----------
function footArt(g, x, y, sc, lit, droop, skin) {
  g.save(); g.translate(x, y); g.scale(sc, sc); g.rotate(droop); g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = INK;
  g.beginPath(); g.moveTo(-70, -140); g.lineTo(70, -140); g.lineTo(80, 10); g.quadraticCurveTo(200, 20, 260, 90); g.quadraticCurveTo(290, 150, 220, 170); g.lineTo(-90, 170); g.quadraticCurveTo(-120, 100, -70, -140); g.closePath();
  g.fillStyle = lit ? skin : '#9AA3AE'; g.fill(); g.stroke();
  for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(150 + 20 * i, 168); g.lineTo(160 + 20 * i, 150); g.stroke(); }
  g.restore(); }
export function nerveBoard(g, u, o = {}) {
  const sk = o.skin || '#D9A178', pants = o.pants || '#2F3A5A', press = ss((u - 0.1) / 0.7), dead = ss((u - 0.95) / 0.5), tw = 0.5 + 0.5 * sin(u * 6);
  g.fillStyle = rad(g, 540, 900, 60, 1300, [[0, '#6C3FB0'], [1, '#1D0D3F']]); g.fillRect(0, 0, 1080, 1920);
  // the leg (muscle) on the left, the knee bump (fibula head) in the middle
  const kx = 470, ky = 860;
  g.lineJoin = 'round'; g.lineCap = 'round'; g.lineWidth = 14; g.strokeStyle = INK;
  g.beginPath(); g.moveTo(kx - 170, 300); g.lineTo(kx + 170, 300); g.lineTo(kx + 150, 1200); g.lineTo(kx - 150, 1200); g.closePath(); g.fillStyle = '#E9A98A'; g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(kx - 140, 320, 60, 860);
  // the bones: thigh bone down to the knee, shin bone below it, the little bump on the outside (right)
  g.fillStyle = '#F7F0DC'; rr(g, kx - 52, 320, 104, 540, 40); g.fill(); g.stroke(); rr(g, kx - 46, ky + 20, 92, 330, 36); g.fill(); g.stroke();
  ell(g, kx + 118, ky + 80, 70, 80); g.fill(); g.stroke();
  // the nerve: a yellow cord running down the outside, over the bump, down to the foot
  const px = kx + 118, py = ky - 6, flat = press * 0.8;
  const cordTop = [[kx + 150, 320], [kx + 150, 640], [px + 6, py - 70]], cordBot = [[px + 6, py + 40], [kx + 140, ky + 360], [kx + 150, 1180]];
  const cord = (pts, col, w) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); g.stroke(); };
  cord(cordTop, INK, 36); cord(cordTop, '#FFD84A', 22);
  g.save(); g.globalAlpha = 1; const lo = '#B8A870'; cord(cordBot, INK, 36); cord(cordBot, dead > 0 ? '#7E8794' : '#FFD84A', 22); g.restore();
  // the top leg presses down onto the bump: a diagonal pants leg from the upper right, a shoe at the far end
  const topY = lerp(ky - 330, py - 70, press), tipX = px + 36, tipY = topY - 20;
  limb(g, [[tipX + 520, tipY - 340], [tipX + 150, tipY - 120], [tipX, tipY]], pants, 250, true); shoe(g, tipX + 540, tipY - 350, 9, 1, '#F4F4EE', '#C3C9D0', -0.6);
  // the squashed spot: the cord is pinched (a small dark kink) + a spark ring
  if (press > 0.6) { const a = ss((press - 0.6) / 0.4); g.save(); g.globalAlpha = a * (0.6 + 0.4 * tw); g.strokeStyle = '#FF5A3A'; g.lineWidth = 12; g.lineCap = 'round'; for (let i = 0; i < 8; i++) { const an = i * PI / 4 + 0.2; g.beginPath(); g.moveTo(px + cos(an) * 70, py + 6 + sin(an) * 56); g.lineTo(px + cos(an) * 112, py + 6 + sin(an) * 90); g.stroke(); } g.restore(); }
  // signal pulses run down the cord until the pinch, then stop
  for (let i = 0; i < 4; i++) { const k = ((u * 0.9 + i * 0.25) % 1), y = lerp(330, py - 70, k); if (dead > 0.2 || u > 1.3) continue; g.fillStyle = '#FFF6B0'; g.beginPath(); g.arc(kx + 150 + (k > 0.55 ? lerp(0, -144, ss((k - 0.55) / 0.45)) : 0), y, 15, 0, 7); g.fill(); }
  // the foot at the bottom: warm and lit, then grey and drooping (lights out)
  const droop = 0.55 * dead;
  g.save(); g.globalAlpha = 1; footArt(g, 470, 1500, 1.5, dead < 0.5, droop, sk); g.restore();
  if (dead > 0) { g.save(); g.globalAlpha = ss(dead); g.fillStyle = INK; for (let i = 0; i < 3; i++) { const zz = 40 + 16 * i; g.save(); g.translate(790 + 40 * i, 1360 - 70 * i); g.font = `900 ${zz}px Arial`; g.fillText('z', 0, 0); g.restore(); } g.restore(); }
  vig(g, 0.34, 540, 1000); grain(g, u); }

// ---------- the game on the TV (drawn over the plate's tv quad: x0, y0, w, h in plate px) ----------
export function gameTV(g, x0, y0, tw, th, t) {
  g.save(); g.beginPath(); g.roundRect(x0, y0, tw, th, 8); g.clip();
  const gr = g.createLinearGradient(0, y0, 0, y0 + th); gr.addColorStop(0, '#2B1B6B'); gr.addColorStop(1, '#0F6AA8'); g.fillStyle = gr; g.fillRect(x0, y0, tw, th);
  g.fillStyle = 'rgba(255,255,255,0.8)'; for (let i = 0; i < 14; i++) { const sx = x0 + ((i * 97 + 31) % 100) / 100 * tw, sy = y0 + ((i * 53 + (t * 40 * (1 + (i % 3))) ) % 100) / 100 * th; g.fillRect(sx, sy, tw * 0.012, tw * 0.012); }
  for (let i = 0; i < 4; i++) { const ex = x0 + tw * (0.18 + 0.22 * i) + tw * 0.04 * sin(t * 2 + i), ey = y0 + th * (0.2 + 0.07 * ((i + 1) % 2)); g.fillStyle = ['#FF5A3A', '#FFD84A', '#7CE06A', '#FF7AD0'][i]; g.fillRect(ex, ey, tw * 0.1, th * 0.09); g.fillStyle = INK; g.fillRect(ex + tw * 0.02, ey + th * 0.03, tw * 0.015, th * 0.025); g.fillRect(ex + tw * 0.065, ey + th * 0.03, tw * 0.015, th * 0.025); }
  const sx = x0 + tw * (0.5 + 0.32 * sin(t * 1.7)), sy = y0 + th * 0.8; g.fillStyle = '#F4F4EE'; g.beginPath(); g.moveTo(sx, sy - th * 0.12); g.lineTo(sx + tw * 0.06, sy + th * 0.06); g.lineTo(sx - tw * 0.06, sy + th * 0.06); g.closePath(); g.fill();
  const by = ((t * 1.6) % 1); g.fillStyle = '#FFF08A'; g.fillRect(sx - tw * 0.006, sy - th * 0.14 - by * th * 0.5, tw * 0.012, th * 0.06);
  g.restore(); }
