// kit/wide/v3l307.js (W7o 12-20, K2/K3): s307 "What If You Ate a Sharp Chip". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row, objects have no faces. A TEEN hero ("his dad drives him"); the dad is clearly older (gray hair). Models: v3l313.js, v3l317.js, v3l320.js, v3l305.js.
// Shots (who: pose): 1a kitchen_c hero eat chip (frame 0) | 1b er2_a hero sitChair (flash-forward) | 2 living_a hero eat (couch, TV game) | 3 board chip tumbles down the throat | 4 living_b hero handsThroat (behind the couch) |
//   5 bath_m hero drink (wince) | 6a car_s dad drive | 6b car_ps hero holdCup chip bag | 7 clinic_c hero sitChair (mouth open) + doc docTool penlight | 8 board scratch + RARE |
//   9 hosp_h dad eat (the empty bag in his other hand) + hero stand deadpan, BIG (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carSeat, carDriver, carRider, standOn, ACTIONS, CAST } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards307.js';
const ANG = ['kitchen_c', 'er2_a', 'living_a', 'living_b', 'bath_m', 'car_s', 'car_ps', 'clinic_c', 'hosp_h'];
const X = await S0('s307-ate-a-sharp-chip', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', beard: null, s: 0.97 };   // a TEEN ("his dad drives him"): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#2FA36B', pants: '#2F3A5A' };
CAST.dad = { ...REAL_CAST.guyD, skin: HE.skin, hair: 'short', hairCol: '#B4B0A8', brow: '#8E8A84', beard: 'tash', beardCol: '#B4B0A8', glasses: undefined, age: 1, kind: 'sweater', top: '#3F6FA8', pants: '#3D4250', s: 1.08 };   // clearly older: gray hair + mustache + a heavier build
CAST.doc = { ...REAL_CAST.docB };
const PS = (pose, o = {}) => ({ pose, ...o });
const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
// the wrapper: only face / head (a small sway, an optional later face, an open mouth)
ACTIONS.sw307 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, mouth = null, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (ex2 && t >= exAt) P.ex = ex2; if (mouth != null) P.mouth = mouth; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const cc = (x, y, z) => [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z];
  const push = (t0, t1, x, y, z, k = 1.04) => { const a = cc(x, y, z), b = cc(x, y, z * k); return X.KC(t0, [[t0, ...a], [t1, ...b]]); };
  const c1 = w(1, 'and') - 0.05, c2 = L0(2), c3 = L0(3), c4 = L0(4), c5 = L0(5), c6 = L0(6), c6b = w(6, 'with') - 0.05, c7 = L0(7), c8 = L0(8), c9 = L0(9);
  // ---------- 1a FRAME 0 "This guy ate a chip" (kitchen_c): at the counter he bites a big sharp chip ----------
  const KC = 'kitchen_c', o1 = PS('eat', { prop: 'chip307', bites: 1, at: -0.15, ex: 'happy', sw: 0.5 }), p1 = standOn(X, KC, 'counter', 'hero', 'sw307', o1, 1), z1 = X.headZ(p1, 300);
  X.shot(KC, 0, c1, { label: '1a he ate a chip (frame 0: kitchen counter, he bites a big sharp chip)', cam: push(0, c1, p1.hx + 0.2 * p1.r, p1.hy + 1.2 * p1.r, z1, 1.04), people: [X.who('me', p1, [[-1, 'sw307', o1]])] });
  // ---------- 1b "and landed in the ER. Here's why." (er2_a, flash-forward): he sits on the ER bed, worried ----------
  const EA = 'er2_a', o2 = PS('sitChair', { seated: 1, furn: false, bed: 1, at: 0.1, ex: 'worried', sw: 0.6 }), q20 = X.place(EA, 'head', 'hero', 'sw307', o2, 0.25, 1), hd2 = pt(EA, 'head'), p2 = X.place(EA, [hd2[0] - 0.4 * q20.r, hd2[1] - 1.7 * q20.r, ppm(EA, 'head')], 'hero', 'sw307', o2, 0.25, 1), z2 = X.headZ(p2, 300);
  (SE[EA] = SE[EA] || []).push(clinicSeat(X, { p: p2, act: 'sw307', o: o2 }));
  X.shot(EA, c1, c2, { label: '1b and landed in the ER (flash-forward: on the ER bed, worried)', cam: push(c1, c2, p2.hx + 0.3 * p2.r, p2.hy + 1.3 * p2.r, z2, 1.04),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw307', o2]]), yaw: 0.3 }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- 2 "He's watching the game, crunching chips by the handful." (living_a): on the couch, chip after chip ----------
  const LA = 'living_a', o3 = PS('eat', { prop: 'chip307', bites: 3, at: -0.3, seated: 1, furn: false, ex: 'happy', sw: 0.4 }), q3 = seated(LA, 'couchHip', 'hero', 'sw307', o3, 1), p3 = q3.p, z3 = X.headZ(p3, 300);
  X.shot(LA, c2, c3, { label: '2 watching the game, crunching chips by the handful (living room: on the couch, chip after chip)', cam: push(c2, c3, p3.hx + 0.2 * p3.r, p3.hy + 1.5 * p3.r, z3, 1.04),
    people: [X.who('me', p3, [[c2 - 1, 'sw307', q3.o]])], fore: [layer(LA, 'table')] });
  // ---------- 3 [board] "One big, sharp chip goes down sideways." ----------
  X.board(B.chipBoard, c3, c4, { label: '3 board: a big sharp chip tumbles sideways down the throat tube', bg: '#14305A', diagram: false, cam: X.KC(c3, [[c3, 540, 960, 1.0], [c4, 540, 975, 1.05]], false) });
  // ---------- 4 "It scrapes the whole way down his throat." (living_b): behind the couch, both hands at his throat ----------
  const LB = 'living_b', o4 = PS('handsThroat', { at: 0.1, ex: 'pain', sw: 0.2 }), p4 = standOn(X, LB, 'behind', 'hero', 'sw307', o4, 1), z4 = X.headZ(p4, 300);
  X.shot(LB, c4, c5, { label: '4 it scrapes the whole way down his throat (living room: behind the couch, both hands at his throat, wincing)', cam: push(c4, c5, p4.hx + 0.2 * p4.r, p4.hy + 1.2 * p4.r, z4, 1.04),
    people: [X.who('me', p4, [[c4 - 1, 'sw307', o4]])], fore: [layer(LB, 'couch')] });
  // ---------- 5 "After that, every swallow hurts." (bath_m): at the sink he sips water and winces ----------
  const BM = 'bath_m', o5 = PS('drink', { prop: 'cup', at: 0.1, ex: 'focus', sw: 0.3 }), p5 = standOn(X, BM, 'mir', 'hero', 'sw307', { ...o5, ex2: 'pain', exAt: 1.3 }, 1), z5 = X.headZ(p5, 300);
  X.shot(BM, c5, c6, { label: '5 every swallow hurts (bathroom: he sips water at the sink and winces)', cam: push(c5, c6, p5.hx + 0.2 * p5.r, p5.hy + 1.1 * p5.r, z5, 1.04),
    people: [X.who('me', p5, [[c5 - 1, 'sw307', { ...o5, ex2: 'pain', exAt: 1.3 }]])], fore: [layer(BM, 'vanity')] });
  // ---------- 6a "His dad drives him to the ER" (car_s): dad at the wheel in profile ----------
  const CS = 'car_s', qS = sit(CS, carDriver(X, CS, 'dad', 1, { steer: 0.5, shake: 1, ex: 'worried' })), pS = qS.p, z6 = X.headZ(pS, 300);
  X.shot(CS, c6, c6b, { label: '6a his dad drives him to the ER (car: dad at the wheel in profile, hurrying)', cam: push(c6, c6b, pS.hx + 0.9 * pS.r * pS.f, pS.hy + 1.5 * pS.r, z6, 1.04), people: [X.who('dad', pS, [[c6 - 1, qS.act, qS.o]])], fore: [layer(CS, 'console')] });
  // ---------- 6b "with the bag in his lap." (car_ps): the hero in the passenger seat holds up the red chip bag ----------
  const CP = 'car_ps', o7 = PS('holdCup', { prop: 'chipBag307', at: 0.1, ex: 'worried', sw: 0.3 }), q7 = sit(CP, carRider(X, CP, 'hero', 1, 'sw307', o7)), p7 = q7.p, z7 = X.headZ(p7, 300);
  X.shot(CP, c6b, c7, { label: '6b with the bag in his lap (car: passenger seat, he holds the red chip bag, uneasy)', cam: push(c6b, c7, p7.hx + 0.1 * p7.r, p7.hy + 1.3 * p7.r, z7, 1.04), people: [X.who('me', p7, [[c6b - 1, 'sw307', q7.o]])] });
  // ---------- 7 "The doctor looks down his throat and finds a scratch." (clinic_c): he sits on the exam table, mouth open; the doctor holds a penlight ----------
  const CC = 'clinic_c', o8 = PS('sitChair', { seated: 1, furn: false, dangle: 1, at: 0.1, ex: 'worried', mouth: 0.7 }), o8d = PS('docTool', { prop: 'penlight', seated: 1, furn: false, at: 0.1, ex: 'focus' });
  const q8 = seated(CC, 'patHip', 'hero', 'sw307', o8, 1), p8 = q8.p, q8d = seated(CC, 'docHip', 'doc', 'sw307', o8d, -1), pD = q8d.p;
  const z8 = min(X.headZ(p8, 300), 1080 / (abs(p8.hx - pD.hx) + 3.2 * p8.r)), cx8 = (p8.hx + pD.hx) / 2, cy8 = max(960 / z8, (p8.hy + pD.hy) / 2 + 0.7 * p8.r);
  X.shot(CC, c7, c8, { label: '7 the doctor looks down his throat and finds a scratch (clinic: he sits on the exam table, mouth open; the doctor holds a penlight)', cam: push(c7, c8, cx8, cy8, z8, 1.04),
    people: [X.who('doc', pD, [[c7 - 1, 'sw307', q8d.o]]), X.who('me', p8, [[c7 - 1, 'sw307', q8.o]])] });
  // ---------- 8 [board] "It's rare, the doctor says, but a sharp chip can do it." ----------
  X.board(B.scratchBoard, c8, c9, { label: '8 board: a zoom ring on the throat wall, one thin scratch, a RARE tag', bg: '#2A1750', diagram: false, cam: X.KC(c8, [[c8, 540, 960, 1.0], [c9, 540, 975, 1.05]], false) });
  // ---------- 9 THE PUNCHLINE "In the waiting room, his dad finishes the bag, chewing very carefully." (hosp_h): dad eats the last chips (the empty bag in his hand), the hero stares, BIG ----------
  const HH = 'hosp_h', o9 = PS('stand', { ex: 'flat', sw: 0.3 }), o9d = PS('eat', { prop: 'chip307', bites: 3, at: 0.0, ex: 'focus' }), p9 = slide(standOn(X, HH, 'push', 'hero', 'sw307', o9, 1), 330);
  const p9d = X.place(HH, [p9.hx + 2.5 * p9.r, p9.hy + 0.02 * p9.r, ppm(HH, 'pushHead')], 'dad', 'sw307', o9d, 0.25, -1), z9 = min(X.headZ(p9, 290), 1080 / (abs(p9.hx - p9d.hx) + 3.9 * p9.r));
  const bag9 = (g, tl, v, t) => { const H = X.jointAt(p9d, 'sw307', t - (c9 - 1), o9d, 'CB'); B.bagFx(g, H[0], H[1] - 0.15 * p9d.r, 2.6 * p9d.r, ss((t - c9) / 0.2)); };
  X.shot(HH, c9, END, { label: '9 PUNCHLINE: in the waiting room his dad finishes the bag, chewing very carefully (hospital: dad eats the last chips, the empty red bag in his hand; the hero stares, big)', cam: push(c9, END, (p9.hx + p9d.hx) / 2, p9.hy + 1.5 * p9.r, z9, 1.03),
    people: [X.who('dad', p9d, [[c9 - 1, 'sw307', o9d]]), X.who('me', p9, [[c9 - 1, 'sw307', o9]])], fore: [bag9] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['chip', 'ER', 'crunching', 'sharp', 'scrapes', 'throat', 'swallow', 'hurts', 'bag', 'scratch', 'rare', 'carefully'], yAt: (t) => (t >= c9 ? 1560 : 1480) });
  X.sf(w(2, 'crunching') + 0.1, 'pop', -13); X.sf(w(3, 'sideways') - 0.1, 'tick', -12); X.sf(w(5, 'hurts'), 'thump', -11); X.sf(w(8, 'rare'), 'ding', -12); X.sf(w(9, 'carefully'), 'boing', -12);
  return X.done({ music: { t0: 0, t1: c9 }, beds: [[c7, c8, 'room']] });
}
