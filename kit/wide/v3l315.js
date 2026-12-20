// kit/wide/v3l315.js (W7r 12-20, K2/K3): s315 "What If You Plucked a Nose Hair". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row, objects have no faces. A TEEN hero (his mom drives him); mom + dad are clearly older (gray hair), same skin as the hero; docA = the doctor.
// Models: v3l304.js, v3l307.js, v3l308.js, v3l320.js. Props: tweezers / tissue / scissors in boards315.js (the drink trick: the tip lands at the nostril).
// Shots (who: pose): 1a bath_m hero drink (tweezers, frame 0) | 1b er2_c hero lieBed (flash) | 2 bed_teen_a hero drink seated (tweezers yank) | 3 board bump | 4a living_b_day hero eat (tissue at the nose, behind the couch) |
//   4b class_a hero sitChair (red nose) | 5a bed_teen_b hero lieBed (swollen) | 5b kitchen_b hero drink (thermometer, seated) | 6a car_s mom drive | 6b car_ps hero holdCup (tissue) | 7a clinic_c hero sitChair + doc talk |
//   7b board brain | 8a er_adult_a hero lieBedPhone | 8b board days + IV | 9a bath_m dad talk (a drawer slides open) | 9b bath_h dad holdUp scissors + hero stand | 9c living_c_day hero holdUp scissors, BIG (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carSeat, carDriver, carRider, standOn, ACTIONS, CAST } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards315.js';
const ANG = ['bath_m', 'er2_c', 'bed_teen_a', 'living_b_day', 'class_a', 'bed_teen_b', 'kitchen_b', 'car_s', 'car_ps', 'clinic_c', 'er_adult_a', 'bath_h', 'living_c_day'];
const X = await S0('s315-plucked-a-nose-hair', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', beard: null, s: 0.97 };   // a TEEN ("his mom rushes him", "his dad"): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#2F7FD8', pants: '#2A2E3A' };
CAST.mom = { ...REAL_CAST.girlE, skin: HE.skin, hair: 'bun', hairCol: '#B9B4AC', brow: '#8E8A84', age: 1, kind: 'sweater', top: '#C9573A', pants: '#3A3F5A', s: 1.04 };   // his mom: his skin, gray hair, clearly older
CAST.dad = { ...REAL_CAST.guyD, skin: HE.skin, hair: 'short', hairCol: '#B4B0A8', brow: '#8E8A84', beard: 'tash', beardCol: '#B4B0A8', glasses: undefined, age: 1, kind: 'sweater', top: '#6B8E3A', pants: '#3D4250', s: 1.08 };   // clearly older: gray hair + mustache + a heavier build
CAST.doc = { ...REAL_CAST.docA };
const PS = (pose, o = {}) => ({ pose, ...o });
// the wrapper: only face / head (a small sway, an optional later face, an optional open mouth)
ACTIONS.sw315 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, mouth = null, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (ex2 && t >= exAt) P.ex = ex2; if (mouth != null) P.mouth = mouth; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const cc = (x, y, z) => [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z];   // keep the camera inside the plate (no black band)
  const push = (t0, t1, x, y, z, k = 1.05) => { const a = cc(x, y, z), b = cc(x, y, z * k); return X.KC(t0, [[t0, ...a], [t1, ...b]]); };
  const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
  const lift = (p, dy) => { if (p.y != null) p.y -= dy; p.hy -= dy; p.chest = [p.chest[0], p.chest[1] - dy]; p.belly = [p.belly[0], p.belly[1] - dy]; return p; };
  // the red, puffy nose over the hero's own nose (X.tops: may sit on a face); fixed = a lying head (use the placed head spot)
  const nose = (p, act, o, tKey, kf, fixed = false) => (g, a, b, t) => { const k = kf(t); if (k <= 0) return; const H = fixed ? [p.hx, p.hy] : X.jointAt(p, act, t - tKey, o, 'Hd'); B.noseFx315(g, H[0], H[1], p.rh || p.r, p.f, k, t); };
  // ---- cut times (absolute seconds, on words) ----
  const c1 = w(1, 'and') - 0.05, c2 = L0(2), c3 = L0(3), c3b = w(3, 'spot') - 0.05, c4b = w(4, 'and') - 0.05, c5 = L0(5), c5b = w(5, 'and') - 0.05, c6 = L0(6), c6b = w(6, 'him') - 0.05,
    c7 = L0(7), c7b = w(7, 'rarely') - 0.05, c8 = L0(8), c8b = w(8, 'an') - 0.05, c9 = L0(9), c9b = w(9, 'and') - 0.05, c9c = w(9, "'why") - 0.05;
  // ---------- 1a FRAME 0 "This guy plucked a nose hair" (bath_m): at the mirror the tweezers are at his nostril, he yanks, then winces ----------
  const BM = 'bath_m', k1 = -0.5, o1 = PS('drink', { prop: 'tweez315', at: 0, sip: 0.4, tipA: 0, ex: 'focus', ex2: 'pain', exAt: 0.95, sw: 0.4 }), p1 = standOn(X, BM, 'mir', 'hero', 'sw315', o1, 1), z1 = X.headZ(p1, 330);
  X.shot(BM, 0, c1, { label: '1a he plucked a nose hair (frame 0: bathroom mirror, tweezers at his nostril, a yank, a wince)', cam: push(0, c1, p1.hx + 0.2 * p1.r, p1.hy + 1.3 * p1.r, z1 * 0.97, 1.05),
    people: [X.who('me', p1, [[k1, 'sw315', o1]])], fore: [layer(BM, 'vanity')] });
  // ---------- 1b "and needed the hospital. Here's why." (er2_c flash-forward): in the ER bed, a red puffy nose ----------
  const E2 = 'er2_c', o2 = PS('lieBed', { ex: 'worried' }), p2 = X.place(E2, 'head', 'hero', 'sw315', o2, 0.25, 1), z2 = X.headZ(p2, 330);
  X.shot(E2, c1, c2, { label: '1b needed the hospital (flash-forward: in the ER bed, red puffy nose, worried)', cam: push(c1, c2, p2.hx + 0.5 * p2.r, p2.hy + 0.6 * p2.r, z2 * 0.98, 1.05),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw315', o2]], { clipBelow: p2.hy + 1.15 * p2.r }), front: true }], fore: [layer(E2, 'blanket'), layer(E2, 'rails')] });
  X.tops(c1, c2, [nose(p2, 'sw315', o2, c1 - 1, () => 1, true)]);
  // ---------- 2 "One long nose hair bugs him, so he yanks it out." (bed_teen_a): on the bed edge, tweezers up to his nose, a yank on "yanks" ----------
  const BA = 'bed_teen_a', k2 = c2 - 0.3, y2 = w(2, 'yanks'), o3 = PS('drink', { prop: 'tweez315', seated: 1, furn: false, at: 4.1 - k2, sip: y2 - 0.08 - k2 - (4.1 - k2) - 0.5, tipA: 0, ex: 'focus', ex2: 'pain', exAt: y2 - k2, sw: 0.4 });
  const q3 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw315', o3, 1), p3 = q3.p, z3 = X.headZ(p3, 330);
  X.shot(BA, c2, c3, { label: '2 one long nose hair bugs him, so he yanks it out (bed edge: tweezers at the nose, a yank on "yanks")', cam: push(c2, c3, p3.hx + 0.4 * p3.r, p3.hy + 1.3 * p3.r, z3 * 0.97, 1.05),
    people: [X.who('me', p3, [[k2, 'sw315', q3.o]])], fore: [layer(BA, 'mid')] });
  // ---------- 3 [board] "It stings, and a small bump forms at the spot." ----------
  X.board(B.bumpBoard315, c3, c3b, { label: '3 board: close on the skin beside a nostril, a small bump grows red around the plucked spot', bg: '#3A1A38', diagram: false, cam: X.KC(c3, [[c3, 540, 960, 1.0], [c3b, 540, 975, 1.05]], false) });
  // ---------- 4a "He squeezes it," (living_b_day): behind the couch, a tissue pinched on his nose ----------
  const LB = 'living_b_day', k4 = c3b - 0.5, o4 = PS('eat', { prop: 'tissue315', bites: 1, at: (w(4, 'squeezes') - 0.85) - k4, ex: 'pain', sw: 0.3 }), p4 = standOn(X, LB, 'behind', 'hero', 'sw315', o4, 1), z4 = X.headZ(p4, 330);
  X.shot(LB, c3b, c4b, { label: '4a he squeezes it (living room: behind the couch, a tissue pinched on his nose)', cam: push(c3b, c4b, p4.hx + 0.2 * p4.r, p4.hy + 1.3 * p4.r, z4 * 0.97, 1.05),
    people: [X.who('me', p4, [[k4, 'sw315', o4]])], fore: [layer(LB, 'couch')] });
  X.tops(c3b, c4b, [nose(p4, 'sw315', o4, k4, (t) => 0.3 + 0.5 * ss((t - c3b) / 1.0))]);
  // ---------- 4b "and his nose turns red and puffy." (class_a): at his desk, a red puffy nose, pained ----------
  const CA = 'class_a', o5 = PS('sitChair', { seated: 1, furn: false, ex: 'pain', sw: 0.5 }), q5 = (() => { const oo = { seated: 1, ...o5 }, p = X.place(CA, 'hip', 'hero', 'sw315', oo, 0.25, 1, { by: 'hip' }); lift(p, 0.9 * p.r); const q = { p, act: 'sw315', o: oo }; (SE[CA] = SE[CA] || []).push(clinicSeat(X, q)); return q; })(), p5 = q5.p, z5 = X.headZ(p5, 330);
  X.shot(CA, c4b, c5, { label: '4b and his nose turns red and puffy (class: at his desk, a red puffy nose, pained)', cam: push(c4b, c5, p5.hx + 0.3 * p5.r, p5.hy + 1.5 * p5.r, z5 * 0.97, 1.05),
    people: [{ ...X.who('me', p5, [[c4b - 1, 'sw315', q5.o]], { clipBelow: 2112 }), hideBelow: 'FB' }], fore: [layer(CA, 'mid')] });
  X.tops(c4b, c5, [nose(p5, 'sw315', q5.o, c4b - 1, (t) => 0.8 + 0.4 * ss((t - c4b) / 1.2))]);
  // ---------- 5a "By morning, his whole nose is swollen," (bed_teen_b): in bed, a swollen red nose ----------
  const BB = 'bed_teen_b', o6 = PS('lieBed', { ex: 'worried' }), p6 = X.place(BB, 'lieHead', 'hero', 'sw315', o6, 0.25, 1), z6 = X.headZ(p6, 330);
  X.shot(BB, c5, c5b, { label: '5a by morning, his whole nose is swollen (in bed: a big swollen red nose)', cam: push(c5, c5b, p6.hx + 0.5 * p6.r, p6.hy + 1.0 * p6.r, z6 * 0.97, 1.05),
    people: [{ ...X.who('me', p6, [[c5 - 1, 'sw315', o6]], { clipBelow: p6.hy + 1.5 * p6.r }), front: true }], fore: [layer(BB, 'blanket')] });
  X.tops(c5, c5b, [nose(p6, 'sw315', o6, c5 - 1, (t) => 1.1 + 0.3 * ss((t - c5) / 1.5), true)]);
  // ---------- 5b "and he has a fever and a headache." (kitchen_b): at the table, both hands on his head ----------
  const KB = 'kitchen_b', o7 = PS('drink', { prop: 'thermo315', seated: 1, furn: false, at: 0.1, sip: 1.2, tipA: 0, ex: 'pain', sw: 0.3 }), q7 = seated(KB, 'seatHip', 'hero', 'sw315', o7, 1), p7 = q7.p, z7 = X.headZ(p7, 330);
  X.shot(KB, c5b, c6, { label: '5b he has a fever and a headache (kitchen table: a thermometer in his mouth, a red swollen nose, pained)', cam: push(c5b, c6, p7.hx + 0.3 * p7.r, p7.hy + 1.5 * p7.r, z7 * 0.97, 1.05),
    people: [X.who('me', p7, [[c5b - 1, 'sw315', q7.o]])] });
  X.tops(c5b, c6, [nose(p7, 'sw315', q7.o, c5b - 1, () => 1.3)]);
  // ---------- 6a "His mom rushes him" (car_s): mom at the wheel in profile, hurrying ----------
  const CS = 'car_s', qS = sit(CS, carDriver(X, CS, 'mom', 1, { steer: 0.5, shake: 1, ex: 'worried' })), pS = qS.p, z8 = X.headZ(pS, 330);
  X.shot(CS, c6, c6b, { label: '6a his mom rushes him (car: mom at the wheel in profile, hurrying)', cam: push(c6, c6b, pS.hx + 0.9 * pS.r * pS.f, pS.hy + 1.5 * pS.r, z8, 1.04), people: [X.who('mom', pS, [[c6 - 1, qS.act, qS.o]])], fore: [layer(CS, 'console')] });
  // ---------- 6b "to the ER." (car_ps): the hero in the passenger seat, a tissue held at his red nose ----------
  const CP = 'car_ps', o9 = PS('holdCup', { prop: 'tissue315', at: 0.1, ex: 'worried', sw: 0.3 }), q9 = sit(CP, carRider(X, CP, 'hero', 1, 'sw315', o9)), p9 = q9.p, z9 = X.headZ(p9, 330);
  X.shot(CP, c6b, c7, { label: '6b to the ER (car: passenger seat, a tissue in his hand, a red puffy nose, worried)', cam: push(c6b, c7, p9.hx + 0.1 * p9.r, p9.hy + 1.3 * p9.r, z9, 1.04), people: [X.who('me', p9, [[c6b - 1, 'sw315', q9.o]])] });
  X.tops(c6b, c7, [nose(p9, 'sw315', q9.o, c6b - 1, () => 1.3)]);
  // ---------- 7a "The doctor says an infection there can, rarely," (clinic_c): he sits on the exam table, the doctor talks ----------
  const KL = 'clinic_c', o10 = PS('sitChair', { seated: 1, furn: false, dangle: 1, at: 0.1, ex: 'worried' }), o10d = PS('talk', { seated: 1, furn: false, beats: [0.4, 1.1, 1.8], at: 0.1, ex: 'focus' });
  const q10 = seated(KL, 'patHip', 'hero', 'sw315', o10, 1), q10d = seated(KL, 'docHip', 'doc', 'sw315', o10d, -1), pP = q10.p, pDc = q10d.p;
  const z10 = min(X.headZ(pP, 300), 1080 / (abs(pDc.hx - pP.hx) + 4.2 * pP.r)), cx10 = (pP.hx + pDc.hx) / 2, cy10 = max(960 / z10, (pP.hy + pDc.hy) / 2 + 0.9 * pP.r);
  X.shot(KL, c7, c7b, { label: '7a the doctor says an infection there can, rarely (clinic: he sits on the table with a red nose, the doctor talks)', cam: push(c7, c7b, cx10, cy10, z10 * 0.98, 1.05),
    people: [X.who('doc', pDc, [[c7 - 1, 'sw315', q10d.o]]), X.who('me', pP, [[c7 - 1, 'sw315', q10.o]])] });
  X.tops(c7, c7b, [nose(pP, 'sw315', q10.o, c7 - 1, () => 1.3)]);
  // ---------- 7b [board] "spread toward the brain." ----------
  X.board(B.brainBoard315, c7b, c8, { label: '7b board: a head from the side, a red spot at the nose, germ dots drift up toward the brain', bg: '#2A1750', diagram: false, cam: X.KC(c7b, [[c7b, 540, 960, 1.0], [c8, 540, 975, 1.05]], false) });
  // ---------- 8a "He gets strong medicine through an IV" (er_adult_a): in the ER bed, scrolling his phone, the IV beside him ----------
  const EA = 'er_adult_a', o11 = PS('lieBedPhone', { ex: 'tired' }), p11 = X.place(EA, 'head', 'hero', 'sw315', o11, 0.25, 1), ivp = pt(EA, 'iv'), z11 = min(X.headZ(p11, 300), 1080 / (abs(ivp[0] - p11.hx) + 3.6 * p11.r)), cx11 = (p11.hx + ivp[0]) / 2;
  X.shot(EA, c8, c8b, { label: '8a he gets strong medicine through an IV (ER bed: scrolling his phone, a red nose, the IV beside him)', cam: push(c8, c8b, cx11, max(p11.hy + 0.2 * p11.r, ivp[1] + 0.6 * p11.r), z11 * 0.97, 1.05),
    people: [{ ...X.who('me', p11, [[c8 - 1, 'sw315', o11]], { clipBelow: p11.hy + 1.0 * p11.r }), front: true }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  X.tops(c8, c8b, [nose(p11, 'sw315', o11, c8 - 1, () => 1.1, true)]);
  // ---------- 8b [board] "for days." ----------
  X.board(B.daysBoard315, c8b, c9, { label: '8b board: a hospital window, sun and moon wheel round twice, an IV bag drips', bg: '#2F7FD8', diagram: false, cam: X.KC(c8b, [[c8b, 540, 960, 1.0], [c9, 540, 975, 1.05]], false) });
  // ---------- 9a "Back home, his dad opens a drawer" (bath_m): dad opens the vanity cabinet door ----------
  const o12 = PS('talk', { beats: [0.3, 1.2], at: 0.1, ex: 'focus', sw: 0.2 }), p12 = standOn(X, BM, 'mir', 'dad', 'sw315', o12, 1), z12 = X.headZ(p12, 330), tOp = w(9, 'opens') - 0.1;
  const vanY = pt(BM, 'counter')[1];
  X.shot(BM, c9, c9b, { label: '9a back home, his dad opens a drawer (bathroom: dad at the vanity, a drawer slides open with tiny scissors inside)', cam: push(c9, c9b, p12.hx + 0.1 * p12.r, p12.hy + 1.6 * p12.r, z12 * 0.97, 1.04),
    people: [X.who('dad', p12, [[c9 - 1, 'sw315', o12]])], fore: [layer(BM, 'vanity'), (g, a, b, t) => B.drawerFx315(g, p12.hx, vanY, p12.r, ss((t - tOp) / 0.5))] });
  // ---------- 9b "and hands him tiny scissors." (bath_h): dad holds the tiny scissors out, the hero stands flat-faced ----------
  const BH = 'bath_h', o13 = PS('stand', { ex: 'flat', sw: 0.3 }), o13d = PS('holdUp', { prop: 'scissors315', at: 0.1, ex: 'focus', sw: 0.2 });
  const p13 = standOn(X, BH, 'sh', 'hero', 'sw315', o13, 1), p13d = X.place(BH, [p13.hx + 2.5 * p13.r, p13.hy + 0.02 * p13.r, ppm(BH, 'shHead')], 'dad', 'sw315', o13d, 0.25, -1), z13 = min(X.headZ(p13, 300), 1080 / (abs(p13d.hx - p13.hx) + 4.0 * p13.r)), cx13 = (p13.hx + p13d.hx) / 2;
  X.shot(BH, c9b, c9c, { label: '9b and hands him tiny scissors (bathroom: dad holds the tiny scissors out to the hero, who stands flat-faced)', cam: push(c9b, c9c, cx13, p13.hy + 1.3 * p13.r, z13 * 0.98, 1.04),
    people: [X.who('dad', p13d, [[c9b - 1, 'sw315', o13d]]), X.who('me', p13, [[c9b - 1, 'sw315', o13]])] });
  // ---------- 9c THE PUNCHLINE "'Why didn't you ask me?'" (living_c_day): the hero sits BIG in the armchair holding the tiny scissors, deadpan ----------
  const YC = 'living_c_day', o14 = PS('holdUp', { prop: 'scissors315', seated: 1, furn: false, at: 0.0, ex: 'flat', sw: 0.2 }), q14 = seated(YC, 'armHip', 'hero', 'sw315', o14, -1), p14 = q14.p, z14 = X.headZ(p14, 330);
  X.shot(YC, c9c, END, { label: "9c PUNCHLINE: 'Why didn't you ask me?' (living room: the hero in the armchair, big, deadpan, holding the tiny scissors up)", cam: X.KC(c9c, [[c9c, p14.hx, p14.hy + (960 - 800) / z14, z14 * 0.97], [END, p14.hx, p14.hy + (960 - 800) / (z14 * 1.03), z14 * 1.03]]),
    people: [X.who('me', p14, [[c9c - 1, 'sw315', q14.o]])], fore: [layer(YC, 'arm')] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['plucked', 'nose', 'hospital', 'yanks', 'stings', 'bump', 'squeezes', 'red', 'puffy', 'swollen', 'fever', 'headache', 'ER', 'rarely', 'brain', 'IV', 'days', 'drawer', 'scissors'], yAt: (t) => (t >= c9c ? 1180 : 1480) });
  X.sf(w(2, 'yanks') - 0.05, 'pop', -12); X.sf(w(3, 'bump') - 0.05, 'pop', -12); X.sf(w(4, 'puffy') - 0.05, 'boing', -12); X.sf(w(8, 'iv') - 0.05, 'ding', -12); X.sf(w(9, 'scissors') - 0.05, 'pop', -12);
  return X.done({ music: { t0: 0, t1: c9c }, beds: [[c7, c7b, 'ward']] });
}
