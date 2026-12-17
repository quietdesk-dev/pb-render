// kit/wide/v3l211.js (s211 "What If You Played Video Games All Weekend", night builder B6, 2026-12-17, REAL-people look). Shot list: Videos\Powerbound\shorts-v3\READY-1217\s211-SHOTLIST.md
// Journey: gaming on the bed edge at night -> the ER (vague result) -> the new game (board) -> all weekend (window cycles) -> 14 hours (clock) -> won't get up to pee
// -> inside his calf: the blood slows, a clot (board, 2 beats) -> Monday: the swollen calf -> to practice anyway (street) -> one sprint, can't breathe (field)
// -> the clot rides to the lung (board, 2 beats) -> the ER drug -> it dissolves (board) -> he made it -> the couch -> GAME OVER (TV) -> jumping jacks -> the gag: fittest ever.
// Places: bed_teen (a, s), er2 (c, b, a), street_b, field_a, living (a, v, b) + boards. Lit plates only (night = tint + TV glow). No game names/logos, no gore.
import { S0, ss, cl, lerp, glow, contact, pt, layer, regPlate, clockFace, clockHands, INK, standOn, ACTIONS, CAST, quad } from '../lib/short.js';
import { joints, reach, holdAt, shoulderOf } from './people.js';
import { addProp } from '../lib/acts.js';
import '../lib/real.js';
import * as B from '../lib/boards211.js';
import { throbRings } from '../lib/boards201.js';
const { sin, cos, max, min, PI, abs, floor } = Math;
CAST.gamer211 = { ...CAST.guyE, beard: null, kind: 'hoodie', top: B.HOOD211, pants: B.JEANS211 };
const WHO = 'gamer211', SKIN = CAST.guyE.skin || B.SKIN211;
const ANG = ['bed_teen_a', 'er2_c', 'bed_teen_s', 'street_b', 'field_a', 'er2_w', 'er2_a', 'living_a', 'living_v', 'living_b'];
const X = await S0('s211-gaming-blood-clot', ANG);
// ---------- props + acts (spec-local) ----------
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const dot = (g, x, y, r, c) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = c; g.fill(); };
addProp('pad211', 6, 'w', { rot: 0, use: [0, 0], band: 3, draw(g) { rr(g, -6, -2.4, 12, 4.8, 2.2); g.fillStyle = '#1E1E22'; g.fill(); dot(g, -3.6, 1.6, 2, '#1E1E22'); dot(g, 3.6, 1.6, 2, '#1E1E22');
  dot(g, 3.4, -0.6, 0.7, '#E8473B'); dot(g, 2.2, 0.4, 0.7, '#3AD86A'); dot(g, -3.2, -0.4, 0.9, '#5A5E68'); g.fillStyle = 'rgba(120,190,255,0.9)'; g.fillRect(-1.2, -1.9, 2.4, 0.8); } });
addProp('ball211', 8.6, 'd', { rot: 0, use: [0, 0], band: 0, draw(g) { dot(g, 0, 0, 6, '#FFFFFF'); g.lineWidth = 0.7; g.strokeStyle = INK; g.stroke(); g.fillStyle = INK; g.beginPath(); for (let i = 0; i < 5; i++) { const a = -PI / 2 + i * 2 * PI / 5; g.lineTo(cos(a) * 2.2, sin(a) * 2.2); } g.fill();
  for (let i = 0; i < 5; i++) { const a = -PI / 2 + i * 2 * PI / 5; dot(g, cos(a) * 4.8, sin(a) * 4.8, 1.1, INK); } } });
addProp('syringe211', 6, 'w', { rot: -PI / 2, use: [0, 0], band: 2, draw(g) { g.fillStyle = 'rgba(230,245,255,0.95)'; g.strokeStyle = INK; g.lineWidth = 0.5; rr(g, -4, -1.2, 7, 2.4, 0.6); g.fill(); g.stroke(); g.fillStyle = '#5AC8FF'; g.fillRect(-1, -0.9, 3.8, 1.8);
  g.fillStyle = '#D8DDE6'; g.fillRect(-6, -0.4, 2, 0.8); g.fillRect(-6.4, -1.4, 0.6, 2.8); g.strokeStyle = '#8A92A0'; g.beginPath(); g.moveTo(3, 0); g.lineTo(6, 0); g.stroke(); } });
const dangle = (P, t, o) => { if (!o.dangle) return; const sw = (o.squirm ? 0.08 * sin(t * 9) : 0.03 * sin(t * 1.6)); P.lF = [1.42, 0.16 + sw, 0]; P.lB = [1.3, 0.04 - sw, 0]; };
const exAt = (L, t, d) => { let e = d; if (L) for (const [a, x] of L) if (t >= a) e = x; return e; };
// gaming on a seat: both hands on the controller, thumbs mashing (o.mash), o.squirm = the bouncing hold-it wiggle
ACTIONS.game211 = (t, o = {}) => { const P = ACTIONS.seated(t, { furn: false }), m = o.mash ?? 1, sq = o.squirm ? 1 : 0; dangle(P, t, o); P.lean += 0.07 + 0.05 * sq * sin(t * 9); if (sq) P.ry -= 2.5 * abs(sin(t * 9));
  if (o.jerk) { const jk = 0.13 * sin(t * 4.6) + 0.05 * sin(t * 10.7); P.lean += jk; P.head -= 0.5 * jk; P.ry -= 3 * abs(sin(t * 4.6)); }
  const S = shoulderOf(P), j = sin(t * 13) * 1.2 * m; holdAt(P, 'F', 'pad211', [S[0] + 30, S[1] + 52 + j], 0); reach(P, 'B', [S[0] + 26, S[1] + 54 + j], 0.3); P.grips.push({ side: 'F', name: 'pad211' });
  P.ex = exAt(o.exAt, t, o.ex || 'determined'); P.mouth = o.mouth ?? 0.1; P.head = 0.04 + 0.02 * sin(t * 2.1); return P; };
// Monday morning: he bends to his sore calf, one hand on it, wincing
ACTIONS.wince211 = (t, o = {}) => { const P = ACTIONS.seated(t, { furn: false }), k = ss((t - (o.at ?? 0.1)) / 0.45); dangle(P, t, o); P.lean += 0.22 * k; P.head = 0.28 * k; const J = joints(P), S = shoulderOf(P);
  const C = [lerp(J.KF[0], J.AF[0], 0.38), lerp(J.KF[1], J.AF[1], 0.38)], R0 = [S[0] + 24, S[1] + 40]; reach(P, 'F', [lerp(R0[0], C[0], k), lerp(R0[1], C[1], k)], lerp(0.4, 0.1, k)); P.aB = [0.12, 0.4, 0];
  P.ex = k > 0.3 ? 'pain' : 'tired'; P.mouth = 0.25 * k; return P; };
// walking to practice anyway: the ball under his arm, a limp bob, a wince then a determined set
ACTIONS.limp211 = (t, o = {}) => { const P = ACTIONS.hold(t, { prop: 'ball211' }); P.ex = t < (o.set ?? 0.9) ? 'pain' : 'determined'; P.ry -= 3 * max(0, sin(t * 6)); P.lean += 0.03 * sin(t * 3); return P; };
// the sprint stops dead: hands to the chest, gasping
ACTIONS.gasp211 = (t, o = {}) => { const P = ACTIONS.clutch(t, { at: o.at ?? 0.05 }); P.ex = 'scared'; P.mouth = 0.55 + 0.2 * sin(t * 9); P.lean += 0.08; return P; };
// the sprint on the field, in place (the camera holds; speed lines sell the speed)
ACTIONS.sprint211 = (t, o = {}) => { const P = ACTIONS.run(t, o); P.dx = 0; P.rx = 0; P.ex = 'determined'; return P; };
// jumping jacks behind the couch, the controller still in his hand
ACTIONS.jacks211 = (t, o = {}) => { const P = ACTIONS.cheer(0, {}), per = o.per || 0.42, k = 0.5 - 0.5 * cos(2 * PI * max(0, t) / per); P.ry = -97 - 10 * k; P.head = -0.05; P.lean = 0; P.ex = 'determined'; P.mouth = 0.3 + 0.25 * k;
  const S = shoulderOf(P), th = lerp(0.35, 2.85, k), R = 60; holdAt(P, 'F', 'pad211', [S[0] + sin(th) * R, S[1] + cos(th) * R], th - 0.1); reach(P, 'B', [S[0] + sin(th + 0.2) * R - 8, S[1] + cos(th + 0.2) * R], th);
  P.grips.push({ side: 'F', name: 'pad211' }); P.hB = 'open'; P.lookCam = 0.6; return P; };
// the gag: he flexes, fit and sweaty, controller in his fist
ACTIONS.flex211 = (t, o = {}) => { const P = ACTIONS.cheer(0, {}), k = ss((t - 0.1) / 0.35), pump = 0.5 + 0.5 * sin(t * 7); P.ex = 'grin'; P.mouth = 0.6; P.head = -0.08; P.lookCam = 1; const S = shoulderOf(P);
  holdAt(P, 'F', 'pad211', [S[0] + lerp(24, 40, k), S[1] + lerp(40, -20 - 4 * pump * k, k)], lerp(0.4, 2.5, k)); reach(P, 'B', [S[0] + lerp(20, 16, k), S[1] + lerp(42, -36 - 4 * pump * k, k)], lerp(0.3, PI, k));
  P.hB = 'fist'; P.grips.push({ side: 'F', name: 'pad211' }); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur;
  // ---- cuts on words ----
  const tAlm = w(1, 'almost') - 0.04, tWhy = w(1, "here's"), tL2 = L0(2), tAnd2 = w(2, 'and') - 0.03, tL3 = L0(3), t14 = w(3, 'fourteen'), tHe3 = w(3, 'he') - 0.03, tL4 = L0(4), tSlow = w(4, 'slows') - 0.03;
  const tL5 = L0(5), tCalf = w(5, 'calf') - 0.07, tBut = w(5, 'but') - 0.2, tL6 = L0(6), tStop = w(6, 'and') - 0.05, tL7 = L0(7), tAnd7 = w(7, 'and') - 0.02, tStuck = w(7, 'stuck'), tL8 = L0(8), tDrug = w(8, 'drug') - 0.03;
  const tL9 = L0(9), tNow = w(9, 'now') - 0.03, tDies = w(9, 'dies') - 0.03, tDoes = w(9, 'does') - 0.15, tL10 = L0(10);
  const G = { ex: 'determined' }, seatMark = (p, act, o) => { const H = X.jointAt(p, act, 0, o, 'H'); return () => { if (globalThis.SEATS) globalThis.SEATS.push([H[0] - 0.8 * p.r, H[0] + 0.8 * p.r, H[1]]); }; };
  const tvGlow = (p) => (g, tl, v, t) => { const fl = 0.75 + 0.25 * sin(t * 17) * sin(t * 5.3); glow(g, p.hx + 0.2 * p.r, p.hy + 0.6 * p.r, 3.0 * p.r, 'rgba(120,190,255,0.9)', 0.3 * fl); };
  const padKey = (p, act, o, t0) => (t) => { const c = X.jointAt(p, act, (t ?? t0 + 0.5) - t0, o, 'CF'); return [c[0] - 0.7 * p.r, c[1] - 0.5 * p.r, c[0] + 0.7 * p.r, c[1] + 0.5 * p.r]; };
  // ---------- 1. frame 0: gaming hard on the bed edge at night, the TV light on his face (bed_teen_a, mid layer hides the legs) ----------
  const G1 = { ex: 'shocked', mouth: 0.3, jerk: 1, exAt: [[1.7, 'determined'], [2.5, 'shocked']] }, BA = 'bed_teen_a', p1 = X.place(BA, X.proj(BA, [-0.3, 0.54, -1.08]), WHO, 'game211', G, 0.25, 1, { by: 'hip' }), z1 = X.headZ(p1, 400), chA = pt(BA, 'chestTop'), sm1 = seatMark(p1, 'game211', G);
  X.shot(BA, 0, tAlm, { label: '1 he games so long', so: { tv: 1 }, cam: X.KC(0, [[0, p1.hx + 0.25 * p1.r, p1.hy + 1.05 * p1.r, z1 * 0.96], [tAlm, p1.hx + 0.2 * p1.r, p1.hy + 0.95 * p1.r, z1 * 1.05]]),
    people: [X.who('me', p1, [[-1, 'game211', G1]], { clipBelow: chA[1] })], fore: [layer(BA, 'mid'), tvGlow(p1)] });
  X.key(0, tAlm, 'pad', padKey(p1, 'game211', G1, -1));
  // ---------- 2. "he almost died. Here's why.": the ER, pale, the monitor racing; push ----------
  const EC = 'er2_c', pe = X.place(EC, 'head', WHO, 'bedHead', { exAt: [[0, 'scared']] }, 0.25, 1), zE = X.headZ(pe, 380), mon = pt(EC, 'monitor');
  X.whip(tAlm, { zoom: 0.14 });
  X.shot(EC, tAlm, tL2, { label: '2 almost died (ER), here is why', so: { race: 1 }, cam: X.KC(tAlm, [[tAlm, (pe.hx + mon[0]) / 2, (pe.hy + mon[1]) / 2 + 0.6 * pe.r, X.headZ(pe, 320)], [tWhy - 0.25, (pe.hx + mon[0]) / 2 + 0.2 * pe.r, (pe.hy + mon[1]) / 2 + 0.5 * pe.r, X.headZ(pe, 340)], [tL2, pe.hx + 0.3 * pe.r, pe.hy + 0.6 * pe.r, zE * 1.2]]),
    people: [{ ...X.who('me', pe, [[tAlm - 2, 'bedHead', { exAt: [[0, 'scared']] }]], { clipBelow: pe.hy + pe.r * 0.95 }), front: true }], fore: [layer(EC, 'blanket'), layer(EC, 'rails')] });
  // ---------- 3. [board] a new game comes out ----------
  X.whip(tL2, { dx: -150 });
  X.board(B.launchBoard, tL2, tAnd2, { label: '3 board: a new game comes out', bg: '#3A1466', diagram: false, cam: X.KC(tL2, [[tL2, 540, 960, 1.0], [tAnd2, 540, 940, 1.08]], false) });
  // ---------- 4. all weekend: the whole room, him on the bed edge (legs in view), the window cycles day/night ----------
  const GD = { ...G, dangle: 1 }, BS = 'bed_teen_s', ps = X.place(BS, 'seat', WHO, 'game211', GD, 0.25, 1, { by: 'hip' }), zS = X.headZ(ps, 280), smS = seatMark(ps, 'game211', GD);
  const KF = X.jointAt(ps, 'game211', 0, GD, 'KF'), AF = X.jointAt(ps, 'game211', 0, GD, 'AF'), calf = [lerp(KF[0], AF[0], 0.42), lerp(KF[1], AF[1], 0.42)];
  X.whip(tAnd2, { zoom: -0.14 });
  X.shot(BS, tAnd2, tL3, { label: '4 he plays all weekend', so: { lapse: tAnd2 }, cam: X.KC(tAnd2, [[tAnd2, ps.hx + 0.3 * ps.r, ps.hy + 3.2 * ps.r, zS * 0.97], [tL3, ps.hx + 0.3 * ps.r, ps.hy + 3.1 * ps.r, zS * 1.04]]),
    people: [X.who('me', ps, [[tAnd2 - 1, 'game211', GD]])], fore: [tvGlow(ps)] });
  X.key(tAnd2, tL3, 'pad', padKey(ps, 'game211', GD, tAnd2 - 1));
  // ---------- 5. fourteen hours straight: him + the wall clock spinning, 14 HOURS ----------
  const ck = [p1.hx - 2.3 * p1.r, p1.hy - 1.9 * p1.r], ckR = 0.85 * p1.r, z5 = z1 * 0.86, cx5 = p1.hx - 0.5 * p1.r, cy5 = p1.hy + 0.75 * p1.r;
  X.whip(tL3, { dx: 150 });
  X.shot(BA, tL3, tHe3, { label: '5 fourteen hours straight', so: { night: 1, spin: tL3, badge: t14 }, cam: X.KC(tL3, [[tL3, cx5, cy5, z5 * 0.97], [tHe3, cx5, cy5 - 10, z5 * 1.04]]),
    people: [X.who('me', p1, [[tL3 - 2, 'game211', { ex: 'tired', mash: 0.6 }]], { clipBelow: chA[1] })], fore: [layer(BA, 'mid'), tvGlow(p1)] });
  // ---------- 6. he doesn't even get up to pee: closer, the squirm, push toward the calf -> the portal ----------
  const GS = { ex: 'pain', squirm: 1, mash: 0.8, dangle: 1 }, zS6 = X.headZ(ps, 340);
  X.whip(tHe3, { dx: -150 });
  X.shot(BS, tHe3, tL4, { label: '6 he does not get up to pee', so: { night: 1 }, cam: X.KC(tHe3, [[tHe3, ps.hx + 0.2 * ps.r, ps.hy + 2.3 * ps.r, zS6 * 0.97], [tL4 - 0.4, ps.hx + 0.2 * ps.r, ps.hy + 2.5 * ps.r, zS6 * 1.03], [tL4, calf[0], calf[1] - 0.5 * ps.r, zS6 * 1.5]]),
    people: [X.who('me', ps, [[tHe3 - 1, 'game211', GS]])], fore: [tvGlow(ps)] });
  X.portal({ t0: tL4 - 0.3, t1: tL4, at: (t) => X.scr(t, calf), fn: (t) => X.pic(B.legBoard, t - tL4, { skin: SKIN }) });
  // ---------- 7-8. [board, 2 beats] deep in his leg: the blood slows, then the clot ----------
  const LO = { skin: SKIN, clotAt: tSlow - tL4 + 0.35 };
  X.board(B.legBoard, tL4, tSlow, { label: '7-8 board: in his leg, the blood clots', bg: '#26306E', o: LO, cam: X.KC(tL4, [[tL4, 540, 960, 1.0], [tSlow, 520, 980, 1.08]], false) });
  X.board(B.legBoard, tSlow, tL5, { tl0: tL4, label: '7-8 board: in his leg, the blood clots', bg: '#26306E', o: LO, cam: X.KC(tSlow, [[tSlow, 520, 980, 1.08], [tSlow + 0.6, 460, 1000, 1.45], [tL5, 455, 1000, 1.5]], false) });
  // ---------- 9. Monday morning: the sun, he bends to his swollen calf (throb rings); push to the calf ----------
  const WO = { at: 0.15, dangle: 1 }, zS9 = X.headZ(ps, 390), calfNow = (t) => { const K = X.jointAt(ps, 'wince211', t - tL5, WO, 'KF'), A = X.jointAt(ps, 'wince211', t - tL5, WO, 'AF'); return [lerp(K[0], A[0], 0.42), lerp(K[1], A[1], 0.42)]; };
  X.whip(tL5, { zoom: -0.14 });
  X.shot(BS, tL5, tBut, { label: '9 Monday, his calf is swollen and sore', so: { sun: 1, monday: 1 }, cam: X.KC(tL5, [[tL5, ps.hx + 0.3 * ps.r, ps.hy + 3.2 * ps.r, zS * 0.98], [tCalf, ps.hx + 0.3 * ps.r, ps.hy + 3.2 * ps.r, zS * 1.03], [tCalf + 0.5, (ps.hx + calf[0]) / 2, (ps.hy + calf[1]) / 2 + 0.6 * ps.r, zS9], [tBut, (ps.hx + calf[0]) / 2, (ps.hy + calf[1]) / 2 + 0.6 * ps.r, zS9 * 1.04]]),
    people: [X.who('me', ps, [[tL5, 'wince211', WO]])], fore: [(g, tl, v, t) => { const c = calfNow(t), k = ss((t - tL5 - 0.2) / 0.4); glow(g, c[0], c[1], 1.3 * ps.r, 'rgba(255,60,60,0.9)', 0.55 * k * (0.8 + 0.2 * sin(t * 8))); if (k > 0.5) throbRings(g, c[0], c[1], 0.55 * ps.r, t); }] });
  X.key(tCalf + 0.5, tBut, 'calf', () => { const c = calfNow(tCalf + 0.5); return [c[0] - 0.6 * ps.r, c[1] - 0.6 * ps.r, c[0] + 0.6 * ps.r, c[1] + 0.6 * ps.r]; });
  // ---------- 10. but he goes to practice anyway: the crosswalk curb, waist-up, ball under the arm ----------
  const SB = 'street_b', pb = standOn(X, SB, 'curb', WHO, 'limp211', {}, 1), zB = X.headZ(pb, 400);
  X.whip(tBut, { dx: 150 });
  X.shot(SB, tBut, tL6, { label: '10 he goes to soccer practice anyway', cam: X.KC(tBut, [[tBut, pb.hx + 0.4 * pb.r, pb.hy + 1.6 * pb.r, zB * 0.97], [tL6, pb.hx + 0.35 * pb.r, pb.hy + 1.55 * pb.r, zB * 1.04]]),
    people: [X.who('me', pb, [[tBut - 0.1, 'limp211', { set: 0.9 }]])] });
  // ---------- 11. one sprint (short wide, feet ok < 1.5 s), then he stops dead: hands to the chest, gasping ----------
  const Fd = 'field_a', pr = standOn(X, Fd, 'field', WHO, 'sprint211', {}, 1), zR = X.headZ(pr, 240);
  X.whip(tL6, { dx: 150 });
  X.shot(Fd, tL6, tStop, { label: '11a one sprint', cam: X.KC(tL6, [[tL6, pr.hx + 0.6 * pr.r, pr.hy + 3.3 * pr.r, zR], [tStop, pr.hx + 0.5 * pr.r, pr.hy + 3.3 * pr.r, zR * 1.04]]), people: [X.who('me', pr, [[tL6, 'sprint211', {}]])],
    fore: [(g, tl, v, t) => { g.save(); g.lineCap = 'round'; for (let i = 0; i < 7; i++) { const q = ((t - tL6) * 3.2 + i / 7) % 1, y = pr.hy + (0.2 + 0.75 * i) * pr.r, x = pr.hx - (1.6 + 4 * q) * pr.r; g.strokeStyle = `rgba(255,255,255,${0.8 * (1 - q)})`; g.lineWidth = 9; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 2.2 * pr.r, y); g.stroke(); } g.restore(); }] });
  const pg = standOn(X, Fd, 'field', WHO, 'gasp211', {}, 1);
  const zG = X.headZ(pg, 400);
  X.shot(Fd, tStop, tL7, { label: '11b he cannot breathe', cam: X.KC(tStop, [[tStop, pg.hx + 0.3 * pg.r, pg.hy + 1.6 * pg.r, zG * 0.95], [tL7, pg.hx + 0.2 * pg.r, pg.hy + 1.4 * pg.r, zG * 1.06]]),
    people: [X.who('me', pg, [[tStop, 'gasp211', {}]])], fore: [(g, tl, v, t) => { for (let i = 0; i < 2; i++) { const q = ((t - tStop) * 1.1 + i * 0.5) % 1, x = pg.hx + (i ? -1.1 : 1.05) * pg.r, y = pg.hy - 0.5 * pg.r + q * 0.9 * pg.r; g.fillStyle = `rgba(160,225,255,${0.95 * (1 - q)})`; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y - 22); g.quadraticCurveTo(x + 13, y, x, y + 11); g.quadraticCurveTo(x - 13, y, x, y - 22); g.fill(); g.stroke(); } }] });
  X.shake(tStop + 0.1, 8);
  // ---------- 12-13. [board, 2 beats] the clot breaks loose, rides up, jams in his lung (portal from his chest) ----------
  const CO = { skin: SKIN, jamAt: tStuck - tL7 };
  X.portal({ t0: tL7 - 0.3, t1: tL7, at: (t) => X.scr(t, pg.chest), fn: (t) => X.pic(B.chestBoard, t - tL7, CO) });
  X.board(B.chestBoard, tL7, tAnd7, { label: '12-13 board: the clot rides to his lung', bg: '#4A2A9A', o: CO, cam: X.KC(tL7, [[tL7, 540, 960, 1.0], [tAnd7, 540, 940, 1.06]], false) });
  X.board(B.chestBoard, tAnd7, tL8, { tl0: tL7, label: '12-13 board: the clot rides to his lung', bg: '#4A2A9A', o: CO, cam: X.KC(tAnd7, [[tAnd7, 540, 940, 1.06], [tAnd7 + 0.55, 470, 760, 1.6], [tL8, 465, 755, 1.68]], false) });
  // ---------- 14. in the ER: the doctor shows the syringe at the IV, the drip glows blue ----------
  const EB = 'er2_w', pb2 = X.place(EB, 'head', WHO, 'bedHead', { exAt: [[0, 'tired']] }, 0.25, 1), doc = X.place(EB, 'doc', 'docA', 'holdShow', { prop: 'syringe211', at: 0.2 }, 0.25, 1), zB2 = min(X.headZ(pb2, 330), 1.0 * 1080 / (abs(pb2.hx - doc.hx) + 3.2 * pb2.r)), cyB2 = (pb2.hy + doc.hy) / 2 + 0.9 * pb2.r;
  X.whip(tL8, { dx: -150 });
  X.shot(EB, tL8, tDrug, { label: '14 in the ER, doctors give him a drug', so: { drip: tL8 + 0.6 }, cam: X.KC(tL8, [[tL8, (pb2.hx + doc.hx) / 2, cyB2, zB2 * 0.97], [tDrug, (pb2.hx + doc.hx) / 2, cyB2 - 10, zB2 * 1.04]]),
    people: [X.who('doc', doc, [[tL8 - 0.1, 'holdShow', { prop: 'syringe211', at: 0.2 }]], { clipBelow: pt(EB, 'blanket')[1] }), { ...X.who('me', pb2, [[tL8 - 1, 'bedHead', { exAt: [[0, 'tired']] }]], { clipBelow: pb2.hy + pb2.r * 0.95 }), front: true }], fore: [layer(EB, 'mid')] });
  // ---------- 15. [board] the drug breaks up the clot ----------
  X.whip(tDrug, { zoom: 0.16 });
  X.board(B.dissolveBoard, tDrug, tL9, { label: '15 board: the drug breaks up the clot', bg: '#5A1A4A', cam: X.KC(tDrug, [[tDrug, 540, 960, 1.0], [tL9, 560, 950, 1.1]], false) });
  // ---------- 16. he made it: sitting up in the bed, a grin, the sun ----------
  const EA = 'er2_a', pa = X.place(EA, 'head', WHO, 'bedHead', { exAt: [[0, 'grin']] }, 0.25, 1), zA = X.headZ(pa, 380);
  X.whip(tL9, { zoom: -0.14 });
  X.shot(EA, tL9, tNow, { label: '16 he made it', cam: X.KC(tL9, [[tL9, pa.hx + 0.5 * pa.r, pa.hy + 0.4 * pa.r, zA * 0.94], [tNow, pa.hx + 0.45 * pa.r, pa.hy + 0.35 * pa.r, zA * 1.02]]),
    people: [{ ...X.who('me', pa, [[tL9 - 2, 'bedHead', { exAt: [[0, 'grin']] }]], { clipBelow: pa.hy + pa.r * 0.95 }), front: true }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- 17. now: home on the couch, gaming again ----------
  const LA = 'living_a', pl = X.place(LA, 'couchHip', WHO, 'game211', G, 0.25, 1, { by: 'hip' }), zL = X.headZ(pl, 380), smL = seatMark(pl, 'game211', G);
  X.whip(tNow, { dx: 150 });
  X.shot(LA, tNow, tDies, { label: '17 now, every time he', cam: X.KC(tNow, [[tNow, pl.hx + 0.3 * pl.r, pl.hy + 1.3 * pl.r, zL * 0.96], [tDies, pl.hx + 0.3 * pl.r, pl.hy + 1.25 * pl.r, zL * 1.03]]),
    people: [X.who('me', pl, [[tNow - 1, 'game211', G]])], fore: [layer(LA, 'table'), tvGlow(pl)] });
  X.key(tNow, tDies, 'pad', padKey(pl, 'game211', G, tNow - 1));
  // ---------- 18. dies in the game: the TV, GAME OVER (HARD cut, the punch) ----------
  const LV = 'living_v', TQ = quad(LV, 'tv'), tx0 = min(TQ[0][0], TQ[3][0]), ty0 = min(TQ[0][1], TQ[1][1]), tw = max(TQ[1][0], TQ[2][0]) - tx0, th = max(TQ[2][1], TQ[3][1]) - ty0;
  X.shot(LV, tDies, tDoes, { label: '18 dies in the game: GAME OVER', so: { game: tDies }, cam: X.KC(tDies, [[tDies, tx0 + tw / 2, ty0 + th / 2 + 60, 1.0], [tDoes, tx0 + tw / 2, ty0 + th / 2 + 50, 1.08]]) });
  X.key(tDies, tDoes, 'tv', () => [tx0, ty0, tx0 + tw, ty0 + th]);
  // ---------- 19. ten jumping jacks behind the couch, the controller in his hand, the count 7-10 ----------
  const LB = 'living_b', pj = standOn(X, LB, 'behind', WHO, 'jacks211', {}, 1), zJ = X.headZ(pj, 340);
  X.whip(tDoes, { dx: 150 });
  X.shot(LB, tDoes, tL10, { label: '19 he does ten jumping jacks', cam: X.KC(tDoes, [[tDoes, pj.hx + 0.3 * pj.r, pj.hy + 1.5 * pj.r, zJ * 0.97], [tL10, pj.hx + 0.3 * pj.r, pj.hy + 1.45 * pj.r, zJ * 1.04]]),
    people: [X.who('me', pj, [[tDoes, 'jacks211', {}]], { clipBelow: X.jointAt(pj, 'jacks211', 0, {}, 'H')[1] + 0.3 * pj.r })], fore: [layer(LB, 'couch'), (g, tl, v, t) => { const n = min(10, 7 + floor((t - tDoes) / 0.42)), k = ((t - tDoes) / 0.42) % 1, s = 1 + 0.25 * max(0, 1 - k * 4), x = pj.hx + 2.4 * pj.r, y = pj.hy - 1.4 * pj.r;
      g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#F2B233'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 0.62 * pj.r, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.font = `900 ${0.62 * pj.r}px Arial Black`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), 0, 4); g.restore(); }] });
  X.key(tDoes, tL10, 'pad', padKey(pj, 'jacks211', {}, tDoes));
  // ---------- 20. THE GAG: he's never been in better shape: the field under the lights, a flex, controller in his fist (HARD cut + lowhit) ----------
  const pf = standOn(X, Fd, 'field', WHO, 'flex211', {}, 1), zF = X.headZ(pf, 380);
  X.shot(Fd, tL10, END, { label: '20 twist: never been in better shape', so: { lights: 1 }, cam: X.KC(tL10, [[tL10, pf.hx + 0.2 * pf.r, pf.hy + 1.5 * pf.r, zF * 0.92], [END, pf.hx + 0.2 * pf.r, pf.hy + 1.35 * pf.r, zF * 1.08]]),
    people: [X.who('me', pf, [[tL10, 'flex211', {}]])], fore: [(g, tl, v, t) => { const u = t - tL10; for (let i = 0; i < 4; i++) { const q = (u * 1.3 + i / 4) % 1, x = pf.hx + (i % 2 ? -1.15 : 1.15) * pf.r, y = pf.hy - 0.6 * pf.r + q * 1.2 * pf.r; g.fillStyle = `rgba(160,225,255,${0.9 * (1 - q)})`; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); }
      const sp = 0.5 + 0.5 * sin(u * 9); if (u > 0.4) for (const [dx, dy] of [[-2.2, 1.6], [2.6, 0.9]]) { const x = pf.hx + dx * pf.r, y = pf.hy + dy * pf.r, R = (0.25 + 0.15 * sp) * pf.r; g.save(); g.fillStyle = '#FFF6C8'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); for (let k = 0; k < 8; k++) { const a = k * PI / 4, rr2 = k % 2 ? R * 0.35 : R; g.lineTo(x + cos(a) * rr2, y + sin(a) * rr2); } g.closePath(); g.fill(); g.stroke(); g.restore(); } }] });
  X.key(tL10 + 0.3, END, 'pad', padKey(pf, 'flex211', {}, tL10));
  // ---------- plates: the live details ----------
  const tint = (g, c) => { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = c; g.fillRect(-2000, -2000, 6000, 6000); g.restore(); };
  regPlate(BA, (g, tl, v, so, t) => { sm1(); if (so.night) { tint(g, 'rgba(110,120,230,0.32)'); const l = pt(BA, 'lamp'); glow(g, l[0], l[1], 300, 'rgba(255,190,110,0.6)', 0.6); }
    if (so.spin != null) { clockFace(g, ck, ckR); const u = max(0, t - so.spin); clockHands(g, ck, ckR, 22 * 60 + 420 * u); glow(g, ck[0], ck[1], 2.2 * ckR, 'rgba(255,230,150,0.8)', 0.4); }
    if (so.badge != null && t >= so.badge) { const k = ss((t - so.badge) / 0.25), s = 0.6 + 0.4 * k; g.save(); g.translate(ck[0], ck[1] - 2.1 * ckR); g.scale(s * ckR / 90, s * ckR / 90); g.fillStyle = '#E8503A'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.roundRect(-150, -48, 300, 96, 40); g.fill(); g.stroke();
      g.fillStyle = '#FFFFFF'; g.font = '900 54px Arial Black'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('14 HOURS', 0, 3); g.restore(); } });
  regPlate(BS, (g, tl, v, so, t) => { smS(); const wn = pt(BS, 'window');
    if (so.lapse != null) { const u = (t - so.lapse) / 1.3, night = 0.5 - 0.5 * cos(cl(u) * 4 * PI); tint(g, `rgba(80,90,210,${0.42 * night})`); glow(g, wn[0] - 60, wn[1], 260, 'rgba(255,240,200,0.8)', 0.5 * (1 - night)); }
    if (so.night) tint(g, 'rgba(110,120,230,0.32)');
    if (so.sun) { glow(g, wn[0] - 80, wn[1], 520, 'rgba(255,226,150,0.85)', 0.6); }
    if (so.monday && t < tCalf + 0.35) { g.save(); g.globalAlpha = 1 - ss((t - tCalf) / 0.3); g.translate(ps.hx - 2.3 * ps.r, ps.hy - 1.7 * ps.r); g.scale(ps.r / 80, ps.r / 80); g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.roundRect(-120, -70, 240, 140, 18); g.fill(); g.stroke(); g.fillStyle = '#E8503A'; g.fillRect(-116, -66, 232, 44);
      g.fillStyle = INK; g.font = '900 64px Arial Black'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('MON', 0, 30); g.restore(); } });
  regPlate(EC, (g, tl, v, so, t) => { const s = 1.6; g.save(); g.strokeStyle = '#4AFF8A'; g.lineWidth = 7; g.beginPath(); for (let i = 0; i <= 40; i++) { const x = mon[0] - 110 * s + i * 5.5 * s, ph2 = (i / 40 * 3 - t * 3.5) % 1, y = mon[1] + (Math.abs(((ph2 + 1) % 1) - 0.5) < 0.05 ? -50 * s : 0); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore();
    glow(g, mon[0], mon[1], 260, 'rgba(80,255,140,0.8)', 0.6); if ((t * 3.5) % 1 < 0.3) glow(g, mon[0] + 120, mon[1] - 90, 120, 'rgba(255,60,60,0.95)', 0.9); });
  regPlate(SB); regPlate(EA, (g, tl, v, so, t) => glow(g, pa.hx - 3 * pa.r, pa.hy - 4 * pa.r, 8 * pa.r, 'rgba(255,236,190,0.5)', 0.5));
  regPlate(Fd, (g, tl, v, so, t) => { for (const k of [[-11, 12.2, -16], [11, 12.2, -16]]) { const q = X.proj(Fd, k); glow(g, q[0], q[1], 160, 'rgba(255,244,200,0.8)', so.lights ? 0.95 : 0.7); } });
  regPlate(EB, (g, tl, v, so, t) => { const iv = pt(EB, 'iv'); if (so.drip != null && t >= so.drip) { glow(g, iv[0], iv[1], 160, 'rgba(90,200,255,0.9)', 0.6); for (let i = 0; i < 3; i++) { const q = ((t - so.drip) * 1.5 + i / 3) % 1; g.fillStyle = `rgba(120,210,255,${1 - q})`; g.beginPath(); g.arc(iv[0], iv[1] + 90 + q * 160, 9, 0, 7); g.fill(); } } });
  regPlate(LA, (g, tl, v, so, t) => smL());
  regPlate(LV, (g, tl, v, so, t) => { B.gameScreen(g, tx0, ty0, tw, th, so.game != null ? t - so.game : 0, { dieAt: w(9, 'dies') - tDies + 0.05 }); glow(g, tx0 + tw / 2, ty0 + th / 2, 0.8 * tw, 'rgba(120,180,255,0.6)', 0.35); });
  regPlate(LB);
  // ---------- captions + sound ----------
  X.caps({ em: ['video', 'games', 'died', "here's", 'new', 'weekend', 'fourteen', 'pee', 'leg', 'clot', 'monday', 'swollen', 'soccer', 'sprint', 'breathe', 'lung', 'drug', 'made', 'dies', 'ten', 'jumping', 'shape'], yAt: () => 1400 });
  X.sf(0.05, 'beep', -24); X.sf(0.5, 'beep', -26); X.sf(tAlm - 0.1, 'whoosh', -12); X.sf(tAlm + 0.1, 'heartbeat', -14); X.sf(tAlm + 0.5, 'beep', -18); X.sf(tWhy, 'rewind', -14);
  X.sf(tL2 - 0.1, 'whoosh', -12); X.sf(tL2 + 0.2, 'pop', -12); X.sf(tAnd2 - 0.1, 'whoosh', -12); X.sf(tL3 - 0.1, 'whoosh', -12); X.sf(tL3 + 0.2, 'tick', -18); X.sf(tL3 + 0.7, 'tick', -18); X.sf(t14 + 0.05, 'pop', -14);
  X.sf(tHe3 - 0.1, 'whoosh', -12); X.sf(tL4 - 0.3, 'whoosh', -12); X.sf(tL4 + 0.2, 'heartbeat', -18); X.sf(tSlow + 0.6, 'lowhit', -18); X.sf(tL5 - 0.1, 'whoosh', -12); X.sf(tCalf + 0.4, 'heartbeat', -14);
  X.sf(tBut - 0.1, 'whoosh', -12); X.sf(tL6 - 0.1, 'whoosh', -12); X.sf(tStop + 0.05, 'thump', -10); X.sf(tStop + 0.3, 'heartbeat', -12); X.sf(tL7 - 0.3, 'whoosh', -12); X.sf(tL7 + 0.3, 'scan', -18); X.sf(tStuck, 'lowhit', -14);
  X.sf(tL8 - 0.1, 'whoosh', -12); X.sf(tL8 + 0.4, 'beep', -20); X.sf(tDrug - 0.1, 'whoosh', -11); X.sf(tDrug + 0.4, 'sizzle', -18); X.sf(tL9 - 0.1, 'whoosh', -12); X.sf(tL9 + 0.2, 'pop', -16);
  X.sf(tNow - 0.1, 'whoosh', -12); X.sf(tDies + 0.1, 'lowhit', -14); X.sf(tDoes - 0.1, 'whoosh', -12); for (let i = 0; i < 4; i++) X.sf(tDoes + 0.21 + i * 0.42, 'thump', -20); X.sf(tL10, 'lowhit', -8); X.sf(tL10 + 0.5, 'pop', -14);
  return X.done({ music: { t0: 0, t1: tL10, gainRel: -18 }, beds: [[0, tL4, 'room']] });
}
