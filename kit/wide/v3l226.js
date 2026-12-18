// kit/wide/v3l226.js (W2l 12-18): s226 "What If You Kissed Someone Who Just Ate Peanuts". From kit/lib/spec-skeleton.js (U1). Shot list: Videos\Powerbound\shorts-v3\READY-1218\s226-SHOTLIST.md.
// Real look: hero girlA (pink sweater), her date guyC (green polo), doctor docA. PG: the kiss is a short peck, heads upright, arms low, no hug.
// Places: porch (yard_b_dusk + a code-drawn porch railing over the griddle), garden (yard_c_dusk), kitchen2_i, drive-in (car_v_night POV + car_p_night), street_a_night,
// clinic (c, a) as the ER, camp (a_day, c_day) + 4 boards (kit/lib/boards226.js). Props never float: bag/peanut/box/phone/snack in a hand. Every cut hangs on a word of the cloud take.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carRider, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, holdAt, mouthOf, headOf, useAt, U_IN } from './people.js';
import { addProp } from '../lib/acts.js';
import * as B from '../lib/boards226.js';
const ANG = ['yard_b_dusk', 'yard_c_dusk', 'kitchen2_i', 'car_v_night', 'car_p_night', 'street_a_night', 'clinic_c', 'clinic_a', 'camp_a_day', 'camp_c_day'];
const X = await S0('s226-peanut-kiss', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const fr = (x) => ((x % 1) + 1) % 1, R = 31;
CAST.g226 = { ...REAL_CAST.girlA };                      // never change skin for a gag (a flush = a glow, same skin)
CAST.d226 = { ...REAL_CAST.guyC };
CAST.doc226 = { ...REAL_CAST.docA };
addProp('nut226', 0.8, 'w', { rot: 0, use: [0, 0], band: 1, draw: B.nutDraw });
addProp('bag226', 6, 'h', { rot: -PI / 2, use: [0, 0], band: 3, draw: B.bagDraw });
addProp('box226', 8, 'h', { rot: -PI / 2, use: [0, 0], band: 3, draw(g) { g.fillStyle = '#2F7FD8'; g.beginPath(); g.roundRect(-3, -5, 6, 10, 0.6); g.fill(); g.fillStyle = '#FFFFFF'; g.fillRect(-2.2, -3.6, 4.4, 6); g.fillStyle = '#E8473B'; g.fillRect(-2.2, 1.2, 4.4, 1.1); g.fillStyle = '#F2C230'; g.fillRect(-3, -5, 6, 1.2); } });
addProp('snack226', 10, 'h', { rot: -PI / 2, use: [0, 0], band: 3, draw: B.snackBagDraw });
addProp('pretzel226', 2.2, 'w', { rot: 0, use: [0, 0], band: 1, draw: B.pretzelDraw });
// ---------- acts ----------
const restArmB = (P, t) => { const S = shoulderOf(P); reach(P, 'B', [S[0] + 10, S[1] + 58 + 2 * sin(t * 1.4)], 0.2); };
const toRig = (p, s) => [(s[0] - p.x) / (p.sc * p.f), (s[1] - p.y) / p.sc];
const lowArms = (P, t, k = 0) => { const S = shoulderOf(P); reach(P, 'F', [S[0] + 10 + 2 * sin(t * 1.7 + k), S[1] + 60], 0.2); reach(P, 'B', [S[0] + 6, S[1] + 62 + 2 * sin(t * 1.5 + k)], 0.2); };
// the peck: both stand close, arms low at the sides, eyes shut on the kiss; a slow sway (no lean). o.k0 = when the faces meet (default: already), o.ph = sway phase
ACTIONS.kiss226 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), kk = o.k0 == null ? 1 : ss((t - o.k0) / 0.3), ph = o.ph || 0;
  lowArms(P, t, ph); P.dx = (o.step ?? 3) * kk + 1.2 * sin(t * 2.4 + ph); P.head = 0.05 * sin(t * 2.0 + ph) + (o.tilt ?? 0.08) * kk;
  P.ex = kk > 0.6 ? 'asleep' : 'happy'; P.mouth = 0.04; return P; };
// her lips start to puff up: she steps back, scared, hands low (never at the face)
ACTIONS.puff226 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), k = ss(t / 0.4); lowArms(P, t); P.dx = -4 * k + 1.0 * sin(t * 3.1); P.head = -0.06 * k + 0.07 * sin(t * 2.6); P.ex = 'scared'; P.mouth = 0.18 + 0.08 * sin(t * 7); return P; };
// can't breathe: hands at the throat, the chest heaves (a choke without a lean)
ACTIONS.gasp226 = (t, o = {}) => { const P = ACTIONS.choke(t, o); P.dx = 1.2 * sin(t * 3.3); P.head = 0.08 * sin(t * 4.1); P.mouth = 0.35 + 0.25 * abs(sin(t * 6)); P.ex = 'scared'; return P; };
// reads the label: the box at the chest in both hands, it turns, the head tips down to read
ACTIONS.read226 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), tw = ss((t - (o.turn ?? 0.5)) / 0.5), C = [S[0] + 28 + 4 * sin(t * 2), S[1] + 20];
  holdAt(P, 'F', 'box226', C, lerp(-0.4, 0.25, tw)); P.grips.push({ side: 'F', name: 'box226' }); reach(P, 'B', [C[0] - 8, C[1] + 6], 0.4);
  P.head = 0.22 + 0.05 * sin(t * 2.3); P.ex = 'focus'; P.mouth = 0.05; P.dx = 0.8 * sin(t * 1.9); return P; };
// snacks on peanuts (seated): the bag in the back hand, the front hand goes bag -> mouth with a peanut, a 1 s cycle
ACTIONS.snack226 = (t, o = {}) => { const P = ACTIONS.seated(t, { furn: false }), c = fr((t - (o.at ?? 0)) / 1.0), lift = ss(c / 0.3) * (1 - ss((c - 0.65) / 0.3)), near = ss((c - 0.2) / 0.15) * (1 - ss((c - 0.5) / 0.15));
  P.head = 0.05 * sin(t * 2.3) + 0.2 * near; P.lean += 0.05 * near;
  const S = shoulderOf(P), M0 = mouthOf(P), bag = [S[0] + 18, S[1] + 52], rest = [S[0] + 24, S[1] + 40], ready = [M0[0] + 19, M0[1] + 8];
  restArmB(P, t);
  const tgt = [lerp(ready[0], M0[0] + 1, near), lerp(ready[1], M0[1], near)], M = [lerp(rest[0], tgt[0], lift), lerp(rest[1], tgt[1], lift)];
  reach(P, 'F', [M[0] + 2, M[1] + 6], lerp(0.4, -1.1, lift)); P.hF = 'fist';   // the peanut is in the fist (reach auto-fixes the wrist)
  P.mouth = near > 0.5 ? 0.35 : 0.08 + 0.12 * max(0, sin(t * 12)); P.ex = 'happy'; return P; };
// calls 911: the phone at his ear (outer ring of the head only), the mouth talks fast
ACTIONS.call226 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'scared' }), Hd = headOf(P), k = ss(t / 0.3); reach(P, 'F', [lerp(Hd[0] + 20, Hd[0] + 1.05 * R, k), lerp(Hd[1] + 70, Hd[1] + 0.25 * R, k)], 0); P.hF = 'grip';
  reach(P, 'B', [shoulderOf(P)[0] + 8, shoulderOf(P)[1] + 60], 0.2); P.ex = 'scared'; P.mouth = 0.25 + 0.2 * abs(sin(t * 10)); P.dx = 1.5 * sin(t * 3.7); P.head = 0.05 * sin(t * 2.9); return P; };
// the patient on the exam table (seated, legs hanging): slow deep breaths, o.ex list
ACTIONS.pat226 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1 }); let e = 'tired'; for (const [a, x] of o.exAt || []) if (t >= a) e = x; P.ex = e; P.head = 0.08 * sin(t * 2.2); P.mouth = 0.12 + 0.12 * max(0, sin(t * 2.2)); return P; };
ACTIONS.doc226 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1 }); P.ex = 'focus'; P.head = 0.1 * sin(t * 1.8) + 0.05; P.mouth = 0.05; return P; };
// the second date: holds her own snack bag (back hand), the front hand offers a pretzel at o.at to the rig point o.M, lets go at o.take
ACTIONS.bagSit226 = (t, o = {}) => { const P = ACTIONS.seated(t, { furn: false }), S = shoulderOf(P), b = 3 * sin(t * 2.2); holdAt(P, 'F', 'snack226', [S[0] + 34, S[1] + 34 + b], 0); P.grips.push({ side: 'F', name: 'snack226' });
  restArmB(P, t); P.ex = 'happy'; P.mouth = 0.22; P.head = 0.07 * sin(t * 3.1); P.dx = 0.8 * sin(t * 2.2); return P; };
ACTIONS.give226 = (t, o = {}) => { const P = ACTIONS.seated(t, { furn: false }), S = shoulderOf(P), C0 = [S[0] + 32, S[1] + 46], k = ss((t - o.at) / 0.4);
  restArmB(P, t);
  if (t < o.take) { holdAt(P, 'F', 'pretzel226', [lerp(C0[0], o.M[0], k), lerp(C0[1], o.M[1], k)], 0); P.grips.push({ side: 'F', name: 'pretzel226' }); }
  else { const r = ss((t - o.take) / 0.35); reach(P, 'F', [lerp(o.M[0], S[0] + 30, r), lerp(o.M[1], S[1] + 52, r)], 0.5); P.hF = 'open'; }
  P.ex = 'happy'; P.mouth = 0.25; P.head = 0.05 * sin(t * 2.6); return P; };
ACTIONS.take226 = (t, o = {}) => { const P = ACTIONS.seated(t, { furn: false }), S = shoulderOf(P), C1 = [S[0] + 34, S[1] + 34];
  if (t < o.take) { const k = ss((t - (o.take - 0.45)) / 0.45); reach(P, 'F', [lerp(S[0] + 28, o.M[0], k), lerp(S[1] + 54, o.M[1], k)], 0.6); P.hF = 'open'; P.ex = 'curious'; }
  else { const k = ss((t - o.take) / 0.4); reach(P, 'F', [lerp(o.M[0], C1[0], k), lerp(o.M[1], C1[1], k)], 0.6); P.hF = 'fist'; P.head = 0.14 * k + 0.04 * sin(t * 6) * k; P.ex = t > o.take + 0.45 ? 'shocked' : 'curious'; }
  reach(P, 'B', [S[0] + 18, S[1] + 56], 0.3); P.mouth = 0.1; return P; };

export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const neckGlow = (p, act, o, t0, a) => (g, tl, v, t) => { const h = X.jointAt(p, act, t - t0, o, 'Hd'); glow(g, h[0], h[1] + 1.05 * p.r, 1.0 * p.r, 'rgba(255,50,40,0.9)', a(t) * (0.8 + 0.2 * sin(t * 9))); };
  // ---- word times (cloud take, exact) ----
  const tAnd1 = w(1, 'and') - 0.05, tL2 = w(2, "She's") - 0.05, tChecks = w(2, 'checks') - 0.05, tL3 = w(3, 'At') - 0.05, tSn = w(3, 'snacks') - 0.05;
  const tL4 = w(4, 'An') - 0.05, tKiss = w(4, 'kisses'), tL5 = w(5, "There's") - 0.05, tAnd5 = w(5, 'and') - 0.05, tLips = w(5, 'lips'), tL6 = w(6, 'Then') - 0.05, tAnd6 = w(6, 'and') - 0.05;
  const tL7 = w(7, 'She') - 0.05, tStab = w(7, 'stabs'), tWhile = w(7, 'while') - 0.05, tCalls = w(7, 'calls'), tL8 = w(8, 'At') - 0.05, tAll = w(8, 'all') - 0.05, tGone = w(8, 'gone');
  const tL9 = w(9, 'On') - 0.05, tGag = w(9, 'she') - 0.05, tBrings = w(9, 'brings'), tSnk = w(9, 'snacks');
  // ---------- the porch (yard_b_dusk): two spots by the back door under the porch light; a white porch railing hides the griddle ----------
  const YB = 'yard_b_dusk', ck = pt(YB, 'cookHead'), pp = ppm(YB, 'cookHead'), r0 = X.place(YB, 'cookHead', 'd226', 'calmWatch').r;
  const spotG = [ck[0] - 0.78 * r0, ck[1] + 0.3 * r0, pp], spotD = [ck[0] + 0.82 * r0, ck[1] - 0.02 * r0, pp];
  const railY = ck[1] + 3.1 * r0, rail = (g) => { const H = 0.34 * r0; g.fillStyle = '#F4EFE6'; for (let x = -40; x < 1680; x += 0.62 * r0) { g.fillRect(x, railY, 0.2 * r0, 2900 - railY); g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(x + 0.14 * r0, railY, 0.06 * r0, 2900 - railY); g.fillStyle = '#F4EFE6'; }
    g.fillStyle = '#2FA89A'; g.fillRect(-40, railY + 0.7 * r0, 1700, 2900); g.fillStyle = '#F4EFE6'; for (let x = 20; x < 1680; x += 1.6 * r0) { g.fillRect(x, railY + 1.0 * r0, 1.3 * r0, 0.08 * r0); g.fillRect(x, railY + 1.0 * r0, 0.08 * r0, 1.6 * r0); } g.fillStyle = '#FFFFFF'; g.fillRect(-40, railY - H, 1700, H); g.fillRect(-40, railY + 0.6 * r0, 1700, 0.18 * r0); g.fillStyle = 'rgba(80,60,120,0.25)'; g.fillRect(-40, railY - 0.25 * H, 1700, 0.25 * H); g.fillStyle = '#E8DCC8'; g.fillRect(-40, railY + 2.2 * r0, 1700, 0.3 * r0);
    g.fillStyle = '#C8543A'; g.beginPath(); g.moveTo(1180, railY - H); g.lineTo(1420, railY - H); g.lineTo(1390, railY - H - 0.9 * r0); g.lineTo(1210, railY - H - 0.9 * r0); g.fill();   // a flower pot on the rail
    g.fillStyle = '#3FA34A'; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(1230 + i * 40, railY - H - 1.05 * r0 - 18 * (i % 2), 0.32 * r0, 0, 7); g.fill(); } g.fillStyle = '#F27AA8'; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(1245 + i * 45, railY - H - 1.3 * r0, 0.12 * r0, 0, 7); g.fill(); } };
  const hearts = (cx, cy, rr, t0) => (g, tl, v, t) => { for (let i = 0; i < 3; i++) { const u = fr((t - t0) * 0.7 + i / 3), x = cx + 0.5 * rr * sin(u * 6 + i * 2), y = cy - 1.4 * rr * u - 0.3 * rr, s = 0.22 * rr * (0.6 + 0.6 * sin(u * PI));
    g.save(); g.globalAlpha = sin(u * PI); g.fillStyle = '#FF4A7A'; g.translate(x, y); g.beginPath(); g.moveTo(0, 0.35 * s); g.bezierCurveTo(-1.1 * s, -0.4 * s, -0.4 * s, -1.0 * s, 0, -0.45 * s); g.bezierCurveTo(0.4 * s, -1.0 * s, 1.1 * s, -0.4 * s, 0, 0.35 * s); g.fill(); g.restore(); } };
  const porch = (t0, t1, label, k0, zPx, offx, push) => { const KG = { k0: k0 == null ? null : k0 - t0 + 0.3, ph: 0, tilt: 0.1 }, KD = { k0: KG.k0, ph: 1.3, step: 2, tilt: 0.06 };
    const pG = X.place(YB, spotG, 'g226', 'kiss226', KG, 0.25, 1), pD = X.place(YB, spotD, 'd226', 'kiss226', KD, 0.25, -1), z = X.headZ(pG, zPx), cx = (pG.hx + pD.hx) / 2 + offx, cy = (pG.hy + pD.hy) / 2 + 0.3 * pG.r;
    X.shot(YB, t0, t1, { label, cam: X.KC(t0, [[t0, cx, cy, z * 0.97], [t1, cx + push * 20, cy - 10, z * (0.97 + 0.08 * abs(push))]]),
      people: [{ ...X.who('date', pD, [[t0 - 0.3, 'kiss226', KD]]), yaw: 0.75 }, { ...X.who('me', pG, [[t0 - 0.3, 'kiss226', KG]]), yaw: 1 }], fore: [rail, hearts((pG.hx + pD.hx) / 2, (pG.hy + pD.hy) / 2 - pG.r, pG.r, k0 == null ? t0 - 0.5 : k0)] }); };
  // ---------- V1 FRAME 0: the goodnight peck under the porch light (already kissing, hearts rising) ----------
  porch(0, tAnd1, '1 frame 0: the peck on the porch', null, 430, 0, 1);
  // ---------- V2 and almost died: by the garden she grabs her throat, can't breathe (yard_c_dusk) ----------
  const YC = 'yard_c_dusk', G2 = {}, p2 = standOn(X, YC, 'bed', 'g226', 'gasp226', G2, 1), z2 = X.headZ(p2, 420);
  X.whip(tAnd1, { dx: 150 });
  X.shot(YC, tAnd1, tL2, { label: '2 almost died: she grabs her throat', cam: X.KC(tAnd1, [[tAnd1, p2.hx + 0.3 * p2.r, p2.hy + (960 - 860) / z2, z2 * 0.96], [tL2, p2.hx + 0.3 * p2.r, p2.hy + (960 - 870) / z2, z2 * 1.06]]),
    people: [{ ...X.who('me', p2, [[tAnd1 - 0.2, 'gasp226', G2]]), yaw: 0.3 }], fore: [layer(YC, 'bed'), neckGlow(p2, 'gasp226', G2, tAnd1 - 0.2, () => 0.55)] });
  // ---------- V3 she's allergic to peanuts: behind the kitchen island she turns a snack box over, reading (kitchen2_i) ----------
  const KI = 'kitchen2_i', RD = { turn: 0.5 }, p3 = (() => { const ih = pt(KI, 'islandHead'), ip = ppm(KI, 'islandHead'), q = X.place(KI, 'islandHead', 'g226', 'read226', RD, 0.25, 1), dy = pt(KI, 'islandTop')[1] + 0.5 * q.r - X.jointAt(q, 'read226', 0, RD, 'H')[1]; return X.place(KI, [ih[0], ih[1] + dy, ip], 'g226', 'read226', RD, 0.25, 1); })(), z3 = X.headZ(p3, 440);
  X.whip(tL2, { dx: -150 });
  X.shot(KI, tL2, tChecks, { label: '3 allergic: she reads a snack box', cam: X.KC(tL2, [[tL2, p3.hx + 0.3 * p3.r, p3.hy + 1.3 * p3.r, z3 * 0.97], [tChecks, p3.hx + 0.3 * p3.r, p3.hy + 1.25 * p3.r, z3 * 1.05]]),
    people: [X.who('me', p3, [[tL2 - 0.1, 'read226', RD]])], fore: [layer(KI, 'island')] });
  X.key(tL2, tChecks, 'box', (t) => { const c = X.jointAt(p3, 'read226', t - (tL2 - 0.1), RD, 'CF'), s = 0.7 * p3.r; return [c[0] - s, c[1] - s, c[0] + s, c[1] + s]; });
  // ---------- V4 [board] she checks every label ----------
  X.whip(tChecks, { zoom: 0.16 });
  X.board(B.labelBoard, tChecks, tL3, { label: '4 board: CONTAINS PEANUTS', bg: '#FFB36A', cam: X.KC(tChecks, [[tChecks, 540, 960, 1.0], [tL3, 540, 980, 1.05]], false) });
  // ---------- V5 at the movies: a drive-in, the screen through the windshield (car_v_night POV insert) ----------
  const CV = 'car_v_night', scr = (g, tl, v, t) => B.driveIn(g, 810, 800, 980, 520, t);
  X.whip(tL3, { dx: 150 });
  X.shot(CV, tL3, tSn, { label: '5 at the movies: the drive-in screen', so: { pov: true }, cam: X.KC(tL3, [[tL3, 810, 1500, 0.76], [tSn, 810, 1440, 0.82]]), fore: [scr, layer(CV, 'dash')] });
  // ---------- V6 her date snacks on peanuts in the dark (car_p_night, the screen light flickers on him) ----------
  const CP = 'car_p_night', SN = { at: 0.3 }, q6 = carRider(X, CP, 'd226', 1, 'snack226', SN), p6 = q6.p, z6 = X.headZ(p6, 400), seats6 = [carSeat(X, q6)];
  const dTop = pt(CP, 'dashTopP')[1], bagX = p6.hx + 1.25 * p6.r, bK = 1.5 * p6.r / 9, dashBag = (g) => { g.save(); g.translate(bagX, dTop - 4.6 * bK); g.scale(bK, bK); B.bagDraw(g); g.restore(); };
  const flick = (g, tl, v, t) => glow(g, p6.hx, p6.hy, 3.2 * p6.r, ['rgba(255,120,170,0.9)', 'rgba(120,180,255,0.9)', 'rgba(255,210,120,0.9)'][Math.floor(t * 3) % 3], 0.06 + 0.02 * sin(t * 11));
  X.whip(tSn, { dx: -150 });
  X.shot(CP, tSn, tL4, { label: '6 he snacks on peanuts in the dark', cam: X.KC(tSn, [[tSn, p6.hx, p6.hy + 0.25 * p6.r, z6 * 0.97], [tL4, p6.hx, p6.hy + 0.2 * p6.r, z6 * 1.05]]),
    people: [X.who('date', p6, [[tSn - 0.3, 'snack226', SN]])], fore: [layer(CP, 'dash'), flick, dashBag] });
  X.key(tSn, tL4, 'bag', () => [bagX - 0.6 * p6.r, dTop - 1.5 * p6.r, bagX + 0.6 * p6.r, dTop]);
  // ---------- V7 an hour later, he kisses her goodnight (the porch again, wider, the kiss on 'kisses') ----------
  X.whip(tL4, { dx: 150 });
  porch(tL4, tL5, '7 an hour later: the goodnight peck', tKiss, 370, -0.3 * r0, -1);
  // ---------- V8 [board] peanut still in his spit ----------
  X.whip(tL5, { zoom: 0.16 });
  X.board(B.spitBoard, tL5, tAnd5, { label: '8 board: peanut in his spit', bg: '#E8588A', cam: X.KC(tL5, [[tL5, 540, 960, 1.0], [tAnd5, 540, 990, 1.06]], false) });
  // ---------- V9 her lips start to puff up (the porch, her alone, she steps back scared) ----------
  const PF = {}, p9 = X.place(YB, [ck[0], ck[1] + 0.22 * r0, pp], 'g226', 'puff226', PF, 0.25, 1), z9 = X.headZ(p9, 440), t9 = tAnd5 - 0.1;
  const lips = (g, tl, v, t) => { const h = X.jointAt(p9, 'puff226', t - t9, PF, 'Hd'), k = ss((t - tLips) / 0.8), rh = p9.rh, mx = h[0] + 0.1 * rh, my = h[1] + 0.52 * rh, wd = 0.2 * rh * (1 + 0.45 * k), ht = 0.05 * rh * (1 + 1.6 * k);
    glow(g, mx, my, 0.5 * rh, 'rgba(255,60,90,0.9)', 0.35 * k); g.fillStyle = '#C8445E'; g.beginPath(); g.ellipse(mx, my - 0.6 * ht, wd, ht, 0, 0, 7); g.fill(); g.fillStyle = '#B23850'; g.beginPath(); g.ellipse(mx, my + 0.7 * ht, 0.95 * wd, 1.1 * ht, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(mx - 0.3 * wd, my + 0.5 * ht, 0.25 * wd, 0.3 * ht, 0, 0, 7); g.fill(); };
  X.whip(tAnd5, { dx: -150 });
  X.shot(YB, tAnd5, tL6, { label: '9 her lips puff up', cam: X.KC(tAnd5, [[tAnd5, p9.hx + 0.2 * p9.r, p9.hy + 1.1 * p9.r, z9 * 0.97], [tL6, p9.hx + 0.2 * p9.r, p9.hy + 0.9 * p9.r, z9 * 1.07]]),
    people: [{ ...X.who('me', p9, [[t9, 'puff226', PF]]), yaw: 0.25 }], fore: [rail, lips] });
  // ---------- V10 [board] then her throat gets tight ----------
  X.whip(tL6, { zoom: 0.16 });
  X.board(B.throatBoard, tL6, tAnd6, { label: '10 board: the airway squeezes', bg: '#8A5AF0', cam: X.KC(tL6, [[tL6, 540, 960, 1.0], [tAnd6, 540, 1000, 1.07]], false) });
  // ---------- V11 and she can barely breathe: hands at her throat by the garden (yard_c_dusk, tighter) ----------
  const G11 = {}, z11 = X.headZ(p2, 460);
  X.whip(tAnd6, { dx: 150 });
  X.shot(YC, tAnd6, tL7, { label: '11 she can barely breathe', cam: X.KC(tAnd6, [[tAnd6, p2.hx - 0.3 * p2.r, p2.hy + (960 - 880) / z11, z11 * 0.97], [tL7, p2.hx - 0.3 * p2.r, p2.hy + (960 - 860) / z11, z11 * 1.05]]),
    people: [{ ...X.who('me', p2, [[tAnd6 - 0.3, 'gasp226', G11]]), yaw: -0.3 }], fore: [layer(YC, 'bed'), neckGlow(p2, 'gasp226', G11, tAnd6 - 0.3, () => 0.75)] });
  // ---------- V12 [board] she stabs her allergy shot into her leg ----------
  X.whip(tL7, { zoom: 0.16 });
  X.board(B.penBoard, tL7, tWhile, { label: '12 board: the allergy shot into her thigh', bg: '#4AC0F0', o: { at: tStab + 0.1 - tL7 }, cam: X.KC(tL7, [[tL7, 540, 980, 1.0], [tWhile, 540, 1000, 1.06]], false) });
  // ---------- V13 while he calls 911: by his car at the curb, an ambulance's lights coming (street_a_night) ----------
  const SA = 'street_a_night', p13 = standOn(X, SA, 'hood', 'd226', 'call226', {}, 1), z13 = X.headZ(p13, 440), t13 = tWhile - 0.1;
  const phoneF = (g, tl, v, t) => { const h = X.jointAt(p13, 'call226', t - t13, {}, 'CF'), r = p13.rh, x = h[0] - 0.05 * r * p13.f, y = h[1] - 0.35 * r; g.save(); g.fillStyle = INK; g.beginPath(); g.roundRect(x - 0.24 * r, y - 0.48 * r, 0.48 * r, 0.96 * r, 0.08 * r); g.fill(); g.fillStyle = '#8FE0FF'; g.beginPath(); g.roundRect(x - 0.18 * r, y - 0.4 * r, 0.36 * r, 0.8 * r, 0.05 * r); g.fill(); g.restore(); };
  const siren = (g, tl, v, t) => { const on = Math.floor(t * 5) % 2, a = ss((t - tCalls) / 0.6); glow(g, p13.hx - 5 * p13.r, p13.hy - 1.0 * p13.r, 5 * p13.r, on ? 'rgba(255,40,40,0.95)' : 'rgba(40,90,255,0.95)', 0.25 + 0.4 * a);
    glow(g, p13.hx + 0.6 * p13.r, p13.hy + 0.4 * p13.r, 2.4 * p13.r, on ? 'rgba(255,60,60,0.9)' : 'rgba(60,110,255,0.9)', 0.2 * a); };
  X.whip(tWhile, { dx: -150 });
  X.shot(SA, tWhile, tL8, { label: '13 he calls 911, the ambulance lights', cam: X.KC(tWhile, [[tWhile, p13.hx + 0.3 * p13.r, p13.hy + (960 - 820) / z13, z13 * 0.97], [tL8, p13.hx + 0.3 * p13.r, p13.hy + (960 - 830) / z13, z13 * 1.05]]),
    people: [X.who('date', p13, [[t13, 'call226', {}]])], fore: [siren, layer(SA, 'car'), phoneF] });
  // ---------- V14 at the ER, doctors watch her: she sits up on the exam table, the doctor on his stool (clinic_c two-shot) ----------
  const KC_ = 'clinic_c', PA = { exAt: [[0, 'tired']] }, q14 = seated(KC_, 'patHip', 'g226', 'pat226', { ...PA, dangle: 1 }, 1), q14d = seated(KC_, 'docHip', 'doc226', 'doc226', { dangle: 1 }, -1), pa = q14.p, pd = q14d.p;
  const z14 = X.headZ(pa, 290), cx14 = (pa.hx - pa.r + pd.hx + pd.r) / 2, cy14 = (pa.hy + pd.hy) / 2 + 1.0 * pa.r;
  X.whip(tL8, { dx: 150 });
  X.shot(KC_, tL8, tAll, { label: '14 the ER: the doctor watches her', cam: X.KC(tL8, [[tL8, cx14, cy14, z14 * 0.97], [tAll, cx14, cy14 - 10, z14 * 1.05]]),
    people: [X.who('doc', pd, [[tL8 - 0.5, 'doc226', q14d.o]]), X.who('me', pa, [[tL8 - 0.5, 'pat226', q14.o]])] });
  // ---------- V15 all night until the swelling is gone: her medium, the window goes from night blue to morning gold, she smiles (clinic_a) ----------
  const KA = 'clinic_a', PB = { exAt: [[0, 'tired'], [tGone - tAll - 0.2, 'happy']], dangle: 1 }, q15 = seated(KA, 'patHip', 'g226', 'pat226', PB, 1), p15 = q15.p, z15 = X.headZ(p15, 340);
  const morning = (g, tl, v, t) => { const k = ss((t - tAll) / (tGone - tAll)); glow(g, p15.hx + 4 * p15.r, p15.hy - 2 * p15.r, 6 * p15.r, 'rgba(60,80,200,0.9)', 0.35 * (1 - k)); glow(g, p15.hx + 4 * p15.r, p15.hy - 2 * p15.r, 6 * p15.r, 'rgba(255,200,90,0.95)', 0.45 * k); };
  X.whip(tAll, { dx: -150 });
  X.shot(KA, tAll, tL9, { label: '15 all night, the swelling goes down by morning', cam: X.KC(tAll, [[tAll, p15.hx - 0.6 * p15.r, p15.hy + 1.9 * p15.r, z15 * 0.97], [tL9, p15.hx - 0.5 * p15.r, p15.hy + 1.8 * p15.r, z15 * 1.05]]),
    people: [X.who('me', p15, [[tAll - 0.5, 'pat226', q15.o]])], fore: [morning] });
  // ---------- V16 their second date: a picnic by the campfire, she holds her own snack bag (camp_a_day) ----------
  const CA = 'camp_a_day', q16 = seated(CA, X.proj(CA, [0.05, 0.42, -1.3]), 'g226', 'bagSit226', {}), p16 = q16.p, z16 = X.headZ(p16, 420);
  X.whip(tL9, { dx: 150 });
  X.shot(CA, tL9, tGag, { label: '16 second date: her own snack bag', cam: X.KC(tL9, [[tL9, p16.hx + 0.5 * p16.r, p16.hy + 1.3 * p16.r, z16 * 0.97], [tGag, p16.hx + 0.5 * p16.r, p16.hy + 1.35 * p16.r, z16 * 1.04]]),
    people: [{ ...X.who('me', p16, [[tL9 - 0.5, 'bagSit226', {}]], { clipBelow: p16.hy + 3.4 * p16.r }), yaw: 0.5 }], fore: [layer(CA, 'mid')] });
  X.key(tL9, tGag, 'bag', (t) => { const c = X.jointAt(p16, 'bagSit226', t - (tL9 - 0.5), {}, 'CF'), s = 0.6 * p16.r; return [c[0] - s, c[1] - s, c[0] + s, c[1] + s]; });
  // ---------- V17 THE GAG (hard cut, music stops): she brings the snacks herself, hands him one; he takes it and looks down at it (camp_c_day) ----------
  const CC = 'camp_c_day', qH = seated(CC, X.proj(CC, [-0.22, 0.42, -1.3]), 'g226', 'give226', { at: 0, take: 0, M: [0, 0] }, 1), qB = seated(CC, X.proj(CC, [0.32, 0.42, -1.3]), 'd226', 'take226', { take: 0, M: [0, 0] }, -1);
  const pH = qH.p, pB = qB.p, Ms = [(pH.hx + pB.hx) / 2, (pH.hy + pB.hy) / 2 + 2.0 * pH.r], t17 = tGag - 0.3;
  const GV = { at: tBrings - t17 - 0.1, take: tSnk + 0.15 - t17, M: toRig(pH, Ms) }, TK = { take: tSnk + 0.15 - t17, M: toRig(pB, Ms) };
  const zG = min(X.headZ(pH, 360), 1080 / (abs(pB.hx - pH.hx) + 3.6 * pH.r)), cxG = (pH.hx + pB.hx) / 2, cyG = (pH.hy + pB.hy) / 2 + 1.3 * pH.r;
  const prK = 2.2 * U_IN * pH.sc / 4.2, hisPretzel = (g, tl, v, t) => { if (t < t17 + TK.take) return; const c = X.jointAt(pB, 'take226', t - t17, TK, 'CF'); g.save(); g.translate(c[0], c[1] - 0.05 * pH.r); g.scale(prK, prK); B.pretzelDraw(g); g.restore(); };
  const logBag = X.proj(CC, [0.05, 0.42, -1.3]), lbK = 2.1 * pH.r / 9.2, ownBag = (g) => { g.save(); g.translate(logBag[0], logBag[1] - 4.6 * lbK); g.scale(lbK, lbK); B.snackBagDraw(g); g.restore(); };
  X.shot(CC, tGag, END, { label: '17 gag: she brings her own snacks, hands him one', cam: X.KC(tGag, [[tGag, cxG, cyG, zG * 0.98], [END, cxG, cyG, zG * 1.05]]),
    people: [X.who('me', pH, [[t17, 'give226', GV]], { clipBelow: pH.hy + 3.4 * pH.r }), X.who('date', pB, [[t17, 'take226', TK]], { clipBelow: pB.hy + 3.4 * pB.r })], fore: [ownBag, hisPretzel] });
  X.key(tGag, END, 'bag', () => [logBag[0] - 0.8 * pH.r, logBag[1] - 2.2 * pH.r, logBag[0] + 0.8 * pH.r, logBag[1]]);
  // ---------- plates: living details + seats ----------
  regPlate(YB, (g, tl, v, so, t) => glow(g, 1005, 470, 260, 'rgba(255,230,160,0.9)', 0.35 + 0.08 * sin(t * 3)));   // the porch light
  regPlate(CP, (g, tl, v, so, t) => { seats6.forEach((f) => f()); glow(g, p6.hx, p6.hy - 1.5 * p6.r, 5 * p6.r, ['rgba(255,120,170,0.9)', 'rgba(120,180,255,0.9)', 'rgba(255,210,120,0.9)'][Math.floor(t * 3) % 3], 0.45 + 0.1 * sin(t * 11)); });
  for (const a of [KC_, KA, CA, CC]) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  for (const a of [YC, KI, CV, SA]) regPlate(a);
  // ---------- captions + sound ----------
  X.caps({ em: ['kissed', 'died.', 'allergic', 'peanuts,', 'label.', 'movies,', 'peanuts', 'kisses', 'peanut', 'spit,', 'lips', 'puff', 'throat', 'breathe.', 'stabs', 'shot', 'nine-one-one.', 'ER,', 'swelling', 'second', 'snacks', 'herself.'], yAt: () => 1400 });
  X.sf(tAnd1 - 0.1, 'whoosh', -12); X.sf(tAnd1 + 0.2, 'heartbeat', -14); X.sf(tL3 - 0.1, 'whoosh', -12); X.sf(tL6 + 0.3, 'heartbeat', -15);
  X.sf(tStab + 0.1, 'pop', -14); X.sf(tL8 - 0.1, 'whoosh', -11); X.sf(tGag, 'lowhit', -8);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, tAnd1, 'room']] });
}
