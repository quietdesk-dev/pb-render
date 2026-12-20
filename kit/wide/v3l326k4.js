// kit/wide/v3l326k4.js (K4 12-20 TEST: the shipped s326 re-built with the K4 body kit, for a before/after; NOT for upload). From v3l326.js (W8b 12-20, K2/K3): s326 "What If You Took Cold Medicine Wrong". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row, objects have no faces, NO brands / NO dose numbers. TEEN hero (guyA), sister = girlE (same skin + black hair, older), doctor = docA.
// Shots (who: pose): 1 bed_teen_b hero drink (frame 0) | 2 living_a hero holdUp box (couch) | 3a bath_m hero thinking | 3b bath_m hero holdUp box B | 4 board two boxes, same word |
//   5a kitchen_e hero clutchStomach | 5b bath_m hero bendOver | 6a car_s sister drive | 6b car_ps hero clutchStomach (seated) | 7 er_adult_b hero lieBed + doc talk + liver ring |
//   8 er2_a hero sitChair + days ring | 9 kitchen_c hero holdUp box BIG + ring: the back of the box, WARNING.
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carSeat, carDriver, carRider, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards326.js';
const ANG = ['bed_teen_b', 'living_a', 'bath_m', 'bath_w', 'kitchen_e', 'car_s', 'car_ps', 'er_adult_b', 'er2_a', 'kitchen_c'];
const X = await S0('s326-took-cold-medicine', ANG, { K4: true });   // K4: one facing per person, same skin, no sway, the K4 bed
const { sin, cos, max, min, PI, abs, hypot } = Math;
const HE = { ...REAL_CAST.guyA, kind: 'hoodie', top: '#E8704A', pants: '#2F3A5A', s: 0.97 };   // a TEEN: no beard, no glasses, no bald head
CAST.hero = HE;
CAST.sis = { ...REAL_CAST.girlE, kind: 'sweater', top: '#7A5AC8', s: 0.97 };   // his sister: same skin tone, black hair, older look
CAST.doc = { ...REAL_CAST.docA };
const PS = (pose, o = {}) => ({ pose, ...o });
ACTIONS.sw326 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, mouth = null, ...r } = o, P = ACTIONS.pose(t, r); /* K4: no head sway */ if (ex2 && t >= exAt) P.ex = ex2; if (mouth != null) P.mouth = mouth; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const cc = (x, y, z) => [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z];
  const push = (t0, t1, x, y, z, k = 1.05) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const HD = (p, act, o, t0) => (t) => X.jointAt(p, act, t - t0, o, 'Hd');
  const ring = (art, t0, p, cam, off = 1.9) => (g, tl, v, t) => { const k = ss((t - t0 - 0.35) / 0.25); if (k <= 0) return; const r = 1.4 * p.r, cx = cam[0] + off * p.r, cy = cam[1] - 960 / cam[2] + r + 0.5 * p.r;
    g.save(); g.translate(cx, cy); g.scale(k, k); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.fillStyle = '#FFF4D6'; g.fill();
    g.save(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.clip(); art(g, r * 0.93, t - t0); g.restore(); g.restore(); };
  const zoomAt = (p, act, o, t0, inner, { on = 0, rk = 0.8, dxk = 1.05, dyk = 0.5, joint = 'CF', others = [], dir = 0, cam = null } = {}) => (g, a, b, t) => {
    const k = on == null ? 1 : ss((t - on) / 0.25); if (k <= 0) return;
    const H = X.jointAt(p, act, t - t0, o, joint), r = rk * p.r, d = dir || (H[0] >= p.hx ? 1 : -1); const xmax = cam ? cam[0] + 540 / (cam[1] * 1.08) - r - 24 : 1e9, xmin = cam ? cam[0] - 540 / (cam[1] * 1.08) + r + 24 : -1e9; let cx = max(xmin, min(H[0] + d * dxk * r, xmax)), cy = H[1] - dyk * r;
    const heads = [p, ...others], far = () => heads.every((h) => hypot(cx - h.hx, cy - h.hy) > 1.35 * h.r + r * 1.05); for (let i = 0; i < 40 && !far(); i++) cy += 0.1 * p.r;
    g.save(); g.translate(cx, cy); g.scale(k, k); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.fillStyle = '#FFF4D6'; g.fill();
    g.save(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.clip(); inner(g, r * 0.93, t); g.restore(); g.restore(); };
  const follow = (ang, key, R, T, x0, zb, t0, t1, f = 1) => { const p = slide(standOn(X, ang, key, 'hero', 'sw326', R, f), x0), z = X.headZ(p, zb);
    const hx = (t) => { const J = X.jointAt(p, 'sw326', t - T, R, 'Hd'), d = (ACTIONS.sw326(t - T, R).dx || 0) * p.f * p.sc; return J[0] + d; }, kf = [];
    for (let t = t0; t < t1; t += 0.3) kf.push([t, hx(t) + 0.3 * p.r, p.hy + 1.9 * p.r, z * 0.97]); kf.push([t1, hx(t1) + 0.3 * p.r, p.hy + 1.9 * p.r, z]); return { p, kf }; };
  // ---- cut times ----
  const c2 = L0(2), c3 = L0(3), c3b = w(3, 'takes') - 0.05, c4 = L0(4), c5 = L0(5), c5b = w(5, 'throwing') - 0.1, c6 = L0(6), c6b = w(6, 'him') - 0.05, c7 = L0(7), c8 = L0(8), c9 = L0(9), tL = w(7, 'liver') - 0.4, tD = w(8, 'days') - 0.2, tW = w(9, 'back') - 0.35;
  // ---------- 1 FRAME 0 "This guy took cold medicine" (bed_teen_b): sick in bed, he sips water to swallow a pill ----------
  const BB = 'bed_teen_b', o1 = PS('drink', { at: 0.2, ex: 'tired', sw: 0.6, seated: 1, furn: false })   /* K4b: sitting up IN bed at the pillow (bed_teen_b lieHead: headboard + mattress read; bed_teen_a's 'head' is the bed EDGE) */, lh1 = pt(BB, 'lieHead'), lc1 = pt(BB, 'lieChest'), q01 = X.place(BB, 'lieHead', 'hero', 'sw326', { pose: 'lieBed' }, 0.25, 1), d1 = (lc1[0] - lh1[0]) / Math.hypot(lc1[0] - lh1[0], lc1[1] - lh1[1]), p1 = X.place(BB, [lh1[0] + d1 * 0.5 * q01.r, lh1[1] - 1.7 * q01.r, ppm(BB, 'lieHead')], 'hero', 'sw326', o1, 0.25, 1), z1 = X.headZ(p1, 300);
  X.shot(BB, 0, c2, { label: '1 he took cold medicine (frame 0: sick in bed, he sips water to swallow a pill)', cam: push(0, c2, p1.hx + 0.3 * p1.r, p1.hy + 1.6 * p1.r, z1 * 0.95, 1.06), people: [X.who('me', p1, [[-1, 'sw326', o1]])] });
  // ---------- 2 "He's sick, so he takes a pill from one box." (living_a): on the couch, he reads the front of a box ----------
  const LA = 'living_a', o2 = PS('holdUp', { prop: 'box326', seated: 1, furn: false, at: 0.1, ex: 'tired', sw: 0.4 }), q2 = seated(LA, 'couchHip', 'hero', 'sw326', o2, 1), p2 = q2.p, z2 = X.headZ(p2, 340);
  X.shot(LA, c2, c3, { label: "2 he's sick, he takes a pill from one box (living room: on the couch he holds up the blue box)", cam: push(c2, c3, p2.hx + 0.3 * p2.r, p2.hy + 1.4 * p2.r, z2 * 0.95, 1.05), people: [X.who('me', p2, [[c2 - 1, 'sw326', q2.o]])], fore: [layer(LA, 'table')] });
  // ---------- 3a "Hours later, he still feels awful," (bath_m): at the bathroom cabinet, thinking ----------
  const BM = 'bath_m', o3 = PS('winceHand', { at: 0.1, ex: 'tired', sw: 0.4 }), p3 = standOn(X, BM, 'mir', 'hero', 'sw326', o3, 1), z3 = X.headZ(p3, 360);
  X.shot(BM, c3, c3b, { label: '3a hours later he still feels awful (bathroom mirror: a hand to his sore head, tired)', cam: push(c3, c3b, p3.hx + 0.3 * p3.r, p3.hy + 1.5 * p3.r, z3 * 0.97, 1.05), people: [X.who('me', p3, [[c3 - 1, 'sw326', o3]])] });
  // ---------- 3b "so he takes another kind." (bath_m, the other spot): he holds up a different box ----------
  const o3b = PS('holdUp', { prop: 'box326b', at: 0.1, ex: 'focus', sw: 0.3 }), p3b = standOn(X, 'bath_w', 'mid', 'hero', 'sw326', o3b, 1), z3b = X.headZ(p3b, 400);
  X.shot('bath_w', c3b, c4, { label: '3b so he takes another kind (bathroom, wide plate: he holds up a different, green box)', cam: push(c3b, c4, p3b.hx + 0.3 * p3b.r, p3b.hy + 1.4 * p3b.r, z3b * 0.95, 1.05), people: [X.who('me', p3b, [[c3b - 1, 'sw326', o3b]])] });
  // ---------- 4 [board] "Both boxes hide the same medicine in tiny letters." ----------
  X.board(B.boxesBoard, c4, c5, { label: '4 board: two different boxes flip to their backs, the same word glows on both', bg: '#1A2656', diagram: false, o: { flipAt: w(4, 'hide') - c4 - 0.2 }, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 975, 1.05]], false) });
  // ---------- 5a "By morning, his stomach hurts," (kitchen_e): bent over the counter, hands on his belly ----------
  const KE = 'kitchen_e', o5 = PS('clutchStomach', { at: 0.1, ex: 'pain', sw: 0.5 }), p5 = X.place(KE, 'fridgeHead', 'hero', 'sw326', o5, 0.25, 1), z5 = X.headZ(p5, 380);
  X.shot(KE, c5, c5b, { label: '5a by morning his stomach hurts (kitchen: hands on his belly, in pain)', cam: push(c5, c5b, p5.hx + 0.3 * p5.r, p5.hy + 1.5 * p5.r, z5 * 0.95, 1.05), people: [X.who('me', p5, [[c5 - 1, 'sw326', o5]])] });
  // ---------- 5b "and he can't stop throwing up." (bath_m): he bends over, heaving ----------
  const o6 = PS('bendOver', { at: -0.35, ex: 'pain', heave: 1 }), p6 = standOn(X, BM, 'mid', 'hero', 'sw326', o6, -1), z6 = X.headZ(p6, 300);
  X.shot(BM, c5b, c6, { label: "5b and he can't stop throwing up (bathroom: bent over at the hips, heaving)", cam: push(c5b, c6, p6.hx + 0.2 * p6.r, p6.hy + 1.8 * p6.r, z6 * 0.97, 1.05), people: [X.who('me', p6, [[c5b - 1, 'sw326', o6]])] });
  // ---------- 6a "His sister drives" (car_s): the sister at the wheel, worried ----------
  const CS = 'car_s', qS = sit('car_s', carDriver(X, CS, 'sis', 1, { steer: 0.4, ex: 'worried' })), pS = qS.p, zS = X.headZ(pS, 400);
  X.shot(CS, c6, c6b, { label: '6a his sister drives (car profile: the sister at the wheel, worried)', cam: push(c6, c6b, pS.hx + 0.3 * pS.r, pS.hy + 1.4 * pS.r, zS * 0.92, 1.05), people: [X.who('sis', pS, [[c6 - 1, 'pose', qS.o]])], fore: [layer(CS, 'console')] });
  // ---------- 6b "him to the ER." (car_ps): he sits in the passenger seat, hand on his belly ----------
  const CP = 'car_ps', o7 = PS('clutchStomach', { seated: 1, at: 0.1, ex: 'pain', sw: 0.4 }), q7 = sit(CP, carRider(X, CP, 'hero', -1, 'sw326', o7, 'pHip')), p7 = q7.p, z7 = X.headZ(p7, 420);
  X.shot(CP, c6b, c7, { label: '6b him to the ER (car, passenger seat: he leans, hand on his belly)', cam: push(c6b, c7, p7.hx - 0.2 * p7.r, p7.hy + 1.3 * p7.r, z7 * 0.95, 1.05), people: [X.who('me', p7, [[c6b - 1, 'sw326', q7.o]])] });
  // ---------- 7 "The doctor says he took too much, and it's hurting his liver." (er_adult_b): he lies in bed, the doctor beside; a ring shows a liver under strain ----------
  const EB = 'er_adult_b', o9 = PS('lieBed', { ex: 'tired' }), o9d = PS('talk', { beats: [0.3, 1.1, 1.9], ex: 'focus' }), pp = X.place(EB, 'head', 'hero', 'sw326', o9, 0.25, 1), pd = X.place(EB, 'doc', 'doc', 'sw326', o9d, 0.25, 1);
  const zD = min(X.headZ(pp, 400), 1080 / (abs(pp.hx - pd.hx) + 3.0 * pd.r)), cxD = (pp.hx + pd.hx) / 2, cyD = (pp.hy + pd.hy) / 2 + 0.6 * pd.r; const ct = cc(pp.hx - 0.2 * pp.r, pp.hy + 0.9 * pp.r, zD * 1.5);
  X.shot(EB, c7, c8, { label: "7 the doctor says he took too much and it's hurting his liver (in bed, the doctor beside; a ring shows a liver under strain)",
    cam: X.KC(c7, [[c7, cxD, cyD, zD], [tL - 0.02, cxD, cyD, zD * 1.03], [tL + 0.25, ...ct], [c8, ct[0], ct[1], ct[2] * 1.03]]),
    people: [X.who('doc', pd, [[c7 - 1, 'sw326', o9d]], { clipBelow: pt(EB, 'bedEdge')[1] }), { ...X.who('me', pp, [[c7 - 1, 'sw326', o9]], { clipBelow: pp.hy + pp.r * 0.95 }), front: true }],
    fore: [layer(EB, 'mid'), zoomAt(pp, 'sw326', o9, c7 - 1, B.ringLiver, { on: tL, rk: 1.2, dxk: 2.2, dyk: 0.2, joint: 'Hd', others: [pd], dir: 1, cam: [ct[0], ct[2] * 1.03] })] });
  // ---------- 8 "After days of treatment, he is going to be fine." (er2_a): sitting up in the ER bed, relieved; a ring: a calendar flips, a check ----------
  const EA = 'er2_a', o8 = PS('sitChair', { seated: 1, furn: false, bed: 1, at: 0.1, ex: 'calm', sw: 0.6 }), q80 = X.place(EA, 'head', 'hero', 'sw326', o8, 0.25, 1), hd8 = pt(EA, 'head'), p8 = X.place(EA, [hd8[0] - 0.4 * q80.r, hd8[1] - 1.7 * q80.r, ppm(EA, 'head')], 'hero', 'sw326', o8, 0.25, 1), z8 = X.headZ(p8, 330), cam8 = cc(p8.hx + 0.3 * p8.r, p8.hy + 1.5 * p8.r, z8);
  (SE[EA] = SE[EA] || []).push(clinicSeat(X, { p: p8, act: 'sw326', o: o8 }));
  X.shot(EA, c8, c9, { label: '8 after days of treatment he is going to be fine (ER bed: sitting up, relieved; a ring: a calendar flips, a green check)', cam: push(c8, c9, cam8[0], cam8[1], cam8[2], 1.04), people: [{ ...X.who('me', p8, [[c8 - 1, 'sw326', o8]]), yaw: 0.3 }], fore: [layer(EA, 'blanket'), layer(EA, 'rails'), ring(B.ringDays, tD - 0.1, p8, cam8, 1.8)] });
  // ---------- 9 THE PUNCHLINE "The warning was on the back of both boxes. He only read the fronts." (kitchen_c): he holds up the box BIG, front out; a ring shows the back: WARNING ----------
  const KC = 'kitchen_c', o10 = PS('holdUp', { prop: 'box326', at: 0.1, ex: 'flat', sw: 0.2 }), p10 = standOn(X, KC, 'counter', 'hero', 'sw326', o10, 1), z10 = X.headZ(p10, 440);
  X.shot(KC, c9, END, { label: '9 PUNCHLINE: he holds up the box front out, big and deadpan; framing change + a ring: the back of the box says WARNING', cam: X.KC(c9, [[c9, p10.hx + 0.5 * p10.r, p10.hy + 1.5 * p10.r, z10 * 0.9], [tW - 0.02, p10.hx + 0.5 * p10.r, p10.hy + 1.5 * p10.r, z10 * 0.92], [tW + 0.25, p10.hx + 0.9 * p10.r, p10.hy + 1.4 * p10.r, z10 * 1.1], [END, p10.hx + 0.9 * p10.r, p10.hy + 1.4 * p10.r, z10 * 1.13]]),
    people: [X.who('me', p10, [[c9 - 1, 'sw326', o10]])], fore: [zoomAt(p10, 'sw326', o10, c9 - 1, B.ringWarn, { on: tW, rk: 1.15, dxk: 2.3, dyk: 1.0, dir: 1, cam: [p10.hx + 0.9 * p10.r, z10 * 1.13] })] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['cold', 'medicine', 'died', 'pill', 'box', 'same', 'tiny', 'stomach', 'throwing', 'ER', 'liver', 'treatment', 'fine', 'warning', 'back', 'fronts'], yAt: (t) => (t >= c9 ? 1560 : 1480) });
  X.sf(w(2, 'pill') - 0.05, 'tick', -12); X.sf(w(4, 'same') - 0.05, 'ding', -12); X.sf(w(5, 'hurts') - 0.05, 'thump', -11); X.sf(w(7, 'liver') - 0.05, 'pop', -12); X.sf(tW + 0.1, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c9 }, beds: [[c7, c8, 'ward']] });
}
