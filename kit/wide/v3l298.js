// kit/wide/v3l298.js (W6w 12-20, K2/K3): s298 "What If You Warmed Up Your Car in the Snow". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back (car shots alternate phone / holdUp(phone): the phone stays in his hand all the way to the punchline), no framing used twice, no two boards in a row.
// The voiced script is SNOW over the tailpipe (outdoors), not a garage. Models: v3l296.js, v3l294.js, v3l291.js, v3l266.js (car).
// Shots (who: pose): 1a car_s hero phone (frame 0) | 1b er_adult_a hero lieBed + O2 mask (flash) | 2a street_a hero walk | 2b car_d hero holdUp phone | 3 board tailpipe in the snow pile |
//   4a car_w (wide, <= 1.5 s) hero phone + wisps | 4b board vent | 5a car_s hero holdUp phone (head heavy) | 5b car_d hero phone (slumped) | 6a street_a dad shocked | 6b board drag |
//   7 er_adult_b hero lieBed + O2 mask + doc (framing change + clock ring at "hours") | 8 board phone in hand, unread badge | 9 kitchen_b hero holdUp phone BIG + ring: the message NO SCHOOL TODAY: SNOW DAY.
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carSeat, carRider, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards298.js';
const ANG = ['car_s', 'er_adult_a', 'street_a', 'car_d', 'car_w', 'er_adult_b', 'kitchen_b'];
const X = await S0('s298-warmed-up-his-car', ANG);
const { sin, cos, max, min, PI, abs, hypot } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', beard: null, s: 0.98 };   // a TEEN driver (school morning): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'hoodie', top: '#E8704A', pants: '#2F3A5A' };
CAST.dad = { ...REAL_CAST.guyD, skin: HE.skin, hair: 'short', hairCol: HE.hairCol, brow: undefined, beard: 'tash', glasses: undefined, age: 1, kind: 'jacket', top: '#2F5A8A', inner: '#D8D2C4', pants: '#3D4250', s: 1.05 };   // family: his skin + hair
CAST.doc = { ...REAL_CAST.docA };
const SK = HE.skin;
const PS = (pose, o = {}) => ({ pose, ...o });
ACTIONS.sw298 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (ex2 && t >= exAt) P.ex = ex2; return P; };
ACTIONS.rock298 = (t, o = {}) => { const { amp = 1, ...r } = o, P = ACTIONS.pose(t, r); P.head += amp * 0.1 * sin(t * 9); P.lean += amp * 0.04 * sin(t * 7); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const HD = (p, act, o, t0) => (t) => X.jointAt(p, act, t - t0, o, 'Hd');
  const maskOn = (p, act, o, t0, t1 = -1) => (g, a, b, t) => { const h = HD(p, act, o, t0)(t); B.oxMask(g, h[0], h[1], p.r, p.f, ss((t - t1) / 0.3)); };
  const zoomAt = (p, act, o, t0, inner, { on = 0, rk = 0.8, dxk = 1.05, dyk = 0.5, joint = 'CF', others = [], dir = 0, cam = null } = {}) => (g, a, b, t) => {
    const k = on == null ? 1 : ss((t - on) / 0.25); if (k <= 0) return;
    const H = X.jointAt(p, act, t - t0, o, joint), r = rk * p.r, d = dir || (H[0] >= p.hx ? 1 : -1); const xmax = cam ? cam[0] + 540 / (cam[1] * 1.08) - r - 24 : 1e9, xmin = cam ? cam[0] - 540 / (cam[1] * 1.08) + r + 24 : -1e9; let cx = max(xmin, min(H[0] + d * dxk * r, xmax)), cy = H[1] - dyk * r;
    const heads = [p, ...others], far = () => heads.every((h) => hypot(cx - h.hx, cy - h.hy) > 1.35 * h.r + r * 1.05); for (let i = 0; i < 40 && !far(); i++) cy += 0.1 * p.r;
    g.save(); g.translate(cx, cy); g.scale(k, k); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.fillStyle = '#FFF4D6'; g.fill();
    g.save(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.clip(); inner(g, r * 0.93, t); g.restore(); g.restore(); };
  // ---- cut times ----
  const c1 = w(1, 'almost') - 0.05, c2 = L0(2), c3 = w(2, 'starts') - 0.05, c4 = L0(3), c5 = L0(4), c6 = 11.55, c7 = L0(5), c8 = 15.0, c9 = 18.5, c10 = L0(7), c11 = L0(8), c12 = L0(9) - 0.2;
  // ---------- V1a FRAME 0 "This guy warmed up his car" (car_s): in the driver seat, the engine running, he scrolls his phone ----------
  const CS = 'car_s', o1 = PS('phone', { at: 0.1, ex: 'happy' }), q1 = sit(CS, carRider(X, CS, 'hero', 1, 'rock298', o1, 'dHip')), p1 = q1.p, z1 = X.headZ(p1, 400);
  X.shot(CS, 0, c1, { label: '1a warmed up his car (driver seat, profile: scrolling his phone, engine running) (frame 0)', cam: push(0, c1, p1.hx + 0.2 * p1.r, p1.hy + 1.3 * p1.r, z1 * 0.9, 1.06),
    people: [X.who('me', p1, [[-1, 'rock298', { ...q1.o, amp: 4 }]])], fore: [layer(CS, 'console')] });
  // ---------- V1b "almost died." (er_adult_a flash-forward): in the ER bed, an oxygen mask over his mouth and nose ----------
  const EA = 'er_adult_a', o2 = PS('lieBed', { ex: 'tired' }), p2 = X.place(EA, 'head', 'hero', 'sw298', o2, 0.25, 1), z2 = X.headZ(p2, 400);
  X.shot(EA, c1, c2, { label: '1b almost died (flash-forward: in the ER bed, an oxygen mask)', cam: push(c1, c2, p2.hx + 0.4 * p2.r, p2.hy + 0.8 * p2.r, z2 * 0.97, 1.05),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw298', o2]], { clipBelow: p2.hy + 1.1 * p2.r }), front: true }], fore: [layer(EA, 'blanket'), layer(EA, 'rails'), maskOn(p2, 'sw298', o2, c1 - 1)] });
  // ---------- V2a "After a big snowstorm," (street_a): he trudges along the sidewalk toward the car ----------
  const SA = 'street_a', o3 = PS('walk', { rate: 0.7, ex: 'determined' }), p3 = standOn(X, SA, 'side2', 'hero', 'sw298', o3, -1), z3 = X.headZ(p3, 330);
  X.shot(SA, c2, c3, { label: '2a after a big snowstorm (street: he trudges to the car, waist-up, snow falling)', cam: push(c2, c3, p3.hx + 0.3 * p3.r, p3.hy + 1.6 * p3.r, z3 * 0.97, 1.05), people: [X.who("me", p3, [[c2 - 1, "sw298", o3]])],
    });
  // ---------- V2b "he starts the car and waits inside for the heat." (car_d): driver medium, he holds up his phone ----------
  const CD = 'car_d', o4 = PS('holdUp', { prop: 'phone', at: 0.1, ex: 'calm' }), q4 = sit(CD, carRider(X, CD, 'hero', -1, 'sw298', o4, 'dHip')), p4 = q4.p, z4 = X.headZ(p4, 420);
  X.shot(CD, c3, c4, { label: '2b he starts the car and waits for the heat (car front, medium: he holds up his phone)', cam: push(c3, c4, p4.hx - 0.1 * p4.r, p4.hy + 1.3 * p4.r, z4 * 0.95, 1.05), people: [X.who('me', p4, [[c3 - 1, 'sw298', q4.o]])], fore: [layer(CD, 'dash')] });
  // ---------- V3 [board] "But the snow is piled up over the tailpipe." ----------
  X.board(B.tailBoard, c4, c5, { label: '3 board: the tailpipe is buried in the snow pile, grey exhaust piles up and curls back toward the cabin', bg: '#2E4A8A', diagram: false, o: { skin: SK }, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 975, 1.05]], false) });
  // ---------- V4a "A gas with no smell and no color" (car_w WIDE, <= 1.5 s): both seats, soft grey wisps in the cabin ----------
  const CW = 'car_w', o5 = PS('phone', { at: 0.1, ex: 'calm' }), q5 = sit(CW, carRider(X, CW, 'hero', -1, 'sw298', o5, 'dHip')), p5 = q5.p, z5 = X.headZ(p5, 250);
  X.shot(CW, c5, c6, { label: '4a a gas with no smell and no color (car wide: grey wisps drift in the cabin)', cam: push(c5, c6, p5.hx - 0.5 * p5.r, p5.hy + 1.6 * p5.r, z5 * 0.97, 1.04), people: [X.who('me', p5, [[c5 - 1, 'sw298', q5.o]])],
    fore: [layer(CW, 'dash'), (g, a, b, t) => B.wisps(g, p5.hx - 1.2 * p5.r, p5.hy + 2.6 * p5.r, 4 * p5.r, t - c5, ss((t - c5) / 0.5))] });
  // ---------- V4b [board] "creeps into the car." ----------
  X.board(B.ventBoard, c6, c7, { label: '4b board: grey wisps drift out of a dashboard vent; no smell, no color icons', bg: '#10162E', diagram: false, o: { skin: SK }, cam: X.KC(c6, [[c6, 540, 960, 1.0], [c7, 540, 975, 1.05]], false) });
  // ---------- V5a "He gets a headache," (car_s, tight): the phone held up, the head heavy, a pained face ----------
  const o6 = PS('holdUp', { prop: 'phone', at: 0.1, ex: 'pain', ex2: 'tired', exAt: 1.2, sw: 1.2 }), q6 = sit(CS, carRider(X, CS, 'hero', 1, 'sw298', o6, 'dHip')), p6 = q6.p, z6 = X.headZ(p6, 520);
  X.shot(CS, c7, c8, { label: '5a he gets a headache (driver profile, tight: the phone up, a pained face)', cam: push(c7, c8, p6.hx - 0.2 * p6.r, p6.hy + 1.1 * p6.r, z6 * 0.96, 1.06), people: [X.who('me', p6, [[c7 - 1, 'sw298', q6.o]])], fore: [layer(CS, 'console')] });
  // ---------- V5b "then feels sleepy, like he's carsick." (car_d, tight): the phone in his hand, eyes heavy, slumping ----------
  const o7 = PS('phone', { at: 0.1, ex: 'tired', sw: 1.5 }), q7 = sit(CD, carRider(X, CD, 'hero', -1, 'sw298', o7, 'dHip')), p7 = q7.p, z7 = X.headZ(p7, 560);
  X.shot(CD, c8, c9 - 1.75, { label: "5b then sleepy, like he's carsick (car front, tight on his face: heavy eyes)", cam: push(c8, c9 - 1.75, p7.hx - 0.1 * p7.r, p7.hy + 1.1 * p7.r, z7 * 0.95, 1.06), people: [X.who('me', p7, [[c8 - 1, 'sw298', q7.o]])], fore: [layer(CD, 'dash')] });
  // ---------- V6a "His dad sees him slumped over" (street_a): the dad stops, shocked ----------
  const o8 = PS('shocked', { ex: 'scared', at: 0.1 }), p8 = standOn(X, SA, 'hoodFeet', 'dad', 'sw298', o8, -1), z8 = X.headZ(p8, 360);
  X.shot(SA, c9 - 1.75, c9, { label: '6a his dad sees him slumped over (street: the dad stops, shocked)', cam: push(c9 - 1.75, c9, p8.hx + 0.3 * p8.r, p8.hy + 1.6 * p8.r, z8 * 0.97, 1.05), people: [X.who('dad', p8, [[c9 - 1.8, 'sw298', o8]])] });
  // ---------- V6b [board] "and drags him out into the snow." ----------
  X.board(B.dragBoard, c9, c10, { label: '6b board: the dad drags him out through the snow (no faces)', bg: '#3A5A9A', diagram: false, o: { skin: SK }, cam: X.KC(c9, [[c9, 540, 960, 1.0], [c10, 540, 975, 1.05]], false) });
  // ---------- V7 "At the ER, he breathes pure oxygen through a mask for hours." (er_adult_b): he lies in bed in the mask, the doctor beside him; at "for hours" the camera tightens + a clock ring ----------
  const EB = 'er_adult_b', o9 = PS('lieBed', { ex: 'tired' }), o9d = PS('talk', { beats: [0.3, 1.1], ex: 'focus' }), pp = X.place(EB, 'head', 'hero', 'sw298', o9, 0.25, 1), pd = X.place(EB, 'doc', 'doc', 'sw298', o9d, 0.25, 1);
  const zD = min(X.headZ(pp, 400), 1080 / (abs(pp.hx - pd.hx) + 3.0 * pd.r)), cxD = (pp.hx + pd.hx) / 2, cyD = (pp.hy + pd.hy) / 2 + 0.6 * pd.r, tH = w(7, 'hours') - 0.3;
  X.shot(EB, c10, c11, { label: '7 at the ER he breathes pure oxygen through a mask (in bed, the doctor beside; a tighter framing + a clock ring at "for hours")',
    cam: X.KC(c10, [[c10, cxD, cyD, zD], [tH - 0.02, cxD, cyD, zD * 1.03], [tH + 0.25, pp.hx - 0.2 * pp.r, pp.hy + 0.9 * pp.r, zD * 1.5], [c11, pp.hx - 0.2 * pp.r, pp.hy + 0.9 * pp.r, zD * 1.54]]),
    people: [X.who('doc', pd, [[c10 - 1, 'sw298', o9d]], { clipBelow: pt(EB, 'bedEdge')[1] }), { ...X.who('me', pp, [[c10 - 1, 'sw298', o9]], { clipBelow: pp.hy + pp.r * 0.95 }), front: true }],
    fore: [layer(EB, 'mid'), maskOn(pp, 'sw298', o9, c10 - 1, c10), zoomAt(pp, 'sw298', o9, c10 - 1, (g, r, t) => B.ringClock(g, r, t - tH), { on: tH, rk: 1.2, dxk: 2.6, dyk: 0.2, joint: 'Hd', others: [pd], dir: 1, cam: [pp.hx - 0.2 * pp.r, zD * 1.5] })] });
  // ---------- V8 [board] "The whole time in the car, he had his phone in his hand." ----------
  X.board(B.phoneBoard, c11, c12, { label: '8 board: a hand holds the phone, an unread message badge pulses (the text hidden)', bg: '#27324E', diagram: false, o: { skin: SK }, cam: X.KC(c11, [[c11, 540, 960, 1.0], [c12, 540, 975, 1.05]], false) });
  // ---------- V9 THE PUNCHLINE "He never saw the text: school was canceled for snow." (kitchen_b): he holds the phone up, BIG; the framing tightens + a ring: the message ----------
  const KB = 'kitchen_b', o10 = PS('holdUp', { seated: 1, furn: false, prop: 'phone', at: 0.1, ex: 'shocked', mouth: 0.4 }), q10 = seated(KB, 'seatHip', 'hero', 'sw298', o10, 1), p10 = q10.p, z10 = X.headZ(p10, 430), tR = w(9, 'school') - 0.35;
  X.shot(KB, c12, END, { label: '9 PUNCHLINE: he holds up the phone, big; framing change + a ring: NO SCHOOL TODAY: SNOW DAY', cam: X.KC(c12, [[c12, p10.hx + 0.5 * p10.r, p10.hy + 1.4 * p10.r, z10 * 0.9], [tR - 0.02, p10.hx + 0.5 * p10.r, p10.hy + 1.4 * p10.r, z10 * 0.92], [tR + 0.25, p10.hx + 0.9 * p10.r, p10.hy + 1.3 * p10.r, z10 * 1.12], [END, p10.hx + 0.9 * p10.r, p10.hy + 1.3 * p10.r, z10 * 1.15]]),
    people: [X.who('me', p10, [[c12 - 1, 'sw298', q10.o]])], fore: [layer(KB, 'mid'), zoomAt(p10, 'sw298', q10.o, c12 - 1, (g, r, t) => B.ringText(g, r, t), { on: tR, rk: 1.5, dxk: 1.6, dyk: 0.1, dir: 1, cam: [p10.hx + 0.9 * p10.r, z10 * 1.15] })] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['warmed', 'died', 'snowstorm', 'tailpipe', 'gas', 'smell', 'color', 'headache', 'sleepy', 'drags', 'oxygen', 'phone', 'text', 'canceled'], yAt: () => 1480 });
  X.sf(w(3, 'tailpipe') - 0.05, 'thump', -9); X.sf(w(4, 'gas') - 0.05, 'tick', -12); X.sf(w(6, 'drags') - 0.05, 'thump', -9); X.sf(w(7, 'oxygen') - 0.05, 'pop', -12); X.sf(w(8, 'phone') - 0.05, 'ding', -12); X.sf(tR + 0.1, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c12 }, beds: [[c10, c11, 'ward']] });
}
