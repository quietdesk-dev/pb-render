// kit/wide/v3l324.js (W8b 12-20, K2/K3): s324 "What If You Texted While Driving". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row, objects have no faces, cartoon crash (no blood). Hero = a girl (girlC), doctor = docA (a man in a coat).
// Models: v3l298.js (car shots, rings, ER), v3l285.js (car_v POV crash), v3l310.js (follow cam, rings).
// Shots (who: pose): 1a car_s hero drive, eyes down, phone glowing on the console (frame 0) | 1b er2_a hero sitChair on the bed (flash) | 2a kitchen_c hero phone | 2b yard_w hero walk (follow) | 3 car_d hero drive, head dips |
//   4 board phone + counter + road | 5a car_w hero drive, eyes up scared (<= 1.5 s) | 5b car_v POV, the stopped car rushes in, crash star | 6 er_adult_b hero lieBed + doc talk + arm X-ray ring | 7 board football field |
//   8 hosp_h hero armSling + phone ring | 9 living_b hero holdUp phone BIG + ring: the text "Drive safe!".
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carSeat, carDriver, carPovHands, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards324.js';
const ANG = ['car_s', 'er2_a', 'kitchen_c', 'field_a', 'car_d', 'car_w', 'car_v', 'er_adult_b', 'hosp_h', 'living_b'];
const X = await S0('s324-texted-while-driving', ANG);
const { sin, cos, max, min, PI, abs, hypot } = Math;
const HE = { ...REAL_CAST.girlC, s: 0.97 };
CAST.hero = { ...HE, kind: 'hoodie', top: '#E8704A', pants: '#2F3A5A' };
CAST.doc = { ...REAL_CAST.docA };
const PS = (pose, o = {}) => ({ pose, ...o });
const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
// wrapper: only the head / face change (a head dip while looking at the phone, a look-up, an expression change)
ACTIONS.sw324 = (t, o = {}) => { const { sw = 0.2, dip = 0, dipAt = -9, upAt = 1e9, ex2, exAt = 0, mouth = null, ...r } = o, P = ACTIONS.pose(t, r);
  P.head += dip * ss((t - dipAt) / 0.3) * (1 - ss((t - upAt) / 0.25)) + sw * 0.3 * sin(t * 3.1); if (ex2 && t >= exAt) P.ex = ex2; if (mouth != null) P.mouth = mouth; return P; };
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
  const follow = (ang, key, R, T, x0, zb, t0, t1, f = 1) => { const p = slide(standOn(X, ang, key, 'hero', 'sw324', R, f), x0), z = X.headZ(p, zb);
    const hx = (t) => { const J = X.jointAt(p, 'sw324', t - T, R, 'Hd'), d = (ACTIONS.sw324(t - T, R).dx || 0) * p.f * p.sc; return J[0] + d; }, kf = [];
    for (let t = t0; t < t1; t += 0.3) kf.push([t, hx(t) + 0.3 * p.r, p.hy + 1.9 * p.r, z * 0.97]); kf.push([t1, hx(t1) + 0.3 * p.r, p.hy + 1.9 * p.r, z]); return { p, kf }; };
  // ---- cut times ----
  const c1 = w(1, 'almost') - 0.05, c2 = L0(2), c2b = w(2, 'hurries') - 0.05, c3 = L0(3), c3d = w(3, 'looks') - 0.05, c4 = L0(4), c5 = L0(5), tS = w(5, 'and') - 0.05, tHit = w(5, 'slams'), c6 = L0(6), tB = w(6, 'broken') - 0.3, c7 = L0(7), c8 = L0(8), c9 = L0(9), tPh = w(8, 'phone') - 0.1, tR = w(9, 'drive') - 0.45;
  // ---------- 1a FRAME 0 "This girl texted while driving" (car_s): she drives, eyes down on the phone glowing on the console ----------
  const CS = 'car_s', q1 = sit(CS, carDriver(X, CS, 'hero', 1, { steer: 0.3, ex: 'focus' })), p1 = q1.p, z1 = X.headZ(p1, 400), cs = pt(CS, 'consoleTop');
  const HH1 = X.jointAt(p1, 'sw324', 1, { ...q1.o, dip: 0.6, dipAt: -9, sw: 0.5 }, 'H'), o1 = { ...q1.o, dip: 0.6, dipAt: -9, sw: 0.5 }, phoneC = (g, a, b, t) => { const r = p1.r * 0.9, x = HH1[0] + 1.25 * p1.r, y = HH1[1] - 1.15 * p1.r, gl = 0.75 + 0.25 * sin(t * 6);
    g.save(); g.translate(x, y); g.rotate(-0.12); g.fillStyle = `rgba(120,190,255,${0.35 * gl})`; g.beginPath(); g.ellipse(0, -0.3 * r, 1.3 * r, 0.9 * r, 0, 0, 7); g.fill(); g.lineJoin = 'round';
    g.fillStyle = INK; g.beginPath(); g.roundRect(-0.62 * r, -0.82 * r, 1.24 * r, 0.85 * r, 0.12 * r); g.fill(); g.fillStyle = '#7FC2FF'; g.beginPath(); g.roundRect(-0.54 * r, -0.76 * r, 1.08 * r, 0.73 * r, 0.09 * r); g.fill();
    g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-0.4 * r, -0.64 * r, 0.7 * r, 0.16 * r, 0.06 * r); g.fill(); g.beginPath(); g.roundRect(-0.4 * r, -0.4 * r, 0.5 * r, 0.16 * r, 0.06 * r); g.fill(); g.restore(); };
  X.shot(CS, 0, c1, { label: '1a she texted while driving (frame 0: car profile, hands on the wheel, eyes down on the phone glowing on the console)', cam: push(0, c1, p1.hx + 0.3 * p1.r, p1.hy + 1.4 * p1.r, z1 * 0.92, 1.06),
    people: [X.who('me', p1, [[-1, 'sw324', o1]])], fore: [layer(CS, 'console'), phoneC] });
  // ---------- 1b "and almost died." (er2_a flash-forward): she sits scared on the ER bed ----------
  const EA = 'er2_a', o2 = PS('sitChair', { seated: 1, furn: false, bed: 1, at: 0.1, ex: 'scared', sw: 0.6 }), q20 = X.place(EA, 'head', 'hero', 'sw324', o2, 0.25, 1), hd2 = pt(EA, 'head'), p2 = X.place(EA, [hd2[0] - 0.4 * q20.r, hd2[1] - 1.7 * q20.r, ppm(EA, 'head')], 'hero', 'sw324', o2, 0.25, 1), z2 = X.headZ(p2, 330), cam2 = cc(p2.hx + 0.3 * p2.r, p2.hy + 1.5 * p2.r, z2);
  (SE[EA] = SE[EA] || []).push(clinicSeat(X, { p: p2, act: 'sw324', o: o2 }));
  X.shot(EA, c1, c2, { label: '1b and almost died (flash-forward: scared on the ER bed)', cam: push(c1, c2, cam2[0], cam2[1], cam2[2], 1.04), people: [{ ...X.who('me', p2, [[c1 - 1, 'sw324', o2]]), yaw: 0.3 }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- 2a "She's late for class, so she" (kitchen_c): she grabs her phone, looks at the time ----------
  const KC = 'kitchen_c', o3 = PS('phone', { at: 0.1, ex: 'worried', sw: 0.3 }), p3 = standOn(X, KC, 'counter', 'hero', 'sw324', o3, 1), z3 = X.headZ(p3, 360);
  X.shot(KC, c2, c2b, { label: "2a she's late for class (kitchen: she grabs her phone, worried)", cam: push(c2, c2b, p3.hx + 0.3 * p3.r, p3.hy + 1.5 * p3.r, z3 * 0.97, 1.05), people: [X.who('me', p3, [[c2 - 1, 'sw324', o3]])] });
  // ---------- 2b "hurries out the door with her phone." (yard_w): she hurries across the lawn, the camera follows ----------
  const YW = 'field_a', R2 = PS('walk', { rate: 0.45, ex: 'worried', swing: 0.4, sw: 0.1 }), T2 = c2b - 0.3, f2 = follow(YW, 'field', R2, T2, -420, 330, c2b, c3);
  X.shot(YW, c2b, c3, { label: '2b she hurries out the door (park field: a brisk walk, the camera follows)', cam: X.KC(c2b, f2.kf), people: [X.who('me', f2.p, [[T2, 'sw324', R2]])] });
  // ---------- 3 "Behind the wheel, she looks down to answer a text." (car_d): hands on the wheel, her head dips to the phone ----------
  const CD = 'car_d', q4 = sit(CD, carDriver(X, CD, 'hero', -1, { steer: 0.05, ex: 'happy' })), p4 = q4.p, z4 = X.headZ(p4, 430);
  const o4 = { ...q4.o, dip: 0.42, dipAt: c3d - (c3 - 1), ex2: 'focus', exAt: c3d - (c3 - 1), sw: 0.3 };
  X.shot(CD, c3, c4, { label: '3 behind the wheel she looks down to answer a text (car front, medium: hands on the wheel, her head dips)', cam: push(c3, c4, p4.hx - 0.1 * p4.r, p4.hy + 1.3 * p4.r, z4 * 0.95, 1.05), people: [X.who('me', p4, [[c3 - 1, 'sw324', o4]])], fore: [layer(CD, 'dash')] });
  // ---------- 4 [board] "For five seconds, her eyes never leave the screen." ----------
  X.board(B.phoneBoard, c4, c5, { label: '4 board: the phone, a counter 1 to 5, the car keeps going toward a stopped car', bg: '#1C2A5A', diagram: false, o: { t0: w(4, 'five') - c4, step: 0.55 }, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 975, 1.05]], false) });
  // ---------- 5a "She looks up too late," (car_w, wide <= 1.5 s): her head comes up, scared ----------
  const CW = 'car_w', q5 = sit(CW, carDriver(X, CW, 'hero', -1, { steer: 0.2, ex: 'focus' })), p5 = q5.p, z5 = X.headZ(p5, 250);
  const o5 = { ...q5.o, dip: 0.42, dipAt: -9, upAt: w(5, 'looks') - (c5 - 1) + 0.1, ex2: 'scared', exAt: w(5, 'looks') - (c5 - 1) + 0.1, sw: 0.2 };
  X.shot(CW, c5, tS, { label: '5a she looks up too late (car wide: her head comes up, scared)', cam: push(c5, tS, p5.hx - 0.5 * p5.r, p5.hy + 1.6 * p5.r, z5 * 0.97, 1.04), people: [X.who('me', p5, [[c5 - 1, 'sw324', o5]])], fore: [layer(CW, 'dash')] });
  // ---------- 5b "and her car slams into stopped traffic." (car_v POV): the stopped car rushes in, the cartoon crash star ----------
  const CV = 'car_v', rl = pt(CV, 'roadFar'), jl = (t) => (t > tHit && t < tHit + 0.4 ? 26 * sin((t - tHit) * 40) * (1 - (t - tHit) / 0.4) : 0);
  const rear = (g, a, b, t) => B.rearFx(g, rl[0] + 40, rl[1] + 120, 1.15, ss((t - tS - 0.1) / (tHit - tS - 0.1))), bang = (g, a, b, t) => B.burst(g, rl[0] + 40, rl[1] + 80, 400, ss((t - tHit) / 0.5));
  X.shot(CV, tS, c6, { label: '5b her car slams into stopped traffic (POV: the stopped car rushes in; a cartoon crash star)', pov: true,
    cam: X.KC(tS, [[tS, rl[0], rl[1] + 380, 1.0], [tHit, rl[0], rl[1] + 380, 1.05], [tHit + 0.05, rl[0] + 14, rl[1] + 400, 1.08], [tHit + 0.2, rl[0] - 10, rl[1] + 372, 1.07], [c6, rl[0], rl[1] + 380, 1.09]]),
    fore: [layer(CV, 'dash'), carPovHands(CV, { t0: tS, sleeve: CAST.hero.top, shake: 0.3 }), rear, bang] });
  // ---------- 6 "In the ER, doctors find a broken arm and a concussion." (er_adult_b): she lies in bed, the doctor beside; a ring shows the broken arm bone ----------
  const EB = 'er_adult_b', o9 = PS('lieBed', { ex: 'pain' }), o9d = PS('talk', { beats: [0.3, 1.1, 1.9], ex: 'focus' }), pp = X.place(EB, 'head', 'hero', 'sw324', o9, 0.25, 1), pd = X.place(EB, 'doc', 'doc', 'sw324', o9d, 0.25, 1);
  const zD = min(X.headZ(pp, 400), 1080 / (abs(pp.hx - pd.hx) + 3.0 * pd.r)), cxD = (pp.hx + pd.hx) / 2, cyD = (pp.hy + pd.hy) / 2 + 0.6 * pd.r;
  X.shot(EB, c6, c7, { label: '6 in the ER doctors find a broken arm and a concussion (in bed, the doctor beside; a ring shows the broken arm bone)',
    cam: X.KC(c6, [[c6, cxD, cyD, zD], [tB - 0.02, cxD, cyD, zD * 1.03], [tB + 0.25, pp.hx - 0.2 * pp.r, pp.hy + 0.9 * pp.r, zD * 1.5], [c7, pp.hx - 0.2 * pp.r, pp.hy + 0.9 * pp.r, zD * 1.54]]),
    people: [X.who('doc', pd, [[c6 - 1, 'sw324', o9d]], { clipBelow: pt(EB, 'bedEdge')[1] }), { ...X.who('me', pp, [[c6 - 1, 'sw324', o9]], { clipBelow: pp.hy + pp.r * 0.95 }), front: true }],
    fore: [layer(EB, 'mid'), zoomAt(pp, 'sw324', o9, c6 - 1, B.ringArm, { on: tB, rk: 1.2, dxk: 2.2, dyk: 0.2, joint: 'Hd', others: [pd], dir: 1, cam: [pp.hx - 0.2 * pp.r, zD * 1.5] })] });
  // ---------- 7 [board] "At highway speed, five seconds is a whole football field." ----------
  X.board(B.fieldBoard, c7, c8, { label: '7 board: a football field from above, a car crosses it in five seconds', bg: '#1B4A2C', diagram: false, cam: X.KC(c7, [[c7, 540, 960, 1.0], [c8, 540, 975, 1.05]], false) });
  // ---------- 8 "She leaves with a cast, and her phone doesn't have a scratch." (hosp_h): she walks out, her arm in a sling/cast; a ring shows the phone without a scratch ----------
  const HH = 'hosp_h', o14 = PS('armSling', { arm: 'B', talk: 1, ex: 'happy', sw: 0.3 }), p14 = standOn(X, HH, 'push', 'hero', 'sw324', o14, 1), z14 = X.headZ(p14, 330), cam14 = cc(p14.hx + 0.6 * p14.r, p14.hy + 1.8 * p14.r, z14 * 0.95);
  X.shot(HH, c8, c9, { label: "8 she leaves with a cast (hospital hall: her arm in a sling, she smiles; a ring shows her phone without a scratch)", cam: push(c8, c9, cam14[0], cam14[1], cam14[2], 1.04), people: [X.who('me', p14, [[c8 - 1, 'sw324', o14]])], fore: [ring(B.ringPhone, tPh - 0.35, p14, cam14, 1.9)] });
  // ---------- 9 THE PUNCHLINE "The text she was sending said: Drive safe!" (living_b): she holds the phone up, BIG, deadpan; a ring shows the text ----------
  const LB = 'living_b', o10 = PS('holdUp', { prop: 'phone', at: 0.1, ex: 'flat', sw: 0.2 }), p10 = standOn(X, LB, 'behind', 'hero', 'sw324', o10, 1), z10 = X.headZ(p10, 440);
  X.shot(LB, c9, END, { label: '9 PUNCHLINE: she holds up the phone, big and deadpan; framing change + a ring: the text "Drive safe!"', cam: X.KC(c9, [[c9, p10.hx + 0.5 * p10.r, p10.hy + 1.5 * p10.r, z10 * 0.9], [tR - 0.02, p10.hx + 0.5 * p10.r, p10.hy + 1.5 * p10.r, z10 * 0.92], [tR + 0.25, p10.hx + 0.9 * p10.r, p10.hy + 1.4 * p10.r, z10 * 1.1], [END, p10.hx + 0.9 * p10.r, p10.hy + 1.4 * p10.r, z10 * 1.13]]),
    people: [X.who('me', p10, [[c9 - 1, 'sw324', o10]])], fore: [layer(LB, 'mid'), zoomAt(p10, 'sw324', o10, c9 - 1, B.ringMsg, { on: tR, rk: 1.15, dxk: 2.3, dyk: 1.0, dir: 1, cam: [p10.hx + 0.9 * p10.r, z10 * 1.13] })] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['texted', 'died', 'late', 'phone', 'text', 'five', 'seconds', 'slams', 'broken', 'concussion', 'football', 'cast', 'scratch', 'drive'], yAt: (t) => (t >= c9 ? 1560 : 1480) });
  X.sf(w(3, 'text') - 0.05, 'ding', -12); X.sf(tHit - 0.02, 'thump', -7); X.sf(w(6, 'broken') - 0.05, 'pop', -12); X.sf(w(7, 'football') - 0.05, 'tick', -12); X.sf(tR + 0.1, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c9 }, beds: [[c6, c7, 'ward']] });
}
