// kit/wide/v3cplates.js (route A hybrid, 2026-11-25): lit 3D-looking set PLATES (kit/plates, rendered once by the old TrialStudio three-kit)
// as sets of the 2D film engine. World units = plate pixels at 1620x2880 (1.5x a 9:16 frame), whatever size the PNGs were rendered at.
//   await loadPlates(['er_a', ...])  -> PL[name] = { meta, img: { back, blanket, rails, mid, fg } }
//   regPlate(name, live)             -> WSETS[name]: draws the BACK plate (+ live(g, tl, view, so, t) living details in world space)
//   layer(name, L, o)                -> a fore item: plate layer L drawn over the people, o.d = depth (1 = the person's plane, > 1 = nearer: parallax),
//                                       o.tf(t) -> { dx, dy, sy, ax, ay } (breathing / shaking blanket, in world px around the anchor ax, ay)
//   pt(name, key) / ppm(name, key) / quad(name, key): the projected points from meta.json
import { WSETS } from './wsets.js';
export const PL = {}, PW = 1620, PH = 2880;
const img = (src) => new Promise((res, rej) => { const im = new Image(); im.onload = () => im.decode().then(() => res(im), () => res(im)); im.onerror = () => rej(new Error('missing plate ' + src)); im.src = src; });
export async function loadPlates(names) {
  for (const n of names) { const meta = await (await fetch(`/platesout/${n}/meta.json?v=${Date.now()}`)).json(), I = {};
    for (const L of meta.layers || ['back']) I[L] = await img(`/platesout/${n}/${L}.${meta.ext || 'png'}`);
    if (meta.orbit) I.orbit = await Promise.all([...Array(meta.orbit.n).keys()].map((i) => img(`/platesout/${n}/o${String(i).padStart(2, '0')}.jpg`)));   // U1 12-17 orbit frames
    PL[n] = { meta, img: I }; }
}
export const pt = (n, k) => { const p = PL[n].meta.points[k]; if (!p) throw new Error(`no point ${k} in ${n}`); return [p[0], p[1]]; };
export const ppm = (n, k) => PL[n].meta.ppm[k];
export const quad = (n, k) => PL[n].meta.quads[k].map((q) => [q[0], q[1]]);
// one soft contact-shadow sprite (pre-rendered radial gradient; never canvas shadowBlur)
const SH = (() => { const c = new OffscreenCanvas(256, 256), g = c.getContext('2d'), r = g.createRadialGradient(128, 128, 0, 128, 128, 128); r.addColorStop(0, 'rgba(20,14,30,0.55)'); r.addColorStop(0.6, 'rgba(20,14,30,0.22)'); r.addColorStop(1, 'rgba(20,14,30,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); return c; })();
export function contact(g, x, y, rx, ry, a = 1) { g.save(); g.globalAlpha *= a; g.globalCompositeOperation = 'multiply'; g.drawImage(SH, x - rx, y - ry, rx * 2, ry * 2); g.restore(); }
const GL = {}; const glowSprite = (col) => GL[col] || (GL[col] = (() => { const c = new OffscreenCanvas(256, 256), g = c.getContext('2d'), r = g.createRadialGradient(128, 128, 0, 128, 128, 128); r.addColorStop(0, col); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); return c; })());
export function glow(g, x, y, r, col, a = 1) { g.save(); g.globalAlpha *= a; g.globalCompositeOperation = 'lighter'; g.drawImage(glowSprite(col), x - r, y - r, r * 2, r * 2); g.restore(); }
export function regPlate(name, live) {
  WSETS[name] = { floor: 2600, bounds: [0, PW, PH, 0], anchors: { mid: [PW / 2, PH / 2, 200] },
    draw: (g, tl, view, so, t) => { const I = PL[name].img; if (I.orbit && so.orb) { const n = I.orbit.length, f = Math.max(0, Math.min(1, so.orb(tl))) * (n - 1), i = Math.min(n - 2, Math.floor(f)), k = f - i;   // U1 orbit: crossfade the 2 nearest frames
        g.drawImage(I.orbit[i], 0, 0, PW, PH); if (k > 0.002) { g.save(); g.globalAlpha = k; g.drawImage(I.orbit[i + 1], 0, 0, PW, PH); g.restore(); } } else g.drawImage(I.back, 0, 0, PW, PH); if (so.under) so.under(g, tl, view, t); if (live) live(g, tl, view, so, t); } };
}
// the parallax transform: a layer at depth d sees the camera at c0 + (c - c0) d and zoom z0 (z / z0)^d (d = 1: exactly the people's camera)
export const C0 = { x: PW / 2, y: PH / 2, z: 1080 / PW };
export function depthTf(g, view, d, c0 = C0) { if (d === 1) return; const cx = (view.x0 + view.x1) / 2, cy = (view.y0 + view.y1) / 2, z = view.z, ze = c0.z * Math.pow(z / c0.z, d), ex = c0.x + (cx - c0.x) * d, ey = c0.y + (cy - c0.y) * d;
  g.translate(cx, cy); g.scale(ze / z, ze / z); g.translate(-ex, -ey); }
export const layer = (name, L, o = {}) => (g, tl, view, t) => { const im = PL[name].img[L]; if (!im) return; g.save(); depthTf(g, view, o.d ?? 1);
  if (o.tf) { const f = o.tf(t, tl) || {}; g.translate((f.ax ?? 0) + (f.dx || 0), (f.ay ?? 0) + (f.dy || 0)); g.scale(f.sx || 1, f.sy || 1); g.translate(-(f.ax ?? 0), -(f.ay ?? 0)); }
  g.drawImage(im, 0, 0, PW, PH); if (o.after) o.after(g, tl, view, t); g.restore(); };
// an affine map of the unit square onto a projected quad [TL, TR, BR, BL] (good enough for a flat screen seen at a small angle)
export function onQuad(g, Q, fn) { const [a, b, , d] = Q; g.save(); g.transform(b[0] - a[0], b[1] - a[1], d[0] - a[0], d[1] - a[1], a[0], a[1]); fn(g); g.restore(); }
// a wall clock's hands at clock time `mins` (minutes after midnight), center c, radius r (plate px)
export function clockHands(g, c, r, mins, o = {}) { const h = (mins / 60) % 12, m = mins % 60; g.save(); g.translate(c[0], c[1]); g.lineCap = 'round';
  const hand = (a, len, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(-Math.sin(a) * len * 0.12, Math.cos(a) * len * 0.12); g.lineTo(Math.sin(a) * len, -Math.cos(a) * len); g.stroke(); };
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.strokeStyle = '#2B2F38'; g.lineWidth = r * (i % 3 ? 0.03 : 0.06); g.beginPath(); g.moveTo(Math.sin(a) * r * 0.78, -Math.cos(a) * r * 0.78); g.lineTo(Math.sin(a) * r * 0.9, -Math.cos(a) * r * 0.9); g.stroke(); }
  hand(h * Math.PI / 6, r * 0.5, r * 0.09, '#16161A'); hand(m * Math.PI / 30, r * 0.74, r * 0.06, '#16161A'); if (o.sec != null) hand(o.sec * Math.PI / 30, r * 0.8, r * 0.025, '#D84A3A');
  g.fillStyle = '#D84A3A'; g.beginPath(); g.arc(0, 0, r * 0.06, 0, 7); g.fill(); g.restore(); }
// a 2D energy can in the plate's toon look (our own bolt design, no brand): x, y = the bottom centre, h = height in px; tilt (rad)
export function can2D(g, x, y, h, col, o = {}) { const w = h * 0.43; g.save(); g.translate(x, y); g.rotate(o.tilt || 0); g.globalAlpha *= o.a ?? 1;
  const gr = g.createLinearGradient(-w / 2, 0, w / 2, 0); gr.addColorStop(0, shadeC(col, -0.35)); gr.addColorStop(0.35, shadeC(col, 0.18)); gr.addColorStop(0.55, col); gr.addColorStop(1, shadeC(col, -0.45));
  g.fillStyle = gr; g.beginPath(); g.roundRect(-w / 2, -h, w, h, w * 0.18); g.fill(); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(-w / 2, -h * 0.2, w, h * 0.12);
  g.fillStyle = '#FFE14A'; g.beginPath(); const s = h / 150; g.moveTo(6 * s, -128 * s); g.lineTo(-12 * s, -86 * s); g.lineTo(0, -86 * s); g.lineTo(-8 * s, -48 * s); g.lineTo(13 * s, -94 * s); g.lineTo(1 * s, -94 * s); g.closePath(); g.fill();
  g.fillStyle = '#C9CED6'; g.beginPath(); g.roundRect(-w * 0.42, -h - h * 0.05, w * 0.84, h * 0.08, h * 0.03); g.fill();
  g.strokeStyle = '#120e18'; g.lineWidth = Math.max(2, h * 0.025); g.beginPath(); g.roundRect(-w / 2, -h, w, h, w * 0.18); g.stroke(); g.restore(); }
export function shadeC(c, k) { const n = parseInt(c.slice(1), 16), r = n >> 16, gg = (n >> 8) & 255, b = n & 255, f = (v) => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k); return `rgb(${f(r)},${f(gg)},${f(b)})`; }
