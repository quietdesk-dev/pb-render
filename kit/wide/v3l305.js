// kit/wide/v3l305.js (W7d 12-20, K2/K3): s305 "What If You Were Thirsty All the Time". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row. Models: v3l298.js, v3l289.js.
// Shots (who: pose): 1a kitchen_e hero drink (frame 0) | 1b er_adult_a hero lieBed (flash) | 2a class_a hero drink (huge bottle, seated) | 2b board glasses | 3a hall_b hero run | 3b bath_m_night hero stand |
//   4a kitchen_c mom thinking | 4b kitchen_b hero sitChair (seated) | 5a bed_teen_a hero clutchStomach (seated) | 5b bed_teen_b hero lieBed | 6a car_w mom drive + hero clutchChest (wide <= 1.5 s) | 6b car_d mom drive |
//   7a clinic_d doc talk + hero sitChair (seated) | 7b board insulin | 8 hosp_h nurse holdUp meter + hero stand | 9a living_a hero sitCouch | 9b living_c hero holdUp popcorn (BIG) + ring BATHROOM TRIPS 0 (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carSeat, carRider, carDriver, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { addProp } from '../lib/acts.js';
import * as B from '../lib/boards305.js';
const ANG = ['kitchen_e', 'er_adult_a', 'class_a', 'hall_b', 'bath_m_night', 'kitchen_c', 'kitchen_b', 'bed_teen_a', 'bed_teen_b', 'car_w', 'car_d', 'clinic_d', 'hosp_h', 'living_a', 'living_c'];
const X = await S0('s305-always-thirsty', ANG);
const { sin, cos, max, min, PI, abs, hypot } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', beard: null, s: 0.97 };   // a TEEN (class, "his mom drives him"): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'hoodie', top: '#E2B33C', pants: '#2F3A5A' };
CAST.mom = { ...REAL_CAST.girlA, skin: HE.skin, hairCol: HE.hairCol, brow: HE.hairCol, hair: 'long', age: 1, kind: 'sweater', top: '#8A5AB8', pants: '#3A3F5A', s: 1.04 };   // family: his skin + hair, clearly older
CAST.doc = { ...REAL_CAST.docA };
CAST.nurse = { ...REAL_CAST.nurseA, hair: 'bob', hairCol: '#3B2416' };
const SK = HE.skin;
addProp('bottle305', 12, 'h', { rot: -PI / 2, use: [0, -10.4], band: 8, draw(g) { g.rotate(-PI / 2); B.bottleArt(g); } });
addProp('popcorn305', 12, 'h', { rot: -PI / 2, use: [-1, 0], band: 0, draw(g) { g.rotate(-PI / 2); B.popcornArt(g); } });
addProp('meter305', 4, 'h', { rot: -PI / 2, use: [0, 0], band: 0, draw(g) { g.rotate(-PI / 2); B.meterArt(g); } });
const PS = (pose, o = {}) => ({ pose, ...o });
ACTIONS.sw305 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (ex2 && t >= exAt) P.ex = ex2; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const zoomAt = (p, act, o, t0, inner, { on = 0, rk = 0.8, dxk = 1.05, dyk = 0.5, joint = 'CF', others = [], dir = 0, cam = null } = {}) => (g, a, b, t) => {
    const k = on == null ? 1 : ss((t - on) / 0.25); if (k <= 0) return;
    const H = X.jointAt(p, act, t - t0, o, joint), r = rk * p.r, d = dir || (H[0] >= p.hx ? 1 : -1); const xmax = cam ? cam[0] + 540 / (cam[1] * 1.08) - r - 24 : 1e9, xmin = cam ? cam[0] - 540 / (cam[1] * 1.08) + r + 24 : -1e9; let cx = max(xmin, min(H[0] + d * dxk * r, xmax)), cy = H[1] - dyk * r;
    const heads = [p, ...others], far = () => heads.every((h) => hypot(cx - h.hx, cy - h.hy) > 1.35 * h.r + r * 1.05); for (let i = 0; i < 40 && !far(); i++) cy += 0.1 * p.r;
    g.save(); g.translate(cx, cy); g.scale(k, k); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.fillStyle = '#FFF4D6'; g.fill();
    g.save(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.clip(); inner(g, r * 0.93, t); g.restore(); g.restore(); };
  // ---- cut times ----
  const c1 = w(1, 'almost') - 0.05, c2 = L0(2), c3 = w(2, 'of') - 0.05, c4 = L0(3), c5 = w(3, 'again') - 0.05, c6 = L0(4), c7 = w(4, 'lost') - 0.05, c8 = L0(5), c9 = w(5, 'and') - 0.05;
  const c10 = L0(6), c11 = w(6, 'straight') - 0.05, c12 = L0(7), c13 = w(7, 'stopped') - 0.05, c14 = L0(8), c15 = L0(9), c16 = w(9, 'without') - 0.05;
  // ---------- 1a FRAME 0 "This guy was always thirsty," (kitchen_e): at the fridge he gulps a glass of water ----------
  const KE = 'kitchen_e', o1 = PS('drink', { prop: 'cup', at: 0.1, ex: 'tired' }), p1 = X.place(KE, 'fridgeHead', 'hero', 'sw305', o1, 0.25, 1), z1 = X.headZ(p1, 400);
  X.shot(KE, 0, c1, { label: '1a he gulps a glass of water at the fridge (frame 0)', cam: push(0, c1, p1.hx, p1.hy + 1.3 * p1.r, z1 * 0.97, 1.06), people: [X.who('me', p1, [[-1, 'sw305', o1]])] });
  // ---------- 1b "almost killed him." (er_adult_a, flash-forward): in the ER bed, drained ----------
  const EA = 'er_adult_a', o2 = PS('lieBed', { ex: 'tired' }), p2 = X.place(EA, 'head', 'hero', 'sw305', o2, 0.25, 1), z2 = X.headZ(p2, 400);
  X.shot(EA, c1, c2, { label: '1b almost killed him (flash-forward: in the ER bed, exhausted)', cam: push(c1, c2, p2.hx + 0.4 * p2.r, p2.hy + 0.8 * p2.r, z2 * 0.97, 1.05),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw305', o2]], { clipBelow: p2.hy + 1.1 * p2.r }), front: true }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- 2a "He drinks glass after glass" (class_a): at his desk he drinks from a huge bottle ----------
  const CL = 'class_a', o3 = PS('drink', { seated: 1, furn: false, prop: 'bottle305', at: 0.3, ex: 'tired' }), q3 = seated(CL, 'hip', 'hero', 'sw305', o3, 1), p3 = q3.p, z3 = X.headZ(p3, 380);
  X.shot(CL, c2, c3, { label: '2a he drinks glass after glass (at his desk in class, from a huge bottle)', cam: push(c2, c3, p3.hx + 0.3 * p3.r, p3.hy + 1.5 * p3.r, z3 * 0.97, 1.06), people: [{ ...X.who('me', p3, [[c2 - 1, 'sw305', q3.o]], { clipBelow: 2112 }), hideBelow: 'FB' }], fore: [layer(CL, 'mid')] });
  // ---------- 2b [board] "of water, and it's never enough." ----------
  X.board(B.glassesBoard, c3, c4, { label: "2b board: glass after glass drains, the empties pile up", bg: '#16508A', diagram: false, cam: X.KC(c3, [[c3, 540, 960, 1.0], [c4, 540, 975, 1.05]], false) });
  // ---------- 3a "He runs to the bathroom" (hall_b): he runs along the hall, the camera follows ----------
  const HB = 'hall_b', R4 = PS('run', { rate: 0.6, ex: 'worried' }), T4 = c4 - 0.3, p4 = X.place(HB, 'head', 'hero', 'sw305', R4, 0.25, 1), z4 = X.headZ(p4, 330) * 0.95;
  const dx4 = (t) => (ACTIONS.pose(t - T4, R4).dx || 0) * p4.f * p4.sc, hx4 = (t) => X.jointAt(p4, 'sw305', t - T4, R4, 'Hd')[0] + dx4(t);
  { const sh = (810 - dx4(c5) / 2) - p4.hx; p4.x += sh; p4.hx += sh; p4.chest = [p4.chest[0] + sh, p4.chest[1]]; p4.belly = [p4.belly[0] + sh, p4.belly[1]]; }
  const half4 = 540 / z4, cx4 = (t) => max(half4, min(1620 - half4, hx4(t) + 0.3 * p4.r)), kf4 = []; for (let t = c4; t < c5; t += 0.2) kf4.push([t, cx4(t), p4.hy + 1.8 * p4.r, z4 * (0.98 + 0.02 * (t - c4))]); kf4.push([c5, cx4(c5), p4.hy + 1.8 * p4.r, z4 * 1.03]);
  X.shot(HB, c4, c5, { label: '3a he runs to the bathroom (down the hall, the camera follows)', cam: X.KC(c4, kf4), people: [X.who('me', p4, [[T4, 'sw305', R4]])] });
  // ---------- 3b "again and again, even at night." (bath_m_night): back at the sink in the dark, wiped out ----------
  const BN = 'bath_m_night', o5 = PS('stand', { ex: 'tired' }), p5 = standOn(X, BN, 'mir', 'hero', 'sw305', o5, 1), z5 = X.headZ(p5, 400);
  X.shot(BN, c5, c6, { label: '3b again and again, even at night (bathroom at night, at the sink, tired)', cam: push(c5, c6, p5.hx, p5.hy + 1.3 * p5.r, z5 * 0.97, 1.06), people: [X.who('me', p5, [[c5 - 1, 'sw305', o5]])], fore: [layer(BN, 'vanity')] });
  // ---------- 4a "His mom notices" (kitchen_c): mom at the counter, a worried hand at her chin ----------
  const KC = 'kitchen_c', o6 = PS('handsFace', { ex: 'worried' }), p6 = standOn(X, KC, 'counter', 'mom', 'sw305', o6, 1), z6 = X.headZ(p6, 360);
  X.shot(KC, c6, c7, { label: '4a his mom notices (mom at the counter, worried)', cam: push(c6, c7, p6.hx - 0.3 * p6.r, p6.hy + 1.6 * p6.r, z6 * 0.97, 1.05), people: [X.who('mom', p6, [[c6 - 1, 'sw305', o6]])] });
  // ---------- 4b "he's lost weight and looks wiped out." (kitchen_b): he sits at the table, thin and tired ----------
  const KB = 'kitchen_b', o7 = PS('sitChair', { seated: 1, furn: false, ex: 'tired' }), q7 = seated(KB, 'seatHip', 'hero', 'sw305', o7, 1), p7 = q7.p, z7 = X.headZ(p7, 380);
  X.shot(KB, c7, c8, { label: "4b he's lost weight and looks wiped out (sitting at the table, drained)", cam: push(c7, c8, p7.hx + 0.3 * p7.r, p7.hy + 1.5 * p7.r, z7 * 0.97, 1.06), people: [X.who('me', p7, [[c7 - 1, 'sw305', q7.o]])], fore: [layer(KB, 'mid')] });
  // ---------- 5a "One morning he's too weak to stand," (bed_teen_a): on the bed edge, slumped, a hand on his belly ----------
  const BA = 'bed_teen_a', o8 = PS('clutchStomach', { seated: 1, furn: false, at: 0.1, ex: 'pain' }), q8 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw305', o8, 1), p8 = q8.p, z8 = X.headZ(p8, 360);
  X.shot(BA, c8, c9, { label: "5a one morning he's too weak to stand (on the bed edge, slumped)", cam: push(c8, c9, p8.hx + 0.2 * p8.r, p8.hy + 1.5 * p8.r, z8 * 0.97, 1.06), people: [X.who('me', p8, [[c8 - 1, 'sw305', q8.o]])], fore: [layer(BA, 'mid')] });
  // ---------- 5b "and he's breathing fast." (bed_teen_b): lying in bed, his chest heaving ----------
  const BB = 'bed_teen_b', o9 = PS('lieBed', { ex: 'pain' }), p9 = X.place(BB, 'lieHead', 'hero', 'sw305', o9, 0.25, 1), z9 = X.headZ(p9, 400);
  X.shot(BB, c9, c10, { label: "5b and he's breathing fast (in bed, wincing)", cam: push(c9, c10, p9.hx + 0.5 * p9.r, p9.hy + 1.2 * p9.r, z9 * 0.97, 1.05),
    people: [{ ...X.who('me', p9, [[c9 - 1, 'sw305', o9]], { clipBelow: p9.hy + 1.5 * p9.r }), front: true }], fore: [layer(BB, 'blanket')] });
  // ---------- 6a "His mom drives him" (car_w WIDE, <= 1.5 s): mom drives, he slumps beside her ----------
  const CW = 'car_w', qM = sit(CW, carDriver(X, CW, 'mom', -1, { ex: 'worried' })), pM = qM.p, o10 = PS('clutchChest', { furn: false, at: 0.1, ex: 'tired' }), qH = sit(CW, carRider(X, CW, 'hero', -1, 'sw305', o10, 'pHip')), pH = qH.p, z10 = X.headZ(pM, 240);
  X.shot(CW, c10, c11, { label: '6a his mom drives him (car wide: mom at the wheel, he slumps in the passenger seat)', cam: push(c10, c11, (pM.hx + pH.hx) / 2, pM.hy + 1.6 * pM.r, z10 * 0.97, 1.04), people: [X.who('mom', pM, [[c10 - 1, qM.act, qM.o]]), X.who('me', pH, [[c10 - 1, 'sw305', qH.o]])], fore: [layer(CW, 'dash')] });
  // ---------- 6b "straight to the ER." (car_d): mom's hands tight on the wheel ----------
  const CD = 'car_d', qD = sit(CD, carDriver(X, CD, 'mom', -1, { ex: 'worried' })), pD = qD.p, z11 = X.headZ(pD, 400);
  X.shot(CD, c11, c12, { label: '6b straight to the ER (car front: mom drives fast, both hands on the wheel)', cam: push(c11, c12, pD.hx - 0.1 * pD.r, pD.hy + 1.3 * pD.r, z11 * 0.95, 1.05), people: [X.who('mom', pD, [[c11 - 1, qD.act, qD.o]])], fore: [layer(CD, 'dash')] });
  // ---------- 7a "The doctor says his body" (clinic_d): he sits on the exam table, the doctor talks ----------
  const CC = 'clinic_d', o12 = PS('sitChair', { seated: 1, furn: false, ex: 'worried' }), q12 = seated(CC, [pt(CC, 'patHip')[0] - 400, pt(CC, 'patHip')[1], ppm(CC, 'patHip')], 'hero', 'sw305', o12, 1), p12 = q12.p, oD = PS('talk', { beats: [0.2, 0.8], ex: 'focus' }), pDo = X.place(CC, [1290, pt(CC, 'docHead')[1], ppm(CC, 'docHead')], 'doc', 'sw305', oD, 0.25, -1);
  X.shot(CC, c12, c13, { label: '7a the doctor says his body (clinic: he sits on the table, the doctor talks)', cam: push(c12, c13, (p12.hx + pDo.hx) / 2, p12.hy + 1.6 * p12.r, 0.64, 1.04), people: [X.who('me', p12, [[c12 - 1, 'sw305', q12.o]]), X.who('doc', pDo, [[c12 - 1, 'sw305', oD]])], fore: [layer(CC, 'mid')] });
  // ---------- 7b [board] "stopped making insulin. It's type one diabetes." ----------
  X.board(B.insulinBoard, c13, c14, { label: '7b board: the pancreas gets a red X (insulin: 0), sugar cubes pile up in the vessel, the cells stay locked', bg: '#120A2A', diagram: false, cam: X.KC(c13, [[c13, 540, 960, 1.0], [c14, 540, 975, 1.05]], false) });
  // ---------- 8 "A nurse shows him how to check his blood sugar." (hosp_h): the nurse holds up a small meter, he looks at it ----------
  const HH = 'hosp_h', o13 = PS('stand', { ex: 'focus' }), p13 = standOn(X, HH, 'push', 'hero', 'sw305', o13, 1);
  p13.x += 380; p13.hx += 380; p13.chest = [p13.chest[0] + 380, p13.chest[1]]; p13.belly = [p13.belly[0] + 380, p13.belly[1]];
  const o13n = PS('holdUp', { prop: 'meter305', ex: 'happy', at: 0.1 }), p13n = X.place(HH, [p13.hx + 3.4 * p13.r, p13.hy, ppm(HH, 'pushHead')], 'nurse', 'sw305', o13n, 0.25, -1), z13 = min(X.headZ(p13, 330), 1080 / (abs(p13.hx - p13n.hx) + 3.6 * p13.r));
  X.shot(HH, c14, c15, { label: '8 a nurse shows him how to check his blood sugar (hospital corridor: she holds up a small meter, he looks)', cam: push(c14, c15, (p13.hx + p13n.hx) / 2, p13.hy + 1.5 * p13.r, z13 * 0.97, 1.05), people: [X.who('me', p13, [[c14 - 1, 'sw305', o13]]), X.who('nurse', p13n, [[c14 - 1, 'sw305', o13n]])] });
  // ---------- 9a "That night, he watches a whole movie" (living_a): on the couch in the evening ----------
  const LA = 'living_a', o14 = PS('sitCouch', { seated: 1, furn: false, ex: 'happy' }), q14 = seated(LA, 'couchHip', 'hero', 'sw305', o14, 1), p14 = q14.p, z14 = X.headZ(p14, 330);
  X.shot(LA, c15, c16, { label: '9a that night he watches a whole movie (on the couch)', cam: push(c15, c16, p14.hx + 0.3 * p14.r, p14.hy + 1.5 * p14.r, z14 * 0.97, 1.05), people: [X.who('me', p14, [[c15 - 1, 'sw305', q14.o]])], fore: [layer(LA, 'table')] });
  // ---------- 9b PUNCHLINE "without getting up once." (living_c): in the armchair, a big bowl of popcorn, a ring: BATHROOM TRIPS 0 ----------
  const LC = 'living_c', o15 = PS('holdUp', { seated: 1, furn: false, prop: 'popcorn305', at: 0.1, ex: 'happy' }), q15 = seated(LC, 'armHip', 'hero', 'sw305', o15, -1), p15 = q15.p, z15 = X.headZ(p15, 340), tR = w(9, 'getting') - 0.2;
  X.shot(LC, c16, END, { label: '9b PUNCHLINE: he never gets up (armchair, a big bowl of popcorn; ring: BATHROOM TRIPS 0)', cam: X.KC(c16, [[c16, p15.hx - 0.4 * p15.r, p15.hy + 1.4 * p15.r, z15 * 0.95], [tR - 0.02, p15.hx - 0.4 * p15.r, p15.hy + 1.4 * p15.r, z15 * 0.97], [tR + 0.25, p15.hx - 0.2 * p15.r, p15.hy + 1.3 * p15.r, z15 * 1.0], [END, p15.hx - 0.2 * p15.r, p15.hy + 1.3 * p15.r, z15 * 1.03]]),
    people: [X.who('me', p15, [[c16 - 1, 'sw305', q15.o]])], fore: [layer(LC, 'arm'), zoomAt(p15, 'sw305', q15.o, c16 - 1, (g, r, t) => B.ringTrips(g, r, t), { on: tR, rk: 1.1, dxk: 2.4, dyk: 0.9, dir: 1, cam: [p15.hx - 0.2 * p15.r, z15 * 1.03] })] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['thirsty', 'killed', 'glass', 'never', 'bathroom', 'night', 'weight', 'weak', 'breathing', 'ER', 'insulin', 'diabetes', 'sugar', 'movie', 'once'], yAt: () => 1480 });
  X.sf(w(2, 'never') - 0.05, 'tick', -12); X.sf(w(3, 'again') + 0.5, 'tick', -12); X.sf(w(7, 'insulin') - 0.05, 'pop', -12); X.sf(w(8, 'sugar') - 0.05, 'ding', -12); X.sf(tR + 0.1, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c16 }, beds: [[c12, c14, 'ward']] });
}
