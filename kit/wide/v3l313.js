// kit/wide/v3l313.js (W7m 12-20, K2/K3): s313 "What If You Used a Cheap Phone Charger". Poses ONLY from the K2/K3 pose kit (the wrapper changes only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row, objects have no faces. A TEEN hero (school, "his dad"); the dad is clearly older (gray hair). Models: v3l316.js, v3l317.js, v3l301.js.
// Shots (who: pose): 1a living_b hero holdUp charger (frame 0) | 1b living_a hero shocked (couch) | 2a kitchen_c hero holdUp broken charger | 2b diner2_a hero carryBag (gas pump sign) | 3a bed_teen_a_dark hero phone (plugs in) |
//   3b bed_teen_b_dark hero lieBedPhone | 4 board inside the charger | 5a bed_teen_s_dark hero holdUp (grabs the plug) | 5b bed_teen_a_dark hero shocked + bolt | 6a bed_teen_s_dark hero stand -> fall |
//   6b bed_door dad handsOnHead | 7a hall_b dad phoneCall | 7b car_s dad drive | 8a er2_a hero sitChair | 8b clinic_d doc holdUp charger (head shake) | 9a bath_m hero shrug, hair up |
//   9b class_a hero sitChair BIG, hair up + friend point (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carSeat, carDriver, standOn, ACTIONS, CAST } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards313.js';
const ANG = ['living_b', 'living_a', 'kitchen_c', 'diner2_a', 'bed_teen_a_dark', 'bed_teen_b_dark', 'bed_teen_s_dark', 'bed_door', 'hall_b', 'car_s', 'er2_a', 'clinic_d', 'bath_m', 'class_a'];
const X = await S0('s313-used-a-cheap-charger', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', beard: null, s: 0.97 };   // a TEEN (school, "his dad"): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#E0B23A', pants: '#2F3A5A' };
CAST.dad = { ...REAL_CAST.guyD, skin: HE.skin, hair: 'short', hairCol: '#B4B0A8', brow: '#8E8A84', beard: 'tash', beardCol: '#B4B0A8', glasses: undefined, age: 1, kind: 'sweater', top: '#7A4A3A', pants: '#3D4250', s: 1.08 };   // clearly older: gray hair + mustache + a heavier build
CAST.doc = { ...REAL_CAST.docB };
CAST.friend = { ...REAL_CAST.girlD, kind: 'tee', top: '#2F7FD8' };
const PS = (pose, o = {}) => ({ pose, ...o });
// the wrapper: only face / head (a small sway, an optional head shake)
ACTIONS.sw313 = (t, o = {}) => { const { sw = 0.2, hd = 0, shake = null, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1) + hd; if (shake != null) P.head += 0.16 * sin((t - shake) * 10) * ss((t - shake) / 0.15); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const cc = (x, y, z) => [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z];
  const push = (t0, t1, x, y, z, k = 1.06) => { const a = cc(x, y, z), b = cc(x, y, z * k); return X.KC(t0, [[t0, ...a], [t1, ...b]]); };
  // ---- cut times (absolute seconds, on words) ----
  const c1 = w(1, 'almost') - 0.05, c2 = L0(2), c2b = w(2, 'buys') - 0.05, c3 = L0(3), c3b = w(3, 'his') - 0.05, c4 = L0(4), c5 = L0(5), c5b = w(5, 'jolt') - 0.1, c6 = L0(6), tFall = w(6, 'falls') - 0.1, c6b = w(6, 'dad') - 0.05,
    c7 = L0(7), c7b = w(7, 'and') - 0.05, c8 = L0(8), c8b = w(8, 'doctor') - 0.05, c9 = L0(9), c9b = w(9, 'and') - 0.05;
  const haircol = '#1A1416';
  // ---------- 1a FRAME 0 "This guy used a cheap charger" (living_b): behind the couch he holds up a yellow charger, plugging it in ----------
  const LB = 'living_b', o1 = PS('holdUp', { prop: 'charger313', at: 0.05, ex: 'focus', sw: 0.6 }), p1 = standOn(X, LB, 'behind', 'hero', 'sw313', o1, 1), z1 = X.headZ(p1, 440);
  X.shot(LB, 0, c1, { label: '1a he used a cheap charger (frame 0: living room, behind the couch he holds up a yellow charger)', cam: push(0, c1, p1.hx + 0.2 * p1.r, p1.hy + 1.2 * p1.r, z1 * 0.97, 1.05),
    people: [X.who('me', p1, [[-1, 'sw313', o1]])], fore: [layer(LB, 'couch')] });
  // ---------- 1b "and almost died. Here's what happened." (living_a): on the couch, shocked ----------
  const LA = 'living_a', o2 = PS('shocked', { seated: 1, furn: false, at: 0.1, ex: 'scared' }), q2 = seated(LA, 'couchHip', 'hero', 'sw313', o2, 1), p2 = q2.p, z2 = X.headZ(p2, 400);
  X.shot(LA, c1, c2, { label: '1b and almost died (on the couch, shocked)', cam: push(c1, c2, p2.hx + 0.2 * p2.r, p2.hy + 1.5 * p2.r, z2 * 0.97, 1.05),
    people: [X.who('me', p2, [[c1 - 1, 'sw313', q2.o]])], fore: [layer(LA, 'table')] });
  // ---------- 2a "His charger breaks," (kitchen_c): at the counter he holds up the old charger, the cable snapped ----------
  const KC = 'kitchen_c', o3 = PS('holdUp', { prop: 'chargerOld313', at: 0.1, ex: 'worried', sw: 0.5 }), p3 = standOn(X, KC, 'counter', 'hero', 'sw313', o3, 1), z3 = X.headZ(p3, 420);
  X.shot(KC, c2, c2b, { label: '2a his charger breaks (kitchen counter: he holds up the old white charger, the cable snapped and frayed)', cam: push(c2, c2b, p3.hx + 0.2 * p3.r, p3.hy + 1.2 * p3.r, z3 * 0.97, 1.05),
    people: [X.who('me', p3, [[c2 - 1, 'sw313', o3]])] });
  // ---------- 2b "so he buys the cheapest one at a gas station." (diner2_a): at the counter, a bag in hand, a gas pump sign behind ----------
  const DN = 'diner2_a', o4 = PS('carryBag', { ex: 'happy', sw: 0.4 }), p4 = X.place(DN, 'head', 'hero', 'sw313', o4, 0.25, 1), z4 = X.headZ(p4, 380), hdD = pt(DN, 'head');
  X.shot(DN, c2b, c3, { label: '2b so he buys the cheapest one at a gas station (counter, a bag in his hand, a gas pump sign)', cam: push(c2b, c3, p4.hx + 0.1 * p4.r, p4.hy + 1.5 * p4.r, z4 * 0.97, 1.05),
    people: [X.who('me', p4, [[c2b - 1, 'sw313', o4]])], fore: [layer(DN, 'mid'), (g, a, b, t) => B.pumpSign(g, hdD[0] + 2.7 * p4.r, hdD[1] - 0.6 * p4.r, 1.5 * p4.r / 70 * 1.0, ss((t - c2b) / 0.3))] });
  // ---------- 3a "That night, he plugs in his phone" (bed_teen_a_dark): sitting on the bed edge, his phone on a cord from the wall outlet ----------
  const BA = 'bed_teen_a_dark', o5 = PS('phone', { seated: 1, furn: false, at: 0.1, ex: 'focus', sw: 0.5 }), q5 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw313', o5, 1), p5 = q5.p, z5 = X.headZ(p5, 400);
  const out5 = [p5.hx + 4.4 * p5.r, p5.hy + 6.2 * p5.r];
  const cord5 = (g, a, b, t) => { const u = t - (c3 - 1), W = X.jointAt(p5, 'sw313', u, q5.o, 'WF'); B.cordFx(g, W, out5, 1.4 * p5.r, ss((t - c3) / 0.35)); B.socketFx(g, out5[0], out5[1], 0.013 * p5.r, ss((t - c3) / 0.35)); };
  X.shot(BA, c3, c3b, { label: '3a that night he plugs in his phone (dark bedroom: sitting on the bed edge, the cord runs down to the outlet)', cam: push(c3, c3b, p5.hx + 0.9 * p5.r, p5.hy + 2.6 * p5.r, z5 * 0.7, 1.05),
    people: [X.who('me', p5, [[c3 - 1, 'sw313', q5.o]])], fore: [layer(BA, 'mid'), cord5] });
  // ---------- 3b "by the bed." (bed_teen_b_dark): lying in bed, the phone held over his face ----------
  const BB = 'bed_teen_b_dark', o6 = PS('lieBedPhone', { ex: 'focus' }), p6 = X.place(BB, 'lieHead', 'hero', 'sw313', o6, 0.25, 1), z6 = X.headZ(p6, 400);
  X.shot(BB, c3b, c4, { label: '3b by the bed (dark bedroom: he lies in bed, phone held up)', cam: push(c3b, c4, p6.hx + 0.5 * p6.r, p6.hy + 1.2 * p6.r, z6 * 0.97, 1.05),
    people: [{ ...X.who('me', p6, [[c3b - 1, 'sw313', o6]], { clipBelow: p6.hy + p6.r * 0.95 }), front: true }], fore: [layer(BB, 'blanket')] });
  // ---------- 4 [board] "Inside, the cheap charger has almost no insulation." ----------
  X.board(B.chargerBoard, c4, c5, { label: '4 board: the yellow charger opens: two bare copper wire ends with a tiny gap and a small spark, a red ring pulses on the gap', bg: '#14233A', diagram: false, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 985, 1.07]], false) });
  // ---------- 5a "He grabs the plug," (bed_teen_s_dark): on the bed edge, he holds the plug up ----------
  const BS = 'bed_teen_s_dark', o7 = PS('holdUp', { prop: 'charger313', seated: 1, furn: false, at: 0.1, ex: 'worried', sw: 0.4 }), q7 = seated(BS, 'seat', 'hero', 'sw313', o7, 1), p7 = q7.p, z7 = X.headZ(p7, 420);
  X.shot(BS, c5, c5b, { label: '5a he grabs the plug (bed edge: he holds the yellow plug up, worried)', cam: push(c5, c5b, p7.hx + 0.4 * p7.r, p7.hy + 1.3 * p7.r, z7 * 0.97, 1.05),
    people: [X.who('me', p7, [[c5 - 1, 'sw313', q7.o]])] });
  // ---------- 5b "and a jolt shoots up his arm." (bed_teen_a_dark, the other side): bolts run up his arm, he is shocked ----------
  const o8 = PS('shocked', { seated: 1, furn: false, at: 0.05, ex: 'shocked' }), q8 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw313', o8, -1), p8 = q8.p, z8 = X.headZ(p8, 430);
  const zap8 = (g, a, b, t) => { const u = t - (c5b - 1), J = (n) => X.jointAt(p8, 'sw313', u, q8.o, n); B.zapFx(g, [J('WF'), J('EF'), J('S')], ss((t - c5b) / 0.15), t, p8.r); };
  X.shot(BA, c5b, c6, { label: '5b and a jolt shoots up his arm (dark bedroom, the other side: soft yellow bolts run up the arm, he is shocked)', cam: push(c5b, c6, p8.hx - 0.2 * p8.r, p8.hy + 1.7 * p8.r, z8 * 0.85, 1.06),
    people: [X.who('me', p8, [[c5b - 1, 'sw313', q8.o]])], fore: [layer(BA, 'mid'), zap8] });
  // ---------- 6a "He falls out of bed," (bed_teen_s_dark, wide): he is thrown off his feet and drops to the rug ----------
  const o9 = PS('stand', { ex: 'shocked', sw: 1.2 }), o9f = PS('fall', { ex: 'pain', stay: 1, at: 0.05 }), p9 = X.place(BS, 'head', 'hero', 'sw313', o9, 0.25, -1), z9 = X.headZ(p9, 300);
  X.shot(BS, c6, c6b, { label: '6a he falls out of bed (dark bedroom, wide: he is thrown off his feet and drops to the rug)', cam: X.KC(c6, [[c6, ...cc(p9.hx, p9.hy + 2.6 * p9.r, z9 * 0.8)], [c6b, ...cc(p9.hx, p9.hy + 3.2 * p9.r, z9 * 0.85)]]),
    people: [X.who('me', p9, [[c6 - 1, 'sw313', o9], [tFall, 'sw313', o9f]])] });
  // ---------- 6b "and his dad finds him on the floor." (bed_door): dad in the doorway, hands on his head ----------
  const BD = 'bed_door', o10 = PS('handsOnHead', { ex: 'shocked', at: 0.15, sw: 0.5 }), p10 = X.place(BD, 'dadHead', 'dad', 'sw313', o10, 0.25, 1), z10 = X.headZ(p10, 380);
  X.shot(BD, c6b, c7, { label: '6b and his dad finds him on the floor (bedroom door: dad in the doorway, hands on his head)', cam: push(c6b, c7, p10.hx + 0.1 * p10.r, p10.hy + 1.4 * p10.r, z10 * 0.95, 1.06),
    people: [X.who('dad', p10, [[c6b - 1, 'sw313', o10]])], fore: [layer(BD, 'foot')] });
  // ---------- 7a "His dad calls 911" (hall_b): dad on the phone, worried ----------
  const HB = 'hall_b', o11 = PS('phoneCall', { ex: 'worried', sw: 0.4 }), p11 = X.place(HB, 'head', 'dad', 'sw313', o11, 0.25, 1), z11 = X.headZ(p11, 400);
  X.shot(HB, c7, c7b, { label: '7a his dad calls 911 (hall: dad on the phone, worried)', cam: push(c7, c7b, p11.hx + 0.2 * p11.r, p11.hy + 1.5 * p11.r, z11 * 0.97, 1.06),
    people: [X.who('dad', p11, [[c7 - 1, 'sw313', o11]])] });
  // ---------- 7b "and rushes him to the ER." (car_s): dad at the wheel in profile, hurrying ----------
  const CS = 'car_s', qS = sit(CS, carDriver(X, CS, 'dad', 1, { steer: 0.5, shake: 1, ex: 'scared' })), pS = qS.p, z12 = X.headZ(pS, 400);
  X.shot(CS, c7b, c8, { label: '7b and rushes him to the ER (car: dad at the wheel in profile, hurrying)', cam: push(c7b, c8, pS.hx + 0.9 * pS.r * pS.f, pS.hy + 1.5 * pS.r, z12 * 0.98, 1.05), people: [X.who('dad', pS, [[c7b - 1, qS.act, qS.o]])], fore: [layer(CS, 'console')] });
  // ---------- 8a "He's okay," (er2_a): he sits on the ER bed, worn out but fine ----------
  const EA = 'er2_a', o12 = PS('sitChair', { seated: 1, furn: false, bed: 1, at: 0.1, ex: 'tired' }), q120 = X.place(EA, 'head', 'hero', 'sw313', o12, 0.25, 1), hd12 = pt(EA, 'head'), p12 = X.place(EA, [hd12[0] - 0.4 * q120.r, hd12[1] - 1.7 * q120.r, ppm(EA, 'head')], 'hero', 'sw313', o12, 0.25, 1), z13 = X.headZ(p12, 400);
  (SE[EA] = SE[EA] || []).push(clinicSeat(X, { p: p12, act: 'sw313', o: o12 }));
  X.shot(EA, c8, c8b, { label: "8a he's okay (ER: he sits on the bed, tired but fine)", cam: push(c8, c8b, p12.hx + 0.3 * p12.r, p12.hy + 1.3 * p12.r, z13 * 0.97, 1.06),
    people: [{ ...X.who('me', p12, [[c8 - 1, 'sw313', o12]]), yaw: 0.3 }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- 8b "but the doctor says it could have been much worse." (clinic_d): the doctor holds up the yellow charger and shakes her head ----------
  const KA = 'clinic_d', o13 = PS('holdUp', { prop: 'charger313', at: 0.1, ex: 'worried', shake: 0.7 }), p13 = X.place(KA, [1180, pt(KA, 'docHead')[1], ppm(KA, 'docHead')], 'doc', 'sw313', o13, 0.25, -1), z14 = X.headZ(p13, 420);
  X.shot(KA, c8b, c9, { label: '8b but the doctor says it could have been much worse (clinic: the doctor holds up the yellow charger and shakes her head)', cam: push(c8b, c9, p13.hx + 0.5 * p13.r, p13.hy + 1.0 * p13.r, z14 * 0.95, 1.06),
    people: [X.who('doc', p13, [[c8b - 1, 'sw313', o13]])] });
  // ---------- 9a "His hair stays up for days," (bath_m): at the mirror, his hair standing straight up, palms up ----------
  const BM = 'bath_m', o14 = PS('shrug', { ex: 'worried', at: 0.1, sw: 0.4 }), p14 = standOn(X, BM, 'mir', 'hero', 'sw313', o14, 1), z15 = X.headZ(p14, 400);
  const hair9a = (g, a, b, t) => { const H = X.jointAt(p14, 'sw313', t - (c9 - 1), o14, 'Hd'); B.hairUp(g, H[0], H[1], p14.rh || p14.r, haircol, ss((t - c9) / 0.3), t); };
  X.shot(BM, c9, c9b, { label: '9a his hair stays up for days (bathroom mirror: his hair stands straight up, palms up)', cam: push(c9, c9b, p14.hx + 0.2 * p14.r, p14.hy + 1.1 * p14.r, z15 * 0.97, 1.05),
    people: [X.who('me', p14, [[c9 - 1, 'sw313', o14]])], fore: [layer(BM, 'vanity'), hair9a] });
  // ---------- 9b THE PUNCHLINE "and kids at school ask what gel he uses." (class_a): at his desk, hair straight up, BIG; a classmate points at it ----------
  const CA = 'class_a', o15 = PS('sitChair', { seated: 1, furn: false, at: 0.1, ex: 'flat', sw: 0.3 }), q15 = seated(CA, 'hip', 'hero', 'sw313', o15, 1), p15 = q15.p, z16 = X.headZ(p15, 300);
  const hdC = pt(CA, 'head'), o16 = PS('point', { ex: 'happy', at: 0.35, sw: 0.5 }), p16 = X.place(CA, [hdC[0] + 2.4 * p15.r, hdC[1] - 0.1 * p15.r, ppm(CA, 'head')], 'friend', 'sw313', o16, 0.25, -1);
  const hair9b = (g, a, b, t) => { const H = X.jointAt(p15, 'sw313', t - (c9b - 1), q15.o, 'Hd'); B.hairUp(g, H[0], H[1], p15.rh || p15.r, haircol, 1, t); };
  X.shot(CA, c9b, END, { label: '9b PUNCHLINE: kids at school ask what gel he uses (class: he sits at his desk, hair straight up, BIG; a classmate points at his hair)', cam: push(c9b, END, p15.hx + 1.15 * p15.r, p15.hy + 1.1 * p15.r, z16 * 0.9, 1.04),
    people: [{ ...X.who('me', p15, [[c9b - 1, 'sw313', q15.o]], { clipBelow: 2112 }), hideBelow: 'FB' }, { ...X.who('friend', p16, [[c9b - 1, 'sw313', o16]], { clipBelow: 2112 }), hideBelow: 'FB' }], fore: [layer(CA, 'mid'), hair9b] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['cheap', 'charger', 'died', 'cheapest', 'gas', 'insulation', 'jolt', 'floor', '911', 'ER', 'worse', 'hair', 'gel'], yAt: (t) => (t >= c9b ? 1560 : 1480) });
  X.sf(w(2, 'buys') + 0.1, 'pop', -13); X.sf(w(4, 'no') - 0.1, 'tick', -12); X.sf(c5b + 0.05, 'zap', -11); X.sf(tFall + 0.15, 'thump', -9); X.sf(c8 + 0.1, 'ding', -13); X.sf(w(9, 'gel'), 'boing', -12);
  return X.done({ music: { t0: 0, t1: c9b }, beds: [[c8, c9, 'ward']] });
}
