// kit/wide/v3l262k14.js (K14 12-22): THE FULL SHORT with the slim body (*_k13 clips, clips-k13 release k14-clips) in every shot + the K11 faults fixed: the class orbit is now two still
// camera places (one exact orbit frame each = no double writing), the class gag is split (jug at home, hand up in class), glass on the counter, the road runs past mom's window, blanket over his lap.
// kit/wide/v3l262k13.js (K13 12-22): v3l262i with the SLIM BODY clips (k8/k13body.py: *_k13) in V2 hospital, V4 couch, V10 class; those are painted by lib/hybridbody13.js (region maps).
// kit/wide/v3l262i.js (K12 12-22): v3l262h + FLAT CLOTHES + a smaller BODY (globalThis.K12_BODY, default 0.87; v3l262i1.js = 1, shirt only). HQ = the head's size on screen, back to the old video's.
// kit/wide/v3l262h.js (K11 12-21): v3l262 with HYBRID people (old cartoon head on a 3D clip body, kit/lib/hybrid.js). STEP 2 = all 18 shots + constant edit motion (drift, tilt, push, layers at different speeds, props pop in on the word).
// kit/wide/v3l262.js (W3k 12-18): s262 "What If You Barely Drank Any Water". From spec-skeleton.js (U1) + the proven patterns of v3l260 (er2 propped, er2_w staff,
// class_orb, class_b), v3l251 (car_p rider, car_d driver), v3l253 (bath_s lid, bath_m mirror), v3l256 (er2_c bed), v3l235 (kitchen_b seat).
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s262-SHOTLIST.md. Real look: hero = guyE look (s5 skin, black buzz, no beard), cobalt tee; mom = girlA
// (s5 skin + black hair = family); nurseA; docA; teacher = girlD (not family). Props are always on a surface or at a live hand joint (same t0 as the act).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carDriver, carRider, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { fitText } from '../lib/short.js';
import * as B from '../lib/boards262.js';
import { useClips } from '../lib/clips.js';
import { useHybrid } from '../lib/hybrid.js';
const ANG = ['kitchen2_i', 'er2_a', 'er2_w', 'living_a_day', 'field_a', 'bath_s', 'bed_teen_a', 'class_orb', 'car_p', 'car_d', 'car_s', 'er2_c', 'bath_m', 'class_b', 'class_a', 'hall_b'];
const X = await S0('s262-skipped-water-er', ANG);
const { sin, cos, max, min, PI, abs, atan2, hypot } = Math;
HTMLImageElement.prototype.decode = async () => {};
const K = (id) => id + '_k13', CL = ['g_eat_34_k13', 'g_run_side_k13', 'g_clutch_stomach_34_k13', 'dr_hold_up_front_k13', 'g_reach_34_k13', 'm_hold_up_front_k13', 'g_sit_phone_34_k13', 'g_arms_up_front_k13', 'g_clutch_chest_34_k13', 'm_drive_side_k13', 'g_sit_34_k13', 'g_drink_34_k13', 'g_hold_up_front_k13', 'f_wave_front_k13', 'm_point_34_k13'];
const C = await useClips(X, CL), BODY = 0.87, HQ = 0.87, HY = useHybrid(C, { flat: true, body: BODY });
CAST.hero = { ...REAL_CAST.guyE, beard: null, kind: 'tee', top: '#2F6FE8', pants: '#2A2E5A' };   // never change skin for a gag (red glow only)
CAST.mom = { ...REAL_CAST.girlA, skin: CAST.hero.skin, hairCol: CAST.hero.hairCol, kind: 'sweater', top: '#E84A8A', pants: '#4A3A6A' };
CAST.nurse = { ...REAL_CAST.nurseA };
CAST.doc = { ...REAL_CAST.docA };
CAST.teach = { ...REAL_CAST.girlD, kind: 'sweater', top: '#3EA86A', pants: '#34405A' };
const wav = (t) => 0.5 + 0.5 * sin(2 * PI * t / 0.9);   // the pain comes in waves (0.9 s)
// plain stances of the old rig: only used to find where a head belongs in a room (no old body is ever drawn here)
for (const [n, o0] of [['push262', { stand: 1 }], ['clutch262', { seated: 1 }], ['hold262', {}], ['chug262', { seated: 1 }], ['pant262', {}], ['wait262', { seated: 1, dangle: 1, swing: 0 }], ['stretch262', { seated: 1 }], ['stab262', { seated: 1 }], ['cup262', {}], ['slurp262', { seated: 1 }], ['teach262', {}]]) ACTIONS[n] = (t) => ACTIONS.calmWatch(t, o0);
ACTIONS.rest262 = (t) => ACTIONS.bedHead(t, { exAt: [[0, 'tired']] });
export default function spec() {
  // the camera on a hybrid head: px = the cartoon head's width on screen, at screen (sx, sy); the picture always slides LEFT (DR px) while it pushes in, so every shot moves into the next one the same way
  const DR = 46, hcam = (h, t0, t1, px, sx, sy, k = 1.09, HK = 1.55, dy = 0) => { const f = (t, q, dx, ddy) => { const [x, y, r] = h.headAt(t), z = max(px * HQ * q / (1.63 * HK / BODY * r), 0.67); return [x + (540 - sx - dx) / z, y - 0.45 * r + (960 - sy - ddy) / z, z]; }; return X.KC(t0, [[t0, ...f(t0 + 0.03, 1, DR, dy)], [t1, ...f(t1 - 0.03, k, -DR, -dy), (u) => 0.7 * u + 0.3 * ss(u)]]); };
  // K14: the widest shots sat still at the plate's edge (zoom 0.67): a plain slow push
  const push = (t0, t1, a, b) => X.KC(t0, [[t0, ...a], [t1, ...b, (u) => 0.7 * u + 0.3 * ss(u)]]);
  // parallax: the person slides a little over the room, the foreground slides more (world px, same direction as the camera drift)
  const par = (t0, t1, A) => (t) => [A * (0.5 - cl((t - t0) / (t1 - t0))) * 2, 0], fgx = (t0, t1, A) => ({ tf: (t) => ({ dx: A * (0.5 - cl((t - t0) / (t1 - t0))) * 2 }) }), PA = 12, FA = 34;
  const back = (u) => { const x = cl(u) - 1; return 1 + 2.4 * x * x * x + 1.4 * x * x; };   // pop in: overshoots, then settles
  const popAt = (t, at, len = 0.3) => t < at ? 0 : back((t - at) / len);
  // a hybrid person: the clip's head bone at plate (hx, hy) in the frame trim[0]; handAt / toW give world points
  const hyb = (ang, id, clip, pos, pp, t0, o = {}) => { const m = C.meta(clip), tr = o.trim || [0, m.n - 1], f0 = m.frames[tr[0]], fl = o.flip ? -1 : 1, k = o.k ?? 1, S = k * pp / m.pxPerM, og0 = f0.org || m.origin, SB = S * BODY;   // K12: a seated body (hip) keeps its seat point; the others (legs hidden) keep the head where it was
    const at = o.hip ? [pos[0], pos[1], pp] : [pos[0] - (f0.head[0] - og0[0]) * SB * fl, pos[1] - (f0.head[1] - og0[1]) * SB, pp], sp = o.speed ?? 1, lp = o.loop ?? m.loop, len = tr[1] - tr[0] + 1;
    const P = C.person(ang, { id, at, k, flip: !!o.flip, shadow: false, clipBelow: o.clipBelow, acts: [[t0, clip, { root: false, trim: tr, speed: sp, loop: lp, hold: o.hold || 0 }]] });
    const fr = (t) => { const g = max(0, Math.floor(max(0, t - t0 - (o.hold || 0)) * sp * m.fps + 1e-6)); return m.frames[tr[0] + (lp ? g % len : min(g, len - 1))]; };
    P.toW = (t, q) => { const og = fr(t).org || m.origin; return [at[0] + (q[0] - og[0]) * S * BODY * fl, at[1] + (q[1] - og[1]) * S * BODY]; }; P.handAt = (t, n = 'R') => P.toW(t, fr(t).hands[n]); P.S = S * BODY; P.pp = pp * k * BODY; return P; };
  // the ER tray table is painted in the back plate: drawn again over a person who stands behind it
  const trayTop = [[760, 1587], [922, 1541], [954, 1546], [954, 1507], [1013, 1507], [1013, 1552], [1110, 1559], [1362, 1587], [1478, 1608], [1478, 1641], [1395, 1686], [1374, 2360], [1340, 2360], [1358, 1710], [1140, 1676], [1118, 1728], [1105, 1728], [1090, 1668], [760, 1626]];
  const tray = (g) => { const im = globalThis.__PLB || null; g.save(); g.beginPath(); trayTop.forEach((q, i) => (i ? g.lineTo(...q) : g.moveTo(...q))); g.closePath(); g.clip(); layer('er2_w', 'back')(g, 0, { x0: 0, x1: 1620, y0: 0, y1: 2880, z: 1 }, 0); g.restore(); };
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const desk = (ang, key = 'head', y) => { const m = ppm(ang, key); return [pt(ang, key)[0], (y ?? pt(ang, 'deskTop')[1]) - 0.4 * m, m]; };
  const propped = (ang, who, act, o, f = 1, dy = 1.05) => { const p0 = X.place(ang, 'head', who, act, o, 0.25, f), hd = pt(ang, 'head'); return X.place(ang, [hd[0] - 0.4 * p0.r * f, hd[1] - dy * p0.r, ppm(ang, 'head')], who, act, o, 0.25, f); };
  const toRig = (p, s) => [(s[0] - p.x) / (p.sc * p.f), (s[1] - p.y) / p.sc];
  const jW = (p, act, o, t0, n = 'CF') => (t) => X.jointAt(p, act, t - t0, o, n);
  const keyAt = (t0, t1, name, p, act, o, T0, J, hw, hh, dy = 0) => X.key(t0, t1, name, (t) => { const c = X.jointAt(p, act, t - T0, o, J); return [c[0] - hw, c[1] + dy - hh, c[0] + hw, c[1] + dy + hh]; });
  const pain = (p, act, o, t0, J = 'CF', k = 1) => (g, tl, v, t) => { const h = X.jointAt(p, act, t - t0, o, J); B.painPulse(g, h[0], h[1], p.r, t - t0, typeof k === 'function' ? k(t) : k); };
  // ---- word times (exact cloud words) ----
  const c1 = w(1, 'ended') - 0.05, c2 = w(1, "here's") - 0.05, c3 = w(2, 'he') - 0.05, c4 = w(2, 'and') - 0.05, c5 = w(3, 'hardly') - 0.05, c6 = w(3, 'and') - 0.05;
  const c7 = w(4, 'inside') - 0.05, c8 = w(4, 'pee') - 0.05, c9 = w(5, 'in') - 0.05, c10 = w(6, 'the') - 0.05, c11 = w(6, 'the', 1) - 0.05, c12 = w(7, 'a') - 0.05, c13 = w(7, 'the') - 0.05;
  const c14 = w(8, 'with') - 0.05, c15 = w(8, 'he') - 0.05, tGag = w(9, 'now') - 0.05, c17 = w(9, "he's") - 0.05;
  // ---------- V1 FRAME 0 (kitchen2_i, standing behind the island): he slides a full glass of water away, palm out "nah", head shake ----------
  const KI = 'kitchen2_i', T1 = -0.5, clipK = pt(KI, 'islandBack')[1] - 4, yT = lerp(pt(KI, 'islandBack')[1], pt(KI, 'islandTop')[1], 0.35), F1 = -1;
  const isl = (act, o) => { const q0 = X.place(KI, 'islandHead', 'hero', act, o, 0.25, F1); return X.place(KI, [q0.hx, clipK - 3.1 * q0.r, ppm(KI, 'islandHead')], 'hero', act, o, 0.25, F1); };
  const p1a = isl('calmWatch', {}), sG = 1.1 * p1a.r / 175;
  const gx0 = p1a.hx - 0.8 * p1a.r, gx1 = p1a.hx - 1.45 * p1a.r, hy1 = yT - 0.5 * 175 * sG, hOff = -0.33 * p1a.r;
  const o1 = { stand: 1, g0: toRig(p1a, [gx0 - hOff, hy1]), g1: toRig(p1a, [gx1 - hOff, hy1]), a0: 0.25, a1: 0.95 }, p1 = isl('push262', o1), z1 = X.headZ(p1, 440);
  const gX = (t) => lerp(gx0, gx1, ss((t - T1 - o1.a0) / (o1.a1 - o1.a0)));
  { const pp = ppm(KI, 'islandHead'), h = hyb(KI, 'me', 'g_reach_34_k13', [p1a.hx, clipK - (0.66 - 0.46 * (1 - BODY)) * pp], pp, 0, { flip: true, trim: [11, 47], loop: false, clipBelow: clipK, speed: 0.95 }), sg = 0.3 * pp / 175, gw = 42 * sg, x0 = h.handAt(0)[0] - gw * 1.25, xE = h.handAt(0.7)[0] - gw * 1.25;
    const gx = (t) => (t < 0.7 ? min(x0, h.handAt(t)[0] - gw * 1.25) : lerp(xE, xE - 0.1 * pp, 1 - Math.pow(1 - cl((t - 0.7) / 0.5), 3)));
    X.shot(KI, 0, c1, { label: '1 he slides the water away (frame 0)', cam: hcam(h, 0, c1, 350, 730, 545), people: [],
      fore: [...C.fore([HY.wrap(h, { C: CAST.hero, k: 1.55, move: par(0, c1, PA), face: (t) => ({ ex: 'angry', mouth: 0.06, yaw: 0.45 + 0.45 * sin(t * 11) * ss((t - 0.35) / 0.2) * (1 - ss((t - 1.5) / 0.4)), tilt: 0.05 * sin(t * 5), eyeY: 1 }) })], [layer(KI, 'island', fgx(0, c1, FA))]),
        (g, tl, v, t) => { const d = fgx(0, c1, FA).tf(t).dx, w0 = ss((t - 0.7) / 0.12) * (1 - ss((t - 1.1) / 0.3)); g.save(); g.translate(gx(t) + d, yT); g.rotate(-0.07 * w0 * sin((t - 0.7) * 26)); g.translate(-gx(t) - d, -yT); B.waterGlass(g, gx(t) + d, yT, sg, t * (1 + 2 * w0)); g.restore(); }] });
    X.key(0, c1, 'glass', (t) => [gx(t) - 45 * sg, yT - 175 * sg, gx(t) + 45 * sg, yT]); }
  // ---------- V2 "ended up in the ER." (er2_a): propped up in the ER bed, both hands at his side, waves of pain ----------
  const EA = 'er2_a', o2 = { seated: 1, bed: 1 }, p2 = propped(EA, 'hero', 'clutch262', o2, 1, 1.7), z2 = X.headZ(p2, 400); sit(EA, { p: p2, act: 'clutch262', o: o2 });
  X.whip(c1, { dx: -150 });
  { const pp = ppm(EA, 'head'), h = hyb(EA, 'me', 'g_clutch_stomach_34_k13', [p2.hx, p2.hy - 0.24 * pp], pp, c1, { flip: true, clipBelow: lerp(p2.hy - 0.24 * pp, 2330, BODY) + 0.06 * pp, speed: 1.5, trim: [8, 47] });
    // K14: the blanket goes up over his lap (the body used to end in a flat cut on the mattress)
    const lx = p2.hx, ly = lerp(p2.hy - 0.24 * pp, 2330, BODY) + 0.06 * pp, lap2 = (g, tl, v, t) => { const d = par(c1, c2, PA)(t)[0], b = 5 * sin((t - c1) * 5), P = (x, y, k = 1) => [lx + d + x * pp, ly + y * pp + b * k]; g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
      const top = () => { g.moveTo(...P(-0.7, 0.16, 0)); g.bezierCurveTo(...P(-0.52, 0.06), ...P(-0.4, -0.06), ...P(-0.2, -0.075)); g.bezierCurveTo(...P(0.0, -0.09), ...P(0.17, -0.09), ...P(0.27, -0.02)); }, edge = () => { g.bezierCurveTo(...P(0.34, 0.03), ...P(0.36, 0.1), ...P(0.33, 0.18, 0)); g.bezierCurveTo(...P(0.2, 0.3, 0), ...P(0.0, 0.42, 0), ...P(-0.2, 0.52, 0)); };
      g.beginPath(); top(); edge(); g.lineTo(...P(-0.7, 0.5, 0)); g.closePath(); const q = g.createLinearGradient(0, ly - 0.1 * pp, 0, ly + 0.45 * pp); q.addColorStop(0, '#55A3CE'); q.addColorStop(1, '#2A6FB4'); g.fillStyle = q; g.fill();
      g.save(); g.clip(); g.strokeStyle = '#EAF3F4'; g.lineWidth = 0.11 * pp; g.beginPath(); top(); g.stroke(); g.strokeStyle = 'rgba(20,50,90,0.35)'; g.lineWidth = 0.012 * pp; g.beginPath(); g.moveTo(...P(-0.32, 0.06)); g.quadraticCurveTo(...P(-0.22, 0.2), ...P(-0.3, 0.38)); g.moveTo(...P(0.1, 0.05)); g.quadraticCurveTo(...P(0.16, 0.14), ...P(0.06, 0.28)); g.stroke(); g.restore(); g.strokeStyle = INK; g.lineWidth = 0.0075 * pp; g.beginPath(); top(); edge(); g.stroke(); g.restore(); };
    X.shot(EA, c1, c2, { label: '2 he ended up in the ER', cam: hcam(h, c1, c2, 360, 600, 600), people: [],
      fore: [...C.fore([HY.wrap(h, { C: CAST.hero, k: 1.55, move: par(c1, c2, PA), face: (t) => { const q = wav(t - c1); return { ex: q > 0.45 ? 'pain' : 'scared', mouth: 0.15 + 0.25 * q, mouthO: q > 0.6 ? 1 : 0, yaw: 0.55, tilt: 0.08 * q + 0.03 * sin(t * 9) }; } })], [layer(EA, 'blanket'), lap2, layer(EA, 'rails', fgx(c1, c2, FA))]),
        (g, tl, v, t) => { const [x, y] = h.handAt(t); B.painPulse(g, x + par(c1, c2, PA)(t)[0], y, 0.16 * pp * BODY, t - c1); }] }); }
  // ---------- V3 "Here's why." (er2_w): the nurse alone holds up an IV fluid bag (no SFX on Here's) ----------
  const EW = 'er2_w', oN = { hy: -6 }, pN = X.place(EW, 'nurse', 'nurse', 'hold262', oN, 0.25, -1), zW = X.headZ(pN, 430), hN = jW(pN, 'hold262', oN, c2), sI = 1.1 * pN.r / 180;
  X.whip(c2, { dx: -150 });
  { const pp = ppm(EW, 'nurse'), h = hyb(EW, 'nurse', 'm_hold_up_front_k13', [pN.hx, pN.hy], pp, c2, { trim: [19, 47], speed: 1.3 });
    X.shot(EW, c2, c3, { label: "3 here's why (nurse, IV bag)", cam: hcam(h, c2, c3, 360, 640, 580, 1.08), people: [],
      fore: C.fore([HY.wrap(h, { C: CAST.nurse, k: 1.5, handOnly: true, move: par(c2, c3, PA), under: (g, t, q) => { g.save(); g.translate(...q.hand); g.rotate(0.1 * sin((t - c2) * 6) * (1 - 0.6 * cl(t - c2))); B.ivBag(g, 0, 0.01 * q.M, q.M * 0.00125, t); g.restore(); }, face: (t) => ({ ex: 'calm', mouth: 0.06, yaw: -0.3 - 0.15 * sin(t * 2), tilt: 0.05 * sin(t * 3), browUp: 0.6 }) })], [layer(EW, 'mid'), tray, (g, tl, v, t) => { const [x, y] = h.handAt(t); g.save(); g.beginPath(); g.rect(x - pp, y + 0.075 * pp * BODY, 2 * pp, 2 * pp); g.clip(); g.translate(x + par(c2, c3, PA)(t)[0], y); g.rotate(0.1 * sin((t - c2) * 6) * (1 - 0.6 * cl(t - c2))); B.ivBag(g, 0, 0.01 * pp * BODY, 0.00125 * pp * BODY, t); g.restore(); }]) });
    X.key(c2, c3, 'ivbag', (t) => { const [x, y] = h.handAt(t); return [x - 0.1 * pp, y, x + 0.1 * pp, y + 0.3 * pp]; }); }
  // ---------- V4 "He drinks soda, not water," (living_a_day couch): he chugs a soda; a full water glass stands untouched on the coffee table ----------
  const LA = 'living_a_day', o4 = { at: w(2, 'drinks') - c3 - 0.15, yaw: 0.5 }, q4 = seated(LA, 'couchHip', 'hero', 'chug262', o4), p4 = q4.p, z4 = X.headZ(p4, 420), sC = 0.55 * p4.r / 110, tt = pt(LA, 'tableTop');
  X.whip(c3, { dx: -150 });
  { const HK = 1.55, hp = X.jointAt(p4, 'chug262', 0, o4, 'H'), tB = w(2, 'drinks') - 0.2, h = C.person(LA, { id: 'me', at: [hp[0], hp[1], ppm(LA, 'couchHip')], shadow: false, acts: [[c3, 'g_eat_34_k13', { root: false, trim: [5, 16], hold: max(0, tB - c3 - 0.45), loop: false }]] });
    X.shot(LA, c3, c4, { label: '4 he drinks soda, not water', cam: hcam(h, c3, c4, 370, 500, 600), people: [],
      fore: [...C.fore([HY.wrap(h, { C: CAST.hero, k: HK, move: par(c3, c4, PA * 0.5), handFrom: { k: 9, rot: -0.15, dx: 0.015, dy: 0.035 }, under: (g, t, q) => { const s0 = q.M * 0.00145, [hx, hy] = q.hand; const [mx, my] = q.mouth, a = atan2(hy - my, hx - mx), u = q.up; B.sodaCan(g, lerp(hx, mx + cos(a) * 68 * s0, u), lerp(hy - 0.03 * q.M, my + sin(a) * 68 * s0, u), s0, lerp(0.1, a - PI / 2, u)); }, face: (t) => { const k = ss((t - tB) / 0.3); return { ex: k > 0.5 ? 'happy' : 'calm', yaw: 0.7, tilt: -0.1 * k }; } })], [layer(LA, 'table', fgx(c3, c4, FA))]), (g, tl, v, t) => { const u = back((t - w(2, 'water') + 0.12) / 0.35), d = fgx(c3, c4, FA).tf(t).dx; B.waterGlass(g, p4.hx + 1.25 * p4.r + d + (1 - u) * 5 * p4.r, tt[1] + 6, 0.8 * p4.r / 175, t); }] }); }
  // ---------- V5 "and sweats through soccer practice." (field_a, waist-up): hands on hips, panting, sweat flying ----------
  const FD = 'field_a', o5 = {}, p5 = standOn(X, FD, 'field', 'hero', 'pant262', o5, 1), z5 = X.headZ(p5, 470);
  X.whip(c4, { dx: -150 });
  // he runs at the clip's REAL speed (a new pose every 2 video frames): the path leaves the plate, the field goes on as mirrored copies of the same plate
  { const mr = C.meta('g_run_side_k13'), gp = C.floorAt(FD, 420, 1950)[2], a = [420, 1950], b = [420 + mr.mps * gp * (c5 - c4) * 0.92, 1950], h = C.person(FD, { id: 'me', path: [[c4, ...a], [c5, ...b]], flip: 'auto', shadowA: 0.7, acts: [[c4, 'g_run_side_k13', {}]] }), SH = (t) => (b[0] - a[0]) * cl((t - c4) / (c5 - c4)) - 330 + 60 * cl((t - c4) / (c5 - c4)), MX = (t) => 725 + 50 * cl((t - c4) / (c5 - c4)) - h.groundAt(t)[0], H = (t) => { const q = h.headAt(t); return [q[0] + MX(t), q[1], q[2]]; }, z = 1.13;
    X.shot(FD, c4, c5, { label: '5 he sweats through soccer practice (he runs)', cam: X.KC(c4, [[c4, 800, 1440, z], [c5, 830, 1420, z * 1.08, (u) => u]]), so: { under: (g, tl, v, t) => { g.translate(-SH(t), 0); for (let n = -1; n < 7; n++) { g.save(); if (n % 2) { g.translate(1620 * (n + 1), 0); g.scale(-1, 1); } else g.translate(1620 * n, 0); layer(FD, 'back')(g, 0, { x0: 0, x1: 1620, y0: 0, y1: 2880, z: 1 }, 0); g.restore(); } g.translate(SH(t), 0); } }, people: [],
      fore: [...C.fore([HY.wrap(h, { C: CAST.hero, k: 1.55, face: (t) => ({ ex: 'tired', mouth: 0.4 + 0.15 * sin(t * 9), mouthO: 1, yaw: 1, neck: 0.55, eyeX: 3 }), neckW: 1.35, move: (t) => [MX(t), 0] })]), (g, tl, v, t) => { const [x, y, r] = H(t); B.sweat(g, x, y - 0.3 * r, 2.1 * r, t, 1); }] }); }
  // ---------- V6 "He hardly ever pees," (bath_s): on the closed lid, bored, waiting ----------
  const BS = 'bath_s', o6 = { dangle: 1, swing: 0 }, q6 = seated(BS, 'loHip', 'hero', 'wait262', o6, -1), p6 = q6.p, z6 = X.headZ(p6, 400);
  X.whip(c5, { dx: -150 });
  { const hp = pt(BS, 'loHip'), pp = ppm(BS, 'loHip'), h = hyb(BS, 'me', 'g_sit_phone_34_k13', hp, pp, c5, { hip: true, flip: true, trim: [24, 53], speed: 1.25 });
    X.shot(BS, c5, c6, { label: '6 he hardly ever pees (on the lid)', cam: hcam(h, c5, c6, 350, 580, 640, 1.1), people: [],
      fore: C.fore([HY.wrap(h, { C: CAST.hero, k: 1.55, move: par(c5, c6, 4), face: (t) => ({ ex: 'flat', mouth: 0.05, yaw: 0.6, tilt: 0.06 + 0.04 * sin(t * 3), eyeY: 2 }) })]) }); }
  // ---------- V7 [board] "and when he does, it's dark yellow." (the PEE CHECK chart on the bathroom wall: the marker slides to DARK) ----------
  X.whip(c6, { zoom: 0.16 });
  X.board(B.chartBoard, c6, c7, { label: '7 board: the pee chart, dark yellow', bg: '#2EC4B6', o: { at: w(3, 'dark') - c6 }, cam: X.KC(c6, [[c6, 512, 960, 1.05], [c7, 568, 990, 1.13]], false) });
  // ---------- V8 "Inside his kidney, stuff in his" (bed_teen_a, morning): a big stretch on the bed edge; a soft glow at his lower back (he feels nothing) ----------
  const BA = 'bed_teen_a', o8 = { seated: 1 }, p8 = X.place(BA, 'head', 'hero', 'stretch262', o8, 0.25, 1), z8 = X.headZ(p8, 400); (SE[BA] = SE[BA] || []).push(clinicSeat(X, { p: p8, act: 'stretch262', o: o8 }));
  X.whip(c7, { dx: -150 });
  { const pp = ppm(BA, 'head'), h = hyb(BA, 'me', 'g_arms_up_front_k13', [p8.hx, p8.hy - 0.24 * pp], pp, c7, { speed: 1.2 });
    X.shot(BA, c7, c8, { label: '8 inside his kidney (morning stretch, kidney glow)', cam: hcam(h, c7, c8, 300, 560, 700, 1.13), people: [],
      fore: [...C.fore([HY.wrap(h, { C: CAST.hero, k: 1.55, move: par(c7, c8, PA), face: (t) => ({ ex: 'tired', mouth: 0.55, mouthO: 1, yaw: 0.3, tilt: -0.1 + 0.05 * sin(t * 2.4), blink: t - c7 > 0.35 && t - c7 < 1.2 ? 1 : undefined }) })], [layer(BA, 'mid', fgx(c7, c8, FA))]),
        (g, tl, v, t) => { const [x, y] = h.headAt(t); glow(g, x - 0.1 * pp * BODY, y + 0.56 * pp * BODY, 0.13 * pp * BODY * (0.6 + 0.4 * popAt(t, w(4, 'kidney'))), 'rgba(255,200,60,1)', 0.45 + 0.3 * sin(t * 6)); }] }); }
  // ---------- V9 [board] "pee clumps into a tiny stone." (inside the kidney: crystals clump on 'clumps', the stone on 'stone') ----------
  X.whip(c8, { zoom: 0.16 });
  X.board(B.kidneyBoard, c8, c9, { label: '9 board: crystals clump into a stone', bg: '#7A1A3A', o: { clumpAt: w(4, 'clumps') - c8, stoneAt: w(4, 'stone') - c8 }, cam: X.KC(c8, [[c8, 512, 960, 1.05], [c9, 568, 980, 1.13]], false) });
  // ---------- V10 "In class, a stabbing pain / hits his back and side." (class_orb): two still camera places of the orbit plate (exact frames 1 and 14 = 50 degrees apart, so nothing is drawn double) ----------
  const CO = 'class_orb', c10b = w(5, 'hits') - 0.05, tS = w(5, 'stabbing') - 0.08; X.whip(c9, { dx: -150 }); X.whip(c10b, { dx: -150 });
  { const pp = ppm(CO, 'head'), EDGE = { 1: [-0.012, 2018], 14: [0.292, 1798] };   // the desk's back edge in the orbit frame (measured): he is hidden exactly below it
    for (const [n, t0, t1, lab] of [[1, c9, c10b, '10a in class, a stabbing pain'], [14, c10b, c10, '10b hits his back and side (from the side)']]) {
      const OR = X.orbit(CO, t0, t1, { u: () => n / 14 }), S = pt(CO, 'orbHead'), [a, b] = EDGE[n], desk10 = (g) => { g.moveTo(-400, -400); g.lineTo(2100, -400); g.lineTo(2100, a * 2100 + b + 2); g.lineTo(-400, -400 * a + b + 2); g.closePath(); };
      const pos = [S[0], S[1] + 0.035 * pp], h1 = n === 1 ? hyb(CO, 'me', 'g_sit_34_k13', [S[0], S[1] + 0.15 * pp], pp, c9, { k: 0.86, speed: 1.3 }) : null, h2 = hyb(CO, 'me', 'g_clutch_stomach_34_k13', pos, pp, n === 1 ? tS : c10b, { k: 0.86, speed: 1.3, flip: n === 14, trim: n === 1 ? [0, 47] : [12, 47] });
      const fa = (t) => ({ ex: 'focus', mouth: 0.04, yaw: 0.6, tilt: 0.05 + 0.03 * sin(t * 4), eyeY: 3 }), fb = (t) => { const q = wav(t - tS); return { ex: n === 14 && q > 0.35 ? 'pain' : 'scared', mouth: 0.3 + 0.15 * q, mouthO: 1, yaw: 0.6, tilt: 0.09 * q * (n === 14 ? 1 : -1) }; };
      const mv = par(t0, t1, PA), jolt = (t) => { const u = t - tS; return [mv(t)[0], n === 1 ? 0.115 * pp * (1 - back(cl(u / 0.22))) : 0]; };
      X.shot(CO, t0, t1, { label: lab, so: OR.so, cam: hcam(h2, t0, t1, n === 1 ? 330 : 365, n === 1 ? 560 : 500, n === 1 ? 640 : 610), people: [],
        fore: [...C.fore([...(h1 ? [HY.wrap(h1, { C: CAST.hero, k: 1.55, on: [c9, tS], clip: desk10, move: mv, face: fa })] : []), HY.wrap(h2, { C: CAST.hero, k: 1.55, on: [n === 1 ? tS : c10b, 99], clip: desk10, move: jolt, face: fb })]),
          (g, tl, v, t) => { if (t < tS) return; const [x, y] = h2.handAt(t); B.painPulse(g, x + mv(t)[0], min(y, a * x + b - 0.03 * pp), 0.15 * pp * BODY, t - tS, ss((t - tS) / 0.12)); }] }); } }
  // ---------- V11 "The pain comes in waves" (car_p): curled in the passenger seat, pain pulses ----------
  const CP = 'car_p', o11 = { seated: 1 }, q11 = sit(CP, carRider(X, CP, 'hero', -1, 'clutch262', o11)), p11 = q11.p, z11 = X.headZ(p11, 420);
  X.whip(c10, { dx: -150 });
  { const pp = ppm(CP, 'pHip'), h = hyb(CP, 'me', 'g_clutch_chest_34_k13', [p11.hx, p11.hy - 0.02 * pp], pp, c10, { k: 0.86, flip: true, speed: 1.5 });
    X.shot(CP, c10, c11, { label: '11 the pain comes in waves (car)', cam: push(c10, c11, [788, 1447, 0.69], [728, 1425, 0.757]), people: [],
      fore: [...C.fore([HY.wrap(h, { C: CAST.hero, k: 1.55, move: par(c10, c11, PA * 0.6), face: (t) => { const q = wav(t - c10); return { ex: q > 0.45 ? 'pain' : 'scared', mouth: 0.2 + 0.25 * q, mouthO: q > 0.6 ? 1 : 0, yaw: 0.5, tilt: 0.1 * q }; }, neckW: 1.3 })], [layer(CP, 'dash', fgx(c10, c11, FA))]),
        (g, tl, v, t) => { const [x, y] = h.headAt(t); B.painPulse(g, x + 0.05 * pp * BODY, y + 0.35 * pp * BODY, 0.14 * pp * BODY, t - c10); }] }); }
  const c12a = w(6, 'er') - 0.42;   // "to the ER"
  // ---------- V12 "the whole ride to the ER." (car_d): mom drives fast, the car shakes ----------
  const CD = 'car_d', qD = sit(CD, carDriver(X, CD, 'mom', -1, { steer: 0.6, shake: 1, ex: 'determined' })), pD = qD.p, zD = X.headZ(pD, 410);
  { const CS = 'car_s', pp = ppm(CS, 'dHip'), h = hyb(CS, 'mom', 'm_drive_side_k13', [pt(CS, 'dHip')[0] - 50, pt(CS, 'dHip')[1]], pp, c11, { hip: true, k: 0.72, speed: 1.4 }); X.whip(c11, { dx: -150 });
    // K14: the world runs past the window (the glass area of the plate, measured), lawn, houses, trees, a fence; ~11 m/s
    const WIN = [[[270, 824], [1200, 824], [1200, 856], [1250, 859], [1620, 1236], [1620, 1291], [393, 1291], [387, 1245], [305, 1255], [294, 945], [277, 925]], [[1385, 814], [1620, 670], [1620, 1060]], [[0, 822], [95, 822], [72, 863], [0, 863]]];
    const road = (g, tl, v, t) => { const q = 1500 * (t - c11), W = 1400; g.save(); g.beginPath(); for (const P of WIN) { P.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.closePath(); } g.clip(); const sky = g.createLinearGradient(0, 650, 0, 1230); sky.addColorStop(0, '#4E9BE8'); sky.addColorStop(1, '#A8DCF6'); g.fillStyle = sky; g.fillRect(-50, 600, 1750, 700);
      g.strokeStyle = INK; g.lineWidth = 6; g.lineJoin = 'round';
      for (let n = -1; n < 5; n++) { const x = n * 620 - (q * 0.22) % 620; g.fillStyle = '#FFFFFF'; g.globalAlpha = 0.9; g.beginPath(); g.ellipse(x, 880, 120, 34, 0, 0, 7); g.ellipse(x + 70, 860, 80, 34, 0, 0, 7); g.fill(); g.globalAlpha = 1; }
      g.fillStyle = '#58B830'; g.fillRect(-50, 1170, 1750, 140);
      const n0 = Math.floor(q / W); for (let n = n0 - 1; n < n0 + 4; n++) { const x = n * W - q, k = ((n % 4) + 4) % 4, col = ['#E0602A', '#F2C14A', '#8C6AD0', '#EFE6D0'][k], rf = ['#7A2E1C', '#8A4A22', '#3E2E72', '#A8402E'][k];
        g.fillStyle = col; g.fillRect(x, 960, 620, 260); g.strokeRect(x, 960, 620, 260); g.fillStyle = rf; g.beginPath(); g.moveTo(x - 50, 965); g.lineTo(x + 310, 760); g.lineTo(x + 670, 965); g.closePath(); g.fill(); g.stroke();
        g.fillStyle = '#CFE8F6'; for (const d of [70, 420]) { g.fillRect(x + d, 1020, 130, 110); g.strokeRect(x + d, 1020, 130, 110); } g.fillStyle = '#5A3018'; g.fillRect(x + 262, 1050, 96, 170); g.strokeRect(x + 262, 1050, 96, 170);
        g.fillStyle = '#6E4424'; g.fillRect(x + 960, 1040, 46, 190); g.strokeRect(x + 960, 1040, 46, 190); g.fillStyle = '#2FA02A'; g.beginPath(); g.arc(x + 983, 960, 140, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#4CC03E'; g.beginPath(); g.arc(x + 945, 925, 60, 0, 7); g.fill(); }
      const f = (q * 1.5) % 150; g.fillStyle = '#F6F6F2'; for (let x = -f - 150; x < 1700; x += 150) { g.fillRect(x, 1212, 74, 90); g.strokeRect(x, 1212, 74, 90); } g.fillRect(-50, 1232, 1750, 22); g.restore();
      g.save(); g.strokeStyle = INK; g.lineWidth = 5; for (const P of WIN) { g.beginPath(); P.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.closePath(); g.stroke(); } g.restore(); };
    X.shot(CS, c11, c12a, { label: '12 mom drives him to the ER', cam: push(c11, c12a, [800, 1440, 0.68], [780, 1420, 0.715]), people: [],
      fore: [road, (g, tl, v, t) => { const [x, y] = h.handAt(t); g.save(); g.translate(x + 0.015 * pp, y + 0.05 * pp + 3 * sin(t * 31)); g.lineCap = 'round'; for (const [c, k] of [[INK, 1], ['#4A4F60', 0.6]]) { g.strokeStyle = c; g.lineWidth = 0.055 * pp * k; g.beginPath(); g.moveTo(0, 0.015 * pp); g.lineTo(0.3 * pp, 0.2 * pp); g.stroke(); g.lineWidth = 0.036 * pp * k; g.beginPath(); g.ellipse(0, 0, 0.055 * pp, 0.15 * pp, -0.35 + 0.05 * sin(t * 9), 0, 2 * PI); g.stroke(); } g.restore(); }, ...C.fore([HY.wrap(h, { C: CAST.mom, k: 1.5, move: (t) => [par(c11, c12a, 6)(t)[0], 3 * sin(t * 31)], face: (t) => ({ ex: 'angry', mouth: 0.12, yaw: 0.95, tilt: 0.05 + 0.03 * sin(t * 12), eyeX: 3, neck: 0.4 }) })], [layer(CS, 'console', fgx(c11, c12a, 16))])] }); }
  X.shake(c11 + 0.3, 10, 0.5);
  // ---------- V12b "to the ER." (hall_b): rushing down the hospital hall toward the EMERGENCY sign ----------
  X.whip(c12a, { dx: -150 });
  { const HL = 'hall_b'; X.shot(HL, c12a, c12, { label: '12b rushing down the ER hall', cam: X.KC(c12a, [[c12a, 800, 1290, 0.7], [c12, 806, 1180, 1.75, (u) => u * u * 0.5 + u * 0.5]], false), people: [], fore: [(g) => { g.save(); g.fillStyle = '#D8262E'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(686, 1096, 292, 76, 8); g.fill(); g.stroke(); fitText(g, 'EMERGENCY', 832, 1135, 262, 50, { col: '#FFFFFF' }); g.restore(); }] }); X.shake(c12a, 9, c12 - c12a); }
  // ---------- V13 "A scan shows" (er2_w): the doctor alone holds up the scan film ----------
  const oD = { hy: 12, talk: 1 }, pDc = X.place(EW, 'nurse', 'doc', 'hold262', oD, 0.25, -1), zDc = X.headZ(pDc, 430), hD = jW(pDc, 'hold262', oD, c12), sF = 1.0 * pDc.r / 230;
  X.whip(c12, { dx: -150 });
  { const pp = ppm(EW, 'nurse'), m = C.meta('dr_hold_up_front_k13'), f0 = m.frames[0], S = X.jointAt(pDc, 'hold262', 0.1, oD, 'S'), dy = (f0.org[1] - (f0.head[1] + 1.35 * f0.head[2])) / m.pxPerM * pp, dx = (f0.org[0] - f0.head[0]) / m.pxPerM * pp;
    const h = C.person(EW, { id: 'doc', at: [S[0] + dx * BODY, S[1] + dy * BODY - 0.3 * (1 - BODY) * pp, pp], shadow: false, acts: [[c12, 'dr_hold_up_front_k13', { root: false, trim: [19, 47], speed: 1.2 }]] });
    X.shot(EW, c12, c13, { label: '13 a scan shows (doctor, film)', cam: hcam(h, c12, c13, 365, 640, 640, 1.07, 1.5), people: [],
      fore: C.fore([HY.wrap(h, { C: CAST.doc, k: 1.5, handOnly: true, move: par(c12, c13, PA), under: (g, t, q) => { const s0 = q.M * 0.0014; g.save(); g.translate(q.hand[0], q.hand[1]); g.rotate(-0.12 + 0.05 * sin(t * 3)); B.scanFilm(g, -132 * s0, 14 * s0, s0, 0, t); g.restore(); }, face: (t) => ({ ex: 'calm', mouth: 0.15 + 0.2 * max(0, sin(t * 11)), yaw: -0.35 - 0.1 * sin(t * 2.2), tilt: 0.05 * sin(t * 3), eyeY: 1 }) })], [layer(EW, 'mid'), tray]) }); }
  // ---------- V14 [board] "the stone stuck in the tube to his bladder." (the scan screen: the stone slides down and sticks on 'stuck') ----------
  X.whip(c13, { zoom: 0.16 });
  X.board(B.scanBoard262, c13, c14, { label: '14 board: the stone stuck in the tube', bg: '#1C2A4A', o: { stuckAt: w(7, 'stuck') - c13 + 0.1, lab: 1 }, cam: X.KC(c13, [[c13, 512, 960, 1.05], [c14, 568, 990, 1.13]], false) });
  // ---------- V15 "With fluids and medicine," (er2_c): in the ER bed (bed.js body), the IV bag drips above him ----------
  const MED = [405, 1640], E15 = 'er2_c', o15 = {}, p15 = X.place(E15, 'head', 'hero', 'rest262', o15, 0.25, 1), z15 = X.headZ(p15, 400), IV = pt(E15, 'iv');
  X.whip(c14, { dx: -150 });
  { const pp = ppm(E15, 'head'), h = hyb(E15, 'me', 'g_drink_34_k13', [p15.hx - 0.02 * pp, p15.hy - 0.2 * pp], pp, c14, { flip: true, clipBelow: p15.hy + 0.52 * pp, speed: 1.15, trim: [5, 40], loop: false }), tM = w(8, 'medicine') - 0.05, R = 0.16 * pp;
    const iv = (g, t) => { const u = back((t - c14 + 0.12) / 0.4), bx = p15.hx + 1.86 * R, by = p15.hy - 3.6 * R - (1 - u) * 5 * R; g.save(); g.strokeStyle = INK; g.lineCap = 'round'; for (const [c, lw] of [[INK, 0.13], ['#9AA4B4', 0.08]]) { g.strokeStyle = c; g.lineWidth = lw * R; g.beginPath(); g.moveTo(bx + 0.5 * R, by - 1.5 * R); g.lineTo(bx + 0.5 * R, by + 9 * R); g.moveTo(bx + 0.5 * R, by - 0.1 * R); g.lineTo(bx, by - 0.1 * R); g.stroke(); } g.translate(bx, by); g.rotate(0.12 * sin((t - c14) * 7) * (1 - cl((t - c14) / 1.4))); B.ivBag(g, 0, 0, 1.25 * R / 100, t); g.restore(); };
    const pills = (g, t) => { const k = popAt(t, tM); if (k <= 0) return; g.save(); g.translate(...MED); g.scale(k * pp / 900, k * pp / 900); g.strokeStyle = INK; g.lineWidth = 7; g.fillStyle = '#F28A1E'; g.beginPath(); g.roundRect(-55, -150, 110, 150, 16); g.fill(); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-64, -190, 128, 46, 10); g.fill(); g.stroke(); g.fillRect(-52, -112, 104, 70); g.fillStyle = '#D8323A'; g.fillRect(-9, -104, 18, 54); g.fillRect(-27, -86, 54, 18); g.restore(); };
    // K14: the plate's mattress edge had a ragged bite and no line where it covers his shirt: a clean sheet edge with an ink line
    const sheet15 = (g) => { const top = () => { g.moveTo(476, 1652); g.lineTo(560, 1688); g.bezierCurveTo(640, 1735, 700, 1840, 830, 1893); g.bezierCurveTo(920, 1927, 1000, 1938, 1078, 1957); }; g.save(); g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath(); top(); g.lineTo(1060, 1985); g.lineTo(780, 1925); g.lineTo(600, 1810); g.lineTo(520, 1700); g.closePath(); const q = g.createLinearGradient(560, 0, 1080, 0); q.addColorStop(0, 'rgb(230,240,222)'); q.addColorStop(0.5, 'rgb(227,229,214)'); q.addColorStop(1, 'rgb(217,215,200)'); g.fillStyle = q; g.fill(); g.strokeStyle = INK; g.lineWidth = 0.0075 * pp; g.beginPath(); top(); g.stroke(); g.restore(); };
    X.shot(E15, c14, c15, { label: '15 fluids and medicine (IV)', cam: push(c14, c15, [832, 1447, 0.682], [892, 1412, 0.752]), people: [],
      fore: [(g, tl, v, t) => { iv(g, t); pills(g, t); }, ...C.fore([HY.wrap(h, { C: CAST.hero, k: 1.55, move: par(c14, c15, PA), under: (g, t, q) => { const u = q.up, k = q.M * 0.0013; g.save(); g.translate(q.hand[0] + 0.02 * q.M, q.hand[1] - 0.02 * q.M); g.rotate(-1.0 * u); g.scale(k, k); g.fillStyle = 'rgba(150,215,255,0.85)'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(-42, -80); g.lineTo(-32, 62); g.lineTo(32, 62); g.lineTo(42, -80); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#E9F7FF'; g.beginPath(); g.ellipse(0, -80, 42, 13, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fillRect(-26, -56, 9, 96); g.restore(); }, face: (t) => ({ ex: t - c14 > 0.7 ? 'calm' : 'tired', mouth: 0.08, yaw: 0.35, tilt: -0.08 + 0.05 * sin(t * 2.6), eyeX: 1.5, eyeY: -1 }) })], [layer(E15, 'blanket'), sheet15, layer(E15, 'rails', fgx(c14, c15, FA))])] }); }
  // ---------- V16 "he finally pees it out." (bath_m mirror): he holds up a little cup with the tiny stone, a big relieved grin ----------
  const BM = 'bath_m', o16 = { at: w(8, 'out') - c15 - 0.35 }, p16 = standOn(X, BM, 'mir', 'hero', 'cup262', o16, 1), z16 = X.headZ(p16, 420), hC = jW(p16, 'cup262', o16, c15), sU = 0.85 * p16.r / 110;
  X.whip(c15, { dx: -150 });
  { const pp = ppm(BM, 'mirHead'), h = hyb(BM, 'me', 'g_hold_up_front_k13', [p16.hx, p16.hy], pp, c15, { trim: [24, 47], speed: 1.2 }), tP = w(8, 'out') - 0.35;
    X.shot(BM, c15, tGag, { label: '16 he finally pees it out (the stone in a cup)', cam: hcam(h, c15, tGag, 370, 590, 660, 1.1), people: [],
      fore: C.fore([HY.wrap(h, { C: CAST.hero, k: 1.55, handOnly: true, move: (t) => [par(c15, tGag, PA)(t)[0], -10 * abs(sin((t - tP) * 8)) * ss((t - tP) / 0.1) * (1 - ss((t - tP - 0.7) / 0.3))], under: (g, t, q) => { const k = 0.35 + 0.65 * popAt(t, c15 + 0.1); const u = q.M * 0.0016 * k; g.save(); g.translate(q.hand[0] - 0.012 * q.M, q.hand[1] - 0.05 * q.M); g.rotate(-0.06 + 0.04 * sin(t * 5)); g.scale(u, u); g.fillStyle = 'rgba(220,240,255,0.6)'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(-46, -66); g.lineTo(-34, 52); g.lineTo(34, 52); g.lineTo(46, -66); g.closePath(); g.fill(); g.stroke();
        g.fillStyle = '#C8A878'; g.lineWidth = 4; g.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2, rr = i % 2 ? 13 : 20; g.lineTo(rr * cos(a), -10 + rr * sin(a)); } g.closePath(); g.fill(); g.stroke(); for (let i = 0; i < 3; i++) glow(g, -72 + 14 * i, -60 + 34 * i, 20 * sin(PI * ((t * 1.5 + i / 3) % 1)), 'rgba(255,255,200,1)', 0.9); g.restore(); }, face: (t) => { const k = ss((t - tP) / 0.15); return { ex: k > 0.3 ? 'grin' : 'tired', mouth: k > 0.3 ? 0.35 : 0.1, yaw: -0.25, tilt: 0.06 * sin(t * 6) * k, browUp: k }; } })], [layer(BM, 'vanity', fgx(c15, tGag, FA))]) });
    X.key(c15 + 0.4, tGag, 'cup', (t) => { const [x, y] = h.handAt(t); return [x - 0.1 * pp, y - 0.16 * pp, x + 0.1 * pp, y + 0.08 * pp]; }); }
  // ---------- V17a THE GAG, HARD CUT (music stops) "Now he drinks so much water," (living_a_day, wider + from the table): a giant jug on the coffee table, the water drops fast through a straw ----------
  const tU = w(9, 'his') - 0.08, jugL = (g, x, y, s, lv, t) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = 'rgba(190,228,250,0.55)'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.roundRect(-90, -330, 180, 330, 40); g.fill(); g.save(); g.clip(); const yy = -20 - 270 * lv; g.fillStyle = 'rgba(70,165,250,0.85)'; g.beginPath(); g.moveTo(-95, yy + 7 * sin(t * 14)); g.quadraticCurveTo(0, yy - 14 * sin(t * 14), 95, yy - 7 * sin(t * 14)); g.lineTo(95, 10); g.lineTo(-95, 10); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.8)'; for (let i = 0; i < 6; i++) { const q = (t * 1.7 + i / 6) % 1, by = -20 - 270 * lv * q; g.beginPath(); g.arc(-50 + 20 * i + 8 * sin(t * 9 + i), by, 9 - 4 * q, 0, 7); g.fill(); } g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(-70, -300, 20, 240); g.restore(); g.beginPath(); g.roundRect(-90, -330, 180, 330, 40); g.stroke();
    g.fillStyle = '#2A4AC8'; g.beginPath(); g.roundRect(-40, -380, 80, 56, 12); g.fill(); g.stroke(); g.restore(); };
  const strawTo = (g, J, E, r) => { g.save(); g.lineCap = 'round'; for (const [c, lw] of [[INK, 0.13], ['#FF5AA0', 0.08]]) { g.strokeStyle = c; g.lineWidth = lw * r; g.beginPath(); g.moveTo(J[0], J[1] + 0.1 * r); g.quadraticCurveTo(J[0], min(E[1], J[1]) - 0.4 * r, E[0], E[1]); g.stroke(); } g.restore(); };
  { const hp = X.jointAt(p4, 'chug262', 0, o4, 'H'), pp = ppm(LA, 'couchHip'), h = hyb(LA, 'me', 'g_sit_34_k13', hp, pp, tGag, { hip: true, speed: 1.5 }), MO = { p: null }, sJ = 0.62 * pp / 380, H0 = h.headAt(tGag), jx = H0[0] + 0.375 * pp, jy = tt[1] + 26, lv = (t) => 0.96 - 0.72 * cl((t - tGag - 0.1) / (tU - tGag - 0.2)), dJ = fgx(tGag, tU, FA).tf;
    X.shot(LA, tGag, tU, { label: '17a gag: he drains a giant jug through a straw', cam: push(tGag, tU, [834, 1447, 0.692], [904, 1402, 0.765]), people: [],
      fore: [...C.fore([HY.wrap(h, { C: CAST.hero, k: 1.55, handBehind: true, move: par(tGag, tU, PA * 0.5), under: (g, t, q) => { MO.p = h.toW(t, q.mouth); }, face: (t) => ({ ex: 'happy', mouth: 0.1, mouthO: 1, yaw: 0.7, tilt: 0.1 + 0.06 * sin(t * 15), eyeY: 2, eyeX: 2 }) })], [layer(LA, 'table', fgx(tGag, tU, FA))]),
        (g, tl, v, t) => { const k = 0.6 + 0.4 * back((t - tGag + 0.1) / 0.3), d = dJ(t).dx, wob = 0.025 * sin(t * 15); g.save(); g.translate(jx + d, jy); g.rotate(wob); g.scale(k, k); jugL(g, 0, 0, sJ, lv(t), t); g.restore(); if (MO.p) strawTo(g, [jx + d + 380 * sJ * k * wob, jy - 380 * sJ * k], [MO.p[0] + par(tGag, tU, PA * 0.5)(t)[0], MO.p[1]], 0.16 * pp); }] });
    X.key(tGag, tU, 'jug', () => [jx - 95 * sJ, jy - 385 * sJ, jx + 97 * sJ, jy]); }
  // ---------- V17b "his teacher" (class_b): the jug stands EMPTY on his desk, his hand shoots up ----------
  const CB = 'class_b', p17 = X.place(CB, [pt(CB, 'head')[0], 2240 - 0.4 * ppm(CB, 'head'), ppm(CB, 'head')], 'hero', 'slurp262', {}, 0.25, -1); sit(CB, { p: p17, act: 'slurp262', o: {} }); X.whip(tU, { dx: -150 });
  { const pp = ppm(CB, 'head'), sJ = 2.3 * p17.r / 380, jx = p17.hx - 1.75 * p17.r, jy = 2262, dJ = fgx(tU, c17, FA).tf, hb = hyb(CB, 'me', 'f_wave_front_k13', [p17.hx - 0.1 * pp, p17.hy], pp, tU, { flip: true, speed: 1.7 });
    X.shot(CB, tU, c17, { label: '17b his hand shoots up, the jug is empty', cam: push(tU, c17, [810, 1447, 0.688], [834, 1478, 0.742]), people: [],
      fore: [...C.fore([HY.wrap(hb, { C: CAST.hero, k: 1.55, move: (t) => [par(tU, c17, PA)(t)[0] + 5 * sin(t * 26), 60 * Math.exp(-(t - tU) * 9) * cos((t - tU) * 22)], face: (t) => ({ ex: 'scared', mouth: 0.3 + 0.1 * sin(t * 12), mouthO: 1, yaw: 0.25 * sin(t * 5), tilt: 0.07 * sin(t * 13), browUp: 1 }) })], [layer(CB, 'mid', fgx(tU, c17, FA))]),
        (g, tl, v, t) => { const d = dJ(t).dx, a = 0.05 * Math.exp(-(t - tU) * 4) * sin((t - tU) * 30); g.save(); g.translate(jx + d, jy); g.rotate(a); jugL(g, 0, 0, sJ, 0.03, t); g.restore(); strawTo(g, [jx + d, jy - 380 * sJ], [jx - 0.75 * p17.r + d, jy - 380 * sJ - 0.42 * p17.r], p17.r); }] });
    X.key(tU, c17, 'jug', () => [jx - 95 * sJ, jy - 385 * sJ, jx + 97 * sJ, jy]); }
  // ---------- V18 "thinks he's faking all the bathroom trips." (class_a): the teacher alone, a flat squint, the BATHROOM pass; the trip tally on the chalkboard behind her ----------
  const CA = 'class_a', oT = {}, pT = X.place(CA, 'head', 'teach', 'teach262', oT, 0.25, -1), zT = X.headZ(pT, 420), hT = jW(pT, 'teach262', oT, c17), BD = pt(CA, 'board');
  const pass = (g, tl, v, t) => { const h = hT(t), r = pT.r; g.save(); g.translate(h[0] - 0.05 * r, h[1]); g.rotate(-0.25); g.scale(1.3, 1.3); g.fillStyle = '#C98A4E'; g.strokeStyle = INK; g.lineWidth = max(3, 0.04 * r); g.beginPath(); g.roundRect(-0.16 * r, -0.95 * r, 0.32 * r, 0.75 * r, 0.06 * r); g.fill(); g.stroke();
    g.fillStyle = '#A86A34'; g.fillRect(-0.06 * r, -0.25 * r, 0.12 * r, 0.3 * r); g.save(); g.translate(0, -0.58 * r); g.rotate(-PI / 2); fitText(g, 'BATHROOM', 0, 0, 0.64 * r, 0.22 * r, { col: '#FFFFFF' }); g.restore(); g.restore(); };
  X.whip(c17, { dx: -150 });
  { const pp = ppm(CA, 'head'), h = hyb(CA, 'teach', 'm_point_34_k13', [pT.hx - 0.3 * pp, pT.hy], pp, c17, { trim: [7, 33], loop: false, speed: 1.0 }), tS = c17 + 0.05, tB = w(9, 'bathroom') - 0.05, nb = pt(CA, 'notebook');
    const sign = (g, t) => { const k = back((t - tS + 0.1) / 0.35), q = popAt(t, w(9, 'faking') - 0.03, 0.25) > 0 ? 1 + 0.07 * Math.exp(-(t - w(9, 'faking')) * 5) * cos((t - w(9, 'faking')) * 24) : 1; g.save(); g.translate(pT.hx + 0.165 * pp, pT.hy - 0.07 * pp - (1 - k) * 0.8 * pp); g.rotate(0.05 * sin((t - tS) * 9) * Math.exp(-(t - tS) * 2.5)); g.scale(q, q); B.tallySign(g, 0, 0, 0.6 * pp, 0.32 * pp, 17); g.restore(); };
    const pass2 = (g, t) => { const [x, y] = h.handAt(t), k = popAt(t, tB, 0.35), R = 0.2 * pp, a = (0.12 + 0.5 * Math.exp(-(t - tB) * 2)) * sin((t - tB) * 7); if (k <= 0) return; g.save(); g.translate(x + 0.055 * pp + par(c17, END, PA)(t)[0], y + 0.005 * pp); g.rotate(a); g.scale(k, k); g.strokeStyle = INK; g.lineWidth = 0.045 * R; g.beginPath(); g.moveTo(0, 0); g.lineTo(-0.35 * R, 0.62 * R); g.moveTo(0, 0); g.lineTo(0.35 * R, 0.62 * R); g.stroke(); g.fillStyle = '#C98A4E'; g.lineWidth = 0.06 * R; g.beginPath(); g.roundRect(-0.95 * R, 0.56 * R, 1.9 * R, 0.62 * R, 0.1 * R); g.fill(); g.stroke(); fitText(g, 'BATHROOM', 0, 0.87 * R, 1.7 * R, 0.4 * R, { col: '#FFFFFF' }); g.restore(); };
    X.shot(CA, c17, END, { label: '18 gag: the teacher thinks he is faking (tally)', so: { under: (g, tl, v, t) => sign(g, t ?? c17 + tl) }, cam: hcam(h, c17, END, 296, 285, 690, 1.1, 1.5), people: [],
      fore: [...C.fore([HY.wrap(h, { C: CAST.teach, k: 1.5, move: par(c17, END, PA), face: (t) => ({ ex: 'flat', mouth: 0.05, yaw: 0.45, tilt: 0.05 * sin(t * 2.2) - 0.03, eyeX: 0, browUp: (t - c17) > 0.8 ? 0.8 : 0 }) })], [layer(CA, 'mid', fgx(c17, END, FA))]), (g, tl, v, t) => pass2(g, t)] }); }
  // ---------- plates: seats ----------
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['barely', 'water', 'er', "here's", 'soda', 'sweats', 'soccer', 'pees', 'dark', 'yellow', 'kidney', 'clumps', 'stone', 'stabbing', 'pain', 'waves', 'scan', 'stuck', 'bladder', 'fluids', 'medicine', 'out', 'much', 'teacher', 'faking', 'bathroom'], yAt: () => 1480 });
  X.sf(c1 - 0.1, 'whoosh', -12); X.sf(w(3, 'dark'), 'pop', -13); X.sf(w(4, 'stone'), 'pop', -12); X.sf(w(5, 'stabbing'), 'thump', -12); X.sf(c13 - 0.1, 'whoosh', -11);
  X.sf(tGag, 'lowhit', -10); X.sf(tGag + 0.3, 'slurp', -14); X.sf(tU, 'pop', -13);
  const F = X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c9, c10, 'room'], [c11, c12a, 'room']] }), fx0 = F.fx; F.fx = (t) => { const o = fx0(t); return { ...o, roll: (o.roll || 0) + 0.017 * sin(2 * PI * t / 4.6 + 0.6) }; };
  return F;
}
