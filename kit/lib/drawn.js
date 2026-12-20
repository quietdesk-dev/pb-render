// kit/lib/drawn.js (K5 12-20, TEST): ARTIST-DRAWN people instead of the code-puppet rig. Opt-in only: a spec that imports it and puts
// its draw items in X.shot fore lists; nothing else in the kit loads this file, so old specs are untouched.
// Art: Open Peeps by Pablo Stanley (CC0, openpeeps.com; LICENCES.csv A001), recolored + recombined offline by
// kit/assets/K5-openpeeps/k5_build.py into kit/lib/drawn/*.png (+ drawn.json: size + anchors in sprite px).
// Shots: kit/lib/drawn/k5shots.json (world = plate px). Life = breathing (vertical scale about the anchor), blinks (an eyes-closed
// sprite), mouth flaps (a talking sprite), pose swaps (a list of [t, sprite]), a held prop that lifts a little.
//   import { loadDrawn, drawItem } from '../lib/drawn.js';  const SH = await loadDrawn();  fore: [drawItem(it, shot.t0), ...]
const IM = {}; let META = null;
const INK = '#120e18';

export async function loadDrawn(base = '/kit/lib/drawn/') {
  META = await (await fetch(base + 'drawn.json?v=' + Date.now())).json();
  const SH = await (await fetch(base + 'k5shots.json?v=' + Date.now())).json();
  await Promise.all(Object.keys(META).map((n) => new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(); im.onerror = () => no(new Error('drawn sprite missing: ' + n)); im.src = base + n + '.png'; IM[n] = im; })));
  for (const n of Object.keys(IM)) if (IM[n].decode) await IM[n].decode();
  return SH;
}

// which sprite at shot time tl: the last swap that started, then a blink / a mouth flap if one is on
export function spriteAt(it, tl) {
  let nm = it.swap[0][1]; for (const [t, s] of it.swap) if (tl >= t) nm = s;
  const base = nm.slice(0, nm.lastIndexOf('_'));
  if ((it.blink || []).some(([t, L]) => tl >= t && tl < t + L) && META[base + '_blink']) return base + '_blink';
  if (it.talk && tl >= it.talk[0] && tl < it.talk[1] && Math.floor((tl - it.talk[0]) / 0.14) % 2 === 0 && META[base + '_talk']) return base + '_talk';
  return nm;
}

function box(g, x, y, w, h, col) {   // a plain medicine box (no brand, no dose): colored, a white band, a small red cross
  g.save(); g.lineJoin = 'round'; g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 8;
  g.beginPath(); g.roundRect(x, y, w, h, 10); g.fill(); g.stroke();
  g.fillStyle = '#FFFFFF'; g.fillRect(x + 8, y + h * 0.42, w - 16, h * 0.2);
  g.fillStyle = '#E8503A'; const cx = x + w / 2, cy = y + h * 0.22, a = w * 0.09; g.fillRect(cx - a, cy - 3 * a, 2 * a, 6 * a); g.fillRect(cx - 3 * a, cy - a, 6 * a, 2 * a);
  g.restore();
}

// a fore item: (g, tl, view, t) in world coords; t = absolute time, t0 = the shot start
export function drawItem(it, t0) {
  return (g, _tl, _v, t) => {
    const tl = t - t0, nm = spriteAt(it, tl), m = META[nm], im = IM[nm]; if (!m || !im) return;
    const [ax, ay] = m.anchors[it.anchor], k = it.k, br = 1 + (it.breathe || 0) * Math.sin(2 * Math.PI * tl / 3.4);
    g.save(); g.translate(it.at[0], it.at[1]); if (it.rot) g.rotate(it.rot); g.scale(k, k * br); g.translate(-ax, -ay);
    if (it.clipY) { g.beginPath(); g.rect(-10, -10, m.w + 20, it.clipY + 10); g.clip(); }
    g.drawImage(im, 0, 0, m.w, m.h);
    const pr = it.prop;
    if (pr && tl >= (pr.from || 0) && m.anchors[pr.anchor]) {
      const [px, py] = m.anchors[pr.anchor], u = pr.lift ? Math.max(0, Math.min(1, (tl - pr.lift[0]) / 0.4)) : 0, e = u * u * (3 - 2 * u), lift = pr.lift ? pr.lift[1] * e : 0;
      box(g, px + pr.dx - pr.w / 2, py + pr.dy - lift, pr.w, pr.h, pr.col);
    }
    g.restore();
  };
}

// a code blanket fold (world px), smoothed (Chaikin x3), drawn in the fore order
export function drawShape(sh) {
  let P = sh.pts.map((q) => q.slice());
  for (let n = 0; n < 3; n++) { const Q = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; Q.push([0.75 * a[0] + 0.25 * b[0], 0.75 * a[1] + 0.25 * b[1]], [0.25 * a[0] + 0.75 * b[0], 0.25 * a[1] + 0.75 * b[1]]); } P = Q; }
  return (g) => { g.save(); g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = sh.col; g.fill(); g.lineWidth = 6; g.strokeStyle = sh.rim; g.stroke(); g.restore(); };
}
