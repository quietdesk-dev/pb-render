// kit/wide/v3l252.js (W2x 12-18): s252 "What If You Blew Your Nose Too Hard". From spec-skeleton.js (U1) + the v3l248 (bed, mirror) + v3l240 (nose pinch, NOSE) + v3l216 (class_orb) patterns.
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s252-SHOTLIST.md. Real look: hero = guyC (curly, no beard, red tee); doctor docB (female). No family members.
// The swollen eye = the hero's anatomical eye 1 (screen-right when he faces right; yaw 0.5 views keep it inside the face): shutEye 1 + noBead + a same-skin puff drawn with X.tops (FACE helper: the real.js head
// transform, mirrored for yaw < 0 like real.js maps shutEye). Nothing over the eyes: the tissue fist sits under the nose (v3l240 geometry), the touch is at the cheek under the puff.
// Places: living ~19%, bath ~13, field ~13, kitchen ~4, bed_teen ~10, clinic ~9, class ~11, boards ~20. No board in 0-3 s; boards never 2 in a row.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, headOf } from './people.js';
import * as B from '../lib/boards252.js';
const ANG = ['living_a', 'bath_m', 'field_a', 'kitchen_e', 'bed_teen_b', 'living_orb', 'bed_teen_a', 'clinic_b', 'clinic_a', 'class_orb'];
const X = await S0('s252-blew-nose-eye-swelled', ANG);
const { sin, cos, max, min, PI, abs, exp } = Math;
CAST.hero = { ...REAL_CAST.guyC, beard: null, hair: 'curly', kind: 'tee', top: '#E8443A', pants: '#2A2E5A' };   // never change skin for a gag
CAST.doc = { ...REAL_CAST.docB };
const SKH = CAST.hero.skin;
// ---- acts (hands from the shoulder; every person keeps a sway + head move) ----
const pulse = (t, hs, d = 0.45) => { let k = 0; for (const h of hs || []) if (t > h && t < h + d) k = max(k, sin(PI * (t - h) / d)); return k; };
const NX = (yw) => (yw < 0 ? -1 : 1) * (11 * abs(yw) + 1 + abs(yw)) * 0.86;   // the nostril x in person units (real.js face line)
// blow252 {seated, dangle, honks, until, yawF, shut, ex}: the front fist pinches a white tissue under the nose; on each honk the head + shoulders jerk down
ACTIONS.blow252 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: o.seated, dangle: o.dangle }), hk = pulse(t, o.honks), dn = ss((t - (o.until ?? 99)) / 0.35), up = 1 - dn;
  P.head += 0.09 * sin(t * 3.1) + 0.16 * hk; P.lean += 0.04 * sin(t * 2.6) + 0.07 * hk;
  const S = shoulderOf(P), Hd = headOf(P), yw = o.yawF ? o.yawF(t) : 0.9, R = [S[0] + 24, S[1] + 62], T = [Hd[0] + NX(yw) + 5, Hd[1] + 15 + 0.8 * sin(t * 4)];
  reach(P, 'F', [lerp(R[0], T[0], up) + 22 * sin(PI * up) * (dn > 0 ? 1 : 0), lerp(R[1], T[1], up)], lerp(1.1, 1.6, up)); P.hF = up > 0.5 ? 'fist' : 'open';
  reach(P, 'B', [S[0] + 18, S[1] + 64], 0.2);
  P.ex = hk > 0.25 ? 'pain' : (o.ex || 'focus'); P.mouth = 0.05; if (o.shut) { P.shutEye = 1; P.noBead = 1; } return P; };
// stare252 {shutAt, ex}: at the mirror (eyes on the lens = the mirror), arms low, leaning in; at shutAt the eye is shut
ACTIONS.stare252 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), sh = t > (o.shutAt ?? 99);
  P.head += 0.07 * sin(t * 3.0) + 0.03 * sin(t * 7.3); P.lean += 0.05 + 0.04 * sin(t * 2.4);
  const S = shoulderOf(P); reach(P, 'F', [S[0] + 30 + 4 * sin(t * 3), S[1] + 60], 0.4); reach(P, 'B', [S[0] + 22, S[1] + 62], 0.4); P.hF = P.hB = 'open';
  P.lookCam = 0.8; P.ex = sh ? 'scared' : (o.ex || 'worried'); P.mouth = sh ? 0.4 + 0.1 * sin(t * 6) : 0.15; if (sh) { P.shutEye = 1; P.noBead = 1; } return P; };
// ready252: soccer practice, bouncing on his toes, arms bent low, eyes on the play
ACTIONS.ready252 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}); P.ry -= 4 * abs(sin(t * 5.5)); P.lean += 0.08 + 0.03 * sin(t * 5.5); P.head += 0.08 * sin(t * 3.2);
  const S = shoulderOf(P); reach(P, 'F', [S[0] + 40, S[1] + 48 + 5 * sin(t * 5.5)], 0.6); reach(P, 'B', [S[0] + 30, S[1] + 50], 0.6); P.hF = P.hB = 'open'; P.ex = 'determined'; P.mouth = 0.2; return P; };
// hit252 {at}: the ball hits at `at`: the head snaps back, the body rocks back, the arms fly out low, pain, the hit eye squeezed shut
ACTIONS.hit252 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), at = o.at ?? 0.1, k = ss((t - at) / 0.06), d = t > at ? exp(-(t - at) * 4) : 0;
  P.lean += 0.05 * sin(t * 4) * (1 - k) - 0.2 * d; P.head += 0.06 * sin(t * 3) - 0.32 * d * k + 0.06 * sin((t - at) * 9) * d;
  const S = shoulderOf(P); reach(P, 'F', [S[0] + 34 + 26 * d, S[1] + 50 - 30 * d], 0.6 + 0.8 * d); reach(P, 'B', [S[0] + 24 + 20 * d, S[1] + 54 - 24 * d], 0.6 + 0.6 * d); P.hF = P.hB = 'open';
  P.ex = t > at ? 'pain' : 'determined'; P.mouth = t > at ? 0.5 : 0.2; if (t > at) { P.shutEye = 1; P.noBead = 1; } return P; };
// shrug252 {at}: "just a bruise": palms-up shrug at the waist, a grin
ACTIONS.shrug252 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), a = o.at ?? 0.25, k = ss((t - a) / 0.3) * (1 - 0.5 * ss((t - a - 0.6) / 0.3));
  P.head += -0.1 * k + 0.09 * sin(t * 3.2); P.lean += 0.03 * sin(t * 2.6);
  const S = shoulderOf(P); reach(P, 'F', [S[0] + 30 + 22 * k, S[1] + 60 - 16 * k], 0.4 + 0.9 * k); reach(P, 'B', [S[0] + 22 + 18 * k, S[1] + 62 - 14 * k], 0.4 + 0.9 * k); P.hF = P.hB = k > 0.4 ? 'palm' : 'open';
  P.ex = k > 0.3 ? 'grin' : 'curious'; P.mouth = 0.15 + 0.15 * k; return P; };
// sick252 {sniffs}: in bed with a cold (bed.js body), the head sways, sniffs jerk it back
ACTIONS.sick252 = (t, o = {}) => { const P = ACTIONS.bedHead(t, { ex: 'tired', lookAt: [[0, 0]] }), sn = pulse(t, o.sniffs, 0.3);
  P.ex = sn > 0.3 ? 'pain' : 'tired'; P.head = 0.22 + 0.09 * sin(t * 3.3) - 0.14 * sn; P.mouth = 0.08; return P; };
// touch252 {at, tx, ty}: seated, the front index finger rises on 'touches' to the cheek just under the puff, then flinches
ACTIONS.touch252 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), at = o.at ?? 0.3, up = ss((t - at) / 0.3), fl = t > at + 0.35 ? 0.5 + 0.5 * sin((t - at) * 14) : 0;
  P.head += 0.08 * sin(t * 3) - 0.04 * up; P.lean += 0.05 + 0.04 * sin(t * 2.3);
  const S = shoulderOf(P), Hd = headOf(P), R = [S[0] + 26, S[1] + 62], T = [Hd[0] + (o.tx ?? 18), Hd[1] + (o.ty ?? 16) + 1.2 * fl];
  reach(P, 'F', [lerp(R[0], T[0], up) + 14 * sin(PI * up), lerp(R[1], T[1], up)], lerp(1.1, 1.6, up)); P.hF = up > 0.5 ? 'point' : 'open';
  reach(P, 'B', [S[0] + 20, S[1] + 64], 0.3); P.ex = t > at + 0.3 ? 'scared' : 'worried'; P.mouth = t > at + 0.3 ? 0.4 : 0.1; P.shutEye = 1; P.noBead = 1; return P; };
// ban252: the doctor on her stool wags an index finger out in front of her shoulder ("no"); her other hand holds the tissue box low at her side, pulling it back
ACTIONS.ban252 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1 }), up = ss((t - 0.1) / 0.3), wg = sin(t * 13) * up;
  P.head += 0.08 * sin(t * 3) + 0.05 * wg; P.lean += 0.03 * sin(t * 2.2);
  const S = shoulderOf(P); reach(P, 'F', [S[0] + 38 + 8 * wg, S[1] - 6 * up + 40 * (1 - up)], lerp(0.8, 1.55, up)); P.hF = up > 0.5 ? 'point' : 'open';
  reach(P, 'B', [S[0] + 6 - 10 * ss((t - 0.4) / 0.4), S[1] + 64], 0.1); P.hB = 'fist';
  P.ex = 'determined'; P.mouth = 0.25 + 0.2 * max(0, sin(t * 8)); return P; };
// sniff252 {sniffs, desk, dangle, ex}: seated with the swollen eye shut, hands on the lap (or flat on the desk), loud sniffs jerk the head back
ACTIONS.sniff252 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: o.dangle }), sn = pulse(t, o.sniffs, 0.3);
  P.head += 0.09 * sin(t * 3.1) - 0.15 * sn + (o.down || 0); P.lean += 0.04 * sin(t * 2.4) - 0.04 * sn + (o.desk ? 0.06 : 0);
  const S = shoulderOf(P), H = o.desk ? [40, 52] : [30, 64]; reach(P, 'F', [S[0] + H[0], S[1] + H[1] - 4 * sn], 0.3); reach(P, 'B', [S[0] + H[0] - 10, S[1] + H[1] + 2 - 4 * sn], 0.3); P.hF = P.hB = 'palm';
  P.ex = sn > 0.3 ? 'pain' : (o.ex || 'worried'); P.mouth = 0.08; P.shutEye = 1; P.noBead = 1; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const desk = (ang, key = 'head', y) => { const m = ppm(ang, key); return [pt(ang, key)[0], (y ?? pt(ang, 'deskTop')[1]) - 0.4 * m, m]; };
  // ---- the face (the real.js head transform): FACE draws in head units at the anatomical eye 0; FPT gives a face point in plate px ----
  const yawOf = (yawF, u, P) => max(-1, min(1, (typeof yawF === 'function' ? yawF(u) : yawF) * (1 - 0.8 * (P.lookCam || 0))));
  const EYE = 1, idxOf = (yw) => yw < 0 ? 1 - EYE : EYE, eyeX = (yw) => { const y = abs(yw), c = 11 * y; return idxOf(yw) ? c + 10.5 * (1 - 0.25 * y) : c - 10.5 * (1 - 0.1 * y); };   // the swollen eye = anatomical eye 1, drawn index (real.js shutEye mapping)
  const hkOf = (p) => (CAST[p.who] || {}).hk || 0.86;
  const FACE = (p, act, o, t0, yawF, fn) => (g, tl, v, t) => { const u = t - t0, P = ACTIONS[act](u, o), H = X.jointAt(p, act, u, o, 'Hd'), yw = yawOf(yawF, u, P), hk = hkOf(p);
    g.save(); g.translate(H[0], H[1]); g.scale(p.f * p.sc, p.sc); g.translate(-2.5 * sin(P.lean), 2.5 * cos(P.lean)); g.rotate(P.lean + P.head); g.scale(hk, hk); if (yw < 0) g.scale(-1, 1);
    fn(g, eyeX(yw), -1.5, t, P, idxOf(yw) ? -1 : 1); g.restore(); };
  const FPT = (p, act, o, t0, yawF, dx, dy) => (t) => { const u = t - t0, P = ACTIONS[act](u, o), H = X.jointAt(p, act, u, o, 'Hd'), yw = yawOf(yawF, u, P), hk = hkOf(p), sg = yw < 0 ? -1 : 1, ha = P.lean + P.head;
    const a = sg * (eyeX(yw) + dx) * hk, b = (-1.5 + dy) * hk, x0 = -2.5 * sin(P.lean), y0 = 2.5 * cos(P.lean); return [H[0] + p.f * p.sc * (x0 + a * cos(ha) - b * sin(ha)), H[1] + p.sc * (y0 + a * sin(ha) + b * cos(ha))]; };
  const NOSE = (p, act, o, t0, yawF) => (t) => { const u = t - t0, P = ACTIONS[act](u, o), H = X.jointAt(p, act, u, o, 'Hd'), ha = P.lean + P.head, yw = yawOf(yawF, u, P), y = abs(yw), sg = yw < 0 ? -1 : 1, hk = hkOf(p);
    const lx = sg * (11 * y + 1 + y) * hk, ly = 10.5 * hk; return [H[0] + p.f * p.sc * (lx * cos(ha) - ly * sin(ha)), H[1] + p.sc * (lx * sin(ha) + ly * cos(ha))]; };
  const tissueAt = (p, act, o, t0, yawF, k = () => 1) => (g, tl, v, t) => { if (k(t) <= 0) return; const N = NOSE(p, act, o, t0, yawF)(t); B.tissue(g, N[0] + p.f * 0.12 * p.r, N[1] + 0.12 * p.r, p.r / 52, 0.3 * p.f); };
  const puffAt = (p, act, o, t0, yawF, k, open) => FACE(p, act, o, t0, yawF, (g, ex, ey, t, P, dir) => B.eyePuff(g, ex, ey, k(t), SKH, open(t), dir));
  const ramp = (a, b, v0 = 0, v1 = 1) => (t) => lerp(v0, v1, ss((t - a) / (b - a)));
  // ---- word times (exact cloud words) ----
  const c1 = w(1, 'and') - 0.05, c2 = w(1, 'why') - 0.05, c3 = w(2, 'a') - 0.05, c4 = w(2, 'smacks') - 0.05, c5 = w(3, 'It') - 0.05, c6 = w(3, 'but') - 0.05, c7 = w(4, 'A') - 0.05;
  const c8 = w(4, 'and') - 0.12, c9 = w(5, 'Air') - 0.05, c10 = w(5, 'his') - 0.05, c11 = w(6, 'puffs') - 0.05, c12 = w(7, 'When') - 0.05, c13 = w(7, 'like') - 0.05, c14 = w(8, 'The') - 0.05;
  const c15 = w(8, 'blowing') - 0.05, tGag = w(8, 'So') - 0.05;
  // ---------- V1 FRAME 0 (living_a, couch): he honks into a tissue, hard (already mid-blow) ----------
  const LA = 'living_a', T1 = -0.5, o1 = { honks: [0.55, 1.1], ex: 'focus' }, q1 = seated(LA, 'couchHip', 'hero', 'blow252', o1), p1 = q1.p, z1 = X.headZ(p1, 420), YW = 0.9;
  X.shot(LA, 0, c1, { label: '1 he blows his nose hard (frame 0)', cam: X.KC(0, [[0, p1.hx + 0.2 * p1.r, p1.hy + 80 / z1, z1 * 0.97], [c1, p1.hx + 0.2 * p1.r, p1.hy + 80 / (z1 * 1.05), z1 * 1.05]]),
    people: [{ ...X.who('me', p1, [[T1, 'blow252', q1.o]]), yaw: YW }], fore: [layer(LA, 'table')] });
  X.tops(0, c1, [tissueAt(p1, 'blow252', q1.o, T1, YW)]);
  X.key(0, c1, 'tissue', () => { const N = NOSE(p1, 'blow252', q1.o, T1, YW)(0.5); return [N[0] - 0.6 * p1.r, N[1] - 0.5 * p1.r, N[0] + 0.8 * p1.r, N[1] + 0.7 * p1.r]; });
  // ---------- V2 "and his eye swelled shut. Here's" (bath_m mirror): the eyelid droops, then puffs up and shuts on 'shut' ----------
  const BM = 'bath_m', tSh2 = w(1, 'shut'), o2 = { shutAt: tSh2 - c1, ex: 'worried' }, p2 = standOn(X, BM, 'mir', 'hero', 'stare252', o2, 1), z2 = X.headZ(p2, 440);
  X.whip(c1, { dx: 150 });
  X.shot(BM, c1, c2, { label: '2 his eye swells shut (bathroom mirror)', cam: X.KC(c1, [[c1, p2.hx, p2.hy + (960 - 860) / z2, z2 * 0.97], [c2, p2.hx, p2.hy + (960 - 860) / (z2 * 1.06), z2 * 1.06]]),
    people: [X.who('me', p2, [[c1, 'stare252', o2]])], fore: [layer(BM, 'vanity')] });
  X.tops(c1, c2, [puffAt(p2, 'stare252', o2, c1, 0.15, (t) => t < tSh2 ? ramp(w(1, 'eye'), tSh2, 0, 0.7)(t) : ramp(tSh2, tSh2 + 0.35, 0.6, 1)(t), (t) => t < tSh2)]);
  // ---------- V3 "why. At soccer practice," (field_a at dusk): he bounces on his toes, ready ----------
  const FD = 'field_a', o3 = {}, p3 = standOn(X, FD, 'field', 'hero', 'ready252', o3, 1), z3 = X.headZ(p3, 400);
  X.whip(c2, { dx: -150 });
  X.shot(FD, c2, c3, { label: '3 soccer practice (he bounces, ready)', cam: X.KC(c2, [[c2, p3.hx + 0.5 * p3.r, p3.hy + 1.3 * p3.r, z3 * 0.97], [c3, p3.hx + 0.4 * p3.r, p3.hy + 1.25 * p3.r, z3 * 1.04]]),
    people: [X.who('me', p3, [[c2, 'ready252', o3]])] });
  // ---------- V4 "a ball" (field_a insert, nobody): the ball rockets off the far grass straight at us ----------
  const gl = pt(FD, 'goal'), bx0 = gl[0] - 40, by0 = gl[1] + 420;
  const ballIns = (t) => { const k = cl((t - c3) / (c4 - c3)), e = k * k * k; return [lerp(bx0, bx0 + 260, e), lerp(by0, by0 + 360, e) - 120 * sin(PI * k * 0.8), lerp(18, 330, e)]; };
  X.shot(FD, c3, c4, { label: '4 insert: a ball rockets at him', cam: X.KC(c3, [[c3, bx0 + 60, by0 + 120, 0.95], [c4, bx0 + 120, by0 + 200, 1.02]]), people: [],
    fore: [(g, tl, v, t) => { const b = ballIns(t); B.speedLines(g, b[0], b[1], -0.55, -0.83, 1.6 * b[2], b[2], 1); B.flyBall(g, b[0], b[1], b[2], t * 14); }] });
  X.key(c3, c4, 'ball', () => { const b = ballIns(c3 + 0.3); return [b[0] - b[2], b[1] - b[2], b[0] + b[2], b[1] + b[2]]; });
  // ---------- V5 "smacks him in the eye." (field_a, hard cut): the ball hits his eye/cheek, squashes, bounces off down to the grass; the head snaps back ----------
  const tHit = w(2, 'smacks') + 0.05, o5 = { at: tHit - c4 }, p5 = standOn(X, FD, 'field', 'hero', 'hit252', o5, 1), z5 = X.headZ(p5, 420), CP = FPT(p5, 'hit252', o5, c4, 0.15, 2, 4), rB = 0.62 * p5.r, SB = 1;   // eye 1 is on the screen-right at yaw 0.15: the ball comes from the right (where he faces)
  const ballHit = (t) => { const C = CP(tHit); if (t <= tHit) { const kk = cl((t - c4) / (tHit - c4)); return [lerp(C[0] + SB * 900, C[0] + SB * 0.85 * rB, kk), lerp(C[1] - 160, C[1], kk), 1]; }
    if (t < tHit + 0.07) return [C[0] + SB * 0.7 * rB, C[1], 0.72]; const u = t - tHit - 0.07; return [C[0] + SB * (0.85 * rB + 2600 * u), C[1] - 700 * u + 6000 * u * u, 1]; };   // run-3 fix: a fast bounce that drops (run 2 hung by his head ~0.4 s)
  X.shot(FD, c4, c5, { label: '5 the ball smacks him in the eye', cam: X.KC(c4, [[c4, p5.hx + 0.6 * p5.r, p5.hy + 1.4 * p5.r, z5 * 0.98], [c5, p5.hx + 0.5 * p5.r, p5.hy + 1.4 * p5.r, z5 * 1.04]]),
    people: [{ ...X.who('me', p5, [[c4, 'hit252', o5]]), yaw: 0.15 }] });
  X.tops(c4, min(c5, tHit + 0.5), [(g, tl, v, t) => { const b = ballHit(t), dx = t < tHit ? -SB : 0.6 * SB, dy = t < tHit ? 0.15 : 0.2; if (t < tHit) B.speedLines(g, b[0], b[1], dx, dy, 2.2 * rB, rB, 1);
    B.flyBall(g, b[0], b[1], rB, t * 16, b[2]); const C = CP(tHit); B.burst(g, C[0], C[1], 0.9 * p5.r, (t - tHit) / 0.3); }]);
  X.shake(tHit, 16, 0.3);
  // ---------- V6 "It looks like a bruise," (kitchen_e, the fridge): a small bruise under the eye; he shrugs, grinning ----------
  const KE = 'kitchen_e', o6 = { at: w(3, 'bruise') - c5 - 0.2 }, p6 = X.place(KE, [0.45, 1.49, -1.55], 'hero', 'shrug252', o6, 0.3, -1), z6 = X.headZ(p6, 420);
  X.whip(c5, { dx: 150 });
  X.shot(KE, c5, c6, { label: '6 it looks like a bruise (he shrugs)', cam: X.KC(c5, [[c5, p6.hx - 0.6 * p6.r, p6.hy + 1.3 * p6.r, z6 * 0.97], [c6, p6.hx - 0.6 * p6.r, p6.hy + 1.35 * p6.r, z6 * 1.04]]),
    people: [{ ...X.who('me', p6, [[c5, 'shrug252', o6]], { clipBelow: p6.hy + 4.2 * p6.r }), yaw: 0.6 }] });
  X.tops(c5, c6, [FACE(p6, 'shrug252', o6, c5, 0.6, (g, ex, ey) => B.bruise(g, ex, ey, 1))]);
  // ---------- V7 [board] "but a thin bone behind it cracks." ----------
  X.whip(c6, { zoom: 0.16 });
  X.board(B.crackBoard, c6, c7, { label: '7 board: the thin bone under the eye cracks', bg: '#5A2E9A', o: { crackAt: w(3, 'cracks') - c6 }, cam: X.KC(c6, [[c6, 540, 960, 1.0], [c7, 540, 990, 1.07]], false) });
  // ---------- V8 "A week later, he gets a cold" (bed_teen_b): sick in bed, tissues by his head, sniffing ----------
  const BB = 'bed_teen_b', o8 = { sniffs: [0.4, 1.1] }, p8 = X.place(BB, 'lieHead', 'hero', 'sick252', o8, 0.25, 1), z8 = X.headZ(p8, 410);
  X.whip(c7, { dx: -150 });
  X.shot(BB, c7, c8, { label: '8 a week later: a cold (in bed, tissues)', cam: X.KC(c7, [[c7, p8.hx + 0.55 * p8.r, p8.hy + 1.25 * p8.r, z8 * 0.97], [c8, p8.hx + 0.5 * p8.r, p8.hy + 1.2 * p8.r, z8 * 1.04]]),
    people: [{ ...X.who('me', p8, [[c7, 'sick252', o8]], { clipBelow: p8.hy + 0.95 * p8.r }), front: true }],
    fore: [layer(BB, 'blanket'), (g) => { B.tissue(g, p8.hx - 1.45 * p8.r, p8.hy + 0.35 * p8.r, p8.r / 40, 0.4); B.tissue(g, p8.hx - 2.1 * p8.r, p8.hy + 0.5 * p8.r, p8.r / 46, -0.7); }] });
  // ---------- V9 ORBIT "and blows his nose hard." (living_orb, 56 deg): he honks into the tissue, the camera travels around him ----------
  const LO = 'living_orb', OR = X.orbit(LO, c8, c9, { yaw0: 0.6, yawK: 0.5 }), o9 = { honks: [w(4, 'blows') - c8 - 0.05, w(4, 'hard') - c8 - 0.05, w(4, 'hard') - c8 + 0.5], yawF: OR.yawAt, ex: 'focus' };
  const q9 = seated(LO, 'couchHip2', 'hero', 'blow252', o9), p9 = q9.p, z9 = X.headZ(p9, 400);
  X.whip(c8, { dx: 150 });
  X.shot(LO, c8, c9, { label: '9 orbit: he blows his nose hard', so: OR.so, cam: X.KC(c8, [[c8, p9.hx + 0.3 * p9.r, p9.hy + 1.6 * p9.r, z9 * 0.96], [c9, p9.hx + 0.4 * p9.r, p9.hy + 1.7 * p9.r, z9 * 1.02]]),
    people: [{ ...X.who('me', p9, [[c8, 'blow252', q9.o]], { clipBelow: p9.hy + 3.2 * p9.r }), yawAt: OR.yawAt }] });
  X.tops(c8, c9, [tissueAt(p9, 'blow252', q9.o, c8, OR.yawAt)]);
  // ---------- V10 [board] "Air shoots through the crack, into the space around" ----------
  X.whip(c9, { zoom: 0.16 });
  X.board(B.airBoard, c9, c10, { label: '10 board: air shoots through the crack around the eye', bg: '#5A2E9A', cam: X.KC(c9, [[c9, 540, 960, 1.0], [c10, 540, 990, 1.08]], false) });
  // ---------- V11 "his eye. In seconds, his eyelid" (living_a): he lowers the tissue, the upper lid starts to droop + puff ----------
  const o11 = { honks: [0.1], until: w(5, 'eye') - c10, ex: 'worried' }, q11 = seated(LA, 'couchHip', 'hero', 'blow252', o11), p11 = q11.p, z11 = X.headZ(p11, 430);
  X.whip(c10, { dx: -150 });
  X.shot(LA, c10, c11, { label: '11 in seconds his eyelid starts to puff', cam: X.KC(c10, [[c10, p11.hx + 0.1 * p11.r, p11.hy + 80 / z11, z11 * 0.97], [c11, p11.hx + 0.1 * p11.r, p11.hy + 80 / (z11 * 1.06), z11 * 1.06]]),
    people: [{ ...X.who('me', p11, [[c10, 'blow252', q11.o]]), yaw: 0.5 }], fore: [layer(LA, 'table')] });
  X.tops(c10, c11, [tissueAt(p11, 'blow252', q11.o, c10, 0.5, (t) => t < w(5, 'eye') + 0.1 ? 1 : 0), puffAt(p11, 'blow252', q11.o, c10, 0.5, ramp(w(6, 'seconds'), c11, 0, 0.55), () => true)]);
  // ---------- V12 "puffs up and swells shut." (bath_m mirror): the lid inflates and shuts on 'shut' ----------
  const tSh = w(6, 'shut'), o12 = { shutAt: tSh - c11, ex: 'scared' }, p12 = standOn(X, BM, 'mir', 'hero', 'stare252', o12, 1), z12 = X.headZ(p12, 450);
  X.whip(c11, { dx: 150 });
  X.shot(BM, c11, c12, { label: '12 it puffs up and swells shut (mirror)', cam: X.KC(c11, [[c11, p12.hx, p12.hy + (960 - 860) / z12, z12 * 0.97], [c12, p12.hx, p12.hy + (960 - 860) / (z12 * 1.07), z12 * 1.07]]),
    people: [X.who('me', p12, [[c11, 'stare252', o12]])], fore: [layer(BM, 'vanity')] });
  X.tops(c11, c12, [puffAt(p12, 'stare252', o12, c11, 0.15, (t) => t < tSh ? ramp(c11, tSh, 0.5, 0.85)(t) : ramp(tSh, tSh + 0.3, 0.7, 1)(t), (t) => t < tSh)]);
  // ---------- V13 "When he touches it, it crackles," (bed_teen_a, the bed edge): a fingertip to the cheek under the puff, crackle sparks ----------
  const BA = 'bed_teen_a', o13 = { at: w(7, 'touches') - c12 - 0.2 }, q13 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'touch252', o13), p13 = q13.p, z13 = X.headZ(p13, 430);
  X.whip(c12, { dx: -150 });
  X.shot(BA, c12, c13, { label: '13 he touches it: it crackles', cam: X.KC(c12, [[c12, p13.hx + 0.3 * p13.r, p13.hy + 0.85 * p13.r, z13 * 0.97], [c13, p13.hx + 0.3 * p13.r, p13.hy + 0.8 * p13.r, z13 * 1.05]]),
    people: [{ ...X.who('me', p13, [[c12, 'touch252', q13.o]], { clipBelow: p13.hy + 3.6 * p13.r }), yaw: 0.5 }], fore: [layer(BA, 'mid')] });
  const CK = FPT(p13, 'touch252', q13.o, c12, 0.5, 2, 12);
  X.tops(c12, c13, [puffAt(p13, 'touch252', q13.o, c12, 0.5, () => 1, () => false), (g, tl, v, t) => { const C = CK(t); B.crackle(g, C[0], C[1], 0.5 * p13.r, t, ss((t - w(7, 'crackles') + 0.05) / 0.15)); }]);
  // ---------- V14 [board] "like bubble wrap." ----------
  X.whip(c13, { zoom: 0.16 });
  const pops = [0.1, 0.38, 0.66, 0.94];
  X.board(B.wrapBoard, c13, c14, { label: '14 board: like bubble wrap (pops)', bg: '#E8603A', diagram: false, o: { pops }, cam: X.KC(c13, [[c13, 540, 960, 1.0], [c14, 540, 980, 1.07]], false) });
  // ---------- V15 "The doctor bans nose" (clinic_b): the doctor wags her finger, pulling the tissue box away ----------
  const CB = 'clinic_b', o15 = {}, q15 = seated(CB, 'docHip', 'doc', 'ban252', o15, -1), p15 = q15.p, z15 = X.headZ(p15, 400);
  X.whip(c14, { dx: 150 });
  X.shot(CB, c14, c15, { label: '15 the doctor bans nose blowing (finger wag, the box goes)', cam: X.KC(c14, [[c14, p15.hx + 0.5 * p15.r, p15.hy + 1.6 * p15.r, z15 * 0.97], [c15, p15.hx + 0.5 * p15.r, p15.hy + 1.6 * p15.r, z15 * 1.04]]),
    people: [X.who('doc', p15, [[c14, 'ban252', q15.o]])] });
  const boxAt = (t) => { const u = t - c14, C = X.jointAt(p15, 'ban252', u, q15.o, 'CB'); return [C[0], C[1] + 0.25 * p15.r]; };
  X.tops(c14, c15, [(g, tl, v, t) => { const b = boxAt(t); B.tissueBox(g, b[0], b[1], 1.3 * p15.r, 0.05 * sin(t * 4)); }]);
  X.key(c14, c15, 'box', () => { const b = boxAt(c14 + 0.6); return [b[0] - 0.7 * p15.r, b[1] - 1.3 * p15.r, b[0] + 0.7 * p15.r, b[1] + 0.05 * p15.r]; });
  // ---------- V16 "blowing for weeks." (clinic_a, hard cut): he sits on the exam table, eye swollen shut, sniffing, no tissues ----------
  const KA = 'clinic_a', o16 = { sniffs: [0.35], dangle: 1, ex: 'worried' }, q16 = seated(KA, 'patHip', 'hero', 'sniff252', o16), p16 = q16.p, z16 = X.headZ(p16, 380);
  X.shot(KA, c15, tGag, { label: '16 for weeks (no tissues, sniffing)', cam: X.KC(c15, [[c15, p16.hx - 0.6 * p16.r, p16.hy + 2.0 * p16.r, z16 * 0.98], [tGag, p16.hx - 0.6 * p16.r, p16.hy + 1.95 * p16.r, z16 * 1.05]]),
    people: [{ ...X.who('me', p16, [[c15, 'sniff252', q16.o]]), yaw: 0.5 }] });
  X.tops(c15, tGag, [puffAt(p16, 'sniff252', q16.o, c15, 0.5, () => 1, () => false)]);
  // ---------- V17 THE GAG, HARD CUT (music stops) "So he sniffs through every class, and nobody sits near him." (class_orb, 46 deg): empty desks all around ----------
  const CO = 'class_orb', OR2 = X.orbit(CO, tGag, END, { yaw0: 0, u: (x) => 0.92 * ss(x) }) /* run-3 fix: END on the 3/4 side (42 deg) where the empty desks beside him show; full 1: 46 deg read < 45 -> 50 deg */, sn = [w(8, 'sniffs') - tGag - 0.05, w(8, 'class') - tGag + 0.1, w(8, 'near') - tGag];
  const o17 = { sniffs: sn, desk: 1, ex: 'tired' }, p17 = X.place(CO, desk(CO), 'hero', 'sniff252', o17, 0.25, 1), z17 = X.headZ(p17, 360); sit(CO, { p: p17, act: 'sniff252', o: o17 });
  X.shot(CO, tGag, END, { label: '17 gag: he sniffs through class, nobody sits near him (orbit)', so: OR2.so, cam: X.KC(tGag, [[tGag, p17.hx, p17.hy + 1.5 * p17.r, z17 * 1.0], [END, p17.hx, p17.hy + 1.3 * p17.r, z17 * 0.84]]),
    people: [{ ...X.who('me', p17, [[tGag, 'sniff252', o17]], { clipBelow: 2012 }), yawAt: OR2.yawAt }] });
  X.tops(tGag, END, [puffAt(p17, 'sniff252', o17, tGag, OR2.yawAt, () => 1, () => false)]);
  // ---------- plates: seats ----------
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['blew', 'nose', 'eye', 'swelled', 'shut', "here's", 'soccer', 'ball', 'smacks', 'bruise', 'bone', 'cracks', 'week', 'cold', 'blows', 'hard', 'air', 'crack', 'seconds', 'eyelid', 'puffs', 'touches', 'crackles', 'bubble', 'wrap', 'doctor', 'bans', 'weeks', 'sniffs', 'nobody'], yAt: () => 1480 });
  X.sf(0.5, 'sneeze', -16); X.sf(c1 - 0.1, 'whoosh', -12); X.sf(tHit, 'thump', -6); X.sf(c5 - 0.1, 'whoosh', -12); X.sf(w(3, 'cracks') + 0.02, 'crack', -9);
  X.sf(w(4, 'blows'), 'sneeze', -16); X.sf(c9, 'wind', -14); X.sf(c11 - 0.1, 'whoosh', -12); X.sf(w(7, 'crackles'), 'sizzle', -16);
  pops.forEach((p) => X.sf(c13 + p, 'pop', -13)); X.sf(tGag, 'lowhit', -10);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c10, c11, 'room']] });
}
