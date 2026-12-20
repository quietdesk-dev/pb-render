// kit/wide/v3l272.js (W5a 12-20, the K2 TEST Short): s272 "What If You Leaned Back in Your Chair". Rebuilt from W4h's plan (READY-1218\s272-SHOTLIST.md) on the K2 pose kit:
// every person is posed ONLY with [t, 'pose', { pose }] (or a wrapper that changes the face / head / the kit's tilt); clean cuts, no whips, no orbits, no pans (slow pushes only).
// Old W4h spec (custom arm acts): v3l272.js.pre-w5a. Real look: hero = guyB (raspberry tee); mom = girlD with the hero's skin + hair; friend = guyE; teacher = girlA (blazer); doctor docA.
import { S0, ss, lerp, pt, ppm, layer, regPlate, carDriver, carRider, carSeat, standOn, ACTIONS, CAST } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { SEAT_U } from './people.js';
import * as B from '../lib/boards272.js';
const ANG = ['class_b', 'clinic_c', 'class_a', 'street_w_walk', 'street_a', 'street_c', 'kitchen_b', 'car_s', 'car_p', 'clinic_b', 'clinic_a', 'bed_teen_b_dark', 'diner2_a'];
const X = await S0('s272-tipped-chair-back', ANG);
const { sin, min } = Math;
const HB = REAL_CAST.guyB, SK = HB.skin, HC = HB.hairCol, TOP = '#E83A6A';
CAST.hero = { ...HB, kind: 'tee', top: TOP, pants: '#2F4C82' };
CAST.mom = { ...REAL_CAST.girlD, skin: SK, hairCol: HC, hair: 'long', kind: 'sweater', top: '#2E9E8A', pants: '#3A3F5A', s: 1.03 };   // family: same skin + hair; adult
CAST.pal = { ...REAL_CAST.guyE, beard: undefined, kind: 'tee', top: '#F2B233', pants: '#24262E' };
CAST.teach = { ...REAL_CAST.girlA, glasses: '#2A2A30', hair: 'bun', blush: 0, kind: 'blazer', top: '#6A3AC8', inner: '#F6E7D8', pants: '#2A2E3A', s: 1.02 };
CAST.doc = { ...REAL_CAST.docA };
CAST.mate = { ...REAL_CAST.girlC, kind: 'hoodie', top: '#3AA0E8', pants: '#2A2E3A' };   // a classmate (not family)
// ---- pose wrappers (K2 rule: a wrapper may change only the face, head or lean; arms always come from the kit pose; the tilt is the kit's o.tilt) ----
// the drawn school chair, tipped by th about its back-leg foot (the body tips with the kit's o.tilt by the same angle; the hip stays on the seat)
const chairAt = (P, th) => P.back.push((g) => { g.save(); g.translate(-15, 0); g.rotate(th); g.translate(15, 0); B.chair272(g, SEAT_U + 2); g.restore(); });
// rock272 {p, slip}: seated, rocking back on two chair legs (kit pose o.p, tilted); after o.slip the chair goes further back, shocked face
ACTIONS.rock272 = (t, o = {}) => { const k = ss((t - (o.slip ?? 99)) / 0.3), th = (o.th0 ?? -0.38) - 0.1 * (0.5 + 0.5 * sin(t * 4.2)) * (1 - k) - 0.4 * k;
  const P = ACTIONS.pose(t, { ...o, pose: o.p, seated: 1, tilt: th }); chairAt(P, th); P.ex = k > 0.3 ? 'shocked' : (o.ex || 'happy'); P.mouth = k > 0.3 ? 0.55 : 0.2; P.mouthO = k > 0.3 ? 1 : 0; return P; };
// sway272 {p}: a kit pose with a slow dizzy head sway + dizzy eyes
ACTIONS.sway272 = (t, o = {}) => { const P = ACTIONS.pose(t, { ...o, pose: o.p }); P.head += 0.07 * sin(t * 1.9); P.ex = o.ex || 'dizzy'; P.mouth = 0.15; return P; };
// live272 {p, nod}: a kit pose with a small living head nod (only the head moves; never on hands-at-the-face poses: FACE ZONE)
ACTIONS.live272 = (t, o = {}) => { const P = ACTIONS.pose(t, { ...o, pose: o.p }); P.head += (o.nod ?? 0.05) * sin(t * (o.hz ?? 2.3)); return P; };
// roar272: the kit's cheer (both fists up and out) with a bear-roar face
ACTIONS.roar272 = (t, o = {}) => { const P = ACTIONS.pose(t, { ...o, pose: 'cheer' }); P.ex = 'angry'; P.mouth = 0.7; P.mouthO = 1; P.head -= 0.05; return P; };
export default function spec() {
  const { w } = X, END = X.dur, SE = {};
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; sit(ang, q); return q; };
  const starsOn = (p, act, o, t0, k = 1) => (g, a, b, t) => { const h = X.jointAt(p, act, t - t0, o, 'Hd'); B.stars(g, h[0], h[1], p.r, t, typeof k === 'function' ? k(t) : k); };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);   // a slow push; the camera never travels
  // ---- word times (exact cloud words; every cut on a word) ----
  const c1 = w(1, 'and') - 0.05, c2 = w(1, "here's") - 0.05, c3 = w(2, 'in') - 0.05, cTwo = w(2, 'two') - 0.05, c4 = w(3, 'his') - 0.05, c5 = w(3, 'brain') - 0.05, c6 = w(4, 'walking') - 0.05, c7 = w(4, 'asks') - 0.05;
  const c8 = w(4, 'over') - 0.05, c9 = w(5, 'he') - 0.05, c10 = w(5, 'so') - 0.05, c11 = w(5, 'er') - 0.05, c12 = w(6, 'doctors') - 0.05, c13 = w(6, 'eyes') - 0.05, c14 = w(6, 'memory') - 0.05;
  const c15 = w(7, 'for') - 0.05, c16 = w(7, 'stay') - 0.05, c17 = w(8, 'he') - 0.05, tGag = w(8, 'friends') - 0.05, c19 = w(8, 'knocked') - 0.05;
  // ---------- V1 FRAME 0 "This guy tipped his chair back" (class_b): rocked back on two chair legs, grinning, talking with his hands; on 'back' it slips ----------
  const CB = 'class_b', m1 = ppm(CB, 'head'), H1 = [pt(CB, 'head')[0], 2240 - 0.4 * m1, m1], o1 = { p: 'talk', slip: w(1, 'back') - 0.05, ex: 'happy', beats: [0.1, 0.75] };
  const p1 = X.place(CB, H1, 'hero', 'rock272', o1, 0.25, 1), z1 = X.headZ(p1, 400); sit(CB, { p: p1, act: 'rock272', o: o1 });
  X.shot(CB, 0, c1, { label: '1 he tipped his chair back (frame 0, it slips)', cam: push(0, c1, p1.hx - 0.3 * p1.r + 120 / z1, p1.hy + 1.4 * p1.r, z1 * 0.92, 1.05),
    people: [{ ...X.who('me', p1, [[0, 'rock272', o1]]), yaw: 0.8 }], fore: [layer(CB, 'mid')] });
  // ---------- V2 "and hurt his brain." (clinic_c flash-forward): standing, dizzy; on 'brain' both hands go to his head, stars ----------
  const CC = 'clinic_c', o2 = { p: 'stand' }, p2 = X.place(CC, [900, 1330, ppm(CC, 'docHead')], 'hero', 'sway272', o2, 0.25, 1), z2 = X.headZ(p2, 420);
  X.shot(CC, c1, c2, { label: '2 hurt his brain (flash-forward: dizzy, stars)', cam: push(c1, c2, p2.hx + 0.1 * p2.r, p2.hy + 1.3 * p2.r, z2 * 1.05),
    people: [{ ...X.who('me', p2, [[c1, 'sway272', o2], [w(1, 'brain') - 0.15, 'pose', { pose: 'handsOnHead', ex: 'pain', at: 0 }]], { clipBelow: p2.hy + 4.2 * p2.r }), yaw: 0.4 }] });
  X.tops(c1, c2, [starsOn(p2, 'sway272', o2, c1, (t) => ss((t - w(1, 'brain')) / 0.2))]);
  // ---------- V3 "Here's what happened." (class_a): the teacher, hands on her cheeks (no SFX on Here's) ----------
  const CL = 'class_a', oT = { pose: 'handsFace', at: 0.1 }, pT = X.place(CL, 'head', 'teach', 'pose', oT, 0.25, -1), zT = X.headZ(pT, 420);
  X.shot(CL, c2, c3, { label: "3 here's what happened (the teacher, shocked)", cam: push(c2, c3, pT.hx - 0.3 * pT.r, pT.hy + 1.1 * pT.r, zT * 0.97),
    people: [{ ...X.who('teach', pT, [[c2, 'pose', oT]], { clipBelow: pt(CL, 'deskTop')[1] + 30 }), yaw: 0.4 }], fore: [layer(CL, 'mid')] });
  // ---------- V4 "In class, he leans back on two" (class_b wider): rocking on two legs, hands up on his head, relaxed ----------
  const o4 = { p: 'handsOnHead', ex: 'happy', at: -1 }, p4 = X.place(CB, H1, 'hero', 'rock272', o4, 0.25, 1), z4 = X.headZ(p4, 330); sit(CB, { p: p4, act: 'rock272', o: o4 });
  X.shot(CB, c3, cTwo, { label: '4 in class he leans back on two chair legs (wide, hands on head)', cam: push(c3, cTwo, p4.hx - 0.5 * p4.r, p4.hy + 1.9 * p4.r, z4 * 0.97, 1.08),
    people: [{ ...X.who('me', p4, [[c3 - 1, 'rock272', o4]]), yaw: 0.8 }], fore: [layer(CB, 'mid')] });
  // ---------- V4b "two chair legs." (class_b, the desk on the left): a classmate points at him, grinning (a new subject, not the teacher view again) ----------
  const oP = { pose: 'point', seated: 1, at: 0.1, ex: 'happy' }, pP = X.place(CB, 'headL', 'mate', 'pose', oP, 0.25, 1), zP = X.headZ(pP, 380); sit(CB, { p: pP, act: 'pose', o: oP });
  X.shot(CB, cTwo, c4, { label: '4b a classmate points at him', cam: push(cTwo, c4, pP.hx + 0.6 * pP.r, pP.hy + 1.3 * pP.r, zP * 0.97),
    people: [{ ...X.who('mate', pP, [[cTwo, 'live272', { ...oP, p: 'point' }]]), yaw: 0.4 }], fore: [layer(CB, 'mid')] });
  // ---------- V5 [board] "His head smacks the floor," ----------
  X.board(B.floorBoard, c4, c5, { label: '5 board: his head smacks the floor', bg: '#F2B233', diagram: false, o: { hit: w(3, 'smacks') - c4, skin: SK, hair: HC, top: TOP }, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 990, 1.06]], false) });
  // ---------- V6 "brain bounces inside his skull." (class_a, his desk from the front): holding his head, dizzy; the skull cutaway beside him ----------
  const o6 = { p: 'handsOnHead', ex: 'dizzy', at: 0.05 }, q6 = { p: X.place(CL, 'head', 'hero', 'pose', { ...o6, pose: o6.p, seated: 1 }, 0.25, 1), act: 'pose', o: { ...o6, pose: o6.p, seated: 1 } }, p6 = sit(CL, q6).p, z6 = X.headZ(p6, 400);
  const bR6 = 0.18 * 1080 / z6, bub6 = [p6.hx + 1.6 * p6.r, p6.hy - 1.7 * p6.r];
  X.shot(CL, c5, c6, { label: '6 his brain bounces inside his skull (cutaway)', cam: push(c5, c6, p6.hx + 0.8 * p6.r, p6.hy + 0.1 * p6.r, z6 * 0.97, 1.04),
    people: [{ ...X.who('me', p6, [[c5, 'pose', { pose: 'sitChair', seated: 1, furn: false, ex: 'dizzy' }], [w(3, 'bounces') - 0.12, 'pose', { ...q6.o, at: 0 }]]), yaw: 0.6 }], fore: [layer(CL, 'mid')] });
  X.tops(c5, c6, [(g, a, b, t) => { const h = X.jointAt(p6, 'pose', t - c5, q6.o, 'Hd'); B.skullBubble(g, bub6[0], bub6[1], bR6, t - c5, h[0] + 0.7 * p6.r, h[1] - 0.6 * p6.r, w(3, 'bounces') - c5, ss((t - c5) / 0.2), SK, HC); }]);
  X.key(c5, c6, 'skull', () => [bub6[0] - bR6, bub6[1] - bR6, bub6[0] + bR6, bub6[1] + bR6]);
  // ---------- V7 "Walking home," (street_w_walk wide, still camera): he and his friend walk ----------
  const SW = 'street_w_walk', R7 = { pose: 'walk', rate: 0.55 }, T7 = c6 - 0.3, p7 = standOn(X, SW, 'walk', 'hero', 'pose', R7, -1), q7 = standOn(X, SW, 'far', 'pal', 'pose', R7, -1), z7 = X.headZ(p7, 210);
  const tm7 = (c6 + c7) / 2, hx7 = X.jointAt(p7, 'pose', tm7 - T7, R7, 'Hd')[0] + (ACTIONS.pose(tm7 - T7, R7).dx || 0) * p7.f * p7.sc;
  X.shot(SW, c6, c7, { label: '7 walking home with his friend (wide)', cam: push(c6, c7, hx7 + 0.2 * p7.r, p7.hy + 3.0 * p7.r, z7 * 0.98, 1.04),
    people: [X.who('pal', q7, [[T7 + 0.2, 'pose', R7]]), X.who('me', p7, [[T7, 'pose', R7]])], fore: [layer(SW, 'car')] });
  // ---------- V8 "he asks his friend the same question" (street_a, behind the car hood): talking, palm up ----------
  const SA = 'street_a', o8 = { pose: 'talk', beats: [0.1, 0.65, 1.2], ex: 'worried' }, p8 = standOn(X, SA, 'hood', 'hero', 'pose', o8, 1), z8 = X.headZ(p8, 430);
  X.shot(SA, c7, c8, { label: '8 he asks his friend the same question', cam: push(c7, c8, p8.hx + 0.4 * p8.r, p8.hy + 1.2 * p8.r, z8 * 0.97),
    people: [X.who('me', p8, [[c7, 'pose', o8]])], fore: [layer(SA, 'car')] });
  // ---------- V9 "over and over." (street_c): the friend, hands on his head (again?!) ----------
  const SC = 'street_c', o9 = { pose: 'handsOnHead', ex: 'worried', at: 0.1 }, p9 = standOn(X, SC, 'walk', 'pal', 'pose', o9, -1), z9 = X.headZ(p9, 420);
  X.shot(SC, c8, c9, { label: '9 over and over (the friend, worried)', cam: push(c8, c9, p9.hx - 0.3 * p9.r, p9.hy + 1.3 * p9.r, z9 * 0.97),
    people: [{ ...X.who('pal', p9, [[c8, 'pose', { pose: 'stand', ex: 'worried' }], [c8 + 0.45, 'pose', { ...o9, at: 0 }]]), yaw: 0.4 }] });
  // ---------- V10 "He can't remember falling at all," (kitchen_w, seated): a blank palms-up shrug ----------
  const KW = 'kitchen_b', q10 = seated(KW, 'seatHip', 'hero', 'pose', { pose: 'shrug', at: 0.15, hold: 1.2, ex: 'worried' }, 1), p10 = q10.p, z10 = X.headZ(p10, 360);
  X.shot(KW, c9, c10, { label: "10 he can't remember falling (kitchen, shrug)", cam: push(c9, c10, p10.hx + 0.2 * p10.r, p10.hy + 1.6 * p10.r, z10 * 0.97),
    people: [{ ...X.who('me', p10, [[c9, 'live272', { ...q10.o, p: 'shrug' }]]), yaw: 0.25 }] });
  // ---------- V11 "so his mom takes him" (car_s, driver profile): mom drives, both hands on the wheel, worried (car_d's front view hid both hands under the dash; the wheel turned ~18 deg so the lower hand clears the console) ----------
  const CDd = 'car_s', qD = sit(CDd, carDriver(X, CDd, 'mom', 1, { steer: [[0, -0.3], [1.6, -0.36], [2.6, -0.3]], ex: 'worried' })), pD = qD.p, zD = X.headZ(pD, 470), gX = pt(CDd, 'gripL')[0];
  X.shot(CDd, c10, c11, { label: '11 his mom takes him (driving, hands on the wheel)', cam: push(c10, c11, (pD.hx + gX) / 2, pD.hy + 1.25 * pD.r, zD * 0.97, 1.04),
    people: [X.who('mom', pD, [[c10 - 1, qD.act, qD.o]])], fore: [layer(CDd, 'console')] });
  // ---------- V12 "to the ER." (car_p, passenger): hands in his lap, dizzy head sway ----------
  const CP = 'car_p', q12 = sit(CP, carRider(X, CP, 'hero', -1, 'sway272', { p: 'sitChair', furn: false })), p12 = q12.p, z12 = X.headZ(p12, 420);
  X.shot(CP, c11, c12, { label: '12 to the ER (dazed rider)', cam: push(c11, c12, p12.hx, p12.hy + 0.5 * p12.r, z12 * 0.97),
    people: [X.who('me', p12, [[c11 - 0.5, 'sway272', q12.o]])], fore: [layer(CP, 'dash')] });
  // ---------- V13 "Doctors check his" (clinic_b, the doctor standing straight): the penlight up ----------
  const CBb = 'clinic_b', oD = { pose: 'docTool', prop: 'penlight', at: 0.05 }, pDc = X.place(CBb, [900, 1330, ppm(CBb, 'docHead')], 'doc', 'pose', oD, 0.25, -1), zDc = X.headZ(pDc, 420);
  X.shot(CBb, c12, c13, { label: '13 doctors check his eyes (penlight)', cam: push(c12, c13, pDc.hx - 0.6 * pDc.r, pDc.hy + 1.3 * pDc.r, zDc * 0.97),
    people: [{ ...X.who('doc', pDc, [[c12 - 0.5, 'live272', { ...oD, p: 'docTool', at: 0.85, nod: 0.04 }]], { clipBelow: pDc.hy + 4.2 * pDc.r }), yaw: -0.4 }] });
  // ---------- V14 [board] "eyes and his" (his eye: the beam, the pupil snaps small) ----------
  X.board(B.eyeBoard, c13, c14, { label: '14 board: the light, his pupil shrinks', bg: '#C68A5A', diagram: false, o: { skin: SK }, cam: X.KC(c13, [[c13, 540, 960, 1.0], [c14, 540, 960, 1.08]], false) });
  // ---------- V15 "memory. It's a concussion." (clinic_a, seated on the exam table): a palms-up shrug (he can't answer); stars on 'concussion' ----------
  const CA = 'clinic_a', q15 = seated(CA, 'patHip', 'hero', 'pose', { pose: 'shrug', ex: 'worried', at: 0.1, hold: 1.4 }, 1), p15 = q15.p, z15 = X.headZ(p15, 400);
  X.shot(CA, c14, c15, { label: "15 memory: it's a concussion (shrug, stars)", cam: push(c14, c15, p15.hx - 0.1 * p15.r, p15.hy + 1.6 * p15.r, z15 * 0.97),
    people: [{ ...X.who('me', p15, [[c14, 'live272', { ...q15.o, p: 'shrug' }]]), yaw: 0.4 }] });
  X.tops(c14, c15, [starsOn(p15, 'live272', { ...q15.o, p: 'shrug' }, c14, (t) => ss((t - w(6, 'concussion')) / 0.2))]);
  // ---------- V16 [board] "For a couple of days," ----------
  X.board(B.daysBoard, c15, c16, { label: '16 board: a couple of days (curtains shut)', bg: '#2A2458', diagram: false, o: { dur: c16 - c15 }, cam: X.KC(c15, [[c15, 540, 960, 1.0], [c16, 540, 940, 1.06]], false) });
  // ---------- V17 "stay home and rest." (bed_teen_b_dark): lying in bed, shoulders + arms over the blanket ----------
  const BB = 'bed_teen_b_dark', o17 = { pose: 'lieBed', ex: 'tired' }, p17 = X.place(BB, 'lieHead', 'hero', 'pose', o17, 0.25, 1), z17 = X.headZ(p17, 400);
  X.shot(BB, c16, c17, { label: '17 stay home and rest (bed, dark)', cam: push(c16, c17, p17.hx + 0.6 * p17.r, p17.hy + 1.2 * p17.r, z17 * 0.97),
    people: [{ ...X.who('me', p17, [[c16 - 0.5, 'live272', { ...o17, p: 'lieBed', nod: 0.04, hz: 1.4 }]], { clipBelow: p17.hy + 0.95 * p17.r }), front: true }], fore: [layer(BB, 'blanket')] });
  // ---------- V18 "He still can't remember the fall, so his" (diner2_a, seated): sips his drink, puzzled ----------
  const DN = 'diner2_a', o18 = { pose: 'drink', seated: 1, ex: 'curious', at: 0.45, sip: 0.8 }, p18 = X.place(DN, 'head', 'hero', 'pose', o18, 0.25, 1), z18 = X.headZ(p18, 410); sit(DN, { p: p18, act: 'pose', o: o18 });
  X.shot(DN, c17, tGag, { label: "18 he still can't remember (diner, cup)", cam: push(c17, tGag, p18.hx + 0.2 * p18.r, p18.hy + 1.3 * p18.r, z18 * 0.97),
    people: [{ ...X.who('me', p18, [[c17, 'pose', o18]]), yaw: 0.3 }], fore: [layer(DN, 'mid')] });
  // ---------- V19 THE GAG, HARD CUT (music stops) "friends tell him he got" (diner2_a, the friend): both arms up like a bear, a roar ----------
  const pF = X.place(DN, 'headR', 'pal', 'roar272', {}, 0.25, -1), zF = X.headZ(pF, 400), tbD = pt(DN, 'tableTop')[1];
  X.shot(DN, tGag, c19, { label: '19 gag: his friend does the bear (arms up, roar)', cam: push(tGag, c19, pF.hx - 0.3 * pF.r, pF.hy + 0.8 * pF.r, zF * 0.98),
    people: [{ ...X.who('pal', pF, [[tGag, 'roar272', {}]], { clipBelow: tbD + 0.2 * pF.r }), yaw: 0.5 }], fore: [layer(DN, 'mid')] });
  // ---------- V20 "knocked out by a bear." (diner2_a WIDE two-shot): he believes it, hands on his cheeks; the friend talks; the thought bubble: a bear swats his chair over ----------
  const o20 = { pose: 'handsFace', seated: 1, at: 0.05 }, oF = { pose: 'talk', seated: 1, beats: [0.2, 0.9], ex: 'happy' }, pF2 = X.place(DN, 'headR', 'pal', 'pose', oF, 0.25, -1); sit(DN, { p: pF2, act: 'pose', o: oF });
  const L20 = p18.hx - 2.5 * p18.r, R20 = pF2.hx + 2.3 * pF2.r, z20 = min(X.headZ(p18, 330), 1000 / (R20 - L20)), cx20 = (L20 + R20) / 2, bR = 0.3 * 1080 / z20, cy20 = p18.hy + 1.4 * p18.r - 0.1 * 1920 / z20;
  const bub = [cx20, cy20 - 0.25 * 1920 / z20];
  X.shot(DN, c19, END, { label: '20 gag: knocked out by a bear (he believes it, the thought bubble)', cam: X.KC(c19, [[c19, cx20, cy20, z20 * 0.98], [END, cx20, cy20 - 10, z20 * 1.0]]),
    people: [{ ...X.who('me', p18, [[c19, 'pose', o20]]), yaw: 0.45 }, { ...X.who('pal', pF2, [[c19 - 0.6, 'pose', oF]]), yaw: 0.5 }], fore: [layer(DN, 'mid')] });
  X.tops(c19, END, [(g, a, b, t) => B.bearBubble(g, bub[0], bub[1], bR, t - c19, p18.hx + 0.2 * p18.r, p18.hy - 1.3 * p18.r, ss((t - c19) / 0.2), { top: TOP, hair: HC, skin: SK })]);
  X.key(c19, END, 'bubble', () => [bub[0] - 1.25 * bR, bub[1] - 1.1 * bR, bub[0] + 1.25 * bR, bub[1] + 1.1 * bR]);
  // ---------- plates: the diner banner covered (a neon, no words), seats ----------
  regPlate(DN, (g, tl, v, so, t) => { B.neonCover(g, pt(DN, 'banner'), t); (SE[DN] || []).forEach((f) => f()); });
  for (const a of ANG) if (a !== DN) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (clean cuts: no whooshes on cuts; the slip whoosh is the chair's own sound) ----------
  X.caps({ em: ['tipped', 'chair', 'brain', 'leans', 'two', 'legs', 'smacks', 'floor', 'bounces', 'skull', 'same', 'question', "can't", 'remember', 'mom', 'er', 'eyes', 'memory', 'concussion', 'days', 'rest', 'friends', 'knocked', 'bear'],
    yAt: () => 1480 });
  X.sf(o1.slip + 0.05, 'whoosh', -12); X.sf(w(3, 'smacks') + 0.02, 'thump', -7); X.sf(w(3, 'bounces') + 0.02, 'pop', -13);
  X.sf(w(6, 'concussion'), 'ding', -15); X.sf(tGag, 'lowhit', -9); X.sf(w(8, 'bear'), 'thump', -10);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c2, c4, 'room'], [c12, c15, 'ward']] });
}
