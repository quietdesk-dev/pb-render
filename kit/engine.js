// shorts2d/kit/engine.js: the 2D Shorts engine (flat vector cartoon, canvas 2D, 1080x1920, 30 fps).
// A Short = a list of SCENES. Scene k>0 is entered by a ZOOM-THROUGH: the camera dives into an anchor of scene k-1
// (an eye, the can logo, a window, a phone screen, the heart...) until it fills the frame; scene k is already inside it.
// Scene local time starts when its zoom-in starts (at - via.dur). Times in the spec are GLOBAL seconds unless named lt.
export const W = 1080, H = 1920, CX = 540, CY = 960;
export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, u) => a + (b - a) * u;
export const mix = (a, b, u) => (Array.isArray(a) ? a.map((v, i) => mix(v, b[i], u)) : typeof a === 'number' ? lerp(a, b, u) : u < 0.5 ? a : b);
export const E = {
  lin: (u) => u,
  sine: (u) => -(Math.cos(Math.PI * u) - 1) / 2,
  inOut: (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2),
  out: (u) => 1 - Math.pow(1 - u, 3),
  in: (u) => u * u * u,
  in2: (u) => u * u,
  out2: (u) => 1 - (1 - u) * (1 - u),
  back: (u) => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); },
  pop: (u) => (u <= 0 ? 0 : u >= 1 ? 1 : 1 - Math.cos(u * Math.PI * 2.6) * Math.exp(-u * 5.5) * (1 - u) - (1 - u) * Math.exp(-u * 9)),
};
export const sstep = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const env = (t, t0, t1, fin = 0.25, fout = 0.25) => sstep(t0, t0 + fin, t) * (1 - sstep(t1 - fout, t1, t));

// eased keys: K = [[t, v, ease?], ...] -> value at t (each segment eased, default sine)
export function key(t, K, ease = E.sine) {
  if (!K || !K.length) return undefined;
  if (t <= K[0][0]) return K[0][1];
  for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const [t0, v0] = K[i - 1], [t1, v1, e] = K[i]; return mix(v0, v1, (e || ease)((t - t0) / (t1 - t0))); }
  return K[K.length - 1][1];
}
// smooth path through keys (monotone cubic per component: continuous speed, no overshoot) for cameras / walking
export function spline(t, K) {
  const n = K.length; if (n === 1 || t <= K[0][0]) return K[0][1]; if (t >= K[n - 1][0]) return K[n - 1][1];
  let i = 1; while (t >= K[i][0]) i++; i--;
  const comp = (c) => {
    const v = (j) => (Array.isArray(K[j][1]) ? K[j][1][c] : K[j][1]);
    const h = (j) => K[j + 1][0] - K[j][0], d = (j) => (v(j + 1) - v(j)) / h(j);
    const m = (j) => { if (j === 0) return n > 2 ? endm(d(0), d(1)) : d(0); if (j === n - 1) return n > 2 ? endm(d(n - 2), d(n - 3)) : d(n - 2); const a = d(j - 1), b = d(j); if (a * b <= 0) return 0; const w1 = 2 * h(j) + h(j - 1), w2 = h(j) + 2 * h(j - 1); return (w1 + w2) / (w1 / a + w2 / b); };
    const endm = (a, b) => { let m0 = 1.5 * a - 0.5 * b; if (m0 * a <= 0) m0 = 0; else if (a * b < 0 && Math.abs(m0) > Math.abs(3 * a)) m0 = 3 * a; return m0; };
    const hh = h(i), u = (t - K[i][0]) / hh, u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * v(i) + (u3 - 2 * u2 + u) * hh * m(i) + (-2 * u3 + 3 * u2) * v(i + 1) + (u3 - u2) * hh * m(i + 1);
  };
  return Array.isArray(K[0][1]) ? K[0][1].map((_, c) => comp(c)) : comp(0);
}
const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export function noise(t, seed = 0) { const i = Math.floor(t), f = t - i, u = f * f * (3 - 2 * f); return lerp(hash(i + seed * 57.3), hash(i + 1 + seed * 57.3), u) * 2 - 1; }
export function rng(seed) { let a = seed >>> 0 || 1; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// ---------- drawing helpers ----------
export function rr(g, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
export function circ(g, x, y, r, fill) { g.beginPath(); g.arc(x, y, Math.max(0.01, r), 0, Math.PI * 2); if (fill) { g.fillStyle = fill; g.fill(); } }
export function ell(g, x, y, rx, ry, rot = 0, fill) { g.beginPath(); g.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), rot, 0, Math.PI * 2); if (fill) { g.fillStyle = fill; g.fill(); } }
export function poly(g, P, fill, close = true) { g.beginPath(); P.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); if (close) g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } }
export function line(g, P, col, w, cap = 'round') { g.beginPath(); P.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.strokeStyle = col; g.lineWidth = w; g.lineCap = cap; g.lineJoin = 'round'; g.stroke(); }
export function blob(g, P, fill) {   // a smooth closed curve through points (quadratic midpoints)
  const n = P.length; g.beginPath(); const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let s = m(P[n - 1], P[0]); g.moveTo(s[0], s[1]);
  for (let i = 0; i < n; i++) { const q = m(P[i], P[(i + 1) % n]); g.quadraticCurveTo(P[i][0], P[i][1], q[0], q[1]); } g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); }
}
export function lg(g, x0, y0, x1, y1, stops) { const G = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => G.addColorStop(o, c)); return G; }
export function rg(g, x, y, r0, r1, stops) { const G = g.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([o, c]) => G.addColorStop(o, c)); return G; }
export function glow(g, x, y, r, col, a = 0.5) { g.save(); g.globalAlpha *= a; g.fillStyle = rg(g, x, y, 0, r, [[0, col], [1, 'rgba(0,0,0,0)']]); g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); }
export function shade(hex, k) {   // k<0 darker, k>0 lighter
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, gg = (n >> 8) & 255, b = n & 255;
  const f = (c) => Math.round(k < 0 ? c * (1 + k) : c + (255 - c) * k); return `rgb(${f(r)},${f(gg)},${f(b)})`;
}
export function text(g, s, x, y, px, col = '#fff', o = {}) {
  g.save(); g.font = `${o.weight || 900} ${px}px ${o.font || '"Arial Black", Arial, sans-serif'}`; g.textAlign = o.align || 'center'; g.textBaseline = o.base || 'middle';
  if (o.stroke !== false) { g.lineJoin = 'round'; g.lineWidth = px * (o.sw || 0.2); g.strokeStyle = o.stroke || 'rgba(15,20,40,0.95)'; g.strokeText(s, x, y); }
  if (o.shadow) { g.shadowColor = 'rgba(0,0,0,0.35)'; g.shadowOffsetY = px * 0.08; }
  g.fillStyle = col; g.fillText(s, x, y); g.restore();
}
export const camMatrix = (c) => new DOMMatrix().translateSelf(CX, CY).scaleSelf(c.z, c.z).rotateSelf((c.r || 0) * 57.29578).translateSelf(-c.x, -c.y);
export const apply = (m, x, y) => { const p = m.transformPoint(new DOMPoint(x, y)); return [p.x, p.y]; };

// ---------- the registry: sets, props, actors, graphics register themselves here ----------
export const SETS = {}, PROPS = {}, GFX = {}, FX = {};
export const K = { W, H, CX, CY, clamp, lerp, mix, E, sstep, env, key, spline, noise, rng, rr, circ, ell, poly, line, blob, lg, rg, glow, shade, text, SETS, PROPS, GFX, FX };
