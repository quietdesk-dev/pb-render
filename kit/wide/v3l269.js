// kit/wide/v3l269.js (W4c 12-18): s269 "What If You Tripped Over Your Charger Cord". From kit/lib/spec-skeleton.js (U1) + the proven patterns of v3l264
// (clinic_c, car_p rider, kitchen_b seat), v3l262 (kitchen2_i island, class_orb orbit, class_a teacher), v3l257 (a fall on the floor).
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s269-SHOTLIST.md. Real look: hero = guyB's face (s1 skin, blond quiff) in a tomato tee; little brother =
// kidA's face with the hero's s1 skin + blond hair (family); teacher = girlE + glasses (adult woman, clearly not family); doctor = docA.
// The hurt arm is always his FRONT arm (F): the swelling, the peas, the cast; in class he writes with the back hand. No pose repeats back to back.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carRider, carSeat, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, headOf } from './people.js';
import * as B from '../lib/boards269.js';
import { forearm, fist } from '../lib/boards264.js';
const ANG = ['bed_teen_s', 'bed_teen_a', 'clinic_c', 'clinic_a', 'kitchen2_i', 'car_p', 'class_orb', 'class_a', 'kitchen_b'];
const X = await S0('s269-tripped-charger-cord', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HB = REAL_CAST.guyB;
CAST.hero = { ...HB, kind: 'tee', top: '#E8553A', inner: undefined, pants: '#2F4C82', shoe: '#F4F4EE', sole: '#C3C9D0' };   // never change skin for a gag
CAST.bro = { ...REAL_CAST.kidA, skin: HB.skin, hairCol: HB.hairCol, brow: HB.brow, eye: HB.eye, top: '#F7C626' };
CAST.teach = { ...REAL_CAST.girlE, glasses: '#2A2A30', kind: 'sweater', top: '#2E9E6A', pants: '#2A2E3A' };
CAST.doc = { ...REAL_CAST.docA };
const lowB = (P, dx = 14) => { const S = shoulderOf(P); reach(P, 'B', [S[0] + dx, S[1] + 56], 0.2); };
// trip269 {land}: the back foot is caught by the cord, he pitches forward, both palms + knees hit the floor at o.land (front ankle always ON the floor)
ACTIONS.trip269 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), L = o.land ?? 0.6, k = ss((t - (L - 0.55)) / 0.55), af = t > L ? 1 : 0, bo = af * max(0, sin(cl((t - L) / 0.25) * PI));
  const lF0 = lerp(0.35, 0.25, k), lF1 = lerp(0.3, -1.5, k); P.lF = [lF0, lF1, 0]; P.lB = [lerp(-0.35, 0.12, ss((k - 0.6) / 0.4)) - 0.5 * k * (1 - k) * 4 * 0.4, lerp(-0.55, -1.55, k) - 0.9 * k * (1 - k) * 4 * 0.5, 0];
  P.rx = 22 * k; P.ry = -(50 * cos(lF0) + 50 * cos(lF1)) + 3 * bo; P.lean = lerp(0.3, 1.3, k) - 0.04 * bo; P.head = lerp(-0.3, -1.0, k) + 0.04 * sin(t * 9) * af;
  const S = shoulderOf(P); reach(P, 'F', [lerp(S[0] + 48, S[0] + 22, k), lerp(S[1] + 26, -5, k)], lerp(0.9, 1.5, k)); P.hF = 'open';
  reach(P, 'B', [lerp(S[0] + 36, S[0] + 6, k), lerp(S[1] + 38, -5, k)], lerp(0.8, 1.5, k)); P.hB = 'open';
  P.ex = af ? 'pain' : 'shocked'; P.mouth = af ? 0.45 + 0.1 * sin(t * 7) : 0.55; if (af) P.floor = 1; return P; };
// scroll269: seated on the bed edge, the phone in both hands at chest height (below the chin), thumb taps, eyes down
ACTIONS.scroll269 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P); reach(P, 'F', [S[0] + 34, S[1] + 36 + 2 * sin(t * 6)], -0.5); P.hF = 'grip';
  reach(P, 'B', [S[0] + 26, S[1] + 44], -0.3); P.hB = 'grip'; P.head = 0.22 + 0.03 * sin(t * 1.7); P.ex = 'happy'; P.mouth = 0.1; return P; };
// jump269 {at}: seated on the bed edge, then springs up to standing (hip moves over his feet), arms fling out, shocked
ACTIONS.jump269 = (t, o = {}) => { const A = ACTIONS.calmWatch(t, { seated: 1 }), JA = { ...A }, k = ss((t - (o.at ?? 0.1)) / 0.3), Bst = ACTIONS.calmWatch(t, {});
  const fx = o.fx ?? 40, P = { ...Bst }; P.rx = lerp(A.rx, fx, k); P.ry = lerp(A.ry, Bst.ry, k); P.lean = lerp(A.lean, Bst.lean, k) + 0.18 * k * (1 - k) * 4; P.head = lerp(A.head, Bst.head, k) - 0.05 * k;
  P.lF = A.lF.map((v, i) => lerp(v, Bst.lF[i], k)); P.lB = A.lB.map((v, i) => lerp(v, Bst.lB[i], k)); P.seated = k < 0.5 ? 1 : 0; P.dangle = 0; void JA;
  const S = shoulderOf(P); reach(P, 'F', [S[0] + lerp(30, 46, k), S[1] + lerp(52, 10, k)], lerp(0.2, -0.6, k)); P.hF = 'open'; reach(P, 'B', [S[0] + lerp(14, 30, k), S[1] + lerp(56, 34, k)], lerp(0.2, 0.9, k)); P.hB = 'open';
  P.ex = 'shocked'; P.mouth = 0.55; return P; };
// castUp269: standing, the front forearm (in the cast) held up across his chest, a sorry little shrug
ACTIONS.castUp269 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), b = sin(t * 3), k = ss((t - 0.15) / 0.45); reach(P, 'F', [S[0] + lerp(22, 34, k), S[1] + lerp(56, 6, k) + 3 * b], lerp(0.3, -0.5, k)); P.hF = 'fist'; lowB(P);
  P.head = 0.06 + 0.03 * b + 0.07 * sin(t * 6) * ss((t - 0.8) / 0.3); P.lean += 0.03 * sin(t * 2.5); P.ex = 'sad'; P.mouth = 0.05; return P; };
// swell269 {at}: standing behind the island, the front hand up at shoulder height (palm toward him), the back hand cups under that wrist; worried stare at it
ACTIONS.swell269 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss((t - (o.at ?? 0.6)) / 0.5), up = ss((t - 0.5) / 0.4), tr = 4 * sin(t * 23) * up; reach(P, 'F', [S[0] + lerp(26, 44, up) + tr, S[1] + lerp(58, 14, up) + 2 * sin(t * 8)], lerp(0.3, -0.4, up)); P.hF = 'open';
  reach(P, 'B', [S[0] + lerp(16, 34, up), S[1] + lerp(56, 34, up)], 1.2); P.hB = 'palm'; P.head = 0.14 + 0.03 * sin(t * 2) + 0.08 * k * sin(t * 7); P.lean += 0.04 * k * sin(t * 3.5); P.ex = k > 0.5 ? 'scared' : 'worried'; P.mouth = 0.05 + 0.3 * k; return P; };
// peas269: seated in the car, the front arm low on his lap; the back hand presses the peas bag (drawn at CB) on that wrist; a wince
ACTIONS.peas269 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P); reach(P, 'F', [S[0] + 26, S[1] + 36], 1.4); P.hF = 'open';
  reach(P, 'B', [S[0] + 30, S[1] + 28 + 2 * sin(t * 5)], 1.5); P.hB = 'palm'; P.head = 0.1 + 0.03 * sin(t * 4); P.ex = 'pain'; P.mouth = 0.15; return P; };
// point269 {tgt}: the doctor, standing, the front hand points out at the lightbox (o.tgt in rig units), calm nod
ACTIONS.point269 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), T = o.tgt || [S[0] + 60, S[1]], k = ss(t / 0.35); reach(P, 'F', [lerp(S[0] + 30, T[0], k), lerp(S[1] + 50, T[1], k)], lerp(0.3, 1.6, k)); P.hF = 'point';
  lowB(P); P.head = -0.04 + 0.03 * sin(t * 3); P.ex = 'neutral'; P.mouth = 0.15 + 0.2 * abs(sin(t * 8)); return P; };
// write269: seated at the desk, the cast arm (front) lies on the desk, the back hand scrawls with the pencil (drawn at CB), tongue out
ACTIONS.write269 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P); P.lean += 0.08; P.head += 0.2 + 0.03 * sin(t * 5);
  reach(P, 'F', [S[0] + 30, S[1] + 60], 1.5); P.hF = 'fist'; reach(P, 'B', [S[0] + 58 + 7 * sin(t * 9), S[1] + 50 + 3 * sin(t * 14)], 1.4); P.hB = 'fist'; P.ex = 'worried'; P.mouth = 0.2; return P; };
// teach269: the teacher, standing, the front fist holds the page up out to her side (drawn at CF), a squint at it; back hand on her hip
ACTIONS.teach269 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), tp = max(0, sin(t * 6)); reach(P, 'F', [S[0] + 46, S[1] + 8 - 4 * tp], -0.3); P.hF = 'fist';
  reach(P, 'B', [S[0] - 6, S[1] + 50], 1.6); P.hB = 'fist'; P.head = 0.05 * sin(t * 2.2) - 0.02; P.ex = 'flat'; P.mouth = 0.05; return P; };
// scribble269: the little brother at the table, scribbling hard with the crayon (CF), the back hand flat on the page, a big proud grin
ACTIONS.scribble269 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P); reach(P, 'F', [S[0] + 36 + 10 * sin(t * 15), S[1] + 50 + 4 * cos(t * 15)], 1.2); P.hF = 'fist';
  reach(P, 'B', [S[0] + 22, S[1] + 56], 1.3); P.hB = 'palm'; P.head = 0.16 + 0.04 * sin(t * 15); P.ex = 'grin'; P.mouth = 0.45; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const jW = (p, act, o, t0, n = 'CF') => (t) => X.jointAt(p, act, t - t0, o, n);
  const shift = (p, dx, dy) => { p.x += dx; p.y += dy; p.hx += dx; p.hy += dy; p.chest = [p.chest[0] + dx, p.chest[1] + dy]; p.belly = [p.belly[0] + dx, p.belly[1] + dy]; return p; };
  // put a person's front ankle (at act time tt) on a floor point F = [px, py, ppm]
  const onFloor = (ang, F, who, act, o, f, tt) => { const p = X.place(ang, [F[0], F[1] - 0.9 * F[2] * 0.25 * 3, F[2]], who, act, o, 0.25, f), a = X.jointAt(p, act, tt, o, 'AF'); return shift(p, F[0] - a[0], F[1] - a[1] - 0.02 * p.r); };
  const castOn = (p, act, o, t0, kf = () => 1) => (g, a, b, t) => { const E = X.jointAt(p, act, t - t0, o, 'EF'), H = X.jointAt(p, act, t - t0, o, 'CF'); B.cast(g, E, H, p.r, kf(t)); };
  // ---- word times (exact cloud words) ----
  const c1 = w(1, 'and') - 0.05, c2 = w(2, 'His') - 0.05, c3 = w(2, 'with') - 0.05, c4 = w(3, 'Late') - 0.05, c5 = w(3, 'jumps') - 0.1, tJump = w(3, 'jumps'), c6 = w(3, 'foot') - 0.05, tSnag = w(3, 'snags');
  const c7 = w(4, 'He') - 0.05, tLand = w(4, 'lands'), c8 = w(4, 'and') - 0.05, tCrack = w(4, 'cracks'), c9 = w(5, 'At') - 0.05, tSwol = w(5, 'swollen'), c10 = w(5, 'he') - 0.05, tPour = w(5, 'pour');
  const c11 = w(6, 'In') - 0.05, c12 = w(6, 'frozen') - 0.05, c13 = w(7, 'An') - 0.05, tCr7 = w(7, 'crack'), c14 = w(7, 'and') - 0.05, c15 = L0(8), tGag = w(8, 'teacher') - 0.25, c17 = w(8, 'little') - 0.23;
  // ---------- V1 FRAME 0 "This guy tripped on his charger" (bed_teen_s, on the rug): the back foot hooked in the cord, pitching forward, the phone yanked off the bed; palms + knees hit the floor ----------
  const BS = 'bed_teen_s', TR1 = { land: 0.8 }, T1 = -0.4, F1 = [560, 2330, ppm(BS, 'feet')], p1 = onFloor(BS, F1, 'hero', 'trip269', TR1, 1, 1.0), z1 = X.headZ(p1, 330);
  const phS = [p1.hx + 2.6 * p1.r, F1[1] - 1.5 * p1.r], phE = [p1.hx + 3.3 * p1.r, F1[1] - 0.25 * p1.r], wallL = [F1[0] - 900, F1[1] - 60];
  const cord1 = (tt) => { const A = X.jointAt(p1, 'trip269', tt, TR1, 'AB'), k = cl((tt - 0.1) / 0.6), ph = [lerp(phS[0], phE[0], k), phS[1] - 0.8 * p1.r * sin(k * PI) + lerp(0, phE[1] - phS[1], k * k)]; return { A, ph, k }; };
  X.shot(BS, 0, c1, { label: '1 he trips on the charger cord (frame 0)', cam: X.KC(0, [[0, p1.hx + 0.8 * p1.r, p1.hy + 3.3 * p1.r, z1 * 0.97], [0.55, p1.hx + 1.6 * p1.r, p1.hy + 3.9 * p1.r, z1 * 1.0], [c1, p1.hx + 2.4 * p1.r, p1.hy + 3.5 * p1.r, z1 * 1.25]]),
    people: [{ ...X.who('me', p1, [[T1, 'trip269', TR1]]), yaw: 0.55 }] });
  X.tops(0, c1, [(g, a, b, t) => { const { A, ph, k } = cord1(t - T1); B.cord(g, [wallL, [lerp(wallL[0], A[0], 0.6), F1[1] - 10], [A[0] - 10, A[1] + 4], [A[0] + 4, A[1] - 8], [lerp(A[0], ph[0], 0.5), max(A[1], ph[1]) + 0.1 * p1.r], [ph[0] - 0.2 * p1.r, ph[1] + 0.25 * p1.r]], 0.07 * p1.r); B.phone(g, ph[0], ph[1], p1.r / 120, -0.4 - 4 * k, 1, t); }]);
  X.key(0, c1, 'phone', (t) => { const { ph } = cord1((t ?? 0) - T1), s = 0.6 * p1.r; return [ph[0] - s, ph[1] - s, ph[0] + s, ph[1] + s]; });
  X.shake(TR1.land + T1 + 0.02, 18, 0.3);
  // ---------- V2 "and broke his wrist. Here's why." (clinic_c flash-forward): standing, he holds up his arm in a lime cast, sorry face ----------
  const CC = 'clinic_c', p2 = shift(X.place(CC, [900, 1330, ppm(CC, 'docHead')], 'hero', 'castUp269', {}, 0.25, 1), 0, 0), z2 = X.headZ(p2, 420);
  X.whip(c1, { dx: 150 });
  X.shot(CC, c1, c2, { label: '2 broke his wrist: the cast (flash-forward)', cam: X.KC(c1, [[c1, p2.hx + 0.4 * p2.r, p2.hy + 1.4 * p2.r, z2 * 0.97], [c2, p2.hx + 0.4 * p2.r, p2.hy + 1.35 * p2.r, z2 * 1.05]]),
    people: [{ ...X.who('me', p2, [[c1, 'castUp269', {}]], { clipBelow: p2.hy + 4.2 * p2.r }), yaw: 0.4 }] });
  X.tops(c1, c2, [castOn(p2, 'castUp269', {}, c1)]);
  // ---------- V3 "His phone charges" (bed_teen_a): sitting on the bed edge, scrolling the phone, the white cord hangs from it to the floor ----------
  const BA = 'bed_teen_a', o3 = { seated: 1 }, p3 = X.place(BA, 'head', 'hero', 'scroll269', o3, 0.25, 1), q3 = { p: p3, act: 'scroll269', o: o3 }, z3 = X.headZ(p3, 420); (SE[BA] = SE[BA] || []).push(clinicSeat(X, q3));
  X.whip(c2, { dx: -150 });
  X.shot(BA, c2, c3, { label: '3 his phone charges (scrolling on the bed)', cam: X.KC(c2, [[c2, p3.hx + 0.5 * p3.r, p3.hy + 1.4 * p3.r, z3 * 0.97], [c3, p3.hx + 0.5 * p3.r, p3.hy + 1.35 * p3.r, z3 * 1.05]]),
    people: [{ ...X.who('me', p3, [[c2, 'scroll269', q3.o]]), yaw: 0.3 }], fore: [layer(BA, 'mid')] });
  X.tops(c2, c3, [(g, a, b, t) => { const h = X.jointAt(p3, 'scroll269', t - c2, q3.o, 'CF'), r = p3.r; B.cord(g, [[h[0], h[1] + 0.35 * r], [h[0] + 0.1 * r, h[1] + 1.6 * r], [h[0] - 0.3 * r, h[1] + 4 * r]], 0.07 * r); B.phone(g, h[0] - 0.02 * r, h[1] - 0.05 * r, r / 130, -0.25, 1, t); }]);
  X.key(c2, c3, 'phone', (t) => { const h = X.jointAt(p3, 'scroll269', (t ?? c2) - c2, q3.o, 'CF'), s = 0.5 * p3.r; return [h[0] - s, h[1] - s, h[0] + s, h[1] + s]; });
  // ---------- V4 "with the cord across the floor." (bed_teen_s, low insert on the rug, nobody): the cord snakes from the wall across the rug up to the bed ----------
  const cordPts = [[200, 2640], [520, 2560], [760, 2660], [1000, 2480], [1150, 2300], [1180, 2080]], cxI = 760, cyI = 2260, zI = 1.55;
  X.whip(c3, { dx: 150 });
  X.shot(BS, c3, c4, { label: '4 the cord across the floor (insert)', cam: X.KC(c3, [[c3, cxI - 40, cyI, zI * 0.97], [c4, cxI + 40, cyI + 10, zI * 1.05]]), people: [],
    fore: [(g, tl, v, t) => { B.cord(g, cordPts, 14); B.outlet(g, 150, 2600, 1.4); }] });
  X.key(c3, c4, 'cord', () => [560, 2420, 1000, 2660]);
  // ---------- V5 [board] "Late for school," the alarm clock rings and hops ----------
  X.whip(c4, { zoom: 0.16 });
  X.board(B.lateBoard, c4, c5, { label: '5 board: late for school (alarm)', bg: '#4A58C8', diagram: false, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 940, 1.06]], false) });
  // ---------- V6 "he jumps up," (bed_teen_s, short wide <= 1 s): from the bed edge he springs up to standing, arms out ----------
  const q6 = seated(BS, 'seat', 'hero', 'jump269', { at: tJump - c5 }, 1), p6 = q6.p, z6 = X.headZ(p6, 300);
  X.shot(BS, c5, c6, { label: '6 he jumps up off the bed', cam: X.KC(c5, [[c5, p6.hx + 0.6 * p6.r, p6.hy + 2.4 * p6.r, z6 * 0.98], [c6, p6.hx + 1.1 * p6.r, p6.hy + 1.5 * p6.r, z6 * 1.04]]),
    people: [{ ...X.who('me', p6, [[c5, 'jump269', q6.o]]), yaw: 0.35 }] });
  // ---------- V7 [board] "and his foot snags it." the toe hooks the cord, the phone jerks off the bed ----------
  X.whip(c6, { zoom: 0.16 });
  X.board(B.snagBoard, c6, c7, { label: '7 board: his foot snags the cord', bg: '#C8305A', diagram: false, o: { snag: tSnag - c6 }, cam: X.KC(c6, [[c6, 540, 960, 1.0], [c7, 540, 990, 1.07]], false) });
  // ---------- V8 "He lands on his hand," (bed_teen_a, low, facing the other way): palms + knees slam the rug on 'lands' ----------
  const TR8 = { land: tLand - c7 + 0.02 }, F8 = [980, pt(BA, 'floor')[1], ppm(BA, 'floor')], p8 = onFloor(BA, F8, 'hero', 'trip269', TR8, -1, TR8.land + 0.3), z8 = X.headZ(p8, 400);
  const Q8 = ['Hd', 'S', 'H', 'KF', 'AF', 'KB', 'AB', 'CF', 'CB'].map((n) => X.jointAt(p8, 'trip269', TR8.land + 0.3, TR8, n)), x08 = min(...Q8.map((q) => q[0])) - 1.1 * p8.r, x18 = max(...Q8.map((q) => q[0])) + 1.1 * p8.r, y08 = min(...Q8.map((q) => q[1])) - 1.1 * p8.r, y18 = max(...Q8.map((q) => q[1])) + 0.3 * p8.r, zf8 = min(z8, 1000 / (x18 - x08)), H8 = [(x08 + x18) / 2, (y08 + y18) / 2], C8 = H8;
  X.shake(tLand + 0.03, 22, 0.35);
  X.whip(c7, { dx: -150 });
  X.shot(BA, c7, c8, { label: '8 he lands on his hand', cam: X.KC(c7, [[c7, H8[0], H8[1] - 0.2 * p8.r, zf8 * 0.95], [c8, H8[0], H8[1] - 0.1 * p8.r, zf8 * 1.02]]),
    people: [{ ...X.who('me', p8, [[c7, 'trip269', TR8]]), yaw: 0.5 }] });
  X.tops(c7, c8, [(g, a, b, t) => { const k = ss((t - tLand) / 0.1) * (1 - ss((t - tLand - 0.45) / 0.3)); if (k > 0) { const h = X.jointAt(p8, 'trip269', t - c7, TR8, 'CF'); glow(g, h[0], h[1], 1.2 * p8.r, 'rgba(255,230,120,0.95)', 0.7 * k); } }]);
  // ---------- V9 [board] "and a bone in his wrist cracks." (the X-ray: the crack zips across the radius) ----------
  X.whip(c8, { zoom: 0.16 });
  X.board(B.xrayBoard, c8, c9, { label: '9 board: a bone in his wrist cracks', bg: '#2A3AA8', o: { crack: tCrack - c8 }, cam: X.KC(c8, [[c8, 540, 960, 1.0], [c9, 540, 1000, 1.07]], false) });
  // ---------- V10 "At breakfast, his wrist is so swollen," (kitchen2_i, standing behind the island): the front hand up, the wrist puffs up red ----------
  const KI = 'kitchen2_i', clipK = pt(KI, 'islandBack')[1] - 4, o10 = { at: tSwol - c9 }, q0 = X.place(KI, 'islandHead', 'hero', 'swell269', o10, 0.25, 1), p10 = X.place(KI, [q0.hx + 0.3 * q0.r, clipK - 3.1 * q0.r, ppm(KI, 'islandHead')], 'hero', 'swell269', o10, 0.25, 1), z10 = X.headZ(p10, 420);
  X.whip(c9, { dx: 150 });
  X.shot(KI, c9, c10, { label: '10 at breakfast his wrist is so swollen', cam: X.KC(c9, [[c9, p10.hx + 0.7 * p10.r, p10.hy + 1.2 * p10.r, z10 * 0.97], [c10, p10.hx + 0.7 * p10.r, p10.hy + 1.15 * p10.r, z10 * 1.05]]),
    people: [{ ...X.who('me', p10, [[c9, 'swell269', o10]], { clipBelow: clipK }), yaw: 0.45 }], fore: [layer(KI, 'island')] });
  X.tops(c9, c10, [(g, a, b, t) => { const W = X.jointAt(p10, 'swell269', t - c9, o10, 'WF'); B.puff(g, W[0], W[1], 0.3 * p10.r, 0.35 + 0.65 * ss((t - tSwol) / 0.5), t); }]);
  // ---------- V11 "he can't pour his cereal." (kitchen2_i insert on the island, nobody): the cereal box tips over on 'pour', cereal everywhere ----------
  const bw0 = pt(KI, 'bowlI'), sC = 0.13 * ppm(KI, 'bowlI') / 168, bw = [bw0[0] - 380, bw0[1]], cx11 = bw[0] + 230 * sC, cy11 = bw[1] - 110 * sC, z11 = 1080 / (780 * sC);
  X.whip(c10, { zoom: 0.14 });
  X.shot(KI, c10, c11, { label: '11 he cannot pour his cereal (insert)', cam: X.KC(c10, [[c10, cx11 - 60, cy11, z11 * 0.94], [c11, cx11 + 60, cy11 - 20, z11 * 1.1]]), people: [],
    fore: [(g, tl, v, t) => B.cerealSet(g, bw[0], bw[1] + 4, sC, cl((t - tPour + 0.15) / 0.6), t)] });
  X.shake(tPour + 0.45, 14, 0.3); X.key(c10, c11, 'cereal', () => [bw[0] - 100 * sC, bw[1] - 240 * sC, bw[0] + 520 * sC, bw[1] + 10 * sC]);
  // ---------- V12 "In the car, he holds a bag of" (car_p, passenger): the back hand presses the frozen peas on his front wrist, a wince ----------
  const CP = 'car_p', q12 = sit(CP, carRider(X, CP, 'hero', -1, 'peas269', {})), p12 = q12.p, z12 = X.headZ(p12, 420);
  X.whip(c11, { dx: -150 });
  X.shot(CP, c11, c12, { label: '12 in the car he holds the peas on it', cam: X.KC(c11, [[c11, p12.hx, p12.hy + 0.45 * p12.r, z12 * 0.97], [c12, p12.hx, p12.hy + 0.4 * p12.r, z12 * 1.05]]),
    people: [X.who('me', p12, [[c11 - 0.5, 'peas269', q12.o]])], fore: [layer(CP, 'dash')] });
  X.tops(c11, c12, [(g, a, b, t) => { const tt = t - c11 + 0.5, W = X.jointAt(p12, 'peas269', tt, q12.o, 'WF'), Cb = X.jointAt(p12, 'peas269', tt, q12.o, 'CB'); const Ef = X.jointAt(p12, 'peas269', tt, q12.o, 'EF'), Cf = X.jointAt(p12, 'peas269', tt, q12.o, 'CF'), r = p12.r; forearm(g, Ef, Cf, r, HB.skin); fist(g, Cf[0], Cf[1], r, HB.skin); B.puff(g, W[0], W[1], 0.28 * r, 0.6, t);
    B.peasBag(g, W[0], W[1] - 0.05 * r, r / 160, 0.15, t); fist(g, Cb[0], Cb[1] - 0.1 * r, r, HB.skin); B.coldPuffs(g, W[0], W[1] - 0.35 * r, r / 120, t); }]);
  // ---------- V13 [board] "frozen peas on it." (close: the bag lands on the red wrist, frost) ----------
  X.whip(c12, { zoom: 0.16 });
  X.board(B.peasBoard, c12, c13, { label: '13 board: frozen peas on his wrist', bg: '#E8553A', diagram: false, o: { skin: HB.skin, land: 0.12 }, cam: X.KC(c12, [[c12, 540, 960, 1.0], [c13, 540, 930, 1.06]], false) });
  // ---------- V14 "An X-ray shows the crack," (clinic_a): the doctor, standing, points at the wrist X-ray on a lightbox; a red ring draws round the crack ----------
  const CA = 'clinic_a', pD0 = X.place(CA, [1080, 1380, ppm(CA, 'docHead')], 'doc', 'point269', {}, 0.25, -1), LB = [pD0.hx - 2.9 * pD0.r, pD0.hy + 0.1 * pD0.r], LW = 2.0 * pD0.r, LH = 2.4 * pD0.r;
  const PT = { tgt: [(LB[0] + 0.55 * LW - pD0.x) / (pD0.sc * pD0.f), (LB[1] + 0.05 * LH - pD0.y) / pD0.sc] }, pD = X.place(CA, [1080, 1380, ppm(CA, 'docHead')], 'doc', 'point269', PT, 0.25, -1), zD = X.headZ(pD, 380);
  const box14 = (g, tl, v, t) => { g.save(); g.translate(LB[0] - LW / 2, LB[1] - LH / 2); g.scale(LW / 920, LH / 1300); g.translate(-80, -250); B.xrayBoard(g, max(0, 0.6 + t - tCr7), { crack: 0.6 }); g.restore(); };
  const cxD = (LB[0] - LW / 2 + pD.hx + 1.4 * pD.r) / 2, cyD = pD.hy + 0.9 * pD.r;
  X.whip(c13, { dx: 150 });
  X.shot(CA, c13, c14, { label: '14 an X-ray shows the crack (the doctor points)', so: { under: (g, tl, v, t) => { g.save(); g.beginPath(); g.rect(LB[0] - LW / 2, LB[1] - LH / 2, LW, LH); g.clip(); box14(g, tl, v, t); g.restore(); g.lineWidth = 0.08 * pD.r; g.strokeStyle = INK; g.strokeRect(LB[0] - LW / 2, LB[1] - LH / 2, LW, LH); } },
    cam: X.KC(c13, [[c13, cxD, cyD, min(zD, 1080 / (pD.hx + 1.6 * pD.r - LB[0] + LW / 2 + 60)) * 0.97], [c14, cxD, cyD - 6, min(zD, 1080 / (pD.hx + 1.6 * pD.r - LB[0] + LW / 2 + 60)) * 1.04]]),
    people: [{ ...X.who('doc', pD, [[c13, 'point269', PT]], { clipBelow: pD.hy + 4.0 * pD.r }), yaw: -0.4 }] });
  X.key(c13, c14, 'xray', () => [LB[0] - LW / 2, LB[1] - LH / 2, LB[0] + LW / 2, LB[1] + LH / 2]);
  // ---------- V15 [board] "and the doctor puts him in a cast." (a gloved hand wraps lime cast tape round his forearm) ----------
  X.whip(c14, { zoom: 0.16 });
  X.board(B.castBoard, c14, c15, { label: '15 board: the doctor puts him in a cast', bg: '#5A4AC8', diagram: false, o: { skin: HB.skin, dur: c15 - c14 - 0.1 }, cam: X.KC(c14, [[c14, 540, 960, 1.0], [c15, 540, 940, 1.06]], false) });
  // ---------- V16 ORBIT "He has to write with his other hand," (class_orb): the cast arm on the desk, he scrawls with the other hand; the camera goes round him ----------
  const CO = 'class_orb', desk = (ang) => { const m = ppm(ang, 'head'); return [pt(ang, 'head')[0], pt(ang, 'deskTop')[1] - 0.4 * m, m]; };
  const OR = X.orbit(CO, c15, tGag, { yaw0: 0.15, u: (x) => 0.9 * ss(x) }), o16 = { seated: 1 }, p16 = X.place(CO, desk(CO), 'hero', 'write269', o16, 0.25, 1), z16 = X.headZ(p16, 440); sit(CO, { p: p16, act: 'write269', o: o16 });
  X.whip(c15, { dx: 150 });
  X.shot(CO, c15, tGag, { label: '16 orbit: he writes with his other hand', so: OR.so, cam: X.KC(c15, [[c15, p16.hx + 0.2 * p16.r, p16.hy + 1.1 * p16.r, z16 * 0.98], [tGag, p16.hx + 0.2 * p16.r, p16.hy + 1.05 * p16.r, z16 * 1.03]]),
    people: [{ ...X.who('me', p16, [[c15, 'write269', o16]], { clipBelow: 2012 }), yawAt: OR.yawAt }] });
  X.tops(c15, tGag, [(g, a, b, t) => { const h = X.jointAt(p16, 'write269', t - c15, o16, 'CB'), r = p16.r; g.save(); g.translate(h[0] + 0.1 * r, h[1] + 0.25 * r); g.scale(1, 0.4); B.page(g, 0, 0, 1.5 * r, 0.05, t); g.restore(); }, castOn(p16, 'write269', o16, c15), (g, a, b, t) => { const h = X.jointAt(p16, 'write269', t - c15, o16, 'CB'), r = p16.r; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.1 * r; g.beginPath(); g.moveTo(h[0], h[1]); g.lineTo(h[0] + 0.12 * r, h[1] - 0.5 * r); g.stroke(); g.strokeStyle = '#F7C626'; g.lineWidth = 0.06 * r; g.stroke(); }]);
  // ---------- V17 THE GAG, HARD CUT (music stops) "and his teacher thinks" (class_a): the teacher holds his page up, giant wobbly kid letters, a flat squint ----------
  const CL = 'class_a', oT = {}, pT = X.place(CL, 'head', 'teach', 'teach269', oT, 0.25, -1), zT = X.headZ(pT, 400), hT = jW(pT, 'teach269', oT, tGag);
  const pg = (g, tl, v, t) => { const h = hT(t), r = pT.r; B.page(g, h[0] - 0.75 * r, h[1] - 0.55 * r, 1.25 * r, -0.08 + 0.03 * sin(t * 6), t); };
  X.shot(CL, tGag, c17, { label: '17 gag: the teacher holds up his wobbly homework', cam: X.KC(tGag, [[tGag, pT.hx - 0.9 * pT.r, pT.hy + 0.6 * pT.r, zT * 0.97], [c17, pT.hx - 0.9 * pT.r, pT.hy + 0.55 * pT.r, zT * 1.04]]),
    people: [{ ...X.who('teach', pT, [[tGag, 'teach269', oT]], { clipBelow: pt(CL, 'deskTop')[1] + 30 }), yaw: 0.5 }], fore: [layer(CL, 'mid')] });
  X.tops(tGag, c17, [pg]);
  X.key(tGag, c17, 'page', (t) => { const h = hT(t ?? tGag), r = pT.r; return [h[0] - 1.4 * r, h[1] - 1.4 * r, h[0] - 0.1 * r, h[1] + 0.3 * r]; });
  // ---------- V18 "his little brother did his homework." (kitchen_b, inside her thought cloud): the little brother scrawls on the homework with a fat crayon, grinning ----------
  const KB = 'kitchen_b', q18 = seated(KB, 'seatHip', 'bro', 'scribble269', {}, 1), p18 = q18.p, z18 = X.headZ(p18, 400), tbK = pt(KB, 'table')[1];
  const k18 = [[c17, p18.hx + 0.7 * p18.r, p18.hy + 1.0 * p18.r, z18 * 0.97], [END, p18.hx + 0.7 * p18.r, p18.hy + 0.95 * p18.r, z18 * 1.04]];
  const camAt = (t) => { const u = cl((t - k18[0][0]) / (k18[1][0] - k18[0][0])); return [lerp(k18[0][1], k18[1][1], u), lerp(k18[0][2], k18[1][2], u), lerp(k18[0][3], k18[1][3], u)]; };
  X.whip(c17, { dx: -120 });
  X.shot(KB, c17, END, { label: '18 gag: his little brother did his homework (her thought)', cam: X.KC(c17, k18),
    people: [X.who('bro', p18, [[c17, 'scribble269', q18.o]])], fore: [layer(KB, 'mid'), (g, tl, v, t) => { const h = X.jointAt(p18, 'scribble269', t - c17, q18.o, 'CF'), r = p18.r;
      g.save(); g.translate(h[0] + 0.1 * r, tbK + 0.05 * r); g.scale(1, 0.35); B.page(g, 0, 0, 1.6 * r, 0.1, t); g.restore(); B.crayon(g, h[0], h[1], r / 90, 0.5); }] });
  X.tops(c17, END, [(g, a, b, t) => { const [cx, cy, z] = camAt(t); g.save(); g.translate(cx - 540 / z, cy - 960 / z); g.scale(1 / z, 1 / z); B.thinkCloud(g, ss((t - c17) / 0.25), t); g.restore(); }]);
  // ---------- plates: seats ----------
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done: <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['tripped', 'charger', 'broke', 'wrist', 'phone', 'cord', 'floor', 'late', 'jumps', 'snags', 'lands', 'hand', 'bone', 'cracks', 'swollen', 'cereal', 'frozen', 'peas', 'x-ray', 'crack', 'cast', 'other', 'teacher', 'little', 'brother', 'homework'], yAt: () => 1480 });
  X.sf(0.55, 'thump', -8); X.sf(c1 - 0.1, 'whoosh', -12); X.sf(c4 + 0.05, 'ding', -14); X.sf(tSnag + 0.05, 'pop', -12); X.sf(tLand + 0.03, 'thump', -7);
  X.sf(tCrack + 0.02, 'lowhit', -12); X.sf(c9 - 0.1, 'whoosh', -12); X.sf(tPour + 0.1, 'pop', -14); X.sf(c13 - 0.1, 'whoosh', -12); X.sf(tGag, 'lowhit', -9);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c2, c3, 'room'], [c13, c14, 'ward']] });
}
