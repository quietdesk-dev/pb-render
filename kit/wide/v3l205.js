// kit/wide/v3l205.js (s205 "What If You Cracked Your Neck", B7 night build 2026-12-17). Shot list: Videos\Powerbound\shorts-v3\READY-1217\s205-SHOTLIST.md.
// Real-people look (real.js). Library sets only: car_d/w/v/s, er_alt_a/b, living_a_day/b_day, bed_door + bed_teen_b, kitchen2_i; boards in kit/lib/boards205.js.
// Every DO-line is shown happening (s204 lesson): he wrenches his head (crack), twists until it pops, pushes up off the couch, tips into the wall, yells at the door.
import { S0, ss, cl, lerp, glow, pt, layer, regPlate, clinicSeat, carRider, carDriver, carSeat, carBelt, carPovHands, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, headOf, shoulderOf } from './people.js';
import * as B5 from '../lib/boards205.js';
const ANG = ['car_d', 'er_alt_a', 'car_w', 'car_v', 'car_s', 'living_a_day', 'living_b_day', 'bed_door', 'bed_teen_b', 'er_alt_b', 'kitchen2_i'];
const X = await S0('s205-cracked-neck', ANG);
const { sin, cos, max, min, PI, abs } = Math;
// the cast: the hero (yellow hoodie: pops on the tomato car seats, the coral couch, the violet ER), the roommate, the ER doctor
CAST.neckGuy = { ...REAL_CAST.guyC, kind: 'hoodie', top: '#F2C230', pants: '#2F3A5A' };
CAST.roomie = { ...REAL_CAST.guyB, kind: 'tee', top: '#3A8AD8' };
CAST.erDoc = { ...REAL_CAST.docB };
const seg = (t, a, b) => ss((t - a) / (b - a)), bump = (t, a, b) => max(0, sin(cl((t - a) / (b - a)) * PI));
// crack205 (seated): both hands on his head (front hand on the jaw, back hand behind the skull); at o.at one hard wrench: the head snaps sideways
// (lookCam 1 -> 0 turns the near-front face to his yaw side), a jolt, then pain. o.roll = a slow stiff roll before the wrench.
ACTIONS.crack205 = (t, o = {}) => { const P = ACTIONS.seated(t, { furn: false }), at = o.at ?? 1, w = seg(t, at - 0.1, at + 0.06), back = seg(t, at + 0.6, at + 1.2), roll = o.roll ? 0.1 * sin(t * 4.2) * (1 - seg(t, at - 0.35, at - 0.1)) : 0;
  const pre = seg(t, at - 1.4, at - 0.1) * (1 - w); P.head += roll + 0.26 * w * (1 - 0.5 * back) + 0.05 * sin(t * 50) * bump(t, at, at + 0.25) + (0.14 * pre + 0.035 * sin(t * 31) * pre) * (o.roll ? 0 : 1); P.lean -= 0.05 * w - (o.roll ? 0 : 0.07 * sin(t * 5.5) * pre);
  const Hd = headOf(P); reach(P, 'F', [Hd[0] + 22, Hd[1] + 26], 2.0); reach(P, 'B', [Hd[0] - 24, Hd[1] - 4], 2.4); P.hF = 'palm'; P.hB = 'palm';
  P.lookCam = (1 - (o.roll ? 0 : 0.35) * pre) * (1 - w * (1 - 0.4 * back)); P.ex = t < at ? (o.ex0 || 'determined') : t < at + 0.7 ? 'pain' : (o.ex1 || 'shocked'); P.mouth = t > at && t < at + 0.45 ? 0.5 : 0; return P; };
// numb205 (seated): the front hand rubs the far (left) upper arm, the arm hangs, the head droops a little
ACTIONS.numb205 = (t, o = {}) => { const P = ACTIONS.seated(t, { furn: false }), S = shoulderOf(P); reach(P, 'F', [S[0] + 2 + 6 * sin(t * 9), S[1] + 40 + 4 * sin(t * 9)], 1.3); P.hF = 'palm';
  P.head = 0.1 + 0.03 * sin(t * 2); P.ex = o.ex || 'worried'; return P; };
// stand205 (seated): hands push down on the cushion, he strains forward, shaking, then sags back (o.fail)
ACTIONS.stand205 = (t, o = {}) => { const P = ACTIONS.seated(t, { furn: false }), k = seg(t, 0.05, 0.4), f = seg(t, o.fail ?? 0.9, (o.fail ?? 0.9) + 0.35);
  P.lean += (0.36 * k + 0.025 * sin(t * 38) * k) * (1 - 0.8 * f) - 0.06 * f; P.head -= 0.1 * k * (1 - f);
  reach(P, 'F', [P.rx + 30, P.ry - 6], 1.5); reach(P, 'B', [P.rx + 22, P.ry - 4], 1.5); P.hF = P.hB = 'palm'; P.ex = f > 0.5 ? 'scared' : 'pain'; P.mouth = 0.2 * k; return P; };
// fall205 (standing, legs behind the couch): he sways, then tips toward his back side into the wall at o.at, a bounce, slumped
ACTIONS.fall205 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), at = o.at ?? 1, q = cl((t - (at - 0.6)) / 0.6), k = q * q, hit = bump(t, at, at + 0.3);
  P.lean += 0.08 * sin(t * 3.4) * (1 - k) - 0.5 * k + 0.06 * hit; P.head += 0.12 * k + 0.08 * sin(t * 2.6);
  const S = shoulderOf(P); reach(P, 'F', [S[0] + 34 + 20 * k, S[1] + 20 - 50 * k], 1.4); P.hF = 'open'; P.ex = t < at ? 'dizzy' : 'pain'; P.mouth = t > at && t < at + 0.4 ? 0.5 : 0; return P; };
// yell205 (standing at the door): slumped on the frame (front hand up on it), the mouth wide, yelling
ACTIONS.yell205 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S0p = shoulderOf(P); P.lean += -0.12 + 0.03 * sin(t * 2.2); P.head += 0.1 + 0.05 * sin(t * 5);
  const S = shoulderOf(P); reach(P, 'F', [S[0] + 30, S[1] - 46], 1.6); P.hF = 'palm'; P.ex = 'scared'; P.mouth = 0.55 + 0.3 * abs(sin(t * 7)); return P; };

export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seat = (ang, q) => (SE[ang] = SE[ang] || []).push(carSeat(X, q));
  const who = (id, q, t0, extra = {}, yaw) => ({ ...X.who(id, q.p, [[t0, q.act, q.o]], extra), ...(yaw != null ? { yaw } : {}) });
  // word times (cloud take, exact)
  const tCr = w(1, 'cracked'), tE = w(1, 'ended') - 0.12, tHere = w(1, "Here's") - 0.08, tIn = w(2, 'In') - 0.12, tTw = w(2, 'twists') - 0.12, tHard = w(2, 'hard'), tPops = w(2, 'pops');
  const tL3 = L0(3), tTears = w(3, 'tears'), tArt = w(3, 'artery'), tCar = 9.42, tClot = w(3, 'clot') - 0.05, tHome = w(4, 'Ten') - 0.12, tNumb = w(4, 'his') - 0.12;
  const tTry = w(5, 'He') - 0.1, tFall = w(5, 'but') - 0.08, tWall = w(5, 'wall'), tYell = w(6, 'He') - 0.1, tBut6 = w(6, 'but') - 0.08, tER = w(7, 'In') - 0.22, tScan = w(7, 'scan') - 0.12, tStroke = w(7, "He's") - 0.12;
  const tStiff = w(8, 'His') - 0.12, tJar = w(8, 'He') - 0.12, tPopJar = w(8, 'jar');
  const neck = (q, t0) => (t) => { const S = X.jointAt(q.p, q.act, t - t0, q.o, 'S'), H = X.jointAt(q.p, q.act, t - t0, q.o, 'Hd'); return [lerp(S[0], H[0], 0.45), lerp(S[1], H[1], 0.45)]; };
  const burst = (q, t0, at, len = 0.45) => (g, tl, v, t) => { const k = (t - at) / len; if (k > 0 && k < 1) { const n = neck(q, t0)(t); B5.crackBurst(g, n[0] - q.p.f * 1.35 * q.p.r, n[1] + 0.35 * q.p.r, 0.75 * q.p.r, k); } };
  // ---------- V1 frame 0: in the driver's seat, both hands on his head, he wrenches it: CRACK (car_d) ----------
  const D = 'car_d', t1a = -1, q1 = carRider(X, D, 'neckGuy', -1, 'crack205', { at: tCr + 0.04 - t1a, ex1: 'pain' }, 'dHip'), p1 = q1.p, z1 = X.headZ(p1, 400); seat(D, q1);
  X.shot(D, 0, tE, { label: '1 he cracks his neck (car_d)', cam: X.KC(0, [[0, p1.hx, p1.hy + 0.25 * p1.r, z1 * 0.96], [tCr - 0.02, p1.hx, p1.hy + 0.22 * p1.r, z1 * 0.98], [tCr + 0.25, p1.hx, p1.hy + 0.05 * p1.r, z1 * 1.16], [tE, p1.hx, p1.hy, z1 * 1.2]]),
    people: [who('me', q1, t1a, {}, 0.9)], fore: [carBelt(X, D, q1, t1a, 'beltTopD', 'beltLowD'), layer(D, 'dash'), burst(q1, t1a, tCr + 0.04)] });
  // ---------- V2 and ended up in the hospital: the same guy in an ER bed, scared, the monitor beeping (er_alt_a) ----------
  const EA = 'er_alt_a', pE = X.place(EA, [0, 0.93, -2.27], 'neckGuy', 'bedHead', { exAt: [[0, 'scared']] }, 0.25, 1), zE = X.headZ(pE, 400), mon = pt(EA, 'monitor');
  const erWho = (t0, ex) => ({ ...X.who('me', pE, [[t0, 'bedHead', { exAt: [[0, ex]] }]], { clipBelow: pE.hy + pE.r * 0.95 }), front: true });
  X.whip(tE, { dx: 150 });
  X.shot(EA, tE, tHere, { label: '2 ended up in the hospital (ER bed)', cam: X.KC(tE, [[tE, pE.hx - 0.7 * pE.r, pE.hy + 1.1 * pE.r, zE * 0.9], [tHere, pE.hx - 0.6 * pE.r, pE.hy + 1.0 * pE.r, zE * 1.0]]),
    people: [erWho(tE - 1, 'scared')], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- V3 here's why: the wide through the windshield, him at the wheel in traffic (car_w <= 1.5 s) ----------
  const W = 'car_w', q3 = carDriver(X, W, 'neckGuy', -1, { steer: 0.1 }), p3 = q3.p, z3 = X.headZ(p3, 230); seat(W, q3);
  X.whip(tHere, { zoom: 0.16 });
  X.shot(W, tHere, tIn, { label: "3 here's why (car_w, traffic)", cam: X.KC(tHere, [[tHere, 810, p3.hy - 50 / z3, z3], [tIn, 810, p3.hy - 60 / z3, z3 * 1.04]]), people: [who('me', q3, tHere - 1, {}, 0)], fore: [layer(W, 'dash')] });
  // ---------- V4 in traffic: his POV, brake lights for miles, his hands on the wheel (car_v) ----------
  const V = 'car_v', rn = pt(V, 'roadNear'), rf = pt(V, 'roadFar');
  X.whip(tIn, { dx: -150 });
  X.shot(V, tIn, tTw, { label: '4 in traffic (POV, brake lights)', so: { pov: true }, cam: X.KC(tIn, [[tIn, 810, 1560, 0.74], [tTw, 810, 1500, 0.78]]),
    people: [], fore: [(g, tl, v, t) => B5.traffic(g, rn, rf, t, 1.7), layer(V, 'dash'), carPovHands(V, { t0: tIn - 1, shake: 0.05 })] });
  X.key(tIn, tTw, 'brake lights', () => [rn[0] - 260, rn[1] - 160, rn[0] + 260, rn[1] + 140]);
  // ---------- V5 he twists his stiff neck hard until it pops: the profile, a stiff roll, then the hard wrench; POP flash (car_s) ----------
  const SP = 'car_s', t5a = tTw - 0.5, q5 = carRider(X, SP, 'neckGuy', 1, 'crack205', { at: tHard + 0.05 - t5a, roll: 1, ex0: 'tired', ex1: 'shocked' }, 'dHip'), p5 = q5.p, z5 = X.headZ(p5, 400), cx5 = p5.hx + 0.9 * p5.r; seat(SP, q5);
  X.whip(tTw, { dx: 150 });
  X.shot(SP, tTw, tL3, { label: '5 twists until it pops (car_s)', cam: X.KC(tTw, [[tTw, cx5, p5.hy + 1.5 * p5.r, z5 * 0.95], [tHard - 0.05, cx5 - 0.1 * p5.r, p5.hy + 1.4 * p5.r, z5 * 0.98], [tHard + 0.3, cx5 - 0.4 * p5.r, p5.hy + 1.0 * p5.r, z5 * 1.18], [tL3, cx5 - 0.45 * p5.r, p5.hy + 0.95 * p5.r, z5 * 1.22]]),
    people: [who('me', q5, t5a, {}, 0.9)], fore: [carBelt(X, SP, q5, t5a, 'beltTopD', 'beltLowD'), layer(SP, 'console'), burst(q5, t5a, tPops, 0.4)] });
  // ---------- V6 [board] the twist tears a tiny artery to his brain (inside his neck) ----------
  X.whip(tL3, { zoom: 0.18 });
  X.board(B5.arteryBoard, tL3, tCar, { label: '6 board: the artery to his brain tears', bg: '#A82A34', o: { tearAt: tTears + 0.05 - tL3, arteryAt: tArt - tL3 - 0.1 }, cam: X.KC(tL3, [[tL3, 540, 1020, 1.0], [tTears + 0.2, 540, 1000, 1.04], [tCar, 560, 820, 1.12]], false) });
  // ---------- V7 and: back in the car, he drives on, a hand on his sore neck (car_d, hard cut, held) ----------
  const q7 = carRider(X, D, 'neckGuy', -1, 'neckGrab', {}, 'dHip'), p7 = q7.p; seat(D, q7);
  X.shot(D, tCar, tClot, { label: '7 he drives on (hand on his neck)', cam: X.KC(tCar, [[tCar, p7.hx, p7.hy + 0.15 * p7.r, z1 * 1.02], [tClot, p7.hx, p7.hy + 0.12 * p7.r, z1 * 1.05]]), people: [who('me', q7, tCar - 1, {}, 0.3)], fore: [carBelt(X, D, q7, tCar - 1, 'beltTopD', 'beltLowD'), layer(D, 'dash')] });
  // ---------- V8 [board] a clot starts to grow (inside the artery) ----------
  X.whip(tClot, { zoom: 0.18 });
  X.board(B5.clotBoard, tClot, tHome, { label: '8 board: a clot grows on the tear', bg: '#7A1022', cam: X.KC(tClot, [[tClot, 540, 960, 1.0], [tHome, 600, 1000, 1.1]], false) });
  // ---------- V9 ten minutes later at home: on the couch, rubbing his left arm, the keys slip (living_a_day) ----------
  const LA = 'living_a_day', o9 = { seated: 1 }, p9 = X.place(LA, 'couchHip', 'neckGuy', 'numb205', o9, 0.25, 1, { by: 'hip' }), q9 = { p: p9, act: 'numb205', o: o9 }, z9 = X.headZ(p9, 420); (SE[LA] = SE[LA] || []).push(clinicSeat(X, q9));
  const keysDrop = tHome + 0.7, tt = pt(LA, 'tableTop');
  X.whip(tHome, { dx: -150 });
  X.shot(LA, tHome, tNumb, { label: '9 ten minutes later at home (couch, arm)', cam: X.KC(tHome, [[tHome, p9.hx + 0.3 * p9.r, p9.hy + (960 - 860) / z9, z9 * 0.95], [tNumb, p9.hx + 0.2 * p9.r, p9.hy + (960 - 880) / z9, z9 * 1.04]]),
    people: [who('me', q9, tHome - 1, {}, 0.2)], fore: [(g, tl, v, t) => { const h = X.jointAt(p9, 'numb205', t - tHome + 1, o9, 'CB'), k = cl((t - keysDrop) / 0.4); B5.carKeys(g, h[0], lerp(h[1], tt[1] + 40, k * k), p9.r / 70, 0.4 + 2 * k); }, layer(LA, 'table')] });
  // ---------- V10 [board] his left side goes numb ----------
  X.whip(tNumb, { zoom: 0.16 });
  X.board(B5.numbBoard, tNumb, tTry, { label: '10 board: his left side goes numb', bg: '#E8503A', o: { dropAt: 0.7 }, cam: X.KC(tNumb, [[tNumb, 540, 960, 1.0], [tTry, 520, 1000, 1.08]], false) });
  // ---------- V11 he tries to stand: pushes on the cushion, strains forward, shaking (living_a_day, tighter) ----------
  const o11 = { seated: 1, fail: tFall - tTry + 0.3 }, p11 = X.place(LA, 'couchHip', 'neckGuy', 'stand205', o11, 0.25, 1, { by: 'hip' }), q11 = { p: p11, act: 'stand205', o: o11 }; (SE[LA] = SE[LA] || []).push(clinicSeat(X, q11));
  X.whip(tTry, { dx: 150 });
  X.shot(LA, tTry, tFall, { label: '11 he tries to stand (pushes up, strains)', cam: X.KC(tTry, [[tTry, p11.hx + 0.6 * p11.r, p11.hy + (960 - 900) / z9, z9 * 1.02], [tFall, p11.hx + 0.8 * p11.r, p11.hy + (960 - 920) / z9, z9 * 1.14]]),
    people: [who('me', q11, tTry, {}, 0.2)], fore: [layer(LA, 'table')] });
  // ---------- V12 but falls sideways into the wall: up behind the couch, he sways and tips into the wall: THUMP, a burst, the camera jolts (living_b_day) ----------
  const LB = 'living_b_day', o12 = { at: tWall + 0.02 - (tFall - 0.4) }, p12 = standOn(X, LB, 'behind', 'neckGuy', 'fall205', o12, 1), z12 = X.headZ(p12, 440), art = pt(LB, 'art');
  X.whip(tFall, { dx: -150 }); X.shake(tWall + 0.02, 16, 0.3);
  X.shot(LB, tFall, tYell, { label: '12 falls sideways into the wall', cam: X.KC(tFall, [[tFall, p12.hx - 0.3 * p12.r, p12.hy + (960 - 860) / z12, z12 * 0.92], [tWall - 0.05, p12.hx - 0.8 * p12.r, p12.hy + (960 - 860) / z12, z12 * 0.95], [tWall + 0.25, p12.hx - 1.2 * p12.r, p12.hy + (960 - 820) / z12, z12 * 1.1], [tYell, p12.hx - 1.25 * p12.r, p12.hy + (960 - 820) / z12, z12 * 1.13]]),
    people: [{ ...X.who('me', p12, [[tFall - 0.4, 'fall205', o12]]), yaw: 0.2 }], fore: [layer(LB, 'couch'), (g, tl, v, t) => { const k = (t - tWall - 0.02) / 0.45; if (k > 0 && k < 1) { const h = X.jointAt(p12, 'fall205', t - tFall + 0.4, o12, 'Hd'); B5.crackBurst(g, h[0] - 1.7 * p12.r, h[1] + 0.2 * p12.r, 0.8 * p12.r, k); } }] });
  // ---------- V13 he yells for help: at the roommate's door, hanging on the frame, mouth wide, the bubble is scrambled letters (bed_door) ----------
  const BD = 'bed_door', p13 = X.place(BD, 'dadHead', 'neckGuy', 'yell205', {}, 0.25, -1), z13 = X.headZ(p13, 400), ft = pt(BD, 'footTop')[1];
  X.whip(tYell, { dx: 150 });
  X.shot(BD, tYell, tBut6, { label: '13 he yells for help (the door, scrambled bubble)', cam: X.KC(tYell, [[tYell, p13.hx - 0.8 * p13.r, p13.hy + 1.6 * p13.r, z13 * 0.9], [tBut6, p13.hx - 0.9 * p13.r, p13.hy + 1.4 * p13.r, z13 * 1.0]]),
    people: [{ ...X.who('me', p13, [[tYell - 1, 'yell205', {}]], { clipBelow: ft }), yaw: 0.1 }], fore: [layer(BD, 'foot'), (g, tl, v, t) => B5.bubble(g, p13.hx - 1.5 * p13.r, p13.hy - 2.3 * p13.r, p13.r / 130, (t - tYell - 0.15) / 0.3, t, p13.hx - 0.9 * p13.r, p13.hy + 0.2 * p13.r)] });
  // ---------- V14 but his words come out slurred: the roommate wakes in bed, confused; the scrambled bubble floats in over him (bed_teen_b) ----------
  const BT = 'bed_teen_b', p14 = X.place(BT, 'lieHead', 'roomie', 'bedHead', { exAt: [[0, 'asleep'], [0.55, 'shocked']] }, 0.25, 1), z14 = X.headZ(p14, 400);
  X.whip(tBut6, { dx: -150 });
  X.shot(BT, tBut6, tER, { label: '14 his words come out slurred (roommate wakes)', cam: X.KC(tBut6, [[tBut6, p14.hx + 1.4 * p14.r, p14.hy - 0.6 * p14.r, z14 * 0.86], [tER, p14.hx + 1.3 * p14.r, p14.hy - 0.5 * p14.r, z14 * 0.96]]),
    people: [{ ...X.who('r', p14, [[tBut6 - 0.3, 'bedHead', { exAt: [[0, 'asleep'], [0.55, 'shocked']] }]], { clipBelow: p14.hy + p14.r * 0.95 }), front: true }], fore: [layer(BT, 'blanket'), (g, tl, v, t) => { const k = ss((t - tBut6) / 0.6); B5.bubble(g, p14.hx + lerp(4.2, 1.9, k) * p14.r, p14.hy - 2.4 * p14.r, p14.r / 120, (t - tBut6) / 0.3, t, p14.hx + 7 * p14.r, p14.hy - 1.0 * p14.r, 'HEBB... FFR HEBLP!!'); }] });
  // ---------- V15 in the ER: the doctor behind his bed, the monitor racing (er_alt_b) ----------
  const EB = 'er_alt_b', pB = X.place(EB, [0, 0.93, -2.27], 'neckGuy', 'bedHead', { exAt: [[0, 'pain']] }, 0.25, 1), pD = X.place(EB, 'doc', 'erDoc', 'calmWatch', { ex: 'worried' }, 0.25, 1), zB = 900 / (abs(pB.hx - pD.hx) + 4 * pB.r), monB = pt(EB, 'monitor');
  X.whip(tER, { dx: 150 });
  const zD = X.headZ(pD, 420);
  X.shot(EB, tER, tScan, { label: '15 in the ER (doctor, monitor)', cam: X.KC(tER, [[tER, pD.hx + 1.1 * pD.r, pD.hy + (960 - 800) / zD, zD * 0.94], [tScan, pD.hx + 1.0 * pD.r, pD.hy + (960 - 820) / zD, zD * 1.04]]),
    people: [{ ...X.who('d', pD, [[tER - 1, 'calmWatch', { ex: 'worried' }]]), yaw: 0.6 }, { ...X.who('me', pB, [[tER - 1, 'bedHead', { exAt: [[0, 'pain']] }]], { clipBelow: pB.hy + pB.r * 0.95 }), front: true }], fore: [layer(EB, 'mid')] });
  // ---------- V16 [board] the scan finds the clot ----------
  X.whip(tScan, { zoom: 0.16 });
  X.board(B5.ctBoard, tScan, tStroke, { label: '16 board: the CT scan finds the clot', bg: '#1A2A5A', o: { findAt: w(7, 'clot') - tScan }, cam: X.KC(tScan, [[tScan, 540, 960, 1.0], [tStroke, 580, 900, 1.1]], false) });
  // ---------- V17 he's having a stroke: his face in the ER bed, scared, the monitor beeping fast (er_alt_a, medium push) ----------
  X.whip(tStroke, { dx: 150 });
  X.shot(EA, tStroke, tStiff, { label: "17 he's having a stroke (his face)", cam: X.KC(tStroke, [[tStroke, pE.hx - 0.3 * pE.r, pE.hy + 0.8 * pE.r, zE * 1.02], [tStiff, pE.hx - 0.3 * pE.r, pE.hy + 0.75 * pE.r, zE * 1.12]]),
    people: [erWho(tStroke - 1, 'pain')], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- V18 his neck was a little stiff: in his kitchen behind the island, rolling a stiff neck, a big pickle jar on the island (kitchen2_i) ----------
  const KI = 'kitchen2_i', p18 = X.place(KI, 'islandHead', 'neckGuy', 'neckGrab', {}, 0.25, 1), z18 = X.headZ(p18, 360), iTop = pt(KI, 'islandTop')[1];
  X.whip(tStiff, { dx: -150 });
  X.shot(KI, tStiff, tJar, { label: '18 his neck was a little stiff (kitchen, the jar)', cam: X.KC(tStiff, [[tStiff, p18.hx + 0.6 * p18.r, p18.hy + (960 - 740) / z18, z18 * 0.97], [tJar, p18.hx + 0.65 * p18.r, p18.hy + (960 - 760) / z18, z18 * 1.04]]),
    people: [{ ...X.who('me', p18, [[tStiff - 0.6, 'neckGrab', {}]], { clipBelow: iTop }), yaw: 0.3 }], fore: [layer(KI, 'island'), (g, tl, v, t) => B5.jarProp(g, p18.hx + 1.9 * p18.r, iTop + 6, p18.r / 70, t)] });
  X.key(tStiff, tJar, 'jar', () => [p18.hx + 0.9 * p18.r, iTop - 3.4 * p18.r, p18.hx + 2.9 * p18.r, iTop + 0.3 * p18.r]);
  // ---------- V19 THE GAG (hard cut, music stops, low hit): he twisted it like a stuck pickle jar ----------
  X.board(B5.jarBoard, tJar, END, { label: '19 gag: the stuck pickle jar with his face on the lid', diagram: false, o: { popAt: tPopJar + 0.05 - tJar }, cam: X.KC(tJar, [[tJar, 540, 960, 1.0], [END, 540, 900, 1.08]], false) });
  // ---------- plate details: seats (SIT check), monitors, glows ----------
  for (const a of [D, W, SP]) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  regPlate(V); regPlate(LA, () => (SE[LA] || []).forEach((f) => f())); regPlate(LB); regPlate(BD); regPlate(BT); regPlate(KI);
  regPlate(EA, (g, tl, v, so, t) => { B5.monitorBlip(g, mon[0], mon[1], 260, 150, t, t > tStroke ? 2.4 : 1.2); });
  regPlate(EB, (g, tl, v, so, t) => { B5.monitorBlip(g, monB[0], monB[1], 260, 150, t, 2.2); });
  // ---------- captions + sound ----------
  X.caps({ em: ['cracked', 'hospital', "here's", 'traffic', 'twists', 'pops', 'tears', 'artery', 'brain', 'clot', 'ten', 'numb', 'stand', 'falls', 'wall', 'yells', 'slurred', 'ER', 'stroke', 'stiff', 'pickle'], yAt: () => 1400 });
  X.sf(0.05, 'strain', -18); X.sf(tCr + 0.04, 'crack', -6); X.sf(tE - 0.1, 'whoosh', -12); X.sf(tE + 0.15, 'beep', -16); X.sf(tE + 0.75, 'beep', -16); X.sf(tHere - 0.1, 'whoosh', -10);
  X.sf(tIn - 0.1, 'whoosh', -12); X.sf(tTw - 0.1, 'whoosh', -12); X.sf(tHard, 'strain', -14); X.sf(tPops, 'crack', -5); X.sf(tL3 - 0.1, 'whoosh', -10); X.sf(tTears + 0.05, 'zap', -12); X.sf(tTears + 0.3, 'heartbeat', -16);
  X.sf(tClot - 0.1, 'whoosh', -12); X.sf(tClot + 0.3, 'squish', -14); X.sf(tHome - 0.1, 'whoosh', -12); X.sf(keysDrop + 0.4, 'ding', -18); X.sf(tNumb - 0.1, 'whoosh', -12); X.sf(tNumb + 0.5, 'heartbeat', -14);
  X.sf(tTry - 0.1, 'whoosh', -12); X.sf(tTry + 0.2, 'strain', -12); X.sf(tFall - 0.1, 'whoosh', -12); X.sf(tWall + 0.02, 'thump', -6); X.sf(tYell - 0.1, 'whoosh', -12); X.sf(tBut6 - 0.1, 'whoosh', -12);
  X.sf(tER - 0.1, 'whoosh', -12); X.sf(tER + 0.1, 'beepfast', -14); X.sf(tScan - 0.1, 'whoosh', -10); X.sf(tScan + 0.1, 'scan', -14); X.sf(w(7, 'clot'), 'lowhit', -12); X.sf(tStroke - 0.1, 'whoosh', -12); X.sf(tStroke + 0.2, 'beepfast', -12);
  X.sf(tStiff - 0.1, 'whoosh', -12); X.sf(tJar, 'lowhit', -8); X.sf(tJar + 0.3, 'strain', -12); X.sf(tPopJar + 0.05, 'crack', -5);
  return X.done({ music: { t0: 0, t1: tJar, gainRel: -18 }, beds: [[0, tE, 'room']] });
}
