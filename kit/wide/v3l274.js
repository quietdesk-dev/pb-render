// kit/wide/v3l274.js (W6a 12-20, K2 REBUILD): s274 "What If You Took a Super Hot Shower". Old spec: v3l274.js.pre-k2. Model: v3l273.js.
// K2 rules: every person posed ONLY by the pose kit, clean cuts (no whips/pans/orbits), no same pose back to back, shower = shoulders up.
// Shots (pose): 1 bath_h stand (shoulders up) | 2 living_w fall | 3 bed_door dad armsCrossed | 4 bed_teen_b lieBed | 5 board knob | 6 bath_s stand (shoulders up) | 7 board veins |
//   8 bath_s lid sitChair | 9 living_w walk | 10 board black | 11 living_b mom handsFace | 12 insert legs up | 13 clinic_w shrug + docTool | 14 clinic_b doc talk | 15 kitchen2_b dad holdUp(bill) | 16 bed_door dad point
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { addProp } from '../lib/acts.js';
import * as B from '../lib/boards274.js';
import { legsBoard } from '../lib/boards274b.js';
import { steamy } from '../lib/boards250.js';
import { sweatDrops } from '../lib/boards204.js';
const ANG = ['bath_h', 'living_w', 'bed_door', 'bed_teen_b', 'bath_s', 'living_b', 'clinic_w', 'clinic_b', 'kitchen2_b'];
const X = await S0('s274-hot-shower-passed-out', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = REAL_CAST.guyC;
CAST.hero = { ...HE, beard: undefined, kind: 'tee', top: '#7BC043', pants: '#2F3A5A' };
CAST.mom = { ...REAL_CAST.girlC, skin: HE.skin, hairCol: HE.hairCol, hair: 'bun', glasses: '#5A3A2A', blush: 0, kind: 'sweater', top: '#E8508A', pants: '#3A3F5A', s: 0.95 };
CAST.dad = { ...REAL_CAST.guyD, skin: HE.skin, hair: 'short', hairCol: HE.hairCol, brow: undefined, beard: 'tash', glasses: '#2A2A30', age: 1, kind: 'sweater', top: '#A0522D', pants: '#3D4250', s: 1.05 };
CAST.doc = { ...REAL_CAST.docB };
// the clinic bill as a held prop (a long receipt: drawn long side along x, so it stands tall in the hand)
addProp('bill274', 12, 'h', { rot: -PI / 2, use: [-7.5, 0], band: 4, draw(g) {
  g.rotate(-PI / 2); g.beginPath(); g.roundRect(-9, -6, 18, 12, 0.6); g.fillStyle = '#FFFEF6'; g.fill(); g.lineWidth = 0.6; g.strokeStyle = '#2A2A30'; g.stroke();
  g.fillStyle = '#C8C4B8'; for (let i = 0; i < 5; i++) g.fillRect(-6 + i * 2.2, -4.4, 0.7, 8.8 - (i % 2) * 2);
  g.fillStyle = '#E8302A'; g.fillRect(5.6, -4.4, 2.2, 8.8); } });
// face / head only wrappers around a pose (arms stay the kit's)
ACTIONS.sw274 = (t, o = {}) => { const { amp = 1.6, ...r } = o, P = ACTIONS.pose(t, r); P.head += amp * 0.07 * sin(t * 3.1); P.lean += amp * 0.022 * sin(t * 2.3 + 1); return P; };
ACTIONS.cold274 = (t, o = {}) => { const P = ACTIONS.pose(t, o); P.head += 0.025 * sin(t * 41); P.lean += 0.006 * sin(t * 37); return P; };
ACTIONS.fall274 = (t, o = {}) => { const P = ACTIONS.pose(t, { ...o, pose: 'fall' }); P.ex = t < 0.5 ? 'dizzy' : 'asleep'; return P; };
ACTIONS.bill274 = (t, o = {}) => { const { shockAt = 1, ...r } = o, P = ACTIONS.pose(t, { ...r, pose: 'holdUp' }); P.ex = t < shockAt ? 'curious' : 'shocked'; P.mouth = t < shockAt ? 0.1 : 0.55; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const camOn = (p, t0, t1, z, dx = 0, dy = 1.2, k0 = 0.97, k1 = 1.04) => X.KC(t0, [[t0, p.hx + dx * p.r, p.hy + dy * p.r, z * k0], [t1, p.hx + dx * p.r, p.hy + dy * p.r, z * k1]]);
  const PS = (pose, o = {}) => ({ pose, ...o });
  const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
  const JX = (p, act, o, t0, nm = 'Hd') => (t) => { const J = X.jointAt(p, act, t - t0, o, nm), d = (ACTIONS[act](t - t0, o).dx || 0) * p.f * p.sc; return [J[0] + d, J[1]]; };
  // ---- word times ----
  const c1 = w(1, "Here's") - 0.05, cA = 1.6, c2 = w(2, 'his', 0) - 0.05, tLow = w(2, 'low'), c3 = w(2, 'his', 1) - 0.05, c4 = w(3, 'so') - 0.05, tCrank = w(3, 'cranks'), c5 = w(3, 'and') - 0.05;
  const c6 = w(4, 'the', 0) - 0.05, tOpens = w(4, 'opens'), c7 = w(4, 'and') - 0.05, tDrops = w(4, 'drops'), c8 = w(5, 'stumbles') - 0.04, c9 = w(5, 'and') - 0.06, tBlack = w(5, 'black');
  const c10 = w(6, 'his', 0) - 0.05, tProps = w(6, 'props') - 0.05, c12 = w(7, 'at') - 0.05, c13 = w(7, 'says') - 0.05;
  const tGag = w(8, 'then') - 0.05, tBill = w(8, 'bill'), c15 = w(8, 'and') - 0.05, tTurns = w(8, 'turns');
  // ---- V1 FRAME 0 (bath_h): shoulders up over the frosted glass, spray + steam, dizzy ----
  const BH = 'bath_h', o1 = PS('stand', { ex: 'dizzy' }), p1 = standOn(X, BH, 'sh', 'hero', 'sw274', o1, 1), z1 = X.headZ(p1, 480), sh1 = pt(BH, 'showerhead');
  X.shot(BH, 0, cA, { label: '1 super hot shower (shoulders up over the glass, steam, dizzy)', cam: camOn(p1, 0, cA, z1, 0, 0.9, 0.98, 1.06),
    people: [{ ...X.who('me', p1, [[-0.3, 'sw274', { ...o1, amp: 0.5 }]], { clipBelow: p1.hy + 2.6 * p1.r }), hideBelow: 'FB' }],
    fore: [(g, tl, v, t) => B.spray(g, sh1[0], sh1[1] + 20, p1.hy - 0.95 * p1.r, 2.4 * p1.r, t, 0.55), layer(BH, 'glass'), (g, tl, v, t) => { steamy(g, p1.hx - 2.2 * p1.r, p1.hy + 2.0 * p1.r, 1.7 * p1.r, t, 1); steamy(g, p1.hx + 2.2 * p1.r, p1.hy + 2.0 * p1.r, 1.7 * p1.r, t + 3, 1); }] });
  X.tops(0, cA, [(g, a, b, t) => { const h = X.jointAt(p1, 'sw274', t + 0.3, { ...o1, amp: 0.5 }, 'Hd'); B.redFlush(g, h[0], h[1], p1.rh, 0.8); sweatDrops(g, h[0], h[1], p1.rh, t, 2, 0.8); }]);
  // ---- V1b (bath_s, the stall side) "and passed out": hands up on his head, oh no, dizzy ----
  const BS1 = 'bath_s', o1b = PS('handsOnHead', { ex: 'dizzy' }), p1b = standOn(X, BS1, 'sh', 'hero', 'sw274', o1b, 1), z1b = X.headZ(p1b, 420), gT1 = pt(BS1, 'glassTop')[1], sh1b = pt(BS1, 'showerhead');
  X.shot(BS1, cA, c1, { label: '1b he sways, hands on his head', cam: camOn(p1b, cA, c1, z1b, 0.3, 1.0),
    people: [{ ...X.who('me', p1b, [[cA - 0.3, 'sw274', { ...o1b, amp: 0.6 }]], { clipBelow: gT1 + 4 }), hideBelow: 'FB' }],
    fore: [(g, tl, v, t) => { B.spray(g, sh1b[0], sh1b[1] + 20, p1b.hy - 0.95 * p1b.r, 2.2 * p1b.r, t, 0.5); steamy(g, p1b.hx, p1b.hy - 1.6 * p1b.r, 1.4 * p1b.r, t, 0.7); }] });
  // ---- V2 "passed out. Here's what happened." (living_w flash-forward): he sways, then slips back onto the rug ----
  const LW = 'living_w', o2 = PS('fall', { at: 0.4 }), p2 = slide(standOn(X, LW, 'stand', 'hero', 'fall274', o2, 1), 520), H2a = JX(p2, 'fall274', o2, 0)(0), H2b = JX(p2, 'fall274', o2, 0)(1.6);
  const x2a = min(H2a[0], H2b[0]) - 2.2 * p2.r, x2b = max(H2a[0], H2b[0]) + 2.2 * p2.r, z2 = min(X.headZ(p2, 300), 1000 / (x2b - x2a)), cx2 = (x2a + x2b) / 2, cy2 = (H2a[1] + H2b[1]) / 2 + 1.0 * p2.r;
  X.shot(LW, c1, c2, { label: '2 passed out on the living room rug (flash-forward, slips back)', cam: X.KC(c1, [[c1, cx2, cy2, z2 * 0.98], [c2, cx2, cy2, z2 * 1.04]]), people: [X.who('me', p2, [[c1 - 1, 'fall274', o2]])] });
  // ---- V3 "His dad keeps the heat so low," (bed_door): dad, arms crossed, smug, beside the thermostat going LOW ----
  const BD = 'bed_door', TH = [1360, 1120], THs = 100, ftD = pt(BD, 'footTop')[1], o3 = PS('armsCrossed', { ex: 'happy' }), p3 = X.place(BD, [1150, 984, ppm(BD, 'dadHead')], 'dad', 'pose', o3, 0.25, 1), z3 = X.headZ(p3, 400);
  const kLow = (t) => 0.5 * (1 - ss((t - tLow + 0.3) / 0.5)), cx3 = (p3.hx + TH[0]) / 2;
  X.shot(BD, c2, c3, { label: '3 his dad, arms crossed, the heat set LOW', so: { under: (g, tl, v, t) => B.thermostat(g, TH[0], TH[1], THs, kLow(t), t) },
    cam: X.KC(c2, [[c2, cx3, p3.hy + 1.0 * p3.r, z3 * 0.97], [c3, cx3, p3.hy + 0.95 * p3.r, z3 * 1.04]]), people: [{ ...X.who('dad', p3, [[c2 - 1, 'sw274', o3]], { clipBelow: ftD + 2 }), yaw: 0.4 }], fore: [layer(BD, 'foot')] });
  X.key(c2, c3, 'thermostat', () => [TH[0] - THs / 2, TH[1] - 0.63 * THs, TH[0] + THs / 2, TH[1] + 0.63 * THs]);
  // ---- V4 "his room is freezing." (bed_teen_b): in bed, shoulders and both arms out of the blanket, shivering, breath clouds ----
  const BB = 'bed_teen_b', o4 = PS('lieBed', { ex: 'worried' }), p4 = X.place(BB, 'lieHead', 'hero', 'cold274', o4, 0.25, 1), z4 = X.headZ(p4, 400);
  X.shot(BB, c3, c4, { label: '4 his room is freezing (in bed, shivering, breath clouds)', cam: X.KC(c3, [[c3, p4.hx + 0.5 * p4.r, p4.hy + 1.2 * p4.r, z4 * 0.97], [c4, p4.hx + 0.5 * p4.r, p4.hy + 1.15 * p4.r, z4 * 1.05]]),
    people: [{ ...X.who('me', p4, [[c3 - 1, 'cold274', o4]], { clipBelow: p4.hy + 1.5 * p4.r }), front: true }], fore: [layer(BB, 'blanket')] });
  X.tops(c3, c4, [(g, a, b, t) => B.breath(g, p4.hx + 0.35 * p4.r, p4.hy + 0.45 * p4.r, p4.r, t, 1, 1)]);
  // ---- V5 [board] "So he cranks the shower all the way hot" ----
  X.board(B.knobBoard, c4, c5, { label: '5 board: he cranks the shower all the way hot', bg: '#1E4FC0', o: { crank: tCrank - c4 + 0.05, skin: HE.skin }, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 930, 1.06]], false) });
  // ---- V6 "and stays in forever." (bath_s): shoulders up, head tipped back in the hot water ----
  const BS = 'bath_s', o6 = PS('stand', { ex: 'asleep' }), p6 = standOn(X, BS, 'sh', 'hero', 'sw274', o6, 1), z6 = X.headZ(p6, 380), gT = pt(BS, 'glassTop')[1], sh6 = pt(BS, 'showerhead');
  X.shot(BS, c5, c6, { label: '6 he stays in forever (steam over the stall)', cam: camOn(p6, c5, c6, z6, 0.3, 1.0),
    people: [{ ...X.who('me', p6, [[c5 - 0.3, 'sw274', { ...o6, amp: 0.6 }]], { clipBelow: gT + 4 }), hideBelow: 'FB' }],
    fore: [(g, tl, v, t) => { B.spray(g, sh6[0], sh6[1] + 20, p6.hy - 0.95 * p6.r, 2.2 * p6.r, t, 0.5); B.steamWall(g, p6.hx - 3.2 * p6.r, p6.hx - 1.3 * p6.r, gT + 0.4 * p6.r, 3.0 * p6.r, t, 1); B.steamWall(g, p6.hx + 1.3 * p6.r, p6.hx + 3.2 * p6.r, gT + 0.4 * p6.r, 3.0 * p6.r, t + 2, 1); steamy(g, p6.hx, p6.hy - 1.6 * p6.r, 1.4 * p6.r, t, 0.7); }] });
  X.tops(c5, c6, [(g, a, b, t) => { const h = X.jointAt(p6, 'sw274', t - c5 + 0.3, o6, 'Hd'); B.redFlush(g, h[0], h[1], p6.rh, 1); }]);
  // ---- V7 [board] "The heat opens up his blood vessels," ----
  X.board(B.veinBoard, c6, c7, { label: '7 board: the heat opens up his blood vessels', bg: '#FF8A5A', o: { open: tOpens - c6, drop: c7 - c6 - 0.45, skin: HE.skin }, cam: X.KC(c6, [[c6, 540, 960, 1.0], [c7, 540, 930, 1.06]], false) });
  // ---- V8 "and his blood pressure drops." (bath_s, on the closed lid): dressed, slumped, dizzy ----
  const o8 = PS('sitChair', { furn: false, ex: 'dizzy' }), q8 = seated(BS, 'loHip', 'hero', 'sw274', o8, -1), p8 = q8.p, z8 = X.headZ(p8, 380);
  X.shot(BS, c7, c8, { label: '8 his blood pressure drops (slumped on the lid, pale)', cam: camOn(p8, c7, c8, z8, -0.3, 1.2), people: [{ ...X.who('me', p8, [[c7 - 1, 'sw274', q8.o]]), yaw: 0.3 }] });
  X.tops(c7, c8, [(g, a, b, t) => { const h = X.jointAt(p8, 'sw274', t - c7, q8.o, 'Hd'); B.pale(g, h[0], h[1], p8.rh, ss((t - tDrops + 0.4) / 0.5)); sweatDrops(g, h[0], h[1], p8.rh, t, 3, 0.9); }]);
  // ---- V9 "He stumbles out to the living room," (living_w): he walks in, unsteady ----
  const W9 = PS('walk', { rate: 0.5, ex: 'dizzy' }), p9 = standOn(X, LW, 'stand', 'hero', 'sw274', W9, 1), z9 = X.headZ(p9, 420), T9 = c8 - 0.3, hx9 = (t) => JX(p9, 'sw274', W9, T9)(t)[0];
  X.shot(LW, c8, c9, { label: '9 he stumbles out to the living room', cam: X.KC(c8, [[c8, hx9(c8) + 0.4 * p9.r, p9.hy + 1.6 * p9.r, z9 * 0.97], [c9, hx9(c9) + 0.4 * p9.r, p9.hy + 1.5 * p9.r, z9 * 1.03, (u) => u]]),
    people: [{ ...X.who('me', p9, [[T9, 'sw274', { ...W9, amp: 2.2 }]]), yaw: 0.3 }] });
  // ---- V10 [board] "and everything goes black." ----
  X.board(B.blackBoard, c9, c10, { label: '10 board: everything goes black', bg: '#5A2AC8', diagram: false, o: { black: tBlack - c9 }, cam: X.KC(c9, [[c9, 540, 960, 1.0], [c10, 540, 960, 1.04]], false) });
  X.shake(tBlack + 0.05, 16, 0.3);
  // ---- V11 "His mom finds him on the rug" (living_b): mom behind the couch, hands on her cheeks, shocked ----
  const LB = 'living_b', o11 = PS('handsFace', { ex: 'shocked' }), p11 = standOn(X, LB, 'behind', 'mom', 'pose', o11, 1), z11 = X.headZ(p11, 440);
  X.shot(LB, c10, tProps, { label: '11 his mom finds him (hands to her cheeks)', cam: camOn(p11, c10, tProps, z11, 0.2, 0.45), people: [{ ...X.who('mom', p11, [[c10 - 1, 'pose', o11]]), yaw: 0.3 }], fore: [layer(LB, 'couch')] });
  // ---- V12 insert "and props his legs up on the couch." (his mom's hands lift his legs onto the couch) ----
  X.board(legsBoard, tProps, c12, { label: '12 insert: mom lifts his legs onto the couch', bg: '#6A34D8', diagram: false, o: { at: 0.2, pants: CAST.hero.pants, skin: CAST.mom.skin, sleeve: CAST.mom.top }, cam: X.KC(tProps, [[tProps, 540, 960, 1.0], [c12, 540, 960, 1.05]], false) });
  X.key(tProps, c12, 'legs', () => [0, 800, 1080, 1300]);
  // ---- V13 "At the clinic, the doctor" (clinic_w two-shot): he sits on the exam table, a sheepish shrug; the doctor holds up a penlight ----
  const CC = 'clinic_w', o13a = PS('shrug', { ex: 'sad' }), o13d = PS('docTool', { prop: 'penlight' }), q13p = seated(CC, 'patHip', 'hero', 'sw274', o13a, 1), q13d = seated(CC, 'docHip', 'doc', 'sw274', o13d, -1), pa = q13p.p, pd = q13d.p;
  const z13 = X.headZ(pa, 260), cx13 = (pa.hx - pa.r + pd.hx + pd.r) / 2, cy13 = (pa.hy + pd.hy) / 2 + 1.2 * pa.r;
  X.shot(CC, c12, c13, { label: '13 at the clinic (wide): he shrugs, the doctor with a penlight', cam: X.KC(c12, [[c12, cx13, cy13, z13 * 0.98], [c13, cx13, cy13 - 10, z13 * 1.03]]),
    people: [X.who('doc', pd, [[c12 - 1, 'sw274', q13d.o]]), { ...X.who('me', pa, [[c12 - 1, 'sw274', q13p.o]]), yaw: 0.5 }] });
  // ---- V14 "says the hot water made him faint." (clinic_b): the doctor explains, open-palm gestures ----
  const KB = 'clinic_b', o14 = PS('talk', { beats: [0.4, 1.3, 2.2] }), q14 = seated(KB, 'docHip', 'doc', 'sw274', o14, -1), p14 = q14.p, z14 = X.headZ(p14, 420);
  X.shot(KB, c13, tGag, { label: '14 the doctor: the hot water made him faint', cam: camOn(p14, c13, tGag, z14, -0.3, 1.3), people: [{ ...X.who('doc', p14, [[c13 - 0.4, 'sw274', q14.o]]), yaw: -0.3 }] });
  // ---- V15 THE GAG "Then his dad sees the clinic bill" (kitchen2_b): seated, the long bill held up, jaw drops on 'bill' ----
  const K2B = 'kitchen2_b', o15 = PS('holdUp', { prop: 'bill274', furn: false, shockAt: tBill - tGag }), q15 = seated(K2B, 'seatHip', 'dad', 'bill274', o15, 1), p15 = q15.p, z15 = X.headZ(p15, 420);
  X.shot(K2B, tGag, c15, { label: '15 gag: dad sees the clinic bill (jaw drops)', cam: X.KC(tGag, [[tGag, p15.hx + 0.4 * p15.r, p15.hy + 1.3 * p15.r, z15 * 0.98], [c15, p15.hx + 0.4 * p15.r, p15.hy + 1.25 * p15.r, z15 * 1.06]]),
    people: [{ ...X.who('dad', p15, [[tGag - 1, 'bill274', q15.o]]), yaw: 0.35 }], fore: [layer(K2B, 'mid')] });
  // ---- V16 "and turns the heat all the way up." (bed_door): dad reaches to the thermostat, the dial goes LOW -> MAX ----
  const o16 = PS('point', { ex: 'determined' }), p16 = X.place(BD, [1150, 984, ppm(BD, 'dadHead')], 'dad', 'pose', o16, 0.25, 1), z16 = X.headZ(p16, 420), kUp = (t) => ss((t - tTurns + 0.1) / 0.7), cx16 = (p16.hx + TH[0]) / 2;
  X.shot(BD, c15, END, { label: '16 dad turns the heat all the way up (MAX)', so: { under: (g, tl, v, t) => B.thermostat(g, TH[0], TH[1], THs, kUp(t), t) },
    cam: X.KC(c15, [[c15, cx16, p16.hy + 1.0 * p16.r, z16 * 0.98], [END, cx16, p16.hy + 0.95 * p16.r, z16 * 1.07]]), people: [{ ...X.who('dad', p16, [[c15 - 1, 'sw274', { ...o16, amp: 1.2, ex: 'determined' }], [tTurns + 0.35, 'sw274', { ...o16, amp: 1.2, ex: 'happy' }]], { clipBelow: ftD + 2 }), yaw: 0.45 }], fore: [layer(BD, 'foot')] });
  X.key(c15, END, 'thermostat', () => [TH[0] - THs / 2, TH[1] - 0.63 * THs, TH[0] + THs / 2, TH[1] + 0.63 * THs]);
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['super', 'hot', 'shower', 'passed', 'out', 'dad', 'heat', 'low', 'freezing', 'cranks', 'forever', 'blood', 'vessels', 'pressure', 'drops', 'stumbles', 'black', 'mom', 'rug', 'legs', 'couch', 'clinic', 'doctor', 'faint', 'bill', 'all', 'way', 'up'], yAt: () => 1480 });
  X.sf(tLow, 'tick', -14); X.sf(tCrank + 0.05, 'sizzle', -16); X.sf(tBlack + 0.05, 'thump', -8); X.sf(c2 + 0.1, 'thump', -11); X.sf(tProps + 0.5, 'thump', -13); X.sf(tGag, 'lowhit', -9); X.sf(tTurns + 0.6, 'beep', -14);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[c2, c4, 'room'], [c10, c12, 'room'], [c12, tGag, 'ward']] });
}
