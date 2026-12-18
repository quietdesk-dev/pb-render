// kit/wide/v3l218.js (W1b 12-17): s218 "What If You Didn't Poop for Two Months". From spec-skeleton.js (U1) + v3l206p / v3l213 patterns.
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s218-SHOTLIST.md. Real look (guyA: curly black hair) in a sky-blue tee; Mom = girlE. Never gross: no poop is shown
// (a lidded bucket, grey X-ray clumps, the stall from outside). Library sets only. Boards in kit/lib/boards218.js (+ the surgery doors from boards206.js).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, standOn, fitText, scrubs, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf } from './people.js';
import { chairRail } from '../lib/acts.js';
import * as B from '../lib/boards218.js';
import { sweatDrops } from '../lib/boards204.js';
const ANG = ['class_a', 'bed_teen_b', 'class_b', 'bath_s', 'living_a_day', 'bed_teen_a', 'living_b_day', 'yard_a', 'kitchen_f', 'er2_a', 'er2_b', 'bath_m'];   // W2b: yard_a (lungs, was a board) + er2_b (the surgeon, was the hall_b doors)
const X = await S0('s218-no-poop-two-months', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.surg = { ...REAL_CAST.docA, kind: 'scrubs', top: '#4A8AD8', pants: '#3A6AB8' };
const TEE = '#3FA0E0';
CAST.hero = { ...REAL_CAST.guyA, kind: 'tee', top: TEE, pants: '#2A2E5A' };
CAST.mom = { ...REAL_CAST.girlE, kind: 'sweater', top: '#E86AA0' };
// acts: holding it (arms crossed tight, determined), gaming relaxed, the swollen belly pose, the collapse onto the table, the relief cheer, Mom typing
const hands2 = (P, F, Bk) => { reach(P, 'F', F, 0); reach(P, 'B', Bk, 0); return P; };
const bellyHands = (P) => { const S = shoulderOf(P), l = P.lean, Bq = [P.rx + 0.4 * (S[0] - P.rx) + 16 * cos(l), P.ry + 0.4 * (S[1] - P.ry) + 16 * sin(l)]; reach(P, 'F', Bq, 0); reach(P, 'B', [Bq[0] - 6, Bq[1] + 6], 0); return P; };
// W2b: a sustained squirm (rotation about the hip, so a seated hip stays on its seat): the whole upper body + head rock, every second of the shot
const squirm = (P, t, a = 1, f = 8) => { const q = sin(t * f); P.lean += 0.08 * a * q; P.head += -0.06 * a * q + 0.05 * a * sin(t * f * 0.5 + 1); return P; };
ACTIONS.groan218 = (t, o = {}) => { const P = ACTIONS.sleepHead(t, o); P.head += 0.13 * sin(t * 6.5); P.ex = 'pain'; P.mouth = 0.3 + 0.25 * sin(t * 6.5 + 1); return P; };   // W2b: in bed he groans, the head rolls (V2 was still)
ACTIONS.squirm218 = (t, o = {}) => squirm(ACTIONS.bellyClutch(t, o), t, 1, 8.5);
ACTIONS.hold218 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P); hands2(P, [S[0] + 18, S[1] + 34], [S[0] + 12, S[1] + 40]); P.ex = 'determined'; P.mouth = 0.1 + 0.1 * sin(t * 8); return squirm(P, t, 1, 8); };
ACTIONS.gasp218 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), h = sin(t * 7.5); hands2(P, [S[0] + 16, S[1] + 26], [S[0] + 8, S[1] + 30]); P.lean += -0.06 + 0.07 * h; P.head += -0.12 * h; P.ex = 'pain'; P.mouth = 0.55 + 0.35 * h; return P; };   // W2b: can't breathe: big chest heaves, gasping, hands on his chest
ACTIONS.lift218 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), k = ss((t - (o.at ?? 0.3)) / 0.45), wob = 3 * sin(t * 13) * k; hands2(P, [S[0] + 34, S[1] + lerp(66, 12, k) + wob], [S[0] + 22, S[1] + lerp(68, 14, k) + wob]); P.lean += -0.1 * k + 0.04 * sin(t * 9) * k + 0.06 * sin(t * 8) * (1 - k); P.head += 0.05 * sin(t * 9) * k - 0.06 * sin(t * 8) * (1 - k); P.ex = 'determined'; P.mouth = 0.35 * k; return P; };   // W2b: the surgeon heaves the heavy bucket up on 'pull'
ACTIONS.game218 = (t, o = {}) => { const P = ACTIONS.hold(t, { prop: 'controller' }); P.ex = 'happy'; P.mouth = 0.2 + 0.2 * sin(t * 6); P.head = 0.04 * sin(t * 2); return squirm(P, t, 0.8, 5.5); };   // W2b: leans into the game
ACTIONS.swell218 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P); hands2(P, [S[0] + 40, S[1] + 52], [S[0] - 4, S[1] + 56]); P.ex = 'pain'; P.mouth = 0.35 + 0.15 * sin(t * 6); P.lean -= 0.12; return squirm(P, t, 0.6, 7); };
ACTIONS.slam218 = (t, o = {}) => { const k = ss((t - (o.at ?? 0)) / 0.3), P = ACTIONS.chairSlam(t, { slams: [] }); P.lean -= 0.85 * (1 - k); P.head += -0.1 * (1 - k) + 0.3 * k + 0.03 * sin(t * 7) * (1 - k); P.ex = k > 0.4 ? 'tired' : 'pain'; P.mouth = 0.3 + 0.3 * k; return P; };   // W1f: holding on to the chair back, then he folds over it (passes out)
ACTIONS.yay218 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), k = ss(t / 0.4), b = 6 * sin(t * 9) * k; hands2(P, [S[0] + 26 + 30 * k, S[1] - 30 * k + 30 * (1 - k) + b], [S[0] - 4 - 40 * k, S[1] - 26 * k + 30 * (1 - k) - b]); P.ex = 'grin'; P.mouth = 0.6; P.head = -0.06 * k; return P; };   // W1f: arms spread wide (V), hands clear of the face
ACTIONS.text218 = (t, o = {}) => { const P = ACTIONS.phone(t, o); let b = 0; for (const e of [0.75, 1.35, 1.95]) { const u = t - e; if (u > 0) b = max(b, Math.exp(-u * 5) * sin(min(u * 12, PI))); } P.head += 0.14 * b; P.lean += 0.07 * b; P.ry -= 5 * b; P.ex = 'grin'; P.mouth = 0.3 + 0.3 * b; return squirm(P, t, 0.5, 6); };   // W1f: excited typing bounces (subject events)
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  // a cartoon swollen belly over his tee (drawn as part of him: same tee colour + shading)
  const belly = (p, R0, pu = 0.08) => (g, tl, v, t) => { const R = R0 * (1 + pu * sin(t * 7)), x = p.belly[0] + 0.35 * p.r, y = p.belly[1] - 0.2 * p.r;   // W2b: the swollen belly heaves with each breath g.fillStyle = INK; g.beginPath(); g.ellipse(x, y, R * 1.06 + 5, R + 5, 0, 0, 7); g.fill(); g.fillStyle = TEE; g.beginPath(); g.ellipse(x, y, R * 1.06, R, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(0,0,0,0.15)'; g.beginPath(); g.ellipse(x + 0.25 * R, y + 0.2 * R, R * 0.75, R * 0.7, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.3)'; g.beginPath(); g.ellipse(x - 0.4 * R, y - 0.45 * R, R * 0.35, R * 0.2, -0.5, 0, 7); g.fill(); };
  // ---- word times (cloud take, exact) ----
  const tTwo = w(1, 'two') - 0.05, tHere = w(1, "Here's") - 0.05, tL2 = w(2, 'The') - 0.05, tHe2 = w(2, 'he') - 0.05, tL3 = w(3, 'At') - 0.05, tSo3 = w(3, 'so') - 0.05;
  const tL4 = w(4, 'Week') - 0.05, tAnd4 = w(4, 'and') - 0.05, tGoes = w(4, 'goes'), tL5 = w(5, 'By') - 0.05, tIt5 = w(5, 'it') - 0.05, tL6 = w(6, 'At') - 0.05, tCol = w(6, 'collapses'), tThe6 = w(6, 'The') - 0.05, tShows = w(6, 'his') - 0.05;
  const tL7 = w(7, 'Surgeons') - 0.05, tOf7 = w(7, 'of') - 0.05, tEleven = w(7, 'eleven'), tPull = w(7, 'pull'), tHeavy = w(7, 'heavier') - 0.05, tL8 = w(8, 'When') - 0.05, tMom = w(8, 'mom') - 0.25, tGag = w(8, 'and') - 0.05, tSends = w(8, 'sends');
  // ---------- V1 frame 0: in class, he squirms at his desk, holding it (class_a) ----------
  const CA = 'class_a', CAO = { seated: 1, at: 0.05, rock: 1 }, pa = X.place(CA, [pt(CA, 'head')[0], pt(CA, 'deskTop')[1] - 0.4 * ppm(CA, 'head'), ppm(CA, 'head')], 'hero', 'squirm218', CAO, 0.25, 1), zA = X.headZ(pa, 400), clipA = pt(CA, 'deskTop')[1] + 30;
  (SE[CA] = SE[CA] || []).push(clinicSeat(X, { p: pa, act: 'squirm218', o: CAO }));
  X.shot(CA, 0, tTwo, { label: '1 he has not pooped (squirming at his desk)', cam: X.KC(0, [[0, pa.hx + 0.3 * pa.r, pa.hy + 140 / zA, zA * 0.97], [tTwo, pa.hx + 0.25 * pa.r, pa.hy + 140 / (zA * 1.06), zA * 1.06]]),
    people: [X.who('me', pa, [[-0.5, 'squirm218', CAO]], { clipBelow: clipA })], fore: [layer(CA, 'mid'), (g, tl, v, t) => sweatDrops(g, pa.hx, pa.hy, pa.rh, t, 3)] });
  // ---------- V2 two months: flash-forward, in bed with a huge swollen belly under the blanket (bed_teen_b) ----------
  const BL = 'bed_teen_b', pB = X.place(BL, 'lieHead', 'hero', 'sleepHead', { at: 99 }, 0.25, 1), zB = X.headZ(pB, 400), dome = [pB.hx + 3.3 * pB.r, pB.hy + 1.2 * pB.r];
  X.whip(tTwo, { dx: 150 });
  X.shot(BL, tTwo, tL2, { label: '2 two months: the huge swollen belly under the blanket', cam: X.KC(tTwo, [[tTwo, pB.hx + 2.2 * pB.r, pB.hy + 0.6 * pB.r, zB * 0.72], [tL2, pB.hx + 2.2 * pB.r, pB.hy + 0.5 * pB.r, zB * 0.75]]),
    people: [{ ...X.who('me', pB, [[tTwo - 2, 'groan218', { at: 99 }]], { clipBelow: pB.hy + pB.r * 0.95 }), front: true }], fore: [layer(BL, 'blanket'), (g, tl, v, t) => { const k = ss((t - tTwo) / 0.5), R = (1.0 + 0.6 * k) * pB.r * (1 + 0.14 * k * sin(t * 8));   // W2b: the dome heaves
      g.fillStyle = INK; g.beginPath(); g.ellipse(dome[0], dome[1] - 0.2 * R, R * 1.25 + 6, R + 6, 0, PI, 0); g.fill(); g.fillStyle = '#5A7AE0'; g.beginPath(); g.ellipse(dome[0], dome[1] - 0.2 * R, R * 1.25, R, 0, PI, 0); g.fill(); g.fillStyle = 'rgba(255,255,255,0.25)'; g.beginPath(); g.ellipse(dome[0] - 0.4 * R, dome[1] - 0.8 * R, 0.4 * R, 0.18 * R, -0.3, 0, 7); g.fill();
      sweatDrops(g, pB.hx, pB.hy, pB.rh, t, 3); }] });
  X.key(tTwo + 0.6, tL2, 'belly', () => [dome[0] - 2.3 * pB.r, dome[1] - 2.2 * pB.r, dome[0] + 2.3 * pB.r, dome[1]]);
  // ---------- V3 [board] the school bathroom is so gross: the stall door swings open, stink clouds, flies ----------
  X.whip(tL2, { zoom: 0.16 });
  X.board(B.stallBoard, tL2, tHe2, { label: '3 board: the gross school bathroom stall', bg: '#5A786A', cam: X.KC(tL2, [[tL2, 540, 960, 1.0], [tHe2, 540, 940, 1.07]], false) });
  // ---------- V4 he holds it all day: back at a desk by the window, arms locked, determined (class_b) ----------
  const CB = 'class_b', HO = { seated: 1 }, pc = X.place(CB, [pt(CB, 'head')[0], 2240 - 0.4 * ppm(CB, 'head'), ppm(CB, 'head')], 'hero', 'hold218', HO, 0.25, 1), zC = X.headZ(pc, 400);
  (SE[CB] = SE[CB] || []).push(clinicSeat(X, { p: pc, act: 'hold218', o: HO }));
  X.whip(tHe2, { dx: -150 });
  X.shot(CB, tHe2, tL3, { label: '4 he holds it all day (in class)', cam: X.KC(tHe2, [[tHe2, pc.hx + 0.3 * pc.r, pc.hy + 140 / zC, zC * 0.97], [tL3, pc.hx + 0.3 * pc.r, pc.hy + 140 / (zC * 1.06), zC * 1.06]]),
    people: [X.who('me', pc, [[tHe2 - 0.5, 'hold218', HO]], { clipBelow: 2240 + 30 })], fore: [layer(CB, 'mid'), (g, tl, v, t) => sweatDrops(g, pc.hx, pc.hy, pc.rh, t, 2)] });
  // ---------- V5 at home it hurts too much: on the closed lid, wincing (bath_s) ----------
  const BS = 'bath_s', BO = { at: 0.1, rock: 1 }, qS = seated(BS, 'loHip', 'hero', 'squirm218', BO, -1), pS = qS.p, zS = X.headZ(pS, 380);
  X.whip(tL3, { dx: 150 });
  X.shot(BS, tL3, tSo3, { label: '5 at home it hurts too much (the bathroom)', cam: X.KC(tL3, [[tL3, pS.hx - 0.8 * pS.r, pS.hy + (960 - 780) / zS, zS * 0.97], [tSo3, pS.hx - 0.9 * pS.r, pS.hy + (960 - 790) / (zS * 1.06), zS * 1.06]]),
    people: [X.who('me', pS, [[tL3 - 0.3, 'squirm218', qS.o]])], fore: [(g, tl, v, t) => sweatDrops(g, pS.hx, pS.hy, pS.rh, t, 3)] });
  // ---------- V6 so he holds it again: on the couch, arms locked, determined (living_a_day) ----------
  const LA = 'living_a_day', qL = seated(LA, 'couchHip', 'hero', 'hold218'), pL = qL.p, zL = X.headZ(pL, 400);
  X.whip(tSo3, { dx: -150 });
  X.shot(LA, tSo3, tL4, { label: '6 so he holds it again (on the couch)', cam: X.KC(tSo3, [[tSo3, pL.hx + 0.3 * pL.r, pL.hy + 1.4 * pL.r, zL * 0.97], [tL4, pL.hx + 0.3 * pL.r, pL.hy + 1.35 * pL.r, zL * 1.05]]),
    people: [X.who('me', pL, [[tSo3 - 0.4, 'hold218', qL.o]])], fore: [layer(LA, 'table')] });
  // ---------- V7 [board] week by week, his gut stretches (the long balloon, WEEK 1-4) ----------
  const wk = [w(4, 'Week') - tL4, w(4, 'week') - tL4, w(4, 'gut') - tL4, w(4, 'stretches') - tL4 + 0.2];
  X.whip(tL4, { zoom: 0.16 });
  X.board(B.gutBoard, tL4, tAnd4, { label: '7 board: week by week the gut stretches', bg: '#C8604A', o: { weekAt: wk }, cam: X.KC(tL4, [[tL4, 540, 960, 1.0], [tAnd4, 540, 990, 1.07]], false) });
  // ---------- V8 and the urge goes away: on the bed edge gaming, the red URGE bubble over his head fades out (bed_teen_a) ----------
  const BA = 'bed_teen_a', GO = { seated: 1 }, qG = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'game218', GO), pG = qG.p, zG = X.headZ(pG, 400), ux = pG.hx + 1.7 * pG.r, uy = pG.hy - 1.9 * pG.r, uR = 0.75 * pG.r;
  X.whip(tAnd4, { dx: 150 });
  X.shot(BA, tAnd4, tL5, { label: '8 and the urge goes away (gaming, the URGE bubble fades)', cam: X.KC(tAnd4, [[tAnd4, pG.hx + 0.6 * pG.r, pG.hy + 1.0 * pG.r, zG * 0.97], [tL5, pG.hx + 0.6 * pG.r, pG.hy + 1.0 * pG.r, zG * 1.05]]),
    people: [X.who('me', pG, [[tAnd4 - 0.5, 'game218', qG.o]])], fore: [layer(BA, 'mid'), (g, tl, v, t) => { const a = 1 - cl((t - tGoes) / 0.6); if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(ux, uy); g.scale(1 - 0.3 * (1 - a), 1 - 0.3 * (1 - a));
      g.fillStyle = INK; g.beginPath(); g.arc(0, 0, uR + 6, 0, 7); g.fill(); g.beginPath(); g.moveTo(-0.5 * uR, 0.7 * uR); g.lineTo(-0.9 * uR, 1.4 * uR); g.lineTo(-0.1 * uR, 0.9 * uR); g.fill(); g.fillStyle = '#FF4A3A'; g.beginPath(); g.arc(0, 0, uR, 0, 7); g.fill();
      g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-0.35 * uR, -0.6 * uR, 0.5 * uR, 0.35 * uR, 0.08 * uR); g.fill(); g.beginPath(); g.ellipse(-0.05 * uR, 0, 0.5 * uR, 0.22 * uR, 0, 0, 7); g.fill(); g.beginPath(); g.roundRect(-0.2 * uR, 0.1 * uR, 0.35 * uR, 0.45 * uR, 0.08 * uR); g.fill(); g.restore(); }] });
  X.key(tAnd4, tGoes, 'urge', () => [ux - uR - 10, uy - uR - 10, ux + uR + 10, uy + 1.4 * uR]);
  // ---------- V9 by week six, his belly is so swollen: on the couch, the belly round as a basketball, the WEEK 6 sign on the wall (living_b_day) ----------
  const LB = 'living_b_day', qW = seated(LB, 'couchHip', 'hero', 'swell218'), pW = qW.p, zW = X.headZ(pW, 380), w6 = [pW.hx + 1.35 * pW.r, pW.hy - 2.0 * pW.r];
  X.whip(tL5, { dx: -150 });
  X.shot(LB, tL5, tIt5, { label: '9 week six: his belly is so swollen (WEEK 6)', cam: X.KC(tL5, [[tL5, pW.hx, pW.hy + 1.5 * pW.r, zW * 0.95], [tIt5, pW.hx, pW.hy + 1.45 * pW.r, zW * 1.03]]),
    people: [X.who('me', pW, [[tL5 - 0.4, 'swell218', qW.o]])], fore: [layer(LB, 'couch'), belly(pW, 1.45 * pW.r), (g, tl, v, t) => { B.tag(g, 'WEEK 6', w6[0], w6[1], 2.6 * pW.r, 1.0 * pW.r, '#FFE14A', INK, (t - tL5) / 0.3); sweatDrops(g, pW.hx, pW.hy, pW.rh, t, 3); }] });
  X.key(tL5 + 0.3, tIt5, 'week6', () => [w6[0] - 1.4 * pW.r, w6[1] - 0.6 * pW.r, w6[0] + 1.4 * pW.r, w6[1] + 0.6 * pW.r]);
  // ---------- V10 it squeezes his lungs: at the backyard table he gasps for air, hands on his chest, the huge belly heaving (yard_a) [W2b: was the lungs board] ----------
  const YA = 'yard_a', qP = seated(YA, 'tblHip', 'hero', 'gasp218', {}, 1), pP = qP.p, zP = X.headZ(pP, 400);
  X.whip(tIt5, { dx: 150 });
  X.shot(YA, tIt5, tL6, { label: '10 it squeezes his lungs (gasping at the patio table)', cam: X.KC(tIt5, [[tIt5, pP.hx + 0.2 * pP.r, pP.hy + 1.5 * pP.r, zP * 0.95], [tL6, pP.hx + 0.2 * pP.r, pP.hy + 1.45 * pP.r, zP * 1.03]]),
    people: [X.who('me', pP, [[tIt5 - 0.4, 'gasp218', qP.o]])], fore: [belly(pP, 1.45 * pP.r, 0.1), layer(YA, 'patio'), (g, tl, v, t) => sweatDrops(g, pP.hx, pP.hy, pP.rh, t, 3)] });
  // ---------- V11 at week eight, he collapses: at the kitchen table he slumps onto it (kitchen_b) ----------
  const KB = 'kitchen_f', KO = { at: tCol - tL6 }, R0 = chairRail(), [rxK, ryK] = pt(KB, 'chairBack'), pK = X.place(KB, [rxK, ryK, X.proj(KB, [-1.32, 0.95, -0.5])[2]], 'hero', 'slam218', KO, 0.25, 1), zK = X.headZ(pK, 340), cbK = pt(KB, 'chairPanelBot')[1];
  { const dx = rxK - (pK.x + R0[0] * pK.sc * pK.f), dy = ryK - (pK.y + R0[1] * pK.sc); pK.x += dx; pK.y += dy; pK.hx += dx; pK.hy += dy; pK.chest = [pK.chest[0] + dx, pK.chest[1] + dy]; pK.belly = [pK.belly[0] + dx, pK.belly[1] + dy]; }
  const chairFore = (g, tl, v, t) => { const a = pt(KB, 'chairRailA'), b2 = pt(KB, 'chairRailB'), kk = (b2[1] - a[1]) / (b2[0] - a[0]), y = (x) => a[1] + kk * (x - a[0]) - 6;
    g.save(); g.beginPath(); g.moveTo(-1e4, y(-1e4)); g.lineTo(1e4, y(1e4)); g.lineTo(1e4, 1e5); g.lineTo(-1e4, 1e5); g.closePath(); g.clip(); layer(KB, 'chair')(g, tl, v, t); g.restore(); };
  X.whip(tL6, { dx: 150 }); X.shake(tCol + 0.25, 22, 0.4);
  X.shot(KB, tL6, tThe6, { label: '11 week eight: he collapses over the kitchen chair', cam: X.KC(tL6, [[tL6, pK.belly[0] + 1.8 * pK.r, pK.belly[1] - 1.4 * pK.r, zK * 0.9], [tCol, pK.belly[0] + 2.0 * pK.r, pK.belly[1] - 1.2 * pK.r, zK * 0.94], [tThe6, pK.belly[0] + 2.3 * pK.r, pK.belly[1] - 0.9 * pK.r, zK * 0.98]]),
    people: [X.who('me', pK, [[tL6, 'slam218', KO]], { clipBelow: cbK })], fore: [chairFore, (g, tl, v, t) => B.tag(g, 'WEEK 8', pK.belly[0] + 2.6 * pK.r, pK.belly[1] - 4.2 * pK.r, 2.4 * pK.r, 1.0 * pK.r, '#FF8A3A', INK, (t - tL6) / 0.3)] });
  // ---------- V12 the ER: in the bed, the monitor beeping (er2_a) ----------
  const EA = 'er2_a', pE = X.place(EA, 'head', 'hero', 'sleepHead', { at: 99 }, 0.25, 1), zE = X.headZ(pE, 400);
  X.whip(tThe6, { dx: -150 });
  X.shot(EA, tThe6, tShows, { label: '12 the ER', cam: X.KC(tThe6, [[tThe6, pE.hx - 0.5 * pE.r, pE.hy + 1.1 * pE.r, zE * 0.94], [tShows, pE.hx - 0.4 * pE.r, pE.hy + 1.0 * pE.r, zE * 1.03]]),
    people: [{ ...X.who('me', pE, [[tThe6 - 2, 'sleepHead', { at: 99 }]], { clipBelow: pE.hy + pE.r * 0.95 }), front: true }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- V13 [board] the X-ray shows his gut packed solid ----------
  X.whip(tShows, { zoom: 0.16 });
  X.board(B.xrayBoard, tShows, tL7, { label: '13 board: the X-ray, the gut packed solid', bg: '#1450B0', cam: X.KC(tShows, [[tShows, 540, 960, 1.0], [tL7, 540, 1060, 1.1]], false) });
  // ---------- V14 surgeons pull out eleven pounds of poop: a masked surgeon heaves up a big LIDDED bucket on 'pull', '11 LB' pops on 'eleven' (er2_b) [W2b: was the hall_b doors] ----------
  const EB = 'er2_b', LO = { at: tPull - tL7 }, pU = X.place(EB, 'nurse', 'surg', 'lift218', LO, 0.25, -1), zU = X.headZ(pU, 430), bW = 2.3 * pU.r;
  const bAt = (t) => { const a = X.jointAt(pU, 'lift218', t - tL7, LO, 'CF'), b = X.jointAt(pU, 'lift218', t - tL7, LO, 'CB'); return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
  X.whip(tL7, { dx: 150 });
  X.shot(EB, tL7, tHeavy, { label: '14 surgeons pull out eleven pounds (the lidded bucket, 11 LB)', cam: X.KC(tL7, [[tL7, pU.hx - 0.6 * pU.r, pU.hy + 560 / zU, zU * 0.97], [tHeavy, pU.hx - 0.6 * pU.r, pU.hy + 560 / (zU * 1.04), zU * 1.04]]),
    people: [X.who('surg', pU, [[tL7, 'lift218', LO]])], fore: [layer(EB, 'mid'), (g, tl, v, t) => { const [bx, by] = bAt(t); B.bucket(g, bx, by, bW, cl((t - tEleven) / 0.3)); }] });
  X.tops(tL7, tHeavy, [(g, tl, v, t) => scrubs(g, pU, 'lift218', LO, tL7, t, '#5FC8E0', '#CFEFF8')]);
  X.key(tL7, tHeavy, 'bucket', (t) => { const [bx, by] = bAt(t ?? tL7); return [bx - 0.62 * bW, by - 0.15 * bW, bx + 0.62 * bW, by + 1.3 * bW]; });
  // ---------- V15 [board] heavier than a newborn baby: the balance scale (lidded bucket 11 LB slams down, the baby 7 LB rises) ----------
  X.whip(tHeavy, { zoom: 0.16 });
  X.board(B.balanceBoard, tHeavy, tL8, { label: '15 board: 11 LB vs a newborn baby 7 LB', bg: '#3A8AD0', o: { tipAt: 0.15 }, cam: X.KC(tHeavy, [[tHeavy, 540, 960, 1.0], [tL8, 540, 990, 1.06]], false) });
  // ---------- V16 when he finally goes on his own: behind the vanity, arms up, a huge grin (bath_m) ----------
  const BM = 'bath_m', qY = seated(BM, 'loHip', 'hero', 'yay218', {}, 1), pY = qY.p, zY = X.headZ(pY, 380);
  X.whip(tL8, { dx: -150 });
  X.shot(BM, tL8, tMom, { label: '16 he finally goes on his own (arms up, relief)', cam: X.KC(tL8, [[tL8, pY.hx, pY.hy + (960 - 860) / zY, zY * 0.97], [tMom, pY.hx, pY.hy + (960 - 860) / (zY * 1.05), zY * 1.05]]),
    people: [X.who('me', pY, [[tL8 - 0.1, 'yay218', qY.o]])], fore: [layer(BM, 'vanity'), (g, tl, v, t) => { for (let i = 0; i < 6; i++) { const a = i * 1.05 + t * 1.5, d = (2.2 + 0.3 * sin(t * 5 + i)) * pY.r; glow(g, pY.hx + cos(a) * d, pY.hy + sin(a) * d * 0.7, 0.25 * pY.r, 'rgba(255,240,150,0.95)', 0.8); } }] });
  // ---------- V17 his mom tells the family chat: Mom on the couch, typing, grinning (living_a_day, a new subject) ----------
  const qM = seated(LA, 'couchHip', 'mom', 'text218'), pMo = qM.p, zMo = X.headZ(pMo, 400);
  X.whip(tMom, { dx: 150 });
  X.shot(LA, tMom, tGag, { label: '17 his mom tells the family chat (typing)', cam: X.KC(tMom, [[tMom, pMo.hx + 0.4 * pMo.r, pMo.hy + 1.4 * pMo.r, zMo * 0.97], [tGag, pMo.hx + 0.4 * pMo.r, pMo.hy + 1.35 * pMo.r, zMo * 1.05]]),
    people: [X.who('mom', pMo, [[tMom - 0.5, 'text218', qM.o]])], fore: [layer(LA, 'table')] });
  // ---------- V18 THE GAG (hard cut, music stops, low hit): and Grandma sends a thumbs-up (the family chat) ----------
  X.board(B.chatBoard, tGag, END, { label: '18 gag: Grandma sends a thumbs-up', diagram: false, o: { gAt: tSends - tGag }, cam: X.KC(tGag, [[tGag, 540, 960, 1.0], [END, 540, 990, 1.07]], false) });
  // ---------- plates ----------
  regPlate(EA, (g, tl, v, so, t) => { const M = pt(EA, 'monitor'); glow(g, M[0], M[1], 300, 'rgba(80,255,140,0.8)', 0.3 + 0.2 * (sin(t * 8) > 0 ? 1 : 0)); });
  for (const a of ANG) if (a !== EA) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound ----------
  X.caps({ em: ['poop', 'months.', 'gross,', 'holds', 'hurts', 'again.', 'stretches,', 'urge', 'six,', 'swollen,', 'lungs.', 'collapses.', 'x-ray', 'solid.', 'eleven', 'pounds', 'newborn', 'mom', 'grandma', 'thumbs-up.'], yAt: () => 1400 });
  X.sf(0.1, 'strain', -18); X.sf(tTwo - 0.1, 'whoosh', -12); X.sf(tL2 + 0.4, 'boing', -18); X.sf(tL3 + 0.3, 'strain', -15); X.sf(tL4 - 0.1, 'whoosh', -11);
  X.sf(tGoes, 'pop', -16); X.sf(tL5 + 0.2, 'heartbeat', -15); X.sf(tCol + 0.25, 'thump', -6); X.sf(tCol + 0.27, 'lowhit', -12);
  for (let i = 0; i < 3; i++) X.sf(tThe6 + 0.1 + i * 0.35, 'beep', -14); X.sf(tShows + 0.4, 'ding', -15); X.sf(tPull + 0.1, 'strain', -14); X.sf(tEleven + 0.3, 'pop', -14);
  X.sf(tL8 + 0.3, 'cheer', -16); X.sf(tGag, 'lowhit', -8); X.sf(tSends + 0.05, 'pop', -12); X.sf(tSends + 0.3, 'ding', -14);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, tTwo, 'room'], [tThe6, tShows, 'ward']] });
}
