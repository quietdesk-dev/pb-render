// kit/wide/v3l317.js (W7k 12-20, K2/K3): s317 "What If You Slipped in the Shower". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row, objects have no faces. A TEEN hero (his dad); the dad is clearly older (gray hair). Family-safe: clothed rig, foam/glass/towel.
// Shots (who: pose): 1a bath_w hero fall (frame 0) | 1b er2_a hero sitChair (flash-forward) | 2a bath_h hero handsOnHead (shampoo, spray) | 2b bath_w insert: suds on the floor | 3a board slip |
//   3b bath_w hero fall (tight) | 4 board wrist | 5a bath_t hero winceHand (tight, other side of the tub) | 5b kitchen_b dad shocked | 6a hall_b dad run | 6b bath_t hero sitChair + towel | 6c living_a dad phoneCall |
//   7a er2_a hero sitChair (bed) | 7b clinic_d doc holdUp x-ray | 8 clinic_c hero armSling + cast | 9a bath_m hero stand, bagged arm down | 9b bath_h hero wave, bagged cast arm UP (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards317.js';
import { spray } from '../lib/boards274.js';
import { steamy } from '../lib/boards250.js';
const ANG = ['bath_w', 'bath_t', 'bath_h', 'kitchen_b', 'hall_b', 'living_a', 'er2_a', 'clinic_d', 'clinic_c', 'bed_teen_a', 'hosp_h'];
const X = await S0('s317-slipped-in-the-shower', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyE, hair: 'buzz', beard: null, s: 0.96 };   // a TEEN (his dad): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#4FA3D8', pants: '#2F3A5A' };
CAST.dad = { ...REAL_CAST.guyD, skin: HE.skin, hair: 'short', hairCol: '#B4B0A8', brow: '#8E8A84', beard: 'tash', beardCol: '#B4B0A8', glasses: undefined, age: 1, kind: 'sweater', top: '#3F7A5A', pants: '#3D4250', s: 1.08 };
CAST.doc = { ...REAL_CAST.docA };
const PS = (pose, o = {}) => ({ pose, ...o });
const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
ACTIONS.sw317 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, hd = 0, ln = 0, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1) + hd; P.lean += ln; if (ex2 && t >= exAt) P.ex = ex2; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const cc = (x, y, z) => [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z];
  const push = (t0, t1, x, y, z, k = 1.08) => { const a = cc(x, y, z), b = cc(x, y, z * k); return X.KC(t0, [[t0, ...a], [t1, ...b]]); };
  const c1 = w(1, 'get') - 0.05, c2 = L0(2), c2b = w(2, 'soap') - 0.05, c3 = L0(3), c3b = w(3, 'and') - 0.05, c4 = L0(4), c5 = L0(5), c5b = w(5, 'so') - 0.05, c6 = L0(6), c6b = w(6, 'wraps') - 0.05, c6c = w(6, 'and') - 0.05,
    c7 = L0(7), c7b = w(7, 'shows') - 0.05, c8 = L0(8), c9 = L0(9), c9b = w(9, 'up') - 0.35, tBag = w(9, 'plastic') - 0.2;
  // ---------- 1a FRAME 0 "This guy slipped in the shower" (bath_w, wide): his feet fly and he drops to the floor ----------
  const BW = 'bath_w', o1 = PS('stand', { ex: 'shocked', sw: 1 }), o1f = PS('fall', { ex: 'pain', stay: 1, at: 0.0 }), p1 = standOn(X, BW, 'mid', 'hero', 'sw317', o1, 1), z1 = X.headZ(p1, 380);
  X.shot(BW, 0, c1, { label: '1a he slipped in the shower (frame 0: wide bathroom, his feet fly out and he drops)', cam: push(0, c1, p1.hx + 0.2 * p1.r, p1.hy + 1.5 * p1.r, z1 * 0.95, 1.06),
    people: [X.who('me', p1, [[-0.4, 'sw317', o1], [0.15, 'sw317', o1f]])] });
  // ---------- 1b "couldn't get up. Here's why." (er2_a, flash-forward): he sits on the ER bed, worried ----------
  const EA = 'er2_a', o2 = PS('sitChair', { seated: 1, furn: false, bed: 1, at: 0.1, ex: 'worried', sw: 0.6 }), q20 = X.place(EA, 'head', 'hero', 'sw317', o2, 0.25, 1), hd2 = pt(EA, 'head'), p2 = X.place(EA, [hd2[0] - 0.4 * q20.r, hd2[1] - 1.7 * q20.r, ppm(EA, 'head')], 'hero', 'sw317', o2, 0.25, 1), z2 = X.headZ(p2, 400);
  (SE[EA] = SE[EA] || []).push(clinicSeat(X, { p: p2, act: 'sw317', o: o2 }));
  X.shot(EA, c1, c2, { label: "1b he couldn't get up (flash-forward: on the ER bed, worried)", cam: push(c1, c2, p2.hx + 0.3 * p2.r, p2.hy + 1.3 * p2.r, z2 * 0.97, 1.07),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw317', o2]]), yaw: 0.3 }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- 2a "He's rushing in a steamy shower," (bath_h): head over the glass, hands on his head scrubbing, spray + steam ----------
  const BH = 'bath_h', o3 = PS('talk', { beats: [0.2, 0.8, 1.4], ex: 'focus', sw: 0.5 }), p3 = standOn(X, BH, 'sh', 'hero', 'sw317', o3, 1), z3 = X.headZ(p3, 360), sh3 = pt(BH, 'showerhead');
  X.shot(BH, c2, c2b, { label: "2a he's rushing in a steamy shower (head over the glass, muttering in a rush, spray + steam)", cam: push(c2, c2b, p3.hx, p3.hy + 0.9 * p3.r, z3 * 0.97, 1.08),
    people: [{ ...X.who('me', p3, [[c2 - 1, 'sw317', o3]], { clipBelow: p3.hy + 2.6 * p3.r }), hideBelow: 'FB' }],
    fore: [(g, tl, v, t) => spray(g, sh3[0], sh3[1] + 20, p3.hy - 0.95 * p3.r, 2.4 * p3.r, t, 0.55), layer(BH, 'glass'), (g, tl, v, t) => { steamy(g, p3.hx - 2.2 * p3.r, p3.hy + 2.0 * p3.r, 1.7 * p3.r, t, 1); steamy(g, p3.hx + 2.2 * p3.r, p3.hy + 2.0 * p3.r, 1.7 * p3.r, t + 3, 1); }] });
  // ---------- 2b "soap suds all over the floor." (bath_w insert): the bathroom floor fills with suds ----------
  const fl = pt(BW, 'midFeet');
  X.shot(BW, c2b, c3, { label: '2b soap suds all over the floor (insert: the tile floor by the tub fills with suds)', cam: X.KC(c2b, [[c2b, ...cc(fl[0] - 120, fl[1] - 40, 1.25)], [c3, ...cc(fl[0] - 80, fl[1] - 50, 1.35)]]),
    people: [], fore: [(g, tl, v, t) => B.sudsFloor(g, fl[0], fl[1] + 10, 330, ss((t - c2b) / 0.9), t)] });
  // ---------- 3a [board] "His foot slides out from under him," ----------
  X.board(B.slipBoard, c3, c3b, { label: '3a board: a bare foot skids across a soap puddle (a motion arc)', bg: '#9FD3EC', diagram: false, o: { skin: CAST.hero.skin }, cam: X.KC(c3, [[c3, 540, 960, 1.0], [c3b, 540, 975, 1.05]], false) });
  // ---------- 3b "and he crashes down." (bath_w, tight): he drops to the floor ----------
  const o4 = PS('stand', { ex: 'shocked', sw: 1.5 }), o4f = PS('fall', { ex: 'pain', stay: 1, at: 0.0 }), p4 = standOn(X, BW, 'mid', 'hero', 'sw317', o4, -1), z4 = X.headZ(p4, 380);
  X.shot(BW, c3b, c4, { label: '3b and he crashes down (bathroom, tighter and from the other side: he drops to the floor)', cam: push(c3b, c4, p4.hx - 0.3 * p4.r, p4.hy + 1.9 * p4.r, z4 * 0.9, 1.1),
    people: [X.who('me', p4, [[c3b - 1, 'sw317', o4], [c3b + 0.05, 'sw317', o4f]])] });
  // ---------- 4 [board] "His wrist smacks the edge of the tub with a crack." ----------
  X.board(B.wristBoard, c4, c5, { label: '4 board: the tub edge slams onto the wrist bones, a red crack line', bg: '#3A2272', diagram: false, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 975, 1.05]], false) });
  // ---------- 5a "He can't get up," (bath_t, other framing): he sits in the tub holding his hurt wrist ----------
  const BT = 'bath_t', o5 = PS('winceHand', { seated: 1, furn: false, at: 0.1, ex: 'pain', sw: 0.3 }), q5 = seated(BT, 'tubHip', 'hero', 'sw317', o5, -1), p5 = q5.p, z5 = X.headZ(p5, 330);
  X.shot(BT, c5, c5b, { label: "5a he can't get up (in the tub from the other side, holding his hurt wrist up, wincing)", cam: push(c5, c5b, p5.hx + 0.4 * p5.r * p5.f, p5.hy + 1.9 * p5.r, z5 * 0.95, 1.06),
    people: [X.who('me', p5, [[c5 - 1, 'sw317', q5.o]])], fore: [layer(BT, 'tub')] });
  // ---------- 5b "so he yells for his dad." (kitchen_b): dad at the table, shocked ----------
  const KB = 'kitchen_b', o6 = PS('shocked', { seated: 1, furn: false, at: 0.25, ex: 'shocked' }), q6 = seated(KB, 'seatHip', 'dad', 'sw317', o6, 1), p6 = q6.p, z6 = X.headZ(p6, 400);
  X.shot(KB, c5b, c6, { label: '5b so he yells for his dad (kitchen: dad at the table jumps, shocked)', cam: push(c5b, c6, p6.hx + 0.3 * p6.r, p6.hy + 1.4 * p6.r, z6 * 0.92, 1.08),
    people: [X.who('dad', p6, [[c5b - 1, 'sw317', q6.o]])], fore: [layer(KB, 'mid')] });
  // ---------- 6a "His dad runs in," (hall_b): dad sprints down the hall, the camera follows ----------
  const HB = 'hall_b', R7 = PS('run', { rate: 0.35, ex: 'worried' }), T7 = c6 - 0.3, p7 = X.place(HB, 'head', 'dad', 'sw317', R7, 0.25, 1), z7 = X.headZ(p7, 330) * 0.95;
  const dx7 = (t) => (ACTIONS.pose(t - T7, R7).dx || 0) * p7.f * p7.sc, hx7 = (t) => X.jointAt(p7, 'sw317', t - T7, R7, 'Hd')[0] + dx7(t);
  { const sh = (810 - dx7(c6b) / 2) - p7.hx; p7.x += sh; p7.hx += sh; p7.chest = [p7.chest[0] + sh, p7.chest[1]]; p7.belly = [p7.belly[0] + sh, p7.belly[1]]; }
  const half7 = 540 / z7, cx7 = (t) => max(half7, min(1620 - half7, hx7(t) + 0.3 * p7.r)), kf7 = []; for (let t = c6; t < c6b; t += 0.2) kf7.push([t, cx7(t), p7.hy + 1.8 * p7.r, z7 * (0.98 + 0.02 * (t - c6))]); kf7.push([c6b, cx7(c6b), p7.hy + 1.8 * p7.r, z7 * 1.03]);
  X.shot(HB, c6, c6b, { label: '6a his dad runs in (down the hall, the camera follows)', cam: X.KC(c6, kf7), people: [X.who('dad', p7, [[T7, 'sw317', R7]])] });
  // ---------- 6b "wraps him in a towel," (bath_t): he sits in the tub, a towel on his shoulders ----------
  const o8 = PS('sitChair', { seated: 1, furn: false, ex: 'pain', sw: 0.5 }), q8 = seated(BT, 'tubHip', 'hero', 'sw317', o8, 1), p8 = q8.p, z8 = X.headZ(p8, 400), tT = c6b + 0.2;
  X.shot(BT, c6b, c6c, { label: '6b wraps him in a towel (in the tub, a towel drapes over his shoulders)', cam: push(c6b, c6c, p8.hx + 0.2 * p8.r, p8.hy + 1.3 * p8.r, z8 * 0.97, 1.08),
    people: [X.who('me', p8, [[c6b - 1, 'sw317', q8.o]])], fore: [layer(BT, 'tub'), (g, tl, v, t) => B.towelFx(g, p8.hx, p8.hy + 1.6 * p8.r, 2.9 * p8.r, ss((t - tT) / 0.25))] });
  // ---------- 6c "and calls 911." (living_a): dad at the phone ----------
  const LA = 'living_a', o9 = PS('phoneCall', { ex: 'worried' }), p9 = slide(standOn(X, LA, 'stand', 'dad', 'sw317', o9, 1), 450), z9 = X.headZ(p9, 360);
  X.shot(LA, c6c, c7, { label: '6c and calls 911 (living room: dad on the phone, worried)', cam: push(c6c, c7, p9.hx - 0.2 * p9.r, p9.hy + 1.5 * p9.r, z9 * 0.97, 1.07),
    people: [X.who('dad', p9, [[c6c - 1, 'sw317', o9]])] });
  // ---------- 7a "At the ER," (hosp_h): he walks the hospital corridor, holding his hurt wrist ----------
  const HH = 'hosp_h', o10 = PS('winceHand', { at: 0.1, ex: 'pain' }), p10 = standOn(X, HH, 'push', 'hero', 'sw317', o10, 1), z10 = X.headZ(p10, 360);
  X.shot(HH, c7, c7b, { label: '7a at the ER (hospital corridor: he stands holding his hurt wrist, wincing)', cam: push(c7, c7b, p10.hx + 0.3 * p10.r, p10.hy + 1.5 * p10.r, z10 * 0.97, 1.07),
    people: [X.who('me', p10, [[c7 - 1, 'sw317', o10]])] });
  // ---------- 7b "the x-ray shows a broken wrist." (clinic_d): the doctor holds up the x-ray ----------
  const KA = 'clinic_d', o11 = PS('holdUp', { prop: 'xray317', at: 0.1, ex: 'focus' }), p11 = X.place(KA, [1180, pt(KA, 'docHead')[1], ppm(KA, 'docHead')], 'doc', 'sw317', o11, 0.25, -1), z11 = X.headZ(p11, 420);
  X.shot(KA, c7b, c8, { label: '7b the x-ray shows a broken wrist (clinic: the doctor holds up the x-ray)', cam: push(c7b, c8, p11.hx + 0.5 * p11.r, p11.hy + 1.0 * p11.r, z11 * 0.95, 1.07),
    people: [X.who('doc', p11, [[c7b - 1, 'sw317', o11]])] });
  // ---------- 8 "He gets a cast that has to stay dry." (clinic_c): he sits on the exam table, his arm in a sling, a white cast on the forearm ----------
  const KL = 'clinic_c', o12 = PS('armSling', { seated: 1, furn: false, ex: 'flat' }), q12 = seated(KL, 'patHip', 'hero', 'sw317', o12, 1), p12 = q12.p, z12 = X.headZ(p12, 420), tC = c8 + 0.1;
  const castOn = (g, tl, v, t) => { const u = t - (c8 - 1), E = X.jointAt(p12, 'sw317', u, q12.o, 'EF'), Wr = X.jointAt(p12, 'sw317', u, q12.o, 'WF'); B.castFx(g, E, Wr, p12.r, ss((t - tC) / 0.25)); };
  X.shot(KL, c8, c9, { label: '8 he gets a cast that has to stay dry (clinic: he sits on the table, arm in a sling, a white cast on the forearm)', cam: push(c8, c9, p12.hx + 0.3 * p12.r, p12.hy + 1.2 * p12.r, z12 * 0.95, 1.08),
    people: [{ ...X.who('me', p12, [[c8 - 1, 'sw317', q12.o]]), yaw: 0.4 }], fore: [castOn] });
  // ---------- 9a "Now he showers with his arm" (bed_teen_a): on the bed edge he pulls a plastic bag over his cast arm ----------
  const BA = 'bed_teen_a', o13 = PS('sitChair', { seated: 1, furn: false, ex: 'flat', sw: 0.5 }), q13 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw317', o13, 1), p13 = q13.p, z13 = X.headZ(p13, 350);
  const bag9a = (g, tl, v, t) => { const u = t - (c9 - 1), E = X.jointAt(p13, 'sw317', u, q13.o, 'EF'), Wr = X.jointAt(p13, 'sw317', u, q13.o, 'WF'), Hh = X.jointAt(p13, 'sw317', u, q13.o, 'CF'); B.castFx(g, E, Wr, p13.r, 1); B.bagFx(g, E, Hh, p13.r, ss((t - c9) / 0.3), t); };
  X.shot(BA, c9, c9b, { label: '9a now he showers with his arm (bedroom: on the bed edge, a plastic bag over the cast arm)', cam: push(c9, c9b, p13.hx + 0.2 * p13.r, p13.hy + 1.5 * p13.r, z13 * 0.92, 1.05),
    people: [X.who('me', p13, [[c9 - 1, 'sw317', q13.o]])], fore: [bag9a] });
  // ---------- 9b THE PUNCHLINE "up in a plastic bag, like he has a question." (bath_h): head BIG, the bagged cast arm shoots up like a raised hand; spray + steam ----------
  const o14 = PS('wave', { at: 0.05, ex: 'curious', sw: 0, hd: -0.18, ln: -0.12 }), p14 = standOn(X, BH, 'sh', 'hero', 'sw317', o14, 1), z14 = X.headZ(p14, 380), sh14 = pt(BH, 'showerhead');
  const bag9b = (g, tl, v, t) => { const u = t - (c9b - 1), E = X.jointAt(p14, 'sw317', u, o14, 'EF'), Wr = X.jointAt(p14, 'sw317', u, o14, 'WF'), Hh = X.jointAt(p14, 'sw317', u, o14, 'CF'); B.castFx(g, E, Wr, p14.r, 1); B.bagFx(g, E, Hh, p14.r, 1, t); };
  X.shot(BH, c9b, END, { label: '9b PUNCHLINE: showering, head BIG, the bagged cast arm held straight up like a raised hand with a question (spray + steam)', cam: X.KC(c9b, [[c9b, ...cc(p14.hx, p14.hy - 1.0 * p14.r, z14 * 0.85)], [END, ...cc(p14.hx, p14.hy - 1.0 * p14.r, z14 * 0.89)]]),
    people: [{ ...X.who('me', p14, [[c9b - 1, 'sw317', o14]], { clipBelow: p14.hy + 5 * p14.r }), hideBelow: 'B' }],
    fore: [(g, tl, v, t) => spray(g, sh14[0], sh14[1] + 20, p14.hy - 0.95 * p14.r, 2.4 * p14.r, t, 0.5), layer(BH, 'glass'), bag9b, (g, tl, v, t) => { steamy(g, p14.hx - 2.4 * p14.r, p14.hy + 2.0 * p14.r, 1.7 * p14.r, t, 0.8); }] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['slipped', 'shower', 'steamy', 'soap', 'foot', 'crashes', 'wrist', 'crack', 'dad', 'towel', '911', 'x-ray', 'broken', 'cast', 'dry', 'plastic', 'question'], yAt: () => 1480 });
  X.sf(w(4, 'crack') - 0.02, 'pop', -12); X.sf(w(3, 'crashes') + 0.1, 'tick', -12); X.sf(w(7, 'broken') - 0.02, 'ding', -13); X.sf(w(9, 'question') + 0.1, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c9b }, beds: [[c7, c8, 'room']] });
}
