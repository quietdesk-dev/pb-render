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
const K = { shake: 'g_reach_34_k13', run: 'g_run_side_k13', walk: 'g_walk_side_k13', sit: 'g_sit_34_k13', up: 'g_arms_up_front_k13', head: 'g_hands_head_front_k13', stand: 'g_hold_up_front_k13', lie: 'g_sit_34_k13', fall: 'g_catch_34_k13', lift: 'g_reach_34_k13', bed: 'g_sit_up_bed_front_k13', doc: 'dr_doc_exam_34_k13', over: 'dr_hand_over_side_k13', docx: 'dr_doc_exam_34_k13' };
const IDS = [...new Set(Object.values(K))], C = await useClips(X, IDS), BODY = 0.87, HY = useHybrid(C, { flat: true, body: BODY });
await loadRegions(C, IDS.filter((id) => C.meta(id).region));
CAST.hero = { ...REAL_CAST.guyA, hair: 'short', kind: 'tee', top: '#FFC21F', pants: '#27407A' };
CAST.teachA = { ...REAL_CAST.oldA, kind: 'sweater', top: '#8A6A4A', pants: '#4A4A52' };
CAST.teachB = { ...REAL_CAST.guyC, kind: 'polo', top: '#2E9E6A', pants: '#3D4250' };
CAST.medA = { ...REAL_CAST.guyE, kind: 'tee', top: '#1F3A68', pants: '#1C2233' };
CAST.medB = { ...REAL_CAST.guyB, kind: 'tee', top: '#1F3A68', pants: '#1C2233', hair: 'quiff' };
CAST.doc = { ...REAL_CAST.docA };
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
  V.Pj = (t, a, b, c) => { const q = X.proj(ang, V.P3(t, a, b, c)), d = o.sx ? o.sx(t) : [0, 0]; return [q[0] + d[0], q[1] + d[1], q[2]]; };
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
  const { w } = X, END = X.dur, LO = 8, HI = 14, sel = (i) => i >= LO && i <= HI;
  const W9 = (n, word, fb, k = 0) => { try { return w(n, word, k); } catch (e) { return fb; } };
  const cam = (t0, t1, a, b, e = (u) => 0.65 * u + 0.35 * ss(u)) => X.KC(t0, [[t0, ...a], [t1, ...b, e]]);
  const slide = (t, dx = -150) => X.whip(t, { dx });
  const par = (t0, t1, Am) => (t) => [Am * (0.5 - cl((t - t0) / (t1 - t0))) * 2, 0];
  const hw = (P, t) => 1.63 * HK / BODY * P.headAt(t)[2];
  const hcam = (P, t0, t1, px, sx, sy, k = 1.09, o = {}) => { const d = o.dr ?? 46, f = (t, q, dx) => { const [x, y, r] = P.headAt(t), [mx, my] = P.mv(t), z = max(px * q / hw(P, t), 0.667); return [x + mx + (540 - sx - dx) / z, y + my - 0.45 * r + (960 - sy) / z, z]; }; return X.KC(t0, [[t0, ...f(t0 + 0.03, 1, d)], [t1, ...f(t1 - 0.03, k, -d), (u) => 0.7 * u + 0.3 * ss(u)]]); };
  const A = 'hall_b', pl = (x, z) => X.proj(A, [x, 0, z]);
  // ---------- the words ----------
  const T = { 1: 0, 15: W9(1, 'and', 1.6) - 0.05, 16: W9(1, "here's", 2.8) - 0.05, 2: W9(2, 'his', 3.7) - 0.05, 25: W9(2, 'and', 5.0) - 0.05, 3: W9(3, 'so', 6.3) - 0.04, 35: W9(3, 'grabs', 6.6) - 0.1, 36: W9(3, 'and', 7.6) - 0.05, 4: W9(4, 'the', 8.85) - 0.04, 45: W9(4, 'toward', 10.2) - 0.1,
    5: W9(5, 'it', 11.1) - 0.1, 55: W9(5, 'and', 12.5) - 0.05, 6: W9(6, 'teachers', 14.3) - 0.05, 65: W9(6, 'and', 15.8) - 0.05, 7: W9(7, 'they', 16.7) - 0.05, 75: W9(7, 'paramedics', 18.1) - 0.1, 77: W9(7, 'with', 19.8) - 0.05,
    8: W9(8, 'the', 21.0) - 0.05, 85: W9(8, 'killed', 23.0) - 0.05, 87: W9(8, 'which', 24.2) - 0.05, 9: W9(9, 'before', 26.4) - 0.05, 95: W9(9, 'the', 28.0) - 0.05, 97: W9(9, 'hospital', 29.4) - 0.1 };
  const tFall = T[5] + 0.0, tLand = W9(5, 'down', 12.0) + 0.1, tLean = T[4] + 0.1;
  // ---------- the machine's tilt over the whole story (same angle in every view) ----------
  const rockAmp = (t) => (t < T[36] ? 0.025 : 0.03 + 0.05 * cl((t - T[36]) / (T[4] - T[36])));
  const thStory = (t) => { if (t < T[4]) return rockAmp(t) * (1 + sin((t - T[35]) * 11));
    if (t < tFall) { const u = cl((t - tLean) / (tFall - tLean)); return 0.06 + 0.3 * u ** 1.4 + 0.03 * sin((t - T[4]) * 9) * (1 - u); }
    if (t < tLand) { const v = cl((t - tFall) / (tLand - tFall)); return 0.36 + 1.06 * v * v; }
    const d = t - tLand; return 1.42 + 0.07 * exp(-d * 9) * abs(sin(d * 17)); };
  const thLift = (t) => lerp(1.42, 1.05, ss((t - T[7] - 0.2) / 1.2));
  const dust = (g, x, y, d, s = 1) => { if (d < 0) return; for (let i = 0; i < 12; i++) { const a = PI + (i + 0.5) / 12 * PI, D2 = 380 * s * out3(d / 0.5); g.save(); g.globalAlpha = 0.75 * (1 - cl(d / 0.8)); el(g, x + 1.2 * D2 * cos(a), y + 30 + 0.35 * D2 * sin(a), (70 + 120 * d) * s, (52 + 90 * d) * s, 0, '#E9D9C4', 0); g.restore(); } };
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  // a hero standing at the machine, hands on its front edge: the machine follows his hands
  const hm = (P, t) => { const a = P.handAt(t, 'L'), b = P.handAt(t, 'R'); return mid(a, b); };
  const glued = (mk, P, ex = -0.43, hy = 1.0) => { const tg = mk(null).fq(0, ex, hy, 0.02); return mk((t) => { const h = hm(P, t); return [h[0] - tg[0], 0]; }); };
  const LW = { at: [-0.55, -1.7], yaw: PI - 0.25, hx: 0.1 }, RW = { at: [0.55, -1.9], yaw: 0.25, hx: -0.1 };
  // ---------- 1 FRAME 0 (hall_b) : he shakes the machine ----------
  const heroAt = (side, z, o = {}) => man(A, 'me', o.clip || K.shake, o.t0 ?? 0, { at: pl(side.hx, z), k: o.k ?? 1, flip: side === LW, speed: o.speed ?? 1.15, shadow: true, ...o });
  const mkV = (side, z, th, extra = {}) => (sx) => VM(A, { p3: [side.at[0], 0, z], yaw: side.yaw, th, sx, sticker: true, ...extra });
  const shaking = (side, z, th, o = {}) => { const P = heroAt(side, z, { ...o }), V = glued(mkV(side, z, th), P); return { P, V }; };
  if (sel(1)) { const t0 = 0, t1 = T[15], z = -1.7, fa = (t) => ({ ex: 'angry', mouth: 0.3 + 0.2 * max(0, sin(t * 12)), yaw: 0.7, tilt: 0.06 * sin(t * 10), eyeX: 3 });
    const { P, V } = shaking(LW, z, (t) => 0.05 * (1 + sin((t - 0.2) * 11)), { t0: t0 - 0.25 });
    X.shot(A, t0, t1, { label: '1 frame 0: he shakes a vending machine', cam: cam(t0, t1, [640, 1940, 0.86], [680, 1920, 0.98]), people: [], so: { under: U((g, t) => { V.shadow(g, t); V.draw(g, t, { stuck: true, jig: 0.03 * sin(t * 22) }); }, t0) }, fore: C.fore([wear(P, CAST.hero, fa)]) }); }
  // ---------- 1b "and almost died" : on the floor under the machine (the picture we come back to) ----------
  if (sel(2)) { const t0 = T[15], t1 = T[16], z = -1.9, th = () => 1.42, fa = (t) => ({ ex: 'pain', mouth: 0.6 + 0.2 * sin(t * 11), mouthO: 1, yaw: 0.6, tilt: 0.05 * sin(t * 12), browUp: 1, eyeX: 2 }),
      V = mkV(LW, z, th)(null), P = man(A, 'me', K.lie, t0, { at: pl(LW.hx + 0.9, z), k: 0.85, flip: true, speed: 1, shadow: true });
    X.shot(A, t0, t1, { label: '1b almost died: pinned under the machine', cam: cam(t0, t1, [760, 2050, 0.8], [790, 2020, 0.9]), people: [], so: { under: U((g, t) => { V.shadow(g, t); }, t0) }, fore: [...C.fore([wear(P, CAST.hero, fa)]), F((g, t) => { V.draw(g, t, { broken: true, gone: 0.8 }); dust(g, V.Pj(t, 0, 0, 0)[0] + 300, V.Pj(t, 0, 0, 0)[1], 0.3); })] }); }
  // ---------- 1c "Here's why." : calm, he walks up to the machine ----------
  if (sel(3)) { const t0 = T[16], t1 = T[2], z = -2.6, th = () => 0, V = mkV(LW, z, th)(null), fa = () => ({ ex: 'calm', mouth: 0.05, yaw: 0.8 }), P = man(A, 'me', K.walk, t0, { at: pl(1.3, z), k: 0.85, flip: true, travel: true, speed: 1.0, shadow: true });
    X.shot(A, t0, t1, { label: '1c here is why: he walks up to the machine', cam: cam(t0, t1, [700, 1850, 0.8], [690, 1840, 0.86]), people: [], so: { under: U((g, t) => { V.shadow(g, t); V.draw(g, t, { stuck: true }); }, t0) }, fore: C.fore([wear(P, CAST.hero, fa)]) }); }
  // ---------- 2 "His snack gets stuck" : the window, a bag hanging on its coil ----------
  if (sel(4)) { const t0 = T[2], t1 = T[25], th = (t) => 0.012 * sin((t - t0) * 13) * exp(-(t - t0) * 1.2), V = VM(A, { p3: [0.0, 0, -1.4], yaw: PI / 2, th, sticker: false });
    X.shot(A, t0, t1, { label: '2 his snack is stuck on the coil', cam: cam(t0, t1, [780, 2290, 1.6], [790, 2240, 1.85]), people: [], so: { under: U((g, t) => { V.shadow(g, t); V.draw(g, t, { stuck: true, jig: 0.07 * sin((t - t0) * 17) * exp(-(t - t0) * 0.7) }); }, t0) }, fore: [] }); }
  // ---------- 2b "and he's out of change" : hands on his head, the display blinks 0 ----------
  if (sel(5)) { const t0 = T[25], t1 = T[3], th = () => 0, V = VM(A, { p3: [0.55, 0, -1.4], yaw: PI / 2 + 0.2, th }), fa = (t) => ({ ex: 'sad', mouth: 0.15, yaw: 0.2 * sin(t * 3), tilt: 0.04 * sin(t * 6), browUp: 1 }), P = man(A, 'me', K.head, t0, { at: pl(-0.5, -1.4), k: 0.9, speed: 1.0, shadow: true });
    X.shot(A, t0, t1, { label: "2b out of change (the display blinks red)", cam: cam(t0, t1, [790, 2050, 1.0], [800, 2020, 1.1]), people: [], so: { under: U((g, t) => { V.shadow(g, t); V.draw(g, t, { stuck: true, red: sin(t * 9) > 0 }); }, t0) }, fore: C.fore([wear(P, CAST.hero, fa)]) }); }
  // ---------- 3a "So he grabs the sides" : close on his hands on the machine ----------
  if (sel(6)) { const t0 = T[3], t1 = T[36], z = -1.5, fa = (t) => ({ ex: 'angry', mouth: 0.1, yaw: 0.8, tilt: 0.03 * sin(t * 9), eyeX: 3 }), { P, V } = shaking(LW, z, (t) => 0.02 * sin((t - t0) * 9), { t0: t0 - 0.2, k: 1.0, speed: 1.0 });
    X.shot(A, t0, t1, { label: '3a he grabs the sides', cam: hcam(P, t0, t1, 360, 600, 700, 1.1), people: [], so: { under: U((g, t) => { V.shadow(g, t); V.draw(g, t, { stuck: true }); }, t0) }, fore: C.fore([wear(P, CAST.hero, fa)]) }); }
  // ---------- 3b "and shakes it hard" : the other wall, from further away, the machine bucks ----------
  if (sel(7)) { const t0 = T[36], t1 = T[4], z = -2.4, fa = (t) => ({ ex: 'angry', mouth: 0.35 + 0.3 * max(0, sin(t * 13)), yaw: 0.7, tilt: 0.07 * sin(t * 11), eyeX: 3 }), { P, V } = shaking(RW, z, thStory, { t0: t0 - 0.2, k: 1.0, speed: 1.25 });
    X.shot(A, t0, t1, { label: '3b he shakes it hard (other side)', cam: cam(t0, t1, [880, 1930, 0.82], [860, 1910, 0.92]), people: [], so: { under: U((g, t) => { V.shadow(g, t); V.draw(g, t, { stuck: true, jig: 0.1 * sin(t * 25) }); }, t0) }, fore: C.fore([wear(P, CAST.hero, fa)]) }); }
  // ---------- 4 "The heavy machine starts to tip" : low, the back legs lift ----------
  if (sel(8)) { const t0 = T[4], t1 = T[45], z = -1.6, fa = (t) => ({ ex: 'scared', mouth: 0.3, mouthO: 1, yaw: 0.8, browUp: 1, tilt: 0.04 * sin(t * 12), eyeX: 3 }), { P, V } = shaking(LW, z, thStory, { t0: t0 - 0.2, k: 1.0, speed: 1.0 });
    X.shot(A, t0, t1, { label: '4 the heavy machine starts to tip', cam: cam(t0, t1, [640, 2150, 0.82], [640, 2120, 0.9]), people: [], so: { under: U((g, t) => { V.shadow(g, t); V.draw(g, t, { stuck: true }); }, t0) }, fore: C.fore([wear(P, CAST.hero, fa)]) }); }
  // ---------- 4b "toward him" : it leans over the camera, his face ----------
  if (sel(9)) { const t0 = T[45], t1 = T[5], z = -1.3, V = VM(A, { p3: [0.15, 0, z], yaw: PI / 2, th: (t) => thStory(t) * 0.8, sx: null }), fa = (t) => ({ ex: 'scared', mouth: 0.5, mouthO: 1, yaw: 0.2, browUp: 1, eyeX: 0, eyeY: -2 }), P = man(A, 'me', K.head, t0, { at: pl(0.1, z + 0.9), k: 0.95, speed: 1.2, shadow: true });
    X.shot(A, t0, t1, { label: '4b toward him: the machine leans over us', cam: cam(t0, t1, [800, 2000, 0.9], [800, 1980, 1.05]), people: [], so: { under: U((g, t) => { V.shadow(g, t); V.draw(g, t, { stuck: true }); }, t0) }, fore: C.fore([wear(P, CAST.hero, fa)]) }); }
  // ---------- 5 "It crashes down" : it lands, glass and snacks fly ----------
  if (sel(10)) { const t0 = T[5], t1 = T[55], z = -1.7, V = mkV(LW, z, thStory)(null), fa = (t) => ({ ex: 'shocked', mouth: 0.6, mouthO: 1, yaw: 0.6, browUp: 1 }), P = man(A, 'me', K.lie, t0, { at: pl(LW.hx + 0.9, z), k: 0.85, flip: true, speed: 1, shadow: true, hold: 0.0 });
    const hit = V.Pj(tLand, -0.2, 0, 0);
    X.shot(A, t0, t1, { label: '5 it crashes down', cam: cam(t0, t1, [760, 2050, 0.78], [790, 2030, 0.85]), people: [], so: { under: U((g, t) => { V.shadow(g, t); }, t0) }, fore: [...(P ? C.fore([wear(P, CAST.hero, fa)]) : []), F((g, t) => { V.draw(g, t, { broken: t >= tLand, gone: t >= tLand ? 0.8 : 0, stuck: t < tLand }); const d = t - tLand; dust(g, hit[0] + 250, hit[1], d); if (d >= 0) glass(g, hit[0] + 330, hit[1] - 120, d, { n: 50, seed: 8, dir: -PI / 2, wide: 3.4, v: 900, s: 56, g: 2600, floor: hit[1] + 20 }); })] }); X.shake(tLand, 70, 0.45); }
  // ---------- 5b "and pins his leg to the floor" : close on the leg under the edge ----------
  if (sel(11)) { const t0 = T[55], t1 = T[6], z = -1.7, V = mkV(LW, z, () => 1.42)(null), fa = (t) => ({ ex: 'pain', mouth: 0.7, mouthO: 1, yaw: 0.6, tilt: 0.06 * sin(t * 13), browUp: 1 }), P = man(A, 'me', K.lie, t0, { at: pl(LW.hx + 0.9, z), k: 0.85, flip: true, speed: 1, shadow: true }), hit = V.Pj(t0, -0.2, 0, 0);
    X.shot(A, t0, t1, { label: '5b it pins his leg', cam: cam(t0, t1, [hit[0] + 180, hit[1] - 100, 1.5], [hit[0] + 220, hit[1] - 120, 1.7]), people: [], so: { under: U((g, t) => { V.shadow(g, t); }, t0) }, fore: [...C.fore([wear(P, CAST.hero, fa)]), F((g, t) => { V.draw(g, t, { broken: true, gone: 0.8 }); })] }); }
  // ---------- 6 "Teachers hear him yell" (class_a) ----------
  if (sel(12)) { const AA = 'class_a', t0 = T[6], t1 = T[65], fa = (t) => ({ ex: 'shocked', mouth: 0.4, mouthO: 1, yaw: 0.9 * (t < t0 + 0.5 ? 0 : 1), browUp: 1 }), P = bust(AA, 'me', K.stand, t0, 800, 1300, 1300, { k: 0.9, speed: 1 });
    X.shot(AA, t0, t1, { label: '6 teachers hear him yell (classroom)', cam: hcam(P, t0, t1, 330, 540, 640, 1.12), people: [], fore: C.fore([wear(P, CAST.teachA, fa)]) }); }
  // ---------- 6b "and run in" : two teachers run down the hall ----------
  if (sel(13)) { const t0 = T[65], t1 = T[7], fa = () => ({ ex: 'angry', mouth: 0.3, yaw: 0.9 }), P1 = man(A, 'a', K.run, t0, { at: pl(0.9, -2.2), k: 0.9, flip: true, travel: true, speed: 1.15, shadow: true }), P2 = man(A, 'b', K.run, t0 - 0.2, { at: pl(1.9, -2.5), k: 0.88, flip: true, travel: true, speed: 1.05, shadow: true }), V = mkV(LW, -1.7, () => 1.42)(null);
    X.shot(A, t0, t1, { label: '6b and run in', cam: cam(t0, t1, [820, 1900, 0.8], [700, 1890, 0.9]), people: [], so: { under: U((g, t) => { V.shadow(g, t); V.draw(g, t, { broken: true, gone: 0.8 }); }, t0) }, fore: C.fore([wear(P2, CAST.teachB, fa), wear(P1, CAST.teachA, fa)]) }); }
  // ---------- 7 "They lift it off" ----------
  if (sel(14)) { const t0 = T[7], t1 = T[75], z = -1.7, fa = (t) => ({ ex: 'angry', mouth: 0.4, yaw: 0.8 }), P = man(A, 'a', K.lift, t0, { at: pl(-1.3, z), k: 0.9, speed: 1, shadow: true }), Q = man(A, 'b', K.lift, t0, { at: pl(-0.2, z - 0.2), k: 0.88, flip: true, speed: 1, shadow: true }), V = mkV(LW, z, thLift)(null), hp = P.handAt(t0 + 0.3, 'R'), fh = (t) => ({ ex: 'pain', mouth: 0.5, mouthO: 1, yaw: 0.5 }), H = man(A, 'me', K.lie, t0, { at: pl(LW.hx + 0.9, z), k: 0.85, flip: true, shadow: true });
    X.shot(A, t0, t1, { label: '7 they lift it off', cam: cam(t0, t1, [760, 2030, 0.8], [780, 2010, 0.88]), people: [], so: { under: U((g, t) => { V.shadow(g, t); }, t0) }, fore: [...C.fore([wear(H, CAST.hero, fh)]), F((g, t) => V.draw(g, t, { broken: true, gone: 0.8 })), ...C.fore([wear(P, CAST.teachA, fa), wear(Q, CAST.teachB, fa)])] }); }
  // ---------- the rest is built with the clips that are ready; see the next section ----------
  for (const a of ANG) regPlate(a, () => {});
  X.caps({ em: ['vending', 'died', 'stuck', 'shakes', 'tip', 'crashes', 'pins', 'lift', 'broken', 'killed', 'warning', 'labels', 'chips'], yAt: () => 1500 });
  X.S.sort((a, b) => a.t0 - b.t0);
  return X.done({ music: { t0: 0, t1: T[75] } });
}
