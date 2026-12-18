// kit/wide/v3l261.js (W3g 12-18): s261 "What If You Ate Your Vegetables". From kit/lib/spec-skeleton.js (U1) + the v3l210 (diner2_a), v3l231 (er2 + clinic_c),
// v3l255 (bed / bath / clinic two-shot), v3l206p (living_b) patterns. Shot list: Videos\Powerbound\shorts-v3\READY-1218\s261-SHOTLIST.md.
// Real look: hero guyB (s1, blond quiff) in a green tee; friend guyE (s5, buzz + goatee, purple tee: clearly different); doctor docB.
// In bed: bed.js draws the body (shoulders + arms on the blanket). Place budget: diner ~28%, ER ~15%, bath ~13%, bed ~5%, clinic ~5%, living ~9%, boards ~25%.
// No board in 0-3 s, never 2 boards in a row. No orbit (no library orbit fits a 2-2.5 s action beat here; living_orb needs >= 2 s on the couch).
import { S0, ss, cl, lerp, glow, pt, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, holdAt, headOf, mouthOf } from './people.js';
import { addProp } from '../lib/acts.js';
import * as B from '../lib/boards261.js';
const ANG = ['diner2_a', 'er2_a', 'bath_m', 'bath_s', 'bed_teen_b', 'clinic_c', 'er2_w', 'living_a_day', 'living_b_day'];
const X = await S0('s261-ate-his-vegetables', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.hero = { ...REAL_CAST.guyB, kind: 'tee', top: '#4DB84A', pants: '#2A2E5A' };   // never change skin for a gag
CAST.pal = { ...REAL_CAST.guyE };
CAST.doc = { ...REAL_CAST.docB };
addProp('forkSalad261', 7, 'w', { rot: -2.3, use: [5, 0], band: 2, draw: B.forkSaladDraw });
addProp('bacon261', 6, 'w', { rot: -PI / 2, use: [-8, 0], band: 3, draw: B.baconDraw });
// ---- acts ----
// nope261: behind the table, an open palm pushes the burger away (arm from the shoulder, out to the side), head shakes, a proud grin
ACTIONS.nope261 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss((t - (o.at ?? 0.3)) / 0.25);
  reach(P, 'F', [S[0] + lerp(26, 50, k), S[1] + lerp(56, 26, k)], 0.4); P.hF = k > 0.3 ? 'palm' : 'open'; reach(P, 'B', [S[0] + 14, S[1] + 60], 0.2);
  P.head = 0.09 * k * sin((t - (o.at ?? 0.3)) * 10) * (1 - ss((t - (o.at ?? 0.3) - 0.9) / 0.3)); P.lean -= 0.04 * k; P.ex = 'happy'; P.mouth = 0.18; return P; };
// inspect261: the fork with lettuce held up in front at chest height, chewing happily
ACTIONS.inspect261 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P); holdAt(P, 'F', 'forkSalad261', [S[0] + 40, S[1] + 12], -0.5);
  reach(P, 'B', [S[0] + 14, S[1] + 62], 0.2); P.ex = 'happy'; P.chew = 1; P.chewT = t; P.mouth = 0.08; P.head = 0.04 * sin(t * 3); return P; };
// sick261 (bed): on the pillow, in pain, tossing; tired: the same, calmer, sweaty
ACTIONS.sick261 = (t, o = {}) => { const P = ACTIONS.bedHead(t, { ex: o.ex || 'pain', lookAt: [[0, 0]] }); P.head += (o.amp ?? 0.12) * sin(t * 3.6); P.lean += 0.04 * sin(t * 3.6 + 1); P.mouth = (o.mouth ?? 0.3) + 0.15 * max(0, sin(t * 5)); return P; };
// pat261: on the exam table, hands on his knees, worried, looking at the cup
ACTIONS.pat261 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1, swing: 0.03 }), S = shoulderOf(P); reach(P, 'F', [S[0] + 30, S[1] + 60], 0.3); reach(P, 'B', [S[0] + 16, S[1] + 64], 0.3);
  P.head = -0.06 + 0.03 * sin(t * 2); P.ex = 'worried'; P.mouth = 0.2; return P; };
// doc261: on the stool, holds the sample cup up at shoulder height (out in front, away from her face), frowning
ACTIONS.doc261 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1 }), S = shoulderOf(P), k = ss((t - 0.15) / 0.35);
  reach(P, 'F', [S[0] + lerp(28, 50, k), S[1] + lerp(58, 14, k)], 0.8); P.hF = 'grip'; reach(P, 'B', [S[0] + 16, S[1] + 64], 0.3); P.ex = 'worried'; P.head = 0.04 * sin(t * 2); P.mouth = 0.12; return P; };
// couch261: on the couch, wrapped up, tired, then a small smile at the doorbell (looks toward the door)
ACTIONS.couch261 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P); reach(P, 'F', [S[0] + 26, S[1] + 56], 0.3); reach(P, 'B', [S[0] + 16, S[1] + 60], 0.3);
  P.head = 0.05 * sin(t * 1.5) + (t > (o.at ?? 0.5) ? -0.08 : 0); P.ex = t > (o.at ?? 0.5) ? 'curious' : 'tired'; P.mouth = 0.1; return P; };
// chomp261: the friend holds the bacon cheeseburger in one hand at his mouth, big bites (bite = 0..1 cycle every o.gap s), chewing, happy
ACTIONS.chomp261 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), gp = o.gap ?? 1.0, ph = (((t - (o.at ?? 0.3)) % gp) + gp) % gp / gp, near = ss(1 - abs(ph - 0.35) / 0.3), M0 = mouthOf(P), S = shoulderOf(P);
  P.head = 0.06 + 0.12 * near; P.lean += 0.04 * near; holdAt(P, 'F', 'bacon261', [lerp(M0[0] + 22, M0[0] + 13, near), lerp(M0[1] + 12, M0[1] + 4, near)], 0); P.grips.push({ side: 'F', name: 'bacon261' });
  reach(P, 'B', [S[0] + 14, S[1] + 60], 0.2); P.mouth = 0.7 * ss((near - 0.4) / 0.4) * (ph < 0.35 ? 1 : 0); P.chew = ph > 0.4 ? 1 : 0; P.chewT = t; P.ex = 'happy'; return P; };
// cramp261: seated on the toilet lid, both hands pressed on the belly, hunched forward in pain, rocking
ACTIONS.cramp261 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1, swing: 0 }), k = ss(t / 0.3), rk = sin(t * 2 * PI * 0.9);
  P.lean += (0.38 + 0.05 * rk) * k; P.head = 0.04 * rk * k;   // this seat's base pose leans back ~0.4: +0.38 = hunched over (lean first, then the hands)
  const Hp = [P.rx, P.ry]; reach(P, 'F', [Hp[0] + 16, Hp[1] - 24], 0.5, false); reach(P, 'B', [Hp[0] + 8, Hp[1] - 20], 0.5, false); P.hF = P.hB = 'palm';
  P.ex = 'pain'; P.mouth = 0.25 + 0.1 * max(0, rk); return P; };
// dbl261 {at}: standing at the sink, at 'double' he folds forward (lean first), both palms pressed on the belly (hip-relative targets), pain
ACTIONS.dbl261 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), k = ss((t - (o.at ?? 0.3)) / 0.3), rk = sin(t * 2 * PI * 0.8);
  P.lean += (0.34 + 0.04 * rk) * k; P.head += 0.1 * k; const Hp = [P.rx, P.ry];
  reach(P, 'F', [Hp[0] + lerp(8, 18, k), Hp[1] - lerp(30, 26, k)], 0.6, false); reach(P, 'B', [Hp[0] + lerp(2, 10, k), Hp[1] - lerp(28, 22, k)], 0.6, false); P.hF = P.hB = k > 0.3 ? 'palm' : 'open';
  P.ex = k > 0.3 ? 'pain' : 'worried'; P.mouth = 0.15 + 0.25 * k; return P; };
// present261: the friend standing beside the couch holds the salad bowl at his chest with both hands (hands at the bowl's sides), beaming, a small bounce
ACTIONS.present261 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}); P.lean += 0.02; const S = shoulderOf(P), b = 2 * sin(t * 6) * (1 - ss((t - 0.8) / 0.4));
  reach(P, 'F', [S[0] + 54, S[1] + 40 + b], 0.5); reach(P, 'B', [S[0] + 20, S[1] + 44 + b], 0.3); P.hF = P.hB = 'grip'; P.ex = 'happy'; P.mouth = 0.3; return P; };
// stare261: on the couch, a dead stare at the salad, a slow blink + a twitch
ACTIONS.stare261 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P); reach(P, 'F', [S[0] + 26, S[1] + 56], 0.3); reach(P, 'B', [S[0] + 16, S[1] + 60], 0.3);
  P.head = 0.02 * sin(t * 13) * ss((t - 0.9) / 0.1); P.ex = t > 0.35 ? 'shocked' : 'neutral'; P.mouth = t > 0.35 ? 0.12 : 0.05; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const lieMe = (p, t0, act, o) => ({ ...X.who('me', p, [[t0, act, o]], { clipBelow: p.hy + 0.95 * p.r }), front: true });
  // ---- word times (exact cloud words) ----
  const c1 = w(1, 'almost') - 0.05, c2 = w(2, 'At') - 0.05, c3 = w(2, 'and') - 0.05, tSkip = w(2, 'skips'), c4 = w(3, 'But') - 0.05, c5 = w(3, 'germs') - 0.05, c6 = w(4, 'Days') - 0.05, tDbl = w(4, 'double');
  const c7 = w(4, 'and') - 0.05, c8 = w(5, 'Inside') - 0.05, c9 = w(5, 'leaks') - 0.05, c10 = w(6, 'The') - 0.05, c11 = w(6, 'and') - 0.05, c12 = w(7, 'In') - 0.05, c13 = w(7, 'while') - 0.05;
  const tGag = w(8, 'Back') - 0.05, c15 = w(8, 'friend') - 0.05, c16 = w(8, 'drops') - 0.05;
  // ---------- the diner (diner2_a): hero at the centre seat, his friend at the right seat ----------
  const DN = 'diner2_a', tb = pt(DN, 'tableTop')[1], cut = { clipBelow: tb - 2 };
  const EAT = { prop: 'forkSalad261', bites: 2, gap: 1.0 }, hero = X.place(DN, 'head', 'hero', 'eat', EAT, 0.25, 1), zH = X.headZ(hero, 420), sB = hero.r / 110;
  const pal = X.place(DN, [1250, 1310, 1310], 'pal', 'chomp261', {}, 0.25, -1);
  const bowlAt = [hero.hx + 1.25 * hero.r, tb + 6];
  const bowl = (germs = 0) => (g, tl, v, t) => B.saladBowl(g, bowlAt[0], bowlAt[1], sB, t, { germs });
  const bowlBox = () => [bowlAt[0] - 152 * sB, bowlAt[1] - 200 * sB, bowlAt[0] + 152 * sB, bowlAt[1] + 8 * sB];
  // ---------- V1 FRAME 0 "This guy ate his vegetables": forking up a big salad, bite + chew, creep in ----------
  X.shot(DN, 0, c1, { label: '1 he eats his vegetables (frame 0)', cam: X.KC(0, [[0, hero.hx + 0.35 * hero.r, hero.hy + 1.15 * hero.r, zH * 0.97], [c1, hero.hx + 0.35 * hero.r, hero.hy + 1.1 * hero.r, zH * 1.05]]),
    people: [X.who('me', hero, [[-0.6, 'eat', EAT]], cut)], fore: [layer(DN, 'mid'), bowl()] });
  X.key(0, c1, 'bowl', bowlBox);
  // ---------- V2 "and almost died. Here's why." (er2_a, flash-forward): in the ER bed, in pain, the monitor alarm ----------
  const EA = 'er2_a', SK = { ex: 'pain' }, pA = X.place(EA, 'head', 'hero', 'sick261', SK, 0.25, 1), zA = X.headZ(pA, 390), mon = pt(EA, 'monitor');
  X.whip(c1, { dx: 150 });
  X.shot(EA, c1, c2, { label: '2 almost died: the ER bed (flash-forward)', cam: X.KC(c1, [[c1, pA.hx + 0.5 * pA.r, pA.hy + 0.25 * pA.r, zA * 0.97], [c2, pA.hx + 0.45 * pA.r, pA.hy + 0.2 * pA.r, zA * 1.06]]),
    people: [lieMe(pA, c1 - 1, 'sick261', SK)], fore: [layer(EA, 'blanket'), layer(EA, 'rails'), (g, tl, v, t) => glow(g, mon[0], mon[1], 260, 'rgba(255,60,50,0.9)', 0.35 + 0.25 * (sin(t * 12) > 0 ? 1 : 0))] });
  // ---------- V3 "At a diner, he skips the burger" (diner two-shot): the friend chomps a bacon burger, he waves it off with an open palm ----------
  const NO = { at: tSkip - c2 + 0.05 }, PE = { gap: 1.1 }, x0d = hero.hx - 1.9 * hero.r, x1d = pal.hx + 1.9 * pal.r, zD = min(X.headZ(hero, 330), 1000 / (x1d - x0d));
  X.whip(c2, { dx: -150 });
  X.shot(DN, c2, c3, { label: '3 he skips the burger (friend chomps one)', cam: X.KC(c2, [[c2, (x0d + x1d) / 2, hero.hy + 1.3 * hero.r, zD * 0.98], [c3, (x0d + x1d) / 2, hero.hy + 1.25 * hero.r, zD * 1.04]]),
    people: [X.who('pal', pal, [[c2 - 0.45, 'chomp261', PE]], { ...cut, z: 1 }), X.who('me', hero, [[c2, 'nope261', NO]], { ...cut, z: 2 })], fore: [layer(DN, 'mid')] });
  // ---------- V4 "and orders a salad to be healthy." (insert, nobody): the big salad lands on the table, sparkles ----------
  const drop = (t) => { const k = ss((t - c3 - 0.15) / 0.35); return bowlAt[1] - 420 * sB * (1 - k) - 30 * sB * sin(PI * cl((t - c3 - 0.5) / 0.25)); };
  X.whip(c3, { zoom: 0.14 });
  X.shot(DN, c3, c4, { label: '4 he orders a salad (insert: it lands)', cam: X.KC(c3, [[c3, bowlAt[0], bowlAt[1] - 120 * sB, 1.9], [c4, bowlAt[0], bowlAt[1] - 125 * sB, 2.05]]), people: [],
    fore: [layer(DN, 'mid'), (g, tl, v, t) => { B.saladBowl(g, bowlAt[0], drop(t), sB, t); const sp = ss((t - c3 - 0.5) / 0.2) * (1 - ss((t - c4 + 0.6) / 0.5)); for (let i = 0; i < 6; i++) { const a = i * 1.05 + t * 1.5; glow(g, bowlAt[0] + cos(a) * 200 * sB, bowlAt[1] - 150 * sB + sin(a) * 110 * sB, 40 * sB, 'rgba(255,250,170,0.95)', 0.9 * sp); } }] });
  X.key(c3 + 0.5, c4, 'bowl', bowlBox);
  // ---------- V5 "But the lettuce" (hero medium): the forkful held up, a push onto it, little germs wiggle on the leaf ----------
  const pF = X.jointAt(hero, 'inspect261', 0.5, {}, 'CF'), zF = X.headZ(hero, 400);
  X.whip(c4, { dx: 150 });
  X.shot(DN, c4, c5, { label: '5 but the lettuce (germs on his fork)', cam: X.KC(c4, [[c4, (hero.hx + pF[0]) / 2, hero.hy + 0.9 * hero.r, zF * 0.98], [c5, (hero.hx + 2 * pF[0]) / 3, (hero.hy + pF[1]) / 2 + 0.3 * hero.r, zF * 1.12]]),
    people: [X.who('me', hero, [[c4 - 0.5, 'inspect261', {}]], cut)], fore: [layer(DN, 'mid'), bowl(1)] });
  // ---------- V6 [board] "carries germs from dirty farm water." ----------
  X.whip(c5, { zoom: 0.16 });
  X.board(B.farmBoard, c5, c6, { label: '6 board: germs from dirty farm water', bg: '#6EC6FF', cam: X.KC(c5, [[c5, 540, 960, 1.0], [c6, 540, 1000, 1.07]], false) });
  // ---------- V7 "Days later, cramps double him over," (bath_m, the mirror): he doubles over at the sink, both hands on his belly ----------
  const BM = 'bath_m', O7 = { at: tDbl - c6 }, p7 = standOn(X, BM, 'mir', 'hero', 'dbl261', O7, 1), z7 = X.headZ(p7, 420);
  X.whip(c6, { dx: -150 });
  X.shot(BM, c6, c7, { label: '7 days later cramps double him over (sink)', cam: X.KC(c6, [[c6, p7.hx - 0.2 * p7.r, p7.hy + 1.5 * p7.r, z7 * 0.97], [c7, p7.hx - 0.1 * p7.r, p7.hy + 1.55 * p7.r, z7 * 1.04]]),
    people: [X.who('me', p7, [[c6, 'dbl261', O7]])], fore: [layer(BM, 'vanity')] });
  // ---------- V8 "and he can't leave the bathroom." (bath_s): hunched on the closed toilet lid, clutching his belly, rocking ----------
  const BS = 'bath_s', O8 = { dangle: 1 }, q8 = seated(BS, 'loHip', 'hero', 'cramp261', O8, -1), p8 = q8.p, z8 = X.headZ(p8, 340);
  X.whip(c7, { dx: 150 });
  X.shot(BS, c7, c8, { label: "8 he can't leave the bathroom (toilet lid)", cam: X.KC(c7, [[c7, p8.hx - 0.4 * p8.r, p8.hy + 2.0 * p8.r, z8 * 0.97], [c8, p8.hx - 0.4 * p8.r, p8.hy + 1.95 * p8.r, z8 * 1.04]]),
    people: [X.who('me', p8, [[c7 - 0.2, 'cramp261', q8.o]])] });
  // ---------- V9 [board] "Inside his gut, the germs make a poison that" ----------
  X.whip(c8, { zoom: 0.16 });
  X.board(B.gutBoard, c8, c9, { label: '9 board: the germs make a poison that leaks into the blood', bg: '#A83A52', cam: X.KC(c8, [[c8, 540, 960, 1.0], [c9, 540, 1040, 1.08]], false) });
  // ---------- V10 "leaks into his blood." (bed_teen_b): limp in bed, sweating; an in-scene cutaway: poison specks in his blood ----------
  const BB = 'bed_teen_b', LO = { ex: 'tired', amp: 0.05, mouth: 0.15 }, p10 = X.place(BB, 'lieHead', 'hero', 'sick261', LO, 0.25, 1), z10 = X.headZ(p10, 400);
  const cx10 = p10.hx + 0.5 * p10.r, cy10 = p10.hy + 1.1 * p10.r, bub = [cx10 + 0.2 * 1080 / z10, cy10 - 0.27 * 1920 / z10], bR = 0.17 * 1080 / z10;
  X.whip(c9, { dx: 150 });
  X.shot(BB, c9, c10, { label: '10 the poison leaks into his blood (limp in bed + cutaway)', cam: X.KC(c9, [[c9, cx10, cy10, z10 * 0.97], [c10, cx10, cy10 - 5, z10 * 1.04]]),
    people: [lieMe(p10, c9 - 0.5, 'sick261', LO)], fore: [layer(BB, 'blanket'), (g, tl, v, t) => B.bloodBubble(g, bub[0], bub[1], bR, t, p10.hx + 0.6 * p10.r, p10.hy + 1.5 * p10.r, ss((t - c9 - 0.05) / 0.25))] });
  X.tops(c9, c10, [(g, a, b, t) => B.sweat(g, p10.hx, p10.hy, p10.r, t, -1)]);
  // ---------- V11 [board] "The poison wrecks his kidneys," ----------
  X.whip(c10, { zoom: 0.16 });
  X.board(B.kidneyBoard, c10, c11, { label: '11 board: the poison wrecks his kidneys', bg: '#2C2A6A', o: { mode: 'hurt' }, cam: X.KC(c10, [[c10, 540, 980, 1.0], [c11, 540, 1000, 1.06]], false) });
  // ---------- V12 "and he barely pees at all." (clinic_c two-shot): the doctor holds up a sample cup with a few drops, he looks worried ----------
  const CC = 'clinic_c', q12p = seated(CC, 'patHip', 'hero', 'pat261', {}, 1), q12d = seated(CC, 'docHip', 'doc', 'doc261', {}, -1), pa = q12p.p, pd = q12d.p;
  const L12 = min(pa.hx, pd.hx) - 1.7 * pa.r, R12 = max(pa.hx, pd.hx) + 1.8 * pd.r, z12 = min(X.headZ(pa, 270), 960 / (R12 - L12) / 1.02), cx12 = (L12 + R12) / 2, cy12 = (pa.hy + pd.hy) / 2 + 1.0 * pa.r;
  const cupF = (t) => X.jointAt(pd, 'doc261', t - c11, q12d.o, 'CF');
  X.whip(c11, { dx: -150 });
  X.shot(CC, c11, c12, { label: '12 he barely pees (the doctor holds up a near-empty cup)', cam: X.KC(c11, [[c11, cx12, cy12, z12 * 0.97], [c12, cx12, cy12 - 8, z12 * 1.02]]),
    people: [X.who('doc', pd, [[c11, 'doc261', q12d.o]]), { ...X.who('me', pa, [[c11, 'pat261', q12p.o]]), yaw: 0.6 }] });
  X.tops(c11, c12, [(g, a, b, t) => { const h = cupF(t); B.cupDraw(g, h[0], h[1] - 0.25 * pd.r, 0.55 * pd.r / 40); }]);
  // ---------- V13 "In the hospital, a machine cleans his blood" (er2_w): in bed, the blood machine beside him (tubes to his arm), the nurse checks it ----------
  const EW = 'er2_w', RE = { ex: 'tired', amp: 0.04, mouth: 0.1 }, pW = X.place(EW, 'head', 'hero', 'sick261', RE, 0.25, 1), nurP = pt(EW, 'nurse');
  const sd = nurP[0] < pW.hx ? 1 : -1, chest = pt(EW, 'chest'), mX = pW.hx + sd * 2.4 * pW.r, mY = pW.hy + 1.9 * pW.r, mS = 4.2 * pW.r / 360, tubeTo = [pW.hx - 0.3 * sd * pW.r, pW.hy + 2.9 * pW.r];
  const xa = min(pW.hx - 1.8 * pW.r, mX - 100 * mS - 0.4 * pW.r), xb = max(pW.hx + 1.8 * pW.r, mX + 100 * mS + 0.4 * pW.r), zW = min(X.headZ(pW, 330), 1000 / (xb - xa)), cxW = (xa + xb) / 2, cyW = pW.hy + 1.2 * pW.r;
  X.whip(c12, { dx: 150 });
  X.shot(EW, c12, c13, { label: '13 the hospital: a machine cleans his blood', cam: X.KC(c12, [[c12, cxW, cyW, zW * 0.97], [c13, cxW, cyW - 8, zW * 1.04]]),
    people: [lieMe(pW, c12 - 1, 'sick261', RE)],
    fore: [(g, tl, v, t) => B.machine(g, mX, mY, mS, t, { part: 'body' }), layer(EW, 'mid'), (g, tl, v, t) => B.machine(g, mX, mY, mS, t, { part: 'tubes', to: tubeTo })] });
  // ---------- V14 [board] "while his kidneys heal." ----------
  X.whip(c13, { zoom: 0.16 });
  X.board(B.kidneyBoard, c13, tGag, { label: '14 board: his kidneys heal', bg: '#2C2A6A', o: { mode: 'heal' }, cam: X.KC(c13, [[c13, 540, 1000, 1.04], [tGag, 540, 980, 1.1]], false) });
  // ---------- V15 "Back home," (living_a_day): on the couch, tired; the doorbell, he looks up ----------
  const LA = 'living_a_day', q15 = seated(LA, 'couchHip', 'hero', 'couch261', { at: 0.45 }, 1), p15 = q15.p, z15 = X.headZ(p15, 420);
  X.whip(tGag, { dx: -150 });
  X.shot(LA, tGag, c15, { label: '15 back home on the couch', cam: X.KC(tGag, [[tGag, p15.hx + 0.3 * p15.r, p15.hy + 1.35 * p15.r, z15 * 0.98], [c15, p15.hx + 0.3 * p15.r, p15.hy + 1.3 * p15.r, z15 * 1.04]]),
    people: [X.who('me', p15, [[tGag, 'couch261', q15.o]])], fore: [layer(LA, 'table')] });
  // ---------- V16 "his friend, the one who ate the bacon cheeseburger," (diner, his friend medium): chomping the bacon cheeseburger ----------
  const zP = X.headZ(pal, 420), PB = { gap: 1.05 };
  X.whip(c15, { dx: 150 });
  X.shot(DN, c15, c16, { label: '16 his friend, the one who ate the bacon cheeseburger', cam: X.KC(c15, [[c15, pal.hx - 0.4 * pal.r, pal.hy + 1.15 * pal.r, zP * 0.97], [c16, pal.hx - 0.4 * pal.r, pal.hy + 1.1 * pal.r, zP * 1.05]]),
    people: [X.who('pal', pal, [[c15 - 0.6, 'chomp261', PB]], cut)], fore: [layer(DN, 'mid')] });
  X.key(c15, c16, 'burger', (t) => { const c = X.jointAt(pal, 'chomp261', (t ?? c15) - c15 + 0.6, PB, 'CF'), s = 0.45 * pal.r; return [c[0] - s, c[1] - s, c[0] + s, c[1] + s]; });
  // ---------- V17 THE TWIST, HARD CUT (music stops, low hit) "drops off a get-well salad." (living_b_day): the friend standing at the couch's far end (beside him, not behind his head) holds a salad with a red bow at his chest; he stares ----------
  const LB = 'living_b_day', mf = X.place(LB, [0.32, 0.83, -1.12], 'pal', 'present261', {}, 0.25, -1), q17 = seated(LB, 'couchHip', 'hero', 'stare261', {}, 1), p17 = q17.p, hipB = X.jointAt(mf, 'present261', 0, {}, 'H')[1] + 0.3 * mf.r;
  const L17 = min(mf.hx - 1.6 * mf.r, p17.hx - 1.6 * p17.r), R17 = max(mf.hx + 1.6 * mf.r, p17.hx + 1.6 * p17.r), z17 = min(X.headZ(mf, 360), 1000 / (R17 - L17)), cx17 = (L17 + R17) / 2, cy17 = (mf.hy + p17.hy) / 2 + 0.9 * mf.r;
  const SK17 = typeof CAST.pal.skin === 'string' ? CAST.pal.skin : '#8D5A3B';
  const bowl17 = (t) => { const a = X.jointAt(mf, 'present261', t - c16, {}, 'CF'), b = X.jointAt(mf, 'present261', t - c16, {}, 'CB'), s = max(abs(a[0] - b[0]) / 260, 1.1 * mf.r / 300), x = (a[0] + b[0]) / 2, hy = (a[1] + b[1]) / 2;
    return { a, b, s, x, y: hy + 30 * s, rim: hy - 66 * s }; };
  X.shot(LB, c16, END, { label: '17 gag: he drops off a get-well salad', cam: X.KC(c16, [[c16, cx17, cy17, z17 * 0.98], [END, cx17, cy17 - 6, z17 * 1.05]]),
    people: [X.who('pal', mf, [[c16, 'present261', {}]], { clipBelow: hipB }), { ...X.who('me', p17, [[c16, 'stare261', q17.o]], { clipBelow: pt(LB, 'tableTop')[1] - 12 }), front: true, yaw: mf.hx > p17.hx ? 0.7 : -0.7 }], fore: [layer(LB, 'couch')] });
  X.key(c16, END, 'bowl', (t) => { const k = bowl17(t ?? c16); return [k.x - 152 * k.s, k.y - 255 * k.s, k.x + 152 * k.s, k.y + 6 * k.s]; });
  X.tops(c16, END, [(g, a, b, t) => { const k = bowl17(t); B.saladBowl(g, k.x, k.y, k.s, t, { bow: 1, plastic: 1 });
    for (const h of [k.a, k.b]) { const r = mf.r; g.save(); g.translate(h[0] + (h === k.a ? 1 : -1) * Math.sign(k.b[0] - k.a[0]) * 0.06 * r, h[1] - 0.02 * r); g.fillStyle = SK17; g.lineWidth = 0.035 * r; g.strokeStyle = INK;   // fingers curled over the rim at each hand
      g.beginPath(); g.ellipse(0, 0, 0.13 * r, 0.15 * r, 0, 0, 7); g.fill(); g.stroke(); g.lineWidth = 0.025 * r; for (const d of [-0.06, 0.06]) { g.beginPath(); g.moveTo(d * r, -0.02 * r); g.lineTo(d * r, 0.1 * r); g.stroke(); } g.restore(); } }]);
  // ---------- plates: the diner neon over the contest banner + the germ clock for the fork; seats ----------
  regPlate(DN, (g, tl, v, so, t) => { B.G.t = t; B.G.germs = t > c4 - 0.1 && t < c5 + 0.1 ? 1 : 0; B.neonCover(g, pt(DN, 'banner'), t); (SE[DN] || []).forEach((f) => f()); });
  for (const a of ANG) if (a !== DN) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['vegetables', 'died', 'diner', 'burger', 'salad', 'healthy', 'lettuce', 'germs', 'dirty', 'cramps', 'bathroom', 'gut', 'poison', 'blood', 'kidneys', 'pees', 'hospital', 'machine', 'heal', 'home', 'friend', 'cheeseburger', 'get-well'], yAt: () => 1480 });
  X.sf(c1 - 0.1, 'whoosh', -12); X.sf(c1 + 0.15, 'beep', -18); X.sf(c1 + 0.6, 'beep', -18); X.sf(c3 + 0.5, 'thump', -14); X.sf(c5 - 0.1, 'whoosh', -11); X.sf(c8 - 0.1, 'whoosh', -11);
  X.sf(c12 + 0.2, 'beep', -20); X.sf(c13 - 0.1, 'whoosh', -12); X.sf(tGag + 0.35, 'ding', -14); X.sf(c16, 'lowhit', -9);
  return X.done({ music: { t0: 0, t1: c16 }, beds: [[0, c1, 'room'], [c1, c2, 'ward'], [c12, c13, 'ward']] });
}
