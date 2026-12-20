// kit/wide/v3l276.js (W6b 12-20, K2 REBUILD, Sonnet): s276 "What If You Chewed on Your Pen Cap".
// K2 rules: every person is posed ONLY by the pose kit (wrappers change only the face/head), clean cuts (no whips, pans, orbits), no same pose back to back.
// Shot list: 1 class_a eat(pen) | 2 er2_c lieBed (flash) | 3 class_b holdUp(pen) | 4 class_a classmate handsFace | 5 board alarm | 6 board windpipe | 7 street_b two classmates talk/stand |
//   8 street_c clutchChest | 9 car_s mom drive | 10 car_p sitChair (whistle) | 11 er2_w doctor holdUp(xray) | 12 board xray | 13 er_adult_b lieBed + doctor talk | 14 board scope |
//   15 kitchen_b holdUp(cap) | 16 board hole -> air | 17 kitchen_e shrug (the punchline, hero big).
// Gaps vs the script table (no K2 pose): no pat on the back (L4), no hands-to-throat (L1 uses eat, L8 clutchChest), no "peering through the hole" (L9 = the air board + a big shrug).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carDriver, carRider, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { addProp } from '../lib/acts.js';
import * as B from '../lib/boards276.js';
const ANG = ['class_a', 'er2_c', 'class_b', 'street_b', 'street_c', 'car_s', 'car_p', 'er2_w', 'er_adult_b', 'kitchen_b', 'kitchen_e'];
const X = await S0('s276-chewed-pen-cap', ANG);
const { sin, cos, max, min, PI, abs, hypot } = Math;
const HE = REAL_CAST.guyA;
CAST.hero = { ...HE, beard: null, kind: 'tee', top: '#E8683A', pants: '#2A3E7A' };
CAST.mom = { ...REAL_CAST.girlD, skin: HE.skin, hairCol: HE.hairCol, brow: HE.hairCol, hair: 'long', kind: 'sweater', top: '#2E9E8A', pants: '#3A3F5A', s: 1.02 };
CAST.mate = { ...REAL_CAST.girlC, kind: 'hoodie', top: '#3AA0E8', pants: '#2A2E3A' };
CAST.pal = { ...REAL_CAST.guyE, beard: undefined, kind: 'tee', top: '#F2B233', pants: '#24262E' };
CAST.doc = { ...REAL_CAST.docB };
// ---- props (plate-free hand props, real size): the pen (cap end to the mouth), a big pen cap, an X-ray film ----
addProp('pen276', 5.6, 'h', { rot: -PI / 2, use: [0, -13], band: 1.8, draw(g) {
  g.lineJoin = 'round'; g.lineCap = 'round'; g.fillStyle = '#F4F6FA'; g.beginPath(); g.roundRect(-1.1, -6, 2.2, 10.5, 0.6); g.fill(); g.lineWidth = 0.55; g.strokeStyle = INK; g.stroke();
  g.fillStyle = B.CAPBLUE; g.beginPath(); g.roundRect(-1.5, -13, 3, 8, 1.1); g.fill(); g.stroke(); g.fillStyle = '#C9D2E0'; g.fillRect(1.1, -12, 0.9, 5.5);
  g.fillStyle = INK; g.beginPath(); g.moveTo(-0.7, 4.5); g.lineTo(0.7, 4.5); g.lineTo(0, 6.3); g.closePath(); g.fill(); } });
addProp('cap276', 3.0, 'h', { rot: -PI / 2, use: [0, 0], band: 2.5, draw(g) {
  g.lineJoin = 'round'; g.fillStyle = B.CAPBLUE; g.beginPath(); g.moveTo(-2, 9); g.lineTo(-2, -7); g.quadraticCurveTo(-2, -9, 0, -9); g.quadraticCurveTo(2, -9, 2, -7); g.lineTo(2, 9); g.closePath(); g.fill(); g.lineWidth = 0.5; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#C9D2E0'; g.fillRect(1.4, -5, 0.9, 10); g.fillStyle = INK; g.beginPath(); g.ellipse(0, -8.1, 0.5, 0.3, 0, 0, 7); g.fill(); } });
addProp('xray276', 17, 'h', { rot: -PI / 2, use: [0, 0], band: 5, draw(g) {
  g.fillStyle = '#0E1A2A'; g.beginPath(); g.roundRect(-6.5, -8.5, 13, 17, 0.8); g.fill(); g.lineWidth = 0.55; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(214,236,255,0.85)'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(0, -7); g.lineTo(0, 7); g.stroke(); g.lineWidth = 0.7;
  for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 0.6, -5 + i * 2.3); g.quadraticCurveTo(s * 4, -5.3 + i * 2.3, s * 4.8, -3.2 + i * 2.3); g.stroke(); } } });
// live276 {p, nod, hz}: a kit pose + a small living head nod (only the head moves, never over the arms)
ACTIONS.live276 = (t, o = {}) => { const P = ACTIONS.pose(t, { ...o, pose: o.p }); P.head += (o.nod ?? 0.04) * sin(t * (o.hz ?? 2.3)); if (o.ex) P.ex = o.ex; return P; };
export default function spec() {
  const { w } = X, END = X.dur, SE = {};
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const push = (t0, t1, x, y, z, k = 1.05) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const L = (p, o) => ({ ...X.who('me', p, [[-1, 'live276', o]]) });
  // ---- word times (the cloud take, every cut sits on a word) ----
  const c1 = w(1, 'and') - 0.05, c2 = w(1, "here's") - 0.05, c3 = w(2, 'in') - 0.05, c4 = w(2, 'fire') - 0.05, c5 = w(3, 'gasps') - 0.05, c6 = w(4, 'outside') - 0.05, c7 = w(4, 'he') - 0.05;
  const c8 = w(5, 'in') - 0.05, c9 = w(5, 'every') - 0.05, c10 = w(6, 'at') - 0.05, c11 = w(6, 'shows') - 0.05, c12 = w(7, 'so') - 0.05, c13 = w(7, 'camera') - 0.05, c14 = w(8, 'back') - 0.05;
  const c15 = w(8, 'hole') - 0.05, c16 = w(9, "it's") - 0.05, tGag = w(9, 'for') - 0.05;
  // ---------- V1 FRAME 0 "This guy chewed on his pen" (class_a): the pen cap in his teeth ----------
  const CL = 'class_a', o1 = { p: 'eat', prop: 'pen276', bites: 3, at: 0.2, seated: 1, furn: false, ex: 'focus' }, q1 = seated(CL, 'hip', 'hero', 'live276', o1, 1), p1 = q1.p, z1 = X.headZ(p1, 430);
  X.shot(CL, 0, c1, { label: '1 he chews on his pen (frame 0, the cap in his teeth)', cam: push(0, c1, p1.hx, p1.hy + 1.5 * p1.r, z1 * 0.98, 1.05),
    people: [{ ...X.who('me', p1, [[-1, 'live276', o1]], { clipBelow: 2112 }), hideBelow: 'FB' }], fore: [layer(CL, 'mid')] });
  // ---------- V2 "almost died." (er2_c flash-forward): in the ER bed, gasping ----------
  const E2 = 'er2_c', o2 = { p: 'lieBed', ex: 'pain' }, p2 = X.place(E2, 'head', 'hero', 'pose', { pose: 'lieBed', ex: 'pain' }, 0.25, 1), z2 = X.headZ(p2, 420);
  X.shot(E2, c1, c2, { label: '2 almost died (flash-forward, in the ER bed)', cam: push(c1, c2, p2.hx + 0.5 * p2.r, p2.hy + 0.5 * p2.r, z2 * 0.98, 1.05),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'live276', o2]], { clipBelow: p2.hy + 0.95 * p2.r }), front: true }], fore: [layer(E2, 'blanket'), layer(E2, 'rails')] });
  // ---------- V3 "Here's what happened." (class_b, from the other side): he holds the pen up, curious ----------
  const CB = 'class_b', o3 = { p: 'holdUp', prop: 'pen276', at: 0.1, seated: 1, furn: false, ex: 'curious' }, q3 = seated(CB, 'hip', 'hero', 'live276', o3, -1), p3 = q3.p, z3 = X.headZ(p3, 430);
  X.shot(CB, c2, c3, { label: "3 here's what happened (class_b, he holds the pen up)", cam: push(c2, c3, p3.hx - 0.3 * p3.r, p3.hy + 1.5 * p3.r, z3 * 0.98, 1.05),
    people: [{ ...X.who('me', p3, [[-1, 'live276', o3]], { clipBelow: 2112 }), hideBelow: 'FB' }], fore: [layer(CB, 'mid')] });
  // ---------- V4 "In the middle of a test," (class_a, the classmate beside him): she looks up, hands on her cheeks ----------
  const o4 = { p: 'handsFace', at: 0.1, seated: 1, furn: false, ex: 'shocked' }, p4 = X.place(CL, 'headL', 'mate', 'live276', o4, 0.25, 1), q4 = sit(CL, { p: p4, act: 'live276', o: o4 }), z4 = X.headZ(p4, 400);
  X.shot(CL, c3, c4, { label: '4 in the middle of a test (a classmate looks up)', cam: push(c3, c4, p4.hx + 0.2 * p4.r, p4.hy + 1.3 * p4.r, z4 * 0.98, 1.05),
    people: [{ ...X.who('mate', p4, [[c3 - 1, 'live276', o4]], { clipBelow: 2112 }), hideBelow: 'FB' }], fore: [layer(CL, 'mid')] });
  // ---------- V5 [board] "the fire alarm blares." ----------
  X.board(B.alarmBoard, c4, c5, { label: '5 board: the fire alarm blares', bg: '#D81E2A', diagram: false, o: { ring: w(2, 'blares') - c4 - 0.1 }, cam: X.KC(c4, [[c4, 540, 940, 1.0], [c5, 540, 960, 1.07]], false) });
  // ---------- V6 [board] "He gasps, and the pen cap shoots down his windpipe." ----------
  X.board(B.windpipeBoard, c5, c6, { label: '6 board: the cap shoots down his windpipe', bg: '#1A2448', o: { shoot: w(3, 'shoots') - c5 - 0.05, skin: HE.skin }, cam: X.KC(c5, [[c5, 540, 900, 1.0], [c6, 540, 960, 1.06]], false) });
  // ---------- V7 "Outside with his class," (street_b): two classmates talk, a dumb-founded shrug ----------
  const SA = 'street_b', oA = { pose: 'talk', beats: [0.2, 0.9], ex: 'happy' }, oB = { pose: 'shrug', at: 0.3, hold: 1.0, ex: 'worried' };
  const pA = standOn(X, SA, 'curb', 'mate', 'live276', { ...oA, p: 'talk' }, 1), pB = standOn(X, SA, 'hood', 'pal', 'live276', { ...oB, p: 'shrug' }, -1), mxA = (pA.hx + pB.hx) / 2, zAB = min(X.headZ(pA, 340), 950 / (abs(pA.hx - pB.hx) + 5 * pA.r));
  X.shot(SA, c6, c7, { label: '7 outside with his class (two classmates)', cam: push(c6, c7, mxA, (pA.hy + pB.hy) / 2 + 1.7 * pA.r, zAB * 0.98, 1.04),
    people: [{ ...X.who('pal', pB, [[c6 - 1, 'live276', { ...oB, p: 'shrug' }]]), yaw: 0.3 }, { ...X.who('mate', pA, [[c6 - 1, 'live276', { ...oA, p: 'talk' }]]), yaw: 0.3 }] });
  // ---------- V8 "he can barely pull in any air." (street_c): hunched, both hands on his chest ----------
  const SC = 'street_c', o8 = { p: 'clutchChest', ex: 'pain', nod: 0.03, hz: 3.4 }, p8 = standOn(X, SC, 'curb', 'hero', 'live276', o8, 1), z8 = X.headZ(p8, 430);
  X.shot(SC, c7, c8, { label: '8 he can barely pull in any air (street, hands on his chest)', cam: push(c7, c8, p8.hx - 0.2 * p8.r, p8.hy + 1.4 * p8.r, z8 * 0.98, 1.05),
    people: [{ ...X.who('me', p8, [[c7 - 1, 'live276', o8]]), yaw: 0.4 }] });
  // ---------- V9 "In his mom's car," (car_s): mom drives, worried, both hands on the wheel ----------
  const CDd = 'car_s', qD = sit(CDd, carDriver(X, CDd, 'mom', 1, { steer: [[0, -0.3], [1.6, -0.36], [2.6, -0.3]], ex: 'worried' })), pD = qD.p, zD = X.headZ(pD, 450), gX = pt(CDd, 'gripL')[0];
  X.shot(CDd, c8, c9, { label: "9 in his mom's car (driving, hands on the wheel)", cam: push(c8, c9, (pD.hx + gX) / 2, pD.hy + 1.25 * pD.r, zD * 0.97, 1.04),
    people: [X.who('mom', pD, [[c8 - 1, qD.act, qD.o]])], fore: [layer(CDd, 'console')] });
  // ---------- V10 "every breath comes out as a whistle." (car_p): he sits hunched, the whistle lines at his mouth ----------
  const CP = 'car_p', o10 = { p: 'sitChair', furn: false, ex: 'pain', nod: 0.04 }, q10 = sit(CP, carRider(X, CP, 'hero', -1, 'live276', o10)), p10 = q10.p, z10 = X.headZ(p10, 430);
  X.shot(CP, c9, c10, { label: '10 every breath comes out as a whistle (passenger seat)', cam: push(c9, c10, p10.hx, p10.hy + 0.5 * p10.r, z10 * 0.97, 1.04),
    people: [X.who('me', p10, [[c9 - 0.5, 'live276', q10.o]])], fore: [layer(CP, 'dash')] });
  X.tops(c9, c10, [(g, a, b, t) => { const h = X.jointAt(p10, 'live276', t - (c9 - 0.5), q10.o, 'Hd'), k = ss((t - w(5, 'breath')) / 0.2), r = p10.r; if (k <= 0) return; g.save(); g.lineCap = 'round';
    for (let i = 0; i < 3; i++) { const ph = ((t * 1.6 + i / 3) % 1), x0 = h[0] - 1.05 * r * p10.f - 0.5 * r * ph * p10.f, y0 = h[1] + 0.32 * r + (i - 1) * 0.22 * r; g.globalAlpha = k * (1 - ph); g.strokeStyle = INK; g.lineWidth = 0.13 * r; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 - 0.28 * r * p10.f, y0 - 0.12 * r, x0 - 0.56 * r * p10.f, y0); g.stroke();
      g.strokeStyle = '#FFFFFF'; g.lineWidth = 0.07 * r; g.stroke(); } g.restore(); }]);
  // ---------- V11 "At the ER, the" (er2_w): the doctor holds up the X-ray film ----------
  const EW = 'er2_w', oD = { p: 'holdUp', prop: 'xray276', at: 0.05, ex: 'focus' }, pDc = X.place(EW, 'nurse', 'doc', 'live276', oD, 0.25, -1), zDc = X.headZ(pDc, 430);
  X.shot(EW, c10, c11, { label: '11 at the ER: the doctor holds up the X-ray', cam: push(c10, c11, pDc.hx - 0.6 * pDc.r, pDc.hy + 0.9 * pDc.r, zDc * 0.97, 1.04),
    people: [X.who('doc', pDc, [[c10 - 1, 'live276', oD]], { clipBelow: pDc.hy + 3.45 * pDc.r })], fore: [layer(EW, 'mid')] });
  // ---------- V12 [board] "shows nothing, because the cap is plastic." ----------
  X.board(B.xrayBoard, c11, c12, { label: '12 board: the X-ray shows nothing (plastic is see-through)', bg: '#1E3A5C', diagram: false, o: { ghost: w(6, 'plastic') - c11 - 0.5, hold: 1 }, cam: X.KC(c11, [[c11, 540, 940, 1.0], [c12, 540, 980, 1.06]], false) });
  // ---------- V13 "So doctors send a" (er_adult_b): he lies in bed, the doctor behind the bed explains ----------
  const ER = 'er_adult_b', o13 = { p: 'lieBed', ex: 'worried', nod: 0.03, hz: 1.4 }, p13 = X.place(ER, 'head', 'hero', 'pose', { pose: 'lieBed' }, 0.25, 1), oDc = { p: 'talk', beats: [0.15, 0.55], ex: 'focus' }, pDd = X.place(ER, 'doc', 'doc', 'live276', oDc, 0.25, -1);
  const zE = min(X.headZ(p13, 360), 1000 / (abs(pDd.hx - p13.hx) + 5 * p13.r)), cxE = (pDd.hx + p13.hx) / 2, cyE = (pDd.hy + p13.hy) / 2 + 0.7 * p13.r;
  X.shot(ER, c12, c13, { label: '13 so doctors send a camera (he in bed, the doctor explains)', cam: push(c12, c13, cxE, cyE, zE * 0.98, 1.04),
    people: [{ ...X.who('me', p13, [[c12 - 1, 'live276', o13]], { clipBelow: p13.hy + 0.95 * p13.r }), front: true }, { ...X.who('doc', pDd, [[c12 - 1, 'live276', oDc]]), yaw: 0.2 }], fore: [layer(ER, 'mid')] });
  // ---------- V14 [board] "camera down his throat and pull it out." ----------
  X.board(B.scopeBoard, c13, c14, { label: '14 board: a camera down his throat, the claw pulls the cap out', bg: '#3A2E5A', o: { grab: w(7, 'pull') - c13 - 0.35, pull: w(7, 'pull') - c13 + 0.05, skin: HE.skin }, cam: X.KC(c13, [[c13, 540, 920, 1.0], [c14, 540, 940, 1.06]], false) });
  // ---------- V15 "Back home, he spots a tiny" (kitchen_b): at the table he holds a pen cap up, curious ----------
  const KB = 'kitchen_b', o15 = { p: 'holdUp', prop: 'cap276', at: 0.3, seated: 1, furn: false, ex: 'curious' }, q15 = seated(KB, 'seatHip', 'hero', 'live276', o15, 1), p15 = q15.p, z15 = X.headZ(p15, 420);
  X.shot(KB, c14, c15, { label: '15 back home he spots a tiny hole (kitchen, he holds a cap up)', cam: push(c14, c15, p15.hx + 0.2 * p15.r, p15.hy + 1.5 * p15.r, z15 * 0.97, 1.05),
    people: [{ ...X.who('me', p15, [[-1, 'live276', o15]]), yaw: 0.25 }] });
  // ---------- V16 [board] "hole in the top of every pen cap." then "so air can still get through," ----------
  X.board(B.holeBoard, c15, tGag, { label: '16 board: the tiny hole in a pen cap, then the air passes through it', bg: '#F4E6C8', o: { mode: 'both', split: w(9, "it's") - c15 - 0.05, at: 0.25 }, cam: X.KC(c15, [[c15, 540, 940, 1.0], [tGag, 540, 960, 1.05]], false) });
  // ---------- V17 THE PUNCHLINE "for guys exactly like him." (kitchen_e): hero BIG, palms up, a grin ----------
  const KE = 'kitchen_e', o17 = { p: 'shrug', at: 0.3, hold: 1.4, ex: 'happy', nod: 0.04 }, p17 = X.place(KE, 'fridgeHead', 'hero', 'live276', o17, 0.3, 1), z17 = X.headZ(p17, 430);
  X.shot(KE, tGag, END, { label: '17 for guys exactly like him (the hero big, palms up)', cam: push(tGag, END, p17.hx, p17.hy + 1.3 * p17.r, z17 * 0.98, 1.05),
    people: [{ ...X.who('me', p17, [[tGag - 1, 'live276', o17]]), yaw: 0.2 }] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['pen', 'died', 'alarm', 'cap', 'windpipe', 'air', 'whistle', 'x-ray', 'nothing', 'plastic', 'camera', 'throat', 'hole', 'tiny', 'guys'], yAt: () => 1480 });
  X.sf(w(2, 'blares'), 'ding', -12); X.sf(w(3, 'shoots'), 'pop', -10); X.sf(w(5, 'whistle'), 'ding', -15); X.sf(w(7, 'pull') + 0.05, 'pop', -9); X.sf(w(8, 'hole') + 0.02, 'ding', -13); X.sf(tGag, 'lowhit', -10);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c3, c5, 'room'], [c10, c14, 'ward']] });
}
