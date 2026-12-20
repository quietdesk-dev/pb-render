// kit/wide/v3l319.js (W7u 12-20, K2/K3): s319 "What If You Got So Stressed Your Hair Fell Out". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row, objects have no faces. A TEEN hero (finals, "his mom drives him"); mom clearly older (gray hair), same skin as the hero; docB = the doctor.
// Models: v3l323.js, v3l315.js, v3l304.js (walk), v3l300.js, v3l313.js. Props/board/overlay in boards319.js.
// Shots (who: pose): 1a class_a hero handsFace (seated, stressed, frame 0) | 1b bath_h hero holdUp hair clump | 2a bed_teen_a_dark hero sitChair (desk, night) | 2b bed_door hero lieBed (awake) | 3a yard_w hero cheer |
//   3b living_a hero sitCouch | 4a kitchen_c hero stand | 4b bath_s hero handsFace (a hair clump at the drain) | 5a hall_b hero holdUp brush + mom stand | 5b bath_m hero shocked | 6a car_s mom drive | 6b car_ps hero clutchChest |
//   7a clinic_c hero sitChair + doc talk | 7b clinic_d hero handsFace (seated) | 8 board hair cycle | 8a street_c hero walk | 8b yard_b hero stand | 9a clinic_d doc talk (alone) | 9b bed_teen_b_dark hero lieBed, BIG (punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carSeat, carDriver, carRider, standOn, ACTIONS, CAST } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards319.js';
const ANG = ['class_a', 'bath_h', 'bed_teen_a_dark', 'bed_door', 'yard_w', 'living_a', 'kitchen_c', 'bath_s', 'hall_b', 'bath_m', 'car_s', 'car_ps', 'clinic_c', 'clinic_d', 'street_c', 'yard_b', 'bed_teen_b_dark'];
const X = await S0('s319-got-stressed-hair-fell-out', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', beard: null, s: 0.97 };   // a TEEN ("finals", "his mom drives him"): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#7A5CD6', pants: '#2A2E3A' };
CAST.mom = { ...REAL_CAST.girlE, skin: HE.skin, hair: 'bun', hairCol: '#B9B4AC', brow: '#8E8A84', age: 1, kind: 'sweater', top: '#3E9C8A', pants: '#3A3F5A', s: 1.04 };   // his mom: his skin, gray hair, clearly older
CAST.doc = { ...REAL_CAST.docB };
const PS = (pose, o = {}) => ({ pose, ...o });
const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
const lift = (p, dy) => { if (p.y != null) p.y -= dy; p.hy -= dy; p.chest = [p.chest[0], p.chest[1] - dy]; p.belly = [p.belly[0], p.belly[1] - dy]; return p; };
// the wrapper: only face / head (a small sway, an optional later face, an open mouth)
ACTIONS.sw319 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, mouth = null, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (ex2 && t >= exAt) P.ex = ex2; if (mouth != null) P.mouth = mouth; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const cc = (x, y, z) => [min(max(x, 1.12 * 540 / z), 1620 - 1.12 * 540 / z), min(max(y, 1.12 * 960 / z), 2880 - 1.12 * 960 / z), z];   // keep the camera inside the plate (no black band)
  const push = (t0, t1, x, y, z, k = 1.05) => { const a = cc(x, y, z), b = cc(x, y, z * k); return X.KC(t0, [[t0, ...a], [t1, ...b]]); };
  const V = { walk: 586 }, midAt = (p, kind, rate, f, T, tm, C) => slide(p, (C - f * V[kind] * rate * (tm - T)) - p.hx);   // px/s per unit of rate (measured in the cloud, 12-20)
  // ---- cut times (absolute seconds, on words) ----
  const c1 = w(1, 'his') - 0.05, c2 = L0(2), c2b = w(2, 'and') - 0.05, c3 = L0(3), c3b = w(3, 'and') - 0.05, c4 = L0(4), c4b = w(4, 'finds') - 0.05, c5 = L0(5), c5b = w(5, 'every') - 0.05, c6 = L0(6), c6b = w(6, 'goes') - 0.05,
    c7 = L0(7), c7b = w(7, 'stress') - 0.1, c7c = w(7, 'hairs') - 0.05, c8 = L0(8), c8b = w(8, 'and') - 0.05, c9 = L0(9), c9b = w(9, 'He') - 0.1;
  // ---------- 1a FRAME 0 "This guy got so stressed," (class_a): at his desk, both hands on his cheeks, wide-eyed, stressed ----------
  const CA = 'class_a', o1 = PS('handsFace', { seated: 1, furn: false, at: -0.2, ex: 'pain', sw: 0.5 }), q1 = (() => { const oo = { seated: 1, ...o1 }, p = X.place(CA, 'hip', 'hero', 'sw319', oo, 0.25, 1, { by: 'hip' }); lift(p, 0.9 * p.r); const q = { p, act: 'sw319', o: oo }; (SE[CA] = SE[CA] || []).push(clinicSeat(X, q)); return q; })(), p1 = q1.p, z1 = X.headZ(p1, 330);
  X.shot(CA, 0, c1, { label: '1a this guy got so stressed (frame 0: at his school desk, both hands on his cheeks, wide-eyed)', cam: push(0, c1, p1.hx + 0.3 * p1.r, p1.hy + 1.5 * p1.r, z1 * 0.97, 1.05),
    people: [{ ...X.who('me', p1, [[-1, 'sw319', q1.o]], { clipBelow: 2112 }), hideBelow: 'FB' }], fore: [layer(CA, 'mid')] });
  // ---------- 1b "his hair fell out. Here's why." (bath_h): in the shower he holds up a big dark clump of hair, stunned ----------
  const BH = 'bath_h', o2 = PS('holdUp', { prop: 'hair319', at: 0.1, ex: 'shocked', sw: 0.3 }), p2 = standOn(X, BH, 'sh', 'hero', 'sw319', o2, 1), z2 = X.headZ(p2, 330);
  X.shot(BH, c1, c2, { label: '1b his hair fell out (bathroom: he holds up a big dark clump of hair, stunned)', cam: push(c1, c2, p2.hx + 0.2 * p2.r, p2.hy + 1.4 * p2.r, z2 * 0.97, 1.05),
    people: [X.who('me', p2, [[c1 - 0.3, 'sw319', o2]])] });
  // ---------- 2a "It's finals week," (bed_teen_a_dark): at his desk at night, tired ----------
  const BA = 'bed_teen_a_dark', o3 = PS('sitChair', { seated: 1, furn: false, ex: 'tired', sw: 0.5 }), q3 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw319', o3, 1), p3 = q3.p, z3 = X.headZ(p3, 330);
  X.shot(BA, c2, c2b, { label: "2a it's finals week (his room at night: on the bed edge by the desk, tired)", cam: push(c2, c2b, p3.hx + 0.4 * p3.r, p3.hy + 1.3 * p3.r, z3 * 0.97, 1.05),
    people: [X.who('me', p3, [[c2 - 1, 'sw319', q3.o]])], fore: [layer(BA, 'mid')] });
  // ---------- 2b "and he barely sleeps." (bed_door): in bed at dawn, eyes open, wiped out ----------
  const BD = 'bed_door', o4 = PS('lieBed', { ex: 'tired' }), p4 = X.place(BD, 'lieHead', 'hero', 'sw319', o4, 0.25, 1), z4 = X.headZ(p4, 330);
  X.shot(BD, c2b, c3, { label: 'and he barely sleeps (2b: in bed at dawn, eyes open, wiped out)', cam: push(c2b, c3, p4.hx + 0.5 * p4.r, p4.hy + 0.9 * p4.r, z4 * 0.97, 1.05),
    people: [{ ...X.who('me', p4, [[c2b - 1, 'sw319', o4]], { clipBelow: p4.hy + 1.5 * p4.r }), front: true }], fore: [layer(BD, 'foot')] });
  // ---------- 3a "He passes his exams," (yard_w): on the lawn, fists up, a hop ----------
  const YW = 'yard_w', o5 = PS('cheer', { at: 0.2, ex: 'happy', sw: 0.2 }), p5 = standOn(X, YW, 'lawn', 'hero', 'sw319', o5, 1), z5 = X.headZ(p5, 330);
  X.shot(YW, c3, c3b, { label: '3a he passes his exams (the yard lawn: fists up, a happy hop)', cam: push(c3, c3b, p5.hx + 0.2 * p5.r, p5.hy + 1.3 * p5.r, z5 * 0.97, 1.05),
    people: [X.who('me', p5, [[c3 - 0.3, 'sw319', o5]])] });
  // ---------- 3b "and life calms down." (living_a): sitting back on the couch, relaxed ----------
  const LA = 'living_a', o6 = PS('sitCouch', { seated: 1, furn: false, ex: 'happy', sw: 0.3 }), q6 = seated(LA, 'couchHip', 'hero', 'sw319', o6, 1), p6 = q6.p, z6 = X.headZ(p6, 330);
  X.shot(LA, c3b, c4, { label: 'and life calms down (3b: he sits back on the couch, relaxed)', cam: push(c3b, c4, p6.hx + 0.2 * p6.r, p6.hy + 1.5 * p6.r, z6 * 0.97, 1.05),
    people: [X.who('me', p6, [[c3b - 1, 'sw319', q6.o]])], fore: [layer(LA, 'table')] });
  // ---------- 4a "Two months later," (kitchen_c): at the counter, hair full, standing easy ----------
  const KC = 'kitchen_c', o7 = PS('stand', { ex: 'happy', sw: 0.4 }), p7 = standOn(X, KC, 'counter', 'hero', 'sw319', o7, 1), z7 = X.headZ(p7, 330);
  X.shot(KC, c4, c4b, { label: '4a two months later (kitchen counter: he stands easy, a full head of hair)', cam: push(c4, c4b, p7.hx + 0.2 * p7.r, p7.hy + 1.3 * p7.r, z7 * 0.97, 1.05),
    people: [X.who('me', p7, [[c4 - 0.3, 'sw319', o7]])] });
  // ---------- 4b "he finds a clump of hair in the shower drain." (bath_s): in the shower, both hands on his cheeks, staring down at a dark clump on the floor ----------
  const BS = 'bath_s', o8 = PS('handsFace', { at: 0.1, ex: 'shocked', sw: 0.3 }), p8 = standOn(X, BS, 'sh', 'hero', 'sw319', o8, 1), fl8 = pt(BS, 'shFeet'), z8 = min(X.headZ(p8, 300), 1700 / (7 * p8.r));
  X.shot(BS, c4b, c5, { label: '4b he finds a clump of hair in the shower drain (shower: both hands on his cheeks, staring down at a dark clump at the drain)', cam: push(c4b, c5, p8.hx + 0.9 * p8.r, p8.hy + 2.1 * p8.r, z8 * 0.97, 1.05),
    people: [X.who('me', p8, [[c4b - 0.3, 'sw319', o8]])] });
  X.tops(c4b, c5, [(g, a, b, t) => B.clumpFx319(g, fl8[0] + 1.6 * p8.r, fl8[1] + 0.1 * p8.r, 2.6 * p8.r, ss((t - c4b - 0.3) / 0.4), t)]);
  // ---------- 5a "Then his brush is full of hair," (hall_b): he holds up a brush with a thick wad of hair, mom beside him worried ----------
  const HB = 'hall_b', o9 = PS('holdUp', { prop: 'brush319', at: 0.1, ex: 'worried', sw: 0.3 }), o9m = PS('stand', { ex: 'worried', sw: 0.3 }), p9 = X.place(HB, 'head', 'hero', 'sw319', o9, 0.25, 1);
  const p9m = X.place(HB, [p9.hx + 2.2 * p9.r, p9.hy + 0.02 * p9.r, ppm(HB, 'head')], 'mom', 'sw319', o9m, 0.25, -1), z9 = min(X.headZ(p9, 300), 1080 / (abs(p9.hx - p9m.hx) + 3.4 * p9.r));
  X.shot(HB, c5, c5b, { label: '5a then his brush is full of hair (hall: he holds up a brush with a thick wad of dark hair, mom beside him worried)', cam: push(c5, c5b, (p9.hx + p9m.hx) / 2, p9.hy + 1.5 * p9.r, z9, 1.04),
    people: [X.who('mom', p9m, [[c5 - 1, 'sw319', o9m]]), X.who('me', p9, [[c5 - 1, 'sw319', o9]])] });
  // ---------- 5b "every single day." (bath_m): at the mirror, jaw dropped, a hand on each cheek? no: a jump back, hands spread, staring at his hair ----------
  const BM = 'bath_m', o10 = PS('shocked', { at: 0.0, ex: 'pain', sw: 0.2 }), p10 = standOn(X, BM, 'mir', 'hero', 'sw319', o10, 1), z10 = X.headZ(p10, 330);
  X.shot(BM, c5b, c6, { label: 'every single day (5b: bathroom mirror, a jump back, hands spread, staring at his hair)', cam: push(c5b, c6, p10.hx + 0.2 * p10.r, p10.hy + 1.3 * p10.r, z10 * 0.97, 1.05),
    people: [X.who('me', p10, [[c5b - 0.3, 'sw319', o10]])], fore: [layer(BM, 'vanity')] });
  // ---------- 6a "He freaks out" (car_s): mom at the wheel in profile, hurrying ----------
  const CS = 'car_s', qS = sit(CS, carDriver(X, CS, 'mom', 1, { steer: 0.5, shake: 1, ex: 'worried' })), pS = qS.p, z11 = X.headZ(pS, 330);
  X.shot(CS, c6, c6b, { label: 'he freaks out (6a: his mom drives, in profile, hurrying)', cam: push(c6, c6b, pS.hx + 0.9 * pS.r * pS.f, pS.hy + 1.5 * pS.r, z11, 1.04), people: [X.who('mom', pS, [[c6 - 1, qS.act, qS.o]])], fore: [layer(CS, 'console')] });
  // ---------- 6b "and goes to the doctor." (car_ps): the hero in the passenger seat, a hand on his chest, staring ahead ----------
  const CP = 'car_ps', o11 = PS('clutchChest', { furn: false, at: 0.2, ex: 'worried' }), q11 = sit(CP, carRider(X, CP, 'hero', 1, 'sw319', o11)), p11 = q11.p, z12 = X.headZ(p11, 330);
  X.shot(CP, c6b, c7, { label: 'and goes to the doctor (6b: car passenger seat, a hand on his chest, worried)', cam: push(c6b, c7, p11.hx + 0.1 * p11.r, p11.hy + 1.3 * p11.r, z12, 1.04), people: [X.who('me', p11, [[c6b - 1, 'sw319', q11.o]])] });
  // ---------- 7a "The doctor says stress can make" (clinic_c): he sits on the exam table, the doctor talks ----------
  const CC = 'clinic_c', o12 = PS('sitChair', { seated: 1, furn: false, dangle: 1, at: 0.1, ex: 'worried' }), o12d = PS('talk', { seated: 1, furn: false, beats: [0.3, 0.9, 1.5], at: 0.1, ex: 'focus' });
  const q12 = seated(CC, 'patHip', 'hero', 'sw319', o12, 1), p12 = q12.p, q12d = seated(CC, 'docHip', 'doc', 'sw319', o12d, -1), pD = q12d.p;
  const z13 = min(X.headZ(p12, 300), 1080 / (abs(p12.hx - pD.hx) + 3.2 * p12.r)), cx13 = (p12.hx + pD.hx) / 2, cy13 = max(960 / z13, (p12.hy + pD.hy) / 2 + 0.7 * p12.r);
  X.shot(CC, c7, c7b, { label: '7a the doctor says stress can make (clinic: he sits on the exam table, the doctor talks)', cam: push(c7, c7b, cx13, cy13, z13, 1.04),
    people: [X.who('doc', pD, [[c7 - 1, 'sw319', q12d.o]]), X.who('me', p12, [[c7 - 1, 'sw319', q12.o]])] });
  // ---------- 7b "lots of hairs" (clinic_d): seated, both hands on his cheeks, hero alone ----------
  const CD = 'clinic_d', o13 = PS('handsFace', { seated: 1, furn: false, at: 0.1, ex: 'worried', sw: 0.3 });
  const q13 = seated(CD, [pt(CD, 'patHip')[0] - 400, pt(CD, 'patHip')[1], ppm(CD, 'patHip')], 'hero', 'sw319', o13, 1), p13 = q13.p, z14 = X.headZ(p13, 300);
  X.shot(CD, c7b, c7c, { label: '7b lots of hairs (clinic: seated, both hands on his cheeks, scared)', cam: push(c7b, c7c, p13.hx + 0.2 * p13.r, p13.hy + 1.0 * p13.r, z14 * 0.97, 1.04),
    people: [X.who('me', p13, [[c7b - 1, 'sw319', q13.o]])] });
  // ---------- 8 [board] "fall out at once, months later." ----------
  X.board(B.hairBoard319, c7c, c8, { label: '8 board: a scalp with a row of resting strands; all of them let go together and fall; short new strands sprout and grow', bg: '#2F7F86', diagram: false, cam: X.KC(c7c, [[c7c, 540, 960, 1.0], [c8, 540, 975, 1.04]], false) });
  // ---------- 8a "It stops after a few months," (street_c): he walks along the sidewalk, easy ----------
  const SC = 'street_c', R8 = PS('walk', { rate: 0.3, ex: 'happy' }), T8 = c8 - 0.3, p14 = midAt(standOn(X, SC, 'walk', 'hero', 'sw319', PS('stand'), 1), 'walk', 0.3, 1, T8, (c8 + c8b) / 2, 810), z15 = X.headZ(p14, 300);
  X.shot(SC, c8, c8b, { label: 'it stops after a few months (street: he walks along the sidewalk, easy)', cam: push(c8, c8b, 810, p14.hy + 1.5 * p14.r, z15 * 0.97, 1.04), people: [X.who('me', p14, [[T8, 'sw319', R8]])] });
  // ---------- 8b "and the hair grows back." (yard_b): standing easy in the yard, a small smile ----------
  const YB = 'yard_b', o15 = PS('stand', { ex: 'happy', sw: 0.4 }), p15 = standOn(X, YB, 'cook', 'hero', 'sw319', o15, 1), z16 = X.headZ(p15, 330);
  X.shot(YB, c8b, c9, { label: 'and the hair grows back (yard: standing easy, a small smile, a full head of hair)', cam: push(c8b, c9, p15.hx + 0.2 * p15.r, p15.hy + 1.3 * p15.r, z16 * 0.97, 1.05),
    people: [X.who('me', p15, [[c8b - 0.3, 'sw319', o15]])] });
  // ---------- 9a "Then the doctor says, 'Try not to stress.'" (clinic_d): the doctor alone, talking, calm ----------
  const o16 = PS('talk', { beats: [0.4, 1.2, 1.9], at: 0.1, ex: 'focus', sw: 0.2 }), p16 = X.place(CD, [1180, pt(CD, 'docHead')[1], ppm(CD, 'docHead')], 'doc', 'sw319', o16, 0.25, -1), z17 = X.headZ(p16, 400);
  X.shot(CD, c9, c9b, { label: "then the doctor says 'Try not to stress.' (clinic: the doctor alone, talking calmly)", cam: push(c9, c9b, p16.hx - 0.1 * p16.r, p16.hy + 1.6 * p16.r, z17 * 0.97, 1.05),
    people: [X.who('doc', p16, [[c9 - 1, 'sw319', o16]])] });
  // ---------- 9b THE PUNCHLINE "He stresses about it all night." (bed_teen_b_dark): in bed in the dark, wide awake, big ----------
  const BB = 'bed_teen_b_dark', o17 = PS('lieBed', { ex: 'shocked' }), p17 = X.place(BB, 'lieHead', 'hero', 'sw319', o17, 0.25, 1), z18 = X.headZ(p17, 330);
  X.shot(BB, c9b, END, { label: '9b PUNCHLINE: he stresses about it all night (in bed in the dark: wide awake, eyes wide open, big)', cam: push(c9b, END, p17.hx + 0.5 * p17.r, p17.hy + 0.9 * p17.r, z18 * 0.97, 1.04),
    people: [{ ...X.who('me', p17, [[c9b - 1, 'sw319', o17]], { clipBelow: p17.hy + 1.5 * p17.r }), front: true }], fore: [layer(BB, 'blanket')] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['stressed', 'hair', 'fell', 'finals', 'sleeps', 'exams', 'calms', 'clump', 'drain', 'brush', 'full', 'doctor', 'stress', 'months', 'grows', 'back', 'night'], yAt: (t) => 1480 });
  X.sf(w(1, 'fell') - 0.05, 'pop', -12); X.sf(w(4, 'clump') - 0.05, 'thump', -11); X.sf(w(7, 'once') - 0.05, 'tick', -12); X.sf(w(8, 'grows') - 0.05, 'ding', -12);
  return X.done({ music: { t0: 0, t1: c9b }, beds: [[c7, c7c, 'room']] });
}
