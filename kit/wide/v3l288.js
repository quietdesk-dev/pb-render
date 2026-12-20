// kit/wide/v3l288.js (W6o 12-20, K2/K3): s288 "What If You Chewed Ice All Day". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice. Models: v3l284.js, v3l286.js, v3l287.js.
// Shots (hero pose): 1 living_a eat(ice cube) (frame 0) | 2 clinic_a sitChair pain (flash) | 3 class_a drink(cup of ice) | 4 car_ps eat(ice cube) | 5 bed_teen_a_dark holdCup(cup of ice) -> shrug (tired) |
//   6 kitchen_b eat(sandwich) | 7 board tooth crack + pain bolt | 8 clinic_c WIDE two-shot hero shrug + dentist talk | 9 board cracks grow | 10 clinic_c CLOSE hero sitChair + dentist docTool(syringe) |
//   11 board blood tube + iron meter | 12 bath_m holdUp(iron pill bottle) + 'no ice' ring | 13 kitchen_e drink (warm soda, big, steam ring) = the punchline.
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carSeat, carRider, standOn, ACTIONS, CAST, INK, fitText } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards288.js';
const ANG = ['living_a', 'clinic_a', 'class_a', 'car_ps', 'bed_teen_a_dark', 'kitchen_b', 'clinic_c', 'bath_m', 'kitchen_e'];
const X = await S0('s288-chewed-ice', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', beard: null, s: 0.96 };   // a TEEN (school, class, "just school"): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#3FA8E8', pants: '#2F3A5A' };
CAST.doc = { ...REAL_CAST.docA };
const PS = (pose, o = {}) => ({ pose, ...o });
// sw288: a kit pose with a small head sway (head only; the arms stay the kit's)
ACTIONS.sw288 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (ex2 && t >= exAt) P.ex = ex2; return P; };   // ex2: the face changes at act-local exAt (face only)
// rock288: a visibly active person (frame 0): a head nod + a small body rock, kit arms untouched
ACTIONS.rock288 = (t, o = {}) => { const { amp = 1, ...r } = o, P = ACTIONS.pose(t, r); P.head += amp * 0.1 * sin(t * 9); P.lean += amp * 0.04 * sin(t * 7); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  // stepN: a camera that holds a framing, then JUMPS a >= 15% zoom at each mark [tm, ratio] (a new framing, not a creep)
  const stepN = (t0, t1, x, y, z, f0, marks) => { const keys = [[t0, x, y, z * f0]]; let f = f0; for (const [tm, r] of marks) { keys.push([tm - 0.05, x, y, z * f * 1.02]); f *= r; keys.push([tm + 0.2, x, y, z * f]); } keys.push([t1, x, y, z * f * 1.03]); return X.KC(t0, keys); };
  const SK = HE.skin;
  // ---- cut times (word-timed) ----
  const c1 = w(1, 'his') - 0.05, c2 = L0(2), c3 = 5.55, c4 = 6.3, c5 = L0(4), c6 = L0(5), c7 = w(5, 'goes') - 0.0, c8 = 15.4, c9 = 17.6, c10 = L0(7), c11 = 21.6, c12 = L0(8), c13 = L0(9);
  // ---------- V1 FRAME 0 "This guy chewed ice so much" (living_a): on the couch crunching an ice cube, big ----------
  const LA = 'living_a', o1 = PS('eat', { prop: 'iceCube288', bites: 2, at: 0.5, ex: 'happy', seated: 1, furn: false }), q1 = seated(LA, 'couchHip', 'hero', 'rock288', o1, 1), p1 = q1.p, z1 = X.headZ(p1, 440);
  X.shot(LA, 0, c1, { label: '1 he crunches an ice cube on the couch (frame 0)', cam: push(0, c1, p1.hx + 0.1 * p1.r, p1.hy + 1.2 * p1.r, z1 * 0.97, 1.05), people: [X.who('me', p1, [[-1, 'rock288', q1.o]])], fore: [layer(LA, 'table')] });
  // ---------- V2 "his tooth cracked." (clinic_a flash-forward): on the exam table, sore ----------
  const CA = 'clinic_a', o2 = PS('sitChair', { furn: false, ex: 'pain', at: 0.1 }), q2 = seated(CA, 'patHip', 'hero', 'sw288', o2, 1), p2 = q2.p, z2 = X.headZ(p2, 380);
  X.shot(CA, c1, c2, { label: '2 his tooth cracked (flash-forward: on the clinic table, sore)', cam: push(c1, c2, p2.hx - 0.6 * p2.r, p2.hy + 2.0 * p2.r, z2 * 0.97, 1.05), people: [X.who('me', p2, [[c1 - 1, 'sw288', q2.o]])] });
  // ---------- V3 "He crunches ice all day, in class," (class_a): at his desk, crunching a cube ----------
  const CL = 'class_a', o3 = PS('drink', { prop: 'iceCup288', at: 1.575, sip: 0.0, ex: 'focus' }), q3 = seated(CL, 'hip', 'hero', 'sw288', o3, 1), p3 = q3.p, z3 = X.headZ(p3, 400);
  X.shot(CL, c2, c3, { label: '3 he crunches ice all day, in class (at his desk, lifts a cup of ice to his mouth)', cam: push(c2, c3, p3.hx + 0.3 * p3.r, p3.hy + 1.5 * p3.r, z3 * 0.97, 1.05),
    people: [{ ...X.who('me', p3, [[c2 - 1, 'sw288', q3.o]], { clipBelow: 2112 }), hideBelow: 'FB' }], fore: [layer(CL, 'mid')] });
  // ---------- V4 "in the car," (car_ps): a cup of ice in his hand ----------
  const CS = 'car_ps', o4 = PS('eat', { prop: 'iceCube288', bites: 1, at: 0.45, ex: 'happy' }), q4 = sit(CS, carRider(X, CS, 'hero', -1, 'sw288', o4)), p4 = q4.p, z4 = X.headZ(p4, 400);
  X.shot(CS, c3, c4, { label: '4 in the car (crunching a cube, profile)', cam: push(c3, c4, p4.hx, p4.hy + 1.3 * p4.r, z4 * 0.97, 1.08), people: [X.who('me', p4, [[c3 - 1, 'sw288', q4.o]])], fore: [layer(CS, 'console')] });
  // ---------- V5 "even at night. He's always tired too, but he thinks that's just school." (bed_teen_a_dark): crunches in bed, then a tired shrug; two zoom steps ----------
  const BD = 'bed_teen_a_dark', tShrug = w(3, 'always') - 0.05, o5a = PS('holdCup', { prop: 'iceCup288', ex: 'focus' }), o5b = PS('shrug', { at: 0.05, hold: 1.6, ex: 'flat' });
  const q5 = seated(BD, X.proj(BD, [-0.3, 0.54, -1.08]), 'hero', 'sw288', o5a, 1), p5 = q5.p, z5 = X.headZ(p5, 400);
  X.shot(BD, c4, c5, { label: '5 even at night, a cup of ice in bed; then a tired shrug ("just school")', cam: stepN(c4, c5, p5.hx + 0.2 * p5.r, p5.hy + 1.5 * p5.r, z5, 0.84, [[tShrug - 0.2, 1.16], [w(3, 'school') - 0.45, 1.16]]),
    people: [X.who('me', p5, [[c4 - 1, 'sw288', q5.o], [tShrug, 'sw288', { ...o5b, seated: 1 }]])] });
  // ---------- V6 "Then at dinner, he bites down, and a back tooth splits." (kitchen_b): bites a sandwich, freezes, winces ----------
  const KB = 'kitchen_b', tSplit = w(4, 'splits') - 0.1, o6a = PS('eat', { prop: 'sandwich', bites: 1, at: 1.0, ex: 'happy', ex2: 'pain', exAt: tSplit - (c5 - 1) }), q6 = seated(KB, 'seatHip', 'hero', 'sw288', o6a, 1), p6 = q6.p, z6 = X.headZ(p6, 380);
  X.shot(KB, c5, c6, { label: '6 at dinner he bites down, and a back tooth splits (sandwich, then a wince)', cam: stepN(c5, c6, p6.hx + 0.5 * p6.r, p6.hy + 1.45 * p6.r, z6, 0.9, [[w(4, 'bites') - 0.05, 1.17]]),
    people: [X.who('me', p6, [[c5 - 1, 'sw288', q6.o]])], fore: [layer(KB, 'mid')] });
  // ---------- V7 [board] "The crack goes deep, and pain shoots up his jaw." ----------
  X.board(B.toothBoard, c6, c8, { label: '7 board: the crack runs down the tooth into the root; the nerve glows, pain bolts rise', bg: '#B8324A', diagram: false, o: { bolt: w(5, 'pain') - c6 - 0.1 }, cam: X.KC(c6, [[c6, 540, 960, 1.0], [c8, 540, 975, 1.05]], false) });
  // ---------- V8 "The dentist says" (clinic_c WIDE): the dentist talks, he sits thinking on the exam table ----------
  const KC = 'clinic_c', o8h = PS('shrug', { furn: false, ex: 'worried', at: 0.4, hold: 1.8 }), o8d = PS('talk', { furn: false, beats: [0.5, 1.3, 2.1], ex: 'neutral' });
  const q8h = seated(KC, 'patHip', 'hero', 'sw288', o8h, 1), q8d = seated(KC, 'docHip', 'doc', 'sw288', o8d, -1), pH = q8h.p, pD = q8d.p;
  const z8 = min(X.headZ(pH, 300), 1080 / (abs(pD.hx - pH.hx) + 4.6 * pH.r)), cx8 = (pH.hx - pH.r + pD.hx + pD.r) / 2, cy8 = (pH.hy + pD.hy) / 2 + 1.0 * pH.r;
  X.shot(KC, c8, c9, { label: '8 the dentist says (clinic WIDE two-shot: he sits thinking, the dentist talks)', cam: push(c8, c9, cx8, cy8, z8 * 0.97, 1.04),
    people: [{ ...X.who('me', pH, [[c8 - 1, 'sw288', q8h.o]]), yaw: 0.5 }, { ...X.who('doc', pD, [[c8 - 1, 'sw288', q8d.o]]), yaw: 0.5 }] });
  // ---------- V9 [board] "chewing ice makes tiny cracks that grow over time." ----------
  X.board(B.cracksBoard, c9, c10, { label: '9 board: ice hits the enamel, the tiny cracks grow, a clock spins (over time)', bg: '#2C5E9E', diagram: false, cam: X.KC(c9, [[c9, 540, 960, 1.0], [c10, 540, 975, 1.05]], false) });
  // ---------- V10 "Then a blood test" (clinic_c CLOSE on the arm): the dentist holds the syringe to his arm ----------
  const o10h = PS('sitChair', { furn: false, ex: 'worried', at: 0.1 }), o10d = PS('docTool', { prop: 'bloodSyringe288', furn: false, ex: 'focus', at: 0.05 });
  const q10h = seated(KC, 'patHip', 'hero', 'sw288', o10h, 1), pH2 = q10h.p;
  const HA = X.jointAt(pH2, 'sw288', 1.0, q10h.o, 'CF'), docKey0 = pt(KC, 'docHip'), q10d0 = seated(KC, 'docHip', 'doc', 'sw288', o10d, -1), DH = X.jointAt(q10d0.p, 'sw288', 1.0, q10d0.o, 'CF');
  const shift = HA[0] - DH[0] + 0.15 * pH2.r, q10d = seated(KC, [docKey0[0] + shift, docKey0[1], ppm(KC, 'docHip')], 'doc', 'sw288', o10d, -1), pD2 = q10d.p;
  const cx10 = (pH2.hx + pD2.hx) / 2, cy10 = pH2.hy + 2.0 * pH2.r, z10 = X.headZ(pH2, 400);
  X.shot(KC, c10, c11, { label: '10 then a blood test (clinic CLOSE: the dentist holds a syringe to his arm)', cam: push(c10, c11, cx10, cy10, z10 * 0.95, 1.08),
    people: [{ ...X.who('me', pH2, [[c10 - 1, 'sw288', q10h.o]]), yaw: 0.5 }, { ...X.who('doc', pD2, [[c10 - 1, 'sw288', q10d.o]]), yaw: 0.5 }] });
  // ---------- V11 [board] "shows why he craves it: he's low on iron." ----------
  X.board(B.ironBoard, c11, c12, { label: "11 board: a blood tube + an IRON meter that drains to near empty (he's low on iron)", bg: '#4A2A86', diagram: false, cam: X.KC(c11, [[c11, 540, 960, 1.0], [c12, 540, 975, 1.05]], false) });
  // ---------- V12 "A few weeks of iron pills later, the craving is gone." (bath_m): he holds up the iron pill bottle, a "no ice" ring beside him ----------
  const BM = 'bath_m', o12 = PS('holdUp', { prop: 'pills288', ex: 'happy', at: 0.15 }), p12 = standOn(X, BM, 'mir', 'hero', 'sw288', o12, 1), z12 = X.headZ(p12, 400), tNo = w(8, 'gone') - 0.35;
  const noRing = (g, a, b, t) => { const k = ss((t - tNo) / 0.25); if (k <= 0) return; const r0 = 0.85 * p12.r, cx = p12.hx - 2.2 * p12.r, cy = p12.hy + 0.5 * p12.r; g.save(); g.translate(cx, cy); g.scale(k, k);
    g.beginPath(); g.arc(0, 0, r0 + 0.07 * p12.r, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(0, 0, r0, 0, 7); g.fillStyle = '#E4F6FF'; g.fill(); g.save(); g.beginPath(); g.arc(0, 0, r0, 0, 7); g.clip();
    const s = r0 / 132; g.save(); g.scale(s, s); g.fillStyle = INK; g.beginPath(); g.roundRect(-74, -74, 148, 148, 24); g.fill(); g.fillStyle = '#BFE9FF'; g.beginPath(); g.roundRect(-66, -66, 132, 132, 19); g.fill(); g.fillStyle = '#E9F8FF'; g.beginPath(); g.roundRect(-58, -58, 84, 84, 14); g.fill(); g.restore();
    g.restore(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.28 * r0; g.beginPath(); g.arc(0, 0, r0 * 0.82, 0, 7); g.moveTo(-r0 * 0.58, -r0 * 0.58); g.lineTo(r0 * 0.58, r0 * 0.58); g.stroke(); g.strokeStyle = '#E8283A'; g.lineWidth = 0.17 * r0; g.stroke(); g.restore(); };
  X.shot(BM, c12, c13, { label: '12 iron pills later the craving is gone (bathroom mirror: he holds up the iron pills, a no-ice ring beside him)', cam: stepN(c12, c13, p12.hx - 0.9 * p12.r, p12.hy + 1.15 * p12.r, z12, 0.85, [[w(8, 'iron') - 0.15, 1.16], [w(8, 'craving') + 0.1, 1.16]]),
    people: [X.who('me', p12, [[c12 - 1, 'sw288', o12]])], fore: [layer(BM, 'vanity'), noRing] });
  // ---------- V13 THE PUNCHLINE "Now he can't stand ice. He drinks his soda warm." (kitchen_e): at the fridge he sips a warm can, steam rising, big ----------
  const KE = 'kitchen_e', tSip = w(9, 'drinks') - 0.25 - (c13 - 1), o13 = PS('drink', { prop: 'can', at: tSip, sip: 0.0, ex: 'neutral' }), p13 = X.place(KE, 'fridgeHead', 'hero', 'sw288', o13, 0.25, 1), z13 = X.headZ(p13, 400);
  const tRing = w(9, 'drinks') - 0.1;
  const ringAt = (g, a, b, t) => { const k = ss((t - tRing) / 0.25); if (k <= 0) return; const r0 = 0.9 * p13.r, cx = p13.hx - 2.2 * p13.r, cy = p13.hy + 0.9 * p13.r; g.save(); g.translate(cx, cy); g.scale(k, k);
    g.beginPath(); g.arc(0, 0, r0 + 0.08 * p13.r, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(0, 0, r0, 0, 7); g.fillStyle = '#FFE9C8'; g.fill(); g.save(); g.beginPath(); g.arc(0, 0, r0, 0, 7); g.clip();
    // the soda can, big, with a label + steam curls
    const cw = 0.62 * r0, ch = 0.98 * r0; g.fillStyle = INK; g.beginPath(); g.roundRect(-cw / 2 - 5, -ch / 2 - 0.12 * r0 - 5, cw + 10, ch + 10, 0.1 * r0); g.fill(); g.fillStyle = '#E8473B'; g.beginPath(); g.roundRect(-cw / 2, -ch / 2 - 0.12 * r0, cw, ch, 0.09 * r0); g.fill();
    g.fillStyle = '#C9CED6'; g.fillRect(-cw / 2, -ch / 2 - 0.12 * r0, cw, 0.1 * r0); g.fillStyle = '#FFE14D'; g.beginPath(); g.moveTo(0.1 * cw, -0.1 * ch); g.lineTo(-0.28 * cw, 0.2 * ch); g.lineTo(0, 0.2 * ch); g.lineTo(-0.14 * cw, 0.5 * ch); g.lineTo(0.3 * cw, 0.05 * ch); g.lineTo(0.02 * cw, 0.05 * ch); g.closePath(); g.fill();
    g.lineCap = 'round'; for (let i = 0; i < 3; i++) { g.beginPath(); const x0 = (i - 1) * 0.3 * cw, ph = t * 3 + i * 1.7; g.moveTo(x0, -ch / 2 - 0.15 * r0); for (let j = 1; j <= 6; j++) g.lineTo(x0 + 0.1 * r0 * sin(ph + j * 1.3), -ch / 2 - 0.15 * r0 - j * 0.1 * r0); g.strokeStyle = INK; g.lineWidth = 0.1 * r0; g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 0.05 * r0; g.stroke(); }
    g.restore(); fitText(g, 'WARM', 0, r0 * 0.8, r0 * 1.3, r0 * 0.36, { col: '#E8283A', stroke: [INK, 7] }); g.restore(); };
  X.shot(KE, c13, END, { label: "13 PUNCHLINE: at the fridge he sips a warm soda (a big steaming can in a ring beside him)", cam: stepN(c13, END, p13.hx - 1.0 * p13.r, p13.hy + 1.5 * p13.r, z13, 0.9, [[w(9, 'drinks') - 0.55, 1.16], [w(9, 'soda') - 0.25, 1.16]]),
    people: [X.who('me', p13, [[c13 - 1, 'sw288', o13]])], fore: [ringAt] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['ice', 'tooth', 'cracked', 'crunches', 'tired', 'splits', 'pain', 'jaw', 'dentist', 'cracks', 'grow', 'blood', 'iron', 'pills', 'craving', 'gone', 'soda', 'warm'], yAt: () => 1480 });
  X.sf(0.9, 'pop', -12); X.sf(w(2, 'crunches') + 0.15, 'pop', -12); X.sf(w(4, 'splits') - 0.02, 'thump', -9); X.sf(w(5, 'shoots') - 0.05, 'ding', -12); X.sf(w(7, 'iron') - 0.02, 'ding', -13); X.sf(w(9, 'warm') - 0.05, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c12 }, beds: [[0, c1, 'room'], [c10, c11, 'ward']] });
}
