// kit/wide/v3l273.js (W5b 12-19, K2 REBUILD): s273 "What If You Put On Your Shoes Without Looking". Old spec: v3l273.js.pre-k2.
// K2 rules: every person is posed ONLY by the pose kit (no hand-typed arms), clean cuts only (no whips, no pans, no orbits), no same pose back to back.
// Shot list (pose per view): 1 holdUp(sneaker) yard patio | 2 lieBed ER | 3 point yard dusk | 4 board | 5 walk street | 6 shocked curb | 7 board | 8 sitChair(pain) class |
//   9 board | 10 drive (mom) | 11 clutchStomach car | 12 docExam | 13 foot insert | 14 board | 15 clutchChest ER bed | 16 docTool(syringe) nurse | 17 lieBed asleep (gag) | 18 gag board.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carDriver, carRider, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST, SKIN } from '../lib/real.js';
import { addProp } from '../lib/acts.js';
import * as B from '../lib/boards273.js';
import { ivBag } from '../lib/boards262.js';
const ANG = ['yard_a', 'er2_c', 'yard_c_dusk', 'street_c', 'street_b', 'class_a', 'car_d', 'car_ps', 'er2_w', 'er2_a_night', 'er2_b_night', 'bed_teen_b'];
const X = await S0('s273-put-on-shoes-spider', ANG);
const { sin, cos, max, min, PI, abs, atan2, hypot } = Math;
const HE = REAL_CAST.guyC;
CAST.hero = { ...HE, beard: null, kind: 'tee', top: '#8A4AE0', pants: '#2A3E7A', shoe: B.RED, sole: '#F6F4EE' };   // never change skin for a gag
CAST.mom = { ...REAL_CAST.girlA, skin: HE.skin, hairCol: HE.hairCol, brow: HE.hairCol, hair: 'long', kind: 'sweater', top: '#2E9E8A', pants: '#3A3F5A', s: 1.02 };
CAST.doc = { ...REAL_CAST.docB };
CAST.nurse = { ...REAL_CAST.nurseA };
const SKH = HE.skin;
// his red sneaker as a held prop (side view, toe right; the hand pinches the collar at the back)
addProp('sneaker273', 11, 'h', { rot: -PI / 2, use: [-3.4, 1.5], band: 4, draw(g) {
  g.rotate(-PI / 2); g.lineJoin = 'round'; g.beginPath(); g.moveTo(-10, -4); g.lineTo(-5, -4.6); g.quadraticCurveTo(-1, -3.4, 3, -1.4); g.quadraticCurveTo(9, -0.8, 10, 2); g.lineTo(10, 4); g.lineTo(-10, 4); g.closePath();
  g.fillStyle = B.RED; g.fill(); g.lineWidth = 0.7; g.strokeStyle = '#2A0A10'; g.stroke();
  g.fillStyle = '#F6F4EE'; g.fillRect(-10.3, 3.8, 20.6, 2.6); g.lineWidth = 0.5; g.strokeRect(-10.3, 3.8, 20.6, 2.6);
  g.fillStyle = '#FFFFFF'; g.fillRect(-1.5, -1.6, 5, 0.7); g.fillRect(0.2, -0.6, 5, 0.7); g.fillStyle = '#2A0A10'; g.beginPath(); g.ellipse(-6.5, -4.2, 3, 0.8, 0, 0, 2 * PI); g.fill(); } });
// sw273: a pose with a small head + lean sway (face/head/lean only; the arms stay the kit's) so people are never frozen
ACTIONS.sw273 = (t, o = {}) => { const P = ACTIONS.pose(t, o); P.head += 0.07 * sin(t * 3.1); P.lean += 0.022 * sin(t * 2.3 + 1); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const propped = (ang, who, act, o, f = 1, dy = 1.05) => { const p0 = X.place(ang, 'head', who, act, o, 0.25, f), hd = pt(ang, 'head'); return X.place(ang, [hd[0] - 0.4 * p0.r * f, hd[1] - dy * p0.r, ppm(ang, 'head')], who, act, o, 0.25, f); };
  const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
  const JX = (p, act, o, t0, nm = 'Hd') => (t) => { const J = X.jointAt(p, act, t - t0, o, nm), d = (ACTIONS[act](t - t0, o).dx || 0) * p.f * p.sc; return [J[0] + d, J[1]]; };
  const PS = (pose, o = {}) => ({ pose, ...o });
  // ---- word times ----
  const c1 = w(1, 'and') - 0.05, c2 = w(1, 'why') - 0.05, c3 = w(2, 'out') - 0.05, c4 = w(3, 'Walking') - 0.05, c5 = w(3, 'he') - 0.05, c6 = w(3, 'pinch') - 0.05;
  const c7 = w(4, 'In') - 0.05, c8 = w(4, 'climbs') - 0.05, c9 = w(5, 'His') - 0.05, c10 = w(5, 'and') - 0.05, c11 = w(6, 'In') - 0.05, c12 = w(6, 'find') - 0.05;
  const c13 = w(7, 'A') - 0.05, c14 = w(7, 'shoe') - 0.05, c15 = w(8, 'getting') - 0.05, tGag = w(9, 'Now') - 0.05, c17 = w(9, 'so') - 0.05;
  // ---- V1 FRAME 0 "This guy put on his shoes" (yard_a lawn, day): he holds up a red sneaker, big ----
  const YA = 'yard_a', o1 = PS('holdUp', { prop: 'sneaker273' }), p1 = X.place(YA, 'tblHead', 'hero', 'pose', o1, 0.25, 1), z1 = X.headZ(p1, 400);
  X.shot(YA, 0, c1, { label: '1 he holds up his red sneaker (frame 0)', cam: X.KC(0, [[0, p1.hx, p1.hy + 1.7 * p1.r, z1 * 0.97], [c1, p1.hx, p1.hy + 1.65 * p1.r, z1 * 1.05]]),
    people: [{ ...X.who('me', p1, [[-1, 'sw273', o1]], { clipBelow: pt(YA, 'tableTop')[1] }), hideBelow: 'B', yaw: 0.3 }], fore: [layer(YA, 'patio')] });
  // ---- V2 "and landed in the ER. Here's" (er2_c flash-forward): lying in the ER bed in pain ----
  const E2 = 'er2_c', o2 = PS('lieBed', { ex: 'pain' }), p2 = X.place(E2, 'head', 'hero', 'pose', o2, 0.25, 1), z2 = X.headZ(p2, 420);
  X.shot(E2, c1, c2, { label: '2 landed in the ER (flash-forward, in the bed)', cam: X.KC(c1, [[c1, p2.hx + 0.5 * p2.r, p2.hy + 0.5 * p2.r, z2 * 0.97], [c2, p2.hx + 0.5 * p2.r, p2.hy + 0.45 * p2.r, z2 * 1.05]]),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw273', o2]], { clipBelow: p2.hy + 0.95 * p2.r }), front: true }], fore: [layer(E2, 'blanket'), layer(E2, 'rails')] });
  // ---- V3 "why. He left his sneakers" (yard_c_dusk, behind the garden bed): he points down at the back step ----
  const YC = 'yard_c_dusk', o3 = PS('point'), p3 = standOn(X, YC, 'bed', 'hero', 'pose', o3, -1), z3 = X.headZ(p3, 420);
  X.shot(YC, c2, c3, { label: '3 the evening before: he points at the back step', cam: X.KC(c2, [[c2, p3.hx - 0.3 * p3.r, p3.hy + (960 - 860) / z3, z3 * 0.97], [c3, p3.hx - 0.3 * p3.r, p3.hy + (960 - 860) / z3, z3 * 1.04]]),
    people: [{ ...X.who('me', p3, [[c2 - 1, 'sw273', o3]]), yaw: 0.35 }], fore: [layer(YC, 'bed')] });
  // ---- V4 [board] "out on the back step overnight." ----
  X.board(B.stepBoard, c3, c4, { label: '4 board: the sneakers sit out on the back step overnight', bg: '#5A78E0', diagram: false, o: { land: 0.25, dot: w(2, 'overnight') - c3 }, cam: X.KC(c3, [[c3, 540, 960, 1.0], [c4, 540, 990, 1.06]], false) });
  // ---- V5 "Walking to school," (street_c, tracked walk) ----
  const SC = 'street_c', W5 = PS('walk', { rate: 0.5 }), p5 = slide(standOn(X, SC, 'walk', 'hero', 'pose', W5, -1), 430), z5 = X.headZ(p5, 400), T5 = c4 - 0.4, hx5 = (t) => JX(p5, 'pose', W5, T5)(t)[0];
  X.shot(SC, c4, c5, { label: '5 walking to school', cam: X.KC(c4, [[c4, hx5(c4) - 0.5 * p5.r, p5.hy + 1.8 * p5.r, z5 * 0.97], [c5, hx5(c5) - 0.5 * p5.r, p5.hy + 1.7 * p5.r, z5 * 1.04, (u) => u]]),
    people: [{ ...X.who('me', p5, [[T5, 'sw273', W5]]), yaw: 0.4 }] });
  // ---- V6 "he feels a sharp" (street_b curb): he jolts (shocked) ----
  const SA = 'street_b', o6 = PS('shocked', { at: w(3, 'sharp') - c5 - 0.05 }), p6 = standOn(X, SA, 'curb', 'hero', 'pose', PS('stand'), 1), z6 = X.headZ(p6, 440);
  X.shot(SA, c5, c6, { label: '6 a sharp... he jolts', cam: X.KC(c5, [[c5, p6.hx - 0.3 * p6.r, p6.hy + (960 - 1000) / z6, z6 * 0.97], [c6, p6.hx - 0.3 * p6.r, p6.hy + (960 - 1000) / z6, z6 * 1.04]]),
    people: [{ ...X.who('me', p6, [[c5 - 1, 'sw273', PS('stand')], [c5 + 0.05, 'sw273', o6]]), yaw: 0.3 }] });
  // ---- V7 [board] "pinch on his toe." ----
  X.board(B.pinchBoard, c6, c7, { label: '7 board: a sharp pinch on his toe', bg: '#D8D2C6', o: { pinch: w(3, 'pinch') - c6 + 0.02 }, cam: X.KC(c6, [[c6, 540, 960, 1.0], [c7, 540, 1000, 1.06]], false) });
  // ---- V8 "In class, a cramp starts in his foot" (class_a, desk): seated, palms on his thighs, pain ----
  const CA = 'class_a', o8 = PS('sitChair', { seated: 1, furn: false, ex: 'pain' }), q8 = seated(CA, 'hip', 'hero', 'pose', o8, 1), p8 = q8.p, z8 = X.headZ(p8, 430);
  X.shot(CA, c7, c8, { label: '8 in class a cramp starts (seated, pain)', cam: X.KC(c7, [[c7, p8.hx, p8.hy + 1.5 * p8.r, z8 * 0.98], [c8, p8.hx, p8.hy + 1.45 * p8.r, z8 * 1.04]]),
    people: [{ ...X.who('me', p8, [[c7 - 1, 'sw273', { ...o8, ex: 'calm' }], [w(4, 'cramp') - 0.1, 'sw273', o8]], { clipBelow: 2112 }), hideBelow: 'FB' }], fore: [layer(CA, 'mid')] });
  // ---- V9 [board] "and climbs up his leg." ----
  X.board(B.crampBoard, c8, c9, { label: '9 board: the cramp climbs up his leg', bg: '#F2B84A', o: { start: 0.05, climb: w(4, 'leg') - c8, pants: CAST.hero.pants }, cam: X.KC(c8, [[c8, 540, 960, 1.0], [c9, 540, 930, 1.06]], false) });
  // ---- V10 "His mom picks him up," (car_d): mom drives, worried ----
  const CDd = 'car_d', qD = sit(CDd, carDriver(X, CDd, 'mom', -1, { steer: 0.1, ex: 'worried' })), pD10 = qD.p, zD10 = X.headZ(pD10, 420);
  X.shot(CDd, c9, c10, { label: '10 his mom picks him up (driving)', cam: X.KC(c9, [[c9, pD10.hx, pD10.hy + 0.25 * pD10.r, zD10 * 0.97], [c10, pD10.hx, pD10.hy + 0.2 * pD10.r, zD10 * 1.05]]),
    people: [X.who('mom', pD10, [[c9 - 1, qD.act, qD.o]])], fore: [layer(CDd, 'dash')] });
  // ---- V11 "and his belly is hard as a rock." (car_ps, the passenger seat): both hands on his belly, hunched ----
  const CP = 'car_ps', q11 = sit(CP, carRider(X, CP, 'hero', 1, 'sw273', PS('clutchStomach', { seated: 1, furn: false, rock: 0.5 }))), p11 = q11.p, z11 = X.headZ(p11, 430);
  X.shot(CP, c10, c11, { label: '11 in the car, his belly is hard as a rock', cam: X.KC(c10, [[c10, p11.hx, p11.hy + 1.3 * p11.r, z11 * 0.97], [c11, p11.hx, p11.hy + 1.25 * p11.r, z11 * 1.04]]),
    people: [X.who('me', p11, [[c10 - 1, q11.act, q11.o]])], fore: [layer(CP, 'dash')] });
  // ---- V12 "In the ER, doctors" (er2_w): the doctor holds up a penlight ----
  const EW = 'er2_w', oD = PS('docExam'), pD = X.place(EW, 'nurse', 'doc', 'pose', oD, 0.25, -1), zD = X.headZ(pD, 430);
  X.shot(EW, c11, c12, { label: '12 in the ER: the doctor leans in to examine', cam: X.KC(c11, [[c11, pD.hx - 0.7 * pD.r, pD.hy + 0.8 * pD.r, zD * 0.97], [c12, pD.hx - 0.7 * pD.r, pD.hy + 0.75 * pD.r, zD * 1.03]]),
    people: [X.who('doc', pD, [[c11 - 1, 'sw273', oD]], { clipBelow: pD.hy + 3.45 * pD.r })], fore: [layer(EW, 'mid')] });
  // ---- V13 "find a tiny bite on his toe." (er2_c insert): his bare foot on the blanket, two red dots on 'bite' ----
  const FX = [820, 2120], s13 = 0.62, fx13 = FX[0] - 120, fy13 = FX[1] - 380, z13 = 1.55, tBite = w(6, 'bite');
  X.shot(E2, c12, c13, { label: '13 insert: a tiny bite on his toe', cam: X.KC(c12, [[c12, fx13 + 120 * s13, fy13 + 330 * s13, z13 * 0.97], [c13, fx13 + 110 * s13, fy13 + 300 * s13, z13 * 1.05]]),
    fore: [(g, tl, v, t) => B.footInsert(g, fx13, fy13, s13, t, SKH, ss((t - c12 - 0.1) / (tBite - c12 - 0.1)), ss((t - tBite) / 0.15))] });
  X.key(c12, c13, 'foot', () => [fx13 - 150 * s13, fy13 + 20 * s13, fx13 + 470 * s13, fy13 + 420 * s13]);
  // ---- V14 [board] "A black widow had been hiding in his shoe" ----
  X.board(B.widowBoard, c13, c14, { label: '14 board: a black widow hiding in his shoe', bg: '#1A1E5A', o: { glint: w(7, 'widow') - c13 }, cam: X.KC(c13, [[c13, 540, 1000, 1.0], [c14, 560, 1080, 1.1]], false) });
  // ---- V15 "all night. He spends the night" (er2_a_night): propped up in the ER bed, seated pose ----
  const EA = 'er2_a_night', o15 = PS('clutchChest', { seated: 1, furn: false, bed: 1, ex: 'pain' }), p15 = propped(EA, 'hero', 'pose', o15, 1, 1.7), z15 = X.headZ(p15, 430); sit(EA, { p: p15, act: 'pose', o: o15 });
  X.shot(EA, c14, c15, { label: '15 he spends the night in the ER (propped up)', cam: X.KC(c14, [[c14, p15.hx - 0.2 * p15.r, p15.hy + 1.2 * p15.r, z15 * 0.97], [c15, p15.hx - 0.2 * p15.r, p15.hy + 1.15 * p15.r, z15 * 1.05]]),
    people: [{ ...X.who('me', p15, [[c14 - 1, 'sw273', o15]]), yaw: 0.4 }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---- V16 "getting medicine for the pain." (er2_b_night): the nurse holds up the syringe next to the IV ----
  const EB = 'er2_b_night', oN = PS('docTool', { prop: 'syringe' }), pN0 = X.place(EB, 'nurse', 'nurse', 'pose', oN, 0.25, -1), HK = [pN0.hx + 1.75 * pN0.r * pN0.f, pN0.hy - 0.55 * pN0.r], sB = pN0.r / 150, zN = X.headZ(pN0, 420);
  X.shot(EB, c15, tGag, { label: '16 medicine: the nurse with the syringe, the IV bag', so: { under: (g, tl, v, t) => ivBag(g, HK[0], HK[1], sB, t) }, cam: X.KC(c15, [[c15, (pN0.hx + HK[0]) / 2, pN0.hy + 0.6 * pN0.r, zN * 0.97], [tGag, (pN0.hx + HK[0]) / 2, pN0.hy + 0.55 * pN0.r, zN * 1.04]]),
    people: [{ ...X.who('nurse', pN0, [[c15 - 1, 'sw273', oN]], { clipBelow: pN0.hy + 3.45 * pN0.r }), yaw: 0.4 }], fore: [layer(EB, 'mid')] });
  X.key(c15, tGag, 'iv', () => [HK[0] - 0.45 * pN0.r, HK[1], HK[0] + 0.45 * pN0.r, HK[1] + 1.25 * pN0.r]);
  // ---- V17 THE GAG, HARD CUT (music stops) "Now he wears his shoes to bed," (bed_teen_b): asleep; his red sneakers poke up at the foot of the blanket ----
  const BB = 'bed_teen_b', o17 = PS('lieBed', { ex: 'asleep' }), p17 = X.place(BB, 'lieHead', 'hero', 'pose', o17, 0.25, 1), LH = pt(BB, 'lieHead'), LC = pt(BB, 'lieChest'), ax = [LC[0] - LH[0], LC[1] - LH[1]], aL = hypot(ax[0], ax[1]), dv = [ax[0] / aL, ax[1] / aL];
  const FT = [p17.hx + dv[0] * 5.0 * p17.r, p17.hy + dv[1] * 5.0 * p17.r], aF = atan2(dv[1], dv[0]) - PI / 2, sF = p17.r / 165, nv = [-dv[1], dv[0]];
  const L17 = min(p17.hx, FT[0]) - 1.5 * p17.r, R17 = max(p17.hx, FT[0]) + 1.6 * p17.r, z17 = min(X.headZ(p17, 360), 1080 / (R17 - L17)), cx17 = (L17 + R17) / 2, cy17 = (p17.hy + FT[1]) / 2 + 0.2 * p17.r;
  const shoes = (g, tl, v, t) => { [[-0.6, 0], [0.55, 0.6]].forEach(([o, ph]) => { const x = FT[0] + nv[0] * o * p17.r, y = FT[1] + nv[1] * o * p17.r; B.sneaker(g, x, y, sF, aF + 0.05 * sin(t * 1.5 + ph), B.RED); }); };
  X.shot(BB, tGag, c17, { label: '17 gag: now he wears his shoes to bed', cam: X.KC(tGag, [[tGag, cx17, cy17, z17 * 0.98], [c17, cx17, cy17 - 6, z17 * 1.04]]),
    people: [{ ...X.who('me', p17, [[tGag - 1, 'sw273', o17]], { clipBelow: p17.hy + 0.95 * p17.r }), front: true }], fore: [layer(BB, 'blanket'), shoes] });
  X.key(tGag, c17, 'shoes', () => [FT[0] - 1.2 * p17.r, FT[1] - 1.2 * p17.r, FT[0] + 1.2 * p17.r, FT[1] + 1.2 * p17.r]);
  // ---- V18 [gag board] "so nothing can move in." ----
  X.board(B.tenantBoard, c17, END, { label: '18 gag board: nothing can move in (the spider with a suitcase walks away)', bg: '#2A3A9A', diagram: false, o: { bump: w(9, 'move') - c17, turn: w(9, 'move') - c17 + 0.3 }, cam: X.KC(c17, [[c17, 680, 1020, 1.15], [END, 700, 1030, 1.22]], false) });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['shoes', 'er', 'sneakers', 'back', 'step', 'overnight', 'sharp', 'pinch', 'toe', 'cramp', 'foot', 'climbs', 'leg', 'mom', 'belly', 'rock', 'doctors', 'tiny', 'bite', 'black', 'widow', 'hiding', 'shoe', 'night', 'medicine', 'pain', 'bed', 'nothing', 'move'], yAt: () => 1480 });
  X.sf(c3 + 0.27, 'thump', -11); X.sf(w(3, 'pinch') + 0.04, 'pop', -10); X.sf(w(5, 'hard') + 0.02, 'thump', -12); X.sf(w(5, 'rock') + 0.02, 'thump', -9);
  X.sf(tBite + 0.03, 'ding', -14); X.sf(w(7, 'widow'), 'lowhit', -11); X.sf(tGag, 'lowhit', -9); X.sf(w(9, 'move') + 0.06, 'boing', -13);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c11, c13, 'ward'], [c14, tGag, 'ward']] });
}
