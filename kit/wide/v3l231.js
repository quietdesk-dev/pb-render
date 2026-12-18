// kit/wide/v3l231.js (W2s 12-18): s231 "What If You Became Allergic to Burgers". From kit/lib/spec-skeleton.js (U1) + the proven acts of v3l225.
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s231-SHOTLIST.md. Real look: hero guyC (green polo), brother = guyE with guyC's skin (family ruling),
// nurse nurseA, doctor docB, friends girlE + guyD. Places: yard (a/b), ER (er2_a/w/c), camp_a_day, bed_teen_b_dark, bath_m_night, car_d_night, clinic_c,
// diner_a, living (b_party / a_party) + 4 boards (kit/lib/boards231.js). Props never float: every prop is in a hand or on a table. Every cut hangs on a word.
import { S0, ss, cl, lerp, glow, pt, layer, regPlate, clinicSeat, carDriver, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, holdAt, mouthOf, useAt } from './people.js';
import { addProp } from '../lib/acts.js';
import * as B from '../lib/boards231.js';
const ANG = ['yard_a', 'er2_a', 'camp_a_day', 'yard_b', 'bed_teen_b_dark', 'bath_m_night', 'car_d_night', 'er2_w', 'er2_c', 'clinic_c', 'diner_a', 'living_b_party', 'living_a_party'];
const X = await S0('s231-tick-burger-allergy', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.h231 = { ...REAL_CAST.guyC };                                                   // never change skin for a gag (red flush = a glow, same skin)
CAST.b231 = { ...REAL_CAST.guyE, skin: REAL_CAST.guyC.skin };                       // family ruling: the brother has the hero's skin + black hair (buzz + goatee = his own look)
addProp('burger231', 4.5, 'w', { rot: 0, use: [0, 0], band: 3, draw: B.burgerDraw });
addProp('bottle231', 8, 'h', { rot: -PI / 2, use: [0, -8], band: 7.5, draw: B.bottleDraw });
addProp('spat231', 12, 'w', { rot: 0, use: [0, 0], band: 2, draw: B.spatDraw });
addProp('cakeH231', 12, 'h', { rot: 0, use: [0, 0], band: 3, draw: (g) => B.cake231(g, 0, 17, 1, 0) });
addProp('sheet231', 11, 'h', { rot: 0, use: [0, 0], band: 2, draw: B.sheetDraw });
// ---------- acts ----------
const toRig = (p, s) => [(s[0] - p.x) / (p.sc * p.f), (s[1] - p.y) / p.sc];
const lowB = (P, dx = 14) => { const S = shoulderOf(P); reach(P, 'B', [S[0] + dx, S[1] + 56], 0.2); };
// hike: a swig from his water bottle, sitting on the log
ACTIONS.swig231 = (t, o = {}) => { const P = ACTIONS.seated(t, { furn: false }), lift = ss((t - (o.up ?? 0.15)) / 0.35), tp = lift * (0.3 + 0.12 * sin(t * 6.5)); P.head -= 0.1 * tp; P.lean += 0.03 * sin(t * 3.2);
  const S = shoulderOf(P), M0 = mouthOf(P), M = [lerp(S[0] + 30, M0[0] + 2, lift), lerp(S[1] + 52, M0[1] + 6, lift)];
  useAt(P, 'F', 'bottle231', M, lerp(0.15, 0.8, lift) + 0.5 * tp, lift > 0.97); reach(P, 'B', [S[0] + 26, S[1] + 56], 0.3); P.ex = 'happy'; P.mouth = 0.2; return P; };
// at the griddle: the spatula flips burgers (o.tgt = the griddle in rig units)
ACTIONS.flip231 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), T = o.tgt, up = max(0, sin(t * 7));
  holdAt(P, 'F', 'spat231', [T[0] - 6 + 6 * sin(t * 3.5), T[1] - 4 - 12 * up], -0.3 * up); P.grips.push({ side: 'F', name: 'spat231' });
  lowB(P); P.head += 0.08 + 0.05 * sin(t * 3.5); P.lean += 0.04; P.ex = 'grin'; P.mouth = 0.3; return P; };
// in bed at night: asleep, then the eyes snap open (o.at), the head tosses
ACTIONS.wake231 = (t, o = {}) => { const P = ACTIONS.bedHead(t, o), k = ss((t - (o.at ?? 0.3)) / 0.15); P.ex = k > 0.5 ? 'shocked' : 'asleep'; P.head += 0.1 * k * sin(t * 9) + 0.04 * sin(t * 2); P.lean += 0.04 * k * sin(t * 7 + 1); P.mouth = 0.08 + 0.3 * k; return P; };
// at the mirror: the lips puff (drawn), both hands fly to the throat on 'throat' (choke o.at)
ACTIONS.swell231 = (t, o = {}) => { const P = ACTIONS.choke(t, { at: o.at ?? 1 }); P.lean += 0.04 * sin(t * 3.3); P.head += 0.06 * sin(t * 2.7); P.ex = 'scared'; return P; };
ACTIONS.gaspBed231 = (t, o = {}) => { const P = ACTIONS.bedHead(t, o); P.mouth = 0.45 + 0.25 * sin(t * 8); P.mouthO = 1; P.head += 0.14 * sin(t * 4.2); P.lean += 0.05 * sin(t * 4.2 + 1); return P; };
ACTIONS.relief231 = (t, o) => { const P = ACTIONS.bedHead(t, o); P.head += 0.12 * sin(t * 2.3); P.lean += 0.04 * sin(t * 2.3 + 0.8); P.mouth = 0.2 + 0.2 * max(0, sin(t * 2.3)); return P; };
// the nurse: the syringe comes in toward him and back (standing straight, no deep lean)
ACTIONS.shot231 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss(t / 0.5) * (0.85 + 0.15 * sin(t * 3)), T = o.tgt || [S[0] + 56, S[1] + 36]; holdAt(P, 'F', 'syr231', [lerp(S[0] + 30, T[0], k), lerp(S[1] + 30, T[1], k)], 0); P.grips.push({ side: 'F', name: 'syr231' });
  lowB(P, 16); P.head += 0.06 * sin(t * 3.4); P.ex = 'determined'; P.mouth = 0.1; return P; };
addProp('syr231', 6, 'w', { rot: -PI / 2, use: [0, 0], band: 2, draw(g) { g.fillStyle = 'rgba(230,245,255,0.95)'; g.strokeStyle = INK; g.lineWidth = 0.5; g.beginPath(); g.roundRect(-4, -1.2, 7, 2.4, 0.6); g.fill(); g.stroke();
  g.fillStyle = '#F2C230'; g.fillRect(-1, -0.9, 3.8, 1.8); g.fillStyle = '#8A8F9A'; g.fillRect(3, -0.25, 4.5, 0.5); g.fillStyle = '#2F7FE0'; g.fillRect(-6, -1.6, 2, 3.2); } });
// the clinic: the doctor holds the result sheet out to him, talking; he reads it, shocked
ACTIONS.doc231 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1 }), S = shoulderOf(P), k = ss(t / 0.5); holdAt(P, 'F', 'sheet231', [S[0] + lerp(26, 44, k), S[1] + lerp(50, 28, k) + 2 * sin(t * 3)], 0); P.grips.push({ side: 'F', name: 'sheet231' });
  lowB(P); P.ex = 'focus'; P.head = 0.08 * sin(t * 1.8) + 0.05; P.mouth = 0.1 + 0.15 * max(0, sin(t * 8)); return P; };
ACTIONS.pat231 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1 }); P.ex = t > (o.shock ?? 0.8) ? 'shocked' : 'curious'; P.head = 0.1 + 0.06 * sin(t * 2.2); P.mouth = t > (o.shock ?? 0.8) ? 0.35 : 0.1; return P; };
// the diner: he eyes the burger (scared), his open hand reaches the plate (o.reach) and pushes it away (o.push) along +x
ACTIONS.push231 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k1 = ss((t - (o.reach ?? 0.6)) / 0.35), k2 = ss((t - (o.push ?? 1.2)) / 0.45), T = o.tgt || [S[0] + 40, S[1] + 50];
  reach(P, 'F', [lerp(S[0] + 24, T[0], k1) + 22 * k2, lerp(S[1] + 56, T[1], k1)], 0.6); P.hF = 'open'; lowB(P);
  P.head = -0.06 * k1 + 0.06 * sin(t * 2.5); P.lean -= 0.03 * k2; P.ex = t < (o.push ?? 1.2) ? 'scared' : 'determined'; P.mouth = 0.1; return P; };
// the diner: he stares at the burger, scared; on o.at both palms come up at chest height (no thanks) and the head shakes
ACTIONS.no231 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss((t - (o.at ?? 0.8)) / 0.35); reach(P, 'F', [lerp(S[0] + 24, S[0] + 36, k), lerp(S[1] + 56, S[1] + 24, k)], 0.5); reach(P, 'B', [lerp(S[0] + 14, S[0] + 24, k), lerp(S[1] + 56, S[1] + 26, k)], 0.5);
  P.hF = k > 0.5 ? 'open' : 'fist'; P.hB = P.hF; P.head = 0.05 + 0.1 * k * sin(t * 10); P.lean -= 0.04 * k; P.ex = 'scared'; P.mouth = 0.15; return P; };
// the party: she carries the nugget cake in both hands at belly height (the cake top stays under her chin)
ACTIONS.carry231 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), b = 2.5 * sin(t * 4); holdAt(P, 'F', 'cakeH231', [S[0] + 36, S[1] + 46 + b], 0); P.grips.push({ side: 'F', name: 'cakeH231' });
  reach(P, 'B', [S[0] + 26, S[1] + 52 + b], 0.4); P.head = 0.05 * sin(t * 3); P.lean += 0.03 * sin(t * 4); P.ex = 'happy'; P.mouth = 0.35 + 0.15 * max(0, sin(t * 6)); return P; };
// a big bite: the fist brings the burger (drawn at CF by the spec) to his mouth on each o.bites time, then he chews (no held prop: no WRIST flip)
ACTIONS.bite231 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), M0 = mouthOf(P), S = shoulderOf(P); let near = 0; for (const b of o.bites || [0.3]) near = max(near, ss((t - b + 0.4) / 0.35) * (1 - ss((t - b - 0.1) / 0.35)));
  const lift = ss((t + 0.6) / 0.4); reach(P, 'F', [lerp(S[0] + 26, lerp(M0[0] + 20, M0[0] + 12, near), lift), lerp(S[1] + 50, lerp(M0[1] + 16, M0[1] + 9, near), lift)], 0.6); P.hF = 'fist'; lowB(P);
  P.head += 0.12 * near; P.lean += 0.05 * near + 0.02 * sin(t * 3); P.ex = 'happy'; P.mouth = 0.6 * near; P.chew = 1 - near; P.chewT = t; return P; };
// on the couch: he laughs at the cake (arms low), his friend grins
ACTIONS.laugh231 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }); P.ex = 'happy'; P.mouth = 0.35 + 0.3 * abs(sin(t * 9)); P.head = -0.06 + 0.08 * sin(t * 9); P.lean += 0.04 * sin(t * 4.5); return P; };
ACTIONS.grin231 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }); P.ex = 'grin'; P.mouth = 0.3; P.head = 0.06 * sin(t * 3.1); P.lean += 0.03 * sin(t * 2.6); return P; };

export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const neckGlow = (p, act, o, t0, a) => (g, tl, v, t) => { const h = X.jointAt(p, act, t - t0, o, 'Hd'); glow(g, h[0] + 0.1 * p.r * p.f, h[1] + 1.05 * p.r, 1.1 * p.r, 'rgba(255,50,40,0.9)', a(t) * (0.8 + 0.2 * sin(t * 9))); };
  // ---- word times (cloud take, exact) ----
  const tAlm = w(1, 'almost') - 0.05, tL2 = w(2, 'On') - 0.05, tTick = w(2, 'tick') - 0.05, tL3 = w(3, 'A') - 0.05, tAnd3 = w(3, 'and') - 0.05, tEats = w(3, 'eats');
  const tL4 = w(4, 'That') - 0.05, tWakes = w(4, 'wakes'), tCov = w(4, 'covered') - 0.05, tL5 = w(5, 'His') - 0.05, tLips = w(5, 'lips'), tThroat = w(5, 'throat'), tStarts = w(5, 'starts') - 0.05;
  const tL6 = w(6, 'His') - 0.05, tER = w(6, 'ER') - 0.05, tShot = w(6, 'shot'), tCalms = w(6, 'calms') - 0.05, tL7 = w(7, 'A') - 0.05, tShows = w(7, 'shows'), tMade = w(7, 'made') - 0.05;
  const tL8 = w(8, 'Now') - 0.05, tBurger8 = w(8, 'burger'), tAgain = w(8, 'again'), tL9 = w(9, 'For') - 0.05, tCake = w(9, 'cake') - 0.05;
  const bK = (p) => 0.95 * p.r / 14.4, handBurger = (p, o, t0) => (g, tl, v, t) => { const c = X.jointAt(p, 'bite231', t - t0, o, 'CF'); g.save(); g.translate(c[0] - 0.12 * p.r * p.f, c[1] - 0.05 * p.r); g.scale(bK(p), bK(p)); B.burgerDraw(g); g.restore(); };
  // ---------- V1 FRAME 0: he bites a big burger at the gingham table (yard_a), the bite lands at frame 0 + 0.25 s ----------
  const Y = 'yard_a', tbY = pt(Y, 'tableTop')[1], E1 = { bites: [0.25, 0.95] }, t1 = 0, p1 = X.place(Y, 'tblHead', 'h231', 'bite231', E1, 0.25, 1), z1 = X.headZ(p1, 420);
  X.shot(Y, 0, tAlm, { label: '1 he bites a big burger', cam: X.KC(0, [[0, p1.hx + 0.3 * p1.r, p1.hy + 80 / z1, z1 * 0.97], [tAlm, p1.hx + 0.3 * p1.r, p1.hy + 70 / z1, z1 * 1.04]]),
    people: [{ ...X.who('me', p1, [[t1, 'bite231', E1]], { clipBelow: tbY }), yaw: 0.9 }], fore: [layer(Y, 'patio'), handBurger(p1, E1, t1)] });
  X.key(0, tAlm, 'burger', (t) => { const c = X.jointAt(p1, 'bite231', t - t1, E1, 'CF'), s = 0.5 * p1.r; return [c[0] - s, c[1] - s, c[0] + s, c[1] + s]; });
  // ---------- V2 almost died: flash-forward, gasping in the ER bed, the monitor flashing red (er2_a) ----------
  const EA = 'er2_a', GB = { exAt: [[0, 'scared']] }, pA = X.place(EA, 'head', 'h231', 'gaspBed231', GB, 0.25, 1), zA = X.headZ(pA, 380), mon = pt(EA, 'monitor');
  X.whip(tAlm, { dx: 150 });
  X.shot(EA, tAlm, tL2, { label: '2 almost died: gasping in the ER', cam: X.KC(tAlm, [[tAlm, pA.hx + 0.5 * pA.r, pA.hy + 0.2 * pA.r, zA * 0.97], [tL2, pA.hx + 0.45 * pA.r, pA.hy + 0.15 * pA.r, zA * 1.06]]),
    people: [{ ...X.who('me', pA, [[tAlm - 1, 'gaspBed231', GB]], { clipBelow: pA.hy + pA.r * 0.95 }), front: true }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- V3 on a hike: a swig of water, resting on the log (camp_a_day) ----------
  const CA = 'camp_a_day', q3 = seated(CA, X.proj(CA, [0.05, 0.42, -1.3]), 'h231', 'swig231', {}), p3 = q3.p, z3 = X.headZ(p3, 420), t3 = tL2 - 0.2;
  X.whip(tL2, { dx: -150 });
  X.shot(CA, tL2, tTick, { label: '3 on a hike: a swig on the log', cam: X.KC(tL2, [[tL2, p3.hx + 0.6 * p3.r, p3.hy + 1.3 * p3.r, z3 * 0.97], [tTick, p3.hx + 0.6 * p3.r, p3.hy + 1.35 * p3.r, z3 * 1.04]]),
    people: [{ ...X.who('me', p3, [[t3, 'swig231', q3.o]], { clipBelow: p3.hy + 3.4 * p3.r }), yaw: 0.9 }], fore: [layer(CA, 'mid')] });
  // ---------- V4 [board] a tiny tick bites his ankle ----------
  X.whip(tTick, { zoom: 0.16 });
  X.board(B.tickBoard, tTick, tL3, { label: '4 board: the tick bites his ankle', bg: '#4FA848', cam: X.KC(tTick, [[tTick, 540, 980, 1.0], [tL3, 540, 1000, 1.06]], false) });
  // ---------- V5 weeks later he flips burgers on the griddle (yard_b) ----------
  const YB = 'yard_b', gY = pt(YB, 'griddle')[1], grd = pt(YB, 'griddle'), p5 = standOn(X, YB, 'cook', 'h231', 'flip231', { tgt: [0, 0] }, -1), z5 = X.headZ(p5, 420), F5 = { tgt: toRig(p5, [grd[0], grd[1] - 0.15 * p5.r]) }, t5 = tL3 - 0.2;
  const patty = (g, tl, v, t) => { const up = max(0, sin((t - t5) * 7)), c = X.jointAt(p5, 'flip231', t - t5, F5, 'CF'), k = p5.r / 31; if (up < 0.15) return;
    g.save(); g.translate(c[0] + 0.9 * p5.r * p5.f, c[1] - 0.25 * p5.r - 0.9 * p5.r * up); g.rotate(3 * (t - t5)); g.fillStyle = '#5A3220'; g.beginPath(); g.ellipse(0, 0, 7 * k, 2.6 * k, 0, 0, 7); g.fill(); g.restore(); };
  X.whip(tL3, { dx: 150 });
  X.shot(YB, tL3, tAnd3, { label: '5 weeks later: he flips burgers', cam: X.KC(tL3, [[tL3, p5.hx - 0.5 * p5.r, p5.hy + (960 - 820) / z5, z5 * 0.97], [tAnd3, p5.hx - 0.5 * p5.r, p5.hy + (960 - 830) / z5, z5 * 1.04]]),
    people: [X.who('me', p5, [[t5, 'flip231', F5]], { clipBelow: gY - 0.8 * p5.r })], fore: [layer(YB, 'grill'), patty] });
  // ---------- V6 and eats two: a bite at the table, the 2nd burger waits on a plate ON the table (yard_a) ----------
  const E6 = { bites: [tEats + 0.1 - tAnd3] }, t6 = tAnd3, plK = p1.r / 9, plX = p1.hx + 2.1 * p1.r;
  const tablePlate = (g, tl, v, t) => { g.save(); g.translate(plX, tbY - 3.6 * plK); g.scale(plK, plK); B.plateDraw(g); g.save(); g.translate(0, 0.3); g.scale(0.85, 0.85); B.burgerDraw(g); g.restore(); g.restore(); };
  X.whip(tAnd3, { dx: -150 });
  X.shot(Y, tAnd3, tL4, { label: '6 and eats two (the 2nd one on the plate)', cam: X.KC(tAnd3, [[tAnd3, p1.hx + 0.9 * p1.r, p1.hy + 90 / z1 + 0.6 * p1.r, z1 * 0.9], [tL4, p1.hx + 0.9 * p1.r, p1.hy + 85 / z1 + 0.6 * p1.r, z1 * 0.96]]),
    people: [{ ...X.who('me', p1, [[t6, 'bite231', E6]], { clipBelow: tbY }), yaw: 0.9 }], fore: [layer(Y, 'patio'), tablePlate, handBurger(p1, E6, t6)] });
  X.key(tAnd3, tL4, 'plate', () => [plX - 11 * plK, tbY - 7 * plK, plX + 11 * plK, tbY]);
  // ---------- V7 that night he wakes up: the eyes snap open, a red flush at the neck (bed_teen_b_dark; the bed body from bed.js) ----------
  const BD = 'bed_teen_b_dark', W7 = { at: tWakes - (tL4 - 0.3) }, p7 = X.place(BD, 'lieHead', 'h231', 'wake231', W7, 0.25, 1), z7 = X.headZ(p7, 400);
  X.whip(tL4, { dx: 150 });
  X.shot(BD, tL4, tCov, { label: '7 that night he wakes up', cam: X.KC(tL4, [[tL4, p7.hx + 0.5 * p7.r, p7.hy + 0.3 * p7.r, z7 * 0.97], [tCov, p7.hx + 0.45 * p7.r, p7.hy + 0.25 * p7.r, z7 * 1.05]]),
    people: [{ ...X.who('me', p7, [[tL4 - 0.3, 'wake231', W7]], { clipBelow: p7.hy + p7.r * 0.95 }), front: true }], fore: [layer(BD, 'blanket'), neckGlow(p7, 'wake231', W7, tL4 - 0.3, (t) => 0.35 * ss((t - tWakes) / 0.4))] });
  // ---------- V8 [board] covered in itchy hives ----------
  X.whip(tCov, { zoom: 0.16 });
  X.board(B.hivesBoard, tCov, tL5, { label: '8 board: hives pop up on his arm', bg: '#F29A6A', cam: X.KC(tCov, [[tCov, 540, 960, 1.0], [tL5, 540, 980, 1.06]], false) });
  // ---------- V9 his lips swell, the hands fly to his throat on 'throat' (bath_m_night, at the mirror) ----------
  const BN = 'bath_m_night', t9 = tL5 - 0.3, S9 = { at: tThroat - t9 - 0.1 }, p9 = standOn(X, BN, 'mir', 'h231', 'swell231', S9, 1), z9 = X.headZ(p9, 430);
  const lips = (g, tl, v, t) => { const h = X.jointAt(p9, 'swell231', t - t9, S9, 'Hd'), k = ss((t - tLips) / 0.8), rh = p9.rh || p9.r, mx = h[0] + 0.1 * rh * p9.f, my = h[1] + 0.52 * rh, wd = 0.2 * rh * (1 + 0.45 * k), ht = 0.05 * rh * (1 + 1.6 * k);
    if (k <= 0) return; glow(g, mx, my, 0.5 * rh, 'rgba(255,60,90,0.9)', 0.3 * k); g.fillStyle = '#B8505E'; g.beginPath(); g.ellipse(mx, my - 0.6 * ht, wd, ht, 0, 0, 7); g.fill(); g.fillStyle = '#A44450'; g.beginPath(); g.ellipse(mx, my + 0.7 * ht, 0.95 * wd, 1.1 * ht, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.3)'; g.beginPath(); g.ellipse(mx - 0.3 * wd, my + 0.5 * ht, 0.25 * wd, 0.3 * ht, 0, 0, 7); g.fill(); };
  X.whip(tL5, { dx: -150 });
  X.shot(BN, tL5, tStarts, { label: '9 his lips swell, hands to the throat', cam: X.KC(tL5, [[tL5, p9.hx + 0.2 * p9.r, p9.hy + 100 / z9, z9 * 0.97], [tStarts, p9.hx + 0.2 * p9.r, p9.hy + 95 / z9, z9 * 1.05]]),
    people: [X.who('me', p9, [[t9, 'swell231', S9]])], fore: [layer(BN, 'vanity'), neckGlow(p9, 'swell231', S9, t9, (t) => 0.5 * ss((t - tThroat) / 0.4))] });
  X.tops(tL5, tStarts, [lips]);
  // ---------- V10 [board] his throat starts to get tight ----------
  X.whip(tStarts, { zoom: 0.16 });
  X.board(B.throatBoard, tStarts, tL6, { label: '10 board: the airway squeezes shut', bg: '#F0607A', cam: X.KC(tStarts, [[tStarts, 540, 960, 1.0], [tL6, 540, 960, 1.07]], false) });
  // ---------- V11 his brother races him there at night (car_d_night, street lights sweep, the car shakes) ----------
  const CN = 'car_d_night', qD = carDriver(X, CN, 'b231', -1, { steer: 0.6, shake: 1, ex: 'determined' }), pD = qD.p, zD = X.headZ(pD, 410), seatsN = [carSeat(X, qD)];
  const lamps = (g, tl, v, t) => { for (let i = 0; i < 3; i++) { const q = (t * 1.7 + i / 3) % 1; glow(g, pD.hx + lerp(-500, 500, q) * 0.3, pD.hy - lerp(900, -200, q), 420, 'rgba(255,170,60,0.95)', 0.5 * sin(q * PI)); } };
  X.whip(tL6, { dx: 150 });
  X.shot(CN, tL6, tER, { label: '11 his brother rushes him (night drive)', cam: X.KC(tL6, [[tL6, pD.hx, pD.hy + 0.15 * pD.r, zD * 0.96], [tER, pD.hx, pD.hy + 0.1 * pD.r, zD * 1.04]]),
    people: [X.who('bro', pD, [[tL6 - 1, qD.act, qD.o]])], fore: [layer(CN, 'dash'), lamps] });
  X.shake(tL6 + 0.3, 10, 0.5);
  // ---------- V12 the ER: a nurse gives him a shot (er2_w two-shot) ----------
  const EW = 'er2_w', BH = { exAt: [[0, 'scared']] }, pW = X.place(EW, 'head', 'h231', 'gaspBed231', BH, 0.25, 1), nur = X.place(EW, 'nurse', 'nurseA', 'shot231', {}, 0.25, pt(EW, 'nurse')[0] < pW.hx ? 1 : -1), NS = { tgt: toRig(nur, [lerp(nur.hx, pW.hx, 0.55), nur.hy + 1.6 * nur.r]) };
  const zW = min(X.headZ(pW, 320), 1080 / (abs(pW.hx - nur.hx) + 4.2 * pW.r)), cxW = (pW.hx + nur.hx) / 2, cyW = (pW.hy + nur.hy) / 2 + 0.9 * pW.r;
  X.whip(tER, { dx: -150 });
  X.shot(EW, tER, tCalms, { label: '12 the ER: a nurse gives him a shot', cam: X.KC(tER, [[tER, cxW, cyW, zW * 0.97], [tCalms, cxW, cyW - 10, zW * 1.02]]),
    people: [X.who('nurse', nur, [[tER - 0.1, 'shot231', NS]], { clipBelow: pt(EW, 'blanket')[1] }), { ...X.who('me', pW, [[tER - 1, 'gaspBed231', BH]], { clipBelow: pW.hy + pW.r * 0.95 }), front: true }], fore: [layer(EW, 'mid')] });
  // ---------- V13 calms it down: the red fades, he breathes out (er2_c) ----------
  const EC = 'er2_c', RB = { exAt: [[0, 'tired'], [0.6, 'calm'], [1.0, 'happy']] }, pC = X.place(EC, 'head', 'h231', 'relief231', RB, 0.25, 1), zC = X.headZ(pC, 400);
  const fade = (g, tl, v, t) => glow(g, pC.hx + 0.2 * pC.r, pC.hy + 1.0 * pC.r, 1.2 * pC.r, 'rgba(255,50,40,0.9)', 0.55 * (1 - ss((t - tCalms) / 1.1)));
  X.whip(tCalms, { dx: 150 });
  X.shot(EC, tCalms, tL7, { label: '13 the shot calms it down', cam: X.KC(tCalms, [[tCalms, pC.hx + 0.5 * pC.r, pC.hy + 0.2 * pC.r, zC * 0.97], [tL7, pC.hx + 0.4 * pC.r, pC.hy + 0.15 * pC.r, zC * 1.06]]),
    people: [{ ...X.who('me', pC, [[tCalms, 'relief231', RB]], { clipBelow: pC.hy + pC.r * 0.95 }), front: true }], fore: [layer(EC, 'blanket'), layer(EC, 'rails'), fade] });
  // ---------- V14 a blood test: the doctor holds out the result sheet, he reads it, shocked (clinic_c two-shot) ----------
  const KC_ = 'clinic_c', t14 = tL7 - 0.3, PA = { shock: tShows - t14, dangle: 1 }, q14 = seated(KC_, 'patHip', 'h231', 'pat231', PA, 1), q14d = seated(KC_, 'docHip', 'docB', 'doc231', { dangle: 1 }, -1), pa = q14.p, pd = q14d.p;
  const z14 = X.headZ(pa, 290), cx14 = (pa.hx - pa.r + pd.hx + pd.r) / 2, cy14 = (pa.hy + pd.hy) / 2 + 1.0 * pa.r;
  X.whip(tL7, { dx: -150 });
  X.shot(KC_, tL7, tMade, { label: '14 the blood test result', cam: X.KC(tL7, [[tL7, cx14, cy14, z14 * 0.97], [tMade, cx14, cy14 - 10, z14 * 1.03]]),
    people: [X.who('doc', pd, [[t14, 'doc231', q14d.o]]), X.who('me', pa, [[t14, 'pat231', q14.o]])] });
  // ---------- V15 [board] the tick made him allergic to red meat ----------
  X.whip(tMade, { zoom: 0.16 });
  X.board(B.meatBoard, tMade, tL8, { label: '15 board: tick -> no red meat', bg: '#7FD0F0', cam: X.KC(tMade, [[tMade, 540, 960, 1.0], [tL8, 540, 990, 1.06]], false) });
  // ---------- V16 the diner: a burger plate slides in, he eyes it, then pushes it away (diner_a) ----------
  const DN = 'diner_a', tbD = pt(DN, 'tableTop')[1], t16 = tL8 - 0.2, pN = X.place(DN, 'head', 'h231', 'no231', {}, 0.25, 1), kD = pN.r / 9;
  const P16 = { at: tBurger8 - t16 }, zN = X.headZ(pN, 400), slide = (t) => ss((t - tL8) / 0.5), plY = tbD, plateX = (t) => pN.hx + pN.f * pN.r * lerp(4.2, 1.25, slide(t));
  const dinerPlate = (g, tl, v, t) => { g.save(); g.translate(plateX(t), plY - 3.4 * kD); g.scale(kD, kD); B.dinerPlate(g); g.restore(); };
  X.whip(tL8, { dx: 150 });
  X.shot(DN, tL8, tL9, { label: '16 now: a burger slides in, he says no (palms out)', cam: X.KC(tL8, [[tL8, pN.hx + 1.0 * pN.r * pN.f, pN.hy + 1.2 * pN.r, zN * 0.92], [tL9, pN.hx + 1.1 * pN.r * pN.f, pN.hy + 1.2 * pN.r, zN * 0.97]]),
    people: [X.who('me', pN, [[t16, 'no231', P16]], { clipBelow: tbD })], fore: [layer(DN, 'mid'), dinerPlate] });
  X.key(tL8 + 0.5, tL9, 'plate', (t) => [plateX(t) - 11 * kD, plY - 6 * kD, plateX(t) + 11 * kD, plY]);
  // ---------- V17 for his birthday, a friend carries in the cake (living_b_party, behind the couch) ----------
  const LB = 'living_b_party', t17 = tL9 - 0.3, fr17 = standOn(X, LB, 'behind', 'girlE', 'carry231', {}, 1), z17 = X.headZ(fr17, 380), hip17 = X.jointAt(fr17, 'carry231', 0, {}, 'H')[1] + 0.3 * fr17.r;
  const cakeIn = (t) => { const a = X.jointAt(fr17, 'carry231', t - t17, {}, 'CF'), b = X.jointAt(fr17, 'carry231', t - t17, {}, 'CB'); return [(a[0] + b[0]) / 2, max(a[1], b[1]) + 0.15 * fr17.r]; }, cs17 = 1.15 * fr17.r / 34;
  const heldCake = (g, tl, v, t) => { const c = cakeIn(t); B.cake231(g, c[0], c[1], cs17, t); };
  X.whip(tL9, { dx: -150 });
  X.shot(LB, tL9, tCake, { label: '17 for his birthday: the friend brings the cake', cam: X.KC(tL9, [[tL9, fr17.hx, fr17.hy + 1.3 * fr17.r, z17 * 0.96], [tCake, fr17.hx, fr17.hy + 1.25 * fr17.r, z17 * 1.02]]),
    people: [X.who('pal', fr17, [[t17, 'carry231', {}]], { clipBelow: hip17 })], fore: [layer(LB, 'couch')] });
  X.key(tL9, tCake, 'cake', (t) => { const c = X.jointAt(fr17, 'carry231', t - t17, {}, 'CF'), s = 0.9 * fr17.r; return [c[0] - s, c[1] - 1.6 * s, c[0] + s, c[1] + 0.3 * s]; });
  // ---------- V18 THE GAG (hard cut, music stops): the chicken-nugget cake on the coffee table, he laughs on the couch (living_a_party two-shot) ----------
  const LA = 'living_a_party', tbA = pt(LA, 'tableTop'), qH = seated(LA, 'couchHip', 'h231', 'laugh231', {}, 1), qF = seated(LA, 'couchHip2', 'guyD', 'grin231', {}, -1), pH = qH.p, pF = qF.p;
  const zG = min(X.headZ(pH, 330), 1080 / (abs(pF.hx - pH.hx) + 4.6 * pH.r)), cxG = (pH.hx + pF.hx) / 2, cyG = (pH.hy + pF.hy) / 2 + 1.4 * pH.r, cs18 = 2.2 * pH.r / 34, ckX = (pH.hx + pF.hx) / 2;
  const tableCake = (g, tl, v, t) => B.cake231(g, ckX, tbA[1], cs18, t);
  X.shot(LA, tCake, END, { label: '18 gag: the chicken-nugget birthday cake', cam: X.KC(tCake, [[tCake, cxG, cyG + 0.2 * pH.r, zG * 1.0], [END, cxG, cyG + 0.3 * pH.r, zG * 1.08]]),
    people: [X.who('me', pH, [[tCake - 0.3, 'laugh231', qH.o]]), X.who('pal2', pF, [[tCake - 0.3, 'grin231', qF.o]])], fore: [layer(LA, 'table'), tableCake] });
  X.key(tCake, END, 'cake', () => [ckX - 17 * cs18, tbA[1] - 32 * cs18, ckX + 17 * cs18, tbA[1]]);
  // ---------- plates: living details + seats ----------
  regPlate(EA, (g, tl, v, so, t) => glow(g, mon[0], mon[1], 240, 'rgba(255,60,60,0.85)', 0.35 + 0.3 * max(0, sin(t * 9))));
  regPlate(CN, () => seatsN.forEach((f) => f()));
  for (const a of [CA, KC_, LA]) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  for (const a of [Y, YB, BD, BN, EW, EC, DN, LB]) regPlate(a);
  // ---------- captions + sound ----------
  X.caps({ em: ['burger', 'died.', 'hike,', 'tick', 'ankle.', 'burgers', 'two.', 'night,', 'hives.', 'lips', 'throat', 'tight.', 'brother', 'ER,', 'shot', 'blood', 'allergic', 'red', 'meat.', 'bite', 'birthday,', 'chicken', 'nuggets.'], yAt: () => 1400 });
  X.sf(tAlm - 0.1, 'whoosh', -12); X.sf(tAlm + 0.2, 'heartbeat', -14); X.sf(tTick - 0.1, 'whoosh', -12); X.sf(tStarts + 0.3, 'heartbeat', -15);
  X.sf(tL6 - 0.1, 'whoosh', -11); X.sf(tShot, 'pop', -16); X.sf(tCake, 'lowhit', -8);
  return X.done({ music: { t0: 0, t1: tCake }, beds: [[0, tAlm, 'room']] });
}
