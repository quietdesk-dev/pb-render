// kit/wide/v3l332.js (W8d 12-20, K2/K3): s332 "What If You Scared Your Sister". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row, objects have no faces. Hero = a TEEN (guyA: curly hair, blue tee, dark skin); sister = a younger girl (girlB cast, ponytail, the hero's skin + hair color, yellow hoodie).
// hall_b is a hospital hallway only: the "hallway door" is an open door leaf drawn in the living room (boards332.js doorFx332). No doctor/mom is shown.
// Shots (who: pose): 1a living_b hero point (frame 0, behind the couch) | 1b er2_c sis lieBed | 2 living_a hero thinking + door | 3 living_a sis holdCup | 4a kitchen_c hero shocked (BOO) | 4b kitchen_g sis shocked + juice |
//   4c kitchen_w sis stand->fall (wide) | 5a board crack | 5b kitchen_f sis winceHand | 6 kitchen2_i hero handsFace->phoneCall | 7a er2_a sis sitChair | 7b board x-ray | 8a bed_teen_a sis armSling + cast |
//   8b street_c hero holdUp backpack | 9b living_b sis stand->cheer + closet door | 9c kitchen_a hero handsOnHead BIG (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards332.js';
const ANG = ['living_b', 'er2_c', 'living_a', 'living_b_day', 'kitchen_c', 'kitchen_g', 'kitchen2_w', 'kitchen_f', 'kitchen2_i', 'er2_a', 'bed_teen_a', 'street_c', 'kitchen_a'];
const X = await S0('s332-scared-his-sister', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', beard: null, s: 0.97 };   // a TEEN: no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#2F7FD8', pants: '#2A2E3A' };
CAST.sis = { ...REAL_CAST.girlB, skin: HE.skin, hair: 'ponytail', hairCol: HE.hairCol, brow: HE.hairCol, eye: HE.eye, freckles: 0, kind: 'hoodie', top: '#F2C230', pants: '#8FB0DA', s: 0.88 };   // his younger sister: his skin + hair color, a different build
const PS = (pose, o = {}) => ({ pose, ...o });
const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
ACTIONS.sw332 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, mouth = null, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (ex2 && t >= exAt) P.ex = ex2; if (mouth != null) P.mouth = mouth; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const cc = (x, y, z) => [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z];   // keep the camera inside the plate (no black band)
  const push = (t0, t1, x, y, z, k = 1.05) => { const a = cc(x, y, z), b = cc(x, y, z * k); return X.KC(t0, [[t0, ...a], [t1, ...b]]); };
  // ---- cut times (absolute seconds, on words) ----
  const c1 = w(1, 'and') - 0.05, c2 = L0(2), c3 = L0(3), c4 = L0(4), c4b = w(4, 'she') - 0.05, c4c = w(4, 'and') - 0.05, c5 = L0(5), c5b = w(5, 'a') - 0.05, c6 = L0(6), c6b = w(6, 'then') - 0.05,
    c7 = L0(7), c7b = w(7, 'shows') - 0.05, c8 = L0(8), c8b = w(8, 'and') - 0.05, c9 = L0(9), c9c = w(9, 'screams') - 0.18, tYell = w(9, 'yells') - 0.1;
  // ---------- 1a FRAME 0 "This guy scared his sister" (living_b): he hides behind the couch, grinning, pointing at where she will walk ----------
  const LB = 'living_b', o1 = PS('point', { at: 0, ex: 'happy', sw: 0.5 }), p1 = standOn(X, LB, 'behind', 'hero', 'sw332', o1, 1), z1 = X.headZ(p1, 330);
  X.shot(LB, 0, c1, { label: '1a he scared his sister (frame 0: living room, behind the couch, grinning, pointing where she will walk)', cam: push(0, c1, p1.hx + 0.2 * p1.r, p1.hy + 1.3 * p1.r, z1 * 0.97, 1.05),
    people: [X.who('me', p1, [[-0.5, 'sw332', o1]])], fore: [layer(LB, 'couch')] });
  // ---------- 1b "and it went horribly wrong. Here's why." (er2_c flash-forward): the sister lies in the ER bed, worried ----------
  const E2 = 'er2_c', o2 = PS('sitChair', { seated: 1, furn: false, bed: 1, at: 0.1, ex: 'worried', sw: 0.8 }), q20 = X.place(E2, 'head', 'sis', 'sw332', o2, 0.25, 1), hd2 = pt(E2, 'head'),
    p2 = X.place(E2, [hd2[0] - 0.4 * q20.r, hd2[1] - 1.7 * q20.r, ppm(E2, 'head')], 'sis', 'sw332', o2, 0.25, 1), z2 = X.headZ(p2, 300), cam2 = cc(p2.hx + 0.3 * p2.r, p2.hy + 1.5 * p2.r, z2);
  (SE[E2] = SE[E2] || []).push(clinicSeat(X, { p: p2, act: 'sw332', o: o2 }));
  X.shot(E2, c1, c2, { label: '1b it went horribly wrong (flash-forward: his sister sits on the ER bed, worried)', cam: push(c1, c2, cam2[0], cam2[1], cam2[2], 1.08), people: [{ ...X.who('sis', p2, [[c1 - 1, 'sw332', o2]]), yaw: 0.3 }], fore: [layer(E2, 'blanket'), layer(E2, 'rails')] });
  // ---------- 2 "He's bored, so he waits behind the hallway door." (living_a): bored, plotting, an open door leaf beside him ----------
  const LA = 'living_a', o3 = PS('shrug', { at: 0.1, ex: 'flat', ex2: 'happy', exAt: w(2, 'so') - c2, sw: 0.4 }), p3 = standOn(X, LA, 'behind', 'hero', 'sw332', o3, 1), z3 = X.headZ(p3, 330), fl3 = pt(LA, 'behindFeet')[1];
  X.shot(LA, c2, c3, { label: '2 he is bored, so he waits behind the hallway door (living room: plotting, grinning, an open door leaf beside him)', cam: push(c2, c3, p3.hx - 0.9 * p3.r, p3.hy + 1.3 * p3.r, z3 * 0.97, 1.05),
    people: [X.who('me', p3, [[c2 - 0.3, 'sw332', o3]])], fore: [layer(LA, 'table'), (g) => B.doorFx332(g, p3.hx - 1.35 * p3.r, fl3 - 0.12 * p3.r, 9.2 * p3.r, 3.4 * p3.r, -1, 1)] });
  // ---------- 3 "His sister walks past with a full glass of juice." (living_a): she stands behind the coffee table with the juice ----------
  const LBD = 'living_b_day', o4 = PS('holdCup', { prop: 'glass332', at: 0.1, ex: 'happy', sw: 0.4 }), p4 = standOn(X, LBD, 'behind', 'sis', 'sw332', o4, -1), z4 = X.headZ(p4, 330);
  X.shot(LBD, c3, c4, { label: '3 his sister walks past with a full glass of juice (living room: she holds the glass of orange juice)', cam: push(c3, c4, p4.hx, p4.hy + 1.4 * p4.r, z4 * 0.94, 1.14),
    people: [X.who('sis', p4, [[c3 - 0.3, 'sw332', o4]])], fore: [layer(LBD, 'couch')] });
  // ---------- 4a "He leaps out," (kitchen_c): he jumps out arms spread, mouth open (BOO) ----------
  const KC = 'kitchen_c', o5 = PS('shocked', { at: 0.15, ex: 'happy', mouth: 0.9, sw: 0.1 }), p5 = standOn(X, KC, 'counter', 'hero', 'sw332', o5, 1), z5 = X.headZ(p5, 330);
  X.shot(KC, c4, c4b, { label: '4a he leaps out (kitchen: he jumps out, arms spread, yelling boo)', cam: push(c4, c4b, p5.hx + 0.2 * p5.r, p5.hy + 1.4 * p5.r, z5 * 0.97, 1.05), people: [X.who('me', p5, [[c4 - 0.2, 'sw332', o5]])] });
  // ---------- 4b "she jumps, trips on the kitchen rug," (kitchen_g): she jumps back, the juice flies ----------
  const KG = 'kitchen_g', o6 = PS('shocked', { at: 0.1, ex: 'shocked', mouth: 0.7, sw: 0.1 }), p6 = slide(standOn(X, KG, 'counter', 'sis', 'sw332', o6, -1), 860 - pt('kitchen_g', 'counterHead')[0]), z6 = X.headZ(p6, 330), kT = c4b - 0.2;
  X.shot(KG, c4b, c4c, { label: '4b she jumps back and trips (kitchen: arms flung out, juice flying)', cam: push(c4b, c4c, p6.hx, p6.hy + 1.4 * p6.r, z6 * 0.97, 1.05),
    people: [X.who('sis', p6, [[kT, 'sw332', o6]])], fore: [(g, a, b, t) => { const H = X.jointAt(p6, 'sw332', t - kT, o6, 'CF'); B.splashFx332(g, H[0] - 1.2 * p6.r, H[1] + 0.9 * p6.r, p6.r, ss((t - c4b - 0.1) / 0.5), 1 - ss((t - c4c + 0.4) / 0.4), -1); }] });
  // ---------- 4c "and lands on her arm." (kitchen_w, wide, <= 1.5 s): she stands, then drops to the floor ----------
  const KW = 'kitchen2_w', o7 = PS('stand', { ex: 'shocked', sw: 1.2 }), o7f = PS('fall', { ex: 'pain', stay: 1, at: 0.05 }), p7 = standOn(X, KW, 'counter', 'sis', 'sw332', o7, -1), fy7 = pt(KW, 'counterFeet')[1],
    z7 = min(1920 / (fy7 - p7.hy + 2.2 * p7.r), 1080 / (8.2 * p7.r)), cy7 = (p7.hy - 1.4 * p7.r + fy7 + 0.8 * p7.r) / 2;
  X.shot(KW, c4c, c5, { label: '4c she lands on her arm (kitchen, pulled back: she drops to the floor)', cam: X.KC(c4c, [[c4c, ...cc(p7.hx, cy7, z7 * 1.0)], [c5, ...cc(p7.hx, cy7, z7 * 1.04)]]),
    people: [X.who('sis', p7, [[c4c - 1, 'sw332', o7], [c4c + 0.1, 'sw332', o7f]])] });
  // ---------- 5a [board] "Crack!" ----------
  X.board(B.crackBoard332, c5, c5b, { label: '5a board: a bone with a crack, spark lines burst', bg: '#4A1F5E', diagram: false, cam: X.KC(c5, [[c5, 540, 960, 1.0], [c5b, 540, 975, 1.05]], false) });
  // ---------- 5b "A sharp pain shoots up her arm." (kitchen_f): she holds her hurt hand, wincing ----------
  const KF = 'kitchen_f', o8 = PS('winceHand', { at: 0.1, ex: 'pain', sw: 0.3 }), p8 = slide(standOn(X, KF, 'counter', 'sis', 'sw332', o8, 1), 880 - pt('kitchen_f', 'counterHead')[0]), z8 = X.headZ(p8, 330);
  X.shot(KF, c5b, c6, { label: '5b a sharp pain shoots up her arm (kitchen: she holds her hurt wrist, wincing)', cam: push(c5b, c6, p8.hx + 0.3 * p8.r, p8.hy + 1.4 * p8.r, z8 * 0.97, 1.05), people: [X.who('sis', p8, [[c5b - 0.3, 'sw332', o8]])] });
  // ---------- 6 "He freezes, then calls their mom." (kitchen2_i): hands on his face, then the phone at his ear ----------
  const KI = 'kitchen2_i', o9 = PS('handsFace', { ex: 'shocked', sw: 0.2 }), o9b = PS('phoneCall', { at: 0.1, ex: 'worried', sw: 0.3 }), p9 = standOn(X, KI, 'island', 'hero', 'sw332', o9, 1), z9 = X.headZ(p9, 330);
  X.shot(KI, c6, c7, { label: '6 he freezes, then calls their mom (kitchen: hands on his face, then the phone at his ear)', cam: push(c6, c7, p9.hx + 0.2 * p9.r, p9.hy + 1.4 * p9.r, z9 * 0.97, 1.05),
    people: [X.who('me', p9, [[c6 - 0.3, 'sw332', o9], [c6b, 'sw332', o9b]])] });
  // ---------- 7a "At the ER, the" (er2_a): she sits on the ER bed, worried ----------
  const EA = 'er2_a', o10 = PS('winceHand', { seated: 1, furn: false, bed: 1, at: 0.1, ex: 'pain', sw: 0.5 }), q100 = X.place(EA, 'head', 'sis', 'sw332', o10, 0.25, 1), hd10 = pt(EA, 'head'),
    p10 = X.place(EA, [hd10[0] - 0.4 * q100.r, hd10[1] - 1.7 * q100.r, ppm(EA, 'head')], 'sis', 'sw332', o10, 0.25, 1), z10 = X.headZ(p10, 300), cam10 = cc(p10.hx + 0.3 * p10.r, p10.hy + 1.5 * p10.r, z10);
  (SE[EA] = SE[EA] || []).push(clinicSeat(X, { p: p10, act: 'sw332', o: o10 }));
  X.shot(EA, c7, c7b, { label: '7a at the ER (she sits on the ER bed, worried)', cam: push(c7, c7b, cam10[0], cam10[1], cam10[2], 1.04), people: [{ ...X.who('sis', p10, [[c7 - 1, 'sw332', o10]]), yaw: 0.3 }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- 7b [board] "the X-ray shows a broken arm." ----------
  X.board(B.xrayBoard332, c7b, c8, { label: '7b board: an arm x-ray, one bone with a lit crack', bg: '#0A1E3C', diagram: false, cam: X.KC(c7b, [[c7b, 540, 960, 1.0], [c8, 540, 975, 1.05]], false) });
  // ---------- 8a "She gets a bright cast," (bed_teen_a): on the bed edge, the arm in a sling with a bright pink cast ----------
  const BA = 'bed_teen_a', k11 = c8 - 0.3, o11 = PS('armSling', { arm: 'B', talk: 1, beats: [0.3, 1.0], seated: 1, furn: false, ex: 'happy', sw: 0.3 }), q11 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'sis', 'sw332', o11, 1), p11 = q11.p, z11 = X.headZ(p11, 330);
  X.shot(BA, c8, c8b, { label: '8a she gets a bright cast (bedroom: sitting on the bed, the arm in a sling with a bright pink cast)', cam: push(c8, c8b, p11.hx + 0.4 * p11.r, p11.hy + 1.3 * p11.r, z11 * 0.97, 1.05),
    people: [X.who('sis', p11, [[k11, 'sw332', q11.o]])], fore: [layer(BA, 'mid')] });
  X.tops(c8, c8b, [(g, a, b, t) => { const E = X.jointAt(p11, 'sw332', t - k11, q11.o, 'EB'), W = X.jointAt(p11, 'sw332', t - k11, q11.o, 'WB'); B.castFx332(g, E, W, p11.r); }]);
  // ---------- 8b "and he carries her backpack for a month." (street_c): he holds her pink backpack, straining ----------
  const SC = 'street_c', o12 = PS('holdCup', { prop: 'backpack332', at: 0.1, ex: 'pain', sw: 0.4 }), p12 = standOn(X, SC, 'walk', 'hero', 'sw332', o12, 1), z12 = X.headZ(p12, 330);
  X.shot(SC, c8b, c9, { label: '8b he carries her backpack for a month (sidewalk: he holds her pink backpack, straining)', cam: push(c8b, c9, p12.hx + 0.2 * p12.r, p12.hy + 1.5 * p12.r, z12 * 0.97, 1.05), people: [X.who('me', p12, [[c8b - 0.3, 'sw332', o12]])] });
  // ---------- 9b "A week later, she jumps out of the closet and yells boo." (living_b): she waits by the open closet door, then hops out, fists up ----------
  const LB2 = 'living_b', o13 = PS('stand', { ex: 'happy', sw: 0.5 }), o13b = PS('cheer', { at: 0.05, ex: 'happy', mouth: 0.9, sw: 0.1 }), p13 = standOn(X, LB2, 'floor', 'sis', 'sw332', o13, -1), z13 = X.headZ(p13, 330), fl13 = pt(LB2, 'floorFeet')[1];
  X.shot(LB2, c9, c9c, { label: '9b a week later she jumps out of the closet and yells boo (living room: the closet door open beside her, she hops out, fists up)', cam: push(c9, c9c, p13.hx - 0.7 * p13.r, p13.hy + 1.3 * p13.r, z13 * 0.94, 1.12),
    people: [X.who('sis', p13, [[c9 - 0.3, 'sw332', o13], [tYell - 0.15, 'sw332', o13b]])], fore: [(g) => B.doorFx332(g, p13.hx - 1.45 * p13.r, fl13 - 0.12 * p13.r, 9.2 * p13.r, 3.2 * p13.r, -1, 1)] });
  // ---------- 9c THE PUNCHLINE "He screams louder." (kitchen_a): the hero BIG, jumping back, arms out, screaming ----------
  const KA = 'kitchen_a', o14 = PS('shocked', { at: 0.0, ex: 'scared', mouth: 1.0, sw: 0.4 }), p14 = slide(standOn(X, KA, 'counter', 'hero', 'sw332', o14, 1), 800 - pt('kitchen_a', 'counterHead')[0]), z14 = X.headZ(p14, 330);
  X.shot(KA, c9c, END, { label: '9c PUNCHLINE: he screams louder (kitchen: the hero big, jumping back, arms out, screaming)', cam: X.KC(c9c, [[c9c, p14.hx, p14.hy + (960 - 800) / z14, z14 * 0.97], [END, p14.hx, p14.hy + (960 - 800) / (z14 * 1.03), z14 * 1.03]]),
    people: [X.who('me', p14, [[c9c - 0.3, 'sw332', o14]])] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['scared', 'sister', 'wrong', 'bored', 'door', 'juice', 'leaps', 'trips', 'rug', 'Crack', 'pain', 'ER', 'X-ray', 'broken', 'cast', 'backpack', 'closet', 'boo', 'screams', 'louder'], yAt: (t) => (t >= c9c ? 1180 : 1480) });
  X.sf(w(4, 'trips') - 0.05, 'pop', -12); X.sf(w(5, 'sharp') - 0.05, 'pop', -12); X.sf(w(7, 'shows') - 0.05, 'ding', -12); X.sf(w(9, 'yells') - 0.05, 'pop', -12);
  return X.done({ music: { t0: 0, t1: c9c }, beds: [[c7, c7b, 'ward']] });
}
