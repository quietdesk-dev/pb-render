// kit/wide/v3l206p.js (U1 PILOT 12-17: s206 rebuilt with the 12-17 fixes: an ORBIT (living_orb) instead of the couch cut pair, no same views, nothing clipped,
// sound rules + the music bed v2 from short.js, side shoulders, the swimming-pool ending). Was: kit/wide/v3l206.js (s206 "What If You Held In Your Pee All Night", B8 night build 2026-12-17). Shot list: Videos\Powerbound\shorts-v3\READY-1217\s206-SHOTLIST.md.
// Real-people look (real.js). Library sets only: yard_*_dusk (the party; the bathroom line at the back door), kitchen2_i_night, living_a/w (2 a.m.), bed_teen_b, er_alt_a/b, hall_b.
// Boards in kit/lib/boards206.js (balloon fill/pop, 2 a.m. clock, the water-tower gag). Every cut hangs on a word time from the cloud take (timeline.json, exact words).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf } from './people.js';
// U1: both hands on the belly (the choke base put the near hand over his eyes once the body tips: FACE ZONE)
const bellyHands = (P) => { const S = shoulderOf(P), l = P.lean, B = [P.rx + 0.4 * (S[0] - P.rx) + 16 * Math.cos(l), P.ry + 0.4 * (S[1] - P.ry) + 16 * Math.sin(l)]; reach(P, 'F', B, 0); reach(P, 'B', [B[0] - 6, B[1] + 6], 0); return P; };
import * as B6 from '../lib/boards206p.js';
const ANG = ['yard_b_dusk', 'er_alt_a', 'living_b_party', 'kitchen2_i_night', 'living_a', 'living_w', 'living_orb', 'bed_teen_b', 'er_alt_b', 'hall_b'];
const X = await S0('s206p-held-in-pee', ANG);
const { sin, cos, max, min, PI, abs } = Math;
// the cast: the hero (guyD look: bald, beard, glasses) in a lime party tee; flushed once the fever starts. Party friends, a doctor.
CAST.pee = { ...REAL_CAST.guyD, kind: 'tee', top: '#6CC24A', pants: '#2A2E5A' };
CAST.peeHot = { ...CAST.pee, skin: '#F0A088' };
CAST.q1 = { ...REAL_CAST.girlB }; CAST.q2 = { ...REAL_CAST.guyE }; CAST.q3 = { ...REAL_CAST.girlA }; CAST.pal = { ...REAL_CAST.guyC };
CAST.surg = { ...REAL_CAST.docA, kind: 'scrubs', top: '#4A8AD8', pants: '#3A6AB8' };
// acts: the pee-line squirm (cup in hand), the roll off the couch, the slam onto the table, the doctor rushing in
ACTIONS.wait206 = (t, o = {}) => { const P = o.cup ? ACTIONS.hold(t, { prop: 'cup' }) : ACTIONS.calmWatch(t, {}); P.ry -= 3 * abs(sin(t * 6.5)); P.rx += 1.2 * sin(t * 6.5); P.lean += 0.04 * sin(t * 3.2); P.ex = o.ex || 'pain'; return P; };
ACTIONS.roll206 = (t, o = {}) => { const P = ACTIONS.fadeOut(t, { ...o, at: -2 }), k = ss((t - (o.at ?? 0)) / 0.6); P.lean += 1.2 * k; P.rx += 14 * k; P.head += 0.3 * k; P.ex = k > 0.25 ? 'shocked' : 'tired'; P.mouth = 0.6 * k; return bellyHands(P); };
ACTIONS.slam206 = (t, o = {}) => { const P = ACTIONS.fadeOut(t, { ...o, at: -2 }), k = ss((t - (o.at ?? 0)) / 0.22); P.lean += 0.88 * k; P.rx += 10 * k; P.head += 0.4 * k; P.ex = k > 0.5 ? 'pain' : 'tired'; P.mouth = 0.5 * k; return bellyHands(P); };
ACTIONS.thud206 = (t, o = {}) => { const P = ACTIONS.bedHead(t, { exAt: [[0, o.ex || 'shocked'], [0.35, 'pain']] }), k = ss((t - (o.at ?? 0)) / 0.16); P.ry -= 30 * (1 - k); P.head += 0.35; return P; };
ACTIONS.rush206 = (t, o = {}) => { const T0 = o.arrive ?? 0.35; if (t < T0) { const P = ACTIONS.run(t, {}); P.dx = (t - T0) * 200; P.ex = 'scared'; return P; } const P = ACTIONS.point(t - T0, {}); P.ex = 'scared'; P.mouth = 0.5; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const hand = (p, act, o, t0) => (t) => X.jointAt(p, act, t - t0, o, 'CF');
  // word times (cloud take, exact)
  const tAlmost = w(1, 'almost') - 0.05, tHere = w(1, "Here's") - 0.05, tParty = w(2, 'party') - 0.06, tAnd2 = w(2, 'and') - 0.04, tL3 = w(3, 'His') - 0.05, tBut = w(3, 'but') - 0.05;
  const tL4 = w(4, 'At') - 0.05, tHe4 = w(4, 'he') - 0.05, tThen = w(5, 'Then') - 0.05, tRolls = w(5, 'rolls'), tOnto = w(5, 'onto') - 0.09, tTable = w(5, 'table');
  const tL6 = w(6, 'His') - 0.05, tBursts = w(6, 'bursts'), tLeaks = w(6, 'leaks'), tInto6 = w(6, 'into') - 0.04, tL7 = w(7, 'By') - 0.04, tL8 = L0(8), tDoc = w(8, 'doctors') - 0.04, tSurg = w(8, 'surgery') - 0.04;
  const tL9 = w(9, 'bladder') - 0.14, tTwo = w(9, 'two'), tGag = w(9, 'This') - 0.05;
  // ---------- V1 frame 0: him in the bathroom line at the back door (BATHROOM sign), red cup, squirming, sweating (yard_b_dusk) ----------
  const YB = 'yard_b_dusk', hdY = 0.89, qPos = [[0.72, 2.42, 'q2'], [1.0, 2.2, 'q3']], doorP = pt(YB, 'door');
  const pH = X.place(YB, [1.3, hdY, 1.95], 'pee', 'wait206', {}, 0.25, 1), zH = X.headZ(pH, 420);
  const Q = qPos.map(([x, z, who], i) => ({ who, p: X.place(YB, [x, hdY, z], who, 'wait206', { ex: i === 1 ? 'tired' : 'pain' }, 0.25, 1) }));
  const lineFolk = (t0) => [...Q.map((q, i) => ({ ...X.who('q' + i, q.p, [[t0 - 1 - i * 0.3, 'wait206', { ex: i === 1 ? 'tired' : 'pain' }]]), yaw: 0.5 })), X.who('me', pH, [[t0 - 1, 'wait206', {}]])];
  const cyIn = (cy, z) => min(cy, 2880 - 960 / z - 220);   // keep the view inside the plate bottom (KC does not clamp y here: black bar in st3/st4)
  const q1p = Q[0].p, cx1 = (pH.hx - 1.1 * pH.r + q1p.hx + 1.1 * q1p.r) / 2, z1 = min(zH * 1.04, 1080 / (q1p.hx + 1.3 * q1p.r - pH.hx + 1.4 * pH.r));
  const cupAt = (p, act, o, t0) => (g, tl, v, t) => { const h = X.jointAt(p, act, t - t0, o, 'CF'); B6.redCup(g, h[0], h[1] - 0.25 * p.r, p.r / 95, 0.05 * sin(t * 3)); };
  const sign = (g, tl, v, t) => B6.bathSign(g, doorP[0] - 70, doorP[1] - 600, 1.0, t);
  X.shot(YB, 0, tAlmost, { label: '1 he is in the bathroom line, holding it', cam: X.KC(0, [[0, cx1, pH.hy + 1.0 * pH.r, z1], [tAlmost, cx1 - 0.2 * pH.r, pH.hy + 0.95 * pH.r, z1 * 1.06]]),
    people: lineFolk(0), fore: [sign, cupAt(pH, 'wait206', {}, -1), (g, tl, v, t) => B6.sweatDrops(g, pH.hx, pH.hy, pH.rh, t, 3)] });
  // ---------- V2 almost died: flash-forward to the ER bed, the monitor alarm flashing ----------
  const EA = 'er_alt_a', pE = X.place(EA, [0, 0.93, -2.27], 'peeHot', 'sleepHead', { at: 99 }, 0.25, 1), zE = X.headZ(pE, 400), monA = pt(EA, 'monitor');
  const erMe = (t0, act = 'sleepHead', o = { at: 99 }) => ({ ...X.who('me', pE, [[t0, act, o]], { clipBelow: pE.hy + pE.r * 0.95 }), front: true });
  X.whip(tAlmost, { dx: 150 });
  X.shot(EA, tAlmost, tHere, { label: '2 almost died (ER flash-forward)', so: { alarm: 1 }, cam: X.KC(tAlmost, [[tAlmost, pE.hx - 0.5 * pE.r, pE.hy + 1.1 * pE.r, zE * 0.92], [tHere, pE.hx - 0.4 * pE.r, pE.hy + 0.95 * pE.r, zE * 1.08]]),
    people: [erMe(tAlmost - 2)], fore: [layer(EA, 'blanket'), layer(EA, 'rails'), (g, tl, v, t) => B6.sweatDrops(g, pE.hx, pE.hy, pE.rh, t, 2)] });
  // ---------- V3 here's what happened: the party inside (balloons, the banner), he and a friend dance behind the couch, cup in hand ----------
  const YW = 'living_b_party', mw = standOn(X, YW, 'behind', 'pee', 'wait206', { ex: 'happy' }, 1), fw = X.place(YW, [-0.36, 0.83, -1.12], 'pal', 'calmCheer', {}, 0.25, 1), zW = X.headZ(mw, 330), cxW = (fw.hx + mw.hx) / 2, hipW = X.jointAt(mw, 'wait206', 0, {}, 'H')[1] + 0.3 * mw.r;
  X.whip(tHere, { dx: -150 });
  X.shot(YW, tHere, tParty, { label: '3 the party (he dances, cup in hand)', cam: X.KC(tHere, [[tHere, cxW, mw.hy + 1.3 * mw.r, zW * 0.96], [tParty, cxW, mw.hy + 1.25 * mw.r, zW * 1.03]]),
    people: [{ ...X.who('pal', fw, [[tHere - 1, 'calmCheer', {}]], { clipBelow: hipW }), yaw: 0.4 }, X.who('me', mw, [[tHere - 1, 'wait206', { ex: 'happy' }]], { clipBelow: hipW })], fore: [layer(YW, 'couch'), cupAt(mw, 'wait206', { ex: 'happy' }, tHere - 1)] });
  // ---------- V4 the bathroom line is huge: the whole line to the door, push to him at the back ----------
  X.whip(tParty, { dx: 150 });
  const cxL = (pH.hx + doorP[0]) / 2, zL = max(0.8, 1080 / (abs(doorP[0] - pH.hx) + 4.0 * pH.r));
  X.shot(YB, tParty, tAnd2, { label: '4 the bathroom line is huge', cam: X.KC(tParty, [[tParty, cx1, pH.hy + 1.0 * pH.r, z1 * 0.97], [tParty + 1.0, cx1 - 0.3 * pH.r, pH.hy + 1.0 * pH.r, z1 * 1.02], [tAnd2, pH.hx + 1.7 * pH.r, pH.hy + 1.0 * pH.r, zH * 0.9]]),
    people: lineFolk(tParty), fore: [sign, cupAt(pH, 'wait206', {}, tParty - 1)] });
  // ---------- V5 and he keeps drinking: behind the kitchen island at night, he chugs another cup ----------
  const KI = 'kitchen2_i_night', DR = { prop: 'cup' }, clipK = pt(KI, 'islandBack')[1] - 4, pK0 = X.place(KI, 'islandHead', 'pee', 'drink', DR, 0.25, 1), pK = X.place(KI, [pK0.hx, clipK - 3.1 * pK0.r, ppm(KI, 'islandHead')], 'pee', 'drink', DR, 0.25, 1), zK = X.headZ(pK, 420), bowlK = pt(KI, 'bowlI');
  X.whip(tAnd2, { dx: -150 });
  X.shot(KI, tAnd2, tL3, { label: '5 he keeps drinking', cam: X.KC(tAnd2, [[tAnd2, pK.hx + 0.3 * pK.r, pK.hy + 1.3 * pK.r, zK * 0.96], [tL3, pK.hx + 0.3 * pK.r, pK.hy + 1.2 * pK.r, zK * 1.04]]),
    people: [X.who('me', pK, [[tAnd2 - 0.1, 'drink', DR]], { clipBelow: clipK })], fore: [layer(KI, 'island'), (g, tl, v, t) => { for (let i = 0; i < 4; i++) B6.redCup(g, bowlK[0] - 2.6 * pK.r + i * 1.5 * pK.r + (i > 1 ? 1.6 * pK.r : 0), bowlK[1] - 0.25 * pK.r, pK.r / 95, 0.05 * (i - 1.5)); }] });
  // ---------- V6 [board] his bladder stretches like a water balloon ----------
  X.whip(tL3, { zoom: 0.16 });
  X.board(B6.balloonBoard, tL3, tBut, { label: '6 board: the bladder balloon stretches', bg: '#F2706A', o: { mode: 'fill' }, cam: X.KC(tL3, [[tL3, 540, 960, 1.0], [tBut, 540, 1000, 1.08]], false) });
  // ---------- V7 but the drinks numb the feeling: back at the island he grins and dances, cup up, no pain ----------
  const YC = KI, NM = { cup: 1, ex: 'grin' };
  X.whip(tBut, { dx: 150 });
  X.shot(KI, tBut, tL4, { label: '7 the drinks numb the feeling (he grins, dances)', cam: X.KC(tBut, [[tBut, pK.hx - 0.3 * pK.r, pK.hy + 1.2 * pK.r, zK * 1.04], [tL4, pK.hx - 0.3 * pK.r, pK.hy + 1.1 * pK.r, zK * 1.1]]),
    people: [X.who('me', pK, [[tBut - 0.5, 'wait206', NM]], { clipBelow: clipK })], fore: [layer(KI, 'island'), (g, tl, v, t) => { for (let i = 0; i < 4; i++) B6.redCup(g, bowlK[0] - 2.6 * pK.r + i * 1.5 * pK.r + (i > 1 ? 1.6 * pK.r : 0), bowlK[1] - 0.25 * pK.r, pK.r / 95, 0.05 * (i - 1.5)); }] });
  // ---------- V8 [board] at two a.m.: the clock spins to 2:00 ----------
  X.whip(tL4, { zoom: 0.16 });
  X.board(B6.clockBoard, tL4, tHe4, { label: '8 board: 2:00 AM', bg: '#2A1E5A', cam: X.KC(tL4, [[tL4, 540, 960, 1.0], [tHe4, 560, 940, 1.08]], false) });
  // ---------- V9+V10 ORBIT (U1): the camera travels 56 deg around him on the couch while he nods off, then he rolls off (living_orb, pivot = couch seat 2) ----------
  const LA = 'living_a', LO = 'living_orb', OR = X.orbit(LO, tHe4, tRolls, { yaw0: 0.15 }), FO = { at: 0.5 }, RO9 = { at: tRolls - tHe4, seated: 1 };
  ACTIONS.nodRoll206 = (t, o = {}) => (t < (o.at ?? 1) - 0.05 ? bellyHands(ACTIONS.fadeOut(t, { at: 0.5 })) : ACTIONS.roll206(t, { at: o.at }));
  const a9 = seated(LO, 'couchHip2', 'pee', 'nodRoll206', RO9), p9 = a9.p, z9 = X.headZ(p9, 400), tbA = pt(LA, 'tableTop');
  const mess = (ang, P, s, jt) => (g, tl, v, t) => B6.tableMess(g, P[0], P[1], s, t, jt ? jt(t) : 0);
  X.whip(tHe4, { dx: -150 });
  X.shot(LO, tHe4, tRolls, { label: '9 he passes out on the couch (orbit: the camera travels around him)', so: OR.so, cam: X.KC(tHe4, [[tHe4, p9.hx + 0.3 * p9.r, p9.hy + 1.6 * p9.r, z9 * 0.96], [tRolls, p9.hx + 0.4 * p9.r, p9.hy + 1.75 * p9.r, z9 * 1.02]]),
    people: [{ ...X.who('me', p9, [[tHe4, 'nodRoll206', a9.o]], { clipBelow: p9.hy + 3.2 * p9.r }), yawAt: OR.yawAt }] });
  // ---------- V11 onto the coffee table: the slam (hard cut + shake), chips fly ----------
  const LW = 'living_w', SL = { at: 0.12 }, a11 = seated(LA, 'couchHip', 'pee', 'slam206', SL), p11 = a11.p, z11 = X.headZ(p11, 300), sA2 = p11.r / 110;
  const a11w = seated(LW, 'couchHip2', 'pee', 'slam206', SL), p11w = a11w.p, z11w = X.headZ(p11w, 250), tbW = pt(LW, 'tableTop');
  X.shake(tOnto + 0.12, 26, 0.45);
  X.shot(LW, tRolls, tL6, { label: '11 he rolls off, belly-first onto the coffee table (the high wide)', cam: X.KC(tRolls, [[tRolls, p11w.hx + 1.2 * p11w.r, p11w.hy + 2.4 * p11w.r, z11w * 0.98], [tOnto + 0.1, p11w.hx + 1.25 * p11w.r, p11w.hy + 2.5 * p11w.r, z11w * 1.0], [tOnto + 0.45, p11w.hx + 1.5 * p11w.r, p11w.hy + 2.7 * p11w.r, z11w * 1.32], [tL6, p11w.hx + 1.55 * p11w.r, p11w.hy + 2.75 * p11w.r, z11w * 1.38]]),
    people: [X.who('me', p11w, [[tRolls, 'slam206', { ...a11w.o, at: tOnto - tRolls - 0.1 }]])], fore: [layer(LW, 'table'), mess(LW, [p11w.hx + 1.0 * p11w.r, tbW[1]], p11w.r / 110, (t) => cl((t - tOnto - 0.12) / 0.9))] });
  // ---------- V12 [board] his bladder bursts, and pee leaks ----------
  X.whip(tL6, { zoom: 0.18 });
  X.board(B6.balloonBoard, tL6, tInto6, { label: '12 board: the balloon bursts, it leaks', bg: '#F2706A', o: { mode: 'pop', popAt: tBursts + 0.1 - tL6, leakAt: tLeaks - 0.2 - tL6 }, cam: X.KC(tL6, [[tL6, 540, 960, 1.04], [tInto6, 540, 1040, 1.12]], false) });
  // ---------- V13 into his belly: he is slumped on the table, in pain ----------
  const S13 = { seated: 1, at: -1, ex: 'pain' };
  X.whip(tInto6, { dx: -150 });
  X.shot(LA, tInto6, tL7, { label: '13 into his belly (slumped on the table, pain)', cam: X.KC(tInto6, [[tInto6, p11.hx + 2.6 * p11.r, p11.hy + 2.5 * p11.r, z11 * 1.1], [tL7, p11.hx + 2.6 * p11.r, p11.hy + 2.5 * p11.r, z11 * 1.16]]),
    people: [X.who('me', p11, [[tInto6, 'slam206', S13]])], fore: [layer(LA, 'table'), mess(LA, [p11.hx + 1.0 * p11.r, tbA[1]], sA2, () => 1), (g, tl, v, t) => B6.sweatDrops(g, p11.hx, p11.hy + 52 * p11.r / 31 * 0, p11.rh, t, 2)] });
  // ---------- V14 by morning: in bed, flushed, sweating, the thermometer climbing ----------
  const BL = 'bed_teen_b', pB = X.place(BL, 'lieHead', 'peeHot', 'sleepHead', { at: 99 }, 0.25, 1), zB = X.headZ(pB, 420);
  X.whip(tL7, { dx: 150 });
  X.shot(BL, tL7, tL8, { label: '14 by morning, burning up with fever', cam: X.KC(tL7, [[tL7, pB.hx + 0.6 * pB.r, pB.hy + 0.9 * pB.r, zB * 0.95], [tL8, pB.hx + 0.6 * pB.r, pB.hy + 0.8 * pB.r, zB * 1.04]]),
    people: [{ ...X.who('me', pB, [[tL7 - 2, 'sleepHead', { at: 99 }]], { clipBelow: pB.hy + pB.r * 0.95 }), front: true }], fore: [layer(BL, 'blanket'), (g, tl, v, t) => { glow(g, pB.hx, pB.hy, 2.4 * pB.r, 'rgba(255,80,60,0.6)', 0.35 + 0.1 * sin(t * 4)); B6.sweatDrops(g, pB.hx, pB.hy, pB.rh, t, 4); B6.thermo(g, pB.hx + 0.35 * pB.rh, pB.hy + 0.45 * pB.rh, pB.r / 70, ss((t - tL7 - 0.2) / 1.5), t); }] });
  // ---------- V15 in the ER: the bed, the monitor alarm ----------
  X.whip(tL8, { dx: -150 });
  X.shot(EA, tL8, tDoc, { label: '15 in the ER', so: { alarm: 1 }, cam: X.KC(tL8, [[tL8, pE.hx - 0.6 * pE.r, pE.hy + 1.2 * pE.r, zE * 0.94], [tDoc, pE.hx - 0.6 * pE.r, pE.hy + 1.1 * pE.r, zE * 1.02]]),
    people: [erMe(tL8 - 2)], fore: [layer(EA, 'blanket'), layer(EA, 'rails'), (g, tl, v, t) => B6.sweatDrops(g, pE.hx, pE.hy, pE.rh, t, 3)] });
  // ---------- V16 doctors rush him: the surgeon runs in to the bed (er_alt_b) ----------
  const DOC3 = [-0.42, 1.62, -1.86], EB = 'er_alt_b', RU = { arrive: 0.3 }, pDc = X.place(EB, DOC3, 'surg', 'rush206', RU, 0.25, 1), pP = X.place(EB, [0, 0.93, -2.27], 'peeHot', 'bedHead', { exAt: [[0, 'pain']] }, 0.25, -1), zDc = min(X.headZ(pP, 360), 1080 / (abs(pP.hx - pDc.hx) + 3.4 * pP.r));
  const cxB = (pP.hx + pDc.hx) / 2, cyB = (pP.hy + pDc.hy) / 2 + 0.9 * pP.r, clipMid = pt(EB, 'blanket')[1];
  X.whip(tDoc, { dx: 150 });
  X.shot(EB, tDoc, tSurg, { label: '16 doctors rush him (the surgeon runs in)', so: { alarm: 1 }, cam: X.KC(tDoc, [[tDoc, cxB - 0.8 * pP.r, cyB, zDc * 0.93], [tSurg, cxB - 0.7 * pP.r, cyB, zDc * 1.0]]),
    people: [X.who('doc', pDc, [[tDoc, 'rush206', RU]], { clipBelow: clipMid }), { ...X.who('me', pP, [[tDoc - 1, 'bedHead', { exAt: [[0, 'pain']] }]], { clipBelow: pP.hy + pP.r * 0.95 }), front: true }], fore: [layer(EB, 'mid')] });
  // ---------- V17 into surgery: the SURGERY doors at the end of the hall swing, the red light comes on (insert) ----------
  const HB = 'hall_b', dB = [810, 1560], dW = 330;
  X.whip(tSurg, { zoom: 0.16 });
  X.shot(HB, tSurg, tL9, { label: '17 into surgery (the doors, the red light)', so: { pov: true }, cam: X.KC(tSurg, [[tSurg, dB[0], dB[1] - 300, 1.0], [tL9, dB[0], dB[1] - 320, 1.3]]),
    fore: [(g, tl, v, t) => B6.surgeryDoors(g, dB[0], dB[1], dW, 0.9 * (1 - ss((t - tSurg) / 0.6)) + 0.08 * sin(max(0, t - tSurg) * 14) * (1 - ss((t - tSurg) / 0.8)), cl((t - tSurg - 0.15) / 0.1), t)] });
  X.key(tSurg, tL9, 'doors', () => [dB[0] - dW, dB[1] - dW * 1.25 - 120, dB[0] + dW, dB[1]]);
  // ---------- V18 a bladder holds about two cups: after surgery, the doctor holds up a 2-cup measuring jug ----------
  const HS = { prop: 'mint', at: tTwo - tL9 - 0.4 }, pD2 = X.place(EB, DOC3, 'surg', 'holdShow', HS, 0.25, 1), hD = hand(pD2, 'holdShow', HS, tL9);
  X.whip(tL9, { dx: -150 });
  X.shot(EB, tL9, tGag, { label: '18 a bladder holds about two cups (the jug)', cam: X.KC(tL9, [[tL9, cxB, cyB, zDc * 0.98], [tGag, cxB, cyB - 0.2 * pP.r, zDc * 1.06]]),
    people: [X.who('doc', pD2, [[tL9, 'holdShow', HS]], { clipBelow: clipMid }), { ...X.who('me', pP, [[tL9 - 1, 'bedHead', { exAt: [[0, 'tired']] }]], { clipBelow: pP.hy + pP.r * 0.95 }), front: true }],
    fore: [layer(EB, 'mid'), (g, tl, v, t) => { const h = hD(t); B6.jug(g, h[0], h[1] - 0.15 * pD2.r, pD2.r * 0.75 / 80, t); }] });
  X.key(tL9, tGag, 'jug', (t) => { const h = hD(t), s = pD2.r * 0.75; return [h[0] - s, h[1] - 0.55 * pD2.r - s * 1.1, h[0] + s * 1.2, h[1] - 0.55 * pD2.r + s * 1.1]; });
  // ---------- V19 THE GAG (hard cut, music stops, low hit): he tried to turn his bladder into a swimming pool (U1: everyone knows a pool) ----------
  const tPool = w(9, 'turn') - 0.05;   // U1: the gag runs 2.7 s (longer line): a punch-in on him at 'turn' splits it into two board beats (max 2.5 s each)
  X.board(B6.poolBoard, tGag, tPool, { label: '19 gag: he tried to turn his into a swimming pool', diagram: false, cam: X.KC(tGag, [[tGag, 540, 1000, 1.0], [tPool, 540, 980, 1.05]], false) });
  X.board(B6.poolBoard, tPool, END, { tl0: tGag, label: '19 gag: he tried to turn his into a swimming pool 2', diagram: false, cam: X.KC(tPool, [[tPool, 540, 1150, 1.38], [END, 540, 1160, 1.46]], false) });
  // ---------- plate details ----------
  const alarm = (ang, M) => (g, tl, v, so, t) => { (SE[ang] || []).forEach((f) => f()); if (so.alarm) glow(g, M[0], M[1], 320, 'rgba(255,40,40,0.9)', 0.35 + 0.35 * (sin(t * 12) > 0 ? 1 : 0)); };
  regPlate(EA, alarm(EA, monA)); regPlate(EB, alarm(EB, pt(EB, 'monitor')));
  regPlate(YB, (g, tl, v, so, t) => { const d = doorP; glow(g, d[0], d[1] - 420, 260, 'rgba(255,220,150,0.7)', 0.5); });
  regPlate(LA, () => (SE[LA] || []).forEach((f) => f())); regPlate(LW, () => (SE[LW] || []).forEach((f) => f())); regPlate(LO, () => (SE[LO] || []).forEach((f) => f()));
  for (const a of [YW, KI, BL, HB]) regPlate(a);
  // ---------- captions + sound ----------
  X.caps({ em: ['pee', 'died', "here's", 'party', 'huge', 'drinking', 'balloon', 'numb', 'two', 'couch', 'rolls', 'table', 'bursts', 'belly', 'fever', 'er', 'surgery', 'cups', 'pool'], yAt: () => 1400 });
  X.sf(0.05, 'strain', -18); X.sf(tAlmost - 0.1, 'whoosh', -11); X.sf(tAlmost + 0.05, 'beep', -12); X.sf(tAlmost + 0.4, 'beep', -12); X.sf(tHere - 0.1, 'whoosh', -12); X.sf(tHere + 0.2, 'cheer', -18);
  X.sf(tParty - 0.1, 'whoosh', -12); X.sf(tAnd2 - 0.1, 'whoosh', -12); X.sf(tAnd2 + 0.8, 'pop', -16); X.sf(tL3 - 0.1, 'whoosh', -10); X.sf(tL3 + 0.5, 'strain', -14); X.sf(tBut - 0.1, 'whoosh', -12); X.sf(tBut + 0.3, 'cheer', -18);
  X.sf(tL4 - 0.1, 'whoosh', -11); for (let i = 0; i < 4; i++) X.sf(tL4 + 0.2 + i * 0.25, 'tick', -18); X.sf(tHe4 - 0.1, 'whoosh', -12); X.sf(tThen - 0.1, 'whoosh', -12); X.sf(tRolls + 0.2, 'whoosh', -14);
  X.sf(tOnto + 0.12, 'thump', -6); X.sf(tOnto + 0.14, 'lowhit', -12); X.sf(tL6 - 0.1, 'whoosh', -10); X.sf(tBursts + 0.1, 'pop', -6); X.sf(tBursts + 0.12, 'lowhit', -12);
  X.sf(tInto6 - 0.1, 'whoosh', -12); X.sf(tL7 - 0.1, 'whoosh', -12); X.sf(tL7 + 0.4, 'heartbeat', -14); X.sf(tL8 - 0.1, 'whoosh', -12); for (let i = 0; i < 4; i++) X.sf(tL8 + 0.1 + i * 0.3, 'beep', -14);
  X.sf(tDoc - 0.1, 'whoosh', -11); X.sf(tSurg - 0.1, 'whoosh', -10); X.sf(tSurg + 0.15, 'thump', -12); X.sf(tSurg + 0.25, 'ding', -14); X.sf(tL9 - 0.1, 'whoosh', -12); X.sf(tTwo, 'pop', -16);
  X.sf(tGag, 'lowhit', -8); X.sf(tGag + 0.4, 'boing', -14);
  return X.done({ music: { t0: 0, t1: tGag, gainRel: -18 }, beds: [[0, tAlmost, 'room'], [tL8, tL9 + 0.1, 'ward']] });
}
