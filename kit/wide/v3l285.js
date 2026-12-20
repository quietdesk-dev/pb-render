// kit/wide/v3l285.js (W6h 12-20, K2): s285 "What If You Skipped Your Seatbelt". Poses ONLY from the K2 pose kit (wrappers change only the head), clean cuts (no pans, no orbits), no same pose back to back. Cartoon-level crash, no blood.
// Shots (pose): 1a car_p phone | 1b er2_c lieBed (flash) | 2a diner2_a mom holdUp(pizza box) | 2b yard_b empty (home) | 3a car_ps sitChair (belt hanging) | 3b car_p phone (scrolling) | 4a car_v POV truck (mom's hands) | 4b car_s mom drive (truck fills the glass) |
//   5a board: the crash | 5b car_p clutchChest | 6a er2_b doc holdUp(X-ray) | 6b board: the X-ray | 7a er_adult_b lieBed + doc holdUp(tube) | 7b er2_c point | 8 yard_w mom holdUp(pizza box) | 9a board: the buckled pizza | 9b kitchen_b handsFace seated + the perfect pizza (the punchline).
// Gaps vs the script table: no walk-while-carrying pose (L8 = mom stands with the box in the yard), no pizza-box+seatbelt plate (9a is a board).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carDriver, carRider, carSeat, carPovHands, standOn, ACTIONS, CAST, INK, fitText } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards285.js';
const ANG = ['car_p', 'er2_c', 'diner2_a', 'yard_b', 'car_ps', 'car_v', 'car_s', 'er2_b', 'er_adult_b', 'yard_w', 'kitchen_b'];
const X = await S0('s285-skipped-seatbelt', ANG);
const { sin, cos, max, min, PI, abs, hypot } = Math;
const HE = { ...REAL_CAST.girlC };   // a TEEN girl
CAST.hero = { ...HE, kind: 'tee', top: '#2FB8A8', pants: '#2F3A5A', s: 0.94 };
CAST.mom = { ...REAL_CAST.girlA, skin: HE.skin, hairCol: HE.hairCol, brow: HE.hairCol, hair: 'long', kind: 'sweater', top: '#E8704A', pants: '#3A3F5A', s: 1.02 };   // family: her skin + hair
CAST.doc = { ...REAL_CAST.docA };
const PS = (pose, o = {}) => ({ pose, ...o });
// sw285: a kit pose with a small head sway (head only; the arms stay the kit's) so nobody is frozen
ACTIONS.sw285 = (t, o = {}) => { const { sw = 0.2, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const SK = HE.skin;
  // ---- word times ----
  const c1 = w(1, 'and') - 0.05, c2 = w(2, 'her') - 0.07, c3 = w(2, 'home') - 0.05, c4 = w(3, 'so') - 0.07, c4b = w(3, 'scrolling') - 0.12, c5 = w(4, 'a') - 0.07, c6 = w(4, 'and') - 0.05, c7 = w(5, 'the') - 0.07;
  const c8 = w(5, 'chest') - 0.05, c9 = w(6, 'at') - 0.07, c10 = w(6, 'cracked') - 0.05, c11 = w(7, 'doctors') - 0.05, c12 = w(7, 'into') - 0.05, c13 = w(8, 'back') - 0.05, c14 = L0(9), c15 = w(9, 'not') - 0.4;
  // the unused belt: hangs from the pillar by her shoulder
  const hang = (ang, p) => (g, a, b, t) => { const A = pt(ang, 'beltTopP'); B.beltHang(g, p.hx + 1.7 * p.r * (A[0] < p.hx ? -1 : 1), p.hy + 1.1 * p.r, 2.0 * p.r, 0.16 * p.r, t); };
  // ---------- V1a FRAME 0 "This girl skipped her seatbelt" (car_p): front passenger seat, scrolling, the belt hanging unused ----------
  const CP = 'car_p', o1 = PS('phone', { seated: 1, ex: 'happy', at: 0.1 }), q1 = sit(CP, carRider(X, CP, 'hero', -1, 'sw285', o1)), p1 = q1.p, z1 = X.headZ(p1, 420);
  X.shot(CP, 0, c1, { label: '1a she scrolls, the belt hangs unused (car, frame 0)', cam: push(0, c1, p1.hx, p1.hy + 0.35 * p1.r, z1 * 0.97, 1.12), people: [X.who('me', p1, [[0, 'sw285', q1.o]])], fore: [layer(CP, 'dash'), hang(CP, p1)] });
  // ---------- V1b "and almost died. Here's what happened." (er2_c flash-forward): in the ER bed, in pain ----------
  const E2 = 'er2_c', o2 = PS('lieBed', { ex: 'pain' }), p2 = X.place(E2, 'head', 'hero', 'sw285', o2, 0.25, 1), z2 = X.headZ(p2, 480);
  X.shot(E2, c1, c2, { label: '1b almost died (flash-forward, in the ER bed)', cam: push(c1, c2, p2.hx + 0.4 * p2.r, p2.hy + 0.9 * p2.r, z2, 1.1),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw285', o2]], { clipBelow: p2.hy + 0.95 * p2.r }), front: true }], fore: [layer(E2, 'blanket'), layer(E2, 'rails')] });
  // ---------- V2a "Her mom picks up pizza," (diner2_a): mom at the counter holds up a pizza box ----------
  const DA = 'diner2_a', o3 = PS('holdUp', { prop: 'pizzabox285', ex: 'happy', at: 0.2 }), p3 = X.place(DA, 'head', 'mom', 'sw285', o3, 0.25, 1), z3 = X.headZ(p3, 420);
  X.shot(DA, c2, c3, { label: '2a her mom picks up pizza (counter, the box held up)', cam: push(c2, c3, p3.hx, p3.hy + 0.9 * p3.r, z3 * 0.97, 1.06), people: [X.who('mom', p3, [[c2 - 1, 'sw285', o3]], { clipBelow: pt(DA, 'tableTop')[1] })], fore: [layer(DA, 'mid')] });
  // ---------- V2b "and home is just two minutes away." (yard_b): the house, a quick establishing insert ----------
  X.shot('yard_b', c3, c4, { label: '2b home is two minutes away (the house, empty)', cam: push(c3, c4, 810, 1300, 0.95, 1.1) });
  // ---------- V3a "So she rides up front, no seatbelt," (car_ps): in the front seat, the belt dangling ----------
  const CS2 = 'car_ps', o4 = PS('sitChair', { seated: 1, furn: false, ex: 'happy', at: 0.1 }), q4 = sit(CS2, carRider(X, CS2, 'hero', 1, 'sw285', o4)), p4 = q4.p, z4 = X.headZ(p4, 400);
  X.shot(CS2, c4, c4b, { label: '3a she rides up front, no seatbelt (car, profile, the belt hangs)', cam: push(c4, c4b, p4.hx, p4.hy + 1.3 * p4.r, z4 * 0.97, 1.1), people: [X.who('me', p4, [[c4 - 1, 'sw285', q4.o]])], fore: [layer(CS2, 'console'), hang(CS2, p4)] });
  // ---------- V3b "scrolling her phone." (car_p): the thumb scrolls ----------
  const o5 = PS('phone', { seated: 1, ex: 'focus', at: 0.1 }), q5 = sit(CP, carRider(X, CP, 'hero', -1, 'sw285', o5)), p5 = q5.p, z5 = X.headZ(p5, 440);
  X.shot(CP, c4b, c5, { label: '3b scrolling her phone (car, front)', cam: push(c4b, c5, p5.hx, p5.hy + 0.3 * p5.r, z5 * 0.97, 1.12), people: [X.who('me', p5, [[c4b - 1, 'sw285', q5.o]])], fore: [layer(CP, 'dash'), hang(CP, p5)] });
  // ---------- V4a "A truck runs a red light," (car_v, POV): the truck rushes in across the windshield, mom's hands on the wheel ----------
  const CV = 'car_v', rl = pt(CV, 'roadFar'), tT = c5;
  const truck = (g, a, b, t) => B.truckFx(g, rl[0] + 40, rl[1] + 120, 1.15, ss((t - tT - 0.15) / 1.2));
  X.shot(CV, c5, c6, { label: '4a a truck runs the red light (POV, the truck rushes in)', pov: true, cam: push(c5, c6, rl[0], rl[1] + 380, 1.0, 1.08), fore: [layer(CV, 'dash'), carPovHands(CV, { t0: c5, sleeve: '#E8704A', shake: 0.3 }), truck] });
  // ---------- V4b "and they slam right into it." (car_s): mom braces at the wheel, the truck fills the glass ----------
  const CS = 'car_s', qD = sit(CS, carDriver(X, CS, 'mom', 1, { steer: [[0, -0.3], [0.8, -0.6], [1.6, -0.2]], ex: 'shocked' })), pD = qD.p, zD = X.headZ(pD, 390), gX = pt(CS, 'gripL')[0], wS = pt(CS, 'roadFar');
  X.shot(CS, c6, c7, { label: '4b they slam into it (mom at the wheel, the truck fills the windshield)', cam: push(c6, c7, (pD.hx + gX) / 2, pD.hy + 1.25 * pD.r, zD * 0.97, 1.04), people: [X.who('mom', pD, [[c6 - 1, qD.act, qD.o]])], fore: [layer(CS, 'console')] });
  // ---------- V5a [board] "The car stops, but she keeps flying," (side view: the hit, she keeps going into the dash) ----------
  X.board(B.crashBoard, c7, c8, { label: '5a board: the car stops, she keeps flying into the dash', bg: '#F2A04A', diagram: false, o: { hit: w(5, 'stops') - c7 - 0.15, skin: SK, hair: HE.hairCol, top: CAST.hero.top }, cam: X.KC(c7, [[c7, 540, 960, 1.0], [c8, 540, 975, 1.05]], false) });
  // ---------- V5b "chest first into the dashboard." (car_p): she clutches her chest ----------
  const o6 = PS('clutchChest', { seated: 1, ex: 'pain', at: 0.05 }), q6 = sit(CP, carRider(X, CP, 'hero', -1, 'sw285', o6)), p6 = q6.p, z6 = X.headZ(p6, 440);
  X.shot(CP, c8, c9, { label: '5b chest first into the dashboard (car, hands on her chest)', cam: push(c8, c9, p6.hx, p6.hy + 0.3 * p6.r, z6 * 0.97, 1.1), people: [X.who('me', p6, [[c8 - 1, 'sw285', q6.o]])], fore: [layer(CP, 'dash')] });
  // ---------- V6a "At the ER, an X-ray" (er2_b): the doctor holds up a chest X-ray ----------
  const EB = 'er2_b', oD = PS('holdUp', { prop: 'xray285', ex: 'focus', at: 0.1 }), pDc = X.place(EB, 'doc', 'doc', 'sw285', oD, 0.25, 1), zDc = X.headZ(pDc, 430);
  X.shot(EB, c9, c10, { label: '6a at the ER the doctor holds up a chest X-ray', cam: push(c9, c10, pDc.hx + 0.2 * pDc.r, pDc.hy + 0.9 * pDc.r, zDc * 0.97, 1.06), people: [X.who('doc', pDc, [[c9 - 1, 'sw285', oD]], { clipBelow: pt(EB, 'bedEdge')[1] })], fore: [layer(EB, 'mid')] });
  // ---------- V6b [board] "shows cracked ribs and a hole in her lung." ----------
  X.board(B.xrayBoard, c10, c11, { label: '6b board: the X-ray: cracked ribs, a hole in her lung', bg: '#1E4F7A', diagram: false, o: { crack: w(6, 'cracked') - c10, lung: w(6, 'hole') - c10 - 0.1 }, cam: X.KC(c10, [[c10, 540, 960, 1.0], [c11, 540, 985, 1.05]], false) });
  // ---------- V7a "Doctors slide a tube into her chest" (er_adult_b): she lies in bed, the doctor holds the tube ----------
  const EA = 'er_adult_b', o7 = PS('lieBed', { ex: 'pain' }), oT = PS('holdUp', { prop: 'tube285', ex: 'focus', at: 0.2 }), pp = X.place(EA, 'head', 'hero', 'sw285', o7, 0.25, 1), pd = X.place(EA, [800, pt(EA, 'doc')[1], ppm(EA, 'doc')], 'doc', 'sw285', oT, 0.25, 1);
  const zD2 = min(X.headZ(pd, 400), 1080 / (abs(pp.hx - pd.hx) + 3.2 * pd.r)), cxD = (pp.hx + pd.hx) / 2, cyD = (pp.hy + pd.hy) / 2 + 0.6 * pd.r;
  X.shot(EA, c11, c12, { label: '7a doctors slide a tube into her chest (ER bed, the doctor with the tube)', cam: push(c11, c12, pp.hx + 0.35 * (pd.hx - pp.hx), pp.hy + 0.9 * pd.r, Math.max(zD2, X.headZ(pp, 440)), 1.05),
    people: [X.who('doc', pd, [[c11 - 1, 'sw285', oT]], { clipBelow: pt(EA, 'bedEdge')[1] }), { ...X.who('me', pp, [[c11 - 1, 'sw285', o7]], { clipBelow: pp.hy + pp.r * 0.95 }), front: true }], fore: [layer(EA, 'mid')] });
  // ---------- V7b "so she can breathe again." (er2_c): propped up in the bed, pointing at her chest, relieved ----------
  const o8 = PS('point', { seated: 1, furn: false, bed: 1, ex: 'worried' }), q8 = X.place(E2, 'head', 'hero', 'pose', o8, 0.25, 1), hd8 = pt(E2, 'head'), p8 = X.place(E2, [hd8[0] - 0.4 * q8.r, hd8[1] - 1.7 * q8.r, ppm(E2, 'head')], 'hero', 'sw285', o8, 0.25, 1), z8 = X.headZ(p8, 450); sit(E2, { p: p8, act: 'sw285', o: o8 });
  X.shot(E2, c12, c13, { label: '7b so she can breathe again (ER bed, propped up, pointing at her chest)', cam: push(c12, c13, p8.hx - 0.2 * p8.r, p8.hy + 1.2 * p8.r, z8 * 0.97, 1.05), people: [{ ...X.who('me', p8, [[c12 - 1, 'sw285', o8]]), yaw: 0.4 }], fore: [layer(E2, 'blanket'), layer(E2, 'rails')] });
  // ---------- V8 "Back home, her mom brings in the pizza from the back seat." (yard_w): mom holds the pizza box ----------
  const YW = 'yard_w', o9 = PS('holdUp', { prop: 'pizzabox285', ex: 'happy', at: 0.2 }), p9 = standOn(X, YW, 'lawn', 'mom', 'sw285', o9, -1), z9 = X.headZ(p9, 420);
  X.shot(YW, c13, c14, { label: '8 back home her mom brings in the pizza (yard, the box held up)', cam: push(c13, c14, p9.hx, p9.hy + 0.5 * p9.r, z9 * 0.95, 1.3), people: [X.who('mom', p9, [[c13 - 1, 'sw285', o9]])] });
  // ---------- V9a [board] "She had buckled it in." (the back seat: the pizza box with the seatbelt across it) ----------
  X.board(B.beltBoard, c14, c15, { label: '9a board: she had buckled the pizza in (back seat, belt across the box)', bg: '#7A3AA8', diagram: false, o: { click: w(9, 'buckled') - c14 + 0.45 }, cam: X.KC(c14, [[c14, 540, 960, 1.0], [c15, 540, 975, 1.05]], false) });
  // ---------- V9b THE PUNCHLINE "Not one slice moved." (kitchen_b): she stares at the perfect pizza, hands on her cheeks ----------
  const KB = 'kitchen_b', o10 = PS('shrug', { seated: 1, ex: 'shocked', at: 0.1, hold: 5 }), q10 = seated(KB, 'seatHip', 'hero', 'sw285', o10, 1), p10 = q10.p, z10 = X.headZ(p10, 430), pl = pt(KB, 'plate');
  // the open pizza box on the table BESIDE her (to her right, clear of her face), every slice in place; she is big and reacts (a shrug: palms up, mouth open)
  const bs = 2.7 * p10.r, bx = p10.hx + 2.25 * p10.r, by = pl[1] - 0.2 * p10.r;
  const pizza = (g, a, b, t) => B.pizzaCard(g, bx, by, bs, t - c15);
  X.shot(KB, c15, END, { label: '9b PUNCHLINE: not one slice moved (hero big, the open box of untouched pizza on the table beside her)', cam: push(c15, END, p10.hx + 1.05 * p10.r, p10.hy + 1.2 * p10.r, z10, 1.03), people: [X.who('me', p10, [[c15 - 1, 'sw285', q10.o]])], fore: [layer(KB, 'mid'), pizza] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['seatbelt', 'died', 'pizza', 'minutes', 'truck', 'red', 'slam', 'stops', 'flying', 'chest', 'dashboard', 'er', 'cracked', 'ribs', 'hole', 'lung', 'tube', 'breathe', 'buckled', 'slice'], yAt: () => 1480 });
  X.sf(w(4, 'slam') + 0.02, 'thump', -8); X.sf(w(5, 'dashboard') - 0.15, 'pop', -9); X.sf(w(6, 'cracked') + 0.02, 'pop', -12); X.sf(w(9, 'buckled') + 0.4, 'ding', -12); X.sf(w(9, 'moved') - 0.02, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c15 }, beds: [[0, c1, 'room'], [c9, c13, 'ward']] });
}
