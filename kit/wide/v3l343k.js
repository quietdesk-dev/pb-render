// kit/wide/v3l343k.js (K15 builder B, 12-22): s343 "What If You Shook a Vending Machine". Old cartoon heads on the slim K13 clip bodies in the old 2D rooms (v3l362k.js is the reference).
// The vending machine is a real 3D box in the plate's own perspective (like the TV in v3l362k): it rocks, tips about its FRONT-BOTTOM edge, lands on his legs; snacks and glass fly.
// SHOT TABLE (filled in as the shots are built; t = word times; every picture continues the last one)
import { S0, ss, cl, lerp, glow, contact, pt, ppm, layer, regPlate, CAST, INK, fitText, PL } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { useClips } from '../lib/clips.js';
import { useHybrid } from '../lib/hybrid.js';
import { loadRegions } from '../lib/hybridbody13.js';
const ANG = ['hall_b', 'class_a', 'hosp_h', 'er2_a', 'er2_b', 'street_a', 'clinic_w'];
const X = await S0('s343-shook-a-vending-machine', ANG);
HTMLImageElement.prototype.decode = async () => {};
const { sin, cos, max, min, PI, abs, atan2, hypot, floor, exp } = Math;
// ---------- the clips ----------
const K = { shake: 'g_push_cart_side_k13', push: 'g_push_cart_side_k13', run: 'g_run_side_k13', walk: 'g_walk_side_k13', sit: 'g_sit_34_k13', up: 'g_arms_up_front_k13', head: 'g_hands_head_front_k13', stand: 'g_hold_up_front_k13', lie: 'g_sit_34_k13', fall: 'g_fall_side_k13', catch: 'g_catch_34_k13', lift: 'g_lift_34_k13', bed: 'g_sit_up_bed_front_k13', doc: 'dr_doc_exam_34_k13', over: 'dr_hand_over_side_k13', docx: 'dr_doc_explain_34_k13' };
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
  P.M = (t = t0) => B * P.groundAt(t)[2]; P.fl = fl; P.mv = mv; P.fr = fr; P.foot = (t, n = 'R') => { const f = fr(t), q = f.feet && f.feet[n]; return q ? P.toW(t, [q[0], q[1]]) : null; }; return P; }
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
  const PAL = o.pal || {}, COL = { front: PAL.front || '#D32A2A', back: PAL.back || '#8A1A1A', L: PAL.side || '#B52121', R: PAL.side || '#B52121', top: PAL.top || '#E9574B', bot: '#33090A' };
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
    poly(g, q(0.2, 0.34, 0.5, 0.56, 0.02), '#2A2E3C', lw * 0.6);
    if (o.paper) { const c = [0.02, 1.2], R0 = 0.095, a = 0.12, cc = (ang, r) => V.fq(t, c[0] + r * Math.cos(ang), c[1] + r * Math.sin(ang), 0.07); poly(g, [V.fq(t, -0.3, 1.04, 0.07), V.fq(t, 0.1, 1.06, 0.07), V.fq(t, 0.08, 1.4, 0.07), V.fq(t, -0.32, 1.38, 0.07)], '#FFFFFF', lw); g.strokeStyle = '#E02020'; g.lineWidth = lw * 2.4; g.beginPath(); for (let i = 0; i <= 24; i++) { const p = cc(i / 24 * 2 * Math.PI, 0.11); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } g.stroke(); const p1 = cc(2.4, 0.11), p2 = cc(5.5, 0.11); g.beginPath(); g.moveTo(p1[0], p1[1]); g.lineTo(p2[0], p2[1]); g.stroke(); poly(g, [V.fq(t, -0.2, 1.17, 0.075), V.fq(t, -0.09, 1.17, 0.075), V.fq(t, -0.09, 1.3, 0.075), V.fq(t, -0.2, 1.3, 0.075)], '#1B1E2E', 0); { const a0 = V.fq(t, -0.31, 1.33, 0.08), a1 = V.fq(t, 0.09, 1.33, 0.08); g.save(); g.translate((a0[0] + a1[0]) / 2, (a0[1] + a1[1]) / 2); g.rotate(atan2(a1[1] - a0[1], a1[0] - a0[0])); fitText(g, 'NO SHAKING', 0, 0, Math.abs(a1[0] - a0[0]) * 0.92, 40, { col: '#C01818' }); g.restore(); } } poly(g, q(-0.38, 0.1, 0.08, 0.32, 0.01), '#0C0F1C', lw); poly(g, q(-0.38, 0.1, 0.3, 0.33, 0.015), '#6B7186', 0); };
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
  const W9 = (n, word, fb, k = 0) => { try { return w(n, word, k); } catch (e) { return fb; } };
  const cam = (t0, t1, a, b, e = (u) => 0.65 * u + 0.35 * ss(u)) => X.KC(t0, [[t0, ...a], [t1, ...b, e]]);
  const slide = (t, dx = -150) => X.whip(t, { dx });
  const par = (t0, t1, Am) => (t) => [Am * (0.5 - cl((t - t0) / (t1 - t0))) * 2, 0];
  const hw = (P, t) => 1.63 * HK / BODY * P.headAt(t)[2];
  const hcam = (P, t0, t1, px, sx, sy, k = 1.09, o = {}) => { const d = o.dr ?? 46, f = (t, q, dx) => { const [x, y, r] = P.headAt(t), [mx, my] = P.mv(t), z = max(px * q / hw(P, t), 0.667); return [x + mx + (540 - sx - dx) / z, y + my - 0.45 * r + (960 - sy) / z, z]; }; return X.KC(t0, [[t0, ...f(t0 + 0.03, 1, d)], [t1, ...f(t1 - 0.03, k, -d), (u) => 0.7 * u + 0.3 * ss(u)]]); };
  const A = 'hall_b', H2 = 'hosp_h', pl = (x, z) => X.proj(A, [x, 0, z]), plh = (x, z) => X.proj(H2, [x, 0, z]);
  const track = (P, t0, t1, px, sx, sy, k = 1.06) => X.KC(t0, [0, 1, 2, 3, 4, 5, 6].map((i) => { const u = i / 6, t = t0 + 0.02 + (t1 - t0 - 0.04) * u, [x, y, r] = P.headAt(t), [mx, my] = P.mv(t), z = max(px * lerp(1, k, u) / hw(P, t), 0.667), p = [i === 0 ? t0 : i === 6 ? t1 : t, x + mx + (540 - sx) / z, y + my - 0.45 * r + (960 - sy) / z, z]; if (i) p.push((w) => w); return p; }), false);
  // ---------- the words ----------
  const T = { 15: W9(1, 'and', 1.6) - 0.05, 16: W9(1, "here's", 2.8) - 0.05, 2: W9(2, 'his', 3.6) - 0.05, 3: W9(3, 'so', 6.1) - 0.04, 35: W9(3, 'and', 7.55) - 0.05, 4: W9(4, 'the', 8.7) - 0.04, 45: W9(4, 'toward', 10.0) - 0.1,
    5: W9(5, 'it', 10.9) - 0.04, 55: W9(5, 'and', 12.45) - 0.05, 6: W9(6, 'teachers', 13.8) - 0.05, 65: W9(6, 'and', 15.4) - 0.05, 7: W9(7, 'they', 15.95) - 0.05, 75: W9(7, 'paramedics', 17.6) - 0.1, 77: W9(7, 'with', 18.8) - 0.05,
    8: W9(8, 'the', 19.75) - 0.05, 85: W9(8, 'killed', 22.0) - 0.05, 87: W9(8, 'which', 23.2) - 0.05, 9: W9(9, 'before', 25.0) - 0.05, 95: W9(9, 'the', 26.9) - 0.05, 97: W9(9, 'hospital', 28.3) - 0.1 };
  const tFall = T[5], tLand = W9(5, 'down', 12.0) + 0.05;
  // ---------- one tilt for the machine over the whole story (the same angle in every view) ----------
  const thStory = (t) => { if (t < T[4]) return (0.025 + 0.05 * cl((t - T[35]) / (T[4] - T[35]))) * (1 + sin((t - T[3]) * 11));
    if (t < tFall) { const u = cl((t - T[4] - 0.1) / (tFall - T[4] - 0.1)); return 0.06 + 0.3 * u ** 1.4 + 0.03 * sin((t - T[4]) * 9) * (1 - u); }
    if (t < tLand) { const v = cl((t - tFall) / (tLand - tFall)); return 0.36 + 1.06 * v * v; }
    const d = t - tLand; return 1.42 + 0.07 * exp(-d * 9) * abs(sin(d * 17)); };
  const thLift = (t) => lerp(1.42, 0.95, ss((t - T[7] - 0.15) / 1.4));
  const dust = (g, x, y, d, s = 1) => { if (d < 0) return; for (let i = 0; i < 12; i++) { const a = PI + (i + 0.5) / 12 * PI, D2 = 380 * s * out3(d / 0.5); g.save(); g.globalAlpha = 0.75 * (1 - cl(d / 0.8)); el(g, x + 1.2 * D2 * cos(a), y + 30 + 0.35 * D2 * sin(a), (70 + 120 * d) * s, (52 + 90 * d) * s, 0, '#E9D9C4', 0); g.restore(); } };
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const hm = (P, t) => mid(P.handAt(t, 'L'), P.handAt(t, 'R'));
  const glued = (mk, P, ex = -0.43, hy = 1.0) => { const tg = mk(null).fq(0, ex, hy, 0.02); return mk((t) => { const h = hm(P, t); return [h[0] - tg[0], 0]; }); };
  const LW = { at: [-0.55, -1.7], yaw: PI - 0.25, hx: 0.1 }, RW = { at: [0.55, -1.9], yaw: 0.25, hx: -0.1 };
  const mkV = (side, z, th, extra = {}) => (sx) => VM(A, { p3: [side.at[0], 0, z], yaw: side.yaw, th, sx, sticker: true, ...extra });
  const shaking = (side, z, th, o = {}) => { const P = man(A, 'me', o.clip || K.shake, o.t0 ?? 0, { at: pl(side.hx, z), k: o.k ?? 1, flip: side === LW, speed: 0.02, loop: false, shadow: true }), V = glued(mkV(side, z, th), P); return { P, V }; };
  const mach = (V, st = {}) => U((g, t) => { V.shadow(g, t); V.draw(g, t, st); }, 0);
  // ---------- 1 FRAME 0 (hall_b) : he shakes the machine ----------
  { const t0 = 0, t1 = T[15], z = -1.7, fa = (t) => ({ ex: 'angry', mouth: 0.3 + 0.2 * max(0, sin(t * 12)), yaw: 0.7, tilt: 0.06 * sin(t * 10), eyeX: 3 }), { P, V } = shaking(LW, z, (t) => 0.05 * (1 + sin((t - 0.2) * 11)), { t0: t0 - 0.25 });
    X.shot(A, t0, t1, { label: '1 frame 0: he shakes a vending machine', cam: hcam(P, t0, t1, 330, 560, 760, 1.12), people: [], so: { under: U((g, t) => { V.shadow(g, t); V.draw(g, t, { stuck: true, jig: 0.03 * sin(t * 22) }); }, t0) }, fore: C.fore([wear(P, CAST.hero, fa)]) }); }
  // ---------- 2 "and almost died" (er2_a) : the hospital bed, his leg in a big cast on pillows ----------
  { const AA = 'er2_a', t0 = T[15], t1 = T[16], fa = (t) => ({ ex: sin(t * 5) > 0.2 ? 'scared' : 'pain', mouth: 0.2, mouthO: 1, yaw: -0.35, tilt: -0.07 + 0.04 * sin(t * 4), eyeX: -2, eyeY: 1, browUp: 1 }), P = bust(AA, 'me', K.bed, t0, 760, 1790, 1464, { k: 0.95, speed: 0.9, clipBelow: 2350, mv: par(t0, t1, 12) });
    X.shot(AA, t0, t1, { label: '2 almost died: in a hospital bed, leg in a cast', cam: hcam(P, t0, t1, 330, 600, 620, 1.1), people: [], fore: [...C.fore([wear(P, CAST.hero, fa)], [F((g, t) => { const s = 1 + 0.02 * sin(t * 7); g.save(); g.translate(1010, 2420); g.rotate(-0.42); for (const [c, lw] of [[INK, 12], ['#F7F7FB', 0]]) { rr(g, -330 * s, -80, 660 * s, 160, 70, c, 0); } rr(g, -330 * s, -80, 660 * s, 160, 70, '#F7F7FB', 9); g.strokeStyle = 'rgba(120,130,170,0.35)'; g.lineWidth = 6; for (const x of [-190, -60, 70, 200]) { g.beginPath(); g.moveTo(x, -78); g.lineTo(x + 18, 78); g.stroke(); } el(g, 350, 8, 70, 64, 0, '#E9C9A5', 8); g.restore(); }), layer(AA, 'blanket'), layer(AA, 'rails')])] }); }
  // ---------- 3 "Here's why." (hall_b) : calm, he walks up to the machine ----------
  { const t0 = T[16], t1 = T[2], z = -2.6, V = mkV(LW, z, () => 0)(null), fa = () => ({ ex: 'calm', mouth: 0.05, yaw: 0.8 }), P = man(A, 'me', K.walk, t0, { at: pl(1.3, z), k: 0.85, flip: true, travel: true, speed: 1.0, shadow: true });
    X.shot(A, t0, t1, { label: '3 here is why: he walks up to the machine', cam: hcam(P, t0, t1, 280, 600, 800, 1.1, { dr: 0 }), people: [], so: { under: mach(V, { stuck: true }) }, fore: C.fore([wear(P, CAST.hero, fa)]) }); }
  // ---------- 4 "His snack gets stuck, and he's out of change" [board] : the window up close ----------
  { const t0 = T[2], t1 = T[3], L = t1 - t0, tr = W9(2, 'out', 5.2) - 0.1;
    const bagB = (g, x, y, col, a) => { g.save(); g.translate(x, y); g.rotate(a); poly(g, [[-90, -125], [90, -125], [104, 112], [-104, 112]], col, 9); poly(g, [[-94, -125], [94, -125], [94, -92], [-94, -92]], 'rgba(0,0,0,0.22)', 5); el(g, 0, 8, 52, 44, 0, '#FFFFFF', 6); fitText(g, 'CHIPS', 0, 76, 170, 46, { col: INK }); g.restore(); };
    const coil = (g, x, y, spin) => { g.save(); g.lineCap = 'round'; for (const [c, lw] of [[INK, 17], ['#C9D2E3', 8]]) { g.strokeStyle = c; g.lineWidth = lw; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(x - 80 + i * 40 + 6 * sin(spin), y, 22, 46, 0.25, 0, 2 * PI); g.stroke(); } } g.restore(); };
    const board = (g, u) => { const t = t0 + u * L, d = t - t0, fwd = out3(d / 0.9), wob = sin(d * 15) * exp(-d * 0.9); g.fillStyle = '#D32A2A'; g.fillRect(-60, -60, 1200, 2040); g.save(); g.translate(0, -140);
      rr(g, 70, 190, 940, 1010, 30, '#141A2A', 14);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { if (r === 1 && c === 1) continue; const x = 240 + c * 300, y = 380 + r * 310; bagB(g, x, y, SNACK[(r * 3 + c) % SNACK.length], 0); coil(g, x, y + 105, 0); }
      bagB(g, 540, 690 + 95 * fwd, '#E8C23A', 0.16 + 0.34 * fwd + 0.12 * wob); coil(g, 540, 795, d < 0.9 ? d * 18 : 0);
      poly(g, [[110, 230], [360, 230], [180, 1160], [110, 1160]], 'rgba(255,255,255,0.10)', 0);
      const on = t > tr && sin((t - tr) * 12) > -0.3; rr(g, 190, 1270, 700, 190, 24, '#0E111B', 12); fitText(g, t > tr ? 'NO CHANGE' : 'ITEM STUCK', 540, 1368, 640, 96, { col: t > tr ? (on ? '#FF4B4B' : '#6A2020') : '#49F08A' });
      if (t > tr) { const e = t - tr, y = 1475 + 1400 * e * e; g.save(); g.translate(760, y); g.scale(1, 0.7 + 0.3 * abs(cos(e * 14))); el(g, 0, 0, 52, 52, 0, '#F2C24B', 8); el(g, 0, 0, 30, 30, 0, null, 6, '#B8862B'); g.restore(); } g.restore(); };
    X.board(board, t0, t1, { label: '4 board: the snack snags in the window; no change', bg: '#D32A2A', cam: X.KC(t0, [[t0, 540, 920, 1.0], [t1, 550, 950, 1.12, (u) => u]], false) }); }
  // ---------- 5 "So he grabs the sides" : close on him gripping the machine ----------
  { const t0 = T[3], t1 = T[4], z = -1.5, fa = (t) => ({ ex: 'angry', mouth: 0.1, yaw: 0.8, tilt: 0.03 * sin(t * 9), eyeX: 3 }), { P, V } = shaking(LW, z, (t) => 0.02 * sin((t - t0) * 9) + 0.075 * (1 + sin((t - T[35]) * 14)) * cl((t - T[35]) / 0.25), { t0: t0 - 0.2, speed: 1.2 });
    X.shot(A, t0, t1, { label: '5 he grabs the sides', cam: hcam(P, t0, t1, 330, 560, 700, 1.12), people: [], so: { under: mach(V, { stuck: true, jig: 0.05 * sin(t0 * 25) }) }, fore: C.fore([wear(P, CAST.hero, fa)]) }); }
  // ---------- 7 "The heavy machine starts to tip" [board] : side view, no people ----------
  { const t0 = T[4], t1 = T[45], L = t1 - t0;
    const board = (g, u) => { const t = t0 + u * L, G = g.createRadialGradient(540, 900, 80, 540, 900, 1300); G.addColorStop(0, '#7FC8F0'); G.addColorStop(1, '#2A6AA8'); g.fillStyle = G; g.fillRect(-60, -60, 1200, 2040); g.fillStyle = '#5B6B88'; g.fillRect(-60, 1500, 1200, 500); g.fillStyle = '#7B8BA8'; g.fillRect(-60, 1500, 1200, 24);
      const th = 0.04 * sin((t - t0) * 18) + 0.55 * out3(u) ** 1.6, px = 560, py = 1500; g.save(); g.translate(px, py); g.rotate(th); rr(g, -270, -980, 540, 980, 28, '#D32A2A', 12); rr(g, -220, -900, 340, 520, 14, '#222A3A', 8); for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) rr(g, -205 + c * 80, -885 + r * 125, 64, 100, 8, SNACK[(r * 4 + c) % SNACK.length], 4); rr(g, 150, -900, 90, 360, 10, '#A9B1C0', 6); rr(g, -220, -300, 340, 120, 10, '#0E111B', 6); poly(g, [[-200, -980], [200, -1000], [260, -980], [-260, -960]], '#E9574B', 0); g.restore();
      g.save(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 16; g.lineCap = 'round'; g.setLineDash([36, 28]); g.beginPath(); g.arc(px, py, 1040, -PI / 2 + 0.02, -PI / 2 + 0.75 * out3(u) + 0.35); g.stroke(); g.restore(); const q = popAt(t, t0 + 0.15, 0.3); g.save(); g.translate(380, 300); g.scale(q, q); fitText(g, 'HEAVY', 0, 0, 560, 150, { col: '#FFD11F', stroke: INK }); g.restore(); };
    X.board(board, t0, t1, { label: '7 board: the heavy machine tips (side view, no people)', bg: '#2A6AA8', cam: X.KC(t0, [[t0, 540, 930, 1.0], [t1, 560, 960, 1.12, (u) => u]], false) }); X.shake(t1 - 0.3, 12, 0.2); }
  // ---------- 8 "toward him" : through his eyes, the machine leans over the camera ----------
  { const t0 = T[45], t1 = T[5], V = VM(A, { p3: [0.1, 0, -1.2], yaw: PI / 2, th: (t) => thStory(t) * 1.15 });
    X.shot(A, t0, t1, { label: '8 toward him: the machine leans over us', cam: cam(t0, t1, [800, 2350, 1.0], [800, 2300, 1.25]), people: [], so: { under: mach(V, { stuck: true }) }, fore: [] }); X.shake(t1 - 0.12, 14, 0.12); }
  // ---------- 9 "It crashes down" : he lets go, trips, the machine lands on his legs ----------
  { const t0 = T[5], t1 = T[6], z = -1.7, V = mkV(LW, z, thStory)(() => [-420, 0]), tF = tLand - 0.95, fa = (t) => ({ ex: t < tLand ? 'shocked' : 'pain', mouth: 0.6, mouthO: 1, yaw: 0.6, browUp: 1 }), P = man(A, 'me', K.fall, tF, { at: pl(LW.hx, z), k: 0.9, trim: [6, 50], speed: 1.5, shadow: true, mv: (t) => [-420 + 560 * ss(cl((t - tF) / 0.9)), 0] }), hit = V.Pj(tLand, 0, 0, 0);
    X.shot(A, t0, t1, { label: '9 it crashes down on his legs', cam: X.KC(t0, (() => { const [x, y, r] = P.headAt(t1 - 0.03), [mx, my] = P.mv(t1 - 0.03), z = max(280 / hw(P, t1 - 0.03), 0.667), f = [x + mx + (540 - 240) / z, y + my - 0.45 * r + (960 - 640) / z, z]; return [[t0, 880, 2230, 0.75], [tLand, 900, 2240, 0.8, (u) => ss(u)], [tLand + 0.55, ...f, (u) => ss(u)], [t1, f[0] + 20, f[1], f[2] * 1.06, (u) => u]]; })()), people: [], so: { under: U((g, t) => { V.shadow(g, t); }, t0) }, fore: [...C.fore([wear(P, CAST.hero, fa)]), F((g, t) => { V.draw(g, t, { broken: t >= tLand, gone: t >= tLand ? 0.8 : 0, stuck: t < tLand }); const d = t - tLand; dust(g, hit[0] + 300, hit[1], d); if (d >= 0) glass(g, hit[0] + 380, hit[1] - 160, d, { n: 50, seed: 8, dir: -PI / 2, wide: 3.4, v: 900, s: 56, g: 2600, floor: hit[1] + 20 }); })] }); X.shake(tLand, 70, 0.45); }
  // ---------- 11 "Teachers hear him yell" (class_a) ----------
  { const AA = 'class_a', t0 = T[6], t1 = T[65], fa = (t) => ({ ex: 'shocked', mouth: 0.4, mouthO: 1, yaw: t < t0 + 0.5 ? 0 : 0.9, browUp: 1 }), P = bust(AA, 'me', K.stand, t0, 800, 1300, 1300, { k: 0.9, speed: 1 });
    X.shot(AA, t0, t1, { label: '11 teachers hear him yell (classroom)', cam: hcam(P, t0, t1, 330, 540, 640, 1.12), people: [], fore: C.fore([wear(P, CAST.teachA, fa)]) }); }
  // ---------- 12 "and run in" (hall_b) : two teachers run down the hall ----------
  { const t0 = T[65], t1 = T[7], fa = () => ({ ex: 'angry', mouth: 0.3, yaw: 0.9 }), P1 = man(A, 'a', K.run, t0, { at: pl(1.0, -1.0), k: 0.9, flip: true, travel: true, speed: 0.45, shadow: true }), P2 = man(A, 'b', K.run, t0 - 0.2, { at: pl(2.1, -1.2), k: 0.88, flip: true, travel: true, speed: 0.42, shadow: true }), V = mkV(LW, -1.7, () => 1.42)(() => [-420, 0]);
    X.shot(A, t0, t1, { label: '12 and run in', cam: cam(t0, t1, [820, 1880, 1.25], [700, 1870, 1.35]), people: [], so: { under: mach(V, { broken: true, gone: 0.8 }) }, fore: C.fore([wear(P2, CAST.teachB, fa), wear(P1, CAST.teachA, fa)]) }); }
  // ---------- 13 "They lift it off" : the slab rises off his legs; his face ----------
  { const t0 = T[7], t1 = T[75], z = -1.7, V = mkV(LW, z, thLift)(() => [-420, 0]), fh = (t) => ({ ex: t < t0 + 1.0 ? 'pain' : 'sad', mouth: 0.4, mouthO: 1, yaw: 0.6, browUp: 1 }), H = man(A, 'me', K.fall, t0 - 2.2, { at: pl(LW.hx, z), k: 0.9, trim: [30, 55], speed: 1, shadow: true, mv: () => [140, 0] }), c0 = V.Pj(t0, 0, V.H, 0), fl = () => ({ ex: 'angry', mouth: 0.3, yaw: 0.8 }), L1 = man(A, 'a', K.lift, t0 - 0.3, { at: pl(-0.45, -1.35), k: 0.9, flip: false, speed: 0.8, loop: false, shadow: true }), L2 = man(A, 'b', K.lift, t0 - 0.15, { at: pl(0.2, -1.15), k: 0.9, flip: false, speed: 0.8, loop: false, shadow: true });
    X.shot(A, t0, t1, { label: '13 they lift it off (it rises off his legs)', cam: cam(t0, t1, [c0[0] + 330, c0[1] + 330, 0.8], [c0[0] + 350, c0[1] + 300, 0.85]), people: [], so: { under: U((g, t) => { V.shadow(g, t); }, t0) }, fore: [...C.fore([wear(H, CAST.hero, fh)]), F((g, t) => V.draw(g, t, { broken: true, gone: 0.8 })), ...C.fore([wear(L1, CAST.teachA, fl), wear(L2, CAST.teachB, fl)])] }); }
  // ---------- wheelchair (drawn around the seated hero; he rolls on it) ----------
  const chair = (P, t, d = 1) => { const [hx, hy] = P.headAt(t), M = P.M(t), [mx, my] = P.mv(t), x = hx + mx - 0.05 * M * d, y = hy + my + 0.92 * M; return { x, y, M, d }; };
  const chairBack = (g, c, t, spin) => { const { x, y, M, d } = c; g.save(); g.translate(x, y); g.lineCap = 'round'; for (const [col, lw] of [[INK, 17], ['#7C879E', 9]]) { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(-0.28 * M * d, -0.55 * M); g.lineTo(-0.3 * M * d, 0.02 * M); g.stroke(); g.beginPath(); g.moveTo(-0.3 * M * d, -0.55 * M); g.lineTo(-0.52 * M * d, -0.62 * M); g.stroke(); } rr(g, -0.34 * M, -0.52 * M, 0.1 * M, 0.5 * M, 12, '#2E3B5A', 6); g.restore(); };
  const chairFront = (g, c, t, spin) => { const { x, y, M, d } = c, wr = 0.3 * M; g.save(); g.translate(x, y); rr(g, -0.32 * M, 0, 0.62 * M, 0.08 * M, 10, '#2E3B5A', 6); g.translate(-0.05 * M * d, 0.34 * M); el(g, 0, 0, wr, wr, 0, null, 15, INK); el(g, 0, 0, wr, wr, 0, null, 7, '#8E99B0'); g.strokeStyle = '#8E99B0'; g.lineWidth = 4; for (let i = 0; i < 6; i++) { const a = spin + i * PI / 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(wr * cos(a), wr * sin(a)); g.stroke(); } g.restore(); g.save(); g.translate(x + 0.42 * M * d, y + 0.5 * M); el(g, 0, 0, 0.09 * M, 0.09 * M, 0, '#8E99B0', 8); g.restore(); };
  const castLeg = (g, P, t, d = 1) => { const [hx, hy] = P.headAt(t), M = P.M(t), [mx, my] = P.mv(t), x = hx + mx + 0.45 * M * d, y = hy + my + 0.95 * M; g.save(); g.translate(x, y); g.rotate(0.28 * d); rr(g, -0.07 * M, -0.1 * M, 0.2 * M, 0.55 * M, 20, '#F7F7FB', 8); g.strokeStyle = 'rgba(120,130,170,0.4)'; g.lineWidth = 4; for (const k of [0.05, 0.2, 0.35]) { g.beginPath(); g.moveTo(-0.06 * M, k * M); g.lineTo(0.12 * M, (k + 0.03) * M); g.stroke(); } g.restore(); };
  const bag = (g, x, y, s, a = 0) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); poly(g, [[-50, -62], [50, -62], [58, 58], [-58, 58]], '#E8C23A', 7); poly(g, [[-52, -62], [52, -62], [52, -44], [-52, -44]], '#C99A1E', 6); el(g, 0, 4, 28, 24, 0, '#E0262E', 5); fitText(g, 'CHIPS', 0, 30, 90, 26, { col: INK }); g.restore(); };
  // ---------- 14 "and paramedics rush him out with a broken leg" (hosp_h) ----------
  { const t0 = T[75] - 0.1, t1 = T[77], z = -1.8, v = 520, fa = () => ({ ex: 'pain', mouth: 0.3, mouthO: 1, yaw: 0.9 }), fb = () => ({ ex: 'angry', mouth: 0.2, yaw: 0.9 }), D = man(H2, 'a', K.push, t0, { at: plh(-1.0, z), k: 0.9, travel: true, flip: false, speed: 0.8, shadow: true }), P = man(H2, 'me', K.sit, t0, { at: plh(-0.45, z), k: 0.9, speed: 0.01, flip: false, shadow: true, mv: (t) => [D.groundAt(t)[0] - D.groundAt(t0)[0], 0] });
    X.shot(H2, t0, t1, { label: '14 paramedics rush him out (wheelchair)', cam: track(P, t0, t1, 170, 620, 760), people: [], fore: [...C.fore([wear(D, CAST.medA, fb)]), F((g, t) => chairBack(g, chair(P, t), t, 0)), ...C.fore([wear(P, CAST.hero, fa)]), F((g, t) => { const c = chair(P, t); chairFront(g, c, t, (t - t0) * 9); castLeg(g, P, t); })] }); }
  // ---------- 14b "with a broken leg" [board] : the leg bone, a red crack ----------
  { const t0 = T[77], t1 = T[8], L = t1 - t0;
    const board = (g, u) => { const t = t0 + u * L, d = t - t0, k = out3((d - 0.15) / 0.45), pulse = 0.5 + 0.5 * sin(d * 10); g.fillStyle = '#0B2A44'; g.fillRect(-60, -60, 1200, 2040);
      rr(g, 140, 300, 800, 1300, 36, '#061B30', 12);
      const skin = () => { g.beginPath(); g.moveTo(400, 340); g.lineTo(690, 340); g.bezierCurveTo(700, 600, 650, 660, 660, 760); g.bezierCurveTo(680, 960, 600, 1150, 600, 1290); g.bezierCurveTo(610, 1350, 780, 1360, 830, 1440); g.bezierCurveTo(850, 1530, 760, 1540, 640, 1530); g.lineTo(470, 1520); g.bezierCurveTo(420, 1470, 460, 1360, 470, 1290); g.bezierCurveTo(470, 1100, 400, 940, 420, 780); g.bezierCurveTo(430, 640, 400, 520, 400, 340); g.closePath(); };
      skin(); g.fillStyle = 'rgba(120,190,255,0.22)'; g.fill(); g.lineWidth = 10; g.strokeStyle = 'rgba(170,215,255,0.7)'; g.stroke();
      const B = '#E8F6FF'; rr(g, 490, 340, 110, 330, 50, B, 7); el(g, 510, 690, 62, 52, 0, B, 7); el(g, 590, 690, 62, 52, 0, B, 7);
      g.save(); g.translate(-22 * k, -8 * k); poly(g, [[490, 750], [610, 750], [578, 800], [574, 990], [548, 960], [522, 1010], [520, 800]], B, 7); g.restore();
      g.save(); g.translate(34 * k, 14 * k); poly(g, [[522, 1055], [548, 1005], [574, 1035], [566, 1260], [590, 1320], [494, 1320], [520, 1260]], B, 7); g.restore();
      rr(g, 618, 780, 30, 520, 15, B, 6); el(g, 540, 1380, 56, 46, 0, B, 6); el(g, 610, 1440, 70, 34, 0.3, B, 6); for (let n = 0; n < 4; n++) rr(g, 650 + n * 6, 1400 + n * 30, 130, 22, 11, B, 5);
      g.save(); g.globalAlpha = k; g.strokeStyle = '#FF3B3B'; g.lineCap = 'round'; g.lineWidth = 14 + 6 * pulse; for (const a of [-2.7, -2.3, 3.0, 0.0, 0.4, -0.45]) { g.beginPath(); g.moveTo(548 + (100 + 12 * pulse) * cos(a), 1010 + 90 * sin(a)); g.lineTo(548 + (170 + 40 * pulse) * cos(a), 1010 + 160 * sin(a)); g.stroke(); } g.restore();
      fitText(g, 'X-RAY', 540, 200, 600, 110, { col: '#FFFFFF', stroke: INK }); };
    X.board(board, t0, t1, { label: '14b board: the leg bone is broken', bg: '#0B2A44', cam: X.KC(t0, [[t0, 540, 930, 1.0], [t1, 545, 980, 1.14, (u) => u]], false) }); }
  // ---------- 15 "the doctor says machines like this have killed people" (er2_b) ----------
  { const A = 'er2_b', t0 = T[8], t1 = T[85], hp = pt(A, 'head'), hq = ppm(A, 'head'), dp = pt(A, 'doc'), dq = ppm(A, 'doc'), fa = (t) => ({ ex: 'scared', mouth: 0.1, yaw: -0.3, tilt: 0.04 * sin(t * 5), browUp: 1 }), fd = (t) => ({ ex: 'calm', mouth: 0.4 + 0.3 * max(0, sin(t * 11)), yaw: 0.6, tilt: 0.03 * sin(t * 4) }), P = bust(A, 'me', K.bed, t0, hp[0], hp[1], hq, { k: 0.95, speed: 1, neckOver: true }), D = man(A, 'd', K.docx, t0, { at: [dp[0] + 20, pt(A, 'docFeet')[1], dq], k: 0.95, speed: 1, shadow: true });
    X.shot(A, t0, t1, { label: '15 the doctor tells him (er2_b)', cam: cam(t0, t1, [800, 1450, 0.8], [800, 1450, 0.86]), people: [], fore: C.fore([wear(P, CAST.hero, fa, { k: HK }), wear(D, CAST.doc, fd, { k: 1.5 })]) }); }
  // ---------- 16 "...which is why they have warning labels." [board] ----------
  { const t0 = T[85], t1 = T[9], L = t1 - t0, tl = T[87];
    const board = (g, u) => { const t = t0 + u * L; const G = g.createRadialGradient(540, 900, 80, 540, 900, 1300); G.addColorStop(0, '#FFE46A'); G.addColorStop(1, '#C98A0E'); g.fillStyle = G; g.fillRect(-60, -60, 1200, 2040);
      const k = out3((t - t0) / 0.35), s = popAt(t, tl, 0.3); g.save(); g.translate(540, 760); g.scale(k, k); poly(g, [[0, -330], [380, 330], [-380, 330]], '#FFFFFF', 26); poly(g, [[0, -250], [300, 280], [-300, 280]], '#FFD11F', 14);
      g.save(); g.translate(-40, 80); el(g, -60, -70, 38, 38, 0, '#3B2A1A', 8); rr(g, -86, -34, 54, 120, 18, '#E24A4A', 8); g.restore(); const c = ((t - t0) % 1.0) / 1.0, q = c < 0.6 ? (c / 0.6) ** 2 : c < 0.8 ? 1 : 1 - (c - 0.8) / 0.2; g.save(); g.translate(60, 215); g.rotate(-0.95 * q); rr(g, -20, -290, 130, 290, 10, '#D32A2A', 8); rr(g, 0, -260, 80, 120, 6, '#2A2E3C', 5); g.restore(); if (q > 0.97) { g.save(); g.lineCap = 'round'; for (const [col, lw] of [[INK, 20], ['#D32A2A', 10]]) { g.strokeStyle = col; g.lineWidth = lw; for (const a of [-2.6, -1.9, -1.2]) { g.beginPath(); g.moveTo(-100 + 70 * cos(a), 40 + 70 * sin(a)); g.lineTo(-100 + 125 * cos(a), 40 + 125 * sin(a)); g.stroke(); } } g.restore(); } g.restore();
      g.save(); g.translate(540, 1280); g.scale(max(0.01, s), max(0.01, s)); g.rotate(-0.05); rr(g, -420, -120, 840, 240, 28, '#D32A2A', 12); fitText(g, 'WARNING:', 0, -42, 760, 90, { col: '#FFFFFF' }); fitText(g, 'DO NOT TILT', 0, 52, 760, 100, { col: '#FFFFFF' }); g.restore(); };
    X.board(board, t0, t1, { label: '16 board: the warning label', bg: '#C98A0E', cam: X.KC(t0, [[t0, 540, 930, 1.0], [t1, 560, 960, 1.1, (u) => u]], false) }); }
  // ---------- 17 "Before he goes home" (hosp_h) : wheelchair rolling to the exit, doctor beside ----------
  { const t0 = T[9], t1 = T[95], z = -1.6, v = 260, fa = () => ({ ex: 'calm', mouth: 0.05, yaw: 0.9 }), fb = () => ({ ex: 'calm', mouth: 0.1, yaw: 0.9 }), D = man(H2, 'd', K.walk, t0, { at: plh(-0.3, z - 0.1), k: 0.95, travel: true, speed: 0.3, shadow: true }), P = man(H2, 'me', K.sit, t0, { at: plh(-0.9, z), k: 0.9, speed: 0.01, shadow: true, mv: (t) => [D.groundAt(t)[0] - D.groundAt(t0)[0], 0] });
    X.shot(H2, t0, t1, { label: '17 before he goes home (wheelchair out)', cam: track(P, t0, t1, 200, 420, 760), people: [], fore: [...C.fore([wear(D, CAST.doc, fb, { k: 1.5 })]), F((g, t) => chairBack(g, chair(P, t), t, 0)), ...C.fore([wear(P, CAST.hero, fa)]), F((g, t) => { chairFront(g, chair(P, t), t, (t - t0) * 4); castLeg(g, P, t); })] }); }
  // ---------- 18 "the doctor hands him a bag of chips" : the hand-over ----------
  { const t0 = T[95], t1 = T[97], F0 = plh(-0.2, -1.6), pp = F0[2], x0 = F0[0] - 0.5 * pp, y0 = F0[1], y1 = y0 + 0.12 * pp, fa = () => ({ ex: 'shocked', mouth: 0.1, yaw: -0.6, browUp: 1 }), fd = () => ({ ex: 'calm', mouth: 0.1, yaw: 0.6 }), D = man(H2, 'd', K.over, t0, { at: [x0, y0, pp], k: 0.95, trim: [8, 25], loop: false, speed: 1.7, shadow: true }), dh = D.handAt(t0 + 0.75), hh = man(H2, 'me', K.catch, t0, { at: [x0 + 0.97 * pp, y1, pp], flip: true, trim: [7, 14], loop: false, speed: 0.9 }).handAt(t0 + 0.75), P = man(H2, 'me', K.catch, t0, { at: [x0 + 0.97 * pp + dh[0] + 0.17 * pp - hh[0], y1, pp], flip: true, trim: [7, 14], loop: false, speed: 0.9, shadow: true });
    X.shot(H2, t0, t1, { label: '18 the doctor hands him the chips', cam: cam(t0, t1, [x0 + 0.4 * pp, y0 - 0.31 * pp, 686 / pp], [x0 + 0.4 * pp, y0 - 0.3 * pp, 735 / pp]), people: [], fore: [...C.fore([wear(D, CAST.doc, fd, { k: 1.5 }), wear(P, CAST.hero, fa)]), F((g, t) => { const a = D.handAt(t), b = P.handAt(t, 'L'), u = cl((t - t0 - 0.3) / 0.5), x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u) - 28 * sin(u * PI); bag(g, x, y, 0.9); })] }); }
  // ---------- 19 ENDING : the hospital machine behind him (blue, a bag stuck, a paper sign) ----------
  { const t0 = T[97], t1 = END, z = -2.2, V = VM('clinic_w', { p3: [-0.66, 0, -1.6], yaw: PI / 2, th: () => 0, pal: { front: '#2B6CC4', side: '#1F4F96', top: '#4B8BE0', back: '#163A70' }, paper: true }), fa = (t) => ({ ex: 'calm', mouth: 0, yaw: 0.2, tilt: 0.02, eyeX: 0 }), P = bust('clinic_w', 'me', K.stand, t0, 540, 1100, 1250, { k: 1.0, speed: 0.9 });
    X.shot('clinic_w', t0, t1, { label: '19 ending: a bag of chips, and the hospital machine says do not shake', cam: hcam(P, t0, t1, 320, 540, 840, 1.1), people: [], so: { under: U((g, t) => { V.shadow(g, t); V.draw(g, t, { stuck: true }); }, t0) }, fore: [...C.fore([wear(P, CAST.hero, fa)]), F((g, t) => { const h = P.handAt(t, 'R'); bag(g, h[0], h[1] - 20, 1.1, 0.04 * sin(t * 3)); })] }); }
  for (const a of ANG) regPlate(a, () => {});
  X.caps({ em: ['vending', 'died', 'stuck', 'shakes', 'tip', 'crashes', 'pins', 'lift', 'broken', 'killed', 'warning', 'labels', 'chips'], yAt: (t) => ((t >= T[5] && t < T[6]) || (t >= T[7] && t < T[75]) ? 420 : 1500) });
  X.S.sort((a, b) => a.t0 - b.t0);
  return X.done({ music: { t0: 0, t1: T[97] } });
}
