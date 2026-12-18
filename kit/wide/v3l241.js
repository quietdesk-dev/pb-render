// kit/wide/v3l241.js (W2d 2026-12-18): s241 "What If You Hit Your Head and Felt Fine", from spec-skeleton.js (U1). Shot list: Videos\Powerbound\shorts-v3\READY-1218\s241-SHOTLIST.md.
// Real look (guyB, orange tee; sister girlC). Library sets: kitchen_a (the open upper cabinet door is drawn from projected 3D corners of the left upper block's right door),
// er2_a, kitchen_e, living_orb, bath_m / bath_s / bath_w, or_s. Boards in kit/lib/boards241.js. Every cut hangs on a word time (cloud take, exact words). No skin change.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, standOn, scrubs, fitText, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, headOf } from './people.js';
import * as BX from '../lib/boards241.js';
const ANG = ['kitchen_a', 'er2_a', 'living_b', 'kitchen_w', 'living_orb', 'bath_m', 'bath_s', 'bath_w', 'or_s'];
const X = await S0('s241-bumped-head-felt-fine', ANG);
const { sin, cos, max, min, PI, abs, exp } = Math;
CAST.hero = { ...REAL_CAST.guyB, kind: 'tee', top: '#F07A2A', pants: '#2A2E5A' };
CAST.sis = { ...REAL_CAST.girlC };
CAST.surg = { ...REAL_CAST.docA, kind: 'scrubs', top: '#4A8AD8', pants: '#3A6AB8' };
const R = 31;   // rig head radius (rig units)
// ---- acts ----
// the bonk: o.dips = [[tLocal, dip in head radii (down)], ...] eased; o.hit = the slam (head snaps, pain); o.rub = the back hand to the top-back of his head; o.grin = happy
const dipAt = (D, t) => { if (!D || !D.length) return 0; if (t <= D[0][0]) return D[0][1]; for (let i = 1; i < D.length; i++) if (t <= D[i][0]) { const [a, va] = D[i - 1], [b, vb] = D[i]; return lerp(va, vb, ss((t - a) / max(1e-3, b - a))); } return D[D.length - 1][1]; };
ACTIONS.bonk241 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'calm' }), hit = o.hit ?? 99, kn = t > hit ? exp(-(t - hit) * 3.2) : 0;
  const b = cl(dipAt(o.dips, t) / 1.6); P.lean += 0.6 * b; P.head += 0.3 * b;   // bent over the counter -> straightens up (feet stay on the floor)
  if (t > hit) { P.head += 0.3 * kn; P.ex = 'pain'; P.mouth = 0.5 * kn; }
  if (t > (o.rub ?? 99)) { const k = ss((t - o.rub) / 0.3), Hd = headOf(P), S = shoulderOf(P); reach(P, 'B', [lerp(S[0] - 10, Hd[0] - 0.9 * R, k), lerp(S[1] + 55, Hd[1] - 0.75 * R + 3 * sin(t * 14), k)], 0); P.hB = 'palm'; }
  if (t > (o.grin ?? 99)) { P.ex = 'happy'; P.mouth = 0.3; }
  return P; };
ACTIONS.laugh241 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'happy', seated: o.seated }), Hd = headOf(P), S = shoulderOf(P); P.head += 0.06 * sin(t * 9); P.mouth = 0.3 + 0.25 * abs(sin(t * 12));
  reach(P, 'F', [S[0] + 44 + 14 * sin(t * 8), S[1] + 6], 0); P.hF = 'open'; reach(P, 'B', [Hd[0] - 0.95 * R, Hd[1] - 0.6 * R + 3 * sin(t * 12)], 0); P.hB = 'palm';
  if (t > (o.fadeAt ?? 99)) { P.ex = 'calm'; P.mouth = 0.15; } return P; };
ACTIONS.game241 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, ex: 'happy' }), S = shoulderOf(P); P.lean += 0.08; P.head += 0.03 * sin(t * 5);
  reach(P, 'F', [S[0] + 40 + 2 * sin(t * 13), S[1] + 50], 0); reach(P, 'B', [S[0] + 8 - 2 * sin(t * 11), S[1] + 54], 0); P.hF = P.hB = 'grip'; P.mouth = 0.2; return P; };
ACTIONS.pound241 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'pain' }), th = max(0, sin(t * 2 * PI * 1.6)) ** 3, bend = ss((t - (o.bendAt ?? 99)) / 0.25);
  P.head += 0.05 * th + 0.3 * bend; P.lean += 0.35 * bend; const Hd = headOf(P), S = shoulderOf(P);
  if (bend < 0.5) { reach(P, 'F', [Hd[0] + 1.0 * R, Hd[1] - 0.55 * R], 0); reach(P, 'B', [Hd[0] - 1.0 * R, Hd[1] - 0.55 * R], 0); P.hF = P.hB = 'palm'; }
  else { reach(P, 'F', [S[0] + 48, S[1] + 62], 0); reach(P, 'B', [S[0] + 30, S[1] + 64], 0); P.hF = P.hB = 'grip'; P.mouth = 0.6; }
  P.ex = 'pain'; return P; };
ACTIONS.sleepy241 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, ex: 'tired' }), k = ss((t - (o.at ?? 0)) / 1.2); P.head += 0.32 * k + 0.04 * sin(t * 1.5); P.lean += 0.14 * k; P.ex = k > 0.55 ? 'asleep' : 'tired'; P.mouth = 0.1; return P; };
ACTIONS.see241 = (t, o = {}) => { const P = ACTIONS.point(t, {}); P.ex = 'scared'; P.mouth = 0.45; return P; };
ACTIONS.call241 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'scared' }), Hd = headOf(P), k = ss(t / 0.3); reach(P, 'F', [lerp(Hd[0] + 20, Hd[0] + 1.05 * R, k), lerp(Hd[1] + 70, Hd[1] + 0.25 * R, k)], 0); P.hF = 'grip'; P.mouth = 0.25 + 0.2 * abs(sin(t * 10)); return P; };
ACTIONS.proud241 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, ex: 'happy' }), S = shoulderOf(P), k = ss(t / 0.35); reach(P, 'F', [S[0] + lerp(26, 62, k), S[1] + lerp(50, -28, k) + 3 * sin(t * 5)], 0); P.hF = 'point'; P.mouth = 0.3; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const HD = (p, act, o, t0) => (t) => X.jointAt(p, act, t - t0, o, 'Hd');
  // ---- word times ----
  const tBump = w(1, 'bumped'), tFine = w(1, 'felt'), tAlmost = w(1, 'almost') - 0.05, tHere = w(1, "Here's") - 0.05, tStands = w(2, 'stands') - 0.05, tSlams = w(2, 'slams'), tHead2 = w(2, 'head') - 0.05;
  const tThen3 = w(3, 'then') - 0.05, tUnder = w(4, 'Under') - 0.05, tSkull = w(4, 'an') - 0.05, tTears = w(4, 'tears'), tFor = w(5, 'For') - 0.12, tPlays = w(5, 'plays') - 0.05;
  const tThen6 = w(6, 'Then') - 0.05, tThrows = w(6, 'throws'), tAnd6 = w(6, 'and') - 0.05, tCant = w(6, "can't"), tHis7 = w(7, 'His') - 0.05, tOne = w(7, 'one') - 0.05, tBigger = w(7, 'bigger'), tCalls = w(7, 'calls') - 0.05;
  const tSurg = w(8, 'Surgeons') - 0.05, tJust = w(8, 'just') - 0.05, tGag = w(9, 'Now') - 0.05, tPool = w(9, 'pool') - 0.05, tTaped = w(9, 'taped');
  // ---- kitchen_a: the open upper cabinet door (left block, right door, hinge x -1.2, swung 60 deg out) ----
  const KA = 'kitchen_a', HX = -1.2, ZW = -2.255, DW = 0.55, FX = HX - DW * cos(PI / 3), FZ = ZW + DW * sin(PI / 3);
  const DQ = [[HX, 1.62, ZW], [HX, 2.22, ZW], [FX, 2.22, FZ], [FX, 1.62, FZ]].map((q) => X.proj(KA, q).slice(0, 2));
  const OQ = [[-1.75, 1.6, -2.25], [-1.75, 2.24, -2.25], [HX, 2.24, -2.25], [HX, 1.6, -2.25]].map((q) => X.proj(KA, q).slice(0, 2));
  const door = (g, tl, v, t) => { BX.cabOpening(g, OQ); BX.cabDoor(g, DQ, '#1E7F86', t || 0); };
  const pA = X.place(KA, [-1.47, 1.5, -1.8], 'hero', 'calmWatch', {}, 0.25, -1), zA = X.headZ(pA, 450), clipA = pA.hy + 3.5 * pA.r;
  const starsF = (p, act, o, t0, hit) => (g, tl, v, t) => { const k = t > hit ? (1 - ss((t - hit - 1.0) / 0.6)) * ss((t - hit) / 0.12) : 0; const H = X.jointAt(p, act, t - t0, o, 'Hd'); BX.headStars(g, H[0], H[1], p.rh, t, k); };
  // ---------- V1 frame 0: rising from the base cabinet straight into the open door; BONK on 'bumped', stars, he rubs his head and grins (kitchen_a) ----------
  const O1 = { dips: [[0, 1.5], [0.72, 0]], hit: tBump + 0.3, rub: tBump + 0.55, grin: tFine + 0.3 - 0 };
  const T1 = -0.25; O1.hit = tBump - T1; O1.rub = 99;   // (no rub in V1: the B-arm lerp flopped, FLOP aB0) O1.grin = tFine - T1 + 0.15; O1.dips = [[0, 1.0], [tBump - T1, 0]];
  X.shot(KA, 0, tAlmost, { label: '1 he stands up into the open cabinet door (bonk), rubs his head, grins', cam: X.KC(0, [[0, X.jointAt(pA, 'bonk241', -T1, O1, 'Hd')[0] + 0.6 * pA.r, pA.hy - 150 / zA, zA * 0.95], [tBump, pA.hx + 0.2 * pA.r, pA.hy - 155 / zA, zA * 0.99], [tAlmost, pA.hx + 0.2 * pA.r, pA.hy - 160 / zA, zA * 1.06]]),
    people: [X.who('me', pA, [[T1, 'bonk241', O1]], { clipBelow: clipA })], fore: [door, starsF(pA, 'bonk241', O1, T1, tBump)] });
  // ---------- V2 almost died: flash-forward to the ER bed, the monitor alarm flashing (er2_a) ----------
  const EA = 'er2_a', pE = X.place(EA, 'head', 'hero', 'sleepHead', { at: 99 }, 0.25, 1), zE = X.headZ(pE, 400);
  X.whip(tAlmost, { dx: 150 });
  X.shot(EA, tAlmost, tHere, { label: '2 almost died (ER flash-forward, alarm)', so: { alarm: 1 }, cam: X.KC(tAlmost, [[tAlmost, pE.hx - 0.5 * pE.r, pE.hy + 1.1 * pE.r, zE * 0.93], [tHere, pE.hx - 0.4 * pE.r, pE.hy + 1.0 * pE.r, zE * 1.06]]),
    people: [{ ...X.who('me', pE, [[tAlmost - 2, 'sleepHead', { at: 99 }]], { clipBelow: pE.hy + pE.r * 0.95 }), front: true }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- V3 here's why: the open cabinet door, nobody (insert; the camera creeps down to its sharp corner) ----------
  const cD = DQ[3], cT = DQ[2], zD = 1.25, cyI = (y) => min(y, 2880 - 960 / zD - 10);
  X.whip(tHere, { dx: -150 });
  X.shot(KA, tHere, tStands, { label: '3 the open cabinet door (insert, nobody)', so: { pov: true }, cam: X.KC(tHere, [[tHere, cD[0] + 80, cyI(cD[1] - 260), zD * 1.0], [tStands, cD[0] + 60, cyI(cD[1] - 160), zD * 1.14]]), fore: [door] });
  // ---------- V4 he stands up into the open cabinet door and slams his head (kitchen_a, a push; shake on 'slams') ----------
  const T4 = tStands - 0.2, O4 = { dips: [[0, 2.0], [0.25, 2.0], [0.7, 0.9], [tSlams - T4 - 0.28, 0.9], [tSlams - T4, 0]], hit: tSlams - T4, rub: 99, grin: 99 };
  X.shake(tSlams, 26, 0.4);
  X.whip(tStands, { zoom: 0.16 });
  X.shot(KA, tStands, tHead2, { label: '4 he stands up into the door and slams his head', cam: X.KC(tStands, [[tStands, X.jointAt(pA, 'bonk241', tStands - T4, O4, 'Hd')[0] + 0.8 * pA.r, pA.hy - 120 / zA, zA * 0.92], [tStands + 1.2, X.jointAt(pA, 'bonk241', tStands + 1.2 - T4, O4, 'Hd')[0] + 0.8 * pA.r, pA.hy - 130 / zA, zA * 0.95], [tStands + 1.65, pA.hx, pA.hy - 170 / zA, zA * 1.1], [tHead2, pA.hx, pA.hy - 175 / zA, zA * 1.14]]),
    people: [X.who('me', pA, [[T4, 'bonk241', O4]], { clipBelow: clipA })], fore: [door, starsF(pA, 'bonk241', O4, T4, tSlams)] });
  // ---------- V5 [board] he sees stars (POV) ----------
  X.whip(tHead2, { zoom: 0.18 });
  X.board(BX.starsBoard, tHead2, tThen3, { label: '5 board: he sees stars (POV)', bg: '#F4C060', diagram: false, cam: X.KC(tHead2, [[tHead2, 540, 960, 1.0], [tThen3, 540, 940, 1.08]], false) });
  // ---------- V6 then laughs it off: at the fridge, laughing, waving it off, rubbing his head; push in on 'Under his skull' (kitchen_e) ----------
  const KE = 'living_b', LO6 = { fadeAt: tUnder - tThen3 + 0.4 }, pK = standOn(X, KE, 'behind', 'hero', 'calmWatch', {}, 1), zK = X.headZ(pK, 420);
  X.whip(tThen3, { dx: 150 });
  X.shot(KE, tThen3, tSkull, { label: '6 he laughs it off (behind the couch)', cam: X.KC(tThen3, [[tThen3, pK.hx + 0.2 * pK.r, pK.hy + 1.2 * pK.r, zK * 0.96], [tUnder, pK.hx + 0.2 * pK.r, pK.hy + 1.15 * pK.r, zK * 1.0], [tSkull, pK.hx, pK.hy + 0.5 * pK.r, zK * 1.25]]),
    people: [X.who('me', pK, [[tThen3 - 0.3, 'laugh241', LO6]], { clipBelow: X.jointAt(pK, 'calmWatch', 0, {}, 'H')[1] + 0.3 * pK.r })], fore: [layer(KE, 'couch')] });
  // ---------- V7 [board] under his skull: the artery tears, blood pools ----------
  X.whip(tSkull, { zoom: 0.18 });
  X.board(BX.skullBoard, tSkull, tFor, { label: '7 board: the artery tears, blood pools', bg: '#2A1E5A', o: { tearAt: tTears - tSkull }, cam: X.KC(tSkull, [[tSkull, 540, 960, 1.0], [tFor, 560, 980, 1.06]], false) });
  // ---------- V8 ORBIT: for two hours he feels fine, gaming on the couch, controller in both hands (living_orb) ----------
  const LO = 'living_orb', OR = X.orbit(LO, tFor, tPlays, { yaw0: 0.15 }), qO = seated(LO, 'couchHip2', 'hero', 'game241', {}), pO = qO.p, zO = X.headZ(pO, 400);
  const pad = (q, t0) => (g, tl, v, t) => { const a = X.jointAt(q.p, q.act, t - t0, q.o, 'CF'), b = X.jointAt(q.p, q.act, t - t0, q.o, 'CB'); const s = q.p.r / 80; BX.controller(g, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, s, 0, t); for (const h of [a, b]) { g.fillStyle = INK; g.beginPath(); g.arc(h[0], h[1], 0.3 * q.p.r, 0, 7); g.fill(); g.fillStyle = BX.SKIN241; g.beginPath(); g.arc(h[0], h[1], 0.24 * q.p.r, 0, 7); g.fill(); } };
  X.whip(tFor, { dx: -150 });
  X.shot(LO, tFor, tPlays, { label: '8 two hours, he feels fine, gaming (orbit)', so: OR.so, cam: X.KC(tFor, [[tFor, pO.hx + 0.3 * pO.r, pO.hy + 1.6 * pO.r, zO * 0.96], [tPlays, pO.hx + 0.4 * pO.r, pO.hy + 1.7 * pO.r, zO * 1.02]]),
    people: [{ ...X.who('me', pO, [[tFor - 1, 'game241', qO.o]], { clipBelow: pO.hy + 3.2 * pO.r }), yawAt: OR.yawAt }], fore: [pad(qO, tFor - 1)] });
  X.key(tFor, tPlays, 'pad', (t) => { const a = X.jointAt(pO, 'game241', t - tFor + 1, qO.o, 'CF'), s = pO.r / 75 * 80; return [a[0] - 1.6 * s, a[1] - 0.8 * s, a[0] + 1.2 * s, a[1] + 0.7 * s]; });
  // ---------- V9 [board] and plays video games: the TV game + his hands on the controller ----------
  X.whip(tPlays, { zoom: 0.16 });
  X.board(BX.gameBoard, tPlays, tThen6, { label: '9 board: the video game', bg: '#121626', diagram: false, cam: X.KC(tPlays, [[tPlays, 540, 960, 1.0], [tThen6, 540, 940, 1.07]], false) });
  // ---------- V10 then his head pounds (hands at his temples), he throws up over the sink (bath_m, the mirror POV) ----------
  const BM = 'bath_m', PO10 = { bendAt: tThrows - tThen6 + 0.2 }, pM = standOn(X, BM, 'mir', 'hero', 'calmWatch', {}, 1), zM = X.headZ(pM, 420), clipM = pt(BM, 'counter')[1] + 40;
  const rings = (p, act, o, t0, tEnd) => (g, tl, v, t) => { if (t > tEnd) return; const H = X.jointAt(p, act, t - t0, o, 'Hd'), r = p.rh; for (let i = 0; i < 2; i++) { const u = ((t * 1.6 + i / 2) % 1), RR = (1.25 + 0.5 * u) * r; g.strokeStyle = `rgba(255,50,60,${0.85 * (1 - u)})`; g.lineWidth = 0.09 * r; for (const s of [-1, 1]) { g.beginPath(); g.arc(H[0], H[1] - 0.1 * r, RR, s > 0 ? -0.7 : PI - 0.3, s > 0 ? 0.3 : PI + 0.7); g.stroke(); } } };
  X.whip(tThen6, { dx: 150 });
  X.shot(BM, tThen6, tAnd6, { label: '10 his head pounds, he throws up (sink)', cam: X.KC(tThen6, [[tThen6, pM.hx + 0.3 * pM.r, pM.hy + 0.9 * pM.r, zM * 0.95], [tAnd6, pM.hx + 0.4 * pM.r, pM.hy + 1.1 * pM.r, zM * 1.05]]),
    people: [X.who('me', pM, [[tThen6 - 0.2, 'pound241', PO10]], { clipBelow: clipM })], fore: [layer(BM, 'vanity'), rings(pM, 'pound241', PO10, tThen6 - 0.2, tThrows + 0.1)] });
  // ---------- V11 and he can't stay awake: slumped on the closed toilet lid, eyes closing (bath_s) ----------
  const BS = 'bath_s', qS = seated(BS, 'loHip', 'hero', 'sleepy241', { at: tCant - tAnd6 }, -1), pS = qS.p, zS = X.headZ(pS, 400);
  X.whip(tAnd6, { dx: -150 });
  X.shot(BS, tAnd6, tHis7, { label: "11 he can't stay awake (on the lid)", cam: X.KC(tAnd6, [[tAnd6, pS.hx - 0.3 * pS.r, pS.hy + 1.3 * pS.r, zS * 0.96], [tHis7, pS.hx - 0.3 * pS.r, pS.hy + 1.4 * pS.r, zS * 1.05]]),
    people: [X.who('me', pS, [[tAnd6, 'sleepy241', qS.o]])] });
  // ---------- V12 his sister sees: the bathroom wide from the door, she (cut in) on the mat pointing, him slumped on the lid (bath_w) ----------
  const BW = 'bath_w', qW = seated(BW, 'loHip', 'hero', 'sleepy241', { at: -5 }, -1), pW = qW.p, pSis = standOn(X, BW, 'mid', 'sis', 'calmWatch', {}, 1), zW = min(X.headZ(pW, 300), 1080 / (abs(pW.hx - pSis.hx) + 5.2 * pW.r)), cxW = (pW.hx + pSis.hx) / 2 + 0.4 * pW.r * Math.sign(pW.hx - pSis.hx), cyW = (pW.hy + pSis.hy) / 2 + 1.2 * pW.r;
  X.shot(BW, tHis7, tOne, { label: '12 his sister sees him (bath wide)', cam: X.KC(tHis7, [[tHis7, cxW, cyW, zW * 0.97], [tOne, cxW, cyW, zW * 1.03]]),
    people: [X.who('me', pW, [[tHis7, 'sleepy241', qW.o]]), X.who('sis', pSis, [[tHis7 - 0.2, 'see241', {}]])] });
  // ---------- V13 [board] one pupil is bigger ----------
  X.whip(tOne, { zoom: 0.18 });
  X.board(BX.pupilBoard, tOne, tCalls, { label: '13 board: one pupil is bigger', bg: '#E9B89C', o: { bigAt: tBigger - tOne }, cam: X.KC(tOne, [[tOne, 540, 960, 1.0], [tCalls, 540, 960, 1.05]], false) });
  // ---------- V14 and calls nine-one-one: the sister at the mirror, phone at her ear (bath_m) ----------
  const pC = standOn(X, BM, 'mir', 'sis', 'calmWatch', {}, -1), zC = X.headZ(pC, 420);
  const phoneF = (p, t0) => (g, tl, v, t) => { const h = X.jointAt(p, 'call241', t - t0, {}, 'CF'), r = p.rh, x = h[0] - 0.05 * r * p.f, y = h[1] - 0.35 * r; g.save(); g.fillStyle = INK; g.beginPath(); g.roundRect(x - 0.24 * r, y - 0.48 * r, 0.48 * r, 0.96 * r, 0.08 * r); g.fill(); g.fillStyle = '#8FE0FF'; g.beginPath(); g.roundRect(x - 0.18 * r, y - 0.4 * r, 0.36 * r, 0.8 * r, 0.05 * r); g.fill(); g.restore(); };
  X.whip(tCalls, { dx: 150 });
  X.shot(BM, tCalls, tSurg, { label: '14 she calls 911 (phone at her ear)', cam: X.KC(tCalls, [[tCalls, pC.hx - 0.3 * pC.r, pC.hy + 0.9 * pC.r, zC * 0.95], [tSurg, pC.hx - 0.3 * pC.r, pC.hy + 0.85 * pC.r, zC * 1.05]]),
    people: [X.who('sis', pC, [[tCalls - 0.1, 'call241', {}]], { clipBelow: clipM })], fore: [layer(BM, 'vanity'), phoneF(pC, tCalls - 0.1)] });
  // ---------- V15 surgeons drain the blood off his brain: the OR side view, the surgeon works at his head (or_s) ----------
  const OS = 'or_s', mS = X.place(OS, [0, 1.07, -0.43], 'hero', 'sleepHead', { at: 99 }, 0.25, -1), sL = X.place(OS, [-0.45, 1.6, -0.95], 'surg', 'docScope', { at: 0.3 }, 0.25, 1), clipS = X.proj(OS, [-0.45, 1.08, -0.95])[1];
  const zSu = X.headZ(mS, 380), sx = (mS.hx + sL.hx) / 2;
  const docTop = (p, act, o, t0, cap) => (g, tl, v, t) => scrubs(g, p, act, o, t0, t, cap, '#CFEFF8');
  X.whip(tSurg, { dx: -150 });
  X.shot(OS, tSurg, tJust, { label: '15 surgeons drain the blood off his brain', cam: X.KC(tSurg, [[tSurg, sx, 1380, zSu * 0.97], [tJust, sx - 20, 1385, zSu * 1.05]]),
    people: [{ ...X.who('sL', sL, [[tSurg - 0.3, 'docScope', { at: 0.3 }]], { clipBelow: clipS }), front: true }, { ...X.who('me', mS, [[tSurg - 1, 'sleepHead', { at: 99 }]], { clipBelow: mS.hy + mS.r * 0.95 }), front: true }], fore: [layer(OS, 'mid')] });
  X.tops(tSurg, tJust, [docTop(sL, 'docScope', { at: 0.3 }, tSurg - 0.3, '#5FC8E0'), (g, tl, v, t) => { const H = HD(mS, 'sleepHead', { at: 99 }, tSurg - 1)(t); BX.bandage(g, H[0], H[1], mS.rh); }]);
  // ---------- V16 just in time: awake in the ER bed, head bandage, the monitor calm green, a smile (er2_a) ----------
  const BH = { exAt: [[0, 'tired'], [0.5, 'happy']] };
  X.whip(tJust, { dx: 150 });
  X.shot(EA, tJust, tGag, { label: '16 just in time (awake, bandage)', so: { calm: 1 }, cam: X.KC(tJust, [[tJust, pE.hx - 0.2 * pE.r, pE.hy + 1.0 * pE.r, zE * 1.0], [tGag, pE.hx - 0.2 * pE.r, pE.hy + 0.9 * pE.r, zE * 1.08]]),
    people: [{ ...X.who('me', pE, [[tJust, 'bedHead', BH]], { clipBelow: pE.hy + pE.r * 0.95 }), front: true }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  X.tops(tJust, tGag, [(g, tl, v, t) => { const H = HD(pE, 'bedHead', BH, tJust)(t); BX.bandage(g, H[0], H[1], pE.rh); }]);
  // ---------- V17 THE GAG (hard cut, music stops, low hit): pool noodles taped on every cabinet; bandaged, he points at them, proud (kitchen_e) ----------
  // (kitchen_w wide: every cabinet padded; he sits at the table, bandaged, and points at them, proud; the table hides his legs)
  const KW = 'kitchen_w', qG = seated(KW, 'seatHip', 'hero', 'proud241', {}, -1), pG = qG.p, cwD = X.proj(KW, [FX, 1.62, FZ]), zG = X.headZ(pG, 230), cxG = pG.hx - 0.42 * 1080 / zG + 1.6 * pG.r;
  X.shot(KW, tGag, tPool, { label: '17 gag: a pool noodle on every cabinet (wide)', so: { noodles: 1 }, cam: X.KC(tGag, [[tGag, cxG, pG.hy - 1.0 * pG.r, zG * 0.95], [tPool, cxG + 0.3 * pG.r, pG.hy - 1.1 * pG.r, zG * 1.03]]),
    people: [{ ...X.who('me', pG, [[tGag - 0.3, 'proud241', qG.o]], { clipBelow: pt(KW, 'table')[1] - 6 }), front: true }], fore: [layer(KW, 'mid')] });
  X.tops(tGag, tPool, [(g, tl, v, t) => { const H = HD(pG, 'proud241', qG.o, tGag - 0.3)(t); BX.bandage(g, H[0], H[1], pG.rh, -0.95); }]);
  // ---------- V18 a pool noodle taped on it: the same door corner, now padded; the tape slaps on on 'taped' (kitchen_a insert, nobody) ----------
  const NQ = [X.proj(KA, [FX, 1.62, FZ]), X.proj(KA, [FX, 2.22, FZ]), X.proj(KA, [HX, 1.62, ZW]), X.proj(KA, [FX + 0.02, 1.62, FZ])];
  const padDoor = (g, tl, v, t) => { door(g); const wob = 1 + 0.06 * sin(max(0, t - tTaped) * 18) * exp(-max(0, t - tTaped) * 4), w0 = 0.07 * NQ[0][2] * wob;
    BX.noodle(g, NQ[0], NQ[1], w0, '#FF5FA8', t); BX.noodle(g, NQ[2], NQ[0], w0, '#7CE05A', t);
    const k = ss((t - tTaped) / 0.12); if (k > 0) { g.save(); g.globalAlpha = k; g.fillStyle = 'rgba(240,240,230,0.95)'; const m = [(NQ[0][0] + NQ[2][0]) / 2, (NQ[0][1] + NQ[2][1]) / 2]; g.translate(m[0], m[1]); g.rotate(0.3); g.fillRect(-0.6 * w0, -1.3 * w0, 1.2 * w0, 2.6 * w0); g.restore(); } };
  X.whip(tPool, { dx: -150 });
  X.shot(KA, tPool, END, { label: '18 the door corner, padded with a pool noodle (insert)', so: { pov: true, noodles: 1 }, cam: X.KC(tPool, [[tPool, cD[0] + 60, cyI(cD[1] - 200), zD * 0.95], [END, cD[0] + 60, cyI(cD[1] - 140), zD * 1.06]]), fore: [padDoor] });
  // ---------- plates: the ER alarm / calm monitor, noodles on every cabinet (gag), seats ----------
  const NC = ['#FF5FA8', '#7CE05A', '#FF9A3A', '#5AD8FF', '#FFE14A'];
  const noodleSet = (ang) => { const segs = [];
    for (const [x0, x1] of [[-2.3, -1.2], [-0.1, 0.5]]) { segs.push([[x0, 1.56, -2.24], [x1, 1.56, -2.24]]); const n = Math.max(1, Math.round((x1 - x0) / 0.5)); for (let i = 0; i <= n; i++) { const x = x0 + i * (x1 - x0) / n; segs.push([[x, 1.6, -2.23], [x, 2.24, -2.23]]); } }
    segs.push([[-2.3, 0.88, -1.95], [0.5, 0.88, -1.95]]); for (let i = 0; i < 7; i++) { const x = -2.3 + i * 0.47; segs.push([[x, 0.15, -1.96], [x, 0.8, -1.96]]); }
    return segs.map(([a, b], i) => [X.proj(ang, a), X.proj(ang, b), NC[i % NC.length]]); };
  const NW = noodleSet(KW), DW2 = [[HX, 1.6, ZW], [HX, 2.24, ZW], [FX, 2.24, FZ], [FX, 1.6, FZ]].map((q) => X.proj(KW, q).slice(0, 2)), OW = [[-1.75, 1.6, -2.25], [-1.75, 2.24, -2.25], [HX, 2.24, -2.25], [HX, 1.6, -2.25]].map((q) => X.proj(KW, q).slice(0, 2)), NWd = [X.proj(KW, [FX, 1.62, FZ]), X.proj(KW, [FX, 2.22, FZ]), X.proj(KW, [HX, 1.62, ZW])];
  regPlate(KW, (g, tl, v, so, t) => { (SE[KW] || []).forEach((f) => f()); if (so.noodles) { for (const [a, b, c] of NW) BX.noodle(g, a, b, 0.06 * (a[2] + b[2]) / 2, c, t); BX.cabOpening(g, OW); BX.cabDoor(g, DW2, '#1E7F86', t); BX.noodle(g, NWd[0], NWd[1], 0.07 * NWd[0][2], '#FF5FA8', t); BX.noodle(g, NWd[2], NWd[0], 0.07 * NWd[0][2], '#7CE05A', t); } });
  regPlate(EA, (g, tl, v, so, t) => { const M = pt(EA, 'monitor'); if (so.alarm) glow(g, M[0], M[1], 320, 'rgba(255,40,40,0.9)', 0.35 + 0.35 * (sin(t * 12) > 0 ? 1 : 0)); else glow(g, M[0], M[1], 300, 'rgba(80,255,140,0.8)', 0.35 + 0.1 * sin(t * 3)); });
  for (const a of [KA, KE, LO, BM, BS, BW, OS]) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; music bed automatic, stops at the gag) ----------
  X.caps({ em: ['head', 'fine', 'died', 'cabinet', 'slams', 'stars', 'laughs', 'artery', 'blood', 'two', 'games', 'pounds', 'awake', 'sister', 'pupil', 'nine-one-one', 'surgeons', 'brain', 'time', 'pool', 'noodle'], yAt: (t) => ((t < tAlmost) || (t >= tStands && t < tHead2) ? 330 : 1400) });
  X.sf(tBump, 'thump', -6); X.sf(tBump + 0.1, 'ding', -16); X.sf(tAlmost - 0.1, 'whoosh', -11); X.sf(tAlmost + 0.05, 'beep', -12); X.sf(tAlmost + 0.4, 'beep', -12);
  X.sf(tSlams, 'thump', -5); X.sf(tSlams + 0.05, 'lowhit', -12); X.sf(tHead2 + 0.2, 'ding', -14);
  X.sf(tThen3 + 0.2, 'cheer', -22); X.sf(tSkull - 0.1, 'whoosh', -11); X.sf(tTears, 'pop', -12); X.sf(tTears + 0.3, 'heartbeat', -14);
  X.sf(tFor - 0.1, 'whoosh', -12); X.sf(tPlays + 0.1, 'tick', -16); X.sf(tThen6 + 0.5, 'heartbeat', -11); X.sf(tThen6 + 1.0, 'heartbeat', -12);
  X.sf(tHis7 + 0.05, 'lowhit', -14); X.sf(tBigger, 'heartbeat', -12); X.sf(tCalls + 0.3, 'beep', -16); X.sf(tSurg - 0.1, 'whoosh', -11); for (let i = 0; i < 3; i++) X.sf(tSurg + 0.2 + i * 0.4, 'beep', -16);
  X.sf(tJust + 0.2, 'ding', -14); X.sf(tGag, 'lowhit', -8); X.sf(tTaped, 'boing', -12);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, tAlmost, 'room'], [tSurg, tGag, 'ward']] });
}
