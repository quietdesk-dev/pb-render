// kit/wide/v3l271.js (W4d 12-18): s271 "What If You Chugged an Ice-Cold Drink". From spec-skeleton.js (U1) + the proven patterns of v3l262 (field_a pant, er2_a propped,
// er2_w staff, car_d mom, kitchen2_i island), v3l251 (car_ps chest target, car_s / car_w), v3l225 (er2_w doctor beside the bed), v3l244 (microwave glass), v3l256 (chestOf).
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s271-SHOTLIST.md. Real look: hero = guyA face (s6 skin, black curls), red soccer tee; mom = girlA face with the hero's
// skin + hair (family), an adult blazer; teen sister = girlE (afro) with the hero's skin + hair; doctor docA (s4, glasses: clearly not the hero). Props sit in a live fist (same t0 as the act).
// Creator 12-18: never the same pose back to back (the pose chain is in the shot list); arms from the shoulder, one hand on the chest (never crossed); punchline shown literally.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carDriver, carRider, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, headOf, mouthOf } from './people.js';
import * as B from '../lib/boards271.js';
const ANG = ['field_a', 'er2_a', 'er2_w', 'er2_b', 'er2_c', 'car_d', 'car_ps', 'car_p', 'car_s', 'car_w', 'clinic_b', 'clinic_a', 'kitchen2_d', 'kitchen2_i'];
const X = await S0('s271-chugged-ice-cold-drink', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const SK = REAL_CAST.guyA.skin, HC = REAL_CAST.guyA.hairCol, TOP = '#E8283A';
CAST.hero = { ...REAL_CAST.guyA, kind: 'tee', top: TOP, pants: '#2A2E5A' };   // never change skin for a gag
CAST.mom = { ...REAL_CAST.girlA, hair: 'bun', skin: SK, hairCol: HC, kind: 'jacket', top: '#5A3AA8', inner: '#F4F2EC', pants: '#2A2E3A' };
CAST.sis = { ...REAL_CAST.girlE, hair: 'long', skin: SK, hairCol: HC, top: '#2EC4B6', pants: '#3A3F58' };
CAST.doc = { ...REAL_CAST.docA };
// ---- helpers (rig units) ----
const lowB = (P, dx = 14) => { const S = shoulderOf(P); reach(P, 'B', [S[0] + dx, S[1] + 56], 0.2); };
const chestOf = (P) => { const S = shoulderOf(P), M = mouthOf(P); return [M[0] - 6, S[1] + 32]; };   // proven (s256 couch, s251)
const neckOf = (P) => { const S = shoulderOf(P), H = headOf(P); return [lerp(S[0], H[0], 0.55) + 8, lerp(S[1], H[1], 0.55) + 4]; };   // choke's neck (proven seated in car_ps)
const mouthR = (P, yaw) => { const H = headOf(P), a = P.lean + P.head, mx = 0.86 * 0.9 * 11 * yaw, my = 0.86 * 18 + 2.5; return [H[0] + cos(a) * mx - sin(a) * my, H[1] + sin(a) * mx + cos(a) * my]; };   // the drawn mouth (v3l262)
// slurp271 {yaw}: standing, the fist holds the giant cup at chest height out in front; head dips to the straw, fast gulps (cheeks in)
ACTIONS.slurp271 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o.seated ? { seated: 1 } : {}), S = shoulderOf(P), g = sin(t * 13);
  reach(P, 'F', [S[0] + (o.hx ?? 40), S[1] + (o.hy ?? 46) + 2 * g], 0.5); P.hF = 'fist'; lowB(P); P.head += 0.1 + 0.03 * g; P.lean += 0.02 * sin(t * 3);
  P._m = mouthR(P, o.yaw ?? 0.45); P.ex = o.ex || 'happy'; P.mouth = 0.12; P.mouthO = 1; return P; };
// bed271: propped up in the ER bed, the front palm flat on the middle of his chest, the back palm on the blanket; scared, a small head shake
ACTIONS.bed271 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, bed: 1 }), S = shoulderOf(P), C = chestOf(P), b = sin(t * 9);
  reach(P, 'F', [C[0] + 2, C[1] + 2 * b], 0.7); P.hF = 'palm'; reach(P, 'B', [S[0] + 20, S[1] + 50], 0.4); P.hB = 'palm';
  P.lean += 0.04 + 0.02 * b; P.head += 0.05 + 0.06 * sin(t * 4.2); P.ex = 'scared'; P.mouth = 0.3 + 0.1 * abs(b); P.mouthO = 1; return P; };
// hold271 {hx, hy, ex, talk}: standing staff; the front fist holds a thing out in FRONT and low (away from the face), calm bob
ACTIONS.hold271 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss(t / 0.3);
  P.head += 0.04 + 0.05 * sin(t * 2.6); P.lean += 0.02 * sin(t * 1.7); reach(P, 'F', [S[0] + (o.hx ?? 50), S[1] + lerp(56, o.hy ?? 30, k) + 3 * sin(t * 4.1)], -1.0); P.hF = 'fist';
  reach(P, 'B', [S[0] + 20, S[1] + 62], 0.4); P.hB = 'open'; P.ex = o.ex || 'flat'; P.mouth = o.talk ? 0.12 + 0.2 * max(0, sin(t * 11)) : 0.05; return P; };
// pant271: standing on the field after practice, hands on his hips, the chest heaving, mouth open panting
ACTIONS.pant271 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), b = sin(t * 9);
  P.lean += 0.08 + 0.04 * b; P.head += 0.05 - 0.05 * b; reach(P, 'F', [S[0] + 16 + 2 * b, S[1] + 60], 0.5); P.hF = 'open'; reach(P, 'B', [S[0] + 8 + 2 * b, S[1] + 62], 0.6); P.hB = 'open';
  P.ex = 'tired'; P.mouth = 0.35 + 0.15 * b; P.mouthO = 1; return P; };
// flinch271 {at}: riding (seated), calm; at o.at a jolt: the far hand flies to the top of his chest (choke's lower target), eyes bulge
ACTIONS.flinch271 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), at = o.at ?? 0.2, k = ss((t - at) / 0.22), N = neckOf(P);
  reach(P, 'B', [lerp(S[0] + 14, N[0] + 16, k), lerp(S[1] + 56, N[1] + 24, k)], 1.1); P.hB = 'palm'; reach(P, 'F', [S[0] + 26, S[1] + 56], 0.2);
  P.head += 0.07 * k * sin(t * 8) + 0.06 * k; P.lean += 0.05 * k; P.ex = k > 0.5 ? 'pain' : 'calm'; P.mouth = k > 0.5 ? 0.25 : 0.03; P.mouthO = k > 0.5 ? 1 : 0; return P; };
// sure271 {heart}: riding (front view), sweating: the front hand fans his collar; at o.heart the palm goes flat on the middle of his chest, panic
ACTIONS.sure271 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), N = neckOf(P), C = chestOf(P), k = ss((t - (o.heart ?? 99)) / 0.3), f = sin(t * 16);
  reach(P, 'F', [lerp(N[0] + 12 + 3 * f, C[0] + 2, k), lerp(N[1] + 26, C[1] - 6 + 2 * sin(t * 9), k)], 0.7); P.hF = 'palm'; lowB(P, 16);
  P.head += 0.03 * sin(t * 7) + 0.04; P.lean += 0.02 * sin(t * 9); P.ex = k > 0.5 ? 'scared' : 'pain'; P.mouth = 0.3 + 0.1 * abs(sin(t * 9)); P.mouthO = 1; return P; };
// pat271: seated on the exam table, hands low, still, worried breaths (the doctor listens)
ACTIONS.pat271 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1, swing: 0.02 }), S = shoulderOf(P);
  reach(P, 'F', [S[0] + 26, S[1] + 60], 0.3); reach(P, 'B', [S[0] + 18, S[1] + 62], 0.3); P.head = 0.06 + 0.02 * sin(t * 2); P.ex = 'worried'; P.mouth = 0.05; return P; };
// patBed271: propped up in the ER bed, both hands low on the blanket, still, worried breaths (the doctor listens)
ACTIONS.patBed271 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, bed: 1 }), S = shoulderOf(P); reach(P, 'F', [S[0] + 24, S[1] + 54], 0.3); reach(P, 'B', [S[0] + 18, S[1] + 56], 0.3);
  P.head = 0.04 + 0.02 * sin(t * 2); P.lean += 0.02 * sin(t * 2.4); P.ex = 'worried'; P.mouth = 0.05; return P; };
// lie271: lying in the ER bed (bedHead: bed.js draws the shoulders, arms and body), worried, still, small breaths
ACTIONS.lie271 = (t, o = {}) => { const P = ACTIONS.bedHead(t, o); P.mouth = 0.08 + 0.06 * sin(t * 3); P.head += 0.05 * sin(t * 2.2); return P; };
// scope271 {tgt}: the doctor stands straight beside the table; the front hand holds the stethoscope on the patient's chest (o.tgt rig target), small moves
ACTIONS.scope271 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), T = o.tgt || [S[0] + 50, S[1] + 30], d = 3 * sin(t * 3);
  reach(P, 'F', [T[0] + d, T[1]], 0.5); P.hF = 'grip'; lowB(P); P.ex = 'focus'; P.head = 0.08; P.mouth = 0.05; return P; };
// point271: the doctor on his stool points BACK over his shoulder at the lightbox (the far arm), talking to the patient
ACTIONS.point271 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1, swing: 0 }), S = shoulderOf(P), k = ss((t - 0.1) / 0.3);
  reach(P, 'B', [lerp(S[0] + 14, S[0] - 46, k), lerp(S[1] + 56, S[1] - 58, k)], 2.4); P.hB = 'point'; reach(P, 'F', [S[0] + 30, S[1] + 60], 0.3); P.hF = 'palm';
  P.head = 0.03 * sin(t * 2.4); P.ex = 'calm'; P.mouth = 0.12 + 0.2 * max(0, sin(t * 11)); return P; };
// relief271: seated on the exam table, both hands down on the table edge; a huge breath out (cheeks puff, shoulders drop), then a sheepish grin
ACTIONS.relief271 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1, swing: 0.02 }), S = shoulderOf(P), k = ss((t - 0.15) / 0.35), d = ss((t - 0.6) / 0.4);
  reach(P, 'F', [S[0] + 22, S[1] + 62], 0.3); P.hF = 'palm'; lowB(P, 18); P.lean += -0.05 * k + 0.1 * d; P.head += -0.12 * k * (1 - d) + 0.06 * d + 0.02 * sin(t * 2);
  P.ex = d > 0.5 ? 'happy' : 'tired'; P.mouth = d > 0.5 ? 0.2 : 0.3 * k; P.mouthO = d > 0.5 ? 0 : 1; return P; };
// sip271 {yaw}: behind the island, the fist holds the STEAMING cup at chest height, slurping happily, a little shimmy
ACTIONS.sip271 = (t, o = {}) => { const P = ACTIONS.slurp271(t, { hx: 38, hy: 44, yaw: o.yaw }); P.head += 0.03 * sin(t * 5) - 0.04; P.lean += 0.03 * sin(t * 5); P.ex = 'happy'; return P; };
// stare271: the little sister, a flat stare at him, hands low, a slow blink then a head tilt
ACTIONS.stare271 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}); lowB(P, 12); const S = shoulderOf(P); reach(P, 'F', [S[0] + 18, S[1] + 58], 0.2);
  P.head = 0.02 * sin(t * 1.5) + 0.12 * ss((t - 0.7) / 0.3); P.ex = 'flat'; P.mouth = 0.02; return P; };
export default function spec() {
  const { w } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const propped = (ang, who, act, o, f = 1, dy = 1.05) => { const p0 = X.place(ang, 'head', who, act, o, 0.25, f), hd = pt(ang, 'head'); return X.place(ang, [hd[0] - 0.4 * p0.r * f, hd[1] - dy * p0.r, ppm(ang, 'head')], who, act, o, 0.25, f); };
  const toRig = (p, s) => [(s[0] - p.x) / (p.sc * p.f), (s[1] - p.y) / p.sc];
  const jW = (p, act, o, t0, n = 'CF') => (t) => X.jointAt(p, act, t - t0, o, n);
  const mouthAt = (p, act, o, t0, t) => { const P = ACTIONS[act](t - t0, o); return [p.x + P._m[0] * p.sc * p.f, p.y + P._m[1] * p.sc]; };
  const pain = (p, act, o, t0, J = 'CF', k = 1) => (g, tl, v, t) => { const h = X.jointAt(p, act, t - t0, o, J); B.painPulse(g, h[0], h[1], p.r, t - t0, typeof k === 'function' ? k(t) : k); };
  const sweatAt = (p, act, o, t0, k = 1) => (g, tl, v, t) => { const h = X.jointAt(p, act, t - t0, o, 'Hd'); B.sweat(g, h[0], h[1], 1.4 * (p.rh || p.r), t, k); };
  // the giant cup in a live fist (base below the fist), the straw to the live mouth; then the fist drawn over the cup
  const cupIn = (p, act, o, t0, s, lvlF, straw = true, steamOn = false) => (g, tl, v, t) => { const h = X.jointAt(p, act, t - t0, o, 'CF'), base = [h[0], h[1] + 0.42 * 300 * s];
    const M = straw ? mouthAt(p, act, o, t0, t) : null; B.slushCup(g, base[0], base[1], s, lvlF(t), t, M ? { straw: [M[0], M[1] + 0.02 * p.r], flow: steamOn ? 0 : 1 } : {});
    if (steamOn) B.steam(g, base[0] - 0.3 * p.r, base[1] - 300 * s, s * 1.4, t); B.fist(g, h[0], h[1], p.r, SK); };
  const cupKey = (t0, t1, name, p, act, o, T0, s) => X.key(t0, t1, name, (t) => { const h = X.jointAt(p, act, (t ?? t0) - T0, o, 'CF'), b = h[1] + 0.42 * 300 * s; return [h[0] - 115 * s, b - 310 * s, h[0] + 115 * s, b]; });
  // ---- word times (exact cloud words; every cut on a word) ----
  const c1 = w(1, 'thought') - 0.05, c2 = w(1, "here's") - 0.05, c3 = w(2, 'after') - 0.05, c4 = w(2, 'he') - 0.05, c5 = w(3, 'on') - 0.05, c6 = w(3, 'squeezing') - 0.05, c7 = w(3, 'grabs') - 0.05;
  const c8 = w(4, 'sweating') - 0.05, c9 = w(5, 'his') - 0.05, c10 = w(5, 'him') - 0.05, c11 = w(6, 'doctors') - 0.05, c12 = w(6, 'and') - 0.05, c13 = w(7, 'icecold') - 0.05, c14 = w(7, 'up') - 0.05;
  const c15 = w(8, 'can') - 0.05, tGag = w(9, 'now') - 0.05, c17 = w(9, 'slushie') - 0.05;
  // ---------- V1 FRAME 0 (field_a, standing): he slurps a GIANT slushie through a straw, the level dropping fast, sweat ----------
  const FD = 'field_a', o1 = { yaw: 0.45 }, p1 = standOn(X, FD, 'field', 'hero', 'slurp271', o1, 1), z1 = X.headZ(p1, 430), s1 = 2.5 * p1.r / 300, T1 = -0.5;
  X.shot(FD, 0, c1, { label: '1 he chugs a giant slushie (frame 0)', so: { under: (g, tl, v, t) => glow(g, p1.hx + 2.2 * p1.r, p1.hy - 2.4 * p1.r, 2.4 * p1.r, 'rgba(255,220,110,1)', 0.55) },
    cam: X.KC(0, [[0, p1.hx + 0.35 * p1.r, p1.hy + 1.05 * p1.r, z1 * 0.97], [c1, p1.hx + 0.35 * p1.r, p1.hy + 1.0 * p1.r, z1 * 1.06]]),
    people: [{ ...X.who('me', p1, [[T1, 'slurp271', o1]]), yaw: 0.45 }], fore: [cupIn(p1, 'slurp271', o1, T1, s1, (t) => 0.95 - 0.5 * ss(t / 1.6)), sweatAt(p1, 'slurp271', o1, T1, 0.7)] });
  cupKey(0, c1, 'cup', p1, 'slurp271', o1, T1, s1);
  // ---------- V2 "thought he was dying." (er2_a): propped up in the ER bed, a palm on his chest, scared; the monitor flashes red ----------
  const EA = 'er2_a', o2 = { seated: 1, bed: 1 }, p2 = propped(EA, 'hero', 'bed271', o2, 1, 1.7), z2 = X.headZ(p2, 400); sit(EA, { p: p2, act: 'bed271', o: o2 });
  X.whip(c1, { dx: 150 });
  X.shot(EA, c1, c2, { label: '2 he thought he was dying (ER bed)', so: { alarm: 1 }, cam: X.KC(c1, [[c1, p2.hx - 0.2 * p2.r, p2.hy + 1.4 * p2.r, z2 * 0.96], [c2, p2.hx - 0.2 * p2.r, p2.hy + 1.35 * p2.r, z2 * 1.05]]),
    people: [{ ...X.who('me', p2, [[c1, 'bed271', o2]]), yaw: 0.4 }], fore: [layer(EA, 'blanket'), layer(EA, 'rails'), pain(p2, 'bed271', o2, c1)] });
  // ---------- V3 "Here's why." (er2_w): the doctor alone holds up the giant EMPTY cup, unimpressed (no SFX on Here's) ----------
  const EW = 'er2_w', oC = { hx: 52, hy: 34, ex: 'flat' }, pDc = X.place(EW, 'nurse', 'doc', 'hold271', oC, 0.25, -1), zW = X.headZ(pDc, 420), sC = 1.9 * pDc.r / 300;
  X.whip(c2, { dx: -150 });
  X.shot(EW, c2, c3, { label: "3 here's why (the doctor holds up the empty cup)", cam: X.KC(c2, [[c2, pDc.hx - 0.9 * pDc.r, pDc.hy + 0.9 * pDc.r, zW * 0.97], [c3, pDc.hx - 0.9 * pDc.r, pDc.hy + 0.85 * pDc.r, zW * 1.03]]),
    people: [X.who('doc', pDc, [[c2, 'hold271', oC]], { clipBelow: pDc.hy + 3.45 * pDc.r })], fore: [layer(EW, 'mid'), cupIn(pDc, 'hold271', oC, c2, sC, () => 0, false)] });
  cupKey(c2, c3, 'cup', pDc, 'hold271', oC, c2, sC);
  // ---------- V4 "After soccer practice on a hot day," (field_a, waist-up): hands on hips, panting, sweat flying, the hot sun ----------
  const o4 = {}, p4 = standOn(X, FD, 'field', 'hero', 'pant271', o4, 1), z4 = X.headZ(p4, 460);
  X.whip(c3, { dx: 150 });
  X.shot(FD, c3, c4, { label: '4 after soccer practice on a hot day', so: { under: (g, tl, v, t) => glow(g, p4.hx - 2.0 * p4.r, p4.hy - 2.2 * p4.r, 2.6 * p4.r, 'rgba(255,220,110,1)', 0.6) },
    cam: X.KC(c3, [[c3, p4.hx + 0.2 * p4.r, p4.hy - 60 / z4, z4 * 0.97], [c4, p4.hx + 0.2 * p4.r, p4.hy - 60 / z4, z4 * 1.05]]),
    people: [{ ...X.who('me', p4, [[c3, 'pant271', o4]]), yaw: 0.3 }], fore: [sweatAt(p4, 'pant271', o4, c3, 1)] });
  // ---------- V5 [board] "he chugs a giant slushie in seconds." (his fist, the giant cup drains to empty, the stopwatch) ----------
  X.whip(c4, { zoom: 0.16 });
  X.board(B.chugBoard, c4, c5, { label: '5 board: he chugs the giant slushie in seconds', bg: '#FFC24A', o: { end: w(2, 'seconds') - c4 + 0.3, skin: SK, top: TOP }, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 990, 1.06]], false) });
  // ---------- V6 "On the ride home, a" (car_d): mom drives him home, calm ----------
  const CD = 'car_d', qD = sit(CD, carDriver(X, CD, 'mom', -1, { steer: 0.2, ex: 'calm' })), pD = qD.p, zD = X.headZ(pD, 410);
  X.whip(c5, { dx: -150 });
  X.shot(CD, c5, c6, { label: '6 on the ride home (mom drives)', cam: X.KC(c5, [[c5, pD.hx, pD.hy + 0.15 * pD.r, zD * 0.96], [c6, pD.hx, pD.hy + 0.1 * pD.r, zD * 1.04]]),
    people: [X.who('mom', pD, [[c5 - 1, qD.act, qD.o]])], fore: [layer(CD, 'dash')] });
  // ---------- V7 "squeezing pain" (car_ps, rider profile): on 'squeezing' he jolts, a hand flies to the top of his chest ----------
  const CS = 'car_ps', o7 = { at: w(3, 'squeezing') - c6 + 0.08 }, q7 = sit(CS, carRider(X, CS, 'hero', -1, 'flinch271', o7)), p7 = q7.p, z7 = X.headZ(p7, 420);
  X.whip(c6, { dx: 150 });
  X.shot(CS, c6, c7, { label: '7 a squeezing pain (profile)', cam: X.KC(c6, [[c6, p7.hx + 0.9 * p7.r * p7.f, p7.hy + 1.4 * p7.r, z7 * 0.97], [c7, p7.hx + 0.85 * p7.r * p7.f, p7.hy + 1.35 * p7.r, z7 * 1.05]]),
    people: [X.who('me', p7, [[c6, 'flinch271', q7.o]])], fore: [layer(CS, 'console'), pain(p7, 'flinch271', q7.o, c6, 'CB', (t) => ss((t - c6 - o7.at) / 0.15))] });
  // ---------- V8 [board] "grabs the middle of his chest." (his chest from the front: a red band squeezes the middle) ----------
  X.whip(c7, { zoom: 0.16 });
  X.board(B.chestBoard, c7, c8, { label: '8 board: the pain grabs the middle of his chest', bg: '#1E2A6A', o: { skin: SK, top: TOP }, cam: X.KC(c7, [[c7, 540, 960, 1.0], [c8, 540, 940, 1.06]], false) });
  // ---------- V9 "sweating, and he's sure it's his heart." (car_p, front): fans his collar, sweat flies; on 'sure' the palm goes flat on his chest ----------
  const CP = 'car_p', o9 = { heart: w(4, 'sure') - c8 }, q9 = sit(CP, carRider(X, CP, 'hero', -1, 'sure271', o9)), p9 = q9.p, z9 = X.headZ(p9, 430);
  X.whip(c8, { dx: -150 });
  X.shot(CP, c8, c9, { label: "9 sweating, sure it's his heart", cam: X.KC(c8, [[c8, p9.hx, p9.hy + 0.4 * p9.r, z9 * 0.96], [c9, p9.hx, p9.hy + 0.35 * p9.r, z9 * 1.06]]),
    people: [X.who('me', p9, [[c8, 'sure271', q9.o]])], fore: [layer(CP, 'dash'), sweatAt(p9, 'sure271', q9.o, c8, 1), pain(p9, 'sure271', q9.o, c8, 'CF', (t) => ss((t - w(4, 'heart')) / 0.2))] });
  // ---------- V10 "His mom races" (car_s, driver profile): she floors it, steering hard, the car shakes ----------
  const CSd = 'car_s', qS = sit(CSd, carDriver(X, CSd, 'mom', 1, { steer: 0.8, shake: 1, ex: 'determined' })), pS = qS.p, zS = X.headZ(pS, 400);
  X.whip(c9, { dx: 150 });
  X.shot(CSd, c9, c10, { label: '10 his mom races (profile)', cam: X.KC(c9, [[c9, pS.hx + 0.9 * pS.r * pS.f, pS.hy + 1.5 * pS.r, zS * 0.97], [c10, pS.hx + 0.9 * pS.r * pS.f, pS.hy + 1.45 * pS.r, zS * 1.05]]),
    people: [X.who('mom', pS, [[c9 - 1, qS.act, qS.o]])], fore: [layer(CSd, 'console')] });
  X.shake(c9 + 0.25, 9, 0.5);
  // ---------- V11 "him to the ER." (car_w wide, both): mom drives fast, he holds his chest beside her ----------
  const CW = 'car_w', qW = sit(CW, carDriver(X, CW, 'mom', -1, { steer: 0.6, shake: 1, ex: 'determined' })), o11 = { heart: -1 }, qR = sit(CW, carRider(X, CW, 'hero', -1, 'sure271', o11)), pR = qR.p, zR = X.headZ(pR, 230);
  X.shot(CW, c10, c11, { label: '11 him to the ER (wide, both)', cam: X.KC(c10, [[c10, 810, pR.hy - 50 / zR, zR], [c11, 810, pR.hy - 60 / zR, zR * 1.04]]),
    people: [X.who('mom', qW.p, [[c10 - 1, qW.act, qW.o]]), X.who('me', pR, [[c10, 'sure271', o11]])], fore: [layer(CW, 'dash')] });
  X.shake(c10 + 0.2, 8, 0.5);
  // ---------- V12 "Doctors check his heart," (er2_c, lying in the ER bed: bed.js body, shoulders + arms): heart-monitor wires from his chest, the monitor beeps ----------
  const E12 = 'er2_c', o12 = { exAt: [[0, 'worried']] }, p12 = X.place(E12, 'head', 'hero', 'lie271', o12, 0.25, 1), z12 = X.headZ(p12, 400), MN = pt(E12, 'monitor');
  const wires = (g, tl, v, t) => { const S = X.jointAt(p12, 'lie271', t - c11 + 1, o12, 'S'), r = p12.r, cols = ['#E8283A', '#F2C230', '#2FBF5A'];
    for (let i = 0; i < 3; i++) { const A = [S[0] + (0.25 + 0.3 * i) * r, S[1] + 0.15 * r]; g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.075 * r; g.beginPath(); g.moveTo(A[0], A[1]);
      g.bezierCurveTo(A[0] + 0.6 * r, A[1] - 1.6 * r, MN[0] - 0.8 * r, MN[1] + 1.2 * r, MN[0] - 0.3 * r + 0.15 * i * r, MN[1] + 0.6 * r); g.stroke(); g.strokeStyle = cols[i]; g.lineWidth = 0.045 * r; g.stroke();
      g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(A[0], A[1], 0.09 * r, 0, 7); g.fill(); g.lineWidth = 0.02 * r; g.strokeStyle = INK; g.stroke(); g.restore(); }
    glow(g, MN[0], MN[1], 2.2 * r, 'rgba(60,255,140,1)', 0.25 + 0.25 * (((t * 1.3) % 1) < 0.2 ? 1 : 0)); };
  X.whip(c11, { dx: -150 });
  X.shot(E12, c11, c12, { label: '12 doctors check his heart (monitor wires)', cam: X.KC(c11, [[c11, p12.hx + 0.5 * p12.r, p12.hy + 0.5 * p12.r, z12 * 0.97], [c12, p12.hx + 0.5 * p12.r, p12.hy + 0.45 * p12.r, z12 * 1.04]]),
    people: [{ ...X.who('me', p12, [[c11 - 1, 'lie271', o12]], { clipBelow: p12.hy + 0.95 * p12.r }), front: true }], fore: [layer(E12, 'blanket'), layer(E12, 'rails'), wires] });
  // ---------- V13 "and it's perfect." (er2_b monitor INSERT, nobody): a steady green trace + a big green check ----------
  const EB = 'er2_b', MQ = [[700.2, 1178.4], [1019.1, 1186.5], [1017.1, 1498.5], [701.1, 1464.5]], mC = [860, 1332], z13 = 1.75;
  X.whip(c12, { dx: 150 });
  X.shot(EB, c12, c13, { label: "13 INSERT: the heart monitor, it's perfect", cam: X.KC(c12, [[c12, mC[0], mC[1] + 40, z13 * 0.95], [c13, mC[0], mC[1] + 30, z13 * 1.03]]), people: [],
    fore: [(g, tl, v, t) => B.monitorOK(g, MQ, t, ss((t - w(6, 'perfect') + 0.1) / 0.2))] });
  X.key(c12, c13, 'monitor', () => [700, 1178, 1019, 1498]);
  // ---------- V14 [board] "The ice-cold slush made his food pipe cramp up." (inside: the heart in front, the food pipe behind, the frozen lump, the clamp) ----------
  X.whip(c13, { zoom: 0.16 });
  X.board(B.pipeBoard, c13, c14, { label: '14 board: the slush makes his food pipe cramp', bg: '#8A1A34', o: { cramp: w(7, 'cramp') - c13 }, cam: X.KC(c13, [[c13, 540, 960, 1.0], [c14, 540, 990, 1.06]], false) });
  // ---------- V15 "And a cramp like that" (clinic_b, the doctor on his stool): he points back at the lightbox: the food pipe glows right behind the heart ----------
  const CB = 'clinic_b', q15 = seated(CB, 'docHip', 'doc', 'point271', { dangle: 1 }, -1), p15 = q15.p, XQ = [[713, 634], [1215, 690], [1213, 1112], [713, 1094]], z15 = min(X.headZ(p15, 330), 1700 / (p15.hy + 3.2 * p15.r - 600));
  X.whip(c14, { dx: -150 });
  X.shot(CB, c14, c15, { label: '15 a cramp like that (the lightbox)', so: { under: (g, tl, v, t) => B.lightboxChest(g, XQ, t, ss((t - c14 - 0.2) / 0.3)) },
    cam: X.KC(c14, [[c14, p15.hx + 0.3 * p15.r, (p15.hy + 3.2 * p15.r + 600) / 2, z15 * 0.97], [c15, p15.hx + 0.3 * p15.r, (p15.hy + 3.2 * p15.r + 600) / 2 - 8, z15 * 1.04]]),
    people: [{ ...X.who('doc', p15, [[c14, 'point271', q15.o]]), yaw: -0.3 }] });
  // ---------- V16 "can feel just like a heart attack." (clinic_a, patient medium): a huge breath out, palm on his chest, a sheepish grin ----------
  const CA = 'clinic_a', q16 = seated(CA, 'patHip', 'hero', 'relief271', { dangle: 1 }, 1), p16 = q16.p, z16 = X.headZ(p16, 380);
  X.whip(c15, { dx: 150 });
  X.shot(CA, c15, tGag, { label: '16 it can feel just like a heart attack (relief)', cam: X.KC(c15, [[c15, p16.hx - 0.1 * p16.r, p16.hy + 1.7 * p16.r, z16 * 0.97], [tGag, p16.hx - 0.1 * p16.r, p16.hy + 1.65 * p16.r, z16 * 1.05]]),
    people: [{ ...X.who('me', p16, [[c15, 'relief271', q16.o]]), yaw: 0.4 }] });
  // ---------- V17 THE GAG, HARD CUT (music stops, low hit) "Now he microwaves every" (kitchen2_d INSERT, nobody): the slushie cup spins in the glowing microwave ----------
  const KD = 'kitchen2_d', quadOf = (ang, c, wd, ht) => [[c[0] - wd / 2, c[1] + ht / 2, c[2]], [c[0] + wd / 2, c[1] + ht / 2, c[2]], [c[0] + wd / 2, c[1] - ht / 2, c[2]], [c[0] - wd / 2, c[1] - ht / 2, c[2]]].map((q) => X.proj(ang, q));
  const mwQ = quadOf(KD, [-1.85, 1.08, -2.16], 0.56, 0.33), gQ = quadOf(KD, [-1.93, 1.08, -2.15], 0.36, 0.23), mx0 = min(...mwQ.map((q) => q[0])), mx1 = max(...mwQ.map((q) => q[0])), my0 = min(...mwQ.map((q) => q[1])), my1 = max(...mwQ.map((q) => q[1]));
  const mwC = [(mx0 + mx1) / 2, (my0 + my1) / 2], z17 = min(1.4, 960 / (mx1 - mx0)), gx = gQ.map((q) => q[0]), gy = gQ.map((q) => q[1]), g0 = [min(...gx), min(...gy)], g1 = [max(...gx), max(...gy)];
  const inGlass = (g, tl, v, t) => { const cx = (g0[0] + g1[0]) / 2, cy = (g0[1] + g1[1]) / 2, hh = g1[1] - g0[1], u = t - tGag;
    g.save(); g.beginPath(); gQ.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip(); g.fillStyle = '#F2A23A'; g.fillRect(g0[0], g0[1], g1[0] - g0[0], hh);
    g.translate(cx + 0.18 * (g1[0] - g0[0]) * sin(u * 3.4), cy + 0.42 * hh); g.scale(0.75 + 0.25 * abs(cos(u * 3.4)), 1); B.slushCup(g, 0, 0, 0.8 * hh / 300, 0.9, t, {}); g.restore();
    glow(g, cx, cy, 0.9 * (g1[0] - g0[0]), 'rgba(255,190,90,0.8)', 0.5); const ck = pt(KD, 'mwClock'); g.save(); g.fillStyle = '#0A1A12'; g.fillRect(ck[0] - 54, ck[1] - 20, 108, 40); g.restore(); glow(g, ck[0], ck[1], 70, 'rgba(90,255,150,0.6)', 0.4); };
  X.shot(KD, tGag, c17, { label: '17 gag: he microwaves the slushie (insert)', cam: X.KC(tGag, [[tGag, mwC[0], mwC[1] + 120, z17 * 0.94], [c17, mwC[0], mwC[1] + 100, z17 * 1.0]]), people: [], fore: [inGlass] });
  X.key(tGag, c17, 'microwave', () => [g0[0], g0[1], g1[0], g1[1]]);
  // ---------- V18 "slushie before he drinks it." (kitchen2_i two-shot): he happily sips a STEAMING slushie; his little sister stares ----------
  const KI = 'kitchen2_i', clipK = pt(KI, 'islandBack')[1] - 4, ppK = ppm(KI, 'islandHead'), hK0 = X.place(KI, 'islandHead', 'hero', 'sip271', {}, 0.25, -1);
  const o18 = { yaw: 0.45 }, hK = X.place(KI, [hK0.hx, clipK - 3.1 * hK0.r, ppK], 'hero', 'sip271', o18, 0.25, -1), sK = 1.9 * hK.r / 300;
  const sis0 = X.place(KI, 'islandHead', 'sis', 'stare271', {}, 0.25, 1), sis = X.place(KI, [hK.hx - 2.7 * hK.r, clipK - 3.0 * sis0.r, ppK], 'sis', 'stare271', {}, 0.25, 1);
  const L18 = sis.hx - 1.8 * sis.r, R18 = hK.hx + 2.0 * hK.r, z18 = min(X.headZ(hK, 420), 1000 / (R18 - L18)), cx18 = (L18 + R18) / 2, cy18 = (hK.hy + sis.hy) / 2 + 0.7 * hK.r;
  X.whip(c17, { dx: -120 });
  X.shot(KI, c17, END, { label: '18 gag: he sips a steaming slushie, his sister stares', cam: X.KC(c17, [[c17, cx18, cy18, z18 * 0.98], [END, cx18, cy18 - 6, z18 * 1.04]]),
    people: [{ ...X.who('sis', sis, [[c17, 'stare271', {}]], { clipBelow: clipK }), yaw: 0.9 }, { ...X.who('me', hK, [[c17, 'sip271', o18]], { clipBelow: clipK }), yaw: 0.45 }],
    fore: [layer(KI, 'island'), cupIn(hK, 'sip271', o18, c17, sK, () => 0.7, true, true)] });
  cupKey(c17, END, 'cup', hK, 'sip271', o18, c17, sK);
  // ---------- plates: the ER alarm on er2_a, seats ----------
  regPlate(EA, (g, tl, v, so, t) => { (SE[EA] || []).forEach((f) => f()); const M = pt(EA, 'monitor'); if (so.alarm && M) glow(g, M[0], M[1], 300, 'rgba(255,40,40,0.9)', 0.3 + 0.3 * (sin(t * 12) > 0 ? 1 : 0)); });
  for (const a of ANG) if (a !== EA) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done: <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['chugged', 'slushie', 'dying', 'soccer', 'hot', 'chugs', 'giant', 'seconds', 'squeezing', 'pain', 'chest', 'sweating', 'heart', 'races', 'er', 'perfect', 'icecold', 'food', 'pipe', 'cramp', 'attack', 'microwaves', 'drinks'], yAt: () => 1480 });
  X.sf(c1 - 0.1, 'whoosh', -12); X.sf(w(3, 'squeezing') + 0.08, 'thump', -9); X.sf(c9 - 0.1, 'whoosh', -11); X.sf(w(6, 'perfect'), 'ding', -15); X.sf(w(7, 'cramp'), 'thump', -11);
  X.sf(tGag, 'lowhit', -9); X.sf(c17 - 0.25, 'ding', -14);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c3, c4, 'room'], [c11, c12, 'ward']] });
}
