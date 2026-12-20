// kit/wide/v3l275.js (W6a 12-20, K2 REBUILD): s275 "What If You Carried All the Groceries at Once". Old spec: v3l275.js.pre-k2. Models: v3l273.js (K2), v3l274.js.
// K2 rules: poses only (extra bags / sling / lump are overlays drawn at the kit's hand + shoulder joints), clean cuts, no same pose back to back.
// Shots (pose): 1 yard_c carryBag walk | 2 er2_a clutchChest (propped) | 3 car_d drive (mom) | 4 car_ps clutchStomach (bags pile) | 5 board trips | 6 street_a carryBag (bags pop on) | 7 board case |
//   8 yard_b carryBag -> winceHand (the jerk) | 9 board snap | 10 living_b stand (lump) | 11 board lump | 12 clinic_c sitChair + docTool | 13 board torn | 14 er2_w docTool (needle) | 15 board sew |
//   16 living_a clutchStomach (sling) | 17 kitchen2_i gag: mom holdUp(egg carton) + hero stand deadpan.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carDriver, carRider, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { addProp } from '../lib/acts.js';
import * as B from '../lib/boards275.js';
const ANG = ['yard_c', 'er2_a', 'car_d', 'car_ps', 'street_a', 'yard_b', 'living_b', 'clinic_c', 'er2_w', 'living_a', 'kitchen2_i'];
const X = await S0('s275-carried-every-bag', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = REAL_CAST.guyB, SK = HE.skin, HC = HE.hairCol, TOP = '#E8503A';
CAST.hero = { ...HE, kind: 'tee', top: TOP, pants: '#2A3A6A' };
CAST.mom = { ...REAL_CAST.girlD, skin: SK, hairCol: HC, hair: 'bob', kind: 'sweater', top: '#2EA8A0', pants: '#3A3F5A', s: 1.0 };
CAST.doc = { ...REAL_CAST.docA };
CAST.surg = { ...REAL_CAST.docB, kind: 'scrubs', top: '#3A7FD8', pants: '#2F68B8' };
// props: an OPEN egg carton (held at the bottom edge, 12 eggs) and a needle holder
addProp('eggs275', 10, 'w', { rot: -PI / 2, use: [-4.5, 0], band: 3, draw(g) {
  g.rotate(-PI / 2); g.beginPath(); g.roundRect(-4.5, -8, 9, 16, 1.2); g.fillStyle = '#D8C8A8'; g.fill(); g.lineWidth = 0.5; g.strokeStyle = '#2A2A30'; g.stroke();
  for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) { g.beginPath(); g.ellipse(-2.2 + r * 4.4, -6.6 + c * 2.64, 1.7, 1.2, 0, 0, 7); g.fillStyle = '#FFF8EA'; g.fill(); g.lineWidth = 0.3; g.stroke(); } } });
addProp('needle275', 7, 'h', { rot: -PI / 2, use: [-2.5, 0], band: 1.5, draw(g) {
  g.rotate(-PI / 2); g.lineCap = 'round'; g.strokeStyle = '#2A2A30'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-3.4, 0); g.lineTo(3.4, 0); g.stroke(); g.strokeStyle = '#C9D2DC'; g.lineWidth = 1; g.stroke();
  g.strokeStyle = '#2A2A30'; g.lineWidth = 0.5; g.beginPath(); g.arc(3.4, -1.4, 1.4, 1.2, 4.2); g.stroke(); g.strokeStyle = '#3FB84A'; g.beginPath(); g.moveTo(3.2, 0); g.quadraticCurveTo(5, 2, 4, 4); g.stroke(); } });
ACTIONS.sw275 = (t, o = {}) => { const { amp = 1, ...r } = o, P = ACTIONS.pose(t, r); P.head += amp * 0.06 * sin(t * 3.1); P.lean += amp * 0.02 * sin(t * 2.3 + 1); return P; };
ACTIONS.stare275 = (t, o = {}) => { const P = ACTIONS.pose(t, { pose: 'stand' }), k = ss((t - (o.at ?? 1)) / 0.3); P.head += 0.2 - 0.08 * k; P.ex = k > 0.4 ? 'shocked' : 'worried'; P.mouth = 0.05 + 0.4 * k; return P; };
ACTIONS.dead275 = (t, o = {}) => { const k = ss((t - (o.at ?? 1)) / 0.15), P = ACTIONS.pose(t, { pose: 'stand' }); P.head += 0.03 * sin(t * 1.4) + 0.05 * sin(t * 30) * k * (1 - ss((t - (o.at ?? 1) - 0.4) / 0.2)); P.ex = 'flat'; P.mouth = 0.02; return P; };
// the jerk: carries the bag, then at o.jerk the hurt arm shoots up (winceHand)
ACTIONS.jerk275 = (t, o = {}) => ACTIONS.pose(t, t < (o.jerk ?? 0.6) ? { pose: 'carryBag', ex: t > (o.slip ?? 0) ? 'scared' : 'determined' } : { pose: 'winceHand', ex: 'pain', at: o.jerk ?? 0.6 });
export default function spec() {
  const { w } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const propped = (ang, who, act, o, f = 1, dy = 1.05) => { const p0 = X.place(ang, 'head', who, act, o, 0.25, f), hd = pt(ang, 'head'); return X.place(ang, [hd[0] - 0.4 * p0.r * f, hd[1] - dy * p0.r, ppm(ang, 'head')], who, act, o, 0.25, f); };
  const PS = (pose, o = {}) => ({ pose, ...o });
  const HJ = (p, act, o, t0, nm) => (t) => { const J = X.jointAt(p, act, t - t0, o, nm), d = (ACTIONS[act](t - t0, o).dx || 0) * p.f * p.sc; return [J[0] + d, J[1]]; };
  // grocery bags hanging off a hand point H (screen px), n bags with stagger; k = how many are on
  const bags = (g, H, r, n, t, cols, off = 0, s = 1.8) => { const L = [[0, 0.1], [-0.28, -0.05], [0.28, -0.04], [-0.1, -0.3], [0.12, -0.32]]; for (let i = 0; i < n; i++) B.groceryBag(g, H[0] + L[i][0] * r, H[1] + L[i][1] * r, s * r / 100, cols[(i + off) % cols.length], (i + off) % 4, 0.07 * sin(t * 5 + i * 1.7)); };
  const c1 = w(1, 'needed') - 0.05, c2 = w(2, 'after') - 0.05, c3 = w(2, 'car') - 0.05, c4 = w(3, 'he') - 0.05, c5 = w(3, 'hooks') - 0.05, c6 = w(4, 'at') - 0.05, c7 = w(4, 'slips') - 0.05;
  const c8 = w(5, 'something') - 0.05, c9 = w(5, 'rubber') - 0.05, c10 = w(6, 'lump') - 0.05, c11 = w(7, 'the') - 0.05, c12 = w(7, 'tore') - 0.05, c13 = w(8, 'a') - 0.05, c14 = w(8, 'sews') - 0.05;
  const c15 = w(9, 'back') - 0.05, tGag = w(9, 'shows') - 0.05, tNot = w(9, 'not');
  // ---- V1 FRAME 0 (yard_c): he walks across the lawn with every bag hooked on both hands ----
  const YC = 'yard_c', W1 = PS('carryBag', { ex: 'worried' }), p1 = standOn(X, YC, 'bed', 'hero', 'sw275', W1, 1), z1 = X.headZ(p1, 450), T1 = -0.4, hF1 = HJ(p1, 'sw275', W1, T1, 'CF'), hB1 = HJ(p1, 'sw275', W1, T1, 'CB'), hd1 = HJ(p1, 'sw275', W1, T1, 'Hd');
  X.shot(YC, 0, c1, { label: '1 he carries every bag at once (frame 0)', cam: X.KC(0, [[0, hd1(0)[0] + 0.3 * p1.r, p1.hy + 1.5 * p1.r, z1 * 0.97], [c1, hd1(c1)[0] + 0.3 * p1.r, p1.hy + 1.45 * p1.r, z1 * 1.03, (u) => u]]),
    people: [{ ...X.who('me', p1, [[T1, 'sw275', { ...W1, amp: 2.2 }]]), yaw: 0.35 }], fore: [layer(YC, 'bed'), (g, tl, v, t) => { bags(g, hF1(t), p1.r, 4, t, B.BAGC, 0); bags(g, hB1(t), p1.r, 3, t, B.BAGC, 4); }] });
  // ---- V2 "needed surgery. Here's why." (er2_a flash-forward): propped up in the ER bed, hands on his chest, in pain ----
  const EA = 'er2_a', o2 = PS('clutchChest', { seated: 1, furn: false, bed: 1, ex: 'pain' }), p2 = propped(EA, 'hero', 'pose', o2, 1, 1.7), z2 = X.headZ(p2, 420); sit(EA, { p: p2, act: 'pose', o: o2 });
  X.shot(EA, c1, c2, { label: '2 needed surgery (ER bed, in pain)', cam: X.KC(c1, [[c1, p2.hx + 0.1 * p2.r, p2.hy + 1.4 * p2.r, z2 * 0.96], [c2, p2.hx + 0.2 * p2.r, p2.hy + 1.35 * p2.r, z2 * 1.05]]),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw275', { ...o2, amp: 2.5 }], [c1 + 0.7, 'sw275', { ...o2, amp: 2.5, ex: 'sad' }], [c1 + 1.3, 'sw275', { ...o2, amp: 2.5, ex: 'pain' }], [c1 + 1.9, 'sw275', { ...o2, amp: 2.5, ex: 'asleep' }]], { clipBelow: p2.hy + 3.3 * p2.r }), yaw: 0.5 }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---- V3 "After a big shopping trip, the" (car_d): mom drives home, happy ----
  const CD = 'car_d', qD = sit(CD, carDriver(X, CD, 'mom', -1, { steer: 0.2, ex: 'happy' })), pD = qD.p, zD = X.headZ(pD, 410);
  X.shot(CD, c2, c3, { label: '3 after a big shopping trip: mom drives', cam: X.KC(c2, [[c2, pD.hx, pD.hy + 0.25 * pD.r, zD * 0.97], [c3, pD.hx, pD.hy + 0.2 * pD.r, zD * 1.05]]), people: [X.who('mom', pD, [[c2 - 1, 'sw275', { ...qD.o, amp: 2 }], [c2 + 0.7, 'sw275', { ...qD.o, amp: 2, ex: 'worried' }]])], fore: [layer(CD, 'dash')] });
  // ---- V4 "car is packed with groceries." (car_ps): he sits buried under a pile of bags on his lap, the egg carton on top ----
  const CS = 'car_ps', o4 = PS('clutchStomach', { seated: 1, furn: false, rock: 0, ex: 'worried' }), q4 = sit(CS, carRider(X, CS, 'hero', -1, 'pose', o4)), p4 = q4.p, z4 = X.headZ(p4, 420);
  const pile = () => { const Hp = X.jointAt(p4, 'pose', 0, o4, 'H'), r = p4.r; return [Hp[0] + p4.f * 0.75 * r, Hp[1] + 0.1 * r]; };
  X.shot(CS, c3, c4, { label: '4 the car is packed: buried under bags, eggs on top', cam: X.KC(c3, [[c3, p4.hx + 0.8 * p4.r * p4.f, p4.hy + 1.4 * p4.r, z4 * 0.97], [c4, p4.hx + 0.8 * p4.r * p4.f, p4.hy + 1.35 * p4.r, z4 * 1.05]]),
    people: [X.who('me', p4, [[c3 - 1, 'sw275', { ...q4.o, amp: 2 }], [c3 + 0.9, 'sw275', { ...q4.o, amp: 2, ex: 'scared' }]])], fore: [(g, tl, v, t) => { const [x, y] = pile(), r = p4.r, s = 2.4 * r / 100;
      B.groceryBag(g, x + 0.65 * r * p4.f, y - 2.4 * r, s, B.BAGC[1], 1, 0.02 * sin(t * 3)); B.groceryBag(g, x - 0.45 * r * p4.f, y - 2.55 * r, s, B.BAGC[3], 0, -0.02 * sin(t * 3 + 1)); B.groceryBag(g, x + 0.1 * r * p4.f, y - 2.1 * r, s, B.BAGC[0], 2, 0);
      B.eggCarton(g, x + 0.1 * r * p4.f, y - 2.05 * r + 0.03 * r * sin(t * 6), 1.9 * r, 0, 0, t); }] });
  X.key(c3, c4, 'eggs', () => { const [x, y] = pile(), r = p4.r; return [x + 0.1 * r * p4.f - 0.95 * r, y - 2.7 * r, x + 0.1 * r * p4.f + 0.95 * r, y - 2.05 * r]; });
  // ---- V5 [board] "He won't make two trips, so" ----
  X.board(B.tripsBoard, c4, c5, { label: '5 board: no second trip', bg: '#3FB84A', diagram: false, o: { x: w(3, 'two') - c4 + 0.15 }, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 930, 1.06]], false) });
  // ---- V6 "he hooks every bag on his arms." (street_a): bag after bag lands on his hands, on 'hooks', 'every', 'bag', 'arms' ----
  const SA = 'street_a', BE = [w(3, 'hooks'), w(3, 'every'), w(3, 'bag'), w(3, 'arms')].map((x) => x - c5), o6 = PS('carryBag', { ex: 'determined' }), p6 = standOn(X, SA, 'hood', 'hero', 'sw275', o6, 1), z6 = X.headZ(p6, 430), hF6 = HJ(p6, 'sw275', o6, c5, 'CF'), hB6 = HJ(p6, 'sw275', o6, c5, 'CB');
  X.shot(SA, c5, c6, { label: '6 he hooks every bag on his hands (street, by the car)', cam: X.KC(c5, [[c5, p6.hx + 0.4 * p6.r, p6.hy + 1.3 * p6.r, z6 * 0.97], [c6, p6.hx + 0.4 * p6.r, p6.hy + 1.25 * p6.r, z6 * 1.05]]),
    people: [{ ...X.who('me', p6, [[c5 - 1, 'sw275', o6]]), yaw: 0.3 }], fore: [(g, tl, v, t) => { const T = t - c5, r = p6.r, s = 1.8 * r / 100, L = [[hB6, 0.0, 0.1, 0], [hF6, -0.28, -0.05, 1], [hB6, 0.28, -0.04, 2], [hF6, -0.1, -0.3, 3]];
      L.forEach(([hh, dx, dy, bi], i) => { if (T < BE[bi]) return; const u = ss((T - BE[bi]) / 0.2), H = hh(t); B.groceryBag(g, H[0] + dx * r, H[1] + dy * r - 0.6 * r * (1 - u), s, B.BAGC[(i * 3 + 1) % 8], i % 4, 0.08 * sin(t * 6 + i)); }); }, layer(SA, 'car')] });
  // ---- V7 [board] "At the back door, the case of water" ----
  X.board(B.caseBoard, c6, c7, { label: '7 board: the water case teeters at the back door', bg: '#4F74D8', diagram: false, o: { skin: SK, sleeve: TOP }, cam: X.KC(c6, [[c6, 540, 960, 1.0], [c7, 540, 930, 1.06]], false) });
  // ---- V8 "slips, and he jerks his arm up." (yard_b): the case slides off and drops; the hurt arm shoots up (winceHand), the bags fall ----
  const YB = 'yard_b', o8 = { slip: w(4, 'slips') - c7 + 0.05, jerk: w(4, 'jerks') - c7 + 0.05 }, p8 = X.place(YB, [0.74, 0.9, 2.6], 'hero', 'jerk275', o8, 0.25, 1), z8 = X.headZ(p8, 420), r8 = p8.r, hF8 = HJ(p8, 'jerk275', o8, c7, 'CF'), hB8 = HJ(p8, 'jerk275', o8, c7, 'CB');
  X.shot(YB, c7, c8, { label: '8 the case slips, he jerks his arm up (back door)', cam: X.KC(c7, [[c7, p8.hx + 0.7 * r8, p8.hy + 1.8 * r8, z8 * 0.97], [c8, p8.hx + 0.7 * r8, p8.hy + 1.75 * r8, z8 * 1.05]]),
    people: [X.who('me', p8, [[c7 - 1, 'jerk275', o8]], { clipBelow: p8.hy + 3.4 * r8 })], fore: [(g, tl, v, t) => { const T = t - c7, s = 1.8 * r8 / 100, u = max(0, T - o8.jerk), hf = hF8(c7 + min(T, o8.jerk)), hb = hB8(t);
      [[hb, 0, 0.1], [hb, -0.28, -0.05], [hb, 0.28, -0.04]].forEach(([H, dx, dy], i) => B.groceryBag(g, H[0] + dx * r8, H[1] + dy * r8, s, B.BAGC[4 + i], i + 1, 0.08 * sin(t * 6 + i)));
      [[0, 0.1], [-0.28, -0.05], [0.28, -0.04]].forEach(([dx, dy], i) => B.groceryBag(g, hf[0] + dx * r8 + 0.6 * r8 * u, hf[1] + dy * r8 + 10 * r8 * u * u, s, B.BAGC[i], i, 0.08 * sin(t * 6 + i) + 1.5 * u));
      const uc = max(0, T - o8.slip), x0 = (hf[0] + hb[0]) / 2, y0 = (hf[1] + hb[1]) / 2 - 0.55 * r8; B.waterCase(g, x0 + 1.3 * r8 * uc, y0 + 9 * r8 * uc * uc, 2.0 * r8, 0.9 * uc); }, layer(YB, 'grill')] });
  X.key(c7, w(4, 'slips') + 0.3, 'case', (t) => { const T = (t ?? c7) - c7, hf = hF8(c7), hb = hB8(c7), uc = max(0, T - o8.slip), x = (hf[0] + hb[0]) / 2 + 1.3 * r8 * uc, y = (hf[1] + hb[1]) / 2 - 0.55 * r8 + 9 * r8 * uc * uc; return [x - r8, y - 0.6 * r8, x + r8, y + 0.6 * r8]; });
  X.shake(w(4, 'jerks') + 0.05, 14, 0.3);
  // ---- V9 [board] "Something in his elbow snaps" ----
  X.board(B.elbowBoard, c8, c9, { label: '9 board: the elbow tendon snaps', bg: '#7A2A8A', o: { mode: 'snap', at: w(5, 'snaps') - c8 }, cam: X.KC(c8, [[c8, 540, 960, 1.0], [c9, 540, 990, 1.06]], false) });
  // ---- V10 "like a rubber band. His bicep rolls up into a" (living_b): he stares at his upper arm; the lump rises on 'rolls' ----
  const LB = 'living_b', o10 = { at: w(6, 'rolls') - c9 }, p10 = standOn(X, LB, 'behind', 'hero', 'stare275', o10, 1), z10 = X.headZ(p10, 440);
  X.shot(LB, c9, c10, { label: '10 his bicep rolls up into a lump (living room)', cam: X.KC(c9, [[c9, p10.hx + 0.3 * p10.r, p10.hy + 1.1 * p10.r, z10 * 0.97], [c10, p10.hx + 0.3 * p10.r, p10.hy + 1.0 * p10.r, z10 * 1.05]]),
    people: [{ ...X.who('me', p10, [[c9 - 1, 'stare275', o10]]), yaw: 0.45 }], fore: [layer(LB, 'couch')] });
  X.tops(c9, c10, [(g, a, b, t) => { const S = X.jointAt(p10, 'stare275', t - c9, o10, 'S'), E = X.jointAt(p10, 'stare275', t - c9, o10, 'EF'), k = ss((t - c9 - o10.at) / 0.35); B.lump(g, lerp(S[0], E[0], 0.38) + 0.1 * p10.r, lerp(S[1], E[1], 0.38), 1.3 * p10.r, k * (1 + 0.06 * sin(t * 14)), SK); }]);
  // ---- V11 [board] "lump near his shoulder." ----
  X.board(B.lumpBoard, c10, c11, { label: '11 board: the lump near his shoulder', bg: '#7A4AC8', diagram: false, o: { skin: SK, sleeve: TOP, at: 0.05 }, cam: X.KC(c10, [[c10, 540, 960, 1.0], [c11, 540, 930, 1.06]], false) });
  // ---- V12 "The doctor says the tendon" (clinic_c two-shot): he sits worried on the exam table; the doctor holds up a stethoscope ----
  const KC_ = 'clinic_c', o12a = PS('sitChair', { furn: false, ex: 'worried' }), o12d = PS('docTool', { prop: 'stetho' }), q12 = seated(KC_, 'patHip', 'hero', 'sw275', o12a, 1), q12d = seated(KC_, 'docHip', 'doc', 'sw275', o12d, -1), pP = q12.p, pDc = q12d.p;
  const z12 = X.headZ(pP, 300), cx12 = (pP.hx - pP.r + pDc.hx + pDc.r) / 2, cy12 = (pP.hy + pDc.hy) / 2 + 1.0 * pP.r;
  X.shot(KC_, c11, c12, { label: '12 the doctor explains (stethoscope)', cam: X.KC(c11, [[c11, cx12, cy12, z12 * 0.97], [c12, cx12, cy12, z12 * 1.04]]),
    people: [{ ...X.who('me', pP, [[c11 - 1, 'sw275', q12.o]]), yaw: 0.5 }, { ...X.who('doc', pDc, [[c11 - 1, 'sw275', q12d.o]]), yaw: 0.5 }] });
  // ---- V13 [board] "tore right off the bone." ----
  X.board(B.elbowBoard, c12, c13, { label: '13 board: the tendon tore off the bone', bg: '#7A2A8A', o: { mode: 'torn' }, cam: X.KC(c12, [[c12, 540, 990, 1.0], [c13, 540, 950, 1.07]], false) });
  X.tops(c12, c13, [(g, a, b, t) => { const k = ss((t - c12 - 0.45) / 0.08) * (1 - ss((t - c12 - 0.8) / 0.3)); if (k > 0) glow(g, 580, 1210, 340, 'rgba(255,90,70,0.95)', 0.8 * k); }]);
  // ---- V14 "A few days later, a surgeon" (er2_w): the surgeon holds up the needle holder, ready ----
  const EW = 'er2_w', oS = PS('docTool', { prop: 'needle275' }), pS = X.place(EW, 'nurse', 'surg', 'pose', oS, 0.25, -1), zS = X.headZ(pS, 380);
  X.shot(EW, c13, c14, { label: '14 a few days later: the surgeon', cam: X.KC(c13, [[c13, pS.hx - 0.4 * pS.r, pS.hy + 1.0 * pS.r, zS * 0.96], [c14, pS.hx - 0.4 * pS.r, pS.hy + 0.95 * pS.r, zS * 1.04]]),
    people: [X.who('surg', pS, [[c13 - 1, 'sw275', { ...oS, amp: 0.6 }]], { clipBelow: pS.hy + 3.45 * pS.r })], fore: [layer(EW, 'mid')] });
  // ---- V15 [board] "sews it back on." ----
  X.board(B.elbowBoard, c14, c15, { label: '15 board: the surgeon sews it back on', bg: '#7A2A8A', o: { mode: 'sew' }, cam: X.KC(c14, [[c14, 540, 960, 1.0], [c15, 540, 930, 1.06]], false) });
  // ---- V16 "Back home in a sling, his mom" (living_a): on the couch, the arm in a blue sling across his belly, glum ----
  const K2 = 'living_a', o16 = PS('clutchStomach', { seated: 1, furn: false, rock: 0, ex: 'sad' }), q16 = seated(K2, 'couchHip', 'hero', 'pose', o16, 1), p16 = q16.p, z16 = X.headZ(p16, 430);
  const sling = (p, act, o, t0) => (g, a, b, t) => { const S = X.jointAt(p, act, t - t0, o, 'S'), Hh = X.jointAt(p, act, t - t0, o, 'CF'); B.sling(g, [S[0] - 3, S[1] - 2], [Hh[0] - 0.55 * p.f * p.r, Hh[1] + 0.4 * p.r], Hh, p.r); };
  X.shot(K2, c15, tGag, { label: '16 back home in a sling', cam: X.KC(c15, [[c15, p16.hx + 0.3 * p16.r, p16.hy + 0.9 * p16.r, z16 * 0.97], [tGag, p16.hx + 0.3 * p16.r, p16.hy + 0.8 * p16.r, z16 * 1.05]]),
    people: [{ ...X.who('me', p16, [[c15 - 1, 'sw275', { ...q16.o, amp: 0.5 }]]), yaw: 0.3 }], fore: [layer(K2, 'table')] });
  X.tops(c15, tGag, [sling(p16, 'sw275', { ...q16.o, amp: 0.5 }, c15)]);
  // ---- V17 THE GAG, HARD CUT "shows him the eggs. Not one cracked." (kitchen2_i two-shot): mom holds the open carton up, beaming; he stares deadpan in his sling ----
  const KI = 'kitchen2_i', clipK = pt(KI, 'islandBack')[1] - 4, ppK = ppm(KI, 'islandHead'), hK0 = X.place(KI, 'islandHead', 'hero', 'dead275', {}, 0.25, -1);
  const o17 = { at: tNot - tGag }, hK = X.place(KI, [hK0.hx, clipK - 3.1 * hK0.r, ppK], 'hero', 'dead275', o17, 0.25, -1), oM = PS('holdUp', { prop: 'eggs275', ex: 'happy' });
  const m0 = X.place(KI, 'islandHead', 'mom', 'sw275', oM, 0.25, 1), mm = X.place(KI, [hK.hx - 2.5 * hK.r, clipK - 3.0 * m0.r, ppK], 'mom', 'sw275', oM, 0.25, 1);
  const L17 = mm.hx - 1.35 * mm.r, R17 = hK.hx + 1.55 * hK.r, z17 = min(X.headZ(hK, 420), 1000 / (R17 - L17)), cx17 = (L17 + R17) / 2, cy17 = (hK.hy + mm.hy) / 2 + 0.8 * hK.r;
  X.shot(KI, tGag, END, { label: '17 gag: mom shows him the eggs, not one cracked', cam: X.KC(tGag, [[tGag, cx17, cy17, z17 * 0.98], [END, cx17, cy17 - 6, z17 * 1.04]]),
    people: [{ ...X.who('mom', mm, [[tGag - 1, 'sw275', { ...oM, amp: 0.6 }]], { clipBelow: clipK }), hideBelow: 'B', yaw: 0.8 }, { ...X.who('me', hK, [[tGag - 1, 'dead275', o17]], { clipBelow: clipK }), hideBelow: 'FB', yaw: 0.45 }],
    fore: [layer(KI, 'island'), (g, tl, v, t) => { const k = ss((t - tNot + 0.05) / 0.25) * (1 - ss((t - tNot - 0.9) / 0.4)); if (k > 0) { const h = X.jointAt(mm, 'sw275', t - tGag + 1, oM, 'CF'); glow(g, h[0], h[1] - 0.5 * mm.r, 1.3 * mm.r, 'rgba(255,240,170,0.95)', 0.6 * k); } }] });
  X.tops(tGag, END, [(g, a, b, t) => { const S = X.jointAt(hK, 'dead275', t - tGag, o17, 'S'); B.sling(g, [S[0] - 3, S[1] - 2], [S[0] + 0.4 * hK.f * hK.r, clipK + 0.2 * hK.r], [S[0] + 0.9 * hK.f * hK.r, clipK + 0.35 * hK.r], hK.r); }]);
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['carried', 'every', 'bag', 'surgery', 'shopping', 'groceries', 'two', 'trips', 'hooks', 'arms', 'back', 'door', 'water', 'slips', 'jerks', 'elbow', 'snaps', 'rubber', 'band', 'bicep', 'lump', 'shoulder', 'doctor', 'tendon', 'tore', 'bone', 'surgeon', 'sews', 'sling', 'mom', 'eggs', 'cracked'], yAt: () => 1480 });
  X.sf(w(3, 'two') + 0.2, 'pop', -13); X.sf(w(4, 'jerks') + 0.05, 'thump', -8); X.sf(w(5, 'snaps') + 0.02, 'crack', -9); X.sf(w(6, 'rolls') + 0.1, 'boing', -14); X.sf(tGag, 'lowhit', -9); X.sf(tNot + 0.02, 'ding', -14);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[c1, c2, 'ward'], [c13, c14, 'ward']] });
}
