import { S0, ss, cl, lerp, glow, layer, regPlate, CAST, INK, PL } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { useClips } from '../lib/clips.js';
import { useHybrid } from '../lib/hybrid.js';
import { HOLD } from '../lib/hold.js';
import { loadRegions } from '../lib/hybridbody13.js';
const ANG = ["living_a", "store_w", "store_c", "lock_w", "gym_w", "stairs_w", "bus_w", "show_w", "hotel_b", "garage_w", "farm_w", "hwy_a", "police_a", "police_c", "lot_w", "pool_a", "plane_a", "caf_a", "park_w", "museum_w"];
const X = await S0('_k15s343t', ANG);
HTMLImageElement.prototype.decode = async () => {};
const { sin, cos, max, min, PI, abs, atan2, hypot, floor, exp } = Math;
// ---------- the clips ----------
const K = { fall: 'g_sit_fall_side_k13', pull: 'g_pull_chair_side_k13', carry: 'g_carry_side_k13', heads: 'g_hands_head_front_k13', eat: 'g_eat_34_k13', reach: 'g_reach_34_k13', laugh: 'g_laugh_34_k13', stand: 'g_stand_34_k13', gsh: 'g_shocked_front_k13', ssh: 's_shocked_front_k13', walk: 'g_walk_side_k13', lie: 's_lie_awake_34_k13', scr: 'dr_doc_explain_34_screen_k13', sit: 'g_sit_34_k13', ssit: 's_sit_34_k13', hold: 'g_hold_hand_34_k13', sad: 'g_clutch_stomach_34_k13' };
const IDS = [...new Set(Object.values(K))], C = await useClips(X, IDS), BODY = 0.87, HY = useHybrid(C, { flat: true, body: BODY });
await loadRegions(C, IDS.filter((id) => C.meta(id).region));
CAST.hero = { ...REAL_CAST.guyC, hair: 'fade', beard: null, kind: 'tee', top: '#E3262F', pants: '#27355E' };
CAST.pal = { ...REAL_CAST.guyB, hair: 'curly', hairCol: '#E09A2C', brow: '#A8701C', eye: '#2F7BC2', beard: null, freckles: 1, kind: 'tee', top: '#B6E21E', pants: '#5A3A86' };
CAST.kid1 = { ...REAL_CAST.girlA }; CAST.kid2 = { ...REAL_CAST.girlB, top: '#35C8F2' }; CAST.kid3 = { ...REAL_CAST.kidA, s: 1, kind: 'tee', top: '#8E4AF0', pants: '#2F4C82' }; CAST.kid4 = { ...REAL_CAST.girlC, kind: 'tee', top: '#FFFFFF' };
CAST.med1 = { ...REAL_CAST.guyD, hair: 'short', hairCol: '#3B2416', beard: null, glasses: null, kind: 'tee', top: '#1E3E9A', pants: '#141C3A' }; CAST.med2 = { ...REAL_CAST.nurseA, kind: 'tee', top: '#1E3E9A', pants: '#141C3A' };
CAST.doc = { ...REAL_CAST.docB };
const SK = CAST.hero.skin, HK = 1.55;
// ---------- small helpers ----------
const rng = (s) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
const back = (u) => { const x = cl(u) - 1; return 1 + 2.4 * x * x * x + 1.4 * x * x; }, popAt = (t, at, len = 0.3) => (t < at ? 0 : back((t - at) / len)), out3 = (u) => 1 - Math.pow(1 - cl(u), 3);
const poly = (g, P, fill, lw = 0, st = INK) => { g.beginPath(); P.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineJoin = 'round'; g.lineWidth = lw; g.strokeStyle = st; g.stroke(); } };
const rr = (g, x, y, w, h, r, fill, lw = 0, st = INK) => { g.beginPath(); g.roundRect(x, y, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = st; g.stroke(); } };
const el = (g, x, y, a, b, r, fill, lw = 0, st = INK) => { g.beginPath(); g.ellipse(x, y, max(0.1, a), max(0.1, b), r, 0, 2 * PI); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = st; g.stroke(); } };
const dim = (hex, k) => { const n = parseInt(hex.slice(1), 16); return `rgb(${[n >> 16, (n >> 8) & 255, n & 255].map((v) => max(0, min(255, Math.round(v * k)))).join(',')})`; };
const U = (fn, t0) => (g, tl, v, t) => fn(g, t ?? t0 + tl, v), F = (fn) => (g, tl, v, t) => fn(g, t, v);
const VW = { x0: 0, x1: 1620, y0: 0, y1: 2880, z: 1 };
// ---------- people ----------
const S3 = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], nz = (a) => { const l = hypot(...a) || 1; return a.map((q) => q / l); };
const AXC = {}, axes = (ang) => AXC[ang] || (AXC[ang] = (() => { const r = X.rayOf(ang, 810, 1440), c = X.rayOf(ang, 811, 1440), Rr = nz([c[0] - r[0], 0, c[2] - r[2]]); return { R: Rr, T: nz([-r[0], 0, -r[2]]), f: r.slice(0, 3) }; })());
// a clip person: at = [x, y] floor point on the plate (true perspective) or [x, y, ppm]; k = his size in the room; travel = the clip's own steps, scaled with k (feet stay planted)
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
  P.M = (t = t0) => B * P.groundAt(t)[2]; P.fl = fl; P.mv = mv; P.m = m; P.fr = fr; return P; }
// draws on the face: fn(g, c) with the origin in the middle of the head, units = head units, c = x of the face middle
const onFace = (face, fn) => (g, t, q) => { const f = face(t), y = f.yaw ?? 0.5; g.save(); g.translate(q.q.x, q.q.y); g.rotate(q.q.a + (f.tilt || 0)); g.scale(q.q.s, q.q.s); fn(g, 9.9 * y, t); g.restore(); };
// a real laughing mouth (the kit's open mouth is an oval): a = how wide open, 0.15 .. 1; x = middle of the mouth
const grinM = (g, x, a) => { const y = 14.8, h = 5 + 11 * a, D = () => { g.beginPath(); g.moveTo(x - 9.6, y); g.quadraticCurveTo(x, y + 2.8, x + 9.6, y); g.bezierCurveTo(x + 8.4, y + h, x - 8.4, y + h, x - 9.6, y); g.closePath(); }; g.save(); g.lineJoin = 'round'; D(); g.fillStyle = '#4A1418'; g.fill(); g.save(); g.clip(); g.fillStyle = '#FFFFFF'; g.fillRect(x - 11, y - 2, 22, 5.4); if (a > 0.3) { g.fillStyle = '#E0606C'; g.beginPath(); g.ellipse(x, y + 1.02 * h * 0.78, 5.4, 3.2, 0, 0, 7); g.fill(); } g.restore(); D(); g.lineWidth = 1.4; g.strokeStyle = INK; g.stroke(); g.restore(); };
const wear = (P, c, face, o = {}) => { const u0 = o.under, sm = onFace(face, (g, x, t) => { const a = face(t).grin; if (a) grinM(g, x, a); }); return HY.wrap(P, { C: c, k: HK, face, move: P.mv, ...o, under: (g, t, q) => { if (u0) u0(g, t, q); if (face(t).grin) sm(g, t, q); } }); };
// a person from the waist up: the clip's head bone sits at plate (x, y); pp = px per metre there
const bust = (ang, id, clip, t0, x, y, pp, o = {}) => { const m = C.meta(clip), f = m.frames[(o.trim || [0])[0]], og = f.org || m.origin, s = pp * (o.k ?? 1) * BODY / m.pxPerM, fl = o.flip ? -1 : 1; return man(ang, id, clip, t0, { ...o, at: [x - (f.head[0] - og[0]) * s * fl, y - (f.head[1] - og[1]) * s, pp] }); };
// kit/wide/v3rooms.js (room maker, 12-23): TEST ONLY: one person per new room, so we see the feet on the floor, the size and the layers.
export default function spec() {
  const sh = [["living_a", "behindFeet", 0], ["store_w", "standFeet", 0], ["store_c", "standFeet", 0, "counter"], ["lock_w", "standFeet", 0], ["gym_w", "standFeet", 0], ["stairs_w", "midFeet", 0], ["bus_w", "standFeet", 0], ["show_w", "stageFeet", 0, "seats"], ["hotel_b", "seatHip", 1], ["garage_w", "standFeet", 0], ["farm_w", "standFeet", 0], ["hwy_a", "standFeet", 0], ["police_a", "standFeet", 0, "counter"], ["police_c", "standFeet", 0, "bars"], ["lot_w", "standFeet", 0], ["pool_a", "standFeet", 0, "water"], ["plane_a", "seatHip", 1], ["caf_a", "seatHip", 1, "table"], ["park_w", "standFeet", 0], ["museum_w", "standFeet", 0]];
  sh.forEach(([A, p, s, L], i) => { const t0 = i, t1 = i === sh.length - 1 ? X.dur : i + 1, m = PL[A].meta, q = m.points[p], P = man(A, 'me', s ? K.sit : K.stand, t0, { at: [q[0], q[1], m.ppm[p]], k: 0.62, shadow: !s });
    X.shot(A, t0, t1, { label: A, so: {}, cam: X.KC(t0, [[t0, 810, 1440, 0.667], [t1, 810, 1440, 0.67, (u) => u]]), people: [], fore: [...C.fore([wear(P, CAST.hero, () => ({ ex: 'happy', mouth: 0.05, yaw: 0.4, tilt: 0 }))]), ...(L ? [layer(A, L)] : [])] }); });
  for (const a of ANG) regPlate(a, () => {});
  X.caps({ em: [], yAt: () => 1500 }); return X.done({});
}
