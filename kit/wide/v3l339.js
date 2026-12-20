// kit/wide/v3l339.js (W8e 12-20, K2/K3): s339 "What If You Fell Out of Bed". Poses ONLY from the K2/K3 pose kit (the wrapper changes only head/face), clean cuts (no pans, no orbits; slow pushes only),
// no same pose back to back, no framing used twice, no two boards in a row, objects have no faces. A TEEN hero (guyA, tee: "his mom"); mom = girlE (same skin, gray hair, older build); doctor = docA; friend = guyB.
// Models: v3l313.js (bed_teen_s_dark fall, car, er2_a), v3l333.js, v3l310.js. Sleep beats = eyes CLOSED (ex 'asleep'), the fall starts before the cut.
// Shots (who: pose): 1a bed_teen_s hero fall (frame 0, wide) | 1b er2_a hero winceHand (flash-forward) | 2a living_a hero holdUp pad | 2b bed_teen_a_dark hero sitChair asleep + Zzz |
//   3b bed_teen_s_dark hero fall (wide, other side) | 3c bed_teen_b_dark empty mattress insert | 4 board arm bone cracks | 5a bed_door mom run | 5b bed_teen_s hero sitChair pain | 6a car_s mom drive | 6b car_ps hero armSling talk |
//   7a er_adult_a hero lieBed | 7b er_adult_b doc holdUp x-ray (clean break) | 8 living_a hero armSling + friend talk | 9a living_b_day hero talk (Skydiving) | 9b living_b_day mom walks behind the couch |
//   9c living_c_day hero armSling BIG, deadpan (the punchline, "He fell out of bed.").
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carSeat, carDriver, carRider, standOn, ACTIONS, CAST } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards339.js';
const ANG = ['bed_teen_s', 'er2_a', 'living_a', 'bed_teen_a_dark', 'bed_teen_b_dark', 'bed_teen_s_dark', 'bed_door', 'car_s', 'car_ps', 'er_adult_a', 'er_adult_b', 'living_b_day', 'living_c_day'];
const X = await S0('s339-fell-out-of-bed', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyA, kind: 'tee', top: '#4C8DE8', pants: '#2F3A5A', s: 0.97 };   // a TEEN ("his mom"): no beard, no bald head, no glasses
CAST.hero = HE;
CAST.mom = { ...REAL_CAST.girlE, skin: HE.skin, hair: 'bun', hairCol: '#B4B0A8', brow: '#8E8A84', age: 1, kind: 'sweater', top: '#7A3F6A', pants: '#3D4250', s: 1.08 };   // clearly older: gray hair, a heavier build, same skin tone as her son
CAST.doc = { ...REAL_CAST.docA };
CAST.friend = { ...REAL_CAST.guyB, kind: 'tee', top: '#2FB36A', s: 0.97 };
const PS = (pose, o = {}) => ({ pose, ...o });
const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
// the wrapper: only face / head (a small sway, an optional later face)
ACTIONS.sw339 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (ex2 && t >= exAt) P.ex = ex2; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const cc = (x, y, z) => [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z];
  const push = (t0, t1, x, y, z, k = 1.05) => { const a = cc(x, y, z), b = cc(x, y, z * k); return X.KC(t0, [[t0, ...a], [t1, ...b]]); };
  const midAt = (p, R, f, T, tm, C) => slide(p, C - (ACTIONS.sw339(tm - T, R).dx || 0) * f * p.sc - p.hx);   // the walker/runner stands at C at time tm
  // ---- cut times (every cut sits on a word) ----
  const c1 = w(1, 'bed'), c2 = L0(2), c2b = w(2, 'then') - 0.05, c3 = L0(3), c3b = w(3, 'he') - 0.05, c3c = w(3, 'mattress') - 0.15, c4 = L0(4), c5 = L0(5), c5b = w(5, 'and') - 0.05, c6 = L0(6), c6b = w(6, 'he') - 0.05,
    c7 = L0(7), c7b = w(7, 'xray') - 0.05, c8 = L0(8), c9 = L0(9), c9b = w(9, 'His') - 0.05, c9c = w(9, 'fell') - 0.3;
  // ---------- 1a FRAME 0 "This guy fell out of bed" (bed_teen_s, wide): he is already tumbling off the bed, eyes shut ----------
  const BS = 'bed_teen_s', o1 = PS('stand'), o1f = PS('fall', { ex: 'asleep', ex2: 'pain', exAt: 0.7, stay: 1, at: 0.05 }), p1 = X.place(BS, 'head', 'hero', 'sw339', o1, 0.25, -1), z1 = X.headZ(p1, 300);
  X.shot(BS, 0, c1, { label: '1a he fell out of bed (frame 0: bedroom wide, he tumbles off the bed onto the floor)', cam: X.KC(0, [[0, ...cc(p1.hx, p1.hy + 2.3 * p1.r, z1 * 0.97)], [c1, ...cc(p1.hx, p1.hy + 2.7 * p1.r, z1 * 1.0)]]),
    people: [X.who('me', p1, [[-0.3, 'sw339', o1f]])] });
  // ---------- 1b "and needed the ER. Here's why." (er2_a): flash-forward, he sits on the ER bed, holding his hurt arm ----------
  const EA = 'er2_a', o2 = PS('winceHand', { seated: 1, furn: false, bed: 1, at: 0.1, ex: 'pain', sw: 0.3 }), q20 = X.place(EA, 'head', 'hero', 'sw339', o2, 0.25, 1), hd2 = pt(EA, 'head'), p2 = X.place(EA, [hd2[0] - 0.4 * q20.r, hd2[1] - 1.7 * q20.r, ppm(EA, 'head')], 'hero', 'sw339', o2, 0.25, 1), z2 = X.headZ(p2, 300);
  (SE[EA] = SE[EA] || []).push(clinicSeat(X, { p: p2, act: 'sw339', o: o2 }));
  X.shot(EA, c1, c2, { label: '1b and needed the ER (flash-forward: he sits on the ER bed, wincing, holding his hurt arm)', cam: push(c1, c2, p2.hx + 0.3 * p2.r, p2.hy + 1.3 * p2.r, z2 * 0.97, 1.05),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw339', o2]]), yaw: 0.3 }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- 2a "He games late into the night," (living_a): on the couch, a game controller up, thumbs busy ----------
  const LA = 'living_a', o3 = PS('holdUp', { prop: 'pad339', seated: 1, furn: false, at: 0.1, ex: 'focus', sw: 0.6 }), q3 = seated(LA, 'couchHip', 'hero', 'sw339', o3, 1), p3 = q3.p, z3 = X.headZ(p3, 300);
  X.shot(LA, c2, c2b, { label: '2a he games late into the night (living room: on the couch, controller up, focused)', cam: push(c2, c2b, p3.hx + 0.3 * p3.r, p3.hy + 1.5 * p3.r, z3, 1.05), people: [X.who('me', p3, [[c2 - 1, 'sw339', q3.o]])], fore: [layer(LA, 'table')] });
  // ---------- 2b "then finally falls asleep. In the middle of a dream," (bed_teen_a_dark): he sits on the bed edge, eyes shut, head nodding; Z's float up ----------
  const BA = 'bed_teen_a_dark', o4 = PS('sitChair', { seated: 1, furn: false, at: 0.1, ex: 'asleep', sw: 2.2 }), q4 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw339', o4, 1), p4 = q4.p, z4 = X.headZ(p4, 300);
  X.shot(BA, c2b, c3b, { label: '2b then finally falls asleep, in the middle of a dream (bedroom at night: on the bed edge, eyes shut, head nodding, Z letters float up)', cam: push(c2b, c3b, p4.hx + 0.4 * p4.r, p4.hy + 1.3 * p4.r, z4 * 0.97, 1.06), people: [X.who('me', p4, [[c2b - 0.3, 'sw339', q4.o]])],
    fore: [layer(BA, 'mid'), (g, tl, v, t) => { const H = X.jointAt(p4, 'sw339', t - (c2b - 0.3), q4.o, 'Hd'); B.zzz339(g, H[0], H[1], p4.rh || p4.r, p4.f, t - c2b, ss((t - c2b - 0.5) / 0.3)); }] });
  // ---------- 3b "he rolls right off the" (bed_teen_s_dark, wide, the other side): he tumbles off the bed ----------
  const BSD = 'bed_teen_s_dark', o6 = PS('stand'), o6f = PS('fall', { ex: 'asleep', ex2: 'shocked', exAt: 0.75, stay: 1, at: 0.05 }), p6 = X.place(BSD, 'head', 'hero', 'sw339', o6, 0.25, 1), z6 = X.headZ(p6, 300);
  X.shot(BSD, c3b, c3c, { label: '3b he rolls right off (dark bedroom wide, from the other side: he tumbles off the bed onto the rug)', cam: X.KC(c3b, [[c3b, ...cc(p6.hx, p6.hy + 2.4 * p6.r, z6 * 0.88)], [c3c, ...cc(p6.hx, p6.hy + 2.8 * p6.r, z6 * 0.9)]]),
    people: [X.who('me', p6, [[c3b - 0.2, 'sw339', o6f]])] });
  // ---------- 3c "the mattress." (bed_teen_b_dark): the empty mattress, the blanket thrown back ----------
  const BD2 = 'bed_teen_b_dark', lh = pt(BD2, 'lieHead'), lc = pt(BD2, 'lieChest');
  X.shot(BD2, c3c, c4, { label: '3c the mattress (insert: the empty bed, the pillow dented, the blanket thrown back; no one in it)', cam: X.KC(c3c, [[c3c, ...cc((lh[0] + lc[0]) / 2, (lh[1] + lc[1]) / 2 + 40, 1.0)], [c4, ...cc((lh[0] + lc[0]) / 2, (lh[1] + lc[1]) / 2 + 40, 1.1)]]), people: [], fore: [layer(BD2, 'blanket')] });
  // ---------- 4 [board] "He lands on his arm, and something cracks." ----------
  X.board(B.armBoard339, c4, c5, { label: '4 board: the arm bones on a deep-blue board, the forearm snaps with a crack and sparks', bg: '#08142B', diagram: false, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 975, 1.05]], false) });
  // ---------- 5a "His mom runs in," (bed_door): mom runs in through the doorway, scared ----------
  const BD = 'bed_door', R5 = PS('run', { rate: 0.1, ex: 'scared', sw: 0.1 }), T5 = c5 - 0.3, p7 = midAt(X.place(BD, 'momHead', 'mom', 'sw339', PS('stand'), 0.25, -1), R5, -1, T5, (c5 + c5b) / 2, 660), z7 = X.headZ(p7, 320);
  X.shot(BD, c5, c5b, { label: '5a his mom runs in (bedroom door: mom runs in, scared, behind the footboard)', cam: push(c5, c5b, 690, p7.hy + 1.5 * p7.r, z7 * 0.95, 1.04), people: [X.who('mom', p7, [[T5, 'sw339', R5]])], fore: [layer(BD, 'foot')] });
  // ---------- 5b "and he can't lift his arm." (bed_teen_s): on the bed edge, the hurt arm hangs low, pain ----------
  const o8 = PS('sitChair', { seated: 1, furn: false, at: 0.1, ex: 'pain', sw: 0.5 }), q8 = seated(BS, 'seat', 'hero', 'sw339', o8, 1), p8 = q8.p, z8 = X.headZ(p8, 300);
  X.shot(BS, c5b, c6, { label: "5b and he can't lift his arm (bed edge: close, the arm hangs low, he winces)", cam: push(c5b, c6, p8.hx + 0.4 * p8.r, p8.hy + 1.3 * p8.r, z8 * 0.97, 1.05), people: [X.who('me', p8, [[c5b - 1, 'sw339', q8.o]])] });
  // ---------- 6a "In the car," (car_s): mom at the wheel in profile, rushing ----------
  const CS = 'car_s', qS = sit(CS, carDriver(X, CS, 'mom', 1, { steer: 0.5, shake: 1, ex: 'worried' })), pS = qS.p, z9 = X.headZ(pS, 300);
  X.shot(CS, c6, c6b, { label: '6a in the car (mom at the wheel in profile, rushing)', cam: push(c6, c6b, pS.hx + 0.9 * pS.r * pS.f, pS.hy + 1.5 * pS.r, z9 * 0.98, 1.05), people: [X.who('mom', pS, [[c6 - 1, qS.act, qS.o]])], fore: [layer(CS, 'console')] });
  // ---------- 6b "he holds his arm and tries to explain." (car_ps): the arm held across his chest, the free hand explaining ----------
  const CP = 'car_ps', o10 = PS('armSling', { seated: 1, talk: 1, ex: 'worried', sw: 0.3 }), q10 = sit(CP, carRider(X, CP, 'hero', -1, 'sw339', o10, 'pHip')), p10 = q10.p, z10 = X.headZ(p10, 300);
  X.shot(CP, c6b, c7, { label: '6b he holds his arm and tries to explain (car, passenger seat: the hurt arm held against him, the free hand explaining)', cam: push(c6b, c7, p10.hx - 0.2 * p10.r, p10.hy + 1.3 * p10.r, z10 * 0.95, 1.05), people: [X.who('me', p10, [[c6b - 1, 'sw339', q10.o]])] });
  // ---------- 7a "At the ER," (er_adult_a): lying in the ER bed, pained ----------
  const EAA = 'er_adult_a', o11 = PS('lieBed', { ex: 'pain', ex2: 'worried', exAt: 0.6 }), p11 = X.place(EAA, 'head', 'hero', 'sw339', o11, 0.25, 1), z11 = X.headZ(p11, 300);
  X.shot(EAA, c7, c7b, { label: '7a at the ER (ER bed: lying down, pained)', cam: push(c7, c7b, ...[p11.hx + 0.5 * p11.r, p11.hy + 0.5 * p11.r, z11 * 0.98], 1.05),
    people: [{ ...X.who('me', p11, [[c7 - 1, 'sw339', o11]], { clipBelow: p11.hy + 0.95 * p11.r }), front: true }], fore: [layer(EAA, 'blanket'), layer(EAA, 'rails')] });
  // ---------- 7b "the X-ray shows a clean break." (er_adult_b): the doctor holds up the X-ray film: the bone snapped clean ----------
  const EB = 'er_adult_b', o12 = PS('holdUp', { prop: 'xray339', at: 0.1, ex: 'focus', sw: 0.2 }), p12 = X.place(EB, 'doc', 'doc', 'sw339', o12, 0.25, 1), z12 = X.headZ(p12, 300);
  X.shot(EB, c7b, c8, { label: '7b the X-ray shows a clean break (ER: the doctor holds up the X-ray film, the bone snapped in two)', cam: push(c7b, c8, p12.hx + 0.1 * p12.r, p12.hy + 1.8 * p12.r, z12, 1.05),
    people: [X.who('doc', p12, [[c7b - 1, 'sw339', o12]], { clipBelow: pt(EB, 'bedEdge')[1] })], fore: [layer(EB, 'mid')] });
  // ---------- 8 "A friend visits and asks how it happened." (living_a, two-shot): the friend asks, he sits with his arm in a sling ----------
  const o13 = PS('armSling', { seated: 1, furn: false, ex: 'flat', sw: 0.3 }), o13f = PS('talk', { seated: 1, furn: false, beats: [0.4, 1.1, 1.8], at: 0.1, ex: 'curious', sw: 0.2 });
  const q13 = seated(LA, 'couchHip', 'hero', 'sw339', o13, 1), q13f = seated(LA, 'couchHip2', 'friend', 'sw339', o13f, -1), p13 = q13.p, p13f = q13f.p;
  const z13 = min(X.headZ(p13, 300), 1080 / (abs(p13.hx - p13f.hx) + 3.4 * p13.r)), cx13 = (p13.hx + p13f.hx) / 2, cy13 = (p13.hy + p13f.hy) / 2 + 0.9 * p13.r;
  X.shot(LA, c8, c9, { label: '8 a friend visits and asks how it happened (living room, two-shot: the friend asks, he sits with his arm in a sling)', cam: push(c8, c9, cx13, cy13, z13, 1.04),
    people: [X.who('friend', p13f, [[c8 - 1, 'sw339', q13f.o]]), X.who('me', p13, [[c8 - 1, 'sw339', q13.o]])], fore: [layer(LA, 'table')] });
  // ---------- 9a 'He says, "Skydiving."' (living_b_day): he brags, free hand sweeping ----------
  const LB = 'living_b_day', o14 = PS('talk', { seated: 1, furn: false, beats: [0.3, 0.9, 1.5], at: 0.1, ex: 'proud', sw: 0.2 }), q14 = seated(LB, 'couchHip', 'hero', 'sw339', o14, 1), p14 = q14.p, z14 = X.headZ(p14, 300);
  X.shot(LB, c9, c9b, { label: '9a he says Skydiving (the other side of the room: he brags, hands sweeping, proud)', cam: push(c9, c9b, p14.hx + 0.3 * p14.r, p14.hy + 1.5 * p14.r, z14, 1.05), people: [X.who('me', p14, [[c9 - 1, 'sw339', q14.o]])], fore: [layer(LB, 'couch')] });
  // ---------- 9b "His mom walks in and says," (living_b_day): mom walks in behind the couch, deadpan ----------
  const R15 = PS('walk', { rate: 0.35, ex: 'flat', swing: 0.3, sw: 0.1 }), T15 = c9b - 0.3, p15 = midAt(standOn(X, LB, 'behind', 'mom', 'sw339', PS('stand'), 1), R15, 1, T15, (c9b + c9c) / 2, 840), z15 = X.headZ(p15, 300);
  X.shot(LB, c9b, c9c, { label: '9b his mom walks in (living room: mom walks in behind the couch, deadpan)', cam: push(c9b, c9c, 840, p15.hy + 1.6 * p15.r, z15 * 0.95, 1.04), people: [X.who('mom', p15, [[T15, 'sw339', R15]])], fore: [layer(LB, 'couch')] });
  // ---------- 9c THE PUNCHLINE '"He fell out of bed."' (living_c_day): he sits BIG in the armchair, the arm in a sling, deadpan ----------
  const YD = 'living_c_day', o16 = PS('armSling', { seated: 1, furn: false, ex: 'flat', ex2: 'sad', exAt: 0.8, sw: 0.3 }), q16 = seated(YD, 'armHip', 'hero', 'sw339', o16, -1), p16 = q16.p, z16 = X.headZ(p16, 320);
  X.shot(YD, c9c, END, { label: '9c PUNCHLINE: "He fell out of bed." (armchair: he sits BIG, his arm in a sling, deadpan, caught)', cam: push(c9c, END, p16.hx, p16.hy + (960 - 1180) / z16, z16 * 0.97, 1.04),
    people: [X.who('me', p16, [[c9c - 1, 'sw339', q16.o]])], fore: [layer(YD, 'arm')] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['bed', 'ER', 'games', 'night', 'asleep', 'dream', 'mattress', 'arm', 'cracks', 'mom', 'car', 'X-ray', 'break', 'friend', 'Skydiving', 'fell'], yAt: (t) => (t >= c9c ? 1560 : 1480) });
  X.sf(c3b + 0.55, 'thump', -8); X.sf(w(4, 'cracks') - 0.05, 'pop', -9); X.sf(w(5, 'runs') + 0.1, 'thump', -12); X.sf(c7b + 0.1, 'ding', -12); X.sf(w(9, 'skydiving') - 0.05, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c9b }, beds: [[c7, c8, 'ward']] });
}
