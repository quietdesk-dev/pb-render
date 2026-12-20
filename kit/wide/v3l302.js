// kit/wide/v3l302.js (W6y 12-20, K2/K3): s302 "What If You Slept in Your Smartwatch". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice. Models: v3l291.js, v3l287.js (wrist overlays, clinic two-shot).
// Shots (who: pose): 1 bed_teen_b hero lieBed (frame 0) | 2 bed_teen_a hero winceHand (seated, watch glows) | 3 class_a hero point (seated, proud, watch) | 4 board battery heats |
//   5 bed_teen_b_dark hero lieBed (asleep, wide, wrist glow) | 6 board sleeping wrist | 7 bed_teen_s_dark hero shocked (seated) | 8 bath_m hero winceHand (watch, water) | 9 board blister |
//   10 kitchen_c hero holdUp(watch) (seated) | 11 clinic_c hero sitChair + doc talk (bandage) | 12 board RECALLED | 13 living_a hero phone (seated, BIG) + a SLEEP SCORE 100 ring (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST, fitText } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards302.js';
const ANG = ['bed_teen_b', 'bath_m', 'class_a', 'bed_teen_b_dark', 'bed_teen_a_dark', 'bath_s', 'kitchen_b', 'clinic_c', 'clinic_b', 'living_b', 'living_a'];
const X = await S0('s302-slept-in-his-smartwatch', ANG);
const { sin, cos, max, min, PI, abs, hypot } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', beard: null, s: 0.96 };   // a TEEN (school, class): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#E8793A', pants: '#2F3A5A' };
CAST.doc = { ...REAL_CAST.docA };
const SK = HE.skin;
const PS = (pose, o = {}) => ({ pose, ...o });
// sw302: a kit pose with a small head sway (head only; the arms stay the kit's); sw = sway amount, mouth = fixed mouth
ACTIONS.sw302 = (t, o = {}) => { const { sw = 0.2, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const J = (p, act, o, t0, t, nm) => X.jointAt(p, act, t - t0, o, nm);
  // fore items on the wrist of a posed person: the watch (hot(t) 0..1), the red glow + steam, the bandage
  const wristFx = (p, act, o, t0, hot, glow = true, band = false) => (g, a, b, t) => { const W = J(p, act, o, t0, t, 'WF'), E = J(p, act, o, t0, t, 'EF'), h = typeof hot === 'function' ? hot(t) : hot;
    if (glow) B.glowOn(g, W, E, p.r, t, h); if (band) B.bandageOn(g, W, E, p.r); else B.watchOn(g, W, E, p.r, t, h); };
  // a lying person's hand (the bed body draws the arms folded on the blanket): the point between the chest and the belly of the bed axis
  // the in-bed body (bed.js) draws the wrists near the chest line: rebuild its arm geometry (a1 ~ down, d2 = the bed axis) to put the watch on the near wrist
  const lieWrist = (ang, p, act, o, t0, t, sd = 1) => { const h = J(p, act, o, t0, t, 'Hd'), r = p.r, hp = pt(ang, 'lieHead'), cp = pt(ang, 'lieChest'), l = hypot(cp[0] - hp[0], cp[1] - hp[1]) || 1, d2 = [(cp[0] - hp[0]) / l, (cp[1] - hp[1]) / l];
    let a1 = [0.25 * d2[0], 1 + 0.25 * d2[1]]; const q = hypot(a1[0], a1[1]); a1 = [a1[0] / q, a1[1] / q]; const n1 = [a1[1], -a1[0]], S0 = [h[0] + a1[0] * 0.25 * r, h[1] + 0.95 * r + a1[1] * 0.25 * r];
    const E = [S0[0] + n1[0] * sd * 1.2 * r + a1[0] * 1.05 * r, S0[1] + n1[1] * sd * 1.2 * r + a1[1] * 1.05 * r], W = [E[0] + a1[0] * 0.3 * r - n1[0] * sd * 0.78 * r, E[1] + a1[1] * 0.3 * r - n1[1] * sd * 0.78 * r]; return [W, E]; };
  // ---- word times ----
  const c1 = w(1, 'and') - 0.05, c2 = L0(2), c3 = L0(3), c4 = L0(4), c5 = w(4, "doesn't") - 0.05, c6 = L0(5), c7 = w(5, 'on') - 0.05, c8 = w(6, 'a') - 0.05, c9 = w(6, 'right') - 0.05, c10 = L0(7), c11 = L0(7), c12 = L0(8), c13 = L0(9);
  const c3a = w(2, 'so') - 0.05, c4m = c3 + 1.3, c11b = w(7, 'and') - 0.05, c12m = w(8, 'recalled') - 0.05, c13a = w(9, 'had') - 0.05;
  const tHot = w(3, 'overheat'), tBest = w(9, 'best');
  // ---------- V1 FRAME 0 "This guy slept in his smartwatch" (bed_teen_b): asleep, shoulders + both arms above the blanket, tossing ----------
  const BB = 'bed_teen_b', o1 = PS('lieBed', { ex: 'tired', sw: 0.9 }), p1 = X.place(BB, 'lieHead', 'hero', 'sw302', o1, 0.25, 1), z1 = X.headZ(p1, 420);
  X.shot(BB, 0, c1, { label: '1 he sleeps in his smartwatch (frame 0: in bed, tossing, the watch on his wrist)', cam: push(0, c1, p1.hx + 1.0 * p1.r, p1.hy + 1.3 * p1.r, z1 * 0.97, 1.05),
    people: [{ ...X.who('me', p1, [[-1, 'sw302', o1]], { clipBelow: p1.hy + 1.5 * p1.r }), front: true }],
    fore: [layer(BB, 'blanket'), (g, a, b, t) => { const [W, E] = lieWrist(BB, p1, 'sw302', o1, -1, t, 1); B.watchOn(g, W, E, p1.r, t, 0); }] });
  // ---------- V2 "and woke up burned." (bed_teen_a): on the bed edge he shakes his wrist, the watch glows red, steam ----------
  const BA = 'bath_m', o2 = PS('winceHand', { at: 0.1, ex: 'pain' }), p2 = standOn(X, BA, 'mir', 'hero', 'sw302', o2, 1), z2 = X.headZ(p2, 400);
  X.shot(BA, c1, c2, { label: '2 and woke up burned (bathroom mirror: he shakes his wrist, the watch glows red)', cam: push(c1, c2, p2.hx + 0.3 * p2.r, p2.hy + 1.5 * p2.r, z2 * 0.97, 1.05),
    people: [X.who('me', p2, [[c1 - 1, 'sw302', o2]])], fore: [layer(BA, 'vanity'), wristFx(p2, 'sw302', o2, c1 - 1, (t) => 0.5 + 0.5 * ss((t - c1) / 0.5))] });
  // ---------- V3 "He never takes it off," (class_a): at his desk, proudly pointing, the watch on his wrist ----------
  const CA = 'class_a', o3 = PS('point', { seated: 1, furn: false, at: 0.15, ex: 'happy' }), q3 = seated(CA, 'hip', 'hero', 'sw302', o3, 1), p3 = q3.p, z3 = X.headZ(p3, 380);
  X.shot(CA, c2, c3a, { label: '3 he never takes it off (class: at his desk, proudly pointing, the watch on his wrist)', cam: push(c2, c3a, p3.hx + 0.3 * p3.r, p3.hy + 1.5 * p3.r, z3 * 0.97, 1.05),
    people: [{ ...X.who('me', p3, [[c2 - 1, 'sw302', q3.o]], { clipBelow: 2112 }), hideBelow: 'FB' }], fore: [layer(CA, 'mid'), wristFx(p3, 'sw302', q3.o, c2 - 1, 0, false)] });
  // ---------- V3b [board] "so it can count his sleep." ----------
  X.board(B.sleepBoard, c3a, c3, { label: '3b board: the watch face with a moon, a sleep-stage chart draws itself', bg: '#10143A', diagram: false, cam: X.KC(c3a, [[c3a, 540, 960, 1.0], [c3, 540, 975, 1.06]], false) });
  // ---------- V4 [board] "That night, the battery inside starts to overheat." ----------
  X.board(B.batteryBoard, c3, c4m, { label: '4 board: the watch cutaway, the battery goes green -> yellow -> red, heat waves, a thermometer climbs', bg: '#7A1A22', diagram: false, cam: X.KC(c3, [[c3, 540, 960, 1.0], [c4m, 540, 975, 1.04]], false) });
  X.board(B.batteryBoard, c4m, c4, { label: '4b board: closer on the battery, red, the thermometer tops out', bg: '#7A1A22', diagram: false, tl0: c3, cam: X.KC(c4m, [[c4m, 440, 900, 1.3], [c4, 440, 920, 1.4]], false) });
  // ---------- V5 "He's in such a deep sleep," (bed_teen_b_dark): wide, asleep, a faint glow at his wrist ----------
  const BD = 'bed_teen_b_dark', o5 = PS('lieBed', { ex: 'tired', sw: 0.05 }), p5 = X.place(BD, 'lieHead', 'hero', 'sw302', o5, 0.25, 1), z5 = X.headZ(p5, 270);
  X.shot(BD, c4, c5, { label: '5 deep sleep (night, wide: asleep under the blanket, a faint glow at his wrist)', cam: push(c4, c5, p5.hx + 2.6 * p5.r, p5.hy + 1.4 * p5.r, z5 * 0.97, 1.05),
    people: [{ ...X.who('me', p5, [[c4 - 1, 'sw302', o5]], { clipBelow: p5.hy + 1.5 * p5.r }), front: true }],
    fore: [layer(BD, 'blanket'), (g, a, b, t) => { const [W, E] = lieWrist(BD, p5, 'sw302', o5, c4 - 1, t, 1); B.glowOn(g, W, E, p5.r, t, 0.45, false); B.watchOn(g, W, E, p5.r, t, 0.35); }] });
  // ---------- V6 [board] "he doesn't feel it at first." ----------
  X.board(B.wristBoard, c5, c6, { label: "6 board: the sleeping wrist at night, the watch glows hotter, he doesn't stir", bg: '#12123A', diagram: false, o: { skin: SK }, cam: X.KC(c5, [[c5, 540, 960, 1.0], [c6, 540, 975, 1.05]], false) });
  // ---------- V7 "He wakes up to a burning pain" (bed_teen_s_dark): on the bed edge in the dark, startled awake ----------
  const BS = 'bed_teen_a_dark', o7 = PS('shocked', { seated: 1, furn: false, at: 0.1, ex: 'pain' }), q7 = seated(BS, X.proj(BS, [-0.3, 0.54, -1.08]), 'hero', 'sw302', o7, 1), p7 = q7.p, z7 = X.headZ(p7, 380);
  X.shot(BS, c6, c7, { label: '7 he wakes up to a burning pain (night, on the bed edge, startled)', cam: push(c6, c7, p7.hx + 0.2 * p7.r, p7.hy + 1.6 * p7.r, z7 * 0.97, 1.05),
    people: [X.who('me', p7, [[c6 - 1, 'sw302', q7.o]])], fore: [wristFx(p7, 'sw302', q7.o, c6 - 1, 0.8)] });
  // ---------- V8 "on his wrist." (bath_s): sitting on the toilet lid, the sore wrist held up, the watch glowing ----------
  const BT = 'bath_s', o8 = PS('winceHand', { seated: 1, furn: false, at: 0.1, ex: 'pain' }), q8 = seated(BT, 'loHip', 'hero', 'sw302', o8, -1), p8 = q8.p, z8 = X.headZ(p8, 380);
  X.shot(BT, c7, c8, { label: '8 on his wrist (bathroom: on the toilet lid, the sore wrist held up, the watch glows)', cam: push(c7, c8, p8.hx - 0.2 * p8.r, p8.hy + 1.5 * p8.r, z8 * 0.97, 1.05),
    people: [X.who('me', p8, [[c7 - 1, 'sw302', q8.o]])], fore: [wristFx(p8, 'sw302', q8.o, c7 - 1, 0.7)] });
  // ---------- V9 [board] "a big blister has formed" ----------
  X.board(B.blisterBoard, c8, c9, { label: '9 board: the wrist with the watch lifted away, a big blister under it', bg: '#D86A5A', diagram: false, o: { skin: SK }, cam: X.KC(c8, [[c8, 540, 960, 1.0], [c9, 540, 975, 1.05]], false) });
  // ---------- V10 "right under the watch." (kitchen_c): at the table he holds up the watch he took off ----------
  const KC = 'kitchen_b', o10 = PS('holdUp', { prop: 'watch302', seated: 1, furn: false, at: 0.1, ex: 'worried' }), q10 = seated(KC, 'seatHip', 'hero', 'sw302', o10, 1), p10 = q10.p, z10 = X.headZ(p10, 400);
  X.shot(KC, c9, c10, { label: '10 right under the watch (kitchen table: he holds up the watch he took off)', cam: push(c9, c10, p10.hx + 0.5 * p10.r, p10.hy + 1.4 * p10.r, z10 * 0.97, 1.05),
    people: [X.who('me', p10, [[c9 - 1, 'sw302', q10.o]])], fore: [] });
  // ---------- V11 "The doctor says it's a burn, and the watch has to go back." (clinic_c): he sits, the bandaged wrist; the doctor talks ----------
  const KL = 'clinic_c', o11 = PS('sitChair', { seated: 1, furn: false, ex: 'worried' }), o11d = PS('talk', { seated: 1, furn: false, beats: [0.3, 1.2, 2.2], ex: 'neutral' }), q11 = seated(KL, 'patHip', 'hero', 'sw302', o11, 1), q11d = seated(KL, 'docHip', 'doc', 'sw302', o11d, -1), pP = q11.p, pDc = q11d.p;
  const z11 = min(X.headZ(pP, 320), 1080 / (abs(pDc.hx - pP.hx) + 4.6 * pP.r)), cx11 = (pP.hx - pP.r + pDc.hx + pDc.r) / 2, cy11 = (pP.hy + pDc.hy) / 2 + 1.0 * pP.r;
  X.shot(KL, c11, c11b, { label: "11 the doctor says it's a burn, the watch has to go back (clinic: he sits, a bandaged wrist; the doctor talks)", cam: push(c11, c11b, cx11, cy11, z11 * 0.97, 1.04),
    people: [{ ...X.who('me', pP, [[c11 - 1, 'sw302', q11.o]]), yaw: 0.5 }, { ...X.who('doc', pDc, [[c11 - 1, 'sw302', q11d.o]]), yaw: 0.5 }], fore: [wristFx(pP, 'sw302', q11.o, c11 - 1, 0, false, true)] });
  // ---------- V11b "and the watch has to go back." (clinic_b): the doctor holds up the watch ----------
  const CB = 'clinic_b', o11b = PS('holdUp', { prop: 'watch302', seated: 1, furn: false, at: 0.1, ex: 'neutral' }), q11b = seated(CB, 'docHip', 'doc', 'sw302', o11b, -1), p11b = q11b.p, z11b = X.headZ(p11b, 400);
  X.shot(CB, c11b, c12, { label: '11b and the watch has to go back (the doctor on the stool holds up the watch)', cam: push(c11b, c12, p11b.hx - 0.3 * p11b.r, p11b.hy + 1.4 * p11b.r, z11b * 0.97, 1.05),
    people: [X.who('doc', p11b, [[c11b - 1, 'sw302', q11b.o]])] });
  // ---------- V12 [board] "Later, that watch gets recalled for burning people." ----------
  X.board(B.recallBoard, c12, c12m, { label: '12 board: a news-style RECALLED card, a warning triangle, a generic watch, BURN HAZARD', bg: '#B5121B', diagram: false, cam: X.KC(c12, [[c12, 540, 960, 1.0], [c12m, 540, 975, 1.04]], false) });
  X.board(B.recallBoard, c12m, c13, { label: '12b board: closer on the warning triangle and the watch', bg: '#B5121B', diagram: false, tl0: c12, cam: X.KC(c12m, [[c12m, 540, 1050, 1.35], [c13, 540, 1040, 1.42]], false) });
  // ---------- V13a "His watch says he" (living_b): behind the couch he reads his phone ----------
  const LB = 'living_b', o13a = PS('phone', { seated: 1, furn: false, at: 0.1, ex: 'focus' }), q13a = seated(LB, 'couchHip', 'hero', 'sw302', o13a, 1), p13a = q13a.p, z13a = X.headZ(p13a, 330);
  X.shot(LB, c13, c13a, { label: '13a his watch says (behind the couch: he reads his phone)', cam: push(c13, c13a, p13a.hx + 0.3 * p13a.r, p13a.hy + 1.5 * p13a.r, z13a * 0.97, 1.05),
    people: [X.who('me', p13a, [[c13 - 1, 'sw302', q13a.o]])], fore: [layer(LB, 'couch')] });
  // ---------- V13b THE PUNCHLINE "had the best sleep of his life." (living_a): on the couch, BIG, a bandaged wrist, a shrug; a ring: SLEEP SCORE 100 BEST EVER ----------
  const LA = 'living_a', o13 = PS('shrug', { seated: 1, furn: false, at: 0.2, hold: 1.4, ex: 'happy' }), q13 = seated(LA, 'couchHip', 'hero', 'sw302', o13, 1), p13 = q13.p, z13 = X.headZ(p13, 300), r13 = p13.r;
  const cx13 = p13.hx - 1.0 * r13, cy13 = p13.hy + 0.9 * r13;
  const ring = (g, a, b, t) => { const k = ss((t - (tBest - 0.1)) / 0.3); B.scoreRing(g, cx13 - 1.9 * r13, p13.hy + 0.7 * r13, 1.45 * r13, k, t); };
  const band13 = (g, a, b, t) => { const W = J(p13, 'sw302', q13.o, c13a - 1, t, 'WB'), E = J(p13, 'sw302', q13.o, c13a - 1, t, 'EB'); B.bandageOn(g, W, E, r13); };
  X.shot(LA, c13a, END, { label: '13b PUNCHLINE: on the couch he shrugs, big, a bandaged wrist; a ring: SLEEP SCORE 100 BEST EVER', cam: X.KC(c13a, [[c13a, cx13, cy13, z13 * 0.96], [END, cx13, cy13, z13 * 1.0]]),
    people: [X.who('me', p13, [[c13a - 1, 'sw302', q13.o]])], fore: [layer(LA, 'table'), band13, ring] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['smartwatch', 'burned', 'sleep', 'overheat', 'burning', 'blister', 'burn', 'recalled', 'best'], yAt: () => 1480 });
  X.sf(w(1, 'burned') + 0.05, 'pop', -12); X.sf(tHot + 0.02, 'tick', -10); X.sf(w(5, 'burning') - 0.02, 'thump', -9); X.sf(w(6, 'blister') - 0.02, 'pop', -11); X.sf(w(8, 'recalled') - 0.02, 'ding', -12); X.sf(tBest, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c13 }, beds: [[c4, c6, 'room']] });
}
