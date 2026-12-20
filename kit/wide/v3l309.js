// kit/wide/v3l309.js (W7d 12-20, K2/K3): s309 "What If You Put On Mascara in the Car". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row. Models: v3l266.js (girl hero + mom + car shots), v3l300.js (red eye patch, clinic two-shot), v3l305.js.
// Shots (who: pose): 1a bath_m hero holdUp wand (frame 0) | 1b er_adult_a hero lieBed (flash, red eye) | 2 car_p hero holdUp wand (back seat) | 3a car_d mom drive (brakes: shake) | 3b board wand jabs the eye |
//   4 street_c hero handsFace (tears) | 5 class_a hero winceHand (seated) | 6a er2_a doc holdUp yellow dye + hero sitChair (seated) | 6b er_adult_b hero lieBed + doc docTool penlight (blue glow) | 7 board scratch glows |
//   8a clinic_c doc talk + hero sitChair (seated) | 8b board eye drops | 9a car_s mom drive (bump: shake) | 9b car_w hero + mom handsFace (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carSeat, carRider, carDriver, standOn, ACTIONS, CAST } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { addProp } from '../lib/acts.js';
import * as B from '../lib/boards309.js';
const ANG = ['bath_m', 'er_adult_a', 'car_p', 'car_d', 'street_c', 'class_a', 'clinic_d', 'er_adult_b', 'clinic_c', 'car_s', 'car_w'];
const X = await S0('s309-put-on-mascara-in-the-car', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.hero = { ...REAL_CAST.girlC, kind: 'tee', top: '#E86AA0', pants: '#2F3A5A', s: 0.92 };   // a TEEN girl (school morning, "her mom drives"); never change skin for a gag
CAST.mom = { ...REAL_CAST.girlA, skin: REAL_CAST.girlC.skin, hairCol: REAL_CAST.girlC.hairCol, hair: 'long', glasses: '#5A3A2A', blush: 0, age: 1, kind: 'sweater', top: '#2E9E8A', pants: '#3A3F5A', s: 1.04 };   // family: same skin + hair colour; clearly older
CAST.doc = { ...REAL_CAST.docB };
const hkOf = (p) => (CAST[p.who] || {}).hk || 0.86;
addProp('wand309', 5, 'h', { rot: -PI / 2, use: [0, 0], band: 0, draw(g) { g.rotate(-PI / 2); B.wandArt(g); } });
addProp('dye309', 4, 'h', { rot: -PI / 2, use: [0, 0], band: 0, draw(g) { g.rotate(-PI / 2); B.dyeArt(g); } });
const PS = (pose, o = {}) => ({ pose, ...o });
ACTIONS.sw309 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (ex2 && t >= exAt) P.ex = ex2; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  // an overlay on ONE eye of the real hero (head units, like v3l300's redOn): draw(g, c, k, u), kf(t) = 0..1
  const eyeOn = (p, act, o, t0, Y, kf, draw) => (g, tl, v, t) => { const k = kf(t); if (k <= 0) return; const u = t - t0, P = ACTIONS[act](u, o), H = X.jointAt(p, act, u, o, 'Hd'), yw = max(-1, min(1, Y * (1 - 0.8 * (P.lookCam || 0)))), hk = hkOf(p), y = abs(yw), c = 11 * y;
    g.save(); g.translate(H[0], H[1]); g.scale(p.f * p.sc, p.sc); g.translate(-2.5 * sin(P.lean), 2.5 * cos(P.lean)); g.rotate(P.lean + P.head); g.scale(hk, hk); if (yw < 0) g.scale(-1, 1);
    draw(g, c - 10.5 * (1 - 0.1 * y), k, u); g.restore(); };
  const red = (g, c, k) => B.redEye(g, c, -1.5, k), cry = (g, c, k, u) => { B.redEye(g, c, -1.5, 1); B.tears(g, c, -1.5, k, u); };
  const one = () => 1, ramp = (a, b) => (t) => ss((t - a) / (b - a));
  // ---- cut times (word-timed) ----
  const c1 = w(1, 'landed') - 0.05, c2 = L0(2), c3 = L0(3), c4 = w(3, 'wand') - 0.1, c5 = L0(4), c6 = L0(5), c7 = L0(6), c8 = w(6, 'dye') - 0.05, c9 = L0(7), c10 = L0(8), c11 = w(8, 'so') - 0.05, c12 = L0(9), c13 = w(9, 'they') - 0.05;
  // ---------- 1a FRAME 0 "This girl did her mascara" (bath_m): at the mirror, the wand up at her lashes ----------
  const BM = 'bath_m', o1 = PS('holdUp', { prop: 'wand309', at: 0.1, ex: 'focus' }), p1 = standOn(X, BM, 'mir', 'hero', 'sw309', o1, 1), z1 = X.headZ(p1, 430);
  X.shot(BM, 0, c1, { label: '1a she does her mascara (bathroom mirror, the wand up at her lashes) (frame 0)', cam: push(0, c1, p1.hx, p1.hy + 1.3 * p1.r, z1 * 0.97, 1.06), people: [X.who('me', p1, [[-1, 'sw309', o1]])], fore: [layer(BM, 'vanity')] });
  // ---------- 1b "landed in the ER." (er_adult_a, flash-forward): in the ER bed, one red eye ----------
  const EA = 'er_adult_a', o2 = PS('lieBed', { ex: 'worried' }), p2 = X.place(EA, 'head', 'hero', 'sw309', o2, 0.25, 1), z2 = X.headZ(p2, 400);
  X.shot(EA, c1, c2, { label: '1b landed in the ER (flash-forward: in the ER bed, one red eye)', cam: push(c1, c2, p2.hx + 0.4 * p2.r, p2.hy + 0.8 * p2.r, z2 * 0.97, 1.05),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw309', o2]], { clipBelow: p2.hy + 1.1 * p2.r }), front: true, yaw: 0.5 }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  X.tops(c1, c2, [eyeOn(p2, 'sw309', o2, c1 - 1, 0.5, one, red)]);
  // ---------- 2 "She's running late, so she does her makeup in the back seat." (car_p): in the back seat, the wand near her eye ----------
  const CP = 'car_p', o3 = PS('holdUp', { prop: 'wand309', at: 0.1, ex: 'focus' }), q3 = sit(CP, carRider(X, CP, 'hero', -1, 'sw309', o3, 'rHip')), p3 = q3.p, z3 = X.headZ(p3, 400);
  X.shot(CP, c2, c3, { label: "2 she's running late, so she does her makeup in the back seat (car, rear seat: the wand near her eye)", cam: push(c2, c3, p3.hx, p3.hy + 1.3 * p3.r, z3 * 0.97, 1.06), people: [X.who('me', p3, [[c2 - 1, 'sw309', q3.o]])], fore: [layer(CP, 'dash')] });
  // ---------- 3a "Her mom hits the brakes," (car_d): mom at the wheel, the car lurches ----------
  const CD = 'car_d', qD = sit(CD, carDriver(X, CD, 'mom', -1, { ex: 'shocked' })), pD = qD.p, z4 = X.headZ(pD, 400);
  X.shot(CD, c3, c4, { label: '3a her mom hits the brakes (car front: mom at the wheel, shocked)', cam: push(c3, c4, pD.hx - 0.1 * pD.r, pD.hy + 1.3 * pD.r, z4 * 0.95, 1.05), people: [X.who('mom', pD, [[c3 - 1, qD.act, qD.o]])], fore: [layer(CD, 'dash')] });
  X.shake(w(3, 'brakes'), 14, 0.45);
  // ---------- 3b [board] "and the wand jabs her eye." ----------
  X.board(B.wandBoard, c4, c5, { label: '3b board: a big eye, the wand slides in and jabs it, a red mark blooms', bg: '#6A2A6A', diagram: false, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 975, 1.05]], false) });
  // ---------- 4 "She yelps, and her eye floods with tears." (street_c): at school, both hands on her cheeks, tears ----------
  const SC = 'street_c', o5 = PS('handsFace', { ex: 'pain', at: 0.15 }), p5 = standOn(X, SC, 'walk', 'hero', 'sw309', o5, 1), z5 = X.headZ(p5, 360);
  X.shot(SC, c5, c6, { label: '4 she yelps, her eye floods with tears (outside school, hands on her cheeks, tears)', cam: push(c5, c6, p5.hx + 0.1 * p5.r, p5.hy + 1.6 * p5.r, z5 * 0.97, 1.05), people: [{ ...X.who('me', p5, [[c5 - 1, 'sw309', o5]]), yaw: 0.5 }] });
  X.tops(c5, c6, [eyeOn(p5, 'sw309', o5, c5 - 1, 0.5, ramp(w(4, 'floods') - 0.1, w(4, 'floods') + 0.3), cry)]);
  // ---------- 5 "She rubs it, and it burns even worse." (class_a): at her desk, the sore hand up, wincing ----------
  const CL = 'class_a', o6 = PS('winceHand', { seated: 1, furn: false, at: 0.0, ex: 'pain' }), q6 = seated(CL, 'hip', 'hero', 'sw309', o6, 1), p6 = q6.p, z6 = X.headZ(p6, 380);
  X.shot(CL, c6, c7, { label: '5 she rubs it and it burns even worse (at her desk in class, wincing, the red eye)', cam: push(c6, c7, p6.hx + 0.3 * p6.r, p6.hy + 1.5 * p6.r, z6 * 0.97, 1.06), people: [{ ...X.who('me', p6, [[c6 - 1, 'sw309', q6.o]], { clipBelow: 2112 }), hideBelow: 'FB', yaw: 0.5 }], fore: [layer(CL, 'mid')] });
  X.tops(c6, c7, [eyeOn(p6, 'sw309', q6.o, c6 - 1, 0.5, one, red)]);
  // ---------- 6a "At the ER, the doctor puts yellow" (clinic_d): she sits on the exam table, the doctor holds up a small yellow dropper ----------
  const E2 = 'clinic_d', o7 = PS('sitChair', { seated: 1, furn: false, ex: 'worried' }), q7 = seated(E2, [pt(E2, 'patHip')[0] - 400, pt(E2, 'patHip')[1], ppm(E2, 'patHip')], 'hero', 'sw309', o7, 1), p7 = q7.p, oDo = PS('holdUp', { prop: 'dye309', ex: 'focus', at: 0.1 }), pDo = X.place(E2, [1290, pt(E2, 'docHead')[1], ppm(E2, 'docHead')], 'doc', 'sw309', oDo, 0.25, -1);
  X.shot(E2, c7, c8, { label: '6a at the ER the doctor puts yellow dye (she sits on the exam table, the doctor holds up a small yellow dropper)', cam: push(c7, c8, (p7.hx + pDo.hx) / 2, p7.hy + 1.6 * p7.r, 0.64, 1.04), people: [{ ...X.who('me', p7, [[c7 - 1, 'sw309', q7.o]]), yaw: 0.5 }, X.who('doc', pDo, [[c7 - 1, 'sw309', oDo]])], fore: [layer(E2, 'mid')] });
  X.tops(c7, c8, [eyeOn(p7, 'sw309', q7.o, c7 - 1, 0.5, one, red)]);
  // ---------- 6b "dye in her eye and shines a blue light." (er_adult_b): lying in bed, the doctor leans in with the penlight, a blue glow ----------
  const EB = 'er_adult_b', o8 = PS('lieBed', { ex: 'worried' }), oD8 = PS('docTool', { prop: 'penlight', ex: 'focus', at: 0.05, furn: false });
  const p8 = X.place(EB, 'head', 'hero', 'sw309', o8, 0.25, 1), pD0 = X.place(EB, 'doc', 'doc', 'sw309', oD8, 0.25, 1);
  const HA = X.jointAt(p8, 'sw309', 1.0, o8, 'Hd'), DH = X.jointAt(pD0, 'sw309', 1.0, oD8, 'CF'), dk = pt(EB, 'doc');
  const pD8 = X.place(EB, [dk[0] + (HA[0] - 1.55 * p8.r - DH[0]), dk[1] + (HA[1] + 1.35 * p8.r - DH[1]), ppm(EB, 'doc')], 'doc', 'sw309', oD8, 0.25, 1);
  const spanX = abs(pD8.hx - p8.hx) + 4.2 * p8.r, spanY = abs(p8.hy - pD8.hy) + 6.0 * p8.r, z8 = min(1080 / spanX, 1920 / spanY), cx8 = (p8.hx + pD8.hx) / 2, cy8 = (pD8.hy - 1.5 * pD8.r + p8.hy + 3.5 * p8.r) / 2, tB = w(6, 'blue') - 0.1;
  X.shot(EB, c8, c9, { label: '6b dye in her eye and a blue light (she lies in bed, the doctor beside the bed shines a penlight, a blue glow)', cam: push(c8, c9, cx8, cy8, z8, 1.03),
    people: [{ ...X.who('me', p8, [[c8 - 1, 'sw309', o8]], { clipBelow: p8.hy + 1.15 * p8.r }), front: true, yaw: 0.15 }, X.who('doc', pD8, [[c8 - 1, 'sw309', oD8]], { clipBelow: pt(EB, 'bedEdge')[1] })],
    fore: [layer(EB, 'mid'), (g, a, b, t) => { const H = X.jointAt(pD8, 'sw309', t - (c8 - 1), oD8, 'CF'); B.lightGlow(g, H[0], H[1], 2.2 * p8.r, ss((t - tB) / 0.3), t); }] });
  // ---------- 7 [board] "The scratch glows bright." ----------
  X.board(B.glowBoard, c9, c10, { label: '7 board: an eye under a blue light, the scratch glows yellow-green', bg: '#0A0E2E', diagram: false, cam: X.KC(c9, [[c9, 540, 960, 1.0], [c10, 540, 975, 1.05]], false) });
  // ---------- 8a "A scratch like that can get infected," (clinic_c): the two-shot, the doctor talks ----------
  const KL = 'clinic_c', o9 = PS('sitChair', { seated: 1, furn: false, ex: 'worried' }), o9d = PS('talk', { seated: 1, furn: false, beats: [0.3, 1.0], ex: 'focus' }), q9 = seated(KL, 'patHip', 'hero', 'sw309', o9, 1), q9d = seated(KL, 'docHip', 'doc', 'sw309', o9d, -1), pP = q9.p, pDc = q9d.p;
  const z9 = min(X.headZ(pP, 300), 1080 / (abs(pDc.hx - pP.hx) + 4.6 * pP.r)), cx9 = (pP.hx - pP.r + pDc.hx + pDc.r) / 2, cy9 = (pP.hy + pDc.hy) / 2 + 1.0 * pP.r;
  X.shot(KL, c10, c11, { label: '8a a scratch like that can get infected (clinic: she sits on the table, the doctor beside her talks)', cam: X.KC(c10, [[c10, cx9, cy9, z9 * 0.97], [c11, cx9, cy9, z9 * 1.04]]),
    people: [{ ...X.who('me', pP, [[c10 - 1, 'sw309', q9.o]]), yaw: 0.5 }, { ...X.who('doc', pDc, [[c10 - 1, 'sw309', q9d.o]]), yaw: 0.5 }] });
  X.tops(c10, c11, [eyeOn(pP, 'sw309', q9.o, c10 - 1, 0.5, one, red)]);
  // ---------- 8b [board] "so she gets eye drops." ----------
  X.board(B.dropsBoard, c11, c12, { label: '8b board: a dropper over the eye, a drop falls, a green check', bg: '#1E5A8A', diagram: false, cam: X.KC(c11, [[c11, 540, 960, 1.0], [c12, 540, 975, 1.05]], false) });
  // ---------- 9a "On the way home, her mom hits a bump." (car_s): mom at the wheel in profile, the car jolts ----------
  const CS = 'car_s', qS = sit(CS, carDriver(X, CS, 'mom', 1, { steer: 0.3, ex: 'shocked' })), pS = qS.p, z10 = X.headZ(pS, 400);
  X.shot(CS, c12, c13, { label: '9a on the way home her mom hits a bump (profile, the car jolts)', cam: X.KC(c12, [[c12, pS.hx + 0.9 * pS.r * pS.f, pS.hy + 1.5 * pS.r, z10 * 0.98], [c13, pS.hx + 0.9 * pS.r * pS.f, pS.hy + 1.45 * pS.r, z10 * 1.03]]), people: [X.who('mom', pS, [[c12 - 1, qS.act, qS.o]])], fore: [layer(CS, 'console')] });
  X.shake(w(9, 'bump'), 14, 0.45);
  // ---------- 9b PUNCHLINE "They both grab their eyes." (car_w): mom at the wheel, the girl beside her, both hands to their faces ----------
  const CW = 'car_w', oM = PS('handsFace', { furn: false, at: 0.1, ex: 'pain' }), oH = PS('handsFace', { furn: false, at: 0.25, ex: 'pain' }), qM = sit(CW, carRider(X, CW, 'mom', -1, 'sw309', oM, 'dHip')), qH = sit(CW, carRider(X, CW, 'hero', -1, 'sw309', oH, 'pHip')), pM = qM.p, pH = qH.p, z11 = min(X.headZ(pH, 290), 1080 / (abs(pM.hx - pH.hx) + 2.5 * pH.r));
  X.shot(CW, c13, END, { label: '9b PUNCHLINE: they both grab their eyes (car wide: mom and the girl, both hands to their faces)', cam: push(c13, END, (pM.hx + pH.hx) / 2, (pM.hy + pH.hy) / 2 + 1.5 * pH.r, z11 * 0.97, 1.05), people: [X.who('mom', pM, [[c13 - 1, 'sw309', qM.o]]), X.who('me', pH, [[c13 - 1, 'sw309', qH.o]])], fore: [layer(CW, 'dash')] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['mascara', 'ER', 'late', 'brakes', 'wand', 'jabs', 'yelps', 'tears', 'burns', 'dye', 'blue', 'scratch', 'glows', 'infected', 'drops', 'bump', 'eyes'], yAt: () => 1480 });
  X.sf(w(3, 'jabs') - 0.05, 'thump', -9); X.sf(w(4, 'yelps') - 0.05, 'pop', -12); X.sf(w(6, 'blue') - 0.05, 'ding', -12); X.sf(w(8, 'drops') - 0.05, 'tick', -12); X.sf(w(9, 'bump') - 0.05, 'thump', -9); X.sf(w(9, 'grab') + 0.1, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c13 }, beds: [[c7, c11, 'ward']] });
}
