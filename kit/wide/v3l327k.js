// kit/wide/v3l327k.js (K15 builder D, 12-22): s327 "What If You Dry Scooped Pre-Workout". Helpers from v3l362k.js (man/bust/wear/hcam/cam/par) + hold.js for the scoop and the sippy cup.
// Old heads on slim K13 bodies; the clip names below are the OLD-body placeholders until READY.txt lists the *_k13 ones (then: sed swap, SLIM turns on hold.js by itself).
// SHOT TABLE (t = word times; every picture about 1-2.4 s; each continues the last one)
//  1  0.0 This guy dry-scooped        kitchen_w  he tips a scoop of powder into his MOUTH (scoop on the lips), powder bursts out in a cloud   push
//  2  .. and landed in the ER         er2_a      the cloud carries on: he lies propped in the ER bed, a puff of powder still leaves his mouth
//  3  .. Here's why                   board      the tub: PRE-WORKOUT, scoop pops, dust puffs
//  4  .. He's late for the gym        hall_b     he runs with the gym bag (the dust trail)
//  5  .. so he swallows a scoop       kitchen_b  seated, scoop on the lips, cloud
//  6  .. with no water                kitchen_b2 the full glass of water beside the tub, untouched
//  7  .. The powder hits his throat   street_b   hand at the throat
//  8  .. and he starts coughing hard  street_w   coughs, dust puffs from the mouth
//  9  .. Some of it slips into lungs  board      lungs, powder drifts in
// 10  .. and his chest burns          living_b   hand on the chest, a glow
// 11  .. Then his heart starts pound  living_a   on the couch, a big heart pounds out of the shirt
// 12  .. His roommate calls 911       living_c   phone at the ear
// 13  .. In the ER, the doctor says   er2_w      the doctor explains
// 14  .. the caffeine and the cough   er2_c      monitor line goes wild, he is in bed
// 15  .. hit him at once              er2_a2     close on the hero, the line jumps
// 16  .. After a night / he's fine    hosp_h     two walk out
// 17  .. The next morning             living_b_day  hero stands, roommate walks in
// 18  .. hands him his pre-workout    living_a_day  roommate hands the sippy cup
// 19  .. in a sippy cup               living_c_day  hero big, sippy cup on his lips
import { S0, ss, cl, lerp, glow, contact, pt, ppm, layer, regPlate, CAST, INK, fitText, PL } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { useClips } from '../lib/clips.js';
import { useHybrid } from '../lib/hybrid.js';
import { loadRegions } from '../lib/hybridbody13.js';
const ANG = ['street_a', 'kitchen_w', 'er2_a', 'hall_b', 'kitchen_b', 'street_b', 'street_w', 'living_b', 'living_a', 'living_c', 'er2_w', 'er2_c', 'hosp_h', 'living_b_day', 'living_a_day', 'living_c_day'];
const X = await S0('s327-dry-scooped-pre-workout', ANG);
HTMLImageElement.prototype.decode = async () => {};
const { sin, cos, max, min, PI, abs, atan2, hypot, floor, exp } = Math;
const K = { drink: 'g_drink_34_k13', eat: 'g_eat_34_k13', run: 'g_run_side_k13', cough: 'g_clutch_chest_34_k13', hface: 'g_hold_face_front_k13', chest: 'g_clutch_chest_34_k13', sit: 'g_sit_34_k13', phone: 'g_hands_head_front_k13', docx: 'dr_doc_exam_34_k13', walk: 'g_walk_side_k13', fwalk: 'g_walk_side_k13', stand: 'g_hold_hand_34_k13', hand: 'g_hold_up_front_k13', pcall: 'g_phone_call_34_k13', lie: 'g_lie_floor_34_k13', give: 'm_hand_over_side_k13', reach: 'g_reach_34_k13', bed: 'g_clutch_stomach_34_k13', hold: 'g_hold_hand_34_k13' };
const SLIM = Object.values(K).every((n) => n.endsWith('_k13'));
const IDS = [...new Set(Object.values(K))], C = await useClips(X, IDS), BODY = 0.87, HY = useHybrid(C, { flat: true, body: BODY });
let HOLD = null; if (SLIM) { await loadRegions(C, IDS.filter((id) => C.meta(id).region)); HOLD = (await import('../lib/hold.js')).HOLD; }
CAST.hero = { ...REAL_CAST.guyA, hair: 'short', kind: 'tee', top: '#FF7A1F', pants: '#27407A' };
CAST.room = { ...REAL_CAST.guyD, glasses: null, kind: 'tee', top: '#2FA45A', pants: '#4A4F5C' };
CAST.doc = { ...REAL_CAST.docA };
const HK = 1.55;
// ---------- helpers (from v3l362k.js) ----------
const rng = (s) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
const back = (u) => { const x = cl(u) - 1; return 1 + 2.4 * x * x * x + 1.4 * x * x; }, popAt = (t, at, len = 0.3) => (t < at ? 0 : back((t - at) / len)), out3 = (u) => 1 - Math.pow(1 - cl(u), 3);
const poly = (g, P, fill, lw = 0, st = INK) => { g.beginPath(); P.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineJoin = 'round'; g.lineWidth = lw; g.strokeStyle = st; g.stroke(); } };
const rr = (g, x, y, w, h, r, fill, lw = 0, st = INK) => { g.beginPath(); g.roundRect(x, y, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = st; g.stroke(); } };
const el = (g, x, y, a, b, r, fill, lw = 0, st = INK) => { g.beginPath(); g.ellipse(x, y, max(0.1, a), max(0.1, b), r, 0, 2 * PI); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = st; g.stroke(); } };
const F = (fn) => (g, tl, v, t) => fn(g, t, v);
const S3 = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], nz = (a) => { const l = hypot(...a) || 1; return a.map((q) => q / l); };
const AXC = {}, axes = (ang) => AXC[ang] || (AXC[ang] = (() => { const r = X.rayOf(ang, 810, 1440), c = X.rayOf(ang, 811, 1440), Rr = nz([c[0] - r[0], 0, c[2] - r[2]]); return { R: Rr, T: nz([-r[0], 0, -r[2]]), f: r.slice(0, 3) }; })());
function man(ang, id, clip, t0, o) {
  const m = C.meta(clip), at = o.at.length === 3 ? o.at : C.floorAt(ang, ...o.at), k = o.k ?? (o.H ? o.H / (1.7 * BODY * at[2]) : 1), sp = o.speed ?? 1, tr = o.trim || [0, m.n - 1], lp = o.loop ?? m.loop, len = tr[1] - tr[0] + 1, hold = o.hold || 0, fl = o.flip ? -1 : 1, B = BODY * k;
  const spec = { id, k, flip: !!o.flip, shadow: o.shadow ?? false, clipBelow: o.clipBelow, acts: [[t0, clip, { root: false, trim: tr, speed: sp, loop: lp, hold }]] };
  if (o.travel || o.mps) { const b3 = C.floor3(ang, at[0], at[1]), A = axes(ang), R0 = m.frames[tr[0]].root || [0, 0], R1 = m.frames[tr[1]].root || R0, Rp = m.frames[max(tr[0], tr[1] - 1)].root || R1, step = [R1[0] - R0[0] + R1[0] - Rp[0], R1[1] - R0[1] + R1[1] - Rp[1]];
    spec.path = [[-1, at[0], at[1]]]; for (let i = 0; i < 90; i++) { const c = lp ? floor(i / len) : 0, fr = m.frames[tr[0] + (lp ? i % len : min(i, len - 1))].root || R0, dx = o.mps ? i / m.fps * o.mps : fr[0] - R0[0] + c * step[0], dz = o.mps ? 0 : fr[1] - R0[1] + c * step[1], q = X.proj(ang, S3(S3(b3, A.R, dx * B * fl), A.T, dz * B)); spec.path.push([t0 + hold + i / (m.fps * sp), q[0], q[1]]); }
  } else spec.at = at;
  const P = C.person(ang, spec), mv = o.mv || (() => [0, 0]);
  const fr = (t) => { const g = max(0, floor(max(0, t - t0 - hold) * sp * m.fps + 1e-6)); return m.frames[tr[0] + (lp ? g % len : min(g, len - 1))]; };
  P.toW = (t, q) => { const f = fr(t), og = f.org || m.origin, [gx, gy, gp] = P.groundAt(t), s = B * gp / m.pxPerM, [mx, my] = mv(t); return [gx + (q[0] - og[0]) * s * fl + mx, gy + (q[1] - og[1]) * s + my]; };
  P.handAt = (t, n = 'R') => P.toW(t, fr(t).hands[n]); P.M = (t = t0) => B * P.groundAt(t)[2]; P.fl = fl; P.mv = mv; return P; }
const wear = (P, c, face, o = {}) => HY.wrap(P, { C: c, k: HK, face, move: P.mv, ...o });
const bust = (ang, id, clip, t0, x, y, pp, o = {}) => { const m = C.meta(clip), f = m.frames[(o.trim || [0])[0]], og = f.org || m.origin, kk = o.k ?? (o.H ? o.H / (1.7 * BODY * pp) : 1), s = pp * kk * BODY / m.pxPerM, fl = o.flip ? -1 : 1; return man(ang, id, clip, t0, { ...o, k: kk, at: [x - (f.head[0] - og[0]) * s * fl, y - (f.head[1] - og[1]) * s, pp] }); };
const DR = 46, hw = (P, t) => 1.63 * HK / BODY * P.headAt(t)[2];
const hcam = (P, t0, t1, px, sx, sy, k = 1.09, o = {}) => { const d = o.dr ?? DR, f = (t, q, dx) => { const [x, y, r] = P.headAt(t), [mx, my] = P.mv(t), z = max(px * q / hw(P, t), 0.667); return [x + mx + (540 - sx - dx) / z, y + my - 0.45 * r + (960 - sy) / z, z]; }; return X.KC(t0, [[t0, ...f(t0 + 0.03, 1, d)], [t1, ...f(t1 - 0.03, k, -d), (u) => 0.7 * u + 0.3 * ss(u)]]); };
const cam = (t0, t1, a, b, e = (u) => 0.65 * u + 0.35 * ss(u)) => X.KC(t0, [[t0, ...a], [t1, ...b, e]]);
const par = (t0, t1, A) => (t) => [A * (0.5 - cl((t - t0) / (t1 - t0))) * 2, 0], fgx = (t0, t1, A) => ({ tf: (t) => ({ dx: A * (0.5 - cl((t - t0) / (t1 - t0))) * 2 }) }), FA = 34, PA = 12;
const hold = { mouthWorld: {} };
// ---------- props (units = cm, see hold.js PROPS) ----------
const dimc = (hex, k) => { const n = parseInt(hex.slice(1), 16); return `rgb(${[n >> 16, (n >> 8) & 255, n & 255].map((v) => max(0, min(255, Math.round(v * k)))).join(',')})`; };
const SCOOP = { name: 'scoop', mouth: [-1.4, -10.8], grip: [0, 3.4], tilt: -0.9, low: -0.2, hull: null, draw: (g, t, { u }) => {
  g.lineJoin = g.lineCap = 'round'; g.lineWidth = 0.7; g.strokeStyle = INK; g.fillStyle = '#D7263D'; g.beginPath(); g.roundRect(-1, -6.5, 2, 13, 0.9); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-3.6, -9.4); g.lineTo(-2.9, -5.6); g.quadraticCurveTo(0, -3.6, 2.9, -5.6); g.lineTo(3.6, -9.4); g.closePath(); g.fillStyle = '#D7263D'; g.fill(); g.stroke();
  g.fillStyle = '#F2C48A'; g.beginPath(); g.moveTo(-3.5, -9.4); g.bezierCurveTo(-3, -13.6, 3, -13.6, 3.5, -9.4); g.quadraticCurveTo(0, -8, -3.5, -9.4); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#FBE3BC'; g.beginPath(); g.ellipse(-0.8, -11.2, 1.3, 0.7, 0, 0, 7); g.fill(); } };
const SIPPY = { name: 'sippyCup', mouth: [-0.4, -11.2], grip: [0, 0.8], tilt: -0.18, low: 0, hull: [[-3.4, -8.5], [-3.6, 6.5], [3.6, 6.5], [3.4, -8.5]], draw: (g, t, { u }) => {
  g.lineJoin = g.lineCap = 'round'; g.lineWidth = 0.7; g.strokeStyle = INK;
  for (const s of [-1, 1]) { g.lineWidth = 1.9; g.beginPath(); g.moveTo(s * 3.5, -3.4); g.bezierCurveTo(s * 8.2, -4.2, s * 8.2, 3.8, s * 3.6, 3.2); g.stroke(); g.strokeStyle = '#FF5FA2'; g.lineWidth = 1.0; g.stroke(); g.strokeStyle = INK; }
  g.lineWidth = 0.7; g.fillStyle = '#7C3AED'; g.beginPath(); g.moveTo(-3.6, -6); g.lineTo(-3.3, 6.5); g.lineTo(3.3, 6.5); g.lineTo(3.6, -6); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#FFF'; g.fillRect(-3.4, -2.2, 6.8, 3.8); g.strokeRect(-3.4, -2.2, 6.8, 3.8); g.fillStyle = '#FF5FA2'; g.beginPath(); g.arc(0, -0.3, 1.2, 0, 7); g.fill();
  g.fillStyle = '#FF9BCB'; g.beginPath(); g.roundRect(-3.9, -8.2, 7.8, 2.8, 1); g.fill(); g.stroke();
  g.fillStyle = '#FFE066'; g.beginPath(); g.moveTo(-1.8, -8.2); g.lineTo(-1.2, -11.2); g.lineTo(1.2, -11.2); g.lineTo(1.8, -8.2); g.closePath(); g.fill(); g.stroke(); } };
// the prop in the hand/mouth: SLIM = hold.js (the hand goes to the prop on the lips); placeholders = old-body fallback (prop interpolated hand -> mouth)
function held(P, o = {}) {
  const u = (g, t, q) => { MP[o.id || 'me'] = [q.mouth, q.hand, q.M, q.q ? q.q.s : 1]; };
  if (SLIM) return { hold: HOLD.atMouth({ prop: P, ...o }), under: u };
  return { under: (g, t, q) => { u(g, t, q); const cm = 0.01 * q.M * (o.size || 1), uu = o.up ? cl(o.up(t)) : q.up, a = (P.low || 0) + ((o.tilt ?? P.tilt) - (P.low || 0)) * uu, mo = P.mouth, gr = P.grip, c = cos(a), s = sin(a), rot = (p) => [p[0] * c - p[1] * s, p[0] * s + p[1] * c];
    const hq = [q.hand[0] - rot(gr)[0] * cm, q.hand[1] - rot(gr)[1] * cm], mq = [q.mouth[0] - rot(mo)[0] * cm, q.mouth[1] - rot(mo)[1] * cm], org = [lerp(hq[0], mq[0], uu), lerp(hq[1], mq[1], uu)]; g.save(); g.translate(...org); g.rotate(a); g.scale(cm, cm); P.draw(g, t, { u: uu, a }); g.restore(); } };
}
const MP = {};
// ---------- the powder cloud: real puffs + specks flying out of the mouth (x, y = the mouth, s = the head size) ----------
const puff = (g, x, y, d, s, seed = 1, n = 22, dir = -0.5) => { if (d < 0) return; const r = rng(seed * 97); g.save(); g.lineJoin = 'round';
  for (let i = 0; i < n; i++) { const a = dir + (r() - 0.5) * 2.6, v = s * (1.2 + 2.6 * r()), R0 = s * (0.22 + 0.38 * r()), life = 0.55 + 0.55 * r(), e = d / life; if (e > 1) continue; const dd = 1 - Math.pow(1 - cl(e * 1.2), 2), px = x + cos(a) * v * dd * life * 0.8, py = y + sin(a) * v * dd * life * 0.8 - s * 0.5 * e * e, rad = R0 * (0.5 + 1.5 * out3(e)); g.globalAlpha = 0.9 * (1 - e * e);
    const col = ['#F6EBD2', '#EAD7B0', '#FFF8E6', '#E2C592'][i % 4]; for (const [ox, oy, k] of [[0, 0, 1], [-0.55, 0.15, 0.7], [0.55, 0.1, 0.72], [0.1, -0.5, 0.65], [-0.2, 0.5, 0.6]]) { g.beginPath(); g.arc(px + ox * rad, py + oy * rad, rad * k, 0, 7); g.fillStyle = col; g.fill(); g.lineWidth = max(2, s * 0.028); g.strokeStyle = 'rgba(130,90,40,0.55)'; g.stroke(); } for (const [ox, oy, k] of [[0, 0, 1], [-0.55, 0.15, 0.7], [0.55, 0.1, 0.72], [0.1, -0.5, 0.65], [-0.2, 0.5, 0.6]]) { g.beginPath(); g.arc(px + ox * rad, py + oy * rad, rad * k - g.lineWidth * 0.4, 0, 7); g.fill(); } }
  for (let i = 0; i < n * 2; i++) { const a = dir + (r() - 0.5) * 3.4, v = s * (2 + 4 * r()), e = d / (0.7 + 0.5 * r()); if (e > 1) continue; g.globalAlpha = 1 - e; g.fillStyle = '#E9CC98'; g.beginPath(); g.arc(x + cos(a) * v * e, y + sin(a) * v * e + s * 1.5 * e * e, s * (0.03 + 0.05 * r()), 0, 7); g.fill(); }
  g.restore(); };
const mouthW = (P, t, id = 'me') => { const m = MP[id]; return m ? P.toW(t, m[0]) : null; };
const face = (f) => (t) => f(t);
// ---------- the gym, painted over the plate: F = floor y of the feet, H = the person's height (plate px) ----------
const gym = (kind, F0, H) => F((g) => { const u = H / 1000, hz = F0 - 0.14 * H; g.save(); g.lineJoin = 'round';
  const W = g.createLinearGradient(0, hz - H * 1.5, 0, hz); W.addColorStop(0, kind === 'lockers' ? '#2F5D8C' : '#5A2E86'); W.addColorStop(1, kind === 'lockers' ? '#5F93C4' : '#9A62C8'); g.fillStyle = W; g.fillRect(-1500, hz - 2600, 4200, 2600);
  g.fillStyle = '#3A3D4A'; g.fillRect(-1500, hz, 4200, 2200); g.strokeStyle = 'rgba(255,255,255,0.10)'; g.lineWidth = 6 * u; for (let i = -8; i < 14; i++) { g.beginPath(); g.moveTo(i * 230 * u, hz); g.lineTo((i * 230 - 260) * u, hz + 700 * u); g.stroke(); }
  if (kind === 'lockers') { const w = 190 * u; for (let i = -8; i < 16; i++) { const x = i * w; rr(g, x + 4 * u, hz - 880 * u, w - 8 * u, 880 * u, 14 * u, i % 2 ? '#E5533D' : '#F06A4A', 7 * u); for (let k = 0; k < 4; k++) rr(g, x + 40 * u, hz - (830 - 30 * k) * u, w - 80 * u, 10 * u, 5 * u, '#7A2418'); rr(g, x + w - 48 * u, hz - 450 * u, 20 * u, 70 * u, 8 * u, '#E8ECF2', 5 * u); } rr(g, -900 * u, hz - 30 * u, 3200 * u, 50 * u, 16 * u, '#C98A4B', 7 * u); }
  else { for (let i = -3; i < 5; i++) rr(g, i * 520 * u, hz - 860 * u, 490 * u, 720 * u, 20 * u, 'rgba(200,232,255,0.55)', 9 * u);
    for (const [x0] of [[-520], [760], [1900]]) { rr(g, x0 * u, hz - 330 * u, 460 * u, 24 * u, 8 * u, '#20222C', 6 * u); rr(g, (x0 + 20) * u, hz - 330 * u, 24 * u, 330 * u, 6 * u, '#20222C'); rr(g, (x0 + 416) * u, hz - 330 * u, 24 * u, 330 * u, 6 * u, '#20222C'); for (let k = 0; k < 3; k++) { const x = (x0 + 40 + 140 * k) * u, y = hz - 380 * u; rr(g, x + 20 * u, y + 18 * u, 80 * u, 22 * u, 8 * u, '#AEB4C2', 5 * u); for (const d of [0, 96]) rr(g, x + d * u, y - 16 * u, 34 * u, 90 * u, 10 * u, '#20222C', 5 * u); } }
    for (const x0 of [230, 1420]) { rr(g, x0 * u, hz - 40 * u, 430 * u, 70 * u, 30 * u, '#20222C', 7 * u); rr(g, (x0 + 380) * u, hz - 430 * u, 34 * u, 400 * u, 10 * u, '#8C93A6', 6 * u); rr(g, (x0 + 320) * u, hz - 480 * u, 160 * u, 80 * u, 18 * u, '#27B5C8', 7 * u); } }
  for (const x0 of [-60, 1180]) { rr(g, x0 * u, hz - 1130 * u, 330 * u, 160 * u, 30 * u, '#FFE23A', 10 * u); fitText(g, 'GYM', (x0 + 165) * u, hz - 1050 * u, 280 * u, 120 * u, { col: INK }); }
  g.restore(); });
const banner = (g, x, y, k, txt, col = '#E8203A') => { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); rr(g, -300, -75, 600, 150, 46, col, 11); fitText(g, txt, 0, 0, 540, 90, { col: '#FFFFFF' }); g.restore(); };
const bag = (P) => F((g, t) => { const [x, y] = P.handAt(t, 'R'), M = P.M(t); g.save(); g.translate(x, y + 0.02 * M); rr(g, -0.17 * M, 0.02 * M, 0.34 * M, 0.2 * M, 0.04 * M, '#27B5C8', 0.014 * M); rr(g, -0.1 * M, -0.01 * M, 0.2 * M, 0.04 * M, 0.02 * M, '#1B8795', 0.01 * M); g.restore(); });
export default function spec() {
  const { w } = X, END = X.dur;
  const T = { 2: w(1, 'landed') - 0.05, 3: w(1, "here's") - 0.05, 4: w(2, 'late') - 0.05, 5: w(2, 'so') - 0.05, 6: w(2, 'with') - 0.05, 7: w(3, 'the') - 0.04, 8: w(3, 'and') - 0.05, 9: w(4, 'some') - 0.05, 10: w(4, 'and') - 0.05, 11: w(5, 'then') - 0.05, 12: w(6, 'his') - 0.05, 13: w(7, 'in') - 0.05, 14: w(7, 'caffeine') - 0.1, 15: w(7, 'hit') - 0.1, 16: w(8, 'after') - 0.05, 17: w(9, 'the') - 0.05, 18: w(9, 'hands') - 0.1, 19: w(9, 'in') - 0.05 };
  const slide = (i) => X.whip(T[i], { dx: -150 });
  // ---------- 1 FRAME 0 (kitchen_w): the dry scoop goes into his mouth, a powder cloud bursts out ----------
  const tCl = 0.85;
  { const A = 'kitchen_w', t0 = 0, t1 = T[2], P = man(A, 'me', K.drink, t0 - 1.0, { at: [560, 2500], H: 1900, speed: 1.0, trim: [4, 40], loop: false, mv: par(t0, t1, PA) }), fa = (t) => ({ ex: t > tCl ? 'shocked' : 'happy', mouth: 0.9, mouthO: 1, yaw: 0.5, tilt: 0.04 * sin(t * 6) });
    const hd = held(SCOOP, { up: (t) => 1 - ss((t - 1.35) / 0.35), tilt: -0.9, lip: [0, 2] });
    X.shot(A, t0, t1, { label: '1 he tips the dry scoop into his mouth (frame 0)', cam: hcam(P, t0, t1, 360, 540, 640, 1.12), people: [], fore: [gym('lockers', 2500, 1900), ...C.fore([wear(P, CAST.hero, fa, hd)]), F((g, t) => { const m = mouthW(P, t); if (m) puff(g, m[0], m[1], t - tCl, 0.9 * P.M(t) * 0.2, 4, 26, -0.3); })] }); }
  // ---------- 2 "and landed in the ER." (er2_a): propped in the ER bed, powder still puffs out ----------
  { const A = 'er2_a', t0 = T[2], t1 = T[3], P = bust(A, 'me', K.bed, t0, 700, 1900, 1464, { k: 0.95, flip: true, trim: [8, 47], speed: 1.2, clipBelow: 2330, mv: par(t0, t1, PA) }); slide(2);
    const fa = (t) => ({ ex: 'scared', mouth: 0.3, mouthO: 1, yaw: 0.55, tilt: 0.06 * sin(t * 7) });
    X.shot(A, t0, t1, { label: '2 and landed in the ER (powder still puffing out)', cam: hcam(P, t0, t1, 360, 600, 600), people: [], fore: [...C.fore([wear(P, CAST.hero, fa, { under: (g, t, q) => { MP.me = [q.mouth, q.hand, q.M, 1]; } })], [layer(A, 'blanket'), layer(A, 'rails', fgx(t0, t1, FA))]), F((g, t) => { const m = mouthW(P, t); if (m) { puff(g, m[0], m[1], (t - t0) * 0.7, 0.06 * P.M(t) * 0.9, 7, 12, -0.2 - 0.3 * 0); } })] }); }
  // ---------- 3 "Here's why." [board]: the tub, scoop pops, dust ----------
  { const t0 = T[3], t1 = T[4], tub = (g, tl) => { const G = g.createRadialGradient(540, 900, 80, 540, 960, 1300); G.addColorStop(0, '#9B6BFF'); G.addColorStop(0.6, '#5B2FD8'); G.addColorStop(1, '#25106E'); g.fillStyle = G; g.fillRect(-60, -60, 1200, 2040);
      g.save(); g.translate(540, 1100 + 14 * sin(tl * 5)); g.rotate(-0.04); const bw = 560, bh = 760; rr(g, -bw / 2, -bh / 2, bw, bh, 50, '#FFFFFF', 12); rr(g, -bw / 2 + 12, -bh / 2 + 150, bw - 24, bh - 300, 0, '#FF3B6B'); rr(g, -bw / 2 - 14, -bh / 2 - 70, bw + 28, 130, 40, '#2B2B3A', 12); fitText(g, 'PRE-', 0, -60, 420, 150, { col: '#FFFFFF', stroke: [INK, 10] }); fitText(g, 'WORKOUT', 0, 60, 480, 130, { col: '#FFE23A', stroke: [INK, 10] }); fitText(g, 'EXTREME ENERGY', 0, 230, 460, 70, { col: '#FFFFFF' }); g.restore();
      const k = popAt(tl, 0.12, 0.3); g.save(); g.translate(790, 700 - 20 * sin(tl * 7)); g.rotate(0.5); g.scale(k * 2.6, k * 2.6); SCOOP.draw(g, 0, { u: 0 }); g.restore(); puff(g, 700, 640, tl - 0.15, 160, 3, 18, -1.2); };
    X.board(tub, t0, t1, { label: "3 here's why: the pre-workout tub", bg: '#5B2FD8', cam: X.KC(t0, [[t0, 520, 960, 1.05], [t1, 560, 940, 1.14, (u) => u]], false) }); }
  // ---------- 4 "He's late for the gym," (street_a): he runs to the gym door with his bag ----------
  { const A = 'street_a', t0 = T[4], t1 = T[5], P = man(A, 'me', K.run, t0, { at: [160, 2500], H: 1300, travel: true, speed: 0.6, shadow: true }), fa = () => ({ ex: 'angry', mouth: 0.3, mouthO: 1, yaw: 0.95, eyeX: 3 }); slide(4);
    const door = F((g) => { rr(g, 900, 900, 620, 1500, 24, '#2F3548', 12); rr(g, 960, 1230, 500, 1170, 16, '#8FD4FF', 10); rr(g, 1190, 1230, 40, 1170, 4, '#2F3548'); rr(g, 880, 950, 660, 230, 34, '#FFE23A', 12); fitText(g, 'GYM', 1210, 1065, 560, 190, { col: INK }); });
    X.shot(A, t0, t1, { label: '4 late for the gym: he runs to the gym door', cam: X.KC(t0, [[t0, 720, 1800, 0.82], [t1, 900, 1800, 0.9]]), people: [], fore: [door, ...C.fore([wear(P, CAST.hero, fa)]), bag(P), F((g, t) => banner(g, 620, 850, popAt(t, t0 + 0.2, 0.3), 'LATE!'))] }); }
  // ---------- 5 "so he swallows a scoop of powder" (kitchen_b): sitting at the table, the scoop on his lips ----------
  const tC5 = w(2, 'scoop') + 0.2;
  { const A = 'living_a', t0 = T[5], t1 = T[6], P = man(A, 'me', K.drink, t0 - 1.0, { at: [560, 2500], H: 1900, speed: 1.0, trim: [4, 40], loop: false, flip: true, mv: par(t0, t1, PA) }), fa = (t) => ({ ex: t > tC5 ? 'shocked' : 'angry', mouth: 0.9, mouthO: 1, yaw: -0.5 });
    const hd = held(SCOOP, { up: () => 1, tilt: -0.9, lip: [0, 2] }); slide(5);
    X.shot(A, t0, t1, { label: '5 he swallows a dry scoop (gym lockers)', cam: hcam(P, t0, t1, 420, 540, 700, 1.12), people: [], fore: [gym('lockers', 2500, 1900), ...C.fore([wear(P, CAST.hero, fa, hd)]), F((g, t) => { const m = mouthW(P, t); if (m) puff(g, m[0], m[1], t - tC5, 0.08 * P.M(t), 9, 18, -2.7); })] }); }
  // ---------- 6 "with no water." [board]: a dry faucet with a cobweb over an empty glass ----------
  { const t0 = T[6], t1 = T[7], dry = (g, tl) => { g.fillStyle = '#7FC7D9'; g.fillRect(-60, -60, 1200, 2040); g.strokeStyle = '#A9DCE8'; g.lineWidth = 8; for (let y = 0; y < 1400; y += 150) { g.beginPath(); g.moveTo(-60, y); g.lineTo(1140, y); g.stroke(); } for (let x = 0; x < 1100; x += 150) { g.beginPath(); g.moveTo(x, -60); g.lineTo(x, 1340); g.stroke(); }
      rr(g, -60, 1340, 1200, 700, 0, '#C98A4B', 14);
      for (const [c, lw] of [[INK, 118], ['#C9CFDA', 92]]) { g.strokeStyle = c; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath(); g.moveTo(230, 1330); g.lineTo(230, 640); g.quadraticCurveTo(240, 460, 420, 460); g.quadraticCurveTo(590, 460, 600, 620); g.stroke(); } rr(g, 130, 800, 200, 70, 30, '#8C93A6', 10);
      g.strokeStyle = '#FFFFFF'; g.lineWidth = 5; const C0 = [600, 650]; const sp = [[280, 700], [330, 980], [560, 1000], [800, 940], [870, 700]]; for (const p of sp) { g.beginPath(); g.moveTo(...C0); g.lineTo(...p); g.stroke(); } for (const k of [0.3, 0.55, 0.8]) { g.beginPath(); sp.forEach((p, i) => { const q = [C0[0] + (p[0] - C0[0]) * k, C0[1] + (p[1] - C0[1]) * k]; i ? g.lineTo(...q) : g.moveTo(...q); }); g.stroke(); }
      const sy = 830 + 50 * sin(tl * 6); g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(690, 800); g.lineTo(690, sy); g.stroke(); el(g, 690, sy + 24, 26, 24, 0, INK); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { g.lineWidth = 6; g.beginPath(); g.moveTo(690, sy + 24); g.lineTo(690 + s * 55, sy + 4 + 20 * i); g.stroke(); }
      g.lineWidth = 12; g.strokeStyle = INK; g.fillStyle = 'rgba(230,248,255,0.45)'; poly(g, [[470, 1100], [500, 1560], [730, 1560], [760, 1100]]); g.fill(); g.stroke(); el(g, 615, 1100, 145, 24, 0, 'rgba(255,255,255,0.35)', 10); g.fillStyle = 'rgba(255,255,255,0.8)'; g.fillRect(515, 1160, 26, 340); };
    X.board(dry, t0, t1, { label: '6 no water: a dry faucet with a cobweb, an empty glass', bg: '#7FC7D9', cam: X.KC(t0, [[t0, 540, 990, 1.0], [t1, 560, 1000, 1.14, (u) => u]], false) }); }
  // ---------- 7 "The powder hits his throat," (street_b): both hands at the throat ----------
  { const A = 'kitchen_w', t0 = T[7], t1 = T[8], P = man(A, 'me', K.hface, t0, { at: [620, 2500], H: 1900, speed: 1.2, mv: par(t0, t1, PA) }), fa = (t) => ({ ex: 'scared', mouth: 0.5, mouthO: 1, yaw: 0.2, tilt: 0.05 * sin(t * 12) }); slide(7);
    X.shot(A, t0, t1, { label: '7 the powder hits his throat (street)', cam: hcam(P, t0, t1, 340, 520, 620, 1.12), people: [], fore: [gym('lockers', 2500, 1900), ...C.fore([wear(P, CAST.hero, fa, { under: (g, t, q) => { MP.me = [q.mouth, q.hand, q.M, 1]; } })])] }); }
  // ---------- 8 "and he starts coughing hard." (street_w): coughs, dust puffs ----------
  { const A = 'living_c', t0 = T[8], t1 = T[9], P = man(A, 'me', K.cough, t0, { at: [760, 2600], H: 1900, speed: 1.3, mv: par(t0, t1, PA) }), fa = (t) => ({ ex: 'scared', mouth: 0.5 + 0.4 * max(0, sin(t * 9)), mouthO: 1, yaw: 0.45, tilt: 0.08 * sin(t * 9) }); slide(8);
    X.shot(A, t0, t1, { label: '8 he coughs hard (dust puffs)', cam: hcam(P, t0, t1, 360, 540, 640, 1.12), people: [], fore: [gym('floor', 2600, 1900), ...C.fore([wear(P, CAST.hero, fa, { under: (g, t, q) => { MP.me = [q.mouth, q.hand, q.M, 1]; } })]), F((g, t) => { const m = mouthW(P, t); if (!m) return; for (let i = 0; i < 4; i++) puff(g, m[0], m[1], t - t0 - 0.2 - i * 0.55, 0.14 * P.M(t) * 0.55, 8 + i, 8, 0.4); })] }); }
  // ---------- 9 "Some of it slips into his lungs," [board] ----------
  { const t0 = T[9], t1 = T[10], lungs = (g, tl) => { const G = g.createRadialGradient(540, 900, 80, 540, 960, 1300); G.addColorStop(0, '#FF9A8C'); G.addColorStop(0.6, '#C2305A'); G.addColorStop(1, '#4A0F2E'); g.fillStyle = G; g.fillRect(-60, -60, 1200, 2040);
      g.save(); g.translate(540, 980); for (const [c, lw] of [[INK, 78], ['#F6C6C0', 60]]) { g.strokeStyle = c; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, -520); g.lineTo(0, -140); g.moveTo(0, -140); g.quadraticCurveTo(-120, -90, -190, 40); g.moveTo(0, -140); g.quadraticCurveTo(120, -90, 190, 40); g.stroke(); }
      for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 70, -150); g.bezierCurveTo(s * 420, -260, s * 470, 330, s * 300, 470); g.bezierCurveTo(s * 160, 540, s * 60, 400, s * 60, 220); g.closePath(); g.fillStyle = '#F29AA8'; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); g.save(); g.clip(); const k = cl((tl - 0.45) / 0.5); const Gl = g.createRadialGradient(s * 230, 40, 10, s * 230, 40, 260 * (0.4 + k)); Gl.addColorStop(0, `rgba(255,${180 - 80 * k},40,${0.9 * k})`); Gl.addColorStop(1, 'rgba(255,60,20,0)'); g.fillStyle = Gl; g.fillRect(-600, -400, 1200, 1000); g.restore(); }
      const r = rng(11); for (let i = 0; i < 44; i++) { const e = cl((tl + 0.25 - 0.025 * i) / 0.85), side = i % 2 ? 1 : -1, a = r(), b = r(), jx = (a - 0.5) * 20; if (e <= 0) continue; let x, y;
        if (e < 0.4) { x = jx; y = lerp(-520, -140, e / 0.4); } else if (e < 0.65) { const v = (e - 0.4) / 0.25; x = side * (2 * (1 - v) * v * 120 + v * v * 190) + jx * 0.5; y = (1 - v) * (1 - v) * -140 + 2 * (1 - v) * v * -90 + v * v * 40; } else { const v = (e - 0.65) / 0.35; x = side * lerp(190, 120 + 220 * a, v); y = lerp(40, -40 + 400 * b, v); }
        g.fillStyle = '#FFF1C9'; g.strokeStyle = '#8A5A1E'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 9 + 6 * b, 0, 7); g.fill(); g.stroke(); } g.restore(); };
    X.board(lungs, t0, t1, { label: '9 board: the powder slips into his lungs', bg: '#C2305A', cam: X.KC(t0, [[t0, 520, 950, 1.03], [t1, 560, 930, 1.13, (u) => u]], false) }); }
  // ---------- 10 "and his chest burns." (living_b): hand on the chest, a glow ----------
  { const A = 'living_b', t0 = T[10], t1 = T[11], P = man(A, 'me', K.chest, t0, { at: [520, 2600], H: 1900, flip: true, speed: 1.2, mv: par(t0, t1, PA) }), fa = (t) => ({ ex: 'pain', mouth: 0.3, mouthO: 1, yaw: -0.55, tilt: 0.05 * sin(t * 8) }); slide(10);
    X.shot(A, t0, t1, { label: '10 his chest burns', cam: hcam(P, t0, t1, 360, 540, 640, 1.1), people: [], fore: [gym('floor', 2600, 1900), ...C.fore([wear(P, CAST.hero, fa)]), F((g, t) => { const [x, y, r] = P.headAt(t), M = P.M(t), q = 0.5 + 0.5 * sin((t - t0) * 12); glow(g, x + 0.04 * M, y + 0.4 * M, 0.2 * M * (0.8 + 0.3 * q), 'rgba(255,120,30,1)', 0.7); })] }); }
  // ---------- 11 "Then his heart starts pounding like a drum." [board]: the heart IS a drum, two sticks beat it ----------
  const hpath = (g) => { g.beginPath(); g.moveTo(0, 370); g.bezierCurveTo(-620, -40, -380, -520, 0, -210); g.bezierCurveTo(380, -520, 620, -40, 0, 370); g.closePath(); };
  { const t0 = T[11], t1 = T[12], drum = (g, tl) => { g.fillStyle = '#FF7A1F'; g.fillRect(-60, -60, 1200, 2040); g.strokeStyle = 'rgba(0,0,0,0.18)'; g.lineWidth = 10; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(540 + s * 140, -60); g.quadraticCurveTo(540 + s * 80, 220, 540, 250); g.stroke(); }
      const q = (tl * 3.2) % 1, hit = q < 0.18 ? sin(q / 0.18 * PI) : 0, side = floor(tl * 3.2) % 2 ? 1 : -1;
      for (let i = 0; i < 3; i++) { const e = ((tl * 3.2 + i / 3) % 1); g.save(); g.globalAlpha = 1 - e; g.translate(540, 1000); g.scale(1 + 0.55 * e, 1 + 0.55 * e); hpath(g); g.lineWidth = 14; g.strokeStyle = '#FFE23A'; g.stroke(); g.restore(); }
      g.save(); g.translate(540, 1000); g.scale(1 + 0.13 * hit, 1 + 0.13 * hit); g.translate(0, 60); hpath(g); g.fillStyle = '#8E0F2A'; g.fill(); g.lineWidth = 18; g.strokeStyle = INK; g.stroke(); g.translate(0, -60); hpath(g); g.fillStyle = '#FF2D55'; g.fill(); g.stroke(); el(g, -200, -170, 70, 38, -0.6, 'rgba(255,255,255,0.65)'); g.restore();
      for (const s of [-1, 1]) { const down = s === side ? hit : 0; g.save(); g.translate(540 + s * 470, 420); g.rotate(s * (0.95 - 0.35 * down)); g.translate(0, 60 * down); rr(g, -24, -60, 48, 430, 22, '#E2B36B', 10); el(g, 0, 400, 56, 62, 0, '#F4D9A6', 10); g.restore(); }
      if (hit > 0.3) fitText(g, side > 0 ? 'BOOM' : 'BOOM!', 540 + side * 230, 1560, 380, 150, { col: '#FFE23A', stroke: [INK, 12] }); };
    X.board(drum, t0, t1, { label: '11 his heart pounds like a drum', bg: '#FF7A1F', cam: X.KC(t0, [[t0, 540, 970, 1.0], [t1, 550, 990, 1.12, (u) => u]], false) }); }
  // ---------- 12 "His roommate calls nine-one-one." (the gym floor): phone at the ear, he lies on the floor ----------
  { const A = 'kitchen_b', t0 = T[12], t1 = T[13], L = man(A, 'me', K.lie, t0, { at: [180, 2720], H: 1400, speed: 1.0 }), P = man(A, 'room', K.pcall, t0, { at: [760, 2600], H: 1750, speed: 1.0, mv: par(t0, t1, PA) }), fa = (t) => ({ ex: 'scared', mouth: 0.3 + 0.4 * max(0, sin(t * 12)), mouthO: 1, yaw: 0.45, browUp: 1 }), fl = () => ({ ex: 'pain', mouth: 0.3, mouthO: 1, yaw: 0.3 }); slide(12);
    X.shot(A, t0, t1, { label: '12 his roommate calls 911, he is on the floor', cam: X.KC(t0, [[t0, 520, 1720, 0.8], [t1, 560, 1720, 0.9]]), people: [], fore: [gym('floor', 2600, 1900), ...C.fore([wear(P, CAST.room, fa), wear(L, CAST.hero, fl)]), F((g, t) => { banner(g, 560, 720, popAt(t, t0 + 0.15, 0.3), 'CALLING 911'); })] }); }
  // ---------- 13 "In the ER, the doctor says" (er2_w): the doctor explains ----------
  { const A = 'er2_w', t0 = T[13], t1 = T[14], pp = ppm(A, 'docFeet'), dp = pt(A, 'docFeet'), P = man(A, 'doc', K.docx, t0, { at: [dp[0] + 150, dp[1], pp], k: 0.82, speed: 1.0, mv: par(t0, t1, PA) }), fa = (t) => ({ ex: 'calm', mouth: 0.15 + 0.25 * max(0, sin(t * 11)), yaw: 0.5, tilt: 0.03 * sin(t * 3) }); slide(13);
    X.shot(A, t0, t1, { label: '13 in the ER the doctor says', cam: hcam(P, t0, t1, 340, 540, 620, 1.08), people: [], fore: C.fore([wear(P, CAST.doc, fa, { k: 1.5 })], [layer(A, 'mid')]) }); }
  // ---------- 14 "the caffeine and the cough hit him at once." [board]: a CAFFEINE scoop and a COUGH slam into his heart together ----------
  { const t0 = T[14], t1 = T[16], tH = w(7, 'hit') - t0, both = (g, tl) => { g.fillStyle = '#10233F'; g.fillRect(-60, -60, 1200, 2040);
      const e = ss((tl - 0.15) / max(0.3, tH - 0.15)), e2 = e * e, hit = tl > tH, sh = hit ? 22 * sin(tl * 70) * max(0, 1 - (tl - tH) / 0.8) : 0;
      if (hit) { g.save(); g.translate(540, 900); g.rotate((tl - tH) * 0.7); g.beginPath(); for (let i = 0; i < 24; i++) { const a = i * PI / 12, R = i % 2 ? 330 : 560; g[i ? 'lineTo' : 'moveTo'](cos(a) * R, sin(a) * R); } g.closePath(); g.fillStyle = '#FFE23A'; g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke(); g.restore(); }
      g.save(); g.translate(540 + sh, 920); g.scale(0.62 * (hit ? 1.12 : 1), 0.62 * (hit ? 1.12 : 1)); hpath(g); g.fillStyle = '#FF2D55'; g.fill(); g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); el(g, -200, -170, 70, 38, -0.6, 'rgba(255,255,255,0.65)'); g.restore();
      const x1 = lerp(-160, 300, e2), x2 = lerp(1240, 790, e2), y = 900;
      g.save(); g.translate(x1, y); g.rotate(1.3); g.scale(24, 24); SCOOP.draw(g, 0, { u: 0 }); g.restore();
      g.save(); g.translate(x2, y); for (const [ox, oy, R] of [[0, 0, 120], [95, -60, 90], [110, 70, 80], [-70, -75, 75], [-80, 65, 70]]) el(g, ox, oy, R, R, 0, '#E8F6FF', 10); for (const [ox, oy, R] of [[0, 0, 110], [95, -60, 80], [110, 70, 70], [-70, -75, 65], [-80, 65, 60]]) el(g, ox, oy, R, R, 0, '#E8F6FF'); for (let i = -1; i <= 1; i++) { g.strokeStyle = INK; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(190, i * 90); g.lineTo(330, i * 120); g.stroke(); } g.restore();
      fitText(g, 'CAFFEINE', 270, 440, 460, 120, { col: '#FFB35C', stroke: [INK, 12] }); fitText(g, 'COUGH', 820, 440, 400, 120, { col: '#BFE4FF', stroke: [INK, 12] });
      if (hit) fitText(g, 'AT ONCE!', 540, 1330, 700, 170, { col: '#FF4B5C', stroke: [INK, 14] }); };
    X.board(both, t0, t1, { label: '14 the caffeine and the cough hit his heart at once', bg: '#10233F', cam: X.KC(t0, [[t0, 540, 940, 1.0], [t1, 540, 930, 1.12, (u) => u]], false) }); }
  // ---------- 16 "After a night of monitoring, he's fine." (hosp_h): two walk out ----------
  { const A = 'hosp_h', t0 = T[16], t1 = T[17], P = man(A, 'me', K.walk, t0, { at: [300, 2330], H: 1500, travel: true, speed: 0.5, shadow: true }), Q = man(A, 'room', K.fwalk, t0, { at: [60, 2300], H: 1500, travel: true, speed: 0.5, shadow: true }), fa = () => ({ ex: 'happy', mouth: 0.2, yaw: 0.95 }), fb = () => ({ ex: 'calm', mouth: 0.1, yaw: 0.95 }); slide(16);
    X.shot(A, t0, t1, { label: '16 after a night he walks out fine', cam: X.KC(t0, [[t0, 700, 1900, 0.78], [t1, 1000, 1900, 0.84]]), people: [], fore: C.fore([wear(Q, CAST.room, fb), wear(P, CAST.hero, fa)]) }); }
  // ---------- 17 "The next morning," (living_b_day): hero stands, roommate walks in ----------
  { const A = 'kitchen_b', t0 = T[17], t1 = T[18], P = man(A, 'me', K.stand, t0, { at: [860, 2700], H: 1500, speed: 1.0, mv: par(t0, t1, PA) }), Q = man(A, 'room', K.fwalk, t0, { at: [100, 2700], H: 1500, travel: true, speed: 1.0, shadow: true }), fa = (t) => ({ ex: 'tired', mouth: 0.05, yaw: 0.5, tilt: 0.04 * sin(t * 3) }), fb = () => ({ ex: 'happy', mouth: 0.2, yaw: 0.95 }); slide(17);
    X.shot(A, t0, t1, { label: '17 the next morning (the roommate walks in)', cam: X.KC(t0, [[t0, 800, 2100, 0.8], [t1, 880, 2100, 0.88]]), people: [], fore: C.fore([wear(Q, CAST.room, fb), wear(P, CAST.hero, fa)]) }); }
  // ---------- 18 "his roommate hands him his pre-workout" (kitchen_w): the cup goes from hand to hand, both hands on it ----------
  { const A = 'kitchen_w', t0 = T[18], t1 = T[19], tm = t0 + 0.7, at = [300, 2600], P = man(A, 'room', K.give, tm - 1.1, { at, H: 1650, speed: 1.0, loop: false, hold: 0 }), q0 = man(A, 'me', K.reach, tm - 1.0, { at: [900, 2600], H: 1600, speed: 1.0, flip: true, loop: false });
    const a = P.handAt(tm, 'R'), b = q0.handAt(tm, 'R'), Q = man(A, 'me', K.reach, tm - 1.0, { at: [900 + a[0] - b[0] + 26, 2600 + 0], H: 1600, speed: 1.0, flip: true, loop: false }), fa = () => ({ ex: 'happy', mouth: 0.25, yaw: 0.55 }), fb = () => ({ ex: 'flat', mouth: 0.05, yaw: -0.5 }); slide(18);
    const fingers = (g, x, y, M, dir, col) => { for (let i = 0; i < 3; i++) { rr(g, x - (dir > 0 ? 0.045 : 0.015) * M, y - 0.028 * M + 0.024 * i * M, 0.06 * M, 0.021 * M, 0.0105 * M, col, 0.006 * M); } };
    const cup = F((g, t) => { const h1 = P.handAt(t, 'R'), h2 = Q.handAt(t, 'R'), M = P.M(t), cx = (h1[0] + h2[0]) / 2, cy = (h1[1] + h2[1]) / 2 - 0.03 * M, cm = 0.0135 * M; g.save(); g.translate(cx, cy); g.scale(cm, cm); SIPPY.draw(g, t, { u: 0 }); g.restore(); fingers(g, h1[0], h1[1], M, 1, CAST.room.skin || '#E8B896'); fingers(g, h2[0], h2[1], M, -1, CAST.hero.skin || '#6B4330'); });
    X.shot(A, t0, t1, { label: '18 the roommate hands him the sippy cup, both hands on it', cam: X.KC(t0, [[t0, 620, 1900, 0.95], [t1, 620, 1880, 1.12]]), people: [], fore: [...C.fore([wear(Q, CAST.hero, fb), wear(P, CAST.room, fa)]), cup] }); }
  // ---------- 19 "in a sippy cup." (living_c_day): him big, the cup on his lips ----------
  { const A = 'kitchen_b', t0 = T[19], t1 = END, P = man(A, 'me', K.drink, t0 - 0.2, { at: [810, 2650], H: 2000, speed: 1.0, trim: [4, 40], loop: false, mv: par(t0, t1, PA) }), fa = (t) => ({ ex: 'flat', mouth: 0.05, yaw: 0.5, eyeX: 2 }); slide(19);
    const hd = held(SIPPY, { up: (t) => ss((t - t0 - 0.1) / 0.4), tilt: -0.3 });
    X.shot(A, t0, t1, { label: '19 PUNCHLINE: he drinks his pre-workout from a sippy cup', cam: hcam(P, t0, t1, 400, 540, 650, 1.08), people: [], fore: C.fore([wear(P, CAST.hero, fa, hd)]) }); }
  for (const a of ANG) regPlate(a, () => {});
  X.caps({ em: ['dry-scooped', 'pre-workout', 'ER', "here's", 'late', 'scoop', 'powder', 'water', 'throat', 'coughing', 'lungs', 'chest', 'burns', 'heart', 'pounding', 'drum', 'nine-one-one', 'caffeine', 'cough', 'monitoring', 'fine', 'morning', 'sippy'], yAt: () => 1500 });
  X.S.sort((a, b) => a.t0 - b.t0);
  return X.done({ music: { t0: 0, t1: END } });
}
