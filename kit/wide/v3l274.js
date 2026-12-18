// kit/wide/v3l274.js (W4i 12-18): s274 "What If You Took a Super Hot Shower". From kit/lib/spec-skeleton.js (U1) + the proven patterns of v3l250 (bath_h shower head over the glass),
// v3l234 (lying on the floor: fall end pose), v3l268 (bath_s lid), v3l269 (bed_teen_a edge), v3l244 (dad at the bed_door), v3l261 (clinic_c two-shot), v3l266 (clinic_b doctor), v3l267 (kitchen2_b seat).
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s274-SHOTLIST.md. Real look: hero = guyC's face without stubble (s4 skin, black fade) in a lime tee;
// mom = girlC (s4 skin + black hair = family, bun, glasses, adult size); dad = guyD's build (s4 skin, black hair, moustache, glasses, sweater, adult); doctor = docB.
// Shower = shoulders up only: the head over the frosted band (bath_h glass layer; bath_s stall: clipped at the glass top). No pose repeats back to back.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, legTo } from './people.js';
import * as B from '../lib/boards274.js';
import { steamy } from '../lib/boards250.js';
import { sweatDrops } from '../lib/boards204.js';
import { fist } from '../lib/boards264.js';
const ANG = ['bath_h', 'living_w', 'bed_door', 'bed_teen_a', 'bath_s', 'living_b', 'clinic_w', 'clinic_b', 'kitchen2_b'];
const X = await S0('s274-hot-shower-passed-out', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = REAL_CAST.guyC;
CAST.hero = { ...HE, beard: undefined, kind: 'tee', top: '#7BC043', pants: '#2F3A5A' };   // never change skin for a gag (pale / flush = a tint)
CAST.mom = { ...REAL_CAST.girlC, skin: HE.skin, hairCol: HE.hairCol, hair: 'bun', glasses: '#5A3A2A', blush: 0, kind: 'sweater', top: '#E8508A', pants: '#3A3F5A', s: 0.95 };
CAST.dad = { ...REAL_CAST.guyD, skin: HE.skin, hair: 'short', hairCol: HE.hairCol, brow: undefined, beard: 'tash', glasses: '#2A2A30', age: 1, kind: 'sweater', top: '#A0522D', pants: '#3D4250', s: 1.05 };
CAST.doc = { ...REAL_CAST.docB };
const lowB = (P, dx = 14) => { const S = shoulderOf(P); reach(P, 'B', [S[0] + dx, S[1] + 56], 0.2); };
// shower274: in the stall (only the head shows), hot + dizzy: a slow sway, heavy blinks, eyes glaze
ACTIONS.shower274 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), sw = sin(t * 2.6); P.head += 0.08 * sw + 0.05; P.lean += 0.05 * sin(t * 1.9); P.rx += 2 * sw;
  P.ex = t < 0.35 ? 'happy' : (t % 0.9 < 0.16 ? 'asleep' : 'dizzy'); P.mouth = 0.25 + 0.1 * sin(t * 3); return P; };
// bliss274: in the stall, eyes shut, head tipped back into the hot water, a happy hum
ACTIONS.bliss274 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}); P.head = -0.16 + 0.05 * sin(t * 1.4); P.lean += 0.03 * sin(t * 1.1); P.ex = 'asleep'; P.mouth = 0.12 + 0.08 * max(0, sin(t * 6)); return P; };
// cold274: seated on the bed edge, both hands rubbing together at his chest, shivering
ACTIONS.cold274 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), rb = sin(t * 16); P.rx += 1.4 * sin(t * 47); P.head = 0.06 + 0.02 * sin(t * 41);
  reach(P, 'F', [S[0] + 30 + 3 * rb, S[1] + 30], 0.9); P.hF = 'open'; reach(P, 'B', [S[0] + 24 - 3 * rb, S[1] + 32], 0.9); P.hB = 'open'; P.ex = 'worried'; P.mouth = 0.25; return P; };
// woozy274: seated on the toilet lid, elbows down, hands hanging between the knees, head drooping, a slow sway
ACTIONS.woozy274 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), sw = sin(t * 2.2), k = ss(t / 0.8); P.lean += 0.22 * k + 0.04 * sw; P.head = 0.1 + 0.18 * k + 0.06 * sw;
  reach(P, 'F', [S[0] + 34, S[1] + 64], 1.4); P.hF = 'open'; reach(P, 'B', [S[0] + 28, S[1] + 66], 1.4); P.hB = 'open'; P.ex = t < 0.5 ? 'tired' : 'dizzy'; P.mouth = 0.3; return P; };
// stagger274: walking in unsteady, the front hand out for balance, a sway; at o.buck the knees start to go
ACTIONS.stagger274 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), sw = sin(t * 4.2), bk = ss((t - (o.buck ?? 9)) / 0.4); P.lean += 0.12 + 0.07 * sw + 0.08 * bk; P.rx += 4 * sw; P.head += 0.12 + 0.06 * sin(t * 3.1);
  reach(P, 'F', [S[0] + 46, S[1] + 22 + 4 * sw], 0.5); P.hF = 'open'; reach(P, 'B', [S[0] + 12, S[1] + 54], 0.2); P.ex = 'dizzy'; P.mouth = 0.4; return P; };
// armsDown: lying on his back, both arms along his body, the hands by the hip on the rug (never across the face)
const armsDown = (P) => { reach(P, 'F', [P.rx - 10, -9], 1.6); P.hF = 'open'; reach(P, 'B', [P.rx - 18, -6], 1.6); P.hB = 'open'; };
// out274: flat on the rug, out cold, knees up (the fall's end pose)
ACTIONS.out274 = (t, o = {}) => { const P = ACTIONS.fall(3 + 0.4 * max(0, t), {}); armsDown(P); legTo(P, 'F', [P.rx + 46, -1]); legTo(P, 'B', [P.rx + 58, -1]); P.head += 0.04 * sin(t * 1.7); P.ex = 'asleep'; P.mouth = 0.15; return P; };
// legsUp274 {f0, f1, at, wake}: on the rug; at o.at his feet go from the floor (knees up) up onto the couch seat (f1 = rig target), eyes open at o.wake
const liftK = (t, at) => ss((t - at) / 0.7);
ACTIONS.legsUp274 = (t, o = {}) => { const P = ACTIONS.fall(3 + 0.4 * max(0, t), {}), k = liftK(t, o.at ?? 0.2), F0 = [P.rx + 46, -1], F1 = o.f1 || [P.rx + 80, -60];
  armsDown(P); legTo(P, 'F', [lerp(F0[0], F1[0], k), lerp(F0[1], F1[1], k)]); legTo(P, 'B', [lerp(F0[0] + 12, F1[0] + 9, k), lerp(F0[1], F1[1] + 2, k)]);
  P.ex = t < (o.wake ?? 9) ? 'asleep' : (t < (o.wake ?? 9) + 0.35 ? 'tired' : 'curious'); P.mouth = 0.15; return P; };
// kneel274 {a0, a1, at}: mom on one knee on the rug, both hands on his ankles (rig targets a0 -> a1 with the same easing as his legs)
ACTIONS.kneel274 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), k = liftK(t, o.at ?? 0.2), A0 = o.a0 || [40, -30], A1 = o.a1 || [40, -60], A = [lerp(A0[0], A1[0], k), lerp(A0[1], A1[1], k)];
  P.rx = 0; P.ry = -56; P.lean = 0.3; legTo(P, 'F', [36, 0]); legTo(P, 'B', [-44, -2]);
  reach(P, 'F', [A[0] + 2, A[1] - 2], 1.2); P.hF = 'grip'; reach(P, 'B', [A[0] - 8, A[1] + 6], 1.2); P.hB = 'grip'; P.head = 0.22; P.ex = 'worried'; P.mouth = 0.2 + 0.15 * abs(sin(t * 7)); return P; };
// gasp274: mom behind the couch, both palms on her chest, leaning to look down over the couch back, shocked
ACTIONS.gasp274 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss(t / 0.3); P.lean += 0.12 * k; P.head = 0.2 * k + 0.03 * sin(t * 3);
  reach(P, 'F', [S[0] + 26, S[1] + 30], 0.9); P.hF = 'palm'; reach(P, 'B', [S[0] + 20, S[1] + 34], 0.9); P.hB = 'palm'; P.ex = 'shocked'; P.mouth = 0.55; return P; };
// dial274 {tgt, ex}: dad standing, the front hand on the thermostat dial (tgt = rig point), a small twist; the back hand low
ACTIONS.dial274 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), T = o.tgt || [60, -150], tw = o.crank ? 0.12 : 0.04; reach(P, 'F', [T[0] - 2 + 3 * sin(t * (o.crank ? 14 : 5)), T[1] + 3 * cos(t * (o.crank ? 14 : 5))], 0.2 + tw * sin(t * 9)); P.hF = 'grip';
  if (!o.bill) lowB(P); else { const S = shoulderOf(P); reach(P, 'B', [S[0] + 10, S[1] + 60], 1.3); P.hB = 'grip'; }
  P.head = 0.04 + 0.02 * sin(t * 2); P.ex = o.ex || 'happy'; P.mouth = o.mouth ?? 0.12; return P; };
// bill274 {at}: dad seated at the kitchen table, the bill held up in both hands at chest height; at o.at his jaw drops
ACTIONS.bill274 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), k = ss((t - (o.at ?? 1)) / 0.2), b = 2 * sin(t * 3);
  reach(P, 'F', [S[0] + 44, S[1] + 34 + b], 1.4); P.hF = 'grip'; reach(P, 'B', [S[0] + 10, S[1] + 36 + b], 1.4); P.hB = 'grip'; P.head = 0.12 - 0.12 * k; P.lean -= 0.05 * k; P.ex = k > 0.5 ? 'shocked' : 'curious'; P.mouth = 0.1 + 0.55 * k; return P; };
// pat274: on the exam table, both hands on the table edge at his sides, a sheepish little smile
ACTIONS.pat274 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P); reach(P, 'F', [S[0] + 14, S[1] + 70], 1.5); P.hF = 'open'; reach(P, 'B', [S[0] + 4, S[1] + 70], 1.5); P.hB = 'open';
  P.head = 0.1 + 0.03 * sin(t * 2); P.ex = t < 0.6 ? 'sad' : 'happy'; P.mouth = 0.08; return P; };
// doc274 {talk}: the doctor on her stool, an open palm out (explaining), the other hand on her knee; mouth talks
ACTIONS.doc274 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), k = ss(t / 0.35); reach(P, 'F', [S[0] + lerp(24, 42, k), S[1] + lerp(50, 26, k) + 3 * sin(t * 4)], 0.6); P.hF = 'palm';
  reach(P, 'B', [S[0] + 22, S[1] + 62], 1.3); P.hB = 'open'; P.head = 0.02 + 0.03 * sin(t * 2.5); P.ex = 'neutral'; P.mouth = 0.12 + 0.22 * abs(sin(t * 8)); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const camOn = (p, t0, t1, z, dx = 0, dy = 1.2, k0 = 0.97, k1 = 1.04) => X.KC(t0, [[t0, p.hx + dx * p.r, p.hy + dy * p.r, z * k0], [t1, p.hx + dx * p.r, p.hy + dy * p.r, z * k1]]);
  const rig = (p, S) => [(S[0] - p.x) / (p.sc * p.f), (S[1] - p.y) / p.sc];
  const J = (p, act, o, t0, name) => (t) => X.jointAt(p, act, t - t0, o, name);
  // ---- word times (exact cloud words; k = which repeat of a word in its line) ----
  const c1 = w(1, 'passed') - 0.05, c2 = w(2, 'his', 0) - 0.05, tLow = w(2, 'low'), c3 = w(2, 'his', 1) - 0.05, c4 = w(3, 'so') - 0.05, tCrank = w(3, 'cranks'), c5 = w(3, 'and') - 0.05;
  const c6 = w(4, 'the', 0) - 0.05, tOpens = w(4, 'opens'), c7 = w(4, 'and') - 0.05, tDrops = w(4, 'drops'), c8 = w(5, 'stumbles') - 0.04, c9 = w(5, 'and') - 0.06, tBlack = w(5, 'black');
  const c10 = w(6, 'his', 0) - 0.05, c11 = w(6, 'props') - 0.05, tProps = w(6, 'props'), tCouch = w(6, 'couch'), c12 = w(7, 'at') - 0.05, c13 = w(7, 'says') - 0.05;
  const tGag = w(8, 'then') - 0.05, tBill = w(8, 'bill'), c15 = w(8, 'and') - 0.05, tTurns = w(8, 'turns');
  // ---------- V1 FRAME 0 "This guy took a super hot shower and" (bath_h): only his head over the frosted glass, spray + thick steam, flushed + dizzy ----------
  const BH = 'bath_h', p1 = standOn(X, BH, 'sh', 'hero', 'shower274', {}, 1), z1 = X.headZ(p1, 420), sh1 = pt(BH, 'showerhead');
  X.shot(BH, 0, c1, { label: '1 super hot shower (head over the glass, steam, dizzy)', cam: camOn(p1, 0, c1, z1, 0, 0.9, 0.98, 1.06), people: [X.who('me', p1, [[-0.3, 'shower274', {}]])],
    fore: [(g, tl, v, t) => B.spray(g, sh1[0], sh1[1] + 20, p1.hy - 0.95 * p1.r, 2.4 * p1.r, t, 0.55), layer(BH, 'glass'), (g, tl, v, t) => { steamy(g, p1.hx - 2.2 * p1.r, p1.hy + 2.0 * p1.r, 1.7 * p1.r, t, 1); steamy(g, p1.hx + 2.2 * p1.r, p1.hy + 2.0 * p1.r, 1.7 * p1.r, t + 3, 1); B.steamWall(g, p1.hx - 3 * p1.r, p1.hx + 3 * p1.r, p1.hy + 1.2 * p1.r, 2.2 * p1.r, t, 0.9); }] });
  X.tops(0, c1, [(g, a, b, t) => { const h = X.jointAt(p1, 'shower274', t + 0.3, {}, 'Hd'); B.redFlush(g, h[0], h[1], p1.rh, 0.8); sweatDrops(g, h[0], h[1], p1.rh, t, 2, 0.8); }]);
  // ---------- V2 "passed out. Here's what happened." (living_w, flash-forward): flat on the rug in front of the couch, out cold ----------
  const LW = 'living_w', hp = X.proj(LW, [-0.2, 0, -0.2]), scL = 0.25 * hp[2] / 62, HIP = [hp[0], hp[1] - 12 * scL * 1.03, hp[2] * 1.03];
  const p2 = X.place(LW, HIP, 'hero', 'out274', {}, 0.25, 1, { by: 'hip' }), z2 = X.headZ(p2, 300), H2 = X.jointAt(p2, 'out274', 1, {}, 'Hd'), K2 = X.jointAt(p2, 'out274', 1, {}, 'KF');
  X.whip(c1, { dx: 150 });
  X.shot(LW, c1, c2, { label: '2 passed out on the living room rug (flash-forward)', cam: X.KC(c1, [[c1, (H2[0] + K2[0]) / 2, (H2[1] + K2[1]) / 2 + 0.3 * p2.r, z2 * 0.98], [c2, (H2[0] + K2[0]) / 2, (H2[1] + K2[1]) / 2 + 0.3 * p2.r, z2 * 1.05]]),
    people: [X.who('me', p2, [[c1 - 2, 'out274', {}]])] });
  // ---------- V3 "His dad keeps the heat so low," (bed_door): dad at the door turns the hall thermostat down to LOW, smug ----------
  const BD = 'bed_door', TH = [1360, 1120], THs = 100, dialAt = [TH[0], TH[1] + 0.27 * 1.25 * THs], pD0 = X.place(BD, [1150, 984, ppm(BD, 'dadHead')], 'dad', 'calmWatch', {}, 0.25, 1);
  const O3 = { tgt: rig(pD0, dialAt), ex: 'happy' }, p3 = X.place(BD, [1150, 984, ppm(BD, 'dadHead')], 'dad', 'dial274', O3, 0.25, 1), z3 = X.headZ(p3, 400), ftD = pt(BD, 'footTop')[1];
  const kLow = (t) => 0.5 * (1 - ss((t - tLow + 0.3) / 0.5)), cx3 = (p3.hx + TH[0]) / 2;
  X.whip(c2, { dx: -150 });
  X.shot(BD, c2, c3, { label: '3 his dad turns the heat down to LOW', so: { under: (g, tl, v, t) => B.thermostat(g, TH[0], TH[1], THs, kLow(t), t) },
    cam: X.KC(c2, [[c2, cx3, p3.hy + 1.0 * p3.r, z3 * 0.97], [c3, cx3, p3.hy + 0.95 * p3.r, z3 * 1.04]]), people: [{ ...X.who('dad', p3, [[c2, 'dial274', O3]], { clipBelow: ftD + 2 }), yaw: 0.4 }], fore: [layer(BD, 'foot')] });
  X.key(c2, c3, 'thermostat', () => [TH[0] - THs / 2, TH[1] - 0.63 * THs, TH[0] + THs / 2, TH[1] + 0.63 * THs]);
  // ---------- V4 "his room is freezing." (bed_teen_a): on the bed edge, rubbing his hands, shivering, breath clouds ----------
  const BA = 'bed_teen_a', q4 = { p: X.place(BA, 'head', 'hero', 'cold274', { seated: 1 }, 0.25, 1), act: 'cold274', o: { seated: 1 } }, p4 = q4.p, z4 = X.headZ(p4, 420); (SE[BA] = SE[BA] || []).push(clinicSeat(X, q4));
  X.whip(c3, { dx: 150 });
  X.shot(BA, c3, c4, { label: '4 his room is freezing (shivering, breath clouds)', cam: X.KC(c3, [[c3, p4.hx + 0.5 * p4.r, p4.hy + 1.4 * p4.r, z4 * 0.97], [c4, p4.hx + 0.5 * p4.r, p4.hy + 1.35 * p4.r, z4 * 1.05]]),
    people: [{ ...X.who('me', p4, [[c3, 'cold274', q4.o]]), yaw: 0.35 }], fore: [layer(BA, 'mid')] });
  X.tops(c3, c4, [(g, a, b, t) => { const h = X.jointAt(p4, 'cold274', t - c3, q4.o, 'Hd'); B.breath(g, h[0] + 0.35 * p4.r, h[1] + 0.45 * p4.r, p4.r, t, 1, 1); }]);
  // ---------- V5 [board] "So he cranks the shower all the way hot" (the shower lever: his hand cranks it from blue all the way to red) ----------
  X.whip(c4, { zoom: 0.16 });
  X.board(B.knobBoard, c4, c5, { label: '5 board: he cranks the shower all the way hot', bg: '#1E4FC0', diagram: false, o: { crank: tCrank - c4 + 0.05, skin: HE.skin }, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 930, 1.06]], false) });
  // ---------- V6 "and stays in forever." (bath_s, the stall side): head tipped back in the hot water, eyes shut, steam rolling over the glass ----------
  const BS = 'bath_s', p6 = standOn(X, BS, 'sh', 'hero', 'bliss274', {}, 1), z6 = X.headZ(p6, 380), gT = pt(BS, 'glassTop')[1], sh6 = pt(BS, 'showerhead'), d6 = 0.12 * p6.r; p6.y += d6; p6.hy += d6;
  X.whip(c5, { dx: -150 });
  X.shot(BS, c5, c6, { label: '6 he stays in forever (steam over the stall)', cam: camOn(p6, c5, c6, z6, 0.3, 1.0), people: [X.who('me', p6, [[c5 - 0.3, 'bliss274', {}]], { clipBelow: gT + 4 })],
    fore: [(g, tl, v, t) => { B.spray(g, sh6[0], sh6[1] + 20, p6.hy - 0.95 * p6.r, 2.2 * p6.r, t, 0.5); B.steamWall(g, p6.hx - 3.2 * p6.r, p6.hx - 1.3 * p6.r, gT + 0.4 * p6.r, 3.0 * p6.r, t, 1); B.steamWall(g, p6.hx + 1.3 * p6.r, p6.hx + 3.2 * p6.r, gT + 0.4 * p6.r, 3.0 * p6.r, t + 2, 1); steamy(g, p6.hx, p6.hy - 1.6 * p6.r, 1.4 * p6.r, t, 0.7); }] });
  X.tops(c5, c6, [(g, a, b, t) => { const h = X.jointAt(p6, 'bliss274', t - c5 + 0.3, {}, 'Hd'); B.redFlush(g, h[0], h[1], p6.rh, 1); }]);
  // ---------- V7 [board] "The heat opens up his blood vessels," (his skin cut-away: the little vessels swell wide, blood rushes in) ----------
  X.whip(c6, { zoom: 0.16 });
  X.board(B.veinBoard, c6, c7, { label: '7 board: the heat opens up his blood vessels', bg: '#FF8A5A', o: { open: tOpens - c6, drop: c7 - c6 - 0.45, skin: HE.skin }, cam: X.KC(c6, [[c6, 540, 960, 1.0], [c7, 540, 930, 1.06]], false) });
  // ---------- V8 "and his blood pressure drops." (bath_s, on the closed lid): dressed, slumped, head hanging, going pale, sweat ----------
  const q8 = seated(BS, 'loHip', 'hero', 'woozy274', {}, -1), p8 = q8.p, z8 = X.headZ(p8, 360);
  X.whip(c7, { dx: 150 });
  X.shot(BS, c7, c8, { label: '8 his blood pressure drops (slumped on the lid, pale)', cam: camOn(p8, c7, c8, z8, -0.3, 1.2), people: [{ ...X.who('me', p8, [[c7, 'woozy274', q8.o]]), yaw: 0.3 }] });
  X.tops(c7, c8, [(g, a, b, t) => { const h = X.jointAt(p8, 'woozy274', t - c7, q8.o, 'Hd'); B.pale(g, h[0], h[1], p8.rh, ss((t - tDrops + 0.4) / 0.5)); sweatDrops(g, h[0], h[1], p8.rh, t, 3, 0.9); }]);
  // ---------- V9 "He stumbles out to the living room," (living_w, by the lamp): staggering in, a hand out, knees about to go (framed knees-up: no feet) ----------
  const O9 = { buck: c9 - c8 - 0.35 }, p9 = standOn(X, LW, 'stand', 'hero', 'stagger274', O9, 1), z9 = X.headZ(p9, 500);
  X.whip(c8, { dx: -150 });
  X.shot(LW, c8, c9, { label: '9 he stumbles out to the living room', cam: X.KC(c8, [[c8, p9.hx + 0.6 * p9.r, p9.hy + 300 / z9 + 0.2 * p9.r, z9 * 0.97], [c9, p9.hx + 0.8 * p9.r, p9.hy + 300 / z9 + 0.3 * p9.r, z9 * 1.03]]),
    people: [X.who('me', p9, [[c8, 'stagger274', O9]])] });
  // ---------- V10 [board] "and everything goes black." (his eyes going down: the room tips over, dark blots close in) ----------
  X.whip(c9, { zoom: 0.16 });
  X.board(B.blackBoard, c9, c10, { label: '10 board: everything goes black (his view tips, blots close in)', bg: '#5A2AC8', diagram: false, o: { black: tBlack - c9 }, cam: X.KC(c9, [[c9, 540, 960, 1.0], [c10, 540, 960, 1.04]], false) });
  X.shake(tBlack + 0.05, 16, 0.3);
  // ---------- V11 "His mom finds him on the rug" (living_b, behind the couch): mom looks down over the couch back, hands on her chest, shocked ----------
  const LB = 'living_b', p11 = standOn(X, LB, 'behind', 'mom', 'gasp274', {}, 1), z11 = X.headZ(p11, 440);
  X.whip(c10, { dx: 150 });
  X.shot(LB, c10, c11, { label: '11 his mom finds him (looks down over the couch, shocked)', cam: camOn(p11, c10, c11, z11, 0.2, 0.45), people: [{ ...X.who('mom', p11, [[c10, 'gasp274', {}]]), yaw: 0.3 }], fore: [layer(LB, 'couch')] });
  // ---------- V12 "and props his legs up on the couch." (living_w two-shot): mom on one knee lifts his feet onto the couch seat; he blinks awake ----------
  const sp = X.proj(LW, [0.02, 0.25, -0.46]), O12a = { at: tProps - c11 + 0.05, wake: tCouch - c11 }, p12 = X.place(LW, HIP, 'hero', 'legsUp274', O12a, 0.25, 1, { by: 'hip' });
  const O12 = { ...O12a, f1: rig(p12, [sp[0], sp[1] - 4 * scL]) }, A0 = X.jointAt(p12, 'legsUp274', 0, O12, 'AF'), A1 = X.jointAt(p12, 'legsUp274', 3, O12, 'AF');
  const mf = X.proj(LW, [0.3, 0, -0.42]), scM = 0.25 * mf[2] / 62, MH = [mf[0], mf[1] - 56 * scM * 0.97, mf[2] * 0.97], pM = X.place(LW, MH, 'mom', 'kneel274', { at: O12.at }, 0.25, -1, { by: 'hip' });
  const OM = { at: O12.at, a0: rig(pM, A0), a1: rig(pM, A1) };
  const H12 = X.jointAt(p12, 'legsUp274', 0, O12, 'Hd'), x0 = H12[0] - 1.6 * p12.r, x1 = max(pM.hx + 1.8 * pM.r, mf[0] + 62 * scM), z12 = min(X.headZ(p12, 300), 1040 / (x1 - x0)), cy12 = (min(pM.hy, H12[1]) - 1.2 * pM.r + mf[1] + 0.2 * pM.r) / 2;
  X.whip(c11, { dx: -150 });
  X.shot(LW, c11, c12, { label: '12 mom props his legs up on the couch, he blinks awake', cam: X.KC(c11, [[c11, (x0 + x1) / 2, cy12, z12 * 0.98], [c12, (x0 + x1) / 2, cy12 - 6, z12 * 1.03]]),
    people: [{ ...X.who('mom', pM, [[c11, 'kneel274', OM]]), yaw: 0.5 }, X.who('me', p12, [[c11, 'legsUp274', O12]])] });
  // ---------- V13 "At the clinic, the doctor" (clinic_c two-shot): he sits on the exam table, sheepish; the doctor on her stool explains ----------
  const CC = 'clinic_w', q13p = seated(CC, 'patHip', 'hero', 'pat274', { dangle: 1 }, 1), q13d = seated(CC, 'docHip', 'doc', 'doc274', { dangle: 1 }, -1), pa = q13p.p, pd = q13d.p;
  const z13 = X.headZ(pa, 260), cx13 = (pa.hx - pa.r + pd.hx + pd.r) / 2, cy13 = (pa.hy + pd.hy) / 2 + 1.2 * pa.r;
  X.whip(c12, { dx: 150 });
  X.shot(CC, c12, c13, { label: '13 at the clinic (wide): on the exam table, the doctor', cam: X.KC(c12, [[c12, cx13, cy13, z13 * 0.98], [c13, cx13, cy13 - 10, z13 * 1.03]]),
    people: [X.who('doc', pd, [[c12, 'doc274', q13d.o]]), { ...X.who('me', pa, [[c12, 'pat274', q13p.o]]), yaw: 0.5 }] });
  // ---------- V14 "says the hot water made him faint." (clinic_b, the doctor medium on her stool): explaining, palm out ----------
  const KB = 'clinic_b', q14 = seated(KB, 'docHip', 'doc', 'doc274', { dangle: 1 }, -1), p14 = q14.p, z14 = X.headZ(p14, 420);
  X.whip(c13, { dx: -150 });
  X.shot(KB, c13, tGag, { label: '14 the doctor: the hot water made him faint', cam: camOn(p14, c13, tGag, z14, -0.3, 1.3), people: [{ ...X.who('doc', p14, [[c13 - 0.4, 'doc274', q14.o]]), yaw: -0.3 }] });
  // ---------- V15 THE GAG, HARD CUT (music stops) "Then his dad sees the clinic bill" (kitchen2_b): seated at the table, the long bill in both hands, jaw drops ----------
  const K2B = 'kitchen2_b', O15 = { at: tBill - tGag }, q15 = seated(K2B, 'seatHip', 'dad', 'bill274', O15, 1), p15 = q15.p, z15 = X.headZ(p15, 420);
  const billAt = (t) => { const F = X.jointAt(p15, 'bill274', t - tGag, q15.o, 'CF'), Bk = X.jointAt(p15, 'bill274', t - tGag, q15.o, 'CB'); return [F, Bk]; };
  X.shot(K2B, tGag, c15, { label: '15 gag: dad sees the clinic bill (jaw drops)', cam: X.KC(tGag, [[tGag, p15.hx + 0.4 * p15.r, p15.hy + 1.3 * p15.r, z15 * 0.98], [c15, p15.hx + 0.4 * p15.r, p15.hy + 1.25 * p15.r, z15 * 1.06]]),
    people: [{ ...X.who('dad', p15, [[tGag, 'bill274', q15.o]]), yaw: 0.35 }], fore: [layer(K2B, 'mid')] });
  X.tops(tGag, c15, [(g, a, b, t) => { const [F, Bk] = billAt(t), wd = 1.35 * abs(F[0] - Bk[0]) + 0.5 * p15.r; B.billPaper(g, (F[0] + Bk[0]) / 2, min(F[1], Bk[1]) - 0.05 * p15.r, wd, 0, t, ss((t - tGag) / 0.6)); fist(g, F[0], F[1], p15.r * 1.1, HE.skin); fist(g, Bk[0], Bk[1], p15.r * 1.1, HE.skin); }]);
  X.key(tGag, c15, 'bill', (t) => { const [F, Bk] = billAt(t ?? tGag), wd = 1.35 * abs(F[0] - Bk[0]) + 0.5 * p15.r, cx = (F[0] + Bk[0]) / 2, y0 = min(F[1], Bk[1]); return [cx - wd / 2, y0, cx + wd / 2, y0 + 1.32 * wd]; });
  // ---------- V16 "and turns the heat all the way up." (bed_door, the same thermostat): dad cranks it from LOW all the way to MAX, the bill crumpled in his other hand ----------
  const O16 = { tgt: rig(pD0, dialAt), ex: 'determined', crank: 1, bill: 1, mouth: 0.3 }, p16 = X.place(BD, [1150, 984, ppm(BD, 'dadHead')], 'dad', 'dial274', O16, 0.25, 1), z16 = X.headZ(p16, 420);
  const kUp = (t) => ss((t - tTurns + 0.1) / 0.7), cx16 = (p16.hx + TH[0]) / 2;
  X.whip(c15, { dx: 150 });
  X.shot(BD, c15, END, { label: '16 dad turns the heat all the way up (MAX)', so: { under: (g, tl, v, t) => B.thermostat(g, TH[0], TH[1], THs, kUp(t), t) },
    cam: X.KC(c15, [[c15, cx16, p16.hy + 1.0 * p16.r, z16 * 0.98], [END, cx16, p16.hy + 0.95 * p16.r, z16 * 1.07]]), people: [{ ...X.who('dad', p16, [[c15, 'dial274', O16]], { clipBelow: ftD + 2 }), yaw: 0.45 }], fore: [layer(BD, 'foot')] });
  X.tops(c15, END, [(g, a, b, t) => { const h = X.jointAt(p16, 'dial274', t - c15, O16, 'CB'); g.save(); g.translate(h[0], h[1] + 0.25 * p16.r); g.rotate(0.15); g.fillStyle = '#FFFEF6'; g.strokeStyle = INK; g.lineWidth = 0.04 * p16.r; g.beginPath(); g.roundRect(-0.22 * p16.r, 0, 0.44 * p16.r, 0.9 * p16.r, 0.06 * p16.r); g.fill(); g.stroke(); g.restore(); fist(g, h[0], h[1], p16.r * 1.1, HE.skin); }]);
  X.key(c15, END, 'thermostat', () => [TH[0] - THs / 2, TH[1] - 0.63 * THs, TH[0] + THs / 2, TH[1] + 0.63 * THs]);
  // ---------- plates: seats ----------
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done: <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['super', 'hot', 'shower', 'passed', 'out', 'dad', 'heat', 'low', 'freezing', 'cranks', 'forever', 'blood', 'vessels', 'pressure', 'drops', 'stumbles', 'black', 'mom', 'rug', 'legs', 'couch', 'clinic', 'doctor', 'faint', 'bill', 'all', 'way', 'up'], yAt: () => 1480 });
  X.sf(c2 - 0.1, 'whoosh', -12); X.sf(tLow, 'tick', -14); X.sf(tCrank + 0.05, 'sizzle', -16); X.sf(c8 - 0.1, 'whoosh', -12); X.sf(tBlack + 0.05, 'thump', -8);
  X.sf(c12 - 0.1, 'whoosh', -12); X.sf(tGag, 'lowhit', -9); X.sf(tTurns + 0.6, 'beep', -14);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[c2, c4, 'room'], [c10, c12, 'room'], [c12, tGag, 'ward']] });
}
