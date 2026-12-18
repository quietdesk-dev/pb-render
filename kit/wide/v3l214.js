// kit/wide/v3l214.js (W1a 2026-12-17): s214 "What If You Got Popcorn Stuck in Your Teeth", from spec-skeleton.js (U1). Shot list: Videos\Powerbound\shorts-v3\READY-1218\s214-SHOTLIST.md.
// Real look (guyC, mustard tee). Library sets: living_a (couch; also the THEATER, painted under him with so.under), living_orb, or_q / or_s / or_p, bath_m, bed_teen_b_dark,
// clinic_c / clinic_b. Boards in kit/lib/boards214.js. Every cut hangs on a word time (cloud take, exact words). Never a skin change (sweat = drops + a warm glow).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, standOn, scrubs, fitText, clockFace, ACTIONS, CAST, INK } from '../lib/short.js';
import { clockHands } from './v3cplates.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, mouthOf, useAt } from './people.js';
import { addProp } from '../lib/acts.js';
import * as BX from '../lib/boards214.js';
import { sweatDrops } from '../lib/boards204.js';
const ANG = ['living_a', 'or_q', 'living_orb', 'bath_m', 'bath_w', 'bed_teen_b_dark', 'kitchen_e_night', 'clinic_b', 'clinic_a', 'or_s', 'or_p'];
const X = await S0('s214-popcorn-heart', ANG);
const { sin, cos, max, min, PI, abs, floor } = Math;
CAST.pop = { ...REAL_CAST.guyC, kind: 'tee', top: '#F2C230', pants: '#2A2E5A' };
CAST.doc = { ...REAL_CAST.docB };
CAST.surgA = { ...REAL_CAST.docA, kind: 'scrubs', top: '#4A8AD8', pants: '#3A6AB8' };
CAST.surgB = { ...REAL_CAST.guyE, kind: 'scrubs', top: '#3AB89A', pants: '#2A8A7A' };
// props: one puffed kernel (about an inch), a metal nail (3 in)
addProp('popcorn', 1.0, 'd', { rot: -PI / 2, use: [0, 0], band: 0, draw(g) { for (const [a, b, c] of [[-1.3, -0.6, 1.8], [1.2, -0.9, 1.7], [0, 1, 1.9], [-0.3, -1.5, 1.4]]) { g.beginPath(); g.arc(a, b, c, 0, 7); g.fillStyle = '#FFF6DC'; g.fill(); g.lineWidth = 0.5; g.strokeStyle = '#120e18'; g.stroke(); } } });
addProp('nail214', 3.0, 'w', { rot: -PI / 2, use: [6, 0], band: 2, draw(g) { g.lineCap = 'round'; g.strokeStyle = '#120e18'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(-6, 0); g.lineTo(6.5, 0); g.stroke(); g.strokeStyle = '#C8D0DA'; g.lineWidth = 0.7; g.stroke(); g.fillStyle = '#120e18'; g.fillRect(-7, -1.4, 1.4, 2.8); } });
// acts: snacking from a bowl / bucket held in the back hand (o.per = one kernel per cycle; o.slow = the theater: eat one, then lift the next to look at it)
ACTIONS.snack214 = (t, o = {}) => { const P = ACTIONS.chewing(t, { seated: o.seated, ex: o.ex || 'happy' }), S = shoulderOf(P), M0 = mouthOf(P), rest = [S[0] + 26, S[1] + 46];
  let near = 0, look = 0;
  if (o.slow) { const e = o.eatAt ?? 0.3; near = ss((t - e + 0.3) / 0.3) * (1 - ss((t - e - 0.25) / 0.3)); look = ss((t - e - 0.75) / 0.35); }
  else { const per = o.per || 0.9, u = fr(t / per); near = 0.5 - 0.5 * cos(2 * PI * min(1, u / 0.95)); }
  const open = max(0, sin(PI * cl((near - 0.75) / 0.25))); P.mouth = max(P.mouth || 0, 0.5 * open); P.chew = 1 - open; P.chewT = t;
  const L = [S[0] + 40, S[1] - 2 + 2 * sin(t * 2)], M = [lerp(lerp(rest[0], M0[0] + 7, near), L[0], look), lerp(lerp(rest[1], M0[1] + 3, near), L[1], look)];
  useAt(P, 'F', 'popcorn', M, lerp(lerp(-1.2, -0.1, near), -0.6, look), near > 0.97); if (look > 0.5) P.ex = 'curious';
  if (o.wince && t > o.wince) { P.ex = 'pain'; P.head += 0.06 * sin(t * 7); }
  reach(P, 'B', [S[0] + 20, S[1] + 46], 0); return P; };
const fr = (x) => ((x % 1) + 1) % 1;
// digging at a back tooth with a nail at the mirror
ACTIONS.dig214 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'pain' }), at = o.at ?? 0.15, k = ss((t - at) / 0.3), M0 = mouthOf(P), S = shoulderOf(P), rest = [S[0] + 20, S[1] + 42];
  const M = [lerp(rest[0], M0[0] + DIGX + 2 * sin(t * 28) * k, k), lerp(rest[1], M0[1] + DIGY, k)];
  const c = o.cut != null ? ss((t - o.cut) / 0.15) : 0; if (c > 0) { M[0] += 10 * c; M[1] += 14 * c; P.head -= 0.14 * c; P.lean -= 0.06 * c; }
  reach(P, 'F', M, 0); P.hF = 'grip'; P.mouth = 0.45 * k + 0.2 * c; P.head += 0.04 * k; return P; };
const DIGX = 9, DIGY = 8;
// the doctor listens: the chestpiece (front hand) on the patient's chest (o.tgt = rig-local point); eyes go wide at o.wowAt
ACTIONS.scope214 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1, ex: 'curious' }), S = shoulderOf(P), k = ss((t - (o.at ?? 0)) / 0.3), tg = o.tgt || [S[0] + 60, S[1] + 20];
  reach(P, 'F', [lerp(S[0] + 26, tg[0], k), lerp(S[1] + 50, tg[1], k)], 0); if (t > (o.wowAt ?? 99)) { P.ex = 'shocked'; P.head -= 0.05; } return P; };
ACTIONS.scared214 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o); if (t > (o.scareAt ?? 99)) { P.ex = 'scared'; P.head -= 0.06 * ss((t - o.scareAt) / 0.2); } return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1, dangle = 0) => { const oo = { seated: 1, ...(dangle ? { dangle: 1 } : {}), ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const hand = (q, t0, nm = 'CB') => (t) => X.jointAt(q.p, q.act, t - t0, q.o, nm);
  // ---- word times ----
  const tHeart = w(1, 'heart') - 0.05, tHere = w(1, "Here's") - 0.05, tShell = w(2, 'shell') - 0.05, tFor = w(3, 'For') - 0.05, tThree = w(3, 'three'), tDays = w(3, 'days'), tDigs = w(3, 'digs') - 0.05;
  const tIt = w(3, 'it') - 0.05, tHe4 = w(4, 'He') - 0.05, tCuts = w(4, 'cuts'), tGerms = w(4, 'germs') - 0.05, tSlip = w(4, 'slip'), tWeeks = w(5, 'Weeks') - 0.05, tEvery = w(5, 'every') - 0.05;
  const tThe6 = w(6, 'The') - 0.05, tReach = w(6, 'reach'), tStart = w(6, 'start') - 0.05, tGrow = w(6, 'growing'), tHis7 = w(7, 'His') - 0.05, tWhoosh = w(7, 'whooshing') - 0.05;
  const tSurg = w(8, 'Surgeons') - 0.05, tOpen = w(8, 'open'), tAnd8 = w(8, 'and') - 0.05, tSeven = w(8, 'seven') - 0.05, tA9 = w(9, 'A') - 0.05, tHe9 = w(9, 'he') - 0.05, tEats = w(9, 'eats'), tGag = w(9, 'one') - 0.05;
  // ---------- V1 frame 0: movie night on the couch, popping popcorn from the bowl (living_a) ----------
  const LA = 'living_a', SN = { per: 0.85 }, q1 = seated(LA, 'couchHip2', 'pop', 'snack214', SN, -1), p1 = q1.p, z1 = X.headZ(p1, 380);
  const bowlAt = (q, t0) => { const h = hand(q, t0); return (g, tl, v, t) => { const c = h(t); BX.popBowl(g, c[0] - 0.25 * q.p.r * q.p.f, c[1] + 0.2 * q.p.r, q.p.r / 100, t); }; };
  X.shot(LA, 0, tHeart, { label: '1 he eats popcorn on the couch (movie night)', so: { tv: 1 }, cam: X.KC(0, [[0, p1.hx - 0.6 * p1.r, p1.hy + 1.4 * p1.r, z1 * 0.97], [tHeart, p1.hx - 0.6 * p1.r, p1.hy + 1.3 * p1.r, z1 * 1.05]]),
    people: [X.who('me', p1, [[-0.6, 'snack214', q1.o]], { clipBelow: p1.hy + 3.6 * p1.r })], fore: [bowlAt(q1, -0.6), layer(LA, 'table')] });
  X.key(0, tHeart, 'bowl', (t) => { const c = hand(q1, -0.6)(t), s = p1.r / 100, x = c[0] + 0.25 * p1.r; return [x - 130 * s, c[1] + 0.2 * p1.r - 40 * s, x + 130 * s, c[1] + 0.2 * p1.r + 80 * s]; });
  // ---------- V2 heart surgery: flash-forward, POV up into the blazing surgery lights, a masked surgeon leans in (or_q) ----------
  const SB = 'surgB', OQ = 'or_q', qR = X.place(OQ, [0.3, 1.75, -1.45], SB, 'docScope', { at: 0.2 }, 0.25, -1), clipQ = X.proj(OQ, [0, 1.22, -0.86])[1], zQ = X.headZ(qR, 360);
  const docTop = (p, act, o, t0, cap) => (g, tl, v, t) => scrubs(g, p, act, o, t0, t, cap, '#CFEFF8');
  X.whip(tHeart, { dx: 150 });
  X.shot(OQ, tHeart, tHere, { label: '2 heart surgery (flash-forward: the lights, the surgeon)', cam: X.KC(tHeart, [[tHeart, qR.hx - 0.6 * qR.r, qR.hy + 0.9 * qR.r, zQ * 0.94], [tHere, qR.hx - 0.6 * qR.r, qR.hy + 0.8 * qR.r, zQ * 1.04]]),
    people: [{ ...X.who('sR', qR, [[tHeart - 0.2, 'docScope', { at: 0.2 }]], { clipBelow: clipQ }), front: true }], fore: [layer(OQ, 'drape')] });
  X.tops(tHeart, tHere, [docTop(qR, 'docScope', { at: 0.2 }, tHeart - 0.2, '#7FE0B8')]);
  // ---------- V3+V4 ORBIT: here's why / on movie night: the camera travels around him on the couch while he munches (living_orb) ----------
  const LO = 'living_orb', OR = X.orbit(LO, tHere, tShell, { yaw0: 0.15 }), q3 = seated(LO, 'couchHip2', 'pop', 'snack214', SN), p3 = q3.p, z3 = X.headZ(p3, 400);
  X.whip(tHere, { dx: -150 });
  X.shot(LO, tHere, tShell, { label: '3 movie night (orbit around him munching)', so: OR.so, cam: X.KC(tHere, [[tHere, p3.hx + 0.3 * p3.r, p3.hy + 1.6 * p3.r, z3 * 0.96], [tShell, p3.hx + 0.4 * p3.r, p3.hy + 1.7 * p3.r, z3 * 1.02]]),
    people: [{ ...X.who('me', p3, [[tHere - 1, 'snack214', q3.o]], { clipBelow: p3.hy + 3.2 * p3.r }), yawAt: OR.yawAt }], fore: [bowlAt(q3, tHere - 1)] });
  // ---------- V5 [board] a popcorn shell gets stuck between his back teeth, the tongue pokes it ----------
  X.whip(tShell, { zoom: 0.16 });
  X.board(BX.mouthBoard, tShell, tFor, { label: '5 board: the shell wedges in his back teeth', bg: '#B97C55', o: { mode: 'stuck', stuckAt: w(2, 'stuck') - tShell }, cam: X.KC(tShell, [[tShell, 540, 960, 1.0], [tFor, 600, 980, 1.1]], false) });
  // ---------- V6 for three days he digs at it with a nail: at the mirror (mirror POV), the DAY note flips 1-2-3 ----------
  const BM = 'bath_m', DG = { at: tDigs - tFor }, pM = standOn(X, BM, 'mir', 'pop', 'dig214', DG, 1), zM = X.headZ(pM, 430);
  const nailF = (p, o, t0) => (g, tl, v, t) => { const h = X.jointAt(p, 'dig214', t - t0, o, 'CF'), d = X.jointAt(p, 'dig214', t - t0, o, 'Hd'), m = [d[0] + 0.12 * p.r * p.f, d[1] + 0.5 * p.r], a = Math.atan2(m[1] - h[1], m[0] - h[0]), s = 0.6 * p.r / 200;
    BX.nailProp(g, h[0] + cos(a) * 60 * s, h[1] + sin(a) * 60 * s, s, a); };
  const dayNote = (g, tl, v, t) => { const n = t < tThree ? 1 : t < tDays + 0.15 ? 2 : 3, x = pM.hx + 2.1 * pM.r, y = pM.hy - 0.5 * pM.r, s = pM.r / 60, fl = ss((t - (n === 2 ? tThree : tDays + 0.15)) / 0.12);
    g.save(); g.translate(x, y); g.rotate(0.08 - 0.04 * (1 - fl)); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(-54 * s, -44 * s, 116 * s, 100 * s); g.fillStyle = '#FFE14A'; g.fillRect(-58 * s, -50 * s, 116 * s, 100 * s); g.strokeStyle = INK; g.lineWidth = 3 * s; g.strokeRect(-58 * s, -50 * s, 116 * s, 100 * s);
    fitText(g, 'DAY ' + n, 0, 2 * s, 104 * s, 70 * s, { col: '#120e18' }); g.restore(); };
  X.whip(tFor, { dx: 150 });
  X.shot(BM, tFor, tIt, { label: '6 three days of digging with a nail (mirror)', cam: X.KC(tFor, [[tFor, pM.hx + 0.6 * pM.r, pM.hy + 0.9 * pM.r, zM * 0.95], [tDigs, pM.hx + 0.5 * pM.r, pM.hy + 0.8 * pM.r, zM * 1.0], [tIt, pM.hx + 0.3 * pM.r, pM.hy + 0.6 * pM.r, zM * 1.1]]),
    people: [X.who('me', pM, [[tFor, 'dig214', DG]], { clipBelow: pt(BM, 'counter')[1] + 40 })], fore: [layer(BM, 'vanity'), nailF(pM, DG, tFor), dayNote] });
  X.key(tFor, tIt, 'dayNote', (t) => { const x = pM.hx + 2.1 * pM.r, y = pM.hy - 0.5 * pM.r, s = pM.r / 60; return [x - 60 * s, y - 52 * s, x + 60 * s, y + 52 * s]; });
  // ---------- V7 [board] the nail digs at the shell, then slips ----------
  X.whip(tIt, { zoom: 0.16 });
  X.board(BX.mouthBoard, tIt, tHe4, { label: '7 board: his mouth 2 (the nail digs, slips)', bg: '#B97C55', o: { mode: 'dig', cutAt: tHe4 - tIt - 0.14 }, cam: X.KC(tIt, [[tIt, 620, 1000, 1.12], [tHe4, 640, 1050, 1.2]], false) });
  // ---------- V8 he cuts his gum: the bathroom from the doorway side, he flinches, the nail jerks away (bath_w) ----------
  const BW = 'bath_w', CU = { at: -1, cut: tCuts - tHe4 + 0.02 }, pW = standOn(X, BW, 'mir', 'pop', 'dig214', CU, -1), zW = X.headZ(pW, 340);
  X.whip(tHe4, { dx: -150 });
  X.shot(BW, tHe4, tGerms, { label: '8 he cuts his gum (flinch)', cam: X.KC(tHe4, [[tHe4, pW.hx - 0.2 * pW.r, pW.hy + 1.6 * pW.r, zW * 0.97], [tGerms, pW.hx - 0.2 * pW.r, pW.hy + 1.5 * pW.r, zW * 1.04]]),
    people: [X.who('me', pW, [[tHe4, 'dig214', CU]])], fore: [nailF(pW, CU, tHe4), (g, tl, v, t) => { const k = ss((t - tCuts) / 0.1) * (1 - ss((t - tCuts - 0.5) / 0.4)); if (k > 0) { const m = X.jointAt(pW, 'dig214', t - tHe4, CU, 'Hd'); glow(g, m[0] - 0.55 * pW.r, m[1] + 0.55 * pW.r, 0.7 * pW.r, 'rgba(255,40,40,0.95)', 0.8 * k); } }] });
  // ---------- V9 [board] germs slip from the cut into his blood ----------
  X.whip(tGerms, { zoom: 0.16 });
  X.board(BX.bloodBoard, tGerms, tWeeks, { label: '9 board: germs slip into his blood', bg: '#E07888', o: { slipAt: tSlip - tGerms - 0.1 } });
  // ---------- V10 weeks later: in bed at night, tossing, sweating through the sheets (bed_teen_b_dark) ----------
  const BB = 'bed_teen_b_dark', LW = { ex: 'pain', toss: 1 }, pB = X.place(BB, 'lieHead', 'pop', 'lieAwake', LW, 0.25, 1), zB = X.headZ(pB, 430);
  X.whip(tWeeks, { dx: 150 });
  X.shot(BB, tWeeks, tEvery, { label: '10 weeks later: night sweats in bed', cam: X.KC(tWeeks, [[tWeeks, pB.hx + 0.6 * pB.r, pB.hy + 0.9 * pB.r, zB * 0.96], [tEvery, pB.hx + 0.6 * pB.r, pB.hy + 0.85 * pB.r, zB * 1.04]]),
    people: [{ ...X.who('me', pB, [[tWeeks - 1, 'lieAwake', LW]], { clipBelow: pB.hy + pB.r * 0.95 }), front: true }],
    fore: [layer(BB, 'blanket'), (g, tl, v, t) => { glow(g, pB.hx, pB.hy, 2.2 * pB.r, 'rgba(255,120,80,0.5)', 0.3 + 0.08 * sin(t * 4)); sweatDrops(g, pB.hx, pB.hy, pB.rh, t, 5); }] });
  // ---------- V11 every night: soaked, gulping water at the fridge, the wall clock spins through the nights at 3 (kitchen_e_night) ----------
  const KE = 'kitchen_e_night', DR = { prop: 'cup', at: 0.05 }, pK = X.place(KE, 'fridgeHead', 'pop', 'holdShow', DR, 0.25, 1), ckK = X.proj(KE, [1.0, 2.28, -2.6]);
  const zK = min(X.headZ(pK, 340), 1080 / (abs(ckK[0] - pK.hx) + 3.4 * pK.r)), cxK = (pK.hx + ckK[0]) / 2, cyK = max(ckK[1] + 0.9 * pK.r, pK.hy + 0.6 * pK.r);
  X.whip(tEvery, { dx: -150 });
  X.shot(KE, tEvery, tThe6, { label: '11 every night (3 a.m., gulping water, the clock spins)', so: { spin: tEvery }, cam: X.KC(tEvery, [[tEvery, cxK, cyK, zK * 0.97], [tThe6, cxK, cyK, zK * 1.04]]),
    people: [X.who('me', pK, [[tEvery - 0.3, 'holdShow', DR]], { clipBelow: pK.hy + 3.6 * pK.r })], fore: [layer(KE, 'mid'), (g, tl, v, t) => { sweatDrops(g, pK.hx, pK.hy, pK.rh, t, 5); glow(g, pK.hx, pK.hy, 2.0 * pK.r, 'rgba(255,120,80,0.5)', 0.25); }] });
  // ---------- V11 [board] the germs reach his heart ----------
  X.whip(tThe6, { zoom: 0.16 });
  X.board(BX.heartBoard, tThe6, tStart, { label: '12 board: his heart 1', bg: '#FF8A6A', o: { reachAt: tReach - tThe6 } });
  // ---------- V12 [board] and grow on the valves ----------
  X.board(BX.valveBoard, tStart, tHis7, { label: '12 board: his heart 2', bg: '#B8304A', o: { growAt: tGrow - tStart - 0.15 } });
  // ---------- V13 the doctor listens to his chest (clinic_c two-shot): the chestpiece on his chest ----------
  const CC = 'clinic_b', qD = seated(CC, 'docHip', 'doc', 'scope214', { at: 0.3 }, -1, 1), pD = qD.p, zC = X.headZ(pD, 400);
  const chestW = (q) => { const S = X.jointAt(q.p, q.act, 0, q.o, 'S'); return [S[0] + 0.35 * q.p.r * q.p.f, S[1] + 0.75 * q.p.r]; };
  const scope = (q, t0, waves) => (g, tl, v, t) => { const T = t - t0, r = q.p.r, H = X.jointAt(q.p, q.act, T, q.o, 'CF'), S = X.jointAt(q.p, q.act, T, q.o, 'S'), D = X.jointAt(q.p, q.act, T, q.o, 'Hd');
    g.save(); g.beginPath(); g.rect(-1e4, -1e4, 2e4, 2e4); g.arc(D[0], D[1], r * 1.02, 0, 7); g.clip('evenodd'); g.lineCap = 'round';
    const N = [S[0] - 0.1 * r * q.p.f, S[1] - 0.15 * r], E1 = [D[0] - 0.95 * r, D[1] + 0.15 * r], E2 = [D[0] + 0.95 * r, D[1] + 0.15 * r];
    for (const [c, lw] of [[INK, 0.14 * r], ['#2563E0', 0.08 * r]]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(...H); g.quadraticCurveTo(N[0] + 0.4 * r * q.p.f, N[1] + 0.9 * r, ...N); g.moveTo(...N); g.quadraticCurveTo(E1[0], N[1], ...E1); g.moveTo(...N); g.quadraticCurveTo(E2[0], N[1], ...E2); g.stroke(); }
    g.fillStyle = INK; g.beginPath(); g.arc(H[0], H[1], 0.2 * r, 0, 7); g.fill(); g.fillStyle = '#C8D2DC'; g.beginPath(); g.arc(H[0], H[1], 0.15 * r, 0, 7); g.fill(); g.restore();
    if (waves && t > waves) for (let i = 0; i < 3; i++) { const u = fr(t * 1.4 + i / 3), R = (0.3 + 1.1 * u) * r; g.strokeStyle = `rgba(255,250,200,${0.9 * (1 - u)})`; g.lineWidth = 0.09 * r; g.beginPath(); for (let a = -0.9; a <= 0.9; a += 0.1) { const rr = R * (1 + 0.08 * sin(a * 9 + t * 14)); g.lineTo(H[0] - q.p.f * cos(a) * rr * 0 + cos(a + (q.p.f > 0 ? 0 : PI)) * rr, H[1] + sin(a) * rr); } g.stroke(); } };
  X.whip(tHis7, { dx: 150 });
  X.shot(CC, tHis7, tWhoosh, { label: '14 his doctor listens (stethoscope, reaching to him)', cam: X.KC(tHis7, [[tHis7, pD.hx - 0.7 * pD.r, pD.hy + 1.4 * pD.r, zC * 0.96], [tWhoosh, pD.hx - 0.8 * pD.r, pD.hy + 1.3 * pD.r, zC * 1.04]]),
    people: [X.who('doc', pD, [[tHis7 - 0.3, 'scope214', { ...qD.o, wowAt: tWhoosh - tHis7 + 0.6 }]])], fore: [scope(qD, tHis7 - 0.3, 0)] });
  // ---------- V14 a strange whooshing sound in his chest: him close (clinic_a), the doctor's chestpiece on his chest, the waves wobble out ----------
  const CA = 'clinic_a', SCA = { ex: 'tired', scareAt: 0.75 }, qA = seated(CA, 'patHip', 'pop', 'scared214', SCA, 1, 1), pA = qA.p, zA = X.headZ(pA, 400), cA = chestW(qA);
  const piece = (g, tl, v, t) => { const r = pA.r, H = [cA[0] + 0.05 * r * sin(t * 3), cA[1]], E = [H[0] + 6 * r, H[1] - 2 * r];
    g.save(); g.lineCap = 'round'; for (const [c, lw] of [[INK, 0.14 * r], ['#2563E0', 0.08 * r]]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(...H); g.quadraticCurveTo(H[0] + 2 * r, H[1] + 1.2 * r, ...E); g.stroke(); }
    g.fillStyle = INK; g.beginPath(); g.arc(H[0], H[1], 0.24 * r, 0, 7); g.fill(); g.fillStyle = '#C8D2DC'; g.beginPath(); g.arc(H[0], H[1], 0.18 * r, 0, 7); g.fill();
    for (let i = 0; i < 3; i++) { const u = fr(t * 1.4 + i / 3), R = (0.4 + 1.3 * u) * r; g.lineWidth = 0.1 * r; g.beginPath(); for (let q = -1.2; q <= 1.2; q += 0.1) { const rr = R * (1 + 0.1 * sin(q * 9 + t * 14)); g.lineTo(H[0] - cos(q) * rr, H[1] + sin(q) * rr); } g.strokeStyle = `rgba(18,14,24,${0.8 * (1 - u)})`; g.lineWidth = 0.2 * r; g.stroke(); g.strokeStyle = `rgba(90,230,255,${(1 - u)})`; g.lineWidth = 0.1 * r; g.stroke(); } g.restore(); };
  X.whip(tWhoosh, { dx: -150 });
  X.shot(CA, tWhoosh, tSurg, { label: '15 a strange whooshing sound in his chest (the waves)', cam: X.KC(tWhoosh, [[tWhoosh, pA.hx + 0.2 * pA.r, pA.hy + 1.5 * pA.r, zA * 0.96], [tSurg, pA.hx + 0.1 * pA.r, pA.hy + 1.4 * pA.r, zA * 1.05]]),
    people: [X.who('me', pA, [[tWhoosh - 0.5, 'scared214', qA.o]])], fore: [piece] });
  // ---------- V15 surgeons open his chest: the side view, him under the drape, the surgeon works (or_s) ----------
  const SA = 'surgA', OS = 'or_s', mS = X.place(OS, [0, 1.07, -0.43], 'pop', 'sleepHead', { at: 99 }, 0.25, -1), sL = X.place(OS, [-0.45, 1.6, -0.95], SA, 'docScope', { at: 0.3 }, 0.25, 1), clipS = X.proj(OS, [-0.45, 1.08, -0.95])[1];
  const zS = X.headZ(mS, 380), sx = (mS.hx + sL.hx) / 2, glint = (p, act, o, t0) => (g, tl, v, t) => { const h = X.jointAt(p, act, t - t0, o, 'CF'), r = p.r, gl = 0.5 + 0.5 * sin(t * 6);
    g.save(); g.translate(h[0], h[1]); g.rotate(1.1); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.16 * r; g.beginPath(); g.moveTo(0, 0); g.lineTo(0.8 * r, 0); g.stroke(); g.strokeStyle = '#E8EEF2'; g.lineWidth = 0.09 * r; g.stroke(); glow(g, 0.8 * r, 0, 0.5 * r, 'rgba(255,255,255,0.95)', gl); g.restore(); };
  X.whip(tSurg, { dx: 150 });
  X.shot(OS, tSurg, tAnd8, { label: '15 surgeons open his chest (side)', cam: X.KC(tSurg, [[tSurg, sx, 1380, zS * 0.97], [tAnd8, sx - 20, 1385, zS * 1.04]]),
    people: [{ ...X.who('sL', sL, [[tSurg - 0.3, 'docScope', { at: 0.3 }]], { clipBelow: clipS }), front: true }, { ...X.who('me', mS, [[tSurg - 1, 'sleepHead', { at: 99 }]], { clipBelow: mS.hy + mS.r * 0.95 }), front: true }],
    fore: [layer(OS, 'mid'), glint(sL, 'docScope', { at: 0.3 }, tSurg - 0.3)] });
  X.tops(tSurg, tAnd8, [docTop(sL, 'docScope', { at: 0.3 }, tSurg - 0.3, '#5FC8E0')]);
  // ---------- V16 and work on his heart: POV from the table up at the two masked surgeons, the lights (or_p) ----------
  const ckP = X.proj('or_p', [-0.1, 2.35, -3.18]), tag7 = (g, tl, v, t) => { const k = ss((t - tSeven - 0.3) / 0.25); if (k <= 0) return; const r = 0.19 * ckP[2], x = 820, y = 620; g.save(); g.globalAlpha = k; g.translate(x, y); g.scale(0.8 + 0.2 * k, 0.8 + 0.2 * k);
    g.fillStyle = INK; g.beginPath(); g.roundRect(-1.9 * r, -0.55 * r, 3.8 * r, 1.1 * r, 0.2 * r); g.fill(); g.fillStyle = '#FFE14A'; g.beginPath(); g.roundRect(-1.8 * r, -0.45 * r, 3.6 * r, 0.9 * r, 0.16 * r); g.fill(); fitText(g, '7 HOURS', 0, 0.02 * r, 3.3 * r, 0.7 * r, { col: '#120e18' }); g.restore(); };
  const OP = 'or_p', pL = X.place(OP, [-0.15, 1.6, -1.35], SA, 'docScope', { at: 0.1 }, 0.25, 1), pR = X.place(OP, [0.19, 1.62, -1.5], SB, 'calmWatch', { ex: 'curious' }, 0.25, -1), clipP = X.proj(OP, [0, 1.22, -0.86])[1];
  X.whip(tAnd8, { dx: -150 });
  X.shot(OP, tAnd8, tA9, { label: '17 they work on his heart for seven hours (POV up, the clock spins)', so: { spin: tSeven }, cam: X.KC(tAnd8, [[tAnd8, 820, 1440, 0.8], [tA9, 820, 1420, 0.9]]),
    people: [{ ...X.who('sL', pL, [[tAnd8 - 0.2, 'docScope', { at: 0.1 }]], { clipBelow: clipP }), front: true }, { ...X.who('sR', pR, [[tAnd8 - 1, 'calmWatch', { ex: 'curious' }]], { clipBelow: clipP }), front: true }],
    fore: [layer(OP, 'drape'), glint(pL, 'docScope', { at: 0.1 }, tAnd8 - 0.2), tag7] });
  X.key(tSeven + 0.3, tA9, 'tag7', () => { const r = 0.19 * ckP[2], x = 820, y = 620; return [x - 1.9 * r, y - 0.55 * r, x + 1.9 * r, y + 0.55 * r]; });
  X.tops(tAnd8, tA9, [docTop(pL, 'docScope', { at: 0.1 }, tAnd8 - 0.2, '#5FC8E0'), docTop(pR, 'calmWatch', { ex: 'curious' }, tAnd8 - 1, '#7FE0B8')]);
  // ---------- V18 [board] a month later at the movies: the lobby, a LARGE bucket ----------
  X.whip(tA9, { dx: 150 });
  X.board(BX.lobbyBoard, tA9, tHe9, { label: '18 board: a month later at the movies (LARGE popcorn)', bg: '#B81E3A', diagram: false });
  // ---------- V19 he eats it one kernel at a time: in his theater seat (living_a painted as the theater under him) ----------
  const SL9 = { slow: 1, eatAt: tEats - tHe9 + 0.25, ex: 'calm' }, q9 = seated(LA, 'couchHip2', 'pop', 'snack214', SL9, -1), p9 = q9.p, z9 = X.headZ(p9, 360), seat = [p9.hx, p9.hy + 3.3 * p9.r], sS = p9.r / 160;
  X.whip(tHe9, { dx: -150 });
  X.shot(LA, tHe9, tGag, { label: '19 the theater: one kernel at a time', so: { under: (g, tl, v, t) => BX.theater(g, 1620, 2880, seat, sS, t) },
    cam: X.KC(tHe9, [[tHe9, p9.hx - 0.7 * p9.r, p9.hy + 1.5 * p9.r, z9 * 0.96], [tGag, p9.hx - 0.7 * p9.r, p9.hy + 1.4 * p9.r, z9 * 1.05]]),
    people: [X.who('me', p9, [[tHe9, 'snack214', SL9]], { clipBelow: seat[1] + 1.2 * p9.r })],
    fore: [(g, tl, v, t) => BX.theaterFront(g, seat, sS, t), (g, tl, v, t) => { const c = hand(q9, tHe9)(t); BX.bucket(g, c[0] + 0.3 * p9.r, c[1] + 0.2 * p9.r, p9.r / 120, t); }, (g, tl, v, t) => glow(g, p9.hx, p9.hy, 4 * p9.r, 'rgba(170,210,255,0.5)', 0.25 + 0.08 * sin(t * 9))] });
  X.key(tHe9, tGag, 'bucket', (t) => { const c = hand(q9, tHe9)(t), s = p9.r / 120, x = c[0] + 0.3 * p9.r, y = c[1] + 0.2 * p9.r; return [x - 100 * s, y - 150 * s, x + 100 * s, y + 110 * s]; });
  // ---------- V20 THE END: one kernel, held up in the screen light (hard cut, music stops) ----------
  X.board(BX.kernelBoard, tGag, END, { label: 'gag: one kernel at a time', diagram: false, bg: '#3A2A8A', cam: X.KC(tGag, [[tGag, 540, 980, 1.0], [END, 540, 940, 1.08]], false) });
  // ---------- plates ----------
  regPlate(LA, (g, tl, v, so, t) => { (SE[LA] || []).forEach((f) => f()); if (so.tv) { const tv = pt(LA, 'tv'); glow(g, tv[0], tv[1], 700, 'rgba(150,200,255,0.6)', 0.3 + 0.12 * sin(t * 7) * sin(t * 2.3)); } });
  for (const a of [LO, CC, CA]) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  regPlate(KE, (g, tl, v, so, t) => { const r = 0.19 * ckK[2], u = so.spin != null ? max(0, t - so.spin) : 0; clockFace(g, ckK, r); clockHands(g, ckK, r, 3 * 60 + 720 * u * 1.6); glow(g, ckK[0], ckK[1], 2.2 * r, 'rgba(255,230,150,0.6)', 0.4); });
  const lampGlow = (ang) => (g, tl, v, so, t) => { for (const k of ['lamp1', 'lamp2']) { const l = pt(ang, k); if (l) glow(g, l[0], l[1], 420, 'rgba(255,240,200,0.55)', 0.45 + 0.08 * sin(t * 2 + l[0])); } };
  regPlate(OQ, lampGlow(OQ)); regPlate(OP, (g, tl, v, so, t) => { lampGlow(OP)(g, tl, v, so, t); const r = 0.19 * ckP[2], u = so.spin != null ? ss((t - so.spin) / 0.9) : 0; clockFace(g, ckP, r); clockHands(g, ckP, r, 8 * 60 + 420 * u); });
  regPlate(OS, (g, tl, v, so, t) => { const l = X.proj(OS, [-0.32, 2.13, -1.43]); glow(g, l[0], l[1] + 200, 520, 'rgba(255,236,196,0.5)', 0.5); });
  for (const a of [BM, BW, BB]) regPlate(a);
  // ---------- captions + sound ----------
  X.caps({ em: ['popcorn', 'heart', 'surgery', 'shell', 'stuck', 'three', 'nail', 'cuts', 'germs', 'blood', 'sweating', 'night', 'valves', 'whooshing', 'chest', 'seven', 'movies', 'large', 'kernel'], yAt: () => 1400 });
  X.sf(0.1, 'pop', -18); X.sf(tHeart - 0.1, 'whoosh', -11); X.sf(tHeart + 0.1, 'beep', -14); X.sf(tHere - 0.1, 'whoosh', -12);
  X.sf(w(2, 'stuck'), 'pop', -12); X.sf(tFor - 0.1, 'whoosh', -12); X.sf(tThree, 'tick', -16); X.sf(tDays + 0.15, 'tick', -16); X.sf(tCuts + 0.02, 'lowhit', -10);
  X.sf(tWeeks - 0.1, 'whoosh', -11); X.sf(tEvery + 0.1, 'tick', -18); X.sf(tEvery + 0.5, 'tick', -18); X.sf(tThe6 + 0.2, 'heartbeat', -12); X.sf(tGrow, 'heartbeat', -14);
  X.sf(tWhoosh, 'heartbeat', -10); X.sf(tSurg - 0.1, 'whoosh', -10); for (let i = 0; i < 3; i++) X.sf(tSurg + 0.2 + i * 0.4, 'beep', -16); X.sf(tSeven + 0.1, 'tick', -16); X.sf(tSeven + 0.7, 'ding', -14);
  X.sf(tA9 - 0.1, 'whoosh', -11); X.sf(tEats + 0.25, 'pop', -14); X.sf(tGag, 'lowhit', -9);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, tHeart, 'room'], [tSurg, tSeven, 'ward']] });
}
