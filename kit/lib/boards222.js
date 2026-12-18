// kit/lib/boards222.js (W1e 12-17): s222 "What If You Put Glue in Your Eye by Mistake". Cartoon only: no redness, no swelling, no injury close-ups;
// the eye is a clean cartoon eye inside her face (brow, lashes, nose bridge). Her look = REAL_CAST.girlB (skin s1, auburn ponytail, green eyes, freckles) in a hot-pink tee.
//   nightBoard   the nightstand at night: two tiny lookalike bottles (EYE DROPS, NAIL GLUE), her hand comes in and grabs the NAIL GLUE {grabAt}
//   eyeBoard222  her face close-up: {mode:'drop', landAt} a drop of glue falls into her left eye, the lids snap shut (glue shine) | {mode:'soften', softAt} the cream covers the lid, the glue line melts
//   pirateBoard  "like a pirate": her on a pirate ship deck, black eye patch, a pirate hat, a parrot
//   nailGagBoard the gag: late morning in the kitchen, the wall clock at 11:40, her fake nail pops off (popAt), the LUNCH box still shut
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs } = Math;
export const HER = { skin: '#F6D3BC', hair: '#8A3B1E', eye: '#4C8A50', top: '#FF5FA2', lash: '#24160F' };
const E = (g, x, y, rx, ry, c, rot = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, 7); g.fill(); };
const L = (g, pts, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) p.length === 4 ? g.quadraticCurveTo(...p) : g.lineTo(...p); g.stroke(); };

// a tiny bottle (both look the same: white body, a cone tip, a cap); cap colour + label text tell them apart
export function bottle(g, x, y, s, cap, label, rot = 0, open = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  E(g, 4, 118, 62, 12, 'rgba(0,0,0,0.28)');
  g.fillStyle = INK; g.beginPath(); g.roundRect(-58, -40, 116, 160, 26); g.fill();
  g.fillStyle = lin(g, -52, 0, 52, 0, [[0, '#FFFFFF'], [0.7, '#EEF2F8'], [1, '#C8D0DE']]); g.beginPath(); g.roundRect(-51, -33, 102, 146, 21); g.fill();
  g.fillStyle = cap; g.fillRect(-51, 6, 102, 74); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-42, 18, 84, 50, 8); g.fill();
  fitText(g, label, 0, 43, 76, 40, { col: INK });
  if (!open) { g.fillStyle = INK; g.beginPath(); g.moveTo(-34, -38); g.lineTo(-22, -118); g.lineTo(22, -118); g.lineTo(34, -38); g.closePath(); g.fill();
    g.fillStyle = cap; g.beginPath(); g.moveTo(-27, -42); g.lineTo(-17, -111); g.lineTo(17, -111); g.lineTo(27, -42); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(-14, -104, 6, 56); }
  else { g.fillStyle = INK; g.beginPath(); g.moveTo(-20, -38); g.lineTo(-6, -86); g.lineTo(6, -86); g.lineTo(20, -38); g.fill(); g.fillStyle = '#F4F4F4'; g.beginPath(); g.moveTo(-14, -40); g.lineTo(-3, -80); g.lineTo(3, -80); g.lineTo(14, -40); g.fill(); }
  g.restore();
}
// her hand from the right edge (pink sleeve), fingers bent around a bottle when k=1
function handR(g, x, y, s, k) { g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = INK; g.beginPath(); g.roundRect(60, -70, 700, 150, 60); g.fill(); g.fillStyle = HER.top; g.beginPath(); g.roundRect(68, -62, 690, 134, 54); g.fill();
  g.fillStyle = shade(HER.top, -0.2); g.fillRect(68, 30, 690, 42);
  E(g, 10, 0, 92, 76, INK); E(g, 10, 0, 85, 69, HER.skin);
  for (let i = 0; i < 4; i++) { const yy = -54 + i * 34, len = lerp(110, 46, k); g.strokeStyle = INK; g.lineWidth = 36; g.lineCap = 'round'; g.beginPath(); g.moveTo(-40, yy); g.lineTo(-40 - len, yy + k * 18); g.stroke(); g.strokeStyle = HER.skin; g.lineWidth = 28; g.stroke(); }
  g.strokeStyle = INK; g.lineWidth = 38; g.beginPath(); g.moveTo(-10, 56); g.lineTo(-70 + 20 * k, 86); g.stroke(); g.strokeStyle = HER.skin; g.lineWidth = 30; g.stroke();
  g.restore(); }

export function nightBoard(g, u, o = {}) { const GA = o.grabAt ?? 0.4, reach = ss(u / GA), lift = ss((u - GA - 0.1) / 0.5);
  // the dark bedroom wall, a window with the moon, the nightstand top in perspective, a phone glowing face up (it lights the bottles)
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#1E1A5A'], [0.55, '#2A2478'], [1, '#14103C']]); g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = '#0E0C36'; g.fillRect(90, 140, 520, 600); g.fillStyle = lin(g, 0, 160, 0, 720, [[0, '#2C3A9A'], [1, '#5A3AA8']]); g.fillRect(110, 160, 480, 560);
  E(g, 450, 320, 70, 70, '#FFF6D0'); glow(g, 450, 320, 260, 'rgba(255,240,190,0.9)', 0.7); for (let i = 0; i < 12; i++) E(g, 140 + rnd(i) * 430, 200 + rnd(i + 9) * 480, 4, 4, '#FFFFFF');
  g.fillStyle = INK; g.fillRect(340, 140, 16, 600); g.fillRect(90, 430, 520, 16);
  g.save(); g.globalAlpha = 0.18; g.fillStyle = '#B8C8FF'; g.beginPath(); g.moveTo(110, 720); g.lineTo(590, 720); g.lineTo(1080, 1500); g.lineTo(240, 1500); g.fill(); g.restore();
  // the lamp (off) at the back left
  g.fillStyle = INK; g.beginPath(); g.moveTo(130, 560); g.lineTo(330, 560); g.lineTo(290, 780); g.lineTo(170, 780); g.fill(); g.fillStyle = '#6A4AB8'; g.beginPath(); g.moveTo(144, 572); g.lineTo(316, 572); g.lineTo(280, 768); g.lineTo(180, 768); g.fill();
  g.fillStyle = INK; g.fillRect(220, 780, 20, 150); E(g, 230, 930, 90, 22, INK);
  // the nightstand top (walnut) + its front edge
  g.fillStyle = INK; g.beginPath(); g.moveTo(-20, 860); g.lineTo(1100, 860); g.lineTo(1100, 1660); g.lineTo(-20, 1660); g.fill();
  g.fillStyle = lin(g, 0, 870, 0, 1560, [[0, '#7A4A2A'], [1, '#A8683A']]); g.fillRect(-20, 872, 1120, 676);
  for (let i = 0; i < 10; i++) L(g, [[-20, 910 + i * 62], [540, 1124 + i * 62 + 8 * sin(i)], [1100, 1134 + i * 62]], 'rgba(60,30,10,0.25)', 3);
  g.fillStyle = '#5A3418'; g.fillRect(-20, 1560, 1120, 120); g.fillStyle = INK; g.fillRect(-20, 1548, 1120, 14); g.fillStyle = '#4A2A14'; g.fillRect(-20, 1680, 1120, 240);
  E(g, 540, 1750, 34, 34, INK); E(g, 540, 1750, 26, 26, '#E8B84A');
  // the phone, face up, glowing (warm light on the bottles)
  g.save(); g.translate(150, 1180); g.rotate(-0.12); g.fillStyle = INK; g.beginPath(); g.roundRect(-90, -150, 180, 300, 26); g.fill(); g.fillStyle = lin(g, 0, -140, 0, 140, [[0, '#FFB86A'], [1, '#FF6A9A']]); g.beginPath(); g.roundRect(-78, -138, 156, 276, 18); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.85)'; g.font = '900 44px Arial Black, Arial'; g.textAlign = 'center'; g.fillText('2:14', 0, -50); g.restore();
  glow(g, 170, 1100, 440, 'rgba(255,170,110,0.95)', 0.8);
  // the two bottles, the SAME shape: EYE DROPS (blue cap) left, NAIL GLUE (pink cap) right; the hand grabs the right one and lifts it
  bottle(g, 440, 1010, 1.75, '#2F8FFF', 'EYE DROPS');
  const bx = 800, by = 1010 - 150 * lift, rot = 0.2 * lift;
  bottle(g, bx, by, 1.75, '#FF3E8A', 'NAIL GLUE', rot);
  const hx = lerp(1260, bx + 90, reach), hy = lerp(800, by - 150, reach);
  handR(g, hx, hy, 0.95, ss((u - GA + 0.1) / 0.25));
  glow(g, bx, by - 60, 260, 'rgba(255,120,180,0.9)', 0.25 * lift);
  grain(g, u); vig(g, 0.3); }

// her face close-up (front): a big head, the fringe, brows, two eyes (the LEFT one on screen gets the drop), the nose, freckles, a mouth
function bigFace(g, u, o) { const cx = 540, cy = 1180, R = 600, sh = o.shut || 0, look = o.lookUp ?? 1;
  E(g, cx, cy, R + 14, R * 1.08 + 14, INK); E(g, cx, cy, R, R * 1.08, HER.skin);
  g.save(); g.beginPath(); g.ellipse(cx, cy, R, R * 1.08, 0, 0, 7); g.clip(); E(g, cx + 360, cy + 80, 260, 640, 'rgba(120,50,30,0.10)'); E(g, cx - 220, cy + 220, 140, 80, 'rgba(232,104,96,0.20)'); E(g, cx + 220, cy + 220, 140, 80, 'rgba(232,104,96,0.20)');
  for (const [x, y] of [[-60, 170], [-110, 200], [60, 170], [110, 200], [-160, 170], [160, 170]]) E(g, cx + x, cy + y, 7, 7, shade(HER.skin, -0.3));
  // the fringe (auburn)
  g.fillStyle = HER.hair; g.beginPath(); g.moveTo(cx - R - 20, cy - 60); g.quadraticCurveTo(cx - R, cy - R * 1.2, cx, cy - R * 1.15); g.quadraticCurveTo(cx + R, cy - R * 1.2, cx + R + 20, cy - 60);
  g.quadraticCurveTo(cx + 380, cy - 380, cx + 60, cy - 420); g.quadraticCurveTo(cx - 200, cy - 360, cx - R - 20, cy - 60); g.fill();
  g.strokeStyle = shade(HER.hair, 0.25); g.lineWidth = 8; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(cx - 300 + i * 140, cy - 600); g.quadraticCurveTo(cx - 260 + i * 140, cy - 480, cx - 300 + i * 150, cy - 420); g.stroke(); }
  g.restore();
  // eyes (the screen-left one = the glued one)
  for (const [i, ex] of [[0, cx - 210], [1, cx + 210]]) { const ey = cy - 60, shut = i === 0 ? sh : 0;
    // brows
    L(g, [[ex - 110, ey - 150 + (i ? 0 : 10 * o.worry)], [ex, ey - 190 - 20 * (o.worry || 0), ex + 110, ey - 150]], HER.hair, 24);
    if (shut > 0.98) { L(g, [[ex - 118, ey + 6], [ex, ey + 46, ex + 118, ey + 6]], HER.lash, 14); for (const k of [-0.7, -0.35, 0, 0.35, 0.7]) L(g, [[ex + k * 110, ey + 24 + 18 * (1 - k * k)], [ex + k * 130, ey + 60 + 14 * (1 - k * k)]], HER.lash, 8);
      if (o.glue) { g.save(); g.globalAlpha = o.glue; E(g, ex, ey + 30, 132, 26, 'rgba(255,250,215,0.85)'); E(g, ex - 40, ey + 22, 30, 8, '#FFFFFF'); E(g, ex + 60, ey + 34, 14, 6, '#FFFFFF');
        for (const k of [-0.55, -0.1, 0.4]) E(g, ex + k * 120, ey + 52 + 6 * sin(k * 5), 12, 16, 'rgba(255,248,205,0.9)'); g.restore(); }
      continue; }
    const ry = 92 * (1 - shut);
    E(g, ex, ey, 128, ry + 8, INK); E(g, ex, ey, 120, ry, '#FFFFFF');
    g.save(); g.beginPath(); g.ellipse(ex, ey, 120, max(ry, 1), 0, 0, 7); g.clip();
    E(g, ex, ey - 34 * look, 62, 62, HER.eye); E(g, ex, ey - 34 * look, 30, 30, '#0E0908'); E(g, ex - 18, ey - 52 * look, 14, 14, '#FFFFFF'); g.restore();
    L(g, [[ex - 124, ey - ry * 0.2], [ex, ey - ry - 26, ex + 124, ey - ry * 0.2]], HER.lash, 12);
    for (const k of [-0.8, -0.4, 0.4, 0.8]) L(g, [[ex + k * 120, ey - ry * (1 - k * k * 0.6) - 4], [ex + k * 150, ey - ry * (1 - k * k * 0.6) - 40]], HER.lash, 8); }
  // the nose + the mouth (a worried O when the eye shuts)
  L(g, [[cx + 10, cy + 20], [cx + 40, cy + 140, cx + 20, cy + 175], [cx - 20, cy + 188]], shade(HER.skin, -0.3), 10);
  const mo = o.mouth || 0; E(g, cx, cy + 330, 70 + 10 * mo, 20 + 50 * mo, shade(HER.skin, -0.5)); E(g, cx, cy + 330 + 10 * mo, 50 + 8 * mo, 8 + 34 * mo, '#7A2A3A');
}
const FT = (g) => { g.translate(540, 1000); g.scale(1.15, 1.15); g.translate(-540, -1120); }, EX = [540 - 210 * 1.15, 1000];   // the glued (screen-left) eye on the board
export function eyeBoard222(g, u, o = {}) { const mode = o.mode || 'drop';
  if (mode === 'drop') {
    // her dark bedroom behind; the NAIL GLUE bottle tip over her left eye; one drop falls in at landAt; the lids snap shut with a glue shine
    g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A2478'], [1, '#4A2A8A']]); g.fillRect(0, 0, 1080, 1920); glow(g, 900, 200, 420, 'rgba(255,200,140,0.8)', 0.5);
    const LA = o.landAt ?? 0.9, sh = ss((u - LA - 0.05) / 0.12);
    g.save(); FT(g); bigFace(g, u, { shut: sh, glue: ss((u - LA - 0.15) / 0.3), lookUp: 1, mouth: ss((u - LA) / 0.3) * 0.8, worry: ss((u - LA) / 0.3) }); g.restore();
    const bx = EX[0], by = 250 + 10 * sin(u * 3);
    bottle(g, bx, by, 1.35, '#FF3E8A', 'NAIL GLUE', PI);
    const fall = cl((u - LA + 0.55) / 0.55), dy = lerp(by + 170, EX[1] - 30, fall * fall), dr = 26 + 6 * sin(u * 20);
    if (u < LA + 0.05) { g.fillStyle = INK; g.beginPath(); g.moveTo(bx, dy - dr * 2.2); g.quadraticCurveTo(bx + dr * 1.2, dy, bx, dy + dr); g.quadraticCurveTo(bx - dr * 1.2, dy, bx, dy - dr * 2.2); g.fill();
      g.fillStyle = '#FFF3C8'; g.beginPath(); g.moveTo(bx, dy - dr * 1.8); g.quadraticCurveTo(bx + dr * 0.95, dy, bx, dy + dr * 0.8); g.quadraticCurveTo(bx - dr * 0.95, dy, bx, dy - dr * 1.8); g.fill(); E(g, bx - 8, dy - 4, 6, 10, '#FFFFFF'); }
    if (u > LA) { const k = cl((u - LA) / 0.4); g.strokeStyle = `rgba(255,255,255,${0.9 * (1 - k)})`; g.lineWidth = 8; g.beginPath(); g.ellipse(EX[0], EX[1], 140 + 140 * k, 60 + 60 * k, 0, 0, 7); g.stroke(); }
  } else {
    // the ER: mint wall, the lamp; the shut lid gets a thick shiny cream layer; the glue bead melts and slides off
    g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#5FD8C8'], [1, '#2A9AB8']]); g.fillRect(0, 0, 1080, 1920); glow(g, 540, 120, 600, 'rgba(255,255,230,0.9)', 0.6);
    const SA = o.softAt ?? 0.5, cream = ss((u + 0.2) / 0.5), soft = ss((u - SA) / 0.7);
    g.save(); FT(g); bigFace(g, u, { shut: 1, glue: 1 - soft, lookUp: 0, mouth: 0.1, worry: 0.4 }); g.restore();
    const ex = EX[0], ey = EX[1]; g.save(); g.globalAlpha = 0.9 * cream; E(g, ex, ey + 10, 190 * cream, 120 * cream, '#FFF6D8'); g.restore();
    g.save(); g.globalAlpha = cream; E(g, ex - 60, ey - 40, 50, 18, '#FFFFFF', -0.2); E(g, ex + 70, ey + 40, 22, 9, '#FFFFFF'); g.restore();
    for (let i = 0; i < 4; i++) { const k = cl(soft * 1.3 - i * 0.12), x = ex - 90 + i * 60; if (k <= 0) continue; E(g, x, ey + 60 + 160 * k * k, 13, 18, `rgba(255,236,170,${0.9 * (1 - k)})`); }
    for (let i = 0; i < 5; i++) { const a = u * 2 + i * 1.3; E(g, ex + 150 * cos(a), ey - 30 + 90 * sin(a), 7, 7, `rgba(255,255,255,${0.7 * cream})`); }
  }
  grain(g, u); vig(g, 0.25); }

// her bust drawn by hand for the pirate + the gag boards (front, near-frontal like real.js)
function girl(g, x, y, r, u, o = {}) {
  // ponytail behind, the body (tee), the neck, the head
  g.fillStyle = INK; g.beginPath(); g.ellipse(x + r * 0.9, y + r * 0.3, r * 0.36, r * 0.75, -0.3, 0, 7); g.fill(); E(g, x + r * 0.9, y + r * 0.3, r * 0.3, r * 0.68, HER.hair, -0.3);
  g.fillStyle = INK; g.beginPath(); g.roundRect(x - r * 1.45, y + r * 0.95, r * 2.9, r * 2.6, r * 0.7); g.fill(); g.fillStyle = HER.top; g.beginPath(); g.roundRect(x - r * 1.38, y + r * 1.02, r * 2.76, r * 2.5, r * 0.64); g.fill();
  g.fillStyle = shade(HER.top, -0.18); g.fillRect(x + r * 0.7, y + r * 1.1, r * 0.6, r * 2.3);
  g.fillStyle = INK; g.fillRect(x - r * 0.3, y + r * 0.6, r * 0.6, r * 0.5); g.fillStyle = shade(HER.skin, -0.1); g.fillRect(x - r * 0.24, y + r * 0.6, r * 0.48, r * 0.46);
  E(g, x, y, r * 1.04, r * 1.1, INK); E(g, x, y, r * 0.98, r * 1.04, HER.skin);
  g.fillStyle = HER.hair; g.beginPath(); g.moveTo(x - r * 1.0, y - r * 0.05); g.quadraticCurveTo(x - r, y - r * 1.15, x, y - r * 1.1); g.quadraticCurveTo(x + r, y - r * 1.15, x + r * 1.0, y - r * 0.05); g.quadraticCurveTo(x + r * 0.5, y - r * 0.62, x - r * 0.2, y - r * 0.6); g.quadraticCurveTo(x - r * 0.7, y - r * 0.5, x - r * 1.0, y - r * 0.05); g.fill();
  for (const [dx, dy] of [[-0.18, 0.3], [-0.3, 0.36], [0.18, 0.3], [0.3, 0.36]]) E(g, x + dx * r, y + dy * r, r * 0.025, r * 0.025, shade(HER.skin, -0.3));
  for (const sx of [-1, 1]) E(g, x + sx * 0.5 * r, y + 0.32 * r, 0.17 * r, 0.09 * r, 'rgba(232,104,96,0.25)');
  for (const sx of [-1, 1]) { const ex = x + sx * 0.36 * r, ey = y - 0.05 * r;
    if (o.patch && sx < 0) continue;
    E(g, ex, ey, 0.2 * r, 0.17 * r * (o.squint ? 0.5 : 1), INK); E(g, ex, ey, 0.17 * r, 0.14 * r * (o.squint ? 0.45 : 1), '#FFFFFF'); E(g, ex + 0.02 * r, ey + 0.01 * r, 0.09 * r, 0.09 * r * (o.squint ? 0.5 : 1), HER.eye); E(g, ex + 0.02 * r, ey + 0.01 * r, 0.045 * r, 0.045 * r, '#0E0908'); E(g, ex - 0.02 * r, ey - 0.03 * r, 0.025 * r, 0.025 * r, '#FFFFFF');
    L(g, [[ex - 0.2 * r, ey - 0.28 * r + (o.flat ? 0.04 * sx * r : 0)], [ex, ey - 0.36 * r, ex + 0.2 * r, ey - 0.28 * r - (o.flat ? 0.04 * sx * r : 0)]], HER.hair, 0.07 * r); }
  if (o.patch) { const ex = x - 0.36 * r, ey = y - 0.05 * r; L(g, [[x - r * 0.98, y - r * 0.45], [ex, ey - 0.1 * r], [x + r * 0.96, y - r * 0.5]], INK, 0.06 * r); E(g, ex, ey, 0.24 * r, 0.21 * r, '#15151A'); E(g, ex - 0.07 * r, ey - 0.07 * r, 0.07 * r, 0.035 * r, 'rgba(255,255,255,0.3)', -0.4); }
  L(g, [[x + 0.02 * r, y + 0.05 * r], [x + 0.1 * r, y + 0.3 * r, x - 0.05 * r, y + 0.34 * r]], shade(HER.skin, -0.3), 0.04 * r);
  if (o.grin) { g.fillStyle = INK; g.beginPath(); g.moveTo(x - 0.32 * r, y + 0.5 * r); g.quadraticCurveTo(x, y + 0.85 * r, x + 0.32 * r, y + 0.5 * r); g.closePath(); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(x - 0.26 * r, y + 0.53 * r); g.quadraticCurveTo(x, y + 0.64 * r, x + 0.26 * r, y + 0.53 * r); g.closePath(); g.fill(); }
  else L(g, [[x - 0.2 * r, y + 0.6 * r], [x + 0.2 * r, y + 0.58 * r]], '#7A2A3A', 0.05 * r);
}
export function pirateBoard(g, u, o = {}) { const k = ss(u / 0.35), bob = 12 * sin(u * 4);
  // a sunset sea, a pirate ship deck (rail, mast, rope), the skull flag, her with the patch + a pirate hat, a parrot on her shoulder
  g.fillStyle = lin(g, 0, 0, 0, 1100, [[0, '#FF7A3A'], [0.55, '#FFB84A'], [1, '#FFD88A']]); g.fillRect(0, 0, 1080, 1100); E(g, 760, 820, 170, 170, '#FFF2B0'); glow(g, 760, 820, 480, 'rgba(255,230,150,0.9)', 0.7);
  g.fillStyle = lin(g, 0, 900, 0, 1300, [[0, '#1E7AD8'], [1, '#0E4AA8']]); g.fillRect(0, 900 + bob * 0.3, 1080, 500);
  g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 6; for (let i = 0; i < 6; i++) { const yy = 950 + i * 55 + bob * 0.3; g.beginPath(); for (let x = 0; x <= 1080; x += 40) g.lineTo(x, yy + 8 * sin(x * 0.03 + u * 3 + i)); g.stroke(); }
  // the mast + flag (left), the rope
  g.fillStyle = INK; g.fillRect(118, 0, 50, 1400); g.fillStyle = '#7A4A2A'; g.fillRect(126, 0, 34, 1400);
  g.save(); g.translate(168, 180); g.rotate(0.04 * sin(u * 5)); g.fillStyle = INK; g.beginPath(); g.moveTo(0, 0); g.lineTo(300, 20 + 12 * sin(u * 6)); g.lineTo(300, 230); g.lineTo(0, 210); g.fill(); g.fillStyle = '#22222A'; g.beginPath(); g.moveTo(8, 10); g.lineTo(290, 28 + 12 * sin(u * 6)); g.lineTo(290, 220); g.lineTo(8, 200); g.fill();
  E(g, 150, 100, 46, 42, '#F4F0E6'); E(g, 134, 98, 11, 12, '#22222A'); E(g, 166, 98, 11, 12, '#22222A'); g.fillStyle = '#F4F0E6'; g.fillRect(126, 128, 48, 24);
  L(g, [[80, 160], [220, 200]], '#F4F0E6', 16); L(g, [[80, 200], [220, 160]], '#F4F0E6', 16); g.restore();
  L(g, [[160, 300], [700, 1300]], '#C8A060', 10);
  // the deck + rail
  g.fillStyle = INK; g.fillRect(0, 1380, 1080, 30); g.fillStyle = '#8A5A32'; g.fillRect(0, 1410, 1080, 510); for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(60,30,10,0.35)'; g.fillRect(0, 1470 + i * 80, 1080, 6); }
  g.fillStyle = INK; g.fillRect(0, 1250, 1080, 40); g.fillStyle = '#A86A3A'; g.fillRect(0, 1256, 1080, 28); for (let x = 30; x < 1080; x += 120) { g.fillStyle = INK; g.fillRect(x, 1280, 30, 110); g.fillStyle = '#A86A3A'; g.fillRect(x + 6, 1286, 18, 100); }
  // her (bust over the rail), the patch, the hat (pops on), a parrot
  const r = 230, x = 600, y = 1050 + 6 * sin(u * 3);
  girl(g, x, y, r, u, { patch: 1, grin: 1 });
  g.save(); g.translate(x, y - r * 0.95 - 60 * (1 - k)); g.scale(0.8 + 0.2 * k, 0.8 + 0.2 * k); g.globalAlpha = k;
  g.fillStyle = INK; g.beginPath(); g.moveTo(-r * 1.35, 20); g.quadraticCurveTo(-r * 0.9, -r * 0.5, 0, -r * 0.75); g.quadraticCurveTo(r * 0.9, -r * 0.5, r * 1.35, 20); g.quadraticCurveTo(0, -40, -r * 1.35, 20); g.fill();
  g.fillStyle = '#22222A'; g.beginPath(); g.moveTo(-r * 1.25, 8); g.quadraticCurveTo(-r * 0.85, -r * 0.45, 0, -r * 0.66); g.quadraticCurveTo(r * 0.85, -r * 0.45, r * 1.25, 8); g.quadraticCurveTo(0, -48, -r * 1.25, 8); g.fill();
  L(g, [[-r * 1.15, 4], [0, -46, r * 1.15, 4]], '#F2C230', 14); E(g, 0, -r * 0.36, 34, 30, '#F4F0E6'); E(g, -11, -r * 0.37, 8, 9, '#22222A'); E(g, 11, -r * 0.37, 8, 9, '#22222A'); g.restore();
  const px = x - r * 1.25, py = y + r * 0.85 + 6 * sin(u * 7);
  E(g, px, py, 80, 110, INK); E(g, px, py, 72, 102, '#2EC84A'); E(g, px - 10, py - 110, 62, 58, INK); E(g, px - 10, py - 110, 55, 51, '#2EC84A');
  g.fillStyle = INK; g.beginPath(); g.moveTo(px - 60, py - 120); g.lineTo(px - 110, py - 96); g.lineTo(px - 58, py - 86); g.fill(); g.fillStyle = '#F2C230'; g.beginPath(); g.moveTo(px - 58, py - 114); g.lineTo(px - 98, py - 97); g.lineTo(px - 58, py - 92); g.fill();
  E(g, px - 24, py - 122, 12, 12, '#FFFFFF'); E(g, px - 26, py - 122, 6, 6, INK); E(g, px + 30, py + 20, 40, 80, '#E8302A', -0.3); E(g, px + 10, py + 110, 26, 50, '#2A7AE8');
  grain(g, u); vig(g, 0.22); }

// her hand held up, palm out, five pink nails; one nail flies off (nail = index 1)
function handUp(g, x, y, s, pop, u) { g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = INK; g.beginPath(); g.roundRect(-110, 120, 220, 420, 60); g.fill(); g.fillStyle = HER.top; g.beginPath(); g.roundRect(-102, 128, 204, 404, 54); g.fill();
  g.fillStyle = INK; g.beginPath(); g.roundRect(-128, -40, 256, 230, 90); g.fill(); g.fillStyle = HER.skin; g.beginPath(); g.roundRect(-120, -32, 240, 214, 84); g.fill();
  const F = [[-96, -40, 150, -0.12], [-36, -60, 190, -0.03], [26, -58, 180, 0.04], [84, -30, 140, 0.14]];
  F.forEach(([fx, fy, len, a], i) => { g.save(); g.translate(fx + 6, fy + 20); g.rotate(a); g.fillStyle = INK; g.beginPath(); g.roundRect(-30, -len, 60, len + 30, 30); g.fill(); g.fillStyle = HER.skin; g.beginPath(); g.roundRect(-23, -len + 7, 46, len + 23, 23); g.fill();
    if (!(i === 1 && pop > 0)) { g.fillStyle = INK; g.beginPath(); g.roundRect(-20, -len + 2, 40, 54, 18); g.fill(); g.fillStyle = '#FF3E8A'; g.beginPath(); g.roundRect(-15, -len + 7, 30, 44, 14); g.fill(); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(-9, -len + 12, 6, 26); }
    else { g.fillStyle = shade(HER.skin, -0.06); g.beginPath(); g.roundRect(-13, -len + 9, 26, 38, 12); g.fill(); } g.restore(); });
  g.save(); g.translate(-150, 90); g.rotate(-0.7); g.fillStyle = INK; g.beginPath(); g.roundRect(-30, -110, 60, 150, 30); g.fill(); g.fillStyle = HER.skin; g.beginPath(); g.roundRect(-23, -103, 46, 136, 23); g.fill();
  g.fillStyle = '#FF3E8A'; g.beginPath(); g.roundRect(-14, -98, 28, 38, 12); g.fill(); g.restore();
  g.restore(); }
export function nailGagBoard(g, u, o = {}) { const PA = o.popAt ?? 0.3, pop = cl((u - PA) / 0.9), on = u >= PA;
  // a sunny kitchen, late morning: the wall clock at 11:40, a window, her at the table holding up her hand; the LUNCH box still shut on the table
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2EC8A8'], [1, '#1EA088']]); g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = INK; g.fillRect(640, 120, 380, 420); g.fillStyle = lin(g, 0, 130, 0, 530, [[0, '#7AD0FF'], [1, '#CDEFFF']]); g.fillRect(652, 132, 356, 396); g.fillStyle = INK; g.fillRect(822, 132, 14, 396); g.fillRect(652, 322, 356, 12);
  glow(g, 830, 330, 420, 'rgba(255,250,210,0.9)', 0.6); E(g, 940, 200, 40, 40, '#FFF6B0');
  // the clock (11:40)
  const cx = 300, cy = 330, R = 170; E(g, cx + 10, cy + 14, R + 20, R + 20, 'rgba(0,0,0,0.2)'); E(g, cx, cy, R + 18, R + 18, INK); E(g, cx, cy, R, R, '#FFFDF2'); E(g, cx, cy, R, R, 'rgba(0,0,0,0)');
  for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; L(g, [[cx + sin(a) * R * 0.8, cy - cos(a) * R * 0.8], [cx + sin(a) * R * 0.92, cy - cos(a) * R * 0.92]], INK, i % 3 ? 6 : 12); }
  const mA = (40 + 2 * u) / 60 * 2 * PI, hA = (11 + 40 / 60) / 12 * 2 * PI; L(g, [[cx, cy], [cx + sin(hA) * R * 0.5, cy - cos(hA) * R * 0.5]], INK, 18); L(g, [[cx, cy], [cx + sin(mA) * R * 0.78, cy - cos(mA) * R * 0.78]], INK, 11); E(g, cx, cy, 16, 16, '#E8302A');
  // the table + the LUNCH box (shut) + the glue bottle
  g.fillStyle = INK; g.fillRect(0, 1480, 1080, 24); g.fillStyle = lin(g, 0, 1500, 0, 1920, [[0, '#FFB23A'], [1, '#E8862A']]); g.fillRect(0, 1504, 1080, 420);
  // her (bust), deadpan, both eyes fine; the hand held up at the right
  girl(g, 430, 1020, 220, u, { flat: 1 });
  g.save(); g.translate(170, 1560); g.fillStyle = INK; g.beginPath(); g.roundRect(-130, -150, 260, 190, 26); g.fill(); g.fillStyle = '#E8302A'; g.beginPath(); g.roundRect(-120, -140, 240, 170, 20); g.fill();
  L(g, [[-60, -150], [-60, -200, 60, -200], [60, -150]], INK, 16); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-96, -108, 192, 92, 14); g.fill(); fitText(g, 'LUNCH', 0, -62, 170, 70, { col: INK }); g.restore();
  bottle(g, 980, 1600, 0.8, '#FF3E8A', 'NAIL GLUE');
  const sh = on ? 6 * sin(u * 60) * (1 - pop) : 0;
  handUp(g, 790 + sh, 1180, 0.95, on ? 1 : 0, u);
  if (on) { // the nail flies off up-left, spinning, with motion lines + a ping star
    const sx = 790 - 36 * 0.95, sy = 1180 - 250 * 0.95, nx = sx + lerp(0, -(sx + 160), pop), ny = sy + lerp(0, -(sy - 260), pop) - 260 * sin(PI * pop), sp = u * 18;   // flies off the frame, top left
    g.save(); g.translate(nx, ny); g.rotate(sp); g.fillStyle = INK; g.beginPath(); g.roundRect(-24, -30, 48, 60, 20); g.fill(); g.fillStyle = '#FF3E8A'; g.beginPath(); g.roundRect(-18, -24, 36, 48, 15); g.fill(); g.restore();
    for (let i = 1; i < 4; i++) L(g, [[nx + 30 * i + 20, ny + 40 * i], [nx + 30 * i + 60, ny + 40 * i + 50]], 'rgba(255,255,255,0.85)', 8);
    const st = 1 - cl((u - PA) / 0.4); if (st > 0) { g.save(); g.translate(790 - 34, 1180 - 280); g.scale(st, st); g.fillStyle = '#FFF07A'; g.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI, rr = i % 2 ? 40 : 110; g.lineTo(cos(a) * rr, sin(a) * rr); } g.fill(); g.restore(); } }
  grain(g, u); vig(g, 0.22); }
