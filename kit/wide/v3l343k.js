// kit/wide/v3l343k.js (K15 builder B, 12-22): s343 "What If You Shook a Vending Machine". Old cartoon heads on the slim K13 clip bodies in the old 2D rooms (v3l362k.js is the reference).
// The vending machine is a real 3D box in the plate's own perspective (like the TV in v3l362k): it rocks, tips about its FRONT-BOTTOM edge, lands on his legs; snacks and glass fly.
// SHOT TABLE (filled in as the shots are built; t = word times; every picture continues the last one)
import { S0, ss, cl, lerp, glow, contact, pt, ppm, layer, regPlate, CAST, INK, fitText, PL } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { useClips } from '../lib/clips.js';
import { useHybrid } from '../lib/hybrid.js';
import { loadRegions } from '../lib/hybridbody13.js';
const ANG = ['hall_b', 'class_a', 'hosp_h', 'er2_b', 'street_a'];
const X = await S0('s343-shook-a-vending-machine', ANG);
HTMLImageElement.prototype.decode = async () => {};
const { sin, cos, max, min, PI, abs, atan2, hypot, floor, exp } = Math;
// ---------- the clips ----------
const K = { reach: 'g_reach_34_k13', run: 'g_run_side_k13', sit: 'g_sit_34_k13', up: 'g_arms_up_front_k13', head: 'g_hands_head_front_k13' };
const IDS = [...new Set(Object.values(K))], C = await useClips(X, IDS), BODY = 0.87, HY = useHybrid(C, { flat: true, body: BODY });
await loadRegions(C, IDS.filter((id) => C.meta(id).region));
CAST.hero = { ...REAL_CAST.guyA, hair: 'short', kind: 'tee', top: '#FFC21F', pants: '#27407A' };
const HK = 1.55;
// ---------- small helpers (as in v3l362k) ----------
const rng = (s) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
const back = (u) => { const x = cl(u) - 1; return 1 + 2.4 * x * x * x + 1.4 * x * x; }, popAt = (t, at, len = 0.3) => (t < at ? 0 : back((t - at) / len)), out3 = (u) => 1 - Math.pow(1 - cl(u), 3);
const poly = (g, P, fill, lw = 0, st = INK) => { g.beginPath(); P.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineJoin = 'round'; g.lineWidth = lw; g.strokeStyle = st; g.stroke(); } };
const rr = (g, x, y, w, h, r, fill, lw = 0, st = INK) => { g.beginPath(); g.roundRect(x, y, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = st; g.stroke(); } };
const el = (g, x, y, a, b, r, fill, lw = 0, st = INK) => { g.beginPath(); g.ellipse(x, y, max(0.1, a), max(0.1, b), r, 0, 2 * PI); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = st; g.stroke(); } };
const dim = (hex, k) => { const n = parseInt(hex.slice(1), 16); return `rgb(${[n >> 16, (n >> 8) & 255, n & 255].map((v) => max(0, min(255, Math.round(v * k)))).join(',')})`; };
const U = (fn, t0) => (g, tl, v, t) => fn(g, t ?? t0 + tl, v), F = (fn) => (g, tl, v, t) => fn(g, t, v);
const S3 = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], nz = (a) => { const l = hypot(...a) || 1; return a.map((q) => q / l); };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const AXC = {}, axes = (ang) => AXC[ang] || (AXC[ang] = (() => { const r = X.rayOf(ang, 810, 1440), c = X.rayOf(ang, 811, 1440), Rr = nz([c[0] - r[0], 0, c[2] - r[2]]); return { R: Rr, T: nz([-r[0], 0, -r[2]]), f: r.slice(0, 3) }; })());
function man(ang, id, clip, t0, o) {
  const m = C.meta(clip), k = o.k ?? 1, sp = o.speed ?? 1, tr = o.trim || [0, m.n - 1], lp = o.loop ?? m.loop, len = tr[1] - tr[0] + 1, hold = o.hold || 0, fl = o.flip ? -1 : 1, B = BODY * k, at = o.at.length === 3 ? o.at : C.floorAt(ang, ...o.at);
  const spec = { id, k, flip: !!o.flip, shadow: o.shadow ?? false, clipBelow: o.clipBelow, acts: [[t0, clip, { root: false, trim: tr, speed: sp, loop: lp, hold }]] };
  if (o.travel || o.mps) { const b3 = C.floor3(ang, at[0], at[1]), A = axes(ang), R0 = m.frames[tr[0]].root || [0, 0], R1 = m.frames[tr[1]].root || R0, Rp = m.frames[max(tr[0], tr[1] - 1)].root || R1, step = [R1[0] - R0[0] + R1[0] - Rp[0], R1[1] - R0[1] + R1[1] - Rp[1]];
    spec.path = [[-1, at[0], at[1]]]; for (let i = 0; i < 90; i++) { const c = lp ? floor(i / len) : 0, fr = m.frames[tr[0] + (lp ? i % len : min(i, len - 1))].root || R0, dx = o.mps ? i / m.fps * o.mps : fr[0] - R0[0] + c * step[0], dz = o.mps ? 0 : fr[1] - R0[1] + c * step[1], q = X.proj(ang, S3(S3(b3, A.R, dx * B * fl), A.T, dz * B)); spec.path.push([t0 + hold + i / (m.fps * sp), q[0], q[1]]); }
  } else spec.at = at;
  const P = C.person(ang, spec), mv = o.mv || (() => [0, 0]);
  const fr = (t) => { const g = max(0, floor(max(0, t - t0 - hold) * sp * m.fps + 1e-6)); return m.frames[tr[0] + (lp ? g % len : min(g, len - 1))]; };
  P.toW = (t, q) => { const f = fr(t), og = f.org || m.origin, [gx, gy, gp] = P.groundAt(t), s = B * gp / m.pxPerM, [mx, my] = mv(t); return [gx + (q[0] - og[0]) * s * fl + mx, gy + (q[1] - og[1]) * s + my]; };
  P.handAt = (t, n = 'R') => P.toW(t, fr(t).hands[n]); P.elbowAt = (t, n = 'R') => { const a = fr(t).arms; return a ? P.toW(t, a[n][2]) : null; };
  P.hang = (t, n = 'R') => { const h = P.handAt(t, n), e = P.elbowAt(t, n) || [h[0] - 100 * fl, h[1] + 40]; return atan2(h[1] - e[1], h[0] - e[0]); };
  P.M = (t = t0) => B * P.groundAt(t)[2]; P.fl = fl; P.mv = mv; return P; }
const wear = (P, c, face, o = {}) => HY.wrap(P, { C: c, k: HK, face, move: P.mv, ...o });
const bust = (ang, id, clip, t0, x, y, pp, o = {}) => { const m = C.meta(clip), f = m.frames[(o.trim || [0])[0]], og = f.org || m.origin, s = pp * (o.k ?? 1) * BODY / m.pxPerM, fl = o.flip ? -1 : 1; return man(ang, id, clip, t0, { ...o, at: [x - (f.head[0] - og[0]) * s * fl, y - (f.head[1] - og[1]) * s, pp] }); };

// ---------- flying glass + snack art ----------
const glass = (g, x, y, d, o = {}) => { if (d < 0) return; const r = rng(o.seed || 5), n = o.n || 40, S = o.s || 40, G = o.g ?? 1500; g.save(); g.lineJoin = 'round'; for (let i = 0; i < n; i++) { const a = (o.dir ?? 0) + (r() - 0.5) * (o.wide ?? 6.28), v = (o.v || 700) * (0.25 + r()), sz = S * (0.3 + 1.1 * r() * r()), w = (r() - 0.5) * 16, f = r() * 6.28, dl = (o.late || 0) * r(), e = d - dl, r1 = 0.4 + 0.6 * r(), r2 = 0.4 + 0.6 * r(), c = i % 4; if (e < 0) continue; const z = 1 + (o.grow || 0) * e, px = x + v * cos(a) * e * z, py = y + v * sin(a) * e * z + 0.5 * G * e * e; if (o.floor != null && py > o.floor) continue;
    g.save(); g.translate(px, py); g.rotate(f + w * e); g.scale(z, z * (0.35 + 0.65 * abs(cos(f + w * 1.3 * e)))); poly(g, [[-sz * 0.6, sz * 0.4 * r1], [sz * 0.1, -sz * 0.8], [sz * 0.7 * r2, sz * 0.15], [sz * 0.05, sz * 0.6 * r1]], ['rgba(225,244,255,0.95)', 'rgba(140,205,255,0.92)', 'rgba(70,120,235,0.9)', 'rgba(255,255,255,0.97)'][c], max(2, sz * 0.055)); g.restore(); } g.restore(); };
const SNACK = ['#F5A623', '#E8453C', '#2E86DE', '#F7D84A', '#5DBB63', '#9B59B6', '#FF7F50', '#35C4D0'];
// a snack seen flat on the picture: kind 0 = chip bag (crimped top), 1 = can, 2 = candy bar; s = height in px
const snack2d = (g, kind, col, s) => { g.save(); g.lineJoin = 'round'; const w = s * (kind === 1 ? 0.52 : kind === 2 ? 0.8 : 0.72);
  if (kind === 0) { poly(g, [[-w / 2, s * 0.5], [-w * 0.55, -s * 0.38], [-w * 0.35, -s * 0.5], [-w * 0.18, -s * 0.4], [0, -s * 0.5], [w * 0.18, -s * 0.4], [w * 0.35, -s * 0.5], [w * 0.55, -s * 0.38], [w / 2, s * 0.5]], col, s * 0.05); rr(g, -w * 0.32, -s * 0.12, w * 0.64, s * 0.34, s * 0.06, '#FFF7DC', s * 0.03); el(g, 0, s * 0.05, w * 0.16, s * 0.1, 0, dim(col, 0.8)); }
  else if (kind === 1) { rr(g, -w / 2, -s / 2, w, s, s * 0.1, col, s * 0.05); rr(g, -w / 2, -s * 0.2, w, s * 0.2, 0, '#F4F4F8', 0); el(g, 0, -s / 2, w * 0.46, s * 0.06, 0, '#C9CFDA', s * 0.03); }
  else { rr(g, -w / 2, -s * 0.5, w, s, s * 0.12, col, s * 0.07); rr(g, -w * 0.34, -s * 0.28, w * 0.68, s * 0.56, s * 0.08, '#FFE9B0', 0); }
  g.restore(); };
// flies from (x0, y0): vx, vy in px/s, gravity, bounces on floorY; returns [x, y, rot]
const flight = (x0, y0, vx, vy, d, floorY, G = 2600) => { let x = x0, y = y0, vX = vx, vY = vy, a = 0, w = vx * 0.004; const N = min(260, Math.round(d * 60)); for (let i = 0; i < N; i++) { vY += G / 60; x += vX / 60; y += vY / 60; a += w / 6; if (y > floorY) { y = floorY; vY *= -0.38; vX *= 0.7; w *= 0.7; if (abs(vY) < 60) { vY = 0; vX *= 0.6; } } } return [x, y, a]; };

// ---------- the vending machine: a real box at a floor point, tipping about its front-bottom edge ----------
function VM(ang, o) {
  const A = axes(ang), yaw = o.yaw ?? PI, Y = [0, 1, 0], O = o.p3, W = o.W ?? 0.86, H = o.H ?? 1.62, D = o.D ?? 0.75;
  const n = nz(S3(A.R.map((q) => -q * cos(yaw)), A.T, sin(yaw))), s = nz(S3(A.R.map((q) => q * sin(yaw)), A.T, cos(yaw))), cam = X.rayOf(ang, 810, 1440).slice(3);
  const sg = dot(cross(n.map((q) => -q), Y), s) >= 0 ? 1 : -1, th = o.th || (() => 0), V = { W, H, D, n, s, O, sg };
  const rotab = (t, a, b) => { const q = th(t), ca = cos(q), sa = sin(q); return [a * ca + b * sa, -a * sa + b * ca]; };
  V.P3 = (t, a, b, c) => { const [a2, b2] = rotab(t, a, b), dn = o.dn ? o.dn(t) : 0, dy = o.dy ? o.dy(t) : 0, dc = o.dc ? o.dc(t) : 0; return [O[0] + n[0] * (a2 + dn) + s[0] * (c + dc), O[1] + b2 + dy, O[2] + n[2] * (a2 + dn) + s[2] * (c + dc)]; };
  V.Pj = (t, a, b, c) => X.proj(ang, V.P3(t, a, b, c));
  V.fq = (t, x, y, w = 0) => V.Pj(t, w, y, sg * x);                 // the front face in metres: x to the viewer's right, y up
  V.sq = (t, side, a, b) => V.Pj(t, a, b, side * W / 2);              // a side face: side = +1 (c = +W/2) or -1
  V.base = (t) => V.Pj(t, 0, 0, 0);
  const FACES = [['front', [1, 0, 0], [0, H / 2, 0], [[0, 0, -W / 2], [0, 0, W / 2], [0, H, W / 2], [0, H, -W / 2]]], ['back', [-1, 0, 0], [-D, H / 2, 0], [[-D, 0, W / 2], [-D, 0, -W / 2], [-D, H, -W / 2], [-D, H, W / 2]]],
    ['L', [0, 0, -1], [-D / 2, H / 2, -W / 2], [[-D, 0, -W / 2], [0, 0, -W / 2], [0, H, -W / 2], [-D, H, -W / 2]]], ['R', [0, 0, 1], [-D / 2, H / 2, W / 2], [[-D, 0, W / 2], [0, 0, W / 2], [0, H, W / 2], [-D, H, W / 2]]],
    ['top', [0, 1, 0], [-D / 2, H, 0], [[-D, H, -W / 2], [0, H, -W / 2], [0, H, W / 2], [-D, H, W / 2]]], ['bot', [0, -1, 0], [-D / 2, 0, 0], [[-D, 0, -W / 2], [0, 0, -W / 2], [0, 0, W / 2], [-D, 0, W / 2]]]];
  const COL = { front: '#D32A2A', back: '#8A1A1A', L: '#B52121', R: '#B52121', top: '#E9574B', bot: '#33090A' };
  const slot = (r, c) => { const h = (r * 7 + c * 13 + 3) % 11; return { kind: h % 3 === 2 ? 2 : h % 4 === 1 ? 1 : 0, col: SNACK[(r * 5 + c * 3 + h) % 8] }; };
  const xw0 = -0.38, xw1 = 0.1, yw0 = 0.5, yw1 = 1.42;
  // one snack in the window: tilt rotates about its top-centre (the stuck one hangs off its coil)
  const item = (g, t, r, c, st) => { const sl = slot(r, c), cx = -0.33 + 0.1 * c, y0 = 0.6 + 0.17 * r, hh = sl.kind === 1 ? 0.15 : sl.kind === 2 ? 0.1 : 0.15, ww = sl.kind === 1 ? 0.07 : 0.085;
    const stuck = st.stuck && r === 2 && c === 2, tilt = stuck ? 0.38 + (st.jig || 0) : 0, drop = stuck ? 0.03 : 0, top = y0 + hh - drop;
    const pts = (xs, ys) => { const q = [], ca = cos(tilt), sa = sin(tilt); for (let i = 0; i < xs.length; i++) { const lx = xs[i], ly = ys[i] - hh; q.push(V.fq(t, cx + lx * ca - ly * sa, top + lx * sa + ly * ca, 0.04)); } return q; };
    const lw = 0.0032 * V.Pj(t, 0, 0, 0)[2];
    if (sl.kind === 0) { poly(g, pts([-ww / 2, -ww * 0.55, -ww * 0.3, 0, ww * 0.3, ww * 0.55, ww / 2], [0, hh * 0.9, hh, hh * 0.92, hh, hh * 0.9, 0]), sl.col, lw); poly(g, pts([-ww * 0.32, ww * 0.32, ww * 0.32, -ww * 0.32], [hh * 0.2, hh * 0.2, hh * 0.62, hh * 0.62]), '#FFF7DC', 0); }
    else if (sl.kind === 1) { poly(g, pts([-ww / 2, ww / 2, ww / 2, -ww / 2], [0, 0, hh, hh]), sl.col, lw); poly(g, pts([-ww / 2, ww / 2, ww / 2, -ww / 2], [hh * 0.36, hh * 0.36, hh * 0.62, hh * 0.62]), '#F4F4F8', 0); }
    else { poly(g, pts([-ww / 2, ww / 2, ww / 2, -ww / 2], [0, 0, hh * 0.9, hh * 0.9]), sl.col, lw); poly(g, pts([-ww * 0.34, ww * 0.34, ww * 0.34, -ww * 0.34], [hh * 0.2, hh * 0.2, hh * 0.7, hh * 0.7]), '#FFE9B0', 0); }
    // the coil it hangs from: a dark spiral under every item
    g.strokeStyle = '#1D202C'; g.lineWidth = lw * 1.2; g.beginPath(); for (let i = 0; i <= 6; i++) { const q = V.fq(t, cx - 0.04 + 0.013 * i, y0 - 0.005 + (i % 2 ? 0.014 : 0), 0.05); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } g.stroke(); };
  const front = (g, t, st) => { const q = (x0, x1, y0, y1, w = 0.012) => [V.fq(t, x0, y0, w), V.fq(t, x1, y0, w), V.fq(t, x1, y1, w), V.fq(t, x0, y1, w)], pp = V.Pj(t, 0, 0, 0)[2], lw = 0.0042 * pp;
    poly(g, q(-0.4, 0.4, 1.47, 1.6), '#1B1E2E', lw); poly(g, q(-0.3, -0.02, 1.5, 1.57), '#FFD23F', 0);
    poly(g, q(xw0 - 0.02, xw1 + 0.02, yw0 - 0.02, yw1 + 0.02), '#3A3F52', lw); poly(g, q(xw0, xw1, yw0, yw1), '#181C2C', 0);
    g.save(); g.beginPath(); q(xw0, xw1, yw0, yw1).forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.clip();
    const gone = st.gone || 0; for (let r = 0; r < 5; r++) { poly(g, q(xw0, xw1, 0.58 + 0.17 * r, 0.6 + 0.17 * r, 0.03), '#4A4F63', 0); for (let c = 0; c < 5; c++) { const rr0 = ((r * 5 + c) * 37 % 100) / 100; if (gone > 0 && rr0 < gone && !(st.stuck && r === 2 && c === 2)) continue; item(g, t, r, c, st); } } g.restore();
    if (!st.broken) { poly(g, q(xw0, xw1, yw0, yw1, 0.06), 'rgba(160,205,255,0.13)', 0); poly(g, [V.fq(t, -0.3, yw1, 0.06), V.fq(t, -0.2, yw1, 0.06), V.fq(t, -0.02, yw0, 0.06), V.fq(t, -0.12, yw0, 0.06)], 'rgba(255,255,255,0.2)', 0); poly(g, [V.fq(t, -0.1, yw1, 0.06), V.fq(t, -0.06, yw1, 0.06), V.fq(t, 0.08, yw0, 0.06), V.fq(t, 0.04, yw0, 0.06)], 'rgba(255,255,255,0.14)', 0); }
    else { const R = rng(11); for (let i = 0; i < 16; i++) { const x = xw0 + (xw1 - xw0) * (i + 0.5) / 16, d = 0.03 + 0.05 * R(); poly(g, [V.fq(t, x - 0.02, yw1, 0.05), V.fq(t, x + 0.02, yw1, 0.05), V.fq(t, x, yw1 - d, 0.05)], 'rgba(225,244,255,0.9)', lw * 0.5); poly(g, [V.fq(t, x - 0.02, yw0, 0.05), V.fq(t, x + 0.02, yw0, 0.05), V.fq(t, x, yw0 + d, 0.05)], 'rgba(225,244,255,0.9)', lw * 0.5); } }
    // keypad + display + slots
    poly(g, q(0.15, 0.39, 0.5, 1.42), '#9AA3B8', lw); poly(g, q(0.18, 0.36, 1.22, 1.37, 0.02), '#0F2A1C', lw * 0.7); poly(g, q(0.2, 0.34, 1.27, 1.32, 0.03), st.red ? '#FF4A4A' : '#3CFF8B', 0);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) poly(g, q(0.185 + 0.062 * i, 0.235 + 0.062 * i, 0.6 + 0.12 * j, 0.66 + 0.12 * j, 0.03), '#D8DCE8', lw * 0.5);
    poly(g, q(0.2, 0.34, 0.5, 0.56, 0.02), '#2A2E3C', lw * 0.6); poly(g, q(-0.38, 0.1, 0.08, 0.32, 0.01), '#0C0F1C', lw); poly(g, q(-0.38, 0.1, 0.3, 0.33, 0.015), '#6B7186', 0); };
  const side = (g, t, sd) => { const lw = 0.004 * V.Pj(t, 0, 0, 0)[2]; poly(g, [V.sq(t, sd, -0.12, 1.45), V.sq(t, sd, -0.04, 1.45), V.sq(t, sd, -0.04, 0.12), V.sq(t, sd, -0.12, 0.12)], 'rgba(255,255,255,0.18)', 0);
    if (st0.sticker) { const a0 = -0.5, b0 = 0.95, z = 0.26, P = (a, b) => V.sq(t, sd, a0 - a * z, b0 + b * z); poly(g, [P(-0.5, 0), P(0.5, 0), P(0.5, 1), P(-0.5, 1)], '#FFD23F', lw); poly(g, [P(-0.34, 0.1), P(0.34, 0.1), P(0.34, 0.5), P(-0.34, 0.5)], '#1B1E2E', 0); poly(g, [P(-0.26, 0.16), P(0.1, 0.16), P(0.3, 0.42), P(-0.06, 0.42)], '#FFFFFF', 0); poly(g, [P(0.12, 0.62), P(0.36, 0.62), P(0.36, 0.9), P(0.12, 0.9)], '#E23B3B', 0); } };
  const st0 = { sticker: !!o.sticker };
  V.draw = (g, t, st = {}) => { const q = th(t), ca = cos(q), sa = sin(q), vis = [];
    for (const [id, nl, c, quad] of FACES) { const na = nl[0] * ca + nl[1] * sa, nb = -nl[0] * sa + nl[1] * ca, wn = [n[0] * na + Y[0] * nb + s[0] * nl[2], n[1] * na + Y[1] * nb + s[1] * nl[2], n[2] * na + Y[2] * nb + s[2] * nl[2]], c3 = V.P3(t, ...c), d = dot(wn, [cam[0] - c3[0], cam[1] - c3[1], cam[2] - c3[2]]); if (d > 0) vis.push([id, quad, hypot(cam[0] - c3[0], cam[1] - c3[1], cam[2] - c3[2])]); }
    vis.sort((a, b) => b[2] - a[2]); const lw = 0.0045 * V.Pj(t, 0, 0, 0)[2];
    for (const [id, quad] of vis) { poly(g, quad.map((p) => V.Pj(t, ...p)), COL[id], lw); if (id === 'front') front(g, t, st); if (id === 'L') side(g, t, -1); if (id === 'R') side(g, t, 1); } };
  V.shadow = (g, t) => { const [x, y, p] = V.Pj(t, -D / 2, 0, 0); contact(g, x, y, W * 1.3 * p, 0.3 * p, 0.7); };
  return V; }

export default function spec() {
  const { w } = X, END = X.dur;
  const cam = (t0, t1, a, b, e = (u) => 0.65 * u + 0.35 * ss(u)) => X.KC(t0, [[t0, ...a], [t1, ...b, e]]);
  // ---------- TEST: the machine rocks, tips, lands ----------
  const A = 'hall_b', pivot = [-0.7, 0, -2.2], tR = 0.2, tTip = 2.0, tLand = tTip + 0.7;
  const th = (t) => (t < tTip ? 0.05 * (1 + sin((t - tR) * 9)) : 1.42 * ss((t - tTip) / 0.7) ** 1.6);
  const V = VM(A, { p3: pivot, yaw: PI, th, sticker: true });
  X.shot(A, 0, 1.6, { label: 'T1 rocking', cam: cam(0, 1.6, [800, 1900, 0.8], [820, 1880, 0.88]), people: [], so: { under: U((g, t) => { V.shadow(g, t); V.draw(g, t, { stuck: true }); }, 0) }, fore: [] });
  X.shot(A, 1.6, 2.6, { label: 'T2 tipping', cam: cam(1.6, 2.6, [800, 1900, 0.8], [820, 1880, 0.88]), people: [], so: { under: U((g, t) => { V.shadow(g, t); V.draw(g, t, { stuck: true }); }, 0) }, fore: [] });
  X.shot(A, 2.6, 4.0, { label: 'T3 landed', cam: cam(2.6, 4.0, [800, 1900, 0.8], [820, 1880, 0.88]), people: [], so: { under: U((g, t) => { V.shadow(g, t); V.draw(g, t, { broken: true, gone: 0.8 }); }, 0) }, fore: [] });
  for (const a of ANG) regPlate(a, () => {});
  X.caps({ em: [], yAt: () => 1500 });
  X.S.sort((a, b) => a.t0 - b.t0);
  return X.done({ music: { t0: 0, t1: 4 } });
}
