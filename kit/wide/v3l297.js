// kit/wide/v3l297.js (W7a 12-20, K2/K3): s297 "What If You Breathed Too Fast". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, never two boards in a row, every framing <= 2.5 s. Models: v3l302.js, v3l289.js.
// Shots (who: pose): 1 class_a hero handsFace (frame 0) | 2 clinic_c hero winceHand (flash-forward) | 3 class_b teacher holdUp (test sheet) | 3b class_a insert: a TEST sheet drops on the desk | 4 board breath (heart + lungs, fast) |
//   5 class_b hero clutchChest | 6 board gas (CO2 leaves, meter drops) | 7 hall_b hero winceHand | 8 board claw hands | 9 clinic_a friend talk | 10 clinic_c hero sitChair + nurse talk |
//   11 board calm breath | 12 street_c hero talk (open hands) | 13 class_a teacher phone (texts) | 14 bed_teen_a hero phone -> shrug, NEW MESSAGE card: ONLY A PRACTICE TEST (the punchline, big).
// Kit gap (logged): no "claw hands" pose (both hands curled in front of the chest): the claws are a board (clawBoard) + winceHand.
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST, fitText } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards297.js';
const ANG = ['class_a', 'class_b', 'hall_b', 'clinic_a', 'clinic_c', 'street_c', 'bed_teen_a'];
const X = await S0('s297-breathed-too-fast', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.girlC, hair: 'bob', s: 0.94 };   // a TEEN (school): the hero girl
CAST.hero = { ...HE, kind: 'hoodie', top: '#D8387A', pants: '#2F3A5A' };
CAST.fr = { ...REAL_CAST.girlE, kind: 'tee', top: '#2FA8C8', pants: '#3A3F5A', s: 1.0 };   // her friend: clearly different (afro, darker skin, blue tee)
CAST.nurse = { ...REAL_CAST.nurseA, skin: REAL_CAST.girlD.skin, hair: 'bob', hairCol: '#3B2416' };
CAST.tch = { ...REAL_CAST.girlD, kind: 'jacket', top: '#8A2F5A', inner: '#F6E7D8', pants: '#34405A', s: 0.97 };   // the teacher: an adult
const SK = HE.skin;
const PS = (pose, o = {}) => ({ pose, ...o });
// sw297: a kit pose with a small head sway (head only; the arms stay the kit's)
ACTIONS.sw297 = (t, o = {}) => { const { sw = 0.2, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const cc = (x, y, z) => [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z];   // keep the camera inside the plate (no black band)
  const push = (t0, t1, x, y, z, k = 1.06) => { const a = cc(x, y, z), b = cc(x, y, z * k); return X.KC(t0, [[t0, ...a], [t1, ...b]]); };
  // ---- word times (every cut on a word / line start) ----
  const c1 = w(1, 'her') - 0.1, c2 = L0(2), c3 = w(2, 'forgot') - 0.05, c4 = L0(3), c5 = w(3, 'faster') - 0.13, c6 = w(4, 'blows') - 0.23, c7 = L0(5) - 0.3, c8 = w(5, 'up') - 0.02, c9 = L0(6), c10 = w(6, "nurse's") - 0.05, c11 = w(7, 'down'), c12 = L0(8), c13 = L0(9) - 0.25, c14 = w(9, 'class') + 0.2;
  const tIt = w(9, 'it') - 0.1, tPr = w(9, 'practice') - 0.15;
  // ---------- V1 FRAME 0 "This girl breathed so fast, her hands locked up." (class_a): at her desk, panicking, both hands up by her face, breathing fast ----------
  const CA = 'class_a', o1 = PS('handsFace', { seated: 1, furn: false, at: 0.05, ex: 'shocked' }), q1 = seated(CA, 'hip', 'hero', 'sw297', o1, 1), p1 = q1.p, z1 = X.headZ(p1, 400);
  X.shot(CA, 0, c1, { label: '1 frame 0: at her desk she panics, both hands up at her face, breathing fast', cam: push(0, c1, p1.hx + 0.3 * p1.r, p1.hy + 1.1 * p1.r, z1 * 0.97, 1.05),
    people: [{ ...X.who('me', p1, [[-1, 'sw297', q1.o]], { clipBelow: 2112 }) }], fore: [layer(CA, 'mid')] });
  // ---------- V2 "her hands locked up." (clinic_c, flash-forward, close): on the exam table she holds up a stiff, shaking hand ----------
  const KL = 'clinic_c', o2 = PS('winceHand', { seated: 1, furn: false, at: 0.1, ex: 'pain' }), q2 = seated(KL, 'patHip', 'hero', 'sw297', o2, 1), p2 = q2.p, z2 = X.headZ(p2, 440);
  X.shot(KL, c1, c2, { label: '2 her hands locked up (flash-forward, clinic CLOSE: she holds up a stiff, shaking hand)', cam: push(c1, c2, p2.hx + 0.3 * p2.r, p2.hy + 1.0 * p2.r, z2 * 0.97, 1.05),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw297', q2.o]]), yaw: 0.2 }] });
  // ---------- V3 "The teacher hands out a test" (class_b): the teacher stands by the globe and holds out a test sheet ----------
  const CB = 'class_b', TC = { ex: 'neutral', prop: 'paper297', at: 0.1 }, o3 = PS('holdUp', TC), p3 = X.place(CB, [700, 1080, ppm(CB, 'head')], 'tch', 'sw297', o3, 0.25, 1), z3 = X.headZ(p3, 430);
  X.shot(CB, c2, c3, { label: '3 the teacher hands out a test (class: she stands by the globe holding out a test sheet)', cam: push(c2, c3, p3.hx + 0.5 * p3.r, p3.hy + 0.9 * p3.r, z3 * 0.97, 1.05),
    people: [X.who('tch', p3, [[c2 - 1, 'sw297', o3]], { clipBelow: 2000 })], fore: [layer(CB, 'mid')] });
  // ---------- V3b "a test she forgot to study for." (class_a, insert): a TEST sheet drops on the empty desk ----------
  const dk = pt(CA, 'deskTop'), kd = (t) => ss((t - c3) / 0.35);
  X.shot(CA, c3, c4, { label: '3b insert: a TEST sheet, all question marks, drops onto her desk', cam: X.KC(c3, [[c3, 830, 1960, 1.4], [c4, 830, 1930, 1.5]]),
    people: [], fore: [layer(CA, 'mid'), (g, a, b, t) => B.paperOn(g, dk[0] + 40, dk[1] - 70, 560, kd(t), t)] });
  // ---------- V4 [board] "Her heart pounds, and she starts breathing" ----------
  X.board(B.breathBoard, c4, c5, { label: '4 board: the heart pounds, the pulse line races, the lungs puff fast', bg: '#B23A52', diagram: false, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 975, 1.05]], false) });
  // ---------- V5 "faster and faster." (class_b): at her desk, both hands on her chest, breathing fast ----------
  const o5 = PS('clutchChest', { seated: 1, furn: false, at: 0.1, ex: 'scared' }), q5 = seated(CB, [pt(CB, 'hip')[0], pt(CB, 'hip')[1] - 260, ppm(CB, 'hip')], 'hero', 'sw297', o5, 1), p5 = q5.p, z5 = X.headZ(p5, 420);
  X.shot(CB, c5, c6, { label: '5 faster and faster (class, the other side: both palms on her chest, breathing hard)', cam: push(c5, c6, p5.hx + 0.9 * p5.r, p5.hy + 1.1 * p5.r, z5 * 0.97, 1.05),
    people: [{ ...X.who('me', p5, [[c5 - 1, 'sw297', q5.o]], { clipBelow: 2450 }), yaw: 0.3 }], fore: [layer(CB, 'mid')] });
  // ---------- V6 [board] "Breathing that fast blows out too much of a gas her body needs." ----------
  X.board(B.gasBoard, c6, c7, { label: '6 board: CO2 molecules rush out of the lungs, the CO2 meter drops', bg: '#2A6F9A', diagram: false, cam: X.KC(c6, [[c6, 540, 960, 1.0], [c7, 540, 975, 1.05]], false) });
  // ---------- V7 "Her fingers tingle, then her hands curl" (hall_b): she stumbles into the hallway holding up a stiff, shaking hand ----------
  const HB = 'hall_b', o7 = PS('winceHand', { at: 0.1, ex: 'pain' }), p7 = X.place(HB, 'head', 'hero', 'sw297', o7, 0.25, 1), z7 = X.headZ(p7, 440);
  X.shot(HB, c7, c8, { label: '7 her fingers tingle, her hand curls (hallway: she holds up a stiff, shaking hand)', cam: push(c7, c8, p7.hx + 0.3 * p7.r, p7.hy + 0.7 * p7.r, z7 * 0.97, 1.05),
    people: [X.who('me', p7, [[c7 - 1, 'sw297', o7]])] });
  // ---------- V8 [board] "up like claws and won't open." ----------
  X.board(B.clawBoard, c8, c9, { label: "8 board: both hands locked in stiff claws, tingling sparkles", bg: '#7A1F48', diagram: false, o: { skin: SK }, cam: X.KC(c8, [[c8, 540, 960, 1.0], [c9, 540, 975, 1.05]], false) });
  // ---------- V9 "Her friend rushes her to the nurse's office." (clinic_a): the friend talks in toward the nurse ----------
  const KA = 'clinic_a', o9 = PS('talk', { beats: [0.2, 0.7, 1.2], ex: 'worried' }), p9 = X.place(KA, [pt(KA, 'docHead')[0] - 260, pt(KA, 'docHead')[1], ppm(KA, 'docHead')], 'fr', 'sw297', o9, 0.25, 1), z9 = X.headZ(p9, 440);
  X.shot(KA, c9, c10, { label: "9 her friend rushes her to the nurse's office (clinic: the friend talks in)", cam: push(c9, c10, p9.hx - 0.3 * p9.r, p9.hy + 0.7 * p9.r, z9 * 0.97, 1.05),
    people: [X.who('fr', p9, [[c9 - 1, 'sw297', o9]])] });
  // ---------- V10 "The nurse helps her slow down," (clinic_c): she sits on the cot, the nurse coaches her ----------
  const o10 = PS('sitChair', { seated: 1, furn: false, ex: 'worried' }), o10d = PS('talk', { seated: 1, furn: false, beats: [0.3, 1.1, 1.9], ex: 'neutral' }), q10 = seated(KL, 'patHip', 'hero', 'sw297', o10, 1), q10d = seated(KL, 'docHip', 'nurse', 'sw297', o10d, -1), pP = q10.p, pN = q10d.p;
  const z10 = min(X.headZ(pP, 320), 1080 / (abs(pN.hx - pP.hx) + 4.6 * pP.r)), cx10 = (pP.hx - pP.r + pN.hx + pN.r) / 2, cy10 = (pP.hy + pN.hy) / 2 + 1.0 * pP.r;
  X.shot(KL, c10, c11, { label: '10 the nurse helps her slow down (clinic: she sits, the nurse coaches her)', cam: push(c10, c11, cx10, cy10, z10 * 0.96, 1.04),
    people: [{ ...X.who('me', pP, [[c10 - 1, 'sw297', q10.o]]), yaw: 0.5 }, { ...X.who('nurse', pN, [[c10 - 1, 'sw297', q10d.o]]), yaw: 0.5 }] });
  // ---------- V11 [board] "one long breath at a time." ----------
  X.board(B.breathBoard, c11, c12, { label: '11 board: slow calm breaths, the heart slows, the lungs fill in green', bg: '#2FA58E', diagram: false, o: { calm: 1 }, cam: X.KC(c11, [[c11, 540, 960, 1.0], [c12, 540, 975, 1.05]], false) });
  // ---------- V12 "Ten minutes later, her hands finally open up again." (street_c): walking home, she wiggles her open fingers in a wave ----------
  const SC = 'street_c', o12 = PS('talk', { beats: [0.3, 0.9, 1.5], ex: 'happy' }), p12 = standOn(X, SC, 'walk', 'hero', 'sw297', o12, -1), z12 = X.headZ(p12, 440);
  X.shot(SC, c12, c13, { label: '12 ten minutes later her hands open up again (outside, walking home, a happy wave)', cam: push(c12, c13, p12.hx, p12.hy + 0.7 * p12.r, z12 * 0.97, 1.05),
    people: [X.who('me', p12, [[c12 - 1, 'sw297', o12]])] });
  // ---------- V13 "Then the teacher texts the class:" (class_a): the teacher at the chalkboard texts on her phone ----------
  const o13 = PS('phone', { at: 0.1, ex: 'neutral' }), p13 = X.place(CA, [1150, 1090, ppm(CA, 'head')], 'tch', 'sw297', o13, 0.25, -1), z13 = X.headZ(p13, 440);
  X.shot(CA, c13, c14, { label: '13 then the teacher texts the class (class: she types on her phone at the chalkboard)', cam: push(c13, c14, p13.hx - 0.3 * p13.r, p13.hy + 0.8 * p13.r, z13 * 0.97, 1.05),
    people: [X.who('tch', p13, [[c13 - 1, 'sw297', o13]], { clipBelow: 2000 })], fore: [layer(CA, 'mid')] });
  // ---------- V14 THE PUNCHLINE "it was only a practice test." (bed_teen_a): on the bed edge, BIG, she reads the text, then grabs her head; a card: ONLY A PRACTICE TEST ----------
  const BE = 'bed_teen_a', o14 = PS('phone', { seated: 1, furn: false, at: 0.05, ex: 'focus' }), o14b = PS('handsOnHead', { seated: 1, furn: false, at: 0.1, ex: 'shocked' }), q14 = seated(BE, X.proj(BE, [-0.3, 0.54, -1.08]), 'hero', 'sw297', o14, 1), p14 = q14.p, z14 = X.headZ(p14, 400), r14 = p14.r;
  const cm = (g, a, b, t) => B.msgCard(g, p14.hx + 0.1 * r14, p14.hy - 2.9 * r14, 4.3 * r14, ss((t - (tIt - 0.05)) / 0.3), t);
  X.shot(BE, c14, END, { label: '14 PUNCHLINE: on the bed edge she reads it, then grabs her head; a card: ONLY A PRACTICE TEST', cam: X.KC(c14, [[c14, ...cc(p14.hx, p14.hy - 0.45 * r14, z14 * 0.95)], [END, ...cc(p14.hx, p14.hy - 0.45 * r14, z14 * 1.0)]]),
    people: [X.who('me', p14, [[c14 - 1, 'sw297', q14.o], [tPr, 'sw297', PS('shrug', { seated: 1, furn: false, at: 0, hold: 1.4, ex: 'shocked' })]])], fore: [layer(BE, 'mid'), cm] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['hands', 'locked', 'test', 'faster', 'gas', 'tingle', 'claws', 'nurse', 'breath', 'open', 'practice'], yAt: () => 1480 });
  X.sf(w(1, 'locked') + 0.05, 'pop', -12); X.sf(c3 + 0.1, 'tick', -11); X.sf(w(4, 'gas') - 0.02, 'pop', -12); X.sf(w(7, 'long') - 0.02, 'ding', -13); X.sf(w(9, 'texts') + 0.02, 'ding', -11); X.sf(tPr, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c14 }, beds: [[c9, c12, 'room']] });
}
