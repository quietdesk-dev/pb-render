// kit/wide/v3l289.js (W6q 12-20, K2/K3): s289 "What If You Ate Undercooked Chicken". Poses ONLY from the K2/K3 pose kit, clean cuts (no pans, no orbits), no same pose back to back, no framing used twice. Models: v3l286.js, v3l287.js, v3l284.js.
// Shots (who: pose): 1a yard_a hero eat (frame 0) | 1b street_a hero crutches (flash) | 2a kitchen_e hero holdUp pan | 2b living_a_party mom cheer (birthday banner) | 3a kitchen_a hero point at the golden platter | 3b board raw middle |
//   4a bath_s hero clutchStomach (seated) | 4b bed_teen_b hero lieBed (pain) | 5a bath_m hero cheer (feels better) | 5b bed_teen_a hero shocked (seated, feet) | 6a board nerve | 6b bed_teen_s hero thinking (seated) |
//   7 living_b hero stand -> fall (legs give out) | 8a hall_b hero shrug + nurse talk | 8b hosp_h hero crutches walk | 9a board platter + salad | 9b kitchen_b hero handsOnHead (seated) + mom holdUp salad, platter on the table (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carSeat, standOn, ACTIONS, CAST, fitText } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { addProp } from '../lib/acts.js';
import * as B from '../lib/boards289.js';
const ANG = ['yard_a', 'street_a', 'kitchen_e', 'living_a_party', 'kitchen_a', 'bath_s', 'bed_teen_b', 'bath_m', 'bed_teen_a', 'class_a', 'hall_b', 'hosp_h', 'kitchen_b', 'kitchen_c'];
const X = await S0('s289-ate-undercooked-chicken', ANG);
const { sin, cos, min, max, PI, abs } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', s: 0.96 };   // a TEEN (cooks for his mom's birthday): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#2FA86E', pants: '#2A3E7A' };
CAST.mom = { ...REAL_CAST.girlA, skin: HE.skin, hairCol: HE.hairCol, brow: HE.hairCol, hair: 'long', kind: 'sweater', top: '#E8704A', pants: '#3A3F5A', s: 1.02 };   // family: his skin + hair
CAST.nurse = { ...REAL_CAST.nurseA, hair: 'bob', hairCol: '#3B2416' };
// ---- held props (side-on, drawn at real size by addProp) ----
addProp('drum289', 7, 'h', { rot: -PI / 2, use: [0, -5.6], band: 3, draw(g) { g.rotate(PI / 2); g.translate(-2, 0); B.drumArt(g, 0, 0, 1, 0); } });
addProp('pan289', 17, 'h', { rot: -PI / 2, use: [-4, 0], band: 2.6, draw(g) { g.rotate(-PI / 2); B.panArt(g); } });
addProp('salad289', 9, 'h', { rot: -PI / 2, use: [0, 0], band: 0, draw(g) { g.rotate(-PI / 2); B.saladArt(g); } });
const PS = (pose, o = {}) => ({ pose, ...o });
// sw289: a kit pose with a small head sway (head only; the arms stay the kit's)
ACTIONS.sw289 = (t, o = {}) => { const { sw = 0.2, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
  const SK = HE.skin;
  // ---- word times ----
  const c1 = w(1, 'and') - 0.05, c2 = L0(2), c3 = w(2, 'his') - 0.2, c4 = L0(3), c5 = w(3, 'but') - 0.05, c6 = L0(4), c7 = w(4, 'days') - 0.05, c8 = L0(5), c9 = w(5, 'but') - 0.05, c10 = L0(6), c11 = w(6, 'attacks') - 0.15, c12 = L0(7), c13 = L0(8), c14 = w(8, 'learn') - 0.05, c15 = L0(9), c16 = w(9, 'the') - 0.02;
  const tFall = w(7, 'give') + 0.05;
  // ---------- V1a FRAME 0 "This guy ate undercooked chicken" (yard_a): at the birthday table he bites a chicken leg ----------
  const YA = 'yard_a', o1 = PS('eat', { prop: 'drum289', at: -0.3, bites: 1, ex: 'happy' }), q1 = seated(YA, 'tblHip', 'hero', 'sw289', o1, 1), p1 = q1.p, z1 = X.headZ(p1, 400);
  X.shot(YA, 0, c1, { label: '1a he bites a chicken leg at the birthday table (frame 0)', cam: push(0, c1, p1.hx + 0.2 * p1.r, p1.hy + 1.3 * p1.r, z1 * 0.88, 1.22),
    people: [X.who('me', p1, [[-1, 'sw289', q1.o]])], fore: [layer(YA, 'patio'), (g) => B.platterDraw(g, p1.hx - 1.1 * p1.r, pt(YA, 'tableTop')[1] + 0.35 * p1.r, 3.6 * p1.r, 3, 1)] });
  // ---------- V1b "and couldn't walk." (street_a, flash-forward): on crutches, one slow step ----------
  const SA = 'street_a', o2 = PS('crutches', { walk: 1, rate: 0.4, ex: 'pain' }), p2 = standOn(X, SA, 'side', 'hero', 'sw289', o2, 1), z2 = X.headZ(p2, 300);
  X.shot(SA, c1, c2, { label: "1b and couldn't walk (flash-forward: on crutches on the sidewalk)", cam: push(c1, c2, p2.hx + 0.6 * p2.r, p2.hy + 2.2 * p2.r, z2 * 0.97, 1.05),
    people: [X.who('me', p2, [[c1 - 1, 'sw289', o2]])] });
  // ---------- V2a "He cooks dinner for the first time," (kitchen_e): he holds up a pan of chicken ----------
  const KE = 'kitchen_e', o3 = PS('holdUp', { prop: 'pan289', ex: 'happy', at: 0.1 }), p3 = X.place(KE, 'fridgeHead', 'hero', 'sw289', o3, 0.25, 1), z3 = X.headZ(p3, 380);
  X.shot(KE, c2, c3, { label: '2a he cooks dinner: holds up a pan of chicken', cam: push(c2, c3, p3.hx, p3.hy + 1.3 * p3.r, z3 * 0.97, 1.06),
    people: [X.who('me', p3, [[c2 - 1, 'sw289', o3]])] });
  // ---------- V2b "for his mom's birthday." (living_a_party): mom cheers under the HAPPY BIRTHDAY banner ----------
  const LP = 'living_a_party', o4 = PS('holdCup', { seated: 1, furn: false, at: 0.1, ex: 'happy' }), q4 = seated(LP, 'couchHip', 'mom', 'sw289', o4, 1), p4 = q4.p, z4 = X.headZ(p4, 330);
  X.shot(LP, c3, c4, { label: "2b for his mom's birthday (mom on the couch under the HAPPY BIRTHDAY banner, a party cup)", cam: push(c3, c4, p4.hx + 0.2 * p4.r, p4.hy + 1.2 * p4.r, z4 * 0.97, 1.06),
    people: [X.who('mom', p4, [[c3 - 1, 'sw289', q4.o]])], fore: [layer(LP, 'table')] });
  // ---------- V3a "The chicken looks done outside," (kitchen_a): he points proudly at a golden platter on the counter ----------
  const KA = 'kitchen_a', o5 = PS('point', { ex: 'happy', at: 0.1 }), p5 = standOn(X, KA, 'counter', 'hero', 'sw289', o5, -1), z5 = X.headZ(p5, 330), cl5 = pt(KA, 'counterL');
  X.shot(KA, c4, c5, { label: '3a the chicken looks done outside (he points proudly at the golden platter on the counter)', cam: push(c4, c5, p5.hx - 1.7 * p5.r, p5.hy + 1.9 * p5.r, z5 * 0.97, 1.05),
    people: [X.who('me', p5, [[c4 - 1, 'sw289', o5]])], fore: [(g) => B.platterDraw(g, p5.hx - 3.9 * p5.r, cl5[1] + 0.35 * p5.r, 4.2 * p5.r, 4, 1)] });
  // ---------- V3b "but the middle is still raw." [board]: a drumstick cut open: pink in the middle ----------
  X.board(B.drumBoard, c5, c6, { label: '3b board: the drumstick is cut open, the middle is still pink', bg: '#E88A38', diagram: false, cam: X.KC(c5, [[c5, 540, 960, 1.0], [c6, 540, 975, 1.05]], false) });
  // ---------- V4a "Germs in the raw part give him" (bath_s): sitting on the closed lid, both hands on his belly ----------
  const BS = 'bath_s', o6 = PS('clutchStomach', { seated: 1, furn: false, at: 0.1, ex: 'pain' }), q6 = seated(BS, 'loHip', 'hero', 'sw289', o6, -1), p6 = q6.p, z6 = X.headZ(p6, 400);
  X.shot(BS, c6, c7, { label: '4a germs give him stomach cramps (sits on the lid, hands on his belly)', cam: push(c6, c7, p6.hx - 0.3 * p6.r, p6.hy + 1.2 * p6.r, z6 * 0.97, 1.06),
    people: [{ ...X.who('me', p6, [[c6 - 1, 'sw289', q6.o]]), yaw: 0.3 }] });
  // ---------- V4b "days of stomach cramps." (bed_teen_b): days in bed, shoulders + arms above the blanket, wincing ----------
  const BB = 'bed_teen_b', o7 = PS('lieBed', { ex: 'pain' }), p7 = X.place(BB, 'lieHead', 'hero', 'sw289', o7, 0.25, 1), z7 = X.headZ(p7, 400);
  X.shot(BB, c7, c8, { label: '4b days of stomach cramps (in bed, wincing)', cam: push(c7, c8, p7.hx + 0.5 * p7.r, p7.hy + 1.2 * p7.r, z7 * 0.97, 1.05),
    people: [{ ...X.who('me', p7, [[c7 - 1, 'sw289', o7]], { clipBelow: p7.hy + 1.5 * p7.r }), front: true }], fore: [layer(BB, 'blanket')] });
  // ---------- V5a "He feels better," (bath_m): at the bathroom mirror, fist up, a relieved cheer ----------
  const LB = 'bath_m', o8 = PS('cheer', { ex: 'happy', at: 0.1 }), p8 = standOn(X, LB, 'mir', 'hero', 'sw289', o8, 1), z8 = X.headZ(p8, 330);
  X.shot(LB, c8, c9, { label: '5a he feels better (at the bathroom mirror, a relieved cheer)', cam: push(c8, c9, p8.hx, p8.hy + 1.3 * p8.r, z8 * 0.97, 1.06),
    people: [X.who('me', p8, [[c8 - 1, 'sw289', o8]])], fore: [layer(LB, 'vanity')] });
  // ---------- V5b "but soon his feet start tingling." (bed_teen_a): on the bed edge he stares down at his feet, startled ----------
  const BA = 'bed_teen_a', o9 = PS('shocked', { seated: 1, furn: false, at: 0.1, ex: 'worried' }), q9 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw289', o9, 1), p9 = q9.p, z9 = X.headZ(p9, 350);
  X.shot(BA, c9, c10, { label: '5b but soon his feet start tingling (on the bed edge, startled)', cam: push(c9, c10, p9.hx + 0.2 * p9.r, p9.hy + 1.5 * p9.r, z9 * 0.97, 1.06),
    people: [X.who('me', p9, [[c9 - 1, 'sw289', q9.o]])], fore: [layer(BA, 'mid')] });
  // ---------- V6a "His body, still fighting the germs, attacks his own nerves." [board] ----------
  X.board(B.nerveBoard, c10, c11, { label: '6a board: the defender cells turn on the nerve and bite its coating', bg: '#1B2A6B', diagram: false, cam: X.KC(c10, [[c10, 540, 960, 1.0], [c11, 540, 975, 1.05]], false) });
  // ---------- V6b "attacks his own nerves." (class_a): at his desk in class he holds up his tingling hand, shaking it, worried ----------
  const CA = 'class_a', o10 = PS('point', { seated: 1, furn: false, at: 0.1, ex: 'worried' }), q10 = seated(CA, 'hip', 'hero', 'sw289', o10, 1), p10 = q10.p, z10 = X.headZ(p10, 360);
  X.shot(CA, c11, c12, { label: '6b attacks his own nerves (at his desk in class, points at his tingling hand)', cam: push(c11, c12, p10.hx + 0.3 * p10.r, p10.hy + 1.5 * p10.r, z10 * 0.97, 1.06),
    people: [{ ...X.who('me', p10, [[c11 - 1, 'sw289', q10.o]], { clipBelow: 2112 }), hideBelow: 'FB' }], fore: [layer(CA, 'mid')] });
  // ---------- V7 "Soon his legs give out, and he falls getting out of bed." (living_a): he stands, then his legs buckle and he drops ----------
  const LA = 'kitchen_c', o11 = PS('stand', { ex: 'worried' }), o11f = PS('fall', { ex: 'pain', stay: 1, at: 0.05 }), p11 = standOn(X, LA, 'counter', 'hero', 'sw289', o11, 1), z11 = X.headZ(p11, 300);
  const BM = 'bath_m', o11a = PS('winceHand', { ex: 'pain', at: 0.1 }), p11a = standOn(X, BM, 'mir', 'hero', 'sw289', o11a, -1), z11a = X.headZ(p11a, 300), c12b = w(7, 'give') - 0.1;
  X.shot(BM, c12, c12b, { label: '7a soon his legs hurt (bathroom, wider, wincing at his leg)', cam: push(c12, c12b, p11a.hx, p11a.hy + 2.0 * p11a.r, z11a * 0.9, 1.05),
    people: [X.who('me', p11a, [[c12 - 1, 'sw289', o11a]])], fore: [layer(BM, 'vanity')] });
  X.shot(LA, c12b, c13, { label: '7b his legs give out (he stands, buckles and drops to the kitchen floor)', cam: X.KC(c12b, [[c12b, p11.hx - 0.3 * p11.r, p11.hy + 1.4 * p11.r, z11 * 1.0], [tFall - 0.1, p11.hx - 0.3 * p11.r, p11.hy + 1.4 * p11.r, z11 * 1.04], [tFall + 0.5, p11.hx - 0.6 * p11.r, p11.hy + 1.9 * p11.r, z11 * 0.8], [c13, p11.hx - 0.6 * p11.r, p11.hy + 1.9 * p11.r, z11 * 0.85]]),
    people: [{ ...X.who('me', p11, [[c12b - 1, 'pose', o11], [tFall, 'pose', o11f]]), yaw: 0.45 }] });
  // ---------- V8a "In the hospital, he has to" (hall_b): the hospital hallway, he shrugs, the nurse beside him encourages ----------
  const HB = 'hall_b', o12 = PS('shrug', { ex: 'worried', hold: 1.2, at: 0.2 }), o12n = PS('talk', { beats: [0.2, 0.8], ex: 'happy' }), p12 = X.place(HB, 'head', 'hero', 'sw289', o12, 0.25, 1), hd12 = pt(HB, 'head');
  const pN12 = X.place(HB, [hd12[0] + 0.9 * p12.r * 3.2, hd12[1] + 20, ppm(HB, 'head')], 'nurse', 'sw289', o12n, 0.25, -1);
  const z12 = min(X.headZ(p12, 300), 1080 / (abs(p12.hx - pN12.hx) + 4.2 * p12.r)), cx12 = (p12.hx + pN12.hx) / 2, cy12 = p12.hy + 1.6 * p12.r;
  X.shot(HB, c13, c14, { label: '8a in the hospital hallway, the nurse beside him', cam: push(c13, c14, cx12, cy12, z12 * 0.97, 1.05),
    people: [X.who('me', p12, [[c13 - 1, 'sw289', o12]]), X.who('nurse', pN12, [[c13 - 1, 'sw289', o12n]])] });
  // ---------- V8b "learn to walk again, one step at a time." (hosp_h): on crutches, slow steps down the corridor ----------
  const HH = 'hosp_h', o13 = PS('crutches', { walk: 1, rate: 0.5, ex: 'determined' }), p13 = slide(standOn(X, HH, 'push', 'hero', 'sw289', o13, 1), 560), z13 = X.headZ(p13, 260);
  X.shot(HH, c14, c15, { label: '8b learn to walk again (on crutches, one step at a time, down the hospital corridor)', cam: push(c14, c15, p13.hx + 0.8 * p13.r, p13.hy + 2.6 * p13.r, z13 * 0.97, 1.06),
    people: [X.who('me', p13, [[c14 - 1, 'sw289', o13]])] });
  // ---------- V9a "His mom never touched" [board]: the birthday table: the platter untouched, mom's plate clean, a salad ----------
  X.board(B.plateBoard, c15, c16, { label: "9a board: the chicken platter untouched, mom's plate clean, a bowl of salad", bg: '#F08A4A', diagram: false, cam: X.KC(c15, [[c15, 540, 960, 1.0], [c16, 540, 975, 1.04]], false) });
  // ---------- V9b "the chicken. She's a vegetarian." (kitchen_b) THE PUNCHLINE: he shrugs, big; mom holds up her salad; the untouched platter on the table ----------
  const KB = 'kitchen_b', o14 = PS('shrug', { seated: 1, furn: false, at: 0.1, hold: 1.6, ex: 'shocked', mouth: 0.4 }), q14 = seated(KB, 'seatHip', 'hero', 'sw289', o14, 1), p14 = q14.p;
  const sh14 = pt(KB, 'seatHead'), o14m = PS('holdUp', { prop: 'salad289', ex: 'happy', at: 0.1 }), pM14 = X.place(KB, [sh14[0] + 3.3 * p14.r, sh14[1] - 0.5 * p14.r, ppm(KB, 'seatHead')], 'mom', 'sw289', o14m, 0.25, -1);
  const z14 = min(X.headZ(p14, 345), 1080 / (abs(p14.hx - pM14.hx) + 3.0 * p14.r)), cx14 = (p14.hx + pM14.hx) / 2, cy14 = max(960 / z14, p14.hy + 0.8 * p14.r), pl = pt(KB, 'plate');
  X.shot(KB, c16, END, { label: "9b the punchline: he holds his head, big; mom holds up her salad; the chicken platter untouched on the table", cam: push(c16, END, cx14, cy14, z14 * 0.98, 1.05),
    people: [X.who('mom', pM14, [[c16 - 1, 'sw289', o14m]], { clipBelow: pl[1] }), X.who('me', p14, [[c16 - 1, 'sw289', q14.o]])], fore: [layer(KB, 'mid'), (g) => B.platterDraw(g, p14.hx + 0.1 * p14.r, pl[1] - 0.2 * p14.r, 3.8 * p14.r, 4, 1)] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ px: 62, em: ['chicken', 'walk', 'cooks', 'birthday', 'raw', 'germs', 'cramps', 'tingling', 'nerves', 'legs', 'falls', 'hospital', 'step', 'vegetarian'], yAt: () => 1480 });
  X.sf(w(3, 'raw') - 0.05, 'pop', -12); X.sf(w(6, 'attacks') + 0.05, 'pop', -12); X.sf(tFall + 0.35, 'thump', -9); X.sf(w(9, "she's") - 0.05, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c16 }, beds: [[c6, c13, 'room'], [c13, c15, 'ward']] });
}
