// kit/wide/v3l338.js (W8d 12-20, K2/K3): s338 "What If You Googled Your Symptoms". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row, objects have no faces. Hero = a young man (guyC, no beard, orange hoodie); doctor = docB (a woman in a coat, clearly different). hall_b = the hospital hallway (line 6 only).
// Phone screens are simple shapes (boards338.js). Models: v3l332.js, v3l310.js (follow cam for the run).
// Shots (who: pose): 1a bed_teen_b hero lieBedPhone (frame 0) | 1b er2_c hero sitChair | 2a bed_teen_a hero sitChair + rub | 2b living_a hero phone seated | 3 board results | 4a living_b_day hero holdUp phone | 4b living_a_day hero handsFace |
//   5 kitchen_c hero clutchChest | 6a street_c hero run (follow) | 6b hall_b hero talk (gasping) | 7 er2_b hero lieBed + doc docTool | 8a clinic_b doc talk | 8b clinic_a hero shrug | 9 bed_teen_b_dark hero lieBedPhone BIG + red warning (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards338.js';
const ANG = ['bed_teen_b', 'er2_c', 'bed_teen_a', 'living_a', 'living_b_day', 'living_a_day', 'kitchen_c', 'street_c', 'hall_b', 'er2_b', 'clinic_b', 'clinic_a', 'bed_teen_b_dark'];
const X = await S0('s338-googled-his-symptoms', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyC, beard: null };
CAST.hero = { ...HE, kind: 'hoodie', top: '#E8704A', pants: '#2A2E3A' };
CAST.doc = { ...REAL_CAST.docB };
const PS = (pose, o = {}) => ({ pose, ...o });
const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
ACTIONS.sw338 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, mouth = null, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (ex2 && t >= exAt) P.ex = ex2; if (mouth != null) P.mouth = mouth; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const cc = (x, y, z) => [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z];
  const push = (t0, t1, x, y, z, k = 1.05) => { const a = cc(x, y, z), b = cc(x, y, z * k); return X.KC(t0, [[t0, ...a], [t1, ...b]]); };
  const c1 = w(1, 'and') - 0.05, c2 = L0(2), c2b = w(2, 'so') - 0.05, c3 = L0(3), c4 = L0(4), c4b = w(4, 'and') - 0.05, c5 = L0(5), c6 = L0(6), c6b = w(6, 'and') - 0.05, c7 = L0(7), c8 = L0(8), c8b = w(8, 'two') - 0.05, c9 = L0(9), tRes = w(9, 'result') - 0.05;
  // ---------- 1a FRAME 0 "This guy googled his symptoms" (bed_teen_b): in bed, squinting at his phone ----------
  const BB = 'bed_teen_b', o1 = PS('lieBedPhone', { ex: 'worried' }), p1 = X.place(BB, 'lieHead', 'hero', 'sw338', o1, 0.25, 1), z1 = X.headZ(p1, 330);
  X.shot(BB, 0, c1, { label: '1a he googled his symptoms (frame 0: in bed, squinting at his phone)', cam: push(0, c1, p1.hx + 0.5 * p1.r, p1.hy + 1.0 * p1.r, z1 * 0.97, 1.05),
    people: [{ ...X.who('me', p1, [[-1, 'sw338', o1]], { clipBelow: p1.hy + 1.5 * p1.r }), front: true }], fore: [layer(BB, 'blanket')] });
  // ---------- 1b "and landed in the ER. Here's why." (er2_c): he sits on the ER bed, scared ----------
  const E2 = 'er2_c', o2 = PS('sitChair', { seated: 1, furn: false, bed: 1, at: 0.1, ex: 'scared', sw: 0.6 }), q20 = X.place(E2, 'head', 'hero', 'sw338', o2, 0.25, 1), hd2 = pt(E2, 'head'),
    p2 = X.place(E2, [hd2[0] - 0.4 * q20.r, hd2[1] - 1.7 * q20.r, ppm(E2, 'head')], 'hero', 'sw338', o2, 0.25, 1), z2 = X.headZ(p2, 300), cam2 = cc(p2.hx + 0.3 * p2.r, p2.hy + 1.5 * p2.r, z2);
  (SE[E2] = SE[E2] || []).push(clinicSeat(X, { p: p2, act: 'sw338', o: o2 }));
  X.shot(E2, c1, c2, { label: '1b landed in the ER (flash-forward: he sits on the ER bed, scared)', cam: push(c1, c2, cam2[0], cam2[1], cam2[2], 1.04), people: [{ ...X.who('me', p2, [[c1 - 1, 'sw338', o2]]), yaw: 0.3 }], fore: [layer(E2, 'blanket'), layer(E2, 'rails')] });
  // ---------- 2a "He wakes up dizzy," (bed_teen_a): on the bed edge, a hand to his head, dizzy ----------
  const BA = 'bed_teen_a', o3 = PS('sitChair', { seated: 1, furn: false, at: 0.1, ex: 'tired', ex2: 'worried', exAt: 1.0, sw: 1.0 }), q3 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw338', o3, 1), p3 = q3.p, z3 = X.headZ(p3, 330);
  X.shot(BA, c2, c2b, { label: '2a he wakes up dizzy (bedroom: sitting on the bed edge, swaying, tired)', cam: push(c2, c2b, p3.hx + 0.4 * p3.r, p3.hy + 1.3 * p3.r, z3 * 0.97, 1.05), people: [X.who('me', p3, [[c2 - 0.3, 'sw338', q3.o]])], fore: [layer(BA, 'mid')] });
  // ---------- 2b "so he searches his symptoms online." (living_a): on the couch, thumbing his phone ----------
  const LA = 'living_a', o4 = PS('phone', { seated: 1, furn: false, ex: 'worried', sw: 0.3 }), q4 = seated(LA, 'couchHip', 'hero', 'sw338', o4, 1), p4 = q4.p, z4 = X.headZ(p4, 330);
  X.shot(LA, c2b, c3, { label: '2b he searches his symptoms online (living room: on the couch, thumbing the phone)', cam: push(c2b, c3, p4.hx + 0.3 * p4.r, p4.hy + 1.4 * p4.r, z4 * 0.97, 1.05), people: [X.who('me', p4, [[c2b - 0.3, 'sw338', q4.o]])], fore: [layer(LA, 'table')] });
  // ---------- 3 [board] "The first result says it could be something terrifying." ----------
  X.board(B.resultsBoard338, c3, c4, { label: '3 board: a big phone, red + orange result bars scroll, a red warning triangle', bg: '#14213D', diagram: false, cam: X.KC(c3, [[c3, 540, 960, 1.0], [c4, 540, 975, 1.05]], false) });
  // ---------- 4a "He scrolls for two hours," (living_b_day): behind the couch, the phone held up, wide eyes ----------
  const LB = 'living_b_day', o5 = PS('holdUp', { prop: 'phone', at: 0.1, ex: 'worried', sw: 0.4 }), p5 = standOn(X, LB, 'behind', 'hero', 'sw338', o5, -1), z5 = X.headZ(p5, 330);
  X.shot(LB, c4, c4b, { label: '4a he scrolls for two hours (living room: behind the couch, the phone held up, worried)', cam: push(c4, c4b, p5.hx, p5.hy + 1.3 * p5.r, z5 * 0.97, 1.05), people: [X.who('me', p5, [[c4 - 0.3, 'sw338', o5]])], fore: [layer(LB, 'couch')] });
  // ---------- 4b "and every page is scarier than the last." (living_a_day): hands on his cheeks, shocked ----------
  const LD = 'living_a_day', o6 = PS('handsFace', { at: 0.3, ex: 'shocked', sw: 0.2 }), p6 = standOn(X, LD, 'behind', 'hero', 'sw338', o6, 1), z6 = X.headZ(p6, 330);
  X.shot(LD, c4b, c5, { label: '4b every page is scarier than the last (living room: hands on his cheeks, shocked)', cam: push(c4b, c5, p6.hx, p6.hy + 1.3 * p6.r, z6 * 0.97, 1.05), people: [X.who('me', p6, [[c4b - 0.3, 'sw338', o6]])], fore: [layer(LD, 'table')] });
  // ---------- 5 "His heart starts racing, and he's sure he's dying." (kitchen_c): both palms on the chest, hunched ----------
  const KC = 'kitchen_c', o7 = PS('clutchChest', { at: 0.2, ex: 'scared', sw: 0.4 }), p7 = standOn(X, KC, 'counter', 'hero', 'sw338', o7, 1), z7 = X.headZ(p7, 330);
  X.shot(KC, c5, c6, { label: "5 his heart races, he's sure he's dying (kitchen: both palms on his chest, hunched, scared)", cam: push(c5, c6, p7.hx + 0.2 * p7.r, p7.hy + 1.4 * p7.r, z7 * 0.97, 1.05), people: [X.who('me', p7, [[c5 - 0.3, 'sw338', o7]])] });
  // ---------- 6a "He sprints to the ER" (street_c): he runs along the sidewalk, the camera follows ----------
  const SC = 'street_c', R8 = PS('run', { rate: 0.5, ex: 'scared', swing: 0.4, sw: 0.1 }), T8 = c6 - 0.3, p8 = slide(standOn(X, SC, 'stroll', 'hero', 'sw338', R8, 1), -330), z8 = X.headZ(p8, 330);
  const hx8 = (t) => { const J = X.jointAt(p8, 'sw338', t - T8, R8, 'Hd'), d = (ACTIONS.sw338(t - T8, R8).dx || 0) * p8.f * p8.sc; return J[0] + d; }, kf8 = [];
  for (let t = c6; t < c6b; t += 0.3) kf8.push([t, ...cc(hx8(t) + 0.3 * p8.r, p8.hy + 1.9 * p8.r, z8 * 0.97)]); kf8.push([c6b, ...cc(hx8(c6b) + 0.3 * p8.r, p8.hy + 1.9 * p8.r, z8)]);
  X.shot(SC, c6, c6b, { label: '6a he sprints to the ER (sidewalk: running hard, the camera follows)', cam: X.KC(c6, kf8), people: [X.who('me', p8, [[T8, 'sw338', R8]])] });
  // ---------- 6b "and gasps, 'I think I'm dying.'" (hall_b = the hospital hallway): gasping, talking with his hands ----------
  const HB = 'hall_b', o9 = PS('talk', { beats: [0.2, 0.9, 1.6], at: 0.1, ex: 'scared', mouth: 0.8, sw: 0.4 }), p9 = X.place(HB, 'head', 'hero', 'sw338', o9, 0.25, 1), z9 = X.headZ(p9, 330);
  X.shot(HB, c6b, c7, { label: "6b he gasps, 'I think I'm dying' (hospital hallway: gasping, talking with his hands)", cam: push(c6b, c7, p9.hx + 0.2 * p9.r, p9.hy + 1.4 * p9.r, z9 * 0.97, 1.05), people: [X.who('me', p9, [[c6b - 0.3, 'sw338', o9]])] });
  // ---------- 7 "The doctor runs every test, and everything is normal." (er2_b): he lies in the ER bed, the doctor checks him with a stethoscope ----------
  const EB = 'er2_b', o10 = PS('lieBed', { ex: 'worried', ex2: 'flat', exAt: w(7, 'normal') - c7 }), p10 = X.place(EB, 'head', 'hero', 'sw338', o10, 0.25, 1), o10d = PS('docTool', { prop: 'stetho', at: 0.2, ex: 'focus', sw: 0.2 }), p10d = X.place(EB, 'doc', 'doc', 'sw338', o10d, 0.25, -1), z10 = min(X.headZ(p10, 280), 1080 / (abs(p10d.hx - p10.hx) + 4.2 * p10.r)), cx10 = (p10.hx + p10d.hx) / 2;
  X.shot(EB, c7, c8, { label: '7 the doctor runs every test, everything is normal (ER: he lies in bed, the doctor checks him with a stethoscope)', cam: push(c7, c8, cx10, max(960 / z10, (p10.hy + p10d.hy) / 2 + 0.9 * p10.r), z10 * 0.98, 1.05),
    people: [X.who('doc', p10d, [[c7 - 0.3, 'sw338', o10d]]), { ...X.who('me', p10, [[c7 - 1, 'sw338', o10]], { clipBelow: p10.hy + 1.15 * p10.r }), front: true }], fore: [layer(EB, 'mid')] });
  // ---------- 8a "She asks how much he slept." (clinic_b): the doctor on the stool, asking ----------
  const CB = 'clinic_b', o11 = PS('talk', { seated: 1, furn: false, dangle: 0, beats: [0.3, 1.1], at: 0.1, ex: 'focus', sw: 0.2 }), q11 = seated(CB, 'docHip', 'doc', 'sw338', o11, -1), p11 = q11.p, z11 = X.headZ(p11, 330);
  X.shot(CB, c8, c8b, { label: '8a she asks how much he slept (clinic: the doctor on her stool, asking)', cam: push(c8, c8b, p11.hx + 0.5 * p11.r, p11.hy + 1.6 * p11.r, z11 * 0.97, 1.05), people: [X.who('doc', p11, [[c8 - 0.3, 'sw338', q11.o]])] });
  // ---------- 8b "'Two hours, in two days.'" (clinic_a): the hero on the exam table, shrugging, exhausted ----------
  const CA = 'clinic_a', o12 = PS('shrug', { seated: 1, furn: false, dangle: 1, at: 0.15, ex: 'tired', sw: 0.5 }), q12 = seated(CA, 'patHip', 'hero', 'sw338', o12, 1), p12 = q12.p, z12 = X.headZ(p12, 320);
  X.shot(CA, c8b, c9, { label: "8b 'two hours, in two days' (clinic: on the exam table, a tired shrug)", cam: push(c8b, c9, p12.hx - 0.6 * p12.r, p12.hy + 2.0 * p12.r, z12 * 0.97, 1.05), people: [X.who('me', p12, [[c8b - 0.3, 'sw338', q12.o]])] });
  // ---------- 9 THE PUNCHLINE "That night, he googles 'why am I so tired?' The first result is terrifying." (bed_teen_b_dark): in bed, phone up, a red warning pops up, he goes wide-eyed ----------
  const BD = 'bed_teen_b_dark', o13 = PS('lieBedPhone', { ex: 'flat', ex2: 'scared', exAt: tRes - c9 }), p13 = X.place(BD, 'lieHead', 'hero', 'sw338', o13, 0.25, 1), z13 = X.headZ(p13, 330);
  X.shot(BD, c9, END, { label: '9 PUNCHLINE: that night he googles why am I so tired, the first result is terrifying (in bed, phone up, a red warning triangle, he goes wide-eyed)', cam: push(c9, END, p13.hx + 0.5 * p13.r, p13.hy + 0.9 * p13.r, z13 * 0.95, 1.12),
    people: [{ ...X.who('me', p13, [[c9 - 1, 'sw338', o13]], { clipBelow: p13.hy + 1.5 * p13.r }), front: true }], fore: [layer(BD, 'blanket'), (g, a, b, t) => B.warnFx338(g, p13.hx + 2.6 * p13.r, p13.hy - 1.2 * p13.r, p13.r, ss((t - tRes) / 0.3), t)] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['googled', 'symptoms', 'ER', 'dizzy', 'online', 'terrifying', 'scrolls', 'hours', 'scarier', 'racing', 'dying', 'sprints', 'gasps', 'tests', 'normal', 'slept', 'tired', 'night'], yAt: (t) => (t >= c9 ? 1180 : 1480) });
  X.sf(w(3, 'terrifying') - 0.05, 'pop', -12); X.sf(w(7, 'normal') - 0.05, 'ding', -12); X.sf(tRes, 'pop', -12);
  return X.done({ music: { t0: 0, t1: tRes }, beds: [[c7, c8, 'ward']] });
}
