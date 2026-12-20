// kit/lib/boards333.js (W8c 12-20): s333 "What If You Waited Out a Storm Under a Tree": 1 board + plate overlays (storm tint, drifting dark clouds, steady rain, a big tree trunk + canopy,
// a yellow zap, a red lightning-burn fern, a phone-message callout). NO flashing: every effect is steady (rain streaks scroll smoothly), the bolt appears once and stays. NO faces on objects.
// Overlays are drawn in PLATE px (fore / X.tops), given the shot's camera [cx, cy, z]. Board: 1080x1920, u = s since the board started.
// Facts (v3\s333-sheltered-under-a-tree\facts.md): standing under a tree in a lightning storm is a top cause of lightning injuries; red fern-like skin marks (Lichtenberg figures) are a real sign.
import { INK, ss, lerp, rad, lin, rnd } from './boards.js';
import { fitText } from './short.js';
const { sin, cos, PI, max, min, hypot } = Math;
const circ = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, 7); };

// ---------- storm: a steady blue-gray tint, dark clouds rolling in at the top, rain streaks that scroll (no flicker) ----------
// o = { dark: 0..0.4, clouds: 0..1 (how far they have rolled in), cloudT: s since they started, rain: 0..1.5 (density) }
export function stormFx333(g, cam, t, o = {}) {
  const [cx, cy, z] = cam, W = 1240 / z, H = 2140 / z, x0 = cx - W / 2, y0 = cy - H / 2, dark = o.dark ?? 0.2;
  g.save();
  if (dark > 0) { g.fillStyle = `rgba(28,40,74,${dark})`; g.fillRect(x0, y0, W, H); }
  if (o.clouds > 0) {
    const k = ss(o.clouds), top = cy - 960 / z, bw = 1080 / z, drift = (1 - k) * -520 / z;
    for (let layer = 0; layer < 2; layer++) {
      for (let i = 0; i < 12; i++) {
        const bx = cx - 540 / z - 0.1 * bw + (i / 11) * 1.2 * bw + drift * (1 + layer * 0.4) + (rnd(i + layer * 20) - 0.5) * 120 / z,
          by = top + (layer ? 90 : 20) / z + rnd(i + 7 + layer) * 150 / z, r = (200 + 130 * rnd(i + 3 + layer * 9)) / z;
        g.globalAlpha = (layer ? 0.9 : 0.8) * min(1, k * 1.6); g.fillStyle = layer ? '#3B4258' : '#505873'; circ(g, bx, by, r); g.fill();
      }
    }
    g.globalAlpha = 1;
  }
  if (o.rain > 0) {
    const n = Math.round(150 * o.rain), sp = 2300 / z, len = 78 / z, lw = 3.4 / z; g.lineCap = 'round'; g.strokeStyle = 'rgba(214,228,248,0.52)'; g.lineWidth = lw;
    g.beginPath();
    for (let i = 0; i < n; i++) {
      const y = y0 + (((rnd(i * 3 + 2) * H + t * sp * (0.8 + 0.4 * rnd(i))) % H) + H) % H, x = x0 + (((rnd(i * 3 + 1) * W - t * sp * 0.16) % W) + W) % W;
      g.moveTo(x, y); g.lineTo(x - len * 0.16, y + len);
    }
    g.stroke();
  }
  g.restore();
}

// ---------- the tree: a trunk (x centre tx, from y0 down to the ground y1, width wBase at the ground) and a canopy (cx, cy, radius R) ----------
export function trunk333(g, tx, y0, y1, wBase) {
  const wTop = wBase * 0.78; g.save();
  g.beginPath(); g.moveTo(tx - wTop / 2, y0); g.lineTo(tx - wBase / 2, y1 - wBase * 0.06); g.quadraticCurveTo(tx - wBase * 0.7, y1, tx - wBase * 0.95, y1 + wBase * 0.08);
  g.lineTo(tx + wBase * 0.95, y1 + wBase * 0.08); g.quadraticCurveTo(tx + wBase * 0.7, y1, tx + wBase / 2, y1 - wBase * 0.06); g.lineTo(tx + wTop / 2, y0); g.closePath();
  g.fillStyle = lin(g, tx - wBase / 2, 0, tx + wBase / 2, 0, [[0, '#6B4528'], [0.55, '#4D301B'], [1, '#33200F']]); g.fill(); g.lineWidth = wBase * 0.05; g.lineJoin = 'round'; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(25,14,6,0.55)'; g.lineWidth = wBase * 0.03;
  for (let i = 0; i < 6; i++) { const x = tx - wBase * 0.38 + i * wBase * 0.15 + (rnd(i) - 0.5) * wBase * 0.05, a = y0 + (y1 - y0) * (0.1 + 0.12 * rnd(i + 5)), b = y0 + (y1 - y0) * (0.55 + 0.4 * rnd(i + 9)); g.beginPath(); g.moveTo(x, a); g.quadraticCurveTo(x + wBase * 0.04, (a + b) / 2, x - wBase * 0.02, b); g.stroke(); }
  g.restore();
}
export function canopy333(g, cx, cy, R) {
  g.save(); g.lineJoin = 'round';
  const blobs = [[0, 0, 1], [-0.62, 0.18, 0.7], [0.66, 0.14, 0.72], [-0.28, -0.46, 0.68], [0.3, -0.5, 0.66], [-0.95, 0.4, 0.5], [0.98, 0.38, 0.5]];
  for (const pass of [0, 1]) for (const [dx, dy, s] of blobs) {
    circ(g, cx + dx * R, cy + dy * R, s * R);
    if (pass === 0) { g.lineWidth = R * 0.07; g.strokeStyle = INK; g.stroke(); } else { g.fillStyle = rad(g, cx + dx * R - s * R * 0.3, cy + dy * R - s * R * 0.35, s * R * 0.1, s * R * 1.05, [[0, '#3C9A45'], [0.6, '#2A7A37'], [1, '#1E5F2C']]); g.fill(); }
  }
  g.restore();
}

// ---------- a yellow zap beside the body (the power jumps into him): three steady zigzags per side, never over the face ----------
export function zapFx333(g, cx, cy, u, t, k = 1) {
  if (k <= 0) return; g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.globalAlpha = min(1, k);
  const lines = [[-1.5, -1.9, 3.2], [1.6, -1.9, 3.4], [-1.2, 1.4, 3.0], [1.3, 1.4, 3.1], [-1.9, 0.2, 2.0], [1.9, 0.4, 2.2]];
  for (const [dx, y0, len] of lines) {
    const pts = []; for (let i = 0; i <= 6; i++) pts.push([cx + dx * u + (i % 2 ? 1 : -1) * 0.34 * u * (i > 0 && i < 6 ? 1 : 0.2), cy + y0 * u + (len * u * i) / 6]);
    for (const [w, c] of [[0.2, 'rgba(255,226,90,0.5)'], [0.1, '#FFE45A'], [0.045, '#FFFFFF']]) { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.lineWidth = w * u; g.strokeStyle = c; g.stroke(); }
  }
  g.restore();
}

// ---------- a lightning-burn fern on the neck + a gauze patch (red marks only, never a skin-tone change). (hx, hy) = head centre, u = head radius, f = facing ----------
export function burnFx333(g, hx, hy, u, f, k = 1) {
  if (k <= 0) return; g.save(); g.globalAlpha = min(1, k); g.lineCap = 'round';
  const nx = hx + f * 0.1 * u, ny = hy + 1.12 * u;
  g.strokeStyle = 'rgba(212,52,58,0.9)'; g.lineWidth = 0.055 * u;
  for (let b = 0; b < 3; b++) { const a0 = -0.9 + b * 0.9; g.beginPath(); g.moveTo(nx, ny); g.quadraticCurveTo(nx + cos(a0 + PI / 2) * 0.3 * u, ny + 0.45 * u, nx + sin(a0) * 0.62 * u, ny + 0.9 * u); g.stroke();
    for (let j = 1; j < 4; j++) { const px = nx + sin(a0) * 0.62 * u * (j / 4), py = ny + 0.9 * u * (j / 4); g.beginPath(); g.moveTo(px, py); g.lineTo(px + 0.2 * u, py + 0.14 * u); g.moveTo(px, py); g.lineTo(px - 0.2 * u, py + 0.14 * u); g.stroke(); } }
  g.restore();
}

// ---------- the phone message (callout): a phone screen with Mom's text; seen = the grey 'Seen 1 hour ago' line. tail = the plate point of the phone in his hand ----------
// o = { t0: s the card pops in, seen: s the 'Seen' line appears (or null), tail: [x, y] }
export function msgCard333(g, cam, t, o) {
  const [cx, cy, z] = cam, k = ss((t - o.t0) / 0.22); if (k <= 0) return; const sc = 1 + 0.05 * sin(PI * min(1, (t - o.t0) / 0.3)), PW = 880 / z, PH = (o.seen != null ? 640 : 560) / z, mx = cx, my = cy - 960 / z + ((o.y ?? 230) / z) + PH / 2;
  g.save(); g.globalAlpha = k;
  if (o.tail) { g.fillStyle = 'rgba(255,255,255,0.28)'; g.strokeStyle = INK; g.lineWidth = 3 / z; g.beginPath(); g.moveTo(mx - PW * 0.18, my + PH / 2 - 8 / z); g.lineTo(o.tail[0], o.tail[1]); g.lineTo(mx + PW * 0.18, my + PH / 2 - 8 / z); g.closePath(); g.fill(); g.stroke(); }
  g.translate(mx, my); g.scale(sc / z, sc / z); const W = 880, H = o.seen != null ? 640 : 560;   // everything below in screen px
  g.beginPath(); g.roundRect(-W / 2 - 12, -H / 2 - 12, W + 24, H + 24, 66); g.fillStyle = INK; g.fill();
  g.beginPath(); g.roundRect(-W / 2, -H / 2, W, H, 54); g.fillStyle = '#F4F6FB'; g.fill();
  g.beginPath(); g.roundRect(-W / 2, -H / 2, W, 112, [54, 54, 0, 0]); g.fillStyle = '#E3E8F3'; g.fill();
  circ(g, -W / 2 + 80, -H / 2 + 56, 34); g.fillStyle = '#E8503A'; g.fill();   // Mom's round badge (a plain letter, no face)
  fitText(g, 'M', -W / 2 + 80, -H / 2 + 58, 42, 44, { col: '#FFFFFF' });
  fitText(g, 'Mom', -W / 2 + 130, -H / 2 + 56, 220, 60, { col: '#2A2F40', align: 'left' });
  g.beginPath(); g.roundRect(-W / 2 + 40, -H / 2 + 150, W - 150, 250, 44); g.fillStyle = '#3B82F0'; g.fill();
  fitText(g, 'Come inside!!', -W / 2 + 40 + (W - 150) / 2, -H / 2 + 220, W - 220, 92, { col: '#FFFFFF' });
  fitText(g, 'Storm!!', -W / 2 + 40 + (W - 150) / 2, -H / 2 + 332, W - 260, 92, { col: '#FFFFFF' });
  if (o.seen != null) { const s = ss((t - o.seen) / 0.2); g.globalAlpha = k * s; fitText(g, 'Seen 1 hour ago', 0, H / 2 - 96, W - 120, 76, { col: '#5B6477', font: '700 {px}px Arial' }); }
  g.restore();
}

// ---------- the lightning board: a stormy night, a big tree, one steady bolt into its top, then the power zigzags from the trunk into the person leaning on it ----------
export function boltBoard333(g, u) {
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#0B1030'], [0.5, '#1E2750'], [1, '#2B3A44']]); g.fillRect(0, 0, 1080, 1920);
  // clouds
  for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? '#2D3556' : '#3A4368'; circ(g, 60 + i * 130 + sin(u * 0.5 + i) * 12, 150 + (i % 3) * 70, 190 + (i % 4) * 25); g.fill(); }
  // ground
  g.fillStyle = lin(g, 0, 1500, 0, 1920, [[0, '#1E4A33'], [1, '#12301F']]); g.beginPath(); g.moveTo(0, 1480); g.quadraticCurveTo(540, 1420, 1080, 1490); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.closePath(); g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  // the tree (left of centre), the person leaning on its right side
  trunk333(g, 380, 900, 1500, 230); canopy333(g, 380, 700, 340);
  // steady rain (scrolls smoothly)
  g.strokeStyle = 'rgba(200,220,245,0.38)'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath();
  for (let i = 0; i < 70; i++) { const y = ((rnd(i * 3 + 2) * 2100 + u * 1500 * (0.8 + 0.4 * rnd(i))) % 2100) - 90, x = ((rnd(i * 3 + 1) * 1160 - u * 220) % 1160 + 1160) % 1160 - 40; g.moveTo(x, y); g.lineTo(x - 14, y + 80); }
  g.stroke();
  // the person: plain flat figure, no face
  const px = 700, by = 1500, hit = ss((u - 1.0) / 0.12);
  if (hit > 0) { g.globalAlpha = hit * 0.55; g.fillStyle = '#FFE45A'; circ(g, px, by - 280, 210); g.fill(); g.globalAlpha = 1; }
  g.lineJoin = 'round';
  for (const dx of [-26, 26]) { g.beginPath(); g.roundRect(px + dx - 22, by - 150, 44, 150, 14); g.fillStyle = '#26304A'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); }
  g.beginPath(); g.roundRect(px - 78, by - 400, 156, 270, 40); g.fillStyle = '#2F7FD8'; g.fill(); g.stroke();
  circ(g, px, by - 470, 62); g.fillStyle = '#7A4E34'; g.fill(); g.stroke();
  g.beginPath(); g.moveTo(px - 60, by - 500); g.quadraticCurveTo(px, by - 560, px + 60, by - 500); g.lineTo(px + 56, by - 474); g.quadraticCurveTo(px, by - 520, px - 56, by - 474); g.closePath(); g.fillStyle = '#17110F'; g.fill();
  // the bolt: appears once (steady) from the cloud into the top of the canopy
  const b1 = u >= 0.45 ? 1 : 0;
  const bolt = (pts, w, a) => { for (const [ww, c] of [[w * 3.2, `rgba(255,228,90,${0.35 * a})`], [w * 1.6, `rgba(255,236,120,${0.9 * a})`], [w * 0.7, `rgba(255,255,255,${a})`]]) { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.lineWidth = ww; g.strokeStyle = c; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); } };
  if (b1) bolt([[520, 200], [470, 330], [540, 400], [440, 520], [500, 560], [400, 640], [430, 700]], 18, 1);
  // the power zigzags down the trunk, then across into him
  if (u >= 0.75) { const s = ss((u - 0.75) / 0.01); bolt([[400, 760], [455, 900], [420, 1010], [500, 1100], [470, 1200]], 14, s); bolt([[470, 1200], [540, 1240], [575, 1200], [630, 1250], [690, 1170], [650, 1090]], 14, s); }
}
