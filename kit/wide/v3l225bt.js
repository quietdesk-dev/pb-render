// kit/wide/v3l225.js (W2f 12-18): s225 "What If You Drank a Wasp in Your Soda". From kit/lib/spec-skeleton.js (U1). Shot list: Videos\Powerbound\shorts-v3\READY-1218\s225-SHOTLIST.md.
// Real look: hero guyA (blue tee), uncle guyD (orange shirt), nurse nurseA, brother guyE. Places: yard (a/b/c), ER (er2_a/w/c), kitchen_e, street_a, car (s/ps), camp (a_day/c_day)
// + 4 boards (kit/lib/boards225.js). Props never float: the can is in his hand or on the table, the burger/plate in a hand. Every cut hangs on a word of the cloud take.
import { S0, ss, cl, lerp, glow, pt, layer, regPlate, clinicSeat, carRider, carDriver, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, holdAt, mouthOf, useAt, U_IN } from './people.js';
import { addProp } from '../lib/acts.js';
import * as B from '../lib/boards225.js';
import { BED } from '../lib/bed.js'; BED.on = true;   // W2n bed-body TEST copy (delete after the test)
const ANG = ['yard_a', 'er2_a', 'yard_b', 'yard_c', 'kitchen_e', 'street_a', 'car_s', 'car_ps', 'er2_w', 'er2_c', 'camp_a_day', 'camp_c_day'];
const X = await S0('s225-wasp-in-soda', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.h225 = { ...REAL_CAST.guyA, kind: 'tee', top: '#2F7FE0', pants: '#2A2E5A' };   // never change skin for a gag (red flush = a glow, same skin)
CAST.u225 = { ...REAL_CAST.guyD, top: '#E8722A' };
CAST.b225 = { ...REAL_CAST.guyE };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
addProp('can225', 4.8, 'h', { rot: -PI / 2, use: [-2.6, -7.5], band: 7.5, draw: B.canDraw });
addProp('burger225', 4.5, 'w', { rot: 0, use: [0, 0], band: 3, draw: B.burgerDraw });
addProp('plate225', 9, 'w', { rot: 0, use: [0, 0], band: 3, draw: B.plateDraw });
addProp('syr225', 6, 'w', { rot: -PI / 2, use: [0, 0], band: 2, draw(g) { g.fillStyle = 'rgba(230,245,255,0.95)'; g.strokeStyle = INK; g.lineWidth = 0.5; rr(g, -4, -1.2, 7, 2.4, 0.6); g.fill(); g.stroke();
  g.fillStyle = '#F2C230'; g.fillRect(-1, -0.9, 3.8, 1.8); g.fillStyle = '#8A8F9A'; g.fillRect(3, -0.25, 4.5, 0.5); g.fillStyle = '#2F7FE0'; g.fillRect(-6, -1.6, 2, 3.2); } });
// ---------- acts ----------
const toRig = (p, s) => [(s[0] - p.x) / (p.sc * p.f), (s[1] - p.y) / p.sc];
// sets the can down on the table: the can travels from his chest to the table top and his hand stays on it (o.tgt = rig grip point, o.at = start)
ACTIONS.set225 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss((t - (o.at ?? 0)) / 0.55), C0 = [S[0] + 30, S[1] + 12];
  reach(P, 'F', [lerp(C0[0], o.tgt[0], k), lerp(C0[1], o.tgt[1], k)], 0.6); P.hF = 'fist'; reach(P, 'B', [S[0] + 14, S[1] + 56], 0.2);
  P.lean += 0.06 * k + 0.08 * sin(t * 3.1); P.head += 0.05 * k + 0.1 * sin(t * 2.4); P.ex = 'happy'; P.mouth = 0.15 + 0.1 * max(0, sin(t * 4)); return P; };
// grabs a burger off the griddle: the open hand reaches down to it (o.tgt), at o.pick the burger is in his hand and comes up to the chest
ACTIONS.grab225 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), pk = o.pick ?? 0.4; P.ex = 'grin'; P.mouth = 0.3;
  if (t < pk) { const k = ss(t / pk); reach(P, 'F', [lerp(S[0] + 30, o.tgt[0], k), lerp(S[1] + 50, o.tgt[1], k)], 0.9); P.hF = 'open'; }
  else { const k = ss((t - pk) / 0.4); holdAt(P, 'F', 'burger225', [lerp(o.tgt[0], S[0] + 34, k), lerp(o.tgt[1], S[1] + 34, k)], 0); P.grips.push({ side: 'F', name: 'burger225' }); }
  reach(P, 'B', [S[0] + 12, S[1] + 56], 0.2); return P; };
// the big gulp, eyes shut (not looking)
const sipA = (t, o) => { const P = ACTIONS.calmWatch(t, {}), lift = ss((t - (o.up ?? -1)) / 0.35), tp = lift * ((o.tip ?? 0.3) + 0.12 * sin(t * 6.5)); P.head -= 0.12 * tp + (o.shut ? 0.08 * sin(t * 6.5) : 0); P.lean += (o.shut ? 0.06 : 0.02) * sin(t * 3.2);
  const S = shoulderOf(P), M0 = mouthOf(P), M = [lerp(S[0] + 30, M0[0] + 2, lift), lerp(S[1] + 52, M0[1] + 6, lift)];
  useAt(P, 'F', 'can225', M, lerp(0.15, 0.8, lift) + 0.5 * tp, lift > 0.97); reach(P, 'B', [S[0] + 14, S[1] + 56], 0.2);
  P.ex = o.shut && lift > 0.7 ? 'asleep' : 'calm'; P.mouth = lift > 0.8 ? 0.3 : 0.1; return P; };
ACTIONS.gulp225 = (t, o = {}) => sipA(t, { up: 0.15, tip: 0.55, shut: 1 });
// frame 0: mid-sip, happy
ACTIONS.sip225 = (t, o = {}) => sipA(t, { up: -1, tip: 0.3 });
// trying to talk: one hand at the throat, the mouth works, nothing comes out
ACTIONS.swell225 = (t, o = {}) => { const P = ACTIONS.choke(t, o); P.lean += 0.06 * sin(t * 3.3); P.head += 0.06 * sin(t * 2.7); return P; };
ACTIONS.mute225 = (t, o = {}) => { const P = ACTIONS.choke(t, o); P.lean += 0.05 * sin(t * 3); P.mouth = 0.15 + 0.45 * max(0, sin(t * 7)); P.ex = 'scared'; return P; };
// gasping in the ER bed
ACTIONS.gaspBed225 = (t, o = {}) => { const P = ACTIONS.bedHead(t, o); P.mouth = 0.45 + 0.25 * sin(t * 8); P.mouthO = 1; P.head += 0.14 * sin(t * 4.2); P.lean += 0.05 * sin(t * 4.2 + 1); return P; };
// relief in the ER bed: slow deep breaths, the head rolls
ACTIONS.relief225 = (t, o) => { const P = ACTIONS.bedHead(t, o); P.head += 0.12 * sin(t * 2.3); P.lean += 0.04 * sin(t * 2.3 + 0.8); P.mouth = 0.2 + 0.2 * max(0, sin(t * 2.3)); return P; };
// the nurse: the syringe comes in toward him and back, she nods
ACTIONS.shot225 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss(t / 0.5) * (0.85 + 0.15 * sin(t * 3)), T = o.tgt || [S[0] + 56, S[1] + 36]; holdAt(P, 'F', 'syr225', [lerp(S[0] + 30, T[0], k), lerp(S[1] + 30, T[1], k)], 0); P.grips.push({ side: 'F', name: 'syr225' });
  reach(P, 'B', [S[0] + 16, S[1] + 52], 0.2); P.lean += 0.03 * k; P.head += 0.06 * sin(t * 3.4); P.ex = 'determined'; P.mouth = 0.1; return P; };
// seated on the log holding the paper plate (front hand), the back hand under it
ACTIONS.plate225 = (t, o = {}) => { const P = ACTIONS.seated(t, { furn: false }), S = shoulderOf(P), b = 3 * sin(t * 2.2); P.lean += 0.05 * sin(t * 2.2); P.head += 0.07 * sin(t * 3.1); holdAt(P, 'F', 'plate225', [S[0] + 36, S[1] + 46 + b], 0); P.grips.push({ side: 'F', name: 'plate225' });
  reach(P, 'B', [S[0] + 26, S[1] + 52 + b], 0.4); P.ex = t > (o.scare ?? 99) ? 'scared' : 'happy'; P.mouth = t > (o.scare ?? 99) ? 0.35 : 0.2; return P; };
// the gag: he holds the plate out (o.M rig point) on 'hands', lets go at o.take, the hand comes back
ACTIONS.give225 = (t, o = {}) => { const P = ACTIONS.seated(t, { furn: false }), S = shoulderOf(P), C0 = [S[0] + 36, S[1] + 46], k = ss((t - o.at) / 0.4);
  if (t < o.take) { holdAt(P, 'F', 'plate225', [lerp(C0[0], o.M[0], k), lerp(C0[1], o.M[1], k)], 0); P.grips.push({ side: 'F', name: 'plate225' }); }
  else { const r = ss((t - o.take) / 0.35); reach(P, 'F', [lerp(o.M[0], S[0] + 28, r), lerp(o.M[1], S[1] + 54, r)], 0.5); P.hF = 'open'; }
  reach(P, 'B', [S[0] + 22, S[1] + 54], 0.3); P.ex = 'flat'; P.mouth = 0.05; P.head -= 0.04 + 0.05 * sin(t * 2.6); P.lean += 0.04 * sin(t * 2.6 + 1); return P; };
// the brother: his hand comes up to the plate (o.M) and takes it at o.take, pulls it to his lap and looks down at it
ACTIONS.take225 = (t, o = {}) => { const P = ACTIONS.seated(t, { furn: false }), S = shoulderOf(P), C1 = [S[0] + 34, S[1] + 30];
  if (t < o.take) { const k = ss((t - (o.take - 0.45)) / 0.45); reach(P, 'F', [lerp(S[0] + 28, o.M[0], k), lerp(S[1] + 54, o.M[1], k)], 0.6); P.hF = 'open'; P.ex = 'curious'; }
  else { const k = ss((t - o.take) / 0.4); reach(P, 'F', [lerp(o.M[0], C1[0], k), lerp(o.M[1], C1[1], k)], 0.6); P.hF = 'fist'; P.head += 0.16 * k + 0.05 * sin(t * 7) * k; P.lean -= 0.04 * k; P.ex = t > o.take + 0.5 ? 'shocked' : 'curious'; }
  reach(P, 'B', [S[0] + 18, S[1] + 56], 0.3); P.mouth = 0.1; return P; };

export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const J = (p, act, o, t0, name) => (t) => X.jointAt(p, act, t - t0, o, name);
  const neckGlow = (p, act, o, t0, a) => (g, tl, v, t) => { const h = X.jointAt(p, act, t - t0, o, 'Hd'); glow(g, h[0] + 0.1 * p.r * p.f, h[1] + 1.05 * p.r, 1.1 * p.r, 'rgba(255,50,40,0.9)', a(t) * (0.8 + 0.2 * sin(t * 9))); };
  // ---- word times (cloud take, exact) ----
  const tAnd1 = w(1, 'and') - 0.05, tHere = w(1, "Here's") - 0.05, tL2 = w(2, 'At') - 0.05, tSets = w(2, 'sets'), tAnd2 = w(2, 'and') - 0.05, tGrabs = w(2, 'grabs');
  const tL3 = w(3, 'A') - 0.05, tAnd3 = w(3, 'and') - 0.05, tCrawl = w(3, 'crawls'), tL4 = w(4, 'He') - 0.05, tL5 = w(5, 'The') - 0.05, tStings = w(5, 'stings'), tAnd5 = w(5, 'and') - 0.05;
  const tL6 = w(6, 'Within') - 0.05, tAnd6 = w(6, 'and') - 0.05, tL7 = w(7, 'His') - 0.05, tER = w(7, 'ER') - 0.05, tL8 = w(8, 'A') - 0.05, tShot = w(8, 'shot'), tAnd8 = w(8, 'and') - 0.05;
  const tL9 = w(9, 'Next') - 0.05, tWasp9 = w(9, 'wasp'), tLands = w(9, 'lands') - 0.05, tGag = w(9, 'He') - 0.05, tHands = w(9, 'hands'), tPlate = w(9, 'plate');
  // ---------- V1 FRAME 0: mid-sip at the gingham table, a wasp buzzing around the can (yard_a) ----------
  const Y = 'yard_a', tbY = pt(Y, 'tableTop')[1], p1 = X.place(Y, 'tblHead', 'h225', 'sip225', {}, 0.25, 1), z1 = X.headZ(p1, 420), t1 = -0.9;
  const waspNear = (p, act, o, t0, rad, sc) => (g, tl, v, t) => { const c = X.jointAt(p, act, t - t0, o, 'CF'), a = t * 5.5; B.wasp(g, c[0] + 1.1 * p.r * p.f + rad * p.r * cos(a), c[1] - 0.2 * p.r + 0.5 * rad * p.r * sin(a * 1.3), sc * p.r / 60, t, { ang: -0.3 + 0.4 * sin(a) }); };
  X.shot(Y, 0, tAnd1, { label: '1 mid-sip, a wasp at the can', cam: X.KC(0, [[0, p1.hx + 0.3 * p1.r, p1.hy + 80 / z1, z1 * 0.97], [tAnd1, p1.hx + 0.3 * p1.r, p1.hy + 70 / z1, z1 * 1.04]]),
    people: [{ ...X.who('me', p1, [[t1, 'sip225', {}]], { clipBelow: tbY }), yaw: 0.9 }], fore: [layer(Y, 'patio'), waspNear(p1, 'sip225', {}, t1, 0.45, 0.55)] });
  X.key(0, tAnd1, 'can', (t) => { const c = X.jointAt(p1, 'sip225', t - t1, {}, 'CF'), s = 0.5 * p1.r; return [c[0] - s, c[1] - s, c[0] + s, c[1] + s]; });
  // ---------- V2 almost died: flash-forward, gasping in the ER bed, the monitor flashing red (er2_a) ----------
  const EA = 'er2_a', GB = { exAt: [[0, 'scared']] }, pA = X.place(EA, 'head', 'h225', 'gaspBed225', GB, 0.25, 1), zA = X.headZ(pA, 380), mon = pt(EA, 'monitor');
  X.whip(tAnd1, { dx: 150 });
  X.shot(EA, tAnd1, tL2, { label: '2 almost died: gasping in the ER', cam: X.KC(tAnd1, [[tAnd1, pA.hx + 0.5 * pA.r, pA.hy + 0.2 * pA.r, zA * 0.97], [tL2, pA.hx + 0.45 * pA.r, pA.hy + 0.15 * pA.r, zA * 1.06]]),
    people: [{ ...X.who('me', pA, [[tAnd1 - 1, 'gaspBed225', GB]], { clipBelow: pA.hy + pA.r * 0.95 }), front: true }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- V3 at a cookout he sets the can down on the table (yard_a), his hand stays on it ----------
  const cH = 1.2 * 16.4 * p1.sc, cW = cH * 7.2 / 15.4, canBase = [p1.hx + 0.75 * p1.r, tbY + 0.1 * p1.r], p3 = X.place(Y, 'tblHead', 'h225', 'set225', { tgt: [0, 0], at: 0 }, 0.25, 1);
  const S3 = { tgt: toRig(p3, [canBase[0], canBase[1] - 0.7 * cH]), at: tSets - (tL2 - 0.3) }, z3 = X.headZ(p3, 400);
  const canAt = (g, cx, cyC) => { g.save(); g.translate(cx, cyC); g.scale(cH / 15.4, cH / 15.4); B.canDraw(g); g.restore(); };
  const heldCan = (g, tl, v, t) => { const c = X.jointAt(p3, 'set225', t - (tL2 - 0.3), S3, 'CF'); canAt(g, c[0], c[1] + 0.2 * cH); };
  X.whip(tL2, { dx: -150 });
  X.shot(Y, tL2, tAnd2, { label: '3 he sets the can down on the table', cam: X.KC(tL2, [[tL2, p3.hx + 0.6 * p3.r, p3.hy + 90 / z3 + 0.8 * p3.r, z3 * 0.94], [tAnd2, p3.hx + 0.6 * p3.r, p3.hy + 85 / z3 + 0.8 * p3.r, z3 * 1.0]]),
    people: [{ ...X.who('me', p3, [[tL2 - 0.3, 'set225', S3]], { clipBelow: tbY }), yawAt: (tl) => 0.15 + 0.75 * ss((tl - 1.7) / 0.35) }], fore: [layer(Y, 'patio'), heldCan] });
  X.key(tL2, tAnd2, 'can', (t) => { const c = X.jointAt(p3, 'set225', t - (tL2 - 0.3), S3, 'CF'), s = 0.45 * p3.r; return [c[0] - s, c[1] - s, c[0] + s, c[1] + s]; });
  // ---------- V4 and grabs a burger off the griddle (yard_b) ----------
  const YB = 'yard_b', gY = pt(YB, 'griddle')[1], p4 = standOn(X, YB, 'cook', 'h225', 'grab225', { tgt: [0, 0] }, -1), z4 = X.headZ(p4, 420), grd = pt(YB, 'griddle'), G4 = { tgt: toRig(p4, [grd[0], grd[1] - 0.1 * p4.r]), pick: tGrabs + 0.2 - (tAnd2 - 0.1) };
  X.whip(tAnd2, { dx: 150 });
  X.shot(YB, tAnd2, tL3, { label: '4 he grabs a burger off the griddle', cam: X.KC(tAnd2, [[tAnd2, p4.hx - 0.5 * p4.r, p4.hy + (960 - 820) / z4, z4 * 0.97], [tL3, p4.hx - 0.5 * p4.r, p4.hy + (960 - 830) / z4, z4 * 1.04]]),
    people: [X.who('me', p4, [[tAnd2 - 0.1, 'grab225', G4]], { clipBelow: gY - 0.8 * p4.r })], fore: [layer(YB, 'grill')] });
  // ---------- V5 [board] the sugar smell: the wasp flies to the can ----------
  X.whip(tL3, { zoom: 0.16 });
  X.board(B.canBoard, tL3, tAnd3, { label: '5 board: the wasp smells the sugar', bg: '#46A8F8', cam: X.KC(tL3, [[tL3, 540, 960, 1.0], [tAnd3, 540, 990, 1.05]], false) });
  // ---------- V6 insert: the can on the table, the wasp crawls into the opening (yard_a, nobody) ----------
  const cx6 = canBase[0], cb6 = canBase[1], z6 = 380 / cH;
  const tableCan = (crawl) => (g, tl, v, t) => { canAt(g, cx6, cb6 - cH / 2);
    g.fillStyle = '#C9CED6'; g.beginPath(); g.ellipse(cx6, cb6 - cH, 0.5 * cW, 0.15 * cW, 0, 0, 7); g.fill(); g.fillStyle = '#1A1410'; g.beginPath(); g.ellipse(cx6 + 0.15 * cW, cb6 - cH, 0.18 * cW, 0.07 * cW, 0, 0, 7); g.fill();
    if (!crawl) return; const k = ss((t - tAnd3 - 0.1) / 0.9), gone = ss((t - tAnd3 - 0.95) / 0.3); if (gone >= 1) return;
    g.save(); g.beginPath(); g.rect(cx6 - 3 * cW, cb6 - cH - 4 * cW, 6 * cW, 4 * cW - 0.02 * cW); g.clip(); g.globalAlpha = 1 - gone;
    B.wasp(g, lerp(cx6 - 0.6 * cW, cx6 + 0.15 * cW, k), cb6 - cH - 0.12 * cW + 0.3 * cW * gone, 0.7 * cW / 60, t, { ang: 0.1 + 0.9 * gone, still: true }); g.restore(); };
  X.whip(tAnd3, { dx: -150 });
  X.shot(Y, tAnd3, tL4, { label: '6 insert: the wasp crawls into the can', so: { pov: true }, cam: X.KC(tAnd3, [[tAnd3, cx6, cb6 - 0.55 * cH, z6 * 0.97], [tL4, cx6, cb6 - 0.6 * cH, z6 * 1.05]]), fore: [layer(Y, 'patio'), tableCan(true)] });
  X.key(tAnd3, tL4, 'can', () => [cx6 - cW, cb6 - cH - 0.3 * cW, cx6 + cW, cb6]);
  // ---------- V7 he takes a big gulp without looking: eyes shut (yard_c, by the garden bed) ----------
  const YC = 'yard_c', p7 = standOn(X, YC, 'bed', 'h225', 'gulp225', {}, 1), z7 = X.headZ(p7, 420), t7 = tL4 - 0.05;
  X.whip(tL4, { dx: 150 });
  X.shot(YC, tL4, tL5, { label: '7 the big gulp, eyes shut', cam: X.KC(tL4, [[tL4, p7.hx + 0.4 * p7.r, p7.hy + (960 - 860) / z7, z7 * 0.97], [tL5, p7.hx + 0.4 * p7.r, p7.hy + (960 - 870) / z7, z7 * 1.05]]),
    people: [{ ...X.who('me', p7, [[t7, 'gulp225', {}]]), yaw: 0.9 }], fore: [layer(YC, 'bed')] });
  // ---------- V8 [board] the sting at the back of his throat ----------
  X.whip(tL5, { zoom: 0.16 });
  X.board(B.stingBoard, tL5, tAnd5, { label: '8 board: the sting in his throat', bg: '#3A1E6A', o: { stingAt: tStings - tL5 }, cam: X.KC(tL5, [[tL5, 540, 1000, 1.0], [tAnd5, 520, 1020, 1.08]], false) });
  // ---------- V9 and it starts to swell: hands at his throat by the fridge, a red flush at the neck (kitchen_e) ----------
  const KE = 'kitchen_e', C9 = { at: 0.15 }, p9 = X.place(KE, [0.45, 1.49, -1.55], 'h225', 'swell225', C9, 0.3, -1), z9 = X.headZ(p9, 410);
  X.whip(tAnd5, { dx: -150 });
  X.shot(KE, tAnd5, tL6, { label: '9 it starts to swell (kitchen)', cam: X.KC(tAnd5, [[tAnd5, p9.hx - 0.6 * p9.r, p9.hy + 1.3 * p9.r, z9 * 0.97], [tL6, p9.hx - 0.6 * p9.r, p9.hy + 1.35 * p9.r, z9 * 1.04]]),
    people: [X.who('me', p9, [[tAnd5, 'swell225', C9]], { clipBelow: p9.hy + 4.2 * p9.r })], fore: [neckGlow(p9, 'swell225', C9, tAnd5, (t) => 0.3 + 0.5 * ss((t - tAnd5) / 1.2))] });
  // ---------- V10 within minutes he can barely talk: by the car, the mouth works, nothing comes out (street_a) ----------
  const SA = 'street_a', M10 = { at: 0.1 }, p10 = standOn(X, SA, 'hood', 'h225', 'mute225', M10, 1), z10 = X.headZ(p10, 440);
  const bubble = (g, tl, v, t) => { const k = ss((t - tL6 - 0.5) / 0.25), bx = p10.hx + 2.3 * p10.r, by = p10.hy - 1.7 * p10.r, R = 0.85 * p10.r; if (k <= 0) return; g.save(); g.globalAlpha = k; g.translate(bx, by); g.scale(k, k);
    g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 0.08 * R; g.beginPath(); g.ellipse(0, 0, 1.25 * R, 0.8 * R, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-0.7 * R, 0.55 * R); g.lineTo(-1.3 * R, 1.25 * R); g.lineTo(-0.3 * R, 0.72 * R); g.fill();
    for (let i = 0; i < 3; i++) { const on = t > tL6 + 0.8 + 0.25 * i; if (on) { g.fillStyle = '#9AA0AA'; g.beginPath(); g.arc((i - 1) * 0.45 * R, 0, 0.13 * R, 0, 7); g.fill(); } } g.restore(); };
  X.whip(tL6, { dx: 150 });
  X.shot(SA, tL6, tAnd6, { label: '10 he can barely talk (by the car)', cam: X.KC(tL6, [[tL6, p10.hx + 0.5 * p10.r, p10.hy + (960 - 820) / z10, z10 * 0.98], [tAnd6, p10.hx + 0.5 * p10.r, p10.hy + (960 - 830) / z10, z10 * 1.05]]),
    people: [X.who('me', p10, [[tL6, 'mute225', M10]])], fore: [layer(SA, 'car'), neckGlow(p10, 'mute225', M10, tL6, () => 0.6), bubble] });
  // ---------- V11 [board] breathing gets hard: the airway narrows ----------
  X.whip(tAnd6, { zoom: 0.16 });
  X.board(B.airwayBoard, tAnd6, tL7, { label: '11 board: the airway narrows', bg: '#7A1A3A', cam: X.KC(tAnd6, [[tAnd6, 540, 960, 1.0], [tL7, 540, 960, 1.07]], false) });
  // ---------- V12 his uncle races him (car_s, the driver in profile, the car shaking) ----------
  const CS = 'car_s', qU = carDriver(X, CS, 'u225', 1, { steer: 0.6, shake: 1, ex: 'determined' }), pU = qU.p, zU = X.headZ(pU, 400), seatsS = [carSeat(X, qU)];
  X.whip(tL7, { dx: -150 });
  X.shot(CS, tL7, tER, { label: '12 his uncle races him', cam: X.KC(tL7, [[tL7, pU.hx + 0.9 * pU.r * pU.f, pU.hy + 1.5 * pU.r, zU * 0.97], [tER, pU.hx + 0.9 * pU.r * pU.f, pU.hy + 1.45 * pU.r, zU * 1.04]]),
    people: [X.who('unc', pU, [[tL7 - 1, qU.act, qU.o]])], fore: [layer(CS, 'console')] });
  X.shake(tL7 + 0.3, 10, 0.5);
  // ---------- V13 to the ER: him in the passenger seat, hands at his throat (car_ps, the reverse profile) ----------
  const CP = 'car_ps', qP = carRider(X, CP, 'h225', -1, 'choke', { at: 0 }), pP = qP.p, zP = X.headZ(pP, 400), seatsP = [carSeat(X, qP)];
  X.shot(CP, tER, tL8, { label: '13 to the ER (riding, choking)', cam: X.KC(tER, [[tER, pP.hx + 0.9 * pP.r * pP.f, pP.hy + 1.5 * pP.r, zP * 0.98], [tL8, pP.hx + 0.9 * pP.r * pP.f, pP.hy + 1.45 * pP.r, zP * 1.04]]),
    people: [X.who('me', pP, [[tER - 1, qP.act, qP.o]])], fore: [layer(CP, 'console'), neckGlow(pP, 'choke', qP.o, tER - 1, () => 0.65)] });
  // ---------- V14 a nurse gives him a shot (er2_w, the nurse at the bed with the syringe) ----------
  const EW = 'er2_w', BH = { exAt: [[0, 'scared']] }, pW = X.place(EW, 'head', 'h225', 'gaspBed225', BH, 0.25, 1), nur = X.place(EW, [-0.5, 1.62, -1.72], 'nurseA', 'shot225', {}, 0.25, 1), NS = { tgt: toRig(nur, [pW.hx - 1.0 * pW.r, pW.hy + 1.7 * pW.r]) };
  const zW = min(X.headZ(pW, 330), 1080 / (abs(pW.hx - nur.hx) + 3.2 * pW.r)), cxW = (pW.hx + nur.hx) / 2, cyW = (pW.hy + nur.hy) / 2 + 0.9 * pW.r;
  X.whip(tL8, { dx: 150 });
  X.shot(EW, tL8, tAnd8, { label: '14 a nurse gives him a shot', cam: X.KC(tL8, [[tL8, cxW, cyW, zW * 0.97], [tAnd8, cxW, cyW - 10, zW * 1.04]]),
    people: [X.who('nurse', nur, [[tL8 - 0.1, 'shot225', NS]], { clipBelow: pt(EW, 'blanket')[1] }), { ...X.who('me', pW, [[tL8 - 1, 'gaspBed225', BH]], { clipBelow: pW.hy + pW.r * 0.95 }), front: true }], fore: [layer(EW, 'mid')] });
  // ---------- V15 the swelling slowly goes down: the red at his neck fades, he breathes out (er2_c) ----------
  const EC = 'er2_c', RB = { exAt: [[0, 'tired'], [0.9, 'calm'], [1.6, 'happy']] }, pC = X.place(EC, 'head', 'h225', 'relief225', RB, 0.25, 1), zC = X.headZ(pC, 400);
  const fade = (g, tl, v, t) => glow(g, pC.hx + 0.2 * pC.r, pC.hy + 1.0 * pC.r, 1.2 * pC.r, 'rgba(255,50,40,0.9)', 0.55 * (1 - ss((t - tAnd8) / 1.6)));
  X.whip(tAnd8, { dx: -150 });
  X.shot(EC, tAnd8, tL9, { label: '15 the swelling goes down', cam: X.KC(tAnd8, [[tAnd8, pC.hx + 0.5 * pC.r, pC.hy + 0.2 * pC.r, zC * 0.97], [tL9, pC.hx + 0.4 * pC.r, pC.hy + 0.15 * pC.r, zC * 1.06]]),
    people: [{ ...X.who('me', pC, [[tAnd8, 'relief225', RB]], { clipBelow: pC.hy + pC.r * 0.95 }), front: true }], fore: [layer(EC, 'blanket'), layer(EC, 'rails'), fade] });
  // ---------- V16 next cookout: on the log with a burger plate, a wasp heads for it (camp_a_day) ----------
  const CA = 'camp_a_day', PL = { scare: tWasp9 + 0.1 - (tL9 - 0.5) }, q16 = seated(CA, X.proj(CA, [0.05, 0.42, -1.3]), 'h225', 'plate225', PL), p16 = q16.p, z16 = X.headZ(p16, 420);
  const waspIn = (g, tl, v, t) => { const c = X.jointAt(p16, 'plate225', t - (tL9 - 0.5), PL, 'CF'), k = ss((t - tWasp9 + 0.3) / (tLands - tWasp9 + 0.3)); if (t < tWasp9 - 0.3) return;
    B.wasp(g, lerp(c[0] + 4 * p16.r, c[0] + 0.6 * p16.r, k) + 0.3 * p16.r * sin(t * 9) * (1 - k), lerp(c[1] - 2.5 * p16.r, c[1] - 0.5 * p16.r, k), 0.5 * p16.r / 60, t, { ang: PI + 0.4 }); };
  X.whip(tL9, { dx: 150 });
  X.shot(CA, tL9, tLands, { label: '16 next cookout, a wasp comes at his plate', cam: X.KC(tL9, [[tL9, p16.hx + 0.6 * p16.r, p16.hy + 1.3 * p16.r, z16 * 0.97], [tLands, p16.hx + 0.6 * p16.r, p16.hy + 1.35 * p16.r, z16 * 1.04]]),
    people: [{ ...X.who('me', p16, [[tL9 - 0.5, 'plate225', PL]], { clipBelow: p16.hy + 3.4 * p16.r }), yawAt: (tl) => 0.15 + 0.75 * ss((tl - 0.9) / 0.35) }], fore: [layer(CA, 'mid'), waspIn] });
  X.key(tL9, tLands, 'plate', (t) => { const c = X.jointAt(p16, 'plate225', t - (tL9 - 0.5), PL, 'CF'), s = 0.9 * p16.r; return [c[0] - s, c[1] - 0.5 * s, c[0] + s, c[1] + 0.5 * s]; });
  // ---------- V17 [board] it lands on his burger ----------
  X.whip(tLands, { zoom: 0.16 });
  X.board(B.burgerBoard, tLands, tGag, { label: '17 board: the wasp lands on his burger', bg: '#4AA8F0', cam: X.KC(tLands, [[tLands, 540, 1000, 1.0], [tGag, 540, 1040, 1.07]], false) });
  // ---------- V18 THE GAG (hard cut, music stops): he hands the whole plate to his brother, who looks down at it (camp_c_day) ----------
  const CC = 'camp_c_day', qH = seated(CC, X.proj(CC, [-0.22, 0.42, -1.3]), 'h225', 'give225', { at: 0, take: 0, M: [0, 0] }, 1), qB = seated(CC, X.proj(CC, [0.32, 0.42, -1.3]), 'b225', 'take225', { take: 0, M: [0, 0] }, -1);
  const pH = qH.p, pB = qB.p, Ms = [(pH.hx + pB.hx) / 2, (pH.hy + pB.hy) / 2 + 2.0 * pH.r], t18 = tGag - 0.3;
  const GV = { at: tHands - t18 - 0.1, take: tPlate + 0.1 - t18, M: toRig(pH, Ms) }, TK = { take: tPlate + 0.1 - t18, M: toRig(pB, Ms) };
  const zG = min(X.headZ(pH, 360), 1080 / (abs(pB.hx - pH.hx) + 3.6 * pH.r)), cxG = (pH.hx + pB.hx) / 2, cyG = (pH.hy + pB.hy) / 2 + 1.3 * pH.r;
  const plK = 9 * U_IN * pH.sc / 22, broPlate = (g, tl, v, t) => { if (t < t18 + TK.take) return; const c = X.jointAt(pB, 'take225', t - t18, TK, 'CF'); g.save(); g.translate(c[0], c[1] - 0.05 * pH.r); g.scale(plK, plK); B.plateDraw(g); g.restore(); };
  const waspPlate = (g, tl, v, t) => { const own = t < t18 + TK.take ? X.jointAt(pH, 'give225', t - t18, GV, 'CF') : X.jointAt(pB, 'take225', t - t18, TK, 'CF'); B.wasp(g, own[0] - 0.15 * pH.r, own[1] - 0.45 * pH.r, 0.45 * pH.r / 60, t, { ang: 0.2, still: true }); };
  X.shot(CC, tGag, END, { label: '18 gag: he hands the plate to his brother', cam: X.KC(tGag, [[tGag, cxG, cyG, zG * 0.98], [END, cxG, cyG, zG * 1.05]]),
    people: [X.who('me', pH, [[t18, 'give225', GV]], { clipBelow: pH.hy + 3.4 * pH.r }), X.who('bro', pB, [[t18, 'take225', TK]], { clipBelow: pB.hy + 3.4 * pB.r })], fore: [broPlate, waspPlate] });
  X.key(tGag, END, 'plate', (t) => { const c = t < t18 + TK.take ? X.jointAt(pH, 'give225', t - t18, GV, 'CF') : X.jointAt(pB, 'take225', t - t18, TK, 'CF'), s = 0.9 * pH.r; return [c[0] - s, c[1] - 0.5 * s, c[0] + s, c[1] + 0.5 * s]; });
  // ---------- plates: living details + seats ----------
  regPlate(EA, (g, tl, v, so, t) => glow(g, mon[0], mon[1], 240, 'rgba(255,60,60,0.85)', 0.35 + 0.3 * max(0, sin(t * 9))));
  regPlate(CS, (g, tl, v, so, t) => { seatsS.forEach((f) => f()); for (let i = 0; i < 3; i++) { const u = (t * 1.6 + i / 3) % 1; glow(g, lerp(pU.hx + 6 * pU.r, pU.hx - 6 * pU.r, u), pU.hy - 1.2 * pU.r, 2.2 * pU.r, 'rgba(255,240,200,0.9)', 0.5 * sin(u * PI)); } }); regPlate(CP, () => seatsP.forEach((f) => f()));
  for (const a of [CA, CC]) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  for (const a of [Y, YB, YC, KE, SA, EW, EC]) regPlate(a);
  // ---------- captions + sound ----------
  X.caps({ em: ['soda', 'died.', 'cookout,', 'burger.', 'wasp', 'sugar', 'inside.', 'gulp', 'stings', 'throat,', 'swell.', 'talk,', 'breathing', 'uncle', 'ER.', 'shot,', 'brother.'], yAt: () => 1400 });
  X.sf(tAnd1 - 0.1, 'whoosh', -12); X.sf(tAnd1 + 0.2, 'heartbeat', -14); X.sf(tL3 - 0.1, 'whoosh', -12); X.sf(tStings + 0.02, 'zap', -12); X.sf(tAnd5 + 0.3, 'heartbeat', -15);
  X.sf(tL7 - 0.1, 'whoosh', -11); X.sf(tShot, 'pop', -16); X.sf(tGag, 'lowhit', -8);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, tAnd1, 'room']] });
}
