// kit/wide/v3l263.js (W4a 12-18): s263 "What If You Ignored a Stuffy Nose". From spec-skeleton.js (U1) + the proven patterns of v3l252 (blow252 tissue, NOSE/FACE helpers,
// bath_m mirror, bed_teen_b, class_orb), v3l262 (er2_a propped, er2_w doctor + film, field_a pant, car_p rider, er2_c bed, living_a_day couch), v3l238 (street_c walk).
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s263-SHOTLIST.md. Real look: hero = guyB look (s1 skin, blonde quiff, no beard), lime tee; little sister = kidB face with the
// hero's s1 skin + blonde hair (family); docA (scan); surgeons = docB + nurseA in scrubs with caps + masks. The lump = a same-skin dome drawn in the real.js head transform (FACE).
// Pose chain (creator 12-18): seated game -> propped ER -> seated desk (orbit) -> walking -> standing hands on hips -> seated car -> board -> lying -> standing mirror -> seated table
// -> doctor -> board -> lying ER -> surgeons -> seated couch two-shot -> the sister. No board in 0-3 s; boards never 2 in a row.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carRider, carSeat, standOn, scrubs, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, headOf } from './people.js';
import * as B from '../lib/boards263.js';
import { tissue } from '../lib/boards252.js';
import { scanFilm, painPulse, sweat } from '../lib/boards262.js';
import { flyBall } from '../lib/boards252.js';
const ANG = ['bed_teen_a', 'er2_c', 'class_orb', 'street_c', 'field_a', 'car_p', 'bed_teen_b', 'bath_m', 'kitchen_b', 'er2_w', 'er2_a', 'er2_b_night', 'living_a_day'];
const X = await S0('s263-ignored-stuffy-nose', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.hero = { ...REAL_CAST.guyB, beard: null, kind: 'tee', top: '#7AC943', pants: '#2A2E5A' };   // never change skin for a gag (a red nose tint only)
CAST.sis = { ...REAL_CAST.kidB, skin: CAST.hero.skin, hairCol: CAST.hero.hairCol, brow: CAST.hero.brow, kind: 'tee', top: '#FF4F9A', pants: '#5A3A8A' };
CAST.doc = { ...REAL_CAST.docA };
CAST.surgA = { ...REAL_CAST.docB, kind: 'scrubs', top: '#3FA7A0', pants: '#3FA7A0' };
CAST.surgB = { ...REAL_CAST.nurseA, kind: 'scrubs', top: '#4FB8C8', pants: '#4FB8C8' };
const SKH = CAST.hero.skin;
// ---- acts (arms from the shoulder; nothing over the eyes) ----
const pulse = (t, hs, d = 0.45) => { let k = 0; for (const h of hs || []) if (t > h && t < h + d) k = max(k, sin(PI * (t - h) / d)); return k; };
const NX = (yw) => (yw < 0 ? -1 : 1) * (11 * abs(yw) + 1 + abs(yw)) * 0.86;
const mouthR = (P, yaw) => { const H = headOf(P), a = P.lean + P.head, mx = 0.86 * 0.9 * 11 * yaw, my = 0.86 * 18 + 2.5; return [H[0] + cos(a) * mx - sin(a) * my, H[1] + sin(a) * mx + cos(a) * my]; };
// game263 {sniffs}: on the bed edge, both fists hold the controller at the chest, thumbs mashing; loud sniffs jerk the head back; eyes on the screen
ACTIONS.game263 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), sn = pulse(t, o.sniffs, 0.3), m = 2 * sin(t * 23);
  P.head += 0.07 + 0.08 * sin(t * 4.3) - 0.14 * sn; P.lean += 0.08 + 0.07 * sin(t * 3.6) - 0.05 * sn; P.ry -= 3 * abs(sin(t * 3.6));
  reach(P, 'F', [S[0] + 36 + m, S[1] + 30 - 3 * sn], 0.6); P.hF = 'fist'; reach(P, 'B', [S[0] + 26 - m, S[1] + 32 - 3 * sn], 0.6); P.hB = 'fist';
  P.ex = sn > 0.3 ? 'pain' : 'focus'; P.mouth = 0.2; P.mouthO = 1; return P; };
// er263: propped up in the ER bed, hands low on the blanket, the head rolls in pain
ACTIONS.er263 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), q = 0.5 + 0.5 * sin(t * 6);
  P.lean += 0.06 * sin(t * 2.2); P.head += 0.06 + 0.1 * sin(t * 3.3);
  reach(P, 'F', [S[0] + 26 + 4 * sin(t * 4), S[1] + 60], 0.4); P.hF = 'palm'; reach(P, 'B', [S[0] + 20, S[1] + 62], 0.4); P.hB = 'palm';
  P.ex = o.scared ? 'scared' : (q > 0.5 ? 'pain' : 'tired'); P.mouth = o.scared ? 0.25 + 0.1 * sin(t * 9) : 0.15 + 0.1 * q; return P; };
// blow252 (v3l252) {seated, honks, yawF, ex}: the front fist pinches a white tissue under the nose; on each honk the head + shoulders jerk down
ACTIONS.blow263 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: o.seated, dangle: o.dangle }), hk = pulse(t, o.honks), up = 1;
  P.head += 0.09 * sin(t * 3.1) + 0.1 * hk; P.lean += 0.04 * sin(t * 2.6) + 0.04 * hk;
  const S = shoulderOf(P), Hd = headOf(P), yw = max(0.45, o.yawF ? o.yawF(t) : 0.9), T = [Hd[0] + NX(yw) + 6, Hd[1] + 15 + 0.8 * sin(t * 4)];
  reach(P, 'F', T, 1.6); P.hF = 'fist'; reach(P, 'B', [S[0] + 30, S[1] + 52], 0.3); P.hB = 'palm';
  P.ex = hk > 0.25 ? 'pain' : (o.ex || 'tired'); P.mouth = 0.05; return P; };
// walk263: walking to practice, the front fist holds a soccer ball at his hip, the back arm swings; mouth open
ACTIONS.walk263 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), W = ACTIONS.walk(t, { rate: o.rate || 0.5 }); P.lF = W.lF; P.lB = W.lB; P.rx = W.rx; P.ry = W.ry; P.dx = W.dx;
  const S = shoulderOf(P); reach(P, 'F', [S[0] + 20, S[1] + 52], 0.4); P.hF = 'fist'; reach(P, 'B', [S[0] + 10 + 14 * sin(t * 5.2), S[1] + 60], 0.2); P.hB = 'open';
  P.head += 0.04 + 0.04 * sin(t * 5.2); P.ex = 'tired'; P.mouth = 0.3; P.mouthO = 1; return P; };
// pant263: standing on the field, hands on his hips, the chest heaving, mouth wide open (his nose is blocked)
ACTIONS.pant263 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), b = sin(t * 9);
  P.lean += 0.1 + 0.05 * b; P.head += 0.02 - 0.08 * b; reach(P, 'F', [S[0] + 16 + 2 * b, S[1] + 60], 0.5); P.hF = 'open'; reach(P, 'B', [S[0] + 8 + 2 * b, S[1] + 62], 0.6); P.hB = 'open';
  P.ex = 'tired'; P.mouth = 0.5 + 0.15 * b; P.mouthO = 1; return P; };
// slump263: in the passenger seat, slumped toward the window, eyes half shut, hands on his lap, mouth open
ACTIONS.slump263 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P);
  P.lean += -0.06 + 0.05 * sin(t * 2.1); P.head += -0.12 + 0.09 * sin(t * 2.9);
  reach(P, 'F', [S[0] + 28, S[1] + 62], 0.3); P.hF = 'palm'; reach(P, 'B', [S[0] + 22, S[1] + 64], 0.3); P.hB = 'palm';
  P.ex = 'tired'; P.mouth = 0.22; P.mouthO = 1; return P; };
// wake263 {at}: lying in bed (bed.js body), eyes shut, then at `at` they open, worried; the head lifts a little
ACTIONS.wake263 = (t, o = {}) => { const P = ACTIONS.bedHead(t, { ex: 'tired', lookAt: [[0, 0]] }), k = ss((t - (o.at ?? 0.4)) / 0.25);
  P.ex = k > 0.5 ? 'worried' : 'asleep'; P.head = 0.22 + 0.08 * sin(t * 3.1) - 0.14 * k; P.mouth = 0.08; return P; };
// stare263 {at}: at the mirror (eyes on the lens), arms low, leaning in; at `at` scared
ACTIONS.stare263 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), sh = t > (o.at ?? 99);
  P.head += 0.07 * sin(t * 3.0) + 0.03 * sin(t * 7.3) - (sh ? 0.05 : 0); P.lean += 0.05 + 0.04 * sin(t * 2.4) - (sh ? 0.04 : 0);
  const S = shoulderOf(P); reach(P, 'F', [S[0] + 30 + 4 * sin(t * 3), S[1] + 60], 0.4); reach(P, 'B', [S[0] + 22, S[1] + 62], 0.4); P.hF = P.hB = 'open';
  P.lookCam = 0.8; P.ex = sh ? 'shocked' : 'worried'; P.mouth = sh ? 0.45 + 0.1 * sin(t * 6) : 0.15; return P; };
// pound263 {pounds, at}: seated at the table, hands flat, every pound rocks the head; at `at` he lurches forward over the bowl
ACTIONS.pound263 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), pd = pulse(t, o.pounds, 0.35), k = ss((t - (o.at ?? 99)) / 0.2);
  P.head += 0.05 + 0.1 * pd + 0.03 * sin(t * 7) + 0.14 * k; P.lean += 0.04 + 0.05 * pd + 0.12 * k;
  reach(P, 'F', [S[0] + 40, S[1] + 54 + 4 * k], 0.3); P.hF = 'palm'; reach(P, 'B', [S[0] + 32, S[1] + 56 + 4 * k], 0.3); P.hB = 'palm';
  P.ex = 'pain'; P.mouth = k > 0.5 ? 0.5 : 0.1 + 0.1 * pd; P.mouthO = k > 0.5 ? 1 : 0; return P; };
// hold263: standing staff, the front fist up at chest height (the film hangs from it), calm bob, talking
ACTIONS.hold263 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss(t / 0.3);
  P.head += 0.06 + 0.07 * sin(t * 2.6); P.lean += 0.03 * sin(t * 1.7); reach(P, 'F', [S[0] + 34 + 3 * sin(t * 3.3), S[1] + lerp(50, o.hy ?? 8, k) + 4 * sin(t * 4.1)], -1.3 + 0.2 * sin(t * 3.3)); P.hF = 'fist';
  reach(P, 'B', [S[0] + 24, S[1] + 62], 0.4); P.hB = 'open'; P.ex = 'worried'; P.mouth = 0.15 + 0.2 * max(0, sin(t * 11)); return P; };
// scared263: lying in the ER bed (bed.js body), eyes wide, breathing fast
ACTIONS.scared263 = (t, o = {}) => { const P = ACTIONS.bedHead(t, { exAt: [[0, 'pain']] }); P.ex = (t % 0.9) < 0.5 ? 'pain' : 'tired'; P.mouth = 0.2 + 0.1 * sin(t * 9); P.head += 0.12 * sin(t * 3.1); P.lean += 0.04 * sin(t * 2); return P; };
// surg263: a surgeon, standing, both gloved hands up at chest height in front (scrubbed in), a nod
ACTIONS.surg263 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss((t - (o.d || 0)) / 0.35);
  P.head += 0.05 * sin(t * 2.4 + (o.d || 0) * 5) + 0.05; P.lean += 0.02 * sin(t * 1.9);
  reach(P, 'F', [S[0] + 30, S[1] + lerp(58, 14, k)], lerp(0.3, -1.2, k)); P.hF = 'open'; reach(P, 'B', [S[0] + 18, S[1] + lerp(60, 18, k)], lerp(0.3, -1.2, k)); P.hB = 'open';
  P.ex = 'determined'; P.mouth = 0.05; return P; };
// home263: on the couch, a bandage on his forehead, hands on his lap, a sheepish look at his sister
ACTIONS.home263 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P);
  P.head += 0.08 * sin(t * 2.6); P.lean += 0.04 * sin(t * 2.0); reach(P, 'F', [S[0] + 26 + 4 * sin(t * 3), S[1] + 60], 0.3); P.hF = 'palm'; reach(P, 'B', [S[0] + 20, S[1] + 62], 0.3); P.hB = 'palm';
  P.ex = 'calm'; P.mouth = 0.08; return P; };
// sis263 {show}: the little sister on the couch, head tilted, staring at his forehead; with o.show she holds her drawing up (front fist, out in front) and asks, pouting
ACTIONS.sis263 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1 }), S = shoulderOf(P), k = o.show ? ss((t - 0.05) / 0.3) : 0;
  P.head += -0.1 + 0.1 * sin(t * 3.2); P.lean += 0.05 * sin(t * 2.4);
  reach(P, 'F', [S[0] + lerp(26, 46, k), S[1] + lerp(58, 10, k)], lerp(0.3, -1.3, k)); P.hF = k > 0.5 ? 'fist' : 'palm'; reach(P, 'B', [S[0] + 20, S[1] + 60], 0.3); P.hB = 'palm';
  P.ex = o.show ? 'worried' : 'curious'; P.mouth = o.show ? 0.15 + 0.25 * abs(sin(t * 10)) : 0.1; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const desk = (ang, key = 'head', y) => { const m = ppm(ang, key); return [pt(ang, key)[0], (y ?? pt(ang, 'deskTop')[1]) - 0.4 * m, m]; };
  const propped = (ang, who, act, o, f = 1, dy = 1.05) => { const p0 = X.place(ang, 'head', who, act, o, 0.25, f), hd = pt(ang, 'head'); return X.place(ang, [hd[0] - 0.4 * p0.r * f, hd[1] - dy * p0.r, ppm(ang, 'head')], who, act, o, 0.25, f); };
  const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
  const JX = (p, act, o, t0, nm = 'Hd') => (t) => { const J = X.jointAt(p, act, t - t0, o, nm), d = (ACTIONS[act](t - t0, o).dx || 0) * p.f * p.sc; return [J[0] + d, J[1]]; };
  const jW = (p, act, o, t0, n = 'CF') => (t) => X.jointAt(p, act, t - t0, o, n);
  // ---- the face (the real.js head transform, as v3l252): FACE draws in head units (x = the face centre line, y up = minus); FHP = the forehead point in plate px ----
  const yawOf = (yawF, u, P) => max(-1, min(1, (typeof yawF === 'function' ? yawF(u) : yawF) * (1 - 0.8 * (P.lookCam || 0))));
  const hkOf = (p) => (CAST[p.who] || {}).hk || 0.86, FY = -14;
  const FACE = (p, act, o, t0, yawF, fn) => (g, tl, v, t) => { const u = t - t0, P = ACTIONS[act](u, o), H = X.jointAt(p, act, u, o, 'Hd'), yw = yawOf(yawF, u, P), hk = hkOf(p);
    g.save(); g.translate(H[0], H[1]); g.scale(p.f * p.sc, p.sc); g.translate(-2.5 * sin(P.lean), 2.5 * cos(P.lean)); g.rotate(P.lean + P.head); g.scale(hk, hk); if (yw < 0) g.scale(-1, 1);
    fn(g, 10.5 * abs(yw), FY, t, P); g.restore(); };
  const FHP = (p, act, o, t0, yawF) => (t) => { const u = t - t0, P = ACTIONS[act](u, o), H = X.jointAt(p, act, u, o, 'Hd'), yw = yawOf(yawF, u, P), hk = hkOf(p), sg = yw < 0 ? -1 : 1, ha = P.lean + P.head;
    const a = sg * 10.5 * abs(yw) * hk, b = FY * hk, x0 = -2.5 * sin(P.lean), y0 = 2.5 * cos(P.lean); return [H[0] + p.f * p.sc * (x0 + a * cos(ha) - b * sin(ha)), H[1] + p.sc * (y0 + a * sin(ha) + b * cos(ha))]; };
  const NOSE = (p, act, o, t0, yawF) => (t) => { const u = t - t0, P = ACTIONS[act](u, o), H = X.jointAt(p, act, u, o, 'Hd'), ha = P.lean + P.head, yw = yawOf(yawF, u, P), y = abs(yw), sg = yw < 0 ? -1 : 1, hk = hkOf(p);
    const lx = sg * (11 * y + 1 + y) * hk, ly = 10.5 * hk; return [H[0] + p.f * p.sc * (lx * cos(ha) - ly * sin(ha)), H[1] + p.sc * (lx * sin(ha) + ly * cos(ha))]; };
  const tissueAt = (p, act, o, t0) => (g, tl, v, t) => { const N = X.jointAt(p, act, t - t0, o, 'CF'); tissue(g, N[0] - p.f * 0.02 * p.r, N[1] - 0.08 * p.r, p.r / 52, 0.3 * p.f); };
  const redNose = (p, act, o, t0, yawF) => (g, tl, v, t) => { const N = NOSE(p, act, o, t0, yawF)(t); g.save(); g.fillStyle = 'rgba(235,70,70,0.42)'; g.beginPath(); g.ellipse(N[0] - p.f * 0.04 * p.r, N[1] - 0.04 * p.r, 0.13 * p.r, 0.1 * p.r, 0, 0, 7); g.fill(); g.restore(); };
  const lumpAt = (p, act, o, t0, yawF, k) => FACE(p, act, o, t0, yawF, (g, x, y, t) => B.lump(g, x, y, typeof k === 'function' ? k(t) : k, SKH));
  const bandAt = (p, act, o, t0, yawF) => FACE(p, act, o, t0, yawF, (g, x, y) => B.bandage(g, x, y));
  const pound = (p, act, o, t0, yawF, k = 1) => (g, tl, v, t) => { const H = X.jointAt(p, act, t - t0, o, 'Hd'); B.throb(g, H[0], H[1], p.rh || p.r, t - t0, typeof k === 'function' ? k(t) : k); };
  const ramp = (a, b, v0 = 0, v1 = 1) => (t) => lerp(v0, v1, ss((t - a) / (b - a)));
  // ---- word times (exact cloud words) ----
  const c1 = w(1, 'almost') - 0.05, c2 = w(2, 'He') - 0.05, c3 = w(3, 'He') - 0.05, c4 = w(3, 'practice') - 0.05, c5 = w(4, 'Inside') - 0.05, c6 = w(4, 'fill') - 0.05, c7 = L0(5);
  const c8 = w(5, 'puffs') - 0.05, c9 = w(6, 'Then') - 0.05, c10 = L0(7), c11 = w(7, 'shows') - 0.05, c12 = w(7, 'his') - 0.05, c13 = w(8, 'Surgeons') - 0.05, tGag = w(9, 'Back') - 0.05, c15 = w(9, 'asks') - 0.05;
  // ---------- V1 FRAME 0 "This guy ignored a stuffy nose and" (bed_teen_a, bed edge): gaming, red nose, loud sniffs, a mountain of used tissues ----------
  const BA = 'bed_teen_a', o1 = { seated: 1, sniffs: [0.15, 0.85, 1.5] }, p1 = X.place(BA, 'head', 'hero', 'game263', o1, 0.25, 1), z1 = X.headZ(p1, 430), Y1 = 0.6; (SE[BA] = SE[BA] || []).push(clinicSeat(X, { p: p1, act: 'game263', o: o1 }));
  const pad1 = (g, tl, v, t) => { const F = X.jointAt(p1, 'game263', t, o1, 'CF'), Bk = X.jointAt(p1, 'game263', t, o1, 'CB'); B.controller(g, (F[0] + Bk[0]) / 2, (F[1] + Bk[1]) / 2 - 0.05 * p1.r, p1.r / 95, 0.05 * sin(t * 3), t); B.fist(g, Bk[0], Bk[1], p1.r, SKH); B.fist(g, F[0], F[1], p1.r, SKH); };
  X.shot(BA, 0, c1, { label: '1 sick, red nose, tissues everywhere, he keeps gaming (frame 0)', cam: X.KC(0, [[0, p1.hx - 0.2 * p1.r, p1.hy + 1.15 * p1.r, z1 * 0.97], [c1, p1.hx - 0.2 * p1.r, p1.hy + 1.1 * p1.r, z1 * 1.05]]),
    people: [{ ...X.who('me', p1, [[0, 'game263', o1]]), yaw: Y1 }], fore: [layer(BA, 'mid'), (g) => B.tissuePile(g, p1.hx - 1.9 * p1.r, p1.hy + 2.55 * p1.r, p1.r / 60, 8), (g) => B.tissuePile(g, p1.hx + 2.0 * p1.r, p1.hy + 2.9 * p1.r, p1.r / 60, 5)] });
  X.tops(0, c1, [pad1, redNose(p1, 'game263', o1, 0, Y1)]);
  X.key(0, c1, 'pad', () => { const F = X.jointAt(p1, 'game263', 0.5, o1, 'CF'); return [F[0] - 0.7 * p1.r, F[1] - 0.4 * p1.r, F[0] + 0.5 * p1.r, F[1] + 0.4 * p1.r]; });
  // ---------- V2 "almost died. Here's why." (er2_c flash-forward): lying in the ER bed (bed.js body), a big lump on his forehead, pain lines ----------
  const E2 = 'er2_c', o2 = {}, p2 = X.place(E2, 'head', 'hero', 'scared263', o2, 0.25, 1), z2 = X.headZ(p2, 420);
  X.whip(c1, { dx: 150 });
  X.shot(E2, c1, c2, { label: '2 almost died: the ER, a lump on his forehead (flash-forward)', cam: X.KC(c1, [[c1, p2.hx + 0.5 * p2.r, p2.hy + 0.5 * p2.r, z2 * 0.97], [c2, p2.hx + 0.5 * p2.r, p2.hy + 0.45 * p2.r, z2 * 1.05]]),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'scared263', o2]], { clipBelow: p2.hy + 0.95 * p2.r }), front: true }], fore: [layer(E2, 'blanket'), layer(E2, 'rails')] });
  X.tops(c1, c2, [lumpAt(p2, 'scared263', o2, c1 - 1, 0.15, 1), pound(p2, 'scared263', o2, c1 - 1, 0.15)]);
  // ---------- V3-4 ORBIT "He catches a cold, and his nose stays stuffed for weeks." (class_orb): he honks into a tissue at his desk, the camera goes round him ----------
  const CO = 'class_orb', OR = X.orbit(CO, c2, c3, { yaw0: 0.6, yawK: 0.5 }), o3 = { seated: 1, honks: [w(2, 'cold') - c2 - 0.05, w(2, 'stuffed') - c2 - 0.05, w(2, 'weeks') - c2], yawF: OR.yawAt, ex: 'tired' };
  const p3 = X.place(CO, desk(CO), 'hero', 'blow263', o3, 0.25, 1), z3 = X.headZ(p3, 440); sit(CO, { p: p3, act: 'blow263', o: o3 });
  X.whip(c2, { dx: -150 });
  X.shot(CO, c2, c3, { label: '3-4 orbit: a cold, his nose stuffed for weeks (honks into a tissue)', so: OR.so, cam: X.KC(c2, [[c2, p3.hx, p3.hy + 1.05 * p3.r, z3 * 0.98], [c3, p3.hx, p3.hy + 1.0 * p3.r, z3 * 1.03]]),
    people: [{ ...X.who('me', p3, [[c2, 'blow263', o3]], { clipBelow: 2012 }), yawAt: OR.yawAt }] });
  X.tops(c2, c3, [tissueAt(p3, 'blow263', o3, c2, OR.yawAt), redNose(p3, 'blow263', o3, c2, OR.yawAt)]);
  // ---------- V5 "He keeps going to soccer" (street_c, tracked walk, wide <= 1.5 s): the ball at his hip, mouth open ----------
  const SC = 'street_c', W5 = { rate: 0.5 }, p5 = slide(standOn(X, SC, 'walk', 'hero', 'walk263', W5, -1), 430), z5 = X.headZ(p5, 400), T5 = c3 - 0.4, hx5 = (t) => JX(p5, 'walk263', W5, T5)(t)[0];
  const ball5 = (g, tl, v, t) => { const F = JX(p5, 'walk263', W5, T5, 'CF')(t); flyBall(g, F[0] + p5.f * 0.3 * p5.r, F[1] - 0.1 * p5.r, 0.42 * p5.r, 0); B.fist(g, F[0], F[1], p5.r, SKH); };
  X.whip(c3, { dx: 150 });
  X.shot(SC, c3, c4, { label: '5 he keeps going to soccer (walk, ball)', cam: X.KC(c3, [[c3, hx5(c3) - 0.5 * p5.r, p5.hy + 1.8 * p5.r, z5 * 0.97], [c4, hx5(c4) - 0.5 * p5.r, p5.hy + 1.7 * p5.r, z5 * 1.04, (u) => u]]),
    people: [{ ...X.who('me', p5, [[T5, 'walk263', W5]]), yaw: 0.4 }] });
  X.tops(c3, c4, [ball5]);
  X.key(c3, c4, 'ball', (t) => { const F = JX(p5, 'walk263', W5, T5, 'CF')(t ?? c3); return [F[0] - 0.4 * p5.r, F[1] - 0.5 * p5.r, F[0] + 0.9 * p5.r, F[1] + 0.4 * p5.r]; });
  // ---------- V6 "practice, breathing through his mouth." (field_a, waist-up): hands on hips, mouth wide open, puffing ----------
  const FD = 'field_a', o6 = {}, p6 = standOn(X, FD, 'field', 'hero', 'pant263', o6, 1), z6 = X.headZ(p6, 460), Y6 = 0.3;
  const puffs = (g, tl, v, t) => { const P = ACTIONS.pant263(t - c4, o6), M = mouthR(P, Y6), x = p6.x + M[0] * p6.sc * p6.f, y = p6.y + M[1] * p6.sc; for (let i = 0; i < 3; i++) { const k = ((t * 1.1 + i / 3) % 1); g.fillStyle = `rgba(255,255,255,${0.5 * (1 - k)})`; g.beginPath(); g.arc(x + p6.f * (0.2 + 0.9 * k) * p6.r, y - 0.2 * k * p6.r, (0.08 + 0.18 * k) * p6.r, 0, 7); g.fill(); } };
  X.whip(c4, { dx: -150 });
  X.shot(FD, c4, c5, { label: '6 practice: breathing through his mouth', cam: X.KC(c4, [[c4, p6.hx + 0.3 * p6.r, p6.hy - (1020 - 960) / z6, z6 * 0.97], [c5, p6.hx + 0.3 * p6.r, p6.hy - (1020 - 960) / z6, z6 * 1.05]]),
    people: [{ ...X.who('me', p6, [[c4, 'pant263', o6]]), yaw: Y6 }], fore: [puffs, (g, tl, v, t) => { const h = X.jointAt(p6, 'pant263', t - c4, o6, 'Hd'); sweat(g, h[0], h[1], 1.5 * (p6.rh || p6.r), t, 1); }] });
  X.tops(c4, c5, [redNose(p6, 'pant263', o6, c4, Y6)]);
  // ---------- V7 "Inside his forehead, the germs" (car_p): slumped by the window, a pain pulse in his forehead, the camera pushes in ----------
  const CP = 'car_p', o7 = { seated: 1 }, q7 = sit(CP, carRider(X, CP, 'hero', -1, 'slump263', o7)), p7 = q7.p, z7 = X.headZ(p7, 420), Y7 = 0.3;
  X.whip(c5, { dx: 150 });
  X.shot(CP, c5, c6, { label: '7 inside his forehead (car, pain in the forehead)', cam: X.KC(c5, [[c5, p7.hx, p7.hy + 0.3 * p7.r, z7 * 0.97], [c6, p7.hx, p7.hy + 0.1 * p7.r, z7 * 1.08]]),
    people: [{ ...X.who('me', p7, [[c5 - 0.5, 'slump263', q7.o]]), yaw: Y7 }], fore: [layer(CP, 'dash')] });
  X.tops(c5, c6, [pound(p7, 'slump263', q7.o, c5 - 0.5, Y7, (t) => ss((t - c5 - 0.3) / 0.3)), redNose(p7, 'slump263', q7.o, c5 - 0.5, Y7)]);
  // ---------- V8 [board] "fill the space behind the bone with pus." ----------
  X.whip(c6, { zoom: 0.16 });
  X.board(B.sinusBoard, c6, c7, { label: '8 board: pus fills the space behind the forehead bone', bg: '#E79C7A', o: { fill: w(4, 'fill') - c6 }, cam: X.KC(c6, [[c6, 540, 960, 1.0], [c7, 540, 980, 1.06]], false) });
  // ---------- V9 "One morning, a soft lump" (bed_teen_b): asleep, then his eyes open, worried; a small lump on his forehead ----------
  const BB = 'bed_teen_b', o9 = { at: w(5, 'morning') - c7 }, p9 = X.place(BB, 'lieHead', 'hero', 'wake263', o9, 0.25, 1), z9 = X.headZ(p9, 410), Y9 = 0.15;
  X.whip(c7, { dx: -150 });
  X.shot(BB, c7, c8, { label: '9 one morning: a soft lump (wakes up)', cam: X.KC(c7, [[c7, p9.hx + 0.55 * p9.r, p9.hy + 1.25 * p9.r, z9 * 0.97], [c8, p9.hx + 0.5 * p9.r, p9.hy + 1.2 * p9.r, z9 * 1.04]]),
    people: [{ ...X.who('me', p9, [[c7, 'wake263', o9]], { clipBelow: p9.hy + 0.95 * p9.r }), front: true }], fore: [layer(BB, 'blanket')] });
  X.tops(c7, c8, [lumpAt(p9, 'wake263', o9, c7, Y9, ramp(w(5, 'lump') - 0.3, c8, 0.25, 0.45))]);
  // ---------- V10 "puffs up in the middle of his forehead." (bath_m mirror): the lump puffs up big on 'puffs', he is shocked ----------
  const BM = 'bath_m', tPf = w(5, 'puffs'), o10 = { at: tPf - c8 + 0.1 }, p10 = standOn(X, BM, 'mir', 'hero', 'stare263', o10, 1), z10 = X.headZ(p10, 450);
  X.whip(c8, { dx: 150 });
  X.shot(BM, c8, c9, { label: '10 the lump puffs up (mirror)', cam: X.KC(c8, [[c8, p10.hx, p10.hy + (960 - 880) / z10, z10 * 0.97], [c9, p10.hx, p10.hy + (960 - 880) / (z10 * 1.06), z10 * 1.06]]),
    people: [X.who('me', p10, [[c8, 'stare263', o10]])], fore: [layer(BM, 'vanity')] });
  X.tops(c8, c9, [lumpAt(p10, 'stare263', o10, c8, 0.15, (t) => t < tPf ? 0.45 : ramp(tPf, tPf + 0.45, 0.45, 1)(t) + 0.04 * sin((t - tPf) * 14) * (1 - ss((t - tPf - 0.5) / 0.3)))]);
  // ---------- V11 "Then his head pounds so hard, he throws up." (kitchen_b table): pounding pain; on 'throws' he lurches over a mixing bowl ----------
  const KB = 'kitchen_b', o11 = { pounds: [w(6, 'pounds') - c9 - 0.05, w(6, 'hard') - c9 - 0.05, w(6, 'he') - c9 - 0.1], at: w(6, 'throws') - c9 - 0.1 }, q11 = seated(KB, 'seatHip', 'hero', 'pound263', o11, 1), p11 = q11.p, z11 = X.headZ(p11, 420), Y11 = 0.5;
  const tbK = pt(KB, 'plate')[1] + 8, bw = [p11.hx + 1.95 * p11.r, tbK];
  X.whip(c9, { dx: -150 });
  X.shot(KB, c9, c10, { label: '11 his head pounds, he throws up (over a bowl)', cam: X.KC(c9, [[c9, p11.hx + 0.5 * p11.r, p11.hy + 1.2 * p11.r, z11 * 0.97], [c10, p11.hx + 0.5 * p11.r, p11.hy + 1.25 * p11.r, z11 * 1.05]]),
    people: [{ ...X.who('me', p11, [[c9, 'pound263', q11.o]]), yaw: Y11 }], fore: [layer(KB, 'mid'), (g) => B.bowl(g, bw[0], bw[1], p11.r / 160)] });
  X.tops(c9, c10, [lumpAt(p11, 'pound263', q11.o, c9, Y11, 1), pound(p11, 'pound263', q11.o, c9, Y11)]);
  X.key(c9, c10, 'bowl', () => [bw[0] - 0.7 * p11.r, bw[1] - 0.6 * p11.r, bw[0] + 0.7 * p11.r, bw[1]]);
  // ---------- V12 "In the ER, a scan" (er2_w): the doctor alone holds up the scan film ----------
  const EW = 'er2_w', oD = { hy: 12 }, pD = X.place(EW, 'nurse', 'doc', 'hold263', oD, 0.25, -1), zD = X.headZ(pD, 430), hD = jW(pD, 'hold263', oD, c10), sF = 1.0 * pD.r / 230;
  X.whip(c10, { dx: 150 });
  X.shot(EW, c10, c11, { label: '12 in the ER: a scan (doctor, film)', cam: X.KC(c10, [[c10, pD.hx - 0.9 * pD.r, pD.hy + 0.7 * pD.r, zD * 0.97], [c11, pD.hx - 0.9 * pD.r, pD.hy + 0.65 * pD.r, zD * 1.03]]),
    people: [X.who('doc', pD, [[c10, 'hold263', oD]], { clipBelow: pD.hy + 3.45 * pD.r })], fore: [layer(EW, 'mid'), (g, tl, v, t) => { const h = hD(t); scanFilm(g, h[0] - 0.05 * pD.r, h[1] + 0.12 * pD.r + 230 * sF, sF, 0.1, t); }] });
  X.key(c10, c11, 'film', (t) => { const c = hD(t ?? c10); return [c[0] - 0.5 * pD.r, c[1], c[0] + 0.5 * pD.r, c[1] + pD.r]; });
  // ---------- V13 [board] "shows the infection pushing through the bone toward" ----------
  X.whip(c11, { zoom: 0.16 });
  X.board(B.scanBoard263, c11, c12, { label: '13 board: the infection pushes through the bone toward the brain', bg: '#16233F', o: { push: w(7, 'pushing') - c11, brain: w(7, 'toward') - c11 }, cam: X.KC(c11, [[c11, 540, 960, 1.0], [c12, 540, 990, 1.06]], false) });
  // ---------- V14 "his brain." (er2_a): propped up in the ER bed, the lump, eyes wide, scared ----------
  const EA = 'er2_a', o14 = { seated: 1, bed: 1, scared: 1 }, p14 = propped(EA, 'hero', 'er263', o14, 1, 1.7), z14 = X.headZ(p14, 430), Y14 = 0.4; sit(EA, { p: p14, act: 'er263', o: o14 });
  X.whip(c12, { dx: -150 });
  X.shot(EA, c12, c13, { label: '14 his brain: scared in the ER bed (propped)', cam: X.KC(c12, [[c12, p14.hx - 0.2 * p14.r, p14.hy + 1.2 * p14.r, z14 * 0.97], [c13, p14.hx - 0.2 * p14.r, p14.hy + 1.15 * p14.r, z14 * 1.05]]),
    people: [{ ...X.who('me', p14, [[c12, 'er263', o14]]), yaw: Y14 }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  X.tops(c12, c13, [lumpAt(p14, 'er263', o14, c12, Y14, 1)]);
  // ---------- V15 "Surgeons drain it that same night." (er2_b_night): two surgeons in caps + masks raise their gloved hands ----------
  const EB = 'er2_b_night', oS1 = { d: 0.1 }, oS2 = { d: 0.35 }, s1 = X.place(EB, 'nurse', 'surgA', 'surg263', oS1, 0.25, -1), s2 = slide(X.place(EB, 'nurse', 'surgB', 'surg263', oS2, 0.25, -1), -2.7 * s1.r);
  const L15 = min(s1.hx, s2.hx) - 1.8 * s1.r, R15 = max(s1.hx, s2.hx) + 1.8 * s2.r, z15 = min(X.headZ(s1, 400), 960 / (R15 - L15) / 1.02), cx15 = (L15 + R15) / 2, cy15 = (s1.hy + s2.hy) / 2 + 1.0 * s1.r;
  X.whip(c13, { dx: 150 });
  X.shot(EB, c13, tGag, { label: '15 surgeons that same night (caps, masks, hands up)', cam: X.KC(c13, [[c13, cx15, cy15, z15 * 0.97], [tGag, cx15, cy15 - 6, z15 * 1.04]]),
    people: [{ ...X.who('surgA', s1, [[c13, 'surg263', oS1]], { clipBelow: s1.hy + 3.45 * s1.r }), yaw: 0.5 }, { ...X.who('surgB', s2, [[c13, 'surg263', oS2]], { clipBelow: s2.hy + 3.45 * s2.r }), yaw: 0.5 }], fore: [layer(EB, 'mid')] });
  X.tops(c13, tGag, [(g, tl, v, t) => B.capMaskPx(g, X.jointAt(s1, 'surg263', t - c13, oS1, 'Hd'), s1.rh || s1.r, s1.f, '#3FA7A0', '#BFE6F2'), (g, tl, v, t) => B.capMaskPx(g, X.jointAt(s2, 'surg263', t - c13, oS2, 'Hd'), s2.rh || s2.r, s2.f, '#5A8AE0', '#BFE6F2')]);
  // ---------- V16 THE GAG, HARD CUT (music stops) "Back home, his little sister" (living_a_day couch two-shot): a bandage on his forehead, his sister stares at it ----------
  const LA = 'living_a_day', oH = {}, qH = seated(LA, 'couchHip', 'hero', 'home263', oH, 1), pH = qH.p, fS = pt(LA, 'couchHip2')[0] > pH.hx ? -1 : 1;
  const seatedK = (ang, key, who, act, o, f) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.2, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const oS = {}, qS = seatedK(LA, 'couchHip2', 'sis', 'sis263', oS, fS), pS = qS.p, YH = 0.5 * -fS;
  const L16 = min(pH.hx, pS.hx) - 1.75 * pH.r, R16 = max(pH.hx, pS.hx) + 1.75 * pH.r, z16 = min(X.headZ(pH, 360), 980 / (R16 - L16)), cx16 = (L16 + R16) / 2, cy16 = (pH.hy + pS.hy) / 2 + 1.1 * pH.r;
  X.shot(LA, tGag, c15, { label: '16 gag: back home, a bandage; his little sister stares', cam: X.KC(tGag, [[tGag, cx16, cy16, z16 * 0.98], [c15, cx16, cy16 - 6, z16 * 1.04]]),
    people: [{ ...X.who('me', pH, [[tGag, 'home263', qH.o]]), yaw: 0.5 }, { ...X.who('sis', pS, [[tGag, 'sis263', qS.o]]), yaw: 0.5 }], fore: [layer(LA, 'table')] });
  X.tops(tGag, c15, [bandAt(pH, 'home263', qH.o, tGag, 0.5)]);
  // ---------- V17 "asks where his unicorn horn went." (living_a_day, the sister alone): she holds up her crayon drawing of him with a rainbow unicorn horn, pouting ----------
  const oS7 = { show: 1 }, qS7 = seatedK(LA, 'couchHip2', 'sis', 'sis263', oS7, fS), pS7 = qS7.p, zS7 = X.headZ(pS7, 380), hS = jW(pS7, 'sis263', oS7, c15), sDw = 2.0 * pS7.r / 200;
  X.whip(c15, { dx: -150 });
  X.shot(LA, c15, END, { label: '17 gag: she asks where his unicorn horn went (her drawing)', cam: X.KC(c15, [[c15, pS7.hx + pS7.f * 1.45 * pS7.r, pS7.hy + 0.1 * pS7.r, zS7 * 0.97], [END, pS7.hx + pS7.f * 1.45 * pS7.r, pS7.hy + 0.05 * pS7.r, zS7 * 1.03]]),
    people: [{ ...X.who('sis', pS7, [[c15, 'sis263', qS7.o]]), yaw: 0.5 }], fore: [layer(LA, 'table')] });
  X.tops(c15, END, [(g, tl, v, t) => { const h = hS(t); g.save(); g.translate(h[0], h[1] + 0.1 * pS7.r); g.scale(pS7.f, 1); B.drawing(g, -0.1 * pS7.r, 0, sDw, t, SKH, CAST.hero.hairCol); g.restore(); }]);
  X.key(c15 + 0.35, END, 'drawing', (t) => { const h = hS(t ?? END); const a = h[0] - (pS7.f < 0 ? 210 * sDw : 0), b = h[0] + (pS7.f > 0 ? 210 * sDw : 0); return [min(a, b), h[1] - 230 * sDw, max(a, b), h[1] + 0.1 * pS7.r]; });
  // ---------- plates: seats ----------
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['ignored', 'stuffy', 'nose', 'died', 'cold', 'stuffed', 'weeks', 'soccer', 'mouth', 'forehead', 'germs', 'pus', 'lump', 'puffs', 'pounds', 'throws', 'er', 'scan', 'infection', 'bone', 'brain', 'surgeons', 'night', 'sister', 'unicorn', 'horn'], yAt: () => 1480 });
  X.sf(0.15, 'sneeze', -18); X.sf(c1 - 0.1, 'whoosh', -12); X.sf(w(2, 'cold') - 0.05, 'sneeze', -16); X.sf(c6 - 0.1, 'whoosh', -12); X.sf(tPf + 0.05, 'boing', -13);
  X.sf(w(6, 'pounds'), 'thump', -10); X.sf(w(6, 'hard'), 'thump', -12); X.sf(c11 - 0.1, 'whoosh', -12); X.sf(w(7, 'toward'), 'lowhit', -13); X.sf(tGag, 'lowhit', -9);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c2, c3, 'room'], [c10, c11, 'ward']] });
}
