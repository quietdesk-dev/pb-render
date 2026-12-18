// kit/wide/v3l264.js (W3l 12-18): s264 "What If You Bit Your Tongue Really Hard". From kit/lib/spec-skeleton.js (U1) + the v3l261 (diner2_a, clinic_c two-shot),
// v3l251 (car_p / car_ps rider), v3l255 (kitchen_b seat), v3l206p (kitchen2_i island) patterns. Shot list: Videos\Powerbound\shorts-v3\READY-1218\s264-SHOTLIST.md.
// Real look: hero guyA (s6 skin, black curls) in a mustard tee; DAD = guyC's face with the hero's s6 skin + black hair + a full beard (family match); doctor docA.
// Places: diner ~26%, clinic ~14%, bath ~7%, car ~11%, kitchen ~10%, kitchen2 (the ending) ~13%, boards ~18%. No board in 0-3 s, never 2 boards in a row.
// No orbit: no library orbit (living / class) fits these places (as s261). Blood stays cartoon: one small drop, a red napkin spot, a dark slit on a cartoon tongue.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carRider, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, headOf, mouthOf } from './people.js';
import * as B from '../lib/boards264.js';
const ANG = ['diner2_a', 'clinic_c', 'bath_w', 'bath_m', 'car_p', 'car_ps', 'kitchen_b', 'kitchen2_i'];
const X = await S0('s264-bit-tongue-stitches', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.hero = { ...REAL_CAST.guyA, kind: 'tee', top: '#F2B233', pants: '#2F4C82' };   // never change skin for a gag
CAST.dad = { ...REAL_CAST.guyC, skin: REAL_CAST.guyA.skin, hairCol: REAL_CAST.guyA.hairCol, beard: 'full', beardCol: REAL_CAST.guyA.hairCol, kind: 'polo', top: '#2E7AD0', pants: '#3D4250' };
CAST.doc = { ...REAL_CAST.docA };
// ---- acts (arms from the shoulder; hands to the JAW / chin only, never over the eyes) ----
const lowB = (P, dx = 14) => { const S = shoulderOf(P); reach(P, 'B', [S[0] + dx, S[1] + 56], 0.2); };
const jaw = (P, k = 1) => { const S = shoulderOf(P), M = mouthOf(P); reach(P, 'F', [lerp(S[0] + 26, M[0] + 8, k), lerp(S[1] + 52, M[1] + 17, k)], 0.6); P.hF = k > 0.5 ? 'palm' : 'open'; };
// laugh264 {chomp}: laughing hard (head back, shaking, a hand on his belly); on o.chomp the head snaps down, the eyes squeeze, the hand flies to his jaw
ACTIONS.laugh264 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), at = o.chomp ?? 99, k = ss((t - at) / 0.14), S = shoulderOf(P), sh = sin(t * 17);
  P.head = lerp(-0.16 + 0.05 * sh, 0.1 + 0.03 * sin(t * 24) * (1 - ss((t - at - 0.5) / 0.4)), k); P.lean += lerp(-0.04 + 0.015 * sh, 0.05, k);
  if (k < 0.5) { reach(P, 'F', [S[0] + 30, S[1] + 52 + 3 * sh], 0.4); P.hF = 'open'; } else jaw(P, ss((t - at) / 0.22)); lowB(P);
  P.ex = k > 0.5 ? 'pain' : 'happy'; P.mouth = k > 0.5 ? 0.16 : 0.6 + 0.15 * abs(sh); return P; };
// joke264: the dad tells the joke: talking, an open hand out to the side, grinning, a bob
ACTIONS.joke264 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), w = sin(t * 5);
  if (o.laugh) { reach(P, 'F', [S[0] + 22, S[1] + 52 + 3 * sin(t * 17)], 0.4); P.hF = 'palm'; } else { reach(P, 'F', [S[0] + 44 + 8 * w, S[1] + 22 + 10 * sin(t * 3.5)], 0.5); P.hF = 'open'; } lowB(P); P.head = 0.05 * sin(t * 4) + (o.laugh ? -0.12 + 0.05 * sin(t * 17) : 0);
  P.ex = 'happy'; P.mouth = o.laugh ? 0.6 + 0.15 * abs(sin(t * 17)) : 0.2 + 0.3 * abs(sin(t * 9)); return P; };
// bite264 {bite}: the fist brings the sandwich (drawn at CF by the spec) to his mouth at o.bite, then he chews, grinning
ACTIONS.bite264 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), M0 = mouthOf(P), S = shoulderOf(P), b = o.bite ?? 0.5, near = ss((t - b + 0.4) / 0.3) * (1 - ss((t - b - 0.1) / 0.3));
  reach(P, 'F', [lerp(S[0] + 32, M0[0] + 13, near), lerp(S[1] + 34, M0[1] + 9, near)], 0.6); P.hF = 'fist'; lowB(P);
  P.head += 0.1 * near + 0.03 * sin(t * 5); P.ex = 'happy'; P.mouth = 0.55 * near; P.chew = t > b ? 1 : 0; P.chewT = t; return P; };
// blood264: frozen, eyes wide, cheeks full, a palm at his chin
ACTIONS.blood264 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}); jaw(P, ss(t / 0.25)); lowB(P); P.head = 0.04 + 0.02 * sin(t * 13); P.ex = 'shocked'; P.mouth = 0.05; return P; };
// rush264 {arrive}: runs in (from the door side), stops on the mat, a palm at his chin
ACTIONS.rush264 = (t, o = {}) => { const T0 = o.arrive ?? 0.5; if (t < T0) { const P = ACTIONS.run(t, {}); P.dx = (t - T0) * 200; P.ex = 'scared'; P.mouth = 0.05; jaw(P, 1); return P; }
  const P = ACTIONS.calmWatch(t - T0, {}); jaw(P, 1); lowB(P); P.ex = 'scared'; P.mouth = 0.05; P.head = 0.05; return P; };
// mirror264: at the sink facing the mirror (the lens), mouth wide open (tongue out), scared; both hands low on the counter
ACTIONS.mirror264 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P); reach(P, 'F', [S[0] + 30, S[1] + 58], 0.3); lowB(P, 10);
  P.head = 0.06 + 0.02 * sin(t * 3); P.ex = 'scared'; P.mouth = 0.55 * ss((t - 0.2) / 0.3); return P; };
// napkin264 {look}: seated, the napkin (drawn at CF) held under his chin; at o.look he lowers it to his chest and looks down at it
ACTIONS.napkin264 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), M = mouthOf(P), k = ss((t - (o.look ?? 99)) / 0.3);
  const LK = o.lk || [40, 36]; reach(P, 'F', [lerp(M[0] + 10, S[0] + LK[0], k), lerp(M[1] + 24, S[1] + LK[1], k)], 0.6); P.hF = 'grip'; lowB(P);
  P.head = 0.03 * sin(t * 2) + 0.12 * k; P.ex = k > 0.5 ? 'worried' : 'pain'; P.mouth = 0.05; return P; };
// pat264: on the exam table, a hand at his jaw (V2) or mouth wide open for the doctor (V12, o.open)
ACTIONS.pat264 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1, swing: 0.03 }), S = shoulderOf(P);
  if (o.open) { reach(P, 'F', [S[0] + 30, S[1] + 60], 0.3); P.mouth = 0.6; P.ex = 'scared'; } else { jaw(P, 1); P.mouth = 0.05; P.ex = 'pain'; } reach(P, 'B', [S[0] + 16, S[1] + 64], 0.3);
  P.head = -0.04 + 0.03 * sin(t * 2); return P; };
// doc264: seated on the stool, holds the needle holder up at shoulder height, out in front (away from his face)
ACTIONS.doc264 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1 }), S = shoulderOf(P), k = ss((t - 0.1) / 0.3);
  reach(P, 'F', [S[0] + lerp(28, 50, k), S[1] + lerp(58, 14, k)], 0.8); P.hF = 'grip'; reach(P, 'B', [S[0] + 16, S[1] + 64], 0.3); P.ex = 'neutral'; P.head = 0.04 * sin(t * 2); P.mouth = 0.1; return P; };
// swab264: standing beside the table, a long numbing swab held out at chest height toward his mouth (o.tgt = rig target), small dabs
ACTIONS.swab264 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), T = o.tgt || [S[0] + 56, S[1] + 20], d = 4 * sin(t * 9);
  reach(P, 'F', [T[0] + d, T[1]], 0.6); P.hF = 'grip'; lowB(P); P.ex = 'neutral'; P.head = 0.08; P.mouth = 0.1; return P; };
// sip264: seated at the table, the spoon (drawn at CF) slowly to his mouth, a careful wince
ACTIONS.sip264 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), M0 = mouthOf(P), S = shoulderOf(P), near = 0.5 - 0.5 * cos(min(1, t / 1.2) * 2 * PI);
  reach(P, 'F', [lerp(S[0] + 34, M0[0] + 14, near), lerp(S[1] + 40, M0[1] + 10, near)], 0.6); P.hF = 'fist'; lowB(P);
  P.head = 0.06 * near; P.ex = near > 0.6 ? 'worried' : 'neutral'; P.mouth = 0.25 * near; return P; };
// raise264 {at}: behind the island, about to tell a joke (grin, mouth open); at o.at the hand shoots straight UP like in class (open palm), eager bounce
ACTIONS.raise264 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss((t - (o.at ?? 0.5)) / 0.18), b = 6 * sin(t * 8) * k; P.lean += 0.04 * k * sin(t * 4); P.ry -= 4 * k * abs(sin(t * 4));
  reach(P, 'B', [lerp(S[0] + 16, S[0] + 24, k), lerp(S[1] + 56, S[1] - 60 + b, k)], lerp(0.2, PI - 0.15, k), false); P.hB = 'open'; reach(P, 'F', [S[0] + 26, S[1] + 56], 0.2);
  P.head = -0.03 + 0.02 * sin(t * 4); P.ex = 'happy'; P.mouth = k > 0.5 ? 0.15 : 0.3 + 0.2 * abs(sin(t * 9)); return P; };
// stare264: a flat stare toward the dad, a slow blink, the spoon down
ACTIONS.stare264 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P); reach(P, 'F', [S[0] + 30, S[1] + 52], 0.3); lowB(P);
  const sh = ss((t - 0.5) / 0.2) * (1 - ss((t - 1.5) / 0.25)); P.head = 0.02 * sin(t * 1.5) + 0.09 * sh * sin((t - 0.5) * 9); P.lean += 0.03 * sh * sin((t - 0.5) * 9); P.ex = t > 0.4 ? 'tired' : 'neutral'; P.mouth = 0.02; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const CF = (p, act, o, t0) => (t) => X.jointAt(p, act, t - t0, o, 'CF');
  // ---- word times (exact cloud words) ----
  const tBit = w(1, 'bit'), c1 = w(1, 'needed') - 0.05, c2 = w(2, 'At') - 0.05, c3 = w(2, 'as') - 0.05, tBite = w(2, 'bite'), c4 = w(3, 'bursts') - 0.05, c5 = w(3, 'and') - 0.05, tSlam = w(3, 'slam');
  const c6 = w(4, 'Blood') - 0.05, c7 = w(4, 'runs') - 0.1, c8 = w(4, 'mirror') - 0.05, c9 = w(5, 'cut') - 0.05, tDeep = w(5, 'deep'), c10 = w(6, 'In') - 0.05, c11 = w(6, 'but') - 0.05, tHolds = w(6, 'holds');
  const c12 = w(7, 'At') - 0.05, c13 = w(7, 'stitches') - 0.05, c14 = w(8, 'For') - 0.05, c15 = w(8, 'soup') - 0.05, tGag = w(9, 'Now') - 0.05, tRaise = w(9, 'raise'), c17 = w(9, 'before') - 0.05;
  // ---------- the diner (diner2_a): hero at the centre seat, his dad at the right seat (facing him) ----------
  const DN = 'diner2_a', tb = pt(DN, 'tableTop')[1], cut = { clipBelow: tb - 2 }, pl = pt(DN, 'plate');
  const hero = X.place(DN, 'head', 'hero', 'laugh264', {}, 0.25, 1), zH = X.headZ(hero, 420);
  const dad = X.place(DN, [1250, pt(DN, 'headR')[1], ppm(DN, 'headR')], 'dad', 'joke264', {}, 0.26, -1), zDd = X.headZ(dad, 420);
  const sB = hero.r / 110, sandAt = (p, act, o, t0) => (g, tl, v, t) => { const h = X.jointAt(p, act, t - t0, o, 'CF'); B.burger(g, h[0], h[1] - 0.2 * p.r, sB * 1.1, -0.15); B.fist(g, h[0], h[1], p.r, REAL_CAST.guyA.skin); };
  const platter = (g) => B.burger(g, pl[0] + 0.9 * hero.r, pl[1] - 4, sB * 1.0, 0);
  // ---------- V1 FRAME 0 "This guy bit his tongue so hard," : laughing hard at the booth; on 'bit' the chomp: head snaps, eyes squeeze, hand to the jaw ----------
  const L1 = { chomp: 0.08 }, star1 = (g, tl, v, t) => { const a = ss((t - 0.08) / 0.1) * (1 - ss((t - c1 + 0.3) / 0.3)); if (a > 0) B.painStar(g, hero.hx + 1.35 * hero.r, hero.hy + 0.3 * hero.r, 0.34 * hero.r, a, t); };
  X.tops(0, c1, [(g, a, b, t) => { const k = ss((t - 0.08) / 0.08); if (k <= 0) return; const H = X.jointAt(hero, 'laugh264', t, L1, 'Hd'), r = hero.rh;
    g.fillStyle = '#F06A80'; g.beginPath(); g.ellipse(H[0] + 0.08 * r, H[1] + 0.6 * r, 0.14 * r * k, 0.07 * r, 0, 0, 7); g.fill(); g.lineWidth = 0.025 * r; g.strokeStyle = INK; g.stroke(); }]);
  X.shot(DN, 0, c1, { label: '1 he bites his tongue mid-laugh (frame 0)', cam: X.KC(0, [[0, hero.hx - 0.15 * hero.r, hero.hy + 1.1 * hero.r, zH * 0.97], [c1, hero.hx - 0.15 * hero.r, hero.hy + 1.05 * hero.r, zH * 1.06]]),
    people: [X.who('me', hero, [[0, 'laugh264', L1]], cut)], fore: [layer(DN, 'mid'), platter, star1] });
  // ---------- V2 "he needed stitches. Here's why." (clinic_c flash-forward two-shot): the doctor holds up the needle holder, he holds his jaw ----------
  const CC = 'clinic_c', q2p = seated(CC, 'patHip', 'hero', 'pat264', {}, 1), q2d = seated(CC, 'docHip', 'doc', 'doc264', {}, -1), pa = q2p.p, pd = q2d.p;
  const L2 = min(pa.hx, pd.hx) - 1.7 * pa.r, R2 = max(pa.hx, pd.hx) + 1.8 * pd.r, z2 = min(X.headZ(pa, 300), 960 / (R2 - L2) / 1.02), cx2 = (L2 + R2) / 2, cy2 = (pa.hy + pd.hy) / 2 + 1.0 * pa.r;
  const holder = (p, act, o, t0) => (g, a, b, t) => { const h = X.jointAt(p, act, t - t0, o, 'CF'); B.needleHolder(g, h[0], h[1], p.r / 70, -1.25); };
  X.whip(c1, { dx: 150 });
  X.shot(CC, c1, c2, { label: '2 needed stitches (flash-forward: the needle holder)', cam: X.KC(c1, [[c1, cx2, cy2, z2 * 0.97], [c2, cx2, cy2 - 8, z2 * 1.04]]),
    people: [X.who('doc', pd, [[c1, 'doc264', q2d.o]]), { ...X.who('me', pa, [[c1 - 0.5, 'pat264', q2p.o]]), yaw: 0.6 }] });
  X.tops(c1, c2, [holder(pd, 'doc264', q2d.o, c1)]);
  // ---------- V3 "At a diner, his dad cracks a joke" (dad medium): talking, an open hand out, grinning ----------
  X.whip(c2, { dx: -150 });
  X.shot(DN, c2, c3, { label: '3 at a diner his dad cracks a joke', cam: X.KC(c2, [[c2, dad.hx + 0.2 * dad.r, dad.hy + 1.1 * dad.r, zDd * 0.96], [c3, dad.hx + 0.2 * dad.r, dad.hy + 1.05 * dad.r, zDd * 1.04]]),
    people: [X.who('dad', dad, [[c2 - 0.5, 'joke264', {}]], cut)], fore: [layer(DN, 'mid')] });
  // ---------- V4 "as he takes a bite." (hero medium): the sandwich to his mouth on 'bite' ----------
  const BT = { bite: tBite - c3 + 0.05 };
  X.whip(c3, { dx: 150 });
  X.shot(DN, c3, c4, { label: '4 he takes a bite', cam: X.KC(c3, [[c3, hero.hx + 0.1 * hero.r, hero.hy + 1.0 * hero.r, zH * 1.0], [c4, hero.hx + 0.1 * hero.r, hero.hy + 0.95 * hero.r, zH * 1.07]]),
    people: [X.who('me', hero, [[c3, 'bite264', BT]], cut)], fore: [layer(DN, 'mid'), sandAt(hero, 'bite264', BT, c3)] });
  X.key(c3, c4, 'sandwich', (t) => { const h = X.jointAt(hero, 'bite264', (t ?? c3) - c3, BT, 'CF'), s = 0.5 * hero.r; return [h[0] - s, h[1] - s, h[0] + s, h[1] + s]; });
  // ---------- V5 "He bursts out laughing," (two-shot: the dad bigger = main subject): both crack up ----------
  const x0d = hero.hx - 1.9 * hero.r, x1d = dad.hx + 1.9 * dad.r, zD = min(X.headZ(hero, 330), 1000 / (x1d - x0d));
  X.whip(c4, { dx: -150 });
  X.shot(DN, c4, c5, { label: '5 he bursts out laughing (two-shot)', cam: X.KC(c4, [[c4, (x0d + x1d) / 2, hero.hy + 1.3 * hero.r, zD * 0.98], [c5, (x0d + x1d) / 2, hero.hy + 1.25 * hero.r, zD * 1.05]]),
    people: [X.who('dad', dad, [[c4, 'joke264', { laugh: 1 }]], { ...cut, z: 1 }), X.who('me', hero, [[c4, 'laugh264', {}]], { ...cut, z: 2 })], fore: [layer(DN, 'mid')] });
  // ---------- V6 [board] "and his teeth slam down on his tongue." ----------
  X.whip(c5, { zoom: 0.16 });
  X.board(B.mouthBoard, c5, c6, { label: '6 board: the teeth slam down on his tongue', bg: '#8A1A34', o: { slam: tSlam - c5 + 0.05 }, cam: X.KC(c5, [[c5, 540, 960, 1.0], [c6, 540, 990, 1.07]], false) });
  // ---------- V7 "Blood fills his mouth," (hero, diner, closer): frozen, eyes wide, palm at his chin, one small red drop at the lip ----------
  const z7 = X.headZ(hero, 450);
  X.whip(c6, { dx: 150 });
  X.shot(DN, c6, c7, { label: '7 blood fills his mouth', cam: X.KC(c6, [[c6, hero.hx + 0.2 * hero.r, hero.hy + 0.85 * hero.r, z7 * 0.98], [c7, hero.hx + 0.2 * hero.r, hero.hy + 0.8 * hero.r, z7 * 1.05]]),
    people: [X.who('me', hero, [[c6, 'blood264', {}]], cut)], fore: [layer(DN, 'mid')] });
  X.tops(c6, c7, [(g, a, b, t) => { const M = X.jointAt(hero, 'blood264', t - c6, {}, 'Hd'), r = hero.rh, k = ss((t - c6 - 0.2) / 0.5), x = M[0] + 0.28 * r, y = M[1] + 0.62 * r + 0.12 * r * k;
    if (k > 0) { g.fillStyle = '#C8102E'; g.beginPath(); g.moveTo(x, y - 0.16 * r); g.quadraticCurveTo(x + 0.1 * r, y, x, y + 0.08 * r); g.quadraticCurveTo(x - 0.1 * r, y, x, y - 0.16 * r); g.fill(); } B.sweat(g, M[0], M[1], r, t, -1); }]);
  // ---------- V8 "and he runs to the bathroom" (bath_w wide <= 1.5 s): he runs in from the door side to the mat ----------
  const BW = 'bath_w', RU = { arrive: 0.35 }, p8 = standOn(X, BW, 'mid', 'hero', 'rush264', RU, -1), z8 = X.headZ(p8, 200);
  X.whip(c7, { dx: -150 });
  X.shot(BW, c7, c8, { label: '8 he runs to the bathroom (wide)', cam: X.KC(c7, [[c7, p8.hx + 0.5 * p8.r, p8.hy + 3.2 * p8.r, z8 * 0.98], [c8, p8.hx + 0.2 * p8.r, p8.hy + 3.1 * p8.r, z8 * 1.04]]),
    people: [X.who('me', p8, [[c7, 'rush264', RU]])] });
  // ---------- V9 "mirror." (bath_m, the mirror POV): at the sink, mouth wide open, scared ----------
  const BM = 'bath_m', p9 = standOn(X, BM, 'mir', 'hero', 'mirror264', {}, 1), z9 = X.headZ(p9, 420);
  X.whip(c8, { dx: 150 });
  X.shot(BM, c8, c9, { label: '9 at the mirror, mouth open', cam: X.KC(c8, [[c8, p9.hx - 0.2 * p9.r, p9.hy + 1.5 * p9.r, z9 * 0.97], [c9, p9.hx - 0.2 * p9.r, p9.hy + 1.45 * p9.r, z9 * 1.05]]),
    people: [X.who('me', p9, [[c8, 'mirror264', {}]])], fore: [layer(BM, 'vanity')] });
  // ---------- V10 [board] "The cut is deep and gaping." (the mirror close: the cut opens) ----------
  X.whip(c9, { zoom: 0.16 });
  X.board(B.cutBoard, c9, c10, { label: '10 board: the cut is deep and gaping', bg: '#1FA8A0', o: { open: tDeep - c9, skin: REAL_CAST.guyA.skin }, cam: X.KC(c9, [[c9, 540, 960, 1.0], [c10, 540, 940, 1.06]], false) });
  // ---------- V11 "In the car, he holds a napkin on it," (car_p, passenger medium): the napkin under his chin ----------
  const CP = 'car_p', N11 = { look: 99 }, q11 = sit(CP, carRider(X, CP, 'hero', -1, 'napkin264', N11)), p11 = q11.p, z11 = X.headZ(p11, 420);
  const nap = (p, act, o, t0, kf) => (g, a, b, t) => { const h = X.jointAt(p, act, t - t0, o, 'CF'); B.forearm(g, [h[0] + 0.05 * p.r, h[1] + 1.1 * p.r], h, p.r, REAL_CAST.guyA.skin); B.napkin(g, h[0], h[1] - 0.22 * p.r, p.r / 110, kf(t), t); B.fist(g, h[0], h[1], p.r, REAL_CAST.guyA.skin); };
  X.whip(c10, { dx: -150 });
  X.shot(CP, c10, c11, { label: '11 in the car he holds a napkin on it', cam: X.KC(c10, [[c10, p11.hx, p11.hy + 0.35 * p11.r, z11 * 0.97], [c11, p11.hx, p11.hy + 0.3 * p11.r, z11 * 1.05]]),
    people: [X.who('me', p11, [[c10 - 0.5, 'napkin264', q11.o]])], fore: [layer(CP, 'dash')] });
  X.tops(c10, c11, [nap(p11, 'napkin264', q11.o, c10 - 0.5, (t) => 0.15 + 0.3 * ss((t - tHolds) / 1.0))]);
  // ---------- V12 "but it keeps bleeding." (car_ps profile): he lowers the napkin, the red spot spreads, he stares at it ----------
  const CS = 'car_ps', N12 = { look: 0.15, lk: [30, -2] }, q12 = sit(CS, carRider(X, CS, 'hero', -1, 'napkin264', N12)), p12 = q12.p, z12 = X.headZ(p12, 400);
  X.whip(c11, { dx: 150 });
  X.shot(CS, c11, c12, { label: '12 but it keeps bleeding (profile)', cam: X.KC(c11, [[c11, p12.hx - 0.9 * p12.r, p12.hy + 1.5 * p12.r, z12 * 0.97], [c12, p12.hx - 0.9 * p12.r, p12.hy + 1.45 * p12.r, z12 * 1.05]]),
    people: [X.who('me', p12, [[c11, 'napkin264', q12.o]])], fore: [layer(CS, 'console')] });
  X.tops(c11, c12, [nap(p12, 'napkin264', q12.o, c11, (t) => 0.45 + 0.55 * ss((t - c11 - 0.3) / 1.0))]);
  // ---------- V13 "At the ER, the doctor numbs his tongue and" (clinic_c): the doctor stands beside him with a long numbing swab, he opens wide ----------
  const q13 = seated(CC, 'patHip', 'hero', 'pat264', { open: 1 }, 1), p13 = q13.p, M13 = X.jointAt(p13, 'pat264', 0, q13.o, 'Hd');
  const pD = X.place(CC, [p13.hx + 2.5 * p13.r, p13.hy - 0.15 * p13.r, ppm(CC, 'patHead')], 'doc', 'swab264', {}, 0.25, -1);
  const tgtW = [M13[0] + 1.2 * p13.r, M13[1] + 0.75 * p13.r], SW = { tgt: [(tgtW[0] - pD.x) / (pD.sc * pD.f), (tgtW[1] - pD.y) / pD.sc] };
  const L13 = p13.hx - 1.7 * p13.r, R13 = pD.hx + 1.7 * pD.r, z13 = min(X.headZ(p13, 340), 960 / (R13 - L13)), cx13 = (L13 + R13) / 2, cy13 = (p13.hy + pD.hy) / 2 + 1.0 * p13.r;
  X.whip(c12, { dx: -150 });
  X.shot(CC, c12, c13, { label: '13 at the ER the doctor numbs his tongue', cam: X.KC(c12, [[c12, cx13, cy13, z13 * 0.97], [c13, cx13, cy13 - 6, z13 * 1.04]]),
    people: [X.who('doc', pD, [[c12, 'swab264', SW]]), { ...X.who('me', p13, [[c12, 'pat264', q13.o]]), yaw: 0.5 }] });
  X.tops(c12, c13, [(g, a, b, t) => { const h = X.jointAt(pD, 'swab264', t - c12, SW, 'CF'), r = pD.r, dx = -1, x1 = h[0] + dx * 0.75 * r, y1 = h[1] - 0.1 * r;
    g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.09 * r; g.beginPath(); g.moveTo(h[0], h[1]); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = '#F4F1EA'; g.lineWidth = 0.05 * r; g.stroke();
    g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(x1, y1, 0.09 * r, 0.06 * r, 0.1, 0, 7); g.fill(); g.lineWidth = 0.025 * r; g.strokeStyle = INK; g.stroke(); }]);
  // ---------- V14 [board] "stitches it shut." ----------
  X.whip(c13, { zoom: 0.16 });
  X.board(B.stitchBoard, c13, c14, { label: '14 board: he stitches it shut', bg: '#2A3AA8', o: { dur: c14 - c13 - 0.15, skin: REAL_CAST.guyA.skin }, cam: X.KC(c13, [[c13, 540, 960, 1.0], [c14, 540, 940, 1.06]], false) });
  // ---------- V15 "For a week, he eats only" (kitchen_b, seated at the table): a careful spoonful of soup, a wince ----------
  const KB = 'kitchen_b', q15 = seated(KB, 'seatHip', 'hero', 'sip264', {}, 1), p15 = q15.p, z15 = X.headZ(p15, 420), sS = p15.r / 190, bowlB = [p15.hx + 1.7 * p15.r, pt(KB, 'plate')[1] + 8];
  const tbK = pt(KB, 'table')[1], spoon = (g, a, b, t) => { const h = X.jointAt(p15, 'sip264', t - c14, q15.o, 'CF'), r = p15.r; g.save(); g.beginPath(); g.rect(-9999, -9999, 29999, tbK + 9999 - 6); g.clip(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.1 * r; g.beginPath(); g.moveTo(h[0], h[1]); g.lineTo(h[0] + 0.45 * r, h[1] - 0.18 * r); g.stroke();
    g.strokeStyle = '#D8DEE6'; g.lineWidth = 0.06 * r; g.stroke(); g.fillStyle = '#D8DEE6'; g.beginPath(); g.ellipse(h[0] + 0.52 * r, h[1] - 0.21 * r, 0.12 * r, 0.07 * r, -0.4, 0, 7); g.fill(); g.lineWidth = 0.025 * r; g.strokeStyle = INK; g.stroke(); g.restore(); };
  X.whip(c14, { dx: -150 });
  X.shot(KB, c14, c15, { label: '15 for a week he eats only soup', cam: X.KC(c14, [[c14, p15.hx + 0.6 * p15.r, p15.hy + 1.25 * p15.r, z15 * 0.97], [c15, p15.hx + 0.6 * p15.r, p15.hy + 1.2 * p15.r, z15 * 1.04]]),
    people: [X.who('me', p15, [[c14, 'sip264', q15.o]])], fore: [layer(KB, 'mid'), (g, tl, v, t) => B.soupSet(g, bowlB[0], bowlB[1], sS, t, 1)] });
  X.tops(c14, c15, [spoon]);
  // ---------- V16 "soup and ice cream." (kitchen_b insert, nobody): the soup bowl + the ice-cream cup, steam, a push ----------
  X.whip(c15, { zoom: 0.14 });
  X.shot(KB, c15, tGag, { label: '16 soup and ice cream (insert)', cam: X.KC(c15, [[c15, bowlB[0] + 125 * sS, bowlB[1] - 140 * sS, 760 / (500 * sS)], [tGag, bowlB[0] + 125 * sS, bowlB[1] - 140 * sS, 840 / (500 * sS)]]), people: [],
    fore: [layer(KB, 'mid'), (g, tl, v, t) => B.soupSet(g, bowlB[0], bowlB[1], sS, t)] });
  X.key(c15, tGag, 'soup', () => [bowlB[0] - 125 * sS, bowlB[1] - 360 * sS, bowlB[0] + 300 * sS, bowlB[1] + 6 * sS]);
  // ---------- V17 THE GAG, HARD CUT (music stops, low hit) "Now his dad has to raise his hand" (kitchen2_i): behind the island, his hand shoots UP like in class ----------
  const KI = 'kitchen2_i', clipK = pt(KI, 'islandBack')[1] - 4, ppK = ppm(KI, 'islandHead'), pK0 = X.place(KI, 'islandHead', 'dad', 'raise264', {}, 0.25, 1);
  const RA = { at: tRaise - tGag }, dK = X.place(KI, [pK0.hx + 0.9 * pK0.r, clipK - 3.1 * pK0.r, ppK], 'dad', 'raise264', RA, 0.25, -1), zK = X.headZ(dK, 400);
  X.shot(KI, tGag, c17, { label: '17 gag: now his dad raises his hand like in class', cam: X.KC(tGag, [[tGag, dK.hx + 0.35 * dK.r, dK.hy + 0.5 * dK.r, zK * 0.97], [c17, dK.hx + 0.35 * dK.r, dK.hy + 0.45 * dK.r, zK * 1.04]]),
    people: [X.who('dad', dK, [[tGag, 'raise264', RA]], { clipBelow: clipK })], fore: [layer(KI, 'island')] });
  // ---------- V18 "before telling a joke at dinner." (kitchen2_i two-shot, the hero bigger): the dad waits, hand up; the hero stares flat, soup in front ----------
  const hK = X.place(KI, [dK.hx - 3.3 * dK.r, clipK - 3.15 * dK.r, ppK], 'hero', 'stare264', {}, 0.265, 1), RA2 = { at: -1 };
  const L18 = hK.hx - 1.6 * hK.r, R18 = dK.hx + 1.6 * dK.r, z18 = min(X.headZ(hK, 360), 1000 / (R18 - L18)), cx18 = (L18 + R18) / 2, cy18 = (hK.hy + dK.hy) / 2 + 0.55 * hK.r;
  X.whip(c17, { dx: -120 });
  X.shot(KI, c17, END, { label: '18 gag: before telling a joke at dinner (two-shot)', cam: X.KC(c17, [[c17, cx18, cy18, z18 * 0.98], [END, cx18, cy18 - 6, z18 * 1.04]]),
    people: [X.who('dad', dK, [[c17, 'raise264', RA2]], { clipBelow: clipK }), { ...X.who('me', hK, [[c17, 'stare264', {}]], { clipBelow: clipK }), yaw: 0.7 }],
    fore: [layer(KI, 'island'), (g, tl, v, t) => B.soupSet(g, hK.hx + 0.2 * hK.r, clipK + 0.35 * hK.r, hK.r / 210, t)] });
  // ---------- plates: the diner neon over the contest banner, the ER sign in the clinic; seats ----------
  regPlate(DN, (g, tl, v, so, t) => { B.neonCover(g, pt(DN, 'banner'), t); (SE[DN] || []).forEach((f) => f()); });
  regPlate(CC, (g, tl, v, so, t) => { B.erSign(g, 840, 600, 0.8, t); (SE[CC] || []).forEach((f) => f()); });
  for (const a of ANG) if (a !== DN && a !== CC) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done: <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['tongue', 'stitches', 'diner', 'dad', 'joke', 'bite', 'laughing', 'teeth', 'tongue.', 'blood', 'bathroom', 'deep', 'gaping', 'napkin', 'bleeding', 'er', 'numbs', 'week', 'soup', 'ice', 'cream', 'hand', 'joke'], yAt: () => 1480 });
  X.sf(tBit + 0.03, 'pop', -12); X.sf(c1 - 0.1, 'whoosh', -12); X.sf(c5 - 0.1, 'whoosh', -11); X.sf(tSlam + 0.05, 'thump', -7); X.sf(c7 + 0.05, 'whoosh', -13);
  X.sf(tDeep, 'lowhit', -14); X.sf(c13 - 0.1, 'whoosh', -12); X.sf(c13 + 0.3, 'ding', -16); X.sf(tGag, 'lowhit', -9); X.sf(tRaise + 0.05, 'boing', -14);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c2, c5, 'room'], [c12, c13, 'ward']] });
}
