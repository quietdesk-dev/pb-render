// kit/lib/hybridflat.js (K12, 2026-12-22): the FLAT CLOTHES look for hybrid people (opt-in: HY.wrap(p, { flat: true })). hybrid.js calls it once per clip frame, after its own recolor.
// The creator's note on K11: the shirt looked "buttery / clay". Here the 3D shading of the top is thrown away and the shirt is drawn again from its own mask:
// one flat color, a smooth silhouette with one even ink line, the lines of the body re-traced as clean strokes, a crew-neck band on the neck, one hard shadow under an arm that crosses the body.
// Pixel arrays only (no canvas calls), so it also runs in plain node (k12 test harness).
const { max, min, hypot, sqrt, abs, round, floor, sin, cos, atan2, PI } = Math;
const cl = (x) => max(0, min(1, x)), ss = (x) => { const u = cl(x); return u * u * (3 - 2 * u); };
// exact squared distance to the nearest set pixel (Felzenszwalb); returns the distance
export function edt(m, w, h) {
  const INF = 1e9, f = new Float32Array(w * h), n = max(w, h), v = new Int32Array(n), z = new Float32Array(n + 1), a = new Float32Array(n);
  for (let i = 0; i < w * h; i++) f[i] = m[i] ? 0 : INF;
  const line = (o, st, len) => { let k = -1; for (let q = 0; q < len; q++) { const fq = f[o + q * st]; if (fq >= INF) continue; let s = -INF; while (k >= 0) { const p = v[k]; s = (fq + q * q - a[p] - p * p) / (2 * q - 2 * p); if (s <= z[k]) k--; else break; } if (k < 0) s = -INF; a[q] = fq; k++; v[k] = q; z[k] = s; z[k + 1] = INF; }
    if (k < 0) return; const kn = k; k = 0; for (let q = 0; q < len; q++) { while (k < kn && z[k + 1] < q) k++; const p = v[k]; f[o + q * st] = (q - p) * (q - p) + a[p]; } };
  for (let x = 0; x < w; x++) line(x, w, h); for (let y = 0; y < h; y++) line(y * w, 1, w);
  for (let i = 0; i < w * h; i++) f[i] = sqrt(f[i]); return f; }
export function blur(m, w, h, s) {   // three box passes = a soft gaussian
  let a = Float32Array.from(m), b = new Float32Array(w * h); const R = max(1, round(s * 0.98));
  for (let q = 0; q < 3; q++) { for (let y = 0; y < h; y++) { let t = 0; const o = y * w; for (let x = -R; x <= R; x++) t += a[o + max(0, min(w - 1, x))]; for (let x = 0; x < w; x++) { b[o + x] = t / (2 * R + 1); t += a[o + min(w - 1, x + R + 1)] - a[o + max(0, x - R)]; } }
    for (let x = 0; x < w; x++) { let t = 0; for (let y = -R; y <= R; y++) t += b[max(0, min(h - 1, y)) * w + x]; for (let y = 0; y < h; y++) { a[y * w + x] = t / (2 * R + 1); t += b[min(h - 1, y + R + 1) * w + x] - b[max(0, y - R) * w + x]; } } }
  return a; }
function comps(m, w, h) { const id = new Int32Array(w * h), L = [null]; for (let s = 0; s < w * h; s++) { if (!m[s] || id[s]) continue; const n = L.length, st = [s], P = []; id[s] = n; while (st.length) { const p = st.pop(), x = p % w; P.push(p); for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const X = x + dx, q = p + dy * w + dx; if (X < 0 || X >= w || q < 0 || q >= w * h || !m[q] || id[q]) continue; id[q] = n; st.push(q); } } L.push(P); } return { id, L }; }
function thin(m, w, h) {   // Zhang-Suen skeleton
  let P = []; for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) if (m[y * w + x]) P.push(y * w + x); for (let x = 0; x < w; x++) m[x] = m[(h - 1) * w + x] = 0; for (let y = 0; y < h; y++) m[y * w] = m[y * w + w - 1] = 0;
  const N8 = [-w, -w + 1, 1, w + 1, w, w - 1, -1, -w - 1]; let go = true;
  while (go) { go = false; for (let s = 0; s < 2; s++) { const del = []; for (const p of P) { if (!m[p]) continue; let b = 0, a = 0; for (let i = 0; i < 8; i++) { const u = m[p + N8[i]]; b += u; if (!u && m[p + N8[(i + 1) % 8]]) a++; } if (b < 2 || b > 6 || a !== 1) continue; const n = m[p - w], e = m[p + 1], so = m[p + w], o = m[p - 1]; if (s ? (n && e && o) || (n && so && o) : (n && e && so) || (e && so && o)) continue; del.push(p); } for (const p of del) { m[p] = 0; go = true; } } P = P.filter((p) => m[p]); }
  return P; }
// the skeleton -> smooth polylines (branches cut at the crossings, then the straightest pairs joined)
function strokes(m, w, h, minLen) {
  const P = thin(m, w, h), nb = (p) => { const r = []; for (const q of [-1, 1, -w, w, -w - 1, -w + 1, w - 1, w + 1]) if (m[p + q]) r.push(p + q); return r; }, deg = new Map(P.map((p) => [p, nb(p).length])), used = new Set(), out = [], walk = (p, q) => { const L = [p, q]; used.add(p); used.add(q); for (;;) { const c = L[L.length - 1], pr = L[L.length - 2], n = nb(c).filter((u) => u !== pr && !used.has(u)); if (!n.length) break; const ax = c % w - pr % w, ay = floor(c / w) - floor(pr / w); n.sort((a, b) => ((b % w - c % w) * ax + (floor(b / w) - floor(c / w)) * ay) - ((a % w - c % w) * ax + (floor(a / w) - floor(c / w)) * ay)); L.push(n[0]); used.add(n[0]); } return L; };
  for (const p of P) if (deg.get(p) === 1 && !used.has(p)) out.push(walk(p, nb(p)[0]));
  for (const p of P) if (!used.has(p)) { const n = nb(p).filter((u) => !used.has(u)); if (n.length) out.push(walk(p, n[0])); }
  let S = out.map((L) => L.map((p) => [p % w, floor(p / w)])).filter((L) => L.length > 6);
  // join ends that point at each other (a line broken by a few pixels)
  const dir = (L, end) => { const n = min(L.length - 1, 14), a = end ? L[L.length - 1] : L[0], b = end ? L[L.length - 1 - n] : L[n], l = hypot(a[0] - b[0], a[1] - b[1]) || 1; return [(a[0] - b[0]) / l, (a[1] - b[1]) / l]; };
  for (let go = true; go;) { go = false; let best = null; for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) for (const ei of [0, 1]) for (const ej of [0, 1]) { const a = ei ? S[i][S[i].length - 1] : S[i][0], b = ej ? S[j][S[j].length - 1] : S[j][0], g = hypot(a[0] - b[0], a[1] - b[1]); if (g > 52) continue; const u = dir(S[i], ei), v = dir(S[j], ej), c = -(u[0] * v[0] + u[1] * v[1]), t = g < 4 ? 1 : (u[0] * (b[0] - a[0]) + u[1] * (b[1] - a[1])) / g; if (c < (g > 34 ? 0.8 : 0.6) || t < 0.75) continue; const sc = g - 20 * c; if (!best || sc < best[0]) best = [sc, i, j, ei, ej]; }
    if (best) { const [, i, j, ei, ej] = best, A = ei ? S[i] : S[i].slice().reverse(), B = ej ? S[j].slice().reverse() : S[j]; S = S.filter((_, q) => q !== i && q !== j); S.push([...A, ...B]); go = true; } }
  const len = (L) => { let l = 0; for (let i = 1; i < L.length; i++) l += hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); return l; };
  return S.filter((L) => len(L) >= minLen).map((L) => { const n = L.length, R = min(16, floor(n / 4)); let a = L.map((q) => q.slice()); for (let k = 0; k < 2; k++) a = a.map((_, i) => { const r = min(R, i, n - 1 - i); let x = 0, y = 0; for (let j = -r; j <= r; j++) { x += a[i + j][0]; y += a[i + j][1]; } return [x / (2 * r + 1), y / (2 * r + 1)]; }); return a; });
}
const segD = (x, y, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy, u = l ? cl(((x - a[0]) * dx + (y - a[1]) * dy) / l) : 0; return hypot(x - a[0] - u * dx, y - a[1] - u * dy); };
// coverage map of polylines with a round pen; wAt(u) = the half width along the line
function pen(A, w, h, L, wAt) { const n = L.length; for (let i = 1; i < n; i++) { const a = L[i - 1], b = L[i], q = wAt((i - 0.5) / n), R = q + 1; for (let y = max(0, floor(min(a[1], b[1]) - R)); y <= min(h - 1, max(a[1], b[1]) + R); y++) for (let x = max(0, floor(min(a[0], b[0]) - R)); x <= min(w - 1, max(a[0], b[0]) + R); x++) { const c = cl(q + 0.5 - segD(x, y, a, b)), p = y * w + x; if (c > A[p]) A[p] = c; } } }


const box = (m, w, h, R, mx) => { const a = new Float32Array(w * h), b = new Float32Array(w * h), F = mx ? max : min;   // grey max / min filter (square)
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let v = m[y * w + x]; for (let q = max(0, x - R); q <= min(w - 1, x + R); q++) v = F(v, m[y * w + q]); a[y * w + x] = v; }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let v = a[y * w + x]; for (let q = max(0, y - R); q <= min(h - 1, y + R); q++) v = F(v, a[q * w + x]); b[y * w + x] = v; } return b; };

// the neck band of this frame: E = the middle of the neck opening, a = its tilt, A / B = half sizes of the opening, T = the band's height
export function neckBand(N, H, r, nw, ow) { const ux = H[0] - N[0], uy = H[1] - N[1], a = atan2(ux, -uy) * 0.55, up = 0.2 * r; return { E: [N[0] + sin(a) * up, N[1] - cos(a) * up], a, A: nw / 2 + ow + 0.01 * r, B: 0.17 * r, T: 0.12 * r }; }

// q: { d, cls, hm, w, h, M (px per metre), r (head radius px), N (collar point), H (head point), hands [[x, y], ...], top, ink (rgb arrays), ow (outline px), nw (neck width px) }
// d and cls are changed in place; returns { arm } = the raised forearm(s) that belong in front of the head
export function flatShirt(q) {
  const { w, h, cls, hm } = q; let x0 = w, x1 = 0, y0 = h, y1 = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = y * w + x; if (cls[p] === 3 || hm[p]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
  x0 = max(0, min(x0, round(q.N[0] - q.r)) - 30); x1 = min(w - 1, max(x1, round(q.N[0] + q.r)) + 30); y0 = max(0, min(y0, round(q.N[1] - q.r)) - 30); y1 = min(h - 1, y1 + 60);
  const W = x1 - x0 + 1, H2 = y1 - y0 + 1, c = { d: new Uint8ClampedArray(W * H2 * 4), cls: new Uint8Array(W * H2), hm: new Uint8Array(W * H2) }, sh = (a) => [a[0] - x0, a[1] - y0];
  for (let y = 0; y < H2; y++) { const o = (y + y0) * w + x0; c.d.set(q.d.subarray(o * 4, (o + W) * 4), y * W * 4); c.cls.set(cls.subarray(o, o + W), y * W); c.hm.set(hm.subarray(o, o + W), y * W); }
  const z = flat1({ ...q, ...c, w: W, h: H2, N: sh(q.N), H: sh(q.H), hands: q.hands.map(([n, a]) => [n, sh(a)]) }), arm = new Uint8Array(w * h);
  for (let y = 0; y < H2; y++) { const o = (y + y0) * w + x0; q.d.set(c.d.subarray(y * W * 4, (y + 1) * W * 4), o * 4); cls.set(c.cls.subarray(y * W, (y + 1) * W), o); arm.set(z.arm.subarray(y * W, (y + 1) * W), o); }
  return { arm }; }
function flat1(q) {
  const { d, cls, hm, w, h, M, r, N, H, hands, top, ink, ow, nw } = q, n = w * h, U8 = () => new Uint8Array(n);
  const S0 = U8(), BG = U8(), PT = U8(); for (let p = 0; p < n; p++) { if (d[p * 4 + 3] < 128 || !cls[p]) BG[p] = 1; else if (cls[p] === 3) S0[p] = 1; else if (cls[p] === 4) PT[p] = 1; }
  { const { L } = comps(PT, w, h); for (const P of L) if (P && P.length < 0.004 * M * M) for (const p of P) { PT[p] = 0; S0[p] = 1; } }   // small grey bits on the shirt are shirt
  // the hands, closed (with their own finger lines); they stay exactly as they are
  const dh0 = edt(hm, w, h), t0 = U8(); for (let p = 0; p < n; p++) t0[p] = dh0[p] <= 5 ? 0 : 1; const dh1 = edt(t0, w, h), HD = U8(); for (let p = 0; p < n; p++) HD[p] = hm[p] || (dh1[p] > 5 && !BG[p]) ? 1 : 0;
  // the whole shirt = its pixels + the thin lines inside it
  const R = 0.0075 * M, dS0 = edt(S0, w, h); for (let p = 0; p < n; p++) t0[p] = dS0[p] > R ? 1 : 0; const dc = edt(t0, w, h), S = U8(); for (let p = 0; p < n; p++) S[p] = S0[p] || (dc[p] > R && !BG[p] && !PT[p] && !HD[p]) ? 1 : 0;
  { const { L } = comps(S, w, h); for (const P of L) if (P && P.length < 0.0012 * M * M) for (const p of P) S[p] = 0; const z = U8(), eH = edt(HD, w, h), eP = edt(PT, w, h); for (let p = 0; p < n; p++) z[p] = S[p] || HD[p] || PT[p] ? 0 : 1; for (const P of comps(z, w, h).L) if (P && P.length < 0.0007 * M * M && P.every((p) => eP[p] > 0.01 * M) && (P.some((p) => BG[p]) || P.every((p) => eH[p] > 0.004 * M))) for (const p of P) { S[p] = S0[p] = 1; BG[p] = 0; cls[p] = 3; for (let j = 0; j < 3; j++) d[p * 4 + j] = top[j]; d[p * 4 + 3] = 255; } else if (P && P.length < 0.0026 * M * M && P.some((p) => BG[p]) && P.every((p) => eH[p] > 0.02 * M && eP[p] > 0.02 * M)) for (const p of P) { S[p] = 1; BG[p] = 0; cls[p] = 1; for (let j = 0; j < 3; j++) d[p * 4 + j] = ink[j]; d[p * 4 + 3] = 255; } }   // the pinhole between arm and body closes
  // the inner lines (arm / body, hem, cuffs), also the hair-thin parts: everything thin that is much darker than the cloth around it
  const bg0 = edt(BG, w, h), V = new Float32Array(n); for (let p = 0; p < n; p++) V[p] = S[p] ? max(d[p * 4], d[p * 4 + 1], d[p * 4 + 2]) : 255; const VC = box(box(V, w, h, 5, true), w, h, 5, false), LN = U8(); for (let p = 0; p < n; p++) if (S[p] && bg0[p] > 2.6 * ow && (V[p] < 0.74 * VC[p] || cls[p] === 1)) LN[p] = 1;
  let ST = strokes(LN, w, h, 0.03 * M);
  // a point on the sleeve at the wrist of a hand: near the palm, on the hand's own shoulder side (R = left in the picture, the clips face right), in a real piece of cloth (never a crumb between fingers)
  const seed = (nm, hx, hy, m, wa) => { const X0 = max(0, floor(hx - 0.17 * M)), X1 = min(w - 1, floor(hx + 0.17 * M)), Y0 = max(0, floor(hy - 0.17 * M)), Y1 = min(h - 1, floor(hy + 0.17 * M)), W = X1 - X0 + 1, H3 = Y1 - Y0 + 1, z = new Uint8Array(max(0, W * H3)); for (let y = 0; y < H3; y++) for (let x = 0; x < W; x++) { const p = (y + Y0) * w + x + X0; if (m[p] && !wa[p] && !HD[p]) z[y * W + x] = 1; } const { L } = comps(z, W, H3); let s = -1, best = 1e9;
    for (const P of L) if (P && P.length > 0.0025 * M * M) for (const u of P) { const x = u % W + X0, y = floor(u / W) + Y0, l = hypot(x - hx, y - hy); if (l > 0.17 * M) continue; const e = l + 0.9 * (x - hx) * (nm === 'R' ? 1 : -1); if (e < best) { best = e; s = y * w + x; } } return s; };
  // the raised forearm (hand at the face / in front of the chest): flood the sleeve from the wrist, the lines are walls, inside a tube along the forearm
  const arm = U8(), wall = U8(); for (const L of ST) for (const [x, y] of L) for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) { const p = (round(y) + a) * w + round(x) + b; if (p >= 0 && p < n) wall[p] = 1; } for (let p = 0; p < n; p++) if (cls[p] === 1 && S[p]) wall[p] = 1;
  for (const [nm, [hx, hy]] of hands) { if (hy > N[1] + 0.03 * M || abs(hx - N[0]) > 1.7 * r) continue; const s = seed(nm, hx, hy, S, wall); if (s < 0) continue;
    const g = new Float32Array(n); let F = [s]; g[s] = 1; const P = [s]; while (F.length) { const nx = []; for (const p of F) { if (g[p] > 0.32 * M) continue; for (const u of [p + 1, p - 1, p + w, p - w]) if (u >= 0 && u < n && S[u] && !wall[u] && !g[u]) { g[u] = g[p] + 1; nx.push(u); P.push(u); } } F = nx; }
    let mx = 0, my = 0, c = 0; for (const p of P) if (g[p] > 0.05 * M && g[p] < 0.17 * M) { mx += p % w; my += floor(p / w); c++; } if (!c) continue; mx = mx / c - hx; my = my / c - hy; const l = hypot(mx, my) || 1; mx /= l; my /= l;
    for (const p of P) { const x = p % w - hx, y = floor(p / w) - hy, u = x * mx + y * my, v = abs(x * my - y * mx); if (u > -0.02 * M && v < 0.05 * M) arm[p] = 1; } }
  const dA = edt(arm, w, h); for (let p = 0; p < n; p++) if (dA[p] <= 4 && S[p]) arm[p] = 1;
  if (q.dbg) q.dbg(arm, wall, w, h);
  // the neck: the wide hole of the 3D neck is closed up to our own neck, the shoulders run from the band to the shoulder in one line
  const K = neckBand(N, H, r, nw, ow), ca = cos(K.a), sa = sin(K.a), loc = (x, y) => [(x - K.E[0]) * ca + (y - K.E[1]) * sa, -(x - K.E[0]) * sa + (y - K.E[1]) * ca], wor = (u, v) => [K.E[0] + u * ca - v * sa, K.E[1] + u * sa + v * ca], AT = K.A + K.T * 0.8;
  // the top line of each side: from the band over the shoulder with a gentle fall (0.2), at most 0.34 r lower than the 3D shoulder, fading out down the arm = no puffed-up shoulder
  const TOP = {}; for (const sd of [-1, 1]) { const P0 = wor(sd * AT, 0), Y = {}, sil = (x) => { let y = max(0, floor(N[1] - 1.1 * r)); while (y < N[1] + 1.4 * r && y < h - 1 && !(S[y * w + x] && !arm[y * w + x])) y++; return y; }; let lo = 1e9, end = null, drop = false;
    const ln = (x) => P0[1] + 0.2 * abs(x - P0[0]); let yq = null, xq = null;
    for (let o = 0.6 * r; o < 2.7 * r; o++) { const x = round(N[0] + sd * o); if (x < 1 || x >= w - 1) { end = x - sd; break; } const y = sil(x); if (y < N[1] - 1.02 * r || y > lo + 0.34 * r || y >= N[1] + 1.4 * r - 1) { end = x - sd; drop = y > lo; break; } lo = min(lo, y);
      const tp = 1 - ss((o / r - 1.75) / 0.9), dp = max(0, min(0.34 * r, ln(x) - y)) * tp; Y[x] = y + dp; if (o >= 0.95 * r && xq == null) { xq = x; yq = Y[x]; } }
    { const xs = Object.keys(Y).map(Number), Z = {}, m = round(0.14 * r); for (const x of xs) { let t = 0, c = 0; for (let k = -m; k <= m; k++) if (Y[x + k] != null && Y[x - k] != null) { t += Y[x + k]; c++; } Z[x] = t / c; } Object.assign(Y, Z); if (xq != null) yq = Y[xq]; }
    if (drop && Y[end] != null) for (let k = 1; k < 0.4 * r; k++) { const x = end + sd * k; if (x < 1 || x >= w - 1) break; Y[x] = max(sil(x), Y[end] + 0.25 * k); }
    if (xq == null) { xq = end == null ? round(N[0] + sd * r) : end; yq = Y[xq] ?? P0[1] + 0.2 * r; }
    TOP[sd] = { P0, Q: [xq, yq], Y, end: end ?? xq }; }
  const Yt = (x) => { const sd = x < K.E[0] ? -1 : 1, { P0, Q, Y } = TOP[sd], u = (x - P0[0]) / (Q[0] - P0[0]); return u > 1 ? (Y[x] ?? null) : P0[1] + (Q[1] - P0[1]) * max(0, u); };
  const hole = (x, y) => { const [u, v] = loc(x, y); return abs(u) < K.A && (v < 0 || (u / K.A) ** 2 + (v / K.B) ** 2 < 1); };
  const CUTTED = U8(); for (let x = max(1, floor(N[0] - 2.7 * r)); x <= min(w - 2, N[0] + 2.7 * r); x++) { const yt = Yt(x); if (yt == null) continue; for (let y = max(0, floor(N[1] - 1.3 * r)); y < min(h, N[1] + 0.9 * r); y++) { const p = y * w + x; if (arm[p] || HD[p] || (y < yt ? y < yt - 1.3 * r : abs(x - N[0]) > r && !(S0[p] || cls[p] === 1))) continue; if (y < yt) { if (S[p] || cls[p] === 1 || cls[p] === 3) { S[p] = 0; CUTTED[p] = 1; } } else if (!S[p] && !PT[p]) { S[p] = 1; BG[p] = 0; } } }
  // smooth silhouette (rounder at the shoulders)
  const dHm = edt(HD, w, h);
  const X = U8(); for (let p = 0; p < n; p++) X[p] = S[p] || HD[p] || PT[p] ? 1 : 0; const dX = edt(X, w, h); for (let p = 0; p < n; p++) t0[p] = dX[p] > R ? 1 : 0; const dx = edt(t0, w, h); for (let p = 0; p < n; p++) if (dx[p] > R && !BG[p]) X[p] = 1;
  const sg = 0.0065 * M, SU = U8(), g2 = blur(X, w, h, 0.02 * M); for (let p = 0; p < n; p++) SU[p] = S[p] || HD[p] ? 1 : 0; const gX = blur(X, w, h, sg).map((v, p) => { const x = p % w, y = (p / w) | 0; if (y > N[1] + 1.6 * r || abs(x - N[0]) > 2.7 * r || arm[p]) return v; const yt = Yt(x); if (yt == null) return v; const k = cl(1.6 - abs(y - yt) / (0.25 * r)) * cl(3 * (2.7 - abs(x - N[0]) / r)) * cl((dHm[p] - 0.04 * M) / (0.03 * M)); return v + (g2[p] - v) * k; }), gS = blur(SU, w, h, sg), dS = edt(S, w, h), B = U8(); for (let p = 0; p < n; p++) if (gX[p] > 0.5 && gS[p] > 0.5 * gX[p] && dS[p] < 12) B[p] = 1;
  // the hole of the neck is exact
  { const x0 = max(0, floor(K.E[0] - 1.3 * K.A)), x1 = min(w - 1, K.E[0] + 1.3 * K.A); for (let y = 0; y < min(h, N[1] + 0.5 * r); y++) for (let x = x0; x <= x1; x++) { const p = y * w + x; if (B[p] && !arm[p] && hole(x, y)) { B[p] = 0; CUTTED[p] = 1; } } }
  const dB = edt(B, w, h), nB = U8(); for (let p = 0; p < n; p++) nB[p] = B[p] ? 0 : 1; const dI = edt(nB, w, h);
  // ---- paint ----
  const keep = d.slice(), over = (p, c, a) => { if (a <= 0) return; const i = p * 4, a0 = d[i + 3] / 255, ao = a + a0 * (1 - a); for (let j = 0; j < 3; j++) d[i + j] = (c[j] * a + d[i + j] * a0 * (1 - a)) / ao; d[i + 3] = 255 * ao; };
  const dP = edt(PT, w, h), dHD = edt(HD, w, h); for (let p = 0; p < n; p++) if (S0[p] || CUTTED[p] || (d[p * 4 + 3] && !HD[p] && !PT[p] && dS0[p] < 6 * ow && dHD[p] > 2.4 * ow && dP[p] > 2.4 * ow) || (cls[p] === 1 && dHD[p] > 1.8 * ow && dS0[p] < 2.4 * ow + 2 && dS0[p] <= min(dP[p], dHD[p]) + 1 && !HD[p])) { if (gX[p] >= 0.5 && !B[p] && !CUTTED[p] && dB[p] > 0 && dP[p] < 14) { for (let j = 0; j < 3; j++) d[p * 4 + j] = ink[j]; cls[p] = 1; continue; } d[p * 4 + 3] = 0; cls[p] = 0; }
  for (let p = 0; p < n; p++) { if (B[p]) { over(p, ink, 1); const a = gX[p] < 0.75 ? cl((gX[p] - 0.5) * sg * 2.5 + 0.5) : 1; over(p, top, max(a, dI[p] > 2 ? 1 : 0)); cls[p] = 3; } else if (dB[p] < ow + 1) { const pants = gX[p] >= 0.5 && dP[p] < 8, wd = pants ? 0.55 * ow : ow, a = cl(wd + 0.5 - dB[p]); if (a > 0) { over(p, ink, a); if (a > 0.5) cls[p] = 1; } } }
  // the lines again, as clean strokes: loose wrinkles go, what touches the outline, a hand or another line stays
  const plen = (L) => { let l = 0; for (let i = 1; i < L.length; i++) l += hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); return l; }, ext = (L, e) => { const k = min(12, L.length - 1), a = e ? L[L.length - 1] : L[0], b = e ? L[L.length - 1 - k] : L[k], l = hypot(a[0] - b[0], a[1] - b[1]) || 1, Z = []; for (let t = 2; t < 0.034 * M; t += 2) { const z = [a[0] + (a[0] - b[0]) / l * t, a[1] + (a[1] - b[1]) / l * t], u = round(z[1]) * w + round(z[0]); Z.push(z); if (!B[u]) return Z; } return null; };   // the way on from a line's end to the edge of the shirt (null = it does not get there)
  const near = (x, y, me, e) => { const p = round(y) * w + round(x); if (ext(me, e) || (dHD[p] < 0.03 * M && plen(me) > 0.09 * M)) return 2; for (const L of ST) if (L !== me) for (let i = 0; i < L.length; i += 3) if (hypot(L[i][0] - x, L[i][1] - y) < 0.02 * M) return 1; return 0; }, held = (L) => { const a = near(...L[0], L, 0), b = near(...L[L.length - 1], L, 1), l = plen(L); return (a && b) || (l > 0.045 * M && (a === 2 || b === 2)) || (l > 0.075 * M && (a || b)); };
  const inNeck = (L) => L.filter(([x, y]) => { const [u, v] = loc(x, y); return hypot(u, v) < 0.75 * r && !arm[round(y) * w + round(x)]; }).length > 0.4 * L.length;
  const dA2 = edt(arm, w, h); ST = ST.filter((L) => !inNeck(L) && (plen(L) > 0.115 * M || L.some(([x, y]) => dA2[round(y) * w + round(x)] < 5) || held(L)));
  // the hem: one line parallel to the edge of the shirt over the pants (the clip's own broken hem line goes)
  if (q.ff) ST = ST.filter((L) => plen(L) > 0.11 * M || L.some(([x, y]) => dHD[round(y) * w + round(x)] < 0.08 * M));   // the end of his short sleeve is no line on the long one
  const A = new Float32Array(n), lw = 0.42 * ow, HB = 0.027 * M, dPs = blur(dP.map((v) => min(v, 200)), w, h, 0.006 * M), W2 = U8(); for (const L of ST) for (const [x, y] of L) for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const p = (round(y) + a) * w + round(x) + b; if (p >= 0 && p < n) W2[p] = 1; }
  ST = ST.filter((L) => L.filter(([x, y]) => dP[round(y) * w + round(x)] < 0.06 * M).length < 0.6 * L.length);
  { const g = new Uint16Array(n); let F = []; for (let p = w; p < n - w; p++) if (B[p] && dP[p] < 9 && dHD[p] > 4) { F.push(p); g[p] = 1; } for (let k = 2; k < 1.6 * HB && F.length; k++) { const nx = []; for (const p of F) for (const u of [p + 1, p - 1, p + w, p - w]) if (u >= 0 && u < n && B[u] && !HD[u] && !(W2[u] && dP[u] > 0.06 * M) && !g[u]) { g[u] = k; nx.push(u); } F = nx; } for (let p = 0; p < n; p++) if (g[p]) A[p] = max(A[p], cl(lw + 0.5 - abs(dPs[p] - HB))); }
  // one hard shadow: the body just under an arm that crosses it (light from the upper left)
  { const wl = U8(); for (let p = 0; p < n; p++) wl[p] = W2[p] || (wall[p] && B[p]) ? 1 : 0; const ga = new Float32Array(n).fill(1e9), flood = (F, lab, lim) => { for (const p of F) ga[p] = 0; for (let k = 1; k < lim && F.length; k++) { const nx = []; for (const p of F) for (const u of [p + 1, p - 1, p + w, p - w]) if (u >= 0 && u < n && B[u] && !wl[u] && !HD[u] && ga[u] > k) { ga[u] = k; lab[u] = 1; nx.push(u); } F = nx; } };
    const LA = U8(), LT = U8(), sA = [], sT = []; for (let p = 0; p < n; p++) if (B[p] && !wl[p] && dP[p] < 12 && dHD[p] > 0.03 * M) { sT.push(p); LT[p] = 1; } for (const [nm, [hx, hy]] of hands) { const s = seed(nm, hx, hy, B, wl); if (s >= 0) { sA.push(s); LA[s] = 1; } }
    flood(sT, LT, 0.62 * M); const gt = ga.slice(); ga.fill(1e9); flood(sA, LA, 0.62 * M); const SD = U8(), len = 0.02 * M; for (let p = 0; p < n; p++) { if (!B[p] || HD[p] || wl[p] || !LT[p] || (LA[p] && ga[p] < gt[p])) continue; const x = p % w, y = floor(p / w); let hit = 0; for (let s = 1; s < len + 9; s++) { const X = round(x - 0.3 * s), Yy = y - s; if (X < 0 || Yy < 0) break; const u = Yy * w + X; if (HD[u] && s < len) { hit = 2; break; } if (wl[u]) { if (s < len) hit = 1; continue; } if (hit) { if (!(LA[u] && ga[u] < gt[u])) hit = 0; break; } if (!B[u]) break; } if (hit) SD[p] = 1; }
    for (const P of comps(SD, w, h).L) if (P && P.length < 0.0012 * M * M) for (const p of P) SD[p] = 0; const sm = blur(SD, w, h, 2), sc = top.map((v) => v * 0.78); for (let p = 0; p < n; p++) if (B[p] && sm[p] > 0.2) over(p, sc, cl((sm[p] - 0.5) * 4 + 0.5)); }
   for (const L of ST) { const E2 = L.slice(); for (const e of [0, 1]) { const Z = ext(L, e); if (Z) e ? E2.push(...Z) : E2.unshift(...Z.reverse()); } pen(A, w, h, E2, (u) => lw * min(1, 0.45 + 5 * u, 0.45 + 5 * (1 - u))); }
  for (let p = 0; p < n; p++) if (A[p] > 0 && B[p]) { over(p, ink, A[p]); if (A[p] > 0.5) cls[p] = 1; }
  // the crew-neck band
  const arc = (a, b, u0 = 0, u1 = PI) => Array.from({ length: 41 }, (_, i) => { const t = u0 + (u1 - u0) * i / 40; return wor(a * cos(t), b * sin(t)); }), A2 = new Float32Array(n), band = top.map((v) => v * 0.86);
  for (let y = max(0, floor(K.E[1] - r)); y < min(h, K.E[1] + r); y++) for (let x = max(0, floor(K.E[0] - r)); x < min(w, K.E[0] + r); x++) { const p = y * w + x; if (arm[p] || HD[p]) continue; const [u, v] = loc(x, y); if (v >= -1 && !hole(x, y) && (u / AT) ** 2 + (v / (K.B + K.T)) ** 2 < 1) { over(p, band, 1); cls[p] = 3; } }
  pen(A2, w, h, arc(AT, K.B + K.T), () => 0.42 * ow); pen(A2, w, h, arc(K.A, K.B), () => 0.5 * ow); for (const s of [-1, 1]) pen(A2, w, h, [wor(s * K.A, 0), wor(s * AT, 0)], () => 0.5 * ow);
  for (let p = 0; p < n; p++) if (A2[p] > 0 && !arm[p] && !HD[p]) { over(p, ink, A2[p]); if (A2[p] > 0.5) cls[p] = 1; }
  // the hands on top, with their ink
  for (let p = 0; p < n; p++) { if (HD[p]) { for (let j = 0; j < 4; j++) d[p * 4 + j] = keep[p * 4 + j]; } else if (dHD[p] < ow + 1 && (B[p] || cls[p])) { over(p, ink, cl(0.8 * ow + 0.5 - dHD[p])); if (dHD[p] < 0.8 * ow) cls[p] = 1; } }
  return { arm, K };
}
