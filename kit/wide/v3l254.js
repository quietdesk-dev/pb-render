// kit/wide/v3l254.js (W3e 12-18): s254 "What If You Stubbed Your Toe Really Hard". From spec-skeleton.js (U1) + the v3l202 (railMan over the key chair),
// v3l253 (bed + seated bed edge), v3l217 (clinic patient / doctor) and v3l207 (street walk) patterns. Shot list: Videos\Powerbound\shorts-v3\READY-1218\s254-SHOTLIST.md.
// Real look: hero guyC look (s4 skin, black fade, no beard) in a purple tee; mom = girlC with the hero's s4 skin + black hair (family rule, female cast); doctor docB.
// Standing in the real-scale kitchen = WAIST-UP (legs out of the frame or behind the chair / table). The toe hit = a close INSERT at the chair leg (a 2D foot that
// stays on the floor line, contact on 'slams'). In bed: bed.js (front + clipBelow). Seated on the exam table: dangle (feet hang, tape drawn at the toes).
// Place budget (30.5 s): kitchen 32%, clinic 18%, bedroom 13%, living 12%, street 5%, boards 21%. No board in 0-3 s.
import { S0, ss, cl, lerp, glow, pt, quad, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST, SKIN, HAIRC } from '../lib/real.js';
import { chairRail } from '../lib/acts.js';
import { reach, shoulderOf, legTo, LEN } from './people.js';
import * as B from '../lib/boards254.js';
const ANG = ['kitchen_c', 'clinic_a', 'bed_teen_b', 'living_b', 'kitchen_a_night', 'kitchen_f_night', 'kitchen_e_night', 'bed_teen_a', 'clinic_w', 'clinic_b', 'clinic_c', 'street_c', 'living_a', 'living_c', 'kitchen_w_night'];
const X = await S0('s254-stubbed-toe-broke', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.hero = { ...REAL_CAST.guyC, beard: null, kind: 'tee', top: '#9B5DE5', pants: '#5A3A8A', shoe: '#B97C55', sole: '#8A5A3C' };   // barefoot (night, pajama pants)   // never change skin for a gag
CAST.mom = { ...REAL_CAST.girlC, skin: SKIN.s4, hair: 'bob', hairCol: HAIRC.black, kind: 'sweater', top: '#FF6FA8', pants: '#3A3F58' };
CAST.doc = { ...REAL_CAST.docB };
// ---- acts (hands come from the shoulder; nothing goes over the face) ----
// hop254: standing on one leg, the front foot pulled up to hip height, both hands hold it, small hops, pain face
ACTIONS.hop254 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), b = abs(sin(t * PI * 2.4)); P.ry -= 6 * b; P.lean += 0.55 + 0.04 * sin(t * 4.8);
  const F = [P.rx + 30, P.ry + 4 + 3 * sin(t * 4.8)]; legTo(P, 'F', F); const S = shoulderOf(P);
  reach(P, 'F', [F[0] + 10, F[1] - 6], 1.0); P.hF = 'fist'; reach(P, 'B', [F[0] - 4, F[1] - 2], 1.0); P.hB = 'fist';
  P.ex = 'scared'; P.mouth = 0.6 + 0.15 * sin(t * 9); P.mouthO = 1; P.head = -0.25 + 0.05 * sin(t * 4.8); return P; };
// creep254: waist-up in the dark, both arms out in front feeling the way, squinting, a slow sway
ACTIONS.creep254 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), sw = sin(t * 3.2);
  reach(P, 'F', [S[0] + 62, S[1] + 6 + 6 * sw], 1.0); P.hF = 'open'; reach(P, 'B', [S[0] + 56, S[1] + 16 - 6 * sw], 1.0); P.hB = 'open';
  P.lean += 0.05 + 0.03 * sw; P.head = 0.05 * sw; P.ex = 'focus'; P.mouth = 0.08; return P; };
// pain254: folded over the key chair's back rail (chairSlam pose, no slams), eyes shut, mouth wide
ACTIONS.pain254 = (t, o = {}) => { const P = ACTIONS.chairSlam(t, { slams: [] }); P.ex = 'pain'; P.mouth = 0.75 + 0.1 * sin(t * 11); P.mouthO = 1; P.head += 0.06 * sin(t * 7); return P; };
// awake254: in bed, eyes open, looking at the ceiling, then a sly glance (bed.js pose)
ACTIONS.awake254 = (t, o = {}) => { const P = ACTIONS.bedHead(t, { ex: 'calm', lookAt: [[0, 0]] }); P.ex = t > 0.4 ? 'happy' : 'calm'; P.head = 0.1 + 0.05 * sin(t * 2.4); P.mouth = 0.05 + 0.1 * ss((t - 0.4) / 0.2); return P; };
// sneak254: on the bed edge, hunched, glancing left and right with a sly grin, hands on the mattress
ACTIONS.sneak254 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), b = sin(t * 5); reach(P, 'F', [S[0] + 34, S[1] + 22 + 5 * b], 1.0); P.hF = 'open'; reach(P, 'B', [S[0] + 26, S[1] + 28 - 5 * b], 1.0); P.hB = 'open';
  P.ry -= 3 * abs(b); P.lean += 0.14; P.head = 0.06 * b; P.ex = 'happy'; P.mouth = 0.12; return P; };
// sit254 {ex, down}: seated (bed edge / exam table), hands on the knees, looking down at the foot
ACTIONS.sit254 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: o.dangle, swing: o.swing ?? 0 }), S = shoulderOf(P); reach(P, 'F', [S[0] + 34, S[1] + 62], 0.3); reach(P, 'B', [S[0] + 28, S[1] + 64], 0.3);
  P.lookUp = -(o.down ?? 0.6); P.lean += 0.08 + 0.02 * sin(t * 3); P.head = 0.15 + 0.04 * sin(t * 5); P.ex = o.ex || 'pain'; P.mouth = o.m ?? 0.35; P.mouthO = o.ex === 'shocked' ? 1 : 0; return P; };
// point254: the doctor on her stool points up and back at the lightbox (front hand), the back hand on her knee
ACTIONS.point254 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), k = ss(t / 0.35); reach(P, 'F', [lerp(S[0] + 30, S[0] + 62, k), lerp(S[1] + 50, S[1] - 18, k)], 1.0); P.hF = 'open';
  reach(P, 'B', [S[0] + 26, S[1] + 62], 0.3); P.ex = 'focus'; P.head = -0.1 + 0.04 * sin(t * 2); P.mouth = 0.1 + 0.15 * max(0, sin(t * 7)); return P; };
// limp254: walking with a limp (a dip + a wince every other step)
ACTIONS.limp254 = (t, o = {}) => { const P = ACTIONS.walk(t, { rate: 0.75, ex: 'pain' }); P.head = -0.1 + 0.08 * max(0, sin(t * 4.6)); P.lean += 0.06 * max(0, sin(t * 4.6)); P.ex = 'pain'; P.mouth = 0.2; return P; };
// tape254: mom on the couch, the front hand presses a glow stick down at the table edge (taps on 'at'), the back hand holds the tape roll
ACTIONS.tape254 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), d = 6 * max(0, sin(t * 9)); reach(P, 'F', [S[0] + 56, S[1] + 40 + d], 1.0); P.hF = 'fist';
  reach(P, 'B', [S[0] + 34, S[1] + 52], 1.0); P.hB = 'fist'; P.lean += 0.12; P.lookUp = -0.4; P.ex = 'happy'; P.mouth = 0.15; return P; };
// grin254: in the armchair, looking down at the glowing legs, grinning
ACTIONS.grin254 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P); reach(P, 'F', [S[0] + 30, S[1] + 60], 0.3); reach(P, 'B', [S[0] + 24, S[1] + 62], 0.3);
  P.lookUp = -0.5 + 0.1 * sin(t * 2); P.ex = 'happy'; P.mouth = 0.35; P.head = 0.1 + 0.05 * sin(t * 3); return P; };
// dance254 {ph}: behind the table, both arms up and out, bobbing to the beat
ACTIONS.dance254 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), ph = o.ph || 0, b = sin(t * 9 + ph);
  reach(P, 'F', [S[0] + 42, S[1] + 8 + 14 * b], 1.0); P.hF = 'fist'; reach(P, 'B', [S[0] + 30, S[1] + 16 - 14 * b], 1.0); P.hB = 'fist';
  P.ry -= 4 * abs(b); P.lean += 0.06 * b; P.head = 0.1 * b; P.ex = 'happy'; P.mouth = 0.5; P.mouthO = 1; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const jW = (p, act, o, t0, n = 'CF') => (t) => X.jointAt(p, act, t - t0, o, n);
  // the toe end of a hanging foot (seated, dangle): the front ankle + a step forward along the facing
  const toeW = (p, act, o, t0) => (t) => { const A = X.jointAt(p, act, t - t0, o, 'AF'); return [A[0] + 0.42 * p.r * p.f, A[1] + 0.12 * p.r]; };
  // ---- word times (exact cloud words) ----
  const c1 = w(1, 'broke') - 0.05, c2 = w(2, 'Late') - 0.05, c3 = w(2, 'sneaks') - 0.05, c4 = w(3, 'In') - 0.05, c5 = w(3, 'toe') - 0.05, c6 = w(3, 'chair') - 0.05;
  const c7 = w(4, 'Inside') - 0.05, c8 = w(4, 'bone') - 0.05, c9 = w(4, 'cracks') - 0.05, c10 = w(5, 'By') - 0.05, c11 = w(5, 'swollen') - 0.05, c12 = w(6, 'At') - 0.05;
  const c13 = w(6, 'an') - 0.05, c14 = w(7, 'The') - 0.05, c15 = w(7, 'to') - 0.05, c16 = w(7, 'he') - 0.05, tGag = w(8, 'Now') - 0.05, c18 = w(8, 'every') - 0.05, c19 = w(8, 'at') - 0.05;
  const tSlam = w(3, 'slams');
  // ---------- V1 FRAME 0 (kitchen_c, lit): hopping on one leg, clutching his foot, the little toe red + throbbing; the key chair beside him ----------
  const K1 = 'kitchen_c', p1 = X.place(K1, 'chairHead', 'hero', 'hop254', {}, 0.25, 1), z1 = X.headZ(p1, 360), f1 = jW(p1, 'hop254', {}, 0, 'AF'), H1 = X.jointAt(p1, 'hop254', 0, {}, 'H'), cx1 = H1[0] + 0.3 * p1.r, cy1 = p1.hy + (960 - 560) / z1;
  const toe = (p, A) => [A[0] + 0.5 * p.r * p.f, A[1] - 0.02 * p.r];
  X.shot(K1, 0, c1, { label: '1 he stubbed his toe: hopping, clutching his foot (frame 0)', cam: X.KC(0, [[0, cx1, cy1, z1 * 0.97], [c1, cx1, cy1 - 10, z1 * 1.05]]),
    people: [X.who('me', p1, [[-1, 'hop254', {}]])], fore: [(g, tl, v, t) => { const T = toe(p1, f1(t), t), r = p1.r; B.redToe(g, T[0], T[1], 0.2 * r); B.throb(g, T[0], T[1], 0.42 * r, t, 1); }] });
  // ---------- V2 "it broke. Here's what happened." flash-forward (clinic_a): on the exam table, the toe taped, wincing (no SFX on Here's) ----------
  const CA = 'clinic_a', o2 = { dangle: 1, swing: 0.03, ex: 'pain', down: 0.5 }, q2 = seated(CA, 'patHip', 'hero', 'sit254', o2, 1), p2 = q2.p, z2 = X.headZ(p2, 330), t2 = toeW(p2, 'sit254', q2.o, c1);
  X.whip(c1, { dx: 150 });
  X.shot(CA, c1, c2, { label: '2 it broke: taped toe at the clinic (flash-forward)', cam: X.KC(c1, [[c1, p2.hx + 0.8 * p2.r, p2.hy + 3.3 * p2.r, z2 * 0.96], [c2, p2.hx + 0.8 * p2.r, p2.hy + 3.2 * p2.r, z2 * 1.04]]),
    people: [X.who('me', p2, [[c1 - 0.5, 'sit254', q2.o]])], fore: [(g, tl, v, t) => B.tapeBand(g, t2(t), p2.r)] });
  // ---------- V3 "Late at night," (bed_teen_b, lamp lit): awake in bed, a sly look ----------
  const o3 = {}, p3 = X.place('bed_teen_b', 'lieHead', 'hero', 'awake254', o3, 0.25, 1), z3 = X.headZ(p3, 420);
  X.whip(c2, { dx: -150 });
  X.shot('bed_teen_b', c2, c3, { label: '3 late at night, awake in bed', cam: X.KC(c2, [[c2, p3.hx + 0.3 * p3.r, p3.hy + 1.0 * p3.r, z3 * 0.97], [c3, p3.hx + 0.3 * p3.r, p3.hy + 0.95 * p3.r, z3 * 1.05]]),
    people: [{ ...X.who('me', p3, [[c2, 'awake254', o3]], { clipBelow: p3.hy + 0.95 * p3.r }), front: true }], fore: [layer('bed_teen_b', 'blanket')] });
  // ---------- V4 "he sneaks out of bed for a snack." (living_b, evening): tiptoeing behind the couch, sly grin ----------
  const LB = 'living_b', p4 = standOn(X, LB, 'behind', 'hero', 'sneak254', {}, 1), z4 = X.headZ(p4, 420);
  X.whip(c3, { dx: 150 });
  X.shot(LB, c3, c4, { label: '4 he sneaks out for a snack (tiptoe behind the couch)', cam: X.KC(c3, [[c3, p4.hx + 0.5 * p4.r, p4.hy + 1.4 * p4.r, z4 * 0.97], [c4, p4.hx + 0.8 * p4.r, p4.hy + 1.4 * p4.r, z4 * 1.05]]),
    people: [{ ...X.who('me', p4, [[c3, 'sneak254', {}]]), yawAt: (tl) => 0.8 * sin(tl * 3.4) }], fore: [layer(LB, 'couch')] });
  // ---------- V5 "In the dark kitchen," (kitchen_a_night): waist-up, arms out, feeling his way ----------
  const KA = 'kitchen_a_night', p5 = X.place(KA, 'counterHead', 'hero', 'creep254', {}, 0.25, 1), z5 = X.headZ(p5, 400);
  X.whip(c4, { dx: -150 });
  X.shot(KA, c4, c5, { label: '5 in the dark kitchen, feeling his way', cam: X.KC(c4, [[c4, p5.hx + 1.0 * p5.r, p5.hy + 1.3 * p5.r, z5 * 0.97], [c5, p5.hx + 1.3 * p5.r, p5.hy + 1.3 * p5.r, z5 * 1.04]]),
    people: [X.who('me', p5, [[c4, 'creep254', {}]])] });
  // ---------- V6 INSERT "his little toe slams full speed into a chair leg." (kitchen_c_night, low on the chair leg): the bare foot swings in along the floor, hits on 'slams' ----------
  const KC6 = 'kitchen_w_night', LG = [186, 2046], FL = 150, z6 = 2.2;   // the left chair's front-left leg (left edge, floor), plate px; the chairs are in the layers
  const footX = (t) => { const q = t - tSlam; if (q < 0) return LG[0] - 0.4 * FL - 2.6 * FL * (1 - ss(cl((t - (tSlam - 0.45)) / 0.45))); return LG[0] - 0.4 * FL - 0.12 * FL * ss(cl(q / 0.15)) * (1 - 0.3 * cl(q)); };
  const sh6 = (t) => { const q = t - tSlam; return q > 0 && q < 0.3 ? 14 * (1 - q / 0.3) * sin(q * 70) : 0; };
  const cx6 = 250, cy6 = 1930, ks6 = [[c5, cx6, cy6, z6 * 0.96]];
  for (let i = 0; i <= 8; i++) { const t = tSlam + i * 0.04; ks6.push([t, cx6 + sh6(t), cy6 + 0.6 * sh6(t), z6 * (0.98 + 0.02 * cl(i / 8))]); } ks6.push([c6, cx6, cy6, z6 * 1.03]);
  X.whip(c5, { zoom: 0.16 });
  X.shot(KC6, c5, c6, { label: '6 insert: his little toe slams into the chair leg', cam: X.KC(c5, ks6),
    fore: [layer(KC6, 'mid'), layer(KC6, 'chair'), (g, tl, v, t) => { const red = ss(cl((t - tSlam) / 0.5)); B.sideFoot(g, footX(t), LG[1], FL, 1, red, 7); B.impact(g, LG[0] - 0.05 * FL, LG[1] - 0.12 * FL, 0.55 * FL, (t - tSlam) / 0.5, t);
      if (t > tSlam + 0.3) B.throb(g, footX(t) + 0.3 * FL, LG[1] - 0.06 * FL, 0.22 * FL, t, ss((t - tSlam - 0.3) / 0.2)); }] });
  X.key(tSlam - 0.1, c6, 'foot', (t) => { const x = footX(t ?? c6); return [x - 0.75 * FL, LG[1] - 0.6 * FL, x + 0.4 * FL, LG[1] + 0.02 * FL]; });
  // ---------- V7 "chair leg." (kitchen_f_night): folded over the chair back, a silent scream ----------
  const KF = 'kitchen_f_night', R7 = chairRail(), [rx7, ry7] = pt(KF, 'chairBack'), pp7 = X.proj(KF, [-1.32, 0.95, -0.5])[2], p7 = X.place(KF, [rx7, ry7, pp7], 'hero', 'pain254', {}, 0.25, 1);
  { const dx = rx7 - (p7.x + R7[0] * p7.sc * p7.f), dy = ry7 - (p7.y + R7[1] * p7.sc); p7.x += dx; p7.y += dy; p7.hx += dx; p7.hy += dy; p7.belly = [p7.belly[0] + dx, p7.belly[1] + dy]; }
  const z7 = X.headZ(p7, 300), cb7 = pt(KF, 'chairPanelBot')[1];
  const chairFore = (ang) => (g, tl, v, t) => { const a = pt(ang, 'chairRailA'), b = pt(ang, 'chairRailB'), k = (b[1] - a[1]) / (b[0] - a[0]), y = (x) => a[1] + k * (x - a[0]) - 6;
    g.save(); g.beginPath(); g.moveTo(-1e4, y(-1e4)); g.lineTo(1e4, y(1e4)); g.lineTo(1e4, 1e5); g.lineTo(-1e4, 1e5); g.closePath(); g.clip(); layer(ang, 'chair')(g, tl, v, t); g.restore(); };
  X.whip(c6, { dx: 150 });
  X.shot(KF, c6, c7, { label: '7 doubled over the chair in pain', cam: X.KC(c6, [[c6, (p7.belly[0] + p7.hx) / 2, (p7.belly[1] + p7.hy) / 2 + 0.6 * p7.r, z7 * 0.97], [c7, (p7.belly[0] + p7.hx) / 2, (p7.belly[1] + p7.hy) / 2 + 0.5 * p7.r, z7 * 1.04]]),
    people: [X.who('me', p7, [[c6, 'pain254', {}]], { clipBelow: cb7 })], fore: [chairFore(KF)] });
  // ---------- V8 [board] "Inside his foot, the tiny" ----------
  X.whip(c7, { zoom: 0.16 });
  X.board(B.footBoard, c7, c8, { label: '8 board: inside his foot (the bones glow)', bg: '#1A0E4A', cam: X.KC(c7, [[c7, 540, 960, 1.0], [c8, 640, 860, 1.12]], false) });
  // ---------- V9 "bone at the end of that toe" (kitchen_e_night): hopping by the fridge, clutching the foot ----------
  const KE = 'kitchen_e_night', p9 = X.place(KE, 'fridgeHead', 'hero', 'hop254', {}, 0.25, -1), z9 = X.headZ(p9, 380), f9 = jW(p9, 'hop254', {}, c8, 'AF');
  X.whip(c8, { dx: -150 });
  X.shot(KE, c8, c9, { label: '9 hopping by the fridge, clutching his foot', cam: X.KC(c8, [[c8, (p9.hx + X.jointAt(p9, 'hop254', 0, {}, 'H')[0]) / 2, p9.hy + (960 - 560) / z9, z9 * 0.97], [c9, (p9.hx + X.jointAt(p9, 'hop254', 0, {}, 'H')[0]) / 2, p9.hy + (960 - 570) / z9, z9 * 1.04]]),
    people: [X.who('me', p9, [[c8, 'hop254', {}]])], fore: [(g, tl, v, t) => { const T = toe(p9, f9(t), t), r = p9.r; B.redToe(g, T[0], T[1], 0.2 * r); B.throb(g, T[0], T[1], 0.42 * r, t, 1); }] });
  // ---------- V10 [board] "cracks." the end bone cracks on the word ----------
  X.whip(c9, { zoom: 0.16 });
  X.board(B.crackBoard, c9, c10, { label: '10 board: the toe bone cracks', bg: '#8A1E3A', o: { at: w(4, 'cracks') - c9 }, cam: X.KC(c9, [[c9, 540, 960, 1.0], [c10, 540, 920, 1.08]], false) });
  // ---------- V11 "By morning, his toe is so" (bed_teen_a, morning): on the bed edge, staring down at his foot, shocked ----------
  const BT = 'bed_teen_a', o11 = { ex: 'shocked', down: 0.7, m: 0.45 }, q11 = seated(BT, X.proj(BT, [-0.3, 0.54, -1.08]), 'hero', 'sit254', o11, 1), p11 = q11.p, z11 = X.headZ(p11, 420);
  X.whip(c10, { dx: 150 });
  X.shot(BT, c10, c11, { label: '11 morning: he stares at his toe', cam: X.KC(c10, [[c10, p11.hx + 0.4 * p11.r, p11.hy + 1.3 * p11.r, z11 * 0.97], [c11, p11.hx + 0.4 * p11.r, p11.hy + 1.25 * p11.r, z11 * 1.05]]),
    people: [X.who('me', p11, [[c10, 'sit254', q11.o]])], fore: [layer(BT, 'mid')] });
  // ---------- V12 [board] "swollen, his sock won't go on." ----------
  X.whip(c11, { zoom: 0.16 });
  X.board(B.sockBoard, c11, c12, { label: "12 board: the sock won't go on", bg: '#2E6AB8', o: { snap: w(5, 'on') - c11 }, cam: X.KC(c11, [[c11, 540, 960, 1.0], [c12, 540, 1000, 1.07]], false) });
  // ---------- V13 "At the clinic," (clinic_w wide): him on the exam table, the doctor on her stool ----------
  const CW = 'clinic_w', o13 = { dangle: 1, swing: 0.03, ex: 'scared', down: 0.2, m: 0.1 }, q13 = seated(CW, 'patHip', 'hero', 'sit254', o13, 1), q13d = seated(CW, 'docHip', 'doc', 'calmWatch', {}, -1);
  const p13 = q13.p, d13 = q13d.p, x0 = pt(CW, 'roll')[0] - 40, x1 = d13.hx + 1.3 * d13.r, z13 = 1040 / (x1 - x0);
  X.whip(c12, { dx: -150 });
  X.shot(CW, c12, c13, { label: '13 at the clinic (wide)', cam: X.KC(c12, [[c12, (x0 + x1) / 2, (p13.hy + d13.hy) / 2 + 1.2 * p13.r, z13 * 0.98], [c13, (x0 + x1) / 2, (p13.hy + d13.hy) / 2 + 1.2 * p13.r, z13 * 1.04]]),
    people: [X.who('me', p13, [[c12 - 0.5, 'sit254', q13.o]]), X.who('doc', d13, [[c12 - 0.5, 'calmWatch', q13d.o]])] });
  // ---------- V14 "an X-ray shows the crack." (clinic_b): the doctor points back at the lightbox; the toe film's crack lights up on 'crack' ----------
  const CB = 'clinic_b', q14 = seated(CB, 'docHip', 'doc', 'point254', {}, -1), p14 = q14.p, XQ = quad(CB, 'xray'), xc = (XQ[0][0] + XQ[2][0]) / 2, z14 = X.headZ(p14, 340);
  X.whip(c13, { dx: 150 });
  X.shot(CB, c13, c14, { label: '14 the X-ray shows the crack', so: { film: 1 }, cam: X.KC(c13, [[c13, (p14.hx + xc) / 2, p14.hy + 0.2 * p14.r, z14 * 0.97], [c14, (p14.hx + xc) / 2, p14.hy + 0.15 * p14.r, z14 * 1.04]]),
    people: [X.who('doc', p14, [[c13, 'point254', q14.o]])] });
  X.key(c13, c14, 'film', () => { const xs = XQ.map((q) => q[0]), ys = XQ.map((q) => q[1]); return [min(...xs), min(...ys), max(...xs), max(...ys)]; });
  // ---------- V15 [board] "The doctor tapes the broken toe" ----------
  X.whip(c14, { zoom: 0.16 });
  X.board(B.tapeBoard, c14, c15, { label: '15 board: the doctor tapes the broken toe to the next one', bg: '#1E7A8A', o: { at: w(7, 'tapes') - c14 - 0.1 }, cam: X.KC(c14, [[c14, 540, 960, 1.0], [c15, 520, 940, 1.08]], false) });
  // ---------- V16 "to the one next to it, and" (clinic_c): on the table, he looks at the taped toes, wincing ----------
  const CC = 'clinic_c', o16 = { dangle: 1, swing: 0.04, ex: 'pain', down: 0.6, m: 0.2 }, q16 = seated(CC, 'patHip', 'hero', 'sit254', o16, 1), p16 = q16.p, z16 = X.headZ(p16, 330), t16 = toeW(p16, 'sit254', q16.o, c15);
  X.whip(c15, { dx: -150 });
  X.shot(CC, c15, c16, { label: '16 taped toes on the exam table', cam: X.KC(c15, [[c15, p16.hx + 0.8 * p16.r, p16.hy + 3.3 * p16.r, z16 * 0.97], [c16, p16.hx + 0.8 * p16.r, p16.hy + 3.2 * p16.r, z16 * 1.04]]),
    people: [X.who('me', p16, [[c15 - 0.5, 'sit254', q16.o]])], fore: [(g, tl, v, t) => B.tapeBand(g, t16(t), p16.r)] });
  // ---------- V17 "he limps for weeks." (street_c): limping along the sidewalk, waist-up tracking ----------
  const SC = 'street_c', p17 = standOn(X, SC, 'walk', 'hero', 'limp254', {}, -1), z17 = X.headZ(p17, 420), hx17 = (tt) => p17.hx + ACTIONS.limp254(tt - c16, {}).dx * p17.sc * p17.f, tm17 = (c16 + tGag) / 2;
  X.whip(c16, { dx: 150 });
  X.shot(SC, c16, tGag, { label: '17 he limps for weeks', cam: X.KC(c16, [[c16, hx17(c16), p17.hy + (960 - 800) / z17, z17], [tm17, hx17(tm17), p17.hy + (960 - 800) / z17, z17 * 1.015], [tGag, hx17(tGag), p17.hy + (960 - 800) / z17, z17 * 1.03]]),
    people: [X.who('me', p17, [[c16, 'limp254', {}]])] });
  // ---------- V18 THE GAG, HARD CUT (music stops) "Now his mom tapes glow sticks to" (living_a): mom on the couch tapes glow sticks to the coffee table ----------
  const LA = 'living_a', o18 = {}, q18 = seated(LA, 'couchHip2', 'mom', 'tape254', o18, -1), p18 = q18.p, z18 = X.headZ(p18, 420), h18 = jW(p18, 'tape254', o18, tGag), hB18 = jW(p18, 'tape254', o18, tGag, 'CB');
  const ST18 = [[-0.3, 0.13, -0.05], [0.0, 0.13, -0.05], [0.3, 0.13, -0.05]].map((q) => X.proj(LA, q)), pop18 = [w(8, 'tapes'), w(8, 'glow'), w(8, 'sticks')];
  X.shot(LA, tGag, c18, { label: '18 gag: mom tapes glow sticks to the coffee table', cam: X.KC(tGag, [[tGag, p18.hx + 0.2 * p18.r, p18.hy + 1.6 * p18.r, z18 * 0.97], [c18, p18.hx + 0.2 * p18.r, p18.hy + 1.55 * p18.r, z18 * 1.04]]),
    people: [X.who('mom', p18, [[tGag, 'tape254', o18]])], fore: [layer(LA, 'table'), (g, tl, v, t) => { const r = p18.r;
      ST18.forEach((P, i) => B.glowStick(g, P[0], P[1], 0.9 * r, B.NEON[i], t, ss((t - pop18[i]) / 0.15)));
      const h = h18(t); B.glowStick(g, h[0], h[1] - 0.3 * r, 0.9 * r, B.NEON[3], t, 1, 0.5); const hb = hB18(t); g.fillStyle = INK; g.beginPath(); g.arc(hb[0], hb[1] - 0.15 * r, 0.32 * r, 0, 7); g.fill(); g.fillStyle = '#F6F4EE'; g.beginPath(); g.arc(hb[0], hb[1] - 0.15 * r, 0.26 * r, 0, 7); g.fill(); g.fillStyle = '#C9C3B4'; g.beginPath(); g.arc(hb[0], hb[1] - 0.15 * r, 0.11 * r, 0, 7); g.fill(); }] });
  // ---------- V19 "every table and chair leg," (living_c): in the armchair, sticks pop onto its legs + the side table ----------
  const LC = 'living_c', o19 = {}, q19 = seated(LC, 'armHip', 'hero', 'grin254', o19, -1), p19 = q19.p, z19 = X.headZ(p19, 300);
  const ST19 = [[300, 1860], [440, 2150], [1270, 2150], [450, 2330]], pop19 = [w(8, 'table'), w(8, 'and'), w(8, 'chair'), w(8, 'leg')];
  X.whip(c18, { dx: 150 });
  X.shot(LC, c18, c19, { label: '19 glow sticks on every chair leg', cam: X.KC(c18, [[c18, p19.hx + 0.3 * p19.r, p19.hy + 3.4 * p19.r, z19 * 0.97], [c19, p19.hx + 0.3 * p19.r, p19.hy + 3.4 * p19.r, z19 * 1.04]]),
    people: [X.who('me', p19, [[c18, 'grin254', o19]])], fore: [layer(LC, 'arm'), (g, tl, v, t) => ST19.forEach((P, i) => B.glowStick(g, P[0], P[1], 120, B.NEON[(i + 2) % 6], t, ss((t - pop19[i]) / 0.15)))] });
  // ---------- V20 "and at night the house looks like a dance party." (kitchen_w_night): every leg glows, party lights sweep, he and mom dance behind the table ----------
  const KW = 'kitchen_w_night', pH = X.place(KW, X.proj(KW, [-0.05, 1.39, -1.35]), 'hero', 'dance254', {}, 0.42, 1), pM = X.place(KW, X.proj(KW, [0.42, 1.33, -1.35]), 'mom', 'dance254', { ph: 1.5 }, 0.42, -1);
  const legs20 = [[200, 1990], [406, 2010], [560, 2030], [1244, 2160], [1296, 2110], [1544, 2150], [290, 1910], [480, 1920], [710, 1870], [1050, 1850]];   // plate px, just above each table / chair foot
  const cb20 = X.proj(KW, [0.2, 0.78, -0.95])[1], cx20 = (pH.hx + pM.hx) / 2, z20 = min(X.headZ(pH, 320), 1000 / (abs(pM.hx - pH.hx) + 3.2 * pH.r));
  X.whip(c19, { dx: -150 });
  X.shot(KW, c19, END, { label: '20 at night the house looks like a dance party', cam: X.KC(c19, [[c19, cx20, pH.hy + (960 - 520) / z20, z20 * 0.97], [END, cx20, pH.hy + (960 - 520) / z20, z20 * 1.05]]),
    people: [X.who('me', pH, [[c19, 'dance254', {}]], { clipBelow: cb20 }), X.who('mom', pM, [[c19, 'dance254', { ph: 1.5 }]], { clipBelow: cb20 })],
    so: { party: 1 }, fore: [(g, tl, v, t) => { g.save(); g.beginPath(); g.rect(-5000, -5000, 12000, 12000); for (const q of [pH, pM]) g.rect(q.hx - 1.6 * q.r, q.hy - 1.4 * q.r, 3.2 * q.r, cb20 - q.hy + 1.4 * q.r); g.clip('evenodd'); layer(KW, 'mid')(g, tl, v, t); g.restore();
      legs20.forEach((P, i) => B.glowStick(g, P[0], P[1], 80, B.NEON[i % 6], t, 1)); }] });
  // ---------- plates: the toe film on the lightbox + seats ----------
  for (const a of ANG) regPlate(a, a === CB ? (g, tl, v, so, t) => { (SE[a] || []).forEach((f) => f()); if (so.film) B.xfilm(g, XQ, t, ss((t - w(6, 'crack')) / 0.2)); }
    : a === KW ? (g, tl, v, so, t) => { if (!so.party) return; B.partyLights(g, cx20 - 560 / z20, pH.hy - 900 / z20, 1120 / z20, 1900 / z20, t, 1); } : () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['stubbed', 'toe', 'broke', 'night', 'sneaks', 'snack', 'dark', 'kitchen', 'slams', 'chair', 'leg', 'foot', 'bone', 'cracks', 'morning', 'swollen', 'sock', 'clinic', 'x-ray', 'crack', 'tapes', 'broken', 'limps', 'weeks', 'mom', 'glow', 'sticks', 'dance', 'party'], yAt: () => 1480 });
  X.sf(0.05, 'boing', -16); X.sf(c4 - 0.1, 'whoosh', -12); X.sf(tSlam, 'thump', -6); X.sf(tSlam + 0.05, 'lowhit', -10); X.sf(w(4, 'cracks'), 'crack', -8);
  X.sf(c11 - 0.1, 'whoosh', -12); X.sf(w(5, 'on') + 0.05, 'boing', -14); X.sf(w(6, 'crack'), 'ding', -14); X.sf(w(7, 'tapes'), 'strain', -18); X.sf(tGag, 'lowhit', -10);
  X.sf(w(8, 'glow'), 'pop', -14); X.sf(w(8, 'chair'), 'pop', -14); X.sf(w(8, 'dance'), 'cheer', -16);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c12, c14, 'ward']] });
}
