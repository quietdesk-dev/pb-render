// kit/wide/v3l268.js (W3n 12-18): s268 "What If You Cut Your Toenails Too Short". From spec-skeleton.js (U1) + the v3l254 (hop, limp, clinic dangle + toe FX),
// v3l238 (bed_teen_s seat), v3l259 (living_orb) and v3l251 (field_a) patterns. Shot list: Videos\Powerbound\shorts-v3\READY-1218\s268-SHOTLIST.md.
// Real look: hero = guyE look (s5 skin, black buzz, no beard), red-orange tee; barefoot at home (shoe = skin), yellow jersey + black cleats at practice,
// white sneakers at school. Doctor docB (seated on her stool, no lean). TOENAIL POSE = figure-4: seated, the front ankle up on the other knee (legTo),
// the back hand holds the ankle, the front hand works at the toe; the head stays upright over the collar (lean <= 0.25). Every prop tracks its hand joint (same t - t0).
import { S0, ss, cl, lerp, glow, pt, ppm, quad, layer, regPlate, clinicSeat, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST, SKIN } from '../lib/real.js';
import { reach, shoulderOf, legTo } from './people.js';
import * as B from '../lib/boards268.js';
const ANG = ['bath_s', 'clinic_a_b', 'bed_teen_s', 'field_a', 'bed_teen_s_dark', 'bed_door', 'class_b', 'clinic_c_b', 'living_orb', 'living_v_day'];
const X = await S0('s268-cut-toenails-short', ANG);
const { sin, cos, max, min, PI, abs, atan2, hypot } = Math;
CAST.hero = { ...REAL_CAST.guyE, beard: null, kind: 'tee', top: '#FF5A36', pants: '#2A2E5A', shoe: SKIN.s5, sole: '#6E432B' };   // barefoot; never change skin for a gag
CAST.heroF = { ...CAST.hero, top: '#FFD21E', pants: '#1A1A22', shoe: '#1E1E26', sole: '#F4F4F4' };   // practice: yellow jersey, black cleats
CAST.heroS = { ...CAST.hero, shoe: '#F4F4F4', sole: '#C8C8D0' };                                      // school: white sneakers
CAST.heroK = { ...CAST.hero, shoe: '#F4F4F4', sole: '#D8D8E0' };                                      // home: white socks
CAST.doc = { ...REAL_CAST.docB };
// ---- acts (arms from the shoulder; nothing over the face) ----
// foot4: the figure-4 base: seated, the front ankle up on the other knee; returns P with P._toe (rig units)
const foot4 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }); P.lean += (o.lean ?? 0.2) + 0.015 * sin(t * 2.3); const F = [P.rx + 38, P.ry - 8 + 1.5 * sin(t * 3.1)]; legTo(P, 'F', F); P._F = F; P._toe = [F[0] + 10, F[1] - 2]; P.lookUp = -(o.down ?? 0.55); return P; };
// clip268 {snaps, winceAt}: clipping the big toenail: the front fist at the toe squeezes on each snap, the back hand holds the ankle; a wince at winceAt
ACTIONS.clip268 = (t, o = {}) => { const P = foot4(t, o), T = P._toe, sq = (o.snaps || []).reduce((a, s) => max(a, 1 - min(1, abs(t - s) / 0.12)), 0), wk = o.winceAt != null ? ss((t - o.winceAt) / 0.12) * (1 - ss((t - o.winceAt - 0.7) / 0.3)) : 0;
  reach(P, 'F', [T[0] + 3, T[1] - 7 + 2 * sq], -0.4); P.hF = 'fist'; reach(P, 'B', [P._F[0] - 6, P._F[1] - 5], 0.7); P.hB = 'fist';
  P.ex = wk > 0.3 ? 'pain' : 'focus'; P.mouth = wk > 0.3 ? 0.4 : 0.06 + 0.06 * sq; P.mouthO = wk > 0.3 ? 1 : 0; P.head = 0.12 + 0.03 * sin(t * 2) - 0.1 * wk; P._sq = sq; return P; };
// tug268: both fists pull the tight cleat's heel back toward him in jerks, a strain face, a shake
ACTIONS.tug268 = (t, o = {}) => { const P = foot4(t, { lean: 0.24 }), F = P._F, j = max(0, sin(t * 9)), sh = 1.2 * sin(t * 31);
  reach(P, 'F', [F[0] + 2 + sh, F[1] - 9 + 3 * j], -0.6); P.hF = 'fist'; reach(P, 'B', [F[0] - 9 - 4 * j, F[1] - 6], 0.6); P.hB = 'fist';
  P.ex = 'pain'; P.mouth = 0.3; P.mouthO = 0; P.head = 0.1 + 0.03 * sin(t * 9); P.lean += 0.03 * j; return P; };
// peel268: the front fist pulls the sock off the toe end, the back hand on the ankle; worried, looking at the toe
ACTIONS.peel268 = (t, o = {}) => { const P = foot4(t, o), T = P._toe, k = ss(t / 0.6); reach(P, 'F', [T[0] + 6 + 8 * k, T[1] - 6 - 2 * k], -0.2); P.hF = 'fist'; reach(P, 'B', [P._F[0] - 6, P._F[1] - 5], 0.7); P.hB = 'fist';
  P.ex = 'worried'; P.mouth = 0.12; P.head = 0.12 + 0.03 * sin(t * 2.4); return P; };
// stare268 {ex}: both hands hold the foot up, leaning back a little, staring at the toe (shocked, then pain)
ACTIONS.stare268 = (t, o = {}) => { const P = foot4(t, { lean: 0.12, down: 0.45 }), F = P._F; reach(P, 'F', [F[0] + 6, F[1] - 7], -0.3); P.hF = 'open'; reach(P, 'B', [F[0] - 6, F[1] - 4], 0.6); P.hB = 'open';
  P.ex = t < 0.5 ? 'shocked' : 'pain'; P.mouth = 0.45 + 0.08 * sin(t * 8); P.mouthO = 1; P.head = 0.08 + 0.04 * sin(t * 6); return P; };
// hop268: standing on one leg, the front foot pulled up to hip height, both hands hold it, small hops, pain face (v3l254 hop254)
ACTIONS.hop268 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), b = abs(sin(t * PI * 2.4)); P.ry -= 6 * b; P.lean += 0.5 + 0.04 * sin(t * 4.8);
  const F = [P.rx + 30, P.ry + 4 + 3 * sin(t * 4.8)]; legTo(P, 'F', F); reach(P, 'F', [F[0] + 10, F[1] - 6], 1.0); P.hF = 'fist'; reach(P, 'B', [F[0] - 4, F[1] - 2], 1.0); P.hB = 'fist';
  P.ex = 'pain'; P.mouth = 0.6 + 0.15 * sin(t * 9); P.mouthO = 1; P.head = -0.22 + 0.05 * sin(t * 4.8); return P; };
// limp268: walking with a limp (a dip + a wince every other step)
ACTIONS.limp268 = (t, o = {}) => { const P = ACTIONS.walk(t, { rate: 0.75, ex: 'pain' }); P.dx *= 0.3; P.head = -0.1 + 0.08 * max(0, sin(t * 4.6)); P.lean += 0.06 * max(0, sin(t * 4.6)); P.ex = 'pain'; P.mouth = 0.2 + 0.25 * max(0, sin(t * 4.6)); return P; };
// sit268 {ex, down}: on the exam table, legs dangling, hands on the knees, looking down at the toe
ACTIONS.sit268 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1, swing: o.swing ?? 0.03 }), S = shoulderOf(P); reach(P, 'F', [S[0] + 34, S[1] + 62], 0.3); P.hF = 'open'; reach(P, 'B', [S[0] + 28, S[1] + 64], 0.3); P.hB = 'open';
  P.lookUp = -(o.down ?? 0.5); P.lean += 0.06 + 0.02 * sin(t * 3); P.head = 0.1 + 0.04 * sin(t * 5); P.ex = o.ex || 'scared'; P.mouth = o.m ?? 0.3; P.mouthO = o.ex === 'shocked' ? 1 : 0; return P; };
// numb268 {tgt, at}: the doctor on her stool: the front hand brings the small syringe to the toe (tgt, rig units) by `at`, the back hand on her knee
ACTIONS.numb268 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1, swing: 0 }), S = shoulderOf(P), k = ss((t + 0.3) / 0.5), d = [o.tgt[0] - S[0], o.tgt[1] - S[1]], L = hypot(d[0], d[1]) || 1, Ld = min(64, L);
  reach(P, 'F', [S[0] + lerp(30, d[0] / L * Ld, k), S[1] + lerp(50, d[1] / L * Ld, k) + 1.5 * sin(t * 5)], lerp(0.5, atan2(d[1], d[0]), k)); P.hF = 'fist'; reach(P, 'B', [S[0] + 26, S[1] + 62], 0.3); P.hB = 'open';
  P.lookUp = -0.35; P.lean += 0.05; P.head = 0.08; P.ex = 'focus'; P.mouth = 0.05; return P; };
// scared268: on the couch he holds the clipper out at arm's length (front fist forward at chest height), trembling; the back palm up by his chest; leaning back
ACTIONS.scared268 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), tr = 1.4 * sin(t * 37);
  reach(P, 'F', [S[0] + 60, S[1] + 22 + tr], -0.2); P.hF = 'fist'; reach(P, 'B', [S[0] + 30, S[1] + 26 - tr], -1.2); P.hB = 'palm';
  P.lean -= 0.1; P.head = -0.06 + 0.02 * sin(t * 30); P.ex = 'scared'; P.mouth = 0.3; P.mouthO = 1; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const toRig = (p, s) => [(s[0] - p.x) / (p.sc * p.f), (s[1] - p.y) / p.sc];
  const jW = (p, act, o, t0, n = 'CF') => (t) => X.jointAt(p, act, t - t0, o, n);
  // the toe end of a figure-4 foot (the ankle + a step forward along the facing) and of a hanging foot (dangle)
  const toe4 = (p, act, o, t0) => (t) => { const A = X.jointAt(p, act, t - t0, o, 'AF'); return [A[0] + 0.4 * p.r * p.f, A[1] - 0.05 * p.r]; };
  const toeD = (p, act, o, t0) => (t) => { const A = X.jointAt(p, act, t - t0, o, 'AF'); return [A[0] + 0.42 * p.r * p.f, A[1] + 0.12 * p.r]; };
  // ---- word times (exact cloud words) ----
  const c1 = w(1, 'and') - 0.05, c2 = w(2, 'He') - 0.05, c3 = w(2, 'rounding') - 0.05, c4 = w(3, 'Then') - 0.05, c5 = w(4, 'The') - 0.05, c6 = w(4, 'of') - 0.05, c7 = w(4, 'skin') + 0.36;
  const c8 = w(5, 'and') - 0.1, c9 = w(6, 'A') - 0.05, c10 = w(6, 'swollen') - 0.05, c11 = w(7, 'He') - 0.05, c12 = w(7, 'every') - 0.05, c13 = w(8, 'The') - 0.05, c14 = w(8, 'cuts') - 0.05;
  const c15 = w(9, 'Now') - 0.4, tGag = w(9, 'toes') - 0.05;
  // ---------- V1 FRAME 0 (bath_s): on the closed toilet lid, foot up on his knee, he clips the big toenail; snips on 'cut' + 'short', a wince on 'short' ----------
  const BS = 'bath_s', o1 = { snaps: [0.1, w(1, 'cut'), w(1, 'short')], winceAt: w(1, 'short') + 0.05 }, q1 = seated(BS, 'loHip', 'hero', 'clip268', o1, -1), p1 = q1.p, z1 = X.headZ(p1, 380), T1 = toe4(p1, 'clip268', o1, 0), hF1 = jW(p1, 'clip268', o1, 0);
  const T10 = T1(0), cx1 = (p1.hx + T10[0]) / 2, cy1 = (p1.hy + T10[1]) / 2 + 0.3 * p1.r;
  const clipAt = (p, act, o, t0, T) => (g, tl, v, t) => { const h = X.jointAt(p, act, t - t0, o, 'CF'), P = ACTIONS[act](t - t0, o), tt = T(t), a = atan2(tt[1] - h[1], tt[0] - h[0]);
    B.nailTip(g, tt, p.r, p.f > 0 ? 0 : PI, 0, 0.2); B.clipper(g, h[0], h[1], p.r / 520, a + PI, 0.6 * (1 - (P._sq || 0))); };
  X.shot(BS, 0, c1, { label: '1 he clips his toenails way too short (frame 0)', cam: X.KC(0, [[0, cx1, cy1, z1 * 0.97], [c1, cx1, cy1 - 10, z1 * 1.05]]),
    people: [{ ...X.who('me', p1, [[0, 'clip268', o1]]), yaw: 0.35 }], fore: [clipAt(p1, 'clip268', o1, 0, T1)] });
  X.key(0, c1, 'foot', () => { const t = T1(0.5); return [t[0] - 0.6 * p1.r, t[1] - 0.4 * p1.r, t[0] + 0.6 * p1.r, t[1] + 0.4 * p1.r]; });
  // ---------- V2 "and needed surgery. Here's why." flash-forward (clinic_a_b): on the exam table, a big bandage on the big toe, scared (no SFX on Here's) ----------
  const CA = 'clinic_a_b', o2 = { ex: 'scared', down: 0.45 }, q2 = seated(CA, 'patHip', 'hero', 'sit268', { ...o2, dangle: 1 }, 1), p2 = q2.p, z2 = X.headZ(p2, 330), t2 = toeD(p2, 'sit268', q2.o, c1);
  X.whip(c1, { dx: 150 });
  X.shot(CA, c1, c2, { label: '2 needed surgery: the bandaged toe (flash-forward)', cam: X.KC(c1, [[c1, p2.hx + 0.6 * p2.r, p2.hy + 3.2 * p2.r, z2 * 0.96], [c2, p2.hx + 0.6 * p2.r, p2.hy + 3.1 * p2.r, z2 * 1.05]]),
    people: [X.who('me', p2, [[c1, 'sit268', q2.o]])], fore: [(g, tl, v, t) => B.bandage(g, t2(t), 1.15 * p2.r, p2.f > 0 ? 0 : PI)] });
  // ---------- V3 "He clips them super short," (bath_s detail insert): foot + clipper big, snip snip ----------
  const o3 = { snaps: [w(2, 'clips'), w(2, 'super'), w(2, 'short')], down: 0.6 }, T3 = toe4(p1, 'clip268', o3, c2), T30 = T3(c2 + 0.3), z3 = X.headZ(p1, 470), cx3 = (p1.hx + T30[0]) / 2, cy3 = (p1.hy + T30[1]) / 2 + 0.2 * p1.r;
  X.whip(c2, { dx: -150 });
  X.shot(BS, c2, c3, { label: '3 insert: snip, snip, super short', cam: X.KC(c2, [[c2, cx3, cy3, z3 * 0.97], [c3, cx3, cy3, z3 * 1.04]]),
    people: [{ ...X.who('me', p1, [[c2, 'clip268', o3]]), yaw: 0.35 }], fore: [clipAt(p1, 'clip268', o3, c2, T3)] });
  // ---------- V4 [board] "rounding off the corners." (bath tiles: the clipper curves round both corners) ----------
  X.whip(c3, { zoom: 0.16 });
  X.board(B.clipBoard, c3, c4, { label: '4 board: rounding off the corners', bg: '#1C2E8A', o: { snaps: [-0.6, -0.3], cornerAt: w(2, 'off') - c3 - 0.1 }, cam: X.KC(c3, [[c3, 540, 960, 1.0], [c4, 540, 990, 1.07]], false) });
  // ---------- V5 "Then he squeezes into tight soccer cleats." (bed_teen_s): on the bed edge, foot up, he tugs a tight black cleat on ----------
  const TS = 'bed_teen_s', o5 = {}, q5 = sit(TS, { p: X.place(TS, 'seat', 'heroF', 'tug268', { seated: 1 }, 0.25, 1, { by: 'hip' }), act: 'tug268', o: o5 }), p5 = q5.p, z5 = X.headZ(p5, 400), A5 = X.jointAt(p5, 'tug268', 0.3, o5, 'AF');
  X.whip(c4, { dx: 150 });
  X.shot(TS, c4, c5, { label: '5 he squeezes into tight soccer cleats', cam: X.KC(c4, [[c4, (p5.hx + A5[0]) / 2, (p5.hy + A5[1]) / 2 + 0.4 * p5.r, z5 * 0.97], [c5, (p5.hx + A5[0]) / 2, (p5.hy + A5[1]) / 2 + 0.4 * p5.r, z5 * 1.05]]),
    people: [{ ...X.who('me', p5, [[c4, 'tug268', o5]]), yaw: 0.3 }] });
  // ---------- V6 "The cleats push the corner" (field_a insert by the ball): the black cleat; the toe box squeezes on 'push' ----------
  const FD = 'field_a', BL = pt(FD, 'ball'), L6 = 150, z6 = 2.3, tPush = w(4, 'push'), cx6 = BL[0] - 0.9 * L6, cy6 = BL[1] - 0.9 * L6;
  const cx6f = (t) => BL[0] - 1.6 * L6 + 0.25 * L6 * ss(cl((t - c5) / 0.4)) - 0.08 * L6 * ss(cl((t - tPush) / 0.2));
  X.whip(c5, { dx: -150 });
  X.shot(FD, c5, c6, { label: '6 insert: the tight cleat squeezes his toe (push)', cam: X.KC(c5, [[c5, cx6, cy6, z6 * 0.97], [c6, cx6, cy6, z6 * 1.04]]),
    fore: [(g, tl, v, t) => { B.ball(g, BL[0] + 0.3 * L6, BL[1] - 0.35 * L6, 0.38 * L6, 0.2 * sin(t)); B.cleatInsert(g, cx6f(t), BL[1], L6, ss(cl((t - tPush) / 0.2)) * (0.85 + 0.15 * sin(t * 12)), t); }] });
  X.key(c5, c6, 'cleat', (t) => { const x = cx6f(t ?? c5); return [x - 1.05 * L6, BL[1] - 1.9 * L6, x + 0.55 * L6, BL[1] + 0.12 * L6]; });
  // ---------- V7 "of his nail into the skin." (field_a): hopping, clutching his foot, a red throbbing toe ----------
  const o7 = {}, p7 = standOn(X, FD, 'field', 'heroF', 'hop268', o7, -1), z7 = X.headZ(p7, 400), f7 = jW(p7, 'hop268', o7, c6, 'AF'), H7 = X.jointAt(p7, 'hop268', 0, o7, 'H');
  X.whip(c6, { dx: 150 });
  X.shot(FD, c6, c7, { label: '7 at practice: hopping, clutching his foot', cam: X.KC(c6, [[c6, (p7.hx + H7[0]) / 2, p7.hy + (960 - 560) / z7, z7 * 0.97], [c7, (p7.hx + H7[0]) / 2, p7.hy + (960 - 570) / z7, z7 * 1.04]]),
    people: [X.who('me', p7, [[c6, 'hop268', o7]])], fore: [(g, tl, v, t) => { const A = f7(t), T = [A[0] + 0.45 * p7.r * p7.f, A[1] - 0.02 * p7.r]; B.throbRings(g, T[0], T[1], p7.r, t, 1); }] });
  // ---------- V8 [board] "Inside his toe, the nail digs in deeper," (the cut-away toe in the cleat) ----------
  X.whip(c7, { zoom: 0.16 });
  X.board(B.digBoard, c7, c8, { label: '8 board: inside his toe the nail digs in', bg: '#7A1E2E', o: { digAt: w(5, 'digs') - c7, germAt: w(5, 'deeper') - c7 }, cam: X.KC(c7, [[c7, 540, 960, 1.0], [c8, 520, 900, 1.1]], false) });
  // ---------- V9 "and germs get in." (bed_teen_s_dark, night): sock half off, green germ specks slip into the red corner ----------
  const TD = 'bed_teen_s_dark', o9 = { down: 0.6 }, q9 = sit(TD, { p: X.place(TD, 'seat', 'heroK', 'peel268', { seated: 1 }, 0.25, -1, { by: 'hip' }), act: 'peel268', o: o9 }), p9 = q9.p, z9 = X.headZ(p9, 400), T9 = toe4(p9, 'peel268', o9, c8), A9 = X.jointAt(p9, 'peel268', 0.3, o9, 'AF');
  X.whip(c8, { dx: -150 });
  X.shot(TD, c8, c9, { label: '9 that night: germs get into the red corner', cam: X.KC(c8, [[c8, (p9.hx + A9[0]) / 2, (p9.hy + A9[1]) / 2 + 0.4 * p9.r, z9 * 0.97], [c9, (p9.hx + A9[0]) / 2, (p9.hy + A9[1]) / 2 + 0.4 * p9.r, z9 * 1.06]]),
    people: [{ ...X.who('me', p9, [[c8, 'peel268', o9]]), yaw: 0.3 }], fore: [(g, tl, v, t) => { const T = T9(t), h = X.jointAt(p9, 'peel268', t - c8, o9, 'CF');
      B.nailTip(g, T, p9.r, p9.f > 0 ? 0 : PI, 0.6, 0.1); B.sockHalf(g, h, T, p9.r, t); B.germs(g, T[0], T[1] - 0.05 * p9.r, p9.r, t, cl((t - w(5, 'germs') + 0.1) / 0.6)); }] });
  // ---------- V10 "A week later, his toe is" (bed_door, morning, the other side of the room): foot up, he stares at the toe ----------
  const BD = 'bed_door', o10 = {}, q10 = seated(BD, 'head', 'hero', 'stare268', o10, -1), p10 = q10.p, z10 = X.headZ(p10, 380), T10b = toe4(p10, 'stare268', q10.o, c9), A10 = X.jointAt(p10, 'stare268', 0.3, q10.o, 'AF');
  X.whip(c9, { dx: 150 });
  X.shot(BD, c9, c10, { label: '10 a week later (morning): he stares at his toe', cam: X.KC(c9, [[c9, (p10.hx + A10[0]) / 2, (p10.hy + A10[1]) / 2 + 0.3 * p10.r, z10 * 0.97], [c10, (p10.hx + A10[0]) / 2, (p10.hy + A10[1]) / 2 + 0.3 * p10.r, z10 * 1.05]]),
    people: [{ ...X.who('me', p10, [[c9, 'stare268', q10.o]]), yaw: 0.3 }], fore: [(g, tl, v, t) => { const T = T10b(t); B.nailTip(g, T, p10.r, p10.f > 0 ? 0 : PI, 1, 0.1); B.throbRings(g, T[0], T[1], p10.r, t, 1); }] });
  // ---------- V11 [board] "swollen and throbbing." ----------
  X.whip(c10, { zoom: 0.16 });
  X.board(B.swellBoard, c10, c11, { label: '11 board: swollen and throbbing', bg: '#3A6AC8', cam: X.KC(c10, [[c10, 540, 960, 1.0], [c11, 520, 940, 1.08]], false) });
  // ---------- V12 "He limps into class, and" (class_b): limping in behind the front desk, wincing ----------
  const CB = 'class_b', mC = ppm(CB, 'head'), HC = pt(CB, 'head'), p12 = X.place(CB, [HC[0] + 120, HC[1] - 0.4 * mC, mC], 'heroS', 'limp268', {}, 0.25, -1), z12 = X.headZ(p12, 400), dC = pt(CB, 'deskTop')[1];
  X.whip(c11, { dx: -150 });
  X.shot(CB, c11, c12, { label: '12 he limps into class', cam: X.KC(c11, [[c11, p12.hx - 0.1 * p12.r, p12.hy + 1.3 * p12.r, z12], [c12, p12.hx - 0.6 * p12.r, p12.hy + 1.3 * p12.r, z12 * 1.03]]),
    people: [X.who('me', p12, [[c11, 'limp268', {}]], { clipBelow: dC + 20 })] });
  // ---------- V13 [board] "every step feels like a stab." (sneaker on the class floor, a stab burst on 'step' + 'stab') ----------
  X.whip(c12, { dx: 150 });
  X.board(B.stepBoard, c12, c13, { label: '13 board: every step = a stab', bg: '#C8742A', o: { steps: [w(7, 'step') - c12, w(7, 'stab') - c12] }, cam: X.KC(c12, [[c12, 540, 960, 1.0], [c13, 540, 940, 1.05]], false) });
  // ---------- V14 "The doctor numbs his toe and" (clinic_c_b two-shot): the doctor on her stool brings the needle to his toe on 'numbs' (blue ring) ----------
  const CC = 'clinic_c_b', o14 = { ex: 'scared', down: 0.4, swing: 0 }, q14 = seated(CC, 'patHip', 'hero', 'sit268', { ...o14, dangle: 1 }, 1), p14 = q14.p, t14 = toeD(p14, 'sit268', q14.o, c13), T14 = t14(c13 + 0.4);
  const DH = pt(CC, 'docHip'), dx14 = lerp(DH[0], T14[0], 0.32), pD0 = X.place(CC, [dx14, DH[1], ppm(CC, 'docHip')], 'doc', 'calmWatch', { seated: 1 }, 0.25, -1, { by: 'hip' }), oD = { tgt: toRig(pD0, [T14[0] + 0.12 * p14.r, T14[1] - 0.1 * p14.r]) };
  const qD = seated(CC, [dx14, DH[1], ppm(CC, 'docHip')], 'doc', 'numb268', oD, -1), pD = qD.p, tN = w(8, 'numbs');
  const xa = p14.hx - 1.5 * p14.r, xb = pD.hx + 1.6 * pD.r, z14 = min(X.headZ(p14, 300), 1000 / (xb - xa)), cx14 = (xa + xb) / 2, cy14 = (p14.hy + pD.hy) / 2 + 1.6 * p14.r;
  X.whip(c13, { dx: -150 });
  X.shot(CC, c13, c14, { label: '14 the doctor numbs his toe (two-shot)', cam: X.KC(c13, [[c13, cx14, cy14, z14 * 0.97], [c14, cx14, cy14, z14 * 1.03]]),
    people: [X.who('me', p14, [[c13, 'sit268', q14.o]]), X.who('doc', pD, [[c13 - 0.3, 'numb268', qD.o]])],
    fore: [(g, tl, v, t) => { const T = t14(t), h = X.jointAt(pD, 'numb268', t - c13 + 0.3, qD.o, 'CF'), a = atan2(T[1] - h[1], T[0] - h[0]); B.nailTip(g, T, p14.r, 0, 0.8, 0.1);
      const k = ss((t - tN) / 0.2); if (k > 0) { g.fillStyle = `rgba(80,170,255,${0.45 * k})`; g.beginPath(); g.arc(T[0], T[1], 0.35 * p14.r * (1 + 0.1 * sin(t * 9)), 0, 7); g.fill(); }
      B.syringe(g, h[0], h[1], 0.9 * pD.r, a); }] });
  // ---------- V15 [board] "cuts away the side of the nail." (gloved nippers lift the side strip, then a bandage) ----------
  X.whip(c14, { zoom: 0.16 });
  X.board(B.snipBoard, c14, c15, { label: '15 board: the side of the nail cut away, bandage', bg: '#1E8A7A', o: { at: w(8, 'away') - c14, wrapAt: w(8, 'nail') - c14 }, cam: X.KC(c14, [[c14, 540, 960, 1.0], [c15, 540, 990, 1.06]], false) });
  // ---------- V16 ORBIT "Now he's scared to cut them, and" (living_orb, 56 deg): on the couch, the clipper held at arm's length, shaking ----------
  const LO = 'living_orb', OR = X.orbit(LO, c15, tGag, { yaw0: 0.5, yawK: 0.5 }), o16 = {}, q16 = seated(LO, 'couchHip2', 'heroK', 'scared268', o16), p16 = q16.p, z16 = X.headZ(p16, 400);
  X.whip(c15, { dx: 150 });
  X.shot(LO, c15, tGag, { label: '16 orbit: scared to cut them (clipper at arm\'s length)', so: OR.so, cam: X.KC(c15, [[c15, p16.hx + 0.3 * p16.r, p16.hy + 1.4 * p16.r, z16 * 0.96], [tGag, p16.hx + 0.4 * p16.r, p16.hy + 1.5 * p16.r, z16 * 1.02]]),
    people: [{ ...X.who('me', p16, [[c15, 'scared268', q16.o]], { clipBelow: p16.hy + 3.2 * p16.r }), yawAt: OR.yawAt }],
    fore: [(g, tl, v, t) => { const h = X.jointAt(p16, 'scared268', t - c15, q16.o, 'CF'); B.clipper(g, h[0] + 0.05 * p16.r, h[1] - 0.05 * p16.r, p16.r / 560, -0.3 + 0.08 * sin(t * 37), 0.2); }] });
  // ---------- V17 THE GAG, HARD CUT (music stops) "his toes poke through all his socks." (living_v_day POV): his feet up on the coffee table, both big toes out of the socks, wiggling; a pile of holey socks; soccer on the TV ----------
  const LV = 'living_v_day', TT = pt(LV, 'tableTop'), TQ = quad(LV, 'tv'), S17 = 300, tPoke = w(9, 'poke'), tAll = w(9, 'all');
  X.shot(LV, tGag, END, { label: '17 gag: his toes poke through all his socks', so: { tv: 1 }, cam: X.KC(tGag, [[tGag, 790, TT[1] - 230, 1.18], [tAll, 790, TT[1] - 210, 1.24], [END, 790, TT[1] - 200, 1.3]]),
    fore: [(g, tl, v, t) => { B.sockPile(g, TT[0] + 250, TT[1] - 30, 230, t); B.povFeet(g, TT[0] - 40, TT[1] + 60, S17, t, ss((t - tPoke) / 0.2) * 0.8 + 0.2); }] });
  X.key(tGag, END, 'feet', () => [TT[0] - 40 - 1.0 * S17, TT[1] - 0.9 * S17, TT[0] - 40 + 1.0 * S17, TT[1] + 0.3 * S17]);
  // ---------- plates: seats + the TV ----------
  for (const a of ANG) regPlate(a, a === LV ? (g, tl, v, so, t) => { if (so.tv) B.tvSoccer(g, TQ, t); } : () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['toenails', 'short', 'surgery', "here's", 'clips', 'corners', 'tight', 'cleats', 'push', 'skin', 'inside', 'digs', 'germs', 'week', 'swollen', 'throbbing', 'limps', 'stab', 'doctor', 'numbs', 'cuts', 'nail', 'scared', 'toes', 'socks'], yAt: (t) => (t >= w(9, 'and') ? 330 : 1480) });
  X.sf(w(1, 'cut'), 'pop', -16); X.sf(c1 - 0.1, 'whoosh', -12); X.sf(w(2, 'clips'), 'pop', -16); X.sf(w(2, 'short'), 'pop', -16); X.sf(tPush, 'squish', -14); X.sf(c7 - 0.1, 'whoosh', -11);
  X.sf(w(6, 'throbbing'), 'thump', -14); X.sf(w(7, 'step'), 'thump', -12); X.sf(w(7, 'stab'), 'thump', -12); X.sf(c14 - 0.1, 'whoosh', -11); X.sf(tGag, 'lowhit', -10);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room']] });
}
