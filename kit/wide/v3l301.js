// kit/wide/v3l301.js (W7e 12-20, K2/K3): s301 "What If You Took Headache Pills Every Day". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, never two boards in a row, every framing <= ~2.5 s. A TEEN hero (school); the doctor is an adult. Models: v3l297.js, v3l298.js.
// Shots (who: pose): 1a kitchen_c hero drink (frame 0) | 1b bed_teen_a hero sitChair (pain) | 2a living_a hero stand (pain) | 2b bath_m hero holdUp pill bottle | 3 board calendar of pill marks |
//   4a bed_teen_b hero lieBed (morning) | 4b kitchen_b hero sitChair | 5a class_b hero thinking (squints, away) | 5b class_a insert: glare on the chalkboard | 6a clinic_c hero sitChair + doc talk |
//   6b clinic_b doc holdUp bottle | 7 board brain seesaw | 8a yard_a hero sitChair (rough week) | 8b street_b hero walk (better) | 9a class_a hero sitChair happy, board behind |
//   9b class_b hero handsOnHead BIG + POP QUIZ! card (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST, fitText } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards301.js';
import '../lib/boards288.js';   // registers the pills288 prop (loose pills in a hand)
const ANG = ['kitchen_c', 'bed_teen_a', 'living_a', 'bath_m', 'kitchen_e', 'bed_teen_b', 'kitchen_b', 'class_b', 'class_a', 'clinic_c', 'clinic_d', 'yard_a', 'street_b'];
const X = await S0('s301-took-headache-pills', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', beard: null, s: 0.98 };   // a TEEN (school): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'hoodie', top: '#E8704A', pants: '#2F3A5A' };
CAST.doc = { ...REAL_CAST.docA };
const PS = (pose, o = {}) => ({ pose, ...o });
// sw301: a kit pose with a small head sway (head only; the arms stay the kit's), optional second face
ACTIONS.sw301 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (ex2 && t >= exAt) P.ex = ex2; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const cc = (x, y, z) => [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z];   // keep the camera inside the plate (no black band)
  const push = (t0, t1, x, y, z, k = 1.13) => { const a = cc(x, y, z), b = cc(x, y, z * k); return X.KC(t0, [[t0, ...a], [t1, ...b]]); };
  // ---- word times (every cut on a word / line start) ----
  const c1 = w(1, 'headaches') + 0.1, c2 = L0(2), c3 = w(2, 'grabs') - 0.05, c4 = L0(3), c4b = w(3, 'almost') - 0.05, c5 = L0(4), c6 = w(4, 'every') - 0.05, c7 = L0(5), c8 = w(5, 'bright') - 0.05, c9 = L0(6), c10 = w(6, 'is') - 0.05, c11 = L0(7), c11b = w(7, 'so') - 0.05, c12 = L0(8), c13 = w(8, 'before') - 0.05, c14 = L0(9), c15 = w(9, 'pop') - 0.45;
  const tQ = w(9, 'pop') - 0.1;
  // ---------- 1a FRAME 0 "This guy took headache pills," (kitchen_c): at the counter he swallows a pill with a glass of water, wincing ----------
  const K1 = 'kitchen_c', o1 = PS('eat', { prop: 'pills288', at: -0.5, bites: 2, ex: 'pain', sw: 2 }), p1 = standOn(X, K1, 'counter', 'hero', 'sw301', o1, 1), z1 = X.headZ(p1, 540);
  X.shot(K1, 0, c1, { label: '1a took headache pills (kitchen counter: he pops pills into his mouth, wincing) (frame 0)', cam: push(0, c1, p1.hx + 0.2 * p1.r, p1.hy + 1.0 * p1.r, z1 * 0.97, 1.13),
    people: [X.who('me', p1, [[-1, 'sw301', o1]])] });
  // ---------- 1b "and his headaches got worse. Here's why." (bed_teen_a): on the bed edge, pained ----------
  const BE = 'bed_teen_a', o2 = PS('sitChair', { seated: 1, furn: false, ex: 'pain', sw: 1.2 }), q2 = seated(BE, X.proj(BE, [-0.3, 0.54, -1.08]), 'hero', 'sw301', o2, 1), p2 = q2.p, z2 = X.headZ(p2, 420);
  X.shot(BE, c1, c2, { label: "1b his headaches got worse (bed edge, pained face)", cam: push(c1, c2, p2.hx + 0.1 * p2.r, p2.hy + 1.2 * p2.r, z2 * 0.95, 1.13),
    people: [X.who('me', p2, [[c1 - 1, 'sw301', q2.o]])], fore: [layer(BE, 'mid')] });
  // ---------- 2a "Every time his head hurts," (living_a): behind the couch, he stands pained ----------
  const LA = 'living_a', o3 = PS('sitCouch', { seated: 1, furn: false, ex: 'pain', sw: 1.4 }), q3 = seated(LA, 'couchHip', 'hero', 'sw301', o3, 1), p3 = q3.p, z3 = X.headZ(p3, 400);
  X.shot(LA, c2, c3, { label: '2a every time his head hurts (living room: he sits on the couch, pained)', cam: push(c2, c3, p3.hx - 0.2 * p3.r, p3.hy + 1.3 * p3.r, z3 * 0.95, 1.13),
    people: [X.who('me', p3, [[c2 - 1, 'sw301', q3.o]])], fore: [layer(LA, 'table')] });
  // ---------- 2b "he grabs pills from the cabinet." (bath_m): at the mirror he holds up an orange pill bottle ----------
  const BM = 'bath_m', o4 = PS('holdUp', { prop: 'pillbottle301', at: 0.1, ex: 'worried' }), p4 = standOn(X, BM, 'mir', 'hero', 'sw301', o4, 1), z4 = X.headZ(p4, 400);
  X.shot(BM, c3, c4, { label: '2b he grabs pills from the cabinet (bathroom mirror: he holds up an orange pill bottle)', cam: push(c3, c4, p4.hx + 0.1 * p4.r, p4.hy + 1.3 * p4.r, z4 * 0.97, 1.13),
    people: [X.who('me', p4, [[c3 - 1, 'sw301', o4]])], fore: [layer(BM, 'vanity')] });
  // ---------- 3a [board] "Soon he's taking them" ----------
  X.board(B.calBoard, c4, c4b, { label: "3a board: a month calendar fills fast with little pill marks (no counts)", bg: '#C98A4A', diagram: false, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c4b, 540, 975, 1.05]], false) });
  // ---------- 3b "almost every single day." (kitchen_e): at the fridge he pops pills again ----------
  const KE = 'kitchen_e', o3b = PS('eat', { prop: 'pills288', at: -0.3, bites: 2, ex: 'tired', sw: 2 }), p3b = X.place(KE, 'fridgeHead', 'hero', 'sw301', o3b, 0.25, 1), z3b = X.headZ(p3b, 400);
  X.shot(KE, c4b, c5, { label: '3b almost every single day (kitchen at the fridge: he pops pills again)', cam: push(c4b, c5, p3b.hx, p3b.hy + 1.3 * p3b.r, z3b * 0.97, 1.13),
    people: [X.who('me', p3b, [[c4b - 1, 'sw301', o3b]])] });
  // ---------- 4a "But the headaches come back" (bed_teen_b): waking in bed, shoulders + arms above the blanket, wincing ----------
  const BB = 'bed_teen_b', o5 = PS('lieBed', { ex: 'pain' }), p5 = X.place(BB, 'lieHead', 'hero', 'sw301', o5, 0.25, 1), z5 = X.headZ(p5, 400);
  X.shot(BB, c5, c6, { label: '4a the headaches come back (waking in bed, wincing)', cam: push(c5, c6, p5.hx + 0.5 * p5.r, p5.hy + 1.2 * p5.r, z5 * 0.97, 1.13),
    people: [{ ...X.who('me', p5, [[c5 - 1, 'sw301', o5]], { clipBelow: p5.hy + 1.5 * p5.r }), front: true }], fore: [layer(BB, 'blanket')] });
  // ---------- 4b "every morning, worse than before." (kitchen_b): at the breakfast table, he sits, pained ----------
  const KB = 'kitchen_b', o6 = PS('holdCup', { seated: 1, furn: false, prop: 'cup', ex: 'pain', sw: 1.3 }), q6 = seated(KB, 'seatHip', 'hero', 'sw301', o6, 1), p6 = q6.p, z6 = X.headZ(p6, 400);
  X.shot(KB, c6, c7, { label: '4b every morning, worse than before (breakfast table, pained)', cam: push(c6, c7, p6.hx + 0.3 * p6.r, p6.hy + 1.4 * p6.r, z6 * 0.9, 1.13),
    people: [X.who('me', p6, [[c6 - 1, 'sw301', q6.o]])], fore: [layer(KB, 'mid')] });
  // ---------- 5a "At school, he can't even look" (class_b): at his desk, squinting, face turned away ----------
  const CB = 'class_b', o7 = PS('armsCrossed', { seated: 1, furn: false, ex: 'pain', sw: 0.8 }), q7 = seated(CB, [pt(CB, 'hip')[0], pt(CB, 'hip')[1] - 260, ppm(CB, 'hip')], 'hero', 'sw301', o7, 1), p7 = q7.p, z7 = X.headZ(p7, 340);
  X.shot(CB, c7, c8, { label: "5a at school he can't even look (class, the other side: he squints, face turned away)", cam: push(c7, c8, p7.hx + 0.9 * p7.r, p7.hy + 1.3 * p7.r, z7 * 0.95, 1.13),
    people: [{ ...X.who('me', p7, [[c7 - 1, 'sw301', q7.o]], { clipBelow: 2450 }), yaw: 0.45 }], fore: [layer(CB, 'mid')] });
  // ---------- 5b "at the bright board." (class_a insert): the chalkboard, too bright; a soft glare ----------
  const CA = 'class_a', bd = pt(CA, 'board'), kg = (t) => ss((t - c8) / 0.35);
  X.shot(CA, c8, c9, { label: '5b insert: the bright chalkboard, a soft glare', cam: X.KC(c8, [[c8, bd[0], bd[1] + 120, 1.15], [c9, bd[0], bd[1] + 100, 1.28]]),
    people: [], fore: [layer(CA, 'mid'), (g, a, b, t) => B.glare(g, bd[0], bd[1], 520, kg(t), t)] });
  // ---------- 6a "The doctor says taking them that often" (clinic_c): he sits on the exam table and listens, worried (the doctor is in the next shot) ----------
  const KL = 'clinic_c', o8 = PS('sitChair', { seated: 1, furn: false, ex: 'worried' }), q8 = seated(KL, 'patHip', 'hero', 'sw301', o8, 1), pP = q8.p, z8 = X.headZ(pP, 420);
  X.shot(KL, c9, c10, { label: '6a the doctor says taking them that often (clinic: he sits on the exam table and listens, worried)', cam: push(c9, c10, pP.hx + 0.5 * pP.r, pP.hy + 1.2 * pP.r, z8 * 0.95, 1.13),
    people: [{ ...X.who('me', pP, [[c9 - 1, 'sw301', q8.o]]), yaw: 0.4 }] });
  // ---------- 6b "is causing the headaches." (clinic_b): the doctor holds up the pill bottle ----------
  const KA = 'clinic_d', o9 = PS('holdUp', { prop: 'pillbottle301', at: 0.1, ex: 'focus' }), p9 = X.place(KA, [1180, pt(KA, 'docHead')[1], ppm(KA, 'docHead')], 'doc', 'sw301', o9, 0.25, -1), z9 = X.headZ(p9, 420);
  X.shot(KA, c10, c11, { label: '6b is causing the headaches (clinic: the doctor holds up the pill bottle)', cam: push(c10, c11, p9.hx + 0.5 * p9.r, p9.hy + 1.0 * p9.r, z9 * 0.95, 1.13),
    people: [X.who('doc', p9, [[c10 - 1, 'sw301', o9]])] });
  // ---------- 7a [board] "His brain got used to the pills," ----------
  X.board(B.brainBoard, c11, c11b, { label: '7a board: a brain on a seesaw: pill on = up (no faces)', bg: '#3A2A78', diagram: false, cam: X.KC(c11, [[c11, 540, 960, 1.0], [c11b, 540, 975, 1.05]], false) });
  // ---------- 7b "so it hurts every time they wear off." (bath_m): he holds his shaking hand up / winces at the mirror ----------
  const o7b = PS('winceHand', { at: 0.1, ex: 'pain', sw: 0.6 }), p7b = standOn(X, BM, 'mir', 'hero', 'sw301', o7b, -1), z7b = X.headZ(p7b, 430);
  X.shot(BM, c11b, c12, { label: '7b so it hurts every time they wear off (bathroom mirror: he winces, a hand held up)', cam: push(c11b, c12, p7b.hx - 0.2 * p7b.r, p7b.hy + 1.2 * p7b.r, z7b * 0.97, 1.13),
    people: [X.who('me', p7b, [[c11b - 1, 'sw301', o7b]])], fore: [layer(BM, 'vanity')] });
  // ---------- 8a "He stops, and for a week, it gets worse" (yard_a): at the patio table, rough ----------
  const YA = 'yard_a', o10 = PS('sitChair', { seated: 1, furn: false, ex: 'pain', sw: 1.6 }), q10 = seated(YA, 'tblHip', 'hero', 'sw301', o10, 1), p10 = q10.p, z10 = X.headZ(p10, 380);
  X.shot(YA, c12, c13, { label: '8a he stops, and for a week it gets worse (patio table, rough)', cam: push(c12, c13, p10.hx + 0.3 * p10.r, p10.hy + 1.3 * p10.r, z10 * 0.92, 1.13),
    people: [X.who('me', p10, [[c12 - 1, 'sw301', q10.o]])], fore: [layer(YA, 'patio')] });
  // ---------- 8b "before it gets better." (street_b): he strolls, easier ----------
  const SB = 'street_b', o11 = PS('talk', { beats: [0.3, 0.9], ex: 'happy' }), p11 = standOn(X, SB, 'walk', 'hero', 'sw301', o11, -1), z11 = X.headZ(p11, 360);
  X.shot(SB, c13, c14, { label: '8b before it gets better (street: he strolls, a lighter face)', cam: push(c13, c14, p11.hx, p11.hy + 1.5 * p11.r, z11 * 0.97, 1.13),
    people: [X.who('me', p11, [[c13 - 1, 'sw301', o11]])] });
  // ---------- 9a "Back in class, he can look at the board again." (class_a insert): the same chalkboard, now calm and readable, only a faint glow ----------
  const kg2 = (t) => 0.18 * ss((t - c14) / 0.3);
  X.shot(CA, c14, c15, { label: '9a back in class he can look at the board again (class insert: the same chalkboard, calm, only a faint glow)', cam: X.KC(c14, [[c14, bd[0] - 60, bd[1] + 420, 0.95], [c15, bd[0] - 60, bd[1] + 400, 1.0]]),
    people: [], fore: [layer(CA, 'mid'), (g, a, b, t) => B.glare(g, bd[0], bd[1], 520, kg2(t), t)] });
  // ---------- 9b THE PUNCHLINE "Pop quiz." (class_b): BIG, palms up (oh no); a POP QUIZ! card pops above his head ----------
  const o13 = PS('shrug', { seated: 1, furn: false, at: 0.05, ex: 'shocked' }), q13 = seated(CB, [pt(CB, 'hip')[0], pt(CB, 'hip')[1] - 260, ppm(CB, 'hip')], 'hero', 'sw301', o13, 1), p13 = q13.p, z13 = X.headZ(p13, 430), r13 = p13.r;
  const cm = (g, a, b, t) => B.quizCard(g, p13.hx + 0.5 * r13, p13.hy - 2.3 * r13, 3.5 * r13, ss((t - tQ) / 0.3), t);
  X.shot(CB, c15, END, { label: '9b PUNCHLINE: he shrugs, shocked, big; a POP QUIZ! card pops above his head', cam: X.KC(c15, [[c15, ...cc(p13.hx + 0.5 * r13, p13.hy + 0.8 * r13, z13 * 0.98)], [END, ...cc(p13.hx + 0.5 * r13, p13.hy + 0.8 * r13, z13 * 1.03)]]),
    people: [{ ...X.who('me', p13, [[c15 - 1, 'sw301', q13.o]], { clipBelow: 2450 }), yaw: -0.15 }], fore: [layer(CB, 'mid'), cm] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['headache', 'pills', 'worse', 'cabinet', 'every', 'morning', 'bright', 'doctor', 'brain', 'wear', 'stops', 'week', 'better', 'quiz'], yAt: () => 1480 });
  X.sf(c4 + 0.1, 'tick', -12); X.sf(w(7, 'wear') - 0.02, 'pop', -12); X.sf(w(6, 'doctor') - 0.02, 'ding', -13); X.sf(tQ + 0.1, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c15 }, beds: [[c9, c11, 'room']] });
}
