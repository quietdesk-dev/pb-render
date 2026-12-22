// kit/wide/v3l335k.js (K15 builder D, 12-22): s335 "What If You Breathed Helium From a Balloon". Same helpers as v3l327k.js (man/bust/wear/hcam/par + hold.js). Balloon-only cartoon story: no tank, no how-to.
// Old heads on slim K13 bodies; girl clips s_* (old-body placeholders until *_k13 are in READY.txt; SLIM then turns hold.js on).
// SHOT TABLE
//  1a 0.0 This girl breathed helium  living_a_party  s_drink_34: the balloon's mouth is on her lips (frame 0)
//  1b .. and landed in the ER        er2_a           she sits up in the ER bed, dizzy
//  1c .. Here's why                  board           a giant balloon HELIUM, sparkle
//  2a .. At her friend's party       hall_b          she walks in, balloons float along the hall
//  2b .. balloons everywhere         living_c_party  wide: friends laugh, balloon bunches sway
//  3a .. She breathes in from one    living_b_party  s_drink_34, balloon on her lips
//  3b .. to make her voice squeaky   living_a_party  s_laugh_34, squeak bubble + pitch lines, friends laugh
//  4a .. Everyone laughs             living_c_party  two friends crack up
//  4b .. a much bigger breath        kitchen_b       s_drink_34, a HUGE balloon on her lips, the balloon shrinks
//  5a .. no room for oxygen          board           lungs fill blue, the O2 bubbles get pushed out
//  5b .. in her lungs                living_b_party  s_hold_head_34, stars spin
//  6a .. eyes roll back, faints      living_v_party  s_fall_side: she tips and falls (the drop)
//  6b .. onto the floor              living_a_party  from the side: she lies flat, balloon bobs down, stars
//  7a .. friends call nine-one-one   living_c_party  friend with the phone, she lies on the floor
//  7b .. paramedics rush her to ER   hosp_h          two paramedics push her on a gurney
//  8a .. the doctor says             er2_w           the doctor explains
//  8b .. can be much worse           er2_a           she sits scared in the bed, the monitor jumps
//  9a .. friends come to visit       hosp_h          two friends walk in
//  9b .. bring her a giant balloon   er2_c           friend holds a giant GET WELL balloon over the bed
//  9c .. (hold)                      er2_c           close: she stares at it, deadpan
import { S0, ss, cl, lerp, glow, contact, pt, ppm, layer, regPlate, CAST, INK, fitText, PL } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { useClips } from '../lib/clips.js';
import { useHybrid } from '../lib/hybrid.js';
import { loadRegions } from '../lib/hybridbody13.js';
const ANG = ['living_a_party', 'er2_a', 'hall_b', 'living_c_party', 'living_b_party', 'kitchen_b', 'living_v_party', 'street_a', 'hosp_h', 'er2_w', 'er2_c'];
const X = await S0('s335-breathed-helium', ANG);
HTMLImageElement.prototype.decode = async () => {};
const { sin, cos, max, min, PI, abs, atan2, hypot, floor, exp } = Math;
const K = { drink: 's_drink_34_k13', laugh: 'g_laugh_34_k13', walk: 's_walk_side_k13', fall: 's_faint_side_k13', lie: 's_lie_floor_34_k13', sitbed: 's_sit_up_bed_front_k13', hhead: 's_stand_34_k13', awake: 's_lie_awake_34_k13', flaugh: 'g_laugh_34_k13', fphone: 'g_hands_head_front_k13', fwalk: 'g_walk_side_k13', fhold: 'g_hold_up_front_k13', docx: 'dr_doc_exam_34_k13', frun: 'g_run_side_k13' };
const SLIM = Object.values(K).every((n) => n.endsWith('_k13'));
const IDS = [...new Set(Object.values(K))], C = await useClips(X, IDS), BODY = 0.87, HY = useHybrid(C, { flat: true, body: BODY });
let HOLD = null; if (SLIM) { await loadRegions(C, IDS.filter((id) => C.meta(id).region)); HOLD = (await import('../lib/hold.js')).HOLD; }
CAST.hero = { ...REAL_CAST.girlA, hair: 'puffs', kind: 'tee', top: '#17B3A6', pants: '#6FA8E0' };
CAST.fa = { ...REAL_CAST.guyB, kind: 'tee', top: '#2FA45A', pants: '#4A4F5C' };
CAST.fb = { ...REAL_CAST.girlD, kind: 'tee', top: '#E8548C', pants: '#3A4A78' };
CAST.doc = { ...REAL_CAST.docA };
CAST.med = { ...REAL_CAST.guyC, kind: 'tee', top: '#1F3A6E', pants: '#1F3A6E' };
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
// ---------- props (cm) ----------
const BALLOON = (col = '#E8203A', size = 1) => ({ name: 'balloon', mouth: [-0.9, -7.5], grip: [0, -5], tilt: -0.55, low: 0, hull: null, draw: (g, t, { u }) => {
  const k = size, ex = 1 - 0.18 * sin(t * 3) * 0; g.lineJoin = g.lineCap = 'round'; g.save(); g.translate(1.5, 5); g.scale(k, k);
  g.beginPath(); g.moveTo(-1, -12.5); g.bezierCurveTo(-10, -12, -13, 6, -4, 12); g.bezierCurveTo(1, 15, 9, 12, 11, 3); g.bezierCurveTo(13, -6, 6, -13, -1, -12.5); g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = 0.8; g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(-5, -2, 1.6, 4, 0.3, 0, 7); g.fill(); g.restore();
  g.fillStyle = col; g.beginPath(); g.moveTo(-0.9, -7.5); g.lineTo(0.8, -5.6); g.lineTo(-1.8, -5.2); g.closePath(); g.fill(); g.lineWidth = 0.6; g.stroke(); } });
const balloonAt = (g, x, y, r, col, a = 0, str = 1) => { g.save(); g.translate(x, y); g.rotate(a); if (str) { g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = max(2, r * 0.03); g.beginPath(); g.moveTo(0, r * 1.2); g.quadraticCurveTo(r * 0.2, r * 2.2, -r * 0.1, r * 3.4); g.stroke(); } g.beginPath(); g.moveTo(0, -r); g.bezierCurveTo(-r * 0.9, -r, -r * 1.05, r * 0.7, 0, r * 1.2); g.bezierCurveTo(r * 1.05, r * 0.7, r * 0.9, -r, 0, -r); g.fillStyle = col; g.fill(); g.lineWidth = max(3, r * 0.05); g.strokeStyle = INK; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.ellipse(-r * 0.35, -r * 0.3, r * 0.12, r * 0.3, 0.3, 0, 7); g.fill(); g.restore(); };
const BCOL = ['#E8203A', '#2F7BFF', '#FFC21F', '#3FD08A', '#FF6FB0'];
// stars circling a head (dizzy)
const dizzy = (g, x, y, r, t) => { for (let i = 0; i < 4; i++) { const a = t * 6 + i * PI / 2; g.save(); g.translate(x + 1.1 * r * cos(a), y - 1.25 * r + 0.28 * r * sin(a)); g.rotate(a); g.fillStyle = '#FFE23A'; g.lineWidth = max(2, r * 0.04); g.strokeStyle = INK; g.beginPath(); for (let j = 0; j < 10; j++) { const q = j / 10 * 2 * PI, d = j % 2 ? 0.1 * r : 0.2 * r; g.lineTo(d * cos(q), d * sin(q)); } g.closePath(); g.fill(); g.stroke(); g.restore(); } };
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

export default function spec() {
  const { w } = X, END = X.dur;
  const T = { 2: w(1, 'landed') - 0.05, 3: w(1, "here's") - 0.05, 4: w(2, 'at') - 0.02, 5: w(2, 'balloons') - 0.05, 6: w(3, 'she') - 0.04, 7: w(3, 'to') - 0.05, 8: w(4, 'everyone') - 0.04, 9: w(4, 'so') - 0.05, 10: w(5, 'helium') - 0.05, 11: w(5, 'in') - 0.05, 12: w(6, 'her') - 0.04, 13: w(6, 'and') - 0.05, 14: w(7, 'her') - 0.04, 15: w(7, 'and') - 0.05, 16: w(8, 'the') - 0.04, 17: w(8, 'and') - 0.05, 18: w(9, 'her') - 0.04, 19: w(9, 'and') - 0.05, 20: w(9, 'giant') - 0.05 };
  const slide = (i) => X.whip(T[i], { dx: -150 });
  const fgirl = (f) => (t) => f(t);
  // ---------- 1a FRAME 0 (living_a_party): the balloon is on her lips ----------
  { const A = 'living_a_party', t0 = 0, t1 = T[2], P = man(A, 'me', K.drink, t0 - 0.3, { at: [760, 2560], H: 1900, speed: 1.0, trim: [4, 40], loop: false, mv: par(t0, t1, PA) }), fa = (t) => ({ ex: 'happy', mouth: 0.1, mouthO: 1, yaw: 0.5, tilt: 0.03 * sin(t * 5), browUp: 1 });
    const hd = held(BALLOON(), { up: (t) => ss((t - 0.2) / 0.35) * (1 - ss((t - 1.25) / 0.3)), tilt: -0.7 });
    X.shot(A, t0, t1, { label: '1a she breathes in from a party balloon (frame 0)', cam: hcam(P, t0, t1, 360, 540, 640, 1.12), people: [], fore: C.fore([wear(P, CAST.hero, fa, hd)], [layer(A, 'table', fgx(t0, t1, FA))]) }); }
  // ---------- 1b "and landed in the ER." (er2_a) ----------
  { const A = 'er2_a', t0 = T[2], t1 = T[3], P = bust(A, 'me', K.sitbed, t0, 720, 1880, 1464, { k: 0.95, speed: 1.0, clipBelow: 2330, mv: par(t0, t1, PA) }), fa = (t) => ({ ex: 'scared', mouth: 0.2, yaw: 0.55, tilt: 0.06 * sin(t * 4) }); slide(2);
    X.shot(A, t0, t1, { label: '1b and landed in the ER', cam: hcam(P, t0, t1, 360, 600, 600), people: [], fore: [...C.fore([wear(P, CAST.hero, fa)], [layer(A, 'rails', fgx(t0, t1, FA))]), F((g, t) => { const [x, y, r] = P.headAt(t); dizzy(g, x + par(t0, t1, PA)(t)[0], y, r, t); })] }); }
  // ---------- 1c "Here's why." [board]: a giant HELIUM balloon ----------
  { const t0 = T[3], t1 = T[4], bd = (g, tl) => { const G = g.createRadialGradient(540, 900, 80, 540, 960, 1300); G.addColorStop(0, '#FFE98A'); G.addColorStop(0.6, '#FF8A3D'); G.addColorStop(1, '#8A1F5C'); g.fillStyle = G; g.fillRect(-60, -60, 1200, 2040); const k = popAt(tl, 0.05, 0.35); g.save(); g.translate(540, 940 - 12 * sin(tl * 4)); g.scale(k, k); balloonAt(g, 0, 0, 340, '#E8203A', 0.04 * sin(tl * 3), 1); fitText(g, 'HELIUM', 0, 20, 400, 120, { col: '#FFFFFF', stroke: [INK, 10] }); g.restore(); for (let i = 0; i < 9; i++) { const e = ((tl * 0.8 + i / 9) % 1); glow(g, 120 + 105 * i, 1700 - 1500 * e, 60, 'rgba(255,255,255,1)', 0.5 * (1 - e)); } };
    X.board(bd, t0, t1, { label: "1c here's why: helium", bg: '#FF8A3D', cam: X.KC(t0, [[t0, 520, 960, 1.05], [t1, 560, 940, 1.14, (u) => u]], false) }); }
  // ---------- 2a "At her friend's party," (hall_b): she walks in, balloons float ----------
  { const A = 'hall_b', t0 = T[4], t1 = T[5], P = man(A, 'me', K.walk, t0, { at: [160, 2330], H: 1600, travel: true, speed: 1.0, shadow: true }), fa = () => ({ ex: 'happy', mouth: 0.15, yaw: 0.95 }); slide(4);
    X.shot(A, t0, t1, { label: "2a she arrives at her friend's party (balloons in the hall)", cam: X.KC(t0, [[t0, 560, 1700, 0.85], [t1, 880, 1700, 0.92]]), people: [], fore: [...C.fore([wear(P, CAST.hero, fa)]), F((g, t) => { for (let i = 0; i < 6; i++) balloonAt(g, 200 + 260 * i + 30 * sin(t * 2 + i), 700 + 60 * sin(t * 1.6 + i * 2) + 40 * (i % 2), 90, BCOL[i % 5], 0.1 * sin(t * 2 + i)); })] }); }
  // ---------- 2b "there are balloons everywhere." (living_c_party): wide, friends laugh ----------
  { const A = 'living_c_party', t0 = T[5], t1 = T[6], pp = ppm(A, 'standFeet'), P = man(A, 'fa', K.flaugh, t0, { at: [520, 2650], H: 1500, speed: 1.0, mv: par(t0, t1, PA) }), Q = man(A, 'fb', K.flaugh, t0 + 0.2, { at: [1100, 2650], H: 1500, speed: 1.0, flip: true, mv: par(t0, t1, PA) }), fa = () => ({ ex: 'happy', mouth: 0.5, yaw: 0.5 }); slide(5);
    X.shot(A, t0, t1, { label: '2b balloons everywhere (friends laugh)', cam: X.KC(t0, [[t0, 800, 1700, 0.78], [t1, 840, 1700, 0.86]]), people: [], fore: [...C.fore([wear(P, CAST.fa, fa), wear(Q, CAST.fb, fa)]), F((g, t) => { for (let i = 0; i < 9; i++) balloonAt(g, 100 + 190 * i + 14 * sin(t * 1.7 + i), 460 + 70 * ((i * 7) % 5) + 22 * sin(t * 1.3 + i * 2), 70 + 10 * (i % 3), BCOL[i % 5], 0.12 * sin(t * 1.8 + i)); })] }); }
  // ---------- 3a "She breathes in from one" (living_b_party): the balloon on her lips ----------
  { const A = 'living_b_party', t0 = T[6], t1 = T[7], P = man(A, 'me', K.drink, t0 - 0.3, { at: [900, 2650], H: 1900, speed: 1.0, trim: [4, 40], loop: false, flip: true, mv: par(t0, t1, PA) }), fa = (t) => ({ ex: 'happy', mouth: 0.1, mouthO: 1, yaw: 0.5, browUp: 1 }); slide(6);
    const hd = held(BALLOON('#2F7BFF'), { up: (t) => ss((t - (t0 + 0.1)) / 0.3) * (1 - ss((t - (t1 - 0.3)) / 0.25)), tilt: -0.7 });
    X.shot(A, t0, t1, { label: '3a she breathes in from a balloon', cam: hcam(P, t0, t1, 360, 540, 640, 1.1), people: [], fore: C.fore([wear(P, CAST.hero, fa, hd)], [layer(A, 'couch', fgx(t0, t1, FA))]) }); }
  // ---------- 3b "to make her voice squeaky." (living_a_party): laugh, squeak bubble ----------
  { const A = 'living_a_party', t0 = T[7], t1 = T[8], P = man(A, 'me', K.laugh, t0, { at: [700, 2560], H: 1900, speed: 1.2, mv: par(t0, t1, PA) }), fa = (t) => ({ ex: 'happy', mouth: 0.5 + 0.4 * max(0, sin(t * 14)), mouthO: 0, yaw: 0.5, tilt: 0.06 * sin(t * 9) }); slide(7);
    X.shot(A, t0, t1, { label: '3b her voice goes squeaky', cam: hcam(P, t0, t1, 350, 540, 640, 1.1), people: [], fore: [...C.fore([wear(P, CAST.hero, fa)]), F((g, t) => { const [x, y, r] = P.headAt(t), k = popAt(t, t0 + 0.2, 0.25); if (k <= 0) return; g.save(); g.translate(x + 2.3 * r + par(t0, t1, PA)(t)[0], y - 1.5 * r); g.scale(k, k); g.rotate(0.06); rr(g, -190, -80, 380, 160, 50, '#FFFFFF', 9); poly(g, [[-120, 78], [-150, 140], [-60, 80]], '#FFFFFF', 9); fitText(g, 'SQUEEEAK!', 0, 0, 340, 100, { col: '#FF2D78' }); g.restore(); g.save(); g.strokeStyle = '#FF2D78'; g.lineWidth = 8; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(x + 0.9 * r, y + 0.4 * r, r * (0.9 + 0.4 * i + 0.2 * sin(t * 12)), -0.7, 0.7); g.stroke(); } g.restore(); })] }); }
  // ---------- 4a "Everyone laughs," (living_c_party): friends crack up ----------
  { const A = 'living_c_party', t0 = T[8], t1 = T[9], P = man(A, 'fb', K.flaugh, t0, { at: [520, 2700], H: 1900, speed: 1.3, mv: par(t0, t1, PA) }), Q = man(A, 'fa', K.flaugh, t0 + 0.1, { at: [1060, 2650], H: 1700, speed: 1.1, flip: true, mv: par(t0, t1, PA) }), fa = (t) => ({ ex: 'happy', mouth: 0.6 + 0.3 * max(0, sin(t * 12)), yaw: 0.5, tilt: 0.07 * sin(t * 10) }); slide(8);
    X.shot(A, t0, t1, { label: '4a everyone laughs', cam: X.KC(t0, [[t0, 800, 1560, 0.95], [t1, 760, 1540, 1.06]]), people: [], fore: C.fore([wear(Q, CAST.fa, fa), wear(P, CAST.fb, fa)]) }); }
  // ---------- 4b "so she takes a much bigger breath." (kitchen_b): a huge balloon on her lips ----------
  { const A = 'kitchen_b', t0 = T[9], t1 = T[10], pp = ppm(A, 'seatHip'), P = man(A, 'me', K.drink, t0 - 0.3, { at: [760, 2700], k: 1.1, speed: 1.0, trim: [4, 40], loop: false, mv: par(t0, t1, PA) }), fa = (t) => ({ ex: 'angry', mouth: 0.1, mouthO: 1, yaw: 0.5, browUp: 0 }); slide(9);
    const hd = held(BALLOON('#FF6FB0', 1.9), { size: 1, up: (t) => ss((t - (t0 + 0.1)) / 0.35) * (1 - ss((t - (t1 - 0.3)) / 0.25)), tilt: -0.7 });
    X.shot(A, t0, t1, { label: '4b a much bigger breath (a huge balloon)', cam: hcam(P, t0, t1, 370, 540, 640, 1.1), people: [], fore: C.fore([wear(P, CAST.hero, fa, hd)], [layer(A, 'mid', fgx(t0, t1, FA))]) }); }
  // ---------- 5a "Helium leaves no room for oxygen" [board]: lungs fill with blue ----------
  { const t0 = T[10], t1 = T[11], lungs = (g, tl) => { const G = g.createRadialGradient(540, 900, 80, 540, 960, 1300); G.addColorStop(0, '#9FD8FF'); G.addColorStop(0.6, '#3F7BD8'); G.addColorStop(1, '#14264E'); g.fillStyle = G; g.fillRect(-60, -60, 1200, 2040);
      g.save(); g.translate(540, 980); for (const [c, lw] of [[INK, 56], ['#F6C6C0', 38]]) { g.strokeStyle = c; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, -520); g.lineTo(0, -140); g.moveTo(0, -140); g.quadraticCurveTo(-120, -90, -190, 40); g.moveTo(0, -140); g.quadraticCurveTo(120, -90, 190, 40); g.stroke(); }
      const fill = cl((tl - 0.1) / 1.1); for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 70, -150); g.bezierCurveTo(s * 420, -260, s * 470, 330, s * 300, 470); g.bezierCurveTo(s * 160, 540, s * 60, 400, s * 60, 220); g.closePath(); g.fillStyle = '#F29AA8'; g.fill(); g.save(); g.clip(); g.fillStyle = '#6FC3FF'; g.fillRect(-600, 520 - 900 * fill, 1200, 1200); g.fillStyle = 'rgba(255,255,255,0.5)'; for (let i = 0; i < 8; i++) { const e = ((tl * 0.9 + i / 8) % 1); g.beginPath(); g.arc(s * (120 + 40 * ((i * 5) % 4)), 480 - 800 * e * fill, 14 + 6 * (i % 3), 0, 7); g.fill(); } g.restore(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); }
      for (let i = 0; i < 6; i++) { const e = cl((tl - 0.2 - 0.12 * i) / 0.8), s = i % 2 ? 1 : -1, x = lerp(s * 220, s * (420 + 90 * i), e), y = lerp(60 + 70 * i - 150, -560 - 90 * i, e * e); g.save(); g.globalAlpha = 1 - e * 0.6; el(g, x, y, 48, 48, 0, '#FF4B5C', 7); fitText(g, 'O2', x, y + 2, 70, 40, { col: '#FFFFFF' }); g.restore(); } g.restore(); };
    X.board(lungs, t0, t1, { label: '5a board: helium fills the lungs, oxygen pushed out', bg: '#3F7BD8', cam: X.KC(t0, [[t0, 520, 950, 1.03], [t1, 560, 930, 1.13, (u) => u]], false) }); }
  // ---------- 5b "in her lungs." (living_b_party): dizzy ----------
  { const A = 'living_b_party', t0 = T[11], t1 = T[12], P = man(A, 'me', K.hhead, t0, { at: [760, 2650], H: 1900, speed: 1.1, mv: par(t0, t1, PA) }), fa = (t) => ({ ex: 'scared', mouth: 0.15, yaw: 0.5, tilt: 0.1 * sin(t * 5), eyeX: 2 * sin(t * 7) }); slide(11);
    X.shot(A, t0, t1, { label: '5b dizzy', cam: hcam(P, t0, t1, 350, 540, 640, 1.1), people: [], fore: [...C.fore([wear(P, CAST.hero, fa)], [layer(A, 'couch', fgx(t0, t1, FA))]), F((g, t) => { const [x, y, r] = P.headAt(t); dizzy(g, x + par(t0, t1, PA)(t)[0], y, r, t); })] }); }
  // ---------- 6a "Her eyes roll back, and she faints" (living_v_party): she tips and falls ----------
  { const A = 'living_c_party', t0 = T[12], t1 = T[13], P = man(A, 'me', K.fall, t0 - 0.35, { at: [720, 2750], H: 1700, speed: 1.0, trim: [0, 33], loop: false }), fa = (t) => ({ ex: 'tired', mouth: 0.1, yaw: 0.95, tilt: -0.2 * ss((t - t0) / 0.8), blink: 1 }); slide(12);
    X.shot(A, t0, t1, { label: '6a her eyes roll back, she tips over', cam: X.KC(t0, [[t0, 720, 2150, 0.78], [t1, 760, 2200, 0.84]]), people: [], fore: C.fore([wear(P, CAST.hero, fa)]) }); }
  // ---------- 6b "onto the floor." (living_a_party): flat on the floor, the balloon bobs down ----------
  { const A = 'living_a_party', t0 = T[13], t1 = T[14], P = man(A, 'me', K.fall, t0, { at: [720, 2600], H: 1500, speed: 1.0, trim: [26, 33], loop: false, flip: true }), fa = () => ({ ex: 'tired', mouth: 0.05, yaw: 0.95, blink: 1 }); slide(13);
    X.shot(A, t0, t1, { label: '6b she lies on the floor (the balloon drifts down)', cam: X.KC(t0, [[t0, 700, 2250, 1.0], [t1, 760, 2250, 1.1]]), people: [], fore: [...C.fore([wear(P, CAST.hero, fa)]), F((g, t) => { const d = t - t0; balloonAt(g, 760 + 60 * sin(d * 3), lerp(1500, 2050, ss(d / 1.2)) + 16 * sin(d * 5), 110, '#2F7BFF', 0.2 * sin(d * 4)); })] }); }
  // ---------- 7a "Her friends call nine-one-one," (living_c_party): friend on the phone, she lies behind ----------
  { const A = 'living_c_party', t0 = T[14], t1 = T[15], P = man(A, 'fa', K.fphone, t0, { at: [1060, 2700], H: 1800, speed: 1.0, flip: true, mv: par(t0, t1, PA) }), Q = man(A, 'me', K.lie, t0, { at: [480, 2750], H: 1500, speed: 1.0 }), fa = (t) => ({ ex: 'scared', mouth: 0.3 + 0.3 * max(0, sin(t * 12)), yaw: 0.5, browUp: 1 }), fb = () => ({ ex: 'tired', mouth: 0.05, yaw: 0.5, blink: 1 }); slide(14);
    X.shot(A, t0, t1, { label: '7a her friends call 911', cam: X.KC(t0, [[t0, 800, 1700, 0.9], [t1, 800, 1700, 1.0]]), people: [], fore: [...C.fore([wear(Q, CAST.hero, fb), wear(P, CAST.fa, fa)]), F((g, t) => { const k = popAt(t, t0 + 0.4, 0.3); if (k <= 0) return; g.save(); g.translate(1100, 1100); g.scale(k, k); rr(g, -150, -70, 300, 140, 40, '#E8203A', 10); fitText(g, '911', 0, 0, 250, 100, { col: '#FFFFFF' }); g.restore(); })] }); }
  // ---------- 7b "and paramedics rush her to the ER." (street_a): two paramedics run in, the ambulance lights flash ----------
  { const A = 'street_a', t0 = T[15], t1 = T[16], P1 = man(A, 'pa', K.frun, t0 - 0.3, { at: [-60, 2560], H: 1500, travel: true, speed: 0.6, shadow: true }), P2 = man(A, 'pb', K.frun, t0 - 0.2, { at: [-340, 2590], H: 1500, travel: true, speed: 0.6, shadow: true }), fa = () => ({ ex: 'angry', mouth: 0.3, yaw: 0.95 }); slide(15);
    X.shot(A, t0, t1, { label: '7b paramedics rush in (ambulance lights)', cam: X.KC(t0, [[t0, 500, 1800, 0.8], [t1, 900, 1800, 0.86]]), people: [], fore: [...C.fore([wear(P2, CAST.med, fa), wear(P1, CAST.med, fa)]), F((g, t) => { const fl = ((t - t0) * 6) % 1 < 0.5; glow(g, 140, 760, 760, fl ? 'rgba(255,40,60,1)' : 'rgba(60,120,255,1)', 0.38); glow(g, 1480, 760, 760, fl ? 'rgba(60,120,255,1)' : 'rgba(255,40,60,1)', 0.38); })] }); }
  // ---------- 8a "The doctor says fainting was the lucky outcome," (er2_w) ----------
  { const A = 'er2_w', t0 = T[16], t1 = T[17], pp = ppm(A, 'docFeet'), dp = pt(A, 'docFeet'), P = man(A, 'doc', K.docx, t0, { at: [dp[0] + 150, dp[1], pp], k: 0.82, speed: 1.0, mv: par(t0, t1, PA) }), fa = (t) => ({ ex: 'calm', mouth: 0.15 + 0.25 * max(0, sin(t * 11)), yaw: 0.5, tilt: 0.03 * sin(t * 3) }); slide(16);
    X.shot(A, t0, t1, { label: '8a the doctor says fainting was the lucky part', cam: hcam(P, t0, t1, 340, 540, 620, 1.08), people: [], fore: C.fore([wear(P, CAST.doc, fa, { k: 1.5 })], [layer(A, 'mid')]) }); }
  // ---------- 8b "and this can be much worse." (er2_a): scared in the bed, the monitor jumps ----------
  { const A = 'er2_a', t0 = T[17], t1 = T[18], P = bust(A, 'me', K.sitbed, t0, 740, 1900, 1464, { k: 1.05, speed: 1.0, trim: [14, 53], clipBelow: 2400, mv: par(t0, t1, PA) }), fa = (t) => ({ ex: 'scared', mouth: 0.3, mouthO: 1, yaw: 0.55, browUp: 1, tilt: 0.05 * sin(t * 10) }); slide(17);
    X.shot(A, t0, t1, { label: '8b this can be much worse', cam: hcam(P, t0, t1, 400, 600, 600, 1.15), people: [], fore: [...C.fore([wear(P, CAST.hero, fa)], [layer(A, 'rails', fgx(t0, t1, FA))])] }); }
  // ---------- 9a "Her friends come to visit," (hosp_h): two friends walk in ----------
  { const A = 'hosp_h', t0 = T[18], t1 = T[19], P = man(A, 'fa', K.fwalk, t0, { at: [440, 2330], H: 1500, travel: true, speed: 1.0, shadow: true }), Q = man(A, 'fb', K.fwalk, t0 + 0.08, { at: [180, 2300], H: 1500, travel: true, speed: 1.0, shadow: true }), fa = () => ({ ex: 'happy', mouth: 0.2, yaw: 0.95 }); slide(18);
    X.shot(A, t0, t1, { label: '9a her friends come to visit', cam: X.KC(t0, [[t0, 500, 1650, 0.95], [t1, 780, 1650, 1.0]]), people: [], fore: C.fore([wear(Q, CAST.fb, fa), wear(P, CAST.fa, fa)]) }); }
  // ---------- 9b "and they bring her a giant get-well balloon." (er2_c): a giant balloon over the bed ----------
  const tB = w(9, 'giant');
  { const A = 'er2_c', t0 = T[19], t1 = T[20], P = bust(A, 'me', K.awake, t0, 760, 1560, 1728, { k: 0.95, speed: 1.0, clipBelow: 2150, mv: par(t0, t1, PA) }), Q = bust(A, 'fa', K.fhold, t0, 330, 1100, 1500, { k: 0.8, speed: 1.0, mv: par(t0, t1, PA) }), fa = () => ({ ex: 'flat', mouth: 0.05, yaw: 0.5, eyeX: 2 }), fb = () => ({ ex: 'happy', mouth: 0.3, yaw: 0.5 }); slide(19);
    X.shot(A, t0, t1, { label: '9b a giant get-well balloon over her bed', cam: X.KC(t0, [[t0, 800, 1300, 0.72], [t1, 800, 1380, 0.8]]), people: [], fore: [...C.fore([wear(P, CAST.hero, fa), wear(Q, CAST.fa, fb)]), F((g, t) => { const k = popAt(t, t0 + 0.1, 0.4), d = par(t0, t1, PA)(t)[0]; g.save(); g.translate(600 + d, 560 - 20 * sin(t * 2)); g.scale(k, k); balloonAt(g, 0, 0, 380, '#FFC21F', 0.03 * sin(t * 2)); fitText(g, 'GET WELL', 0, -20, 480, 110, { col: '#E8203A', stroke: [INK, 8] }); fitText(g, 'SOON!', 0, 90, 340, 90, { col: '#E8203A', stroke: [INK, 8] }); g.restore(); })] }); }
  // ---------- 9c (hold): close, she stares at it, deadpan ----------
  { const A = 'er2_c', t0 = T[20], t1 = END, P = bust(A, 'me', K.awake, t0 - 0.3, 760, 1560, 1728, { k: 1.1, speed: 1.0, clipBelow: 2150, mv: par(t0, t1, PA) }), fa = (t) => ({ ex: 'flat', mouth: 0.04, yaw: 0.4, eyeX: 3, eyeY: -2 }); slide(20);
    X.shot(A, t0, t1, { label: '9c PUNCHLINE: she stares at the giant balloon', cam: hcam(P, t0, t1, 420, 540, 700, 1.08), people: [], fore: [...C.fore([wear(P, CAST.hero, fa)]), F((g, t) => { const k = 1, d = par(t0, t1, PA)(t)[0], [x, y, r] = P.headAt(t); g.save(); g.translate(x + 0.2 * r + d, y - 5 * r); balloonAt(g, 0, 0, 3.2 * r, '#FFC21F', 0.03 * sin(t * 2)); fitText(g, 'GET WELL', 0, -0.2 * r, 4 * r, 0.9 * r, { col: '#E8203A', stroke: [INK, 8] }); g.restore(); })] }); }
  for (const a of ANG) regPlate(a, () => {});
  X.caps({ em: ['helium', 'ER', "here's", 'party', 'balloons', 'squeaky', 'laughs', 'bigger', 'breath', 'oxygen', 'lungs', 'faints', 'floor', 'nine-one-one', 'paramedics', 'lucky', 'worse', 'visit', 'giant', 'get-well'], yAt: () => 1500 });
  X.S.sort((a, b) => a.t0 - b.t0);
  return X.done({ music: { t0: 0, t1: END } });
}
